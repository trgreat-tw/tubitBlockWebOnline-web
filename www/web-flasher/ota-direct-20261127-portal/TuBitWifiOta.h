#pragma once
#include <Arduino.h>
#include <Update.h>
#include <WebServer.h>
#include <esp_ota_ops.h>

#include "LabNetwork.h"
#include "LabPage.h"
#include "Md5Js.h"
#include "SetupPage.h"

namespace TuBitWifiOta {

const char *labBuild = "A";
constexpr uint32_t flash8MiB = 8UL * 1024 * 1024;
constexpr uint32_t otaSlotSize = 0x330000;
constexpr size_t minimumImage = 288;
constexpr const char editorOrigin[] = "https://tubitblock.trgreat.com";

WebServer server(80);
uint32_t flashBytes = 0;
uint32_t slotBytes = 0;
uint32_t rebootAt = 0;
bool serving = false;
bool ready = false;
uint8_t rejectedPins = 0;
uint32_t blockedUntil = 0;

struct UploadState {
  bool seen = false;
  bool hasMarker = false;
  bool finished = false;
  bool started = false;
  bool authorized = false;
  int errorStatus = 400;
  const char *error = nullptr;
  String md5;
  size_t expected = 0;
  size_t received = 0;
  size_t markerMatch = 0;
  uint32_t startedAt = 0;
  uint32_t flashCallsUs = 0;
  uint8_t header[36] = {};
} transfer;

void plain(int code, const char *message) {
  server.sendHeader("Cache-Control", "no-store");
  server.send(code, "text/plain; charset=utf-8", message);
}

bool onHost(const IPAddress &ip) {
  if (server.client().localIP() != ip) return false;
  const String address = ip.toString();
  const String host = server.hostHeader();
  return host == address || host == address + ":80";
}

bool onAddress(const IPAddress &ip) {
  if (!onHost(ip)) return false;
  const String address = ip.toString();
  const String origin = server.header("Origin");
  return !origin.length() || origin == "http://" + address || origin == "http://" + address + ":80";
}

bool onBoardOrigin() {
  return LabNetwork::state == LabNetwork::Online && onAddress(LabNetwork::address);
}

bool onSetupOrigin() {
  return LabNetwork::setupActive && onAddress(LabNetwork::setupAddress);
}

bool onEditorOrigin() {
  return LabNetwork::state == LabNetwork::Online && onHost(LabNetwork::address) &&
    server.header("Origin") == editorOrigin;
}

bool onApiOrigin() {
  return onBoardOrigin() || onEditorOrigin();
}

void addApiHeaders() {
  if (!onEditorOrigin()) return;
  server.sendHeader("Access-Control-Allow-Origin", editorOrigin);
  server.sendHeader("Vary", "Origin");
}

void apiError(int status, const char *message) {
  addApiHeaders();
  plain(status, message);
}

bool allowedPreflightHeaders(String requested, String allowed) {
  requested.trim();
  while (requested.length()) {
    const int separator = requested.indexOf(',');
    String header = separator < 0 ? requested : requested.substring(0, separator);
    header.trim();
    header.toLowerCase();
    if (!header.length() || allowed.indexOf("," + header + ",") < 0) return false;
    if (separator < 0) return true;
    requested = requested.substring(separator + 1);
    requested.trim();
    if (!requested.length()) return false;
  }
  return true;
}

void preflight(const char *method, const char *headers) {
  if (!onEditorOrigin() || server.header("Access-Control-Request-Method") != method ||
      !allowedPreflightHeaders(server.header("Access-Control-Request-Headers"), String(",") + headers + ",")) {
    return apiError(403, "不允許此 Wi-Fi OTA 跨來源請求。");
  }
  addApiHeaders();
  server.sendHeader("Access-Control-Allow-Methods", method);
  if (*headers) server.sendHeader("Access-Control-Allow-Headers", headers);
  server.send(204, "text/plain", "");
}

int authorize() {
  if (!onApiOrigin() || !LabNetwork::code[0] || rebootAt) return 403;
  const uint32_t now = millis();
  if (blockedUntil && static_cast<int32_t>(now - blockedUntil) < 0) return 429;
  if (blockedUntil) {
    blockedUntil = 0;
    rejectedPins = 0;
  }
  if (server.header("X-OTA-Code") == LabNetwork::code) {
    rejectedPins = 0;
    return 200;
  }
  if (++rejectedPins >= 5) blockedUntil = now + 60000;
  return 403;
}

const char *pinError(int status) {
  return status == 429 ? "配對暫停，請等 60 秒後再試。" : "請輸入板上 OLED 顯示的 4 位配對碼。";
}

void resetTransfer() {
  if (Update.isRunning()) Update.abort();
  transfer = UploadState{};
}

void reject(int code, const char *message) {
  transfer.errorStatus = code;
  transfer.error = message;
  if (Update.isRunning()) Update.abort();
}

bool matchesEsp32() {
  const uint8_t *header = transfer.header;
  return header[0] == 0xE9 && (header[3] >> 4) == 3 &&
    header[12] == 0 && header[13] == 0 && header[32] == 0x32 &&
    header[33] == 0x54 && header[34] == 0xCD && header[35] == 0xAB;
}

void scanMarker(const uint8_t *data, size_t length) {
  if (transfer.hasMarker) return;
  constexpr const auto &marker = LabNetwork::marker;
  for (size_t i = 0; i < length; ++i) {
    const uint8_t byte = data[i];
    if (byte == marker[transfer.markerMatch]) ++transfer.markerMatch;
    else transfer.markerMatch = byte == marker[0] ? 1 : 0;
    if (transfer.markerMatch == sizeof(marker) - 1) {
      transfer.hasMarker = true;
      return;
    }
  }
}

void startUpload(const HTTPUpload &part) {
  if (transfer.seen) {
    reject(400, "一次只能上傳一個韌體檔案。");
    return;
  }
  transfer.seen = true;
  const int authorization = authorize();
  if (authorization != 200) {
    reject(authorization, pinError(authorization));
    return;
  }
  transfer.authorized = true;
  if (onEditorOrigin() && server.header("X-OTA-Previous-Build") != labBuild) {
    reject(409, "板子的程式已變更，請重新連線。");
    return;
  }
  if (part.name != "firmware") {
    reject(400, "找不到韌體檔案。");
    return;
  }

  const String length = server.header("X-OTA-Length");
  if (!length.length() || length.length() > 7 || length.length() != strspn(length.c_str(), "0123456789")) {
    reject(400, "韌體大小格式錯誤。");
    return;
  }
  transfer.expected = strtoul(length.c_str(), nullptr, 10);
  if (transfer.expected < minimumImage || transfer.expected > slotBytes) {
    reject(413, "韌體大小超出板上的 OTA 分割區容量。");
    return;
  }
  transfer.md5 = server.header("X-OTA-MD5");
  if (transfer.md5.length() != 32 || strspn(transfer.md5.c_str(), "0123456789abcdef") != 32) {
    reject(400, "未提供正確的 MD5 校驗碼。");
    return;
  }
  transfer.startedAt = micros();
}

bool writeFlash(uint8_t *data, size_t size) {
  const uint32_t start = micros();
  const size_t written = Update.write(data, size);
  transfer.flashCallsUs += micros() - start;
  return written == size;
}

void receiveBytes(uint8_t *data, size_t length) {
  if (transfer.error || !length) return;
  if (length > transfer.expected - transfer.received) {
    reject(413, "實際接收的韌體超過所選檔案大小。");
    return;
  }
  scanMarker(data, length);
  if (!transfer.started) {
    const size_t required = sizeof(transfer.header) - transfer.received;
    const size_t copied = min(required, length);
    memcpy(transfer.header + transfer.received, data, copied);
    transfer.received += copied;
    data += copied;
    length -= copied;
    if (transfer.received < sizeof(transfer.header)) return;
    if (!matchesEsp32()) {
      reject(422, "請選擇與板子容量相符的 ESP32 APP .bin。");
      return;
    }
    transfer.started = Update.begin(transfer.expected, U_FLASH) && Update.setMD5(transfer.md5.c_str());
    if (!transfer.started || !writeFlash(transfer.header, sizeof(transfer.header))) {
      reject(500, "無法開始寫入 OTA 分割區。");
      return;
    }
  }
  if (length && !writeFlash(data, length)) {
    reject(500, "Flash 寫入失敗。");
    return;
  }
  transfer.received += length;
}

void handleUpload() {
  HTTPUpload &part = server.upload();
  switch (part.status) {
    case UPLOAD_FILE_START: startUpload(part); break;
    case UPLOAD_FILE_WRITE: receiveBytes(part.buf, part.currentSize); break;
    case UPLOAD_FILE_END: transfer.finished = true; break;
    case UPLOAD_FILE_ABORTED: resetTransfer(); break;
  }
}

void finishUpload() {
  const uint32_t finishingAt = micros();
  if (!transfer.error && !transfer.authorized) reject(403, pinError(403));
  else if (!transfer.error && (!transfer.started || !transfer.finished || transfer.received != transfer.expected)) {
    reject(400, "韌體尚未完整接收，請重試。");
  } else if (!transfer.error && !transfer.hasMarker) {
    reject(422, "請使用同容量的 Wi-Fi OTA APP 映像。");
  }
  if (!transfer.error && !Update.end(false)) {
    reject(422, "韌體校驗或啟動分割區設定失敗。");
  }
  if (transfer.error) apiError(transfer.errorStatus, transfer.error);
  else {
    const uint32_t verifyUs = micros() - finishingAt;
    char payload[160];
    snprintf(payload, sizeof(payload),
             "{\"bytes\":%lu,\"receiveWriteUs\":%lu,\"flashCallsUs\":%lu,\"verifyUs\":%lu}",
             static_cast<unsigned long>(transfer.received),
             static_cast<unsigned long>(finishingAt - transfer.startedAt),
             static_cast<unsigned long>(transfer.flashCallsUs),
             static_cast<unsigned long>(verifyUs));
    addApiHeaders();
    server.sendHeader("Cache-Control", "no-store");
    server.send(200, "application/json", payload);
    rebootAt = millis() + 1500;
  }
  resetTransfer();
}

void statusPage() {
  if (!onApiOrigin()) return apiError(421, "請用板子的 IP 位址連線。");
  char body[240];
  snprintf(body, sizeof(body), "{\"lab\":\"%s\",\"build\":\"%s\",\"flash\":%lu,\"slot\":%lu,\"upgradeFrom\":\"TUBIT-WIFI-OTA-LAN/4\",\"direct\":true}",
           LabNetwork::marker, labBuild, static_cast<unsigned long>(flashBytes), static_cast<unsigned long>(slotBytes));
  addApiHeaders();
  server.sendHeader("Cache-Control", "no-store");
  server.send(200, "application/json", body);
}

void pairPage() {
  const int result = authorize();
  if (result != 200) return apiError(result, pinError(result));
  statusPage();
}

void pageAsset(bool allowed, const char *type, const char *content) {
  if (!allowed) return plain(421, "請用 OLED 顯示的 Wi-Fi 和 IP 開啟板子頁面。");
  server.sendHeader("Cache-Control", "no-store");
  server.sendHeader("Content-Security-Policy", "default-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'");
  server.send_P(200, type, content);
}

void setupStatusPage() {
  if (!onSetupOrigin()) return plain(403, "請先連上板子 OLED 顯示的設定熱點。");
  char body[160];
  const String url = LabNetwork::state == LabNetwork::Online
    ? String("http://") + LabNetwork::address.toString() + "/" : String("");
  snprintf(body, sizeof(body), "{\"state\":\"%s\",\"token\":\"%s\",\"url\":\"%s\"}",
           LabNetwork::setupResult, LabNetwork::setupToken, url.c_str());
  server.sendHeader("Cache-Control", "no-store");
  server.send(200, "application/json", body);
}

bool redirectToSetup() {
  if (!LabNetwork::setupActive || server.client().localIP() != LabNetwork::setupAddress ||
      (server.method() != HTTP_GET && server.method() != HTTP_HEAD)) {
    return false;
  }
  server.sendHeader("Location", String("http://") + LabNetwork::setupHost + "/");
  plain(302, "Open TU:bit V2 Wi-Fi setup.");
  return true;
}

void appendJsonSsid(String &body, const String &ssid) {
  static constexpr char hex[] = "0123456789abcdef";
  body += '"';
  for (size_t i = 0; i < ssid.length(); ++i) {
    const auto value = static_cast<uint8_t>(ssid[i]);
    if (value < 0x20) {
      body += "\\u00";
      body += hex[value >> 4];
      body += hex[value & 15];
    } else {
      if (value == '"' || value == '\\') body += '\\';
      body += static_cast<char>(value);
    }
  }
  body += '"';
}

void setupScanPage() {
  if (!onSetupOrigin() || server.header("X-Setup-Token") != LabNetwork::setupToken) {
    return plain(403, "設定頁授權失效，請重新整理。");
  }
  if (LabNetwork::testingNew || LabNetwork::state == LabNetwork::Online) {
    return plain(409, "請等目前的 Wi-Fi 設定完成。");
  }
  const int16_t found = server.method() == HTTP_POST
    ? WiFi.scanNetworks(true, false, false, 120) : WiFi.scanComplete();
  server.sendHeader("Cache-Control", "no-store");
  if (found == WIFI_SCAN_RUNNING) return server.send(202, "application/json", "{\"state\":\"scanning\"}");
  if (found < 0) return server.send(503, "application/json", "{\"state\":\"failed\"}");

  constexpr size_t limit = 24;
  String names[limit];
  size_t count = 0;
  String body = "{\"ssids\":[";
  body.reserve(1024);
  for (int16_t i = 0; i < found && count < limit; ++i) {
    String ssid = WiFi.SSID(i);
    if (!ssid.length()) continue;
    size_t index = 0;
    while (index < count && names[index] != ssid) ++index;
    if (index != count) continue;
    if (count) body += ',';
    appendJsonSsid(body, ssid);
    names[count++] = ssid;
  }
  body += "]}";
  server.send(200, "application/json", body);
}

void configurePage() {
  if (!onSetupOrigin() || server.header("X-Setup-Token") != LabNetwork::setupToken) {
    return plain(403, "設定頁授權失效，請重新整理。");
  }
  if (LabNetwork::testingNew || LabNetwork::state == LabNetwork::Online) {
    return plain(409, "板子正在連線或已完成設定，請看 OLED。");
  }
  const String ssid = server.arg("ssid");
  const String password = server.arg("password");
  if (!server.hasArg("ssid") || !server.hasArg("password") || !LabNetwork::validNetwork(ssid, password)) {
    return plain(400, "名稱需為 1–32 bytes，密碼需為 8–63 bytes。開放網路可留空密碼。");
  }
  plain(202, "已收到設定，正在連路由器。");
  LabNetwork::configure(ssid, password);
}

void begin(const char *version) {
  labBuild = version;
  flashBytes = ESP.getFlashChipSize();
  const esp_partition_t *slot = esp_ota_get_next_update_partition(nullptr);
  if (!slot || flashBytes != flash8MiB || slot->size != otaSlotSize) {
    Serial.println("Wi-Fi OTA LAN requires the TU:bit V2 8 MB OTA partition table.");
    TuBitBootScreen::network("WIFI OTA", "CHECK FLASH", "");
    return;
  }
  slotBytes = slot->size;

  const char *headers[] = {"X-OTA-Code", "X-OTA-Length", "X-OTA-MD5", "X-OTA-Previous-Build", "X-Setup-Token", "Origin",
    "Access-Control-Request-Method", "Access-Control-Request-Headers"};
  server.collectHeaders(headers, sizeof(headers) / sizeof(headers[0]));
  server.on("/", HTTP_GET, [] {
    if (onSetupOrigin()) pageAsset(true, "text/html; charset=utf-8", setupPageHtml);
    else if (!redirectToSetup()) pageAsset(onBoardOrigin(), "text/html; charset=utf-8", labPageHtml);
  });
  server.on("/setup.js", HTTP_GET, [] { pageAsset(onSetupOrigin(), "text/javascript; charset=utf-8", setupPageJs); });
  server.on("/setup-status", HTTP_GET, setupStatusPage);
  server.on("/setup-scan", HTTP_GET, setupScanPage);
  server.on("/setup-scan", HTTP_POST, setupScanPage);
  server.on("/configure", HTTP_POST, configurePage);
  server.on("/lab.js", HTTP_GET, [] { pageAsset(onBoardOrigin(), "text/javascript; charset=utf-8", labPageJs); });
  server.on("/md5.js", HTTP_GET, [] { pageAsset(onBoardOrigin(), "text/javascript; charset=utf-8", labMd5Js); });
  server.on("/status", HTTP_GET, statusPage);
  server.on("/status", HTTP_OPTIONS, [] { preflight("GET", ""); });
  server.on("/pair", HTTP_POST, pairPage);
  server.on("/pair", HTTP_OPTIONS, [] { preflight("POST", "x-ota-code"); });
  server.on("/update", HTTP_POST, finishUpload, handleUpload);
  server.on("/update", HTTP_OPTIONS, [] { preflight("POST", "content-type,x-ota-code,x-ota-length,x-ota-md5,x-ota-previous-build"); });
  server.onNotFound([] {
    if (!redirectToSetup()) plain(404, "Page not found.");
  });
  Serial.printf("\nTU:bit V2 Wi-Fi OTA LAN 0.4.5 | Build %s | 8 MB\n", labBuild);
  ready = true;
  LabNetwork::begin();
}

void poll() {
  if (!ready) {
    delay(20);
    return;
  }
  if (rebootAt) {
    if (static_cast<int32_t>(millis() - rebootAt) >= 0) ESP.restart();
    delay(2);
    return;
  }
  LabNetwork::poll();
  const bool online = LabNetwork::state == LabNetwork::Online || LabNetwork::setupActive;
  if (online && !serving) {
    server.begin();
    serving = true;
  } else if (!online && serving) {
    server.stop();
    serving = false;
  }
  if (serving) {
    server.handleClient();
    // An incomplete HTTP request may finish parsing without invoking the POST handler.
    if (transfer.seen) resetTransfer();
  }
  delay(2);
}

} // namespace TuBitWifiOta

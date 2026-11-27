#pragma once
#include <Arduino.h>
#include <Preferences.h>
#include <WiFi.h>
#include <esp_random.h>

#include "TuBitBootScreen.h"

namespace LabNetwork {

constexpr char marker[] = "TUBIT-WIFI-OTA-LAN/5";
constexpr char setupHost[] = "192.168.4.1";
inline const IPAddress setupAddress(192, 168, 4, 1);
constexpr uint32_t connectTimeoutMs = 60000;

struct Credentials {
  char ssid[33] = {};
  char password[64] = {};
};

enum State { Unconfigured, Connecting, Online };
inline State state = Unconfigured;
inline Credentials active, trial;
inline bool testingNew = false;
inline uint32_t changedAt = 0;
inline IPAddress address;
inline char code[5] = {};
inline bool setupActive = false;
inline char setupSsid[20] = {}, setupPassword[9] = {}, setupToken[33] = {};
inline const char *setupResult = "idle";
inline uint32_t setupClosingAt = 0;

inline void generateCode(char (&value)[9]) {
  snprintf(value, sizeof(value), "%08lX", static_cast<unsigned long>(esp_random()));
}

inline bool loadOtaPin() {
  Preferences settings;
  if (!settings.begin("tubit-wifi-lan", false)) return false;
  uint16_t pin = settings.getUShort("ota-pin", 0xffff);
  bool saved = pin < 10000;
  if (!saved) {
    pin = static_cast<uint16_t>(esp_random() % 10000U);
    saved = settings.putUShort("ota-pin", pin) == sizeof(pin);
  }
  settings.end();
  if (saved) snprintf(code, sizeof(code), "%04u", static_cast<unsigned>(pin));
  return saved;
}

inline void describe() {
  Serial.printf("LAB: %s\n", marker);
  if (state == Online) {
    Serial.println("STATE: ONLINE");
    Serial.printf("OPEN: http://%s/\n", address.toString().c_str());
    Serial.printf("CODE: %s\n", code);
  } else if (state == Connecting) {
    Serial.println("STATE: CONNECTING");
  } else {
    Serial.println("STATE: NEED_CONFIG");
    if (setupActive) Serial.printf("SETUP: %s | http://%s/\n", setupSsid, setupHost);
  }
}

inline void startSetup() {
  if (setupActive) return;
  state = Unconfigured;
  address = IPAddress();
  code[0] = '\0';
  setupClosingAt = 0;
  if (!WiFi.mode(WIFI_AP)) {
    Serial.println("SETUP: AP_FAILED");
    TuBitBootScreen::network("NO WIFI", "CHECK USB", "");
    return;
  }
  const uint64_t mac = ESP.getEfuseMac();
  const unsigned long suffix = static_cast<unsigned long>(((mac >> 32) & 0xff) << 8 | ((mac >> 40) & 0xff));
  snprintf(setupSsid, sizeof(setupSsid), "TuBit-WIFI-%04lX", suffix);
  generateCode(setupPassword);
  snprintf(setupToken, sizeof(setupToken), "%08lx%08lx%08lx%08lx",
           static_cast<unsigned long>(esp_random()), static_cast<unsigned long>(esp_random()),
           static_cast<unsigned long>(esp_random()), static_cast<unsigned long>(esp_random()));
  if (!WiFi.softAPConfig(setupAddress, setupAddress, IPAddress(255, 255, 255, 0)) ||
      !WiFi.softAP(setupSsid, setupPassword, 1, false, 1)) {
    Serial.println("SETUP: AP_FAILED");
    TuBitBootScreen::network("NO WIFI", "CHECK USB", "");
    return;
  }
  setupActive = true;
  setupResult = "idle";
  TuBitBootScreen::network("SET WIFI", setupSsid, setupPassword);
  describe();
}

inline void start(const Credentials &credentials, bool newNetwork) {
  testingNew = newNetwork;
  state = Connecting;
  address = IPAddress();
  code[0] = '\0';
  changedAt = millis();
  if (WiFi.mode(setupActive ? WIFI_AP_STA : WIFI_STA)) {
    WiFi.setAutoReconnect(false);
    if (WiFi.status() == WL_CONNECTED) WiFi.disconnect();
    WiFi.begin(credentials.ssid, credentials.password[0] ? credentials.password : nullptr);
  }
  if (setupActive) {
    setupResult = "trying";
    setupClosingAt = 0;
  }
  else TuBitBootScreen::network("WIFI", "CONNECT", "");
  describe();
}

inline bool validNetwork(const String &ssid, const String &password) {
  return ssid.length() > 0 && ssid.length() <= 32 && strlen(ssid.c_str()) == ssid.length() &&
    strlen(password.c_str()) == password.length() &&
    (password.length() == 0 || (password.length() >= 8 && password.length() <= 63));
}

inline bool configure(const String &ssid, const String &password) {
  if (testingNew || !validNetwork(ssid, password)) return false;
  trial = Credentials{};
  memcpy(trial.ssid, ssid.c_str(), ssid.length());
  memcpy(trial.password, password.c_str(), password.length());
  start(trial, true);
  return true;
}

inline int hexDigit(char digit) {
  if (digit >= '0' && digit <= '9') return digit - '0';
  if (digit >= 'a' && digit <= 'f') return digit - 'a' + 10;
  if (digit >= 'A' && digit <= 'F') return digit - 'A' + 10;
  return -1;
}

inline bool decodeField(const char *hex, char *text, size_t capacity) {
  const size_t length = strlen(hex);
  if ((length & 1) || length / 2 >= capacity) return false;
  for (size_t i = 0; i < length / 2; ++i) {
    const int upper = hexDigit(hex[2 * i]), lower = hexDigit(hex[2 * i + 1]);
    if (upper < 0 || lower < 0 || (!upper && !lower)) return false;
    text[i] = char((upper << 4) | lower);
  }
  text[length / 2] = '\0';
  return true;
}

inline void applyCommand(char *line) {
  if (!strcmp(line, "INFO")) {
    describe();
    return;
  }
  if (strncmp(line, "WIFI ", 5)) return;
  char *ssid = line + 5;
  char *password = strchr(ssid, ' ');
  Credentials requested;
  if (!password) {
    Serial.println("RESULT: INVALID");
    return;
  }
  *password++ = '\0';
  const bool open = !strcmp(password, "-");
  if (!decodeField(ssid, requested.ssid, sizeof(requested.ssid)) || !requested.ssid[0] ||
      (!open && (!decodeField(password, requested.password, sizeof(requested.password)) ||
                 strlen(requested.password) < 8))) {
    Serial.println("RESULT: INVALID");
    return;
  }
  if (!configure(requested.ssid, requested.password)) Serial.println("RESULT: INVALID");
}

inline void pollSerial() {
  static char line[208];
  static size_t length = 0;
  static bool overflow = false;
  while (Serial.available()) {
    const int byte = Serial.read();
    if (byte < 0) break;
    if (byte == '\r') continue;
    if (byte == '\n') {
      line[length] = '\0';
      if (!overflow) applyCommand(line);
      else Serial.println("RESULT: INVALID");
      memset(line, 0, sizeof(line));
      length = 0;
      overflow = false;
    } else if (length < sizeof(line) - 1) {
      line[length++] = char(byte);
    } else {
      overflow = true;
    }
  }
}

inline bool persist(const Credentials &credentials) {
  Preferences settings;
  if (!settings.begin("tubit-wifi-lan", false)) return false;
  const bool stored = settings.putBytes("router", &credentials, sizeof(credentials)) == sizeof(credentials);
  settings.end();
  return stored;
}

inline void begin() {
  Preferences settings;
  if (settings.begin("tubit-wifi-lan", true)) {
    if (settings.getBytesLength("router") == sizeof(active)) settings.getBytes("router", &active, sizeof(active));
    settings.end();
  }
  active.ssid[sizeof(active.ssid) - 1] = '\0';
  active.password[sizeof(active.password) - 1] = '\0';
  char hostname[22];
  const uint64_t mac = ESP.getEfuseMac();
  snprintf(hostname, sizeof(hostname), "tubit-ota-%02lx%02lx%02lx",
           static_cast<unsigned long>((mac >> 24) & 0xff),
           static_cast<unsigned long>((mac >> 32) & 0xff),
           static_cast<unsigned long>((mac >> 40) & 0xff));
  WiFi.persistent(false);
  WiFi.setHostname(hostname);
  if (!active.ssid[0]) startSetup();
  else start(active, false);
}

inline void setOnline(const IPAddress &ip) {
  state = Online;
  address = ip;
  const bool pinReady = loadOtaPin();
  if (!pinReady) Serial.println("OTA: could not persist pairing PIN");
  if (setupActive) {
    setupResult = "ready";
    setupClosingAt = millis() + 12000;
  }
  TuBitBootScreen::network("WIFI OTA", address.toString().c_str(), pinReady ? code : "CHECK USB");
  describe();
}

inline void poll() {
  pollSerial();
  const uint32_t now = millis();
  if (setupActive && setupClosingAt && static_cast<int32_t>(now - setupClosingAt) >= 0) {
    WiFi.softAPdisconnect(true);
    WiFi.mode(WIFI_STA);
    setupActive = false;
    setupClosingAt = 0;
    setupPassword[0] = setupToken[0] = '\0';
  }
  const IPAddress ip = WiFi.localIP();
  const bool connected = WiFi.status() == WL_CONNECTED && ip != IPAddress();
  if (state == Connecting && connected) {
    if (testingNew) {
      active = trial;
      const bool saved = persist(active);
      trial = Credentials{};
      testingNew = false;
      Serial.println(saved ? "RESULT: SAVED" : "RESULT: NOT_SAVED");
    }
    setOnline(ip);
  } else if (state == Connecting && now - changedAt >= connectTimeoutMs) {
    const bool failedTrial = testingNew;
    testingNew = false;
    trial = Credentials{};
    WiFi.disconnect();
    if (failedTrial) Serial.println("RESULT: JOIN_FAILED");
    if (setupActive) {
      state = Unconfigured;
      setupResult = "failed";
      TuBitBootScreen::network("SET WIFI", setupSsid, setupPassword);
      describe();
    } else if (failedTrial && active.ssid[0]) start(active, false);
    else startSetup();
  } else if (state == Online && !connected) {
    start(active, false);
  } else if (state == Online && ip != address) {
    setOnline(ip);
  }
}

} // namespace LabNetwork

#pragma once
// Tested build target: Arduino-ESP32 3.1.3, ESP32 Dev Module, 4 MB, min_spiffs.
// Keep begin() and poll() in EVERY replacement application.
#include <Arduino.h>
#include <BLE2902.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <Update.h>
#include <esp_ota_ops.h>
#include <esp_system.h>
#include <miniz.h>
#include <atomic>
#include <memory>
#include <new>
#include <freertos/FreeRTOS.h>
#include <freertos/queue.h>

class TuBitBleOta {
 public:
  enum State : uint8_t { IDLE=0, RECEIVING=1, VERIFIED=2, ERROR=3, LOCKED=4 };
  enum Error : uint8_t { NONE=0, BAD_PACKET=1, NO_SLOT=2, TOO_LARGE=3,
    BEGIN_FAILED=4, BAD_OFFSET=5, WRITE_FAILED=6, INCOMPLETE=7,
    VERIFY_FAILED=8, TIMEOUT=9, QUEUE_FULL=10, WINDOW_CLOSED=11,
    NOT_STARTED=12, DISCONNECTED=13, BUSY=14, DEFLATE_FAILED=15, NO_MEMORY=16 };

  static constexpr const char *SERVICE="a7b10000-6c37-4a1e-8b3b-e68b711ce001";
  static constexpr const char *CONTROL="a7b10001-6c37-4a1e-8b3b-e68b711ce001";
  static constexpr const char *DATA="a7b10002-6c37-4a1e-8b3b-e68b711ce001";
  static constexpr const char *STATUS="a7b10003-6c37-4a1e-8b3b-e68b711ce001";
  static constexpr const char *INFO="a7b10004-6c37-4a1e-8b3b-e68b711ce001";
  static constexpr uint32_t WINDOW_MS=300000, INACTIVITY_MS=30000;
  static constexpr size_t MAX_DATA=508;

  bool begin(const char *version) {
    if (queue_) return false;
    version_=version;
    boot_=esp_random();
    openedAt_=millis();
    queue_=xQueueCreate(32,sizeof(Packet));
    if (!queue_) return false;
    const esp_partition_t *slot=esp_ota_get_next_update_partition(nullptr);
    const esp_partition_t *current=esp_ota_get_running_partition();
    capacity_=(slot && current && slot->address!=current->address) ? slot->size : 0;
    if (!capacity_) { state_=ERROR; error_=NO_SLOT; }
    uint64_t mac=ESP.getEfuseMac();
    char name[30];
    snprintf(name,sizeof(name),"TUbitV2-OTA-%06X",(unsigned)(mac & 0xFFFFFF));
    BLEDevice::init(name);
    BLEDevice::setMTU(517);
    server_=BLEDevice::createServer();
    serverCallbacks_.owner=this;
    server_->setCallbacks(&serverCallbacks_);
    BLEService *service=server_->createService(SERVICE);
    controlCallbacks_.owner=dataCallbacks_.owner=this;
    controlCallbacks_.kind=1;
    dataCallbacks_.kind=2;
    auto *control=service->createCharacteristic(CONTROL,BLECharacteristic::PROPERTY_WRITE);
    control->setCallbacks(&controlCallbacks_);
    auto *data=service->createCharacteristic(DATA,BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR);
    data->setCallbacks(&dataCallbacks_);
    status_=service->createCharacteristic(STATUS,BLECharacteristic::PROPERTY_READ | BLECharacteristic::PROPERTY_NOTIFY);
    statusConfig_=new BLE2902();
    status_->addDescriptor(statusConfig_);
    info_=service->createCharacteristic(INFO,BLECharacteristic::PROPERTY_READ);
    infoCallbacks_.owner=this;
    info_->setCallbacks(&infoCallbacks_);
    sketchMd5_=ESP.getSketchMD5();
    publishInfo();
    publish();
    service->start();
    BLEAdvertising *advertising=BLEDevice::getAdvertising();
    advertising->addServiceUUID(SERVICE);
    advertising->setScanResponse(true);
    advertising->start();
    Serial.printf("BLE OTA %s | %s | slot %lu bytes\n",version,name,(unsigned long)capacity_);
    return capacity_!=0;
  }

  // All flash writes run here, never on the Bluetooth stack task.
  void poll() {
    if (!queue_) return;
    if (lost_.exchange(false)) {
      xQueueReset(queue_);
      if (state_==RECEIVING) fail(DISCONNECTED);
      advertiseAt_=millis()+300;
    }
    if (advertiseAt_ && (int32_t)(millis()-advertiseAt_)>=0) {
      advertiseAt_=0;
      BLEDevice::startAdvertising();
    }
    if (overflow_.exchange(false) && state_!=VERIFIED) fail(QUEUE_FULL);
    Packet packet;
    for (int i=0;i<16 && xQueueReceive(queue_,&packet,0)==pdTRUE;i++) {
      if (!connected_.load() || packet.connection!=connection_.load()) continue;
      if (state_==VERIFIED) continue;
      if (packet.kind==1) command(packet);
      else receive(packet);
    }
    if (state_==RECEIVING && (uint32_t)(millis()-lastData_)>INACTIVITY_MS) fail(TIMEOUT);
    if (progressPending_ && uint32_t(millis()-progressPendingAt_)>=12) notifyStatus();
    if (state_==IDLE && !windowOpen()) { state_=LOCKED; publish(); }
    if (rebootAt_ && (int32_t)(millis()-rebootAt_)>=0) ESP.restart();
  }
  State state() const { return state_; }
  uint8_t error() const { return error_; }
  uint32_t received() const { return written_; }
  uint32_t expected() const { return imageSize_; }
  const char *version() const { return version_; }

 private:
  // tinfl keeps its history in a 32 KiB ring. Only newly decoded bytes go to Update.
  struct Inflate {
    tinfl_decompressor decoder{};
    uint8_t dictionary[TINFL_LZ_DICT_SIZE]{};
    bool finished=false;

    template<class Write>
    Error push(const uint8_t *input, size_t length, bool finalPacket,
               uint32_t imageSize, uint32_t &written, Write write) {
      if (finished) return DEFLATE_FAILED;
      const uint32_t flags = TINFL_FLAG_PARSE_ZLIB_HEADER |
        (finalPacket ? 0 : TINFL_FLAG_HAS_MORE_INPUT);
      for (;;) {
        const size_t position = written % sizeof(dictionary);
        size_t consumed = length;
        size_t produced = sizeof(dictionary) - position;
        const tinfl_status status = tinfl_decompress(&decoder, input, &consumed,
          dictionary, dictionary + position, &produced, flags);
        if (status < 0 || produced > imageSize - written) return DEFLATE_FAILED;
        if (produced && !write(dictionary + position, produced)) return WRITE_FAILED;
        written += produced;
        input += consumed;
        length -= consumed;
        if (status == TINFL_STATUS_DONE) {
          finished = finalPacket && length == 0 && written == imageSize;
          return finished ? NONE : DEFLATE_FAILED;
        }
        if (status == TINFL_STATUS_NEEDS_MORE_INPUT) {
          return !finalPacket && length == 0 ? NONE : DEFLATE_FAILED;
        }
        if (status != TINFL_STATUS_HAS_MORE_OUTPUT || (!consumed && !produced)) {
          return DEFLATE_FAILED;
        }
      }
    }
  };
  struct Packet { uint16_t length,connection; uint8_t kind; uint8_t bytes[MAX_DATA+4]; };
  struct WriteCallbacks : BLECharacteristicCallbacks {
    TuBitBleOta *owner=nullptr;
    uint8_t kind=0;
    void onWrite(BLECharacteristic *characteristic,esp_ble_gatts_cb_param_t *param) override {
      // A long ATT write is delivered on EXEC_WRITE, whose union has a different layout.
      uint16_t id=owner->connection_.load();
      if (!owner->connected_.load()) return;
      String value=characteristic->getValue();
      Packet packet{};
      packet.kind=kind; packet.connection=id;
      if (value.length()>sizeof(packet.bytes)) { owner->overflow_=true; return; }
      packet.length=value.length();
      memcpy(packet.bytes,value.c_str(),packet.length);
      if (xQueueSend(owner->queue_,&packet,0)!=pdTRUE) owner->overflow_=true;
    }
  } controlCallbacks_,dataCallbacks_;
  struct ServerCallbacks : BLEServerCallbacks {
    TuBitBleOta *owner=nullptr;
    void onConnect(BLEServer *server,esp_ble_gatts_cb_param_t *param) override {
      if (owner->connected_.load()) { server->disconnect(param->connect.conn_id); return; }
      owner->statusConfig_->setNotifications(false);
      owner->connection_=param->connect.conn_id;
      owner->connected_=true;
      server->updateConnParams(param->connect.remote_bda,6,12,0,400);
    }
    void onDisconnect(BLEServer *,esp_ble_gatts_cb_param_t *param) override {
      if (param->disconnect.conn_id!=owner->connection_.load()) return;
      owner->connected_=false;
      owner->lost_=true;
    }
  } serverCallbacks_;
  struct InfoCallbacks : BLECharacteristicCallbacks {
    TuBitBleOta *owner=nullptr;
    void onRead(BLECharacteristic *,esp_ble_gatts_cb_param_t *) override { owner->publishInfo(); }
  } infoCallbacks_;
  QueueHandle_t queue_=nullptr;
  BLEServer *server_=nullptr;
  BLECharacteristic *status_=nullptr;
  BLE2902 *statusConfig_=nullptr;
  BLECharacteristic *info_=nullptr;
  String sketchMd5_;
  std::atomic<bool> connected_{false},lost_{false},overflow_{false};
  std::atomic<uint16_t> connection_{0};
  State state_=IDLE;
  uint8_t error_=NONE;
  uint32_t received_=0,expected_=0,capacity_=0,boot_=0,session_=0;
  uint32_t written_=0,imageSize_=0;
  bool progressPending_=false;
  uint8_t packetsSinceNotify_=0;
  uint32_t progressPendingAt_=0;
  std::unique_ptr<Inflate> inflate_;
  uint32_t openedAt_=0,lastData_=0,rebootAt_=0,advertiseAt_=0;
  const char *version_="unknown";
  static uint32_t read32(const uint8_t *p) {
    return uint32_t(p[0]) | uint32_t(p[1])<<8 | uint32_t(p[2])<<16 | uint32_t(p[3])<<24;
  }
  static void put32(uint8_t *p,uint32_t n) { for (int i=0;i<4;i++) p[i]=n>>(i*8); }
  bool windowOpen() const { return uint32_t(millis()-openedAt_)<WINDOW_MS; }
  void publishInfo() {
    uint16_t mtu=connected_.load() ? server_->getPeerMTU(connection_.load()) : 23;
    String json=String("{\"protocol\":1,\"product\":\"TUbitV2\",\"marker\":\"TUBIT-BLE-OTA/1\",\"version\":\"")+
      version_+"\",\"slot\":"+capacity_+",\"flash\":"+ESP.getFlashChipSize()+
      ",\"boot\":"+boot_+",\"md5\":\""+sketchMd5_+"\",\"wnr\":true,\"mtu\":"+mtu+
      ",\"maxData\":508,\"burst\":24,\"queue\":32,\"deflate\":true,\"notify\":true}";
    if (info_) info_->setValue(json);
  }
  void notifyStatus() {
    progressPending_=false;
    packetsSinceNotify_=0;
    if (connected_.load() && statusConfig_->getNotifications()) status_->notify();
  }
  void publish(bool dataProgress=false) {
    uint8_t bytes[20]={1,uint8_t(state_),error_,uint8_t(windowOpen())};
    put32(bytes+4,received_); put32(bytes+8,expected_);
    put32(bytes+12,boot_); put32(bytes+16,session_);
    if (!status_) return;
    status_->setValue(bytes,sizeof(bytes));
    if (!dataProgress) { notifyStatus(); return; }
    if (!connected_.load() || !statusConfig_->getNotifications()) return;
    if (!progressPending_) {
      progressPendingAt_=millis();
      progressPending_=true;
    }
    if (++packetsSinceNotify_>=12 || received_==expected_) notifyStatus();
  }
  void fail(uint8_t error) {
    if (Update.isRunning()) Update.abort();
    inflate_.reset();
    state_=ERROR; error_=error;
    publish();
    Serial.printf("BLE OTA error %u, bytes %lu/%lu\n",error,(unsigned long)received_,(unsigned long)expected_);
  }
  void command(const Packet &p) {
    if (p.length==1 && p.bytes[0]==2) { // ABORT; caller must wait for new session number.
      if (Update.isRunning()) Update.abort();
      inflate_.reset();
      received_=expected_=0; ++session_; error_=NONE;
      written_=imageSize_=0;
      state_=windowOpen() ? IDLE : LOCKED;
      publish(); return;
    }
    const bool compressed = p.length==23 && p.bytes[0]==4;
    if ((p.length==20 && p.bytes[0]==1) || compressed) {
      // Both BEGIN commands carry the original size and MD5. Command 4
      // appends the zlib stream size. DATA offsets and status count wire bytes.
      if (state_==RECEIVING) { fail(BUSY); return; }
      if (!windowOpen()) { fail(WINDOW_CLOSED); return; }
      if (!capacity_) { fail(NO_SLOT); return; }
      uint32_t size=uint32_t(p.bytes[1]) | uint32_t(p.bytes[2])<<8 | uint32_t(p.bytes[3])<<16;
      if (size<288 || size>capacity_) { fail(TOO_LARGE); return; }
      const uint32_t wireSize = compressed
        ? uint32_t(p.bytes[20]) | uint32_t(p.bytes[21])<<8 | uint32_t(p.bytes[22])<<16
        : size;
      if (compressed && (wireSize < 8 || wireSize >= size)) { fail(BAD_PACKET); return; }
      if (Update.isRunning()) Update.abort();
      inflate_.reset();
      if (compressed) {
        inflate_.reset(new (std::nothrow) Inflate);
        if (!inflate_) { fail(NO_MEMORY); return; }
        tinfl_init(&inflate_->decoder);
      }
      received_=written_=0; expected_=wireSize; imageSize_=size; ++session_; error_=NONE;
      char md5[33];
      for (int i=0;i<16;i++) snprintf(md5+2*i,3,"%02x",p.bytes[4+i]);
      if (!Update.begin(size,U_FLASH)) { fail(BEGIN_FAILED); return; }
      if (!Update.setMD5(md5)) { fail(BAD_PACKET); return; }
      state_=RECEIVING; lastData_=millis(); publish(); return;
    }
    if (p.length==1 && p.bytes[0]==3) { // END: exact size and MD5 must both match.
      if (state_!=RECEIVING) { fail(NOT_STARTED); return; }
      if (received_!=expected_ || written_!=imageSize_ || (inflate_ && !inflate_->finished)) {
        fail(INCOMPLETE); return;
      }
      if (!Update.end(false)) { fail(VERIFY_FAILED); return; }
      inflate_.reset();
      state_=VERIFIED; error_=NONE; publish();
      Serial.println("BLE OTA verified; rebooting in 2 seconds");
      rebootAt_=millis()+2000; return;
    }
    fail(BAD_PACKET);
  }
  void receive(Packet &p) {
    if (state_!=RECEIVING) { if (state_!=ERROR) fail(NOT_STARTED); return; }
    if (p.length<5 || p.length>MAX_DATA+4) { fail(BAD_PACKET); return; }
    if (read32(p.bytes)!=received_) { fail(BAD_OFFSET); return; }
    uint32_t length=p.length-4;
    if (length>expected_-received_) { fail(TOO_LARGE); return; }
    if (inflate_) {
      const Error error = inflate_->push(p.bytes+4, length, length==expected_-received_,
        imageSize_, written_, [](uint8_t *data, size_t size) { return Update.write(data,size)==size; });
      if (error != NONE) { fail(error); return; }
    } else {
      if (Update.write(p.bytes+4,length)!=length) { fail(WRITE_FAILED); return; }
      written_+=length;
    }
    received_+=length; lastData_=millis(); publish(true);
  }
};

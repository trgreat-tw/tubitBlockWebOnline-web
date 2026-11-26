// SPDX-License-Identifier: GPL-3.0-or-later
#ifndef TUBITBLOCK_TU_DHT_H
#define TUBITBLOCK_TU_DHT_H

#include <Arduino.h>

#if defined(ARDUINO_ARCH_ESP32) || defined(ESP32)
#include <DHTesp.h>

class TuDHT {
public:
  TuDHT(uint8_t pin, uint8_t model) : pin_(pin), model_(model) {}

  void begin() {
    // DHT21 and DHT22 share the same 16-bit temperature/humidity wire format.
    sensor_.setup(pin_, model_ == 11 ? DHTesp::DHT11 : DHTesp::DHT22);
    initialized_ = true;
    sampled_ = false;
  }

  float readHumidity() {
    if (!initialized_) return NAN;
    const float value = sensor_.getHumidity();
    recordStatus();
    return value;
  }

  float readTemperature(bool fahrenheit = false) {
    if (!initialized_) return NAN;
    const float value = sensor_.getTemperature();
    recordStatus();
    return fahrenheit ? DHTesp::toFahrenheit(value) : value;
  }

  const char *getReadStatusText() const {
    if (!sampled_) return "NOT_READ_YET";
    switch (lastError_) {
    case DHTesp::ERROR_NONE: return "OK";
    case DHTesp::ERROR_TIMEOUT: return "TIMEOUT";
    case DHTesp::ERROR_CHECKSUM: return "CHECKSUM_FAILED";
    }
    return "UNKNOWN";
  }

  const char *getBackendName() const { return "DHTesp"; }

private:
  void recordStatus() {
    lastError_ = sensor_.getStatus();
    sampled_ = true;
  }

  DHTesp sensor_;
  uint8_t pin_;
  uint8_t model_;
  bool initialized_ = false;
  bool sampled_ = false;
  DHTesp::DHT_ERROR_t lastError_ = DHTesp::ERROR_NONE;
};

#else
#include <DHT.h>

class TuDHT : public DHT {
public:
  TuDHT(uint8_t pin, uint8_t model) : DHT(pin, model) {}
  const char *getBackendName() const { return "Adafruit DHT"; }
};
#endif

#endif

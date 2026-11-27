#include <Arduino.h>
#include "TuBitMotorStop.h"
#include "TuBitWifiOta.h"

#ifndef TUBIT_OTA_LAB_BUILD
#define TUBIT_OTA_LAB_BUILD "A"
#endif

namespace {
constexpr char labVersion[] = TUBIT_OTA_LAB_BUILD;
bool motorsStopped = false;
}

void setup() {
  motorsStopped = TuBitMotorStop::atBoot();
  Serial.begin(115200);
  if (!motorsStopped) {
    Serial.println("Startup halted: motor brake could not be verified.");
    return;
  }
  TuBitWifiOta::begin(labVersion);
}

void loop() {
  if (motorsStopped) TuBitWifiOta::poll();
  delay(2);
}

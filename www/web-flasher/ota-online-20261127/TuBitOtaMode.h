#pragma once
#include <Arduino.h>
inline bool tubitWifiOtaButtonHeld() {
  constexpr uint8_t button = 2;
  constexpr uint32_t holdMs = 2000;
  pinMode(button, INPUT_PULLUP);
  delay(5);
  const uint32_t start = millis();
  while (digitalRead(button) == LOW) {
    if (millis() - start >= holdMs) return true;
    delay(10);
  }
  return false;
}

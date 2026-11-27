#pragma once
#include <Wire.h>

namespace TuBitMotorStop {

constexpr uint8_t address = 0x40;
constexpr uint8_t modeRegister = 0x00;
constexpr uint8_t firstMotorRegister = 0x06;
constexpr uint8_t motorChannels = 8;
constexpr uint8_t bytesPerChannel = 4;
constexpr uint8_t autoIncrementBit = 0x20;
constexpr uint8_t sleepBit = 0x10;
constexpr uint8_t restartBit = 0x80;
constexpr uint8_t fullOnBit = 0x10;

inline bool writeRegisters(uint8_t reg, const uint8_t *bytes, size_t count) {
  Wire.beginTransmission(address);
  Wire.write(reg);
  Wire.write(bytes, count);
  return Wire.endTransmission() == 0;
}

inline bool readRegisters(uint8_t reg, size_t count) {
  Wire.beginTransmission(address);
  Wire.write(reg);
  return Wire.endTransmission(false) == 0 && Wire.requestFrom(address, count) == count;
}

inline bool brakeAndVerify() {
  if (!readRegisters(modeRegister, 1)) return false;
  const uint8_t oldMode = Wire.read();
  const uint8_t autoIncrementMode = (oldMode | autoIncrementBit) & ~restartBit;
  if (!(oldMode & autoIncrementBit) && !writeRegisters(modeRegister, &autoIncrementMode, 1)) return false;

  // TuBitCore brakes with both H-bridge inputs high. Channels 8–15 are servos.
  uint8_t brake[motorChannels * bytesPerChannel] = {};
  for (size_t channel = 0; channel < motorChannels; ++channel) {
    brake[channel * bytesPerChannel + 1] = fullOnBit;
  }
  if (!writeRegisters(firstMotorRegister, brake, sizeof(brake))) return false;

  if (oldMode & sleepBit) {
    // Preload the brake state before waking the oscillator, leaving RESTART clear.
    const uint8_t awakeMode = autoIncrementMode & ~sleepBit;
    if (!writeRegisters(modeRegister, &awakeMode, 1)) return false;
    delayMicroseconds(500);
    if (!writeRegisters(firstMotorRegister, brake, sizeof(brake))) return false;
  }

  if (!readRegisters(firstMotorRegister, sizeof(brake))) return false;
  for (const uint8_t expected : brake) {
    if (Wire.read() != expected) return false;
  }
  return true;
}

inline bool atBoot() {
  if (!Wire.begin(21, 22, 100000)) return false;
  const uint16_t previousTimeout = Wire.getTimeOut();
  Wire.setTimeOut(20);
  constexpr uint8_t attempts = 3;
  bool stopped = false;
  for (uint8_t attempt = 0; attempt < attempts && !stopped; ++attempt) {
    if (attempt > 0) delay(10);
    stopped = brakeAndVerify();
  }
  Wire.setTimeOut(previousTimeout);
  Wire.end();
  return stopped;
}

} // namespace TuBitMotorStop

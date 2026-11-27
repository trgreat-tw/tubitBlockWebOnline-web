#pragma once
#include <Wire.h>

namespace TuBitBootScreen {

constexpr uint8_t address = 0x3C;
constexpr uint8_t width = 128;
constexpr uint8_t glyphs[][5] = {
  {0x46, 0x49, 0x49, 0x49, 0x31}, // S
  {0x01, 0x01, 0x7F, 0x01, 0x01}, // T
  {0x7E, 0x09, 0x09, 0x09, 0x7E}, // A
  {0x7F, 0x09, 0x19, 0x29, 0x46}, // R
  {0x3E, 0x41, 0x41, 0x41, 0x3E}, // O
};

inline bool send(uint8_t control, const uint8_t *bytes, size_t count) {
  Wire.beginTransmission(address);
  Wire.write(control);
  Wire.write(bytes, count);
  return Wire.endTransmission() == 0;
}

inline bool initialize() {
  // SH1106, 128×64 panel, internal DC/DC supply, normal display orientation.
  constexpr uint8_t init[] = {
    0xAE, 0xD5, 0x80, 0xA8, 0x3F, 0xD3, 0x00, 0x40, 0xAD, 0x8B,
    0xA1, 0xC8, 0xDA, 0x12, 0x81, 0x80, 0xD9, 0x1F, 0xDB, 0x40,
    0x33, 0xA6, 0xA4,
  };
  return send(0x00, init, sizeof(init));
}

inline bool draw(bool otaMode) {
  if (!initialize()) return false;

  constexpr uint8_t start[] = {0, 1, 2, 3, 1};
  constexpr uint8_t ota[] = {4, 1, 2};
  constexpr uint8_t scale = 3;
  constexpr uint8_t advance = 6 * scale;
  constexpr uint8_t rowOffset = 5; // Visible rows 21–41.
  const uint8_t *text = otaMode ? ota : start;
  const uint8_t length = otaMode ? sizeof(ota) : sizeof(start);
  const uint8_t left = (width - (length * advance - scale)) / 2;

  for (uint8_t page = 0; page < 8; ++page) {
    uint8_t columns[width] = {};
    if (page >= 2 && page <= 5) {
      const uint8_t shift = (page - 2) * 8;
      for (uint8_t letter = 0; letter < length; ++letter) {
        const uint8_t *glyph = glyphs[text[letter]];
        for (uint8_t column = 0; column < 5; ++column) {
          uint32_t pixels = 0;
          for (uint8_t row = 0; row < 7; ++row) {
            if (glyph[column] & (1 << row)) pixels |= 7UL << (rowOffset + row * scale);
          }
          for (uint8_t copy = 0; copy < scale; ++copy) {
            columns[left + letter * advance + column * scale + copy] = pixels >> shift;
          }
        }
      }
    }
    // The 128 visible columns start at column 2 of the SH1106's RAM.
    const uint8_t position[] = {uint8_t(0xB0 | page), 0x10, 0x02};
    if (!send(0x00, position, sizeof(position))) return false;
    constexpr uint8_t chunk = 16;
    for (uint8_t column = 0; column < width; column += chunk) {
      if (!send(0x40, columns + column, chunk)) return false;
    }
  }

  delay(100);
  constexpr uint8_t displayOn = 0xAF;
  return send(0x00, &displayOn, 1);
}

inline bool show(bool otaMode) {
  if (!Wire.begin(21, 22, 100000)) return false;
  const bool shown = draw(otaMode);
  Wire.end();
  return shown;
}

inline const uint8_t *smallGlyph(char character) {
  if (character >= 'a' && character <= 'z') character -= 'a' - 'A';
  constexpr static char characters[] = "0123456789ABCDEFHIKLNOPRSTUW-.";
  constexpr static uint8_t shapes[][5] = {
    {0x3e,0x51,0x49,0x45,0x3e}, {0,0x42,0x7f,0x40,0}, {0x62,0x51,0x49,0x49,0x46},
    {0x22,0x49,0x49,0x49,0x36}, {0x18,0x14,0x12,0x7f,0x10}, {0x2f,0x49,0x49,0x49,0x31},
    {0x3e,0x49,0x49,0x49,0x32}, {0x01,0x01,0x71,0x09,0x07}, {0x36,0x49,0x49,0x49,0x36},
    {0x26,0x49,0x49,0x49,0x3e}, {0x7e,0x09,0x09,0x09,0x7e}, {0x7f,0x49,0x49,0x49,0x36},
    {0x3e,0x41,0x41,0x41,0x22}, {0x7f,0x41,0x41,0x22,0x1c}, {0x7f,0x49,0x49,0x49,0x41},
    {0x7f,0x09,0x09,0x09,0x01}, {0x7f,0x08,0x08,0x08,0x7f}, {0,0x41,0x7f,0x41,0},
    {0x7f,0x08,0x14,0x22,0x41}, {0x7f,0x40,0x40,0x40,0x40}, {0x7f,0x04,0x08,0x10,0x7f}, {0x3e,0x41,0x41,0x41,0x3e},
    {0x7f,0x09,0x09,0x09,0x06}, {0x7f,0x09,0x19,0x29,0x46}, {0x46,0x49,0x49,0x49,0x31},
    {0x01,0x01,0x7f,0x01,0x01}, {0x3f,0x40,0x40,0x40,0x3f}, {0x3f,0x40,0x30,0x40,0x3f},
    {0,0x08,0x08,0x08,0}, {0,0x60,0x60,0,0},
  };
  static_assert(sizeof(characters) - 1 == sizeof(shapes) / sizeof(shapes[0]));
  if (character == ' ') return nullptr;
  const char *found = strchr(characters, character);
  return found && *found ? shapes[found - characters] : nullptr;
}

inline bool writeNetworkPage(uint8_t page, const char *line) {
  const uint8_t scale = page == 3 ? 1 : 2;
  const size_t count = min(strlen(line), size_t(width / (6 * scale)));
  const size_t left = (width - count * 6 * scale) / 2;
  uint8_t columns[width] = {};
  for (size_t letter = 0; letter < count; ++letter) {
    const uint8_t *glyph = smallGlyph(line[letter]);
    if (!glyph) continue;
    for (uint8_t column = 0; column < 5; ++column) {
      uint16_t pixels = 0;
      for (uint8_t row = 0; row < 7; ++row) {
        if (glyph[column] & (1 << row)) pixels |= (scale == 2 ? 3U : 1U) << (row * scale);
      }
      for (uint8_t copy = 0; copy < scale; ++copy) {
        columns[left + letter * 6 * scale + column * scale + copy] = pixels >> (page == 1 || page == 6 ? 8 : 0);
      }
    }
  }
  const uint8_t position[] = {uint8_t(0xB0 | page), 0x10, 0x02};
  bool ok = send(0x00, position, sizeof(position));
  for (uint8_t column = 0; ok && column < width; column += 16) ok = send(0x40, columns + column, 16);
  return ok;
}

inline bool network(const char *title, const char *addressText, const char *code) {
  if (!Wire.begin(21, 22, 100000)) return false;
  bool ok = initialize();
  for (uint8_t page = 0; ok && page < 8; ++page) {
    const char *line = page < 2 ? title : page == 3 ? addressText : page == 5 || page == 6 ? code : "";
    ok = writeNetworkPage(page, line);
  }
  constexpr uint8_t displayOn = 0xAF;
  if (ok) ok = send(0x00, &displayOn, 1);
  Wire.end();
  return ok;
}

inline bool networkFooter(const char *text) {
  if (!Wire.begin(21, 22, 100000)) return false;
  const bool ok = writeNetworkPage(5, text) && writeNetworkPage(6, text);
  Wire.end();
  return ok;
}

} // namespace TuBitBootScreen

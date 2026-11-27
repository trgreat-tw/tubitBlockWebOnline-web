# TU:bit V2 Wi‑Fi OTA 0.4.5（8 MB）

1. 在 Wi‑Fi OTA 畫面按一下 A 進入 SET WIFI。OLED 會顯示 TuBit-WIFI 熱點名稱和密碼。
2. 用手機或平板加入該熱點。系統可能自動顯示 Wi‑Fi 登入或設定視窗。也可在瀏覽器開啟 http://192.168.4.1/。
3. 從「附近的 Wi-Fi」選擇 2.4 GHz 網路，輸入密碼，再按「讓板子加入 Wi-Fi」。若清單未出現該網路，可重新掃描或手動輸入名稱。
4. OLED 顯示 IP 和配對碼後，把手機或平板切回原本的 Wi-Fi，再用 TUbitBlock 連線。

USB 完整映像為 `USB_FIRST_A_0x0000.bin`，起始位址 `0x0000`。APP-A／APP-B 用於已有相容 8 MB 分割表的板子。Arduino 原始碼使用 ESP32 Core 3.1.3。

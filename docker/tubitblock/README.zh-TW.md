# TUbitBlock 正式編譯器

2026-11-28 的正式環境使用 Arduino CLI 1.6.0、ESP32 Core 3.1.3 和 Arduino AVR Core 1.8.6。Docker 映像標籤是 `tubitblock-compiler:cli160-production-20261128`，部署映像 ID 是 `sha256:8f9459f3de5705d34b94aa347014ee94e3738a4147cbead9a4ba38b7e491e12b`。

## 編譯快取

一般 USB 編譯共用 Arduino CLI 核心快取 `/tmp/tubitblock-cli160-cache`。OTA 啟動暖機由 `compiler-server/server.js` 的 `warmOtaProfiles()` 執行。`compiler-server/ota-compile-cache.js` 依 OTA 模式、完整 FQBN 及函式庫路徑與版本狀態選擇快取。

正式 Compose 將 `ota-warmup-production-20261128.json` 以唯讀方式掛載到容器的 `/app/ota-warmup.json`。它保留一般藍牙 OTA 4 MB、8 MB 與 Wi-Fi OTA 8 MB，再加入藍牙 OTA＋OLED 4 MB、8 MB 暖機。兩組 OLED 暖機都使用 `esp32:esp32:esp32` 加上對應的 Flash 與分區設定。ESP32-C3 已驗證 USB 編譯，現行 OTA 暖機清單只涵蓋 ESP32 的上述組合。

## 還原與重建

原樣還原時，在 NAS 載入備份的 `compiler-image.tar.gz`。依 `compose.yaml` 準備兩個函式庫目錄，並將部署用暖機檔放在 `/volume1/docker/tubitblock/ota-warmup-production-20261128.json`。正式容器的 HTTP 埠只映射至 NAS 的 `127.0.0.1:3001`。網站二個虛擬主機及 WebStation 編譯片段的 `/boards` 和 `/compile` 代理應指向此埠。完整的正式 Nginx 檔案與部署資料存於 NAS 和本機封存。

~~~sh
docker image load -i compiler-image.tar.gz
docker compose up -d compiler
curl -fsS http://127.0.0.1:3001/
~~~

若需重建映像，先準備基底 `tubitblock-compiler:ota-wifi-cache-20261127`，再從 `docker/tubitblock/` 使用以下命令。Dockerfile 校驗官方 CLI 封存檔的 SHA-256，再初始化已安裝核心；正式部署的唯讀掛載會提供五組暖機。

~~~sh
docker build --pull=false -f Dockerfile.overlay -t tubitblock-compiler:cli160-production-20261128 .
~~~

切換後已驗證正式站的 359 個板型清單、ESP32／ESP32-C3 USB 編譯與模擬燒錄、Uno HEX、藍牙 OTA＋OLED 4 MB／8 MB，以及 Wi-Fi OTA 8 MB 的直傳及相容頁模擬上傳。實機燒錄尚未驗證。

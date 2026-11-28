# TUbitBlock 正式編譯器

2026-11-28 的正式環境使用 Arduino CLI 1.6.0、ESP32 Core 3.1.3 和 Arduino AVR Core 1.8.6。Docker 映像標籤為 `tubitblock-compiler:cli160-production-20261128`，部署映像 ID 為 `sha256:8f9459f3de5705d34b94aa347014ee94e3738a4147cbead9a4ba38b7e491e12b`。

容器啟動時預編譯藍牙 OTA 4 MB、8 MB 和 Wi-Fi OTA 8 MB。一般編譯共用 CLI 的核心快取。`/boards` 維持原有 JSON 欄位，`/compile` 同時保留可讀的函式庫摘要、燒錄產物和位址。網站和 OTA 接收器版本沿用上一版。

原樣還原請在 NAS 載入備份的 `compiler-image.tar.gz`，再使用 `compose.yaml` 啟動服務。啟動前請準備 Compose 列出的兩個函式庫掛載目錄和網站反向代理。容器只綁定 NAS 的 `127.0.0.1:3000`。

~~~sh
docker image load -i compiler-image.tar.gz
docker compose up -d compiler
curl -fsS http://127.0.0.1:3000/
~~~

若需從原始碼重建，請在 `docker/tubitblock/` 執行以下指令，並先準備前一版基底映像 `tubitblock-compiler:ota-wifi-cache-20261127`。建置會校驗官方 CLI 封存檔的 SHA-256，並在啟動服務前完成已安裝核心的初始化。

~~~sh
docker build --pull=false -f Dockerfile.overlay -t tubitblock-compiler:cli160-production-20261128 .
~~~

正式站已驗證 V7RC 藍牙編譯、359 個板型，以及藍牙 OTA 4 MB、8 MB 和 Wi-Fi OTA 8 MB 的編譯與模擬傳輸。實機寫入不在這次驗證範圍內。

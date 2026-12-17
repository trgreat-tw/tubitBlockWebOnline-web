# TUbitBlock 正式編譯器

目前編譯器基準為 2026-12-06 的 Wi-Fi OTA 暖機修復。更新項目、正式測試結果和後台開發入口收錄在[版本說明](../../docs/releases/compiler-wifi-ota-20261206.zh-TW.md)。

正式 Docker 映像標籤為 `tubitblock-compiler:cli160-production-20261128`，映像 ID 為 `sha256:8f9459f3de5705d34b94aa347014ee94e3738a4147cbead9a4ba38b7e491e12b`。內含 Arduino CLI 1.6.0、ESP32 Core 3.1.3 和 Arduino AVR Core 1.8.6。

## 暖機與編譯路徑

`server.js` 在服務啟動時執行 `warmOtaProfiles()`。Compose 將 `ota-warmup-production-20261206.json` 唯讀掛載為 `/app/ota-warmup.json`。清單涵蓋一般藍牙 OTA 4 MB／8 MB、藍牙 OTA＋OLED 4 MB／8 MB，以及含 DNS、TuBitCore 與 OLED 的 Wi-Fi OTA 8 MB。一般 USB 編譯使用 Arduino CLI 的核心快取。

## 還原與重建

在 NAS 備妥 Compose 列出的函式庫目錄，以及 `/volume1/docker/tubitblock/ota-warmup-production-20261206.json`。原樣還原請使用備份的 `compiler-image.tar.gz`，確認五組 OTA 暖機完成，再將正式站 `/compile`、`/boards` 的代理切至 NAS 的 `127.0.0.1:3002`。原本的代理與 Compose 設定已備份，可用於回退。完整 Nginx 設定與網站封存存於 NAS 和本機備份。

~~~sh
docker image load -i compiler-image.tar.gz
docker compose up -d compiler
curl -fsS http://127.0.0.1:3002/
~~~

若要重建映像，先準備基底 `tubitblock-compiler:ota-wifi-cache-20261127`，再從 `docker/tubitblock/` 執行下列指令。Dockerfile 會校驗 CLI 封存檔的 SHA-256 並初始化核心。Compose 的唯讀掛載提供正式暖機設定。

~~~sh
docker build --pull=false -f Dockerfile.overlay -t tubitblock-compiler:cli160-production-20261128 .
~~~

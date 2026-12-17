# TUbitBlock Web Wi-Fi OTA 編譯修復

正式站於 2026-12-06 20:09 切換至新容器，20:11 完成驗證，均為台灣時間。備份分支保留同日的手機拖曳與雙指縮放更新，並包含本次正式編譯設定。

## 本次更新

- 將 ESP32 8 MB Wi-Fi OTA 的預編譯範例與正式網站的 OTA 程式對齊，涵蓋 `DNSServer`、ESP32 Async UDP、TuBitCore 與 OLED 相關函式庫。
- Docker Compose 將 `ota-warmup-production-20261206.json` 唯讀掛載到 `/app/ota-warmup.json`。其他四組藍牙 OTA 暖機使用既有設定。
- 正式編譯器使用 Arduino CLI 1.6.0、ESP32 Core 3.1.3 與 AVR Core 1.8.6。NAS 的 `/compile` 與 `/boards` 指向 `127.0.0.1:3002`，原容器與切換前的設定可供回退。

## 正式站驗證

| 測試 | 代表案例結果 |
| --- | --- |
| Wi-Fi OTA＋OLED 8 MB | 首次編譯到收到並校驗韌體約 15.6–16.9 秒。改顯示數字的重編約 7.4 秒，韌體 SHA-256 有變化。 |
| 一般 Wi-Fi OTA 8 MB | 首次編譯到收到並校驗韌體約 18.7 秒。直傳與相容頁模擬上傳通過。 |
| 藍牙 OTA＋OLED 4 MB／8 MB | 首次編譯、下載與檢查約 15–17 秒，重編及模擬傳輸通過。 |
| USB | ESP32／ESP32-C3 編譯約 3.5–5 秒，通過模擬燒錄。Uno、新舊 Nano 通過序列燒錄模擬，Mega 2560 通過 HEX 校驗。 |

時間為代表案例，驗證涵蓋編譯、產物校驗與模擬傳輸。實機燒錄尚未驗證。

## 後台開發交接

請從包含本文件的提交建立開發分支。先閱讀 `docker/tubitblock/README.zh-TW.md`，在本機或獨立 Docker 容器測試。正式部署由維護者確認後執行。

| 入口 | 後台實作時的用途 |
| --- | --- |
| `docker/tubitblock/compiler-server/server.js` | Express 的 `POST /compile`、`GET /boards`、函式庫路徑、編譯與產物回傳。函式庫放行須落在伺服器端。 |
| `docker/tubitblock/compiler-server/ota-compile-cache.js` | OTA 暖機與專案快取。導入權限後，須先檢查使用資格，再取用對應政策的快取。 |
| `www/index.html` 和 `www/web-flasher/` | 正式網站的瀏覽器入口與 USB、藍牙及 Wi-Fi OTA 路徑。備份包含可部署資產；重新建置完整 Webpack 套件需要對應的編輯器原始專案。 |
| `www/external-resources/` | 目前的裝置、擴充積木與函式庫資產。請確認實際載入入口和穩定識別碼，再設計放行清單。 |

下一步是加入帳號登入、角色控管及最高管理員的 Arduino 函式庫與 TUbitBlock 積木放行權限。驗收應涵蓋舊專案載入、角色權限、被撤回的資源及 USB、藍牙 OTA、Wi-Fi OTA 編譯。

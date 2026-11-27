import {md5} from './ble-ota.js';

export const receiverVersion = '0.3.3';

const receiverImages = new Map([
  [4, {
    file:`TUbitV2-4MB-BLE-OTA-${receiverVersion}-0x0000.bin`,
    sha256:'0975d8201698196e86515d4b4b610b4837b7e4b138114249ebc4c7c7ce38202c',
    appBytes:1199856
  }],
  [8, {
    file:`TUbitV2-8MB-BLE-OTA-${receiverVersion}-Default-0x0000.bin`,
    sha256:'27d82c0dd326330c4b445998745bbced611e68c8622269b3ecf718ac61893e4d',
    appBytes:1447248
  }]
]);
export const wifiReceiverVersion = '0.4.5';
const wifiReceiverImage = {
  file:`TUbitV2-8MB-WiFi-OTA-${wifiReceiverVersion}-0x0000.bin`,
  sha256:'ce85f33e31e7f9cf67fb07dd1d3013acd577281b56e533ba5733429bf9519a4e',
  appBytes:1004816
};

function getReceiverImage(megabytes,version) {
  if (version===receiverVersion) return receiverImages.get(megabytes);
  if (version===wifiReceiverVersion && megabytes===8) return wifiReceiverImage;
}

const parts = [
  {address:0x1000, size:23488, name:'開機載入程式'},
  {address:0x8000, size:3072, name:'分割表'},
  {address:0xe000, size:8192, name:'OTA 啟動資料'}
];

export async function receiverFiles(bytes, megabytes, version=receiverVersion) {
  const image = getReceiverImage(megabytes,version);
  if (!image || bytes.length !== megabytes * 1024 * 1024) {
    throw new Error('下載的 OTA 完整映像大小不符。');
  }
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hash = Array.from(digest,byte=>byte.toString(16).padStart(2,'0')).join('');
  if (hash !== image.sha256) throw new Error(`下載的 ${version} 韌體校驗失敗，請重新載入後再試。`);
  // Use the four actual images, omitting the merged file's unused padding.
  const application = {address:0x10000, size:image.appBytes, name:'OTA 接收韌體'};
  return [...parts,application].map(({address,size,name})=>({address,name,data:bytes.subarray(address,address+size)}));
}

export async function verifyUsbTarget(loader, megabytes) {
  if (loader.chip?.CHIP_NAME !== 'ESP32') {
    const chip = loader.chip?.CHIP_NAME || '無法辨識';
    throw new Error(`偵測到 ${chip}。這份韌體適用 TU:bit V2 的 ESP32。`);
  }
  const kibibytes = await loader.getFlashSize();
  if (!Number.isInteger(kibibytes) || kibibytes <= 0) {
    throw new Error('無法讀取板子的 Flash 容量，已停止寫入。');
  }
  const actualMegabytes = kibibytes / 1024;
  if (actualMegabytes !== megabytes) {
    throw new Error(`選擇的是 ${megabytes} MB，但板子是 ${actualMegabytes} MB，已停止寫入。`);
  }
}

export async function installReceiver(port, megabytes, update, version=receiverVersion) {
  const image = getReceiverImage(megabytes,version);
  if (!image) throw new Error('請選擇適用於板子 Flash 容量的韌體版本。');
  if (!port.getInfo()?.usbVendorId) throw new Error('請選擇使用 USB 資料線連接的控制板。');
  update(`正在下載與檢查 ${version} 韌體…`,0);
  const path = `../../ota-firmware/${image.file}`;
  const response = await fetch(new URL(path,import.meta.url));
  if (!response.ok) throw new Error(`韌體下載失敗（HTTP ${response.status}）。`);
  const files = await receiverFiles(new Uint8Array(await response.arrayBuffer()), megabytes, version);
  update('正在連接 ESP32 並讀取 Flash 容量…',0);
  const flasher = new window.Esp32WebFlasher(null,() => {},port);
  await flasher.flashData(files,{
    beforeWrite:async loader=>{
      await verifyUsbTarget(loader, megabytes);
      update(`已確認 ${megabytes} MB Flash，開始寫入…`,0);
    },
    calculateMD5Hash:image=>md5(Uint8Array.from(image,char=>char.charCodeAt(0))),
    onProgress:(index,written,total)=>{
      const percent = Math.floor((index + written / total) * 100 / files.length);
      update(percent === 100 ? '已傳完，正在校驗並重開機…' : `正在寫入${files[index].name}… ${percent}%`,percent);
    }
  });
}

import {BleOta,assertFitsOta} from './ble-ota.js';
import {installReceiver,receiverVersion} from './bootstrap.js';
import {compileOnline,flashProfile} from './online-adapter.js';

const storageKey = 'tubitblock-ble-mode';
const headerSelector = '[class*="connection-modal_header_"]';
const titleSelector = '[class*="modal_header-item-title_"]';
const portSelector = '[class*="connection-modal_peripheral-tile-name-text_"]';
const enterOta = '先按住 RESET，再按住 BUTB。放開 RESET 後繼續按住 BUTB 約 2 秒，看到 OLED 顯示 OTA 就可以放開。';
let compileProject = globalThis.crypto?.randomUUID?.();

export function defaultBleMode(platform) {
  return platform.userAgentData?.mobile === true ||
    /Android|iPhone|iPad|iPod|Tablet|Windows Phone|Silk/i.test(platform.userAgent || '') ||
    (/Macintosh|MacIntel/i.test(`${platform.userAgent} ${platform.platform}`) && platform.maxTouchPoints > 1);
}

export function isTubitV2(label) {
  return /\btu\s*:?\s*bit\s*v\s*2\b/i.test(label || '');
}

function readMode() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) return saved === 'on';
  } catch {}
  return defaultBleMode(navigator);
}

function availabilityError() {
  if (!window.isSecureContext) return '請以受信任的 HTTPS 或本機 localhost 開啟測試站。';
  if (!navigator.bluetooth?.requestDevice) {
    return '此瀏覽器不支援 Web Bluetooth。請使用支援藍牙連線的瀏覽器，或關閉藍牙模式改用 USB。';
  }
  return '';
}

let enabled;
let owner = null;
let connecting = false;
let pendingOwner = null;
let uploading = false;
let installing = false;
let flashMegabytes = '';
let installStatus = {text:'',progress:0,error:false};
let log = () => {};
let showProgress = () => {};
const ota = new BleOta({log:message=>log(message),progress:progress=>showProgress(progress)});

function isSelected(label) {
  const title = document.querySelector(headerSelector)?.querySelector(titleSelector);
  return isTubitV2(title?.textContent || label);
}

function installUnavailable() {
  if (!window.isSecureContext || !navigator.serial?.requestPort) {
    return '請用電腦版 Chrome 或 Edge，開啟 localhost 或受信任的 HTTPS 網址安裝。';
  }
  if (owner && ota.device?.gatt.connected) return '請先中斷藍牙連線，再安裝韌體。';
  if (window.serialManager?.isOpen) return '請先中斷編輯器目前的 USB 連線，保留 USB 線插著。';
  if (connecting || uploading || window.tubitWebFlasherBusy?.()) {
    return '請等目前的編譯、連線或更新結束。';
  }
  return '';
}

async function installFromUsb() {
  if (installing) return;
  const unavailable = installUnavailable();
  const megabytes = Number(flashMegabytes);
  if (unavailable || (megabytes !== 4 && megabytes !== 8)) return;

  const update = (text, progress=0, error=false) => {
    installStatus = {text,progress,error};
    refreshModal();
  };
  installing = true;
  update('請在瀏覽器選擇控制板的 USB 序列埠。');
  try {
    // The chooser must be called within the original click.
    const port = await navigator.serial.requestPort();
    await installReceiver(port,megabytes,update);
    const nextStep = megabytes === 8
      ? `正常開機會執行預設程式。要進入 OTA，${enterOta}`
      : '板上 OLED 會顯示 OTA，可按「開始連線」搜尋 TUbitV2-OTA。';
    update(`${receiverVersion} 韌體已安裝並通過校驗。${nextStep}`,100);
  } catch (error) {
    if (error.name === 'NotFoundError') {
      update('已取消 USB 選擇。');
    } else {
      update(error.message || 'USB 燒錄失敗，請檢查接線與序列埠後再試。',0,true);
    }
  } finally {
    installing = false;
    refreshModal();
  }
}

function refreshInstaller(actions, header, modal) {
  let button = actions.querySelector('.tubit-ota-install');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'tubit-ota-install';
    button.textContent = '安裝 OTA 韌體';
    button.setAttribute('aria-controls','tubit-ota-install-panel');
    button.setAttribute('aria-expanded',String(installing));
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded',String(!expanded));
      refreshModal();
    });
    actions.append(button);
  }
  button.hidden = !enabled;
  button.disabled = installing;
  if (!enabled) button.setAttribute('aria-expanded','false');

  let panel = modal.querySelector('.tubit-ota-install-panel');
  if (button.getAttribute('aria-expanded') === 'false') {
    if (panel) panel.hidden = true;
    return;
  }

  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'tubit-ota-install-panel';
    panel.className = 'tubit-ota-install-panel';
    panel.setAttribute('aria-label','USB 安裝 OTA 韌體');
    panel.innerHTML = `
      <p>首次安裝請用 USB 資料線接上 TU:bit V2。安裝會覆寫控制板上的程式和分割表。</p>
      <div class="tubit-ota-install-controls">
        <label for="tubit-ota-flash-size">Flash 容量</label>
        <select id="tubit-ota-flash-size">
          <option value="">請選擇</option>
          <option value="4">4 MB</option>
          <option value="8">8 MB（含預設程式）</option>
        </select>
        <button type="button">選擇 USB 並燒錄</button>
      </div>
      <progress max="100" value="0" aria-label="USB 韌體燒錄進度" hidden></progress>
      <p class="tubit-ota-install-status" role="status"></p>`;
    const select = panel.querySelector('select');
    select.value = flashMegabytes;
    select.addEventListener('change', () => {
      flashMegabytes = select.value;
      installStatus = {text:'',progress:0,error:false};
      refreshModal();
    });
    panel.querySelector('button').addEventListener('click',installFromUsb);
    header.after(panel);
  }
  panel.hidden = false;
  const unavailable = installing ? '' : installUnavailable();
  panel.querySelector('select').disabled = installing;
  panel.querySelector('button').disabled = installing || Boolean(unavailable) || !flashMegabytes;
  const progress = panel.querySelector('progress');
  progress.hidden = !installing;
  progress.value = installStatus.progress;
  const status = panel.querySelector('.tubit-ota-install-status');
  const message = installStatus.text || unavailable;
  if (status.textContent !== message) status.textContent = message;
  status.classList.toggle('tubit-ota-install-error',installStatus.error);
}

function refreshModal() {
  const header = document.querySelector(headerSelector);
  const title = header?.querySelector(titleSelector);
  if (!isTubitV2(title?.textContent)) return;
  const modal = header.closest('[role="dialog"]') || header.parentElement;
  let actions = header.querySelector('.tubit-ota-header-actions');
  if (!actions) {
    actions = document.createElement('div');
    actions.className = 'tubit-ota-header-actions';
    title.after(actions);
  }
  let button = actions.querySelector('.tubit-ble-switch');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'tubit-ble-switch';
    button.setAttribute('role','switch');
    button.innerHTML = '<span>藍牙模式</span><span class="tubit-ble-track" aria-hidden="true"></span>';
    button.addEventListener('click', () => {
      enabled = !enabled;
      try { localStorage.setItem(storageKey,enabled?'on':'off'); } catch {}
      refreshModal();
    });
    actions.append(button);
  }
  button.setAttribute('aria-checked',String(enabled));
  button.disabled = installing || connecting || uploading || ota.device?.gatt.connected === true;
  refreshInstaller(actions,header,modal);

  const port = modal.querySelector(portSelector);
  if (port) {
    if (!port.dataset.tubitUsbName && /Web Serial/i.test(port.textContent)) {
      port.dataset.tubitUsbName = port.textContent;
    }
    if (port.dataset.tubitUsbName) {
      const name = enabled ? 'Web Bluetooth（藍牙 OTA）' : port.dataset.tubitUsbName;
      if (port.textContent !== name) port.textContent = name;
    }
  }

  let hint = modal.querySelector('.tubit-ble-hint');
  if (enabled) {
    if (!hint) {
      hint = document.createElement('p');
      hint.className = 'tubit-ble-hint';
      hint.setAttribute('role','status');
      header.after(hint);
    }
    const error = availabilityError();
    const text = error || (connecting ? '請在瀏覽器的藍牙選擇器選擇 TUbitV2-OTA。' : owner && ota.device?.gatt.connected
      ? `已連線 · ${ota.info.version} · ${flashProfile(ota.info.flash).label} Flash · OTA 可用 ${ota.info.slot.toLocaleString('en-US')} bytes · ${ota.info.notify===true && ota.status.properties?.notify?'支援板端通知':'輪詢'}`
      : `按「開始連線」並選擇 TUbitV2-OTA。使用 8 MB 整合版或已上傳新版程式時，${enterOta}`);
    if (hint.textContent !== text) hint.textContent = text;
    hint.classList.toggle('tubit-ble-hint-error',Boolean(error));
  } else {
    hint?.remove();
  }
}

async function connect(socket, onUnplug) {
  const unavailable = availabilityError();
  if (unavailable) throw new Error(unavailable);
  if (installing || connecting || uploading) throw new Error('請等待目前的 USB 或藍牙操作完成。');
  connecting = true;
  pendingOwner = socket;
  try {
    if (owner === socket && ota.device?.gatt.connected) return ota.info;
    if (ota.device?.gatt.connected) ota.device.gatt.disconnect();
    owner = null;
    // requestDevice is called by the renderer's existing Start Connection click.
    const info = await ota.connect();
    if (pendingOwner !== socket) throw new Error('藍牙連線已取消。');
    flashProfile(info.flash);
    assertFitsOta(1,info);
    if (info.deflate !== true) throw new Error(`請先安裝 ${receiverVersion} 接收器，再使用此測試站的壓縮藍牙 OTA。`);
    owner = socket;
    const device = ota.device;
    device.addEventListener('gattserverdisconnected', () => {
      if (owner !== socket || ota.device !== device || uploading) return;
      owner = null;
      onUnplug();
      refreshModal();
    });
    return info;
  } catch (error) {
    if (ota.device?.gatt.connected) ota.device.gatt.disconnect();
    if (error.name === 'NotFoundError') throw new Error('未選擇控制板。請確認板子已進入 OTA 模式，再選擇 TUbitV2-OTA。');
    throw error;
  } finally {
    connecting = false;
    pendingOwner = null;
    refreshModal();
  }
}

function disconnect(socket) {
  if (pendingOwner === socket) pendingOwner = null;
  if (owner !== socket) return;
  owner = null;
  ota.device?.gatt.disconnect();
  refreshModal();
}

async function upload(socket, source, params, endpoint, callbacks) {
  if (socket !== owner || !ota.device?.gatt.connected) {
    throw new Error('請先開啟連線視窗，選擇藍牙模式並連上 TUbitV2-OTA。');
  }
  if (installing || uploading) throw new Error('正在燒錄，請等這次更新完成。');
  uploading = true;
  log = callbacks.log;
  showProgress = callbacks.progress;
  refreshModal();
  try {
    const device = ota.device;
    const info = await ota.readInfo();
    if (info.deflate !== true) throw new Error(`控制板需要 ${receiverVersion} 壓縮接收器。`);
    const project = compileProject;
    const firmware = await compileOnline(source,{endpoint,info,params,log,compileProject:project});
    if (compileProject !== project) throw new Error('已切換專案，請重新上傳目前的程式。');
    if (owner !== socket || ota.device !== device || !device.gatt.connected) {
      throw new Error('編譯期間控制板已中斷，請重新連線後再上傳。');
    }
    return await ota.upload(firmware.bytes,{manifest:firmware.manifest,compress:true});
  } finally {
    uploading = false;
    if (owner === socket && !ota.device?.gatt.connected) {
      owner = null;
      callbacks.unplug();
    }
    log = () => {};
    showProgress = () => {};
    refreshModal();
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('tubitblock-project-loaded',()=>{
    compileProject = globalThis.crypto?.randomUUID?.();
  });
  enabled = readMode();
  window.tubitBleOta = {
    selected:label=>enabled && isSelected(label), isTubitV2, connect, disconnect, upload,
    connected:socket=>owner === socket && ota.device?.gatt.connected === true,
    installing:()=>installing
  };
  const observer = new MutationObserver(refreshModal);
  observer.observe(document.body,{childList:true,subtree:true,characterData:true});
  refreshModal();
}

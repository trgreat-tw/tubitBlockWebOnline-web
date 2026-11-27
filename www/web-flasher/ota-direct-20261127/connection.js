import {BleOta,assertFitsOta} from './ble-ota.js';
import {wifiReceiverVersion,installReceiver,receiverVersion} from './bootstrap.js';
import {compileOnline,flashProfile} from './online-adapter.js';
import {defaultWifiAddress,pairWifiBoard,readWifiBoard,rememberWifiPin,savedWifiAddress,savedWifiPin,uploadWifiFirmware,validWifiAddress} from './wifi-ota.js';
import {openBoardPage,usesPublicWifi} from './wifi-bridge.js';
import {openDirectWifi} from './wifi-direct.js';

const storageKey = 'tubitblock-local-ota-mode';
const modes = {usb:'USB',ble:'藍牙',wifi:'Wi-Fi'};
const headerSelector = '[class*="connection-modal_header_"]';
const titleSelector = '[class*="modal_header-item-title_"]';
const portSelector = '[class*="connection-modal_peripheral-tile-name-text_"]';
const enterOta = '按住 BUTB、輕按 RESET，約 2 秒放開 BUTB 進入藍牙 OTA。';
const enterWifi = '按住 BUTB、輕按 RESET，持續按住 BUTB 約 2 秒進入 Wi-Fi OTA。';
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
    if (Object.hasOwn(modes,saved)) return saved;
    const old = localStorage.getItem('tubitblock-ble-mode');
    if (old === 'on' || old === 'off') return old === 'on' ? 'ble' : 'usb';
  } catch {}
  if (!defaultBleMode(navigator)) return 'usb';
  return navigator.bluetooth?.requestDevice ? 'ble' : 'wifi';
}

function availabilityError() {
  if (!window.isSecureContext) return '請以受信任的 HTTPS 或本機 localhost 開啟測試站。';
  if (mode==='ble' && !navigator.bluetooth?.requestDevice) {
    return '此瀏覽器無法使用 Web Bluetooth。可改用 8 MB 板子的 Wi-Fi OTA。';
  }
  return '';
}

let mode;
let wifi = null;
let wifiPinDraft = '';
let wifiAddressDraft = '';
let wifiAddressEdited = false;
let wifiMethod = 'direct';
let owner = null;
let connecting = false;
let pendingOwner = null;
let pendingWifiTransport = null;
let uploading = false;
let installing = false;
let flashMegabytes = '';
let installVersion = '';
let installStatus = {text:'',progress:0,error:false};
let log = () => {};
let showProgress = () => {};
const ota = new BleOta({log:message=>log(message),progress:progress=>showProgress(progress)});

function wirelessConnected() {
  return mode==='wifi' ? wifi!==null : Boolean(ota.device?.gatt.connected);
}

function chooseWifiPin(address) {
  const pin = wifiPinDraft.trim() || savedWifiPin(address);
  if (!/^\d{4}$/.test(pin)) throw new Error('請輸入板上 OLED 顯示的 4 位數字配對碼。');
  return pin;
}

function wifiConnectionHint() {
  if (wifi) return `已連線 · ${wifi.info.address} · 8 MB · ${wifi.info.build}`;
  const direct = usesPublicWifi && wifiMethod==='direct';
  if (connecting) return direct ? '正在直接連線。若瀏覽器詢問，請允許存取區域網路。' : '正在確認板子和配對碼…';
  if (direct) return '8 MB · 輸入 OLED 顯示的 IP 和四位配對碼。第一次直連時，請允許瀏覽器存取區域網路。';
  if (usesPublicWifi) return '8 MB · 開始連線後，請保留開啟的板子分頁。';
  return `8 MB · 請輸入 OLED 顯示的 IP 和配對碼。${enterWifi}`;
}

function isSelected(label) {
  const title = document.querySelector(headerSelector)?.querySelector(titleSelector);
  return isTubitV2(title?.textContent || label);
}

function installUnavailable() {
  if (!window.isSecureContext || !navigator.serial?.requestPort) {
    return '請用電腦版 Chrome 或 Edge，開啟 localhost 或受信任的 HTTPS 網址安裝。';
  }
  if (owner && wirelessConnected()) return '請先中斷目前的 OTA 連線，再安裝韌體。';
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
  const version = installVersion;
  if (unavailable || (megabytes !== 4 && megabytes !== 8) || (version===wifiReceiverVersion && megabytes!==8)) return;

  const update = (text, progress=0, error=false) => {
    installStatus = {text,progress,error};
    refreshModal();
  };
  installing = true;
  update('請在瀏覽器選擇控制板的 USB 序列埠。');
  try {
    // The chooser must be called within the original click.
    const port = await navigator.serial.requestPort();
    await installReceiver(port,megabytes,update,version);
    const nextStep = version===wifiReceiverVersion
      ? '開機後會進入 Wi-Fi OTA 實驗室。請使用板上 OLED 的 IP 和四位配對碼連線。'
      : megabytes===8 ? `正常開機會執行預設程式。${enterOta}`
        : '板上 OLED 會顯示 OTA，可按「開始連線」搜尋 TUbitV2-OTA。';
    update(`${version} 韌體已安裝並通過校驗。${nextStep}`,100);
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
  button.hidden = mode==='usb';
  button.disabled = installing;
  if (mode==='usb') button.setAttribute('aria-expanded','false');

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
        <label for="tubit-ota-install-version">韌體版本</label>
        <select id="tubit-ota-install-version">
          <option value="${receiverVersion}">${receiverVersion} 藍牙 OTA</option>
          <option value="${wifiReceiverVersion}">${wifiReceiverVersion} Wi-Fi OTA（8 MB）</option>
        </select>
        <label for="tubit-ota-flash-size">Flash 容量</label>
        <select id="tubit-ota-flash-size">
          <option value="">請選擇</option>
          <option value="4">4 MB</option>
          <option value="8">8 MB</option>
        </select>
        <button type="button">選擇 USB 並燒錄</button>
      </div>
      <progress max="100" value="0" aria-label="USB 韌體燒錄進度" hidden></progress>
      <p class="tubit-ota-install-status" role="status"></p>`;
    const version = panel.querySelector('#tubit-ota-install-version');
    version.addEventListener('change', () => {
      installVersion = version.value;
      installStatus = {text:'',progress:0,error:false};
      refreshModal();
    });
    const capacity = panel.querySelector('#tubit-ota-flash-size');
    capacity.addEventListener('change', () => {
      flashMegabytes = capacity.value;
      installStatus = {text:'',progress:0,error:false};
      refreshModal();
    });
    panel.querySelector('button').addEventListener('click',installFromUsb);
    header.after(panel);
  }
  panel.hidden = false;
  const unavailable = installing ? '' : installUnavailable();
  const wifiOnly = installVersion===wifiReceiverVersion;
  const version = panel.querySelector('#tubit-ota-install-version');
  const capacity = panel.querySelector('#tubit-ota-flash-size');
  if (wifiOnly) flashMegabytes = '8';
  version.value = installVersion;
  version.disabled = installing;
  capacity.value = flashMegabytes;
  capacity.disabled = installing || wifiOnly;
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
  let selector = actions.querySelector('.tubit-ota-modes');
  if (!selector) {
    selector = document.createElement('div');
    selector.className = 'tubit-ota-modes';
    selector.setAttribute('role','group');
    selector.setAttribute('aria-label','上傳方式');
    for (const [value,label] of Object.entries(modes)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tubit-ota-mode';
      button.dataset.mode = value;
      button.textContent = label;
      button.addEventListener('click',()=>{
        if (mode!==value) {
          installVersion = value==='wifi' ? wifiReceiverVersion : receiverVersion;
          flashMegabytes = '';
          installStatus = {text:'',progress:0,error:false};
        }
        mode = value;
        try { localStorage.setItem(storageKey,value); } catch {}
        refreshModal();
      });
      selector.append(button);
    }
    actions.append(selector);
  }
  for (const button of selector.querySelectorAll('button')) {
    button.setAttribute('aria-pressed',String(mode===button.dataset.mode));
    button.disabled = installing || connecting || uploading || wirelessConnected() ||
      Boolean(window.serialManager?.isOpen);
  }
  refreshInstaller(actions,header,modal);

  const port = modal.querySelector(portSelector);
  if (port) {
    if (!port.dataset.tubitUsbName && /Web Serial/i.test(port.textContent)) {
      port.dataset.tubitUsbName = port.textContent;
    }
    if (port.dataset.tubitUsbName) {
      const name = mode==='wifi' ? 'Wi-Fi OTA' : mode==='ble' ? 'Web Bluetooth（藍牙 OTA）' : port.dataset.tubitUsbName;
      if (port.textContent !== name) port.textContent = name;
    }
  }

  let panel = modal.querySelector('.tubit-wifi-options');
  if (mode==='wifi' && !panel) {
    panel = document.createElement('section');
    panel.className = 'tubit-wifi-options';
    panel.innerHTML = `
      <label>板子 IP
        <input id="tubit-wifi-address" type="text" inputmode="decimal" maxlength="15" autocomplete="off" spellcheck="false" placeholder="輸入板上顯示的 IP">
      </label>
      <label>Wi-Fi 配對碼
        <input id="tubit-wifi-pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="留空用上次配對碼">
      </label>
      ${usesPublicWifi ? `<label class="tubit-wifi-method">連線方式
        <select id="tubit-wifi-method">
          <option value="direct">直連（免開分頁）</option>
          <option value="page">相容模式（開啟板子分頁）</option>
        </select>
      </label>` : ''}`;
    const address = panel.querySelector('#tubit-wifi-address');
    address.addEventListener('input',()=>{
      if (wifiAddressDraft!==address.value) wifiPinDraft='';
      wifiAddressDraft=address.value;
      wifiAddressEdited=true;
      refreshModal();
    });
    const pin = panel.querySelector('#tubit-wifi-pin');
    pin.addEventListener('input',()=>{wifiPinDraft=pin.value;});
    panel.querySelector('#tubit-wifi-method')?.addEventListener('change',event=>{
      wifiMethod=event.target.value;
      refreshModal();
    });
    header.after(panel);
  }
  if (panel) {
    panel.hidden = mode!=='wifi';
    const address=panel.querySelector('#tubit-wifi-address');
    const pin=panel.querySelector('#tubit-wifi-pin');
    const method=panel.querySelector('#tubit-wifi-method');
    address.disabled=connecting||uploading||wifi!==null;
    pin.disabled=connecting||uploading;
    if (method) {
      method.value=wifiMethod;
      method.disabled=address.disabled;
    }
    if (address.value!==wifiAddressDraft) address.value=wifiAddressDraft;
    if (pin.value!==wifiPinDraft) pin.value=wifiPinDraft;
  }

  let hint = modal.querySelector('.tubit-ble-hint');
  if (mode!=='usb') {
    if (!hint) {
      hint = document.createElement('p');
      hint.className = 'tubit-ble-hint';
      hint.setAttribute('role','status');
      (mode==='wifi' && panel ? panel : header).after(hint);
    }
    if (mode==='wifi' && panel && hint.nextElementSibling===panel) panel.after(hint);
    const error = availabilityError();
    const bleHint = connecting ? '請在瀏覽器的藍牙選擇器選擇 TUbitV2-OTA。' : owner && ota.device?.gatt.connected
      ? `已連線 · ${ota.info.version} · ${flashProfile(ota.info.flash).label} Flash · OTA 可用 ${ota.info.slot.toLocaleString('en-US')} bytes · ${ota.info.notify===true && ota.status.properties?.notify?'支援板端通知':'輪詢'}`
      : `按「開始連線」並選擇 TUbitV2-OTA。${enterOta}`;
    const text = error || (mode==='wifi' ? wifiConnectionHint() : bleHint);
    if (hint.textContent !== text) hint.textContent = text;
    hint.classList.toggle('tubit-ble-hint-error',Boolean(error));
  } else {
    hint?.remove();
  }
}

async function connect(socket, onUnplug) {
  const unavailable = availabilityError();
  if (unavailable) throw new Error(unavailable);
  if (installing || connecting || uploading) throw new Error('請等待目前的連線或上傳作業完成。');
  connecting = true;
  pendingOwner = socket;
  let bridge;
  try {
    if (mode==='wifi') {
      const address = wifiAddressDraft.trim();
      if (!validWifiAddress(address)) throw new Error('請輸入板上 OLED 顯示的區網 IPv4 位址。');
      const pin = chooseWifiPin(address);
      if (usesPublicWifi && wifiMethod==='page') bridge = openBoardPage(address,()=>{
        if (owner!==socket || wifi?.bridge!==bridge) return;
        wifi=null;
        if (!uploading) {
          owner=null;
          onUnplug();
        }
        refreshModal();
      });
      else if (usesPublicWifi) bridge = openDirectWifi(address);
      pendingWifiTransport=bridge;
      if (usesPublicWifi && wifiMethod==='direct') {
        // Start the permission prompt within the user gesture, before passing the PIN.
        await readWifiBoard(address,bridge,45000);
        if (pendingOwner!==socket) throw new Error('Wi-Fi 連線已取消。');
      }
      const confirmed = await pairWifiBoard(address,pin,bridge);
      if (pendingOwner !== socket) throw new Error('Wi-Fi 連線已取消。');
      wifi = {info:confirmed,pin,bridge};
      owner = socket;
      rememberWifiPin(confirmed.address,pin);
      wifiAddressDraft=confirmed.address;
      wifiPinDraft='';
      return confirmed;
    }
    if (owner === socket && ota.device?.gatt.connected) return ota.info;
    if (mode==='ble' && ota.device?.gatt.connected) ota.device.gatt.disconnect();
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
    bridge?.close();
    if (ota.device?.gatt.connected) ota.device.gatt.disconnect();
    if (error.name === 'NotFoundError') throw new Error('未選擇控制板。請確認板子已進入 OTA 模式，再選擇 TUbitV2-OTA。');
    throw error;
  } finally {
    connecting = false;
    pendingOwner = null;
    pendingWifiTransport = null;
    refreshModal();
  }
}

function disconnect(socket) {
  if (pendingOwner === socket) {
    pendingOwner = null;
    pendingWifiTransport?.close();
  }
  if (owner !== socket) return;
  owner = null;
  if (mode==='wifi') {
    wifi?.bridge?.close();
    wifi=null;
  }
  else ota.device?.gatt.disconnect();
  refreshModal();
}

async function upload(socket, source, params, endpoint, callbacks) {
  if (socket !== owner || !wirelessConnected()) {
    throw new Error('請先在連線視窗選擇藍牙或 Wi-Fi，再按「開始連線」。');
  }
  if (installing || uploading) throw new Error('正在燒錄，請等這次更新完成。');
  uploading = true;
  log = callbacks.log;
  showProgress = callbacks.progress;
  refreshModal();
  try {
    const project = compileProject;
    if (mode==='wifi') {
      const active=wifi;
      const pin=chooseWifiPin(active.info.address);
      const info=pin===active.pin ? await readWifiBoard(active.info.address,active.bridge)
        : await pairWifiBoard(active.info.address,pin,active.bridge);
      if (wifi!==active || owner!==socket || info.address!==active.info.address || info.build!==active.info.build) {
        throw new Error('板子已切換，請重新連線。');
      }
      if (pin!==active.pin) {
        active.pin=pin;
        rememberWifiPin(info.address,pin);
        wifiPinDraft='';
      }
      const compileEndpoint=usesPublicWifi ? '/compile' : '/wifi-ota/compile';
      const firmware=await compileOnline(source,{endpoint:compileEndpoint,info,params,log,compileProject:project,transport:'wifi'});
      if (compileProject!==project) throw new Error('已切換專案，請重新上傳目前的程式。');
      if (wifi!==active || owner!==socket) throw new Error('編譯期間 Wi-Fi 連線已中斷。');
      await uploadWifiFirmware(firmware.bytes,info,pin,log,active.bridge);
      active.bridge?.close();
      wifi=null;
      return;
    }
    const device = ota.device;
    const info = await ota.readInfo();
    if (info.deflate !== true) throw new Error(`控制板需要 ${receiverVersion} 壓縮接收器。`);
    const firmware = await compileOnline(source,{endpoint,info,params,log,compileProject:project});
    if (compileProject !== project) throw new Error('已切換專案，請重新上傳目前的程式。');
    if (owner !== socket || ota.device !== device || !device.gatt.connected) {
      throw new Error('編譯期間控制板已中斷，請重新連線後再上傳。');
    }
    return await ota.upload(firmware.bytes,{manifest:firmware.manifest,compress:true});
  } finally {
    uploading = false;
    if (owner === socket && !wirelessConnected()) {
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
  mode = readMode();
  installVersion = mode==='wifi' ? wifiReceiverVersion : receiverVersion;
  wifiAddressDraft = savedWifiAddress();
  if (!wifiAddressDraft && !usesPublicWifi) defaultWifiAddress().then(address=>{
    if (!wifiAddressEdited) {
      wifiAddressDraft=address;
      refreshModal();
    }
  }).catch(()=>{});
  window.tubitBleOta = {
    selected:label=>mode!=='usb' && isSelected(label), isTubitV2, connect, disconnect, upload,
    connected:socket=>owner === socket && wirelessConnected(),
    installing:()=>installing
  };
  const observer = new MutationObserver(refreshModal);
  observer.observe(document.body,{childList:true,subtree:true,characterData:true});
  refreshModal();
}

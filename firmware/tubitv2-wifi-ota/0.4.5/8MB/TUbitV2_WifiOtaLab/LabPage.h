#pragma once
#include <Arduino.h>

static const char labPageHtml[] PROGMEM = R"TUOTA_HTML(<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>TU:bit V2 Wi-Fi OTA 實驗室</title>
  <style>
    *{box-sizing:border-box}
    body{margin:0;background:#eef4f0;color:#152e25;font:16px/1.6 system-ui,sans-serif}
    main{width:min(100% - 2rem,34rem);margin:clamp(1rem,8vh,5rem) auto}
    section{background:#fff;border:1px solid #cbd8d0;border-radius:1rem;overflow:hidden}
    header{background:#14382b;color:#fff;padding:1.25rem 1.5rem}
    h1{margin:0;font-size:clamp(1.25rem,4.5vw,1.7rem);line-height:1.3}
    header p{margin:.5rem 0 0;color:#d4ebe0}
    .form{padding:1.25rem 1.5rem}
    label{display:block;font-weight:650}
    input,progress,button{width:100%;margin-top:.5rem}
    input{font:inherit}
    #code{border:1px solid #b8cbc0;border-radius:.45rem;padding:.5rem .7rem;letter-spacing:.12em}
    input::file-selector-button{font:inherit;padding:.45rem .7rem;border:1px solid #b8cbc0;background:#f5f9f6;color:#153f2d;border-radius:.45rem}
    button{font:650 1rem/1.2 system-ui,sans-serif;background:#136344;color:#fff;border:0;border-radius:.55rem;padding:.85rem;cursor:pointer}
    button:disabled{background:#dfe9e3;color:#53665a;cursor:default}
    progress{height:.9rem;accent-color:#136344}
    .hint{margin:.45rem 0;color:#4d6257;font-size:.9rem}
    #message{margin:.65rem 0 0;min-height:1.6em}
    #message.error{color:#972f26}
    .results{margin:.8rem 0 0;padding:.7rem 1rem;background:#eef4f0;border-radius:.55rem}
    .results p{margin:.2rem 0}
    a{color:#135d43}
    [hidden]{display:none}
  </style>
  <script src="/md5.js" defer></script>
  <script src="/lab.js" defer></script>
</head>
<body>
  <main>
    <section>
      <header>
        <h1>TU:bit V2 Wi-Fi OTA 實驗室</h1>
        <p id="board" role="status">正在讀取板子版本與容量…</p>
      </header>
      <div class="form">
        <label for="code">板上配對碼</label>
        <input id="code" type="text" inputmode="numeric" maxlength="4" autocomplete="off" spellcheck="false" disabled>
        <p class="hint">輸入 OLED 下方的 4 位數字。</p>
        <label for="firmware">APP 韌體</label>
        <input type="file" id="firmware" accept=".bin,application/octet-stream" aria-describedby="hint" disabled>
        <p id="hint" class="hint">請選擇與板子容量相符的 A 或 B APP .bin。</p>
        <button id="upload" type="button" disabled>開始 Wi-Fi 更新</button>
        <progress id="progress" value="0" max="100" aria-label="韌體上傳進度" hidden></progress>
        <p id="message" role="status"></p>
        <div id="results" class="results" hidden aria-live="polite">
          <p id="receive-write"></p>
          <p id="flash-calls" class="hint"></p>
          <p id="verify"></p>
          <p id="total"></p>
          <p id="comparison" class="hint"></p>
        </div>
        <p class="hint"><a href="https://tubitblock.trgreat.com/" target="_blank" rel="noopener">在新分頁開啟 TUbitBlock Online</a></p>
      </div>
    </section>
  </main>
</body>
</html>)TUOTA_HTML";

static const char labPageJs[] PROGMEM = R"TUOTA_JS(
const boardLabel = document.getElementById('board');
const input = document.getElementById('firmware');
const codeInput = document.getElementById('code');
const button = document.getElementById('upload');
const progress = document.getElementById('progress');
const message = document.getElementById('message');
const results = document.getElementById('results');
const bleSeconds = 16.1;
let board;

function show(text, error = false) {
  message.textContent = text;
  message.classList.toggle('error', error);
}

async function readBoard() {
  const response = await fetch('/status', {cache: 'no-store'});
  if (!response.ok) throw new Error('讀取板子狀態失敗。');
  const status = await response.json();
  if (status.lab !== 'TUBIT-WIFI-OTA-LAN/5' || !/^(?:[AB]|online-[a-zA-Z0-9-]{1,32})$/.test(status.build) ||
      status.flash !== 8388608 || status.slot !== 3342336) {
    throw new Error('板子回報了無法辨識的測試韌體。');
  }
  return status;
}

function validate(bytes, expectedLab=board.lab) {
  if (bytes.length < 288 || bytes[0] !== 0xe9 || bytes[12] !== 0 || bytes[13] !== 0 ||
      new DataView(bytes.buffer).getUint32(32, true) !== 0xabcd5432) {
    throw new Error('請選擇 ESP32 的 APP .bin。USB 完整映像只能用來做首次安裝。');
  }
  if ((bytes[3] >>> 4) !== 3) throw new Error('請選擇 8 MB 版的 APP 韌體。');
  if (!new TextDecoder('latin1').decode(bytes).includes(expectedLab)) {
    throw new Error('請選擇 8 MB Wi-Fi OTA APP 映像。');
  }
}

function send(file, checksum, code) {
  const form = new FormData();
  form.append('firmware', file, file.name);
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', '/update');
    request.timeout = 120000;
    request.setRequestHeader('X-OTA-Code', code);
    request.setRequestHeader('X-OTA-Length', String(file.size));
    request.setRequestHeader('X-OTA-MD5', checksum);
    request.upload.onprogress = event => {
      if (event.lengthComputable) progress.value = Math.floor(event.loaded / event.total * 100);
    };
    request.upload.onload = () => show('檔案已送出，正在等板端校驗…');
    request.onload = () => {
      if (request.status !== 200) {
        reject(new Error(request.responseText || '板端拒絕更新。'));
        return;
      }
      try {
        const result = JSON.parse(request.responseText);
        if (result.bytes !== file.size ||
            ![result.receiveWriteUs, result.flashCallsUs, result.verifyUs].every(value => Number.isInteger(value) && value >= 0) ||
            result.receiveWriteUs <= 0 || result.flashCallsUs > result.receiveWriteUs) throw new Error();
        resolve(result);
      } catch {
        reject(new Error('板端回應的計時資料有誤。請重新整理確認韌體版本。'));
      }
    };
    request.onerror = () => reject(new Error('Wi-Fi 連線中斷。請確認平板與板子仍連在同一個區域網路。'));
    request.ontimeout = () => reject(new Error('等待更新逾時，請重試。'));
    request.send(form);
  });
}

function updateButton() {
  button.disabled = !board || !input.files.length || !/^\d{4}$/.test(codeInput.value.trim());
}

input.addEventListener('change', () => {
  updateButton();
  progress.hidden = true;
  results.hidden = true;
  show('');
});
codeInput.addEventListener('input', updateButton);

function displayResult(result, elapsed) {
  const seconds = result.receiveWriteUs / 1e6;
  const rate = result.bytes / seconds / 1000;
  document.getElementById('receive-write').textContent = '傳輸＋寫入 ' + seconds.toFixed(2) + ' 秒 · ' + rate.toFixed(1) + ' KB/s';
  document.getElementById('flash-calls').textContent = '其中 Flash 寫入呼叫 ' + (result.flashCallsUs / 1e6).toFixed(2) + ' 秒';
  document.getElementById('verify').textContent = '結尾寫入與校驗 ' + (result.verifyUs / 1e6).toFixed(2) + ' 秒';
  document.getElementById('total').textContent = '瀏覽器上傳至確認 ' + elapsed.toFixed(2) + ' 秒';
  document.getElementById('comparison').textContent = '藍牙實驗室的傳輸＋寫入基準為 ' + bleSeconds.toFixed(1) + ' 秒，測試檔大小各異，可同時比 KB/s。';
  results.hidden = false;
}

button.addEventListener('click', async () => {
  const file = input.files[0];
  const code = codeInput.value.trim();
  if (!board || !file || !/^\d{4}$/.test(code)) return;
  button.disabled = input.disabled = codeInput.disabled = true;
  results.hidden = true;
  progress.hidden = true;
  try {
    if (file.size > board.slot) throw new Error('韌體超過板子可用的 OTA 容量。');
    show('正在檢查 APP 韌體…');
    const bytes = new Uint8Array(await file.arrayBuffer());
    validate(bytes);
    const checksum = md5(bytes);
    progress.value = 0;
    progress.hidden = false;
    show('正在上傳韌體…');
    const start = performance.now();
    const result = await send(file, checksum, code);
    const seconds = (performance.now() - start) / 1000;
    progress.value = 100;
    displayResult(result, seconds);
    show('寫入與校驗完成。等板子重開後，重新整理可確認 A／B 版本。若 OLED 顯示新 IP，請開啟新 IP。');
  } catch (error) {
    show(error.message, true);
    input.disabled = codeInput.disabled = false;
    updateButton();
  }
});

function connectEditor() {
  const nonce = /^#tubit-ota=([a-f0-9-]{36})$/.exec(location.hash)?.[1];
  const editor = window.opener;
  const editorOrigin = 'https://tubitblock.trgreat.com';
  if (!nonce || !editor) return;
  const channel = 'tubitblock-wifi-ota';
  const post = payload => editor.postMessage({channel,nonce,...payload},editorOrigin);
  let busy = false;
  window.addEventListener('message', async event => {
    const request = event.data;
    if (event.origin!==editorOrigin || event.source!==editor || request?.channel!==channel ||
        request.nonce!==nonce || !Number.isSafeInteger(request.id)) return;
    const respond = payload => post({id:request.id,...payload});
    if (busy) return respond({error:'板子有一筆更新正在進行。'});
    busy = true;
    try {
      const status = await readBoard();
      let data = status;
      if (request.action==='pair') {
        if (typeof request.pin!=='string' || !/^\d{4}$/.test(request.pin)) throw new Error('需要 4 位配對碼。');
        const response = await fetch('/pair',{method:'POST',headers:{'X-OTA-Code':request.pin}});
        if (!response.ok) throw new Error((await response.text()).slice(0,250));
        data = await response.json();
        show('已配對。請切回 TUbitBlock 並保留此分頁。');
      } else if (request.action==='upload') {
        if (typeof request.pin!=='string' || !/^\d{4}$/.test(request.pin)) throw new Error('需要 4 位配對碼。');
        if (request.build!==status.build) throw new Error('板子的程式已變更，請重新連線。');
        if (!(request.image instanceof ArrayBuffer) || request.image.byteLength>status.slot) throw new Error('韌體超過板子的 OTA 容量。');
        const bytes = new Uint8Array(request.image);
        validate(bytes,status.lab);
        const bleReceiverMarker = ['TUBIT-BLE','OTA/1'].join('-');
        if (new TextDecoder('latin1').decode(bytes).includes(bleReceiverMarker)) throw new Error('請上傳獨立的 Wi-Fi OTA 韌體。');
        const start = performance.now();
        progress.value = 0;
        progress.hidden = false;
        show('正在從 TUbitBlock 上傳韌體…');
        data = await send(new File([bytes],'TUbitBlock.bin'),md5(bytes),request.pin);
        progress.value = 100;
        displayResult(data,(performance.now()-start)/1000);
        show('已校驗，板子即將重開。可切回 TUbitBlock。');
      } else if (request.action!=='status') throw new Error('不支援的 OTA 操作。');
      respond({data});
    } catch(error) {
      respond({error:error.message || '控制板無法回應。'});
      show(error.message || '控制板無法回應。',true);
    } finally {
      busy = false;
    }
  });
  show('正在連接 TUbitBlock。請保留此分頁。');
  post({ready:true});
}

connectEditor();
readBoard().then(status => {
  board = status;
  boardLabel.textContent = '0.4.5 Wi-Fi 區網版 · 8 MB Flash · 韌體 ' + status.build +
    ' · 可用 ' + status.slot.toLocaleString('en-US') + ' bytes';
  input.disabled = codeInput.disabled = false;
}).catch(error => {
  boardLabel.textContent = error.message;
});
)TUOTA_JS";

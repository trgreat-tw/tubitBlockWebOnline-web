#pragma once
#include <Arduino.h>

static const char setupPageHtml[] PROGMEM = R"TUBIT_SETUP(<!doctype html>
<html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>TU:bit V2 Wi-Fi 設定</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;background:#edf4f0;color:#16372a;font:1rem/1.55 system-ui,sans-serif}
  main{width:min(30rem,calc(100% - 2rem));margin:clamp(1rem,8vh,5rem) auto;background:white;border:1px solid #c9d9cf;border-radius:1rem;overflow:hidden}
  header{background:#153d2d;color:white;padding:1.2rem}
  h1{margin:0;font-size:1.5rem}
  form{padding:1.2rem}
  label{display:block;font-weight:650;margin-top:.8rem}
  input,button{display:block;width:100%;border:1px solid #9daf9f;border-radius:.5rem;padding:.7rem;font:inherit}
  button{margin-top:1rem;background:#136344;color:white;border-color:#136344;font-weight:650;cursor:pointer}
  button:disabled{opacity:.6;cursor:default}
  p{margin:.5rem 0}
  .hint{color:#4e6358;font-size:.9rem}
</style>
<script src="/setup.js" defer></script>
<main>
  <header><h1>設定 TU:bit V2 的 Wi-Fi</h1></header>
  <form id="setup" method="post" action="/configure">
    <p>輸入平常上網用的路由器名稱和密碼。路由器須提供 2.4 GHz Wi-Fi。</p>
    <label for="ssid">路由器的 Wi-Fi 名稱</label>
    <input id="ssid" name="ssid" required maxlength="32" autocomplete="off" autocapitalize="none" spellcheck="false">
    <label for="password">路由器的 Wi-Fi 密碼</label>
    <input id="password" name="password" type="password" maxlength="63" autocomplete="off" autocapitalize="none">
    <p class="hint">設定成功後，手機切回原本的 Wi-Fi，再開啟 OLED 顯示的 IP。</p>
    <button id="save" type="submit" disabled>讓板子加入 Wi-Fi</button>
    <p id="status" role="status">正在確認板子…</p>
  </form>
</main>
</html>)TUBIT_SETUP";

static const char setupPageJs[] PROGMEM = R"TUBIT_SETUP_JS(
const form = document.getElementById('setup');
const button = document.getElementById('save');
const message = document.getElementById('status');
const password = document.getElementById('password');
let token = '';

async function request(route, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try { return await fetch(route, {...options, signal:controller.signal}); }
  finally { clearTimeout(timer); }
}

async function status() {
  const response = await request('/setup-status', {cache:'no-store'});
  if (!response.ok) throw new Error('無法讀取板子狀態。');
  return response.json();
}

function checkCompletion(info) {
  if (info.state === 'ready') {
    message.textContent = '板子已連上 Wi-Fi。請把手機切回原本的 Wi-Fi，再開啟 ' + info.url + '，輸入 OLED 顯示的配對碼。';
    return true;
  }
  if (info.state === 'failed') {
    message.textContent = '60 秒內連不上路由器或拿不到 IP。請核對名稱、密碼和 2.4 GHz 設定後再試。';
    button.disabled = false;
    return true;
  }
  return false;
}

async function monitor() {
  message.textContent = '板子正在連路由器，最多等 60 秒。';
  const deadline = performance.now() + 69000;
  while (performance.now() < deadline) {
    await new Promise(resolve => setTimeout(resolve, 900));
    try { if (checkCompletion(await status())) return; }
    catch { /* The setup access point can change channel while the station joins. */ }
  }
  message.textContent = '請看板上 OLED。若已顯示 IP，切回原本 Wi-Fi 後開啟該網址。若顯示 SET WIFI，重新連板子熱點後再試。';
  button.disabled = false;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!token || button.disabled) return;
  const data = new URLSearchParams(new FormData(form));
  button.disabled = true;
  try {
    const response = await request('/configure', {method:'POST',headers:{'X-Setup-Token':token},body:data});
    if (!response.ok) {
      message.textContent = await response.text();
      button.disabled = false;
      return;
    }
    password.value = '';
  } catch {
    message.textContent = '手機可能因板子切換 Wi-Fi 頻道而暫時斷線。請看板上 OLED。';
  }
  await monitor();
});

status().then(info => {
  if (!/^[0-9a-f]{32}$/.test(info.token)) throw new Error('板子的設定頁回應有誤。');
  token = info.token;
  if (checkCompletion(info)) return;
  if (info.state === 'trying') return monitor();
  message.textContent = '';
  button.disabled = false;
}).catch(error => { message.textContent = error.message; });
)TUBIT_SETUP_JS";

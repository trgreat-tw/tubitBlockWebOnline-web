const base = '/wifi-ota';
const storageKey = 'tubitblock-local-wifi-pin';
const addressStorageKey = 'tubitblock-local-wifi-address';

export function validWifiAddress(address) {
  if (!/^(?:0|[1-9][0-9]{0,2})(?:\.(?:0|[1-9][0-9]{0,2})){3}$/.test(address)) return false;
  const octets=address.split('.').map(Number);
  const [first,second]=octets;
  return octets.every(value=>value<=255) &&
    (first===10 || (first===172 && second>=16 && second<=31) || (first===192 && second===168));
}

export function savedWifiAddress() {
  try {
    const address=localStorage.getItem(addressStorageKey) || JSON.parse(localStorage.getItem(storageKey))?.address;
    return validWifiAddress(address) ? address : '';
  } catch { return ''; }
}

export function savedWifiPin(address) {
  try {
    const pin = localStorage.getItem(`${storageKey}:${address}`);
    if (pin!==null) return /^\d{4}$/.test(pin) ? pin : '';
    const legacy = JSON.parse(localStorage.getItem(storageKey));
    if (legacy?.address===address && typeof legacy.pin==='string' && /^\d{4}$/.test(legacy.pin)) return legacy.pin;
  } catch {}
  return '';
}

export function rememberWifiPin(address, pin) {
  try {
    localStorage.setItem(`${storageKey}:${address}`,pin);
    localStorage.setItem(addressStorageKey,address);
  } catch {}
}

async function request(route,{method='GET',headers={},body,timeout=6000}={}) {
  const response = await fetch(base+route,{method,headers,body,cache:'no-store',signal:AbortSignal.timeout(timeout)});
  const result = await response.json().catch(()=>null);
  if (!response.ok || !result) throw new Error(result?.error || '本機 Wi-Fi OTA 服務無法回應。');
  return result;
}

export async function defaultWifiAddress() {
  const config=await request('/config',{headers:{'X-Tubit-Local':'1'}});
  return validWifiAddress(config.address) ? config.address : '';
}

async function readBoard(bridge, action, address, params, timeout) {
  const info = await bridge.request(action,params,timeout);
  if (info?.lab!=='TUBIT-WIFI-OTA-LAN/5' || info.flash!==0x800000 || info.slot!==0x330000 ||
      typeof info.build!=='string' || !/^(?:[AB]|online-[a-zA-Z0-9-]{1,32})$/.test(info.build)) {
    throw new Error('板子的 Wi-Fi OTA 資訊不符。');
  }
  return {...info,address};
}

export function readWifiBoard(address,bridge,timeout) {
  if (bridge) return readBoard(bridge,'status',address,undefined,timeout);
  return request('/status',{headers:{'X-Tubit-Local':'1','X-Tubit-Board':address}});
}

export function pairWifiBoard(address,pin,bridge) {
  if (!/^\d{4}$/.test(pin)) throw new Error('請輸入板上 OLED 顯示的 4 位數字配對碼。');
  if (bridge) return readBoard(bridge,'pair',address,{pin});
  return request('/pair',{method:'POST',headers:{'X-Tubit-Board':address,'X-OTA-Code':pin}});
}

export async function uploadWifiFirmware(bytes, info, pin, log, bridge) {
  log('Wi-Fi 上傳與寫入中…');
  const started=performance.now();
  if (bridge?.upload) {
    let lastPercent = 0;
    await bridge.upload(bytes,pin,info.build,{
      progress:fraction=>{
        const percent=Math.floor(fraction*100);
        if (percent<lastPercent+10 || percent>=100) return;
        lastPercent=percent;
        log(`Wi-Fi 傳輸 ${percent}%`);
      },
      onBoardError:message=>log(`Wi-Fi 板端回報：${message}`)
    });
    log(`Wi-Fi 韌體已送出 · ${((performance.now()-started)/1000).toFixed(1)} 秒。板子會自行校驗及重開，請以板上狀態為準。`);
    return;
  }
  const image = bridge ? bytes.slice().buffer : null;
  const report = bridge
    ? await bridge.request('upload',{pin,build:info.build,image},125000,[image])
    : await request('/upload',{method:'POST',timeout:125000,body:bytes,headers:{
      'Content-Type':'application/octet-stream','X-Tubit-Board':info.address,'X-OTA-Code':pin,'X-OTA-Previous-Build':info.build
    }});
  if (report.bytes !== bytes.length || !Number.isInteger(report.receiveWriteUs) || report.receiveWriteUs<=0 ||
      !Number.isInteger(report.verifyUs) || report.verifyUs<0) {
    throw new Error('板子已回覆，但計時資料格式不符。請查看板子重開後的狀態。');
  }
  const seconds=report.receiveWriteUs/1e6;
  log(`Wi-Fi 傳輸＋寫入 ${seconds.toFixed(2)} 秒 · ${(bytes.length/seconds/1000).toFixed(1)} KB/s`);
  log(`結尾寫入與校驗 ${(report.verifyUs/1e6).toFixed(2)} 秒 · 上傳至確認 ${((performance.now()-started)/1000).toFixed(2)} 秒`);
  log('板端校驗通過，即將重開。下次進入 Wi-Fi OTA 時，按住 BUTB、輕按 RESET，持續按住約 2 秒。');
}

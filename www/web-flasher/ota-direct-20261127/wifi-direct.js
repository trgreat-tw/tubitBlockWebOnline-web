import {md5} from './ble-ota.js';

const closedMessage = 'Wi-Fi OTA 連線已取消，請重新連線。';
const accessMessage = '無法直接連線。請確認板子已進入 Wi-Fi OTA、已更新至 0.4.3，並允許瀏覽器存取區域網路。也可選擇「相容模式」。';

export function openDirectWifi(address) {
  const origin = `http://${address}`;
  const requests = new Set();
  let closed = false;

  async function requestBoard(path, options, timeout) {
    if (closed) throw new Error(closedMessage);
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),timeout);
    requests.add(controller);
    try {
      let response;
      try {
        response = await fetch(origin+path,{
          ...options, targetAddressSpace:'local', mode:'cors', credentials:'omit',
          redirect:'error', cache:'no-store', signal:controller.signal
        });
      } catch {
        if (closed) throw new Error(closedMessage);
        if (path==='/update') throw new Error('上傳時無法取得板子的回應。請確認板子目前的程式後再試。');
        throw new Error(accessMessage);
      }
      if (!response.ok) {
        const message = (await response.text().catch(()=>'')).trim().slice(0,250);
        throw new Error(message||'板子拒絕此次 Wi-Fi OTA 操作。');
      }
      const result = await response.json().catch(()=>null);
      if (path!=='/update' && result?.direct!==true) {
        throw new Error('板子的韌體需更新到 Wi-Fi OTA 0.4.3 才能直接連線。也可選擇「相容模式」。');
      }
      if (!result) throw new Error('未收到板子的上傳確認。請確認板子目前的程式後再試。');
      return result;
    } finally {
      clearTimeout(timer);
      requests.delete(controller);
    }
  }

  return {
    request(action, params={}, timeout=9000) {
      if (action==='status') return requestBoard('/status',{},timeout);
      if (action==='pair') {
        return requestBoard('/pair',{method:'POST',headers:{'X-OTA-Code':params.pin}},timeout);
      }
      if (action==='upload') {
        const bytes = new Uint8Array(params.image);
        const body = new FormData();
        body.append('firmware',new Blob([bytes],{type:'application/octet-stream'}),'tubitblock.bin');
        const headers = {
          'X-OTA-Code':params.pin, 'X-OTA-Length':String(bytes.length),
          'X-OTA-MD5':md5(bytes), 'X-OTA-Previous-Build':params.build
        };
        return requestBoard('/update',{method:'POST',headers,body},timeout);
      }
      throw new Error('不支援此 Wi-Fi OTA 操作。');
    },
    close() {
      closed = true;
      for (const request of requests) request.abort();
    }
  };
}

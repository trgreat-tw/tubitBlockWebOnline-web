import {md5} from './ble-ota.js';

const closedMessage = 'Wi-Fi OTA 連線已取消，請重新連線。';
const accessMessage = '無法直接連線。請確認板子已進入 Wi-Fi OTA、已更新至 0.4.3 或更新版本，並允許瀏覽器存取區域網路。也可選擇「相容模式」。';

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
        throw new Error(accessMessage);
      }
      if (!response.ok) {
        const message = (await response.text().catch(()=>'')).trim().slice(0,250);
        throw new Error(message||'板子拒絕此次 Wi-Fi OTA 操作。');
      }
      const result = await response.json().catch(()=>null);
      if (result?.direct!==true) {
        throw new Error('板子的韌體需更新到 Wi-Fi OTA 0.4.3 或更新版本才能直接連線。也可選擇「相容模式」。');
      }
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
      throw new Error('不支援此 Wi-Fi OTA 操作。');
    },
    async upload(bytes, pin, build, {progress, onBoardError}) {
      if (closed) throw new Error(closedMessage);
      const body = new FormData();
      body.append('firmware',new Blob([bytes],{type:'application/octet-stream'}),'tubitblock.bin');
      const request = new XMLHttpRequest();
      request.open('POST',origin+'/update');
      request.timeout=125000;
      request.setRequestHeader('X-OTA-Code',pin);
      request.setRequestHeader('X-OTA-Length',String(bytes.length));
      request.setRequestHeader('X-OTA-MD5',md5(bytes));
      request.setRequestHeader('X-OTA-Previous-Build',build);
      return new Promise((resolve,reject)=>{
        let sent = false;
        const finishSending = ()=>{
          sent = true;
          // The board still needs the connection to finish writing and validating.
          requests.delete(request);
          resolve();
        };
        request.upload.onprogress=event=>{
          if (event.lengthComputable) progress(event.loaded/event.total);
        };
        request.upload.onload=finishSending;
        request.onload=()=>{
          if (request.status>=200 && request.status<300) {
            finishSending();
            return;
          }
          const message=request.responseText.trim().slice(0,250) || '板子拒絕此次 Wi-Fi OTA 操作。';
          if (sent) onBoardError(message);
          else reject(new Error(message));
        };
        request.onerror=()=>reject(new Error('Wi-Fi 韌體未完整送出。請檢查區域網路連線，或改用「相容模式」。'));
        request.ontimeout=()=>reject(new Error('Wi-Fi 韌體傳送逾時，請重新連線。'));
        request.onabort=()=>reject(new Error(closedMessage));
        request.onloadend=()=>requests.delete(request);
        requests.add(request);
        try { request.send(body); }
        catch (error) {
          requests.delete(request);
          reject(error);
        }
      });
    },
    close() {
      closed = true;
      for (const request of requests) request.abort();
    }
  };
}

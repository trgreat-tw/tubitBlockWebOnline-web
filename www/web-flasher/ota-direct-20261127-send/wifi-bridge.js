export const usesPublicWifi = globalThis.location?.origin === 'https://tubitblock.trgreat.com';

const channel = 'tubitblock-wifi-ota';

export function openBoardPage(address, onClose) {
  const origin = `http://${address}`;
  const nonce = crypto.randomUUID();
  const panel = window.open(`${origin}/#tubit-ota=${nonce}`, '_blank');
  if (!panel) throw new Error('請允許 TUbitBlock 開啟板子分頁，再開始連線。');

  const pending = new Map();
  let nextId = 0;
  let closed = false;
  let resolveReady;
  let rejectReady;
  const ready = new Promise((resolve,reject)=>{resolveReady=resolve;rejectReady=reject;});

  function receive(event) {
    const reply = event.data;
    if (event.origin!==origin || event.source!==panel || reply?.channel!==channel || reply.nonce!==nonce) return;
    if (reply.ready) {
      clearTimeout(readyTimer);
      resolveReady();
      return;
    }
    const task = pending.get(reply.id);
    if (!task) return;
    pending.delete(reply.id);
    clearTimeout(task.timer);
    if (reply.error) task.reject(new Error(reply.error));
    else task.resolve(reply.data);
  }

  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(readyTimer);
    clearInterval(watcher);
    window.removeEventListener('message',receive);
    const error = new Error('板子的 Wi-Fi OTA 分頁已關閉。請重新連線。');
    rejectReady(error);
    for (const task of pending.values()) {
      clearTimeout(task.timer);
      task.reject(error);
    }
    pending.clear();
    if (!panel.closed) panel.close();
  }

  window.addEventListener('message',receive);
  const readyTimer = setTimeout(()=>rejectReady(new Error('板子分頁未回應。請確認使用同一個 Wi-Fi、IP 正確，並已安裝 8 MB Wi-Fi OTA 0.4.2。')),15000);
  const watcher = setInterval(()=>{
    if (!panel.closed) return;
    close();
    onClose();
  },750);

  async function request(action,params={},timeout=9000,transfer=[]) {
    await ready;
    if (closed || panel.closed) throw new Error('板子的 Wi-Fi OTA 分頁已關閉。請重新連線。');
    const id = ++nextId;
    return new Promise((resolve,reject)=>{
      const timer = setTimeout(()=>{
        pending.delete(id);
        reject(new Error('等待板子回應逾時，請查看板子的 Wi-Fi OTA 分頁。'));
      },timeout);
      pending.set(id,{resolve,reject,timer});
      try { panel.postMessage({channel,nonce,id,action,...params},origin,transfer); }
      catch (error) {
        clearTimeout(timer);
        pending.delete(id);
        reject(error);
      }
    });
  }

  return {request, close};
}

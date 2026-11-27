export const UUID = Object.freeze({
  service: 'a7b10000-6c37-4a1e-8b3b-e68b711ce001',
  control: 'a7b10001-6c37-4a1e-8b3b-e68b711ce001',
  data: 'a7b10002-6c37-4a1e-8b3b-e68b711ce001',
  status: 'a7b10003-6c37-4a1e-8b3b-e68b711ce001',
  info: 'a7b10004-6c37-4a1e-8b3b-e68b711ce001'
});
export const ERRORS = Object.freeze({1:'封包格式錯誤',2:'缺少 OTA 分割區，請先用 USB 安裝測試韌體',
  3:'韌體超過 OTA 分割區容量或資料長度不正確',4:'無法開始 Flash 更新',5:'資料位移不符，更新已中止',
  6:'Flash 寫入失敗',7:'韌體尚未傳完',8:'韌體校驗失敗，未切換程式',9:'傳輸閒置超時',
  10:'接收佇列已滿，請重新連線並使用相容模式',11:'更新視窗已關閉，請按住 BUTB、輕按 RESET，再持續按住 BUTB 約 2 秒後重新連線',
  12:'尚未開始更新',13:'連線中斷，更新已中止',14:'已有更新正在執行',
  15:'壓縮資料損毀或解壓後長度不符',16:'板子記憶體不足，請取消勾選壓縮後再試'});
export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const hex = bytes => [...bytes].map(b=>b.toString(16).padStart(2,'0')).join('');

// RFC 1321 MD5; integrity only. SHA-256 additionally checks the package manifest.
export function md5(input) {
  const length=input.length, bytes=new Uint8Array(((length+8>>>6)+1)*64);
  bytes.set(input); bytes[length]=0x80;
  const view=new DataView(bytes.buffer);
  view.setUint32(bytes.length-8,(length*8)>>>0,true);
  view.setUint32(bytes.length-4,Math.floor(length/0x20000000),true);
  const shift=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];
  const constant=Array.from({length:64},(_,i)=>(Math.abs(Math.sin(i+1))*4294967296)>>>0);
  let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  for(let offset=0;offset<bytes.length;offset+=64) {
    let a=a0,b=b0,c=c0,d=d0;
    for(let i=0;i<64;i++) {
      let f,g;
      if(i<16){ f=(b&c)|(~b&d);g=i; }
      else if(i<32){ f=(d&b)|(~d&c);g=(5*i+1)%16; }
      else if(i<48){ f=b^c^d;g=(3*i+5)%16; }
      else { f=c^(b|~d);g=7*i%16; }
      const n=(a+f+constant[i]+view.getUint32(offset+4*g,true))|0;
      const s=shift[(i>>>4)*4+i%4], next=(b+((n<<s)|(n>>>(32-s))))|0;
      a=d;d=c;c=b;b=next;
    }
    a0=(a0+a)|0;b0=(b0+b)|0;c0=(c0+c)|0;d0=(d0+d)|0;
  }
  const result=new Uint8Array(16), out=new DataView(result.buffer);
  [a0,b0,c0,d0].forEach((n,i)=>out.setUint32(4*i,n>>>0,true));
  return hex(result);
}
export async function inspectFirmware(bytes, manifest=null, transport='ble') {
  if (!(bytes instanceof Uint8Array) || bytes.length<288 || bytes.length>0x800000)
    throw new Error('請選取有效的 ESP32 application .bin');
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(bytes[0]!==0xe9 || v.getUint16(12,true)!==0 || v.getUint32(32,true)!==0xabcd5432)
    throw new Error('這不是原版 ESP32 的 application 映像，不能用於 TU:bit V2 OTA');
  const binary = new TextDecoder('latin1').decode(bytes);
  const wifi = transport==='wifi';
  if (wifi ? !binary.includes('TUBIT-WIFI-OTA-LAN/5') || binary.includes('TUBIT-BLE-OTA/1')
    : !binary.includes('TUBIT-BLE-OTA/1')) {
    throw new Error(wifi ? '編譯結果缺少獨立的 Wi-Fi OTA 接收功能。' : '編譯結果缺少藍牙 OTA 接收功能。');
  }
  const digest=md5(bytes);
  const sha256=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)));
  if(manifest && (manifest.protocol!==1 || manifest.product!=='TUbitV2' ||
    manifest.size!==bytes.length || manifest.md5!==digest || manifest.sha256!==sha256))
    throw new Error('韌體與測試包清單不符，請重新取得同一套 .bin 與 .json');
  return {size:bytes.length,md5:digest,sha256,version:manifest?.version??null};
}

export function assertFitsOta(size, {slot, flash}) {
  if (!Number.isSafeInteger(slot) || slot <= 0 || slot >= flash) {
    throw new Error('找不到可用的 OTA 分割區。請先用 USB 安裝與板子 Flash 容量相符的 0.3 接收器。');
  }
  if (size > slot) {
    const format = value => value.toLocaleString('en-US');
    throw new Error(`OTA 空間不足：程式需要 ${format(size)} bytes，板子可用 ${format(slot)} bytes。`);
  }
}
export function decodeStatus(value) {
  const v=value instanceof DataView ? value : new DataView(value.buffer,value.byteOffset,value.byteLength);
  if(v.byteLength!==20 || v.getUint8(0)!==1) throw new Error('板子使用不相容的 OTA 通訊協定');
  return {state:v.getUint8(1),error:v.getUint8(2),window:!!v.getUint8(3),
    received:v.getUint32(4,true),expected:v.getUint32(8,true),boot:v.getUint32(12,true),session:v.getUint32(16,true)};
}

export function transferPlan(info,properties,requestedChunk=508) {
  if(![16,128,240,508].includes(requestedChunk)) throw new Error('不支援的封包大小');
  const capabilities=info.wnr===true && properties?.writeWithoutResponse &&
    Number.isInteger(info.mtu) && info.mtu>=23 && info.mtu<=517 &&
    Number.isInteger(info.maxData) && info.maxData>=1 && info.maxData<=508 &&
    Number.isInteger(info.burst) && info.burst>=1 && info.burst<=24 &&
    (info.burst<=12 || (Number.isInteger(info.queue) && info.queue>=info.burst && info.queue<=32));
  const fastChunk=capabilities ? Math.min(requestedChunk,info.maxData,info.mtu-7) : 0;
  // A write command cannot use ATT long writes. Use only the peer's negotiated MTU.
  const withoutResponse=requestedChunk>=240 && fastChunk>=128;
  return {withoutResponse,chunkSize:withoutResponse?fastChunk:Math.min(240,requestedChunk),
    batchPackets:withoutResponse?info.burst:(requestedChunk===16?4:12)};
}

export async function preparePayload(bytes, info, compress) {
  // Compressed BEGIN occupies 23 bytes, plus the 3-byte ATT write header.
  if (!compress || info.deflate !== true || !Number.isInteger(info.mtu) || info.mtu < 26 ||
      typeof CompressionStream !== 'function') {
    return {payload:bytes, compressed:false, compressionSeconds:0};
  }
  const start = performance.now();
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
  const encoded = new Uint8Array(await new Response(stream).arrayBuffer());
  const compressed = encoded.length < bytes.length;
  return {
    payload:compressed ? encoded : bytes,
    compressed,
    compressionSeconds:(performance.now() - start) / 1000
  };
}

export class BleOta {
  constructor({log=()=>{},progress=()=>{}}={}) { this.log=log;this.progress=progress;this.busy=false; }
  async connect() {
    if(!globalThis.isSecureContext || !navigator.bluetooth)
      throw new Error('請在桌面版 Chrome／Edge 開啟 localhost 或 HTTPS 網頁，並啟用電腦藍牙');
    this.device=await navigator.bluetooth.requestDevice({filters:[{services:[UUID.service]}]});
    return this.bind();
  }
  async bind() {
    const server=await this.device.gatt.connect(), service=await server.getPrimaryService(UUID.service);
    [this.control,this.data,this.status,this.infoChar]=await Promise.all(
      ['control','data','status','info'].map(key=>service.getCharacteristic(UUID[key])));
    this.info=await this.readInfo();
    this.log(`已連線 ${this.device.name}，目前版本 ${this.info.version}`);
    return this.info;
  }
  async readInfo() {
    const info=JSON.parse(new TextDecoder().decode(await this.infoChar.readValue()));
    if(info.protocol!==1 || info.product!=='TUbitV2') throw new Error('裝置不是 TUbitV2 OTA 測試韌體');
    return info;
  }
  async watchStatus(info) {
    const characteristic=this.status;
    if(info.notify!==true || !characteristic.properties?.notify) return null;
    let latest=null, wake=null;
    const listener=event=>{
      try { latest=decodeStatus(event.target.value); } catch { return; }
      wake?.();
    };
    characteristic.addEventListener('characteristicvaluechanged',listener);
    try {
      await characteristic.startNotifications();
    } catch {
      characteristic.removeEventListener('characteristicvaluechanged',listener);
      this.log('啟用板端通知失敗，本次使用輪詢。');
      return null;
    }
    return {
      fallbackReads:0,
      get latest(){return latest;},
      wait:(milliseconds,signal)=>new Promise(resolve=>{
        const finish=changed=>{
          clearTimeout(timer);
          signal?.removeEventListener('abort',onAbort);
          wake=null;
          resolve(changed);
        };
        const onAbort=()=>finish(false);
        const timer=setTimeout(()=>finish(false),milliseconds);
        wake=()=>finish(true);
        signal?.addEventListener('abort',onAbort,{once:true});
        if(signal?.aborted) onAbort();
      }),
      close:async()=>{
        characteristic.removeEventListener('characteristicvaluechanged',listener);
        if(this.device?.gatt.connected) {
          try { await characteristic.stopNotifications(); }
          catch { this.log('關閉板端通知失敗，將繼續確認寫入結果。'); }
        }
      }
    };
  }
  async waitStatus(predicate,{timeout=12000,failOnError=true,pollInterval=25,signal=null,watch=null,scope=()=>true}={}) {
    const deadline=Date.now()+timeout;
    const matches=status=>{
      if(!status || !scope(status)) return false;
      if(predicate(status)) return true;
      if(failOnError && status.state===3) throw new Error(ERRORS[status.error]??`板子錯誤 ${status.error}`);
      return false;
    };
    while(Date.now()<deadline) {
      if(signal?.aborted) throw new Error('已取消更新');
      if(!this.device?.gatt.connected) throw new Error('藍牙連線中斷');
      if(watch) {
        if(matches(watch.latest)) return watch.latest;
        if(await watch.wait(Math.min(200,deadline-Date.now()),signal)) continue;
        if(signal?.aborted) throw new Error('已取消更新');
        if(!this.device?.gatt.connected) throw new Error('藍牙連線中斷');
        watch.fallbackReads++;
      }
      const status=decodeStatus(await this.status.readValue());
      if(matches(status)) return status;
      if(!watch) await sleep(pollInterval);
    }
    throw new Error('等待板子確認超時；請重新連線後重試');
  }
  async abort() {
    const previous=decodeStatus(await this.status.readValue());
    if(previous.state===2) throw new Error('板子已完成更新，正在重開機');
    await this.control.writeValueWithResponse(Uint8Array.of(2));
    return this.waitStatus(s=>s.session!==previous.session && [0,4].includes(s.state),{failOnError:false});
  }
  async transfer(payload,info,active,{chunkSize,signal}) {
    const {withoutResponse,chunkSize:packetBytes,batchPackets}=transferPlan(info,{
      writeWithoutResponse:this.data.properties?.writeWithoutResponse &&
        typeof this.data.writeValueWithoutResponse==='function'
    },chunkSize);
    const writeData=withoutResponse ? this.data.writeValueWithoutResponse.bind(this.data) : this.data.writeValueWithResponse.bind(this.data);
    const scope=status=>status.boot===active.boot && status.session===active.session;
    const windowBytes=batchPackets*packetBytes;
    const refillBytes=Math.ceil(batchPackets/2)*packetBytes;
    const watch=await this.watchStatus(info);
    const mode=watch?'板端通知':'輪詢';
    this.log(`開始傳送 ${payload.length.toLocaleString()} bytes · MTU ${info.mtu??'未知'} · ${packetBytes} bytes／包 · ${mode} · ${withoutResponse?`最多 ${batchPackets} 包待確認`:'逐包回應'}`);
    if(chunkSize>=240 && !withoutResponse) this.log('目前使用相容傳輸；快速傳輸需支援免回應寫入及足夠的連線 MTU。');
    try {
      const started=performance.now();
      let rateAt=started,rateBytes=0,rate=0,offset=0,acknowledged=0;
      while(acknowledged<payload.length) {
        // Use the last confirmed offset as credit to stay within the peer's window.
        const sendLimit=Math.min(payload.length,acknowledged+windowBytes);
        while(offset<sendLimit) {
          if(signal?.aborted) throw new Error('已取消更新');
          const part=payload.subarray(offset,Math.min(offset+packetBytes,sendLimit));
          const packet=new Uint8Array(part.length+4);
          new DataView(packet.buffer).setUint32(0,offset,true);
          packet.set(part,4);
          await writeData(packet);
          offset+=part.length;
        }
        const target=withoutResponse && offset<payload.length ? acknowledged+refillBytes : offset;
        const status=await this.waitStatus(s=>s.state===1 && s.received>=target && s.received<=offset &&
          (s.received===payload.length || s.received%packetBytes===0),
          {scope,signal,watch,pollInterval:withoutResponse?8:25});
        acknowledged=status.received;
        const now=performance.now(), elapsed=Math.max((now-started)/1000,0.001);
        if(now-rateAt>=1000) {
          rate=1000*(acknowledged-rateBytes)/(now-rateAt);
          rateAt=now;
          rateBytes=acknowledged;
        }
        const average=acknowledged/elapsed;
        this.progress({received:acknowledged,total:payload.length,elapsed,bytesPerSecond:rate||average,
          averageBytesPerSecond:average,remainingSeconds:(payload.length-acknowledged)/average});
      }
      const elapsed=Math.max((performance.now()-started)/1000,0.001);
      const fallback=watch?.fallbackReads ? ` · 備援讀取 ${watch.fallbackReads} 次` : '';
      this.log(`傳輸與寫入 ${elapsed.toFixed(2)} 秒 · 平均 ${(payload.length/elapsed/1000).toFixed(1)} KB/s · ${mode}${fallback}`);
    } finally { await watch?.close(); }
  }
  async upload(bytes,{manifest=null,chunkSize=508,signal=null,compress=true}={}) {
    if(this.busy) throw new Error('正在更新，請等待目前操作完成');
    if(!this.device?.gatt.connected) throw new Error('請先連線 TU:bit V2');
    if(![16,128,240,508].includes(chunkSize)) throw new Error('不支援的封包大小');
    this.busy=true;
    const totalStarted = performance.now();
    let begun=false,committed=false;
    try {
      const image=await inspectFirmware(bytes,manifest), oldInfo=this.info=await this.readInfo();
      assertFitsOta(bytes.length, oldInfo);
      const {payload, compressed, compressionSeconds} = await preparePayload(bytes, oldInfo, compress);
      if (signal?.aborted) throw new Error('已取消更新');
      if (compressed) {
        const savings = 100 * (1 - payload.length / bytes.length);
        this.log(`壓縮 ${compressionSeconds.toFixed(2)} 秒 · ${bytes.length.toLocaleString()} → ${payload.length.toLocaleString()} bytes · 少傳 ${savings.toFixed(1)}%`);
      } else if (compress) {
        this.log('本次傳送原始韌體。壓縮需 0.3 接收器、相容的瀏覽器與 MTU，且壓縮結果須比原檔小。');
      } else {
        this.log('本次以原始韌體傳送，供比較用時。');
      }
      const before=await this.abort();
      if(!before.window) throw new Error(ERRORS[11]);
      const start=new Uint8Array(compressed ? 23 : 20);
      start[0]=compressed ? 4 : 1;
      start[1]=bytes.length&255;start[2]=bytes.length>>>8&255;start[3]=bytes.length>>>16&255;
      start.set(image.md5.match(/../g).map(h=>parseInt(h,16)),4);
      if (compressed) {
        start[20]=payload.length&255;
        start[21]=payload.length>>>8&255;
        start[22]=payload.length>>>16&255;
      }
      await this.control.writeValueWithResponse(start);
      begun=true;
      const active=await this.waitStatus(s=>s.boot===oldInfo.boot && s.session!==before.session && s.state===1 && s.expected===payload.length);
      await this.transfer(payload,oldInfo,active,{chunkSize,signal});
      if(signal?.aborted) throw new Error('已取消更新');
      const verificationStarted = performance.now();
      await this.control.writeValueWithResponse(Uint8Array.of(3));
      await this.waitStatus(s=>s.state===2 && s.session===active.session && s.boot===oldInfo.boot);
      committed=true;
      this.log(`寫入完成，板端校驗通過 · 校驗 ${((performance.now()-verificationStarted)/1000).toFixed(2)} 秒 · OTA 共 ${((performance.now()-totalStarted)/1000).toFixed(1)} 秒`);
      this.log('板子即將重開機執行主程式。下次更新時，按住 BUTB、輕按 RESET，再持續按住 BUTB 約 2 秒。');
      this.device.gatt.disconnect();
    } catch(error) {
      if(begun && !committed && this.device?.gatt.connected) { try { await this.abort(); } catch {} }
      throw error;
    } finally { this.busy=false; }
  }
}

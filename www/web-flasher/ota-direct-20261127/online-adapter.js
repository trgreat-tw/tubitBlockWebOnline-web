import {assertFitsOta,inspectFirmware} from './ble-ota.js';

const profiles = new Map([
  [0x400000, {label:'4 MB', options:'PartitionScheme=min_spiffs,FlashSize=4M'}],
  [0x800000, {label:'8 MB', options:'PartitionScheme=default_8MB,FlashSize=8M'}]
]);

export function flashProfile(flash) {
  const profile = profiles.get(flash);
  if (!profile) throw new Error('此測試版支援 4 MB 和 8 MB 的 TU:bit V2。板子回報的 Flash 容量無法辨識。');
  return profile;
}

const wifiHeaders = ['TuBitWifiOta.h','TuBitOtaMode.h','LabNetwork.h','LabPage.h','SetupPage.h','Md5Js.h'];

function wifiEntry(version) {
  return `#include <Arduino.h>
#include "TuBitBootScreen.h"
#include "TuBitMotorStop.h"
#include "TuBitOtaMode.h"
#include "TuBitWifiOta.h"

void tubitUserSetup();
void tubitUserLoop();
bool wifiOta = false;
bool startupReady = false;

void setup() {
  startupReady = TuBitMotorStop::atBoot();
  if (!startupReady) {
    Serial.begin(115200);
    Serial.println("Startup halted: motor brake could not be verified.");
    return;
  }
  wifiOta = tubitWifiOtaButtonHeld();
  if (wifiOta) {
    Serial.begin(115200);
    TuBitWifiOta::begin("${version}");
  } else {
    if (TuBitBootScreen::show(false)) delay(250);
    tubitUserSetup();
  }
}

void loop() {
  if (startupReady) {
    if (wifiOta) TuBitWifiOta::poll();
    else tubitUserLoop();
  }
  delay(2);
}
`;
}

export function buildCompileRequest(source,{otaHeader,screenHeader,motorStopHeader,networkHeaders=[]},version,{flash,config,extensionLibraries,compileProject,transport='ble'}) {
  const profile = flashProfile(flash);
  if(!/^online-[a-zA-Z0-9-]{1,32}$/.test(version)) throw new Error('Online 版本字串不正確');
  if(!/void\s+setup\s*\(/.test(source) || !/void\s+loop\s*\(/.test(source))
    throw new Error('無法取得完整的 Arduino 程式。請確認程式包含 setup() 和 loop()。');
  const wifi = transport==='wifi';
  if (wifi && (flash!==0x800000 || !networkHeaders.length)) throw new Error('Wi-Fi OTA 使用 8 MB 韌體。');
  const entry=wifi ? wifiEntry(version) : `#include <Arduino.h>
#include "TuBitBleOta.h"
#include "TuBitBootScreen.h"
#include "TuBitMotorStop.h"

void tubitUserSetup();
void tubitUserLoop();

// BUTB is active low. BUTA (GPIO0) is the ESP32 serial-download strap.
constexpr uint8_t otaButtonPin = 2;
constexpr uint32_t otaHoldMs = 2000;
TuBitBleOta tubitOtaTransport;
bool otaMode = false;
bool startupReady = false;

static bool otaButtonHeld() {
  pinMode(otaButtonPin, INPUT_PULLUP);
  delay(5);
  const uint32_t started = millis();
  while (digitalRead(otaButtonPin) == LOW) {
    if (millis() - started >= otaHoldMs) return true;
    delay(10);
  }
  return false;
}

void setup() {
  startupReady = TuBitMotorStop::atBoot();
  if (!startupReady) {
    Serial.begin(115200);
    Serial.println("Startup halted: motor brake could not be verified.");
    return;
  }
  otaMode = otaButtonHeld();
  const bool screenShown = TuBitBootScreen::show(otaMode);
  if (otaMode) {
    Serial.begin(115200);
    tubitOtaTransport.begin("${version}");
    return;
  }
  if (screenShown) delay(250);
  tubitUserSetup();
}

void loop() {
  if (!startupReady) {
    delay(20);
    return;
  }
  if (otaMode) tubitOtaTransport.poll();
  else tubitUserLoop();
  delay(2);
}
`;
  // Macro renaming is isolated in a separate .cpp translation unit.
  // User code must declare helpers before use, as generated TUbitBlock C++ does.
  const user='#include <Arduino.h>\n#define setup tubitUserSetup\n#define loop tubitUserLoop\n'+source+'\n';
  const fqbn = `esp32:esp32:esp32:${profile.options},FlashMode=dio,FlashFreq=40`;
  return {
    fqbn, config, extensionLibraries, compileProject, entryFile:'OTA_Entry.ino',
    files:[
      {name:'OTA_Entry.ino',code:entry},
      ...(wifi ? networkHeaders : [{name:'TuBitBleOta.h',code:otaHeader}]),
      {name:'TuBitBootScreen.h',code:screenHeader},
      {name:'TuBitMotorStop.h',code:motorStopHeader},
      {name:'UserProgram.cpp',code:user}
    ]
  };
}

async function loadHeader(name) {
  const response=await fetch(new URL(name,import.meta.url));
  if(!response.ok) throw new Error(`測試頁缺少 ${name}`);
  return response.text();
}

export async function compileOnline(source,{endpoint='/compile',log=()=>{},info,params={},compileProject,transport='ble'}) {
  const url=new URL(endpoint,location.href);
  if(!['http:','https:'].includes(url.protocol)) throw new Error('編譯伺服器網址格式錯誤');
  assertFitsOta(1, info);
  const profile = flashProfile(info.flash);
  const [otaHeader,screenHeader,motorStopHeader]=await Promise.all([
    transport==='wifi' ? null : loadHeader('./TuBitBleOta.h'),
    loadHeader('./TuBitBootScreen.h'),loadHeader('./TuBitMotorStop.h')
  ]);
  const networkHeaders = transport==='wifi'
    ? await Promise.all(wifiHeaders.map(async name=>({name,code:await loadHeader('./'+name)})))
    : [];
  const version='online-'+Date.now();
  const payload=buildCompileRequest(source,{otaHeader,screenHeader,motorStopHeader,networkHeaders},version,{
    flash:info.flash, config:params.config, extensionLibraries:params.extensionLibraries, compileProject, transport
  });
  log(`線上編譯中 · ${profile.label} Flash · OTA 可用 ${info.slot.toLocaleString('en-US')} bytes`);
  const requestStarted=performance.now();
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(payload),signal:AbortSignal.timeout(300000)});
  const result=await response.json().catch(()=>null);
  if (!response.ok || !result?.success) {
    const detail = [result?.error,result?.details,result?.stderr,result?.output]
      .filter(value=>typeof value==='string').join('\n');
    if (/text section exceeds|sketch too big|region .+ overflowed|program storage space|maximum.*application size/i.test(detail)) {
      throw new Error(`OTA 空間不足：編譯結果超過 ${profile.label} 設定的程式容量。板子 OTA 可用 ${info.slot.toLocaleString('en-US')} bytes。\n${detail}`);
    }
    throw new Error(detail || `線上編譯失敗（HTTP ${response.status}）`);
  }
  const candidates=Object.entries(result.artifacts??{}).filter(([name])=>
    /\.bin$/i.test(name) && !/(bootloader|boot_app0|partitions|merged|with_bootloader)/i.test(name));
  if(candidates.length!==1) throw new Error('編譯結果無法唯一識別 application .bin，已停止');
  const bytes=Uint8Array.from(atob(candidates[0][1]),c=>c.charCodeAt(0));
  assertFitsOta(bytes.length,info);
  const image=await inspectFirmware(bytes,null,transport);
  const timing=result.timing;
  if (Number.isFinite(timing?.compileMs)) {
    const cacheName={project:'專案快取',board:'板型快取',cold:'首次編譯'}[timing.cache]??'線上編譯';
    const queue=timing.queueMs>=500 ? ` · 等候 ${(timing.queueMs/1000).toFixed(1)} 秒` : '';
    log(`NAS 編譯 ${(timing.compileMs/1000).toFixed(1)} 秒 · ${cacheName}${queue} · 含下載與校驗 ${((performance.now()-requestStarted)/1000).toFixed(1)} 秒`);
  }
  log(`線上編譯完成：${bytes.length.toLocaleString()} bytes，版本 ${version}`);
  return {bytes,manifest:{protocol:1,product:'TUbitV2',...image,version}};
}

#pragma once
#include <Arduino.h>
static const char labMd5Js[] PROGMEM = R"TUOTA_JS(
const hex = bytes => [...bytes].map(b=>b.toString(16).padStart(2,'0')).join('');

// RFC 1321 MD5; integrity only. SHA-256 additionally checks the package manifest.
function md5(input) {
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

)TUOTA_JS";

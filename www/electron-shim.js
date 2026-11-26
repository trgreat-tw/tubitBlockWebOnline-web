/* BEGIN GENERATED RUNTIME COMPAT */
/* TubitBlock runtime compatibility. Third-party licenses: runtime-compat.LICENSE.txt */
(()=>{var Gt=(e=>typeof require!="undefined"?require:typeof Proxy!="undefined"?new Proxy(e,{get:(t,r)=>(typeof require!="undefined"?require:t)[r]}):e)(function(e){if(typeof require!="undefined")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Q=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}};var pr=Q((Tt,Ft)=>{(function(e){var t=typeof Tt=="object"&&Tt&&!Tt.nodeType&&Tt,r=typeof Ft=="object"&&Ft&&!Ft.nodeType&&Ft,n=typeof global=="object"&&global;(n.global===n||n.window===n||n.self===n)&&(e=n);var i,a=2147483647,u=36,h=1,y=26,m=38,g=700,l=72,p=128,s="-",d=/^xn--/,c=/[^\x20-\x7E]/,_=/[\x2E\u3002\uFF0E\uFF61]/g,w={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},S=u-h,k=Math.floor,P=String.fromCharCode,E;function D(U){throw new RangeError(w[U])}function z(U,A){for(var O=U.length,H=[];O--;)H[O]=A(U[O]);return H}function N(U,A){var O=U.split("@"),H="";O.length>1&&(H=O[0]+"@",U=O[1]),U=U.replace(_,".");var j=U.split("."),$=z(j,A).join(".");return H+$}function K(U){for(var A=[],O=0,H=U.length,j,$;O<H;)j=U.charCodeAt(O++),j>=55296&&j<=56319&&O<H?($=U.charCodeAt(O++),($&64512)==56320?A.push(((j&1023)<<10)+($&1023)+65536):(A.push(j),O--)):A.push(j);return A}function x(U){return z(U,function(A){var O="";return A>65535&&(A-=65536,O+=P(A>>>10&1023|55296),A=56320|A&1023),O+=P(A),O}).join("")}function T(U){return U-48<10?U-22:U-65<26?U-65:U-97<26?U-97:u}function f(U,A){return U+22+75*(U<26)-((A!=0)<<5)}function F(U,A,O){var H=0;for(U=O?k(U/g):U>>1,U+=k(U/A);U>S*y>>1;H+=u)U=k(U/S);return k(H+(S+1)*U/(U+m))}function J(U){var A=[],O=U.length,H,j=0,$=p,rt=l,ot,tt,et,st,nt,ut,lt,o,B;for(ot=U.lastIndexOf(s),ot<0&&(ot=0),tt=0;tt<ot;++tt)U.charCodeAt(tt)>=128&&D("not-basic"),A.push(U.charCodeAt(tt));for(et=ot>0?ot+1:0;et<O;){for(st=j,nt=1,ut=u;et>=O&&D("invalid-input"),lt=T(U.charCodeAt(et++)),(lt>=u||lt>k((a-j)/nt))&&D("overflow"),j+=lt*nt,o=ut<=rt?h:ut>=rt+y?y:ut-rt,!(lt<o);ut+=u)B=u-o,nt>k(a/B)&&D("overflow"),nt*=B;H=A.length+1,rt=F(j-st,H,st==0),k(j/H)>a-$&&D("overflow"),$+=k(j/H),j%=H,A.splice(j++,0,$)}return x(A)}function L(U){var A,O,H,j,$,rt,ot,tt,et,st,nt,ut=[],lt,o,B,R;for(U=K(U),lt=U.length,A=p,O=0,$=l,rt=0;rt<lt;++rt)nt=U[rt],nt<128&&ut.push(P(nt));for(H=j=ut.length,j&&ut.push(s);H<lt;){for(ot=a,rt=0;rt<lt;++rt)nt=U[rt],nt>=A&&nt<ot&&(ot=nt);for(o=H+1,ot-A>k((a-O)/o)&&D("overflow"),O+=(ot-A)*o,A=ot,rt=0;rt<lt;++rt)if(nt=U[rt],nt<A&&++O>a&&D("overflow"),nt==A){for(tt=O,et=u;st=et<=$?h:et>=$+y?y:et-$,!(tt<st);et+=u)R=tt-st,B=u-st,ut.push(P(f(st+R%B,0))),tt=k(R/B);ut.push(P(f(tt,0))),$=F(O,o,H==j),O=0,++H}++O,++A}return ut.join("")}function Y(U){return N(U,function(A){return d.test(A)?J(A.slice(4).toLowerCase()):A})}function q(U){return N(U,function(A){return c.test(A)?"xn--"+L(A):A})}if(i={version:"1.4.1",ucs2:{decode:K,encode:x},decode:J,encode:L,toASCII:q,toUnicode:Y},typeof define=="function"&&typeof define.amd=="object"&&define.amd)define("punycode",function(){return i});else if(t&&r)if(Ft.exports==t)r.exports=i;else for(E in i)i.hasOwnProperty(E)&&(t[E]=i[E]);else e.punycode=i})(Tt)});var Ct=Q((Ts,mr)=>{"use strict";mr.exports=TypeError});var yr=Q(()=>{});var Yt=Q((Bs,Br)=>{var Ue=typeof Map=="function"&&Map.prototype,ze=Object.getOwnPropertyDescriptor&&Ue?Object.getOwnPropertyDescriptor(Map.prototype,"size"):null,ce=Ue&&ze&&typeof ze.get=="function"?ze.get:null,gr=Ue&&Map.prototype.forEach,Me=typeof Set=="function"&&Set.prototype,Re=Object.getOwnPropertyDescriptor&&Me?Object.getOwnPropertyDescriptor(Set.prototype,"size"):null,he=Me&&Re&&typeof Re.get=="function"?Re.get:null,vr=Me&&Set.prototype.forEach,Ni=typeof WeakMap=="function"&&WeakMap.prototype,Kt=Ni?WeakMap.prototype.has:null,Ui=typeof WeakSet=="function"&&WeakSet.prototype,Vt=Ui?WeakSet.prototype.has:null,Mi=typeof WeakRef=="function"&&WeakRef.prototype,_r=Mi?WeakRef.prototype.deref:null,qi=Boolean.prototype.valueOf,Wi=Object.prototype.toString,ji=Function.prototype.toString,$i=String.prototype.match,qe=String.prototype.slice,At=String.prototype.replace,Zi=String.prototype.toUpperCase,br=String.prototype.toLowerCase,Ir=RegExp.prototype.test,wr=Array.prototype.concat,vt=Array.prototype.join,Gi=Array.prototype.slice,xr=Math.floor,Fe=typeof BigInt=="function"?BigInt.prototype.valueOf:null,Pe=Object.getOwnPropertySymbols,De=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Symbol.prototype.toString:null,Dt=typeof Symbol=="function"&&typeof Symbol.iterator=="object",Jt=typeof Symbol=="function"&&Symbol.toStringTag&&(typeof Symbol.toStringTag===Dt||!0)?Symbol.toStringTag:null,zr=Object.prototype.propertyIsEnumerable,Sr=(typeof Reflect=="function"?Reflect.getPrototypeOf:Object.getPrototypeOf)||([].__proto__===Array.prototype?function(e){return e.__proto__}:null);function kr(e,t){if(e===1/0||e===-1/0||e!==e||e&&e>-1e3&&e<1e3||Ir.call(/e/,t))return t;var r=/[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;if(typeof e=="number"){var n=e<0?-xr(-e):xr(e);if(n!==e){var i=String(n),a=qe.call(t,i.length+1);return At.call(i,r,"$&_")+"."+At.call(At.call(a,/([0-9]{3})/g,"$&_"),/_$/,"")}}return At.call(t,r,"$&_")}var Be=yr(),Ar=Be.custom,Er=Tr(Ar)?Ar:null,Rr={__proto__:null,double:'"',single:"'"},Hi={__proto__:null,double:/(["\\])/g,single:/(['\\])/g};Br.exports=function e(t,r,n,i){var a=r||{};if(kt(a,"quoteStyle")&&!kt(Rr,a.quoteStyle))throw new TypeError('option "quoteStyle" must be "single" or "double"');if(kt(a,"maxStringLength")&&(typeof a.maxStringLength=="number"?a.maxStringLength<0&&a.maxStringLength!==1/0:a.maxStringLength!==null))throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');var u=kt(a,"customInspect")?a.customInspect:!0;if(typeof u!="boolean"&&u!=="symbol")throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");if(kt(a,"indent")&&a.indent!==null&&a.indent!=="	"&&!(parseInt(a.indent,10)===a.indent&&a.indent>0))throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');if(kt(a,"numericSeparator")&&typeof a.numericSeparator!="boolean")throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');var h=a.numericSeparator;if(typeof t=="undefined")return"undefined";if(t===null)return"null";if(typeof t=="boolean")return t?"true":"false";if(typeof t=="string")return Dr(t,a);if(typeof t=="number"){if(t===0)return 1/0/t>0?"0":"-0";var y=String(t);return h?kr(t,y):y}if(typeof t=="bigint"){var m=String(t)+"n";return h?kr(t,m):m}var g=typeof a.depth=="undefined"?5:a.depth;if(typeof n=="undefined"&&(n=0),n>=g&&g>0&&typeof t=="object")return Le(t)?"[Array]":"[Object]";var l=ca(a,n);if(typeof i=="undefined")i=[];else if(Fr(i,t)>=0)return"[Circular]";function p(F,J,L){if(J&&(i=Gi.call(i),i.push(J)),L){var Y={depth:a.depth};return kt(a,"quoteStyle")&&(Y.quoteStyle=a.quoteStyle),e(F,Y,n+1,i)}return e(F,a,n+1,i)}if(typeof t=="function"&&!Or(t)){var s=ra(t),d=le(t,p);return"[Function"+(s?": "+s:" (anonymous)")+"]"+(d.length>0?" { "+vt.call(d,", ")+" }":"")}if(Tr(t)){var c=Dt?At.call(String(t),/^(Symbol\(.*\))_[^)]*$/,"$1"):De.call(t);return typeof t=="object"&&!Dt?Ht(c):c}if(fa(t)){for(var _="<"+br.call(String(t.nodeName)),w=t.attributes||[],S=0;S<w.length;S++)_+=" "+w[S].name+"="+Pr(Ki(w[S].value),"double",a);return _+=">",t.childNodes&&t.childNodes.length&&(_+="..."),_+="</"+br.call(String(t.nodeName))+">",_}if(Le(t)){if(t.length===0)return"[]";var k=le(t,p);return l&&!la(k)?"["+Ne(k,l)+"]":"[ "+vt.call(k,", ")+" ]"}if(Ji(t)){var P=le(t,p);return!("cause"in Error.prototype)&&"cause"in t&&!zr.call(t,"cause")?"{ ["+String(t)+"] "+vt.call(wr.call("[cause]: "+p(t.cause),P),", ")+" }":P.length===0?"["+String(t)+"]":"{ ["+String(t)+"] "+vt.call(P,", ")+" }"}if(typeof t=="object"&&u){if(Er&&typeof t[Er]=="function"&&Be)return Be(t,{depth:g-n});if(u!=="symbol"&&typeof t.inspect=="function")return t.inspect()}if(na(t)){var E=[];return gr&&gr.call(t,function(F,J){E.push(p(J,t,!0)+" => "+p(F,t))}),Cr("Map",ce.call(t),E,l)}if(oa(t)){var D=[];return vr&&vr.call(t,function(F){D.push(p(F,t))}),Cr("Set",he.call(t),D,l)}if(ia(t))return Te("WeakMap");if(sa(t))return Te("WeakSet");if(aa(t))return Te("WeakRef");if(Xi(t))return Ht(p(Number(t)));if(ta(t))return Ht(p(Fe.call(t)));if(Qi(t))return Ht(qi.call(t));if(Yi(t))return Ht(p(String(t)));if(typeof window!="undefined"&&t===window)return"{ [object Window] }";if(typeof globalThis!="undefined"&&t===globalThis||typeof global!="undefined"&&t===global)return"{ [object globalThis] }";if(!Vi(t)&&!Or(t)){var z=le(t,p),N=Sr?Sr(t)===Object.prototype:t instanceof Object||t.constructor===Object,K=t instanceof Object?"":"null prototype",x=!N&&Jt&&Object(t)===t&&Jt in t?qe.call(Et(t),8,-1):K?"Object":"",T=N||typeof t.constructor!="function"?"":t.constructor.name?t.constructor.name+" ":"",f=T+(x||K?"["+vt.call(wr.call([],x||[],K||[]),": ")+"] ":"");return z.length===0?f+"{}":l?f+"{"+Ne(z,l)+"}":f+"{ "+vt.call(z,", ")+" }"}return String(t)};function Pr(e,t,r){var n=r.quoteStyle||t,i=Rr[n];return i+e+i}function Ki(e){return At.call(String(e),/"/g,"&quot;")}function It(e){return!Jt||!(typeof e=="object"&&(Jt in e||typeof e[Jt]!="undefined"))}function Le(e){return Et(e)==="[object Array]"&&It(e)}function Vi(e){return Et(e)==="[object Date]"&&It(e)}function Or(e){return Et(e)==="[object RegExp]"&&It(e)}function Ji(e){return Et(e)==="[object Error]"&&It(e)}function Yi(e){return Et(e)==="[object String]"&&It(e)}function Xi(e){return Et(e)==="[object Number]"&&It(e)}function Qi(e){return Et(e)==="[object Boolean]"&&It(e)}function Tr(e){if(Dt)return e&&typeof e=="object"&&e instanceof Symbol;if(typeof e=="symbol")return!0;if(!e||typeof e!="object"||!De)return!1;try{return De.call(e),!0}catch(t){}return!1}function ta(e){if(!e||typeof e!="object"||!Fe)return!1;try{return Fe.call(e),!0}catch(t){}return!1}var ea=Object.prototype.hasOwnProperty||function(e){return e in this};function kt(e,t){return ea.call(e,t)}function Et(e){return Wi.call(e)}function ra(e){if(e.name)return e.name;var t=$i.call(ji.call(e),/^function\s*([\w$]+)/);return t?t[1]:null}function Fr(e,t){if(e.indexOf)return e.indexOf(t);for(var r=0,n=e.length;r<n;r++)if(e[r]===t)return r;return-1}function na(e){if(!ce||!e||typeof e!="object")return!1;try{ce.call(e);try{he.call(e)}catch(t){return!0}return e instanceof Map}catch(t){}return!1}function ia(e){if(!Kt||!e||typeof e!="object")return!1;try{Kt.call(e,Kt);try{Vt.call(e,Vt)}catch(t){return!0}return e instanceof WeakMap}catch(t){}return!1}function aa(e){if(!_r||!e||typeof e!="object")return!1;try{return _r.call(e),!0}catch(t){}return!1}function oa(e){if(!he||!e||typeof e!="object")return!1;try{he.call(e);try{ce.call(e)}catch(t){return!0}return e instanceof Set}catch(t){}return!1}function sa(e){if(!Vt||!e||typeof e!="object")return!1;try{Vt.call(e,Vt);try{Kt.call(e,Kt)}catch(t){return!0}return e instanceof WeakSet}catch(t){}return!1}function fa(e){return!e||typeof e!="object"?!1:typeof HTMLElement!="undefined"&&e instanceof HTMLElement?!0:typeof e.nodeName=="string"&&typeof e.getAttribute=="function"}function Dr(e,t){if(e.length>t.maxStringLength){var r=e.length-t.maxStringLength,n="... "+r+" more character"+(r>1?"s":"");return Dr(qe.call(e,0,t.maxStringLength),t)+n}var i=Hi[t.quoteStyle||"single"];i.lastIndex=0;var a=At.call(At.call(e,i,"\\$1"),/[\x00-\x1f]/g,ua);return Pr(a,"single",t)}function ua(e){var t=e.charCodeAt(0),r={8:"b",9:"t",10:"n",12:"f",13:"r"}[t];return r?"\\"+r:"\\x"+(t<16?"0":"")+Zi.call(t.toString(16))}function Ht(e){return"Object("+e+")"}function Te(e){return e+" { ? }"}function Cr(e,t,r,n){var i=n?Ne(r,n):vt.call(r,", ");return e+" ("+t+") {"+i+"}"}function la(e){for(var t=0;t<e.length;t++)if(Fr(e[t],`
`)>=0)return!1;return!0}function ca(e,t){var r;if(e.indent==="	")r="	";else if(typeof e.indent=="number"&&e.indent>0)r=vt.call(Array(e.indent+1)," ");else return null;return{base:r,prev:vt.call(Array(t+1),r)}}function Ne(e,t){if(e.length===0)return"";var r=`
`+t.prev+t.base;return r+vt.call(e,","+r)+`
`+t.prev}function le(e,t){var r=Le(e),n=[];if(r){n.length=e.length;for(var i=0;i<e.length;i++)n[i]=kt(e,i)?t(e[i],e):""}var a=typeof Pe=="function"?Pe(e):[],u;if(Dt){u={};for(var h=0;h<a.length;h++)u["$"+a[h]]=a[h]}for(var y in e)kt(e,y)&&(r&&String(Number(y))===y&&y<e.length||Dt&&u["$"+y]instanceof Symbol||(Ir.call(/[^\w$]/,y)?n.push(t(y,e)+": "+t(e[y],e)):n.push(y+": "+t(e[y],e))));if(typeof Pe=="function")for(var m=0;m<a.length;m++)zr.call(e,a[m])&&n.push("["+t(a[m])+"]: "+t(e[a[m]],e));return n}});var Nr=Q((Ls,Lr)=>{"use strict";var ha=Yt(),da=Ct(),de=function(e,t,r){for(var n=e,i;(i=n.next)!=null;n=i)if(i.key===t)return n.next=i.next,r||(i.next=e.next,e.next=i),i},pa=function(e,t){if(e){var r=de(e,t);return r&&r.value}},ma=function(e,t,r){var n=de(e,t);n?n.value=r:e.next={key:t,next:e.next,value:r}},ya=function(e,t){return e?!!de(e,t):!1},ga=function(e,t){if(e)return de(e,t,!0)};Lr.exports=function(){var t,r={assert:function(n){if(!r.has(n))throw new da("Side channel does not contain "+ha(n))},delete:function(n){var i=ga(t,n);return i&&t&&!t.next&&(t=void 0),!!i},get:function(n){return pa(t,n)},has:function(n){return ya(t,n)},set:function(n,i){t||(t={next:void 0}),ma(t,n,i)}};return r}});var We=Q((Ns,Ur)=>{"use strict";Ur.exports=Object});var qr=Q((Us,Mr)=>{"use strict";Mr.exports=Error});var jr=Q((Ms,Wr)=>{"use strict";Wr.exports=EvalError});var Zr=Q((qs,$r)=>{"use strict";$r.exports=RangeError});var Hr=Q((Ws,Gr)=>{"use strict";Gr.exports=ReferenceError});var Vr=Q((js,Kr)=>{"use strict";Kr.exports=SyntaxError});var Yr=Q(($s,Jr)=>{"use strict";Jr.exports=URIError});var Qr=Q((Zs,Xr)=>{"use strict";Xr.exports=Math.abs});var en=Q((Gs,tn)=>{"use strict";tn.exports=Math.floor});var nn=Q((Hs,rn)=>{"use strict";rn.exports=Math.max});var on=Q((Ks,an)=>{"use strict";an.exports=Math.min});var fn=Q((Vs,sn)=>{"use strict";sn.exports=Math.pow});var ln=Q((Js,un)=>{"use strict";un.exports=Math.round});var hn=Q((Ys,cn)=>{"use strict";cn.exports=Number.isNaN||function(t){return t!==t}});var pn=Q((Xs,dn)=>{"use strict";var va=hn();dn.exports=function(t){return va(t)||t===0?t:t<0?-1:1}});var yn=Q((Qs,mn)=>{"use strict";mn.exports=Object.getOwnPropertyDescriptor});var je=Q((tf,gn)=>{"use strict";var pe=yn();if(pe)try{pe([],"length")}catch(e){pe=null}gn.exports=pe});var $e=Q((ef,vn)=>{"use strict";var me=Object.defineProperty||!1;if(me)try{me({},"a",{value:1})}catch(e){me=!1}vn.exports=me});var bn=Q((rf,_n)=>{"use strict";_n.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var t={},r=Symbol("test"),n=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(n)!=="[object Symbol]")return!1;var i=42;t[r]=i;for(var a in t)return!1;if(typeof Object.keys=="function"&&Object.keys(t).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(t).length!==0)return!1;var u=Object.getOwnPropertySymbols(t);if(u.length!==1||u[0]!==r||!Object.prototype.propertyIsEnumerable.call(t,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var h=Object.getOwnPropertyDescriptor(t,r);if(h.value!==i||h.enumerable!==!0)return!1}return!0}});var Sn=Q((nf,xn)=>{"use strict";var wn=typeof Symbol!="undefined"&&Symbol,_a=bn();xn.exports=function(){return typeof wn!="function"||typeof Symbol!="function"||typeof wn("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:_a()}});var Ze=Q((af,kn)=>{"use strict";kn.exports=typeof Reflect!="undefined"&&Reflect.getPrototypeOf||null});var Ge=Q((of,An)=>{"use strict";var ba=We();An.exports=ba.getPrototypeOf||null});var Cn=Q((sf,On)=>{"use strict";var wa="Function.prototype.bind called on incompatible ",xa=Object.prototype.toString,Sa=Math.max,ka="[object Function]",En=function(t,r){for(var n=[],i=0;i<t.length;i+=1)n[i]=t[i];for(var a=0;a<r.length;a+=1)n[a+t.length]=r[a];return n},Aa=function(t,r){for(var n=[],i=r||0,a=0;i<t.length;i+=1,a+=1)n[a]=t[i];return n},Ea=function(e,t){for(var r="",n=0;n<e.length;n+=1)r+=e[n],n+1<e.length&&(r+=t);return r};On.exports=function(t){var r=this;if(typeof r!="function"||xa.apply(r)!==ka)throw new TypeError(wa+r);for(var n=Aa(arguments,1),i,a=function(){if(this instanceof i){var g=r.apply(this,En(n,arguments));return Object(g)===g?g:this}return r.apply(t,En(n,arguments))},u=Sa(0,r.length-n.length),h=[],y=0;y<u;y++)h[y]="$"+y;if(i=Function("binder","return function ("+Ea(h,",")+"){ return binder.apply(this,arguments); }")(a),r.prototype){var m=function(){};m.prototype=r.prototype,i.prototype=new m,m.prototype=null}return i}});var Xt=Q((ff,In)=>{"use strict";var Oa=Cn();In.exports=Function.prototype.bind||Oa});var ye=Q((uf,zn)=>{"use strict";zn.exports=Function.prototype.call});var He=Q((lf,Rn)=>{"use strict";Rn.exports=Function.prototype.apply});var Tn=Q((cf,Pn)=>{"use strict";Pn.exports=typeof Reflect!="undefined"&&Reflect&&Reflect.apply});var Dn=Q((hf,Fn)=>{"use strict";var Ca=Xt(),Ia=He(),za=ye(),Ra=Tn();Fn.exports=Ra||Ca.call(za,Ia)});var Ke=Q((df,Bn)=>{"use strict";var Pa=Xt(),Ta=Ct(),Fa=ye(),Da=Dn();Bn.exports=function(t){if(t.length<1||typeof t[0]!="function")throw new Ta("a function is required");return Da(Pa,Fa,t)}});var Wn=Q((pf,qn)=>{"use strict";var Ba=Ke(),Ln=je(),Un;try{Un=[].__proto__===Array.prototype}catch(e){if(!e||typeof e!="object"||!("code"in e)||e.code!=="ERR_PROTO_ACCESS")throw e}var Ve=!!Un&&Ln&&Ln(Object.prototype,"__proto__"),Mn=Object,Nn=Mn.getPrototypeOf;qn.exports=Ve&&typeof Ve.get=="function"?Ba([Ve.get]):typeof Nn=="function"?function(t){return Nn(t==null?t:Mn(t))}:!1});var Hn=Q((mf,Gn)=>{"use strict";var jn=Ze(),$n=Ge(),Zn=Wn();Gn.exports=jn?function(t){return jn(t)}:$n?function(t){if(!t||typeof t!="object"&&typeof t!="function")throw new TypeError("getProto: not an object");return $n(t)}:Zn?function(t){return Zn(t)}:null});var Vn=Q((yf,Kn)=>{"use strict";var La=Function.prototype.call,Na=Object.prototype.hasOwnProperty,Ua=Xt();Kn.exports=Ua.call(La,Na)});var _e=Q((gf,ei)=>{"use strict";var it,Ma=We(),qa=qr(),Wa=jr(),ja=Zr(),$a=Hr(),Ut=Vr(),Nt=Ct(),Za=Yr(),Ga=Qr(),Ha=en(),Ka=nn(),Va=on(),Ja=fn(),Ya=ln(),Xa=pn(),Qn=Function,Je=function(e){try{return Qn('"use strict"; return ('+e+").constructor;")()}catch(t){}},Qt=je(),Qa=$e(),Ye=function(){throw new Nt},to=Qt?(function(){try{return arguments.callee,Ye}catch(e){try{return Qt(arguments,"callee").get}catch(t){return Ye}}})():Ye,Bt=Sn()(),pt=Hn(),eo=Ge(),ro=Ze(),ti=He(),te=ye(),Lt={},no=typeof Uint8Array=="undefined"||!pt?it:pt(Uint8Array),zt={__proto__:null,"%AggregateError%":typeof AggregateError=="undefined"?it:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer=="undefined"?it:ArrayBuffer,"%ArrayIteratorPrototype%":Bt&&pt?pt([][Symbol.iterator]()):it,"%AsyncFromSyncIteratorPrototype%":it,"%AsyncFunction%":Lt,"%AsyncGenerator%":Lt,"%AsyncGeneratorFunction%":Lt,"%AsyncIteratorPrototype%":Lt,"%Atomics%":typeof Atomics=="undefined"?it:Atomics,"%BigInt%":typeof BigInt=="undefined"?it:BigInt,"%BigInt64Array%":typeof BigInt64Array=="undefined"?it:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array=="undefined"?it:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView=="undefined"?it:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":qa,"%eval%":eval,"%EvalError%":Wa,"%Float16Array%":typeof Float16Array=="undefined"?it:Float16Array,"%Float32Array%":typeof Float32Array=="undefined"?it:Float32Array,"%Float64Array%":typeof Float64Array=="undefined"?it:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry=="undefined"?it:FinalizationRegistry,"%Function%":Qn,"%GeneratorFunction%":Lt,"%Int8Array%":typeof Int8Array=="undefined"?it:Int8Array,"%Int16Array%":typeof Int16Array=="undefined"?it:Int16Array,"%Int32Array%":typeof Int32Array=="undefined"?it:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":Bt&&pt?pt(pt([][Symbol.iterator]())):it,"%JSON%":typeof JSON=="object"?JSON:it,"%Map%":typeof Map=="undefined"?it:Map,"%MapIteratorPrototype%":typeof Map=="undefined"||!Bt||!pt?it:pt(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":Ma,"%Object.getOwnPropertyDescriptor%":Qt,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise=="undefined"?it:Promise,"%Proxy%":typeof Proxy=="undefined"?it:Proxy,"%RangeError%":ja,"%ReferenceError%":$a,"%Reflect%":typeof Reflect=="undefined"?it:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set=="undefined"?it:Set,"%SetIteratorPrototype%":typeof Set=="undefined"||!Bt||!pt?it:pt(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer=="undefined"?it:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":Bt&&pt?pt(""[Symbol.iterator]()):it,"%Symbol%":Bt?Symbol:it,"%SyntaxError%":Ut,"%ThrowTypeError%":to,"%TypedArray%":no,"%TypeError%":Nt,"%Uint8Array%":typeof Uint8Array=="undefined"?it:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray=="undefined"?it:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array=="undefined"?it:Uint16Array,"%Uint32Array%":typeof Uint32Array=="undefined"?it:Uint32Array,"%URIError%":Za,"%WeakMap%":typeof WeakMap=="undefined"?it:WeakMap,"%WeakRef%":typeof WeakRef=="undefined"?it:WeakRef,"%WeakSet%":typeof WeakSet=="undefined"?it:WeakSet,"%Function.prototype.call%":te,"%Function.prototype.apply%":ti,"%Object.defineProperty%":Qa,"%Object.getPrototypeOf%":eo,"%Math.abs%":Ga,"%Math.floor%":Ha,"%Math.max%":Ka,"%Math.min%":Va,"%Math.pow%":Ja,"%Math.round%":Ya,"%Math.sign%":Xa,"%Reflect.getPrototypeOf%":ro};if(pt)try{null.error}catch(e){Jn=pt(pt(e)),zt["%Error.prototype%"]=Jn}var Jn,io=function e(t){var r;if(t==="%AsyncFunction%")r=Je("async function () {}");else if(t==="%GeneratorFunction%")r=Je("function* () {}");else if(t==="%AsyncGeneratorFunction%")r=Je("async function* () {}");else if(t==="%AsyncGenerator%"){var n=e("%AsyncGeneratorFunction%");n&&(r=n.prototype)}else if(t==="%AsyncIteratorPrototype%"){var i=e("%AsyncGenerator%");i&&pt&&(r=pt(i.prototype))}return zt[t]=r,r},Yn={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},ee=Xt(),ge=Vn(),ao=ee.call(te,Array.prototype.concat),oo=ee.call(ti,Array.prototype.splice),Xn=ee.call(te,String.prototype.replace),ve=ee.call(te,String.prototype.slice),so=ee.call(te,RegExp.prototype.exec),fo=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,uo=/\\(\\)?/g,lo=function(t){var r=ve(t,0,1),n=ve(t,-1);if(r==="%"&&n!=="%")throw new Ut("invalid intrinsic syntax, expected closing `%`");if(n==="%"&&r!=="%")throw new Ut("invalid intrinsic syntax, expected opening `%`");var i=[];return Xn(t,fo,function(a,u,h,y){i[i.length]=h?Xn(y,uo,"$1"):u||a}),i},co=function(t,r){var n=t,i;if(ge(Yn,n)&&(i=Yn[n],n="%"+i[0]+"%"),ge(zt,n)){var a=zt[n];if(a===Lt&&(a=io(n)),typeof a=="undefined"&&!r)throw new Nt("intrinsic "+t+" exists, but is not available. Please file an issue!");return{alias:i,name:n,value:a}}throw new Ut("intrinsic "+t+" does not exist!")};ei.exports=function(t,r){if(typeof t!="string"||t.length===0)throw new Nt("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof r!="boolean")throw new Nt('"allowMissing" argument must be a boolean');if(so(/^%?[^%]*%?$/,t)===null)throw new Ut("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var n=lo(t),i=n.length>0?n[0]:"",a=co("%"+i+"%",r),u=a.name,h=a.value,y=!1,m=a.alias;m&&(i=m[0],oo(n,ao([0,1],m)));for(var g=1,l=!0;g<n.length;g+=1){var p=n[g],s=ve(p,0,1),d=ve(p,-1);if((s==='"'||s==="'"||s==="`"||d==='"'||d==="'"||d==="`")&&s!==d)throw new Ut("property names with quotes must have matching quotes");if((p==="constructor"||!l)&&(y=!0),i+="."+p,u="%"+i+"%",ge(zt,u))h=zt[u];else if(h!=null){if(!(p in h)){if(!r)throw new Nt("base intrinsic for "+t+" exists, but the property is not available.");return}if(Qt&&g+1>=n.length){var c=Qt(h,p);l=!!c,l&&"get"in c&&!("originalValue"in c.get)?h=c.get:h=h[p]}else l=ge(h,p),h=h[p];l&&!y&&(zt[u]=h)}}return h}});var Xe=Q((vf,ii)=>{"use strict";var ri=_e(),ni=Ke(),ho=ni([ri("%String.prototype.indexOf%")]);ii.exports=function(t,r){var n=ri(t,!!r);return typeof n=="function"&&ho(t,".prototype.")>-1?ni([n]):n}});var Qe=Q((_f,oi)=>{"use strict";var po=_e(),re=Xe(),mo=Yt(),yo=Ct(),ai=po("%Map%",!0),go=re("Map.prototype.get",!0),vo=re("Map.prototype.set",!0),_o=re("Map.prototype.has",!0),bo=re("Map.prototype.delete",!0),wo=re("Map.prototype.size",!0);oi.exports=!!ai&&function(){var t,r={assert:function(n){if(!r.has(n))throw new yo("Side channel does not contain "+mo(n))},delete:function(n){if(t){var i=bo(t,n);return wo(t)===0&&(t=void 0),i}return!1},get:function(n){if(t)return go(t,n)},has:function(n){return t?_o(t,n):!1},set:function(n,i){t||(t=new ai),vo(t,n,i)}};return r}});var fi=Q((bf,si)=>{"use strict";var xo=_e(),we=Xe(),So=Yt(),be=Qe(),ko=Ct(),Mt=xo("%WeakMap%",!0),Ao=we("WeakMap.prototype.get",!0),Eo=we("WeakMap.prototype.set",!0),Oo=we("WeakMap.prototype.has",!0),Co=we("WeakMap.prototype.delete",!0);si.exports=Mt?function(){var t,r,n={assert:function(i){if(!n.has(i))throw new ko("Side channel does not contain "+So(i))},delete:function(i){if(Mt&&i&&(typeof i=="object"||typeof i=="function")){if(t)return Co(t,i)}else if(be&&r)return r.delete(i);return!1},get:function(i){return Mt&&i&&(typeof i=="object"||typeof i=="function")&&t?Ao(t,i):r&&r.get(i)},has:function(i){return Mt&&i&&(typeof i=="object"||typeof i=="function")&&t?Oo(t,i):!!r&&r.has(i)},set:function(i,a){Mt&&i&&(typeof i=="object"||typeof i=="function")?(t||(t=new Mt),Eo(t,i,a)):be&&(r||(r=be()),r.set(i,a))}};return n}:be});var xe=Q((wf,ui)=>{"use strict";var Io=Ct(),zo=Yt(),Ro=Nr(),Po=Qe(),To=fi(),Fo=To||Po||Ro;ui.exports=function(){var t,r={assert:function(n){if(!r.has(n)){var i=n&&Object(n)===n?"the given object key":zo(n);throw new Io("Side channel does not contain "+i)}},delete:function(n){return!!t&&t.delete(n)},get:function(n){return t&&t.get(n)},has:function(n){return!!t&&t.has(n)},set:function(n,i){t||(t=Fo()),t.set(n,i)}};return r}});var Se=Q((xf,li)=>{"use strict";var Do=String.prototype.replace,Bo=/%20/g,tr={RFC1738:"RFC1738",RFC3986:"RFC3986"};li.exports={default:tr.RFC3986,formatters:{RFC1738:function(e){return Do.call(e,Bo,"+")},RFC3986:function(e){return String(e)}},RFC1738:tr.RFC1738,RFC3986:tr.RFC3986}});var or=Q((Sf,mi)=>{"use strict";var Lo=Se(),Ee=xe(),ci=$e(),er=Object.prototype.hasOwnProperty,bt=Array.isArray,Oe=Ee(),Ot=function(t,r){return Oe.set(t,r),t},Rt=function(t){return Oe.has(t)},ne=function(t){return Oe.get(t)},nr=function(t,r){Oe.set(t,r)},ar=Ee(),ke=function(t,r){return ar.set(t,r),t},rr=function(t){return ar.has(t)},hi=function(t){return ar.get(t)},_t=(function(){for(var e=[],t=0;t<256;++t)e[e.length]="%"+((t<16?"0":"")+t.toString(16)).toUpperCase();return e})(),No=function(t){for(;t.length>1;){var r=t.pop(),n=r.obj[r.prop];if(bt(n)){for(var i=[],a=0;a<n.length;++a)typeof n[a]!="undefined"&&(i[i.length]=n[a]);r.obj[r.prop]=i}}},Pt=function(t,r){for(var n=r&&r.plainObjects?{__proto__:null}:{},i=0;i<t.length;++i)typeof t[i]!="undefined"&&(n[i]=t[i]);return n},ir=function(t,r,n){r==="__proto__"&&ci?ci(t,r,{configurable:!0,enumerable:!0,value:n,writable:!0}):t[r]=n},Uo=function(t,r){for(var n=r,i=Object.keys(t),a=0;a<i.length;++a){var u=parseInt(i[a],10);String(u)===i[a]&&u>n&&(n=u)}return n},di=function(t,r,n){var i=[t,r];if(n&&typeof n.arrayLimit=="number"&&i.length>n.arrayLimit){if(n.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");return Ot(Pt(i,n),1)}return i},Mo=function e(t,r,n){if(!r)return t;if(typeof r!="object"&&typeof r!="function"){if(bt(t)){var i=t.length;if(n&&typeof n.arrayLimit=="number"&&i>=n.arrayLimit){if(n.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");return Ot(Pt(t.concat(r),n),i)}t[i]=r}else if(t&&typeof t=="object")if(Rt(t)){var a=ne(t)+1;t[a]=r,nr(t,a)}else if(n&&n.strictMerge&&rr(t)){var u=hi(t)+1;if(n.throwOnLimitExceeded&&typeof n.arrayLimit=="number"&&u>=n.arrayLimit)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");t[u]=r,ke(t,u)}else if(n&&n.strictMerge){var h=di(t,r,n);return bt(h)?ke(h,1):h}else(n&&(n.plainObjects||n.allowPrototypes)||!er.call(Object.prototype,r))&&(t[r]=!0);else return di(t,r,n);return t}if(!t||typeof t!="object"){if(Rt(r)){for(var y=Object.keys(r),m=n&&n.plainObjects?{__proto__:null,0:t}:{0:t},g=0;g<y.length;g++){var l=parseInt(y[g],10);m[l+1]=r[y[g]]}return Ot(m,ne(r)+1)}var p=[t].concat(r);if(n&&typeof n.arrayLimit=="number"&&p.length>n.arrayLimit){if(n.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");return Ot(Pt(p,n),p.length-1)}return p}var s=t;if(bt(t)&&!bt(r)&&(s=Pt(t,n),rr(t)&&ke(s,t.length-1)),bt(t)&&bt(r)){if(r.forEach(function(d,c){if(er.call(t,c)){var _=t[c];_&&typeof _=="object"&&d&&typeof d=="object"?t[c]=e(_,d,n):t[t.length]=d}else t[c]=d}),n&&typeof n.arrayLimit=="number"&&t.length>n.arrayLimit){if(n.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");return Ot(Pt(t,n),t.length-1)}return t}return Object.keys(r).reduce(function(d,c){var _=r[c];if(er.call(d,c)?ir(d,c,e(d[c],_,n)):ir(d,c,_),Rt(r)&&!Rt(d)&&Ot(d,Uo(d,ne(r))),Rt(d)){var w=parseInt(c,10);String(w)===c&&w>=0&&w>ne(d)&&nr(d,w)}if(rr(d)){var S=parseInt(c,10);String(S)===c&&S>hi(d)&&ke(d,S)}return d},s)},qo=function(t,r){return Object.keys(r).reduce(function(n,i){return ir(n,i,r[i]),n},t)},Wo=function(e,t,r){if(typeof e=="string"&&e.indexOf("%")===-1)return e.indexOf("+")===-1?e:e.replace(/\+/g," ");var n=e.replace(/\+/g," ");if(r==="iso-8859-1")return n.replace(/%[0-9a-f]{2}/gi,unescape);try{return decodeURIComponent(n)}catch(i){return n}},jo=typeof Symbol=="function"&&typeof Symbol.toPrimitive=="symbol",$o=Array.prototype.join,Zo=Array.prototype.toString,Go=Object.prototype.toString,pi=function e(t,r){if(!t||typeof t!="object"&&typeof t!="function"||jo&&t[Symbol.toPrimitive]!=null)return t;if(bt(t)&&t.toString===Zo&&t.join===$o){var n=r||Ee();if(n.has(t))return"";n.set(t,!0);for(var i,a=0;a<t.length;a+=1){var u=t[a],h=e(u,n);if(!i&&h!==u){i=[];for(var y=0;y<a;y+=1)i[y]=t[y]}i&&(i[a]=h)}return n.delete(t),i||t}if(typeof t.toString=="function")return t;var m=t.valueOf;if(typeof m=="function"){var g=m.call(t);if(!g||typeof g!="object"&&typeof g!="function")return String(g)}return Go.call(t)},Ae=1024,Ho=function(t,r,n,i,a){if(t.length===0)return t;var u=t;if(typeof t=="symbol"?u=Symbol.prototype.toString.call(t):typeof t!="string"&&(u=String(pi(t))),n==="iso-8859-1")return escape(u).replace(/%u[0-9a-f]{4}/gi,function(d){return"%26%23"+parseInt(d.slice(2),16)+"%3B"}).replace(/\+/g,"%2B");for(var h="",y=0;y<u.length;y+=Ae){var m=u.length>=Ae?u.slice(y,y+Ae):u;if(y+Ae<u.length){var g=m.charCodeAt(m.length-1);g>=55296&&g<=56319&&(m=m.slice(0,-1),y-=1)}for(var l=[],p=0;p<m.length;++p){var s=m.charCodeAt(p);if(s===45||s===46||s===95||s===126||s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122||a===Lo.RFC1738&&(s===40||s===41)){l[l.length]=m.charAt(p);continue}if(s<128){l[l.length]=_t[s];continue}if(s<2048){l[l.length]=_t[192|s>>6]+_t[128|s&63];continue}if(s<55296||s>=57344){l[l.length]=_t[224|s>>12]+_t[128|s>>6&63]+_t[128|s&63];continue}p+=1,s=65536+((s&1023)<<10|m.charCodeAt(p)&1023),l[l.length]=_t[240|s>>18]+_t[128|s>>12&63]+_t[128|s>>6&63]+_t[128|s&63]}h+=l.join("")}return h},Ko=function(t){for(var r=[{obj:{o:t},prop:"o"}],n=Ee(),i=0;i<r.length;++i)for(var a=r[i],u=a.obj[a.prop],h=Object.keys(u),y=0;y<h.length;++y){var m=h[y],g=u[m];typeof g=="object"&&g!==null&&!n.has(g)&&(r[r.length]={obj:u,prop:m},n.set(g,!0))}return No(r),t},Vo=function(t){return Object.prototype.toString.call(t)==="[object RegExp]"},Jo=function(t){return!t||typeof t!="object"?!1:!!(t.constructor&&typeof t.constructor.isBuffer=="function"&&t.constructor.isBuffer(t))},Yo=function(t,r,n,i,a){if(Rt(t)){if(a)throw new RangeError("Array limit exceeded. Only "+n+" element"+(n===1?"":"s")+" allowed in an array.");for(var u=bt(r)?r:[r],h=ne(t),y=0;y<u.length;++y)h+=1,t[h]=u[y];return nr(t,h),t}var m=[].concat(t,r);if(m.length>n){if(a)throw new RangeError("Array limit exceeded. Only "+n+" element"+(n===1?"":"s")+" allowed in an array.");return Ot(Pt(m,{plainObjects:i}),m.length-1)}return m},Xo=function(t,r){if(bt(t)){for(var n=[],i=0;i<t.length;i+=1)n[n.length]=r(t[i]);return n}return r(t)};mi.exports={arrayToObject:Pt,assign:qo,combine:Yo,compact:Ko,decode:Wo,encode:Ho,isBuffer:Jo,isOverflow:Rt,isRegExp:Vo,markOverflow:Ot,maybeMap:Xo,merge:Mo,toCoercible:pi}});var xi=Q((kf,wi)=>{"use strict";var vi=xe(),ie=or(),ae=Se(),yi=Object.prototype.hasOwnProperty,_i={brackets:function(t){return t+"[]"},comma:"comma",indices:function(t,r){return t+"["+r+"]"},repeat:function(t){return t}},wt=Array.isArray,Qo=Array.prototype.push,bi=function(e,t){Qo.apply(e,wt(t)?t:[t])},ts=Date.prototype.toISOString,gi=ae.default,dt={addQueryPrefix:!1,allowDots:!1,allowEmptyArrays:!1,arrayFormat:"indices",charset:"utf-8",charsetSentinel:!1,commaRoundTrip:!1,delimiter:"&",depth:1/0,encode:!0,encodeDotInKeys:!1,encoder:ie.encode,encodeValuesOnly:!1,filter:void 0,format:gi,formatter:ae.formatters[gi],indices:!1,serializeDate:function(t){return ts.call(t)},skipNulls:!1,strictNullHandling:!1},es=function(t){return typeof t=="string"||typeof t=="number"||typeof t=="boolean"||typeof t=="symbol"||typeof t=="bigint"},sr={},rs=function e(t,r,n,i,a,u,h,y,m,g,l,p,s,d,c,_,w,S,k,P){var E=t;if(P>k)throw new RangeError("Input depth exceeded depth option of "+k);for(var D=S,z=0,N=!1;(D=D.get(sr))!==void 0&&!N;){var K=D.get(t);if(z+=1,typeof K!="undefined"){if(K===z)throw new RangeError("Cyclic object value");N=!0}typeof D.get(sr)=="undefined"&&(z=0)}if(E=typeof g=="function"?g(r,E):E,E instanceof Date?E=s(E):n==="comma"&&wt(E)&&(E=ie.maybeMap(E,function(j){return j instanceof Date?s(j):j})),E===null){if(u)return c(m&&!_?m(r,dt.encoder,w,"key",d):r);E=""}if(es(E)||ie.isBuffer(E)){if(m){var x=_?r:m(r,dt.encoder,w,"key",d);return[c(x)+"="+c(m(E,dt.encoder,w,"value",d))]}return[c(r)+"="+c(String(E))]}var T=[];if(typeof E=="undefined")return T;var f;if(n==="comma"&&wt(E))_&&m&&(E=ie.maybeMap(E,function(j){return j==null?j:m(j,dt.encoder,w,"value",d)})),f=[{value:E.length>0?ie.toCoercible(E).join(",")||null:void 0}];else if(wt(g))f=g;else{var F=Object.keys(E);f=l?F.sort(l):F}var J=String(r),L=i&&wt(E)&&E.length===1?J+"[]":J;if(a&&wt(E)&&E.length===0&&Object.keys(E).length===0)return L+"[]";for(var Y=0;Y<f.length;++Y){var q=f[Y],U=typeof q=="object"&&q&&typeof q.value!="undefined"?q.value:E[q];if(!(h&&U===null)){var A=p&&y?String(q).replace(/\./g,"%2E"):String(q),O=wt(E)?typeof n=="function"?n(L,A):L:L+(p?"."+A:"["+A+"]");S.set(t,z);var H=vi();H.set(sr,S),bi(T,e(U,O,n,i,a,u,h,y,n==="comma"&&_&&wt(E)?null:m,g,l,p,s,d,c,_,w,H,k,P+1))}}return T},ns=function(t){if(!t)return dt;if(typeof t.allowEmptyArrays!="undefined"&&typeof t.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(typeof t.encodeDotInKeys!="undefined"&&typeof t.encodeDotInKeys!="boolean")throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");if(t.encoder!==null&&typeof t.encoder!="undefined"&&typeof t.encoder!="function")throw new TypeError("Encoder has to be a function.");var r=t.charset||dt.charset;if(typeof t.charset!="undefined"&&t.charset!=="utf-8"&&t.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");var n=ae.default;if(typeof t.format!="undefined"){if(!yi.call(ae.formatters,t.format))throw new TypeError("Unknown format option provided.");n=t.format}var i=ae.formatters[n],a=dt.filter;(typeof t.filter=="function"||wt(t.filter))&&(a=t.filter);var u;if(yi.call(_i,t.arrayFormat)?u=t.arrayFormat:"indices"in t?u=t.indices?"indices":"repeat":u=dt.arrayFormat,"commaRoundTrip"in t&&typeof t.commaRoundTrip!="boolean")throw new TypeError("`commaRoundTrip` must be a boolean, or absent");var h=typeof t.allowDots=="undefined"?t.encodeDotInKeys===!0?!0:dt.allowDots:!!t.allowDots;return{addQueryPrefix:typeof t.addQueryPrefix=="boolean"?t.addQueryPrefix:dt.addQueryPrefix,allowDots:h,allowEmptyArrays:typeof t.allowEmptyArrays=="boolean"?!!t.allowEmptyArrays:dt.allowEmptyArrays,arrayFormat:u,charset:r,charsetSentinel:typeof t.charsetSentinel=="boolean"?t.charsetSentinel:dt.charsetSentinel,commaRoundTrip:!!t.commaRoundTrip,delimiter:typeof t.delimiter=="undefined"?dt.delimiter:t.delimiter,depth:typeof t.depth=="number"?t.depth:dt.depth,encode:typeof t.encode=="boolean"?t.encode:dt.encode,encodeDotInKeys:typeof t.encodeDotInKeys=="boolean"?t.encodeDotInKeys:dt.encodeDotInKeys,encoder:typeof t.encoder=="function"?t.encoder:dt.encoder,encodeValuesOnly:typeof t.encodeValuesOnly=="boolean"?t.encodeValuesOnly:dt.encodeValuesOnly,filter:a,format:n,formatter:i,serializeDate:typeof t.serializeDate=="function"?t.serializeDate:dt.serializeDate,skipNulls:typeof t.skipNulls=="boolean"?t.skipNulls:dt.skipNulls,sort:typeof t.sort=="function"?t.sort:null,strictNullHandling:typeof t.strictNullHandling=="boolean"?t.strictNullHandling:dt.strictNullHandling}};wi.exports=function(e,t){var r=e,n=ns(t),i,a;typeof n.filter=="function"?(a=n.filter,r=a("",r)):wt(n.filter)&&(a=n.filter,i=a);var u=[];if(typeof r!="object"||r===null)return"";var h=_i[n.arrayFormat],y=h==="comma"&&n.commaRoundTrip;i||(i=Object.keys(r)),n.sort&&i.sort(n.sort);for(var m=vi(),g=0;g<i.length;++g){var l=i[g];if(!(typeof l=="undefined"||l===null)){var p=r[l];if(!(n.skipNulls&&p===null)){var s=n.encodeDotInKeys?String(l).replace(/\./g,"%2E"):String(l);bi(u,rs(p,s,h,y,n.allowEmptyArrays,n.strictNullHandling,n.skipNulls,n.encodeDotInKeys,n.encode?n.encoder:null,n.filter,n.sort,n.allowDots,n.serializeDate,n.format,n.formatter,n.encodeValuesOnly,n.charset,m,n.depth,0))}}}var d=u.join(n.delimiter),c=n.addQueryPrefix===!0?"?":"";return n.charsetSentinel&&(n.charset==="iso-8859-1"?c+="utf8=%26%2310003%3B"+n.delimiter:c+="utf8=%E2%9C%93"+n.delimiter),d.length>0?c+d:""}});var Ei=Q((Af,Ai)=>{"use strict";var is=xe(),xt=or(),Ce=Object.prototype.hasOwnProperty,oe=Array.isArray,Si=Object.getPrototypeOf,as=function(t){if(!t||typeof t!="object")return!1;if(oe(t))return!0;var r=Si(t);return r===Object.prototype||r===null},os=function(t){if(oe(t)){var r=[];return r.length=t.length,r}return Si(t)===null?{__proto__:null}:{}},ss=function(t){for(var r=is(),n={},i=[{source:t,target:n}],a=0;a<i.length;++a)for(var u=i[a].source,h=i[a].target,y=Object.keys(u),m=0;m<y.length;++m){var g=u[y[m]];if(as(g)){if(!r.has(g)){var l=os(g);r.set(g,l),i[i.length]={source:g,target:l}}h[y[m]]=r.get(g)}else h[y[m]]=g}return n},ct={allowDots:!1,allowEmptyArrays:!1,allowPrototypes:!1,allowSparse:!1,arrayLimit:20,charset:"utf-8",charsetSentinel:!1,comma:!1,decodeDotInKeys:!1,decoder:xt.decode,delimiter:"&",depth:5,duplicates:"combine",ignoreQueryPrefix:!1,interpretNumericEntities:!1,parameterLimit:1e3,parseArrays:!0,plainObjects:!1,strictDepth:!1,strictMerge:!0,strictNullHandling:!1,throwOnLimitExceeded:!1},fs=function(e){return e.replace(/&#(\d+);/g,function(t,r){return String.fromCharCode(parseInt(r,10))})},ki=function(e,t,r){if(e&&typeof e=="string"&&t.comma&&e.indexOf(",")>-1){if(t.throwOnLimitExceeded)for(var n=0,i=e.indexOf(",");i>-1;){if(n+=1,n>=t.arrayLimit)throw new RangeError("Array limit exceeded. Only "+t.arrayLimit+" element"+(t.arrayLimit===1?"":"s")+" allowed in an array.");i=e.indexOf(",",i+1)}return e.split(",")}if(t.throwOnLimitExceeded&&r>=t.arrayLimit)throw new RangeError("Array limit exceeded. Only "+t.arrayLimit+" element"+(t.arrayLimit===1?"":"s")+" allowed in an array.");return e},us="utf8=%26%2310003%3B",ls="utf8=%E2%9C%93",cs=function(t,r){var n={__proto__:null},i=r.ignoreQueryPrefix?t.replace(/^\?/,""):t;i=i.replace(/%5B/gi,"[").replace(/%5D/gi,"]");var a=r.parameterLimit===1/0?void 0:r.parameterLimit,u=i.split(r.delimiter,r.throwOnLimitExceeded&&typeof a!="undefined"?a+1:a);if(r.throwOnLimitExceeded&&typeof a!="undefined"&&u.length>a)throw new RangeError("Parameter limit exceeded. Only "+a+" parameter"+(a===1?"":"s")+" allowed.");var h=-1,y,m=r.charset;if(r.charsetSentinel)for(y=0;y<u.length;++y)u[y].indexOf("utf8=")===0&&(u[y]===ls?m="utf-8":u[y]===us&&(m="iso-8859-1"),h=y,y=u.length);for(y=0;y<u.length;++y)if(y!==h){var g=u[y],l=g.indexOf("]="),p=l===-1?g.indexOf("="):l+1,s=p>1&&g.slice(p-2,p)==="[]",d,c;if(p===-1?(d=r.decoder(g,ct.decoder,m,"key"),c=r.strictNullHandling?null:""):(d=r.decoder(g.slice(0,p),ct.decoder,m,"key"),d!==null&&(c=xt.maybeMap(ki(g.slice(p+1),r,oe(n[d])?n[d].length:0),function(w){return r.decoder(w,ct.decoder,m,"value")}))),c&&r.interpretNumericEntities&&m==="iso-8859-1"&&(c=fs(String(c))),s&&(c=oe(c)?[c]:c),r.comma&&oe(c)&&c.length>r.arrayLimit&&(c=xt.combine([],c,r.arrayLimit,r.plainObjects,r.throwOnLimitExceeded)),d!==null){var _=Ce.call(n,d);_&&(r.duplicates==="combine"||s)?n[d]=xt.combine(n[d],c,r.arrayLimit,r.plainObjects,r.throwOnLimitExceeded):(!_||r.duplicates==="last")&&(n[d]=c)}}return n},hs=function(e,t,r,n){var i=0;if(e.length>0&&e[e.length-1]==="[]"){var a=e.slice(0,-1).join("");i=Array.isArray(t)&&t[a]?t[a].length:0}for(var u=n?t:ki(t,r,i),h=e.length-1;h>=0;--h){var y,m=e[h];if(m==="[]"&&r.parseArrays)xt.isOverflow(u)?y=u:y=r.allowEmptyArrays&&(u===""||r.strictNullHandling&&u===null)?[]:xt.combine([],u,r.arrayLimit,r.plainObjects,r.throwOnLimitExceeded);else{y=r.plainObjects?{__proto__:null}:{};var g=m.charAt(0)==="["&&m.charAt(m.length-1)==="]"?m.slice(1,-1):m,l=r.decodeDotInKeys?g.replace(/%2E/g,"."):g,p=parseInt(l,10),s=!isNaN(p)&&m!==l&&String(p)===l&&p>=0&&r.parseArrays;if(!r.parseArrays&&l==="")y={0:u};else if(s&&p<r.arrayLimit)y=[],y[p]=u;else{if(s&&r.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+r.arrayLimit+" element"+(r.arrayLimit===1?"":"s")+" allowed in an array.");s?(y[p]=u,xt.markOverflow(y,p)):l!=="__proto__"&&(y[l]=u)}}u=y}return u},ds=function(t){for(var r="",n=0,i=0;i<t.length;i+=1){var a=t.charCodeAt(i);if(a===91)n+=1,r+="[";else if(a===93)n>0&&(n-=1),r+="]";else if(a===46&&n===0&&i+1<t.length&&t.charCodeAt(i+1)!==46&&t.charCodeAt(i+1)!==91){for(var u=i+1,h=u;h<t.length&&t.charCodeAt(h)!==46&&t.charCodeAt(h)!==91;)h+=1;r+="["+t.slice(u,h)+"]",i=h-1}else r+=t.charAt(i)}return r},ps=function(t,r){var n=r.allowDots?ds(t):t;if(r.depth<=0)return!r.plainObjects&&Ce.call(Object.prototype,n)&&!r.allowPrototypes?void 0:[n];var i=[],a=n.indexOf("["),u=a>=0?n.slice(0,a):n;if(u){if(!r.plainObjects&&Ce.call(Object.prototype,u)&&!r.allowPrototypes)return;i[i.length]=u}for(var h=n.length,y=a,m=0;y>=0&&m<r.depth;){for(var g=1,l=y+1,p=-1;l<h&&p<0;){var s=n.charCodeAt(l);s===91?g+=1:s===93&&(g-=1,g===0&&(p=l)),l+=1}if(p<0)return i[i.length]="["+n.slice(y)+"]",i;var d=n.slice(y,p+1),c=d.slice(1,-1);if(!r.plainObjects&&Ce.call(Object.prototype,c)&&!r.allowPrototypes)return;i[i.length]=d,m+=1,y=n.indexOf("[",p+1)}if(y>=0){if(r.strictDepth===!0)throw new RangeError("Input depth exceeded depth option of "+r.depth+" and strictDepth is true");i[i.length]="["+n.slice(y)+"]"}return i},ms=function(t,r,n,i){if(t){var a=ps(t,n);if(a)return hs(a,r,n,i)}},ys=function(t){if(!t)return ct;if(typeof t.allowEmptyArrays!="undefined"&&typeof t.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(typeof t.decodeDotInKeys!="undefined"&&typeof t.decodeDotInKeys!="boolean")throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");if(t.decoder!==null&&typeof t.decoder!="undefined"&&typeof t.decoder!="function")throw new TypeError("Decoder has to be a function.");if(typeof t.charset!="undefined"&&t.charset!=="utf-8"&&t.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");if(typeof t.throwOnLimitExceeded!="undefined"&&typeof t.throwOnLimitExceeded!="boolean")throw new TypeError("`throwOnLimitExceeded` option must be a boolean");var r=typeof t.charset=="undefined"?ct.charset:t.charset,n=typeof t.duplicates=="undefined"?ct.duplicates:t.duplicates;if(n!=="combine"&&n!=="first"&&n!=="last")throw new TypeError("The duplicates option must be either combine, first, or last");var i=typeof t.allowDots=="undefined"?t.decodeDotInKeys===!0?!0:ct.allowDots:!!t.allowDots;return{allowDots:i,allowEmptyArrays:typeof t.allowEmptyArrays=="boolean"?!!t.allowEmptyArrays:ct.allowEmptyArrays,allowPrototypes:typeof t.allowPrototypes=="boolean"?t.allowPrototypes:ct.allowPrototypes,allowSparse:typeof t.allowSparse=="boolean"?t.allowSparse:ct.allowSparse,arrayLimit:typeof t.arrayLimit=="number"?t.arrayLimit:ct.arrayLimit,charset:r,charsetSentinel:typeof t.charsetSentinel=="boolean"?t.charsetSentinel:ct.charsetSentinel,comma:typeof t.comma=="boolean"?t.comma:ct.comma,decodeDotInKeys:typeof t.decodeDotInKeys=="boolean"?t.decodeDotInKeys:ct.decodeDotInKeys,decoder:typeof t.decoder=="function"?t.decoder:ct.decoder,delimiter:typeof t.delimiter=="string"||xt.isRegExp(t.delimiter)?t.delimiter:ct.delimiter,depth:typeof t.depth=="number"||t.depth===!1?+t.depth:ct.depth,duplicates:n,ignoreQueryPrefix:t.ignoreQueryPrefix===!0,interpretNumericEntities:typeof t.interpretNumericEntities=="boolean"?t.interpretNumericEntities:ct.interpretNumericEntities,parameterLimit:typeof t.parameterLimit=="number"?t.parameterLimit:ct.parameterLimit,parseArrays:t.parseArrays!==!1,plainObjects:typeof t.plainObjects=="boolean"?t.plainObjects:ct.plainObjects,strictDepth:typeof t.strictDepth=="boolean"?!!t.strictDepth:ct.strictDepth,strictMerge:typeof t.strictMerge=="boolean"?!!t.strictMerge:ct.strictMerge,strictNullHandling:typeof t.strictNullHandling=="boolean"?t.strictNullHandling:ct.strictNullHandling,throwOnLimitExceeded:typeof t.throwOnLimitExceeded=="boolean"?t.throwOnLimitExceeded:!1}};Ai.exports=function(e,t){var r=ys(t);if(e===""||e===null||typeof e=="undefined")return r.plainObjects?{__proto__:null}:{};for(var n=typeof e=="string"?cs(e,r):ss(e),i=r.plainObjects?{__proto__:null}:{},a=Object.keys(n),u=0;u<a.length;++u){var h=a[u],y=ms(h,n[h],r,typeof e=="string");i=xt.merge(i,y,r)}return r.allowSparse===!0?i:xt.compact(i)}});var Ci=Q((Ef,Oi)=>{"use strict";var gs=xi(),vs=Ei(),_s=Se();Oi.exports={formats:_s,parse:vs,stringify:gs}});var Pi=Q(Wt=>{"use strict";var bs=pr();function yt(){this.protocol=null,this.slashes=null,this.auth=null,this.host=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.query=null,this.pathname=null,this.path=null,this.href=null}var ws=/^([a-z0-9.+-]+:)/i,xs=/:[0-9]*$/,Ss=/^(\/\/?(?!\/)[^?\s]*)(\?[^\s]*)?$/,ks=["<",">",'"',"`"," ","\r",`
`,"	"],As=["{","}","|","\\","^","`"].concat(ks),fr=["'"].concat(As),Ii=["%","/","?",";","#"].concat(fr),zi=["/","?","#"],Es=255,Ri=/^[+a-z0-9A-Z_-]{0,63}$/,Os=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,Cs={javascript:!0,"javascript:":!0},ur={javascript:!0,"javascript:":!0},qt={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0},lr=Ci();function se(e,t,r){if(e&&typeof e=="object"&&e instanceof yt)return e;var n=new yt;return n.parse(e,t,r),n}yt.prototype.parse=function(e,t,r){if(typeof e!="string")throw new TypeError("Parameter 'url' must be a string, not "+typeof e);var n=e.indexOf("?"),i=n!==-1&&n<e.indexOf("#")?"?":"#",a=e.split(i),u=/\\/g;a[0]=a[0].replace(u,"/"),e=a.join(i);var h=e;if(h=h.trim(),!r&&e.split("#").length===1){var y=Ss.exec(h);if(y)return this.path=h,this.href=h,this.pathname=y[1],y[2]?(this.search=y[2],t?this.query=lr.parse(this.search.substr(1)):this.query=this.search.substr(1)):t&&(this.search="",this.query={}),this}var m=ws.exec(h);if(m){m=m[0];var g=m.toLowerCase();this.protocol=g,h=h.substr(m.length)}if(r||m||h.match(/^\/\/[^@/]+@[^@/]+/)){var l=h.substr(0,2)==="//";l&&!(m&&ur[m])&&(h=h.substr(2),this.slashes=!0)}if(!ur[m]&&(l||m&&!qt[m])){for(var p=-1,s=0;s<zi.length;s++){var d=h.indexOf(zi[s]);d!==-1&&(p===-1||d<p)&&(p=d)}var c,_;p===-1?_=h.lastIndexOf("@"):_=h.lastIndexOf("@",p),_!==-1&&(c=h.slice(0,_),h=h.slice(_+1),this.auth=decodeURIComponent(c)),p=-1;for(var s=0;s<Ii.length;s++){var d=h.indexOf(Ii[s]);d!==-1&&(p===-1||d<p)&&(p=d)}p===-1&&(p=h.length),this.host=h.slice(0,p),h=h.slice(p),this.parseHost(),this.hostname=this.hostname||"";var w=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!w)for(var S=this.hostname.split(/\./),s=0,k=S.length;s<k;s++){var P=S[s];if(P&&!P.match(Ri)){for(var E="",D=0,z=P.length;D<z;D++)P.charCodeAt(D)>127?E+="x":E+=P[D];if(!E.match(Ri)){var N=S.slice(0,s),K=S.slice(s+1),x=P.match(Os);x&&(N.push(x[1]),K.unshift(x[2])),K.length&&(h="/"+K.join(".")+h),this.hostname=N.join(".");break}}}this.hostname.length>Es?this.hostname="":this.hostname=this.hostname.toLowerCase(),w||(this.hostname=bs.toASCII(this.hostname));var T=this.port?":"+this.port:"",f=this.hostname||"";this.host=f+T,this.href+=this.host,w&&(this.hostname=this.hostname.substr(1,this.hostname.length-2),h[0]!=="/"&&(h="/"+h))}if(!Cs[g])for(var s=0,k=fr.length;s<k;s++){var F=fr[s];if(h.indexOf(F)!==-1){var J=encodeURIComponent(F);J===F&&(J=escape(F)),h=h.split(F).join(J)}}var L=h.indexOf("#");L!==-1&&(this.hash=h.substr(L),h=h.slice(0,L));var Y=h.indexOf("?");if(Y!==-1?(this.search=h.substr(Y),this.query=h.substr(Y+1),t&&(this.query=lr.parse(this.query)),h=h.slice(0,Y)):t&&(this.search="",this.query={}),h&&(this.pathname=h),qt[g]&&this.hostname&&!this.pathname&&(this.pathname="/"),this.pathname||this.search){var T=this.pathname||"",q=this.search||"";this.path=T+q}return this.href=this.format(),this};function Is(e){return typeof e=="string"&&(e=se(e)),e instanceof yt?e.format():yt.prototype.format.call(e)}yt.prototype.format=function(){var e=this.auth||"";e&&(e=encodeURIComponent(e),e=e.replace(/%3A/i,":"),e+="@");var t=this.protocol||"",r=this.pathname||"",n=this.hash||"",i=!1,a="";this.host?i=e+this.host:this.hostname&&(i=e+(this.hostname.indexOf(":")===-1?this.hostname:"["+this.hostname+"]"),this.port&&(i+=":"+this.port)),this.query&&typeof this.query=="object"&&Object.keys(this.query).length&&(a=lr.stringify(this.query,{arrayFormat:"repeat",addQueryPrefix:!1}));var u=this.search||a&&"?"+a||"";return t&&t.substr(-1)!==":"&&(t+=":"),this.slashes||(!t||qt[t])&&i!==!1?(i="//"+(i||""),r&&r.charAt(0)!=="/"&&(r="/"+r)):i||(i=""),n&&n.charAt(0)!=="#"&&(n="#"+n),u&&u.charAt(0)!=="?"&&(u="?"+u),r=r.replace(/[?#]/g,function(h){return encodeURIComponent(h)}),u=u.replace("#","%23"),t+i+r+u+n};function zs(e,t){return se(e,!1,!0).resolve(t)}yt.prototype.resolve=function(e){return this.resolveObject(se(e,!1,!0)).format()};function Rs(e,t){return e?se(e,!1,!0).resolveObject(t):t}yt.prototype.resolveObject=function(e){if(typeof e=="string"){var t=new yt;t.parse(e,!1,!0),e=t}for(var r=new yt,n=Object.keys(this),i=0;i<n.length;i++){var a=n[i];r[a]=this[a]}if(r.hash=e.hash,e.href==="")return r.href=r.format(),r;if(e.slashes&&!e.protocol){for(var u=Object.keys(e),h=0;h<u.length;h++){var y=u[h];y!=="protocol"&&(r[y]=e[y])}return qt[r.protocol]&&r.hostname&&!r.pathname&&(r.pathname="/",r.path=r.pathname),r.href=r.format(),r}if(e.protocol&&e.protocol!==r.protocol){if(!qt[e.protocol]){for(var m=Object.keys(e),g=0;g<m.length;g++){var l=m[g];r[l]=e[l]}return r.href=r.format(),r}if(r.protocol=e.protocol,!e.host&&!ur[e.protocol]){for(var k=(e.pathname||"").split("/");k.length&&!(e.host=k.shift()););e.host||(e.host=""),e.hostname||(e.hostname=""),k[0]!==""&&k.unshift(""),k.length<2&&k.unshift(""),r.pathname=k.join("/")}else r.pathname=e.pathname;if(r.search=e.search,r.query=e.query,r.host=e.host||"",r.auth=e.auth,r.hostname=e.hostname||e.host,r.port=e.port,r.pathname||r.search){var p=r.pathname||"",s=r.search||"";r.path=p+s}return r.slashes=r.slashes||e.slashes,r.href=r.format(),r}var d=r.pathname&&r.pathname.charAt(0)==="/",c=e.host||e.pathname&&e.pathname.charAt(0)==="/",_=c||d||r.host&&e.pathname,w=_,S=r.pathname&&r.pathname.split("/")||[],k=e.pathname&&e.pathname.split("/")||[],P=r.protocol&&!qt[r.protocol];if(P&&(r.hostname="",r.port=null,r.host&&(S[0]===""?S[0]=r.host:S.unshift(r.host)),r.host="",e.protocol&&(e.hostname=null,e.port=null,e.host&&(k[0]===""?k[0]=e.host:k.unshift(e.host)),e.host=null),_=_&&(k[0]===""||S[0]==="")),c)r.host=e.host||e.host===""?e.host:r.host,r.hostname=e.hostname||e.hostname===""?e.hostname:r.hostname,r.search=e.search,r.query=e.query,S=k;else if(k.length)S||(S=[]),S.pop(),S=S.concat(k),r.search=e.search,r.query=e.query;else if(e.search!=null){if(P){r.host=S.shift(),r.hostname=r.host;var E=r.host&&r.host.indexOf("@")>0?r.host.split("@"):!1;E&&(r.auth=E.shift(),r.hostname=E.shift(),r.host=r.hostname)}return r.search=e.search,r.query=e.query,(r.pathname!==null||r.search!==null)&&(r.path=(r.pathname?r.pathname:"")+(r.search?r.search:"")),r.href=r.format(),r}if(!S.length)return r.pathname=null,r.search?r.path="/"+r.search:r.path=null,r.href=r.format(),r;for(var D=S.slice(-1)[0],z=(r.host||e.host||S.length>1)&&(D==="."||D==="..")||D==="",N=0,K=S.length;K>=0;K--)D=S[K],D==="."?S.splice(K,1):D===".."?(S.splice(K,1),N++):N&&(S.splice(K,1),N--);if(!_&&!w)for(;N--;N)S.unshift("..");_&&S[0]!==""&&(!S[0]||S[0].charAt(0)!=="/")&&S.unshift(""),z&&S.join("/").substr(-1)!=="/"&&S.push("");var x=S[0]===""||S[0]&&S[0].charAt(0)==="/";if(P){r.hostname=x?"":S.length?S.shift():"",r.host=r.hostname;var E=r.host&&r.host.indexOf("@")>0?r.host.split("@"):!1;E&&(r.auth=E.shift(),r.hostname=E.shift(),r.host=r.hostname)}return _=_||r.host&&S.length,_&&!x&&S.unshift(""),S.length>0?r.pathname=S.join("/"):(r.pathname=null,r.path=null),(r.pathname!==null||r.search!==null)&&(r.path=(r.pathname?r.pathname:"")+(r.search?r.search:"")),r.auth=e.auth||r.auth,r.slashes=r.slashes||e.slashes,r.href=r.format(),r};yt.prototype.parseHost=function(){var e=this.host,t=xs.exec(e);t&&(t=t[0],t!==":"&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)};Wt.parse=se;Wt.resolve=zs;Wt.resolveObject=Rs;Wt.format=Is;Wt.Url=yt});var Fi=Q((Ti,cr)=>{(function(e){typeof Ti=="object"&&typeof cr!="undefined"?cr.exports=e():typeof define=="function"&&define.amd?define([],e):(typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:this).JSZip=e()})(function(){return(function e(t,r,n){function i(h,y){if(!r[h]){if(!t[h]){var m=typeof Gt=="function"&&Gt;if(!y&&m)return m(h,!0);if(a)return a(h,!0);var g=new Error("Cannot find module '"+h+"'");throw g.code="MODULE_NOT_FOUND",g}var l=r[h]={exports:{}};t[h][0].call(l.exports,function(p){var s=t[h][1][p];return i(s||p)},l,l.exports,e,t,r,n)}return r[h].exports}for(var a=typeof Gt=="function"&&Gt,u=0;u<n.length;u++)i(n[u]);return i})({1:[function(e,t,r){"use strict";var n=e("./utils"),i=e("./support"),a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(u){for(var h,y,m,g,l,p,s,d=[],c=0,_=u.length,w=_,S=n.getTypeOf(u)!=="string";c<u.length;)w=_-c,m=S?(h=u[c++],y=c<_?u[c++]:0,c<_?u[c++]:0):(h=u.charCodeAt(c++),y=c<_?u.charCodeAt(c++):0,c<_?u.charCodeAt(c++):0),g=h>>2,l=(3&h)<<4|y>>4,p=1<w?(15&y)<<2|m>>6:64,s=2<w?63&m:64,d.push(a.charAt(g)+a.charAt(l)+a.charAt(p)+a.charAt(s));return d.join("")},r.decode=function(u){var h,y,m,g,l,p,s=0,d=0,c="data:";if(u.substr(0,c.length)===c)throw new Error("Invalid base64 input, it looks like a data url.");var _,w=3*(u=u.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(u.charAt(u.length-1)===a.charAt(64)&&w--,u.charAt(u.length-2)===a.charAt(64)&&w--,w%1!=0)throw new Error("Invalid base64 input, bad content length.");for(_=i.uint8array?new Uint8Array(0|w):new Array(0|w);s<u.length;)h=a.indexOf(u.charAt(s++))<<2|(g=a.indexOf(u.charAt(s++)))>>4,y=(15&g)<<4|(l=a.indexOf(u.charAt(s++)))>>2,m=(3&l)<<6|(p=a.indexOf(u.charAt(s++))),_[d++]=h,l!==64&&(_[d++]=y),p!==64&&(_[d++]=m);return _}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),a=e("./stream/Crc32Probe"),u=e("./stream/DataLengthProbe");function h(y,m,g,l,p){this.compressedSize=y,this.uncompressedSize=m,this.crc32=g,this.compression=l,this.compressedContent=p}h.prototype={getContentWorker:function(){var y=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new u("data_length")),m=this;return y.on("end",function(){if(this.streamInfo.data_length!==m.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),y},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},h.createWorkerFrom=function(y,m,g){return y.pipe(new a).pipe(new u("uncompressedSize")).pipe(m.compressWorker(g)).pipe(new u("compressedSize")).withStreamInfo("compression",m)},t.exports=h},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils"),i=(function(){for(var a,u=[],h=0;h<256;h++){a=h;for(var y=0;y<8;y++)a=1&a?3988292384^a>>>1:a>>>1;u[h]=a}return u})();t.exports=function(a,u){return a!==void 0&&a.length?n.getTypeOf(a)!=="string"?(function(h,y,m,g){var l=i,p=g+m;h^=-1;for(var s=g;s<p;s++)h=h>>>8^l[255&(h^y[s])];return-1^h})(0|u,a,a.length,0):(function(h,y,m,g){var l=i,p=g+m;h^=-1;for(var s=g;s<p;s++)h=h>>>8^l[255&(h^y.charCodeAt(s))];return-1^h})(0|u,a,a.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n=typeof Promise!="undefined"?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n=typeof Uint8Array!="undefined"&&typeof Uint16Array!="undefined"&&typeof Uint32Array!="undefined",i=e("pako"),a=e("./utils"),u=e("./stream/GenericWorker"),h=n?"uint8array":"array";function y(m,g){u.call(this,"FlateWorker/"+m),this._pako=null,this._pakoAction=m,this._pakoOptions=g,this.meta={}}r.magic="\b\0",a.inherits(y,u),y.prototype.processChunk=function(m){this.meta=m.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(h,m.data),!1)},y.prototype.flush=function(){u.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},y.prototype.cleanUp=function(){u.prototype.cleanUp.call(this),this._pako=null},y.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var m=this;this._pako.onData=function(g){m.push({data:g,meta:m.meta})}},r.compressWorker=function(m){return new y("Deflate",m)},r.uncompressWorker=function(){return new y("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function n(l,p){var s,d="";for(s=0;s<p;s++)d+=String.fromCharCode(255&l),l>>>=8;return d}function i(l,p,s,d,c,_){var w,S,k=l.file,P=l.compression,E=_!==h.utf8encode,D=a.transformTo("string",_(k.name)),z=a.transformTo("string",h.utf8encode(k.name)),N=k.comment,K=a.transformTo("string",_(N)),x=a.transformTo("string",h.utf8encode(N)),T=z.length!==k.name.length,f=x.length!==N.length,F="",J="",L="",Y=k.dir,q=k.date,U={crc32:0,compressedSize:0,uncompressedSize:0};p&&!s||(U.crc32=l.crc32,U.compressedSize=l.compressedSize,U.uncompressedSize=l.uncompressedSize);var A=0;p&&(A|=8),E||!T&&!f||(A|=2048);var O=0,H=0;Y&&(O|=16),c==="UNIX"?(H=798,O|=(function($,rt){var ot=$;return $||(ot=rt?16893:33204),(65535&ot)<<16})(k.unixPermissions,Y)):(H=20,O|=(function($){return 63&($||0)})(k.dosPermissions)),w=q.getUTCHours(),w<<=6,w|=q.getUTCMinutes(),w<<=5,w|=q.getUTCSeconds()/2,S=q.getUTCFullYear()-1980,S<<=4,S|=q.getUTCMonth()+1,S<<=5,S|=q.getUTCDate(),T&&(J=n(1,1)+n(y(D),4)+z,F+="up"+n(J.length,2)+J),f&&(L=n(1,1)+n(y(K),4)+x,F+="uc"+n(L.length,2)+L);var j="";return j+=`
\0`,j+=n(A,2),j+=P.magic,j+=n(w,2),j+=n(S,2),j+=n(U.crc32,4),j+=n(U.compressedSize,4),j+=n(U.uncompressedSize,4),j+=n(D.length,2),j+=n(F.length,2),{fileRecord:m.LOCAL_FILE_HEADER+j+D+F,dirRecord:m.CENTRAL_FILE_HEADER+n(H,2)+j+n(K.length,2)+"\0\0\0\0"+n(O,4)+n(d,4)+D+F+K}}var a=e("../utils"),u=e("../stream/GenericWorker"),h=e("../utf8"),y=e("../crc32"),m=e("../signature");function g(l,p,s,d){u.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=p,this.zipPlatform=s,this.encodeFileName=d,this.streamFiles=l,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(g,u),g.prototype.push=function(l){var p=l.meta.percent||0,s=this.entriesCount,d=this._sources.length;this.accumulate?this.contentBuffer.push(l):(this.bytesWritten+=l.data.length,u.prototype.push.call(this,{data:l.data,meta:{currentFile:this.currentFile,percent:s?(p+100*(s-d-1))/s:100}}))},g.prototype.openedSource=function(l){this.currentSourceOffset=this.bytesWritten,this.currentFile=l.file.name;var p=this.streamFiles&&!l.file.dir;if(p){var s=i(l,p,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:s.fileRecord,meta:{percent:0}})}else this.accumulate=!0},g.prototype.closedSource=function(l){this.accumulate=!1;var p=this.streamFiles&&!l.file.dir,s=i(l,p,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(s.dirRecord),p)this.push({data:(function(d){return m.DATA_DESCRIPTOR+n(d.crc32,4)+n(d.compressedSize,4)+n(d.uncompressedSize,4)})(l),meta:{percent:100}});else for(this.push({data:s.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},g.prototype.flush=function(){for(var l=this.bytesWritten,p=0;p<this.dirRecords.length;p++)this.push({data:this.dirRecords[p],meta:{percent:100}});var s=this.bytesWritten-l,d=(function(c,_,w,S,k){var P=a.transformTo("string",k(S));return m.CENTRAL_DIRECTORY_END+"\0\0\0\0"+n(c,2)+n(c,2)+n(_,4)+n(w,4)+n(P.length,2)+P})(this.dirRecords.length,s,l,this.zipComment,this.encodeFileName);this.push({data:d,meta:{percent:100}})},g.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},g.prototype.registerPrevious=function(l){this._sources.push(l);var p=this;return l.on("data",function(s){p.processChunk(s)}),l.on("end",function(){p.closedSource(p.previous.streamInfo),p._sources.length?p.prepareNextSource():p.end()}),l.on("error",function(s){p.error(s)}),this},g.prototype.resume=function(){return!!u.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},g.prototype.error=function(l){var p=this._sources;if(!u.prototype.error.call(this,l))return!1;for(var s=0;s<p.length;s++)try{p[s].error(l)}catch(d){}return!0},g.prototype.lock=function(){u.prototype.lock.call(this);for(var l=this._sources,p=0;p<l.length;p++)l[p].lock()},t.exports=g},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var n=e("../compressions"),i=e("./ZipFileWorker");r.generateWorker=function(a,u,h){var y=new i(u.streamFiles,h,u.platform,u.encodeFileName),m=0;try{a.forEach(function(g,l){m++;var p=(function(_,w){var S=_||w,k=n[S];if(!k)throw new Error(S+" is not a valid compression method !");return k})(l.options.compression,u.compression),s=l.options.compressionOptions||u.compressionOptions||{},d=l.dir,c=l.date;l._compressWorker(p,s).withStreamInfo("file",{name:g,dir:d,date:c,comment:l.comment||"",unixPermissions:l.unixPermissions,dosPermissions:l.dosPermissions}).pipe(y)}),y.entriesCount=m}catch(g){y.error(g)}return y}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var i=new n;for(var a in this)typeof this[a]!="function"&&(i[a]=this[a]);return i}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.1",n.loadAsync=function(i,a){return new n().loadAsync(i,a)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var n=e("./utils"),i=e("./external"),a=e("./utf8"),u=e("./zipEntries"),h=e("./stream/Crc32Probe"),y=e("./nodejsUtils");function m(g){return new i.Promise(function(l,p){var s=g.decompressed.getContentWorker().pipe(new h);s.on("error",function(d){p(d)}).on("end",function(){s.streamInfo.crc32!==g.decompressed.crc32?p(new Error("Corrupted zip : CRC32 mismatch")):l()}).resume()})}t.exports=function(g,l){var p=this;return l=n.extend(l||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),y.isNode&&y.isStream(g)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):n.prepareContent("the loaded zip file",g,!0,l.optimizedBinaryString,l.base64).then(function(s){var d=new u(l);return d.load(s),d}).then(function(s){var d=[i.Promise.resolve(s)],c=s.files;if(l.checkCRC32)for(var _=0;_<c.length;_++)d.push(m(c[_]));return i.Promise.all(d)}).then(function(s){for(var d=s.shift(),c=d.files,_=0;_<c.length;_++){var w=c[_],S=w.fileNameStr,k=n.resolve(w.fileNameStr);p.file(k,w.decompressed,{binary:!0,optimizedBinaryString:!0,date:w.date,dir:w.dir,comment:w.fileCommentStr.length?w.fileCommentStr:null,unixPermissions:w.unixPermissions,dosPermissions:w.dosPermissions,createFolders:l.createFolders}),w.dir||(p.file(k).unsafeOriginalName=S)}return d.zipComment.length&&(p.comment=d.zipComment),p})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function a(u,h){i.call(this,"Nodejs stream input adapter for "+u),this._upstreamEnded=!1,this._bindStream(h)}n.inherits(a,i),a.prototype._bindStream=function(u){var h=this;(this._stream=u).pause(),u.on("data",function(y){h.push({data:y,meta:{percent:0}})}).on("error",function(y){h.isPaused?this.generatedError=y:h.error(y)}).on("end",function(){h.isPaused?h._upstreamEnded=!0:h.end()})},a.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var n=e("readable-stream").Readable;function i(a,u,h){n.call(this,u),this._helper=a;var y=this;a.on("data",function(m,g){y.push(m)||y._helper.pause(),h&&h(g)}).on("error",function(m){y.emit("error",m)}).on("end",function(){y.push(null)})}e("../utils").inherits(i,n),i.prototype._read=function(){this._helper.resume()},t.exports=i},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:typeof Buffer!="undefined",newBufferFrom:function(n,i){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(n,i);if(typeof n=="number")throw new Error('The "data" argument must not be a number');return new Buffer(n,i)},allocBuffer:function(n){if(Buffer.alloc)return Buffer.alloc(n);var i=new Buffer(n);return i.fill(0),i},isBuffer:function(n){return Buffer.isBuffer(n)},isStream:function(n){return n&&typeof n.on=="function"&&typeof n.pause=="function"&&typeof n.resume=="function"}}},{}],15:[function(e,t,r){"use strict";function n(k,P,E){var D,z=a.getTypeOf(P),N=a.extend(E||{},y);N.date=N.date||new Date,N.compression!==null&&(N.compression=N.compression.toUpperCase()),typeof N.unixPermissions=="string"&&(N.unixPermissions=parseInt(N.unixPermissions,8)),N.unixPermissions&&16384&N.unixPermissions&&(N.dir=!0),N.dosPermissions&&16&N.dosPermissions&&(N.dir=!0),N.dir&&(k=c(k)),N.createFolders&&(D=d(k))&&_.call(this,D,!0);var K=z==="string"&&N.binary===!1&&N.base64===!1;E&&E.binary!==void 0||(N.binary=!K),(P instanceof m&&P.uncompressedSize===0||N.dir||!P||P.length===0)&&(N.base64=!1,N.binary=!0,P="",N.compression="STORE",z="string");var x=null;x=P instanceof m||P instanceof u?P:p.isNode&&p.isStream(P)?new s(k,P):a.prepareContent(k,P,N.binary,N.optimizedBinaryString,N.base64);var T=new g(k,x,N);this.files[k]=T}var i=e("./utf8"),a=e("./utils"),u=e("./stream/GenericWorker"),h=e("./stream/StreamHelper"),y=e("./defaults"),m=e("./compressedObject"),g=e("./zipObject"),l=e("./generate"),p=e("./nodejsUtils"),s=e("./nodejs/NodejsStreamInputAdapter"),d=function(k){k.slice(-1)==="/"&&(k=k.substring(0,k.length-1));var P=k.lastIndexOf("/");return 0<P?k.substring(0,P):""},c=function(k){return k.slice(-1)!=="/"&&(k+="/"),k},_=function(k,P){return P=P!==void 0?P:y.createFolders,k=c(k),this.files[k]||n.call(this,k,null,{dir:!0,createFolders:P}),this.files[k]};function w(k){return Object.prototype.toString.call(k)==="[object RegExp]"}var S={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(k){var P,E,D;for(P in this.files)D=this.files[P],(E=P.slice(this.root.length,P.length))&&P.slice(0,this.root.length)===this.root&&k(E,D)},filter:function(k){var P=[];return this.forEach(function(E,D){k(E,D)&&P.push(D)}),P},file:function(k,P,E){if(arguments.length!==1)return k=this.root+k,n.call(this,k,P,E),this;if(w(k)){var D=k;return this.filter(function(N,K){return!K.dir&&D.test(N)})}var z=this.files[this.root+k];return z&&!z.dir?z:null},folder:function(k){if(!k)return this;if(w(k))return this.filter(function(z,N){return N.dir&&k.test(z)});var P=this.root+k,E=_.call(this,P),D=this.clone();return D.root=E.name,D},remove:function(k){k=this.root+k;var P=this.files[k];if(P||(k.slice(-1)!=="/"&&(k+="/"),P=this.files[k]),P&&!P.dir)delete this.files[k];else for(var E=this.filter(function(z,N){return N.name.slice(0,k.length)===k}),D=0;D<E.length;D++)delete this.files[E[D].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(k){var P,E={};try{if((E=a.extend(k||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=E.type.toLowerCase(),E.compression=E.compression.toUpperCase(),E.type==="binarystring"&&(E.type="string"),!E.type)throw new Error("No output type specified.");a.checkSupport(E.type),E.platform!=="darwin"&&E.platform!=="freebsd"&&E.platform!=="linux"&&E.platform!=="sunos"||(E.platform="UNIX"),E.platform==="win32"&&(E.platform="DOS");var D=E.comment||this.comment||"";P=l.generateWorker(this,E,D)}catch(z){(P=new u("error")).error(z)}return new h(P,E.type||"string",E.mimeType)},generateAsync:function(k,P){return this.generateInternalStream(k).accumulate(P)},generateNodeStream:function(k,P){return(k=k||{}).type||(k.type="nodebuffer"),this.generateInternalStream(k).toNodejsStream(P)}};t.exports=S},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(a){n.call(this,a);for(var u=0;u<this.data.length;u++)a[u]=255&a[u]}e("../utils").inherits(i,n),i.prototype.byteAt=function(a){return this.data[this.zero+a]},i.prototype.lastIndexOfSignature=function(a){for(var u=a.charCodeAt(0),h=a.charCodeAt(1),y=a.charCodeAt(2),m=a.charCodeAt(3),g=this.length-4;0<=g;--g)if(this.data[g]===u&&this.data[g+1]===h&&this.data[g+2]===y&&this.data[g+3]===m)return g-this.zero;return-1},i.prototype.readAndCheckSignature=function(a){var u=a.charCodeAt(0),h=a.charCodeAt(1),y=a.charCodeAt(2),m=a.charCodeAt(3),g=this.readData(4);return u===g[0]&&h===g[1]&&y===g[2]&&m===g[3]},i.prototype.readData=function(a){if(this.checkOffset(a),a===0)return[];var u=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,u},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(a){this.data=a,this.length=a.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(a){this.checkIndex(this.index+a)},checkIndex:function(a){if(this.length<this.zero+a||a<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+a+"). Corrupted zip ?")},setIndex:function(a){this.checkIndex(a),this.index=a},skip:function(a){this.setIndex(this.index+a)},byteAt:function(){},readInt:function(a){var u,h=0;for(this.checkOffset(a),u=this.index+a-1;u>=this.index;u--)h=(h<<8)+this.byteAt(u);return this.index+=a,h},readString:function(a){return n.transformTo("string",this.readData(a))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var a=this.readInt(4);return new Date(Date.UTC(1980+(a>>25&127),(a>>21&15)-1,a>>16&31,a>>11&31,a>>5&63,(31&a)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(a){n.call(this,a)}e("../utils").inherits(i,n),i.prototype.readData=function(a){this.checkOffset(a);var u=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,u},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(a){n.call(this,a)}e("../utils").inherits(i,n),i.prototype.byteAt=function(a){return this.data.charCodeAt(this.zero+a)},i.prototype.lastIndexOfSignature=function(a){return this.data.lastIndexOf(a)-this.zero},i.prototype.readAndCheckSignature=function(a){return a===this.readData(4)},i.prototype.readData=function(a){this.checkOffset(a);var u=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,u},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(a){n.call(this,a)}e("../utils").inherits(i,n),i.prototype.readData=function(a){if(this.checkOffset(a),a===0)return new Uint8Array(0);var u=this.data.subarray(this.zero+this.index,this.zero+this.index+a);return this.index+=a,u},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),a=e("./ArrayReader"),u=e("./StringReader"),h=e("./NodeBufferReader"),y=e("./Uint8ArrayReader");t.exports=function(m){var g=n.getTypeOf(m);return n.checkSupport(g),g!=="string"||i.uint8array?g==="nodebuffer"?new h(m):i.uint8array?new y(n.transformTo("uint8array",m)):new a(n.transformTo("array",m)):new u(m)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function a(u){n.call(this,"ConvertWorker to "+u),this.destType=u}i.inherits(a,n),a.prototype.processChunk=function(u){this.push({data:i.transformTo(this.destType,u.data),meta:u.meta})},t.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function a(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(a,n),a.prototype.processChunk=function(u){this.streamInfo.crc32=i(u.data,this.streamInfo.crc32||0),this.push(u)},t.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function a(u){i.call(this,"DataLengthProbe for "+u),this.propName=u,this.withStreamInfo(u,0)}n.inherits(a,i),a.prototype.processChunk=function(u){if(u){var h=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=h+u.data.length}i.prototype.processChunk.call(this,u)},t.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function a(u){i.call(this,"DataWorker");var h=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,u.then(function(y){h.dataIsReady=!0,h.data=y,h.max=y&&y.length||0,h.type=n.getTypeOf(y),h.isPaused||h._tickAndRepeat()},function(y){h.error(y)})}n.inherits(a,i),a.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var u=null,h=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":u=this.data.substring(this.index,h);break;case"uint8array":u=this.data.subarray(this.index,h);break;case"array":case"nodebuffer":u=this.data.slice(this.index,h)}return this.index=h,this.push({data:u,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(i){this.name=i||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(i){this.emit("data",i)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(i){this.emit("error",i)}return!0},error:function(i){return!this.isFinished&&(this.isPaused?this.generatedError=i:(this.isFinished=!0,this.emit("error",i),this.previous&&this.previous.error(i),this.cleanUp()),!0)},on:function(i,a){return this._listeners[i].push(a),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(i,a){if(this._listeners[i])for(var u=0;u<this._listeners[i].length;u++)this._listeners[i][u].call(this,a)},pipe:function(i){return i.registerPrevious(this)},registerPrevious:function(i){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=i.streamInfo,this.mergeStreamInfo(),this.previous=i;var a=this;return i.on("data",function(u){a.processChunk(u)}),i.on("end",function(){a.end()}),i.on("error",function(u){a.error(u)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var i=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),i=!0),this.previous&&this.previous.resume(),!i},flush:function(){},processChunk:function(i){this.push(i)},withStreamInfo:function(i,a){return this.extraStreamInfo[i]=a,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var i in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,i)&&(this.streamInfo[i]=this.extraStreamInfo[i])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var i="Worker "+this.name;return this.previous?this.previous+" -> "+i:i}},t.exports=n},{}],29:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./ConvertWorker"),a=e("./GenericWorker"),u=e("../base64"),h=e("../support"),y=e("../external"),m=null;if(h.nodestream)try{m=e("../nodejs/NodejsStreamOutputAdapter")}catch(p){}function g(p,s){return new y.Promise(function(d,c){var _=[],w=p._internalType,S=p._outputType,k=p._mimeType;p.on("data",function(P,E){_.push(P),s&&s(E)}).on("error",function(P){_=[],c(P)}).on("end",function(){try{var P=(function(E,D,z){switch(E){case"blob":return n.newBlob(n.transformTo("arraybuffer",D),z);case"base64":return u.encode(D);default:return n.transformTo(E,D)}})(S,(function(E,D){var z,N=0,K=null,x=0;for(z=0;z<D.length;z++)x+=D[z].length;switch(E){case"string":return D.join("");case"array":return Array.prototype.concat.apply([],D);case"uint8array":for(K=new Uint8Array(x),z=0;z<D.length;z++)K.set(D[z],N),N+=D[z].length;return K;case"nodebuffer":return Buffer.concat(D);default:throw new Error("concat : unsupported type '"+E+"'")}})(w,_),k);d(P)}catch(E){c(E)}_=[]}).resume()})}function l(p,s,d){var c=s;switch(s){case"blob":case"arraybuffer":c="uint8array";break;case"base64":c="string"}try{this._internalType=c,this._outputType=s,this._mimeType=d,n.checkSupport(c),this._worker=p.pipe(new i(c)),p.lock()}catch(_){this._worker=new a("error"),this._worker.error(_)}}l.prototype={accumulate:function(p){return g(this,p)},on:function(p,s){var d=this;return p==="data"?this._worker.on(p,function(c){s.call(d,c.data,c.meta)}):this._worker.on(p,function(){n.delay(s,arguments,d)}),this},resume:function(){return n.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(p){if(n.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new m(this,{objectMode:this._outputType!=="nodebuffer"},p)}},t.exports=l},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer=typeof ArrayBuffer!="undefined"&&typeof Uint8Array!="undefined",r.nodebuffer=typeof Buffer!="undefined",r.uint8array=typeof Uint8Array!="undefined",typeof ArrayBuffer=="undefined")r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=new Blob([n],{type:"application/zip"}).size===0}catch(a){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=i.getBlob("application/zip").size===0}catch(u){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(a){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,r){"use strict";for(var n=e("./utils"),i=e("./support"),a=e("./nodejsUtils"),u=e("./stream/GenericWorker"),h=new Array(256),y=0;y<256;y++)h[y]=252<=y?6:248<=y?5:240<=y?4:224<=y?3:192<=y?2:1;h[254]=h[254]=1;function m(){u.call(this,"utf-8 decode"),this.leftOver=null}function g(){u.call(this,"utf-8 encode")}r.utf8encode=function(l){return i.nodebuffer?a.newBufferFrom(l,"utf-8"):(function(p){var s,d,c,_,w,S=p.length,k=0;for(_=0;_<S;_++)(64512&(d=p.charCodeAt(_)))==55296&&_+1<S&&(64512&(c=p.charCodeAt(_+1)))==56320&&(d=65536+(d-55296<<10)+(c-56320),_++),k+=d<128?1:d<2048?2:d<65536?3:4;for(s=i.uint8array?new Uint8Array(k):new Array(k),_=w=0;w<k;_++)(64512&(d=p.charCodeAt(_)))==55296&&_+1<S&&(64512&(c=p.charCodeAt(_+1)))==56320&&(d=65536+(d-55296<<10)+(c-56320),_++),d<128?s[w++]=d:(d<2048?s[w++]=192|d>>>6:(d<65536?s[w++]=224|d>>>12:(s[w++]=240|d>>>18,s[w++]=128|d>>>12&63),s[w++]=128|d>>>6&63),s[w++]=128|63&d);return s})(l)},r.utf8decode=function(l){return i.nodebuffer?n.transformTo("nodebuffer",l).toString("utf-8"):(function(p){var s,d,c,_,w=p.length,S=new Array(2*w);for(s=d=0;s<w;)if((c=p[s++])<128)S[d++]=c;else if(4<(_=h[c]))S[d++]=65533,s+=_-1;else{for(c&=_===2?31:_===3?15:7;1<_&&s<w;)c=c<<6|63&p[s++],_--;1<_?S[d++]=65533:c<65536?S[d++]=c:(c-=65536,S[d++]=55296|c>>10&1023,S[d++]=56320|1023&c)}return S.length!==d&&(S.subarray?S=S.subarray(0,d):S.length=d),n.applyFromCharCode(S)})(l=n.transformTo(i.uint8array?"uint8array":"array",l))},n.inherits(m,u),m.prototype.processChunk=function(l){var p=n.transformTo(i.uint8array?"uint8array":"array",l.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var s=p;(p=new Uint8Array(s.length+this.leftOver.length)).set(this.leftOver,0),p.set(s,this.leftOver.length)}else p=this.leftOver.concat(p);this.leftOver=null}var d=(function(_,w){var S;for((w=w||_.length)>_.length&&(w=_.length),S=w-1;0<=S&&(192&_[S])==128;)S--;return S<0||S===0?w:S+h[_[S]]>w?S:w})(p),c=p;d!==p.length&&(i.uint8array?(c=p.subarray(0,d),this.leftOver=p.subarray(d,p.length)):(c=p.slice(0,d),this.leftOver=p.slice(d,p.length))),this.push({data:r.utf8decode(c),meta:l.meta})},m.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:r.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},r.Utf8DecodeWorker=m,n.inherits(g,u),g.prototype.processChunk=function(l){this.push({data:r.utf8encode(l.data),meta:l.meta})},r.Utf8EncodeWorker=g},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,r){"use strict";var n=e("./support"),i=e("./base64"),a=e("./nodejsUtils"),u=e("./external");function h(s){return s}function y(s,d){for(var c=0;c<s.length;++c)d[c]=255&s.charCodeAt(c);return d}e("setimmediate"),r.newBlob=function(s,d){r.checkSupport("blob");try{return new Blob([s],{type:d})}catch(_){try{var c=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return c.append(s),c.getBlob(d)}catch(w){throw new Error("Bug : can't construct the Blob.")}}};var m={stringifyByChunk:function(s,d,c){var _=[],w=0,S=s.length;if(S<=c)return String.fromCharCode.apply(null,s);for(;w<S;)d==="array"||d==="nodebuffer"?_.push(String.fromCharCode.apply(null,s.slice(w,Math.min(w+c,S)))):_.push(String.fromCharCode.apply(null,s.subarray(w,Math.min(w+c,S)))),w+=c;return _.join("")},stringifyByChar:function(s){for(var d="",c=0;c<s.length;c++)d+=String.fromCharCode(s[c]);return d},applyCanBeUsed:{uint8array:(function(){try{return n.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch(s){return!1}})(),nodebuffer:(function(){try{return n.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch(s){return!1}})()}};function g(s){var d=65536,c=r.getTypeOf(s),_=!0;if(c==="uint8array"?_=m.applyCanBeUsed.uint8array:c==="nodebuffer"&&(_=m.applyCanBeUsed.nodebuffer),_)for(;1<d;)try{return m.stringifyByChunk(s,c,d)}catch(w){d=Math.floor(d/2)}return m.stringifyByChar(s)}function l(s,d){for(var c=0;c<s.length;c++)d[c]=s[c];return d}r.applyFromCharCode=g;var p={};p.string={string:h,array:function(s){return y(s,new Array(s.length))},arraybuffer:function(s){return p.string.uint8array(s).buffer},uint8array:function(s){return y(s,new Uint8Array(s.length))},nodebuffer:function(s){return y(s,a.allocBuffer(s.length))}},p.array={string:g,array:h,arraybuffer:function(s){return new Uint8Array(s).buffer},uint8array:function(s){return new Uint8Array(s)},nodebuffer:function(s){return a.newBufferFrom(s)}},p.arraybuffer={string:function(s){return g(new Uint8Array(s))},array:function(s){return l(new Uint8Array(s),new Array(s.byteLength))},arraybuffer:h,uint8array:function(s){return new Uint8Array(s)},nodebuffer:function(s){return a.newBufferFrom(new Uint8Array(s))}},p.uint8array={string:g,array:function(s){return l(s,new Array(s.length))},arraybuffer:function(s){return s.buffer},uint8array:h,nodebuffer:function(s){return a.newBufferFrom(s)}},p.nodebuffer={string:g,array:function(s){return l(s,new Array(s.length))},arraybuffer:function(s){return p.nodebuffer.uint8array(s).buffer},uint8array:function(s){return l(s,new Uint8Array(s.length))},nodebuffer:h},r.transformTo=function(s,d){if(d=d||"",!s)return d;r.checkSupport(s);var c=r.getTypeOf(d);return p[c][s](d)},r.resolve=function(s){for(var d=s.split("/"),c=[],_=0;_<d.length;_++){var w=d[_];w==="."||w===""&&_!==0&&_!==d.length-1||(w===".."?c.pop():c.push(w))}return c.join("/")},r.getTypeOf=function(s){return typeof s=="string"?"string":Object.prototype.toString.call(s)==="[object Array]"?"array":n.nodebuffer&&a.isBuffer(s)?"nodebuffer":n.uint8array&&s instanceof Uint8Array?"uint8array":n.arraybuffer&&s instanceof ArrayBuffer?"arraybuffer":void 0},r.checkSupport=function(s){if(!n[s.toLowerCase()])throw new Error(s+" is not supported by this platform")},r.MAX_VALUE_16BITS=65535,r.MAX_VALUE_32BITS=-1,r.pretty=function(s){var d,c,_="";for(c=0;c<(s||"").length;c++)_+="\\x"+((d=s.charCodeAt(c))<16?"0":"")+d.toString(16).toUpperCase();return _},r.delay=function(s,d,c){setImmediate(function(){s.apply(c||null,d||[])})},r.inherits=function(s,d){function c(){}c.prototype=d.prototype,s.prototype=new c},r.extend=function(){var s,d,c={};for(s=0;s<arguments.length;s++)for(d in arguments[s])Object.prototype.hasOwnProperty.call(arguments[s],d)&&c[d]===void 0&&(c[d]=arguments[s][d]);return c},r.prepareContent=function(s,d,c,_,w){return u.Promise.resolve(d).then(function(S){return n.blob&&(S instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(S))!==-1)&&typeof FileReader!="undefined"?new u.Promise(function(k,P){var E=new FileReader;E.onload=function(D){k(D.target.result)},E.onerror=function(D){P(D.target.error)},E.readAsArrayBuffer(S)}):S}).then(function(S){var k=r.getTypeOf(S);return k?(k==="arraybuffer"?S=r.transformTo("uint8array",S):k==="string"&&(w?S=i.decode(S):c&&_!==!0&&(S=(function(P){return y(P,n.uint8array?new Uint8Array(P.length):new Array(P.length))})(S))),S):u.Promise.reject(new Error("Can't read the data of '"+s+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),a=e("./signature"),u=e("./zipEntry"),h=e("./support");function y(m){this.files=[],this.loadOptions=m}y.prototype={checkSignature:function(m){if(!this.reader.readAndCheckSignature(m)){this.reader.index-=4;var g=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(g)+", expected "+i.pretty(m)+")")}},isSignature:function(m,g){var l=this.reader.index;this.reader.setIndex(m);var p=this.reader.readString(4)===g;return this.reader.setIndex(l),p},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var m=this.reader.readData(this.zipCommentLength),g=h.uint8array?"uint8array":"array",l=i.transformTo(g,m);this.zipComment=this.loadOptions.decodeFileName(l)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var m,g,l,p=this.zip64EndOfCentralSize-44;0<p;)m=this.reader.readInt(2),g=this.reader.readInt(4),l=this.reader.readData(g),this.zip64ExtensibleData[m]={id:m,length:g,value:l}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var m,g;for(m=0;m<this.files.length;m++)g=this.files[m],this.reader.setIndex(g.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),g.readLocalPart(this.reader),g.handleUTF8(),g.processAttributes()},readCentralDir:function(){var m;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(m=new u({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(m);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var m=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(m<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(m);var g=m;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(m=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(m),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var l=this.centralDirOffset+this.centralDirSize;this.zip64&&(l+=20,l+=12+this.zip64EndOfCentralSize);var p=g-l;if(0<p)this.isSignature(g,a.CENTRAL_FILE_HEADER)||(this.reader.zero=p);else if(p<0)throw new Error("Corrupted zip: missing "+Math.abs(p)+" bytes.")},prepareReader:function(m){this.reader=n(m)},load:function(m){this.prepareReader(m),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=y},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),a=e("./compressedObject"),u=e("./crc32"),h=e("./utf8"),y=e("./compressions"),m=e("./support");function g(l,p){this.options=l,this.loadOptions=p}g.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(l){var p,s;if(l.skip(22),this.fileNameLength=l.readInt(2),s=l.readInt(2),this.fileName=l.readData(this.fileNameLength),l.skip(s),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((p=(function(d){for(var c in y)if(Object.prototype.hasOwnProperty.call(y,c)&&y[c].magic===d)return y[c];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+i.pretty(this.compressionMethod)+" unknown (inner file : "+i.transformTo("string",this.fileName)+")");this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,p,l.readData(this.compressedSize))},readCentralPart:function(l){this.versionMadeBy=l.readInt(2),l.skip(2),this.bitFlag=l.readInt(2),this.compressionMethod=l.readString(2),this.date=l.readDate(),this.crc32=l.readInt(4),this.compressedSize=l.readInt(4),this.uncompressedSize=l.readInt(4);var p=l.readInt(2);if(this.extraFieldsLength=l.readInt(2),this.fileCommentLength=l.readInt(2),this.diskNumberStart=l.readInt(2),this.internalFileAttributes=l.readInt(2),this.externalFileAttributes=l.readInt(4),this.localHeaderOffset=l.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");l.skip(p),this.readExtraFields(l),this.parseZIP64ExtraField(l),this.fileComment=l.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var l=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),l==0&&(this.dosPermissions=63&this.externalFileAttributes),l==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var l=n(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=l.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=l.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=l.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=l.readInt(4))}},readExtraFields:function(l){var p,s,d,c=l.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});l.index+4<c;)p=l.readInt(2),s=l.readInt(2),d=l.readData(s),this.extraFields[p]={id:p,length:s,value:d};l.setIndex(c)},handleUTF8:function(){var l=m.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=h.utf8decode(this.fileName),this.fileCommentStr=h.utf8decode(this.fileComment);else{var p=this.findExtraFieldUnicodePath();if(p!==null)this.fileNameStr=p;else{var s=i.transformTo(l,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(s)}var d=this.findExtraFieldUnicodeComment();if(d!==null)this.fileCommentStr=d;else{var c=i.transformTo(l,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(c)}}},findExtraFieldUnicodePath:function(){var l=this.extraFields[28789];if(l){var p=n(l.value);return p.readInt(1)!==1||u(this.fileName)!==p.readInt(4)?null:h.utf8decode(p.readData(l.length-5))}return null},findExtraFieldUnicodeComment:function(){var l=this.extraFields[25461];if(l){var p=n(l.value);return p.readInt(1)!==1||u(this.fileComment)!==p.readInt(4)?null:h.utf8decode(p.readData(l.length-5))}return null}},t.exports=g},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(p,s,d){this.name=p,this.dir=d.dir,this.date=d.date,this.comment=d.comment,this.unixPermissions=d.unixPermissions,this.dosPermissions=d.dosPermissions,this._data=s,this._dataBinary=d.binary,this.options={compression:d.compression,compressionOptions:d.compressionOptions}}var i=e("./stream/StreamHelper"),a=e("./stream/DataWorker"),u=e("./utf8"),h=e("./compressedObject"),y=e("./stream/GenericWorker");n.prototype={internalStream:function(p){var s=null,d="string";try{if(!p)throw new Error("No output type specified.");var c=(d=p.toLowerCase())==="string"||d==="text";d!=="binarystring"&&d!=="text"||(d="string"),s=this._decompressWorker();var _=!this._dataBinary;_&&!c&&(s=s.pipe(new u.Utf8EncodeWorker)),!_&&c&&(s=s.pipe(new u.Utf8DecodeWorker))}catch(w){(s=new y("error")).error(w)}return new i(s,d,"")},async:function(p,s){return this.internalStream(p).accumulate(s)},nodeStream:function(p,s){return this.internalStream(p||"nodebuffer").toNodejsStream(s)},_compressWorker:function(p,s){if(this._data instanceof h&&this._data.compression.magic===p.magic)return this._data.getCompressedWorker();var d=this._decompressWorker();return this._dataBinary||(d=d.pipe(new u.Utf8EncodeWorker)),h.createWorkerFrom(d,p,s)},_decompressWorker:function(){return this._data instanceof h?this._data.getContentWorker():this._data instanceof y?this._data:new a(this._data)}};for(var m=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],g=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},l=0;l<m.length;l++)n.prototype[m[l]]=g;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,t,r){(function(n){"use strict";var i,a,u=n.MutationObserver||n.WebKitMutationObserver;if(u){var h=0,y=new u(p),m=n.document.createTextNode("");y.observe(m,{characterData:!0}),i=function(){m.data=h=++h%2}}else if(n.setImmediate||n.MessageChannel===void 0)i="document"in n&&"onreadystatechange"in n.document.createElement("script")?function(){var s=n.document.createElement("script");s.onreadystatechange=function(){p(),s.onreadystatechange=null,s.parentNode.removeChild(s),s=null},n.document.documentElement.appendChild(s)}:function(){setTimeout(p,0)};else{var g=new n.MessageChannel;g.port1.onmessage=p,i=function(){g.port2.postMessage(0)}}var l=[];function p(){var s,d;a=!0;for(var c=l.length;c;){for(d=l,l=[],s=-1;++s<c;)d[s]();c=l.length}a=!1}t.exports=function(s){l.push(s)!==1||a||i()}}).call(this,typeof global!="undefined"?global:typeof self!="undefined"?self:typeof window!="undefined"?window:{})},{}],37:[function(e,t,r){"use strict";var n=e("immediate");function i(){}var a={},u=["REJECTED"],h=["FULFILLED"],y=["PENDING"];function m(c){if(typeof c!="function")throw new TypeError("resolver must be a function");this.state=y,this.queue=[],this.outcome=void 0,c!==i&&s(this,c)}function g(c,_,w){this.promise=c,typeof _=="function"&&(this.onFulfilled=_,this.callFulfilled=this.otherCallFulfilled),typeof w=="function"&&(this.onRejected=w,this.callRejected=this.otherCallRejected)}function l(c,_,w){n(function(){var S;try{S=_(w)}catch(k){return a.reject(c,k)}S===c?a.reject(c,new TypeError("Cannot resolve promise with itself")):a.resolve(c,S)})}function p(c){var _=c&&c.then;if(c&&(typeof c=="object"||typeof c=="function")&&typeof _=="function")return function(){_.apply(c,arguments)}}function s(c,_){var w=!1;function S(E){w||(w=!0,a.reject(c,E))}function k(E){w||(w=!0,a.resolve(c,E))}var P=d(function(){_(k,S)});P.status==="error"&&S(P.value)}function d(c,_){var w={};try{w.value=c(_),w.status="success"}catch(S){w.status="error",w.value=S}return w}(t.exports=m).prototype.finally=function(c){if(typeof c!="function")return this;var _=this.constructor;return this.then(function(w){return _.resolve(c()).then(function(){return w})},function(w){return _.resolve(c()).then(function(){throw w})})},m.prototype.catch=function(c){return this.then(null,c)},m.prototype.then=function(c,_){if(typeof c!="function"&&this.state===h||typeof _!="function"&&this.state===u)return this;var w=new this.constructor(i);return this.state!==y?l(w,this.state===h?c:_,this.outcome):this.queue.push(new g(w,c,_)),w},g.prototype.callFulfilled=function(c){a.resolve(this.promise,c)},g.prototype.otherCallFulfilled=function(c){l(this.promise,this.onFulfilled,c)},g.prototype.callRejected=function(c){a.reject(this.promise,c)},g.prototype.otherCallRejected=function(c){l(this.promise,this.onRejected,c)},a.resolve=function(c,_){var w=d(p,_);if(w.status==="error")return a.reject(c,w.value);var S=w.value;if(S)s(c,S);else{c.state=h,c.outcome=_;for(var k=-1,P=c.queue.length;++k<P;)c.queue[k].callFulfilled(_)}return c},a.reject=function(c,_){c.state=u,c.outcome=_;for(var w=-1,S=c.queue.length;++w<S;)c.queue[w].callRejected(_);return c},m.resolve=function(c){return c instanceof this?c:a.resolve(new this(i),c)},m.reject=function(c){var _=new this(i);return a.reject(_,c)},m.all=function(c){var _=this;if(Object.prototype.toString.call(c)!=="[object Array]")return this.reject(new TypeError("must be an array"));var w=c.length,S=!1;if(!w)return this.resolve([]);for(var k=new Array(w),P=0,E=-1,D=new this(i);++E<w;)z(c[E],E);return D;function z(N,K){_.resolve(N).then(function(x){k[K]=x,++P!==w||S||(S=!0,a.resolve(D,k))},function(x){S||(S=!0,a.reject(D,x))})}},m.race=function(c){var _=this;if(Object.prototype.toString.call(c)!=="[object Array]")return this.reject(new TypeError("must be an array"));var w=c.length,S=!1;if(!w)return this.resolve([]);for(var k=-1,P=new this(i);++k<w;)E=c[k],_.resolve(E).then(function(D){S||(S=!0,a.resolve(P,D))},function(D){S||(S=!0,a.reject(P,D))});var E;return P}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var n=e("./zlib/deflate"),i=e("./utils/common"),a=e("./utils/strings"),u=e("./zlib/messages"),h=e("./zlib/zstream"),y=Object.prototype.toString,m=0,g=-1,l=0,p=8;function s(c){if(!(this instanceof s))return new s(c);this.options=i.assign({level:g,method:p,chunkSize:16384,windowBits:15,memLevel:8,strategy:l,to:""},c||{});var _=this.options;_.raw&&0<_.windowBits?_.windowBits=-_.windowBits:_.gzip&&0<_.windowBits&&_.windowBits<16&&(_.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new h,this.strm.avail_out=0;var w=n.deflateInit2(this.strm,_.level,_.method,_.windowBits,_.memLevel,_.strategy);if(w!==m)throw new Error(u[w]);if(_.header&&n.deflateSetHeader(this.strm,_.header),_.dictionary){var S;if(S=typeof _.dictionary=="string"?a.string2buf(_.dictionary):y.call(_.dictionary)==="[object ArrayBuffer]"?new Uint8Array(_.dictionary):_.dictionary,(w=n.deflateSetDictionary(this.strm,S))!==m)throw new Error(u[w]);this._dict_set=!0}}function d(c,_){var w=new s(_);if(w.push(c,!0),w.err)throw w.msg||u[w.err];return w.result}s.prototype.push=function(c,_){var w,S,k=this.strm,P=this.options.chunkSize;if(this.ended)return!1;S=_===~~_?_:_===!0?4:0,typeof c=="string"?k.input=a.string2buf(c):y.call(c)==="[object ArrayBuffer]"?k.input=new Uint8Array(c):k.input=c,k.next_in=0,k.avail_in=k.input.length;do{if(k.avail_out===0&&(k.output=new i.Buf8(P),k.next_out=0,k.avail_out=P),(w=n.deflate(k,S))!==1&&w!==m)return this.onEnd(w),!(this.ended=!0);k.avail_out!==0&&(k.avail_in!==0||S!==4&&S!==2)||(this.options.to==="string"?this.onData(a.buf2binstring(i.shrinkBuf(k.output,k.next_out))):this.onData(i.shrinkBuf(k.output,k.next_out)))}while((0<k.avail_in||k.avail_out===0)&&w!==1);return S===4?(w=n.deflateEnd(this.strm),this.onEnd(w),this.ended=!0,w===m):S!==2||(this.onEnd(m),!(k.avail_out=0))},s.prototype.onData=function(c){this.chunks.push(c)},s.prototype.onEnd=function(c){c===m&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=c,this.msg=this.strm.msg},r.Deflate=s,r.deflate=d,r.deflateRaw=function(c,_){return(_=_||{}).raw=!0,d(c,_)},r.gzip=function(c,_){return(_=_||{}).gzip=!0,d(c,_)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var n=e("./zlib/inflate"),i=e("./utils/common"),a=e("./utils/strings"),u=e("./zlib/constants"),h=e("./zlib/messages"),y=e("./zlib/zstream"),m=e("./zlib/gzheader"),g=Object.prototype.toString;function l(s){if(!(this instanceof l))return new l(s);this.options=i.assign({chunkSize:16384,windowBits:0,to:""},s||{});var d=this.options;d.raw&&0<=d.windowBits&&d.windowBits<16&&(d.windowBits=-d.windowBits,d.windowBits===0&&(d.windowBits=-15)),!(0<=d.windowBits&&d.windowBits<16)||s&&s.windowBits||(d.windowBits+=32),15<d.windowBits&&d.windowBits<48&&(15&d.windowBits)==0&&(d.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new y,this.strm.avail_out=0;var c=n.inflateInit2(this.strm,d.windowBits);if(c!==u.Z_OK)throw new Error(h[c]);this.header=new m,n.inflateGetHeader(this.strm,this.header)}function p(s,d){var c=new l(d);if(c.push(s,!0),c.err)throw c.msg||h[c.err];return c.result}l.prototype.push=function(s,d){var c,_,w,S,k,P,E=this.strm,D=this.options.chunkSize,z=this.options.dictionary,N=!1;if(this.ended)return!1;_=d===~~d?d:d===!0?u.Z_FINISH:u.Z_NO_FLUSH,typeof s=="string"?E.input=a.binstring2buf(s):g.call(s)==="[object ArrayBuffer]"?E.input=new Uint8Array(s):E.input=s,E.next_in=0,E.avail_in=E.input.length;do{if(E.avail_out===0&&(E.output=new i.Buf8(D),E.next_out=0,E.avail_out=D),(c=n.inflate(E,u.Z_NO_FLUSH))===u.Z_NEED_DICT&&z&&(P=typeof z=="string"?a.string2buf(z):g.call(z)==="[object ArrayBuffer]"?new Uint8Array(z):z,c=n.inflateSetDictionary(this.strm,P)),c===u.Z_BUF_ERROR&&N===!0&&(c=u.Z_OK,N=!1),c!==u.Z_STREAM_END&&c!==u.Z_OK)return this.onEnd(c),!(this.ended=!0);E.next_out&&(E.avail_out!==0&&c!==u.Z_STREAM_END&&(E.avail_in!==0||_!==u.Z_FINISH&&_!==u.Z_SYNC_FLUSH)||(this.options.to==="string"?(w=a.utf8border(E.output,E.next_out),S=E.next_out-w,k=a.buf2string(E.output,w),E.next_out=S,E.avail_out=D-S,S&&i.arraySet(E.output,E.output,w,S,0),this.onData(k)):this.onData(i.shrinkBuf(E.output,E.next_out)))),E.avail_in===0&&E.avail_out===0&&(N=!0)}while((0<E.avail_in||E.avail_out===0)&&c!==u.Z_STREAM_END);return c===u.Z_STREAM_END&&(_=u.Z_FINISH),_===u.Z_FINISH?(c=n.inflateEnd(this.strm),this.onEnd(c),this.ended=!0,c===u.Z_OK):_!==u.Z_SYNC_FLUSH||(this.onEnd(u.Z_OK),!(E.avail_out=0))},l.prototype.onData=function(s){this.chunks.push(s)},l.prototype.onEnd=function(s){s===u.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=s,this.msg=this.strm.msg},r.Inflate=l,r.inflate=p,r.inflateRaw=function(s,d){return(d=d||{}).raw=!0,p(s,d)},r.ungzip=p},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n=typeof Uint8Array!="undefined"&&typeof Uint16Array!="undefined"&&typeof Int32Array!="undefined";r.assign=function(u){for(var h=Array.prototype.slice.call(arguments,1);h.length;){var y=h.shift();if(y){if(typeof y!="object")throw new TypeError(y+"must be non-object");for(var m in y)y.hasOwnProperty(m)&&(u[m]=y[m])}}return u},r.shrinkBuf=function(u,h){return u.length===h?u:u.subarray?u.subarray(0,h):(u.length=h,u)};var i={arraySet:function(u,h,y,m,g){if(h.subarray&&u.subarray)u.set(h.subarray(y,y+m),g);else for(var l=0;l<m;l++)u[g+l]=h[y+l]},flattenChunks:function(u){var h,y,m,g,l,p;for(h=m=0,y=u.length;h<y;h++)m+=u[h].length;for(p=new Uint8Array(m),h=g=0,y=u.length;h<y;h++)l=u[h],p.set(l,g),g+=l.length;return p}},a={arraySet:function(u,h,y,m,g){for(var l=0;l<m;l++)u[g+l]=h[y+l]},flattenChunks:function(u){return[].concat.apply([],u)}};r.setTyped=function(u){u?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,a))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var n=e("./common"),i=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch(m){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(m){a=!1}for(var u=new n.Buf8(256),h=0;h<256;h++)u[h]=252<=h?6:248<=h?5:240<=h?4:224<=h?3:192<=h?2:1;function y(m,g){if(g<65537&&(m.subarray&&a||!m.subarray&&i))return String.fromCharCode.apply(null,n.shrinkBuf(m,g));for(var l="",p=0;p<g;p++)l+=String.fromCharCode(m[p]);return l}u[254]=u[254]=1,r.string2buf=function(m){var g,l,p,s,d,c=m.length,_=0;for(s=0;s<c;s++)(64512&(l=m.charCodeAt(s)))==55296&&s+1<c&&(64512&(p=m.charCodeAt(s+1)))==56320&&(l=65536+(l-55296<<10)+(p-56320),s++),_+=l<128?1:l<2048?2:l<65536?3:4;for(g=new n.Buf8(_),s=d=0;d<_;s++)(64512&(l=m.charCodeAt(s)))==55296&&s+1<c&&(64512&(p=m.charCodeAt(s+1)))==56320&&(l=65536+(l-55296<<10)+(p-56320),s++),l<128?g[d++]=l:(l<2048?g[d++]=192|l>>>6:(l<65536?g[d++]=224|l>>>12:(g[d++]=240|l>>>18,g[d++]=128|l>>>12&63),g[d++]=128|l>>>6&63),g[d++]=128|63&l);return g},r.buf2binstring=function(m){return y(m,m.length)},r.binstring2buf=function(m){for(var g=new n.Buf8(m.length),l=0,p=g.length;l<p;l++)g[l]=m.charCodeAt(l);return g},r.buf2string=function(m,g){var l,p,s,d,c=g||m.length,_=new Array(2*c);for(l=p=0;l<c;)if((s=m[l++])<128)_[p++]=s;else if(4<(d=u[s]))_[p++]=65533,l+=d-1;else{for(s&=d===2?31:d===3?15:7;1<d&&l<c;)s=s<<6|63&m[l++],d--;1<d?_[p++]=65533:s<65536?_[p++]=s:(s-=65536,_[p++]=55296|s>>10&1023,_[p++]=56320|1023&s)}return y(_,p)},r.utf8border=function(m,g){var l;for((g=g||m.length)>m.length&&(g=m.length),l=g-1;0<=l&&(192&m[l])==128;)l--;return l<0||l===0?g:l+u[m[l]]>g?l:g}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(n,i,a,u){for(var h=65535&n|0,y=n>>>16&65535|0,m=0;a!==0;){for(a-=m=2e3<a?2e3:a;y=y+(h=h+i[u++]|0)|0,--m;);h%=65521,y%=65521}return h|y<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var n=(function(){for(var i,a=[],u=0;u<256;u++){i=u;for(var h=0;h<8;h++)i=1&i?3988292384^i>>>1:i>>>1;a[u]=i}return a})();t.exports=function(i,a,u,h){var y=n,m=h+u;i^=-1;for(var g=h;g<m;g++)i=i>>>8^y[255&(i^a[g])];return-1^i}},{}],46:[function(e,t,r){"use strict";var n,i=e("../utils/common"),a=e("./trees"),u=e("./adler32"),h=e("./crc32"),y=e("./messages"),m=0,g=4,l=0,p=-2,s=-1,d=4,c=2,_=8,w=9,S=286,k=30,P=19,E=2*S+1,D=15,z=3,N=258,K=N+z+1,x=42,T=113,f=1,F=2,J=3,L=4;function Y(o,B){return o.msg=y[B],B}function q(o){return(o<<1)-(4<o?9:0)}function U(o){for(var B=o.length;0<=--B;)o[B]=0}function A(o){var B=o.state,R=B.pending;R>o.avail_out&&(R=o.avail_out),R!==0&&(i.arraySet(o.output,B.pending_buf,B.pending_out,R,o.next_out),o.next_out+=R,B.pending_out+=R,o.total_out+=R,o.avail_out-=R,B.pending-=R,B.pending===0&&(B.pending_out=0))}function O(o,B){a._tr_flush_block(o,0<=o.block_start?o.block_start:-1,o.strstart-o.block_start,B),o.block_start=o.strstart,A(o.strm)}function H(o,B){o.pending_buf[o.pending++]=B}function j(o,B){o.pending_buf[o.pending++]=B>>>8&255,o.pending_buf[o.pending++]=255&B}function $(o,B){var R,b,v=o.max_chain_length,C=o.strstart,M=o.prev_length,W=o.nice_match,I=o.strstart>o.w_size-K?o.strstart-(o.w_size-K):0,Z=o.window,V=o.w_mask,G=o.prev,X=o.strstart+N,ft=Z[C+M-1],at=Z[C+M];o.prev_length>=o.good_match&&(v>>=2),W>o.lookahead&&(W=o.lookahead);do if(Z[(R=B)+M]===at&&Z[R+M-1]===ft&&Z[R]===Z[C]&&Z[++R]===Z[C+1]){C+=2,R++;do;while(Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&Z[++C]===Z[++R]&&C<X);if(b=N-(X-C),C=X-N,M<b){if(o.match_start=B,W<=(M=b))break;ft=Z[C+M-1],at=Z[C+M]}}while((B=G[B&V])>I&&--v!=0);return M<=o.lookahead?M:o.lookahead}function rt(o){var B,R,b,v,C,M,W,I,Z,V,G=o.w_size;do{if(v=o.window_size-o.lookahead-o.strstart,o.strstart>=G+(G-K)){for(i.arraySet(o.window,o.window,G,G,0),o.match_start-=G,o.strstart-=G,o.block_start-=G,B=R=o.hash_size;b=o.head[--B],o.head[B]=G<=b?b-G:0,--R;);for(B=R=G;b=o.prev[--B],o.prev[B]=G<=b?b-G:0,--R;);v+=G}if(o.strm.avail_in===0)break;if(M=o.strm,W=o.window,I=o.strstart+o.lookahead,Z=v,V=void 0,V=M.avail_in,Z<V&&(V=Z),R=V===0?0:(M.avail_in-=V,i.arraySet(W,M.input,M.next_in,V,I),M.state.wrap===1?M.adler=u(M.adler,W,V,I):M.state.wrap===2&&(M.adler=h(M.adler,W,V,I)),M.next_in+=V,M.total_in+=V,V),o.lookahead+=R,o.lookahead+o.insert>=z)for(C=o.strstart-o.insert,o.ins_h=o.window[C],o.ins_h=(o.ins_h<<o.hash_shift^o.window[C+1])&o.hash_mask;o.insert&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[C+z-1])&o.hash_mask,o.prev[C&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=C,C++,o.insert--,!(o.lookahead+o.insert<z)););}while(o.lookahead<K&&o.strm.avail_in!==0)}function ot(o,B){for(var R,b;;){if(o.lookahead<K){if(rt(o),o.lookahead<K&&B===m)return f;if(o.lookahead===0)break}if(R=0,o.lookahead>=z&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+z-1])&o.hash_mask,R=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart),R!==0&&o.strstart-R<=o.w_size-K&&(o.match_length=$(o,R)),o.match_length>=z)if(b=a._tr_tally(o,o.strstart-o.match_start,o.match_length-z),o.lookahead-=o.match_length,o.match_length<=o.max_lazy_match&&o.lookahead>=z){for(o.match_length--;o.strstart++,o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+z-1])&o.hash_mask,R=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart,--o.match_length!=0;);o.strstart++}else o.strstart+=o.match_length,o.match_length=0,o.ins_h=o.window[o.strstart],o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+1])&o.hash_mask;else b=a._tr_tally(o,0,o.window[o.strstart]),o.lookahead--,o.strstart++;if(b&&(O(o,!1),o.strm.avail_out===0))return f}return o.insert=o.strstart<z-1?o.strstart:z-1,B===g?(O(o,!0),o.strm.avail_out===0?J:L):o.last_lit&&(O(o,!1),o.strm.avail_out===0)?f:F}function tt(o,B){for(var R,b,v;;){if(o.lookahead<K){if(rt(o),o.lookahead<K&&B===m)return f;if(o.lookahead===0)break}if(R=0,o.lookahead>=z&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+z-1])&o.hash_mask,R=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart),o.prev_length=o.match_length,o.prev_match=o.match_start,o.match_length=z-1,R!==0&&o.prev_length<o.max_lazy_match&&o.strstart-R<=o.w_size-K&&(o.match_length=$(o,R),o.match_length<=5&&(o.strategy===1||o.match_length===z&&4096<o.strstart-o.match_start)&&(o.match_length=z-1)),o.prev_length>=z&&o.match_length<=o.prev_length){for(v=o.strstart+o.lookahead-z,b=a._tr_tally(o,o.strstart-1-o.prev_match,o.prev_length-z),o.lookahead-=o.prev_length-1,o.prev_length-=2;++o.strstart<=v&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+z-1])&o.hash_mask,R=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart),--o.prev_length!=0;);if(o.match_available=0,o.match_length=z-1,o.strstart++,b&&(O(o,!1),o.strm.avail_out===0))return f}else if(o.match_available){if((b=a._tr_tally(o,0,o.window[o.strstart-1]))&&O(o,!1),o.strstart++,o.lookahead--,o.strm.avail_out===0)return f}else o.match_available=1,o.strstart++,o.lookahead--}return o.match_available&&(b=a._tr_tally(o,0,o.window[o.strstart-1]),o.match_available=0),o.insert=o.strstart<z-1?o.strstart:z-1,B===g?(O(o,!0),o.strm.avail_out===0?J:L):o.last_lit&&(O(o,!1),o.strm.avail_out===0)?f:F}function et(o,B,R,b,v){this.good_length=o,this.max_lazy=B,this.nice_length=R,this.max_chain=b,this.func=v}function st(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=_,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*E),this.dyn_dtree=new i.Buf16(2*(2*k+1)),this.bl_tree=new i.Buf16(2*(2*P+1)),U(this.dyn_ltree),U(this.dyn_dtree),U(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(D+1),this.heap=new i.Buf16(2*S+1),U(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*S+1),U(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function nt(o){var B;return o&&o.state?(o.total_in=o.total_out=0,o.data_type=c,(B=o.state).pending=0,B.pending_out=0,B.wrap<0&&(B.wrap=-B.wrap),B.status=B.wrap?x:T,o.adler=B.wrap===2?0:1,B.last_flush=m,a._tr_init(B),l):Y(o,p)}function ut(o){var B=nt(o);return B===l&&(function(R){R.window_size=2*R.w_size,U(R.head),R.max_lazy_match=n[R.level].max_lazy,R.good_match=n[R.level].good_length,R.nice_match=n[R.level].nice_length,R.max_chain_length=n[R.level].max_chain,R.strstart=0,R.block_start=0,R.lookahead=0,R.insert=0,R.match_length=R.prev_length=z-1,R.match_available=0,R.ins_h=0})(o.state),B}function lt(o,B,R,b,v,C){if(!o)return p;var M=1;if(B===s&&(B=6),b<0?(M=0,b=-b):15<b&&(M=2,b-=16),v<1||w<v||R!==_||b<8||15<b||B<0||9<B||C<0||d<C)return Y(o,p);b===8&&(b=9);var W=new st;return(o.state=W).strm=o,W.wrap=M,W.gzhead=null,W.w_bits=b,W.w_size=1<<W.w_bits,W.w_mask=W.w_size-1,W.hash_bits=v+7,W.hash_size=1<<W.hash_bits,W.hash_mask=W.hash_size-1,W.hash_shift=~~((W.hash_bits+z-1)/z),W.window=new i.Buf8(2*W.w_size),W.head=new i.Buf16(W.hash_size),W.prev=new i.Buf16(W.w_size),W.lit_bufsize=1<<v+6,W.pending_buf_size=4*W.lit_bufsize,W.pending_buf=new i.Buf8(W.pending_buf_size),W.d_buf=1*W.lit_bufsize,W.l_buf=3*W.lit_bufsize,W.level=B,W.strategy=C,W.method=R,ut(o)}n=[new et(0,0,0,0,function(o,B){var R=65535;for(R>o.pending_buf_size-5&&(R=o.pending_buf_size-5);;){if(o.lookahead<=1){if(rt(o),o.lookahead===0&&B===m)return f;if(o.lookahead===0)break}o.strstart+=o.lookahead,o.lookahead=0;var b=o.block_start+R;if((o.strstart===0||o.strstart>=b)&&(o.lookahead=o.strstart-b,o.strstart=b,O(o,!1),o.strm.avail_out===0)||o.strstart-o.block_start>=o.w_size-K&&(O(o,!1),o.strm.avail_out===0))return f}return o.insert=0,B===g?(O(o,!0),o.strm.avail_out===0?J:L):(o.strstart>o.block_start&&(O(o,!1),o.strm.avail_out),f)}),new et(4,4,8,4,ot),new et(4,5,16,8,ot),new et(4,6,32,32,ot),new et(4,4,16,16,tt),new et(8,16,32,32,tt),new et(8,16,128,128,tt),new et(8,32,128,256,tt),new et(32,128,258,1024,tt),new et(32,258,258,4096,tt)],r.deflateInit=function(o,B){return lt(o,B,_,15,8,0)},r.deflateInit2=lt,r.deflateReset=ut,r.deflateResetKeep=nt,r.deflateSetHeader=function(o,B){return o&&o.state?o.state.wrap!==2?p:(o.state.gzhead=B,l):p},r.deflate=function(o,B){var R,b,v,C;if(!o||!o.state||5<B||B<0)return o?Y(o,p):p;if(b=o.state,!o.output||!o.input&&o.avail_in!==0||b.status===666&&B!==g)return Y(o,o.avail_out===0?-5:p);if(b.strm=o,R=b.last_flush,b.last_flush=B,b.status===x)if(b.wrap===2)o.adler=0,H(b,31),H(b,139),H(b,8),b.gzhead?(H(b,(b.gzhead.text?1:0)+(b.gzhead.hcrc?2:0)+(b.gzhead.extra?4:0)+(b.gzhead.name?8:0)+(b.gzhead.comment?16:0)),H(b,255&b.gzhead.time),H(b,b.gzhead.time>>8&255),H(b,b.gzhead.time>>16&255),H(b,b.gzhead.time>>24&255),H(b,b.level===9?2:2<=b.strategy||b.level<2?4:0),H(b,255&b.gzhead.os),b.gzhead.extra&&b.gzhead.extra.length&&(H(b,255&b.gzhead.extra.length),H(b,b.gzhead.extra.length>>8&255)),b.gzhead.hcrc&&(o.adler=h(o.adler,b.pending_buf,b.pending,0)),b.gzindex=0,b.status=69):(H(b,0),H(b,0),H(b,0),H(b,0),H(b,0),H(b,b.level===9?2:2<=b.strategy||b.level<2?4:0),H(b,3),b.status=T);else{var M=_+(b.w_bits-8<<4)<<8;M|=(2<=b.strategy||b.level<2?0:b.level<6?1:b.level===6?2:3)<<6,b.strstart!==0&&(M|=32),M+=31-M%31,b.status=T,j(b,M),b.strstart!==0&&(j(b,o.adler>>>16),j(b,65535&o.adler)),o.adler=1}if(b.status===69)if(b.gzhead.extra){for(v=b.pending;b.gzindex<(65535&b.gzhead.extra.length)&&(b.pending!==b.pending_buf_size||(b.gzhead.hcrc&&b.pending>v&&(o.adler=h(o.adler,b.pending_buf,b.pending-v,v)),A(o),v=b.pending,b.pending!==b.pending_buf_size));)H(b,255&b.gzhead.extra[b.gzindex]),b.gzindex++;b.gzhead.hcrc&&b.pending>v&&(o.adler=h(o.adler,b.pending_buf,b.pending-v,v)),b.gzindex===b.gzhead.extra.length&&(b.gzindex=0,b.status=73)}else b.status=73;if(b.status===73)if(b.gzhead.name){v=b.pending;do{if(b.pending===b.pending_buf_size&&(b.gzhead.hcrc&&b.pending>v&&(o.adler=h(o.adler,b.pending_buf,b.pending-v,v)),A(o),v=b.pending,b.pending===b.pending_buf_size)){C=1;break}C=b.gzindex<b.gzhead.name.length?255&b.gzhead.name.charCodeAt(b.gzindex++):0,H(b,C)}while(C!==0);b.gzhead.hcrc&&b.pending>v&&(o.adler=h(o.adler,b.pending_buf,b.pending-v,v)),C===0&&(b.gzindex=0,b.status=91)}else b.status=91;if(b.status===91)if(b.gzhead.comment){v=b.pending;do{if(b.pending===b.pending_buf_size&&(b.gzhead.hcrc&&b.pending>v&&(o.adler=h(o.adler,b.pending_buf,b.pending-v,v)),A(o),v=b.pending,b.pending===b.pending_buf_size)){C=1;break}C=b.gzindex<b.gzhead.comment.length?255&b.gzhead.comment.charCodeAt(b.gzindex++):0,H(b,C)}while(C!==0);b.gzhead.hcrc&&b.pending>v&&(o.adler=h(o.adler,b.pending_buf,b.pending-v,v)),C===0&&(b.status=103)}else b.status=103;if(b.status===103&&(b.gzhead.hcrc?(b.pending+2>b.pending_buf_size&&A(o),b.pending+2<=b.pending_buf_size&&(H(b,255&o.adler),H(b,o.adler>>8&255),o.adler=0,b.status=T)):b.status=T),b.pending!==0){if(A(o),o.avail_out===0)return b.last_flush=-1,l}else if(o.avail_in===0&&q(B)<=q(R)&&B!==g)return Y(o,-5);if(b.status===666&&o.avail_in!==0)return Y(o,-5);if(o.avail_in!==0||b.lookahead!==0||B!==m&&b.status!==666){var W=b.strategy===2?(function(I,Z){for(var V;;){if(I.lookahead===0&&(rt(I),I.lookahead===0)){if(Z===m)return f;break}if(I.match_length=0,V=a._tr_tally(I,0,I.window[I.strstart]),I.lookahead--,I.strstart++,V&&(O(I,!1),I.strm.avail_out===0))return f}return I.insert=0,Z===g?(O(I,!0),I.strm.avail_out===0?J:L):I.last_lit&&(O(I,!1),I.strm.avail_out===0)?f:F})(b,B):b.strategy===3?(function(I,Z){for(var V,G,X,ft,at=I.window;;){if(I.lookahead<=N){if(rt(I),I.lookahead<=N&&Z===m)return f;if(I.lookahead===0)break}if(I.match_length=0,I.lookahead>=z&&0<I.strstart&&(G=at[X=I.strstart-1])===at[++X]&&G===at[++X]&&G===at[++X]){ft=I.strstart+N;do;while(G===at[++X]&&G===at[++X]&&G===at[++X]&&G===at[++X]&&G===at[++X]&&G===at[++X]&&G===at[++X]&&G===at[++X]&&X<ft);I.match_length=N-(ft-X),I.match_length>I.lookahead&&(I.match_length=I.lookahead)}if(I.match_length>=z?(V=a._tr_tally(I,1,I.match_length-z),I.lookahead-=I.match_length,I.strstart+=I.match_length,I.match_length=0):(V=a._tr_tally(I,0,I.window[I.strstart]),I.lookahead--,I.strstart++),V&&(O(I,!1),I.strm.avail_out===0))return f}return I.insert=0,Z===g?(O(I,!0),I.strm.avail_out===0?J:L):I.last_lit&&(O(I,!1),I.strm.avail_out===0)?f:F})(b,B):n[b.level].func(b,B);if(W!==J&&W!==L||(b.status=666),W===f||W===J)return o.avail_out===0&&(b.last_flush=-1),l;if(W===F&&(B===1?a._tr_align(b):B!==5&&(a._tr_stored_block(b,0,0,!1),B===3&&(U(b.head),b.lookahead===0&&(b.strstart=0,b.block_start=0,b.insert=0))),A(o),o.avail_out===0))return b.last_flush=-1,l}return B!==g?l:b.wrap<=0?1:(b.wrap===2?(H(b,255&o.adler),H(b,o.adler>>8&255),H(b,o.adler>>16&255),H(b,o.adler>>24&255),H(b,255&o.total_in),H(b,o.total_in>>8&255),H(b,o.total_in>>16&255),H(b,o.total_in>>24&255)):(j(b,o.adler>>>16),j(b,65535&o.adler)),A(o),0<b.wrap&&(b.wrap=-b.wrap),b.pending!==0?l:1)},r.deflateEnd=function(o){var B;return o&&o.state?(B=o.state.status)!==x&&B!==69&&B!==73&&B!==91&&B!==103&&B!==T&&B!==666?Y(o,p):(o.state=null,B===T?Y(o,-3):l):p},r.deflateSetDictionary=function(o,B){var R,b,v,C,M,W,I,Z,V=B.length;if(!o||!o.state||(C=(R=o.state).wrap)===2||C===1&&R.status!==x||R.lookahead)return p;for(C===1&&(o.adler=u(o.adler,B,V,0)),R.wrap=0,V>=R.w_size&&(C===0&&(U(R.head),R.strstart=0,R.block_start=0,R.insert=0),Z=new i.Buf8(R.w_size),i.arraySet(Z,B,V-R.w_size,R.w_size,0),B=Z,V=R.w_size),M=o.avail_in,W=o.next_in,I=o.input,o.avail_in=V,o.next_in=0,o.input=B,rt(R);R.lookahead>=z;){for(b=R.strstart,v=R.lookahead-(z-1);R.ins_h=(R.ins_h<<R.hash_shift^R.window[b+z-1])&R.hash_mask,R.prev[b&R.w_mask]=R.head[R.ins_h],R.head[R.ins_h]=b,b++,--v;);R.strstart=b,R.lookahead=z-1,rt(R)}return R.strstart+=R.lookahead,R.block_start=R.strstart,R.insert=R.lookahead,R.lookahead=0,R.match_length=R.prev_length=z-1,R.match_available=0,o.next_in=W,o.input=I,o.avail_in=M,R.wrap=C,l},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(n,i){var a,u,h,y,m,g,l,p,s,d,c,_,w,S,k,P,E,D,z,N,K,x,T,f,F;a=n.state,u=n.next_in,f=n.input,h=u+(n.avail_in-5),y=n.next_out,F=n.output,m=y-(i-n.avail_out),g=y+(n.avail_out-257),l=a.dmax,p=a.wsize,s=a.whave,d=a.wnext,c=a.window,_=a.hold,w=a.bits,S=a.lencode,k=a.distcode,P=(1<<a.lenbits)-1,E=(1<<a.distbits)-1;t:do{w<15&&(_+=f[u++]<<w,w+=8,_+=f[u++]<<w,w+=8),D=S[_&P];e:for(;;){if(_>>>=z=D>>>24,w-=z,(z=D>>>16&255)===0)F[y++]=65535&D;else{if(!(16&z)){if((64&z)==0){D=S[(65535&D)+(_&(1<<z)-1)];continue e}if(32&z){a.mode=12;break t}n.msg="invalid literal/length code",a.mode=30;break t}N=65535&D,(z&=15)&&(w<z&&(_+=f[u++]<<w,w+=8),N+=_&(1<<z)-1,_>>>=z,w-=z),w<15&&(_+=f[u++]<<w,w+=8,_+=f[u++]<<w,w+=8),D=k[_&E];r:for(;;){if(_>>>=z=D>>>24,w-=z,!(16&(z=D>>>16&255))){if((64&z)==0){D=k[(65535&D)+(_&(1<<z)-1)];continue r}n.msg="invalid distance code",a.mode=30;break t}if(K=65535&D,w<(z&=15)&&(_+=f[u++]<<w,(w+=8)<z&&(_+=f[u++]<<w,w+=8)),l<(K+=_&(1<<z)-1)){n.msg="invalid distance too far back",a.mode=30;break t}if(_>>>=z,w-=z,(z=y-m)<K){if(s<(z=K-z)&&a.sane){n.msg="invalid distance too far back",a.mode=30;break t}if(T=c,(x=0)===d){if(x+=p-z,z<N){for(N-=z;F[y++]=c[x++],--z;);x=y-K,T=F}}else if(d<z){if(x+=p+d-z,(z-=d)<N){for(N-=z;F[y++]=c[x++],--z;);if(x=0,d<N){for(N-=z=d;F[y++]=c[x++],--z;);x=y-K,T=F}}}else if(x+=d-z,z<N){for(N-=z;F[y++]=c[x++],--z;);x=y-K,T=F}for(;2<N;)F[y++]=T[x++],F[y++]=T[x++],F[y++]=T[x++],N-=3;N&&(F[y++]=T[x++],1<N&&(F[y++]=T[x++]))}else{for(x=y-K;F[y++]=F[x++],F[y++]=F[x++],F[y++]=F[x++],2<(N-=3););N&&(F[y++]=F[x++],1<N&&(F[y++]=F[x++]))}break}}break}}while(u<h&&y<g);u-=N=w>>3,_&=(1<<(w-=N<<3))-1,n.next_in=u,n.next_out=y,n.avail_in=u<h?h-u+5:5-(u-h),n.avail_out=y<g?g-y+257:257-(y-g),a.hold=_,a.bits=w}},{}],49:[function(e,t,r){"use strict";var n=e("../utils/common"),i=e("./adler32"),a=e("./crc32"),u=e("./inffast"),h=e("./inftrees"),y=1,m=2,g=0,l=-2,p=1,s=852,d=592;function c(x){return(x>>>24&255)+(x>>>8&65280)+((65280&x)<<8)+((255&x)<<24)}function _(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new n.Buf16(320),this.work=new n.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function w(x){var T;return x&&x.state?(T=x.state,x.total_in=x.total_out=T.total=0,x.msg="",T.wrap&&(x.adler=1&T.wrap),T.mode=p,T.last=0,T.havedict=0,T.dmax=32768,T.head=null,T.hold=0,T.bits=0,T.lencode=T.lendyn=new n.Buf32(s),T.distcode=T.distdyn=new n.Buf32(d),T.sane=1,T.back=-1,g):l}function S(x){var T;return x&&x.state?((T=x.state).wsize=0,T.whave=0,T.wnext=0,w(x)):l}function k(x,T){var f,F;return x&&x.state?(F=x.state,T<0?(f=0,T=-T):(f=1+(T>>4),T<48&&(T&=15)),T&&(T<8||15<T)?l:(F.window!==null&&F.wbits!==T&&(F.window=null),F.wrap=f,F.wbits=T,S(x))):l}function P(x,T){var f,F;return x?(F=new _,(x.state=F).window=null,(f=k(x,T))!==g&&(x.state=null),f):l}var E,D,z=!0;function N(x){if(z){var T;for(E=new n.Buf32(512),D=new n.Buf32(32),T=0;T<144;)x.lens[T++]=8;for(;T<256;)x.lens[T++]=9;for(;T<280;)x.lens[T++]=7;for(;T<288;)x.lens[T++]=8;for(h(y,x.lens,0,288,E,0,x.work,{bits:9}),T=0;T<32;)x.lens[T++]=5;h(m,x.lens,0,32,D,0,x.work,{bits:5}),z=!1}x.lencode=E,x.lenbits=9,x.distcode=D,x.distbits=5}function K(x,T,f,F){var J,L=x.state;return L.window===null&&(L.wsize=1<<L.wbits,L.wnext=0,L.whave=0,L.window=new n.Buf8(L.wsize)),F>=L.wsize?(n.arraySet(L.window,T,f-L.wsize,L.wsize,0),L.wnext=0,L.whave=L.wsize):(F<(J=L.wsize-L.wnext)&&(J=F),n.arraySet(L.window,T,f-F,J,L.wnext),(F-=J)?(n.arraySet(L.window,T,f-F,F,0),L.wnext=F,L.whave=L.wsize):(L.wnext+=J,L.wnext===L.wsize&&(L.wnext=0),L.whave<L.wsize&&(L.whave+=J))),0}r.inflateReset=S,r.inflateReset2=k,r.inflateResetKeep=w,r.inflateInit=function(x){return P(x,15)},r.inflateInit2=P,r.inflate=function(x,T){var f,F,J,L,Y,q,U,A,O,H,j,$,rt,ot,tt,et,st,nt,ut,lt,o,B,R,b,v=0,C=new n.Buf8(4),M=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!x||!x.state||!x.output||!x.input&&x.avail_in!==0)return l;(f=x.state).mode===12&&(f.mode=13),Y=x.next_out,J=x.output,U=x.avail_out,L=x.next_in,F=x.input,q=x.avail_in,A=f.hold,O=f.bits,H=q,j=U,B=g;t:for(;;)switch(f.mode){case p:if(f.wrap===0){f.mode=13;break}for(;O<16;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(2&f.wrap&&A===35615){C[f.check=0]=255&A,C[1]=A>>>8&255,f.check=a(f.check,C,2,0),O=A=0,f.mode=2;break}if(f.flags=0,f.head&&(f.head.done=!1),!(1&f.wrap)||(((255&A)<<8)+(A>>8))%31){x.msg="incorrect header check",f.mode=30;break}if((15&A)!=8){x.msg="unknown compression method",f.mode=30;break}if(O-=4,o=8+(15&(A>>>=4)),f.wbits===0)f.wbits=o;else if(o>f.wbits){x.msg="invalid window size",f.mode=30;break}f.dmax=1<<o,x.adler=f.check=1,f.mode=512&A?10:12,O=A=0;break;case 2:for(;O<16;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(f.flags=A,(255&f.flags)!=8){x.msg="unknown compression method",f.mode=30;break}if(57344&f.flags){x.msg="unknown header flags set",f.mode=30;break}f.head&&(f.head.text=A>>8&1),512&f.flags&&(C[0]=255&A,C[1]=A>>>8&255,f.check=a(f.check,C,2,0)),O=A=0,f.mode=3;case 3:for(;O<32;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}f.head&&(f.head.time=A),512&f.flags&&(C[0]=255&A,C[1]=A>>>8&255,C[2]=A>>>16&255,C[3]=A>>>24&255,f.check=a(f.check,C,4,0)),O=A=0,f.mode=4;case 4:for(;O<16;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}f.head&&(f.head.xflags=255&A,f.head.os=A>>8),512&f.flags&&(C[0]=255&A,C[1]=A>>>8&255,f.check=a(f.check,C,2,0)),O=A=0,f.mode=5;case 5:if(1024&f.flags){for(;O<16;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}f.length=A,f.head&&(f.head.extra_len=A),512&f.flags&&(C[0]=255&A,C[1]=A>>>8&255,f.check=a(f.check,C,2,0)),O=A=0}else f.head&&(f.head.extra=null);f.mode=6;case 6:if(1024&f.flags&&(q<($=f.length)&&($=q),$&&(f.head&&(o=f.head.extra_len-f.length,f.head.extra||(f.head.extra=new Array(f.head.extra_len)),n.arraySet(f.head.extra,F,L,$,o)),512&f.flags&&(f.check=a(f.check,F,$,L)),q-=$,L+=$,f.length-=$),f.length))break t;f.length=0,f.mode=7;case 7:if(2048&f.flags){if(q===0)break t;for($=0;o=F[L+$++],f.head&&o&&f.length<65536&&(f.head.name+=String.fromCharCode(o)),o&&$<q;);if(512&f.flags&&(f.check=a(f.check,F,$,L)),q-=$,L+=$,o)break t}else f.head&&(f.head.name=null);f.length=0,f.mode=8;case 8:if(4096&f.flags){if(q===0)break t;for($=0;o=F[L+$++],f.head&&o&&f.length<65536&&(f.head.comment+=String.fromCharCode(o)),o&&$<q;);if(512&f.flags&&(f.check=a(f.check,F,$,L)),q-=$,L+=$,o)break t}else f.head&&(f.head.comment=null);f.mode=9;case 9:if(512&f.flags){for(;O<16;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(A!==(65535&f.check)){x.msg="header crc mismatch",f.mode=30;break}O=A=0}f.head&&(f.head.hcrc=f.flags>>9&1,f.head.done=!0),x.adler=f.check=0,f.mode=12;break;case 10:for(;O<32;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}x.adler=f.check=c(A),O=A=0,f.mode=11;case 11:if(f.havedict===0)return x.next_out=Y,x.avail_out=U,x.next_in=L,x.avail_in=q,f.hold=A,f.bits=O,2;x.adler=f.check=1,f.mode=12;case 12:if(T===5||T===6)break t;case 13:if(f.last){A>>>=7&O,O-=7&O,f.mode=27;break}for(;O<3;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}switch(f.last=1&A,O-=1,3&(A>>>=1)){case 0:f.mode=14;break;case 1:if(N(f),f.mode=20,T!==6)break;A>>>=2,O-=2;break t;case 2:f.mode=17;break;case 3:x.msg="invalid block type",f.mode=30}A>>>=2,O-=2;break;case 14:for(A>>>=7&O,O-=7&O;O<32;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if((65535&A)!=(A>>>16^65535)){x.msg="invalid stored block lengths",f.mode=30;break}if(f.length=65535&A,O=A=0,f.mode=15,T===6)break t;case 15:f.mode=16;case 16:if($=f.length){if(q<$&&($=q),U<$&&($=U),$===0)break t;n.arraySet(J,F,L,$,Y),q-=$,L+=$,U-=$,Y+=$,f.length-=$;break}f.mode=12;break;case 17:for(;O<14;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(f.nlen=257+(31&A),A>>>=5,O-=5,f.ndist=1+(31&A),A>>>=5,O-=5,f.ncode=4+(15&A),A>>>=4,O-=4,286<f.nlen||30<f.ndist){x.msg="too many length or distance symbols",f.mode=30;break}f.have=0,f.mode=18;case 18:for(;f.have<f.ncode;){for(;O<3;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}f.lens[M[f.have++]]=7&A,A>>>=3,O-=3}for(;f.have<19;)f.lens[M[f.have++]]=0;if(f.lencode=f.lendyn,f.lenbits=7,R={bits:f.lenbits},B=h(0,f.lens,0,19,f.lencode,0,f.work,R),f.lenbits=R.bits,B){x.msg="invalid code lengths set",f.mode=30;break}f.have=0,f.mode=19;case 19:for(;f.have<f.nlen+f.ndist;){for(;et=(v=f.lencode[A&(1<<f.lenbits)-1])>>>16&255,st=65535&v,!((tt=v>>>24)<=O);){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(st<16)A>>>=tt,O-=tt,f.lens[f.have++]=st;else{if(st===16){for(b=tt+2;O<b;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(A>>>=tt,O-=tt,f.have===0){x.msg="invalid bit length repeat",f.mode=30;break}o=f.lens[f.have-1],$=3+(3&A),A>>>=2,O-=2}else if(st===17){for(b=tt+3;O<b;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}O-=tt,o=0,$=3+(7&(A>>>=tt)),A>>>=3,O-=3}else{for(b=tt+7;O<b;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}O-=tt,o=0,$=11+(127&(A>>>=tt)),A>>>=7,O-=7}if(f.have+$>f.nlen+f.ndist){x.msg="invalid bit length repeat",f.mode=30;break}for(;$--;)f.lens[f.have++]=o}}if(f.mode===30)break;if(f.lens[256]===0){x.msg="invalid code -- missing end-of-block",f.mode=30;break}if(f.lenbits=9,R={bits:f.lenbits},B=h(y,f.lens,0,f.nlen,f.lencode,0,f.work,R),f.lenbits=R.bits,B){x.msg="invalid literal/lengths set",f.mode=30;break}if(f.distbits=6,f.distcode=f.distdyn,R={bits:f.distbits},B=h(m,f.lens,f.nlen,f.ndist,f.distcode,0,f.work,R),f.distbits=R.bits,B){x.msg="invalid distances set",f.mode=30;break}if(f.mode=20,T===6)break t;case 20:f.mode=21;case 21:if(6<=q&&258<=U){x.next_out=Y,x.avail_out=U,x.next_in=L,x.avail_in=q,f.hold=A,f.bits=O,u(x,j),Y=x.next_out,J=x.output,U=x.avail_out,L=x.next_in,F=x.input,q=x.avail_in,A=f.hold,O=f.bits,f.mode===12&&(f.back=-1);break}for(f.back=0;et=(v=f.lencode[A&(1<<f.lenbits)-1])>>>16&255,st=65535&v,!((tt=v>>>24)<=O);){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(et&&(240&et)==0){for(nt=tt,ut=et,lt=st;et=(v=f.lencode[lt+((A&(1<<nt+ut)-1)>>nt)])>>>16&255,st=65535&v,!(nt+(tt=v>>>24)<=O);){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}A>>>=nt,O-=nt,f.back+=nt}if(A>>>=tt,O-=tt,f.back+=tt,f.length=st,et===0){f.mode=26;break}if(32&et){f.back=-1,f.mode=12;break}if(64&et){x.msg="invalid literal/length code",f.mode=30;break}f.extra=15&et,f.mode=22;case 22:if(f.extra){for(b=f.extra;O<b;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}f.length+=A&(1<<f.extra)-1,A>>>=f.extra,O-=f.extra,f.back+=f.extra}f.was=f.length,f.mode=23;case 23:for(;et=(v=f.distcode[A&(1<<f.distbits)-1])>>>16&255,st=65535&v,!((tt=v>>>24)<=O);){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if((240&et)==0){for(nt=tt,ut=et,lt=st;et=(v=f.distcode[lt+((A&(1<<nt+ut)-1)>>nt)])>>>16&255,st=65535&v,!(nt+(tt=v>>>24)<=O);){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}A>>>=nt,O-=nt,f.back+=nt}if(A>>>=tt,O-=tt,f.back+=tt,64&et){x.msg="invalid distance code",f.mode=30;break}f.offset=st,f.extra=15&et,f.mode=24;case 24:if(f.extra){for(b=f.extra;O<b;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}f.offset+=A&(1<<f.extra)-1,A>>>=f.extra,O-=f.extra,f.back+=f.extra}if(f.offset>f.dmax){x.msg="invalid distance too far back",f.mode=30;break}f.mode=25;case 25:if(U===0)break t;if($=j-U,f.offset>$){if(($=f.offset-$)>f.whave&&f.sane){x.msg="invalid distance too far back",f.mode=30;break}rt=$>f.wnext?($-=f.wnext,f.wsize-$):f.wnext-$,$>f.length&&($=f.length),ot=f.window}else ot=J,rt=Y-f.offset,$=f.length;for(U<$&&($=U),U-=$,f.length-=$;J[Y++]=ot[rt++],--$;);f.length===0&&(f.mode=21);break;case 26:if(U===0)break t;J[Y++]=f.length,U--,f.mode=21;break;case 27:if(f.wrap){for(;O<32;){if(q===0)break t;q--,A|=F[L++]<<O,O+=8}if(j-=U,x.total_out+=j,f.total+=j,j&&(x.adler=f.check=f.flags?a(f.check,J,j,Y-j):i(f.check,J,j,Y-j)),j=U,(f.flags?A:c(A))!==f.check){x.msg="incorrect data check",f.mode=30;break}O=A=0}f.mode=28;case 28:if(f.wrap&&f.flags){for(;O<32;){if(q===0)break t;q--,A+=F[L++]<<O,O+=8}if(A!==(4294967295&f.total)){x.msg="incorrect length check",f.mode=30;break}O=A=0}f.mode=29;case 29:B=1;break t;case 30:B=-3;break t;case 31:return-4;default:return l}return x.next_out=Y,x.avail_out=U,x.next_in=L,x.avail_in=q,f.hold=A,f.bits=O,(f.wsize||j!==x.avail_out&&f.mode<30&&(f.mode<27||T!==4))&&K(x,x.output,x.next_out,j-x.avail_out)?(f.mode=31,-4):(H-=x.avail_in,j-=x.avail_out,x.total_in+=H,x.total_out+=j,f.total+=j,f.wrap&&j&&(x.adler=f.check=f.flags?a(f.check,J,j,x.next_out-j):i(f.check,J,j,x.next_out-j)),x.data_type=f.bits+(f.last?64:0)+(f.mode===12?128:0)+(f.mode===20||f.mode===15?256:0),(H==0&&j===0||T===4)&&B===g&&(B=-5),B)},r.inflateEnd=function(x){if(!x||!x.state)return l;var T=x.state;return T.window&&(T.window=null),x.state=null,g},r.inflateGetHeader=function(x,T){var f;return x&&x.state?(2&(f=x.state).wrap)==0?l:((f.head=T).done=!1,g):l},r.inflateSetDictionary=function(x,T){var f,F=T.length;return x&&x.state?(f=x.state).wrap!==0&&f.mode!==11?l:f.mode===11&&i(1,T,F,0)!==f.check?-3:K(x,T,F,F)?(f.mode=31,-4):(f.havedict=1,g):l},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var n=e("../utils/common"),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],u=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],h=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(y,m,g,l,p,s,d,c){var _,w,S,k,P,E,D,z,N,K=c.bits,x=0,T=0,f=0,F=0,J=0,L=0,Y=0,q=0,U=0,A=0,O=null,H=0,j=new n.Buf16(16),$=new n.Buf16(16),rt=null,ot=0;for(x=0;x<=15;x++)j[x]=0;for(T=0;T<l;T++)j[m[g+T]]++;for(J=K,F=15;1<=F&&j[F]===0;F--);if(F<J&&(J=F),F===0)return p[s++]=20971520,p[s++]=20971520,c.bits=1,0;for(f=1;f<F&&j[f]===0;f++);for(J<f&&(J=f),x=q=1;x<=15;x++)if(q<<=1,(q-=j[x])<0)return-1;if(0<q&&(y===0||F!==1))return-1;for($[1]=0,x=1;x<15;x++)$[x+1]=$[x]+j[x];for(T=0;T<l;T++)m[g+T]!==0&&(d[$[m[g+T]]++]=T);if(E=y===0?(O=rt=d,19):y===1?(O=i,H-=257,rt=a,ot-=257,256):(O=u,rt=h,-1),x=f,P=s,Y=T=A=0,S=-1,k=(U=1<<(L=J))-1,y===1&&852<U||y===2&&592<U)return 1;for(;;){for(D=x-Y,N=d[T]<E?(z=0,d[T]):d[T]>E?(z=rt[ot+d[T]],O[H+d[T]]):(z=96,0),_=1<<x-Y,f=w=1<<L;p[P+(A>>Y)+(w-=_)]=D<<24|z<<16|N|0,w!==0;);for(_=1<<x-1;A&_;)_>>=1;if(_!==0?(A&=_-1,A+=_):A=0,T++,--j[x]==0){if(x===F)break;x=m[g+d[T]]}if(J<x&&(A&k)!==S){for(Y===0&&(Y=J),P+=f,q=1<<(L=x-Y);L+Y<F&&!((q-=j[L+Y])<=0);)L++,q<<=1;if(U+=1<<L,y===1&&852<U||y===2&&592<U)return 1;p[S=A&k]=J<<24|L<<16|P-s|0}}return A!==0&&(p[P+A]=x-Y<<24|64<<16|0),c.bits=J,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var n=e("../utils/common"),i=0,a=1;function u(v){for(var C=v.length;0<=--C;)v[C]=0}var h=0,y=29,m=256,g=m+1+y,l=30,p=19,s=2*g+1,d=15,c=16,_=7,w=256,S=16,k=17,P=18,E=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],D=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],z=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],N=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],K=new Array(2*(g+2));u(K);var x=new Array(2*l);u(x);var T=new Array(512);u(T);var f=new Array(256);u(f);var F=new Array(y);u(F);var J,L,Y,q=new Array(l);function U(v,C,M,W,I){this.static_tree=v,this.extra_bits=C,this.extra_base=M,this.elems=W,this.max_length=I,this.has_stree=v&&v.length}function A(v,C){this.dyn_tree=v,this.max_code=0,this.stat_desc=C}function O(v){return v<256?T[v]:T[256+(v>>>7)]}function H(v,C){v.pending_buf[v.pending++]=255&C,v.pending_buf[v.pending++]=C>>>8&255}function j(v,C,M){v.bi_valid>c-M?(v.bi_buf|=C<<v.bi_valid&65535,H(v,v.bi_buf),v.bi_buf=C>>c-v.bi_valid,v.bi_valid+=M-c):(v.bi_buf|=C<<v.bi_valid&65535,v.bi_valid+=M)}function $(v,C,M){j(v,M[2*C],M[2*C+1])}function rt(v,C){for(var M=0;M|=1&v,v>>>=1,M<<=1,0<--C;);return M>>>1}function ot(v,C,M){var W,I,Z=new Array(d+1),V=0;for(W=1;W<=d;W++)Z[W]=V=V+M[W-1]<<1;for(I=0;I<=C;I++){var G=v[2*I+1];G!==0&&(v[2*I]=rt(Z[G]++,G))}}function tt(v){var C;for(C=0;C<g;C++)v.dyn_ltree[2*C]=0;for(C=0;C<l;C++)v.dyn_dtree[2*C]=0;for(C=0;C<p;C++)v.bl_tree[2*C]=0;v.dyn_ltree[2*w]=1,v.opt_len=v.static_len=0,v.last_lit=v.matches=0}function et(v){8<v.bi_valid?H(v,v.bi_buf):0<v.bi_valid&&(v.pending_buf[v.pending++]=v.bi_buf),v.bi_buf=0,v.bi_valid=0}function st(v,C,M,W){var I=2*C,Z=2*M;return v[I]<v[Z]||v[I]===v[Z]&&W[C]<=W[M]}function nt(v,C,M){for(var W=v.heap[M],I=M<<1;I<=v.heap_len&&(I<v.heap_len&&st(C,v.heap[I+1],v.heap[I],v.depth)&&I++,!st(C,W,v.heap[I],v.depth));)v.heap[M]=v.heap[I],M=I,I<<=1;v.heap[M]=W}function ut(v,C,M){var W,I,Z,V,G=0;if(v.last_lit!==0)for(;W=v.pending_buf[v.d_buf+2*G]<<8|v.pending_buf[v.d_buf+2*G+1],I=v.pending_buf[v.l_buf+G],G++,W===0?$(v,I,C):($(v,(Z=f[I])+m+1,C),(V=E[Z])!==0&&j(v,I-=F[Z],V),$(v,Z=O(--W),M),(V=D[Z])!==0&&j(v,W-=q[Z],V)),G<v.last_lit;);$(v,w,C)}function lt(v,C){var M,W,I,Z=C.dyn_tree,V=C.stat_desc.static_tree,G=C.stat_desc.has_stree,X=C.stat_desc.elems,ft=-1;for(v.heap_len=0,v.heap_max=s,M=0;M<X;M++)Z[2*M]!==0?(v.heap[++v.heap_len]=ft=M,v.depth[M]=0):Z[2*M+1]=0;for(;v.heap_len<2;)Z[2*(I=v.heap[++v.heap_len]=ft<2?++ft:0)]=1,v.depth[I]=0,v.opt_len--,G&&(v.static_len-=V[2*I+1]);for(C.max_code=ft,M=v.heap_len>>1;1<=M;M--)nt(v,Z,M);for(I=X;M=v.heap[1],v.heap[1]=v.heap[v.heap_len--],nt(v,Z,1),W=v.heap[1],v.heap[--v.heap_max]=M,v.heap[--v.heap_max]=W,Z[2*I]=Z[2*M]+Z[2*W],v.depth[I]=(v.depth[M]>=v.depth[W]?v.depth[M]:v.depth[W])+1,Z[2*M+1]=Z[2*W+1]=I,v.heap[1]=I++,nt(v,Z,1),2<=v.heap_len;);v.heap[--v.heap_max]=v.heap[1],(function(at,mt){var jt,gt,$t,ht,fe,Ie,St=mt.dyn_tree,hr=mt.max_code,Di=mt.stat_desc.static_tree,Bi=mt.stat_desc.has_stree,Li=mt.stat_desc.extra_bits,dr=mt.stat_desc.extra_base,Zt=mt.stat_desc.max_length,ue=0;for(ht=0;ht<=d;ht++)at.bl_count[ht]=0;for(St[2*at.heap[at.heap_max]+1]=0,jt=at.heap_max+1;jt<s;jt++)Zt<(ht=St[2*St[2*(gt=at.heap[jt])+1]+1]+1)&&(ht=Zt,ue++),St[2*gt+1]=ht,hr<gt||(at.bl_count[ht]++,fe=0,dr<=gt&&(fe=Li[gt-dr]),Ie=St[2*gt],at.opt_len+=Ie*(ht+fe),Bi&&(at.static_len+=Ie*(Di[2*gt+1]+fe)));if(ue!==0){do{for(ht=Zt-1;at.bl_count[ht]===0;)ht--;at.bl_count[ht]--,at.bl_count[ht+1]+=2,at.bl_count[Zt]--,ue-=2}while(0<ue);for(ht=Zt;ht!==0;ht--)for(gt=at.bl_count[ht];gt!==0;)hr<($t=at.heap[--jt])||(St[2*$t+1]!==ht&&(at.opt_len+=(ht-St[2*$t+1])*St[2*$t],St[2*$t+1]=ht),gt--)}})(v,C),ot(Z,ft,v.bl_count)}function o(v,C,M){var W,I,Z=-1,V=C[1],G=0,X=7,ft=4;for(V===0&&(X=138,ft=3),C[2*(M+1)+1]=65535,W=0;W<=M;W++)I=V,V=C[2*(W+1)+1],++G<X&&I===V||(G<ft?v.bl_tree[2*I]+=G:I!==0?(I!==Z&&v.bl_tree[2*I]++,v.bl_tree[2*S]++):G<=10?v.bl_tree[2*k]++:v.bl_tree[2*P]++,Z=I,ft=(G=0)===V?(X=138,3):I===V?(X=6,3):(X=7,4))}function B(v,C,M){var W,I,Z=-1,V=C[1],G=0,X=7,ft=4;for(V===0&&(X=138,ft=3),W=0;W<=M;W++)if(I=V,V=C[2*(W+1)+1],!(++G<X&&I===V)){if(G<ft)for(;$(v,I,v.bl_tree),--G!=0;);else I!==0?(I!==Z&&($(v,I,v.bl_tree),G--),$(v,S,v.bl_tree),j(v,G-3,2)):G<=10?($(v,k,v.bl_tree),j(v,G-3,3)):($(v,P,v.bl_tree),j(v,G-11,7));Z=I,ft=(G=0)===V?(X=138,3):I===V?(X=6,3):(X=7,4)}}u(q);var R=!1;function b(v,C,M,W){j(v,(h<<1)+(W?1:0),3),(function(I,Z,V,G){et(I),G&&(H(I,V),H(I,~V)),n.arraySet(I.pending_buf,I.window,Z,V,I.pending),I.pending+=V})(v,C,M,!0)}r._tr_init=function(v){R||((function(){var C,M,W,I,Z,V=new Array(d+1);for(I=W=0;I<y-1;I++)for(F[I]=W,C=0;C<1<<E[I];C++)f[W++]=I;for(f[W-1]=I,I=Z=0;I<16;I++)for(q[I]=Z,C=0;C<1<<D[I];C++)T[Z++]=I;for(Z>>=7;I<l;I++)for(q[I]=Z<<7,C=0;C<1<<D[I]-7;C++)T[256+Z++]=I;for(M=0;M<=d;M++)V[M]=0;for(C=0;C<=143;)K[2*C+1]=8,C++,V[8]++;for(;C<=255;)K[2*C+1]=9,C++,V[9]++;for(;C<=279;)K[2*C+1]=7,C++,V[7]++;for(;C<=287;)K[2*C+1]=8,C++,V[8]++;for(ot(K,g+1,V),C=0;C<l;C++)x[2*C+1]=5,x[2*C]=rt(C,5);J=new U(K,E,m+1,g,d),L=new U(x,D,0,l,d),Y=new U(new Array(0),z,0,p,_)})(),R=!0),v.l_desc=new A(v.dyn_ltree,J),v.d_desc=new A(v.dyn_dtree,L),v.bl_desc=new A(v.bl_tree,Y),v.bi_buf=0,v.bi_valid=0,tt(v)},r._tr_stored_block=b,r._tr_flush_block=function(v,C,M,W){var I,Z,V=0;0<v.level?(v.strm.data_type===2&&(v.strm.data_type=(function(G){var X,ft=4093624447;for(X=0;X<=31;X++,ft>>>=1)if(1&ft&&G.dyn_ltree[2*X]!==0)return i;if(G.dyn_ltree[18]!==0||G.dyn_ltree[20]!==0||G.dyn_ltree[26]!==0)return a;for(X=32;X<m;X++)if(G.dyn_ltree[2*X]!==0)return a;return i})(v)),lt(v,v.l_desc),lt(v,v.d_desc),V=(function(G){var X;for(o(G,G.dyn_ltree,G.l_desc.max_code),o(G,G.dyn_dtree,G.d_desc.max_code),lt(G,G.bl_desc),X=p-1;3<=X&&G.bl_tree[2*N[X]+1]===0;X--);return G.opt_len+=3*(X+1)+5+5+4,X})(v),I=v.opt_len+3+7>>>3,(Z=v.static_len+3+7>>>3)<=I&&(I=Z)):I=Z=M+5,M+4<=I&&C!==-1?b(v,C,M,W):v.strategy===4||Z===I?(j(v,2+(W?1:0),3),ut(v,K,x)):(j(v,4+(W?1:0),3),(function(G,X,ft,at){var mt;for(j(G,X-257,5),j(G,ft-1,5),j(G,at-4,4),mt=0;mt<at;mt++)j(G,G.bl_tree[2*N[mt]+1],3);B(G,G.dyn_ltree,X-1),B(G,G.dyn_dtree,ft-1)})(v,v.l_desc.max_code+1,v.d_desc.max_code+1,V+1),ut(v,v.dyn_ltree,v.dyn_dtree)),tt(v),W&&et(v)},r._tr_tally=function(v,C,M){return v.pending_buf[v.d_buf+2*v.last_lit]=C>>>8&255,v.pending_buf[v.d_buf+2*v.last_lit+1]=255&C,v.pending_buf[v.l_buf+v.last_lit]=255&M,v.last_lit++,C===0?v.dyn_ltree[2*M]++:(v.matches++,C--,v.dyn_ltree[2*(f[M]+m+1)]++,v.dyn_dtree[2*O(C)]++),v.last_lit===v.lit_bufsize-1},r._tr_align=function(v){j(v,2,3),$(v,w,K),(function(C){C.bi_valid===16?(H(C,C.bi_buf),C.bi_buf=0,C.bi_valid=0):8<=C.bi_valid&&(C.pending_buf[C.pending++]=255&C.bi_buf,C.bi_buf>>=8,C.bi_valid-=8)})(v)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(n){(function(i,a){"use strict";if(!i.setImmediate){var u,h,y,m,g=1,l={},p=!1,s=i.document,d=Object.getPrototypeOf&&Object.getPrototypeOf(i);d=d&&d.setTimeout?d:i,u={}.toString.call(i.process)==="[object process]"?function(S){process.nextTick(function(){_(S)})}:(function(){if(i.postMessage&&!i.importScripts){var S=!0,k=i.onmessage;return i.onmessage=function(){S=!1},i.postMessage("","*"),i.onmessage=k,S}})()?(m="setImmediate$"+Math.random()+"$",i.addEventListener?i.addEventListener("message",w,!1):i.attachEvent("onmessage",w),function(S){i.postMessage(m+S,"*")}):i.MessageChannel?((y=new MessageChannel).port1.onmessage=function(S){_(S.data)},function(S){y.port2.postMessage(S)}):s&&"onreadystatechange"in s.createElement("script")?(h=s.documentElement,function(S){var k=s.createElement("script");k.onreadystatechange=function(){_(S),k.onreadystatechange=null,h.removeChild(k),k=null},h.appendChild(k)}):function(S){setTimeout(_,0,S)},d.setImmediate=function(S){typeof S!="function"&&(S=new Function(""+S));for(var k=new Array(arguments.length-1),P=0;P<k.length;P++)k[P]=arguments[P+1];var E={callback:S,args:k};return l[g]=E,u(g),g++},d.clearImmediate=c}function c(S){delete l[S]}function _(S){if(p)setTimeout(_,0,S);else{var k=l[S];if(k){p=!0;try{(function(P){var E=P.callback,D=P.args;switch(D.length){case 0:E();break;case 1:E(D[0]);break;case 2:E(D[0],D[1]);break;case 3:E(D[0],D[1],D[2]);break;default:E.apply(a,D)}})(k)}finally{c(S),p=!1}}}}function w(S){S.source===i&&typeof S.data=="string"&&S.data.indexOf(m)===0&&_(+S.data.slice(m.length))}})(typeof self=="undefined"?n===void 0?this:n:self)}).call(this,typeof global!="undefined"?global:typeof self!="undefined"?self:typeof window!="undefined"?window:{})},{}]},{},[10])(10)})});(function(){"use strict";window.TubitBlockNodeURL=Pi(),window.TubitBlockJSZip=Fi();var e=window.fetch,t=new URL("./external-resources/",window.location.href);function r(n,i){if(!n.ok)throw new Error("Resource manifest HTTP "+n.status);return n.clone().json().then(function(a){if(!Array.isArray(a)||!a.length||a.some(function(u){return!u||typeof u[i]!="string"}))throw new Error("Invalid resource manifest: expected "+i+" entries");return a})}window.fetch=function(n,i){var a;try{a=new URL(typeof n=="string"||n instanceof URL?n:n.url,window.location.href)}catch(w){return e.apply(window,arguments)}var u=a.pathname.slice(t.pathname.length),h=/^(extensions|devices)\/([a-z]{2}(?:[-_][a-z0-9]+)*)\.json$/i.exec(u),y=i&&i.method||n&&n.method||"GET";if(a.origin!==t.origin||a.pathname.indexOf(t.pathname)!==0||!h||y.toUpperCase()!=="GET")return e.apply(window,arguments);var m=h[1],g=m==="extensions"?"extensionId":"deviceId",l=m==="extensions"?"zh-tw":"en",p=new URL(m+"/"+l+".json",t);p.search=a.search;var s=Object.assign({},i,{cache:"no-store"});n instanceof Request&&(s=Object.assign({headers:n.headers,credentials:n.credentials,signal:n.signal},s));function d(w){return e.call(window,w.href,s).then(function(S){return r(S,g)})}var c=d(p),_=a.pathname===p.pathname?c:Promise.all([c,d(a).catch(function(w){if(s.signal&&s.signal.aborted)throw w;return[]})]).then(function(w){var S=new Map(w[1].map(function(E){return[E[g],E]})),k=w[0].map(function(E){var D=S.get(E[g]),z=Object.assign({},E);return["name","description"].forEach(function(N){D&&typeof D[N]=="string"&&(z[N]=D[N])}),z}),P=new Set(k.map(function(E){return E[g]}));return w[1].forEach(function(E){P.has(E[g])||k.push(E)}),k});return _.then(function(w){return new Response(JSON.stringify(w),{status:200,headers:{"Content-Type":"application/json; charset=utf-8"}})})}})();})();
/*! Bundled license information:

punycode/punycode.js:
  (*! https://mths.be/punycode v1.4.1 by @mathias *)

jszip/dist/jszip.min.js:
  (*!

  JSZip v3.10.1 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>

  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)
*/

/* END GENERATED RUNTIME COMPAT */
/**
 * Electron Shim for TUbitBlock Web Deployment
 * 
 * This script provides browser-compatible stubs for Electron APIs
 * (ipcRenderer, clipboard, @electron/remote, etc.) so the Webpack-bundled
 * TUbitBlock GUI can run in a standard web browser without modifications
 * to the minified bundle code.
 *
 * It intercepts `require()` calls for 'electron', 'fs', 'path', and
 * '@electron/remote' and provides no-op or web-compatible implementations.
 */

(function () {
    'use strict';

    // ---- Global Error Handlers (MUST be first) ----
    window.onerror = function (msg, url, line, col, error) {
        console.error('[TUbitBlock Web] GLOBAL ERROR:', msg, '\n  URL:', url, '\n  Line:', line, '\n  Col:', col, '\n  Error:', error);
        return false; // Don't suppress the error
    };
    window.addEventListener('unhandledrejection', function (event) {
        console.error('[TUbitBlock Web] UNHANDLED PROMISE REJECTION:', event.reason);
        if (event.reason && event.reason.stack) {
            console.error('[TUbitBlock Web] Stack:', event.reason.stack);
        }
    });
    console.log('[TUbitBlock Web] Global error handlers installed.');

    // ---- React DOM mutation guard ----
    // Browser translation tools and some extensions can wrap or move text nodes
    // rendered by React Intl's FormattedMessage. React then tries to remove the
    // original node and the browser throws NotFoundError, crashing the GUI.
    // Keep the guard narrow: only tolerate stale parent/reference nodes.
    (function installReactDomMutationGuard() {
        if (!window.Node || Node.prototype.__tubitblockDomGuardInstalled) return;

        var originalRemoveChild = Node.prototype.removeChild;
        var originalInsertBefore = Node.prototype.insertBefore;

        Object.defineProperty(Node.prototype, '__tubitblockDomGuardInstalled', {
            value: true,
            configurable: true
        });

        Node.prototype.removeChild = function (child) {
            if (child && child.parentNode !== this) {
                console.warn('[TUbitBlock Web] Ignored stale removeChild target.');
                return child;
            }
            try {
                return originalRemoveChild.call(this, child);
            } catch (error) {
                if (error && error.name === 'NotFoundError') {
                    console.warn('[TUbitBlock Web] Recovered removeChild NotFoundError.');
                    return child;
                }
                throw error;
            }
        };

        Node.prototype.insertBefore = function (newNode, referenceNode) {
            if (referenceNode && referenceNode.parentNode !== this) {
                console.warn('[TUbitBlock Web] Recovered stale insertBefore reference.');
                return this.appendChild(newNode);
            }
            try {
                return originalInsertBefore.call(this, newNode, referenceNode);
            } catch (error) {
                if (error && error.name === 'NotFoundError') {
                    console.warn('[TUbitBlock Web] Recovered insertBefore NotFoundError.');
                    return this.appendChild(newNode);
                }
                throw error;
            }
        };

        console.log('[TUbitBlock Web] React DOM mutation guard installed.');
    })();

    const LOCAL_DRIVER_URL = '/downloads/drivers/CH340.exe';
    const LOCAL_DRIVER_FILENAME = 'CH340.exe';

    function downloadLocalDriverInstaller() {
        var link = document.createElement('a');
        link.href = LOCAL_DRIVER_URL;
        link.download = LOCAL_DRIVER_FILENAME;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        link.remove();
        console.log('[Web] Downloading CH340 driver installer:', LOCAL_DRIVER_URL);
    }

    // ---- Node.js global compatibility ----
    // Many npm packages reference `global` (Node.js global object)
    // In browsers, this must point to `window`
    if (typeof global === 'undefined') {
        window.global = window;
    }
    if (typeof self === 'undefined') {
        window.self = window;
    }

    // ---- ipcRenderer shim ----
    var _ipcListeners = {};
    const ipcRenderer = {
        on: function (channel, listener) {
            console.log('[Web] ipcRenderer.on:', channel);
            (_ipcListeners[channel] = _ipcListeners[channel] || []).push(listener);
            return ipcRenderer;
        },
        once: function (channel, listener) {
            console.log('[Web] ipcRenderer.once:', channel);
            var wrapper = function () {
                ipcRenderer.removeListener(channel, wrapper);
                listener.apply(this, arguments);
            };
            return ipcRenderer.on(channel, wrapper);
        },
        send: function (channel) {
            console.log('[Web] ipcRenderer.send:', channel);
            if (channel === 'installDriver') {
                downloadLocalDriverInstaller();
            }
        },
        sendSync: function (channel) {
            console.log('[Web] ipcRenderer.sendSync:', channel);
            if (channel === 'getTelemetryDidOptIn') return true;
            return null;
        },
        invoke: function (channel) {
            console.log('[Web] ipcRenderer.invoke:', channel);
            if (channel === 'get-initial-project-data') {
                // Return a minimal valid Scratch 3 project JSON to bypass the
                // FETCHING_NEW_DEFAULT → storage.load() path that crashes the SB1 fallback
                return Promise.resolve(JSON.stringify({
                    targets: [{
                        isStage: true,
                        name: 'Stage',
                        variables: {},
                        lists: {},
                        broadcasts: {},
                        blocks: {},
                        comments: {},
                        currentCostume: 0,
                        costumes: [{
                            name: 'backdrop1',
                            dataFormat: 'svg',
                            assetId: 'cd21514d0531fdffb22204e0ec5ed84a',
                            md5ext: 'cd21514d0531fdffb22204e0ec5ed84a.svg',
                            rotationCenterX: 240,
                            rotationCenterY: 180
                        }],
                        sounds: [],
                        volume: 100,
                        layerOrder: 0,
                        tempo: 60,
                        videoTransparency: 50,
                        videoState: 'off',
                        textToSpeechLanguage: null
                    }, {
                        isStage: false,
                        name: 'BitTu',
                        variables: {},
                        lists: {},
                        broadcasts: {},
                        blocks: {},
                        comments: {},
                        currentCostume: 0,
                        costumes: [{
                            name: 'BitTu',
                            bitmapResolution: 2,
                            dataFormat: 'png',
                            assetId: '732e5c641367f9185529fcd5fe13f801',
                            md5ext: '732e5c641367f9185529fcd5fe13f801.png',
                            rotationCenterX: 150,
                            rotationCenterY: 150
                        }],
                        sounds: [],
                        volume: 100,
                        layerOrder: 1,
                        visible: true,
                        x: 0,
                        y: 0,
                        size: 100,
                        direction: 90,
                        draggable: false,
                        rotationStyle: 'all around'
                    }],
                    monitors: [],
                    extensions: [],
                    meta: {
                        semver: '3.0.0',
                        vm: '0.2.0',
                        agent: 'TUbitBlock-Web'
                    }
                }));
            }
            if (channel === 'getTelemetryDidOptIn') return Promise.resolve(true);
            return Promise.resolve(null);
        },
        removeListener: function (channel, listener) {
            var list = _ipcListeners[channel];
            if (list) { var i = list.indexOf(listener); if (i >= 0) list.splice(i, 1); }
            return ipcRenderer;
        },
        removeAllListeners: function (channel) {
            if (channel) { delete _ipcListeners[channel]; } else { _ipcListeners = {}; }
            return ipcRenderer;
        }
    };

    // Fire 'ready-to-show' after a short delay so listeners registered during 
    // module init can receive it (simulates Electron's main process behavior)
    setTimeout(function () {
        var listeners = _ipcListeners['ready-to-show'];
        if (listeners) {
            console.log('[Web] Firing ready-to-show event');
            listeners.slice().forEach(function (fn) { fn({}); });
        }
    }, 100);

    // Preserve the browser implementations before the desktop wrapper replaces
    // navigator.clipboard.readText during application startup.
    var browserClipboard = navigator.clipboard || null;
    var browserClipboardReadText = browserClipboard && typeof browserClipboard.readText === 'function'
        ? browserClipboard.readText.bind(browserClipboard)
        : null;
    var browserClipboardWriteText = browserClipboard && typeof browserClipboard.writeText === 'function'
        ? browserClipboard.writeText.bind(browserClipboard)
        : null;

    // ---- navigator.clipboard polyfill (required for HTTP contexts) ----
    // navigator.clipboard is undefined outside HTTPS/localhost.
    // ScratchDesktopGUIHOC.jsx directly assigns to navigator.clipboard.readText
    // in componentDidMount, crashing the component and causing a blank render.
    if (!navigator.clipboard) {
        Object.defineProperty(navigator, 'clipboard', {
            value: {
                readText: function () { return Promise.resolve(''); },
                writeText: function (text) { return Promise.resolve(undefined); }
            },
            writable: true,
            configurable: true
        });
        console.log('[TUbitBlock Web] navigator.clipboard polyfill installed (HTTP context).');
    }

    // ---- clipboard shim (use browser clipboard API) ----
    const clipboard = {
        readText: function () {
            if (browserClipboardReadText) {
                return browserClipboardReadText();
            }
            return Promise.resolve('');
        },
        writeText: function (text) {
            if (browserClipboardWriteText) {
                return browserClipboardWriteText(text);
            }
            return Promise.resolve(undefined);
        }
    };

    // ---- Electron module shim ----
    const electronModule = {
        ipcRenderer: ipcRenderer,
        clipboard: clipboard,
        shell: {
            openExternal: function (url) {
                // 重導向 wiki.openblock.cc 到 trgreat.com/tu-wiki/
                if (url && /wiki\.openblock\.cc/i.test(url)) {
                    url = 'https://trgreat.com/tu-wiki/';
                }
                if (url && /openblock\.cc/i.test(url)) {
                    url = 'https://trgreat.com/tu-wiki/';
                }
                console.log('[Web] shell.openExternal:', url);
                window.open(url, '_blank');
            }
        },
        remote: null
    };

    // ---- 全域 URL 重導向攔截器 ----
    // 編譯後的 GUI 可能繞過 shell.openExternal，直接用 window.open 或 <a> 標籤
    (function () {
        var URL_REDIRECTS = [
            { pattern: /wiki\.openblock\.cc/i, target: 'https://trgreat.com/tu-wiki/' },
            { pattern: /openblock\.cc/i, target: 'https://trgreat.com/tu-wiki/' }
        ];

        function redirectUrl(url) {
            if (!url) return url;
            for (var i = 0; i < URL_REDIRECTS.length; i++) {
                if (URL_REDIRECTS[i].pattern.test(url)) {
                    console.log('[Web] URL redirect:', url, '→', URL_REDIRECTS[i].target);
                    return URL_REDIRECTS[i].target;
                }
            }
            return url;
        }

        // 攔截 window.open
        var _originalWindowOpen = window.open;
        window.open = function (url, target, features) {
            url = redirectUrl(url);
            return _originalWindowOpen.call(window, url, target, features);
        };

        // 攔截 <a> 標籤點擊事件（捕獲階段）
        document.addEventListener('click', function (e) {
            var el = e.target;
            while (el && el.tagName !== 'A') el = el.parentElement;
            if (el && el.href) {
                var newUrl = redirectUrl(el.href);
                if (newUrl !== el.href) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(newUrl, el.target || '_blank');
                }
            }
        }, true); // 使用捕獲階段確保優先處理

        console.log('[TUbitBlock Web] URL redirect interceptors installed.');
    })();

    // ---- Mini ZIP reader: extract project.json from .tb/.sb3/.ob archives ----
    function extractProjectJSONFromZip(arrayBuffer) {
        return new Promise(function (resolve, reject) {
            var bytes = new Uint8Array(arrayBuffer);
            // Find EOCD signature from end of file
            var eocd = -1;
            for (var i = bytes.length - 22; i >= 0; i--) {
                if (bytes[i]===0x50&&bytes[i+1]===0x4B&&bytes[i+2]===0x05&&bytes[i+3]===0x06) { eocd=i; break; }
            }
            if (eocd === -1) { reject(new Error('Not a ZIP file')); return; }
            var numEntries = bytes[eocd+8]  | (bytes[eocd+9]<<8);
            var cdOffset   = bytes[eocd+16] | (bytes[eocd+17]<<8) | (bytes[eocd+18]<<16) | (bytes[eocd+19]<<24);
            var pos = cdOffset;
            for (var n = 0; n < numEntries; n++) {
                if (bytes[pos]!==0x50||bytes[pos+1]!==0x4B||bytes[pos+2]!==0x01||bytes[pos+3]!==0x02) break;
                var method = bytes[pos+10]|(bytes[pos+11]<<8);
                var compSz = bytes[pos+20]|(bytes[pos+21]<<8)|(bytes[pos+22]<<16)|(bytes[pos+23]<<24);
                var fnLen  = bytes[pos+28]|(bytes[pos+29]<<8);
                var exLen  = bytes[pos+30]|(bytes[pos+31]<<8);
                var cmtLen = bytes[pos+32]|(bytes[pos+33]<<8);
                var lhOff  = bytes[pos+42]|(bytes[pos+43]<<8)|(bytes[pos+44]<<16)|(bytes[pos+45]<<24);
                var fname  = new TextDecoder().decode(bytes.subarray(pos+46, pos+46+fnLen));
                if (fname === 'project.json') {
                    var lhFnLen = bytes[lhOff+26]|(bytes[lhOff+27]<<8);
                    var lhExLen = bytes[lhOff+28]|(bytes[lhOff+29]<<8);
                    var dataOff = lhOff + 30 + lhFnLen + lhExLen;
                    var comp    = bytes.subarray(dataOff, dataOff + compSz);
                    if (method === 0) { resolve(new TextDecoder().decode(comp)); return; }
                    if (method === 8) {
                        var ds = new DecompressionStream('deflate-raw');
                        var wr = ds.writable.getWriter(), rd = ds.readable.getReader(), chunks = [];
                        wr.write(comp); wr.close();
                        (function pump() {
                            rd.read().then(function(r) {
                                if (r.done) {
                                    var total=chunks.reduce(function(a,c){return a+c.length;},0), out=new Uint8Array(total), off=0;
                                    chunks.forEach(function(c){out.set(c,off);off+=c.length;});
                                    resolve(new TextDecoder().decode(out));
                                } else { chunks.push(r.value); pump(); }
                            }).catch(reject);
                        })();
                        return;
                    }
                    reject(new Error('Unsupported ZIP compression method: ' + method)); return;
                }
                pos += 46 + fnLen + exLen + cmtLen;
            }
            reject(new Error('project.json not found in ZIP'));
        });
    }

    // ---- @electron/remote shim ----
    const remoteModule = {
        dialog: {
            showMessageBox: function () { return Promise.resolve({ response: 0 }); },
            showMessageBoxSync: function () { return 0; },
            showOpenDialog: function (options) {
                return new Promise(function (resolve) {
                    var input = document.createElement('input');
                    input.type = 'file';
                    // 不設定 accept：macOS 對未登錄副檔名（.tb）會過濾導致無法選擇；
                    // 內容驗證（ZIP magic bytes）已在後面進行，不需要靠 accept 篩選
                    input.style.display = 'none';
                    document.body.appendChild(input);
                    var handled = false;
                    input.addEventListener('change', function () {
                        if (handled) return; handled = true;
                        if (input.parentNode) document.body.removeChild(input);
                        var file = input.files && input.files[0];
                        if (!file) { resolve({ canceled: true, filePaths: [] }); return; }
                        var reader = new FileReader();
                        reader.onload = function (e) {
                            var buf = e.target.result;
                            var header = new Uint8Array(buf, 0, Math.min(4, buf.byteLength));
                            if (header[0]===0x50 && header[1]===0x4B) {
                                // Keep the archive, including imported costumes and sounds.
                                window._pendingProjectJSON = new Uint8Array(buf);
                                resolve({ canceled: false, filePaths: ['/pending-project.tb'] });
                            } else {
                                // 純 JSON 格式
                                window._pendingProjectJSON = new TextDecoder().decode(buf);
                                resolve({ canceled: false, filePaths: ['/pending-project.tb'] });
                            }
                        };
                        reader.onerror = function () { resolve({ canceled: true, filePaths: [] }); };
                        reader.readAsArrayBuffer(file);
                    });
                    // 偵測使用者取消（焦點回到視窗但未選擇檔案）
                    window.addEventListener('focus', function onFocus() {
                        window.removeEventListener('focus', onFocus);
                        setTimeout(function () {
                            if (!handled) {
                                handled = true;
                                if (input.parentNode) document.body.removeChild(input);
                                resolve({ canceled: true, filePaths: [] });
                            }
                        }, 300);
                    });
                    input.click();
                });
            },
            showSaveDialog: function () { return Promise.resolve({ canceled: true }); }
        },
        getCurrentWindow: function () {
            return {
                setTitle: function () { },
                close: function () { },
                isMaximized: function () { return false; },
                minimize: function () { },
                maximize: function () { },
                unmaximize: function () { },
                on: function () { },
                removeListener: function () { }
            };
        },
        app: {
            getPath: function (name) { return '/tmp/' + name; },
            getVersion: function () { return '2.6.3-web'; }
        }
    };

    // ---- fs shim (minimal) ----
    const fsModule = {
        readFile: function (path, cb) {
            // 回傳使用者選擇的待載入專案 JSON
            if (path === '/pending-project.tb' && window._pendingProjectJSON) {
                var _json = window._pendingProjectJSON;
                window._pendingProjectJSON = null;
                if (cb) setTimeout(function () { cb(null, _json); }, 0);
                return;
            }
            // Attempt to fetch the file from the web server instead
            fetch(path.replace(/^.*\/static\//, 'static/'))
                .then(function (res) { return res.arrayBuffer(); })
                .then(function (buf) { cb(null, Buffer.from(buf)); })
                .catch(function (err) { cb(err); });
        },
        readFileSync: function () { return ''; },
        writeFile: function (path, data, cb) { if (cb) cb(null); },
        writeFileSync: function () { },
        existsSync: function () { return false; },
        mkdirSync: function () { },
        readdirSync: function () { return []; },
        statSync: function () { return { isDirectory: function () { return false; } }; }
    };

    // ---- path shim (minimal) ----
    const pathModule = {
        resolve: function () {
            var args = Array.prototype.slice.call(arguments);
            return args.join('/').replace(/\/+/g, '/');
        },
        join: function () {
            var args = Array.prototype.slice.call(arguments);
            return args.join('/').replace(/\/+/g, '/');
        },
        basename: function (p) {
            if (!p) return '';
            var parts = p.replace(/\\/g, '/').split('/');
            return parts[parts.length - 1];
        },
        dirname: function (p) {
            if (!p) return '.';
            var parts = p.replace(/\\/g, '/').split('/');
            parts.pop();
            return parts.join('/') || '.';
        },
        extname: function (p) {
            if (!p) return '';
            var dot = p.lastIndexOf('.');
            return dot > 0 ? p.substring(dot) : '';
        },
        sep: '/',
        delimiter: ':'
    };

    // ---- process shim ----
    // Build a process-like EventEmitter so @electron/remote can call process.on()
    var _processEvents = {};
    var _processShimMethods = {
        on: function (event, fn) { (_processEvents[event] = _processEvents[event] || []).push(fn); return window.process; },
        off: function (event, fn) { var list = _processEvents[event]; if (list) { var i = list.indexOf(fn); if (i >= 0) list.splice(i, 1); } return window.process; },
        once: function (event, fn) { var wrapper = function () { window.process.off(event, wrapper); fn.apply(this, arguments); }; return window.process.on(event, wrapper); },
        emit: function (event) { var list = _processEvents[event]; if (list) { var args = [].slice.call(arguments, 1); list.slice().forEach(function (fn) { fn.apply(null, args); }); } return false; },
        removeListener: function (event, fn) { return window.process.off(event, fn); },
        removeAllListeners: function (event) { if (event) { delete _processEvents[event]; } else { _processEvents = {}; } return window.process; },
        listeners: function (event) { return (_processEvents[event] || []).slice(); },
        listenerCount: function (event) { return (_processEvents[event] || []).length; },
        exit: function () { console.warn('[Web] process.exit() called - ignoring in browser'); },
        kill: function () { console.warn('[Web] process.kill() called - ignoring in browser'); },
        argv: ['browser'],
        pid: 1,
        ppid: 0,
        title: 'browser',
        arch: 'wasm',
        stdout: { write: function (s) { console.log(s); }, isTTY: false },
        stderr: { write: function (s) { console.error(s); }, isTTY: false }
    };
    if (typeof window.process === 'undefined') {
        window.process = {
            env: { NODE_ENV: 'production' },
            platform: 'browser',
            type: 'renderer',
            resourcesPath: '.',
            contextId: 'tubitblock-web-context',
            versions: { node: '0.0.0', electron: '25.0.0' },
            cwd: function () { return '/'; },
            nextTick: function (fn) { setTimeout(fn, 0); }
        };
    } else {
        if (!window.process.env) window.process.env = {};
        window.process.env.NODE_ENV = 'production';
        if (!window.process.resourcesPath) window.process.resourcesPath = '.';
        if (!window.process.contextId) window.process.contextId = 'tubitblock-web-context';
        if (!window.process.type) window.process.type = 'renderer';
        if (!window.process.versions) window.process.versions = {};
        if (!window.process.versions.electron) window.process.versions.electron = '25.0.0';
    }
    // Merge EventEmitter methods and extra properties into process
    for (var _pk in _processShimMethods) {
        if (!window.process[_pk]) {
            window.process[_pk] = _processShimMethods[_pk];
        }
    }

    // NOTE: Full Buffer shim is defined below (BufferShim). The minimal shim
    // that was here has been removed to avoid conflicts.

    // ---- EventEmitter shim (events module) ----
    function EventEmitter() {
        this._events = {};
        this._maxListeners = 10;
    }
    EventEmitter.prototype.on = function (type, listener) {
        if (!this._events[type]) this._events[type] = [];
        this._events[type].push(listener);
        return this;
    };
    EventEmitter.prototype.addListener = EventEmitter.prototype.on;
    EventEmitter.prototype.once = function (type, listener) {
        var self = this;
        function wrapped() {
            self.removeListener(type, wrapped);
            listener.apply(this, arguments);
        }
        wrapped.listener = listener;
        this.on(type, wrapped);
        return this;
    };
    EventEmitter.prototype.removeListener = function (type, listener) {
        if (this._events[type]) {
            this._events[type] = this._events[type].filter(function (l) {
                return l !== listener && l.listener !== listener;
            });
        }
        return this;
    };
    EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
    EventEmitter.prototype.removeAllListeners = function (type) {
        if (type) { delete this._events[type]; }
        else { this._events = {}; }
        return this;
    };
    EventEmitter.prototype.emit = function (type) {
        if (!this._events[type]) return false;
        var args = Array.prototype.slice.call(arguments, 1);
        var listeners = this._events[type].slice();
        for (var i = 0; i < listeners.length; i++) {
            listeners[i].apply(this, args);
        }
        return true;
    };
    EventEmitter.prototype.listeners = function (type) {
        return this._events[type] ? this._events[type].slice() : [];
    };
    EventEmitter.prototype.listenerCount = function (type) {
        return this._events[type] ? this._events[type].length : 0;
    };
    EventEmitter.prototype.setMaxListeners = function (n) {
        this._maxListeners = n;
        return this;
    };
    EventEmitter.prototype.getMaxListeners = function () {
        return this._maxListeners;
    };
    EventEmitter.prototype.prependListener = function (type, listener) {
        if (!this._events[type]) this._events[type] = [];
        this._events[type].unshift(listener);
        return this;
    };
    EventEmitter.prototype.eventNames = function () {
        return Object.keys(this._events);
    };
    EventEmitter.listenerCount = function (emitter, type) {
        return emitter.listenerCount(type);
    };
    EventEmitter.EventEmitter = EventEmitter;
    EventEmitter.defaultMaxListeners = 10;

    var eventsModule = EventEmitter;

    // ---- Buffer shim (full) ----
    var bufferModule;
    if (typeof window.Buffer !== 'undefined' && window.Buffer.alloc) {
        // If a real Buffer is available (e.g. via polyfill), use it
        bufferModule = { Buffer: window.Buffer };
    } else {
        // Provide a minimal Buffer implementation
        function BufferShim(arg, encodingOrOffset, length) {
            if (typeof arg === 'number') {
                return new Uint8Array(arg);
            }
            if (typeof arg === 'string') {
                // Handle encoding parameter (e.g., new Buffer(str, 'base64'))
                if (encodingOrOffset === 'base64') {
                    var binaryStr = atob(arg);
                    var bytes = new Uint8Array(binaryStr.length);
                    for (var k = 0; k < binaryStr.length; k++) bytes[k] = binaryStr.charCodeAt(k);
                    return bytes;
                }
                if (encodingOrOffset === 'hex') {
                    var hexBytes = new Uint8Array(arg.length / 2);
                    for (var h = 0; h < arg.length; h += 2) hexBytes[h / 2] = parseInt(arg.substr(h, 2), 16);
                    return hexBytes;
                }
                var encoder = new TextEncoder();
                return encoder.encode(arg);
            }
            if (arg instanceof ArrayBuffer) {
                return new Uint8Array(arg);
            }
            if (ArrayBuffer.isView(arg)) {
                return new Uint8Array(arg.buffer, arg.byteOffset, arg.byteLength);
            }
            if (Array.isArray(arg)) {
                return new Uint8Array(arg);
            }
            return new Uint8Array(0);
        }
        BufferShim.from = function (data, encoding) {
            if (typeof data === 'string') {
                if (encoding === 'base64') {
                    // Decode base64 string to Uint8Array
                    var binaryStr = atob(data);
                    var bytes = new Uint8Array(binaryStr.length);
                    for (var i = 0; i < binaryStr.length; i++) {
                        bytes[i] = binaryStr.charCodeAt(i);
                    }
                    return bytes;
                }
                if (encoding === 'hex') {
                    var hexBytes = new Uint8Array(data.length / 2);
                    for (var j = 0; j < data.length; j += 2) {
                        hexBytes[j / 2] = parseInt(data.substr(j, 2), 16);
                    }
                    return hexBytes;
                }
                // Default: utf-8
                var encoder = new TextEncoder();
                return encoder.encode(data);
            }
            if (data instanceof ArrayBuffer) {
                return new Uint8Array(data);
            }
            if (ArrayBuffer.isView(data)) {
                return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
            }
            if (Array.isArray(data)) {
                return new Uint8Array(data);
            }
            return new Uint8Array(0);
        };
        BufferShim.alloc = function (size, fill) {
            var buf = new Uint8Array(size);
            if (fill !== undefined) buf.fill(fill);
            return buf;
        };
        BufferShim.allocUnsafe = function (size) {
            return new Uint8Array(size);
        };
        BufferShim.isBuffer = function (obj) {
            return obj instanceof Uint8Array;
        };
        BufferShim.concat = function (list, totalLength) {
            if (!totalLength) {
                totalLength = 0;
                for (var i = 0; i < list.length; i++) totalLength += list[i].length;
            }
            var result = new Uint8Array(totalLength);
            var offset = 0;
            for (var j = 0; j < list.length; j++) {
                result.set(list[j], offset);
                offset += list[j].length;
            }
            return result;
        };
        BufferShim.byteLength = function (string) {
            return new TextEncoder().encode(string).length;
        };
        BufferShim.isEncoding = function () { return true; };

        window.Buffer = BufferShim;
        bufferModule = { Buffer: BufferShim };
    }

    // ---- Add Buffer-compatible methods to Uint8Array if missing ----
    // UnicodeTrie and other Node.js modules call readUInt32LE, readUInt32BE, etc.
    if (!Uint8Array.prototype.readUInt32LE) {
        Uint8Array.prototype.readUInt32LE = function (offset) {
            offset = offset || 0;
            return this[offset] | (this[offset + 1] << 8) | (this[offset + 2] << 16) | (this[offset + 3] << 24) >>> 0;
        };
    }
    if (!Uint8Array.prototype.readUInt32BE) {
        Uint8Array.prototype.readUInt32BE = function (offset) {
            offset = offset || 0;
            return ((this[offset] << 24) | (this[offset + 1] << 16) | (this[offset + 2] << 8) | this[offset + 3]) >>> 0;
        };
    }
    if (!Uint8Array.prototype.readUInt16LE) {
        Uint8Array.prototype.readUInt16LE = function (offset) {
            offset = offset || 0;
            return this[offset] | (this[offset + 1] << 8);
        };
    }
    if (!Uint8Array.prototype.readUInt16BE) {
        Uint8Array.prototype.readUInt16BE = function (offset) {
            offset = offset || 0;
            return (this[offset] << 8) | this[offset + 1];
        };
    }
    if (!Uint8Array.prototype.readUInt8) {
        Uint8Array.prototype.readUInt8 = function (offset) {
            return this[offset || 0];
        };
    }
    if (!Uint8Array.prototype.readInt32LE) {
        Uint8Array.prototype.readInt32LE = function (offset) {
            offset = offset || 0;
            return this[offset] | (this[offset + 1] << 8) | (this[offset + 2] << 16) | (this[offset + 3] << 24);
        };
    }
    if (!Uint8Array.prototype.readInt32BE) {
        Uint8Array.prototype.readInt32BE = function (offset) {
            offset = offset || 0;
            return (this[offset] << 24) | (this[offset + 1] << 16) | (this[offset + 2] << 8) | this[offset + 3];
        };
    }
    if (!Uint8Array.prototype.readFloatLE) {
        Uint8Array.prototype.readFloatLE = function (offset) {
            var view = new DataView(this.buffer, this.byteOffset, this.byteLength);
            return view.getFloat32(offset || 0, true);
        };
    }
    if (!Uint8Array.prototype.readDoubleBE) {
        Uint8Array.prototype.readDoubleBE = function (offset) {
            var view = new DataView(this.buffer, this.byteOffset, this.byteLength);
            return view.getFloat64(offset || 0, false);
        };
    }
    if (!Uint8Array.prototype.writeUInt32LE) {
        Uint8Array.prototype.writeUInt32LE = function (value, offset) {
            offset = offset || 0;
            this[offset] = value & 0xFF;
            this[offset + 1] = (value >> 8) & 0xFF;
            this[offset + 2] = (value >> 16) & 0xFF;
            this[offset + 3] = (value >> 24) & 0xFF;
        };
    }
    if (!Uint8Array.prototype.writeUInt32BE) {
        Uint8Array.prototype.writeUInt32BE = function (value, offset) {
            offset = offset || 0;
            this[offset] = (value >> 24) & 0xFF;
            this[offset + 1] = (value >> 16) & 0xFF;
            this[offset + 2] = (value >> 8) & 0xFF;
            this[offset + 3] = value & 0xFF;
        };
    }
    // toString compatible with Node.js Buffer
    var _origUint8ToString = Uint8Array.prototype.toString;
    Uint8Array.prototype.toString = function (encoding) {
        if (encoding === 'utf8' || encoding === 'utf-8') {
            return new TextDecoder().decode(this);
        }
        if (encoding === 'hex') {
            var hex = '';
            for (var i = 0; i < this.length; i++) hex += ('0' + this[i].toString(16)).slice(-2);
            return hex;
        }
        if (encoding === 'base64') {
            var binary = '';
            for (var j = 0; j < this.length; j++) binary += String.fromCharCode(this[j]);
            return btoa(binary);
        }
        return _origUint8ToString.call(this);
    };
    // copy method
    if (!Uint8Array.prototype.copy) {
        Uint8Array.prototype.copy = function (target, targetStart, sourceStart, sourceEnd) {
            targetStart = targetStart || 0;
            sourceStart = sourceStart || 0;
            sourceEnd = sourceEnd || this.length;
            for (var i = sourceStart; i < sourceEnd; i++) {
                target[targetStart++] = this[i];
            }
        };
    }
    // equals method
    if (!Uint8Array.prototype.equals) {
        Uint8Array.prototype.equals = function (other) {
            if (this.length !== other.length) return false;
            for (var i = 0; i < this.length; i++) { if (this[i] !== other[i]) return false; }
            return true;
        };
    }

    // ---- Override require() for Electron modules ----
    var _originalRequire = typeof window.require === 'function' ? window.require : null;

    window.require = function (moduleName) {
        switch (moduleName) {
            case 'electron':
                return electronModule;
            case '@electron/remote':
            case '@electron/remote/renderer':
            case '@electron/remote/renderer/index.js':
                return remoteModule;
            case 'fs':
                return fsModule;
            case 'path':
                return pathModule;
            case 'events':
                return eventsModule;
            case 'buffer':
                return bufferModule;
            case 'util':
                return {
                    inherits: function (ctor, superCtor) {
                        ctor.super_ = superCtor;
                        ctor.prototype = Object.create(superCtor.prototype, {
                            constructor: { value: ctor, enumerable: false, writable: true, configurable: true }
                        });
                    },
                    deprecate: function (fn) { return fn; },
                    isArray: Array.isArray,
                    isBuffer: function (obj) { return obj instanceof Uint8Array; },
                    isFunction: function (obj) { return typeof obj === 'function'; },
                    isString: function (obj) { return typeof obj === 'string'; },
                    isNumber: function (obj) { return typeof obj === 'number'; },
                    isObject: function (obj) { return typeof obj === 'object' && obj !== null; },
                    isUndefined: function (obj) { return obj === undefined; },
                    isNull: function (obj) { return obj === null; },
                    isNullOrUndefined: function (obj) { return obj == null; },
                    format: function () {
                        var args = Array.prototype.slice.call(arguments);
                        if (!args.length) return '';
                        var str = String(args[0]);
                        for (var i = 1; i < args.length; i++) str = str.replace(/%[sdj%]/, String(args[i]));
                        return str;
                    }
                };
            case 'stream':
            case 'readable-stream':
                // A minimal stream shim based on EventEmitter
                function Stream() { EventEmitter.call(this); }
                Stream.prototype = Object.create(EventEmitter.prototype);
                Stream.prototype.constructor = Stream;
                Stream.prototype.pipe = function (dest) { return dest; };
                Stream.Stream = Stream;
                Stream.Readable = Stream;
                Stream.Writable = Stream;
                Stream.Duplex = Stream;
                Stream.Transform = Stream;
                Stream.PassThrough = Stream;
                return Stream;
            case 'source-map-support/source-map-support.js':
            case 'source-map-support':
                return { install: function () { } };
            case 'net':
            case 'tls':
            case 'http':
            case 'https':
            case 'child_process':
            case 'os':
            case 'crypto':
                return (function () {
                    // --- Minimal MD5 implementation for crypto.createHash ---
                    function md5Bytes(input) {
                        var bytes;
                        if (typeof input === 'string') { bytes = new TextEncoder().encode(input); }
                        else if (input instanceof Uint8Array) { bytes = input; }
                        else if (ArrayBuffer.isView(input)) { bytes = new Uint8Array(input.buffer, input.byteOffset, input.byteLength); }
                        else { bytes = new Uint8Array(0); }
                        function safeAdd(x, y) { var lsw = (x & 0xFFFF) + (y & 0xFFFF); return ((x >> 16) + (y >> 16) + (lsw >> 16)) << 16 | lsw & 0xFFFF; }
                        function bitRot(n, c) { return (n << c) | (n >>> (32 - c)); }
                        function cmn(q, a, b, x, s, t) { return safeAdd(bitRot(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b); }
                        function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
                        function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
                        function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
                        function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
                        function core(x, len) {
                            x[len >> 5] |= 0x80 << (len % 32);
                            x[(((len + 64) >>> 9) << 4) + 14] = len;
                            var a = 1732584193, b = -271733879, c = -1732584194, d = 271733878;
                            for (var i = 0; i < x.length; i += 16) {
                                var oa = a, ob = b, oc = c, od = d;
                                a = ff(a, b, c, d, x[i], 7, -680876936); d = ff(d, a, b, c, x[i + 1], 12, -389564586); c = ff(c, d, a, b, x[i + 2], 17, 606105819); b = ff(b, c, d, a, x[i + 3], 22, -1044525330);
                                a = ff(a, b, c, d, x[i + 4], 7, -176418897); d = ff(d, a, b, c, x[i + 5], 12, 1200080426); c = ff(c, d, a, b, x[i + 6], 17, -1473231341); b = ff(b, c, d, a, x[i + 7], 22, -45705983);
                                a = ff(a, b, c, d, x[i + 8], 7, 1770035416); d = ff(d, a, b, c, x[i + 9], 12, -1958414417); c = ff(c, d, a, b, x[i + 10], 17, -42063); b = ff(b, c, d, a, x[i + 11], 22, -1990404162);
                                a = ff(a, b, c, d, x[i + 12], 7, 1804603682); d = ff(d, a, b, c, x[i + 13], 12, -40341101); c = ff(c, d, a, b, x[i + 14], 17, -1502002290); b = ff(b, c, d, a, x[i + 15], 22, 1236535329);
                                a = gg(a, b, c, d, x[i + 1], 5, -165796510); d = gg(d, a, b, c, x[i + 6], 9, -1069501632); c = gg(c, d, a, b, x[i + 11], 14, 643717713); b = gg(b, c, d, a, x[i], 20, -373897302);
                                a = gg(a, b, c, d, x[i + 5], 5, -701558691); d = gg(d, a, b, c, x[i + 10], 9, 38016083); c = gg(c, d, a, b, x[i + 15], 14, -660478335); b = gg(b, c, d, a, x[i + 4], 20, -405537848);
                                a = gg(a, b, c, d, x[i + 9], 5, 568446438); d = gg(d, a, b, c, x[i + 14], 9, -1019803690); c = gg(c, d, a, b, x[i + 3], 14, -187363961); b = gg(b, c, d, a, x[i + 8], 20, 1163531501);
                                a = gg(a, b, c, d, x[i + 13], 5, -1444681467); d = gg(d, a, b, c, x[i + 2], 9, -51403784); c = gg(c, d, a, b, x[i + 7], 14, 1735328473); b = gg(b, c, d, a, x[i + 12], 20, -1926607734);
                                a = hh(a, b, c, d, x[i + 5], 4, -378558); d = hh(d, a, b, c, x[i + 8], 11, -2022574463); c = hh(c, d, a, b, x[i + 11], 16, 1839030562); b = hh(b, c, d, a, x[i + 14], 23, -35309556);
                                a = hh(a, b, c, d, x[i + 1], 4, -1530992060); d = hh(d, a, b, c, x[i + 4], 11, 1272893353); c = hh(c, d, a, b, x[i + 7], 16, -155497632); b = hh(b, c, d, a, x[i + 10], 23, -1094730640);
                                a = hh(a, b, c, d, x[i + 13], 4, 681279174); d = hh(d, a, b, c, x[i], 11, -358537222); c = hh(c, d, a, b, x[i + 3], 16, -722521979); b = hh(b, c, d, a, x[i + 6], 23, 76029189);
                                a = hh(a, b, c, d, x[i + 9], 4, -640364487); d = hh(d, a, b, c, x[i + 12], 11, -421815835); c = hh(c, d, a, b, x[i + 15], 16, 530742520); b = hh(b, c, d, a, x[i + 2], 23, -995338651);
                                a = ii(a, b, c, d, x[i], 6, -198630844); d = ii(d, a, b, c, x[i + 7], 10, 1126891415); c = ii(c, d, a, b, x[i + 14], 15, -1416354905); b = ii(b, c, d, a, x[i + 5], 21, -57434055);
                                a = ii(a, b, c, d, x[i + 12], 6, 1700485571); d = ii(d, a, b, c, x[i + 3], 10, -1894986606); c = ii(c, d, a, b, x[i + 10], 15, -1051523); b = ii(b, c, d, a, x[i + 1], 21, -2054922799);
                                a = ii(a, b, c, d, x[i + 8], 6, 1873313359); d = ii(d, a, b, c, x[i + 15], 10, -30611744); c = ii(c, d, a, b, x[i + 6], 15, -1560198380); b = ii(b, c, d, a, x[i + 13], 21, 1309151649);
                                a = ii(a, b, c, d, x[i + 4], 6, -145523070); d = ii(d, a, b, c, x[i + 11], 10, -1120210379); c = ii(c, d, a, b, x[i + 2], 15, 718787259); b = ii(b, c, d, a, x[i + 9], 21, -343485551);
                                a = safeAdd(a, oa); b = safeAdd(b, ob); c = safeAdd(c, oc); d = safeAdd(d, od);
                            }
                            return [a, b, c, d];
                        }
                        var bin = [];
                        for (var i = 0; i < bytes.length * 8; i += 8) bin[i >> 5] |= (bytes[i / 8] & 0xFF) << (i % 32);
                        var hash = core(bin, bytes.length * 8);
                        var result = new Uint8Array(16);
                        for (var j = 0; j < 16; j++) result[j] = (hash[j >> 2] >>> ((j % 4) * 8)) & 0xFF;
                        return result;
                    }
                    function toHex(arr) { var h = ''; for (var i = 0; i < arr.length; i++) h += ('0' + arr[i].toString(16)).slice(-2); return h; }
                    return {
                        createHash: function () {
                            var chunks = [];
                            return {
                                update: function (data) {
                                    if (typeof data === 'string') chunks.push(new TextEncoder().encode(data));
                                    else if (data instanceof Uint8Array) chunks.push(data);
                                    else if (ArrayBuffer.isView(data)) chunks.push(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
                                    return this;
                                },
                                digest: function (encoding) {
                                    var totalLen = 0;
                                    for (var i = 0; i < chunks.length; i++) totalLen += chunks[i].length;
                                    var combined = new Uint8Array(totalLen);
                                    var offset = 0;
                                    for (var j = 0; j < chunks.length; j++) { combined.set(chunks[j], offset); offset += chunks[j].length; }
                                    var hash = md5Bytes(combined);
                                    if (encoding === 'hex') return toHex(hash);
                                    return hash;
                                }
                            };
                        },
                        randomBytes: function (size) { var b = new Uint8Array(size); window.crypto.getRandomValues(b); return b; },
                        createHmac: function () { return { update: function () { return this; }, digest: function () { return ''; } }; }
                    };
                })();
            case 'url':
                return window.TubitBlockNodeURL;
            case 'zlib':
            case 'dgram':
            case 'dns':
            case 'querystring':
            case 'string_decoder':
                console.log('[Web] Returning empty stub for Node.js core module:', moduleName);
                return {};
            case 'openblock-link':
            case 'tubitblock-link':
                // The compiled GUI does require('openblock-link') to get the Link class
                // that creates a WebSocket connection to the local link server.
                // We provide a browser-compatible shim here.
                console.log('[Web] Providing openblock-link shim for:', moduleName);
                return (function () {
                    var Emitter = window.require('events');

                    function LinkShim() {
                        Emitter.call(this);
                        this._ws = null;
                        this._port = 20111;
                        this._host = '127.0.0.1';
                    }
                    LinkShim.prototype = Object.create(Emitter.prototype);
                    LinkShim.prototype.constructor = LinkShim;

                    LinkShim.prototype.listen = function (port, host) {
                        // In web mode, we don't start the server — we connect TO it
                        this._port = port || this._port;
                        this._host = host || this._host;
                        console.log('[Web] Link shim: server should be at ws://' + this._host + ':' + this._port);
                        var self = this;
                        setTimeout(function () { self.emit('ready'); }, 100);
                    };

                    return LinkShim;
                })();
            case 'openblock-resource':
            case 'tubitblock-resource':
                // The compiled GUI does require('openblock-resource') for the resource server.
                // In web mode, resources are served by the static HTTP server, so this is a no-op.
                console.log('[Web] Providing openblock-resource shim (no-op) for:', moduleName);
                return (function () {
                    var Emitter = window.require('events');

                    function ResourceShim() {
                        Emitter.call(this);
                    }
                    ResourceShim.prototype = Object.create(Emitter.prototype);
                    ResourceShim.prototype.constructor = ResourceShim;

                    ResourceShim.prototype.listen = function () {
                        var self = this;
                        setTimeout(function () { self.emit('ready'); }, 100);
                    };

                    return ResourceShim;
                })();
            default:
                if (_originalRequire) {
                    try { return _originalRequire(moduleName); }
                    catch (e) {
                        console.warn('[Web] require() fallback failed for:', moduleName);
                        return {};
                    }
                }
                console.warn('[Web] No shim for require("' + moduleName + '")');
                return {};
        }
    };

    // ---- Also handle module.exports pattern used by webpack ----
    if (typeof window.module === 'undefined') {
        window.module = { exports: {} };
    }

    console.log('[TUbitBlock Web] Electron shim loaded successfully.');

    // ---- Monkey-patch webpackJsonp to catch SB1 converter FixedAsciiString assertion ----
    // The scratch-sb1-converter (module 3197) throws "Non-ascii character in FixedAsciiString"
    // when given non-SB1 data. This is used as a fallback parser in module 650, but the error
    // can propagate to the React error boundary and crash the entire GUI. We patch the
    // original push method to wrap module 3197's SB1File constructor in a try-catch.
    if (window.webpackJsonp && Array.isArray(window.webpackJsonp)) {
        var _origPush = window.webpackJsonp.push.bind(window.webpackJsonp);
        window.webpackJsonp.push = function (chunk) {
            if (Array.isArray(chunk) && chunk[1]) {
                var origMod3197 = chunk[1][3197];
                if (origMod3197) {
                    chunk[1][3197] = function (module, exports, __webpack_require__) {
                        origMod3197.call(this, module, exports, __webpack_require__);
                        // Wrap SB1File if exported
                        if (module.exports && module.exports.SB1File) {
                            var OrigSB1File = module.exports.SB1File;
                            module.exports.SB1File = function SafeSB1File(input) {
                                try {
                                    return new OrigSB1File(input);
                                } catch (e) {
                                    console.warn('[Web] SB1File parsing skipped (not an SB1 project):', e.message);
                                    throw e; // Re-throw so the caller's catch block handles it
                                }
                            };
                        }
                    };
                }
            }
            return _origPush(chunk);
        };
    }

    // ---- Fetch Interceptor: Redirect TUbitBlock Resource Server (127.0.0.1:20112) ----
    // The TUbitBlock GUI fetches device lists, extension data, and assets from a local
    // resource server at http://127.0.0.1:20112/. In the web deployment, we intercept
    // these requests and serve them from the static ../external-resources/ directory.
    (function () {
        var _originalFetch = window.fetch;
        var RESOURCE_SERVER_RE = /^https?:\/\/127\.0\.0\.1:20112\//;
        var BASE_URL = './external-resources/';

        window.fetch = function (input, init) {
            var url = (typeof input === 'string') ? input : (input && input.url ? input.url : '');

            if (RESOURCE_SERVER_RE.test(url)) {
                // Rewrite the URL: http://127.0.0.1:20112/devices/zh-tw.json → ../external-resources/devices/zh-tw.json
                var relativePath = url.replace(RESOURCE_SERVER_RE, '');
                // Deduplicate: if path already starts with external-resources/, don't add it again
                if (relativePath.indexOf('external-resources/') === 0) {
                    relativePath = relativePath.replace('external-resources/', '');
                }
                var newUrl = BASE_URL + relativePath;
                if (!newUrl.includes('?')) newUrl += '?t=' + Date.now();
                console.log('[Web] Resource Server Redirect:', url, '→', newUrl);

                return _originalFetch.call(window, newUrl, init).then(function (response) {
                    if (!response.ok) {
                        console.warn('[Web] Resource redirect got', response.status, 'for', newUrl);
                        return response;
                    }
                    // For device JSON files, just log for debugging
                    if (newUrl.indexOf('/devices/') >= 0 && newUrl.indexOf('.json') >= 0) {
                        console.log('[Web] Device JSON loaded from:', newUrl);
                    }
                    return response;
                }).catch(function (err) {
                    console.warn('[Web] Resource redirect fetch failed for', newUrl, ':', err.message);
                    // Keep the real failure; an empty list hides missing extensions.
                    throw err;
                });
            }

            // Pass through all non-resource-server requests
            return _originalFetch.apply(window, arguments);
        };
        console.log('[TUbitBlock Web] Resource server fetch interceptor installed.');
    })();


    // ---- XMLHttpRequest Interceptor: Redirect Resource Server URLs ----
    // Some parts of the bundled code may use XMLHttpRequest instead of fetch.
    (function () {
        var _origXHROpen = XMLHttpRequest.prototype.open;
        var RESOURCE_SERVER_RE = /^https?:\/\/127\.0\.0\.1:20112\//;
        var BASE_URL = './external-resources/';

        XMLHttpRequest.prototype.open = function (method, url) {
            if (typeof url === 'string' && RESOURCE_SERVER_RE.test(url)) {
                var newUrl = BASE_URL + url.replace(RESOURCE_SERVER_RE, '');
                if (!newUrl.includes('?')) newUrl += '?t=' + Date.now();
                console.log('[Web] XHR Resource Redirect:', url, '→', newUrl);
                arguments[1] = newUrl;
            }
            return _origXHROpen.apply(this, arguments);
        };
        console.log('[TUbitBlock Web] XHR resource server interceptor installed.');
    })();

    // ---- DOM Element Interceptor ----
    // Rewrites src attributes on <img>, <source>, and <script> elements that point
    // to the local resource server (127.0.0.1:20112). This handles:
    // 1. React rendering <img src="http://127.0.0.1:20112/..."> for device icons
    // 2. loadjs creating <script src="http://127.0.0.1:20112/..."> for extension JS files
    (function () {
        var RESOURCE_SERVER_RE = /^https?:\/\/127\.0\.0\.1:20112\//;
        var BASE_URL = './external-resources/';

        function rewriteUrl(url) {
            if (url && RESOURCE_SERVER_RE.test(url)) {
                var relativePath = url.replace(RESOURCE_SERVER_RE, '');
                // Deduplicate: if path already starts with external-resources/, don't add it again
                if (relativePath.indexOf('external-resources/') === 0) {
                    relativePath = relativePath.replace('external-resources/', '');
                }
                var finalUrl = BASE_URL + relativePath;
                if (!finalUrl.includes('?')) finalUrl += '?t=' + Date.now();
                return finalUrl;
            }
            return null;
        }

        function rewriteSrc(el) {
            var src = el.getAttribute('src');

            // --- Intercept OpenBlock Logo ---
            if (src && src.includes('82bfb019b31f069af40d1a18b7cbfb24.svg')) {
                // Full-width text banner logo
                var newLogoSrc = './static/assets/logo.png?t=' + Date.now();
                el.setAttribute('src', newLogoSrc);
                el.style.height = '75%';
                el.style.objectFit = 'contain';
                console.log('[Web] Logo rewritten:', src, '→', newLogoSrc);
                return;
            }
            if (src && src.includes('575072545bff0feef2b50c8ca78ccf19.svg')) {
                // Small icon shown when window is narrow — use TuBit cube icon
                var newIconSrc = './static/assets/logo-icon.png?t=' + Date.now();
                el.setAttribute('src', newIconSrc);
                el.style.height = '100%';
                el.style.objectFit = 'contain';
                console.log('[Web] Logo-small rewritten:', src, '→', newIconSrc);
                return;
            }

            // --- Normal Resource Server Rewrite ---
            var newSrc = rewriteUrl(src);
            if (newSrc) {
                el.setAttribute('src', newSrc);
                console.log('[Web] Element src rewrite:', src, '→', newSrc);
            }
        }

        // ---- Script src setter override ----
        // loadjs sets script.src = 'http://127.0.0.1:20112/...' which triggers immediate loading.
        // We intercept this via the src property setter.
        var scriptSrcDescriptor = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
        if (scriptSrcDescriptor && scriptSrcDescriptor.set) {
            Object.defineProperty(HTMLScriptElement.prototype, 'src', {
                get: scriptSrcDescriptor.get,
                set: function (value) {
                    var newValue = rewriteUrl(value);
                    if (newValue) {
                        console.log('[Web] Script src rewrite:', value, '→', newValue);
                        scriptSrcDescriptor.set.call(this, newValue);
                    } else {
                        scriptSrcDescriptor.set.call(this, value);
                    }
                },
                configurable: true,
                enumerable: true
            });
            console.log('[TUbitBlock Web] Script src interceptor installed.');
        }

        // ---- MutationObserver for img/source elements ----
        function scanAllImages() {
            var imgs = document.querySelectorAll('img[src], source[src]');
            for (var i = 0; i < imgs.length; i++) {
                rewriteSrc(imgs[i]);
            }
        }

        var observer = new MutationObserver(function (mutations) {
            for (var i = 0; i < mutations.length; i++) {
                var mutation = mutations[i];
                if (mutation.addedNodes) {
                    for (var j = 0; j < mutation.addedNodes.length; j++) {
                        var node = mutation.addedNodes[j];
                        if (node.nodeType === 1) {
                            if ((node.tagName === 'IMG' || node.tagName === 'SOURCE') && node.getAttribute('src')) {
                                rewriteSrc(node);
                            }
                            var children = node.querySelectorAll ? node.querySelectorAll('img[src], source[src]') : [];
                            for (var k = 0; k < children.length; k++) {
                                rewriteSrc(children[k]);
                            }
                        }
                    }
                }
                if (mutation.type === 'attributes' && mutation.attributeName === 'src') {
                    if (mutation.target.tagName === 'IMG' || mutation.target.tagName === 'SOURCE') {
                        rewriteSrc(mutation.target);
                    }
                }
            }
        });

        function startObserver() {
            observer.observe(document.body || document.documentElement, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['src']
            });
            scanAllImages();
            console.log('[TUbitBlock Web] DOM element interceptor (MutationObserver) installed.');
        }

        if (document.body) {
            startObserver();
        } else {
            document.addEventListener('DOMContentLoaded', startObserver);
        }
    })();

    // ---- VM loadProject patch ----
    // The scratch-parser's SB3 validator (AJV schema) rejects TUbitBlock's
    // default project JSON because it omits some SB3-required fields
    // (monitors, extensions, layerOrder, comments, tempo, videoState, etc.).
    // When validation fails, loadProject falls back to the SB1 parser which
    // crashes with "Non-ascii character in FixedAsciiString" on the JSON string.
    // Recognized JSON/ZIP projects bypass the desktop-specific validator while
    // retaining archive assets. Unknown legacy formats use the original loader.
    (function () {
        console.log('[TUbitBlock Web] Installing VM loadProject patch...');

        // Poll for the VM to become available (created by React)
        var patchInterval = setInterval(function () {
            // Look for the VM in React fiber tree
            var vm = window.vm;
            if (!vm) {
                var allElements = document.querySelectorAll('*');
                for (var i = 0; i < allElements.length; i++) {
                    var el = allElements[i];
                    for (var key in el) {
                        if (key.indexOf('__reactFiber$') === 0 || key.indexOf('__reactInternalInstance$') === 0) {
                            var fiber = el[key];
                            while (fiber) {
                                if (fiber.stateNode && fiber.stateNode.props && fiber.stateNode.props.vm) {
                                    vm = fiber.stateNode.props.vm;
                                    window.vm = vm;
                                    break;
                                }
                                fiber = fiber.return;
                            }
                            if (vm) break;
                        }
                    }
                    if (vm) break;
                }
            }

            if (!vm || !vm.loadProject) return;
            if (vm.loadProject._webProjectLoader) {
                clearInterval(patchInterval);
                return;
            }

            // Patch the prototype so later VM instances receive the same loader.
            var prototype = Object.getPrototypeOf(vm);
            var owner = prototype && prototype.loadProject === vm.loadProject ? prototype : vm;
            var origLoadProject = owner.loadProject;

            owner.loadProject = function (input) {
                var currentVM = this;
                function deserialize(projectJSON, zip) {
                    if (projectJSON && Array.isArray(projectJSON.targets)) {
                        projectJSON.projectVersion = 3;
                    } else if (projectJSON && projectJSON.objName) {
                        projectJSON.projectVersion = 2;
                    } else {
                        return origLoadProject.call(currentVM, input);
                    }
                    // Only decoding/format detection can choose the old loader.
                    // A failed extension must propagate its original error and
                    // must never trigger a second, destructive deserialization.
                    return currentVM.deserializeProject(projectJSON, zip).then(function () {
                        currentVM.runtime.emitProjectLoaded();
                        console.log('[TUbitBlock Web] Project loaded successfully, targets:', currentVM.runtime.targets.length);
                    });
                }

                return Promise.resolve().then(function () {
                    if (input instanceof ArrayBuffer || ArrayBuffer.isView(input)) {
                        var bytes = input instanceof ArrayBuffer ? new Uint8Array(input) :
                            new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
                        if (bytes[0] === 0x50 && bytes[1] === 0x4B) {
                            // Pass the ZIP to the VM as well as project.json, so
                            // project-local images and audio remain available.
                            return window.TubitBlockJSZip.loadAsync(bytes).then(function (zip) {
                                var projectFile = zip.file('project.json');
                                if (!projectFile) throw new Error('project.json not found in ZIP');
                                return projectFile.async('string').then(function (json) {
                                    return deserialize(JSON.parse(json), zip);
                                });
                            });
                        }
                        var text = new TextDecoder().decode(bytes).replace(/^\uFEFF/, '');
                        if (/^\s*\{/.test(text)) return deserialize(JSON.parse(text), null);
                        return origLoadProject.call(currentVM, input);
                    }
                    if (typeof input === 'string') return deserialize(JSON.parse(input.replace(/^\uFEFF/, '')), null);
                    if (input && typeof input === 'object') {
                        // Deserialization shifts deviceExtensions; preserve the
                        // caller's object for repeated loads and language changes.
                        return deserialize(JSON.parse(JSON.stringify(input)), null);
                    }
                    return origLoadProject.call(currentVM, input);
                });
            };

            owner.loadProject._webProjectLoader = true;
            vm._webPatched = true;
            clearInterval(patchInterval);
            console.log('[TUbitBlock Web] VM loadProject patched successfully.');
        }, 500);

        // Keep waiting on slow connections; the desktop bundles can take more
        // than 30 seconds to create their first VM. Stop only after patching.

        // ---- Redux Store Patcher: Prevent crash on dispatch(undefined) ----
        // Some action creators (like onLoadedProject) may return undefined if 
        // the state is unexpected, causing Redux to crash when accessing .type.
        var storeInterval = setInterval(function () {
            var store;
            // Search for store in React fiber tree
            var el = document.getElementById('app') || document.querySelector('.flex-row');
            if (el) {
                var keys = Object.keys(el);
                for (var i = 0; i < keys.length; i++) {
                    var key = keys[i];
                    if (key.indexOf('__reactFiber$') === 0 || key.indexOf('__reactInternalInstance$') === 0) {
                        var fiber = el[key];
                        while (fiber) {
                            if (fiber.memoizedProps && fiber.memoizedProps.store) {
                                store = fiber.memoizedProps.store;
                                break;
                            }
                            if (fiber.stateNode && fiber.stateNode.store) {
                                store = fiber.stateNode.store;
                                break;
                            }
                            fiber = fiber.return;
                        }
                    }
                    if (store) break;
                }
            }

            if (store && store.dispatch && !store._webPatched) {
                var origDispatch = store.dispatch;
                store.dispatch = function (action) {
                    if (!action || typeof action !== 'object' || !action.type) {
                        if (!action) {
                            console.warn('[TUbitBlock Web] Intercepted undefined/null action dispatch');
                        } else {
                            console.warn('[TUbitBlock Web] Intercepted invalid action dispatch (missing type):', action);
                        }
                        return;
                    }
                    return origDispatch.call(store, action);
                };
                store._webPatched = true;
                clearInterval(storeInterval);
                console.log('[TUbitBlock Web] Redux dispatch patched successfully.');
            }
        }, 500);

        setTimeout(function () {
            clearInterval(storeInterval);
        }, 30000);
    })();

    // ---- Runtime Brand Patcher: Replace display text, redirect links, hide elements ----
    // The compiled webpack bundles contain hardcoded strings and links.
    // This section uses MutationObserver to patch them after React renders the DOM.
    (function () {
        // ---- 文字替換規則 (較長/精確的放前面) ----
        var BRAND_MAP = [
            [/OpenBlockDesktop/g, 'TUbitBlockDesktop'],
            [/OpenBlock\.cc/g, 'TUbitBlock'],
            [/OpenBlock專案/g, '未命名專案'],
            [/OpenBlock/g, 'TUbitBlock'],
            [/上傳韌體/g, '燒錄程式'],
            [/編程模式/g, '程式設計模式'],
            [/教程/g, '課程'],
            [/維基/g, '說明']
        ];

        // ---- 超連結重導向規則 ----
        var LINK_REDIRECTS = {
            'https://wiki.openblock.cc': 'https://trgreat.com/tu-wiki/',
            'https://wiki.openblock.cc/': 'https://trgreat.com/tu-wiki/',
            'http://wiki.openblock.cc': 'https://trgreat.com/tu-wiki/',
            'http://wiki.openblock.cc/': 'https://trgreat.com/tu-wiki/'
        };
        var TUTORIAL_URL = 'https://trgreat.com/tubit-%e5%9f%ba%e7%a4%8e%e5%85%a5%e9%96%80%e8%aa%b2%e7%a8%8b/';

        // ---- 要隱藏的選單項目 (依文字內容比對) ----
        var HIDDEN_ITEMS = ['關於', '許可證', '許可証', '许可证', '隱私政策', '隐私政策', '數據政策', '數據設置', '数据设置', 'About', 'License', 'Privacy Policy', 'Data settings'];

        function patchText(text) {
            var result = text;
            for (var i = 0; i < BRAND_MAP.length; i++) {
                result = result.replace(BRAND_MAP[i][0], BRAND_MAP[i][1]);
            }
            return result;
        }

        // ---- Monkey-patch window.open (攔截安裝驅動等原生開啟行為) ----
        (function () {
            var _origWindowOpen = window.open;
            window.open = function (url, target, features) {
                if (typeof url === 'string') {
                    var lowerUrl = url.toLowerCase();
                    // 攔截安裝驅動 (如果 URL 中包含 driver 或 ch34 或 hardware)
                    if (lowerUrl.indexOf('driver') >= 0 || lowerUrl.indexOf('ch34') >= 0 ||
                        lowerUrl.indexOf('hardware') >= 0 || lowerUrl.indexOf('wch-ic.com') >= 0) {
                        downloadLocalDriverInstaller();
                        return null;
                    } else if (lowerUrl.indexOf('wiki.openblock.cc') >= 0 || lowerUrl.indexOf('openblock.cc') >= 0) {
                        url = 'https://trgreat.com/tu-wiki/';
                        console.log('[Web] Intercepted window.open for Wiki:', url);
                    }
                }
                return _origWindowOpen.call(window, url, target, features);
            };
        })();

        // ---- Monkey-patch input.value setter 攔截 React 受控輸入 ----
        (function () {
            var desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
            if (desc && desc.set) {
                var originalSet = desc.set;
                Object.defineProperty(HTMLInputElement.prototype, 'value', {
                    get: desc.get,
                    set: function (val) {
                        if (typeof val === 'string') {
                            val = patchText(val);
                        }
                        return originalSet.call(this, val);
                    },
                    configurable: true,
                    enumerable: true
                });
            }
        })();

        // ---- Monkey-patch 攔截存檔副檔名/上傳副檔名 ----
        (function () {
            function projectDownloadFilename(value) {
                value = value.replace(/\.(ob|sb3)$/i, '.tb');
                // An empty project title produces ".ob" (then ".tb").
                // Browsers strip the leading dot and otherwise suggest "tb".
                if (/\.tb$/i.test(value) && !value.slice(0, -3).trim()) {
                    return '未命名專案.tb';
                }
                return patchText(value);
            }

            // 1. 攔截 a.download = 'xxx.ob'
            var anchorDesc = Object.getOwnPropertyDescriptor(HTMLAnchorElement.prototype, 'download');
            if (anchorDesc && anchorDesc.set) {
                var origAnchorSet = anchorDesc.set;
                Object.defineProperty(HTMLAnchorElement.prototype, 'download', {
                    get: anchorDesc.get,
                    set: function (val) {
                        if (typeof val === 'string') {
                            val = projectDownloadFilename(val);
                        }
                        return origAnchorSet.call(this, val);
                    },
                    configurable: true,
                    enumerable: true
                });
            }

            // 2. 攔截 input.accept = '.sb2,.sb3' (React 常用)
            var inputAcceptDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'accept');
            if (inputAcceptDesc && inputAcceptDesc.set) {
                var origAcceptSet = inputAcceptDesc.set;
                Object.defineProperty(HTMLInputElement.prototype, 'accept', {
                    get: inputAcceptDesc.get,
                    set: function (val) {
                        if (typeof val === 'string' && val.indexOf('.sb3') >= 0 && val.indexOf('.tb') < 0) {
                            val = val + ',.tb';
                        }
                        return origAcceptSet.call(this, val);
                    },
                    configurable: true,
                    enumerable: true
                });
            }

            // 3. 攔截 a.setAttribute('download', ...) 和 input.setAttribute('accept', ...)
            var _origSetAttribute = Element.prototype.setAttribute;
            Element.prototype.setAttribute = function (name, value) {
                if (name === 'download' && typeof value === 'string') {
                    value = projectDownloadFilename(value);
                }
                if (name === 'accept' && typeof value === 'string' && value.indexOf('.sb3') >= 0 && value.indexOf('.tb') < 0) {
                    value = value + ',.tb';
                }
                return _origSetAttribute.call(this, name, value);
            };
        })();

        function patchTextNodes(root) {
            var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
            var node;
            while ((node = walker.nextNode())) {
                var patched = patchText(node.nodeValue);
                if (patched !== node.nodeValue) {
                    node.nodeValue = patched;
                }
            }
        }

        // 替換 input/textarea 的 value 和 placeholder
        function patchInputs(root) {
            var inputs = root.querySelectorAll ? root.querySelectorAll('input, textarea') : [];
            for (var i = 0; i < inputs.length; i++) {
                var el = inputs[i];
                if (el.value) {
                    var pv = patchText(el.value);
                    if (pv !== el.value) el.value = pv;
                }
                if (el.placeholder) {
                    var pp = patchText(el.placeholder);
                    if (pp !== el.placeholder) el.placeholder = pp;
                }
            }
        }

        // 重導向連結
        function patchLinks(root) {
            var links = root.querySelectorAll ? root.querySelectorAll('a[href]') : [];
            for (var i = 0; i < links.length; i++) {
                var href = links[i].getAttribute('href');
                var text = (links[i].textContent || '').trim().toLowerCase();

                // 安裝驅動大按鈕直接下載站內 CH340 安裝程式
                if (text.indexOf('安裝驅動') >= 0 || text.indexOf('install driver') >= 0 || text.indexOf('安装驱动') >= 0 || text.indexOf('安裝 usb 驅動') >= 0) {
                    var driverUrl = LOCAL_DRIVER_URL;
                    if (href !== driverUrl) {
                        links[i].setAttribute('href', driverUrl);
                        links[i].setAttribute('download', LOCAL_DRIVER_FILENAME);
                        console.log('[Web] Driver link redirect:', text, '→', driverUrl);
                    }
                    continue;
                }

                // 維基連結重導向
                if (href && LINK_REDIRECTS[href]) {
                    links[i].setAttribute('href', LINK_REDIRECTS[href]);
                    console.log('[Web] Link redirect:', href, '→', LINK_REDIRECTS[href]);
                }
                // 教程/課程連結重導向 (比對 tutorials 或 openblock 教程相關 URL)
                if (href && (href.indexOf('tutorials') >= 0 || href.indexOf('learn') >= 0)) {
                    links[i].setAttribute('href', TUTORIAL_URL);
                    console.log('[Web] Tutorial link redirect:', href, '→', TUTORIAL_URL);
                }
            }
        }

        // 隱藏不需要的選單項目
        function hideUnwantedItems(root) {
            function processHide(el) {
                var text = (el.textContent || '').trim();
                for (var j = 0; j < HIDDEN_ITEMS.length; j++) {
                    if (text === HIDDEN_ITEMS[j]) {
                        el.style.display = 'none';
                        console.log('[Web] Hidden menu item:', text);
                    }
                }
            }

            // 檢查根節點本身
            if (root.nodeType === Node.ELEMENT_NODE && (root.tagName === 'LI' || root.tagName === 'A' || root.tagName === 'BUTTON' || root.tagName === 'DIV' || root.tagName === 'SPAN')) {
                processHide(root);
            }

            // 搜尋所有可點擊子元素 
            var candidates = root.querySelectorAll ? root.querySelectorAll('li, div[class*="menu"], a, button, span[role="menuitem"], li[class*="menu_menu-item_"]') : [];
            for (var i = 0; i < candidates.length; i++) {
                processHide(candidates[i]);
            }

            // 注入「部署本地編譯器」選單項目（延遲執行，等 React 完成渲染）
            scheduleDeployMenuInjection(root);
        }

        // 延遲注入機制：等待 React 完成 menu 渲染後再檢查
        var _deployInjectionTimer = null;
        function scheduleDeployMenuInjection(root) {
            // 使用延遲確保 React 已完成渲染 menu 內容
            if (_deployInjectionTimer) clearTimeout(_deployInjectionTimer);
            _deployInjectionTimer = setTimeout(function () {
                _deployInjectionTimer = null;
                // 搜尋所有目前存在的 menu ul
                var allMenus = document.querySelectorAll('ul[class*="menu_menu"]');
                for (var i = 0; i < allMenus.length; i++) {
                    injectDeployMenuItem(allMenus[i]);
                }
            }, 150);
        }

        // 在齒輪下拉選單中注入「部署本地編譯器」按鈕
        function injectDeployMenuItem(root) {
            if (!root.querySelectorAll) return;

            // 齒輪選單是一個 ul[class*="menu_menu"]，裡面有 li[class*="menu_menu-item"]
            // 選單出現時含有「檢查更新」「清除緩存並重啟」「安裝驅動」等項目
            var menuLists = root.querySelectorAll('ul[class*="menu_menu"]');
            // 如果 root 本身就是 ul
            if (menuLists.length === 0 && root.tagName === 'UL' && root.className && root.className.indexOf('menu_menu') >= 0) {
                menuLists = [root];
            }
            // 也處理 root 是 li 被加進 ul 的情況
            if (menuLists.length === 0 && root.tagName === 'LI' && root.parentElement &&
                root.parentElement.tagName === 'UL' && root.parentElement.className &&
                root.parentElement.className.indexOf('menu_menu') >= 0) {
                menuLists = [root.parentElement];
            }

            for (var u = 0; u < menuLists.length; u++) {
                var ul = menuLists[u];
                if (ul.querySelector('#web-deploy-local-compiler-btn')) continue;

                // 確認這是齒輪選單：包含「檢查更新」或「安裝驅動」或「清除緩存」
                var ulText = ul.textContent || '';
                if (ulText.indexOf('檢查更新') < 0 && ulText.indexOf('安裝驅動') < 0 &&
                    ulText.indexOf('清除緩存') < 0 && ulText.indexOf('Install') < 0 &&
                    ulText.indexOf('Check update') < 0) continue;

                // 找第一個可見的 menu-item 作為樣式模板（避免複製到被隱藏的項目）
                var menuItems = ul.querySelectorAll('li[class*="menu_menu-item"]');
                if (menuItems.length === 0) continue;

                var templateItem = null;
                for (var mi = 0; mi < menuItems.length; mi++) {
                    if (menuItems[mi].style.display !== 'none') {
                        templateItem = menuItems[mi];
                        break;
                    }
                }
                if (!templateItem) templateItem = menuItems[0];

                var clone = templateItem.cloneNode(true);
                clone.id = 'web-deploy-local-compiler-btn';
                // 強制顯示（避免繼承 display:none 或被 hideUnwantedItems 影響）
                clone.style.display = 'list-item';
                clone.style.listStyleType = 'none';

                // 設定文字
                var spans = clone.querySelectorAll('span');
                if (spans.length > 0) {
                    spans[spans.length - 1].textContent = '部署本地編譯器';
                } else {
                    clone.textContent = '部署本地編譯器';
                }
                // 移除可能的 checkmark/radio 圖示
                var imgs = clone.querySelectorAll('img');
                for (var im = 0; im < imgs.length; im++) { imgs[im].style.display = 'none'; }

                // 移除 React 內部屬性以避免事件衝突
                var allEls = clone.querySelectorAll('*');
                for (var ae = 0; ae < allEls.length; ae++) {
                    var attrs = allEls[ae].attributes;
                    for (var ai = attrs.length - 1; ai >= 0; ai--) {
                        if (attrs[ai].name.indexOf('data-reactid') >= 0) {
                            allEls[ae].removeAttribute(attrs[ai].name);
                        }
                    }
                }

                // 優化原生選單的分隔線 (移除「檢查更新」上方的多餘頂部線條)
                var sectionClass = '';
                for (var mi = 0; mi < menuItems.length; mi++) {
                    var item = menuItems[mi];
                    var text = item.textContent || '';
                    // 尋找原生使用的 section 類別名稱 (如 menu_menu-section_1zNdI)
                    var match = item.className.match(/(menu_menu-section_[a-zA-Z0-9_-]+)/);
                    if (match) sectionClass = match[1];

                    if (text.indexOf('檢查更新') >= 0) {
                        item.className = item.className.replace(/(menu_menu-section_[a-zA-Z0-9_-]+)/g, '').trim();
                    }
                }

                clone.style.cursor = 'pointer';
                // 確保我們注入的按鈕帶有原生的分隔線類別
                if (sectionClass && clone.className.indexOf(sectionClass) < 0) {
                    clone.className += ' ' + sectionClass;
                }

                // 重新綁定 click（覆蓋 cloneNode 帶來的舊事件）
                clone.onclick = function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    downloadLocalCompilerScript();
                };

                ul.appendChild(clone);
                console.log('[Web] 已注入「部署本地編譯器」選單項目');
            }
        }

        function downloadLocalCompilerScript() {
            var platform = navigator.platform || '';
            var ua = navigator.userAgent || '';
            var isWindows = platform.indexOf('Win') >= 0 || ua.indexOf('Windows') >= 0;
            var isMac = platform.indexOf('Mac') >= 0;

            var fileName, downloadUrl;
            if (isWindows) {
                fileName = 'start_compiler.bat';
                downloadUrl = 'https://raw.githubusercontent.com/kevinkidtw/TubitBlockWebOnline/main/local-compiler/start_link.bat';
            } else {
                fileName = 'start_compiler.sh';
                downloadUrl = 'https://raw.githubusercontent.com/kevinkidtw/TubitBlockWebOnline/main/local-compiler/start_link.sh';
            }

            // 使用 <a download> 觸發下載
            fetch(downloadUrl)
                .then(function (resp) {
                    if (!resp.ok) throw new Error('下載失敗: HTTP ' + resp.status);
                    return resp.blob();
                })
                .then(function (blob) {
                    var a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = fileName;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(a.href);

                    setTimeout(function () {
                        var osHint = isWindows
                            ? '請雙擊下載的 start_compiler.bat 執行安裝。'
                            : (isMac
                                ? '請開啟終端機（Launchpad → 終端機），輸入：\nbash ~/Downloads/' + fileName
                                : '請在終端機中執行：\nbash ' + fileName);
                        alert('✅ 腳本已下載！\n\n' + osHint + '\n\n安裝完成後，在工具列切換到「💻 本地」即可使用本地編譯。');
                    }, 500);
                })
                .catch(function (err) {
                    console.error('[Web] 下載本地編譯器腳本失敗:', err);
                    alert('下載失敗：' + err.message + '\n\n請手動從 GitHub 下載：\nhttps://github.com/kevinkidtw/TubitBlockWebOnline/tree/main/local-compiler');
                });
        }

        // Patch the document title
        function patchTitle() {
            if (document.title && document.title.indexOf('OpenBlock') >= 0) {
                document.title = patchText(document.title);
            }
        }

        // Run when DOM is ready
        function patchExtensionIcons(node) {
            if (!node || !node.querySelectorAll) return;

            function _applyTextSvgToElement(element, targetElement, prop) {
                var container = element.parentElement;
                var text = '';
                for (var k = 0; k < 4; k++) {
                    if (!container) break;
                    text = container.innerText || container.textContent || '';
                    text = text.trim();
                    if (text && text.length > 0) break;
                    container = container.parentElement;
                }

                if (text && text.length > 0) {
                    var firstChar = text.charAt(0).toUpperCase();
                    var colors = ['#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#03A9F4', '#00BCD4', '#009688', '#4CAF50', '#8BC34A', '#FF9800', '#FF5722', '#795548', '#607D8B'];
                    var colorIndex = text.charCodeAt(0) % colors.length;
                    var bgColor = colors[colorIndex];

                    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60">' +
                        '<circle cx="30" cy="30" r="30" fill="' + bgColor + '"/>' +
                        '<text x="30" y="40" font-family="sans-serif" font-size="30" font-weight="bold" fill="white" text-anchor="middle">' + firstChar + '</text>' +
                        '</svg>';
                    var dataUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

                    element.dataset.iconPatched = "true";
                    if (prop === 'src') {
                        targetElement.src = dataUri;
                    } else if (prop === 'backgroundImage') {
                        targetElement.style.backgroundImage = 'url("' + dataUri + '")';
                        targetElement.style.backgroundSize = 'contain';
                    }
                }
            }

            // Patch .scratchCategoryItemIcon divs (Sidebar Palette)
            var divs = node.querySelectorAll('.scratchCategoryItemIcon');
            for (var j = 0; j < divs.length; j++) {
                var div = divs[j];
                if (div.dataset.iconPatched) continue;
                var styleBg = div.style.backgroundImage || '';
                if (!styleBg || styleBg.indexOf('/extensions/') === -1) continue;
                _applyTextSvgToElement(div, div, 'backgroundImage');
            }

            // If the node itself is one of the targets (from mutation observer attribute check)
            if (node.classList && node.classList.contains('scratchCategoryItemIcon') && !node.dataset.iconPatched) {
                var styleBg2 = node.style.backgroundImage || '';
                if (styleBg2 && styleBg2.indexOf('/extensions/') !== -1) {
                    _applyTextSvgToElement(node, node, 'backgroundImage');
                }
            }
        }

        function startPatching() {
            patchTextNodes(document.body);
            patchInputs(document.body);
            patchLinks(document.body);
            hideUnwantedItems(document.body);
            patchExtensionIcons(document.body);
            patchTitle();

            // Watch for React re-renders
            var observer = new MutationObserver(function (mutations) {
                for (var i = 0; i < mutations.length; i++) {
                    var m = mutations[i];
                    if (m.type === 'childList') {
                        for (var j = 0; j < m.addedNodes.length; j++) {
                            var node = m.addedNodes[j];
                            if (node.nodeType === Node.TEXT_NODE) {
                                var p = patchText(node.nodeValue);
                                if (p !== node.nodeValue) node.nodeValue = p;
                            } else if (node.nodeType === Node.ELEMENT_NODE) {
                                patchTextNodes(node);
                                patchInputs(node);
                                patchLinks(node);
                                hideUnwantedItems(node);
                                patchExtensionIcons(node);
                            }
                        }
                    } else if (m.type === 'characterData') {
                        var p2 = patchText(m.target.nodeValue);
                        if (p2 !== m.target.nodeValue) m.target.nodeValue = p2;
                    } else if (m.type === 'attributes') {
                        patchExtensionIcons(m.target);
                    }
                }
                patchTitle();
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true,
                characterData: true,
                attributes: true,
                attributeFilter: ['src', 'style']
            });

            console.log('[TUbitBlock Web] Brand patcher installed.');
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startPatching);
        } else {
            startPatching();
        }
    })();

})();

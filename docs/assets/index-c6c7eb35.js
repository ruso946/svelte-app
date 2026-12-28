(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();function pe(){}const wh=t=>t;function bh(t){return t()}function gc(){return Object.create(null)}function Ze(t){t.forEach(bh)}function qa(t){return typeof t=="function"}function gt(t,e){return t!=t?e==e:t!==e||t&&typeof t=="object"||typeof t=="function"}function vg(t){return Object.keys(t).length===0}function wg(t,...e){if(t==null)return pe;const n=t.subscribe(...e);return n.unsubscribe?()=>n.unsubscribe():n}function ht(t,e,n){t.$$.on_destroy.push(wg(e,n))}function rt(t,e,n){return t.set(n),e}const _h=typeof window<"u";let bg=_h?()=>window.performance.now():()=>Date.now(),$a=_h?t=>requestAnimationFrame(t):pe;const $n=new Set;function Eh(t){$n.forEach(e=>{e.c(t)||($n.delete(e),e.f())}),$n.size!==0&&$a(Eh)}function _g(t){let e;return $n.size===0&&$a(Eh),{promise:new Promise(n=>{$n.add(e={c:t,f:n})}),abort(){$n.delete(e)}}}function p(t,e){t.appendChild(e)}function Ih(t){if(!t)return document;const e=t.getRootNode?t.getRootNode():t.ownerDocument;return e&&e.host?e:t.ownerDocument}function Eg(t){const e=v("style");return Ig(Ih(t),e),e.sheet}function Ig(t,e){return p(t.head||t,e),e.sheet}function W(t,e,n){t.insertBefore(e,n||null)}function H(t){t.parentNode&&t.parentNode.removeChild(t)}function ui(t,e){for(let n=0;n<t.length;n+=1)t[n]&&t[n].d(e)}function v(t){return document.createElement(t)}function ie(t){return document.createTextNode(t)}function P(){return ie(" ")}function Ha(){return ie("")}function B(t,e,n,s){return t.addEventListener(e,n,s),()=>t.removeEventListener(e,n,s)}function rr(t){return function(e){return e.preventDefault(),t.call(this,e)}}function f(t,e,n){n==null?t.removeAttribute(e):t.getAttribute(e)!==n&&t.setAttribute(e,n)}function Th(t){let e;return{p(...n){e=n,e.forEach(s=>t.push(s))},r(){e.forEach(n=>t.splice(t.indexOf(n),1))}}}function or(t){return t===""?null:+t}function Tg(t){return Array.from(t.childNodes)}function be(t,e){e=""+e,t.wholeText!==e&&(t.data=e)}function fe(t,e){t.value=e??""}function Sg(t,e,n,s){n===null?t.style.removeProperty(e):t.style.setProperty(e,n,s?"important":"")}function ar(t,e){for(let n=0;n<t.options.length;n+=1){const s=t.options[n];if(s.__value===e){s.selected=!0;return}}t.selectedIndex=-1}function Cg(t){for(const e of t.options)if(!e.disabled)return e}function Sh(t){const e=t.querySelector(":checked")||Cg(t);return e&&e.__value}function Bi(t,e,n){t.classList[n?"add":"remove"](e)}function Ch(t,e,{bubbles:n=!1,cancelable:s=!1}={}){const i=document.createEvent("CustomEvent");return i.initCustomEvent(t,n,s,e),i}const lr=new Map;let cr=0;function kg(t){let e=5381,n=t.length;for(;n--;)e=(e<<5)-e^t.charCodeAt(n);return e>>>0}function Ag(t,e){const n={stylesheet:Eg(e),rules:{}};return lr.set(t,n),n}function mc(t,e,n,s,i,r,o,a=0){const l=16.666/s;let c=`{
`;for(let w=0;w<=1;w+=l){const I=e+(n-e)*r(w);c+=w*100+`%{${o(I,1-I)}}
`}const u=c+`100% {${o(n,1-n)}}
}`,h=`__svelte_${kg(u)}_${a}`,d=Ih(t),{stylesheet:g,rules:m}=lr.get(d)||Ag(d,t);m[h]||(m[h]=!0,g.insertRule(`@keyframes ${h} ${u}`,g.cssRules.length));const y=t.style.animation||"";return t.style.animation=`${y?`${y}, `:""}${h} ${s}ms linear ${i}ms 1 both`,cr+=1,h}function Pg(t,e){const n=(t.style.animation||"").split(", "),s=n.filter(e?r=>r.indexOf(e)<0:r=>r.indexOf("__svelte")===-1),i=n.length-s.length;i&&(t.style.animation=s.join(", "),cr-=i,cr||Dg())}function Dg(){$a(()=>{cr||(lr.forEach(t=>{const{ownerNode:e}=t.stylesheet;e&&H(e)}),lr.clear())})}let $s;function Rs(t){$s=t}function kh(){if(!$s)throw new Error("Function called outside component initialization");return $s}function za(t){kh().$$.on_mount.push(t)}function hs(){const t=kh();return(e,n,{cancelable:s=!1}={})=>{const i=t.$$.callbacks[e];if(i){const r=Ch(e,n,{cancelable:s});return i.slice().forEach(o=>{o.call(t,r)}),!r.defaultPrevented}return!0}}function Ng(t,e){const n=t.$$.callbacks[e.type];n&&n.slice().forEach(s=>s.call(this,e))}const xn=[],yc=[];let Hn=[];const vc=[],Rg=Promise.resolve();let Xo=!1;function Og(){Xo||(Xo=!0,Rg.then(Ah))}function Vt(t){Hn.push(t)}const So=new Set;let Un=0;function Ah(){if(Un!==0)return;const t=$s;do{try{for(;Un<xn.length;){const e=xn[Un];Un++,Rs(e),Lg(e.$$)}}catch(e){throw xn.length=0,Un=0,e}for(Rs(null),xn.length=0,Un=0;yc.length;)yc.pop()();for(let e=0;e<Hn.length;e+=1){const n=Hn[e];So.has(n)||(So.add(n),n())}Hn.length=0}while(xn.length);for(;vc.length;)vc.pop()();Xo=!1,So.clear(),Rs(t)}function Lg(t){if(t.fragment!==null){t.update(),Ze(t.before_update);const e=t.dirty;t.dirty=[-1],t.fragment&&t.fragment.p(t.ctx,e),t.after_update.forEach(Vt)}}function Mg(t){const e=[],n=[];Hn.forEach(s=>t.indexOf(s)===-1?e.push(s):n.push(s)),n.forEach(s=>s()),Hn=e}let Ts;function Ug(){return Ts||(Ts=Promise.resolve(),Ts.then(()=>{Ts=null})),Ts}function Co(t,e,n){t.dispatchEvent(Ch(`${e?"intro":"outro"}${n}`))}const Yi=new Set;let Ot;function Hs(){Ot={r:0,c:[],p:Ot}}function zs(){Ot.r||Ze(Ot.c),Ot=Ot.p}function ve(t,e){t&&t.i&&(Yi.delete(t),t.i(e))}function ke(t,e,n,s){if(t&&t.o){if(Yi.has(t))return;Yi.add(t),Ot.c.push(()=>{Yi.delete(t),s&&(n&&t.d(1),s())}),t.o(e)}else s&&s()}const Fg={duration:0};function Jn(t,e,n,s){const i={direction:"both"};let r=e(t,n,i),o=s?0:1,a=null,l=null,c=null;function u(){c&&Pg(t,c)}function h(g,m){const y=g.b-o;return m*=Math.abs(y),{a:o,b:g.b,d:y,duration:m,start:g.start,end:g.start+m,group:g.group}}function d(g){const{delay:m=0,duration:y=300,easing:w=wh,tick:I=pe,css:k}=r||Fg,A={start:bg()+m,b:g};g||(A.group=Ot,Ot.r+=1),a||l?l=A:(k&&(u(),c=mc(t,o,g,y,m,w,k)),g&&I(0,1),a=h(A,y),Vt(()=>Co(t,g,"start")),_g(T=>{if(l&&T>l.start&&(a=h(l,y),l=null,Co(t,a.b,"start"),k&&(u(),c=mc(t,o,a.b,a.duration,0,w,r.css))),a){if(T>=a.end)I(o=a.b,1-o),Co(t,a.b,"end"),l||(a.b?u():--a.group.r||Ze(a.group.c)),a=null;else if(T>=a.start){const C=T-a.start;o=a.a+a.d*w(C/a.duration),I(o,1-o)}}return!!(a||l)}))}return{run(g){qa(r)?Ug().then(()=>{r=r(i),d(g)}):d(g)},end(){u(),a=l=null}}}function Ct(t){t&&t.c()}function yt(t,e,n,s){const{fragment:i,after_update:r}=t.$$;i&&i.m(e,n),s||Vt(()=>{const o=t.$$.on_mount.map(bh).filter(qa);t.$$.on_destroy?t.$$.on_destroy.push(...o):Ze(o),t.$$.on_mount=[]}),r.forEach(Vt)}function vt(t,e){const n=t.$$;n.fragment!==null&&(Mg(n.after_update),Ze(n.on_destroy),n.fragment&&n.fragment.d(e),n.on_destroy=n.fragment=null,n.ctx=[])}function xg(t,e){t.$$.dirty[0]===-1&&(xn.push(t),Og(),t.$$.dirty.fill(0)),t.$$.dirty[e/31|0]|=1<<e%31}function Et(t,e,n,s,i,r,o,a=[-1]){const l=$s;Rs(t);const c=t.$$={fragment:null,ctx:[],props:r,update:pe,not_equal:i,bound:gc(),on_mount:[],on_destroy:[],on_disconnect:[],before_update:[],after_update:[],context:new Map(e.context||(l?l.$$.context:[])),callbacks:gc(),dirty:a,skip_bound:!1,root:e.target||l.$$.root};o&&o(c.root);let u=!1;if(c.ctx=n?n(t,e.props||{},(h,d,...g)=>{const m=g.length?g[0]:d;return c.ctx&&i(c.ctx[h],c.ctx[h]=m)&&(!c.skip_bound&&c.bound[h]&&c.bound[h](m),u&&xg(t,h)),d}):[],c.update(),u=!0,Ze(c.before_update),c.fragment=s?s(c.ctx):!1,e.target){if(e.hydrate){const h=Tg(e.target);c.fragment&&c.fragment.l(h),h.forEach(H)}else c.fragment&&c.fragment.c();e.intro&&ve(t.$$.fragment),yt(t,e.target,e.anchor,e.customElement),Ah()}Rs(l)}class It{$destroy(){vt(this,1),this.$destroy=pe}$on(e,n){if(!qa(n))return pe;const s=this.$$.callbacks[e]||(this.$$.callbacks[e]=[]);return s.push(n),()=>{const i=s.indexOf(n);i!==-1&&s.splice(i,1)}}$set(e){this.$$set&&!vg(e)&&(this.$$.skip_bound=!0,this.$$set(e),this.$$.skip_bound=!1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ph=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Vg=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Dh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,g=c&63;l||(g=64,o||(d=64)),s.push(n[u],n[h],n[d],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Ph(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Vg(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new Bg;const d=r<<2|a>>4;if(s.push(d),c!==64){const g=a<<4&240|c>>2;if(s.push(g),h!==64){const m=c<<6&192|h;s.push(m)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Bg extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const jg=function(t){const e=Ph(t);return Dh.encodeByteArray(e,!0)},ur=function(t){return jg(t).replace(/\./g,"")},Nh=function(t){try{return Dh.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $g=()=>qg().__FIREBASE_DEFAULTS__,Hg=()=>{if(typeof process>"u"||typeof process.env>"u")return;const t={}.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},zg=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Nh(t[1]);return e&&JSON.parse(e)},Ka=()=>{try{return $g()||Hg()||zg()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Rh=t=>{var e,n;return(n=(e=Ka())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Kg=t=>{const e=Rh(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Wg=()=>{var t;return(t=Ka())===null||t===void 0?void 0:t.config},Oh=t=>{var e;return(e=Ka())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gg{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qg(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t),a="";return[ur(JSON.stringify(n)),ur(JSON.stringify(o)),a].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ke(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Yg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ke())}function Xg(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Jg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Zg(){const t=Ke();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function em(){try{return typeof indexedDB=="object"}catch{return!1}}function tm(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nm="FirebaseError";class zt extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=nm,Object.setPrototypeOf(this,zt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,hi.prototype.create)}}class hi{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?sm(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new zt(i,a,s)}}function sm(t,e){return t.replace(im,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const im=/\{\$([^}]+)}/g;function rm(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function hr(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(wc(r)&&wc(o)){if(!hr(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function wc(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function di(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Cs(t){const e={};return t.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function ks(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function om(t,e){const n=new am(t,e);return n.subscribe.bind(n)}class am{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");lm(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=ko),i.error===void 0&&(i.error=ko),i.complete===void 0&&(i.complete=ko);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function lm(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function ko(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ne(t){return t&&t._delegate?t._delegate:t}class Tn{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cm{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Gg;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(hm(e))try{this.getOrInitializeService({instanceIdentifier:mn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=mn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=mn){return this.instances.has(e)}getOptions(e=mn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const o=this.instances.get(i);return o&&e(o,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:um(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=mn){return this.component?this.component.multipleInstances?e:mn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function um(t){return t===mn?void 0:t}function hm(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dm{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new cm(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var le;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(le||(le={}));const fm={debug:le.DEBUG,verbose:le.VERBOSE,info:le.INFO,warn:le.WARN,error:le.ERROR,silent:le.SILENT},pm=le.INFO,gm={[le.DEBUG]:"log",[le.VERBOSE]:"log",[le.INFO]:"info",[le.WARN]:"warn",[le.ERROR]:"error"},mm=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=gm[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Wa{constructor(e){this.name=e,this._logLevel=pm,this._logHandler=mm,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in le))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?fm[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,le.DEBUG,...e),this._logHandler(this,le.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,le.VERBOSE,...e),this._logHandler(this,le.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,le.INFO,...e),this._logHandler(this,le.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,le.WARN,...e),this._logHandler(this,le.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,le.ERROR,...e),this._logHandler(this,le.ERROR,...e)}}const ym=(t,e)=>e.some(n=>t instanceof n);let bc,_c;function vm(){return bc||(bc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function wm(){return _c||(_c=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Lh=new WeakMap,Jo=new WeakMap,Mh=new WeakMap,Ao=new WeakMap,Ga=new WeakMap;function bm(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Zt(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Lh.set(n,t)}).catch(()=>{}),Ga.set(e,t),e}function _m(t){if(Jo.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});Jo.set(t,e)}let Zo={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Jo.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Mh.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Zt(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Em(t){Zo=t(Zo)}function Im(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Po(this),e,...n);return Mh.set(s,e.sort?e.sort():[e]),Zt(s)}:wm().includes(t)?function(...e){return t.apply(Po(this),e),Zt(Lh.get(this))}:function(...e){return Zt(t.apply(Po(this),e))}}function Tm(t){return typeof t=="function"?Im(t):(t instanceof IDBTransaction&&_m(t),ym(t,vm())?new Proxy(t,Zo):t)}function Zt(t){if(t instanceof IDBRequest)return bm(t);if(Ao.has(t))return Ao.get(t);const e=Tm(t);return e!==t&&(Ao.set(t,e),Ga.set(e,t)),e}const Po=t=>Ga.get(t);function Sm(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Zt(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Zt(o.result),l.oldVersion,l.newVersion,Zt(o.transaction))}),n&&o.addEventListener("blocked",()=>n()),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",()=>i())}).catch(()=>{}),a}const Cm=["get","getKey","getAll","getAllKeys","count"],km=["put","add","delete","clear"],Do=new Map;function Ec(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Do.get(e))return Do.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=km.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Cm.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Do.set(e,r),r}Em(t=>({...t,get:(e,n,s)=>Ec(e,n)||t.get(e,n,s),has:(e,n)=>!!Ec(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Am{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Pm(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Pm(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const ea="@firebase/app",Ic="0.9.4";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sn=new Wa("@firebase/app"),Dm="@firebase/app-compat",Nm="@firebase/analytics-compat",Rm="@firebase/analytics",Om="@firebase/app-check-compat",Lm="@firebase/app-check",Mm="@firebase/auth",Um="@firebase/auth-compat",Fm="@firebase/database",xm="@firebase/database-compat",Vm="@firebase/functions",Bm="@firebase/functions-compat",jm="@firebase/installations",qm="@firebase/installations-compat",$m="@firebase/messaging",Hm="@firebase/messaging-compat",zm="@firebase/performance",Km="@firebase/performance-compat",Wm="@firebase/remote-config",Gm="@firebase/remote-config-compat",Qm="@firebase/storage",Ym="@firebase/storage-compat",Xm="@firebase/firestore",Jm="@firebase/firestore-compat",Zm="firebase",ey="9.17.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ta="[DEFAULT]",ty={[ea]:"fire-core",[Dm]:"fire-core-compat",[Rm]:"fire-analytics",[Nm]:"fire-analytics-compat",[Lm]:"fire-app-check",[Om]:"fire-app-check-compat",[Mm]:"fire-auth",[Um]:"fire-auth-compat",[Fm]:"fire-rtdb",[xm]:"fire-rtdb-compat",[Vm]:"fire-fn",[Bm]:"fire-fn-compat",[jm]:"fire-iid",[qm]:"fire-iid-compat",[$m]:"fire-fcm",[Hm]:"fire-fcm-compat",[zm]:"fire-perf",[Km]:"fire-perf-compat",[Wm]:"fire-rc",[Gm]:"fire-rc-compat",[Qm]:"fire-gcs",[Ym]:"fire-gcs-compat",[Xm]:"fire-fst",[Jm]:"fire-fst-compat","fire-js":"fire-js",[Zm]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dr=new Map,na=new Map;function ny(t,e){try{t.container.addComponent(e)}catch(n){Sn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Zn(t){const e=t.name;if(na.has(e))return Sn.debug(`There were multiple attempts to register component ${e}.`),!1;na.set(e,t);for(const n of dr.values())ny(n,t);return!0}function Qa(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sy={["no-app"]:"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()",["bad-app-name"]:"Illegal App name: '{$appName}",["duplicate-app"]:"Firebase App named '{$appName}' already exists with different options or config",["app-deleted"]:"Firebase App named '{$appName}' already deleted",["no-options"]:"Need to provide options, when not being deployed to hosting via source.",["invalid-app-argument"]:"firebase.{$appName}() takes either no argument or a Firebase App instance.",["invalid-log-argument"]:"First argument to `onLog` must be null or a function.",["idb-open"]:"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",["idb-get"]:"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",["idb-set"]:"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",["idb-delete"]:"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},en=new hi("app","Firebase",sy);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iy{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Tn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw en.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fi=ey;function Uh(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:ta,automaticDataCollectionEnabled:!1},e),i=s.name;if(typeof i!="string"||!i)throw en.create("bad-app-name",{appName:String(i)});if(n||(n=Wg()),!n)throw en.create("no-options");const r=dr.get(i);if(r){if(hr(n,r.options)&&hr(s,r.config))return r;throw en.create("duplicate-app",{appName:i})}const o=new dm(i);for(const l of na.values())o.addComponent(l);const a=new iy(n,s,o);return dr.set(i,a),a}function Fh(t=ta){const e=dr.get(t);if(!e&&t===ta)return Uh();if(!e)throw en.create("no-app",{appName:t});return e}function tn(t,e,n){var s;let i=(s=ty[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${i}" with version "${e}":`];r&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Sn.warn(a.join(" "));return}Zn(new Tn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ry="firebase-heartbeat-database",oy=1,Ks="firebase-heartbeat-store";let No=null;function xh(){return No||(No=Sm(ry,oy,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Ks)}}}).catch(t=>{throw en.create("idb-open",{originalErrorMessage:t.message})})),No}async function ay(t){try{return(await xh()).transaction(Ks).objectStore(Ks).get(Vh(t))}catch(e){if(e instanceof zt)Sn.warn(e.message);else{const n=en.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Sn.warn(n.message)}}}async function Tc(t,e){try{const s=(await xh()).transaction(Ks,"readwrite");return await s.objectStore(Ks).put(e,Vh(t)),s.done}catch(n){if(n instanceof zt)Sn.warn(n.message);else{const s=en.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Sn.warn(s.message)}}}function Vh(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ly=1024,cy=30*24*60*60*1e3;class uy{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new dy(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Sc();if(this._heartbeatsCache===null&&(this._heartbeatsCache=await this._heartbeatsCachePromise),!(this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(i=>i.date===s)))return this._heartbeatsCache.heartbeats.push({date:s,agent:n}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(i=>{const r=new Date(i.date).valueOf();return Date.now()-r<=cy}),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache===null||this._heartbeatsCache.heartbeats.length===0)return"";const e=Sc(),{heartbeatsToSend:n,unsentEntries:s}=hy(this._heartbeatsCache.heartbeats),i=ur(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}}function Sc(){return new Date().toISOString().substring(0,10)}function hy(t,e=ly){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Cc(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Cc(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class dy{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return em()?tm().then(()=>!0).catch(()=>!1):!1}async read(){return await this._canUseIndexedDBPromise?await ay(this.app)||{heartbeats:[]}:{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Tc(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Tc(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Cc(t){return ur(JSON.stringify({version:2,heartbeats:t})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fy(t){Zn(new Tn("platform-logger",e=>new Am(e),"PRIVATE")),Zn(new Tn("heartbeat",e=>new uy(e),"PRIVATE")),tn(ea,Ic,t),tn(ea,Ic,"esm2017"),tn("fire-js","")}fy("");function Ya(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(t);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(t,s[i])&&(n[s[i]]=t[s[i]]);return n}function Bh(){return{["dependent-sdk-initialized-before-auth"]:"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const py=Bh,jh=new hi("auth","Firebase",Bh());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kc=new Wa("@firebase/auth");function Xi(t,...e){kc.logLevel<=le.ERROR&&kc.error(`Auth (${fi}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(t,...e){throw Xa(t,...e)}function kt(t,...e){return Xa(t,...e)}function gy(t,e,n){const s=Object.assign(Object.assign({},py()),{[e]:n});return new hi("auth","Firebase",s).create(e,{appName:t.name})}function Xa(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return jh.create(t,...e)}function j(t,e,...n){if(!t)throw Xa(e,...n)}function Lt(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Xi(e),new Error(e)}function Bt(t,e){t||Lt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ac=new Map;function Mt(t){Bt(t instanceof Function,"Expected a class definition");let e=Ac.get(t);return e?(Bt(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Ac.set(t,e),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function my(t,e){const n=Qa(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(hr(r,e??{}))return i;wt(i,"already-initialized")}return n.initialize({options:e})}function yy(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(Mt);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sa(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function vy(){return Pc()==="http:"||Pc()==="https:"}function Pc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wy(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(vy()||Xg()||"connection"in navigator)?navigator.onLine:!0}function by(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pi{constructor(e,n){this.shortDelay=e,this.longDelay=n,Bt(n>e,"Short delay should be less than long delay!"),this.isMobile=Yg()||Jg()}get(){return wy()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ja(t,e){Bt(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qh{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;Lt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;Lt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;Lt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _y={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"internal-error",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ey=new pi(3e4,6e4);function Lr(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function gi(t,e,n,s,i={}){return $h(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=di(Object.assign({key:t.config.apiKey},o)).slice(1),l=await t._getAdditionalHeaders();return l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode),qh.fetch()(Hh(t,t.config.apiHost,n,a),Object.assign({method:e,headers:l,referrerPolicy:"no-referrer"},r))})}async function $h(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},_y),e);try{const i=new Iy(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw ji(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw ji(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw ji(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw ji(t,"user-disabled",o);const u=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw gy(t,u,c);wt(t,u)}}catch(i){if(i instanceof zt)throw i;wt(t,"internal-error",{message:String(i)})}}async function Mr(t,e,n,s,i={}){const r=await gi(t,e,n,s,i);return"mfaPendingCredential"in r&&wt(t,"multi-factor-auth-required",{_serverResponse:r}),r}function Hh(t,e,n,s){const i=`${e}${n}?${s}`;return t.config.emulator?Ja(t.config,i):`${t.config.apiScheme}://${i}`}class Iy{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(kt(this.auth,"network-request-failed")),Ey.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function ji(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=kt(t,e,s);return i.customData._tokenResponse=n,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ty(t,e){return gi(t,"POST","/v1/accounts:delete",e)}async function Sy(t,e){return gi(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Os(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Cy(t,e=!1){const n=Ne(t),s=await n.getIdToken(e),i=Za(s);j(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Os(Ro(i.auth_time)),issuedAtTime:Os(Ro(i.iat)),expirationTime:Os(Ro(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Ro(t){return Number(t)*1e3}function Za(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Xi("JWT malformed, contained fewer than 3 sections"),null;try{const i=Nh(n);return i?JSON.parse(i):(Xi("Failed to decode base64 JWT payload"),null)}catch(i){return Xi("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function ky(t){const e=Za(t);return j(e,"internal-error"),j(typeof e.exp<"u","internal-error"),j(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ws(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof zt&&Ay(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Ay({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Py{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zh{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Os(this.lastLoginAt),this.creationTime=Os(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fr(t){var e;const n=t.auth,s=await t.getIdToken(),i=await Ws(t,Sy(n,{idToken:s}));j(i==null?void 0:i.users.length,n,"internal-error");const r=i.users[0];t._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?Ry(r.providerUserInfo):[],a=Ny(t.providerData,o),l=t.isAnonymous,c=!(t.email&&r.passwordHash)&&!(a!=null&&a.length),u=l?c:!1,h={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new zh(r.createdAt,r.lastLoginAt),isAnonymous:u};Object.assign(t,h)}async function Dy(t){const e=Ne(t);await fr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Ny(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Ry(t){return t.map(e=>{var{providerId:n}=e,s=Ya(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Oy(t,e){const n=await $h(t,{},async()=>{const s=di({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=Hh(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",qh.fetch()(o,{method:"POST",headers:a,body:s})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){j(e.idToken,"internal-error"),j(typeof e.idToken<"u","internal-error"),j(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ky(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}async getToken(e,n=!1){return j(!this.accessToken||this.refreshToken,e,"user-token-expired"),!n&&this.accessToken&&!this.isExpired?this.accessToken:this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Oy(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Gs;return s&&(j(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(j(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(j(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Gs,this.toJSON())}_performRefresh(){return Lt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kt(t,e){j(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class _n{constructor(e){var{uid:n,auth:s,stsTokenManager:i}=e,r=Ya(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Py(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new zh(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await Ws(this,this.stsTokenManager.getToken(this.auth,e));return j(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Cy(this,e)}reload(){return Dy(this)}_assign(e){this!==e&&(j(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){return new _n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}))}_onReload(e){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await fr(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){const e=await this.getIdToken();return await Ws(this,Ty(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,i,r,o,a,l,c,u;const h=(s=n.displayName)!==null&&s!==void 0?s:void 0,d=(i=n.email)!==null&&i!==void 0?i:void 0,g=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,m=(o=n.photoURL)!==null&&o!==void 0?o:void 0,y=(a=n.tenantId)!==null&&a!==void 0?a:void 0,w=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,I=(c=n.createdAt)!==null&&c!==void 0?c:void 0,k=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:A,emailVerified:T,isAnonymous:C,providerData:x,stsTokenManager:F}=n;j(A&&F,e,"internal-error");const Y=Gs.fromJSON(this.name,F);j(typeof A=="string",e,"internal-error"),Kt(h,e.name),Kt(d,e.name),j(typeof T=="boolean",e,"internal-error"),j(typeof C=="boolean",e,"internal-error"),Kt(g,e.name),Kt(m,e.name),Kt(y,e.name),Kt(w,e.name),Kt(I,e.name),Kt(k,e.name);const N=new _n({uid:A,auth:e,email:d,emailVerified:T,displayName:h,isAnonymous:C,photoURL:m,phoneNumber:g,tenantId:y,stsTokenManager:Y,createdAt:I,lastLoginAt:k});return x&&Array.isArray(x)&&(N.providerData=x.map(G=>Object.assign({},G))),w&&(N._redirectEventId=w),N}static async _fromIdTokenResponse(e,n,s=!1){const i=new Gs;i.updateFromServerResponse(n);const r=new _n({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await fr(r),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kh{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Kh.type="NONE";const Dc=Kh;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ji(t,e,n){return`firebase:${t}:${e}:${n}`}class zn{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=Ji(this.userKey,i.apiKey,r),this.fullPersistenceKey=Ji("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?_n._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new zn(Mt(Dc),e,s);const i=(await Promise.all(n.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c);let r=i[0]||Mt(Dc);const o=Ji(s,e.config.apiKey,e.name);let a=null;for(const c of n)try{const u=await c._get(o);if(u){const h=_n._fromJSON(e,u);c!==r&&(a=h),r=c;break}}catch{}const l=i.filter(c=>c._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new zn(r,e,s):(r=l[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async c=>{if(c!==r)try{await c._remove(o)}catch{}})),new zn(r,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nc(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Qh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Wh(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Xh(e))return"Blackberry";if(Jh(e))return"Webos";if(el(e))return"Safari";if((e.includes("chrome/")||Gh(e))&&!e.includes("edge/"))return"Chrome";if(Yh(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Wh(t=Ke()){return/firefox\//i.test(t)}function el(t=Ke()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Gh(t=Ke()){return/crios\//i.test(t)}function Qh(t=Ke()){return/iemobile/i.test(t)}function Yh(t=Ke()){return/android/i.test(t)}function Xh(t=Ke()){return/blackberry/i.test(t)}function Jh(t=Ke()){return/webos/i.test(t)}function Ur(t=Ke()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Ly(t=Ke()){var e;return Ur(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function My(){return Zg()&&document.documentMode===10}function Zh(t=Ke()){return Ur(t)||Yh(t)||Jh(t)||Xh(t)||/windows phone/i.test(t)||Qh(t)}function Uy(){try{return!!(window&&window!==window.top)}catch{return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ed(t,e=[]){let n;switch(t){case"Browser":n=Nc(Ke());break;case"Worker":n=`${Nc(Ke())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${fi}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fy{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xy{constructor(e,n,s){this.app=e,this.heartbeatServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Rc(this),this.idTokenSubscription=new Rc(this),this.beforeStateQueue=new Fy(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=jh,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Mt(n)),this._initializationPromise=this.queue(async()=>{var s,i;if(!this._deleted&&(this.persistenceManager=await zn.create(this,e),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUser(e){var n;const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=i==null?void 0:i._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(i=l.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await fr(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=by()}async _delete(){this._deleted=!0}async updateCurrentUser(e){const n=e?Ne(e):null;return n&&j(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&j(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0)}setPersistence(e){return this.queue(async()=>{await this.assertedPersistence.setPersistence(Mt(e))})}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new hi("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Mt(e)||this._popupRedirectResolver;j(n,this,"argument-error"),this.redirectPersistenceManager=await zn.create(this,[Mt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n),o=this._isInitialized?Promise.resolve():this._initializationPromise;return j(o,this,"internal-error"),o.then(()=>r(this.currentUser)),typeof n=="function"?e.addObserver(n,s,i):e.addObserver(n)}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ed(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={["X-Client-Version"]:this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());return s&&(n["X-Firebase-Client"]=s),n}}function Fr(t){return Ne(t)}class Rc{constructor(e){this.auth=e,this.observer=null,this.addObserver=om(n=>this.observer=n)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function Vy(t,e,n){const s=Fr(t);j(s._canInitEmulator,s,"emulator-config-failed"),j(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!!(n!=null&&n.disableWarnings),r=td(e),{host:o,port:a}=By(e),l=a===null?"":`:${a}`;s.config.emulator={url:`${r}//${o}${l}/`},s.settings.appVerificationDisabledForTesting=!0,s.emulatorConfig=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||jy()}function td(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function By(t){const e=td(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:Oc(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:Oc(o)}}}function Oc(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function jy(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tl{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Lt("not implemented")}_getIdTokenResponse(e){return Lt("not implemented")}_linkToIdToken(e,n){return Lt("not implemented")}_getReauthenticationResolver(e){return Lt("not implemented")}}async function qy(t,e){return gi(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $y(t,e){return Mr(t,"POST","/v1/accounts:signInWithPassword",Lr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hy(t,e){return Mr(t,"POST","/v1/accounts:signInWithEmailLink",Lr(t,e))}async function zy(t,e){return Mr(t,"POST","/v1/accounts:signInWithEmailLink",Lr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs extends tl{constructor(e,n,s,i=null){super("password",s),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new Qs(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new Qs(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":return $y(e,{returnSecureToken:!0,email:this._email,password:this._password});case"emailLink":return Hy(e,{email:this._email,oobCode:this._password});default:wt(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":return qy(e,{idToken:n,returnSecureToken:!0,email:this._email,password:this._password});case"emailLink":return zy(e,{idToken:n,email:this._email,oobCode:this._password});default:wt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Kn(t,e){return Mr(t,"POST","/v1/accounts:signInWithIdp",Lr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ky="http://localhost";class Cn extends tl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Cn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):wt("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=n,r=Ya(n,["providerId","signInMethod"]);if(!s||!i)return null;const o=new Cn(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Kn(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Kn(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Kn(e,n)}buildRequest(){const e={requestUri:Ky,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=di(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wy(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Gy(t){const e=Cs(ks(t)).link,n=e?Cs(ks(e)).deep_link_id:null,s=Cs(ks(t)).deep_link_id;return(s?Cs(ks(s)).link:null)||s||n||e||t}class nl{constructor(e){var n,s,i,r,o,a;const l=Cs(ks(e)),c=(n=l.apiKey)!==null&&n!==void 0?n:null,u=(s=l.oobCode)!==null&&s!==void 0?s:null,h=Wy((i=l.mode)!==null&&i!==void 0?i:null);j(c&&u&&h,"argument-error"),this.apiKey=c,this.operation=h,this.code=u,this.continueUrl=(r=l.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(a=l.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=Gy(e);try{return new nl(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ds{constructor(){this.providerId=ds.PROVIDER_ID}static credential(e,n){return Qs._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=nl.parseLink(n);return j(s,"argument-error"),Qs._fromEmailAndCode(e,s.code,s.tenantId)}}ds.PROVIDER_ID="password";ds.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ds.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nd{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mi extends nd{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wt extends mi{constructor(){super("facebook.com")}static credential(e){return Cn._fromParams({providerId:Wt.PROVIDER_ID,signInMethod:Wt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Wt.credentialFromTaggedObject(e)}static credentialFromError(e){return Wt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Wt.credential(e.oauthAccessToken)}catch{return null}}}Wt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Wt.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gt extends mi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Cn._fromParams({providerId:Gt.PROVIDER_ID,signInMethod:Gt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Gt.credentialFromTaggedObject(e)}static credentialFromError(e){return Gt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Gt.credential(n,s)}catch{return null}}}Gt.GOOGLE_SIGN_IN_METHOD="google.com";Gt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt extends mi{constructor(){super("github.com")}static credential(e){return Cn._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qt.credential(e.oauthAccessToken)}catch{return null}}}Qt.GITHUB_SIGN_IN_METHOD="github.com";Qt.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt extends mi{constructor(){super("twitter.com")}static credential(e,n){return Cn._fromParams({providerId:Yt.PROVIDER_ID,signInMethod:Yt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Yt.credentialFromTaggedObject(e)}static credentialFromError(e){return Yt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Yt.credential(n,s)}catch{return null}}}Yt.TWITTER_SIGN_IN_METHOD="twitter.com";Yt.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class es{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await _n._fromIdTokenResponse(e,s,i),o=Lc(s);return new es({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=Lc(s);return new es({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function Lc(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pr extends zt{constructor(e,n,s,i){var r;super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,pr.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new pr(e,n,s,i)}}function sd(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?pr._fromErrorAndOperation(t,r,e,s):r})}async function Qy(t,e,n=!1){const s=await Ws(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return es._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yy(t,e,n=!1){const{auth:s}=t,i="reauthenticate";try{const r=await Ws(t,sd(s,i,e,t),n);j(r.idToken,s,"internal-error");const o=Za(r.idToken);j(o,s,"internal-error");const{sub:a}=o;return j(t.uid===a,s,"user-mismatch"),es._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&wt(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function id(t,e,n=!1){const s="signIn",i=await sd(t,s,e),r=await es._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}async function Xy(t,e){return id(Fr(t),e)}function ia(t,e,n){return Xy(Ne(t),ds.credential(e,n))}function Jy(t,e,n,s){return Ne(t).onIdTokenChanged(e,n,s)}function Zy(t,e,n){return Ne(t).beforeAuthStateChanged(e,n)}function ev(t,e,n,s){return Ne(t).onAuthStateChanged(e,n,s)}function rd(t){return Ne(t).signOut()}const gr="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class od{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(gr,"1"),this.storage.removeItem(gr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tv(){const t=Ke();return el(t)||Ur(t)}const nv=1e3,sv=10;class ad extends od{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=tv()&&Uy(),this.fallbackToPolling=Zh(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;if(n?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){const o=this.storage.getItem(s);if(e.newValue!==o)e.newValue!==null?this.storage.setItem(s,e.newValue):this.storage.removeItem(s);else if(this.localCache[s]===e.newValue&&!n)return}const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);My()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,sv):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},nv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}ad.type="LOCAL";const iv=ad;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ld extends od{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}ld.type="SESSION";const cd=ld;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rv(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xr{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new xr(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await rv(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}xr.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sl(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ov{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=sl("",20);i.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const d=h;if(d.data.eventId===c)switch(d.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(d.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function At(){return window}function av(t){At().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ud(){return typeof At().WorkerGlobalScope<"u"&&typeof At().importScripts=="function"}async function lv(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function cv(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function uv(){return ud()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hd="firebaseLocalStorageDb",hv=1,mr="firebaseLocalStorage",dd="fbase_key";class yi{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Vr(t,e){return t.transaction([mr],e?"readwrite":"readonly").objectStore(mr)}function dv(){const t=indexedDB.deleteDatabase(hd);return new yi(t).toPromise()}function ra(){const t=indexedDB.open(hd,hv);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(mr,{keyPath:dd})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(mr)?e(s):(s.close(),await dv(),e(await ra()))})})}async function Mc(t,e,n){const s=Vr(t,!0).put({[dd]:e,value:n});return new yi(s).toPromise()}async function fv(t,e){const n=Vr(t,!1).get(e),s=await new yi(n).toPromise();return s===void 0?null:s.value}function Uc(t,e){const n=Vr(t,!0).delete(e);return new yi(n).toPromise()}const pv=800,gv=3;class fd{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ra(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>gv)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return ud()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=xr._getInstance(uv()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await lv(),!this.activeServiceWorker)return;this.sender=new ov(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||cv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await ra();return await Mc(e,gr,"1"),await Uc(e,gr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>Mc(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>fv(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Uc(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=Vr(i,!1).getAll();return new yi(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),pv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}fd.type="LOCAL";const mv=fd;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yv(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}function vv(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=kt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",yv().appendChild(s)})}function wv(t){return`__${t}${Math.floor(Math.random()*1e6)}`}new pi(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bv(t,e){return e?Mt(e):(j(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class il extends tl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Kn(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Kn(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Kn(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function _v(t){return id(t.auth,new il(t),t.bypassAuthState)}function Ev(t){const{auth:e,user:n}=t;return j(n,e,"internal-error"),Yy(n,new il(t),t.bypassAuthState)}async function Iv(t){const{auth:e,user:n}=t;return j(n,e,"internal-error"),Qy(n,new il(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pd{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return _v;case"linkViaPopup":case"linkViaRedirect":return Iv;case"reauthViaPopup":case"reauthViaRedirect":return Ev;default:wt(this.auth,"internal-error")}}resolve(e){Bt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Bt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tv=new pi(2e3,1e4);class jn extends pd{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,jn.currentPopupAction&&jn.currentPopupAction.cancel(),jn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return j(e,this.auth,"internal-error"),e}async onExecution(){Bt(this.filter.length===1,"Popup operations only handle one event");const e=sl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(kt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(kt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,jn.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(kt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Tv.get())};e()}}jn.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sv="pendingRedirect",Zi=new Map;class Cv extends pd{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Zi.get(this.auth._key());if(!e){try{const s=await kv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Zi.set(this.auth._key(),e)}return this.bypassAuthState||Zi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function kv(t,e){const n=Dv(e),s=Pv(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function Av(t,e){Zi.set(t._key(),e)}function Pv(t){return Mt(t._redirectPersistence)}function Dv(t){return Ji(Sv,t.config.apiKey,t.name)}async function Nv(t,e,n=!1){const s=Fr(t),i=bv(s,e),o=await new Cv(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rv=10*60*1e3;class Ov{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Lv(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!gd(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(kt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Rv&&this.cachedEventUids.clear(),this.cachedEventUids.has(Fc(e))}saveEventToCache(e){this.cachedEventUids.add(Fc(e)),this.lastProcessedEventTime=Date.now()}}function Fc(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function gd({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Lv(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return gd(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mv(t,e={}){return gi(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Fv=/^https?/;async function xv(t){if(t.config.emulator)return;const{authorizedDomains:e}=await Mv(t);for(const n of e)try{if(Vv(n))return}catch{}wt(t,"unauthorized-domain")}function Vv(t){const e=sa(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!Fv.test(n))return!1;if(Uv.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bv=new pi(3e4,6e4);function xc(){const t=At().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function jv(t){return new Promise((e,n)=>{var s,i,r;function o(){xc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{xc(),n(kt(t,"network-request-failed"))},timeout:Bv.get()})}if(!((i=(s=At().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=At().gapi)===null||r===void 0)&&r.load)o();else{const a=wv("iframefcb");return At()[a]=()=>{gapi.load?o():n(kt(t,"network-request-failed"))},vv(`https://apis.google.com/js/api.js?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw er=null,e})}let er=null;function qv(t){return er=er||jv(t),er}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $v=new pi(5e3,15e3),Hv="__/auth/iframe",zv="emulator/auth/iframe",Kv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Wv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Gv(t){const e=t.config;j(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Ja(e,zv):`https://${t.config.authDomain}/${Hv}`,s={apiKey:e.apiKey,appName:t.name,v:fi},i=Wv.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${di(s).slice(1)}`}async function Qv(t){const e=await qv(t),n=At().gapi;return j(n,t,"internal-error"),e.open({where:document.body,url:Gv(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Kv,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=kt(t,"network-request-failed"),a=At().setTimeout(()=>{r(o)},$v.get());function l(){At().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Xv=500,Jv=600,Zv="_blank",ew="http://localhost";class Vc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function tw(t,e,n,s=Xv,i=Jv){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l=Object.assign(Object.assign({},Yv),{width:s.toString(),height:i.toString(),top:r,left:o}),c=Ke().toLowerCase();n&&(a=Gh(c)?Zv:n),Wh(c)&&(e=e||ew,l.scrollbars="yes");const u=Object.entries(l).reduce((d,[g,m])=>`${d}${g}=${m},`,"");if(Ly(c)&&a!=="_self")return nw(e||"",a),new Vc(null);const h=window.open(e||"",a,u);j(h,t,"popup-blocked");try{h.focus()}catch{}return new Vc(h)}function nw(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sw="__/auth/handler",iw="emulator/auth/handler";function Bc(t,e,n,s,i,r){j(t.config.authDomain,t,"auth-domain-config-required"),j(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:fi,eventId:i};if(e instanceof nd){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",rm(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[l,c]of Object.entries(r||{}))o[l]=c}if(e instanceof mi){const l=e.getScopes().filter(c=>c!=="");l.length>0&&(o.scopes=l.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const l of Object.keys(a))a[l]===void 0&&delete a[l];return`${rw(t)}?${di(a).slice(1)}`}function rw({config:t}){return t.emulator?Ja(t,iw):`https://${t.authDomain}/${sw}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oo="webStorageSupport";class ow{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=cd,this._completeRedirectFn=Nv,this._overrideRedirectResult=Av}async _openPopup(e,n,s,i){var r;Bt((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const o=Bc(e,n,s,sa(),i);return tw(e,o,sl())}async _openRedirect(e,n,s,i){return await this._originValidation(e),av(Bc(e,n,s,sa(),i)),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(Bt(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await Qv(e),s=new Ov(e);return n.register("authEvent",i=>(j(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Oo,{type:Oo},i=>{var r;const o=(r=i==null?void 0:i[0])===null||r===void 0?void 0:r[Oo];o!==void 0&&n(!!o),wt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=xv(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Zh()||el()||Ur()}}const aw=ow;var jc="@firebase/auth",qc="0.21.4";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lw{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cw(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}function uw(t){Zn(new Tn("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),{apiKey:r,authDomain:o}=s.options;return((a,l)=>{j(r&&!r.includes(":"),"invalid-api-key",{appName:a.name}),j(!(o!=null&&o.includes(":")),"argument-error",{appName:a.name});const c={apiKey:r,authDomain:o,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ed(t)},u=new xy(a,l,c);return yy(u,n),u})(s,i)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Zn(new Tn("auth-internal",e=>{const n=Fr(e.getProvider("auth").getImmediate());return(s=>new lw(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),tn(jc,qc,cw(t)),tn(jc,qc,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hw=5*60,dw=Oh("authIdTokenMaxAge")||hw;let $c=null;const fw=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>dw)return;const i=n==null?void 0:n.token;$c!==i&&($c=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function pw(t=Fh()){const e=Qa(t,"auth");if(e.isInitialized())return e.getImmediate();const n=my(t,{popupRedirectResolver:aw,persistence:[mv,iv,cd]}),s=Oh("authTokenSyncURL");if(s){const r=fw(s);Zy(n,r,()=>r(n.currentUser)),Jy(n,o=>r(o))}const i=Rh("auth");return i&&Vy(n,`http://${i}`),n}uw("Browser");var gw="firebase",mw="9.17.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */tn(gw,mw,"app");var yw=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},R,rl=rl||{},$=yw||self;function yr(){}function Br(t){var e=typeof t;return e=e!="object"?e:t?Array.isArray(t)?"array":e:"null",e=="array"||e=="object"&&typeof t.length=="number"}function vi(t){var e=typeof t;return e=="object"&&t!=null||e=="function"}function vw(t){return Object.prototype.hasOwnProperty.call(t,Lo)&&t[Lo]||(t[Lo]=++ww)}var Lo="closure_uid_"+(1e9*Math.random()>>>0),ww=0;function bw(t,e,n){return t.call.apply(t.bind,arguments)}function _w(t,e,n){if(!t)throw Error();if(2<arguments.length){var s=Array.prototype.slice.call(arguments,2);return function(){var i=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(i,s),t.apply(e,i)}}return function(){return t.apply(e,arguments)}}function He(t,e,n){return Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?He=bw:He=_w,He.apply(null,arguments)}function qi(t,e){var n=Array.prototype.slice.call(arguments,1);return function(){var s=n.slice();return s.push.apply(s,arguments),t.apply(this,s)}}function Ve(t,e){function n(){}n.prototype=e.prototype,t.X=e.prototype,t.prototype=new n,t.prototype.constructor=t,t.Wb=function(s,i,r){for(var o=Array(arguments.length-2),a=2;a<arguments.length;a++)o[a-2]=arguments[a];return e.prototype[i].apply(s,o)}}function un(){this.s=this.s,this.o=this.o}var Ew=0;un.prototype.s=!1;un.prototype.na=function(){!this.s&&(this.s=!0,this.M(),Ew!=0)&&vw(this)};un.prototype.M=function(){if(this.o)for(;this.o.length;)this.o.shift()()};const md=Array.prototype.indexOf?function(t,e){return Array.prototype.indexOf.call(t,e,void 0)}:function(t,e){if(typeof t=="string")return typeof e!="string"||e.length!=1?-1:t.indexOf(e,0);for(let n=0;n<t.length;n++)if(n in t&&t[n]===e)return n;return-1};function ol(t){const e=t.length;if(0<e){const n=Array(e);for(let s=0;s<e;s++)n[s]=t[s];return n}return[]}function Hc(t,e){for(let n=1;n<arguments.length;n++){const s=arguments[n];if(Br(s)){const i=t.length||0,r=s.length||0;t.length=i+r;for(let o=0;o<r;o++)t[i+o]=s[o]}else t.push(s)}}function ze(t,e){this.type=t,this.g=this.target=e,this.defaultPrevented=!1}ze.prototype.h=function(){this.defaultPrevented=!0};var Iw=function(){if(!$.addEventListener||!Object.defineProperty)return!1;var t=!1,e=Object.defineProperty({},"passive",{get:function(){t=!0}});try{$.addEventListener("test",yr,e),$.removeEventListener("test",yr,e)}catch{}return t}();function vr(t){return/^[\s\xa0]*$/.test(t)}var zc=String.prototype.trim?function(t){return t.trim()}:function(t){return/^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(t)[1]};function Mo(t,e){return t<e?-1:t>e?1:0}function jr(){var t=$.navigator;return t&&(t=t.userAgent)?t:""}function Tt(t){return jr().indexOf(t)!=-1}function al(t){return al[" "](t),t}al[" "]=yr;function Tw(t){var e=kw;return Object.prototype.hasOwnProperty.call(e,9)?e[9]:e[9]=t(9)}var Sw=Tt("Opera"),ts=Tt("Trident")||Tt("MSIE"),yd=Tt("Edge"),oa=yd||ts,vd=Tt("Gecko")&&!(jr().toLowerCase().indexOf("webkit")!=-1&&!Tt("Edge"))&&!(Tt("Trident")||Tt("MSIE"))&&!Tt("Edge"),Cw=jr().toLowerCase().indexOf("webkit")!=-1&&!Tt("Edge");function wd(){var t=$.document;return t?t.documentMode:void 0}var wr;e:{var Uo="",Fo=function(){var t=jr();if(vd)return/rv:([^\);]+)(\)|;)/.exec(t);if(yd)return/Edge\/([\d\.]+)/.exec(t);if(ts)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(t);if(Cw)return/WebKit\/(\S+)/.exec(t);if(Sw)return/(?:Version)[ \/]?(\S+)/.exec(t)}();if(Fo&&(Uo=Fo?Fo[1]:""),ts){var xo=wd();if(xo!=null&&xo>parseFloat(Uo)){wr=String(xo);break e}}wr=Uo}var kw={};function Aw(){return Tw(function(){let t=0;const e=zc(String(wr)).split("."),n=zc("9").split("."),s=Math.max(e.length,n.length);for(let o=0;t==0&&o<s;o++){var i=e[o]||"",r=n[o]||"";do{if(i=/(\d*)(\D*)(.*)/.exec(i)||["","","",""],r=/(\d*)(\D*)(.*)/.exec(r)||["","","",""],i[0].length==0&&r[0].length==0)break;t=Mo(i[1].length==0?0:parseInt(i[1],10),r[1].length==0?0:parseInt(r[1],10))||Mo(i[2].length==0,r[2].length==0)||Mo(i[2],r[2]),i=i[3],r=r[3]}while(t==0)}return 0<=t})}var aa;if($.document&&ts){var Kc=wd();aa=Kc||parseInt(wr,10)||void 0}else aa=void 0;var Pw=aa;function Ys(t,e){if(ze.call(this,t?t.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,t){var n=this.type=t.type,s=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:null;if(this.target=t.target||t.srcElement,this.g=e,e=t.relatedTarget){if(vd){e:{try{al(e.nodeName);var i=!0;break e}catch{}i=!1}i||(e=null)}}else n=="mouseover"?e=t.fromElement:n=="mouseout"&&(e=t.toElement);this.relatedTarget=e,s?(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0):(this.clientX=t.clientX!==void 0?t.clientX:t.pageX,this.clientY=t.clientY!==void 0?t.clientY:t.pageY,this.screenX=t.screenX||0,this.screenY=t.screenY||0),this.button=t.button,this.key=t.key||"",this.ctrlKey=t.ctrlKey,this.altKey=t.altKey,this.shiftKey=t.shiftKey,this.metaKey=t.metaKey,this.pointerId=t.pointerId||0,this.pointerType=typeof t.pointerType=="string"?t.pointerType:Dw[t.pointerType]||"",this.state=t.state,this.i=t,t.defaultPrevented&&Ys.X.h.call(this)}}Ve(Ys,ze);var Dw={2:"touch",3:"pen",4:"mouse"};Ys.prototype.h=function(){Ys.X.h.call(this);var t=this.i;t.preventDefault?t.preventDefault():t.returnValue=!1};var wi="closure_listenable_"+(1e6*Math.random()|0),Nw=0;function Rw(t,e,n,s,i){this.listener=t,this.proxy=null,this.src=e,this.type=n,this.capture=!!s,this.ha=i,this.key=++Nw,this.ba=this.ea=!1}function qr(t){t.ba=!0,t.listener=null,t.proxy=null,t.src=null,t.ha=null}function ll(t,e,n){for(const s in t)e.call(n,t[s],s,t)}function bd(t){const e={};for(const n in t)e[n]=t[n];return e}const Wc="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _d(t,e){let n,s;for(let i=1;i<arguments.length;i++){s=arguments[i];for(n in s)t[n]=s[n];for(let r=0;r<Wc.length;r++)n=Wc[r],Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n])}}function $r(t){this.src=t,this.g={},this.h=0}$r.prototype.add=function(t,e,n,s,i){var r=t.toString();t=this.g[r],t||(t=this.g[r]=[],this.h++);var o=ca(t,e,s,i);return-1<o?(e=t[o],n||(e.ea=!1)):(e=new Rw(e,this.src,r,!!s,i),e.ea=n,t.push(e)),e};function la(t,e){var n=e.type;if(n in t.g){var s=t.g[n],i=md(s,e),r;(r=0<=i)&&Array.prototype.splice.call(s,i,1),r&&(qr(e),t.g[n].length==0&&(delete t.g[n],t.h--))}}function ca(t,e,n,s){for(var i=0;i<t.length;++i){var r=t[i];if(!r.ba&&r.listener==e&&r.capture==!!n&&r.ha==s)return i}return-1}var cl="closure_lm_"+(1e6*Math.random()|0),Vo={};function Ed(t,e,n,s,i){if(s&&s.once)return Td(t,e,n,s,i);if(Array.isArray(e)){for(var r=0;r<e.length;r++)Ed(t,e[r],n,s,i);return null}return n=dl(n),t&&t[wi]?t.N(e,n,vi(s)?!!s.capture:!!s,i):Id(t,e,n,!1,s,i)}function Id(t,e,n,s,i,r){if(!e)throw Error("Invalid event type");var o=vi(i)?!!i.capture:!!i,a=hl(t);if(a||(t[cl]=a=new $r(t)),n=a.add(e,n,s,o,r),n.proxy)return n;if(s=Ow(),n.proxy=s,s.src=t,s.listener=n,t.addEventListener)Iw||(i=o),i===void 0&&(i=!1),t.addEventListener(e.toString(),s,i);else if(t.attachEvent)t.attachEvent(Cd(e.toString()),s);else if(t.addListener&&t.removeListener)t.addListener(s);else throw Error("addEventListener and attachEvent are unavailable.");return n}function Ow(){function t(n){return e.call(t.src,t.listener,n)}const e=Lw;return t}function Td(t,e,n,s,i){if(Array.isArray(e)){for(var r=0;r<e.length;r++)Td(t,e[r],n,s,i);return null}return n=dl(n),t&&t[wi]?t.O(e,n,vi(s)?!!s.capture:!!s,i):Id(t,e,n,!0,s,i)}function Sd(t,e,n,s,i){if(Array.isArray(e))for(var r=0;r<e.length;r++)Sd(t,e[r],n,s,i);else s=vi(s)?!!s.capture:!!s,n=dl(n),t&&t[wi]?(t=t.i,e=String(e).toString(),e in t.g&&(r=t.g[e],n=ca(r,n,s,i),-1<n&&(qr(r[n]),Array.prototype.splice.call(r,n,1),r.length==0&&(delete t.g[e],t.h--)))):t&&(t=hl(t))&&(e=t.g[e.toString()],t=-1,e&&(t=ca(e,n,s,i)),(n=-1<t?e[t]:null)&&ul(n))}function ul(t){if(typeof t!="number"&&t&&!t.ba){var e=t.src;if(e&&e[wi])la(e.i,t);else{var n=t.type,s=t.proxy;e.removeEventListener?e.removeEventListener(n,s,t.capture):e.detachEvent?e.detachEvent(Cd(n),s):e.addListener&&e.removeListener&&e.removeListener(s),(n=hl(e))?(la(n,t),n.h==0&&(n.src=null,e[cl]=null)):qr(t)}}}function Cd(t){return t in Vo?Vo[t]:Vo[t]="on"+t}function Lw(t,e){if(t.ba)t=!0;else{e=new Ys(e,this);var n=t.listener,s=t.ha||t.src;t.ea&&ul(t),t=n.call(s,e)}return t}function hl(t){return t=t[cl],t instanceof $r?t:null}var Bo="__closure_events_fn_"+(1e9*Math.random()>>>0);function dl(t){return typeof t=="function"?t:(t[Bo]||(t[Bo]=function(e){return t.handleEvent(e)}),t[Bo])}function Me(){un.call(this),this.i=new $r(this),this.P=this,this.I=null}Ve(Me,un);Me.prototype[wi]=!0;Me.prototype.removeEventListener=function(t,e,n,s){Sd(this,t,e,n,s)};function Fe(t,e){var n,s=t.I;if(s)for(n=[];s;s=s.I)n.push(s);if(t=t.P,s=e.type||e,typeof e=="string")e=new ze(e,t);else if(e instanceof ze)e.target=e.target||t;else{var i=e;e=new ze(s,t),_d(e,i)}if(i=!0,n)for(var r=n.length-1;0<=r;r--){var o=e.g=n[r];i=$i(o,s,!0,e)&&i}if(o=e.g=t,i=$i(o,s,!0,e)&&i,i=$i(o,s,!1,e)&&i,n)for(r=0;r<n.length;r++)o=e.g=n[r],i=$i(o,s,!1,e)&&i}Me.prototype.M=function(){if(Me.X.M.call(this),this.i){var t=this.i,e;for(e in t.g){for(var n=t.g[e],s=0;s<n.length;s++)qr(n[s]);delete t.g[e],t.h--}}this.I=null};Me.prototype.N=function(t,e,n,s){return this.i.add(String(t),e,!1,n,s)};Me.prototype.O=function(t,e,n,s){return this.i.add(String(t),e,!0,n,s)};function $i(t,e,n,s){if(e=t.i.g[String(e)],!e)return!0;e=e.concat();for(var i=!0,r=0;r<e.length;++r){var o=e[r];if(o&&!o.ba&&o.capture==n){var a=o.listener,l=o.ha||o.src;o.ea&&la(t.i,o),i=a.call(l,s)!==!1&&i}}return i&&!s.defaultPrevented}var fl=$.JSON.stringify;function Mw(){var t=Pd;let e=null;return t.g&&(e=t.g,t.g=t.g.next,t.g||(t.h=null),e.next=null),e}class Uw{constructor(){this.h=this.g=null}add(e,n){const s=kd.get();s.set(e,n),this.h?this.h.next=s:this.g=s,this.h=s}}var kd=new class{constructor(t,e){this.i=t,this.j=e,this.h=0,this.g=null}get(){let t;return 0<this.h?(this.h--,t=this.g,this.g=t.next,t.next=null):t=this.i(),t}}(()=>new Fw,t=>t.reset());class Fw{constructor(){this.next=this.g=this.h=null}set(e,n){this.h=e,this.g=n,this.next=null}reset(){this.next=this.g=this.h=null}}function xw(t){$.setTimeout(()=>{throw t},0)}function Ad(t,e){ua||Vw(),ha||(ua(),ha=!0),Pd.add(t,e)}var ua;function Vw(){var t=$.Promise.resolve(void 0);ua=function(){t.then(Bw)}}var ha=!1,Pd=new Uw;function Bw(){for(var t;t=Mw();){try{t.h.call(t.g)}catch(n){xw(n)}var e=kd;e.j(t),100>e.h&&(e.h++,t.next=e.g,e.g=t)}ha=!1}function Hr(t,e){Me.call(this),this.h=t||1,this.g=e||$,this.j=He(this.lb,this),this.l=Date.now()}Ve(Hr,Me);R=Hr.prototype;R.ca=!1;R.R=null;R.lb=function(){if(this.ca){var t=Date.now()-this.l;0<t&&t<.8*this.h?this.R=this.g.setTimeout(this.j,this.h-t):(this.R&&(this.g.clearTimeout(this.R),this.R=null),Fe(this,"tick"),this.ca&&(pl(this),this.start()))}};R.start=function(){this.ca=!0,this.R||(this.R=this.g.setTimeout(this.j,this.h),this.l=Date.now())};function pl(t){t.ca=!1,t.R&&(t.g.clearTimeout(t.R),t.R=null)}R.M=function(){Hr.X.M.call(this),pl(this),delete this.g};function gl(t,e,n){if(typeof t=="function")n&&(t=He(t,n));else if(t&&typeof t.handleEvent=="function")t=He(t.handleEvent,t);else throw Error("Invalid listener argument");return 2147483647<Number(e)?-1:$.setTimeout(t,e||0)}function Dd(t){t.g=gl(()=>{t.g=null,t.i&&(t.i=!1,Dd(t))},t.j);const e=t.h;t.h=null,t.m.apply(null,e)}class jw extends un{constructor(e,n){super(),this.m=e,this.j=n,this.h=null,this.i=!1,this.g=null}l(e){this.h=arguments,this.g?this.i=!0:Dd(this)}M(){super.M(),this.g&&($.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Xs(t){un.call(this),this.h=t,this.g={}}Ve(Xs,un);var Gc=[];function Nd(t,e,n,s){Array.isArray(n)||(n&&(Gc[0]=n.toString()),n=Gc);for(var i=0;i<n.length;i++){var r=Ed(e,n[i],s||t.handleEvent,!1,t.h||t);if(!r)break;t.g[r.key]=r}}function Rd(t){ll(t.g,function(e,n){this.g.hasOwnProperty(n)&&ul(e)},t),t.g={}}Xs.prototype.M=function(){Xs.X.M.call(this),Rd(this)};Xs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};function zr(){this.g=!0}zr.prototype.Aa=function(){this.g=!1};function qw(t,e,n,s,i,r){t.info(function(){if(t.g)if(r)for(var o="",a=r.split("&"),l=0;l<a.length;l++){var c=a[l].split("=");if(1<c.length){var u=c[0];c=c[1];var h=u.split("_");o=2<=h.length&&h[1]=="type"?o+(u+"="+c+"&"):o+(u+"=redacted&")}}else o=null;else o=r;return"XMLHTTP REQ ("+s+") [attempt "+i+"]: "+e+`
`+n+`
`+o})}function $w(t,e,n,s,i,r,o){t.info(function(){return"XMLHTTP RESP ("+s+") [ attempt "+i+"]: "+e+`
`+n+`
`+r+" "+o})}function qn(t,e,n,s){t.info(function(){return"XMLHTTP TEXT ("+e+"): "+zw(t,n)+(s?" "+s:"")})}function Hw(t,e){t.info(function(){return"TIMEOUT: "+e})}zr.prototype.info=function(){};function zw(t,e){if(!t.g)return e;if(!e)return null;try{var n=JSON.parse(e);if(n){for(t=0;t<n.length;t++)if(Array.isArray(n[t])){var s=n[t];if(!(2>s.length)){var i=s[1];if(Array.isArray(i)&&!(1>i.length)){var r=i[0];if(r!="noop"&&r!="stop"&&r!="close")for(var o=1;o<i.length;o++)i[o]=""}}}}return fl(n)}catch{return e}}var Nn={},Qc=null;function Kr(){return Qc=Qc||new Me}Nn.Pa="serverreachability";function Od(t){ze.call(this,Nn.Pa,t)}Ve(Od,ze);function Js(t){const e=Kr();Fe(e,new Od(e))}Nn.STAT_EVENT="statevent";function Ld(t,e){ze.call(this,Nn.STAT_EVENT,t),this.stat=e}Ve(Ld,ze);function Xe(t){const e=Kr();Fe(e,new Ld(e,t))}Nn.Qa="timingevent";function Md(t,e){ze.call(this,Nn.Qa,t),this.size=e}Ve(Md,ze);function bi(t,e){if(typeof t!="function")throw Error("Fn must not be null and must be a function");return $.setTimeout(function(){t()},e)}var Wr={NO_ERROR:0,mb:1,zb:2,yb:3,tb:4,xb:5,Ab:6,Ma:7,TIMEOUT:8,Db:9},Ud={rb:"complete",Nb:"success",Na:"error",Ma:"abort",Fb:"ready",Gb:"readystatechange",TIMEOUT:"timeout",Bb:"incrementaldata",Eb:"progress",ub:"downloadprogress",Vb:"uploadprogress"};function ml(){}ml.prototype.h=null;function Yc(t){return t.h||(t.h=t.i())}function Fd(){}var _i={OPEN:"a",qb:"b",Na:"c",Cb:"d"};function yl(){ze.call(this,"d")}Ve(yl,ze);function vl(){ze.call(this,"c")}Ve(vl,ze);var da;function Gr(){}Ve(Gr,ml);Gr.prototype.g=function(){return new XMLHttpRequest};Gr.prototype.i=function(){return{}};da=new Gr;function Ei(t,e,n,s){this.l=t,this.j=e,this.m=n,this.U=s||1,this.S=new Xs(this),this.O=Kw,t=oa?125:void 0,this.T=new Hr(t),this.H=null,this.i=!1,this.s=this.A=this.v=this.K=this.F=this.V=this.B=null,this.D=[],this.g=null,this.C=0,this.o=this.u=null,this.Y=-1,this.I=!1,this.N=0,this.L=null,this.$=this.J=this.Z=this.P=!1,this.h=new xd}function xd(){this.i=null,this.g="",this.h=!1}var Kw=45e3,fa={},br={};R=Ei.prototype;R.setTimeout=function(t){this.O=t};function pa(t,e,n){t.K=1,t.v=Yr(jt(e)),t.s=n,t.P=!0,Vd(t,null)}function Vd(t,e){t.F=Date.now(),Ii(t),t.A=jt(t.v);var n=t.A,s=t.U;Array.isArray(s)||(s=[String(s)]),Wd(n.i,"t",s),t.C=0,n=t.l.H,t.h=new xd,t.g=gf(t.l,n?e:null,!t.s),0<t.N&&(t.L=new jw(He(t.La,t,t.g),t.N)),Nd(t.S,t.g,"readystatechange",t.ib),e=t.H?bd(t.H):{},t.s?(t.u||(t.u="POST"),e["Content-Type"]="application/x-www-form-urlencoded",t.g.da(t.A,t.u,t.s,e)):(t.u="GET",t.g.da(t.A,t.u,null,e)),Js(),qw(t.j,t.u,t.A,t.m,t.U,t.s)}R.ib=function(t){t=t.target;const e=this.L;e&&Ut(t)==3?e.l():this.La(t)};R.La=function(t){try{if(t==this.g)e:{const u=Ut(this.g);var e=this.g.Ea();const h=this.g.aa();if(!(3>u)&&(u!=3||oa||this.g&&(this.h.h||this.g.fa()||eu(this.g)))){this.I||u!=4||e==7||(e==8||0>=h?Js(3):Js(2)),Qr(this);var n=this.g.aa();this.Y=n;t:if(Bd(this)){var s=eu(this.g);t="";var i=s.length,r=Ut(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){yn(this),Ls(this);var o="";break t}this.h.i=new $.TextDecoder}for(e=0;e<i;e++)this.h.h=!0,t+=this.h.i.decode(s[e],{stream:r&&e==i-1});s.splice(0,i),this.h.g+=t,this.C=0,o=this.h.g}else o=this.g.fa();if(this.i=n==200,$w(this.j,this.u,this.A,this.m,this.U,u,n),this.i){if(this.Z&&!this.J){t:{if(this.g){var a,l=this.g;if((a=l.g?l.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!vr(a)){var c=a;break t}}c=null}if(n=c)qn(this.j,this.m,n,"Initial handshake response via X-HTTP-Initial-Response"),this.J=!0,ga(this,n);else{this.i=!1,this.o=3,Xe(12),yn(this),Ls(this);break e}}this.P?(jd(this,u,o),oa&&this.i&&u==3&&(Nd(this.S,this.T,"tick",this.hb),this.T.start())):(qn(this.j,this.m,o,null),ga(this,o)),u==4&&yn(this),this.i&&!this.I&&(u==4?hf(this.l,this):(this.i=!1,Ii(this)))}else n==400&&0<o.indexOf("Unknown SID")?(this.o=3,Xe(12)):(this.o=0,Xe(13)),yn(this),Ls(this)}}}catch{}finally{}};function Bd(t){return t.g?t.u=="GET"&&t.K!=2&&t.l.Da:!1}function jd(t,e,n){let s=!0,i;for(;!t.I&&t.C<n.length;)if(i=Ww(t,n),i==br){e==4&&(t.o=4,Xe(14),s=!1),qn(t.j,t.m,null,"[Incomplete Response]");break}else if(i==fa){t.o=4,Xe(15),qn(t.j,t.m,n,"[Invalid Chunk]"),s=!1;break}else qn(t.j,t.m,i,null),ga(t,i);Bd(t)&&i!=br&&i!=fa&&(t.h.g="",t.C=0),e!=4||n.length!=0||t.h.h||(t.o=1,Xe(16),s=!1),t.i=t.i&&s,s?0<n.length&&!t.$&&(t.$=!0,e=t.l,e.g==t&&e.$&&!e.K&&(e.j.info("Great, no buffering proxy detected. Bytes received: "+n.length),Sl(e),e.K=!0,Xe(11))):(qn(t.j,t.m,n,"[Invalid Chunked Response]"),yn(t),Ls(t))}R.hb=function(){if(this.g){var t=Ut(this.g),e=this.g.fa();this.C<e.length&&(Qr(this),jd(this,t,e),this.i&&t!=4&&Ii(this))}};function Ww(t,e){var n=t.C,s=e.indexOf(`
`,n);return s==-1?br:(n=Number(e.substring(n,s)),isNaN(n)?fa:(s+=1,s+n>e.length?br:(e=e.substr(s,n),t.C=s+n,e)))}R.cancel=function(){this.I=!0,yn(this)};function Ii(t){t.V=Date.now()+t.O,qd(t,t.O)}function qd(t,e){if(t.B!=null)throw Error("WatchDog timer not null");t.B=bi(He(t.gb,t),e)}function Qr(t){t.B&&($.clearTimeout(t.B),t.B=null)}R.gb=function(){this.B=null;const t=Date.now();0<=t-this.V?(Hw(this.j,this.A),this.K!=2&&(Js(),Xe(17)),yn(this),this.o=2,Ls(this)):qd(this,this.V-t)};function Ls(t){t.l.G==0||t.I||hf(t.l,t)}function yn(t){Qr(t);var e=t.L;e&&typeof e.na=="function"&&e.na(),t.L=null,pl(t.T),Rd(t.S),t.g&&(e=t.g,t.g=null,e.abort(),e.na())}function ga(t,e){try{var n=t.l;if(n.G!=0&&(n.g==t||ma(n.h,t))){if(!t.J&&ma(n.h,t)&&n.G==3){try{var s=n.Fa.g.parse(e)}catch{s=null}if(Array.isArray(s)&&s.length==3){var i=s;if(i[0]==0){e:if(!n.u){if(n.g)if(n.g.F+3e3<t.F)Ir(n),Zr(n);else break e;Tl(n),Xe(18)}}else n.Ba=i[1],0<n.Ba-n.T&&37500>i[2]&&n.L&&n.A==0&&!n.v&&(n.v=bi(He(n.cb,n),6e3));if(1>=Yd(n.h)&&n.ja){try{n.ja()}catch{}n.ja=void 0}}else vn(n,11)}else if((t.J||n.g==t)&&Ir(n),!vr(e))for(i=n.Fa.g.parse(e),e=0;e<i.length;e++){let c=i[e];if(n.T=c[0],c=c[1],n.G==2)if(c[0]=="c"){n.I=c[1],n.ka=c[2];const u=c[3];u!=null&&(n.ma=u,n.j.info("VER="+n.ma));const h=c[4];h!=null&&(n.Ca=h,n.j.info("SVER="+n.Ca));const d=c[5];d!=null&&typeof d=="number"&&0<d&&(s=1.5*d,n.J=s,n.j.info("backChannelRequestTimeoutMs_="+s)),s=n;const g=t.g;if(g){const m=g.g?g.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(m){var r=s.h;r.g||m.indexOf("spdy")==-1&&m.indexOf("quic")==-1&&m.indexOf("h2")==-1||(r.j=r.l,r.g=new Set,r.h&&(wl(r,r.h),r.h=null))}if(s.D){const y=g.g?g.g.getResponseHeader("X-HTTP-Session-Id"):null;y&&(s.za=y,_e(s.F,s.D,y))}}n.G=3,n.l&&n.l.xa(),n.$&&(n.P=Date.now()-t.F,n.j.info("Handshake RTT: "+n.P+"ms")),s=n;var o=t;if(s.sa=pf(s,s.H?s.ka:null,s.V),o.J){Xd(s.h,o);var a=o,l=s.J;l&&a.setTimeout(l),a.B&&(Qr(a),Ii(a)),s.g=o}else cf(s);0<n.i.length&&eo(n)}else c[0]!="stop"&&c[0]!="close"||vn(n,7);else n.G==3&&(c[0]=="stop"||c[0]=="close"?c[0]=="stop"?vn(n,7):Il(n):c[0]!="noop"&&n.l&&n.l.wa(c),n.A=0)}}Js(4)}catch{}}function Gw(t){if(t.W&&typeof t.W=="function")return t.W();if(typeof Map<"u"&&t instanceof Map||typeof Set<"u"&&t instanceof Set)return Array.from(t.values());if(typeof t=="string")return t.split("");if(Br(t)){for(var e=[],n=t.length,s=0;s<n;s++)e.push(t[s]);return e}e=[],n=0;for(s in t)e[n++]=t[s];return e}function Qw(t){if(t.oa&&typeof t.oa=="function")return t.oa();if(!t.W||typeof t.W!="function"){if(typeof Map<"u"&&t instanceof Map)return Array.from(t.keys());if(!(typeof Set<"u"&&t instanceof Set)){if(Br(t)||typeof t=="string"){var e=[];t=t.length;for(var n=0;n<t;n++)e.push(n);return e}e=[],n=0;for(const s in t)e[n++]=s;return e}}}function $d(t,e){if(t.forEach&&typeof t.forEach=="function")t.forEach(e,void 0);else if(Br(t)||typeof t=="string")Array.prototype.forEach.call(t,e,void 0);else for(var n=Qw(t),s=Gw(t),i=s.length,r=0;r<i;r++)e.call(void 0,s[r],n&&n[r],t)}var Hd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Yw(t,e){if(t){t=t.split("&");for(var n=0;n<t.length;n++){var s=t[n].indexOf("="),i=null;if(0<=s){var r=t[n].substring(0,s);i=t[n].substring(s+1)}else r=t[n];e(r,i?decodeURIComponent(i.replace(/\+/g," ")):"")}}}function En(t,e){if(this.g=this.s=this.j="",this.m=null,this.o=this.l="",this.h=!1,t instanceof En){this.h=e!==void 0?e:t.h,_r(this,t.j),this.s=t.s,this.g=t.g,Er(this,t.m),this.l=t.l,e=t.i;var n=new Zs;n.i=e.i,e.g&&(n.g=new Map(e.g),n.h=e.h),Xc(this,n),this.o=t.o}else t&&(n=String(t).match(Hd))?(this.h=!!e,_r(this,n[1]||"",!0),this.s=As(n[2]||""),this.g=As(n[3]||"",!0),Er(this,n[4]),this.l=As(n[5]||"",!0),Xc(this,n[6]||"",!0),this.o=As(n[7]||"")):(this.h=!!e,this.i=new Zs(null,this.h))}En.prototype.toString=function(){var t=[],e=this.j;e&&t.push(Ps(e,Jc,!0),":");var n=this.g;return(n||e=="file")&&(t.push("//"),(e=this.s)&&t.push(Ps(e,Jc,!0),"@"),t.push(encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n=this.m,n!=null&&t.push(":",String(n))),(n=this.l)&&(this.g&&n.charAt(0)!="/"&&t.push("/"),t.push(Ps(n,n.charAt(0)=="/"?Zw:Jw,!0))),(n=this.i.toString())&&t.push("?",n),(n=this.o)&&t.push("#",Ps(n,tb)),t.join("")};function jt(t){return new En(t)}function _r(t,e,n){t.j=n?As(e,!0):e,t.j&&(t.j=t.j.replace(/:$/,""))}function Er(t,e){if(e){if(e=Number(e),isNaN(e)||0>e)throw Error("Bad port number "+e);t.m=e}else t.m=null}function Xc(t,e,n){e instanceof Zs?(t.i=e,nb(t.i,t.h)):(n||(e=Ps(e,eb)),t.i=new Zs(e,t.h))}function _e(t,e,n){t.i.set(e,n)}function Yr(t){return _e(t,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),t}function As(t,e){return t?e?decodeURI(t.replace(/%25/g,"%2525")):decodeURIComponent(t):""}function Ps(t,e,n){return typeof t=="string"?(t=encodeURI(t).replace(e,Xw),n&&(t=t.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),t):null}function Xw(t){return t=t.charCodeAt(0),"%"+(t>>4&15).toString(16)+(t&15).toString(16)}var Jc=/[#\/\?@]/g,Jw=/[#\?:]/g,Zw=/[#\?]/g,eb=/[#\?@]/g,tb=/#/g;function Zs(t,e){this.h=this.g=null,this.i=t||null,this.j=!!e}function hn(t){t.g||(t.g=new Map,t.h=0,t.i&&Yw(t.i,function(e,n){t.add(decodeURIComponent(e.replace(/\+/g," ")),n)}))}R=Zs.prototype;R.add=function(t,e){hn(this),this.i=null,t=fs(this,t);var n=this.g.get(t);return n||this.g.set(t,n=[]),n.push(e),this.h+=1,this};function zd(t,e){hn(t),e=fs(t,e),t.g.has(e)&&(t.i=null,t.h-=t.g.get(e).length,t.g.delete(e))}function Kd(t,e){return hn(t),e=fs(t,e),t.g.has(e)}R.forEach=function(t,e){hn(this),this.g.forEach(function(n,s){n.forEach(function(i){t.call(e,i,s,this)},this)},this)};R.oa=function(){hn(this);const t=Array.from(this.g.values()),e=Array.from(this.g.keys()),n=[];for(let s=0;s<e.length;s++){const i=t[s];for(let r=0;r<i.length;r++)n.push(e[s])}return n};R.W=function(t){hn(this);let e=[];if(typeof t=="string")Kd(this,t)&&(e=e.concat(this.g.get(fs(this,t))));else{t=Array.from(this.g.values());for(let n=0;n<t.length;n++)e=e.concat(t[n])}return e};R.set=function(t,e){return hn(this),this.i=null,t=fs(this,t),Kd(this,t)&&(this.h-=this.g.get(t).length),this.g.set(t,[e]),this.h+=1,this};R.get=function(t,e){return t?(t=this.W(t),0<t.length?String(t[0]):e):e};function Wd(t,e,n){zd(t,e),0<n.length&&(t.i=null,t.g.set(fs(t,e),ol(n)),t.h+=n.length)}R.toString=function(){if(this.i)return this.i;if(!this.g)return"";const t=[],e=Array.from(this.g.keys());for(var n=0;n<e.length;n++){var s=e[n];const r=encodeURIComponent(String(s)),o=this.W(s);for(s=0;s<o.length;s++){var i=r;o[s]!==""&&(i+="="+encodeURIComponent(String(o[s]))),t.push(i)}}return this.i=t.join("&")};function fs(t,e){return e=String(e),t.j&&(e=e.toLowerCase()),e}function nb(t,e){e&&!t.j&&(hn(t),t.i=null,t.g.forEach(function(n,s){var i=s.toLowerCase();s!=i&&(zd(this,s),Wd(this,i,n))},t)),t.j=e}var sb=class{constructor(e,n){this.h=e,this.g=n}};function Gd(t){this.l=t||ib,$.PerformanceNavigationTiming?(t=$.performance.getEntriesByType("navigation"),t=0<t.length&&(t[0].nextHopProtocol=="hq"||t[0].nextHopProtocol=="h2")):t=!!($.g&&$.g.Ga&&$.g.Ga()&&$.g.Ga().$b),this.j=t?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}var ib=10;function Qd(t){return t.h?!0:t.g?t.g.size>=t.j:!1}function Yd(t){return t.h?1:t.g?t.g.size:0}function ma(t,e){return t.h?t.h==e:t.g?t.g.has(e):!1}function wl(t,e){t.g?t.g.add(e):t.h=e}function Xd(t,e){t.h&&t.h==e?t.h=null:t.g&&t.g.has(e)&&t.g.delete(e)}Gd.prototype.cancel=function(){if(this.i=Jd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const t of this.g.values())t.cancel();this.g.clear()}};function Jd(t){if(t.h!=null)return t.i.concat(t.h.D);if(t.g!=null&&t.g.size!==0){let e=t.i;for(const n of t.g.values())e=e.concat(n.D);return e}return ol(t.i)}function bl(){}bl.prototype.stringify=function(t){return $.JSON.stringify(t,void 0)};bl.prototype.parse=function(t){return $.JSON.parse(t,void 0)};function rb(){this.g=new bl}function ob(t,e,n){const s=n||"";try{$d(t,function(i,r){let o=i;vi(i)&&(o=fl(i)),e.push(s+r+"="+encodeURIComponent(o))})}catch(i){throw e.push(s+"type="+encodeURIComponent("_badmap")),i}}function ab(t,e){const n=new zr;if($.Image){const s=new Image;s.onload=qi(Hi,n,s,"TestLoadImage: loaded",!0,e),s.onerror=qi(Hi,n,s,"TestLoadImage: error",!1,e),s.onabort=qi(Hi,n,s,"TestLoadImage: abort",!1,e),s.ontimeout=qi(Hi,n,s,"TestLoadImage: timeout",!1,e),$.setTimeout(function(){s.ontimeout&&s.ontimeout()},1e4),s.src=t}else e(!1)}function Hi(t,e,n,s,i){try{e.onload=null,e.onerror=null,e.onabort=null,e.ontimeout=null,i(s)}catch{}}function Ti(t){this.l=t.ac||null,this.j=t.jb||!1}Ve(Ti,ml);Ti.prototype.g=function(){return new Xr(this.l,this.j)};Ti.prototype.i=function(t){return function(){return t}}({});function Xr(t,e){Me.call(this),this.D=t,this.u=e,this.m=void 0,this.readyState=_l,this.status=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.v=new Headers,this.h=null,this.C="GET",this.B="",this.g=!1,this.A=this.j=this.l=null}Ve(Xr,Me);var _l=0;R=Xr.prototype;R.open=function(t,e){if(this.readyState!=_l)throw this.abort(),Error("Error reopening a connection");this.C=t,this.B=e,this.readyState=1,ei(this)};R.send=function(t){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const e={headers:this.v,method:this.C,credentials:this.m,cache:void 0};t&&(e.body=t),(this.D||$).fetch(new Request(this.B,e)).then(this.Wa.bind(this),this.ga.bind(this))};R.abort=function(){this.response=this.responseText="",this.v=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Si(this)),this.readyState=_l};R.Wa=function(t){if(this.g&&(this.l=t,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=t.headers,this.readyState=2,ei(this)),this.g&&(this.readyState=3,ei(this),this.g)))if(this.responseType==="arraybuffer")t.arrayBuffer().then(this.Ua.bind(this),this.ga.bind(this));else if(typeof $.ReadableStream<"u"&&"body"in t){if(this.j=t.body.getReader(),this.u){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.A=new TextDecoder;Zd(this)}else t.text().then(this.Va.bind(this),this.ga.bind(this))};function Zd(t){t.j.read().then(t.Ta.bind(t)).catch(t.ga.bind(t))}R.Ta=function(t){if(this.g){if(this.u&&t.value)this.response.push(t.value);else if(!this.u){var e=t.value?t.value:new Uint8Array(0);(e=this.A.decode(e,{stream:!t.done}))&&(this.response=this.responseText+=e)}t.done?Si(this):ei(this),this.readyState==3&&Zd(this)}};R.Va=function(t){this.g&&(this.response=this.responseText=t,Si(this))};R.Ua=function(t){this.g&&(this.response=t,Si(this))};R.ga=function(){this.g&&Si(this)};function Si(t){t.readyState=4,t.l=null,t.j=null,t.A=null,ei(t)}R.setRequestHeader=function(t,e){this.v.append(t,e)};R.getResponseHeader=function(t){return this.h&&this.h.get(t.toLowerCase())||""};R.getAllResponseHeaders=function(){if(!this.h)return"";const t=[],e=this.h.entries();for(var n=e.next();!n.done;)n=n.value,t.push(n[0]+": "+n[1]),n=e.next();return t.join(`\r
`)};function ei(t){t.onreadystatechange&&t.onreadystatechange.call(t)}Object.defineProperty(Xr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(t){this.m=t?"include":"same-origin"}});var lb=$.JSON.parse;function Ie(t){Me.call(this),this.headers=new Map,this.u=t||null,this.h=!1,this.C=this.g=null,this.H="",this.m=0,this.j="",this.l=this.F=this.v=this.D=!1,this.B=0,this.A=null,this.J=ef,this.K=this.L=!1}Ve(Ie,Me);var ef="",cb=/^https?$/i,ub=["POST","PUT"];R=Ie.prototype;R.Ka=function(t){this.L=t};R.da=function(t,e,n,s){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.H+"; newUri="+t);e=e?e.toUpperCase():"GET",this.H=t,this.j="",this.m=0,this.D=!1,this.h=!0,this.g=this.u?this.u.g():da.g(),this.C=this.u?Yc(this.u):Yc(da),this.g.onreadystatechange=He(this.Ha,this);try{this.F=!0,this.g.open(e,String(t),!0),this.F=!1}catch(r){Zc(this,r);return}if(t=n||"",n=new Map(this.headers),s)if(Object.getPrototypeOf(s)===Object.prototype)for(var i in s)n.set(i,s[i]);else if(typeof s.keys=="function"&&typeof s.get=="function")for(const r of s.keys())n.set(r,s.get(r));else throw Error("Unknown input type for opt_headers: "+String(s));s=Array.from(n.keys()).find(r=>r.toLowerCase()=="content-type"),i=$.FormData&&t instanceof $.FormData,!(0<=md(ub,e))||s||i||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[r,o]of n)this.g.setRequestHeader(r,o);this.J&&(this.g.responseType=this.J),"withCredentials"in this.g&&this.g.withCredentials!==this.L&&(this.g.withCredentials=this.L);try{sf(this),0<this.B&&((this.K=hb(this.g))?(this.g.timeout=this.B,this.g.ontimeout=He(this.qa,this)):this.A=gl(this.qa,this.B,this)),this.v=!0,this.g.send(t),this.v=!1}catch(r){Zc(this,r)}};function hb(t){return ts&&Aw()&&typeof t.timeout=="number"&&t.ontimeout!==void 0}R.qa=function(){typeof rl<"u"&&this.g&&(this.j="Timed out after "+this.B+"ms, aborting",this.m=8,Fe(this,"timeout"),this.abort(8))};function Zc(t,e){t.h=!1,t.g&&(t.l=!0,t.g.abort(),t.l=!1),t.j=e,t.m=5,tf(t),Jr(t)}function tf(t){t.D||(t.D=!0,Fe(t,"complete"),Fe(t,"error"))}R.abort=function(t){this.g&&this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1,this.m=t||7,Fe(this,"complete"),Fe(this,"abort"),Jr(this))};R.M=function(){this.g&&(this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1),Jr(this,!0)),Ie.X.M.call(this)};R.Ha=function(){this.s||(this.F||this.v||this.l?nf(this):this.fb())};R.fb=function(){nf(this)};function nf(t){if(t.h&&typeof rl<"u"&&(!t.C[1]||Ut(t)!=4||t.aa()!=2)){if(t.v&&Ut(t)==4)gl(t.Ha,0,t);else if(Fe(t,"readystatechange"),Ut(t)==4){t.h=!1;try{const a=t.aa();e:switch(a){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var e=!0;break e;default:e=!1}var n;if(!(n=e)){var s;if(s=a===0){var i=String(t.H).match(Hd)[1]||null;if(!i&&$.self&&$.self.location){var r=$.self.location.protocol;i=r.substr(0,r.length-1)}s=!cb.test(i?i.toLowerCase():"")}n=s}if(n)Fe(t,"complete"),Fe(t,"success");else{t.m=6;try{var o=2<Ut(t)?t.g.statusText:""}catch{o=""}t.j=o+" ["+t.aa()+"]",tf(t)}}finally{Jr(t)}}}}function Jr(t,e){if(t.g){sf(t);const n=t.g,s=t.C[0]?yr:null;t.g=null,t.C=null,e||Fe(t,"ready");try{n.onreadystatechange=s}catch{}}}function sf(t){t.g&&t.K&&(t.g.ontimeout=null),t.A&&($.clearTimeout(t.A),t.A=null)}function Ut(t){return t.g?t.g.readyState:0}R.aa=function(){try{return 2<Ut(this)?this.g.status:-1}catch{return-1}};R.fa=function(){try{return this.g?this.g.responseText:""}catch{return""}};R.Sa=function(t){if(this.g){var e=this.g.responseText;return t&&e.indexOf(t)==0&&(e=e.substring(t.length)),lb(e)}};function eu(t){try{if(!t.g)return null;if("response"in t.g)return t.g.response;switch(t.J){case ef:case"text":return t.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in t.g)return t.g.mozResponseArrayBuffer}return null}catch{return null}}R.Ea=function(){return this.m};R.Oa=function(){return typeof this.j=="string"?this.j:String(this.j)};function rf(t){let e="";return ll(t,function(n,s){e+=s,e+=":",e+=n,e+=`\r
`}),e}function El(t,e,n){e:{for(s in n){var s=!1;break e}s=!0}s||(n=rf(n),typeof t=="string"?n!=null&&encodeURIComponent(String(n)):_e(t,e,n))}function Ss(t,e,n){return n&&n.internalChannelParams&&n.internalChannelParams[t]||e}function of(t){this.Ca=0,this.i=[],this.j=new zr,this.ka=this.sa=this.F=this.V=this.g=this.za=this.D=this.ia=this.o=this.S=this.s=null,this.ab=this.U=0,this.Za=Ss("failFast",!1,t),this.L=this.v=this.u=this.m=this.l=null,this.Y=!0,this.pa=this.Ba=this.T=-1,this.Z=this.A=this.C=0,this.Xa=Ss("baseRetryDelayMs",5e3,t),this.bb=Ss("retryDelaySeedMs",1e4,t),this.$a=Ss("forwardChannelMaxRetries",2,t),this.ta=Ss("forwardChannelRequestTimeoutMs",2e4,t),this.ra=t&&t.xmlHttpFactory||void 0,this.Da=t&&t.Zb||!1,this.J=void 0,this.H=t&&t.supportsCrossDomainXhr||!1,this.I="",this.h=new Gd(t&&t.concurrentRequestLimit),this.Fa=new rb,this.O=t&&t.fastHandshake||!1,this.N=t&&t.encodeInitMessageHeaders||!1,this.O&&this.N&&(this.N=!1),this.Ya=t&&t.Xb||!1,t&&t.Aa&&this.j.Aa(),t&&t.forceLongPolling&&(this.Y=!1),this.$=!this.O&&this.Y&&t&&t.detectBufferingProxy||!1,this.ja=void 0,this.P=0,this.K=!1,this.la=this.B=null}R=of.prototype;R.ma=8;R.G=1;function Il(t){if(af(t),t.G==3){var e=t.U++,n=jt(t.F);_e(n,"SID",t.I),_e(n,"RID",e),_e(n,"TYPE","terminate"),Ci(t,n),e=new Ei(t,t.j,e,void 0),e.K=2,e.v=Yr(jt(n)),n=!1,$.navigator&&$.navigator.sendBeacon&&(n=$.navigator.sendBeacon(e.v.toString(),"")),!n&&$.Image&&(new Image().src=e.v,n=!0),n||(e.g=gf(e.l,null),e.g.da(e.v)),e.F=Date.now(),Ii(e)}ff(t)}function Zr(t){t.g&&(Sl(t),t.g.cancel(),t.g=null)}function af(t){Zr(t),t.u&&($.clearTimeout(t.u),t.u=null),Ir(t),t.h.cancel(),t.m&&(typeof t.m=="number"&&$.clearTimeout(t.m),t.m=null)}function eo(t){Qd(t.h)||t.m||(t.m=!0,Ad(t.Ja,t),t.C=0)}function db(t,e){return Yd(t.h)>=t.h.j-(t.m?1:0)?!1:t.m?(t.i=e.D.concat(t.i),!0):t.G==1||t.G==2||t.C>=(t.Za?0:t.$a)?!1:(t.m=bi(He(t.Ja,t,e),df(t,t.C)),t.C++,!0)}R.Ja=function(t){if(this.m)if(this.m=null,this.G==1){if(!t){this.U=Math.floor(1e5*Math.random()),t=this.U++;const i=new Ei(this,this.j,t,void 0);let r=this.s;if(this.S&&(r?(r=bd(r),_d(r,this.S)):r=this.S),this.o!==null||this.N||(i.H=r,r=null),this.O)e:{for(var e=0,n=0;n<this.i.length;n++){t:{var s=this.i[n];if("__data__"in s.g&&(s=s.g.__data__,typeof s=="string")){s=s.length;break t}s=void 0}if(s===void 0)break;if(e+=s,4096<e){e=n;break e}if(e===4096||n===this.i.length-1){e=n+1;break e}}e=1e3}else e=1e3;e=lf(this,i,e),n=jt(this.F),_e(n,"RID",t),_e(n,"CVER",22),this.D&&_e(n,"X-HTTP-Session-Id",this.D),Ci(this,n),r&&(this.N?e="headers="+encodeURIComponent(String(rf(r)))+"&"+e:this.o&&El(n,this.o,r)),wl(this.h,i),this.Ya&&_e(n,"TYPE","init"),this.O?(_e(n,"$req",e),_e(n,"SID","null"),i.Z=!0,pa(i,n,null)):pa(i,n,e),this.G=2}}else this.G==3&&(t?tu(this,t):this.i.length==0||Qd(this.h)||tu(this))};function tu(t,e){var n;e?n=e.m:n=t.U++;const s=jt(t.F);_e(s,"SID",t.I),_e(s,"RID",n),_e(s,"AID",t.T),Ci(t,s),t.o&&t.s&&El(s,t.o,t.s),n=new Ei(t,t.j,n,t.C+1),t.o===null&&(n.H=t.s),e&&(t.i=e.D.concat(t.i)),e=lf(t,n,1e3),n.setTimeout(Math.round(.5*t.ta)+Math.round(.5*t.ta*Math.random())),wl(t.h,n),pa(n,s,e)}function Ci(t,e){t.ia&&ll(t.ia,function(n,s){_e(e,s,n)}),t.l&&$d({},function(n,s){_e(e,s,n)})}function lf(t,e,n){n=Math.min(t.i.length,n);var s=t.l?He(t.l.Ra,t.l,t):null;e:{var i=t.i;let r=-1;for(;;){const o=["count="+n];r==-1?0<n?(r=i[0].h,o.push("ofs="+r)):r=0:o.push("ofs="+r);let a=!0;for(let l=0;l<n;l++){let c=i[l].h;const u=i[l].g;if(c-=r,0>c)r=Math.max(0,i[l].h-100),a=!1;else try{ob(u,o,"req"+c+"_")}catch{s&&s(u)}}if(a){s=o.join("&");break e}}}return t=t.i.splice(0,n),e.D=t,s}function cf(t){t.g||t.u||(t.Z=1,Ad(t.Ia,t),t.A=0)}function Tl(t){return t.g||t.u||3<=t.A?!1:(t.Z++,t.u=bi(He(t.Ia,t),df(t,t.A)),t.A++,!0)}R.Ia=function(){if(this.u=null,uf(this),this.$&&!(this.K||this.g==null||0>=this.P)){var t=2*this.P;this.j.info("BP detection timer enabled: "+t),this.B=bi(He(this.eb,this),t)}};R.eb=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.L=!1,this.K=!0,Xe(10),Zr(this),uf(this))};function Sl(t){t.B!=null&&($.clearTimeout(t.B),t.B=null)}function uf(t){t.g=new Ei(t,t.j,"rpc",t.Z),t.o===null&&(t.g.H=t.s),t.g.N=0;var e=jt(t.sa);_e(e,"RID","rpc"),_e(e,"SID",t.I),_e(e,"CI",t.L?"0":"1"),_e(e,"AID",t.T),_e(e,"TYPE","xmlhttp"),Ci(t,e),t.o&&t.s&&El(e,t.o,t.s),t.J&&t.g.setTimeout(t.J);var n=t.g;t=t.ka,n.K=1,n.v=Yr(jt(e)),n.s=null,n.P=!0,Vd(n,t)}R.cb=function(){this.v!=null&&(this.v=null,Zr(this),Tl(this),Xe(19))};function Ir(t){t.v!=null&&($.clearTimeout(t.v),t.v=null)}function hf(t,e){var n=null;if(t.g==e){Ir(t),Sl(t),t.g=null;var s=2}else if(ma(t.h,e))n=e.D,Xd(t.h,e),s=1;else return;if(t.G!=0){if(t.pa=e.Y,e.i)if(s==1){n=e.s?e.s.length:0,e=Date.now()-e.F;var i=t.C;s=Kr(),Fe(s,new Md(s,n)),eo(t)}else cf(t);else if(i=e.o,i==3||i==0&&0<t.pa||!(s==1&&db(t,e)||s==2&&Tl(t)))switch(n&&0<n.length&&(e=t.h,e.i=e.i.concat(n)),i){case 1:vn(t,5);break;case 4:vn(t,10);break;case 3:vn(t,6);break;default:vn(t,2)}}}function df(t,e){let n=t.Xa+Math.floor(Math.random()*t.bb);return t.l||(n*=2),n*e}function vn(t,e){if(t.j.info("Error code "+e),e==2){var n=null;t.l&&(n=null);var s=He(t.kb,t);n||(n=new En("//www.google.com/images/cleardot.gif"),$.location&&$.location.protocol=="http"||_r(n,"https"),Yr(n)),ab(n.toString(),s)}else Xe(2);t.G=0,t.l&&t.l.va(e),ff(t),af(t)}R.kb=function(t){t?(this.j.info("Successfully pinged google.com"),Xe(2)):(this.j.info("Failed to ping google.com"),Xe(1))};function ff(t){if(t.G=0,t.la=[],t.l){const e=Jd(t.h);(e.length!=0||t.i.length!=0)&&(Hc(t.la,e),Hc(t.la,t.i),t.h.i.length=0,ol(t.i),t.i.length=0),t.l.ua()}}function pf(t,e,n){var s=n instanceof En?jt(n):new En(n,void 0);if(s.g!="")e&&(s.g=e+"."+s.g),Er(s,s.m);else{var i=$.location;s=i.protocol,e=e?e+"."+i.hostname:i.hostname,i=+i.port;var r=new En(null,void 0);s&&_r(r,s),e&&(r.g=e),i&&Er(r,i),n&&(r.l=n),s=r}return n=t.D,e=t.za,n&&e&&_e(s,n,e),_e(s,"VER",t.ma),Ci(t,s),s}function gf(t,e,n){if(e&&!t.H)throw Error("Can't create secondary domain capable XhrIo object.");return e=n&&t.Da&&!t.ra?new Ie(new Ti({jb:!0})):new Ie(t.ra),e.Ka(t.H),e}function mf(){}R=mf.prototype;R.xa=function(){};R.wa=function(){};R.va=function(){};R.ua=function(){};R.Ra=function(){};function Tr(){if(ts&&!(10<=Number(Pw)))throw Error("Environmental error: no available transport.")}Tr.prototype.g=function(t,e){return new ct(t,e)};function ct(t,e){Me.call(this),this.g=new of(e),this.l=t,this.h=e&&e.messageUrlParams||null,t=e&&e.messageHeaders||null,e&&e.clientProtocolHeaderRequired&&(t?t["X-Client-Protocol"]="webchannel":t={"X-Client-Protocol":"webchannel"}),this.g.s=t,t=e&&e.initMessageHeaders||null,e&&e.messageContentType&&(t?t["X-WebChannel-Content-Type"]=e.messageContentType:t={"X-WebChannel-Content-Type":e.messageContentType}),e&&e.ya&&(t?t["X-WebChannel-Client-Profile"]=e.ya:t={"X-WebChannel-Client-Profile":e.ya}),this.g.S=t,(t=e&&e.Yb)&&!vr(t)&&(this.g.o=t),this.A=e&&e.supportsCrossDomainXhr||!1,this.v=e&&e.sendRawJson||!1,(e=e&&e.httpSessionIdParam)&&!vr(e)&&(this.g.D=e,t=this.h,t!==null&&e in t&&(t=this.h,e in t&&delete t[e])),this.j=new ps(this)}Ve(ct,Me);ct.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.H=!0);var t=this.g,e=this.l,n=this.h||void 0;Xe(0),t.V=e,t.ia=n||{},t.L=t.Y,t.F=pf(t,null,t.V),eo(t)};ct.prototype.close=function(){Il(this.g)};ct.prototype.u=function(t){var e=this.g;if(typeof t=="string"){var n={};n.__data__=t,t=n}else this.v&&(n={},n.__data__=fl(t),t=n);e.i.push(new sb(e.ab++,t)),e.G==3&&eo(e)};ct.prototype.M=function(){this.g.l=null,delete this.j,Il(this.g),delete this.g,ct.X.M.call(this)};function yf(t){yl.call(this);var e=t.__sm__;if(e){e:{for(const n in e){t=n;break e}t=void 0}(this.i=t)&&(t=this.i,e=e!==null&&t in e?e[t]:void 0),this.data=e}else this.data=t}Ve(yf,yl);function vf(){vl.call(this),this.status=1}Ve(vf,vl);function ps(t){this.g=t}Ve(ps,mf);ps.prototype.xa=function(){Fe(this.g,"a")};ps.prototype.wa=function(t){Fe(this.g,new yf(t))};ps.prototype.va=function(t){Fe(this.g,new vf)};ps.prototype.ua=function(){Fe(this.g,"b")};Tr.prototype.createWebChannel=Tr.prototype.g;ct.prototype.send=ct.prototype.u;ct.prototype.open=ct.prototype.m;ct.prototype.close=ct.prototype.close;Wr.NO_ERROR=0;Wr.TIMEOUT=8;Wr.HTTP_ERROR=6;Ud.COMPLETE="complete";Fd.EventType=_i;_i.OPEN="a";_i.CLOSE="b";_i.ERROR="c";_i.MESSAGE="d";Me.prototype.listen=Me.prototype.N;Ie.prototype.listenOnce=Ie.prototype.O;Ie.prototype.getLastError=Ie.prototype.Oa;Ie.prototype.getLastErrorCode=Ie.prototype.Ea;Ie.prototype.getStatus=Ie.prototype.aa;Ie.prototype.getResponseJson=Ie.prototype.Sa;Ie.prototype.getResponseText=Ie.prototype.fa;Ie.prototype.send=Ie.prototype.da;Ie.prototype.setWithCredentials=Ie.prototype.Ka;var fb=function(){return new Tr},pb=function(){return Kr()},jo=Wr,gb=Ud,mb=Nn,nu={sb:0,vb:1,wb:2,Pb:3,Ub:4,Rb:5,Sb:6,Qb:7,Ob:8,Tb:9,PROXY:10,NOPROXY:11,Mb:12,Ib:13,Jb:14,Hb:15,Kb:16,Lb:17,ob:18,nb:19,pb:20},yb=Ti,zi=Fd,vb=Ie;const su="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Be{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Be.UNAUTHENTICATED=new Be(null),Be.GOOGLE_CREDENTIALS=new Be("google-credentials-uid"),Be.FIRST_PARTY=new Be("first-party-uid"),Be.MOCK_USER=new Be("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let gs="9.17.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kn=new Wa("@firebase/firestore");function iu(){return kn.logLevel}function M(t,...e){if(kn.logLevel<=le.DEBUG){const n=e.map(Cl);kn.debug(`Firestore (${gs}): ${t}`,...n)}}function qt(t,...e){if(kn.logLevel<=le.ERROR){const n=e.map(Cl);kn.error(`Firestore (${gs}): ${t}`,...n)}}function ya(t,...e){if(kn.logLevel<=le.WARN){const n=e.map(Cl);kn.warn(`Firestore (${gs}): ${t}`,...n)}}function Cl(t){if(typeof t=="string")return t;try{return e=t,JSON.stringify(e)}catch{return t}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q(t="Unexpected state"){const e=`FIRESTORE (${gs}) INTERNAL ASSERTION FAILED: `+t;throw qt(e),new Error(e)}function ye(t,e){t||q()}function Q(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class D extends zt{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nn{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wf{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class wb{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Be.UNAUTHENTICATED))}shutdown(){}}class bb{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class _b{constructor(e){this.t=e,this.currentUser=Be.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){let s=this.i;const i=l=>this.i!==s?(s=this.i,n(l)):Promise.resolve();let r=new nn;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new nn,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const l=r;e.enqueueRetryable(async()=>{await l.promise,await i(this.currentUser)})},a=l=>{M("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.auth.addAuthTokenListener(this.o),o()};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(M("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new nn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(s=>this.i!==e?(M("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ye(typeof s.accessToken=="string"),new wf(s.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const e=this.auth&&this.auth.getUid();return ye(e===null||typeof e=="string"),new Be(e)}}class Eb{constructor(e,n,s,i){this.h=e,this.l=n,this.m=s,this.g=i,this.type="FirstParty",this.user=Be.FIRST_PARTY,this.p=new Map}I(){return this.g?this.g():(ye(!(typeof this.h!="object"||this.h===null||!this.h.auth||!this.h.auth.getAuthHeaderValueForFirstParty)),this.h.auth.getAuthHeaderValueForFirstParty([]))}get headers(){this.p.set("X-Goog-AuthUser",this.l);const e=this.I();return e&&this.p.set("Authorization",e),this.m&&this.p.set("X-Goog-Iam-Authorization-Token",this.m),this.p}}class Ib{constructor(e,n,s,i){this.h=e,this.l=n,this.m=s,this.g=i}getToken(){return Promise.resolve(new Eb(this.h,this.l,this.m,this.g))}start(e,n){e.enqueueRetryable(()=>n(Be.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Tb{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Sb{constructor(e){this.T=e,this.forceRefresh=!1,this.appCheck=null,this.A=null}start(e,n){const s=r=>{r.error!=null&&M("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);const o=r.token!==this.A;return this.A=r.token,M("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable(()=>s(r))};const i=r=>{M("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.appCheck.addTokenListener(this.o)};this.T.onInit(r=>i(r)),setTimeout(()=>{if(!this.appCheck){const r=this.T.getImmediate({optional:!0});r?i(r):M("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ye(typeof n.token=="string"),this.A=n.token,new Tb(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cb(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let s=0;s<t;s++)n[s]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bf{static R(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/e.length)*e.length;let s="";for(;s.length<20;){const i=Cb(40);for(let r=0;r<i.length;++r)s.length<20&&i[r]<n&&(s+=e.charAt(i[r]%e.length))}return s}}function ce(t,e){return t<e?-1:t>e?1:0}function ns(t,e,n){return t.length===e.length&&t.every((s,i)=>n(s,e[i]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pe{constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new D(E.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new D(E.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<-62135596800)throw new D(E.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new D(E.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Pe.fromMillis(Date.now())}static fromDate(e){return Pe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),s=Math.floor(1e6*(e-1e3*n));return new Pe(n,s)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ce(this.nanoseconds,e.nanoseconds):ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K{constructor(e){this.timestamp=e}static fromTimestamp(e){return new K(e)}static min(){return new K(new Pe(0,0))}static max(){return new K(new Pe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ti{constructor(e,n,s){n===void 0?n=0:n>e.length&&q(),s===void 0?s=e.length-n:s>e.length-n&&q(),this.segments=e,this.offset=n,this.len=s}get length(){return this.len}isEqual(e){return ti.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof ti?e.forEach(s=>{n.push(s)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,s=this.limit();n<s;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const s=Math.min(e.length,n.length);for(let i=0;i<s;i++){const r=e.get(i),o=n.get(i);if(r<o)return-1;if(r>o)return 1}return e.length<n.length?-1:e.length>n.length?1:0}}class we extends ti{construct(e,n,s){return new we(e,n,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}static fromString(...e){const n=[];for(const s of e){if(s.indexOf("//")>=0)throw new D(E.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);n.push(...s.split("/").filter(i=>i.length>0))}return new we(n)}static emptyPath(){return new we([])}}const kb=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class qe extends ti{construct(e,n,s){return new qe(e,n,s)}static isValidIdentifier(e){return kb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),qe.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new qe(["__name__"])}static fromServerFormat(e){const n=[];let s="",i=0;const r=()=>{if(s.length===0)throw new D(E.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(s),s=""};let o=!1;for(;i<e.length;){const a=e[i];if(a==="\\"){if(i+1===e.length)throw new D(E.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new D(E.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,i+=2}else a==="`"?(o=!o,i++):a!=="."||o?(s+=a,i++):(r(),i++)}if(r(),o)throw new D(E.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new qe(n)}static emptyPath(){return new qe([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{constructor(e){this.path=e}static fromPath(e){return new U(we.fromString(e))}static fromName(e){return new U(we.fromString(e).popFirst(5))}static empty(){return new U(we.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&we.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return we.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new U(new we(e.slice()))}}function Ab(t,e){const n=t.toTimestamp().seconds,s=t.toTimestamp().nanoseconds+1,i=K.fromTimestamp(s===1e9?new Pe(n+1,0):new Pe(n,s));return new rn(i,U.empty(),e)}function Pb(t){return new rn(t.readTime,t.key,-1)}class rn{constructor(e,n,s){this.readTime=e,this.documentKey=n,this.largestBatchId=s}static min(){return new rn(K.min(),U.empty(),-1)}static max(){return new rn(K.max(),U.empty(),-1)}}function Db(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=U.comparator(t.documentKey,e.documentKey),n!==0?n:ce(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Rb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ki(t){if(t.code!==E.FAILED_PRECONDITION||t.message!==Nb)throw t;M("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class S{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&q(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new S((s,i)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(s,i)},this.catchCallback=r=>{this.wrapFailure(n,r).next(s,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof S?n:S.resolve(n)}catch(n){return S.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):S.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):S.reject(n)}static resolve(e){return new S((n,s)=>{n(e)})}static reject(e){return new S((n,s)=>{s(e)})}static waitFor(e){return new S((n,s)=>{let i=0,r=0,o=!1;e.forEach(a=>{++i,a.next(()=>{++r,o&&r===i&&n()},l=>s(l))}),o=!0,r===i&&n()})}static or(e){let n=S.resolve(!1);for(const s of e)n=n.next(i=>i?S.resolve(i):s());return n}static forEach(e,n){const s=[];return e.forEach((i,r)=>{s.push(n.call(this,i,r))}),this.waitFor(s)}static mapArray(e,n){return new S((s,i)=>{const r=e.length,o=new Array(r);let a=0;for(let l=0;l<r;l++){const c=l;n(e[c]).next(u=>{o[c]=u,++a,a===r&&s(o)},u=>i(u))}})}static doWhile(e,n){return new S((s,i)=>{const r=()=>{e()===!0?n().next(()=>{r()},i):s()};r()})}}function Ai(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=s=>this.ut(s),this.ct=s=>n.writeSequenceNumber(s))}ut(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ct&&this.ct(e),e}}kl.at=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ob{constructor(e,n,s,i,r,o,a,l){this.databaseId=e,this.appId=n,this.persistenceKey=s,this.host=i,this.ssl=r,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.useFetchStreams=l}}class ni{constructor(e,n){this.projectId=e,this.database=n||"(default)"}static empty(){return new ni("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof ni&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ru(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Rn(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function _f(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function to(t){return t==null}function Sr(t){return t===0&&1/t==-1/0}function Lb(t){return typeof t=="number"&&Number.isInteger(t)&&!Sr(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class We{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw i instanceof DOMException?new Mb("Invalid base64 string: "+i):i}}(e);return new We(n)}static fromUint8Array(e){const n=function(s){let i="";for(let r=0;r<s.length;++r)i+=String.fromCharCode(s[r]);return i}(e);return new We(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return e=this.binaryString,btoa(e);var e}toUint8Array(){return function(e){const n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}We.EMPTY_BYTE_STRING=new We("");const Ub=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function on(t){if(ye(!!t),typeof t=="string"){let e=0;const n=Ub.exec(t);if(ye(!!n),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const s=new Date(t);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:Ce(t.seconds),nanos:Ce(t.nanos)}}function Ce(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ss(t){return typeof t=="string"?We.fromBase64String(t):We.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ef(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function If(t){const e=t.mapValue.fields.__previous_value__;return Ef(e)?If(e):e}function si(t){const e=on(t.mapValue.fields.__local_write_time__.timestampValue);return new Pe(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ki={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function An(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Ef(t)?4:Fb(t)?9007199254740991:10:q()}function Dt(t,e){if(t===e)return!0;const n=An(t);if(n!==An(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return si(t).isEqual(si(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const r=on(s.timestampValue),o=on(i.timestampValue);return r.seconds===o.seconds&&r.nanos===o.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return ss(s.bytesValue).isEqual(ss(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Ce(s.geoPointValue.latitude)===Ce(i.geoPointValue.latitude)&&Ce(s.geoPointValue.longitude)===Ce(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ce(s.integerValue)===Ce(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const r=Ce(s.doubleValue),o=Ce(i.doubleValue);return r===o?Sr(r)===Sr(o):isNaN(r)&&isNaN(o)}return!1}(t,e);case 9:return ns(t.arrayValue.values||[],e.arrayValue.values||[],Dt);case 10:return function(s,i){const r=s.mapValue.fields||{},o=i.mapValue.fields||{};if(ru(r)!==ru(o))return!1;for(const a in r)if(r.hasOwnProperty(a)&&(o[a]===void 0||!Dt(r[a],o[a])))return!1;return!0}(t,e);default:return q()}}function ii(t,e){return(t.values||[]).find(n=>Dt(n,e))!==void 0}function is(t,e){if(t===e)return 0;const n=An(t),s=An(e);if(n!==s)return ce(n,s);switch(n){case 0:case 9007199254740991:return 0;case 1:return ce(t.booleanValue,e.booleanValue);case 2:return function(i,r){const o=Ce(i.integerValue||i.doubleValue),a=Ce(r.integerValue||r.doubleValue);return o<a?-1:o>a?1:o===a?0:isNaN(o)?isNaN(a)?0:-1:1}(t,e);case 3:return ou(t.timestampValue,e.timestampValue);case 4:return ou(si(t),si(e));case 5:return ce(t.stringValue,e.stringValue);case 6:return function(i,r){const o=ss(i),a=ss(r);return o.compareTo(a)}(t.bytesValue,e.bytesValue);case 7:return function(i,r){const o=i.split("/"),a=r.split("/");for(let l=0;l<o.length&&l<a.length;l++){const c=ce(o[l],a[l]);if(c!==0)return c}return ce(o.length,a.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,r){const o=ce(Ce(i.latitude),Ce(r.latitude));return o!==0?o:ce(Ce(i.longitude),Ce(r.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return function(i,r){const o=i.values||[],a=r.values||[];for(let l=0;l<o.length&&l<a.length;++l){const c=is(o[l],a[l]);if(c)return c}return ce(o.length,a.length)}(t.arrayValue,e.arrayValue);case 10:return function(i,r){if(i===Ki.mapValue&&r===Ki.mapValue)return 0;if(i===Ki.mapValue)return 1;if(r===Ki.mapValue)return-1;const o=i.fields||{},a=Object.keys(o),l=r.fields||{},c=Object.keys(l);a.sort(),c.sort();for(let u=0;u<a.length&&u<c.length;++u){const h=ce(a[u],c[u]);if(h!==0)return h;const d=is(o[a[u]],l[c[u]]);if(d!==0)return d}return ce(a.length,c.length)}(t.mapValue,e.mapValue);default:throw q()}}function ou(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ce(t,e);const n=on(t),s=on(e),i=ce(n.seconds,s.seconds);return i!==0?i:ce(n.nanos,s.nanos)}function rs(t){return va(t)}function va(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(s){const i=on(s);return`time(${i.seconds},${i.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?ss(t.bytesValue).toBase64():"referenceValue"in t?(n=t.referenceValue,U.fromName(n).toString()):"geoPointValue"in t?`geo(${(e=t.geoPointValue).latitude},${e.longitude})`:"arrayValue"in t?function(s){let i="[",r=!0;for(const o of s.values||[])r?r=!1:i+=",",i+=va(o);return i+"]"}(t.arrayValue):"mapValue"in t?function(s){const i=Object.keys(s.fields||{}).sort();let r="{",o=!0;for(const a of i)o?o=!1:r+=",",r+=`${a}:${va(s.fields[a])}`;return r+"}"}(t.mapValue):q();var e,n}function au(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function wa(t){return!!t&&"integerValue"in t}function Al(t){return!!t&&"arrayValue"in t}function lu(t){return!!t&&"nullValue"in t}function cu(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function tr(t){return!!t&&"mapValue"in t}function Ms(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return Rn(t.mapValue.fields,(n,s)=>e.mapValue.fields[n]=Ms(s)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Ms(t.arrayValue.values[n]);return e}return Object.assign({},t)}function Fb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cr{constructor(e,n){this.position=e,this.inclusive=n}}function uu(t,e,n){let s=0;for(let i=0;i<t.position.length;i++){const r=e[i],o=t.position[i];if(r.field.isKeyField()?s=U.comparator(U.fromName(o.referenceValue),n.key):s=is(o,n.data.field(r.field)),r.dir==="desc"&&(s*=-1),s!==0)break}return s}function hu(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Dt(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tf{}class Ae extends Tf{constructor(e,n,s){super(),this.field=e,this.op=n,this.value=s}static create(e,n,s){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,s):new Vb(e,n,s):n==="array-contains"?new qb(e,s):n==="in"?new $b(e,s):n==="not-in"?new Hb(e,s):n==="array-contains-any"?new zb(e,s):new Ae(e,n,s)}static createKeyFieldInFilter(e,n,s){return n==="in"?new Bb(e,s):new jb(e,s)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&this.matchesComparison(is(n,this.value)):n!==null&&An(this.value)===An(n)&&this.matchesComparison(is(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return q()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}getFirstInequalityField(){return this.isInequality()?this.field:null}}class bt extends Tf{constructor(e,n){super(),this.filters=e,this.op=n,this.ft=null}static create(e,n){return new bt(e,n)}matches(e){return Sf(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.ft!==null||(this.ft=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.ft}getFilters(){return Object.assign([],this.filters)}getFirstInequalityField(){const e=this.dt(n=>n.isInequality());return e!==null?e.field:null}dt(e){for(const n of this.getFlattenedFilters())if(e(n))return n;return null}}function Sf(t){return t.op==="and"}function Cf(t){return xb(t)&&Sf(t)}function xb(t){for(const e of t.filters)if(e instanceof bt)return!1;return!0}function ba(t){if(t instanceof Ae)return t.field.canonicalString()+t.op.toString()+rs(t.value);if(Cf(t))return t.filters.map(e=>ba(e)).join(",");{const e=t.filters.map(n=>ba(n)).join(",");return`${t.op}(${e})`}}function kf(t,e){return t instanceof Ae?function(n,s){return s instanceof Ae&&n.op===s.op&&n.field.isEqual(s.field)&&Dt(n.value,s.value)}(t,e):t instanceof bt?function(n,s){return s instanceof bt&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,r,o)=>i&&kf(r,s.filters[o]),!0):!1}(t,e):void q()}function Af(t){return t instanceof Ae?function(e){return`${e.field.canonicalString()} ${e.op} ${rs(e.value)}`}(t):t instanceof bt?function(e){return e.op.toString()+" {"+e.getFilters().map(Af).join(" ,")+"}"}(t):"Filter"}class Vb extends Ae{constructor(e,n,s){super(e,n,s),this.key=U.fromName(s.referenceValue)}matches(e){const n=U.comparator(e.key,this.key);return this.matchesComparison(n)}}class Bb extends Ae{constructor(e,n){super(e,"in",n),this.keys=Pf("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class jb extends Ae{constructor(e,n){super(e,"not-in",n),this.keys=Pf("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Pf(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(s=>U.fromName(s.referenceValue))}class qb extends Ae{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Al(n)&&ii(n.arrayValue,this.value)}}class $b extends Ae{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&ii(this.value.arrayValue,n)}}class Hb extends Ae{constructor(e,n){super(e,"not-in",n)}matches(e){if(ii(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&!ii(this.value.arrayValue,n)}}class zb extends Ae{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Al(n)||!n.arrayValue.values)&&n.arrayValue.values.some(s=>ii(this.value.arrayValue,s))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wn{constructor(e,n="asc"){this.field=e,this.dir=n}}function Kb(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Re{constructor(e,n){this.comparator=e,this.root=n||Ue.EMPTY}insert(e,n){return new Re(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Ue.BLACK,null,null))}remove(e){return new Re(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ue.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return n.value;s<0?n=n.left:s>0&&(n=n.right)}return null}indexOf(e){let n=0,s=this.root;for(;!s.isEmpty();){const i=this.comparator(e,s.key);if(i===0)return n+s.left.size;i<0?s=s.left:(n+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,s)=>(e(n,s),!1))}toString(){const e=[];return this.inorderTraversal((n,s)=>(e.push(`${n}:${s}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Wi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Wi(this.root,e,this.comparator,!1)}getReverseIterator(){return new Wi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Wi(this.root,e,this.comparator,!0)}}class Wi{constructor(e,n,s,i){this.isReverse=i,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=n?s(e.key,n):1,n&&i&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ue{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Ue.RED,this.left=i??Ue.EMPTY,this.right=r??Ue.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,s,i,r){return new Ue(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Ue.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let s,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return Ue.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ue.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ue.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw q();const e=this.left.check();if(e!==this.right.check())throw q();return e+(this.isRed()?0:1)}}Ue.EMPTY=null,Ue.RED=!0,Ue.BLACK=!1;Ue.EMPTY=new class{constructor(){this.size=0}get key(){throw q()}get value(){throw q()}get color(){throw q()}get left(){throw q()}get right(){throw q()}copy(t,e,n,s,i){return this}insert(t,e,n){return new Ue(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e){this.comparator=e,this.data=new Re(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,s)=>(e(n),!1))}forEachInRange(e,n){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const i=s.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let s;for(s=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new du(this.data.getIterator())}getIteratorFrom(e){return new du(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(s=>{n=n.add(s)}),n}isEqual(e){if(!(e instanceof De)||this.size!==e.size)return!1;const n=this.data.getIterator(),s=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,r=s.getNext().key;if(this.comparator(i,r)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new De(this.comparator);return n.data=e,n}}class du{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class at{constructor(e){this.fields=e,e.sort(qe.comparator)}static empty(){return new at([])}unionWith(e){let n=new De(qe.comparator);for(const s of this.fields)n=n.add(s);for(const s of e)n=n.add(s);return new at(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return ns(this.fields,e.fields,(n,s)=>n.isEqual(s))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e){this.value=e}static empty(){return new nt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let s=0;s<e.length-1;++s)if(n=(n.mapValue.fields||{})[e.get(s)],!tr(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ms(n)}setAll(e){let n=qe.emptyPath(),s={},i=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,s,i),s={},i=[],n=a.popLast()}o?s[a.lastSegment()]=Ms(o):i.push(a.lastSegment())});const r=this.getFieldsMap(n);this.applyChanges(r,s,i)}delete(e){const n=this.field(e.popLast());tr(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Dt(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let s=0;s<e.length;++s){let i=n.mapValue.fields[e.get(s)];tr(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(s)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,s){Rn(n,(i,r)=>e[i]=r);for(const i of s)delete e[i]}clone(){return new nt(Ms(this.value))}}function Df(t){const e=[];return Rn(t.fields,(n,s)=>{const i=new qe([n]);if(tr(s)){const r=Df(s.mapValue).fields;if(r.length===0)e.push(i);else for(const o of r)e.push(i.child(o))}else e.push(i)}),new at(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je{constructor(e,n,s,i,r,o,a){this.key=e,this.documentType=n,this.version=s,this.readTime=i,this.createTime=r,this.data=o,this.documentState=a}static newInvalidDocument(e){return new je(e,0,K.min(),K.min(),K.min(),nt.empty(),0)}static newFoundDocument(e,n,s,i){return new je(e,1,n,K.min(),s,i,0)}static newNoDocument(e,n){return new je(e,2,n,K.min(),K.min(),nt.empty(),0)}static newUnknownDocument(e,n){return new je(e,3,n,K.min(),K.min(),nt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(K.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=nt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=nt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=K.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof je&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new je(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wb{constructor(e,n=null,s=[],i=[],r=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=s,this.filters=i,this.limit=r,this.startAt=o,this.endAt=a,this._t=null}}function fu(t,e=null,n=[],s=[],i=null,r=null,o=null){return new Wb(t,e,n,s,i,r,o)}function Pl(t){const e=Q(t);if(e._t===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(s=>ba(s)).join(","),n+="|ob:",n+=e.orderBy.map(s=>function(i){return i.field.canonicalString()+i.dir}(s)).join(","),to(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(s=>rs(s)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(s=>rs(s)).join(",")),e._t=n}return e._t}function Dl(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!Kb(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!kf(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!hu(t.startAt,e.startAt)&&hu(t.endAt,e.endAt)}function _a(t){return U.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ms{constructor(e,n=null,s=[],i=[],r=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=s,this.filters=i,this.limit=r,this.limitType=o,this.startAt=a,this.endAt=l,this.wt=null,this.gt=null,this.startAt,this.endAt}}function Gb(t,e,n,s,i,r,o,a){return new ms(t,e,n,s,i,r,o,a)}function Nl(t){return new ms(t)}function pu(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function Rl(t){return t.explicitOrderBy.length>0?t.explicitOrderBy[0].field:null}function no(t){for(const e of t.filters){const n=e.getFirstInequalityField();if(n!==null)return n}return null}function Nf(t){return t.collectionGroup!==null}function Gn(t){const e=Q(t);if(e.wt===null){e.wt=[];const n=no(e),s=Rl(e);if(n!==null&&s===null)n.isKeyField()||e.wt.push(new Wn(n)),e.wt.push(new Wn(qe.keyField(),"asc"));else{let i=!1;for(const r of e.explicitOrderBy)e.wt.push(r),r.field.isKeyField()&&(i=!0);if(!i){const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";e.wt.push(new Wn(qe.keyField(),r))}}}return e.wt}function $t(t){const e=Q(t);if(!e.gt)if(e.limitType==="F")e.gt=fu(e.path,e.collectionGroup,Gn(e),e.filters,e.limit,e.startAt,e.endAt);else{const n=[];for(const r of Gn(e)){const o=r.dir==="desc"?"asc":"desc";n.push(new Wn(r.field,o))}const s=e.endAt?new Cr(e.endAt.position,e.endAt.inclusive):null,i=e.startAt?new Cr(e.startAt.position,e.startAt.inclusive):null;e.gt=fu(e.path,e.collectionGroup,n,e.filters,e.limit,s,i)}return e.gt}function Ea(t,e){e.getFirstInequalityField(),no(t);const n=t.filters.concat([e]);return new ms(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function Ia(t,e,n){return new ms(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function so(t,e){return Dl($t(t),$t(e))&&t.limitType===e.limitType}function Rf(t){return`${Pl($t(t))}|lt:${t.limitType}`}function Ta(t){return`Query(target=${function(e){let n=e.path.canonicalString();return e.collectionGroup!==null&&(n+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(n+=`, filters: [${e.filters.map(s=>Af(s)).join(", ")}]`),to(e.limit)||(n+=", limit: "+e.limit),e.orderBy.length>0&&(n+=`, orderBy: [${e.orderBy.map(s=>function(i){return`${i.field.canonicalString()} (${i.dir})`}(s)).join(", ")}]`),e.startAt&&(n+=", startAt: ",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(s=>rs(s)).join(",")),e.endAt&&(n+=", endAt: ",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(s=>rs(s)).join(",")),`Target(${n})`}($t(t))}; limitType=${t.limitType})`}function io(t,e){return e.isFoundDocument()&&function(n,s){const i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):U.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)}(t,e)&&function(n,s){for(const i of Gn(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(n,s){for(const i of n.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(n,s){return!(n.startAt&&!function(i,r,o){const a=uu(i,r,o);return i.inclusive?a<=0:a<0}(n.startAt,Gn(n),s)||n.endAt&&!function(i,r,o){const a=uu(i,r,o);return i.inclusive?a>=0:a>0}(n.endAt,Gn(n),s))}(t,e)}function Qb(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Of(t){return(e,n)=>{let s=!1;for(const i of Gn(t)){const r=Yb(i,e,n);if(r!==0)return r;s=s||i.field.isKeyField()}return 0}}function Yb(t,e,n){const s=t.field.isKeyField()?U.comparator(e.key,n.key):function(i,r,o){const a=r.data.field(i),l=o.data.field(i);return a!==null&&l!==null?is(a,l):q()}(t.field,e,n);switch(t.dir){case"asc":return s;case"desc":return-1*s;default:return q()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lf(t,e){if(t.yt){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Sr(e)?"-0":e}}function Mf(t){return{integerValue:""+t}}function Xb(t,e){return Lb(e)?Mf(e):Lf(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ro{constructor(){this._=void 0}}function Jb(t,e,n){return t instanceof kr?function(s,i){const r={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&(r.fields.__previous_value__=i),{mapValue:r}}(n,e):t instanceof ri?Ff(t,e):t instanceof oi?xf(t,e):function(s,i){const r=Uf(s,i),o=gu(r)+gu(s.It);return wa(r)&&wa(s.It)?Mf(o):Lf(s.Tt,o)}(t,e)}function Zb(t,e,n){return t instanceof ri?Ff(t,e):t instanceof oi?xf(t,e):n}function Uf(t,e){return t instanceof Ar?wa(n=e)||function(s){return!!s&&"doubleValue"in s}(n)?e:{integerValue:0}:null;var n}class kr extends ro{}class ri extends ro{constructor(e){super(),this.elements=e}}function Ff(t,e){const n=Vf(e);for(const s of t.elements)n.some(i=>Dt(i,s))||n.push(s);return{arrayValue:{values:n}}}class oi extends ro{constructor(e){super(),this.elements=e}}function xf(t,e){let n=Vf(e);for(const s of t.elements)n=n.filter(i=>!Dt(i,s));return{arrayValue:{values:n}}}class Ar extends ro{constructor(e,n){super(),this.Tt=e,this.It=n}}function gu(t){return Ce(t.integerValue||t.doubleValue)}function Vf(t){return Al(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function e_(t,e){return t.field.isEqual(e.field)&&function(n,s){return n instanceof ri&&s instanceof ri||n instanceof oi&&s instanceof oi?ns(n.elements,s.elements,Dt):n instanceof Ar&&s instanceof Ar?Dt(n.It,s.It):n instanceof kr&&s instanceof kr}(t.transform,e.transform)}class t_{constructor(e,n){this.version=e,this.transformResults=n}}class dt{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new dt}static exists(e){return new dt(void 0,e)}static updateTime(e){return new dt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function nr(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class oo{}function Bf(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Ol(t.key,dt.none()):new Pi(t.key,t.data,dt.none());{const n=t.data,s=nt.empty();let i=new De(qe.comparator);for(let r of e.fields)if(!i.has(r)){let o=n.field(r);o===null&&r.length>1&&(r=r.popLast(),o=n.field(r)),o===null?s.delete(r):s.set(r,o),i=i.add(r)}return new dn(t.key,s,new at(i.toArray()),dt.none())}}function n_(t,e,n){t instanceof Pi?function(s,i,r){const o=s.value.clone(),a=yu(s.fieldTransforms,i,r.transformResults);o.setAll(a),i.convertToFoundDocument(r.version,o).setHasCommittedMutations()}(t,e,n):t instanceof dn?function(s,i,r){if(!nr(s.precondition,i))return void i.convertToUnknownDocument(r.version);const o=yu(s.fieldTransforms,i,r.transformResults),a=i.data;a.setAll(jf(s)),a.setAll(o),i.convertToFoundDocument(r.version,a).setHasCommittedMutations()}(t,e,n):function(s,i,r){i.convertToNoDocument(r.version).setHasCommittedMutations()}(0,e,n)}function Us(t,e,n,s){return t instanceof Pi?function(i,r,o,a){if(!nr(i.precondition,r))return o;const l=i.value.clone(),c=vu(i.fieldTransforms,a,r);return l.setAll(c),r.convertToFoundDocument(r.version,l).setHasLocalMutations(),null}(t,e,n,s):t instanceof dn?function(i,r,o,a){if(!nr(i.precondition,r))return o;const l=vu(i.fieldTransforms,a,r),c=r.data;return c.setAll(jf(i)),c.setAll(l),r.convertToFoundDocument(r.version,c).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(u=>u.field))}(t,e,n,s):function(i,r,o){return nr(i.precondition,r)?(r.convertToNoDocument(r.version).setHasLocalMutations(),null):o}(t,e,n)}function s_(t,e){let n=null;for(const s of t.fieldTransforms){const i=e.data.field(s.field),r=Uf(s.transform,i||null);r!=null&&(n===null&&(n=nt.empty()),n.set(s.field,r))}return n||null}function mu(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ns(n,s,(i,r)=>e_(i,r))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Pi extends oo{constructor(e,n,s,i=[]){super(),this.key=e,this.value=n,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class dn extends oo{constructor(e,n,s,i,r=[]){super(),this.key=e,this.data=n,this.fieldMask=s,this.precondition=i,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}}function jf(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const s=t.data.field(n);e.set(n,s)}}),e}function yu(t,e,n){const s=new Map;ye(t.length===n.length);for(let i=0;i<n.length;i++){const r=t[i],o=r.transform,a=e.data.field(r.field);s.set(r.field,Zb(o,a,n[i]))}return s}function vu(t,e,n){const s=new Map;for(const i of t){const r=i.transform,o=n.data.field(i.field);s.set(i.field,Jb(r,o,e))}return s}class Ol extends oo{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class i_ extends oo{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r_{constructor(e){this.count=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se,oe;function o_(t){switch(t){default:return q();case E.CANCELLED:case E.UNKNOWN:case E.DEADLINE_EXCEEDED:case E.RESOURCE_EXHAUSTED:case E.INTERNAL:case E.UNAVAILABLE:case E.UNAUTHENTICATED:return!1;case E.INVALID_ARGUMENT:case E.NOT_FOUND:case E.ALREADY_EXISTS:case E.PERMISSION_DENIED:case E.FAILED_PRECONDITION:case E.ABORTED:case E.OUT_OF_RANGE:case E.UNIMPLEMENTED:case E.DATA_LOSS:return!0}}function qf(t){if(t===void 0)return qt("GRPC error has no .code"),E.UNKNOWN;switch(t){case Se.OK:return E.OK;case Se.CANCELLED:return E.CANCELLED;case Se.UNKNOWN:return E.UNKNOWN;case Se.DEADLINE_EXCEEDED:return E.DEADLINE_EXCEEDED;case Se.RESOURCE_EXHAUSTED:return E.RESOURCE_EXHAUSTED;case Se.INTERNAL:return E.INTERNAL;case Se.UNAVAILABLE:return E.UNAVAILABLE;case Se.UNAUTHENTICATED:return E.UNAUTHENTICATED;case Se.INVALID_ARGUMENT:return E.INVALID_ARGUMENT;case Se.NOT_FOUND:return E.NOT_FOUND;case Se.ALREADY_EXISTS:return E.ALREADY_EXISTS;case Se.PERMISSION_DENIED:return E.PERMISSION_DENIED;case Se.FAILED_PRECONDITION:return E.FAILED_PRECONDITION;case Se.ABORTED:return E.ABORTED;case Se.OUT_OF_RANGE:return E.OUT_OF_RANGE;case Se.UNIMPLEMENTED:return E.UNIMPLEMENTED;case Se.DATA_LOSS:return E.DATA_LOSS;default:return q()}}(oe=Se||(Se={}))[oe.OK=0]="OK",oe[oe.CANCELLED=1]="CANCELLED",oe[oe.UNKNOWN=2]="UNKNOWN",oe[oe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",oe[oe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",oe[oe.NOT_FOUND=5]="NOT_FOUND",oe[oe.ALREADY_EXISTS=6]="ALREADY_EXISTS",oe[oe.PERMISSION_DENIED=7]="PERMISSION_DENIED",oe[oe.UNAUTHENTICATED=16]="UNAUTHENTICATED",oe[oe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",oe[oe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",oe[oe.ABORTED=10]="ABORTED",oe[oe.OUT_OF_RANGE=11]="OUT_OF_RANGE",oe[oe.UNIMPLEMENTED=12]="UNIMPLEMENTED",oe[oe.INTERNAL=13]="INTERNAL",oe[oe.UNAVAILABLE=14]="UNAVAILABLE",oe[oe.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ys{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s!==void 0){for(const[i,r]of s)if(this.equalsFn(i,e))return r}}has(e){return this.get(e)!==void 0}set(e,n){const s=this.mapKeyFn(e),i=this.inner[s];if(i===void 0)return this.inner[s]=[[e,n]],void this.innerSize++;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return void(i[r]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return s.length===1?delete this.inner[n]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Rn(this.inner,(n,s)=>{for(const[i,r]of s)e(i,r)})}isEmpty(){return _f(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const a_=new Re(U.comparator);function Ht(){return a_}const $f=new Re(U.comparator);function Ds(...t){let e=$f;for(const n of t)e=e.insert(n.key,n);return e}function Hf(t){let e=$f;return t.forEach((n,s)=>e=e.insert(n,s.overlayedDocument)),e}function wn(){return Fs()}function zf(){return Fs()}function Fs(){return new ys(t=>t.toString(),(t,e)=>t.isEqual(e))}const l_=new Re(U.comparator),c_=new De(U.comparator);function re(...t){let e=c_;for(const n of t)e=e.add(n);return e}const u_=new De(ce);function Kf(){return u_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ao{constructor(e,n,s,i,r){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=s,this.documentUpdates=i,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,n,s){const i=new Map;return i.set(e,Di.createSynthesizedTargetChangeForCurrentChange(e,n,s)),new ao(K.min(),i,Kf(),Ht(),re())}}class Di{constructor(e,n,s,i,r){this.resumeToken=e,this.current=n,this.addedDocuments=s,this.modifiedDocuments=i,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,n,s){return new Di(s,n,re(),re(),re())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{constructor(e,n,s,i){this.Et=e,this.removedTargetIds=n,this.key=s,this.At=i}}class Wf{constructor(e,n){this.targetId=e,this.Rt=n}}class Gf{constructor(e,n,s=We.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=s,this.cause=i}}class wu{constructor(){this.bt=0,this.vt=_u(),this.Pt=We.EMPTY_BYTE_STRING,this.Vt=!1,this.St=!0}get current(){return this.Vt}get resumeToken(){return this.Pt}get Dt(){return this.bt!==0}get Ct(){return this.St}xt(e){e.approximateByteSize()>0&&(this.St=!0,this.Pt=e)}Nt(){let e=re(),n=re(),s=re();return this.vt.forEach((i,r)=>{switch(r){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:s=s.add(i);break;default:q()}}),new Di(this.Pt,this.Vt,e,n,s)}kt(){this.St=!1,this.vt=_u()}Ot(e,n){this.St=!0,this.vt=this.vt.insert(e,n)}Mt(e){this.St=!0,this.vt=this.vt.remove(e)}Ft(){this.bt+=1}$t(){this.bt-=1}Bt(){this.St=!0,this.Vt=!0}}class h_{constructor(e){this.Lt=e,this.qt=new Map,this.Ut=Ht(),this.Kt=bu(),this.Gt=new De(ce)}Qt(e){for(const n of e.Et)e.At&&e.At.isFoundDocument()?this.jt(n,e.At):this.zt(n,e.key,e.At);for(const n of e.removedTargetIds)this.zt(n,e.key,e.At)}Wt(e){this.forEachTarget(e,n=>{const s=this.Ht(n);switch(e.state){case 0:this.Jt(n)&&s.xt(e.resumeToken);break;case 1:s.$t(),s.Dt||s.kt(),s.xt(e.resumeToken);break;case 2:s.$t(),s.Dt||this.removeTarget(n);break;case 3:this.Jt(n)&&(s.Bt(),s.xt(e.resumeToken));break;case 4:this.Jt(n)&&(this.Yt(n),s.xt(e.resumeToken));break;default:q()}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.qt.forEach((s,i)=>{this.Jt(i)&&n(i)})}Zt(e){const n=e.targetId,s=e.Rt.count,i=this.Xt(n);if(i){const r=i.target;if(_a(r))if(s===0){const o=new U(r.path);this.zt(n,o,je.newNoDocument(o,K.min()))}else ye(s===1);else this.te(n)!==s&&(this.Yt(n),this.Gt=this.Gt.add(n))}}ee(e){const n=new Map;this.qt.forEach((r,o)=>{const a=this.Xt(o);if(a){if(r.current&&_a(a.target)){const l=new U(a.target.path);this.Ut.get(l)!==null||this.ne(o,l)||this.zt(o,l,je.newNoDocument(l,e))}r.Ct&&(n.set(o,r.Nt()),r.kt())}});let s=re();this.Kt.forEach((r,o)=>{let a=!0;o.forEachWhile(l=>{const c=this.Xt(l);return!c||c.purpose===2||(a=!1,!1)}),a&&(s=s.add(r))}),this.Ut.forEach((r,o)=>o.setReadTime(e));const i=new ao(e,n,this.Gt,this.Ut,s);return this.Ut=Ht(),this.Kt=bu(),this.Gt=new De(ce),i}jt(e,n){if(!this.Jt(e))return;const s=this.ne(e,n.key)?2:0;this.Ht(e).Ot(n.key,s),this.Ut=this.Ut.insert(n.key,n),this.Kt=this.Kt.insert(n.key,this.se(n.key).add(e))}zt(e,n,s){if(!this.Jt(e))return;const i=this.Ht(e);this.ne(e,n)?i.Ot(n,1):i.Mt(n),this.Kt=this.Kt.insert(n,this.se(n).delete(e)),s&&(this.Ut=this.Ut.insert(n,s))}removeTarget(e){this.qt.delete(e)}te(e){const n=this.Ht(e).Nt();return this.Lt.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ft(e){this.Ht(e).Ft()}Ht(e){let n=this.qt.get(e);return n||(n=new wu,this.qt.set(e,n)),n}se(e){let n=this.Kt.get(e);return n||(n=new De(ce),this.Kt=this.Kt.insert(e,n)),n}Jt(e){const n=this.Xt(e)!==null;return n||M("WatchChangeAggregator","Detected inactive target",e),n}Xt(e){const n=this.qt.get(e);return n&&n.Dt?null:this.Lt.ie(e)}Yt(e){this.qt.set(e,new wu),this.Lt.getRemoteKeysForTarget(e).forEach(n=>{this.zt(e,n,null)})}ne(e,n){return this.Lt.getRemoteKeysForTarget(e).has(n)}}function bu(){return new Re(U.comparator)}function _u(){return new Re(U.comparator)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d_=(()=>({asc:"ASCENDING",desc:"DESCENDING"}))(),f_=(()=>({"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"}))(),p_=(()=>({and:"AND",or:"OR"}))();class g_{constructor(e,n){this.databaseId=e,this.yt=n}}function Pr(t,e){return t.yt?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Qf(t,e){return t.yt?e.toBase64():e.toUint8Array()}function m_(t,e){return Pr(t,e.toTimestamp())}function Pt(t){return ye(!!t),K.fromTimestamp(function(e){const n=on(e);return new Pe(n.seconds,n.nanos)}(t))}function Ll(t,e){return function(n){return new we(["projects",n.projectId,"databases",n.database])}(t).child("documents").child(e).canonicalString()}function Yf(t){const e=we.fromString(t);return ye(ep(e)),e}function Sa(t,e){return Ll(t.databaseId,e.path)}function qo(t,e){const n=Yf(e);if(n.get(1)!==t.databaseId.projectId)throw new D(E.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new D(E.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new U(Xf(n))}function Ca(t,e){return Ll(t.databaseId,e)}function y_(t){const e=Yf(t);return e.length===4?we.emptyPath():Xf(e)}function ka(t){return new we(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function Xf(t){return ye(t.length>4&&t.get(4)==="documents"),t.popFirst(5)}function Eu(t,e,n){return{name:Sa(t,e),fields:n.value.mapValue.fields}}function v_(t,e){let n;if("targetChange"in e){e.targetChange;const s=function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:q()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],r=function(l,c){return l.yt?(ye(c===void 0||typeof c=="string"),We.fromBase64String(c||"")):(ye(c===void 0||c instanceof Uint8Array),We.fromUint8Array(c||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(l){const c=l.code===void 0?E.UNKNOWN:qf(l.code);return new D(c,l.message||"")}(o);n=new Gf(s,i,r,a||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const i=qo(t,s.document.name),r=Pt(s.document.updateTime),o=s.document.createTime?Pt(s.document.createTime):K.min(),a=new nt({mapValue:{fields:s.document.fields}}),l=je.newFoundDocument(i,r,o,a),c=s.targetIds||[],u=s.removedTargetIds||[];n=new sr(c,u,l.key,l)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const i=qo(t,s.document),r=s.readTime?Pt(s.readTime):K.min(),o=je.newNoDocument(i,r),a=s.removedTargetIds||[];n=new sr([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const i=qo(t,s.document),r=s.removedTargetIds||[];n=new sr([],r,i,null)}else{if(!("filter"in e))return q();{e.filter;const s=e.filter;s.targetId;const i=s.count||0,r=new r_(i),o=s.targetId;n=new Wf(o,r)}}return n}function w_(t,e){let n;if(e instanceof Pi)n={update:Eu(t,e.key,e.value)};else if(e instanceof Ol)n={delete:Sa(t,e.key)};else if(e instanceof dn)n={update:Eu(t,e.key,e.data),updateMask:A_(e.fieldMask)};else{if(!(e instanceof i_))return q();n={verify:Sa(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(s=>function(i,r){const o=r.transform;if(o instanceof kr)return{fieldPath:r.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof ri)return{fieldPath:r.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof oi)return{fieldPath:r.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Ar)return{fieldPath:r.field.canonicalString(),increment:o.It};throw q()}(0,s))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:m_(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:q()}(t,e.precondition)),n}function b_(t,e){return t&&t.length>0?(ye(e!==void 0),t.map(n=>function(s,i){let r=s.updateTime?Pt(s.updateTime):Pt(i);return r.isEqual(K.min())&&(r=Pt(i)),new t_(r,s.transformResults||[])}(n,e))):[]}function __(t,e){return{documents:[Ca(t,e.path)]}}function E_(t,e){const n={structuredQuery:{}},s=e.path;e.collectionGroup!==null?(n.parent=Ca(t,s),n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(n.parent=Ca(t,s.popLast()),n.structuredQuery.from=[{collectionId:s.lastSegment()}]);const i=function(l){if(l.length!==0)return Zf(bt.create(l,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const r=function(l){if(l.length!==0)return l.map(c=>function(u){return{field:Vn(u.field),direction:S_(u.dir)}}(c))}(e.orderBy);r&&(n.structuredQuery.orderBy=r);const o=function(l,c){return l.yt||to(c)?c:{value:c}}(t,e.limit);var a;return o!==null&&(n.structuredQuery.limit=o),e.startAt&&(n.structuredQuery.startAt={before:(a=e.startAt).inclusive,values:a.position}),e.endAt&&(n.structuredQuery.endAt=function(l){return{before:!l.inclusive,values:l.position}}(e.endAt)),n}function I_(t){let e=y_(t.parent);const n=t.structuredQuery,s=n.from?n.from.length:0;let i=null;if(s>0){ye(s===1);const u=n.from[0];u.allDescendants?i=u.collectionId:e=e.child(u.collectionId)}let r=[];n.where&&(r=function(u){const h=Jf(u);return h instanceof bt&&Cf(h)?h.getFilters():[h]}(n.where));let o=[];n.orderBy&&(o=n.orderBy.map(u=>function(h){return new Wn(Bn(h.field),function(d){switch(d){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(h.direction))}(u)));let a=null;n.limit&&(a=function(u){let h;return h=typeof u=="object"?u.value:u,to(h)?null:h}(n.limit));let l=null;n.startAt&&(l=function(u){const h=!!u.before,d=u.values||[];return new Cr(d,h)}(n.startAt));let c=null;return n.endAt&&(c=function(u){const h=!u.before,d=u.values||[];return new Cr(d,h)}(n.endAt)),Gb(e,i,o,r,a,"F",l,c)}function T_(t,e){const n=function(s,i){switch(i){case 0:return null;case 1:return"existence-filter-mismatch";case 2:return"limbo-document";default:return q()}}(0,e.purpose);return n==null?null:{"goog-listen-tags":n}}function Jf(t){return t.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":const n=Bn(e.unaryFilter.field);return Ae.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=Bn(e.unaryFilter.field);return Ae.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Bn(e.unaryFilter.field);return Ae.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const r=Bn(e.unaryFilter.field);return Ae.create(r,"!=",{nullValue:"NULL_VALUE"});default:return q()}}(t):t.fieldFilter!==void 0?function(e){return Ae.create(Bn(e.fieldFilter.field),function(n){switch(n){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return q()}}(e.fieldFilter.op),e.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(e){return bt.create(e.compositeFilter.filters.map(n=>Jf(n)),function(n){switch(n){case"AND":return"and";case"OR":return"or";default:return q()}}(e.compositeFilter.op))}(t):q()}function S_(t){return d_[t]}function C_(t){return f_[t]}function k_(t){return p_[t]}function Vn(t){return{fieldPath:t.canonicalString()}}function Bn(t){return qe.fromServerFormat(t.fieldPath)}function Zf(t){return t instanceof Ae?function(e){if(e.op==="=="){if(cu(e.value))return{unaryFilter:{field:Vn(e.field),op:"IS_NAN"}};if(lu(e.value))return{unaryFilter:{field:Vn(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(cu(e.value))return{unaryFilter:{field:Vn(e.field),op:"IS_NOT_NAN"}};if(lu(e.value))return{unaryFilter:{field:Vn(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Vn(e.field),op:C_(e.op),value:e.value}}}(t):t instanceof bt?function(e){const n=e.getFilters().map(s=>Zf(s));return n.length===1?n[0]:{compositeFilter:{op:k_(e.op),filters:n}}}(t):q()}function A_(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function ep(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P_{constructor(e,n,s,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(e,n){const s=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const r=this.mutations[i];r.key.isEqual(e.key)&&n_(r,e,s[i])}}applyToLocalView(e,n){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(n=Us(s,e,n,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(n=Us(s,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const s=zf();return this.mutations.forEach(i=>{const r=e.get(i.key),o=r.overlayedDocument;let a=this.applyToLocalView(o,r.mutatedFields);a=n.has(i.key)?null:a;const l=Bf(o,a);l!==null&&s.set(i.key,l),o.isValidDocument()||o.convertToNoDocument(K.min())}),s}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),re())}isEqual(e){return this.batchId===e.batchId&&ns(this.mutations,e.mutations,(n,s)=>mu(n,s))&&ns(this.baseMutations,e.baseMutations,(n,s)=>mu(n,s))}}class Ml{constructor(e,n,s,i){this.batch=e,this.commitVersion=n,this.mutationResults=s,this.docVersions=i}static from(e,n,s){ye(e.mutations.length===s.length);let i=l_;const r=e.mutations;for(let o=0;o<r.length;o++)i=i.insert(r[o].key,s[o].version);return new Ml(e,n,s,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D_{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class In{constructor(e,n,s,i,r=K.min(),o=K.min(),a=We.EMPTY_BYTE_STRING){this.target=e,this.targetId=n,this.purpose=s,this.sequenceNumber=i,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a}withSequenceNumber(e){return new In(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken)}withResumeToken(e,n){return new In(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e)}withLastLimboFreeSnapshotVersion(e){return new In(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N_{constructor(e){this.oe=e}}function R_(t){const e=I_({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Ia(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O_{constructor(){this.Ze=new L_}addToCollectionParentIndex(e,n){return this.Ze.add(n),S.resolve()}getCollectionParents(e,n){return S.resolve(this.Ze.getEntries(n))}addFieldIndex(e,n){return S.resolve()}deleteFieldIndex(e,n){return S.resolve()}getDocumentsMatchingTarget(e,n){return S.resolve(null)}getIndexType(e,n){return S.resolve(0)}getFieldIndexes(e,n){return S.resolve([])}getNextCollectionGroupToUpdate(e){return S.resolve(null)}getMinOffset(e,n){return S.resolve(rn.min())}getMinOffsetFromCollectionGroup(e,n){return S.resolve(rn.min())}updateCollectionGroup(e,n,s){return S.resolve()}updateIndexEntries(e,n){return S.resolve()}}class L_{constructor(){this.index={}}add(e){const n=e.lastSegment(),s=e.popLast(),i=this.index[n]||new De(we.comparator),r=!i.has(s);return this.index[n]=i.add(s),r}has(e){const n=e.lastSegment(),s=e.popLast(),i=this.index[n];return i&&i.has(s)}getEntries(e){return(this.index[e]||new De(we.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class os{constructor(e){this.Pn=e}next(){return this.Pn+=2,this.Pn}static Vn(){return new os(0)}static Sn(){return new os(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M_{constructor(){this.changes=new ys(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,je.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const s=this.changes.get(n);return s!==void 0?S.resolve(s):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U_{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F_{constructor(e,n,s,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=s,this.indexManager=i}getDocument(e,n){let s=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(s=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(s!==null&&Us(s.mutation,i,at.empty(),Pe.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(s=>this.getLocalViewOfDocuments(e,s,re()).next(()=>s))}getLocalViewOfDocuments(e,n,s=re()){const i=wn();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,s).next(r=>{let o=Ds();return r.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const s=wn();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,re()))}populateOverlays(e,n,s){const i=[];return s.forEach(r=>{n.has(r)||i.push(r)}),this.documentOverlayCache.getOverlays(e,i).next(r=>{r.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,s,i){let r=Ht();const o=Fs(),a=Fs();return n.forEach((l,c)=>{const u=s.get(c.key);i.has(c.key)&&(u===void 0||u.mutation instanceof dn)?r=r.insert(c.key,c):u!==void 0?(o.set(c.key,u.mutation.getFieldMask()),Us(u.mutation,c,u.mutation.getFieldMask(),Pe.now())):o.set(c.key,at.empty())}),this.recalculateAndSaveOverlays(e,r).next(l=>(l.forEach((c,u)=>o.set(c,u)),n.forEach((c,u)=>{var h;return a.set(c,new U_(u,(h=o.get(c))!==null&&h!==void 0?h:null))}),a))}recalculateAndSaveOverlays(e,n){const s=Fs();let i=new Re((o,a)=>o-a),r=re();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const c=n.get(l);if(c===null)return;let u=s.get(l)||at.empty();u=a.applyToLocalView(c,u),s.set(l,u);const h=(i.get(a.batchId)||re()).add(l);i=i.insert(a.batchId,h)})}).next(()=>{const o=[],a=i.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),c=l.key,u=l.value,h=zf();u.forEach(d=>{if(!r.has(d)){const g=Bf(n.get(d),s.get(d));g!==null&&h.set(d,g),r=r.add(d)}}),o.push(this.documentOverlayCache.saveOverlays(e,c,h))}return S.waitFor(o)}).next(()=>s)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(s=>this.recalculateAndSaveOverlays(e,s))}getDocumentsMatchingQuery(e,n,s){return function(i){return U.isDocumentKey(i.path)&&i.collectionGroup===null&&i.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):Nf(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,s):this.getDocumentsMatchingCollectionQuery(e,n,s)}getNextDocuments(e,n,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,s,i).next(r=>{const o=i-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,s.largestBatchId,i-r.size):S.resolve(wn());let a=-1,l=r;return o.next(c=>S.forEach(c,(u,h)=>(a<h.largestBatchId&&(a=h.largestBatchId),r.get(u)?S.resolve():this.remoteDocumentCache.getEntry(e,u).next(d=>{l=l.insert(u,d)}))).next(()=>this.populateOverlays(e,c,r)).next(()=>this.computeViews(e,l,c,re())).next(u=>({batchId:a,changes:Hf(u)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new U(n)).next(s=>{let i=Ds();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,s){const i=n.collectionGroup;let r=Ds();return this.indexManager.getCollectionParents(e,i).next(o=>S.forEach(o,a=>{const l=function(c,u){return new ms(u,null,c.explicitOrderBy.slice(),c.filters.slice(),c.limit,c.limitType,c.startAt,c.endAt)}(n,a.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,s).next(c=>{c.forEach((u,h)=>{r=r.insert(u,h)})})}).next(()=>r))}getDocumentsMatchingCollectionQuery(e,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,s.largestBatchId).next(r=>(i=r,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,s,i))).next(r=>{i.forEach((a,l)=>{const c=l.getKey();r.get(c)===null&&(r=r.insert(c,je.newInvalidDocument(c)))});let o=Ds();return r.forEach((a,l)=>{const c=i.get(a);c!==void 0&&Us(c.mutation,l,at.empty(),Pe.now()),io(n,l)&&(o=o.insert(a,l))}),o})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x_{constructor(e){this.Tt=e,this.es=new Map,this.ns=new Map}getBundleMetadata(e,n){return S.resolve(this.es.get(n))}saveBundleMetadata(e,n){var s;return this.es.set(n.id,{id:(s=n).id,version:s.version,createTime:Pt(s.createTime)}),S.resolve()}getNamedQuery(e,n){return S.resolve(this.ns.get(n))}saveNamedQuery(e,n){return this.ns.set(n.name,function(s){return{name:s.name,query:R_(s.bundledQuery),readTime:Pt(s.readTime)}}(n)),S.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V_{constructor(){this.overlays=new Re(U.comparator),this.ss=new Map}getOverlay(e,n){return S.resolve(this.overlays.get(n))}getOverlays(e,n){const s=wn();return S.forEach(n,i=>this.getOverlay(e,i).next(r=>{r!==null&&s.set(i,r)})).next(()=>s)}saveOverlays(e,n,s){return s.forEach((i,r)=>{this.ce(e,n,r)}),S.resolve()}removeOverlaysForBatchId(e,n,s){const i=this.ss.get(s);return i!==void 0&&(i.forEach(r=>this.overlays=this.overlays.remove(r)),this.ss.delete(s)),S.resolve()}getOverlaysForCollection(e,n,s){const i=wn(),r=n.length+1,o=new U(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,c=l.getKey();if(!n.isPrefixOf(c.path))break;c.path.length===r&&l.largestBatchId>s&&i.set(l.getKey(),l)}return S.resolve(i)}getOverlaysForCollectionGroup(e,n,s,i){let r=new Re((c,u)=>c-u);const o=this.overlays.getIterator();for(;o.hasNext();){const c=o.getNext().value;if(c.getKey().getCollectionGroup()===n&&c.largestBatchId>s){let u=r.get(c.largestBatchId);u===null&&(u=wn(),r=r.insert(c.largestBatchId,u)),u.set(c.getKey(),c)}}const a=wn(),l=r.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((c,u)=>a.set(c,u)),!(a.size()>=i)););return S.resolve(a)}ce(e,n,s){const i=this.overlays.get(s.key);if(i!==null){const o=this.ss.get(i.largestBatchId).delete(s.key);this.ss.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new D_(n,s));let r=this.ss.get(n);r===void 0&&(r=re(),this.ss.set(n,r)),this.ss.set(n,r.add(s.key))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ul{constructor(){this.rs=new De(Oe.os),this.us=new De(Oe.cs)}isEmpty(){return this.rs.isEmpty()}addReference(e,n){const s=new Oe(e,n);this.rs=this.rs.add(s),this.us=this.us.add(s)}hs(e,n){e.forEach(s=>this.addReference(s,n))}removeReference(e,n){this.ls(new Oe(e,n))}fs(e,n){e.forEach(s=>this.removeReference(s,n))}ds(e){const n=new U(new we([])),s=new Oe(n,e),i=new Oe(n,e+1),r=[];return this.us.forEachInRange([s,i],o=>{this.ls(o),r.push(o.key)}),r}_s(){this.rs.forEach(e=>this.ls(e))}ls(e){this.rs=this.rs.delete(e),this.us=this.us.delete(e)}ws(e){const n=new U(new we([])),s=new Oe(n,e),i=new Oe(n,e+1);let r=re();return this.us.forEachInRange([s,i],o=>{r=r.add(o.key)}),r}containsKey(e){const n=new Oe(e,0),s=this.rs.firstAfterOrEqual(n);return s!==null&&e.isEqual(s.key)}}class Oe{constructor(e,n){this.key=e,this.gs=n}static os(e,n){return U.comparator(e.key,n.key)||ce(e.gs,n.gs)}static cs(e,n){return ce(e.gs,n.gs)||U.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B_{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.ys=1,this.ps=new De(Oe.os)}checkEmpty(e){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,s,i){const r=this.ys;this.ys++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new P_(r,n,s,i);this.mutationQueue.push(o);for(const a of i)this.ps=this.ps.add(new Oe(a.key,r)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return S.resolve(o)}lookupMutationBatch(e,n){return S.resolve(this.Is(n))}getNextMutationBatchAfterBatchId(e,n){const s=n+1,i=this.Ts(s),r=i<0?0:i;return S.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?-1:this.ys-1)}getAllMutationBatches(e){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const s=new Oe(n,0),i=new Oe(n,Number.POSITIVE_INFINITY),r=[];return this.ps.forEachInRange([s,i],o=>{const a=this.Is(o.gs);r.push(a)}),S.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,n){let s=new De(ce);return n.forEach(i=>{const r=new Oe(i,0),o=new Oe(i,Number.POSITIVE_INFINITY);this.ps.forEachInRange([r,o],a=>{s=s.add(a.gs)})}),S.resolve(this.Es(s))}getAllMutationBatchesAffectingQuery(e,n){const s=n.path,i=s.length+1;let r=s;U.isDocumentKey(r)||(r=r.child(""));const o=new Oe(new U(r),0);let a=new De(ce);return this.ps.forEachWhile(l=>{const c=l.key.path;return!!s.isPrefixOf(c)&&(c.length===i&&(a=a.add(l.gs)),!0)},o),S.resolve(this.Es(a))}Es(e){const n=[];return e.forEach(s=>{const i=this.Is(s);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){ye(this.As(n.batchId,"removed")===0),this.mutationQueue.shift();let s=this.ps;return S.forEach(n.mutations,i=>{const r=new Oe(i.key,n.batchId);return s=s.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.ps=s})}bn(e){}containsKey(e,n){const s=new Oe(n,0),i=this.ps.firstAfterOrEqual(s);return S.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,S.resolve()}As(e,n){return this.Ts(e)}Ts(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Is(e){const n=this.Ts(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j_{constructor(e){this.Rs=e,this.docs=new Re(U.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const s=n.key,i=this.docs.get(s),r=i?i.size:0,o=this.Rs(n);return this.docs=this.docs.insert(s,{document:n.mutableCopy(),size:o}),this.size+=o-r,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const s=this.docs.get(n);return S.resolve(s?s.document.mutableCopy():je.newInvalidDocument(n))}getEntries(e,n){let s=Ht();return n.forEach(i=>{const r=this.docs.get(i);s=s.insert(i,r?r.document.mutableCopy():je.newInvalidDocument(i))}),S.resolve(s)}getDocumentsMatchingQuery(e,n,s,i){let r=Ht();const o=n.path,a=new U(o.child("")),l=this.docs.getIteratorFrom(a);for(;l.hasNext();){const{key:c,value:{document:u}}=l.getNext();if(!o.isPrefixOf(c.path))break;c.path.length>o.length+1||Db(Pb(u),s)<=0||(i.has(u.key)||io(n,u))&&(r=r.insert(u.key,u.mutableCopy()))}return S.resolve(r)}getAllFromCollectionGroup(e,n,s,i){q()}bs(e,n){return S.forEach(this.docs,s=>n(s))}newChangeBuffer(e){return new q_(this)}getSize(e){return S.resolve(this.size)}}class q_ extends M_{constructor(e){super(),this.Xn=e}applyChanges(e){const n=[];return this.changes.forEach((s,i)=>{i.isValidDocument()?n.push(this.Xn.addEntry(e,i)):this.Xn.removeEntry(s)}),S.waitFor(n)}getFromCache(e,n){return this.Xn.getEntry(e,n)}getAllFromCache(e,n){return this.Xn.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $_{constructor(e){this.persistence=e,this.vs=new ys(n=>Pl(n),Dl),this.lastRemoteSnapshotVersion=K.min(),this.highestTargetId=0,this.Ps=0,this.Vs=new Ul,this.targetCount=0,this.Ss=os.Vn()}forEachTarget(e,n){return this.vs.forEach((s,i)=>n(i)),S.resolve()}getLastRemoteSnapshotVersion(e){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return S.resolve(this.Ps)}allocateTargetId(e){return this.highestTargetId=this.Ss.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(e,n,s){return s&&(this.lastRemoteSnapshotVersion=s),n>this.Ps&&(this.Ps=n),S.resolve()}xn(e){this.vs.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.Ss=new os(n),this.highestTargetId=n),e.sequenceNumber>this.Ps&&(this.Ps=e.sequenceNumber)}addTargetData(e,n){return this.xn(n),this.targetCount+=1,S.resolve()}updateTargetData(e,n){return this.xn(n),S.resolve()}removeTargetData(e,n){return this.vs.delete(n.target),this.Vs.ds(n.targetId),this.targetCount-=1,S.resolve()}removeTargets(e,n,s){let i=0;const r=[];return this.vs.forEach((o,a)=>{a.sequenceNumber<=n&&s.get(a.targetId)===null&&(this.vs.delete(o),r.push(this.removeMatchingKeysForTargetId(e,a.targetId)),i++)}),S.waitFor(r).next(()=>i)}getTargetCount(e){return S.resolve(this.targetCount)}getTargetData(e,n){const s=this.vs.get(n)||null;return S.resolve(s)}addMatchingKeys(e,n,s){return this.Vs.hs(n,s),S.resolve()}removeMatchingKeys(e,n,s){this.Vs.fs(n,s);const i=this.persistence.referenceDelegate,r=[];return i&&n.forEach(o=>{r.push(i.markPotentiallyOrphaned(e,o))}),S.waitFor(r)}removeMatchingKeysForTargetId(e,n){return this.Vs.ds(n),S.resolve()}getMatchingKeysForTargetId(e,n){const s=this.Vs.ws(n);return S.resolve(s)}containsKey(e,n){return S.resolve(this.Vs.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H_{constructor(e,n){this.Ds={},this.overlays={},this.Cs=new kl(0),this.xs=!1,this.xs=!0,this.referenceDelegate=e(this),this.Ns=new $_(this),this.indexManager=new O_,this.remoteDocumentCache=function(s){return new j_(s)}(s=>this.referenceDelegate.ks(s)),this.Tt=new N_(n),this.Os=new x_(this.Tt)}start(){return Promise.resolve()}shutdown(){return this.xs=!1,Promise.resolve()}get started(){return this.xs}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new V_,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let s=this.Ds[e.toKey()];return s||(s=new B_(n,this.referenceDelegate),this.Ds[e.toKey()]=s),s}getTargetCache(){return this.Ns}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Os}runTransaction(e,n,s){M("MemoryPersistence","Starting transaction:",e);const i=new z_(this.Cs.next());return this.referenceDelegate.Ms(),s(i).next(r=>this.referenceDelegate.Fs(i).next(()=>r)).toPromise().then(r=>(i.raiseOnCommittedEvent(),r))}$s(e,n){return S.or(Object.values(this.Ds).map(s=>()=>s.containsKey(e,n)))}}class z_ extends Rb{constructor(e){super(),this.currentSequenceNumber=e}}class Fl{constructor(e){this.persistence=e,this.Bs=new Ul,this.Ls=null}static qs(e){return new Fl(e)}get Us(){if(this.Ls)return this.Ls;throw q()}addReference(e,n,s){return this.Bs.addReference(s,n),this.Us.delete(s.toString()),S.resolve()}removeReference(e,n,s){return this.Bs.removeReference(s,n),this.Us.add(s.toString()),S.resolve()}markPotentiallyOrphaned(e,n){return this.Us.add(n.toString()),S.resolve()}removeTarget(e,n){this.Bs.ds(n.targetId).forEach(i=>this.Us.add(i.toString()));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(r=>this.Us.add(r.toString()))}).next(()=>s.removeTargetData(e,n))}Ms(){this.Ls=new Set}Fs(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.Us,s=>{const i=U.fromPath(s);return this.Ks(e,i).next(r=>{r||n.removeEntry(i,K.min())})}).next(()=>(this.Ls=null,n.apply(e)))}updateLimboDocument(e,n){return this.Ks(e,n).next(s=>{s?this.Us.delete(n.toString()):this.Us.add(n.toString())})}ks(e){return 0}Ks(e,n){return S.or([()=>S.resolve(this.Bs.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.$s(e,n)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xl{constructor(e,n,s,i){this.targetId=e,this.fromCache=n,this.Ci=s,this.xi=i}static Ni(e,n){let s=re(),i=re();for(const r of n.docChanges)switch(r.type){case 0:s=s.add(r.doc.key);break;case 1:i=i.add(r.doc.key)}return new xl(e,n.fromCache,s,i)}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K_{constructor(){this.ki=!1}initialize(e,n){this.Oi=e,this.indexManager=n,this.ki=!0}getDocumentsMatchingQuery(e,n,s,i){return this.Mi(e,n).next(r=>r||this.Fi(e,n,i,s)).next(r=>r||this.$i(e,n))}Mi(e,n){if(pu(n))return S.resolve(null);let s=$t(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Ia(n,null,"F"),s=$t(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(r=>{const o=re(...r);return this.Oi.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,s).next(l=>{const c=this.Bi(n,a);return this.Li(n,c,o,l.readTime)?this.Mi(e,Ia(n,null,"F")):this.qi(e,c,n,l)}))})))}Fi(e,n,s,i){return pu(n)||i.isEqual(K.min())?this.$i(e,n):this.Oi.getDocuments(e,s).next(r=>{const o=this.Bi(n,r);return this.Li(n,o,s,i)?this.$i(e,n):(iu()<=le.DEBUG&&M("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Ta(n)),this.qi(e,o,n,Ab(i,-1)))})}Bi(e,n){let s=new De(Of(e));return n.forEach((i,r)=>{io(e,r)&&(s=s.add(r))}),s}Li(e,n,s,i){if(e.limit===null)return!1;if(s.size!==n.size)return!0;const r=e.limitType==="F"?n.last():n.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(i)>0)}$i(e,n){return iu()<=le.DEBUG&&M("QueryEngine","Using full collection scan to execute query:",Ta(n)),this.Oi.getDocumentsMatchingQuery(e,n,rn.min())}qi(e,n,s,i){return this.Oi.getDocumentsMatchingQuery(e,s,i).next(r=>(n.forEach(o=>{r=r.insert(o.key,o)}),r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W_{constructor(e,n,s,i){this.persistence=e,this.Ui=n,this.Tt=i,this.Ki=new Re(ce),this.Gi=new ys(r=>Pl(r),Dl),this.Qi=new Map,this.ji=e.getRemoteDocumentCache(),this.Ns=e.getTargetCache(),this.Os=e.getBundleCache(),this.zi(s)}zi(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new F_(this.ji,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ji.setIndexManager(this.indexManager),this.Ui.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ki))}}function G_(t,e,n,s){return new W_(t,e,n,s)}async function tp(t,e){const n=Q(t);return await n.persistence.runTransaction("Handle user change","readonly",s=>{let i;return n.mutationQueue.getAllMutationBatches(s).next(r=>(i=r,n.zi(e),n.mutationQueue.getAllMutationBatches(s))).next(r=>{const o=[],a=[];let l=re();for(const c of i){o.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}for(const c of r){a.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}return n.localDocuments.getDocuments(s,l).next(c=>({Wi:c,removedBatchIds:o,addedBatchIds:a}))})})}function Q_(t,e){const n=Q(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",s=>{const i=e.batch.keys(),r=n.ji.newChangeBuffer({trackRemovals:!0});return function(o,a,l,c){const u=l.batch,h=u.keys();let d=S.resolve();return h.forEach(g=>{d=d.next(()=>c.getEntry(a,g)).next(m=>{const y=l.docVersions.get(g);ye(y!==null),m.version.compareTo(y)<0&&(u.applyToRemoteDocument(m,l),m.isValidDocument()&&(m.setReadTime(l.commitVersion),c.addEntry(m)))})}),d.next(()=>o.mutationQueue.removeMutationBatch(a,u))}(n,s,e,r).next(()=>r.apply(s)).next(()=>n.mutationQueue.performConsistencyCheck(s)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(s,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,function(o){let a=re();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(a=a.add(o.batch.mutations[l].key));return a}(e))).next(()=>n.localDocuments.getDocuments(s,i))})}function np(t){const e=Q(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Ns.getLastRemoteSnapshotVersion(n))}function Y_(t,e){const n=Q(t),s=e.snapshotVersion;let i=n.Ki;return n.persistence.runTransaction("Apply remote event","readwrite-primary",r=>{const o=n.ji.newChangeBuffer({trackRemovals:!0});i=n.Ki;const a=[];e.targetChanges.forEach((u,h)=>{const d=i.get(h);if(!d)return;a.push(n.Ns.removeMatchingKeys(r,u.removedDocuments,h).next(()=>n.Ns.addMatchingKeys(r,u.addedDocuments,h)));let g=d.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.has(h)?g=g.withResumeToken(We.EMPTY_BYTE_STRING,K.min()).withLastLimboFreeSnapshotVersion(K.min()):u.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(u.resumeToken,s)),i=i.insert(h,g),function(m,y,w){return m.resumeToken.approximateByteSize()===0||y.snapshotVersion.toMicroseconds()-m.snapshotVersion.toMicroseconds()>=3e8?!0:w.addedDocuments.size+w.modifiedDocuments.size+w.removedDocuments.size>0}(d,g,u)&&a.push(n.Ns.updateTargetData(r,g))});let l=Ht(),c=re();if(e.documentUpdates.forEach(u=>{e.resolvedLimboDocuments.has(u)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(r,u))}),a.push(X_(r,o,e.documentUpdates).next(u=>{l=u.Hi,c=u.Ji})),!s.isEqual(K.min())){const u=n.Ns.getLastRemoteSnapshotVersion(r).next(h=>n.Ns.setTargetsMetadata(r,r.currentSequenceNumber,s));a.push(u)}return S.waitFor(a).next(()=>o.apply(r)).next(()=>n.localDocuments.getLocalViewOfDocuments(r,l,c)).next(()=>l)}).then(r=>(n.Ki=i,r))}function X_(t,e,n){let s=re(),i=re();return n.forEach(r=>s=s.add(r)),e.getEntries(t,s).next(r=>{let o=Ht();return n.forEach((a,l)=>{const c=r.get(a);l.isFoundDocument()!==c.isFoundDocument()&&(i=i.add(a)),l.isNoDocument()&&l.version.isEqual(K.min())?(e.removeEntry(a,l.readTime),o=o.insert(a,l)):!c.isValidDocument()||l.version.compareTo(c.version)>0||l.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(l),o=o.insert(a,l)):M("LocalStore","Ignoring outdated watch update for ",a,". Current version:",c.version," Watch version:",l.version)}),{Hi:o,Ji:i}})}function J_(t,e){const n=Q(t);return n.persistence.runTransaction("Get next mutation batch","readonly",s=>(e===void 0&&(e=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(s,e)))}function Z_(t,e){const n=Q(t);return n.persistence.runTransaction("Allocate target","readwrite",s=>{let i;return n.Ns.getTargetData(s,e).next(r=>r?(i=r,S.resolve(i)):n.Ns.allocateTargetId(s).next(o=>(i=new In(e,o,0,s.currentSequenceNumber),n.Ns.addTargetData(s,i).next(()=>i))))}).then(s=>{const i=n.Ki.get(s.targetId);return(i===null||s.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.Ki=n.Ki.insert(s.targetId,s),n.Gi.set(e,s.targetId)),s})}async function Aa(t,e,n){const s=Q(t),i=s.Ki.get(e),r=n?"readwrite":"readwrite-primary";try{n||await s.persistence.runTransaction("Release target",r,o=>s.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Ai(o))throw o;M("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}s.Ki=s.Ki.remove(e),s.Gi.delete(i.target)}function Iu(t,e,n){const s=Q(t);let i=K.min(),r=re();return s.persistence.runTransaction("Execute query","readonly",o=>function(a,l,c){const u=Q(a),h=u.Gi.get(c);return h!==void 0?S.resolve(u.Ki.get(h)):u.Ns.getTargetData(l,c)}(s,o,$t(e)).next(a=>{if(a)return i=a.lastLimboFreeSnapshotVersion,s.Ns.getMatchingKeysForTargetId(o,a.targetId).next(l=>{r=l})}).next(()=>s.Ui.getDocumentsMatchingQuery(o,e,n?i:K.min(),n?r:re())).next(a=>(e0(s,Qb(e),a),{documents:a,Yi:r})))}function e0(t,e,n){let s=t.Qi.get(e)||K.min();n.forEach((i,r)=>{r.readTime.compareTo(s)>0&&(s=r.readTime)}),t.Qi.set(e,s)}class Tu{constructor(){this.activeTargetIds=Kf()}sr(e){this.activeTargetIds=this.activeTargetIds.add(e)}ir(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nr(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class t0{constructor(){this.Ur=new Tu,this.Kr={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,s){}addLocalQueryTarget(e){return this.Ur.sr(e),this.Kr[e]||"not-current"}updateQueryState(e,n,s){this.Kr[e]=n}removeLocalQueryTarget(e){this.Ur.ir(e)}isLocalQueryTarget(e){return this.Ur.activeTargetIds.has(e)}clearQueryState(e){delete this.Kr[e]}getAllActiveQueryTargets(){return this.Ur.activeTargetIds}isActiveQueryTarget(e){return this.Ur.activeTargetIds.has(e)}start(){return this.Ur=new Tu,Promise.resolve()}handleUserChange(e,n,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n0{Gr(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Su{constructor(){this.Qr=()=>this.jr(),this.zr=()=>this.Wr(),this.Hr=[],this.Jr()}Gr(e){this.Hr.push(e)}shutdown(){window.removeEventListener("online",this.Qr),window.removeEventListener("offline",this.zr)}Jr(){window.addEventListener("online",this.Qr),window.addEventListener("offline",this.zr)}jr(){M("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.Hr)e(0)}Wr(){M("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.Hr)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i0{constructor(e){this.Yr=e.Yr,this.Zr=e.Zr}Xr(e){this.eo=e}no(e){this.so=e}onMessage(e){this.io=e}close(){this.Zr()}send(e){this.Yr(e)}ro(){this.eo()}oo(e){this.so(e)}uo(e){this.io(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r0 extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http";this.co=n+"://"+e.host,this.ao="projects/"+this.databaseId.projectId+"/databases/"+this.databaseId.database+"/documents"}get ho(){return!1}lo(e,n,s,i,r){const o=this.fo(e,n);M("RestConnection","Sending: ",o,s);const a={};return this._o(a,i,r),this.wo(e,o,a,s).then(l=>(M("RestConnection","Received: ",l),l),l=>{throw ya("RestConnection",`${e} failed with error: `,l,"url: ",o,"request:",s),l})}mo(e,n,s,i,r,o){return this.lo(e,n,s,i,r)}_o(e,n,s){e["X-Goog-Api-Client"]="gl-js/ fire/"+gs,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((i,r)=>e[r]=i),s&&s.headers.forEach((i,r)=>e[r]=i)}fo(e,n){const s=s0[e];return`${this.co}/v1/${n}:${s}`}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams}wo(e,n,s,i){return new Promise((r,o)=>{const a=new vb;a.setWithCredentials(!0),a.listenOnce(gb.COMPLETE,()=>{try{switch(a.getLastErrorCode()){case jo.NO_ERROR:const c=a.getResponseJson();M("Connection","XHR received:",JSON.stringify(c)),r(c);break;case jo.TIMEOUT:M("Connection",'RPC "'+e+'" timed out'),o(new D(E.DEADLINE_EXCEEDED,"Request time out"));break;case jo.HTTP_ERROR:const u=a.getStatus();if(M("Connection",'RPC "'+e+'" failed with status:',u,"response text:",a.getResponseText()),u>0){let h=a.getResponseJson();Array.isArray(h)&&(h=h[0]);const d=h==null?void 0:h.error;if(d&&d.status&&d.message){const g=function(m){const y=m.toLowerCase().replace(/_/g,"-");return Object.values(E).indexOf(y)>=0?y:E.UNKNOWN}(d.status);o(new D(g,d.message))}else o(new D(E.UNKNOWN,"Server responded with status "+a.getStatus()))}else o(new D(E.UNAVAILABLE,"Connection failed."));break;default:q()}}finally{M("Connection",'RPC "'+e+'" completed.')}});const l=JSON.stringify(i);a.send(n,"POST",l,s,15)})}yo(e,n,s){const i=[this.co,"/","google.firestore.v1.Firestore","/",e,"/channel"],r=fb(),o=pb(),a={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling};this.useFetchStreams&&(a.xmlHttpFactory=new yb({})),this._o(a.initMessageHeaders,n,s),a.encodeInitMessageHeaders=!0;const l=i.join("");M("Connection","Creating WebChannel: "+l,a);const c=r.createWebChannel(l,a);let u=!1,h=!1;const d=new i0({Yr:m=>{h?M("Connection","Not sending because WebChannel is closed:",m):(u||(M("Connection","Opening WebChannel transport."),c.open(),u=!0),M("Connection","WebChannel sending:",m),c.send(m))},Zr:()=>c.close()}),g=(m,y,w)=>{m.listen(y,I=>{try{w(I)}catch(k){setTimeout(()=>{throw k},0)}})};return g(c,zi.EventType.OPEN,()=>{h||M("Connection","WebChannel transport opened.")}),g(c,zi.EventType.CLOSE,()=>{h||(h=!0,M("Connection","WebChannel transport closed"),d.oo())}),g(c,zi.EventType.ERROR,m=>{h||(h=!0,ya("Connection","WebChannel transport errored:",m),d.oo(new D(E.UNAVAILABLE,"The operation could not be completed")))}),g(c,zi.EventType.MESSAGE,m=>{var y;if(!h){const w=m.data[0];ye(!!w);const I=w,k=I.error||((y=I[0])===null||y===void 0?void 0:y.error);if(k){M("Connection","WebChannel received error:",k);const A=k.status;let T=function(x){const F=Se[x];if(F!==void 0)return qf(F)}(A),C=k.message;T===void 0&&(T=E.INTERNAL,C="Unknown error status: "+A+" with message "+k.message),h=!0,d.oo(new D(T,C)),c.close()}else M("Connection","WebChannel received:",w),d.uo(w)}}),g(o,mb.STAT_EVENT,m=>{m.stat===nu.PROXY?M("Connection","Detected buffering proxy"):m.stat===nu.NOPROXY&&M("Connection","Detected no buffering proxy")}),setTimeout(()=>{d.ro()},0),d}}function $o(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lo(t){return new g_(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sp{constructor(e,n,s=1e3,i=1.5,r=6e4){this.Ys=e,this.timerId=n,this.po=s,this.Io=i,this.To=r,this.Eo=0,this.Ao=null,this.Ro=Date.now(),this.reset()}reset(){this.Eo=0}bo(){this.Eo=this.To}vo(e){this.cancel();const n=Math.floor(this.Eo+this.Po()),s=Math.max(0,Date.now()-this.Ro),i=Math.max(0,n-s);i>0&&M("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Eo} ms, delay with jitter: ${n} ms, last attempt: ${s} ms ago)`),this.Ao=this.Ys.enqueueAfterDelay(this.timerId,i,()=>(this.Ro=Date.now(),e())),this.Eo*=this.Io,this.Eo<this.po&&(this.Eo=this.po),this.Eo>this.To&&(this.Eo=this.To)}Vo(){this.Ao!==null&&(this.Ao.skipDelay(),this.Ao=null)}cancel(){this.Ao!==null&&(this.Ao.cancel(),this.Ao=null)}Po(){return(Math.random()-.5)*this.Eo}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ip{constructor(e,n,s,i,r,o,a,l){this.Ys=e,this.So=s,this.Do=i,this.connection=r,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.Co=0,this.xo=null,this.No=null,this.stream=null,this.ko=new sp(e,n)}Oo(){return this.state===1||this.state===5||this.Mo()}Mo(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.Fo()}async stop(){this.Oo()&&await this.close(0)}$o(){this.state=0,this.ko.reset()}Bo(){this.Mo()&&this.xo===null&&(this.xo=this.Ys.enqueueAfterDelay(this.So,6e4,()=>this.Lo()))}qo(e){this.Uo(),this.stream.send(e)}async Lo(){if(this.Mo())return this.close(0)}Uo(){this.xo&&(this.xo.cancel(),this.xo=null)}Ko(){this.No&&(this.No.cancel(),this.No=null)}async close(e,n){this.Uo(),this.Ko(),this.ko.cancel(),this.Co++,e!==4?this.ko.reset():n&&n.code===E.RESOURCE_EXHAUSTED?(qt(n.toString()),qt("Using maximum backoff delay to prevent overloading the backend."),this.ko.bo()):n&&n.code===E.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Go(),this.stream.close(),this.stream=null),this.state=e,await this.listener.no(n)}Go(){}auth(){this.state=1;const e=this.Qo(this.Co),n=this.Co;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([s,i])=>{this.Co===n&&this.jo(s,i)},s=>{e(()=>{const i=new D(E.UNKNOWN,"Fetching auth token failed: "+s.message);return this.zo(i)})})}jo(e,n){const s=this.Qo(this.Co);this.stream=this.Wo(e,n),this.stream.Xr(()=>{s(()=>(this.state=2,this.No=this.Ys.enqueueAfterDelay(this.Do,1e4,()=>(this.Mo()&&(this.state=3),Promise.resolve())),this.listener.Xr()))}),this.stream.no(i=>{s(()=>this.zo(i))}),this.stream.onMessage(i=>{s(()=>this.onMessage(i))})}Fo(){this.state=5,this.ko.vo(async()=>{this.state=0,this.start()})}zo(e){return M("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}Qo(e){return n=>{this.Ys.enqueueAndForget(()=>this.Co===e?n():(M("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class o0 extends ip{constructor(e,n,s,i,r,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,s,i,o),this.Tt=r}Wo(e,n){return this.connection.yo("Listen",e,n)}onMessage(e){this.ko.reset();const n=v_(this.Tt,e),s=function(i){if(!("targetChange"in i))return K.min();const r=i.targetChange;return r.targetIds&&r.targetIds.length?K.min():r.readTime?Pt(r.readTime):K.min()}(e);return this.listener.Ho(n,s)}Jo(e){const n={};n.database=ka(this.Tt),n.addTarget=function(i,r){let o;const a=r.target;return o=_a(a)?{documents:__(i,a)}:{query:E_(i,a)},o.targetId=r.targetId,r.resumeToken.approximateByteSize()>0?o.resumeToken=Qf(i,r.resumeToken):r.snapshotVersion.compareTo(K.min())>0&&(o.readTime=Pr(i,r.snapshotVersion.toTimestamp())),o}(this.Tt,e);const s=T_(this.Tt,e);s&&(n.labels=s),this.qo(n)}Yo(e){const n={};n.database=ka(this.Tt),n.removeTarget=e,this.qo(n)}}class a0 extends ip{constructor(e,n,s,i,r,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,s,i,o),this.Tt=r,this.Zo=!1}get Xo(){return this.Zo}start(){this.Zo=!1,this.lastStreamToken=void 0,super.start()}Go(){this.Zo&&this.tu([])}Wo(e,n){return this.connection.yo("Write",e,n)}onMessage(e){if(ye(!!e.streamToken),this.lastStreamToken=e.streamToken,this.Zo){this.ko.reset();const n=b_(e.writeResults,e.commitTime),s=Pt(e.commitTime);return this.listener.eu(s,n)}return ye(!e.writeResults||e.writeResults.length===0),this.Zo=!0,this.listener.nu()}su(){const e={};e.database=ka(this.Tt),this.qo(e)}tu(e){const n={streamToken:this.lastStreamToken,writes:e.map(s=>w_(this.Tt,s))};this.qo(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l0 extends class{}{constructor(e,n,s,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=s,this.Tt=i,this.iu=!1}ru(){if(this.iu)throw new D(E.FAILED_PRECONDITION,"The client has already been terminated.")}lo(e,n,s){return this.ru(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,r])=>this.connection.lo(e,n,s,i,r)).catch(i=>{throw i.name==="FirebaseError"?(i.code===E.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new D(E.UNKNOWN,i.toString())})}mo(e,n,s,i){return this.ru(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([r,o])=>this.connection.mo(e,n,s,r,o,i)).catch(r=>{throw r.name==="FirebaseError"?(r.code===E.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new D(E.UNKNOWN,r.toString())})}terminate(){this.iu=!0}}class c0{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.ou=0,this.uu=null,this.cu=!0}au(){this.ou===0&&(this.hu("Unknown"),this.uu=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.uu=null,this.lu("Backend didn't respond within 10 seconds."),this.hu("Offline"),Promise.resolve())))}fu(e){this.state==="Online"?this.hu("Unknown"):(this.ou++,this.ou>=1&&(this.du(),this.lu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.hu("Offline")))}set(e){this.du(),this.ou=0,e==="Online"&&(this.cu=!1),this.hu(e)}hu(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}lu(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.cu?(qt(n),this.cu=!1):M("OnlineStateTracker",n)}du(){this.uu!==null&&(this.uu.cancel(),this.uu=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u0{constructor(e,n,s,i,r){this.localStore=e,this.datastore=n,this.asyncQueue=s,this.remoteSyncer={},this._u=[],this.wu=new Map,this.mu=new Set,this.gu=[],this.yu=r,this.yu.Gr(o=>{s.enqueueAndForget(async()=>{On(this)&&(M("RemoteStore","Restarting streams for network reachability change."),await async function(a){const l=Q(a);l.mu.add(4),await Ni(l),l.pu.set("Unknown"),l.mu.delete(4),await co(l)}(this))})}),this.pu=new c0(s,i)}}async function co(t){if(On(t))for(const e of t.gu)await e(!0)}async function Ni(t){for(const e of t.gu)await e(!1)}function rp(t,e){const n=Q(t);n.wu.has(e.targetId)||(n.wu.set(e.targetId,e),jl(n)?Bl(n):vs(n).Mo()&&Vl(n,e))}function op(t,e){const n=Q(t),s=vs(n);n.wu.delete(e),s.Mo()&&ap(n,e),n.wu.size===0&&(s.Mo()?s.Bo():On(n)&&n.pu.set("Unknown"))}function Vl(t,e){t.Iu.Ft(e.targetId),vs(t).Jo(e)}function ap(t,e){t.Iu.Ft(e),vs(t).Yo(e)}function Bl(t){t.Iu=new h_({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),ie:e=>t.wu.get(e)||null}),vs(t).start(),t.pu.au()}function jl(t){return On(t)&&!vs(t).Oo()&&t.wu.size>0}function On(t){return Q(t).mu.size===0}function lp(t){t.Iu=void 0}async function h0(t){t.wu.forEach((e,n)=>{Vl(t,e)})}async function d0(t,e){lp(t),jl(t)?(t.pu.fu(e),Bl(t)):t.pu.set("Unknown")}async function f0(t,e,n){if(t.pu.set("Online"),e instanceof Gf&&e.state===2&&e.cause)try{await async function(s,i){const r=i.cause;for(const o of i.targetIds)s.wu.has(o)&&(await s.remoteSyncer.rejectListen(o,r),s.wu.delete(o),s.Iu.removeTarget(o))}(t,e)}catch(s){M("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Dr(t,s)}else if(e instanceof sr?t.Iu.Qt(e):e instanceof Wf?t.Iu.Zt(e):t.Iu.Wt(e),!n.isEqual(K.min()))try{const s=await np(t.localStore);n.compareTo(s)>=0&&await function(i,r){const o=i.Iu.ee(r);return o.targetChanges.forEach((a,l)=>{if(a.resumeToken.approximateByteSize()>0){const c=i.wu.get(l);c&&i.wu.set(l,c.withResumeToken(a.resumeToken,r))}}),o.targetMismatches.forEach(a=>{const l=i.wu.get(a);if(!l)return;i.wu.set(a,l.withResumeToken(We.EMPTY_BYTE_STRING,l.snapshotVersion)),ap(i,a);const c=new In(l.target,a,1,l.sequenceNumber);Vl(i,c)}),i.remoteSyncer.applyRemoteEvent(o)}(t,n)}catch(s){M("RemoteStore","Failed to raise snapshot:",s),await Dr(t,s)}}async function Dr(t,e,n){if(!Ai(e))throw e;t.mu.add(1),await Ni(t),t.pu.set("Offline"),n||(n=()=>np(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{M("RemoteStore","Retrying IndexedDB access"),await n(),t.mu.delete(1),await co(t)})}function cp(t,e){return e().catch(n=>Dr(t,n,e))}async function uo(t){const e=Q(t),n=an(e);let s=e._u.length>0?e._u[e._u.length-1].batchId:-1;for(;p0(e);)try{const i=await J_(e.localStore,s);if(i===null){e._u.length===0&&n.Bo();break}s=i.batchId,g0(e,i)}catch(i){await Dr(e,i)}up(e)&&hp(e)}function p0(t){return On(t)&&t._u.length<10}function g0(t,e){t._u.push(e);const n=an(t);n.Mo()&&n.Xo&&n.tu(e.mutations)}function up(t){return On(t)&&!an(t).Oo()&&t._u.length>0}function hp(t){an(t).start()}async function m0(t){an(t).su()}async function y0(t){const e=an(t);for(const n of t._u)e.tu(n.mutations)}async function v0(t,e,n){const s=t._u.shift(),i=Ml.from(s,e,n);await cp(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await uo(t)}async function w0(t,e){e&&an(t).Xo&&await async function(n,s){if(i=s.code,o_(i)&&i!==E.ABORTED){const r=n._u.shift();an(n).$o(),await cp(n,()=>n.remoteSyncer.rejectFailedWrite(r.batchId,s)),await uo(n)}var i}(t,e),up(t)&&hp(t)}async function Cu(t,e){const n=Q(t);n.asyncQueue.verifyOperationInProgress(),M("RemoteStore","RemoteStore received new credentials");const s=On(n);n.mu.add(3),await Ni(n),s&&n.pu.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.mu.delete(3),await co(n)}async function b0(t,e){const n=Q(t);e?(n.mu.delete(2),await co(n)):e||(n.mu.add(2),await Ni(n),n.pu.set("Unknown"))}function vs(t){return t.Tu||(t.Tu=function(e,n,s){const i=Q(e);return i.ru(),new o0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.Tt,s)}(t.datastore,t.asyncQueue,{Xr:h0.bind(null,t),no:d0.bind(null,t),Ho:f0.bind(null,t)}),t.gu.push(async e=>{e?(t.Tu.$o(),jl(t)?Bl(t):t.pu.set("Unknown")):(await t.Tu.stop(),lp(t))})),t.Tu}function an(t){return t.Eu||(t.Eu=function(e,n,s){const i=Q(e);return i.ru(),new a0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.Tt,s)}(t.datastore,t.asyncQueue,{Xr:m0.bind(null,t),no:w0.bind(null,t),nu:y0.bind(null,t),eu:v0.bind(null,t)}),t.gu.push(async e=>{e?(t.Eu.$o(),await uo(t)):(await t.Eu.stop(),t._u.length>0&&(M("RemoteStore",`Stopping write stream with ${t._u.length} pending writes`),t._u=[]))})),t.Eu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(e,n,s,i,r){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=s,this.op=i,this.removalCallback=r,this.deferred=new nn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}static createAndSchedule(e,n,s,i,r){const o=Date.now()+s,a=new ql(e,n,o,i,r);return a.start(s),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new D(E.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function $l(t,e){if(qt("AsyncQueue",`${e}: ${t}`),Ai(t))return new D(E.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qn{constructor(e){this.comparator=e?(n,s)=>e(n,s)||U.comparator(n.key,s.key):(n,s)=>U.comparator(n.key,s.key),this.keyedMap=Ds(),this.sortedSet=new Re(this.comparator)}static emptySet(e){return new Qn(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,s)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Qn)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,r=s.getNext().key;if(!i.isEqual(r))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const s=new Qn;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=n,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ku{constructor(){this.Au=new Re(U.comparator)}track(e){const n=e.doc.key,s=this.Au.get(n);s?e.type!==0&&s.type===3?this.Au=this.Au.insert(n,e):e.type===3&&s.type!==1?this.Au=this.Au.insert(n,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.Au=this.Au.insert(n,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.Au=this.Au.insert(n,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.Au=this.Au.remove(n):e.type===1&&s.type===2?this.Au=this.Au.insert(n,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.Au=this.Au.insert(n,{type:2,doc:e.doc}):q():this.Au=this.Au.insert(n,e)}Ru(){const e=[];return this.Au.inorderTraversal((n,s)=>{e.push(s)}),e}}class as{constructor(e,n,s,i,r,o,a,l,c){this.query=e,this.docs=n,this.oldDocs=s,this.docChanges=i,this.mutatedKeys=r,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=l,this.hasCachedResults=c}static fromInitialDocuments(e,n,s,i,r){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new as(e,n,Qn.emptySet(n),o,s,i,!0,!1,r)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&so(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,s=e.docChanges;if(n.length!==s.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==s[i].type||!n[i].doc.isEqual(s[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _0{constructor(){this.bu=void 0,this.listeners=[]}}class E0{constructor(){this.queries=new ys(e=>Rf(e),so),this.onlineState="Unknown",this.vu=new Set}}async function dp(t,e){const n=Q(t),s=e.query;let i=!1,r=n.queries.get(s);if(r||(i=!0,r=new _0),i)try{r.bu=await n.onListen(s)}catch(o){const a=$l(o,`Initialization of query '${Ta(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,r),r.listeners.push(e),e.Pu(n.onlineState),r.bu&&e.Vu(r.bu)&&Hl(n)}async function fp(t,e){const n=Q(t),s=e.query;let i=!1;const r=n.queries.get(s);if(r){const o=r.listeners.indexOf(e);o>=0&&(r.listeners.splice(o,1),i=r.listeners.length===0)}if(i)return n.queries.delete(s),n.onUnlisten(s)}function I0(t,e){const n=Q(t);let s=!1;for(const i of e){const r=i.query,o=n.queries.get(r);if(o){for(const a of o.listeners)a.Vu(i)&&(s=!0);o.bu=i}}s&&Hl(n)}function T0(t,e,n){const s=Q(t),i=s.queries.get(e);if(i)for(const r of i.listeners)r.onError(n);s.queries.delete(e)}function Hl(t){t.vu.forEach(e=>{e.next()})}class pp{constructor(e,n,s){this.query=e,this.Su=n,this.Du=!1,this.Cu=null,this.onlineState="Unknown",this.options=s||{}}Vu(e){if(!this.options.includeMetadataChanges){const s=[];for(const i of e.docChanges)i.type!==3&&s.push(i);e=new as(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Du?this.xu(e)&&(this.Su.next(e),n=!0):this.Nu(e,this.onlineState)&&(this.ku(e),n=!0),this.Cu=e,n}onError(e){this.Su.error(e)}Pu(e){this.onlineState=e;let n=!1;return this.Cu&&!this.Du&&this.Nu(this.Cu,e)&&(this.ku(this.Cu),n=!0),n}Nu(e,n){if(!e.fromCache)return!0;const s=n!=="Offline";return(!this.options.Ou||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}xu(e){if(e.docChanges.length>0)return!0;const n=this.Cu&&this.Cu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ku(e){e=as.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Du=!0,this.Su.next(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gp{constructor(e){this.key=e}}class mp{constructor(e){this.key=e}}class S0{constructor(e,n){this.query=e,this.Ku=n,this.Gu=null,this.hasCachedResults=!1,this.current=!1,this.Qu=re(),this.mutatedKeys=re(),this.ju=Of(e),this.zu=new Qn(this.ju)}get Wu(){return this.Ku}Hu(e,n){const s=n?n.Ju:new ku,i=n?n.zu:this.zu;let r=n?n.mutatedKeys:this.mutatedKeys,o=i,a=!1;const l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,c=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((u,h)=>{const d=i.get(u),g=io(this.query,h)?h:null,m=!!d&&this.mutatedKeys.has(d.key),y=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations);let w=!1;d&&g?d.data.isEqual(g.data)?m!==y&&(s.track({type:3,doc:g}),w=!0):this.Yu(d,g)||(s.track({type:2,doc:g}),w=!0,(l&&this.ju(g,l)>0||c&&this.ju(g,c)<0)&&(a=!0)):!d&&g?(s.track({type:0,doc:g}),w=!0):d&&!g&&(s.track({type:1,doc:d}),w=!0,(l||c)&&(a=!0)),w&&(g?(o=o.add(g),r=y?r.add(u):r.delete(u)):(o=o.delete(u),r=r.delete(u)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const u=this.query.limitType==="F"?o.last():o.first();o=o.delete(u.key),r=r.delete(u.key),s.track({type:1,doc:u})}return{zu:o,Ju:s,Li:a,mutatedKeys:r}}Yu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,s){const i=this.zu;this.zu=e.zu,this.mutatedKeys=e.mutatedKeys;const r=e.Ju.Ru();r.sort((c,u)=>function(h,d){const g=m=>{switch(m){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return q()}};return g(h)-g(d)}(c.type,u.type)||this.ju(c.doc,u.doc)),this.Zu(s);const o=n?this.Xu():[],a=this.Qu.size===0&&this.current?1:0,l=a!==this.Gu;return this.Gu=a,r.length!==0||l?{snapshot:new as(this.query,e.zu,i,r,e.mutatedKeys,a===0,l,!1,!!s&&s.resumeToken.approximateByteSize()>0),tc:o}:{tc:o}}Pu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({zu:this.zu,Ju:new ku,mutatedKeys:this.mutatedKeys,Li:!1},!1)):{tc:[]}}ec(e){return!this.Ku.has(e)&&!!this.zu.has(e)&&!this.zu.get(e).hasLocalMutations}Zu(e){e&&(e.addedDocuments.forEach(n=>this.Ku=this.Ku.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ku=this.Ku.delete(n)),this.current=e.current)}Xu(){if(!this.current)return[];const e=this.Qu;this.Qu=re(),this.zu.forEach(s=>{this.ec(s.key)&&(this.Qu=this.Qu.add(s.key))});const n=[];return e.forEach(s=>{this.Qu.has(s)||n.push(new mp(s))}),this.Qu.forEach(s=>{e.has(s)||n.push(new gp(s))}),n}nc(e){this.Ku=e.Yi,this.Qu=re();const n=this.Hu(e.documents);return this.applyChanges(n,!0)}sc(){return as.fromInitialDocuments(this.query,this.zu,this.mutatedKeys,this.Gu===0,this.hasCachedResults)}}class C0{constructor(e,n,s){this.query=e,this.targetId=n,this.view=s}}class k0{constructor(e){this.key=e,this.ic=!1}}class A0{constructor(e,n,s,i,r,o){this.localStore=e,this.remoteStore=n,this.eventManager=s,this.sharedClientState=i,this.currentUser=r,this.maxConcurrentLimboResolutions=o,this.rc={},this.oc=new ys(a=>Rf(a),so),this.uc=new Map,this.cc=new Set,this.ac=new Re(U.comparator),this.hc=new Map,this.lc=new Ul,this.fc={},this.dc=new Map,this._c=os.Sn(),this.onlineState="Unknown",this.wc=void 0}get isPrimaryClient(){return this.wc===!0}}async function P0(t,e){const n=V0(t);let s,i;const r=n.oc.get(e);if(r)s=r.targetId,n.sharedClientState.addLocalQueryTarget(s),i=r.view.sc();else{const o=await Z_(n.localStore,$t(e));n.isPrimaryClient&&rp(n.remoteStore,o);const a=n.sharedClientState.addLocalQueryTarget(o.targetId);s=o.targetId,i=await D0(n,e,s,a==="current",o.resumeToken)}return i}async function D0(t,e,n,s,i){t.mc=(h,d,g)=>async function(m,y,w,I){let k=y.view.Hu(w);k.Li&&(k=await Iu(m.localStore,y.query,!1).then(({documents:C})=>y.view.Hu(C,k)));const A=I&&I.targetChanges.get(y.targetId),T=y.view.applyChanges(k,m.isPrimaryClient,A);return Pu(m,y.targetId,T.tc),T.snapshot}(t,h,d,g);const r=await Iu(t.localStore,e,!0),o=new S0(e,r.Yi),a=o.Hu(r.documents),l=Di.createSynthesizedTargetChangeForCurrentChange(n,s&&t.onlineState!=="Offline",i),c=o.applyChanges(a,t.isPrimaryClient,l);Pu(t,n,c.tc);const u=new C0(e,n,o);return t.oc.set(e,u),t.uc.has(n)?t.uc.get(n).push(e):t.uc.set(n,[e]),c.snapshot}async function N0(t,e){const n=Q(t),s=n.oc.get(e),i=n.uc.get(s.targetId);if(i.length>1)return n.uc.set(s.targetId,i.filter(r=>!so(r,e))),void n.oc.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Aa(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),op(n.remoteStore,s.targetId),Pa(n,s.targetId)}).catch(ki)):(Pa(n,s.targetId),await Aa(n.localStore,s.targetId,!0))}async function R0(t,e,n){const s=B0(t);try{const i=await function(r,o){const a=Q(r),l=Pe.now(),c=o.reduce((d,g)=>d.add(g.key),re());let u,h;return a.persistence.runTransaction("Locally write mutations","readwrite",d=>{let g=Ht(),m=re();return a.ji.getEntries(d,c).next(y=>{g=y,g.forEach((w,I)=>{I.isValidDocument()||(m=m.add(w))})}).next(()=>a.localDocuments.getOverlayedDocuments(d,g)).next(y=>{u=y;const w=[];for(const I of o){const k=s_(I,u.get(I.key).overlayedDocument);k!=null&&w.push(new dn(I.key,k,Df(k.value.mapValue),dt.exists(!0)))}return a.mutationQueue.addMutationBatch(d,l,w,o)}).next(y=>{h=y;const w=y.applyToLocalDocumentSet(u,m);return a.documentOverlayCache.saveOverlays(d,y.batchId,w)})}).then(()=>({batchId:h.batchId,changes:Hf(u)}))}(s.localStore,e);s.sharedClientState.addPendingMutation(i.batchId),function(r,o,a){let l=r.fc[r.currentUser.toKey()];l||(l=new Re(ce)),l=l.insert(o,a),r.fc[r.currentUser.toKey()]=l}(s,i.batchId,n),await Ri(s,i.changes),await uo(s.remoteStore)}catch(i){const r=$l(i,"Failed to persist write");n.reject(r)}}async function yp(t,e){const n=Q(t);try{const s=await Y_(n.localStore,e);e.targetChanges.forEach((i,r)=>{const o=n.hc.get(r);o&&(ye(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?o.ic=!0:i.modifiedDocuments.size>0?ye(o.ic):i.removedDocuments.size>0&&(ye(o.ic),o.ic=!1))}),await Ri(n,s,e)}catch(s){await ki(s)}}function Au(t,e,n){const s=Q(t);if(s.isPrimaryClient&&n===0||!s.isPrimaryClient&&n===1){const i=[];s.oc.forEach((r,o)=>{const a=o.view.Pu(e);a.snapshot&&i.push(a.snapshot)}),function(r,o){const a=Q(r);a.onlineState=o;let l=!1;a.queries.forEach((c,u)=>{for(const h of u.listeners)h.Pu(o)&&(l=!0)}),l&&Hl(a)}(s.eventManager,e),i.length&&s.rc.Ho(i),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function O0(t,e,n){const s=Q(t);s.sharedClientState.updateQueryState(e,"rejected",n);const i=s.hc.get(e),r=i&&i.key;if(r){let o=new Re(U.comparator);o=o.insert(r,je.newNoDocument(r,K.min()));const a=re().add(r),l=new ao(K.min(),new Map,new De(ce),o,a);await yp(s,l),s.ac=s.ac.remove(r),s.hc.delete(e),zl(s)}else await Aa(s.localStore,e,!1).then(()=>Pa(s,e,n)).catch(ki)}async function L0(t,e){const n=Q(t),s=e.batch.batchId;try{const i=await Q_(n.localStore,e);wp(n,s,null),vp(n,s),n.sharedClientState.updateMutationState(s,"acknowledged"),await Ri(n,i)}catch(i){await ki(i)}}async function M0(t,e,n){const s=Q(t);try{const i=await function(r,o){const a=Q(r);return a.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let c;return a.mutationQueue.lookupMutationBatch(l,o).next(u=>(ye(u!==null),c=u.keys(),a.mutationQueue.removeMutationBatch(l,u))).next(()=>a.mutationQueue.performConsistencyCheck(l)).next(()=>a.documentOverlayCache.removeOverlaysForBatchId(l,c,o)).next(()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,c)).next(()=>a.localDocuments.getDocuments(l,c))})}(s.localStore,e);wp(s,e,n),vp(s,e),s.sharedClientState.updateMutationState(e,"rejected",n),await Ri(s,i)}catch(i){await ki(i)}}function vp(t,e){(t.dc.get(e)||[]).forEach(n=>{n.resolve()}),t.dc.delete(e)}function wp(t,e,n){const s=Q(t);let i=s.fc[s.currentUser.toKey()];if(i){const r=i.get(e);r&&(n?r.reject(n):r.resolve(),i=i.remove(e)),s.fc[s.currentUser.toKey()]=i}}function Pa(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const s of t.uc.get(e))t.oc.delete(s),n&&t.rc.gc(s,n);t.uc.delete(e),t.isPrimaryClient&&t.lc.ds(e).forEach(s=>{t.lc.containsKey(s)||bp(t,s)})}function bp(t,e){t.cc.delete(e.path.canonicalString());const n=t.ac.get(e);n!==null&&(op(t.remoteStore,n),t.ac=t.ac.remove(e),t.hc.delete(n),zl(t))}function Pu(t,e,n){for(const s of n)s instanceof gp?(t.lc.addReference(s.key,e),U0(t,s)):s instanceof mp?(M("SyncEngine","Document no longer in limbo: "+s.key),t.lc.removeReference(s.key,e),t.lc.containsKey(s.key)||bp(t,s.key)):q()}function U0(t,e){const n=e.key,s=n.path.canonicalString();t.ac.get(n)||t.cc.has(s)||(M("SyncEngine","New document in limbo: "+n),t.cc.add(s),zl(t))}function zl(t){for(;t.cc.size>0&&t.ac.size<t.maxConcurrentLimboResolutions;){const e=t.cc.values().next().value;t.cc.delete(e);const n=new U(we.fromString(e)),s=t._c.next();t.hc.set(s,new k0(n)),t.ac=t.ac.insert(n,s),rp(t.remoteStore,new In($t(Nl(n.path)),s,2,kl.at))}}async function Ri(t,e,n){const s=Q(t),i=[],r=[],o=[];s.oc.isEmpty()||(s.oc.forEach((a,l)=>{o.push(s.mc(l,e,n).then(c=>{if((c||n)&&s.isPrimaryClient&&s.sharedClientState.updateQueryState(l.targetId,c!=null&&c.fromCache?"not-current":"current"),c){i.push(c);const u=xl.Ni(l.targetId,c);r.push(u)}}))}),await Promise.all(o),s.rc.Ho(i),await async function(a,l){const c=Q(a);try{await c.persistence.runTransaction("notifyLocalViewChanges","readwrite",u=>S.forEach(l,h=>S.forEach(h.Ci,d=>c.persistence.referenceDelegate.addReference(u,h.targetId,d)).next(()=>S.forEach(h.xi,d=>c.persistence.referenceDelegate.removeReference(u,h.targetId,d)))))}catch(u){if(!Ai(u))throw u;M("LocalStore","Failed to update sequence numbers: "+u)}for(const u of l){const h=u.targetId;if(!u.fromCache){const d=c.Ki.get(h),g=d.snapshotVersion,m=d.withLastLimboFreeSnapshotVersion(g);c.Ki=c.Ki.insert(h,m)}}}(s.localStore,r))}async function F0(t,e){const n=Q(t);if(!n.currentUser.isEqual(e)){M("SyncEngine","User change. New user:",e.toKey());const s=await tp(n.localStore,e);n.currentUser=e,function(i,r){i.dc.forEach(o=>{o.forEach(a=>{a.reject(new D(E.CANCELLED,r))})}),i.dc.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Ri(n,s.Wi)}}function x0(t,e){const n=Q(t),s=n.hc.get(e);if(s&&s.ic)return re().add(s.key);{let i=re();const r=n.uc.get(e);if(!r)return i;for(const o of r){const a=n.oc.get(o);i=i.unionWith(a.view.Wu)}return i}}function V0(t){const e=Q(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=yp.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=x0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=O0.bind(null,e),e.rc.Ho=I0.bind(null,e.eventManager),e.rc.gc=T0.bind(null,e.eventManager),e}function B0(t){const e=Q(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=L0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=M0.bind(null,e),e}class j0{constructor(){this.synchronizeTabs=!1}async initialize(e){this.Tt=lo(e.databaseInfo.databaseId),this.sharedClientState=this.Ic(e),this.persistence=this.Tc(e),await this.persistence.start(),this.localStore=this.Ec(e),this.gcScheduler=this.Ac(e,this.localStore),this.indexBackfillerScheduler=this.Rc(e,this.localStore)}Ac(e,n){return null}Rc(e,n){return null}Ec(e){return G_(this.persistence,new K_,e.initialUser,this.Tt)}Tc(e){return new H_(Fl.qs,this.Tt)}Ic(e){return new t0}async terminate(){this.gcScheduler&&this.gcScheduler.stop(),await this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class q0{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Au(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=F0.bind(null,this.syncEngine),await b0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new E0}createDatastore(e){const n=lo(e.databaseInfo.databaseId),s=(i=e.databaseInfo,new r0(i));var i;return function(r,o,a,l){return new l0(r,o,a,l)}(e.authCredentials,e.appCheckCredentials,s,n)}createRemoteStore(e){return n=this.localStore,s=this.datastore,i=e.asyncQueue,r=a=>Au(this.syncEngine,a,0),o=Su.C()?new Su:new n0,new u0(n,s,i,r,o);var n,s,i,r,o}createSyncEngine(e,n){return function(s,i,r,o,a,l,c){const u=new A0(s,i,r,o,a,l);return c&&(u.wc=!0),u}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}terminate(){return async function(e){const n=Q(e);M("RemoteStore","RemoteStore shutting down."),n.mu.add(5),await Ni(n),n.yu.shutdown(),n.pu.set("Unknown")}(this.remoteStore)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _p{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.vc(this.observer.next,e)}error(e){this.observer.error?this.vc(this.observer.error,e):qt("Uncaught Error in snapshot listener:",e.toString())}Pc(){this.muted=!0}vc(e,n){this.muted||setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $0{constructor(e,n,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=s,this.databaseInfo=i,this.user=Be.UNAUTHENTICATED,this.clientId=bf.R(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(s,async r=>{M("FirestoreClient","Received user=",r.uid),await this.authCredentialListener(r),this.user=r}),this.appCheckCredentials.start(s,r=>(M("FirestoreClient","Received new app check token=",r),this.appCheckCredentialListener(r,this.user)))}async getConfiguration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new D(E.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const e=new nn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this.onlineComponents&&await this.onlineComponents.terminate(),this.offlineComponents&&await this.offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const s=$l(n,"Failed to shutdown persistence");e.reject(s)}}),e.promise}}async function H0(t,e){t.asyncQueue.verifyOperationInProgress(),M("FirestoreClient","Initializing OfflineComponentProvider");const n=await t.getConfiguration();await e.initialize(n);let s=n.initialUser;t.setCredentialChangeListener(async i=>{s.isEqual(i)||(await tp(e.localStore,i),s=i)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t.offlineComponents=e}async function z0(t,e){t.asyncQueue.verifyOperationInProgress();const n=await K0(t);M("FirestoreClient","Initializing OnlineComponentProvider");const s=await t.getConfiguration();await e.initialize(n,s),t.setCredentialChangeListener(i=>Cu(e.remoteStore,i)),t.setAppCheckTokenChangeListener((i,r)=>Cu(e.remoteStore,r)),t.onlineComponents=e}async function K0(t){return t.offlineComponents||(M("FirestoreClient","Using default OfflineComponentProvider"),await H0(t,new j0)),t.offlineComponents}async function Ep(t){return t.onlineComponents||(M("FirestoreClient","Using default OnlineComponentProvider"),await z0(t,new q0)),t.onlineComponents}function W0(t){return Ep(t).then(e=>e.syncEngine)}async function Da(t){const e=await Ep(t),n=e.eventManager;return n.onListen=P0.bind(null,e.syncEngine),n.onUnlisten=N0.bind(null,e.syncEngine),n}function G0(t,e,n={}){const s=new nn;return t.asyncQueue.enqueueAndForget(async()=>function(i,r,o,a,l){const c=new _p({next:h=>{r.enqueueAndForget(()=>fp(i,u)),h.fromCache&&a.source==="server"?l.reject(new D(E.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(h)},error:h=>l.reject(h)}),u=new pp(o,c,{includeMetadataChanges:!0,Ou:!0});return dp(i,u)}(await Da(t),t.asyncQueue,e,n,s)),s.promise}const Du=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ip(t,e,n){if(!n)throw new D(E.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function Q0(t,e,n,s){if(e===!0&&s===!0)throw new D(E.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Nu(t){if(!U.isDocumentKey(t))throw new D(E.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Ru(t){if(U.isDocumentKey(t))throw new D(E.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function ho(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(n){return n.constructor?n.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":q()}function ft(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new D(E.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=ho(t);throw new D(E.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ou{constructor(e){var n;if(e.host===void 0){if(e.ssl!==void 0)throw new D(E.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(n=e.ssl)===null||n===void 0||n;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new D(E.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.useFetchStreams=!!e.useFetchStreams,Q0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling)}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo{constructor(e,n,s,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ou({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new D(E.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(e){if(this._settingsFrozen)throw new D(E.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ou(e),e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new wb;switch(n.type){case"gapi":const s=n.client;return new Ib(s,n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new D(E.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){const n=Du.get(e);n&&(M("ComponentProvider","Removing Datastore"),Du.delete(e),n.terminate())}(this),Promise.resolve()}}function Y0(t,e,n,s={}){var i;const r=(t=ft(t,fo))._getSettings();if(r.host!=="firestore.googleapis.com"&&r.host!==e&&ya("Host has been set in both settings() and useEmulator(), emulator host will be used"),t._setSettings(Object.assign(Object.assign({},r),{host:`${e}:${n}`,ssl:!1})),s.mockUserToken){let o,a;if(typeof s.mockUserToken=="string")o=s.mockUserToken,a=Be.MOCK_USER;else{o=Qg(s.mockUserToken,(i=t._app)===null||i===void 0?void 0:i.options.projectId);const l=s.mockUserToken.sub||s.mockUserToken.user_id;if(!l)throw new D(E.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");a=new Be(l)}t._authCredentials=new bb(new wf(o,a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je{constructor(e,n,s){this.converter=n,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new sn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Je(this.firestore,e,this._key)}}class fn{constructor(e,n,s){this.converter=n,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new fn(this.firestore,e,this._query)}}class sn extends fn{constructor(e,n,s){super(e,n,Nl(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Je(this.firestore,null,new U(e))}withConverter(e){return new sn(this.firestore,e,this._path)}}function ot(t,e,...n){if(t=Ne(t),Ip("collection","path",e),t instanceof fo){const s=we.fromString(e,...n);return Ru(s),new sn(t,null,s)}{if(!(t instanceof Je||t instanceof sn))throw new D(E.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(we.fromString(e,...n));return Ru(s),new sn(t.firestore,null,s)}}function Ft(t,e,...n){if(t=Ne(t),arguments.length===1&&(e=bf.R()),Ip("doc","path",e),t instanceof fo){const s=we.fromString(e,...n);return Nu(s),new Je(t,null,new U(s))}{if(!(t instanceof Je||t instanceof sn))throw new D(E.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(we.fromString(e,...n));return Nu(s),new Je(t.firestore,t instanceof sn?t.converter:null,new U(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X0{constructor(){this.qc=Promise.resolve(),this.Uc=[],this.Kc=!1,this.Gc=[],this.Qc=null,this.jc=!1,this.zc=!1,this.Wc=[],this.ko=new sp(this,"async_queue_retry"),this.Hc=()=>{const n=$o();n&&M("AsyncQueue","Visibility state changed to "+n.visibilityState),this.ko.Vo()};const e=$o();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Hc)}get isShuttingDown(){return this.Kc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Jc(),this.Yc(e)}enterRestrictedMode(e){if(!this.Kc){this.Kc=!0,this.zc=e||!1;const n=$o();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Hc)}}enqueue(e){if(this.Jc(),this.Kc)return new Promise(()=>{});const n=new nn;return this.Yc(()=>this.Kc&&this.zc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Uc.push(e),this.Zc()))}async Zc(){if(this.Uc.length!==0){try{await this.Uc[0](),this.Uc.shift(),this.ko.reset()}catch(e){if(!Ai(e))throw e;M("AsyncQueue","Operation failed with retryable error: "+e)}this.Uc.length>0&&this.ko.vo(()=>this.Zc())}}Yc(e){const n=this.qc.then(()=>(this.jc=!0,e().catch(s=>{this.Qc=s,this.jc=!1;const i=function(r){let o=r.message||"";return r.stack&&(o=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),o}(s);throw qt("INTERNAL UNHANDLED ERROR: ",i),s}).then(s=>(this.jc=!1,s))));return this.qc=n,n}enqueueAfterDelay(e,n,s){this.Jc(),this.Wc.indexOf(e)>-1&&(n=0);const i=ql.createAndSchedule(this,e,n,s,r=>this.Xc(r));return this.Gc.push(i),i}Jc(){this.Qc&&q()}verifyOperationInProgress(){}async ta(){let e;do e=this.qc,await e;while(e!==this.qc)}ea(e){for(const n of this.Gc)if(n.timerId===e)return!0;return!1}na(e){return this.ta().then(()=>{this.Gc.sort((n,s)=>n.targetTimeMs-s.targetTimeMs);for(const n of this.Gc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.ta()})}sa(e){this.Wc.push(e)}Xc(e){const n=this.Gc.indexOf(e);this.Gc.splice(n,1)}}function Lu(t){return function(e,n){if(typeof e!="object"||e===null)return!1;const s=e;for(const i of n)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class ln extends fo{constructor(e,n,s,i){super(e,n,s,i),this.type="firestore",this._queue=new X0,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Tp(this),this._firestoreClient.terminate()}}function J0(t,e){const n=typeof t=="object"?t:Fh(),s=typeof t=="string"?t:e||"(default)",i=Qa(n,"firestore").getImmediate({identifier:s});if(!i._initialized){const r=Kg("firestore");r&&Y0(i,...r)}return i}function Kl(t){return t._firestoreClient||Tp(t),t._firestoreClient.verifyNotTerminated(),t._firestoreClient}function Tp(t){var e;const n=t._freezeSettings(),s=function(i,r,o,a){return new Ob(i,r,o,a.host,a.ssl,a.experimentalForceLongPolling,a.experimentalAutoDetectLongPolling,a.useFetchStreams)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,n);t._firestoreClient=new $0(t._authCredentials,t._appCheckCredentials,t._queue,s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ls{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ls(We.fromBase64String(e))}catch(n){throw new D(E.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new ls(We.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class po{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new D(E.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new qe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gl{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new D(E.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new D(E.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ce(this._lat,e._lat)||ce(this._long,e._long)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Z0=/^__.*__$/;class eE{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return this.fieldMask!==null?new dn(e,this.data,this.fieldMask,n,this.fieldTransforms):new Pi(e,this.data,n,this.fieldTransforms)}}class Sp{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return new dn(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function Cp(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw q()}}class Ql{constructor(e,n,s,i,r,o){this.settings=e,this.databaseId=n,this.Tt=s,this.ignoreUndefinedProperties=i,r===void 0&&this.ia(),this.fieldTransforms=r||[],this.fieldMask=o||[]}get path(){return this.settings.path}get ra(){return this.settings.ra}oa(e){return new Ql(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.Tt,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ua(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.oa({path:s,ca:!1});return i.aa(e),i}ha(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.oa({path:s,ca:!1});return i.ia(),i}la(e){return this.oa({path:void 0,ca:!0})}fa(e){return Nr(e,this.settings.methodName,this.settings.da||!1,this.path,this.settings._a)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}ia(){if(this.path)for(let e=0;e<this.path.length;e++)this.aa(this.path.get(e))}aa(e){if(e.length===0)throw this.fa("Document fields must not be empty");if(Cp(this.ra)&&Z0.test(e))throw this.fa('Document fields cannot begin and end with "__"')}}class tE{constructor(e,n,s){this.databaseId=e,this.ignoreUndefinedProperties=n,this.Tt=s||lo(e)}wa(e,n,s,i=!1){return new Ql({ra:e,methodName:n,_a:s,path:qe.emptyPath(),ca:!1,da:i},this.databaseId,this.Tt,this.ignoreUndefinedProperties)}}function go(t){const e=t._freezeSettings(),n=lo(t._databaseId);return new tE(t._databaseId,!!e.ignoreUndefinedProperties,n)}function kp(t,e,n,s,i,r={}){const o=t.wa(r.merge||r.mergeFields?2:0,e,n,i);Yl("Data must be an object, but it was:",o,s);const a=Ap(s,o);let l,c;if(r.merge)l=new at(o.fieldMask),c=o.fieldTransforms;else if(r.mergeFields){const u=[];for(const h of r.mergeFields){const d=Na(e,h,n);if(!o.contains(d))throw new D(E.INVALID_ARGUMENT,`Field '${d}' is specified in your field mask but missing from your input data.`);Dp(u,d)||u.push(d)}l=new at(u),c=o.fieldTransforms.filter(h=>l.covers(h.field))}else l=null,c=o.fieldTransforms;return new eE(new nt(a),l,c)}class mo extends Wl{_toFieldTransform(e){if(e.ra!==2)throw e.ra===1?e.fa(`${this._methodName}() can only appear at the top level of your update data`):e.fa(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof mo}}function nE(t,e,n,s){const i=t.wa(1,e,n);Yl("Data must be an object, but it was:",i,s);const r=[],o=nt.empty();Rn(s,(l,c)=>{const u=Xl(e,l,n);c=Ne(c);const h=i.ha(u);if(c instanceof mo)r.push(u);else{const d=Oi(c,h);d!=null&&(r.push(u),o.set(u,d))}});const a=new at(r);return new Sp(o,a,i.fieldTransforms)}function sE(t,e,n,s,i,r){const o=t.wa(1,e,n),a=[Na(e,s,n)],l=[i];if(r.length%2!=0)throw new D(E.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let d=0;d<r.length;d+=2)a.push(Na(e,r[d])),l.push(r[d+1]);const c=[],u=nt.empty();for(let d=a.length-1;d>=0;--d)if(!Dp(c,a[d])){const g=a[d];let m=l[d];m=Ne(m);const y=o.ha(g);if(m instanceof mo)c.push(g);else{const w=Oi(m,y);w!=null&&(c.push(g),u.set(g,w))}}const h=new at(c);return new Sp(u,h,o.fieldTransforms)}function iE(t,e,n,s=!1){return Oi(n,t.wa(s?4:3,e))}function Oi(t,e){if(Pp(t=Ne(t)))return Yl("Unsupported field value:",e,t),Ap(t,e);if(t instanceof Wl)return function(n,s){if(!Cp(s.ra))throw s.fa(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s.fa(`${n._methodName}() is not currently supported inside arrays`);const i=n._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.ca&&e.ra!==4)throw e.fa("Nested arrays are not supported");return function(n,s){const i=[];let r=0;for(const o of n){let a=Oi(o,s.la(r));a==null&&(a={nullValue:"NULL_VALUE"}),i.push(a),r++}return{arrayValue:{values:i}}}(t,e)}return function(n,s){if((n=Ne(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return Xb(s.Tt,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const i=Pe.fromDate(n);return{timestampValue:Pr(s.Tt,i)}}if(n instanceof Pe){const i=new Pe(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Pr(s.Tt,i)}}if(n instanceof Gl)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof ls)return{bytesValue:Qf(s.Tt,n._byteString)};if(n instanceof Je){const i=s.databaseId,r=n.firestore._databaseId;if(!r.isEqual(i))throw s.fa(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Ll(n.firestore._databaseId||s.databaseId,n._key.path)}}throw s.fa(`Unsupported field value: ${ho(n)}`)}(t,e)}function Ap(t,e){const n={};return _f(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Rn(t,(s,i)=>{const r=Oi(i,e.ua(s));r!=null&&(n[s]=r)}),{mapValue:{fields:n}}}function Pp(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Pe||t instanceof Gl||t instanceof ls||t instanceof Je||t instanceof Wl)}function Yl(t,e,n){if(!Pp(n)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(n)){const s=ho(n);throw s==="an object"?e.fa(t+" a custom object"):e.fa(t+" "+s)}}function Na(t,e,n){if((e=Ne(e))instanceof po)return e._internalPath;if(typeof e=="string")return Xl(t,e);throw Nr("Field path arguments must be of type string or ",t,!1,void 0,n)}const rE=new RegExp("[~\\*/\\[\\]]");function Xl(t,e,n){if(e.search(rE)>=0)throw Nr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new po(...e.split("."))._internalPath}catch{throw Nr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Nr(t,e,n,s,i){const r=s&&!s.isEmpty(),o=i!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(r||o)&&(l+=" (found",r&&(l+=` in field ${s}`),o&&(l+=` in document ${i}`),l+=")"),new D(E.INVALID_ARGUMENT,a+t+l)}function Dp(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Np{constructor(e,n,s,i,r){this._firestore=e,this._userDataWriter=n,this._key=s,this._document=i,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new Je(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new oE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(yo("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class oE extends Np{data(){return super.data()}}function yo(t,e){return typeof e=="string"?Xl(t,e):e instanceof po?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rp(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new D(E.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Jl{}class Op extends Jl{}function xs(t,e,...n){let s=[];e instanceof Jl&&s.push(e),s=s.concat(n),function(i){const r=i.filter(a=>a instanceof Zl).length,o=i.filter(a=>a instanceof vo).length;if(r>1||r>0&&o>0)throw new D(E.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(s);for(const i of s)t=i._apply(t);return t}class vo extends Op{constructor(e,n,s){super(),this._field=e,this._op=n,this._value=s,this.type="where"}static _create(e,n,s){return new vo(e,n,s)}_apply(e){const n=this._parse(e);return Lp(e._query,n),new fn(e.firestore,e.converter,Ea(e._query,n))}_parse(e){const n=go(e.firestore);return function(i,r,o,a,l,c,u){let h;if(l.isKeyField()){if(c==="array-contains"||c==="array-contains-any")throw new D(E.INVALID_ARGUMENT,`Invalid Query. You can't perform '${c}' queries on documentId().`);if(c==="in"||c==="not-in"){Uu(u,c);const d=[];for(const g of u)d.push(Mu(a,i,g));h={arrayValue:{values:d}}}else h=Mu(a,i,u)}else c!=="in"&&c!=="not-in"&&c!=="array-contains-any"||Uu(u,c),h=iE(o,r,u,c==="in"||c==="not-in");return Ae.create(l,c,h)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}function Ra(t,e,n){const s=e,i=yo("where",t);return vo._create(i,s,n)}class Zl extends Jl{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new Zl(e,n)}_parse(e){const n=this._queryConstraints.map(s=>s._parse(e)).filter(s=>s.getFilters().length>0);return n.length===1?n[0]:bt.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(s,i){let r=s;const o=i.getFlattenedFilters();for(const a of o)Lp(r,a),r=Ea(r,a)}(e._query,n),new fn(e.firestore,e.converter,Ea(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class ec extends Op{constructor(e,n){super(),this._field=e,this._direction=n,this.type="orderBy"}static _create(e,n){return new ec(e,n)}_apply(e){const n=function(s,i,r){if(s.startAt!==null)throw new D(E.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new D(E.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");const o=new Wn(i,r);return function(a,l){if(Rl(a)===null){const c=no(a);c!==null&&Mp(a,c,l.field)}}(s,o),o}(e._query,this._field,this._direction);return new fn(e.firestore,e.converter,function(s,i){const r=s.explicitOrderBy.concat([i]);return new ms(s.path,s.collectionGroup,r,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)}(e._query,n))}}function Ho(t,e="asc"){const n=e,s=yo("orderBy",t);return ec._create(s,n)}function Mu(t,e,n){if(typeof(n=Ne(n))=="string"){if(n==="")throw new D(E.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Nf(e)&&n.indexOf("/")!==-1)throw new D(E.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const s=e.path.child(we.fromString(n));if(!U.isDocumentKey(s))throw new D(E.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return au(t,new U(s))}if(n instanceof Je)return au(t,n._key);throw new D(E.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ho(n)}.`)}function Uu(t,e){if(!Array.isArray(t)||t.length===0)throw new D(E.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Lp(t,e){if(e.isInequality()){const s=no(t),i=e.field;if(s!==null&&!s.isEqual(i))throw new D(E.INVALID_ARGUMENT,`Invalid query. All where filters with an inequality (<, <=, !=, not-in, >, or >=) must be on the same field. But you have inequality filters on '${s.toString()}' and '${i.toString()}'`);const r=Rl(t);r!==null&&Mp(t,i,r)}const n=function(s,i){for(const r of s)for(const o of r.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null}(t.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new D(E.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new D(E.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}function Mp(t,e,n){if(!n.isEqual(e))throw new D(E.INVALID_ARGUMENT,`Invalid query. You have a where filter with an inequality (<, <=, !=, not-in, >, or >=) on field '${e.toString()}' and so you must also use '${e.toString()}' as your first argument to orderBy(), but your first orderBy() is on field '${n.toString()}' instead.`)}class aE{convertValue(e,n="none"){switch(An(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ce(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ss(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 10:return this.convertObject(e.mapValue,n);default:throw q()}}convertObject(e,n){const s={};return Rn(e.fields,(i,r)=>{s[i]=this.convertValue(r,n)}),s}convertGeoPoint(e){return new Gl(Ce(e.latitude),Ce(e.longitude))}convertArray(e,n){return(e.values||[]).map(s=>this.convertValue(s,n))}convertServerTimestamp(e,n){switch(n){case"previous":const s=If(e);return s==null?null:this.convertValue(s,n);case"estimate":return this.convertTimestamp(si(e));default:return null}}convertTimestamp(e){const n=on(e);return new Pe(n.seconds,n.nanos)}convertDocumentKey(e,n){const s=we.fromString(e);ye(ep(s));const i=new ni(s.get(1),s.get(3)),r=new U(s.popFirst(5));return i.isEqual(n)||qt(`Document ${r} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Up(t,e,n){let s;return s=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ns{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Fp extends Np{constructor(e,n,s,i,r,o){super(e,n,s,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new ir(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const s=this._document.data.field(yo("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,n.serverTimestamps)}}}class ir extends Fp{data(e={}){return super.data(e)}}class xp{constructor(e,n,s,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new Ns(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(s=>{e.call(n,new ir(this._firestore,this._userDataWriter,s.key,s,new Ns(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new D(E.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let r=0;return s._snapshot.docChanges.map(o=>{const a=new ir(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Ns(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:a,oldIndex:-1,newIndex:r++}})}{let r=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{const a=new ir(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Ns(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);let l=-1,c=-1;return o.type!==0&&(l=r.indexOf(o.doc.key),r=r.delete(o.doc.key)),o.type!==1&&(r=r.add(o.doc),c=r.indexOf(o.doc.key)),{type:lE(o.type),doc:a,oldIndex:l,newIndex:c}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function lE(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return q()}}class tc extends aE{constructor(e){super(),this.firestore=e}convertBytes(e){return new ls(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,n)}}function Vp(t){t=ft(t,fn);const e=ft(t.firestore,ln),n=Kl(e),s=new tc(e);return Rp(t._query),G0(n,t._query).then(i=>new xp(e,s,t,i))}function zo(t,e,n){t=ft(t,Je);const s=ft(t.firestore,ln),i=Up(t.converter,e,n);return wo(s,[kp(go(s),"setDoc",t._key,i,t.converter!==null,n).toMutation(t._key,dt.none())])}function nc(t,e,n,...s){t=ft(t,Je);const i=ft(t.firestore,ln),r=go(i);let o;return o=typeof(e=Ne(e))=="string"||e instanceof po?sE(r,"updateDoc",t._key,e,n,s):nE(r,"updateDoc",t._key,e),wo(i,[o.toMutation(t._key,dt.exists(!0))])}function Oa(t){return wo(ft(t.firestore,ln),[new Ol(t._key,dt.none())])}function La(t,e){const n=ft(t.firestore,ln),s=Ft(t),i=Up(t.converter,e);return wo(n,[kp(go(t.firestore),"addDoc",s._key,i,t.converter!==null,{}).toMutation(s._key,dt.exists(!1))]).then(()=>s)}function Ko(t,...e){var n,s,i;t=Ne(t);let r={includeMetadataChanges:!1},o=0;typeof e[o]!="object"||Lu(e[o])||(r=e[o],o++);const a={includeMetadataChanges:r.includeMetadataChanges};if(Lu(e[o])){const h=e[o];e[o]=(n=h.next)===null||n===void 0?void 0:n.bind(h),e[o+1]=(s=h.error)===null||s===void 0?void 0:s.bind(h),e[o+2]=(i=h.complete)===null||i===void 0?void 0:i.bind(h)}let l,c,u;if(t instanceof Je)c=ft(t.firestore,ln),u=Nl(t._key.path),l={next:h=>{e[o]&&e[o](cE(c,t,h))},error:e[o+1],complete:e[o+2]};else{const h=ft(t,fn);c=ft(h.firestore,ln),u=h._query;const d=new tc(c);l={next:g=>{e[o]&&e[o](new xp(c,d,h,g))},error:e[o+1],complete:e[o+2]},Rp(t._query)}return function(h,d,g,m){const y=new _p(m),w=new pp(d,y,g);return h.asyncQueue.enqueueAndForget(async()=>dp(await Da(h),w)),()=>{y.Pc(),h.asyncQueue.enqueueAndForget(async()=>fp(await Da(h),w))}}(Kl(c),u,a,l)}function wo(t,e){return function(n,s){const i=new nn;return n.asyncQueue.enqueueAndForget(async()=>R0(await W0(n),s,i)),i.promise}(Kl(t),e)}function cE(t,e,n){const s=n.docs.get(e._key),i=new tc(t);return new Fp(t,i,e._key,s,new Ns(n.hasPendingWrites,n.fromCache),e.converter)}(function(t,e=!0){(function(n){gs=n})(fi),Zn(new Tn("firestore",(n,{instanceIdentifier:s,options:i})=>{const r=n.getProvider("app").getImmediate(),o=new ln(new _b(n.getProvider("auth-internal")),new Sb(n.getProvider("app-check-internal")),function(a,l){if(!Object.prototype.hasOwnProperty.apply(a.options,["projectId"]))throw new D(E.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ni(a.options.projectId,l)}(r,s),r);return i=Object.assign({useFetchStreams:e},i),o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),tn(su,"3.8.4",t),tn(su,"3.8.4","esm2017")})();const uE={apiKey:"AIzaSyDuGOTHz4qCZA1bbNNmmKi39HhEz9nXgnY",authDomain:"db-pacientes.firebaseapp.com",projectId:"db-pacientes",storageBucket:"db-pacientes.appspot.com",messagingSenderId:"404316742828",appId:"1:404316742828:web:9316fea39b46abfcd4ab09"},Bp=Uh(uE),Le=J0(Bp),Xt=pw(Bp);let Vs=t=>{let e=new Date,n;const s=e.getDate().toString().padStart(2,"0"),i=e.getHours().toString().padStart(2,"0"),r=e.getMinutes().toString().padStart(2,"0");t>=1&&t<=12?n=t:n=e.getMonth()+1;let o=n.toString().padStart(2,"0"),l=e.getFullYear().toString();const c=`${l}-${o}-${s}-${i}${r}`;let u=`${l}-${o}-01`,h=`${l}-${o}-31`;return{fechaActual:c,fechaInicio:u,fechaFin:h}};function Fu(t,e,n){const s=t.slice();return s[12]=e[n],s[14]=n,s}function xu(t){let e,n=t[12].plan+"",s;return{c(){e=v("option"),s=ie(n),e.__value=t[14],e.value=e.__value},m(i,r){W(i,e,r),p(e,s)},p(i,r){r&4&&n!==(n=i[12].plan+"")&&be(s,n)},d(i){i&&H(e)}}}function hE(t){let e,n,s,i,r,o,a=t[2],l=[];for(let c=0;c<a.length;c+=1)l[c]=xu(Fu(t,a,c));return{c(){e=v("div"),n=v("input"),s=P(),i=v("select");for(let c=0;c<l.length;c+=1)l[c].c();f(n,"type","checkbox"),f(n,"name","CheckBoxParticular"),f(n,"id","CheckBoxParticular"),f(i,"name","plan"),f(i,"id","plan"),f(i,"class","svelte-1de4xhy"),t[1]===void 0&&Vt(()=>t[8].call(i)),Bi(i,"SelectPlanVisible",t[0]),Bi(i,"SelectPlanHidden",t[3]),f(e,"id","selectPlanContainer"),f(e,"class","svelte-1de4xhy")},m(c,u){W(c,e,u),p(e,n),n.checked=t[0],p(e,s),p(e,i);for(let h=0;h<l.length;h+=1)l[h]&&l[h].m(i,null);ar(i,t[1]),r||(o=[B(n,"change",t[7]),B(n,"change",t[4]),B(i,"change",t[8]),B(i,"change",t[5])],r=!0)},p(c,[u]){if(u&1&&(n.checked=c[0]),u&4){a=c[2];let h;for(h=0;h<a.length;h+=1){const d=Fu(c,a,h);l[h]?l[h].p(d,u):(l[h]=xu(d),l[h].c(),l[h].m(i,null))}for(;h<l.length;h+=1)l[h].d(1);l.length=a.length}u&2&&ar(i,c[1]),u&1&&Bi(i,"SelectPlanVisible",c[0]),u&8&&Bi(i,"SelectPlanHidden",c[3])},i:pe,o:pe,d(c){c&&H(e),ui(l,c),r=!1,Ze(o)}}}function dE(t,e,n){let{planes:s}=e,{planSeleccionado:i}=e,{SelectPlanVisible:r}=e,{indicePlan:o}=e,a;const l=y=>{n(0,r=y)},c=()=>{h("clickCheckPlan",{valor:{SelectPlanVisible:r}})},u=y=>{var w=y.target.checked;l(w),c()},h=hs(),d=y=>{n(1,o=parseInt(y.target.value)),console.log(`tipo de dato indicePlan: ${typeof o}, indicePlan ${o}`),console.log(`planSeleccionado.plan antes de modificarlo${i.plan}, indicePlan ${o}`),n(6,i=s[o]),console.log(`planSeleccionado.plan despues de modificarlo${i.plan}, indicePlan ${o}`),h("cambioPlan",i)};function g(){r=this.checked,n(0,r)}function m(){o=Sh(this),n(1,o)}return t.$$set=y=>{"planes"in y&&n(2,s=y.planes),"planSeleccionado"in y&&n(6,i=y.planSeleccionado),"SelectPlanVisible"in y&&n(0,r=y.SelectPlanVisible),"indicePlan"in y&&n(1,o=y.indicePlan)},t.$$.update=()=>{t.$$.dirty&1&&n(3,a=!r)},[r,o,s,a,u,d,i,g,m]}class fE extends It{constructor(e){super(),Et(this,e,dE,hE,gt,{planes:2,planSeleccionado:6,SelectPlanVisible:0,indicePlan:1})}}var pE=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function gE(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var jp={exports:{}};/*!
 * Toastify js 1.12.0
 * https://github.com/apvarun/toastify-js
 * @license MIT licensed
 *
 * Copyright (C) 2018 Varun A P
 */(function(t){(function(e,n){t.exports?t.exports=n():e.Toastify=n()})(pE,function(e){var n=function(o){return new n.lib.init(o)},s="1.12.0";n.defaults={oldestFirst:!0,text:"Toastify is awesome!",node:void 0,duration:3e3,selector:void 0,callback:function(){},destination:void 0,newWindow:!1,close:!1,gravity:"toastify-top",positionLeft:!1,position:"",backgroundColor:"",avatar:"",className:"",stopOnFocus:!0,onClick:function(){},offset:{x:0,y:0},escapeMarkup:!0,ariaLive:"polite",style:{background:""}},n.lib=n.prototype={toastify:s,constructor:n,init:function(o){return o||(o={}),this.options={},this.toastElement=null,this.options.text=o.text||n.defaults.text,this.options.node=o.node||n.defaults.node,this.options.duration=o.duration===0?0:o.duration||n.defaults.duration,this.options.selector=o.selector||n.defaults.selector,this.options.callback=o.callback||n.defaults.callback,this.options.destination=o.destination||n.defaults.destination,this.options.newWindow=o.newWindow||n.defaults.newWindow,this.options.close=o.close||n.defaults.close,this.options.gravity=o.gravity==="bottom"?"toastify-bottom":n.defaults.gravity,this.options.positionLeft=o.positionLeft||n.defaults.positionLeft,this.options.position=o.position||n.defaults.position,this.options.backgroundColor=o.backgroundColor||n.defaults.backgroundColor,this.options.avatar=o.avatar||n.defaults.avatar,this.options.className=o.className||n.defaults.className,this.options.stopOnFocus=o.stopOnFocus===void 0?n.defaults.stopOnFocus:o.stopOnFocus,this.options.onClick=o.onClick||n.defaults.onClick,this.options.offset=o.offset||n.defaults.offset,this.options.escapeMarkup=o.escapeMarkup!==void 0?o.escapeMarkup:n.defaults.escapeMarkup,this.options.ariaLive=o.ariaLive||n.defaults.ariaLive,this.options.style=o.style||n.defaults.style,o.backgroundColor&&(this.options.style.background=o.backgroundColor),this},buildToast:function(){if(!this.options)throw"Toastify is not initialized";var o=document.createElement("div");o.className="toastify on "+this.options.className,this.options.position?o.className+=" toastify-"+this.options.position:this.options.positionLeft===!0?(o.className+=" toastify-left",console.warn("Property `positionLeft` will be depreciated in further versions. Please use `position` instead.")):o.className+=" toastify-right",o.className+=" "+this.options.gravity,this.options.backgroundColor&&console.warn('DEPRECATION NOTICE: "backgroundColor" is being deprecated. Please use the "style.background" property.');for(var a in this.options.style)o.style[a]=this.options.style[a];if(this.options.ariaLive&&o.setAttribute("aria-live",this.options.ariaLive),this.options.node&&this.options.node.nodeType===Node.ELEMENT_NODE)o.appendChild(this.options.node);else if(this.options.escapeMarkup?o.innerText=this.options.text:o.innerHTML=this.options.text,this.options.avatar!==""){var l=document.createElement("img");l.src=this.options.avatar,l.className="toastify-avatar",this.options.position=="left"||this.options.positionLeft===!0?o.appendChild(l):o.insertAdjacentElement("afterbegin",l)}if(this.options.close===!0){var c=document.createElement("button");c.type="button",c.setAttribute("aria-label","Close"),c.className="toast-close",c.innerHTML="&#10006;",c.addEventListener("click",function(w){w.stopPropagation(),this.removeElement(this.toastElement),window.clearTimeout(this.toastElement.timeOutValue)}.bind(this));var u=window.innerWidth>0?window.innerWidth:screen.width;(this.options.position=="left"||this.options.positionLeft===!0)&&u>360?o.insertAdjacentElement("afterbegin",c):o.appendChild(c)}if(this.options.stopOnFocus&&this.options.duration>0){var h=this;o.addEventListener("mouseover",function(w){window.clearTimeout(o.timeOutValue)}),o.addEventListener("mouseleave",function(){o.timeOutValue=window.setTimeout(function(){h.removeElement(o)},h.options.duration)})}if(typeof this.options.destination<"u"&&o.addEventListener("click",function(w){w.stopPropagation(),this.options.newWindow===!0?window.open(this.options.destination,"_blank"):window.location=this.options.destination}.bind(this)),typeof this.options.onClick=="function"&&typeof this.options.destination>"u"&&o.addEventListener("click",function(w){w.stopPropagation(),this.options.onClick()}.bind(this)),typeof this.options.offset=="object"){var d=i("x",this.options),g=i("y",this.options),m=this.options.position=="left"?d:"-"+d,y=this.options.gravity=="toastify-top"?g:"-"+g;o.style.transform="translate("+m+","+y+")"}return o},showToast:function(){this.toastElement=this.buildToast();var o;if(typeof this.options.selector=="string"?o=document.getElementById(this.options.selector):this.options.selector instanceof HTMLElement||typeof ShadowRoot<"u"&&this.options.selector instanceof ShadowRoot?o=this.options.selector:o=document.body,!o)throw"Root element is not defined";var a=n.defaults.oldestFirst?o.firstChild:o.lastChild;return o.insertBefore(this.toastElement,a),n.reposition(),this.options.duration>0&&(this.toastElement.timeOutValue=window.setTimeout(function(){this.removeElement(this.toastElement)}.bind(this),this.options.duration)),this},hideToast:function(){this.toastElement.timeOutValue&&clearTimeout(this.toastElement.timeOutValue),this.removeElement(this.toastElement)},removeElement:function(o){o.className=o.className.replace(" on",""),window.setTimeout(function(){this.options.node&&this.options.node.parentNode&&this.options.node.parentNode.removeChild(this.options.node),o.parentNode&&o.parentNode.removeChild(o),this.options.callback.call(o),n.reposition()}.bind(this),400)}},n.reposition=function(){for(var o={top:15,bottom:15},a={top:15,bottom:15},l={top:15,bottom:15},c=document.getElementsByClassName("toastify"),u,h=0;h<c.length;h++){r(c[h],"toastify-top")===!0?u="toastify-top":u="toastify-bottom";var d=c[h].offsetHeight;u=u.substr(9,u.length-1);var g=15,m=window.innerWidth>0?window.innerWidth:screen.width;m<=360?(c[h].style[u]=l[u]+"px",l[u]+=d+g):r(c[h],"toastify-left")===!0?(c[h].style[u]=o[u]+"px",o[u]+=d+g):(c[h].style[u]=a[u]+"px",a[u]+=d+g)}return this};function i(o,a){return a.offset[o]?isNaN(a.offset[o])?a.offset[o]:a.offset[o]+"px":"0px"}function r(o,a){return!o||typeof a!="string"?!1:!!(o.className&&o.className.trim().split(/\s+/gi).indexOf(a)>-1)}return n.lib.init.prototype=n.lib,n})})(jp);var mE=jp.exports;const bn=gE(mE),qp="SweetAlert2:",yE=t=>{const e=[];for(let n=0;n<t.length;n++)e.indexOf(t[n])===-1&&e.push(t[n]);return e},sc=t=>t.charAt(0).toUpperCase()+t.slice(1),ut=t=>Array.prototype.slice.call(t),st=t=>{console.warn(`${qp} ${typeof t=="object"?t.join(" "):t}`)},Ln=t=>{console.error(`${qp} ${t}`)},Vu=[],vE=t=>{Vu.includes(t)||(Vu.push(t),st(t))},wE=(t,e)=>{vE(`"${t}" is deprecated and will be removed in the next major release. Please use "${e}" instead.`)},bo=t=>typeof t=="function"?t():t,ic=t=>t&&typeof t.toPromise=="function",Li=t=>ic(t)?t.toPromise():Promise.resolve(t),rc=t=>t&&Promise.resolve(t)===t,Yn={title:"",titleText:"",text:"",html:"",footer:"",icon:void 0,iconColor:void 0,iconHtml:void 0,template:void 0,toast:!1,showClass:{popup:"swal2-show",backdrop:"swal2-backdrop-show",icon:"swal2-icon-show"},hideClass:{popup:"swal2-hide",backdrop:"swal2-backdrop-hide",icon:"swal2-icon-hide"},customClass:{},target:"body",color:void 0,backdrop:!0,heightAuto:!0,allowOutsideClick:!0,allowEscapeKey:!0,allowEnterKey:!0,stopKeydownPropagation:!0,keydownListenerCapture:!1,showConfirmButton:!0,showDenyButton:!1,showCancelButton:!1,preConfirm:void 0,preDeny:void 0,confirmButtonText:"OK",confirmButtonAriaLabel:"",confirmButtonColor:void 0,denyButtonText:"No",denyButtonAriaLabel:"",denyButtonColor:void 0,cancelButtonText:"Cancel",cancelButtonAriaLabel:"",cancelButtonColor:void 0,buttonsStyling:!0,reverseButtons:!1,focusConfirm:!0,focusDeny:!1,focusCancel:!1,returnFocus:!0,showCloseButton:!1,closeButtonHtml:"&times;",closeButtonAriaLabel:"Close this dialog",loaderHtml:"",showLoaderOnConfirm:!1,showLoaderOnDeny:!1,imageUrl:void 0,imageWidth:void 0,imageHeight:void 0,imageAlt:"",timer:void 0,timerProgressBar:!1,width:void 0,padding:void 0,background:void 0,input:void 0,inputPlaceholder:"",inputLabel:"",inputValue:"",inputOptions:{},inputAutoTrim:!0,inputAttributes:{},inputValidator:void 0,returnInputValueOnDeny:!1,validationMessage:void 0,grow:!1,position:"center",progressSteps:[],currentProgressStep:void 0,progressStepsDistance:void 0,willOpen:void 0,didOpen:void 0,didRender:void 0,willClose:void 0,didClose:void 0,didDestroy:void 0,scrollbarPadding:!0},bE=["allowEscapeKey","allowOutsideClick","background","buttonsStyling","cancelButtonAriaLabel","cancelButtonColor","cancelButtonText","closeButtonAriaLabel","closeButtonHtml","color","confirmButtonAriaLabel","confirmButtonColor","confirmButtonText","currentProgressStep","customClass","denyButtonAriaLabel","denyButtonColor","denyButtonText","didClose","didDestroy","footer","hideClass","html","icon","iconColor","iconHtml","imageAlt","imageHeight","imageUrl","imageWidth","preConfirm","preDeny","progressSteps","returnFocus","reverseButtons","showCancelButton","showCloseButton","showConfirmButton","showDenyButton","text","title","titleText","willClose"],_E={},EE=["allowOutsideClick","allowEnterKey","backdrop","focusConfirm","focusDeny","focusCancel","returnFocus","heightAuto","keydownListenerCapture"],$p=t=>Object.prototype.hasOwnProperty.call(Yn,t),Hp=t=>bE.indexOf(t)!==-1,Ma=t=>_E[t],IE=t=>{$p(t)||st(`Unknown parameter "${t}"`)},TE=t=>{EE.includes(t)&&st(`The parameter "${t}" is incompatible with toasts`)},SE=t=>{Ma(t)&&wE(t,Ma(t))},CE=t=>{!t.backdrop&&t.allowOutsideClick&&st('"allowOutsideClick" parameter requires `backdrop` parameter to be set to `true`');for(const e in t)IE(e),t.toast&&TE(e),SE(e)},kE="swal2-",zp=t=>{const e={};for(const n in t)e[t[n]]=kE+t[n];return e},b=zp(["container","shown","height-auto","iosfix","popup","modal","no-backdrop","no-transition","toast","toast-shown","show","hide","close","title","html-container","actions","confirm","deny","cancel","default-outline","footer","icon","icon-content","image","input","file","range","select","radio","checkbox","label","textarea","inputerror","input-label","validation-message","progress-steps","active-progress-step","progress-step","progress-step-line","loader","loading","styled","top","top-start","top-end","top-left","top-right","center","center-start","center-end","center-left","center-right","bottom","bottom-start","bottom-end","bottom-left","bottom-right","grow-row","grow-column","grow-fullscreen","rtl","timer-progress-bar","timer-progress-bar-container","scrollbar-measure","icon-success","icon-warning","icon-info","icon-question","icon-error"]),Bs=zp(["success","warning","info","question","error"]),Ge=()=>document.body.querySelector(`.${b.container}`),Mi=t=>{const e=Ge();return e?e.querySelector(t):null},mt=t=>Mi(`.${t}`),ue=()=>mt(b.popup),Ui=()=>mt(b.icon),Kp=()=>mt(b.title),Rr=()=>mt(b["html-container"]),Wp=()=>mt(b.image),Gp=()=>mt(b["progress-steps"]),_o=()=>mt(b["validation-message"]),_t=()=>Mi(`.${b.actions} .${b.confirm}`),cn=()=>Mi(`.${b.actions} .${b.deny}`),AE=()=>mt(b["input-label"]),ws=()=>Mi(`.${b.loader}`),Pn=()=>Mi(`.${b.actions} .${b.cancel}`),Fi=()=>mt(b.actions),Qp=()=>mt(b.footer),Eo=()=>mt(b["timer-progress-bar"]),oc=()=>mt(b.close),PE=`
  a[href],
  area[href],
  input:not([disabled]),
  select:not([disabled]),
  textarea:not([disabled]),
  button:not([disabled]),
  iframe,
  object,
  embed,
  [tabindex="0"],
  [contenteditable],
  audio[controls],
  video[controls],
  summary
`,ac=()=>{const t=ut(ue().querySelectorAll('[tabindex]:not([tabindex="-1"]):not([tabindex="0"])')).sort((n,s)=>{const i=parseInt(n.getAttribute("tabindex")),r=parseInt(s.getAttribute("tabindex"));return i>r?1:i<r?-1:0}),e=ut(ue().querySelectorAll(PE)).filter(n=>n.getAttribute("tabindex")!=="-1");return yE(t.concat(e)).filter(n=>lt(n))},lc=()=>xt(document.body,b.shown)&&!xt(document.body,b["toast-shown"])&&!xt(document.body,b["no-backdrop"]),Io=()=>ue()&&xt(ue(),b.toast),DE=()=>ue().hasAttribute("data-loading"),Xn={previousBodyPadding:null},$e=(t,e)=>{if(t.textContent="",e){const s=new DOMParser().parseFromString(e,"text/html");ut(s.querySelector("head").childNodes).forEach(i=>{t.appendChild(i)}),ut(s.querySelector("body").childNodes).forEach(i=>{t.appendChild(i)})}},xt=(t,e)=>{if(!e)return!1;const n=e.split(/\s+/);for(let s=0;s<n.length;s++)if(!t.classList.contains(n[s]))return!1;return!0},NE=(t,e)=>{ut(t.classList).forEach(n=>{!Object.values(b).includes(n)&&!Object.values(Bs).includes(n)&&!Object.values(e.showClass).includes(n)&&t.classList.remove(n)})},pt=(t,e,n)=>{if(NE(t,e),e.customClass&&e.customClass[n]){if(typeof e.customClass[n]!="string"&&!e.customClass[n].forEach)return st(`Invalid type of customClass.${n}! Expected string or iterable object, got "${typeof e.customClass[n]}"`);ae(t,e.customClass[n])}},cc=(t,e)=>{if(!e)return null;switch(e){case"select":case"textarea":case"file":return t.querySelector(`.${b.popup} > .${b[e]}`);case"checkbox":return t.querySelector(`.${b.popup} > .${b.checkbox} input`);case"radio":return t.querySelector(`.${b.popup} > .${b.radio} input:checked`)||t.querySelector(`.${b.popup} > .${b.radio} input:first-child`);case"range":return t.querySelector(`.${b.popup} > .${b.range} input`);default:return t.querySelector(`.${b.popup} > .${b.input}`)}},Yp=t=>{if(t.focus(),t.type!=="file"){const e=t.value;t.value="",t.value=e}},Xp=(t,e,n)=>{!t||!e||(typeof e=="string"&&(e=e.split(/\s+/).filter(Boolean)),e.forEach(s=>{Array.isArray(t)?t.forEach(i=>{n?i.classList.add(s):i.classList.remove(s)}):n?t.classList.add(s):t.classList.remove(s)}))},ae=(t,e)=>{Xp(t,e,!0)},Nt=(t,e)=>{Xp(t,e,!1)},Jt=(t,e)=>{const n=ut(t.childNodes);for(let s=0;s<n.length;s++)if(xt(n[s],e))return n[s]},js=(t,e,n)=>{n===`${parseInt(n)}`&&(n=parseInt(n)),n||parseInt(n)===0?t.style[e]=typeof n=="number"?`${n}px`:n:t.style.removeProperty(e)},xe=(t,e="flex")=>{t.style.display=e},Qe=t=>{t.style.display="none"},Bu=(t,e,n,s)=>{const i=t.querySelector(e);i&&(i.style[n]=s)},To=(t,e,n)=>{e?xe(t,n):Qe(t)},lt=t=>!!(t&&(t.offsetWidth||t.offsetHeight||t.getClientRects().length)),RE=()=>!lt(_t())&&!lt(cn())&&!lt(Pn()),ju=t=>t.scrollHeight>t.clientHeight,Jp=t=>{const e=window.getComputedStyle(t),n=parseFloat(e.getPropertyValue("animation-duration")||"0"),s=parseFloat(e.getPropertyValue("transition-duration")||"0");return n>0||s>0},uc=(t,e=!1)=>{const n=Eo();lt(n)&&(e&&(n.style.transition="none",n.style.width="100%"),setTimeout(()=>{n.style.transition=`width ${t/1e3}s linear`,n.style.width="0%"},10))},OE=()=>{const t=Eo(),e=parseInt(window.getComputedStyle(t).width);t.style.removeProperty("transition"),t.style.width="100%";const n=parseInt(window.getComputedStyle(t).width),s=e/n*100;t.style.removeProperty("transition"),t.style.width=`${s}%`},Zp=()=>typeof window>"u"||typeof document>"u",LE=100,Z={},ME=()=>{Z.previousActiveElement&&Z.previousActiveElement.focus?(Z.previousActiveElement.focus(),Z.previousActiveElement=null):document.body&&document.body.focus()},UE=t=>new Promise(e=>{if(!t)return e();const n=window.scrollX,s=window.scrollY;Z.restoreFocusTimeout=setTimeout(()=>{ME(),e()},LE),window.scrollTo(n,s)}),FE=`
 <div aria-labelledby="${b.title}" aria-describedby="${b["html-container"]}" class="${b.popup}" tabindex="-1">
   <button type="button" class="${b.close}"></button>
   <ul class="${b["progress-steps"]}"></ul>
   <div class="${b.icon}"></div>
   <img class="${b.image}" />
   <h2 class="${b.title}" id="${b.title}"></h2>
   <div class="${b["html-container"]}" id="${b["html-container"]}"></div>
   <input class="${b.input}" />
   <input type="file" class="${b.file}" />
   <div class="${b.range}">
     <input type="range" />
     <output></output>
   </div>
   <select class="${b.select}"></select>
   <div class="${b.radio}"></div>
   <label for="${b.checkbox}" class="${b.checkbox}">
     <input type="checkbox" />
     <span class="${b.label}"></span>
   </label>
   <textarea class="${b.textarea}"></textarea>
   <div class="${b["validation-message"]}" id="${b["validation-message"]}"></div>
   <div class="${b.actions}">
     <div class="${b.loader}"></div>
     <button type="button" class="${b.confirm}"></button>
     <button type="button" class="${b.deny}"></button>
     <button type="button" class="${b.cancel}"></button>
   </div>
   <div class="${b.footer}"></div>
   <div class="${b["timer-progress-bar-container"]}">
     <div class="${b["timer-progress-bar"]}"></div>
   </div>
 </div>
`.replace(/(^|\n)\s*/g,""),xE=()=>{const t=Ge();return t?(t.remove(),Nt([document.documentElement,document.body],[b["no-backdrop"],b["toast-shown"],b["has-column"]]),!0):!1},gn=()=>{Z.currentInstance.resetValidationMessage()},VE=()=>{const t=ue(),e=Jt(t,b.input),n=Jt(t,b.file),s=t.querySelector(`.${b.range} input`),i=t.querySelector(`.${b.range} output`),r=Jt(t,b.select),o=t.querySelector(`.${b.checkbox} input`),a=Jt(t,b.textarea);e.oninput=gn,n.onchange=gn,r.onchange=gn,o.onchange=gn,a.oninput=gn,s.oninput=()=>{gn(),i.value=s.value},s.onchange=()=>{gn(),s.nextSibling.value=s.value}},BE=t=>typeof t=="string"?document.querySelector(t):t,jE=t=>{const e=ue();e.setAttribute("role",t.toast?"alert":"dialog"),e.setAttribute("aria-live",t.toast?"polite":"assertive"),t.toast||e.setAttribute("aria-modal","true")},qE=t=>{window.getComputedStyle(t).direction==="rtl"&&ae(Ge(),b.rtl)},$E=t=>{const e=xE();if(Zp()){Ln("SweetAlert2 requires document to initialize");return}const n=document.createElement("div");n.className=b.container,e&&ae(n,b["no-transition"]),$e(n,FE);const s=BE(t.target);s.appendChild(n),jE(t),qE(s),VE()},hc=(t,e)=>{t instanceof HTMLElement?e.appendChild(t):typeof t=="object"?HE(t,e):t&&$e(e,t)},HE=(t,e)=>{t.jquery?zE(e,t):$e(e,t.toString())},zE=(t,e)=>{if(t.textContent="",0 in e)for(let n=0;n in e;n++)t.appendChild(e[n].cloneNode(!0));else t.appendChild(e.cloneNode(!0))},ai=(()=>{if(Zp())return!1;const t=document.createElement("div"),e={WebkitAnimation:"webkitAnimationEnd",animation:"animationend"};for(const n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&typeof t.style[n]<"u")return e[n];return!1})(),KE=()=>{const t=document.createElement("div");t.className=b["scrollbar-measure"],document.body.appendChild(t);const e=t.getBoundingClientRect().width-t.clientWidth;return document.body.removeChild(t),e},WE=(t,e)=>{const n=Fi(),s=ws();!e.showConfirmButton&&!e.showDenyButton&&!e.showCancelButton?Qe(n):xe(n),pt(n,e,"actions"),GE(n,s,e),$e(s,e.loaderHtml),pt(s,e,"loader")};function GE(t,e,n){const s=_t(),i=cn(),r=Pn();Wo(s,"confirm",n),Wo(i,"deny",n),Wo(r,"cancel",n),QE(s,i,r,n),n.reverseButtons&&(n.toast?(t.insertBefore(r,s),t.insertBefore(i,s)):(t.insertBefore(r,e),t.insertBefore(i,e),t.insertBefore(s,e)))}function QE(t,e,n,s){if(!s.buttonsStyling)return Nt([t,e,n],b.styled);ae([t,e,n],b.styled),s.confirmButtonColor&&(t.style.backgroundColor=s.confirmButtonColor,ae(t,b["default-outline"])),s.denyButtonColor&&(e.style.backgroundColor=s.denyButtonColor,ae(e,b["default-outline"])),s.cancelButtonColor&&(n.style.backgroundColor=s.cancelButtonColor,ae(n,b["default-outline"]))}function Wo(t,e,n){To(t,n[`show${sc(e)}Button`],"inline-block"),$e(t,n[`${e}ButtonText`]),t.setAttribute("aria-label",n[`${e}ButtonAriaLabel`]),t.className=b[e],pt(t,n,`${e}Button`),ae(t,n[`${e}ButtonClass`])}function YE(t,e){typeof e=="string"?t.style.background=e:e||ae([document.documentElement,document.body],b["no-backdrop"])}function XE(t,e){e in b?ae(t,b[e]):(st('The "position" parameter is not valid, defaulting to "center"'),ae(t,b.center))}function JE(t,e){if(e&&typeof e=="string"){const n=`grow-${e}`;n in b&&ae(t,b[n])}}const ZE=(t,e)=>{const n=Ge();n&&(YE(n,e.backdrop),XE(n,e.position),JE(n,e.grow),pt(n,e,"container"))},se={awaitingPromise:new WeakMap,promise:new WeakMap,innerParams:new WeakMap,domCache:new WeakMap},eI=["input","file","range","select","radio","checkbox","textarea"],tI=(t,e)=>{const n=ue(),s=se.innerParams.get(t),i=!s||e.input!==s.input;eI.forEach(r=>{const o=b[r],a=Jt(n,o);iI(r,e.inputAttributes),a.className=o,i&&Qe(a)}),e.input&&(i&&nI(e),rI(e))},nI=t=>{if(!tt[t.input])return Ln(`Unexpected type of input! Expected "text", "email", "password", "number", "tel", "select", "radio", "checkbox", "textarea", "file" or "url", got "${t.input}"`);const e=eg(t.input),n=tt[t.input](e,t);xe(n),setTimeout(()=>{Yp(n)})},sI=t=>{for(let e=0;e<t.attributes.length;e++){const n=t.attributes[e].name;["type","value","style"].includes(n)||t.removeAttribute(n)}},iI=(t,e)=>{const n=cc(ue(),t);if(n){sI(n);for(const s in e)n.setAttribute(s,e[s])}},rI=t=>{const e=eg(t.input);t.customClass&&ae(e,t.customClass.input)},dc=(t,e)=>{(!t.placeholder||e.inputPlaceholder)&&(t.placeholder=e.inputPlaceholder)},xi=(t,e,n)=>{if(n.inputLabel){t.id=b.input;const s=document.createElement("label"),i=b["input-label"];s.setAttribute("for",t.id),s.className=i,ae(s,n.customClass.inputLabel),s.innerText=n.inputLabel,e.insertAdjacentElement("beforebegin",s)}},eg=t=>{const e=b[t]?b[t]:b.input;return Jt(ue(),e)},tt={};tt.text=tt.email=tt.password=tt.number=tt.tel=tt.url=(t,e)=>(typeof e.inputValue=="string"||typeof e.inputValue=="number"?t.value=e.inputValue:rc(e.inputValue)||st(`Unexpected type of inputValue! Expected "string", "number" or "Promise", got "${typeof e.inputValue}"`),xi(t,t,e),dc(t,e),t.type=e.input,t);tt.file=(t,e)=>(xi(t,t,e),dc(t,e),t);tt.range=(t,e)=>{const n=t.querySelector("input"),s=t.querySelector("output");return n.value=e.inputValue,n.type=e.input,s.value=e.inputValue,xi(n,t,e),t};tt.select=(t,e)=>{if(t.textContent="",e.inputPlaceholder){const n=document.createElement("option");$e(n,e.inputPlaceholder),n.value="",n.disabled=!0,n.selected=!0,t.appendChild(n)}return xi(t,t,e),t};tt.radio=t=>(t.textContent="",t);tt.checkbox=(t,e)=>{const n=cc(ue(),"checkbox");n.value="1",n.id=b.checkbox,n.checked=!!e.inputValue;const s=t.querySelector("span");return $e(s,e.inputPlaceholder),t};tt.textarea=(t,e)=>{t.value=e.inputValue,dc(t,e),xi(t,t,e);const n=s=>parseInt(window.getComputedStyle(s).marginLeft)+parseInt(window.getComputedStyle(s).marginRight);return setTimeout(()=>{if("MutationObserver"in window){const s=parseInt(window.getComputedStyle(ue()).width),i=()=>{const r=t.offsetWidth+n(t);r>s?ue().style.width=`${r}px`:ue().style.width=null};new MutationObserver(i).observe(t,{attributes:!0,attributeFilter:["style"]})}}),t};const oI=(t,e)=>{const n=Rr();pt(n,e,"htmlContainer"),e.html?(hc(e.html,n),xe(n,"block")):e.text?(n.textContent=e.text,xe(n,"block")):Qe(n),tI(t,e)},aI=(t,e)=>{const n=Qp();To(n,e.footer),e.footer&&hc(e.footer,n),pt(n,e,"footer")},lI=(t,e)=>{const n=oc();$e(n,e.closeButtonHtml),pt(n,e,"closeButton"),To(n,e.showCloseButton),n.setAttribute("aria-label",e.closeButtonAriaLabel)},cI=(t,e)=>{const n=se.innerParams.get(t),s=Ui();if(n&&e.icon===n.icon){$u(s,e),qu(s,e);return}if(!e.icon&&!e.iconHtml)return Qe(s);if(e.icon&&Object.keys(Bs).indexOf(e.icon)===-1)return Ln(`Unknown icon! Expected "success", "error", "warning", "info" or "question", got "${e.icon}"`),Qe(s);xe(s),$u(s,e),qu(s,e),ae(s,e.showClass.icon)},qu=(t,e)=>{for(const n in Bs)e.icon!==n&&Nt(t,Bs[n]);ae(t,Bs[e.icon]),fI(t,e),uI(),pt(t,e,"icon")},uI=()=>{const t=ue(),e=window.getComputedStyle(t).getPropertyValue("background-color"),n=t.querySelectorAll("[class^=swal2-success-circular-line], .swal2-success-fix");for(let s=0;s<n.length;s++)n[s].style.backgroundColor=e},hI=`
  <div class="swal2-success-circular-line-left"></div>
  <span class="swal2-success-line-tip"></span> <span class="swal2-success-line-long"></span>
  <div class="swal2-success-ring"></div> <div class="swal2-success-fix"></div>
  <div class="swal2-success-circular-line-right"></div>
`,dI=`
  <span class="swal2-x-mark">
    <span class="swal2-x-mark-line-left"></span>
    <span class="swal2-x-mark-line-right"></span>
  </span>
`,$u=(t,e)=>{t.textContent="",e.iconHtml?$e(t,Hu(e.iconHtml)):e.icon==="success"?$e(t,hI):e.icon==="error"?$e(t,dI):$e(t,Hu({question:"?",warning:"!",info:"i"}[e.icon]))},fI=(t,e)=>{if(e.iconColor){t.style.color=e.iconColor,t.style.borderColor=e.iconColor;for(const n of[".swal2-success-line-tip",".swal2-success-line-long",".swal2-x-mark-line-left",".swal2-x-mark-line-right"])Bu(t,n,"backgroundColor",e.iconColor);Bu(t,".swal2-success-ring","borderColor",e.iconColor)}},Hu=t=>`<div class="${b["icon-content"]}">${t}</div>`,pI=(t,e)=>{const n=Wp();if(!e.imageUrl)return Qe(n);xe(n,""),n.setAttribute("src",e.imageUrl),n.setAttribute("alt",e.imageAlt),js(n,"width",e.imageWidth),js(n,"height",e.imageHeight),n.className=b.image,pt(n,e,"image")},gI=t=>{const e=document.createElement("li");return ae(e,b["progress-step"]),$e(e,t),e},mI=t=>{const e=document.createElement("li");return ae(e,b["progress-step-line"]),t.progressStepsDistance&&(e.style.width=t.progressStepsDistance),e},yI=(t,e)=>{const n=Gp();if(!e.progressSteps||e.progressSteps.length===0)return Qe(n);xe(n),n.textContent="",e.currentProgressStep>=e.progressSteps.length&&st("Invalid currentProgressStep parameter, it should be less than progressSteps.length (currentProgressStep like JS arrays starts from 0)"),e.progressSteps.forEach((s,i)=>{const r=gI(s);if(n.appendChild(r),i===e.currentProgressStep&&ae(r,b["active-progress-step"]),i!==e.progressSteps.length-1){const o=mI(e);n.appendChild(o)}})},vI=(t,e)=>{const n=Kp();To(n,e.title||e.titleText,"block"),e.title&&hc(e.title,n),e.titleText&&(n.innerText=e.titleText),pt(n,e,"title")},wI=(t,e)=>{const n=Ge(),s=ue();e.toast?(js(n,"width",e.width),s.style.width="100%",s.insertBefore(ws(),Ui())):js(s,"width",e.width),js(s,"padding",e.padding),e.color&&(s.style.color=e.color),e.background&&(s.style.background=e.background),Qe(_o()),bI(s,e)},bI=(t,e)=>{t.className=`${b.popup} ${lt(t)?e.showClass.popup:""}`,e.toast?(ae([document.documentElement,document.body],b["toast-shown"]),ae(t,b.toast)):ae(t,b.modal),pt(t,e,"popup"),typeof e.customClass=="string"&&ae(t,e.customClass),e.icon&&ae(t,b[`icon-${e.icon}`])},tg=(t,e)=>{wI(t,e),ZE(t,e),yI(t,e),cI(t,e),pI(t,e),vI(t,e),lI(t,e),oI(t,e),WE(t,e),aI(t,e),typeof e.didRender=="function"&&e.didRender(ue())},bs=Object.freeze({cancel:"cancel",backdrop:"backdrop",close:"close",esc:"esc",timer:"timer"}),_I=()=>{ut(document.body.children).forEach(e=>{e===Ge()||e.contains(Ge())||(e.hasAttribute("aria-hidden")&&e.setAttribute("data-previous-aria-hidden",e.getAttribute("aria-hidden")),e.setAttribute("aria-hidden","true"))})},ng=()=>{ut(document.body.children).forEach(e=>{e.hasAttribute("data-previous-aria-hidden")?(e.setAttribute("aria-hidden",e.getAttribute("data-previous-aria-hidden")),e.removeAttribute("data-previous-aria-hidden")):e.removeAttribute("aria-hidden")})},sg=["swal-title","swal-html","swal-footer"],EI=t=>{const e=typeof t.template=="string"?document.querySelector(t.template):t.template;if(!e)return{};const n=e.content;return PI(n),Object.assign(II(n),TI(n),SI(n),CI(n),kI(n),AI(n,sg))},II=t=>{const e={};return ut(t.querySelectorAll("swal-param")).forEach(n=>{Dn(n,["name","value"]);const s=n.getAttribute("name"),i=n.getAttribute("value");typeof Yn[s]=="boolean"&&i==="false"&&(e[s]=!1),typeof Yn[s]=="object"&&(e[s]=JSON.parse(i))}),e},TI=t=>{const e={};return ut(t.querySelectorAll("swal-button")).forEach(n=>{Dn(n,["type","color","aria-label"]);const s=n.getAttribute("type");e[`${s}ButtonText`]=n.innerHTML,e[`show${sc(s)}Button`]=!0,n.hasAttribute("color")&&(e[`${s}ButtonColor`]=n.getAttribute("color")),n.hasAttribute("aria-label")&&(e[`${s}ButtonAriaLabel`]=n.getAttribute("aria-label"))}),e},SI=t=>{const e={},n=t.querySelector("swal-image");return n&&(Dn(n,["src","width","height","alt"]),n.hasAttribute("src")&&(e.imageUrl=n.getAttribute("src")),n.hasAttribute("width")&&(e.imageWidth=n.getAttribute("width")),n.hasAttribute("height")&&(e.imageHeight=n.getAttribute("height")),n.hasAttribute("alt")&&(e.imageAlt=n.getAttribute("alt"))),e},CI=t=>{const e={},n=t.querySelector("swal-icon");return n&&(Dn(n,["type","color"]),n.hasAttribute("type")&&(e.icon=n.getAttribute("type")),n.hasAttribute("color")&&(e.iconColor=n.getAttribute("color")),e.iconHtml=n.innerHTML),e},kI=t=>{const e={},n=t.querySelector("swal-input");n&&(Dn(n,["type","label","placeholder","value"]),e.input=n.getAttribute("type")||"text",n.hasAttribute("label")&&(e.inputLabel=n.getAttribute("label")),n.hasAttribute("placeholder")&&(e.inputPlaceholder=n.getAttribute("placeholder")),n.hasAttribute("value")&&(e.inputValue=n.getAttribute("value")));const s=t.querySelectorAll("swal-input-option");return s.length&&(e.inputOptions={},ut(s).forEach(i=>{Dn(i,["value"]);const r=i.getAttribute("value"),o=i.innerHTML;e.inputOptions[r]=o})),e},AI=(t,e)=>{const n={};for(const s in e){const i=e[s],r=t.querySelector(i);r&&(Dn(r,[]),n[i.replace(/^swal-/,"")]=r.innerHTML.trim())}return n},PI=t=>{const e=sg.concat(["swal-param","swal-button","swal-image","swal-icon","swal-input","swal-input-option"]);ut(t.children).forEach(n=>{const s=n.tagName.toLowerCase();e.indexOf(s)===-1&&st(`Unrecognized element <${s}>`)})},Dn=(t,e)=>{ut(t.attributes).forEach(n=>{e.indexOf(n.name)===-1&&st([`Unrecognized attribute "${n.name}" on <${t.tagName.toLowerCase()}>.`,`${e.length?`Allowed attributes are: ${e.join(", ")}`:"To set the value, use HTML within the element."}`])})},zu={email:(t,e)=>/^[a-zA-Z0-9.+_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]{2,24}$/.test(t)?Promise.resolve():Promise.resolve(e||"Invalid email address"),url:(t,e)=>/^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-z]{2,63}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)$/.test(t)?Promise.resolve():Promise.resolve(e||"Invalid URL")};function DI(t){t.inputValidator||Object.keys(zu).forEach(e=>{t.input===e&&(t.inputValidator=zu[e])})}function NI(t){(!t.target||typeof t.target=="string"&&!document.querySelector(t.target)||typeof t.target!="string"&&!t.target.appendChild)&&(st('Target parameter is not valid, defaulting to "body"'),t.target="body")}function RI(t){DI(t),t.showLoaderOnConfirm&&!t.preConfirm&&st(`showLoaderOnConfirm is set to true, but preConfirm is not defined.
showLoaderOnConfirm should be used together with preConfirm, see usage example:
https://sweetalert2.github.io/#ajax-request`),NI(t),typeof t.title=="string"&&(t.title=t.title.split(`
`).join("<br />")),$E(t)}class OI{constructor(e,n){this.callback=e,this.remaining=n,this.running=!1,this.start()}start(){return this.running||(this.running=!0,this.started=new Date,this.id=setTimeout(this.callback,this.remaining)),this.remaining}stop(){return this.running&&(this.running=!1,clearTimeout(this.id),this.remaining-=new Date().getTime()-this.started.getTime()),this.remaining}increase(e){const n=this.running;return n&&this.stop(),this.remaining+=e,n&&this.start(),this.remaining}getTimerLeft(){return this.running&&(this.stop(),this.start()),this.remaining}isRunning(){return this.running}}const LI=()=>{Xn.previousBodyPadding===null&&document.body.scrollHeight>window.innerHeight&&(Xn.previousBodyPadding=parseInt(window.getComputedStyle(document.body).getPropertyValue("padding-right")),document.body.style.paddingRight=`${Xn.previousBodyPadding+KE()}px`)},MI=()=>{Xn.previousBodyPadding!==null&&(document.body.style.paddingRight=`${Xn.previousBodyPadding}px`,Xn.previousBodyPadding=null)},UI=()=>{if((/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)&&!xt(document.body,b.iosfix)){const e=document.body.scrollTop;document.body.style.top=`${e*-1}px`,ae(document.body,b.iosfix),xI(),FI()}},FI=()=>{const t=navigator.userAgent,e=!!t.match(/iPad/i)||!!t.match(/iPhone/i),n=!!t.match(/WebKit/i);e&&n&&!t.match(/CriOS/i)&&ue().scrollHeight>window.innerHeight-44&&(Ge().style.paddingBottom="44px")},xI=()=>{const t=Ge();let e;t.ontouchstart=n=>{e=VI(n)},t.ontouchmove=n=>{e&&(n.preventDefault(),n.stopPropagation())}},VI=t=>{const e=t.target,n=Ge();return BI(t)||jI(t)?!1:e===n||!ju(n)&&e.tagName!=="INPUT"&&e.tagName!=="TEXTAREA"&&!(ju(Rr())&&Rr().contains(e))},BI=t=>t.touches&&t.touches.length&&t.touches[0].touchType==="stylus",jI=t=>t.touches&&t.touches.length>1,qI=()=>{if(xt(document.body,b.iosfix)){const t=parseInt(document.body.style.top,10);Nt(document.body,b.iosfix),document.body.style.top="",document.body.scrollTop=t*-1}},ig=10,$I=t=>{const e=Ge(),n=ue();typeof t.willOpen=="function"&&t.willOpen(n);const i=window.getComputedStyle(document.body).overflowY;KI(e,n,t),setTimeout(()=>{HI(e,n)},ig),lc()&&(zI(e,t.scrollbarPadding,i),_I()),!Io()&&!Z.previousActiveElement&&(Z.previousActiveElement=document.activeElement),typeof t.didOpen=="function"&&setTimeout(()=>t.didOpen(n)),Nt(e,b["no-transition"])},rg=t=>{const e=ue();if(t.target!==e)return;const n=Ge();e.removeEventListener(ai,rg),n.style.overflowY="auto"},HI=(t,e)=>{ai&&Jp(e)?(t.style.overflowY="hidden",e.addEventListener(ai,rg)):t.style.overflowY="auto"},zI=(t,e,n)=>{UI(),e&&n!=="hidden"&&LI(),setTimeout(()=>{t.scrollTop=0})},KI=(t,e,n)=>{ae(t,n.showClass.backdrop),e.style.setProperty("opacity","0","important"),xe(e,"grid"),setTimeout(()=>{ae(e,n.showClass.popup),e.style.removeProperty("opacity")},ig),ae([document.documentElement,document.body],b.shown),n.heightAuto&&n.backdrop&&!n.toast&&ae([document.documentElement,document.body],b["height-auto"])},cs=t=>{let e=ue();e||new ci,e=ue();const n=ws();Io()?Qe(Ui()):WI(e,t),xe(n),e.setAttribute("data-loading",!0),e.setAttribute("aria-busy",!0),e.focus()},WI=(t,e)=>{const n=Fi(),s=ws();!e&&lt(_t())&&(e=_t()),xe(n),e&&(Qe(e),s.setAttribute("data-button-to-replace",e.className)),s.parentNode.insertBefore(s,e),ae([t,n],b.loading)},GI=(t,e)=>{e.input==="select"||e.input==="radio"?ZI(t,e):["text","email","number","tel","textarea"].includes(e.input)&&(ic(e.inputValue)||rc(e.inputValue))&&(cs(_t()),eT(t,e))},QI=(t,e)=>{const n=t.getInput();if(!n)return null;switch(e.input){case"checkbox":return YI(n);case"radio":return XI(n);case"file":return JI(n);default:return e.inputAutoTrim?n.value.trim():n.value}},YI=t=>t.checked?1:0,XI=t=>t.checked?t.value:null,JI=t=>t.files.length?t.getAttribute("multiple")!==null?t.files:t.files[0]:null,ZI=(t,e)=>{const n=ue(),s=i=>tT[e.input](n,Ua(i),e);ic(e.inputOptions)||rc(e.inputOptions)?(cs(_t()),Li(e.inputOptions).then(i=>{t.hideLoading(),s(i)})):typeof e.inputOptions=="object"?s(e.inputOptions):Ln(`Unexpected type of inputOptions! Expected object, Map or Promise, got ${typeof e.inputOptions}`)},eT=(t,e)=>{const n=t.getInput();Qe(n),Li(e.inputValue).then(s=>{n.value=e.input==="number"?parseFloat(s)||0:`${s}`,xe(n),n.focus(),t.hideLoading()}).catch(s=>{Ln(`Error in inputValue promise: ${s}`),n.value="",xe(n),n.focus(),t.hideLoading()})},tT={select:(t,e,n)=>{const s=Jt(t,b.select),i=(r,o,a)=>{const l=document.createElement("option");l.value=a,$e(l,o),l.selected=Ku(a,n.inputValue),r.appendChild(l)};e.forEach(r=>{const o=r[0],a=r[1];if(Array.isArray(a)){const l=document.createElement("optgroup");l.label=o,l.disabled=!1,s.appendChild(l),a.forEach(c=>i(l,c[1],c[0]))}else i(s,a,o)}),s.focus()},radio:(t,e,n)=>{const s=Jt(t,b.radio);e.forEach(r=>{const o=r[0],a=r[1],l=document.createElement("input"),c=document.createElement("label");l.type="radio",l.name=b.radio,l.value=o,Ku(o,n.inputValue)&&(l.checked=!0);const u=document.createElement("span");$e(u,a),u.className=b.label,c.appendChild(l),c.appendChild(u),s.appendChild(c)});const i=s.querySelectorAll("input");i.length&&i[0].focus()}},Ua=t=>{const e=[];return typeof Map<"u"&&t instanceof Map?t.forEach((n,s)=>{let i=n;typeof i=="object"&&(i=Ua(i)),e.push([s,i])}):Object.keys(t).forEach(n=>{let s=t[n];typeof s=="object"&&(s=Ua(s)),e.push([n,s])}),e},Ku=(t,e)=>e&&e.toString()===t.toString();function Wu(){const t=se.innerParams.get(this);if(!t)return;const e=se.domCache.get(this);Qe(e.loader),Io()?t.icon&&xe(Ui()):nT(e),Nt([e.popup,e.actions],b.loading),e.popup.removeAttribute("aria-busy"),e.popup.removeAttribute("data-loading"),e.confirmButton.disabled=!1,e.denyButton.disabled=!1,e.cancelButton.disabled=!1}const nT=t=>{const e=t.popup.getElementsByClassName(t.loader.getAttribute("data-button-to-replace"));e.length?xe(e[0],"inline-block"):RE()&&Qe(t.actions)};function sT(t){const e=se.innerParams.get(t||this),n=se.domCache.get(t||this);return n?cc(n.popup,e.input):null}const li={swalPromiseResolve:new WeakMap,swalPromiseReject:new WeakMap},iT=()=>lt(ue()),og=()=>_t()&&_t().click(),rT=()=>cn()&&cn().click(),oT=()=>Pn()&&Pn().click(),ag=t=>{t.keydownTarget&&t.keydownHandlerAdded&&(t.keydownTarget.removeEventListener("keydown",t.keydownHandler,{capture:t.keydownListenerCapture}),t.keydownHandlerAdded=!1)},aT=(t,e,n,s)=>{ag(e),n.toast||(e.keydownHandler=i=>cT(t,i,s),e.keydownTarget=n.keydownListenerCapture?window:ue(),e.keydownListenerCapture=n.keydownListenerCapture,e.keydownTarget.addEventListener("keydown",e.keydownHandler,{capture:e.keydownListenerCapture}),e.keydownHandlerAdded=!0)},Fa=(t,e,n)=>{const s=ac();if(s.length)return e=e+n,e===s.length?e=0:e===-1&&(e=s.length-1),s[e].focus();ue().focus()},lg=["ArrowRight","ArrowDown"],lT=["ArrowLeft","ArrowUp"],cT=(t,e,n)=>{const s=se.innerParams.get(t);s&&(e.isComposing||e.keyCode===229||(s.stopKeydownPropagation&&e.stopPropagation(),e.key==="Enter"?uT(t,e,s):e.key==="Tab"?hT(e,s):[...lg,...lT].includes(e.key)?dT(e.key):e.key==="Escape"&&fT(e,s,n)))},uT=(t,e,n)=>{if(bo(n.allowEnterKey)&&e.target&&t.getInput()&&e.target.outerHTML===t.getInput().outerHTML){if(["textarea","file"].includes(n.input))return;og(),e.preventDefault()}},hT=(t,e)=>{const n=t.target,s=ac();let i=-1;for(let r=0;r<s.length;r++)if(n===s[r]){i=r;break}t.shiftKey?Fa(e,i,-1):Fa(e,i,1),t.stopPropagation(),t.preventDefault()},dT=t=>{const e=_t(),n=cn(),s=Pn();if(![e,n,s].includes(document.activeElement))return;const i=lg.includes(t)?"nextElementSibling":"previousElementSibling";let r=document.activeElement;for(let o=0;o<Fi().children.length;o++){if(r=r[i],!r)return;if(lt(r)&&r instanceof HTMLButtonElement)break}r instanceof HTMLButtonElement&&r.focus()},fT=(t,e,n)=>{bo(e.allowEscapeKey)&&(t.preventDefault(),n(bs.esc))};function cg(t,e,n,s){Io()?Gu(t,s):(UE(n).then(()=>Gu(t,s)),ag(Z)),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)?(e.setAttribute("style","display:none !important"),e.removeAttribute("class"),e.innerHTML=""):e.remove(),lc()&&(MI(),qI(),ng()),pT()}function pT(){Nt([document.documentElement,document.body],[b.shown,b["height-auto"],b["no-backdrop"],b["toast-shown"]])}function Gi(t){t=vT(t);const e=li.swalPromiseResolve.get(this),n=mT(this);this.isAwaitingPromise()?t.isDismissed||(Vi(this),e(t)):n&&e(t)}function gT(){return!!se.awaitingPromise.get(this)}const mT=t=>{const e=ue();if(!e)return!1;const n=se.innerParams.get(t);if(!n||xt(e,n.hideClass.popup))return!1;Nt(e,n.showClass.popup),ae(e,n.hideClass.popup);const s=Ge();return Nt(s,n.showClass.backdrop),ae(s,n.hideClass.backdrop),wT(t,e,n),!0};function yT(t){const e=li.swalPromiseReject.get(this);Vi(this),e&&e(t)}const Vi=t=>{t.isAwaitingPromise()&&(se.awaitingPromise.delete(t),se.innerParams.get(t)||t._destroy())},vT=t=>typeof t>"u"?{isConfirmed:!1,isDenied:!1,isDismissed:!0}:Object.assign({isConfirmed:!1,isDenied:!1,isDismissed:!1},t),wT=(t,e,n)=>{const s=Ge(),i=ai&&Jp(e);typeof n.willClose=="function"&&n.willClose(e),i?bT(t,e,s,n.returnFocus,n.didClose):cg(t,s,n.returnFocus,n.didClose)},bT=(t,e,n,s,i)=>{Z.swalCloseEventFinishedCallback=cg.bind(null,t,n,s,i),e.addEventListener(ai,function(r){r.target===e&&(Z.swalCloseEventFinishedCallback(),delete Z.swalCloseEventFinishedCallback)})},Gu=(t,e)=>{setTimeout(()=>{typeof e=="function"&&e.bind(t.params)(),t._destroy()})};function ug(t,e,n){const s=se.domCache.get(t);e.forEach(i=>{s[i].disabled=n})}function hg(t,e){if(!t)return!1;if(t.type==="radio"){const s=t.parentNode.parentNode.querySelectorAll("input");for(let i=0;i<s.length;i++)s[i].disabled=e}else t.disabled=e}function _T(){ug(this,["confirmButton","denyButton","cancelButton"],!1)}function ET(){ug(this,["confirmButton","denyButton","cancelButton"],!0)}function IT(){return hg(this.getInput(),!1)}function TT(){return hg(this.getInput(),!0)}function ST(t){const e=se.domCache.get(this),n=se.innerParams.get(this);$e(e.validationMessage,t),e.validationMessage.className=b["validation-message"],n.customClass&&n.customClass.validationMessage&&ae(e.validationMessage,n.customClass.validationMessage),xe(e.validationMessage);const s=this.getInput();s&&(s.setAttribute("aria-invalid",!0),s.setAttribute("aria-describedby",b["validation-message"]),Yp(s),ae(s,b.inputerror))}function CT(){const t=se.domCache.get(this);t.validationMessage&&Qe(t.validationMessage);const e=this.getInput();e&&(e.removeAttribute("aria-invalid"),e.removeAttribute("aria-describedby"),Nt(e,b.inputerror))}function kT(){return se.domCache.get(this).progressSteps}function AT(t){const e=ue(),n=se.innerParams.get(this);if(!e||xt(e,n.hideClass.popup))return st("You're trying to update the closed or closing popup, that won't work. Use the update() method in preConfirm parameter or show a new popup.");const s=PT(t),i=Object.assign({},n,s);tg(this,i),se.innerParams.set(this,i),Object.defineProperties(this,{params:{value:Object.assign({},this.params,t),writable:!1,enumerable:!0}})}const PT=t=>{const e={};return Object.keys(t).forEach(n=>{Hp(n)?e[n]=t[n]:st(`Invalid parameter to update: "${n}". Updatable params are listed here: https://github.com/sweetalert2/sweetalert2/blob/master/src/utils/params.js

If you think this parameter should be updatable, request it here: https://github.com/sweetalert2/sweetalert2/issues/new?template=02_feature_request.md`)}),e};function DT(){const t=se.domCache.get(this),e=se.innerParams.get(this);if(!e){dg(this);return}t.popup&&Z.swalCloseEventFinishedCallback&&(Z.swalCloseEventFinishedCallback(),delete Z.swalCloseEventFinishedCallback),Z.deferDisposalTimer&&(clearTimeout(Z.deferDisposalTimer),delete Z.deferDisposalTimer),typeof e.didDestroy=="function"&&e.didDestroy(),NT(this)}const NT=t=>{dg(t),delete t.params,delete Z.keydownHandler,delete Z.keydownTarget,delete Z.currentInstance},dg=t=>{t.isAwaitingPromise()?(Go(se,t),se.awaitingPromise.set(t,!0)):(Go(li,t),Go(se,t))},Go=(t,e)=>{for(const n in t)t[n].delete(e)},fg=Object.freeze(Object.defineProperty({__proto__:null,_destroy:DT,close:Gi,closeModal:Gi,closePopup:Gi,closeToast:Gi,disableButtons:ET,disableInput:TT,disableLoading:Wu,enableButtons:_T,enableInput:IT,getInput:sT,getProgressSteps:kT,handleAwaitingPromise:Vi,hideLoading:Wu,isAwaitingPromise:gT,rejectPromise:yT,resetValidationMessage:CT,showValidationMessage:ST,update:AT},Symbol.toStringTag,{value:"Module"})),RT=t=>{const e=se.innerParams.get(t);t.disableButtons(),e.input?pg(t,"confirm"):pc(t,!0)},OT=t=>{const e=se.innerParams.get(t);t.disableButtons(),e.returnInputValueOnDeny?pg(t,"deny"):fc(t,!1)},LT=(t,e)=>{t.disableButtons(),e(bs.cancel)},pg=(t,e)=>{const n=se.innerParams.get(t);if(!n.input)return Ln(`The "input" parameter is needed to be set when using returnInputValueOn${sc(e)}`);const s=QI(t,n);n.inputValidator?MT(t,s,e):t.getInput().checkValidity()?e==="deny"?fc(t,s):pc(t,s):(t.enableButtons(),t.showValidationMessage(n.validationMessage))},MT=(t,e,n)=>{const s=se.innerParams.get(t);t.disableInput(),Promise.resolve().then(()=>Li(s.inputValidator(e,s.validationMessage))).then(r=>{t.enableButtons(),t.enableInput(),r?t.showValidationMessage(r):n==="deny"?fc(t,e):pc(t,e)})},fc=(t,e)=>{const n=se.innerParams.get(t||globalThis);n.showLoaderOnDeny&&cs(cn()),n.preDeny?(se.awaitingPromise.set(t||globalThis,!0),Promise.resolve().then(()=>Li(n.preDeny(e,n.validationMessage))).then(i=>{i===!1?(t.hideLoading(),Vi(t)):t.closePopup({isDenied:!0,value:typeof i>"u"?e:i})}).catch(i=>gg(t||globalThis,i))):t.closePopup({isDenied:!0,value:e})},Qu=(t,e)=>{t.closePopup({isConfirmed:!0,value:e})},gg=(t,e)=>{t.rejectPromise(e)},pc=(t,e)=>{const n=se.innerParams.get(t||globalThis);n.showLoaderOnConfirm&&cs(),n.preConfirm?(t.resetValidationMessage(),se.awaitingPromise.set(t||globalThis,!0),Promise.resolve().then(()=>Li(n.preConfirm(e,n.validationMessage))).then(i=>{lt(_o())||i===!1?(t.hideLoading(),Vi(t)):Qu(t,typeof i>"u"?e:i)}).catch(i=>gg(t||globalThis,i))):Qu(t,e)},UT=(t,e,n)=>{se.innerParams.get(t).toast?FT(t,e,n):(VT(e),BT(e),jT(t,e,n))},FT=(t,e,n)=>{e.popup.onclick=()=>{const s=se.innerParams.get(t);s&&(xT(s)||s.timer||s.input)||n(bs.close)}},xT=t=>t.showConfirmButton||t.showDenyButton||t.showCancelButton||t.showCloseButton;let Or=!1;const VT=t=>{t.popup.onmousedown=()=>{t.container.onmouseup=function(e){t.container.onmouseup=void 0,e.target===t.container&&(Or=!0)}}},BT=t=>{t.container.onmousedown=()=>{t.popup.onmouseup=function(e){t.popup.onmouseup=void 0,(e.target===t.popup||t.popup.contains(e.target))&&(Or=!0)}}},jT=(t,e,n)=>{e.container.onclick=s=>{const i=se.innerParams.get(t);if(Or){Or=!1;return}s.target===e.container&&bo(i.allowOutsideClick)&&n(bs.backdrop)}},qT=t=>typeof t=="object"&&t.jquery,Yu=t=>t instanceof Element||qT(t),$T=t=>{const e={};return typeof t[0]=="object"&&!Yu(t[0])?Object.assign(e,t[0]):["title","html","icon"].forEach((n,s)=>{const i=t[s];typeof i=="string"||Yu(i)?e[n]=i:i!==void 0&&Ln(`Unexpected type of ${n}! Expected "string" or "Element", got ${typeof i}`)}),e};function HT(...t){const e=this;return new e(...t)}function zT(t){class e extends this{_main(s,i){return super._main(s,Object.assign({},t,i))}}return e}const KT=()=>Z.timeout&&Z.timeout.getTimerLeft(),mg=()=>{if(Z.timeout)return OE(),Z.timeout.stop()},yg=()=>{if(Z.timeout){const t=Z.timeout.start();return uc(t),t}},WT=()=>{const t=Z.timeout;return t&&(t.running?mg():yg())},GT=t=>{if(Z.timeout){const e=Z.timeout.increase(t);return uc(e,!0),e}},QT=()=>Z.timeout&&Z.timeout.isRunning();let Xu=!1;const xa={};function YT(t="data-swal-template"){xa[t]=this,Xu||(document.body.addEventListener("click",XT),Xu=!0)}const XT=t=>{for(let e=t.target;e&&e!==document;e=e.parentNode)for(const n in xa){const s=e.getAttribute(n);if(s){xa[n].fire({template:s});return}}},JT=Object.freeze(Object.defineProperty({__proto__:null,argsToParams:$T,bindClickHandler:YT,clickCancel:oT,clickConfirm:og,clickDeny:rT,enableLoading:cs,fire:HT,getActions:Fi,getCancelButton:Pn,getCloseButton:oc,getConfirmButton:_t,getContainer:Ge,getDenyButton:cn,getFocusableElements:ac,getFooter:Qp,getHtmlContainer:Rr,getIcon:Ui,getImage:Wp,getInputLabel:AE,getLoader:ws,getPopup:ue,getTimerLeft:KT,getTimerProgressBar:Eo,getTitle:Kp,getValidationMessage:_o,increaseTimer:GT,isDeprecatedParameter:Ma,isLoading:DE,isTimerRunning:QT,isUpdatableParameter:Hp,isValidParameter:$p,isVisible:iT,mixin:zT,resumeTimer:yg,showLoading:cs,stopTimer:mg,toggleTimer:WT},Symbol.toStringTag,{value:"Module"}));let Va;class _s{constructor(...e){if(typeof window>"u")return;Va=this;const n=Object.freeze(this.constructor.argsToParams(e));Object.defineProperties(this,{params:{value:n,writable:!1,enumerable:!0,configurable:!0}});const s=this._main(this.params);se.promise.set(this,s)}_main(e,n={}){CE(Object.assign({},n,e)),Z.currentInstance&&(Z.currentInstance._destroy(),lc()&&ng()),Z.currentInstance=this;const s=eS(e,n);RI(s),Object.freeze(s),Z.timeout&&(Z.timeout.stop(),delete Z.timeout),clearTimeout(Z.restoreFocusTimeout);const i=tS(this);return tg(this,s),se.innerParams.set(this,s),ZT(this,i,s)}then(e){return se.promise.get(this).then(e)}finally(e){return se.promise.get(this).finally(e)}}const ZT=(t,e,n)=>new Promise((s,i)=>{const r=o=>{t.closePopup({isDismissed:!0,dismiss:o})};li.swalPromiseResolve.set(t,s),li.swalPromiseReject.set(t,i),e.confirmButton.onclick=()=>RT(t),e.denyButton.onclick=()=>OT(t),e.cancelButton.onclick=()=>LT(t,r),e.closeButton.onclick=()=>r(bs.close),UT(t,e,r),aT(t,Z,n,r),GI(t,n),$I(n),nS(Z,n,r),sS(e,n),setTimeout(()=>{e.container.scrollTop=0})}),eS=(t,e)=>{const n=EI(t),s=Object.assign({},Yn,e,n,t);return s.showClass=Object.assign({},Yn.showClass,s.showClass),s.hideClass=Object.assign({},Yn.hideClass,s.hideClass),s},tS=t=>{const e={popup:ue(),container:Ge(),actions:Fi(),confirmButton:_t(),denyButton:cn(),cancelButton:Pn(),loader:ws(),closeButton:oc(),validationMessage:_o(),progressSteps:Gp()};return se.domCache.set(t,e),e},nS=(t,e,n)=>{const s=Eo();Qe(s),e.timer&&(t.timeout=new OI(()=>{n("timer"),delete t.timeout},e.timer),e.timerProgressBar&&(xe(s),pt(s,e,"timerProgressBar"),setTimeout(()=>{t.timeout&&t.timeout.running&&uc(e.timer)})))},sS=(t,e)=>{if(!e.toast){if(!bo(e.allowEnterKey))return rS();iS(t,e)||Fa(e,-1,1)}},iS=(t,e)=>e.focusDeny&&lt(t.denyButton)?(t.denyButton.focus(),!0):e.focusCancel&&lt(t.cancelButton)?(t.cancelButton.focus(),!0):e.focusConfirm&&lt(t.confirmButton)?(t.confirmButton.focus(),!0):!1,rS=()=>{document.activeElement instanceof HTMLElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()};Object.assign(_s.prototype,fg);Object.assign(_s,JT);Object.keys(fg).forEach(t=>{_s[t]=function(...e){if(Va)return Va[t](...e)}});_s.DismissReason=bs;_s.version="11.4.8";const ci=_s;ci.default=ci;const Fn=[];function Es(t,e=pe){let n;const s=new Set;function i(a){if(gt(t,a)&&(t=a,n)){const l=!Fn.length;for(const c of s)c[1](),Fn.push(c,t);if(l){for(let c=0;c<Fn.length;c+=2)Fn[c][0](Fn[c+1]);Fn.length=0}}}function r(a){i(a(t))}function o(a,l=pe){const c=[a,l];return s.add(c),s.size===1&&(n=e(i)||pe),a(t),()=>{s.delete(c),s.size===0&&n&&(n(),n=null)}}return{set:i,update:r,subscribe:o}}const Qo=Es({nombre:"nombreDefault",apellido:"apellidoDefault",id:"idDefault",plan:"planDefault",nroSocio:9876543210}),Ba=Es(""),ja=Es(""),qs=Es(""),St=Es(""),Qi=Es(null),oS=(t,e)=>{t.forEach(n=>{e.forEach(s=>{s in n||(n[s]=null)})})},aS=async t=>{try{await nc(Ft(Le,"Pacientes",t.id),t)}catch(e){console.log(e)}};function Ju(t,e,n){const s=t.slice();return s[9]=e[n],s[11]=n,s}function Zu(t){let e,n,s=t[0],i=[];for(let r=0;r<s.length;r+=1)i[r]=eh(Ju(t,s,r));return{c(){e=v("div"),n=v("ul");for(let r=0;r<i.length;r+=1)i[r].c();f(n,"class","sinPunto svelte-1ru9vt8"),f(e,"class","listadoPacientes svelte-1ru9vt8")},m(r,o){W(r,e,o),p(e,n);for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(n,null)},p(r,o){if(o&7){s=r[0];let a;for(a=0;a<s.length;a+=1){const l=Ju(r,s,a);i[a]?i[a].p(l,o):(i[a]=eh(l),i[a].c(),i[a].m(n,null))}for(;a<i.length;a+=1)i[a].d(1);i.length=s.length}},d(r){r&&H(e),ui(i,r)}}}function eh(t){let e,n,s,i,r,o=`${t[9].apellido}, ${t[9].nombre}`.slice(0,20).padEnd(21," ")+`${t[9].plan=="particular"?"":t[9].nroSocio+"   plan "+t[9].plan.plan}`,a,l,c,u,h,d;return u=Th(t[5][0]),{c(){e=v("li"),n=v("input"),i=P(),r=v("label"),a=ie(o),c=P(),f(n,"type","radio"),f(n,"id",s=t[9].id),f(n,"name","pacientes"),n.__value=t[11],n.value=n.__value,f(n,"class","svelte-1ru9vt8"),f(r,"for",l=t[9].id),f(r,"class","svelte-1ru9vt8"),f(e,"class","svelte-1ru9vt8"),u.p(n)},m(g,m){W(g,e,m),p(e,n),n.checked=n.__value===t[1],p(e,i),p(e,r),p(r,a),p(e,c),h||(d=[B(n,"change",t[4]),B(n,"change",t[2])],h=!0)},p(g,m){m&1&&s!==(s=g[9].id)&&f(n,"id",s),m&3&&(n.checked=n.__value===g[1]),m&1&&o!==(o=`${g[9].apellido}, ${g[9].nombre}`.slice(0,20).padEnd(21," ")+`${g[9].plan=="particular"?"":g[9].nroSocio+"   plan "+g[9].plan.plan}`)&&be(a,o),m&1&&l!==(l=g[9].id)&&f(r,"for",l)},d(g){g&&H(e),u.r(),h=!1,Ze(d)}}}function lS(t){let e,n=t[0].length>0&&Zu(t);return{c(){n&&n.c(),e=Ha()},m(s,i){n&&n.m(s,i),W(s,e,i)},p(s,[i]){s[0].length>0?n?n.p(s,i):(n=Zu(s),n.c(),n.m(e.parentNode,e)):n&&(n.d(1),n=null)},i:pe,o:pe,d(s){n&&n.d(s),s&&H(e)}}}function cS(t,e,n){let{pacientesFiltrada:s}=e,{planSelect:i}=e,r=0,o;const a=hs(),l=h=>{const d=h.target.value;n(3,i=s[d].plan),o=s[d].id,a("cambioSelectPaciente",[d,i,o]),console.log(`dispatch cambioSelectPaciente, idPaciente ${o} valorindiceSelectPaciente: 
      ${d}, planSelect ${i.plan?i.plan:"particular"}`)},c=[[]];function u(){r=this.__value,n(1,r)}return t.$$set=h=>{"pacientesFiltrada"in h&&n(0,s=h.pacientesFiltrada),"planSelect"in h&&n(3,i=h.planSelect)},[s,r,l,i,u,c]}class uS extends It{constructor(e){super(),Et(this,e,cS,lS,gt,{pacientesFiltrada:0,planSelect:3})}}function hS(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y,w,I,k,A,T,C,x,F,Y,N,G,ne,O,z,L,ee,te,Te,Ee,de,V,he,Ye,pn,Mn,_,X,ge,it;return C=new uS({props:{pacientesFiltrada:t[3],planSelect:dS}}),C.$on("cambioSelectPaciente",t[15]),_=new fE({props:{planes:t[1],planSeleccionado:t[0],SelectPlanVisible:t[6],indicePlan:t[5]}}),_.$on("cambioPlan",t[14]),_.$on("clickCheckPlan",t[16]),{c(){e=v("body"),n=v("div"),s=v("div"),i=v("button"),r=ie("create"),a=P(),l=v("button"),c=ie("update"),h=P(),d=v("button"),g=ie("delete"),y=P(),w=v("div"),I=v("label"),I.textContent="filtrar por apellido",k=v("input"),A=P(),T=v("div"),Ct(C.$$.fragment),x=P(),F=v("div"),Y=v("label"),Y.textContent="nombre",N=v("input"),G=P(),ne=v("label"),ne.textContent="apellido",O=v("input"),z=P(),L=v("div"),ee=v("label"),ee.textContent="nº socio",te=P(),Te=v("div"),Ee=v("input"),de=P(),V=v("button"),V.textContent="📋",he=P(),Ye=v("label"),pn=ie(t[10]),Mn=P(),Ct(_.$$.fragment),i.disabled=o=!t[7]||!t[8]||!t[0]||!t[9],f(i,"class","svelte-1uu1lxj"),l.disabled=u=!t[7]||!t[8]||!t[0]||!t[9]||!t[4],f(l,"class","svelte-1uu1lxj"),d.disabled=m=!t[4],f(d,"class","svelte-1uu1lxj"),f(s,"class","buttons svelte-1uu1lxj"),f(n,"id","botones"),f(n,"class","svelte-1uu1lxj"),f(I,"for","filterPrefix"),f(I,"class","svelte-1uu1lxj"),f(k,"name","filterPrefix"),f(k,"id","filterPrefix"),f(k,"placeholder","filter prefix"),f(k,"class","svelte-1uu1lxj"),f(w,"id","filter"),f(w,"class","svelte-1uu1lxj"),f(T,"id","selectPacientes"),f(T,"class","svelte-1uu1lxj"),f(Y,"for","nombre"),f(Y,"class","svelte-1uu1lxj"),f(N,"name","nombre"),f(N,"id","nombre"),f(N,"placeholder","nombre"),f(N,"class","svelte-1uu1lxj"),f(ne,"for","apellido"),f(ne,"class","svelte-1uu1lxj"),f(O,"name","apellido"),f(O,"id","apellido"),f(O,"placeholder","apellido"),f(O,"class","svelte-1uu1lxj"),f(F,"id","formInputsI"),f(F,"class","svelte-1uu1lxj"),f(ee,"for","inputNroSocio"),f(ee,"class","svelte-1uu1lxj"),f(Ee,"id","inputNroSocio"),f(Ee,"name","nroSocio"),f(Ee,"placeholder","nro de Socio"),f(Ee,"class","svelte-1uu1lxj"),f(V,"class","transparenteSinBordes svelte-1uu1lxj"),f(Te,"class","formRow svelte-1uu1lxj"),f(Ye,"id","labelPlan"),f(Ye,"for","plan"),f(Ye,"class","svelte-1uu1lxj"),f(L,"id","formInputsD"),f(L,"class","svelte-1uu1lxj"),f(e,"class","svelte-1uu1lxj")},m(J,me){W(J,e,me),p(e,n),p(n,s),p(s,i),p(i,r),p(s,a),p(s,l),p(l,c),p(s,h),p(s,d),p(d,g),p(e,y),p(e,w),p(w,I),p(w,k),fe(k,t[2]),p(e,A),p(e,T),yt(C,T,null),p(e,x),p(e,F),p(F,Y),p(F,N),fe(N,t[7]),p(F,G),p(F,ne),p(F,O),fe(O,t[8]),p(e,z),p(e,L),p(L,ee),p(L,te),p(L,Te),p(Te,Ee),fe(Ee,t[9]),p(Te,de),p(Te,V),p(L,he),p(L,Ye),p(Ye,pn),p(L,Mn),yt(_,L,null),X=!0,ge||(it=[B(i,"click",t[11]),B(l,"click",t[12]),B(d,"click",t[13]),B(k,"input",t[20]),B(N,"input",t[21]),B(O,"input",t[22]),B(Ee,"input",t[23]),B(V,"click",fS)],ge=!0)},p(J,me){(!X||me[0]&897&&o!==(o=!J[7]||!J[8]||!J[0]||!J[9]))&&(i.disabled=o),(!X||me[0]&913&&u!==(u=!J[7]||!J[8]||!J[0]||!J[9]||!J[4]))&&(l.disabled=u),(!X||me[0]&16&&m!==(m=!J[4]))&&(d.disabled=m),me[0]&4&&k.value!==J[2]&&fe(k,J[2]);const et={};me[0]&8&&(et.pacientesFiltrada=J[3]),C.$set(et),me[0]&128&&N.value!==J[7]&&fe(N,J[7]),me[0]&256&&O.value!==J[8]&&fe(O,J[8]),me[0]&512&&Ee.value!==J[9]&&fe(Ee,J[9]),(!X||me[0]&1024)&&be(pn,J[10]);const Rt={};me[0]&2&&(Rt.planes=J[1]),me[0]&1&&(Rt.planSeleccionado=J[0]),me[0]&64&&(Rt.SelectPlanVisible=J[6]),me[0]&32&&(Rt.indicePlan=J[5]),_.$set(Rt)},i(J){X||(ve(C.$$.fragment,J),ve(_.$$.fragment,J),X=!0)},o(J){ke(C.$$.fragment,J),ke(_.$$.fragment,J),X=!1},d(J){J&&H(e),vt(C),vt(_),ge=!1,Ze(it)}}}let dS="particular";function fS(t){const e=document.getElementById("inputNroSocio");console.log(`input ${e}`),e.select(),e.setSelectionRange(0,99999),document.execCommand("copy")}function pS(t,e,n){let s,i,r,o,a,l;ht(t,St,_=>n(25,i=_)),ht(t,qs,_=>n(26,r=_)),ht(t,Qo,_=>n(27,o=_)),ht(t,ja,_=>n(28,a=_)),ht(t,Ba,_=>n(29,l=_));let{pacientes:c=[]}=e,{sesiones:u}=e,{planes:h}=e,{planSeleccionado:d}=e,g=new Date().getMonth()+1,m,y=["nombre","apellido","nroSocio","plan","createdAt"],w,I=0,k;za(()=>{oS(c,y),c.forEach(_=>{aS(_)}),console.log(l)});let A="",T="",C="",x="",F=[],Y="plan";rt(Qo,o=s,o);const N=_=>{n(7,T=_?_.nombre:""),n(8,C=_?_.apellido:""),n(9,x=_?_.nroSocio:""),n(0,d=_?_.plan:{})},G=async()=>{try{await La(ot(Le,"Pacientes"),{nombre:T,apellido:C,nroSocio:x,createdAt:new Date().toLocaleDateString(),plan:d}),bn({text:"Nuevo paciente agregado"}).showToast()}catch(_){console.error(_)}},ne=()=>{n(17,c=c.concat({nombre:T,apellido:C})),n(19,I=c.length-1),G(),n(7,T=n(8,C=n(0,d=n(9,x=""))))},O=async _=>{try{await nc(Ft(Le,"Pacientes",_.id),_),bn({text:`paciente ${_.apellido}, ${_.nombre} actualizado`,style:{background:"linear-gradient(to right, #00b09b, #96c93d)"}}).showToast()}catch(X){console.error(X)}},z=()=>{n(4,s.nombre=T,s),n(4,s.apellido=C,s),n(0,d=s.plan),n(4,s.nroSocio=x,s),n(4,s),n(3,F),n(19,I),n(2,A),n(17,c),n(17,c),O(s)},L=async _=>{try{await Oa(Ft(Le,"Pacientes",_.id)),bn({text:"Paciente eliminado",style:{background:"red"}}).showToast()}catch(ge){console.error(ge)}const X=xs(ot(Le,"sesiones"),Ra("pacienteID","==",_.id));console.log(`desde delete q=pacientes a borrar ${X} - paciente: ${_.nombre} ${_.apellido} ${_.id}`);try{(await Vp(X)).forEach(it=>{Oa(it.ref)})}catch(ge){console.log(ge)}},ee=()=>{const _=c.indexOf(s);ci.fire({title:"Are you sure?",text:"You won't be able to revert this!",icon:"warning",showCancelButton:!0,confirmButtonColor:"#3085d6",cancelButtonColor:"#d33",confirmButtonText:"Yes, delete it!"}).then(X=>{X.isConfirmed&&(ci.fire("Deleted!","Your file has been deleted.","success"),L(c[I]),n(17,c=[...c.slice(0,_),...c.slice(_+1)]),n(7,T=n(8,C=n(9,x=n(0,d="")))),n(19,I=Math.min(I,F.length-2)))})},te=_=>{n(4,s.plan=_,s),n(4,s.nombre=T,s),n(4,s.apellido=C,s),n(4,s.nroSocio=x,s),n(3,F[I].plan=_,F),O(s)},Te=_=>{n(0,d=_.detail),console.log(d),s.plan.plan!=d.plan&&te(d)},Ee=_=>{_?(n(10,Y="particular"),n(6,k=!1)):(n(10,Y="plan"),n(6,k=!0))},de=_=>{n(19,I=_.detail[0]);const X=_.detail[1];rt(qs,r=_.detail[2],r);const ge=typeof X=="string"?"particular":X.plan;console.log(`i ${I}, planSelect ${ge}`),n(0,d=ge=="particular"?"particular":F[I].plan),d!="particular"&&(n(5,w=h.findIndex(J=>J.plan===ge)),console.log(`indicePlan ${w}, ${typeof w}`));const it=ge=="particular";Ee(it),console.log(`mesSeleccionado ${g.toString().padStart(2,"0")} - $idPacienteSeleccionado ${r}`),m=u.find(J=>J.pacienteID===r&&J.diaSesion.slice(5,7)===g.toString().padStart(2,"0")),m?(rt(St,i=m.id,i),console.log(m,i)):console.log("no hay sesion a seleccionar")},V=_=>{const X=_.detail.valor.SelectPlanVisible;X?X&&d=="particular"&&n(0,d="210"):n(0,d="particular"),te(d),Ee(!X)};function he(){A=this.value,n(2,A)}function Ye(){T=this.value,n(7,T)}function pn(){C=this.value,n(8,C)}function Mn(){x=this.value,n(9,x)}return t.$$set=_=>{"pacientes"in _&&n(17,c=_.pacientes),"sesiones"in _&&n(18,u=_.sesiones),"planes"in _&&n(1,h=_.planes),"planSeleccionado"in _&&n(0,d=_.planSeleccionado)},t.$$.update=()=>{t.$$.dirty[0]&131076&&n(3,F=A?c.filter(_=>`${_.apellido}, ${_.nombre}`.toLowerCase().startsWith(A.toLowerCase())):c.map(_=>({nombre:_.nombre,apellido:_.apellido,plan:_.plan,nroSocio:_.nroSocio,id:_.id}))),t.$$.dirty[0]&524296&&n(4,s=F[I]),t.$$.dirty[0]&16&&s&&(rt(Qo,o=s,o),rt(Ba,l=s.apellido,l),rt(ja,a=s.nombre,a),rt(qs,r=s.id,r)),t.$$.dirty[0]&16&&N(s)},[d,h,A,F,s,w,k,T,C,x,Y,ne,z,ee,Te,de,V,c,u,I,he,Ye,pn,Mn]}class gS extends It{constructor(e){super(),Et(this,e,pS,hS,gt,{pacientes:17,sesiones:18,planes:1,planSeleccionado:0},null,[-1,-1])}}function us(t,{delay:e=0,duration:n=400,easing:s=wh}={}){const i=+getComputedStyle(t).opacity;return{delay:e,duration:n,easing:s,css:r=>`opacity: ${r*i}`}}const mS=ot(Le,"sesiones");ot(Le,"Pacientes");ot(Le,"Planes");const yS=async t=>{const e=Vs(t),n=e.fechaInicio,s=e.fechaFin;try{return(await Vp(xs(mS,Ra("diaSesion",">=",n),Ra("diaSesion","<=",s)))).docs.map(r=>r.data())}catch(i){console.error(i)}};function th(t,e,n){const s=t.slice();return s[7]=e[n],s}function nh(t){let e,n=`listar ${t[7].nombre}`,s;return{c(){e=v("option"),s=ie(n),e.__value=t[7].nro,e.value=e.__value},m(i,r){W(i,e,r),p(e,s)},p:pe,d(i){i&&H(e)}}}function vS(t){let e,n,s,i,r=t[1],o=[];for(let a=0;a<r.length;a+=1)o[a]=nh(th(t,r,a));return{c(){e=v("main"),n=v("select");for(let a=0;a<o.length;a+=1)o[a].c();f(n,"name","mes"),f(n,"id","mesRegistro"),f(n,"class","svelte-2ytts5"),t[0]===void 0&&Vt(()=>t[5].call(n)),f(e,"class","svelte-2ytts5")},m(a,l){W(a,e,l),p(e,n);for(let c=0;c<o.length;c+=1)o[c]&&o[c].m(n,null);ar(n,t[0]),s||(i=[B(n,"change",t[3]),B(n,"dblclick",t[4]),B(n,"change",t[5])],s=!0)},p(a,[l]){if(l&2){r=a[1];let c;for(c=0;c<r.length;c+=1){const u=th(a,r,c);o[c]?o[c].p(u,l):(o[c]=nh(u),o[c].c(),o[c].m(n,null))}for(;c<o.length;c+=1)o[c].d(1);o.length=r.length}l&3&&ar(n,a[0])},i:pe,o:pe,d(a){a&&H(e),ui(o,a),s=!1,Ze(i)}}}function wS(t,e,n){let s=new Date().getMonth()+1,i=[{nro:1,nombre:"enero"},{nro:2,nombre:"febrero"},{nro:3,nombre:"marzo"},{nro:4,nombre:"abri"},{nro:5,nombre:"mayo"},{nro:6,nombre:"junio"},{nro:7,nombre:"julio"},{nro:8,nombre:"agosto"},{nro:9,nombre:"setiembre"},{nro:10,nombre:"octubre"},{nro:11,nombre:"noviembre"},{nro:12,nombre:"diciembre"}];const r=hs(),o=u=>{r("cambioMes",u)},a=u=>o(u.target.value),l=u=>o(u.target.value);function c(){s=Sh(this),n(0,s),n(1,i)}return[s,i,o,a,l,c]}class bS extends It{constructor(e){super(),Et(this,e,wS,vS,gt,{})}}function sh(t,e,n){const s=t.slice();return s[22]=e[n],s[24]=n,s}function ih(t){let e,n,s,i,r;return{c(){e=v("button"),e.textContent="mostrar vista",f(e,"class"," svelte-1wge5ah")},m(o,a){W(o,e,a),s=!0,i||(r=B(e,"click",t[16]),i=!0)},p:pe,i(o){s||(Vt(()=>{n||(n=Jn(e,us,{},!0)),n.run(1)}),s=!0)},o(o){n||(n=Jn(e,us,{},!1)),n.run(0),s=!1},d(o){o&&H(e),o&&n&&n.end(),i=!1,r()}}}function rh(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y,w,I,k,A,T,C,x,F,Y,N,G,ne=t[1],O=[];for(let L=0;L<ne.length;L+=1)O[L]=lh(sh(t,ne,L));let z=t[3]&&ch(t);return{c(){e=v("div"),n=v("button"),n.textContent="Cerrar",s=P(),i=v("button"),i.textContent="ordena por nombre",r=P(),o=v("button"),o.textContent="ordena por OS",a=P(),l=v("button"),l.textContent="ordena por fecha sesion",c=P(),u=v("div"),h=v("table"),d=v("tr"),d.innerHTML=`<th class="svelte-1wge5ah">n°</th> 
          <th class="svelte-1wge5ah">dia</th> 
          <th class="svelte-1wge5ah">paciente</th> 
          <th class="svelte-1wge5ah">plan</th> 
          <th class="svelte-1wge5ah">pago</th> 
          <th class="svelte-1wge5ah">sesion</th>`,g=P(),m=v("tbody");for(let L=0;L<O.length;L+=1)O[L].c();y=P(),w=v("div"),I=v("div"),k=v("button"),k.textContent="Cerrar",A=P(),T=v("div"),C=v("button"),C.innerHTML='<i class="bx bx-show svelte-1wge5ah"></i>',x=P(),z&&z.c(),f(n,"class","botonesListado svelte-1wge5ah"),f(i,"class","botonesListado svelte-1wge5ah"),f(o,"class","botonesListado svelte-1wge5ah"),f(l,"class","botonesListado svelte-1wge5ah"),f(d,"class","cabecera svelte-1wge5ah"),f(m,"class","svelte-1wge5ah"),f(h,"class","svelte-1wge5ah"),f(u,"id","tabla"),f(u,"class","svelte-1wge5ah"),f(k,"class","botonesListado svelte-1wge5ah"),f(I,"class","col col-2 m-2 svelte-1wge5ah"),f(C,"class","transparente svelte-1wge5ah"),f(T,"class","col col-1 px-2 mt-3 svelte-1wge5ah"),f(w,"class","row svelte-1wge5ah"),f(e,"class","svelte-1wge5ah")},m(L,ee){W(L,e,ee),p(e,n),p(e,s),p(e,i),p(e,r),p(e,o),p(e,a),p(e,l),p(e,c),p(e,u),p(u,h),p(h,d),p(h,g),p(h,m);for(let te=0;te<O.length;te+=1)O[te]&&O[te].m(m,null);p(e,y),p(e,w),p(w,I),p(I,k),p(w,A),p(w,T),p(T,C),p(w,x),z&&z.m(w,null),Y=!0,N||(G=[B(n,"click",t[17]),B(i,"click",t[7]),B(o,"click",t[8]),B(l,"click",t[9]),B(k,"click",t[18]),B(C,"click",t[19])],N=!0)},p(L,ee){if(ee&1042){ne=L[1];let te;for(te=0;te<ne.length;te+=1){const Te=sh(L,ne,te);O[te]?O[te].p(Te,ee):(O[te]=lh(Te),O[te].c(),O[te].m(m,null))}for(;te<O.length;te+=1)O[te].d(1);O.length=ne.length}L[3]?z?(z.p(L,ee),ee&8&&ve(z,1)):(z=ch(L),z.c(),ve(z,1),z.m(w,null)):z&&(Hs(),ke(z,1,1,()=>{z=null}),zs())},i(L){Y||(ve(z),Vt(()=>{F||(F=Jn(e,us,{},!0)),F.run(1)}),Y=!0)},o(L){ke(z),F||(F=Jn(e,us,{},!1)),F.run(0),Y=!1},d(L){L&&H(e),ui(O,L),z&&z.d(),L&&F&&F.end(),N=!1,Ze(G)}}}function oh(t){let e,n,s,i,r=`cant sesiones: ${t[10](t[4],t[24]).cantSesiones}`,o,a,l,c=t[10](t[4],t[24]).subtotalPagos+"",u,h,d=t[10](t[4],t[24]).subtotalValorSesion+"",g;return{c(){e=v("tr"),n=v("td"),s=v("td"),i=v("td"),o=ie(r),a=v("td"),a.textContent="subtotales",l=v("td"),u=ie(c),h=v("td"),g=ie(d),f(n,"class","svelte-1wge5ah"),f(s,"class","svelte-1wge5ah"),f(i,"class","svelte-1wge5ah"),f(a,"class","svelte-1wge5ah"),f(l,"class","svelte-1wge5ah"),f(h,"class","svelte-1wge5ah"),f(e,"class","subtotalRow svelte-1wge5ah")},m(m,y){W(m,e,y),p(e,n),p(e,s),p(e,i),p(i,o),p(e,a),p(e,l),p(l,u),p(e,h),p(h,g)},p(m,y){y&16&&r!==(r=`cant sesiones: ${m[10](m[4],m[24]).cantSesiones}`)&&be(o,r),y&16&&c!==(c=m[10](m[4],m[24]).subtotalPagos+"")&&be(u,c),y&16&&d!==(d=m[10](m[4],m[24]).subtotalValorSesion+"")&&be(g,d)},d(m){m&&H(e)}}}function ah(t){let e,n,s=t[24]+1+"",i,r,o,a=`${uh(t[22].diaSesion.slice(8,10),2,!1)}`,l,c,u,h=`${t[22].apellido}, ${t[22].nombre}`,d,g,m,y=t[22].plan.slice(0,4)+"",w,I,k,A=t[22].valorPago+"",T,C,x,F=t[22].valorSesion+"",Y,N;return{c(){e=v("tr"),n=v("td"),i=ie(s),r=P(),o=v("td"),l=ie(a),c=P(),u=v("td"),d=ie(h),g=P(),m=v("td"),w=ie(y),I=P(),k=v("td"),T=ie(A),C=P(),x=v("td"),Y=ie(F),N=P(),f(n,"class","svelte-1wge5ah"),f(o,"class","dia svelte-1wge5ah"),f(u,"class","nombre svelte-1wge5ah"),f(m,"class","plan svelte-1wge5ah"),f(k,"class","svelte-1wge5ah"),f(x,"class","svelte-1wge5ah"),f(e,"class","svelte-1wge5ah")},m(G,ne){W(G,e,ne),p(e,n),p(n,i),p(e,r),p(e,o),p(o,l),p(e,c),p(e,u),p(u,d),p(e,g),p(e,m),p(m,w),p(e,I),p(e,k),p(k,T),p(e,C),p(e,x),p(x,Y),p(e,N)},p(G,ne){ne&2&&a!==(a=`${uh(G[22].diaSesion.slice(8,10),2,!1)}`)&&be(l,a),ne&2&&h!==(h=`${G[22].apellido}, ${G[22].nombre}`)&&be(d,h),ne&2&&y!==(y=G[22].plan.slice(0,4)+"")&&be(w,y),ne&2&&A!==(A=G[22].valorPago+"")&&be(T,A),ne&2&&F!==(F=G[22].valorSesion+"")&&be(Y,F)},d(G){G&&H(e)}}}function lh(t){let e,n,s=(t[24]>1&&t[1][t[24]-1][t[4]]!=t[22][t[4]]||t[24]===t[1].length)&&oh(t),i=t[24]<t[1].length&&t[22].nombre!="ultimo"&&ah(t);return{c(){s&&s.c(),e=P(),i&&i.c(),n=Ha()},m(r,o){s&&s.m(r,o),W(r,e,o),i&&i.m(r,o),W(r,n,o)},p(r,o){r[24]>1&&r[1][r[24]-1][r[4]]!=r[22][r[4]]||r[24]===r[1].length?s?s.p(r,o):(s=oh(r),s.c(),s.m(e.parentNode,e)):s&&(s.d(1),s=null),r[24]<r[1].length&&r[22].nombre!="ultimo"?i?i.p(r,o):(i=ah(r),i.c(),i.m(n.parentNode,n)):i&&(i.d(1),i=null)},d(r){s&&s.d(r),r&&H(e),i&&i.d(r),r&&H(n)}}}function ch(t){let e,n,s,i=t[5](t[1]).totalColPagos+"",r,o,a,l,c=t[5](t[1]).totalColValorSesion+"",u,h,d;return{c(){e=v("div"),n=v("h6"),s=ie("Total pagos: $"),r=ie(i),o=P(),a=v("h6"),l=ie("Total valor sesion: $"),u=ie(c),f(n,"class","row px-2 svelte-1wge5ah"),f(a,"class","row px-2 svelte-1wge5ah"),f(e,"class","bordeTotales col col-7 m-3 p-2 svelte-1wge5ah")},m(g,m){W(g,e,m),p(e,n),p(n,s),p(n,r),p(e,o),p(e,a),p(a,l),p(a,u),d=!0},p(g,m){(!d||m&2)&&i!==(i=g[5](g[1]).totalColPagos+"")&&be(r,i),(!d||m&2)&&c!==(c=g[5](g[1]).totalColValorSesion+"")&&be(u,c)},i(g){d||(Vt(()=>{h||(h=Jn(e,us,{},!0)),h.run(1)}),d=!0)},o(g){h||(h=Jn(e,us,{},!1)),h.run(0),d=!1},d(g){g&&H(e),g&&h&&h.end()}}}function _S(t){let e,n,s,i,r,o,a,l;s=new bS({}),s.$on("cambioMes",t[15]);let c=t[2]&&ih(t),u=t[0]&&t[1].length>0&&rh(t);return{c(){e=v("div"),n=v("div"),Ct(s.$$.fragment),i=P(),r=v("div"),c&&c.c(),o=P(),a=v("div"),u&&u.c(),f(n,"class","col-5 mx-2 p-2 my-0 svelte-1wge5ah"),f(r,"class","col-5 mx-2 p-2 my-0 svelte-1wge5ah"),f(e,"class","row svelte-1wge5ah"),f(a,"class","listadoSesionesPorMes svelte-1wge5ah"),f(a,"id","listadoSesionesPorMes1")},m(h,d){W(h,e,d),p(e,n),yt(s,n,null),p(e,i),p(e,r),c&&c.m(r,null),W(h,o,d),W(h,a,d),u&&u.m(a,null),l=!0},p(h,[d]){h[2]?c?(c.p(h,d),d&4&&ve(c,1)):(c=ih(h),c.c(),ve(c,1),c.m(r,null)):c&&(Hs(),ke(c,1,1,()=>{c=null}),zs()),h[0]&&h[1].length>0?u?(u.p(h,d),d&3&&ve(u,1)):(u=rh(h),u.c(),ve(u,1),u.m(a,null)):u&&(Hs(),ke(u,1,1,()=>{u=null}),zs())},i(h){l||(ve(s.$$.fragment,h),ve(c),ve(u),l=!0)},o(h){ke(s.$$.fragment,h),ke(c),ke(u),l=!1},d(h){h&&H(e),vt(s),c&&c.d(),h&&H(o),h&&H(a),u&&u.d()}}}function uh(t,e,n){let s=String(t);return s.length>e?s=s.slice(0,e):s.length<e&&n?s=s.padStart(e,"_"):s.length<e&&!n&&(s=s.padEnd(e,"_")),s}function Yo(t){setTimeout(()=>{t.scrollIntoView({behavior:"smooth"})},50);const e=t.getBoundingClientRect(),n=window.scrollY+e.top;window.scrollTo({top:n,behavior:"smooth"})}function ES(t,e){const n=t.plan.toUpperCase(),s=e.plan.toUpperCase();return n<s?-1:n>s?1:0}function IS(t,e){const n=`${t.apellido}, ${t.nombre}`.toUpperCase(),s=`${e.apellido}, ${e.nombre}`.toUpperCase();return n<s?-1:n>s?1:0}function TS(t,e){const n=t.diaSesion.toUpperCase(),s=e.diaSesion.toUpperCase();return n<s?-1:n>s?1:0}function SS(t,e,n){let{mesSeleccionado:s}=e,{vistaCalculos:i}=e,{arrayParaLaVista:r}=e,o=!0,a=!1;const l=hs(),c=N=>{var G=0,ne=0;return console.log(N),N.length>0&&N.forEach(O=>{G+=O.valorPago,ne+=O.valorSesion}),{totalColPagos:G,totalColValorSesion:ne}},u=N=>{i==!1?(l("vistaPulsado",N),n(14,s=N),n(0,i=!i)):i==!0&&(l("vistaPulsado",N),n(14,s=N));const G=document.getElementById("listadoSesionesPorMes1");Yo(G),console.log(c(r),`mes: ${s}, cant de sesiones: ${r.length}`)},h=N=>{n(14,s=N),u(N)};let d="diaSesion";function g(){r.sort(IS),n(1,r),n(4,d="apellido")}function m(){r.sort(ES),n(1,r),n(4,d="plan")}function y(){r.sort(TS),n(1,r),n(4,d="diaSesion")}function w(N,G){const ne=r.filter(ee=>ee[N]===r[G-1][N]);console.log(ne);const O=ne.reduce((ee,te)=>ee+te.valorPago,0),z=ne.reduce((ee,te)=>ee+te.valorSesion,0),L=ne.length;return{subtotalPagos:O,subtotalValorSesion:z,cantSesiones:L}}const I=()=>{n(2,o=!1),n(0,i=!i),h(s)},k=()=>{n(2,o=!0);const N=document.getElementById("contenedorPacientes");console.log(N),Yo(N),n(0,i=!i)},A=N=>{n(3,a=!a),Yo(N.target)},T=N=>h(N.detail),C=()=>I(),x=()=>k(),F=()=>k(),Y=N=>A(N);return t.$$set=N=>{"mesSeleccionado"in N&&n(14,s=N.mesSeleccionado),"vistaCalculos"in N&&n(0,i=N.vistaCalculos),"arrayParaLaVista"in N&&n(1,r=N.arrayParaLaVista)},[i,r,o,a,d,c,h,g,m,y,w,I,k,A,s,T,C,x,F,Y]}class CS extends It{constructor(e){super(),Et(this,e,SS,_S,gt,{mesSeleccionado:14,vistaCalculos:0,arrayParaLaVista:1})}}function kS(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y;return{c(){e=v("div"),n=v("div"),n.innerHTML='<p class="text-left svelte-1ae8q9x">total pagos:</p>',s=P(),i=v("div"),r=v("p"),o=ie("$"),a=ie(t[0]),l=P(),c=v("div"),u=v("div"),u.innerHTML='<p class="text-left svelte-1ae8q9x">total sesiones:</p>',h=P(),d=v("div"),g=v("p"),m=ie("$"),y=ie(t[1]),f(n,"class","col-6 d-flex justify-content-end"),f(r,"class","text-right svelte-1ae8q9x"),f(i,"class","col-2 d-flex justify-content-start"),f(e,"class","row"),f(u,"class","col-6 d-flex justify-content-end"),f(g,"class","text-right svelte-1ae8q9x"),f(d,"class","col-6 d-flex justify-content-start"),f(c,"class","row piso svelte-1ae8q9x")},m(w,I){W(w,e,I),p(e,n),p(e,s),p(e,i),p(i,r),p(r,o),p(r,a),W(w,l,I),W(w,c,I),p(c,u),p(c,h),p(c,d),p(d,g),p(g,m),p(g,y)},p(w,[I]){I&1&&be(a,w[0]),I&2&&be(y,w[1])},i:pe,o:pe,d(w){w&&H(e),w&&H(l),w&&H(c)}}}function AS(t,e,n){let{varSumaValorPagoPorPaciente:s}=e,{varSumaValorSesionPorPaciente:i}=e;return t.$$set=r=>{"varSumaValorPagoPorPaciente"in r&&n(0,s=r.varSumaValorPagoPorPaciente),"varSumaValorSesionPorPaciente"in r&&n(1,i=r.varSumaValorSesionPorPaciente)},[s,i]}class PS extends It{constructor(e){super(),Et(this,e,AS,kS,gt,{varSumaValorPagoPorPaciente:0,varSumaValorSesionPorPaciente:1})}}function hh(t,e,n){const s=t.slice();return s[12]=e[n],s}function dh(t){let e,n,s,i,r=!1,o,a,l=`${t[12].diaSesion.slice(8,10)} -sesion: $${t[12].valorSesion}-pago: ${t[12].fechaPago.slice(5,10)} $${t[12].valorPago}`,c,u,h,d,g,m;return d=Th(t[9][0]),{c(){e=v("li"),n=v("input"),o=P(),a=v("label"),c=ie(l),h=P(),f(n,"type","radio"),f(n,"id",s=t[12].id),f(n,"name","sesiones"),n.__value=i=t[12].id,n.value=n.__value,f(n,"class","svelte-syl1t9"),f(a,"for",u=t[12].id),f(a,"class","svelte-syl1t9"),f(e,"class","svelte-syl1t9"),d.p(n)},m(y,w){W(y,e,w),p(e,n),n.checked=n.__value===t[2],p(e,o),p(e,a),p(a,c),p(e,h),g||(m=[B(n,"change",t[6]),B(n,"change",t[8])],g=!0)},p(y,w){w&2&&s!==(s=y[12].id)&&f(n,"id",s),w&2&&i!==(i=y[12].id)&&(n.__value=i,n.value=n.__value,r=!0),(r||w&6)&&(n.checked=n.__value===y[2]),w&2&&l!==(l=`${y[12].diaSesion.slice(8,10)} -sesion: $${y[12].valorSesion}-pago: ${y[12].fechaPago.slice(5,10)} $${y[12].valorPago}`)&&be(c,l),w&2&&u!==(u=y[12].id)&&f(a,"for",u)},d(y){y&&H(e),d.r(),g=!1,Ze(m)}}}function fh(t){let e=Object.values(t[12]).includes(t[3])&&parseInt(t[12].diaSesion.slice(5,7))==t[0],n,s=e&&dh(t);return{c(){s&&s.c(),n=Ha()},m(i,r){s&&s.m(i,r),W(i,n,r)},p(i,r){r&11&&(e=Object.values(i[12]).includes(i[3])&&parseInt(i[12].diaSesion.slice(5,7))==i[0]),e?s?s.p(i,r):(s=dh(i),s.c(),s.m(n.parentNode,n)):s&&(s.d(1),s=null)},d(i){s&&s.d(i),i&&H(n)}}}function DS(t){let e,n,s,i,r,o=t[1],a=[];for(let l=0;l<o.length;l+=1)a[l]=fh(hh(t,o,l));return i=new PS({props:{varSumaValorPagoPorPaciente:t[4],varSumaValorSesionPorPaciente:t[5]}}),{c(){e=v("div"),n=v("ul");for(let l=0;l<a.length;l+=1)a[l].c();s=P(),Ct(i.$$.fragment),f(n,"class","sinPunto svelte-syl1t9"),f(e,"class","selectorSesiones svelte-syl1t9")},m(l,c){W(l,e,c),p(e,n);for(let u=0;u<a.length;u+=1)a[u]&&a[u].m(n,null);p(e,s),yt(i,e,null),r=!0},p(l,[c]){if(c&79){o=l[1];let h;for(h=0;h<o.length;h+=1){const d=hh(l,o,h);a[h]?a[h].p(d,c):(a[h]=fh(d),a[h].c(),a[h].m(n,null))}for(;h<a.length;h+=1)a[h].d(1);a.length=o.length}const u={};c&16&&(u.varSumaValorPagoPorPaciente=l[4]),c&32&&(u.varSumaValorSesionPorPaciente=l[5]),i.$set(u)},i(l){r||(ve(i.$$.fragment,l),r=!0)},o(l){ke(i.$$.fragment,l),r=!1},d(l){l&&H(e),ui(a,l),vt(i)}}}function NS(t,e,n){let s,i;ht(t,St,y=>n(2,s=y)),ht(t,qs,y=>n(3,i=y));let{mesSeleccionado:r}=e,{sesiones:o}=e,{cambioEnSesiones:a}=e,l,c;const u=hs(),h=y=>{console.log(St,y.target.value),u("cambioSelectorSesion",y.target.value)},d=y=>{n(4,l=0),n(5,c=0),o.forEach(w=>{Object.values(w).includes(y)&&parseInt(w.diaSesion.slice(5,7))==r&&(n(4,l+=w.valorPago),n(5,c+=w.valorSesion))})},g=[[]];function m(){s=this.__value,St.set(s)}return t.$$set=y=>{"mesSeleccionado"in y&&n(0,r=y.mesSeleccionado),"sesiones"in y&&n(1,o=y.sesiones),"cambioEnSesiones"in y&&n(7,a=y.cambioEnSesiones)},t.$$.update=()=>{t.$$.dirty&8&&(console.log(`cambio id paciente ${i}`),d(i)),t.$$.dirty&136&&(console.log(`cambioEnSesiones ${a}`),d(i)),t.$$.dirty&4&&u("cambioSelectorSesion",s)},[r,o,s,i,l,c,h,a,m,g]}class RS extends It{constructor(e){super(),Et(this,e,NS,DS,gt,{mesSeleccionado:0,sesiones:1,cambioEnSesiones:7})}}function ph(t){let e,n,s=`Mes: ${t[5]}`,i,r,o,a,l,c,u=t[10]&&t[11]&&gh(t);return l=new RS({props:{mesSeleccionado:t[5],sesiones:t[0],cambioEnSesiones:t[3]}}),l.$on("cambioSelectorSesion",t[12]),{c(){e=v("div"),n=v("h5"),i=ie(s),r=P(),u&&u.c(),o=P(),a=v("div"),Ct(l.$$.fragment),f(n,"class","svelte-1g69ypk"),f(e,"class","tituloSelectorSesiones svelte-1g69ypk"),f(e,"id","tituloSesiones"),f(a,"class","selectorSesiones svelte-1g69ypk")},m(h,d){W(h,e,d),p(e,n),p(n,i),p(e,r),u&&u.m(e,null),W(h,o,d),W(h,a,d),yt(l,a,null),c=!0},p(h,d){(!c||d[0]&32)&&s!==(s=`Mes: ${h[5]}`)&&be(i,s),h[10]&&h[11]?u?u.p(h,d):(u=gh(h),u.c(),u.m(e,null)):u&&(u.d(1),u=null);const g={};d[0]&32&&(g.mesSeleccionado=h[5]),d[0]&1&&(g.sesiones=h[0]),d[0]&8&&(g.cambioEnSesiones=h[3]),l.$set(g)},i(h){c||(ve(l.$$.fragment,h),c=!0)},o(h){ke(l.$$.fragment,h),c=!1},d(h){h&&H(e),u&&u.d(),h&&H(o),h&&H(a),vt(l)}}}function gh(t){let e,n,s,i,r;return{c(){e=v("p"),n=ie("Paciente: "),s=ie(t[10]),i=ie(", "),r=ie(t[11]),f(e,"class","svelte-1g69ypk")},m(o,a){W(o,e,a),p(e,n),p(e,s),p(e,i),p(e,r)},p(o,a){a[0]&1024&&be(s,o[10]),a[0]&2048&&be(r,o[11])},d(o){o&&H(e)}}}function OS(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y,w,I,k,A,T,C,x,F,Y,N,G,ne,O,z,L,ee,te,Te,Ee,de=t[0].length>0&&ph(t);return ee=new CS({props:{vistaCalculos:t[2],arrayParaLaVista:t[4],mesSeleccionado:t[5]}}),ee.$on("vistaPulsado",t[29]),{c(){e=v("main"),n=v("body"),de&&de.c(),s=P(),i=v("div"),r=v("form"),o=v("div"),a=v("div"),l=v("label"),l.textContent="pago",c=v("input"),u=P(),h=v("label"),h.textContent="valor sesion",d=v("input"),g=P(),m=v("div"),y=v("label"),y.textContent="Dia Sesion",w=v("input"),I=P(),k=v("label"),k.textContent="Fecha Pago",A=v("input"),T=P(),C=v("div"),x=v("button"),x.textContent="update",F=P(),Y=v("button"),Y.textContent="delete",N=P(),G=v("button"),G.textContent="misma sesión fecha actual",ne=P(),O=v("button"),O.textContent="Agrega sesión",z=P(),L=v("div"),Ct(ee.$$.fragment),f(l,"for","valorPago"),f(l,"class","svelte-1g69ypk"),f(c,"name","valorPago"),f(c,"id","valorPago"),f(c,"type","number"),f(c,"step","100"),f(c,"min","0"),f(c,"placeholder","Valor pago"),f(c,"class","svelte-1g69ypk"),f(h,"for","valorSesion"),f(h,"class","svelte-1g69ypk"),f(d,"name","valorSesion"),f(d,"id","valorSesion"),f(d,"type","number"),f(d,"step","100"),f(d,"min","0"),f(d,"placeholder","Valor sesión"),f(d,"class","svelte-1g69ypk"),f(a,"id","inputsFormSesionesI"),f(a,"class","svelte-1g69ypk"),f(y,"for","diaSesion"),f(y,"class","svelte-1g69ypk"),f(w,"name","diaSesion"),f(w,"id","diaSesion"),f(w,"type","date"),f(w,"placeholder","Día sesión"),f(w,"class","svelte-1g69ypk"),f(k,"for","fechaPago"),f(k,"class","svelte-1g69ypk"),f(A,"name","fechaPago"),f(A,"id","fechaPago"),f(A,"type","date"),f(A,"placeholder","Fecha pago"),f(A,"class","svelte-1g69ypk"),f(m,"id","inputsFormSesionesD"),f(m,"class","svelte-1g69ypk"),f(x,"class","svelte-1g69ypk"),f(Y,"class","svelte-1g69ypk"),f(G,"class","text-sm svelte-1g69ypk"),f(O,"class","svelte-1g69ypk"),f(C,"id","botonesFormSesiones"),f(C,"class","buttons svelte-1g69ypk"),f(o,"id","form-Sesiones"),f(o,"class","svelte-1g69ypk"),f(r,"class","svelte-1g69ypk"),f(L,"class","svelte-1g69ypk"),f(i,"id","contenedor-form-sesiones"),f(i,"class","svelte-1g69ypk"),f(n,"class","svelte-1g69ypk"),f(e,"class","svelte-1g69ypk")},m(V,he){W(V,e,he),p(e,n),de&&de.m(n,null),p(n,s),p(n,i),p(i,r),p(r,o),p(o,a),p(a,l),p(a,c),fe(c,t[6]),p(a,u),p(a,h),p(a,d),fe(d,t[7]),p(o,g),p(o,m),p(m,y),p(m,w),fe(w,t[8]),p(m,I),p(m,k),p(m,A),fe(A,t[9]),p(o,T),p(o,C),p(C,x),p(C,F),p(C,Y),p(C,N),p(C,G),p(C,ne),p(C,O),p(i,z),p(i,L),yt(ee,L,null),te=!0,Te||(Ee=[B(c,"input",t[23]),B(d,"input",t[24]),B(w,"input",t[25]),B(A,"input",t[26]),B(x,"click",t[27]),B(Y,"click",t[28]),B(G,"click",t[14]),B(O,"click",t[13]),B(r,"submit",rr(t[22]))],Te=!0)},p(V,he){V[0].length>0?de?(de.p(V,he),he[0]&1&&ve(de,1)):(de=ph(V),de.c(),ve(de,1),de.m(n,s)):de&&(Hs(),ke(de,1,1,()=>{de=null}),zs()),he[0]&64&&or(c.value)!==V[6]&&fe(c,V[6]),he[0]&128&&or(d.value)!==V[7]&&fe(d,V[7]),he[0]&256&&fe(w,V[8]),he[0]&512&&fe(A,V[9]);const Ye={};he[0]&4&&(Ye.vistaCalculos=V[2]),he[0]&16&&(Ye.arrayParaLaVista=V[4]),he[0]&32&&(Ye.mesSeleccionado=V[5]),ee.$set(Ye)},i(V){te||(ve(de),ve(ee.$$.fragment,V),te=!0)},o(V){ke(de),ke(ee.$$.fragment,V),te=!1},d(V){V&&H(e),de&&de.d(),vt(ee),Te=!1,Ze(Ee)}}}function LS(t,e,n){let s,i,r,o;ht(t,St,_=>n(21,s=_)),ht(t,qs,_=>n(32,i=_)),ht(t,Ba,_=>n(10,r=_)),ht(t,ja,_=>n(11,o=_));let{sesiones:a}=e,{pacientes:l}=e,{planes:c}=e,{planSeleccionado:u}=e,h=!1,d=!1;const g=()=>n(3,d=!d);let m=[],y=0;const w=new Date;let I=w.getMonth()+1,k=w.getFullYear(),A=I,T,C=0;const x=async _=>{_||(_=I);try{const X=await yS(_);C=0,y=0;let ge=[];return X.forEach(it=>{let J=it.pacienteID;const me=l.find(Is=>Is.id==J);var et=it.valorPago;if(et==null&&(et=0),typeof et=="number")if(me.plan=="particular"){C+=et,et<z&&(y+=z-et);var Rt={diaSesion:it.diaSesion,apellido:me.apellido,nombre:me.nombre,plan:me.plan.plan?me.plan.plan:"particular",valorPago:et,valorSesion:it.valorSesion};ge.push(Rt)}else{const Is=me.plan;var Rt={diaSesion:it.diaSesion,apellido:me.apellido,nombre:me.nombre,plan:me.plan.plan?me.plan.plan:"particular",valorPago:et,valorSesion:it.valorSesion};ge.push(Rt),et<Is.valorCoseguro&&(y+=Is.valorCoseguro-et),C+=Is.valorOs+et}}),[C,ge]}catch(X){return console.error("Error al obtener las sesiones y los pagos:",X),[]}};m=x(A),console.log("arrayParaLaVista y vistaCalculos"),console.log(m,h);const F=_=>{if(console.log(_),rt(St,s=_.detail,s),console.log(a),n(1,T=a.find(ge=>ge.id===s)),console.log("selectedSession",T),n(6,O=T.valorPago),console.log(`planSeleccionado: ${u}`),typeof u.plan>"u"||u.plan=="particular"||!u)n(7,z=T.valorSesion),console.log("particular",z);else{var X=c.find(ge=>ge.plan==u);console.log(X),console.log("OS",z)}n(9,ee=T.fechaPago),n(8,L=T.diaSesion)},Y=async()=>{console.log("Add sesion",T);try{const _=await La(ot(Le,"sesiones"),{valorPago:O,valorSesion:z,diaSesion:L,fechaPago:ee,pacienteID:i});console.log("sesion agregada"),bn({text:"Nueva sesion agregada"}).showToast(),rt(St,s=_.id,s),g()}catch(_){console.error(_)}},N=async()=>{console.log("Add sesion",T),console.log(I,"mes actual");const _=Vs(I).fechaActual.slice(0,10);try{const X=await La(ot(Le,"sesiones"),{valorPago:O,valorSesion:z,diaSesion:_,fechaPago:_,pacienteID:i});console.log(O,z,L,ee,_),console.log("sesion agregada"),bn({text:"Nueva sesion agregada"}).showToast(),rt(St,s=X.id,s),g()}catch(X){console.error(X)}},G=async _=>{console.log("Update sesion",_);try{await nc(Ft(Le,"sesiones",_.id),{valorPago:O,valorSesion:z,fechaPago:ee,diaSesion:L}),bn({text:"sesion actualizada",style:{background:"linear-gradient(to right, #00b09b, #96c93d)"}}).showToast(),g()}catch(X){console.log(X)}},ne=async _=>{console.log("Delete sesion",_);const X=_.pacienteID;try{await Oa(Ft(Le,"sesiones",_.id)),bn({text:"Sesion eliminada",style:{background:"red"}}).showToast(),g()}catch(ge){console.error(ge)}_=a.find(ge=>ge.pacienteID===X&&ge.diaSesion.slice(5,7)===A.toString().padStart(2,"0")),console.log(_||"no hay sesiones para mostrar"),_&&rt(St,s=_.id,s)};let O=5e3,z=5e3,L=new Date().toISOString().slice(0,10),ee=new Date().toISOString().slice(0,10);I.toString().padStart(2,"0"),k.toString();const te=async _=>{n(5,A=_);const X=await x(A);n(4,m=X[1]),m.push({apellido:"ultimo",diaSesion:"ultimo",nombre:"ultimo",plan:"ultimo",valorPago:0,valorSesion:0}),console.log(Array.isArray(X[1])),console.log(X[1]),n(2,h=!0)};function Te(_){Ng.call(this,t,_)}function Ee(){O=or(this.value),n(6,O)}function de(){z=or(this.value),n(7,z)}function V(){L=this.value,n(8,L)}function he(){ee=this.value,n(9,ee)}const Ye=()=>G(T),pn=()=>ne(T),Mn=async _=>te(_.detail);return t.$$set=_=>{"sesiones"in _&&n(0,a=_.sesiones),"pacientes"in _&&n(18,l=_.pacientes),"planes"in _&&n(19,c=_.planes),"planSeleccionado"in _&&n(20,u=_.planSeleccionado)},t.$$.update=()=>{t.$$.dirty[0]&786433&&console.log("luego de las subscripciones a pacientes, planes y sesiones: sesiones>",a,"pacientes>",l,"planes>",c),t.$$.dirty[0]&2097155&&(n(1,T=a.find(_=>_.id===s)),console.log(T||"sin seleccion de sesion"))},x(),[a,T,h,d,m,A,O,z,L,ee,r,o,F,Y,N,G,ne,te,l,c,u,s,Te,Ee,de,V,he,Ye,pn,Mn]}class MS extends It{constructor(e){super(),Et(this,e,LS,OS,gt,{sesiones:0,pacientes:18,planes:19,planSeleccionado:20},null,[-1,-1])}}function US(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y,w,I,k,A,T,C,x,F,Y,N,G,ne,O,z,L,ee,te,Te,Ee,de;return{c(){e=v("div"),n=v("h5"),n.textContent="Iniciar sesión",s=P(),i=v("form"),r=v("label"),r.textContent="Correo electrónico:",o=P(),a=v("input"),l=P(),c=v("label"),c.textContent="Contraseña:",u=P(),h=v("input"),d=P(),g=v("div"),g.innerHTML='<button type="submit">Iniciar sesión</button>',m=P(),y=v("div"),w=ie(t[4]),I=P(),k=v("div"),A=v("h5"),A.textContent="Borrar cuenta",T=P(),C=v("form"),x=v("label"),x.textContent="Correo electrónico:",F=P(),Y=v("input"),N=P(),G=v("label"),G.textContent="Contraseña:",ne=P(),O=v("input"),z=P(),L=v("div"),L.innerHTML='<button type="submit">delete User</button>',ee=P(),te=v("div"),Te=ie(t[4]),f(r,"class","form-label svelte-1pzm83l"),f(r,"for","liemail"),f(a,"class","form-control svelte-1pzm83l"),f(a,"id","liemail"),f(a,"type","email"),a.required=!0,f(c,"class","form-label svelte-1pzm83l"),f(c,"for","lipassword"),f(h,"class","form-control svelte-1pzm83l"),f(h,"id","lipassword"),f(h,"type","password"),h.required=!0,f(g,"class","p-3 m-3"),f(y,"id","mensaje-error"),f(e,"class","p-3 border"),f(x,"for","demail"),f(x,"class","form-label svelte-1pzm83l"),f(Y,"class","form-control custom-input svelte-1pzm83l"),f(Y,"id","demail"),f(Y,"type","email"),Y.required=!0,f(G,"for","dpassword"),f(G,"class","form-label svelte-1pzm83l"),f(O,"class","form-control svelte-1pzm83l"),f(O,"type","password"),O.required=!0,f(L,"class","p-3 m-3"),f(te,"id","mensaje-error"),f(k,"class","p-3 border")},m(V,he){W(V,e,he),p(e,n),p(e,s),p(e,i),p(i,r),p(i,o),p(i,a),fe(a,t[0]),p(i,l),p(i,c),p(i,u),p(i,h),fe(h,t[1]),p(i,d),p(i,g),p(e,m),p(e,y),p(y,w),W(V,I,he),W(V,k,he),p(k,A),p(k,T),p(k,C),p(C,x),p(C,F),p(C,Y),fe(Y,t[2]),p(C,N),p(C,G),p(C,ne),p(C,O),fe(O,t[3]),p(C,z),p(C,L),p(k,ee),p(k,te),p(te,Te),Ee||(de=[B(a,"input",t[9]),B(h,"input",t[10]),B(i,"submit",rr(t[6])),B(Y,"input",t[11]),B(O,"input",t[12]),B(C,"submit",rr(t[8]))],Ee=!0)},p(V,he){he&1&&a.value!==V[0]&&fe(a,V[0]),he&2&&h.value!==V[1]&&fe(h,V[1]),he&16&&be(w,V[4]),he&4&&Y.value!==V[2]&&fe(Y,V[2]),he&8&&O.value!==V[3]&&fe(O,V[3]),he&16&&be(Te,V[4])},d(V){V&&H(e),V&&H(I),V&&H(k),Ee=!1,Ze(de)}}}function FS(t){let e,n,s,i,r;return{c(){e=v("button"),e.textContent="cerrar sesion",n=P(),s=v("p"),s.textContent=`bienvenido ${Xt.currentUser.email}`,Sg(s,"font-size","x-small")},m(o,a){W(o,e,a),W(o,n,a),W(o,s,a),i||(r=B(e,"click",t[7]),i=!0)},p:pe,d(o){o&&H(e),o&&H(n),o&&H(s),i=!1,r()}}}function xS(t){let e;function n(r,o){return r[5]?FS:US}let s=n(t),i=s(t);return{c(){e=v("main"),i.c(),f(e,"class","svelte-1pzm83l")},m(r,o){W(r,e,o),i.m(e,null)},p(r,[o]){s===(s=n(r))&&i?i.p(r,o):(i.d(1),i=s(r),i&&(i.c(),i.m(e,null)))},i:pe,o:pe,d(r){r&&H(e),i.d()}}}function VS(t,e,n){let s;ht(t,Qi,I=>n(5,s=I));const i=hs();let r="",o="",a="",l="",c="";async function u(){try{const I=await ia(Xt,r,o);rt(Qi,s=I.user,s),console.log(I),i("loginSuccess",I.user)}catch(I){console.error("Error al iniciar sesión:",I.message),n(4,c=I.message)}}function h(){rt(Qi,s=null,s),rd(Xt).then(()=>{console.log("Se ha cerrado sesión correctamente.")}).catch(I=>{console.error("Error al cerrar sesión:",I.message)}),console.log(Qi)}async function d(){try{await ia(Xt,a,l),await Xt.currentUser.delete(),console.log("Cuenta eliminada correctamente.")}catch(I){console.error("Error al eliminar la cuenta:",I.message)}}function g(){r=this.value,n(0,r)}function m(){o=this.value,n(1,o)}function y(){a=this.value,n(2,a)}function w(){l=this.value,n(3,l)}return[r,o,a,l,c,s,u,h,d,g,m,y,w]}class BS extends It{constructor(e){super(),Et(this,e,VS,xS,gt,{})}}function jS(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y,w,I,k,A;return l=new BS({}),g=new gS({props:{sesiones:t[1],pacientes:t[2],planes:t[0],planSeleccionado:mh}}),w=new MS({props:{sesiones:t[1],pacientes:t[2],planes:t[0],planSeleccionado:mh}}),{c(){e=v("body"),n=v("nav"),s=v("ul"),i=v("li"),r=v("button"),r.textContent="generar backup firestore",o=P(),a=v("li"),Ct(l.$$.fragment),c=P(),u=v("div"),h=v("h5"),h.textContent="Listados de Pacientes",d=P(),Ct(g.$$.fragment),m=P(),y=v("div"),Ct(w.$$.fragment),f(i,"class","nav-item"),f(a,"class","nav-item"),f(s,"class","nav-bar nav"),f(n,"class","navbar fondo m-0 p-3 svelte-10xpcr4"),f(h,"class","svelte-10xpcr4"),f(u,"class","contenedor-pacientes fondo svelte-10xpcr4"),f(u,"id","contenedorPacientes"),f(y,"class","contenedor-sesiones fondo svelte-10xpcr4"),f(e,"class","svelte-10xpcr4")},m(T,C){W(T,e,C),p(e,n),p(n,s),p(s,i),p(i,r),p(s,o),p(s,a),yt(l,a,null),p(e,c),p(e,u),p(u,h),p(u,d),yt(g,u,null),p(e,m),p(e,y),yt(w,y,null),I=!0,k||(A=B(r,"click",t[3]),k=!0)},p(T,[C]){const x={};C&2&&(x.sesiones=T[1]),C&4&&(x.pacientes=T[2]),C&1&&(x.planes=T[0]),g.$set(x);const F={};C&2&&(F.sesiones=T[1]),C&4&&(F.pacientes=T[2]),C&1&&(F.planes=T[0]),w.$set(F)},i(T){I||(ve(l.$$.fragment,T),ve(g.$$.fragment,T),ve(w.$$.fragment,T),I=!0)},o(T){ke(l.$$.fragment,T),ke(g.$$.fragment,T),ke(w.$$.fragment,T),I=!1},d(T){T&&H(e),vt(l),vt(g),vt(w),k=!1,A()}}}let mh="particular";function qS(t,e,n){let s=[],i=[],r=[],o=[];za(()=>{const l=[],c=ot(Le,"sesiones"),u=ot(Le,"Pacientes"),h=ot(Le,"planes"),d=xs(c,Ho("diaSesion")),g=xs(u,Ho("apellido")),m=xs(h,Ho("plan")),y=Ko(d,k=>{n(1,s=k.docs.map(A=>({id:A.id,...A.data()})))});console.log("desde onMount CRUDSesiones",s),l.push(y);const w=Ko(g,k=>{n(2,i=k.docs.map(A=>({id:A.id,...A.data()})))});l.push(w);const I=Ko(m,k=>{n(0,r=k.docs.map(A=>({id:A.id,...A.data()})))});return l.push(I),()=>{l.forEach(k=>k())}});const a=()=>{const l="sesiones"+Vs().toString()+"BU",c=ot(Le,l);s.forEach(async m=>{const y=Ft(c);try{await zo(y,m),console.log("Documento sesion creado exitosamente")}catch(w){console.error("Error al crear el documento sesion:",w)}});const u="planes"+Vs().toString()+"BU",h=ot(Le,u);r.forEach(async m=>{const y=Ft(h);try{await zo(y,m),console.log("Documento plan creado exitosamente")}catch(w){console.error("Error al crear el documento plan:",w)}});const d="Pacientes"+Vs().toString()+"BU",g=ot(Le,d);i.forEach(async m=>{const y=Ft(g);try{await zo(y,m),console.log("Documento paciente creado exitosamente")}catch(w){console.error("Error al crear el documento paciente:",w)}})};return t.$$.update=()=>{t.$$.dirty&17&&(r.length!=0?(console.log(r),n(4,o=r.map(l=>l.plan)),o.push("particular"),o.sort(),console.log(o)):console.log("no hay planes"))},[r,s,i,a,o]}class $S extends It{constructor(e){super(),Et(this,e,qS,jS,gt,{})}}function HS(t){let e,n,s,i,r,o,a,l,c,u,h,d,g,m,y=t[4]?"Ingresando...":"Ingresar",w,I,k,A=t[5]&&yh(t);return{c(){e=v("div"),n=v("form"),s=v("h1"),s.textContent="Iniciar sesión",i=P(),r=v("label"),r.textContent="Correo electrónico",o=P(),a=v("input"),l=P(),c=v("label"),c.textContent="Contraseña",u=P(),h=v("input"),d=P(),A&&A.c(),g=P(),m=v("button"),w=ie(y),f(s,"class","svelte-1y516rz"),f(r,"for","email"),f(r,"class","svelte-1y516rz"),f(a,"id","email"),f(a,"class","form-control svelte-1y516rz"),f(a,"type","email"),f(a,"autocomplete","username"),a.required=!0,f(c,"for","password"),f(c,"class","svelte-1y516rz"),f(h,"id","password"),f(h,"class","form-control svelte-1y516rz"),f(h,"type","password"),f(h,"autocomplete","current-password"),h.required=!0,f(m,"class","btn btn-success svelte-1y516rz"),f(m,"type","submit"),m.disabled=t[4],f(n,"class","formulario-ingreso svelte-1y516rz"),f(e,"class","ingreso svelte-1y516rz")},m(T,C){W(T,e,C),p(e,n),p(n,s),p(n,i),p(n,r),p(n,o),p(n,a),fe(a,t[1]),p(n,l),p(n,c),p(n,u),p(n,h),fe(h,t[2]),p(n,d),A&&A.m(n,null),p(n,g),p(n,m),p(m,w),I||(k=[B(a,"input",t[8]),B(h,"input",t[9]),B(n,"submit",rr(t[6]))],I=!0)},p(T,C){C&2&&a.value!==T[1]&&fe(a,T[1]),C&4&&h.value!==T[2]&&fe(h,T[2]),T[5]?A?A.p(T,C):(A=yh(T),A.c(),A.m(n,g)):A&&(A.d(1),A=null),C&16&&y!==(y=T[4]?"Ingresando...":"Ingresar")&&be(w,y),C&16&&(m.disabled=T[4])},i:pe,o:pe,d(T){T&&H(e),A&&A.d(),I=!1,Ze(k)}}}function zS(t){let e,n,s,i=t[0].email+"",r,o,a,l,c,u,h,d,g,m=t[5]&&vh(t);return u=new $S({}),{c(){e=v("div"),n=v("header"),s=v("span"),r=ie(i),o=P(),a=v("button"),a.textContent="Cerrar sesión",l=P(),m&&m.c(),c=P(),Ct(u.$$.fragment),f(s,"class","svelte-1y516rz"),f(a,"class","btn btn-outline-secondary svelte-1y516rz"),f(a,"type","button"),f(n,"class","barra-sesion svelte-1y516rz"),f(e,"class","contenedorPadre svelte-1y516rz")},m(y,w){W(y,e,w),p(e,n),p(n,s),p(s,r),p(n,o),p(n,a),p(e,l),m&&m.m(e,null),p(e,c),yt(u,e,null),h=!0,d||(g=B(a,"click",t[7]),d=!0)},p(y,w){(!h||w&1)&&i!==(i=y[0].email+"")&&be(r,i),y[5]?m?m.p(y,w):(m=vh(y),m.c(),m.m(e,c)):m&&(m.d(1),m=null)},i(y){h||(ve(u.$$.fragment,y),h=!0)},o(y){ke(u.$$.fragment,y),h=!1},d(y){y&&H(e),m&&m.d(),vt(u),d=!1,g()}}}function KS(t){let e;return{c(){e=v("div"),e.textContent="Comprobando sesión...",f(e,"class","ingreso svelte-1y516rz"),f(e,"aria-live","polite")},m(n,s){W(n,e,s)},p:pe,i:pe,o:pe,d(n){n&&H(e)}}}function yh(t){let e,n;return{c(){e=v("p"),n=ie(t[5]),f(e,"class","mensaje-error svelte-1y516rz"),f(e,"role","alert")},m(s,i){W(s,e,i),p(e,n)},p(s,i){i&32&&be(n,s[5])},d(s){s&&H(e)}}}function vh(t){let e,n;return{c(){e=v("p"),n=ie(t[5]),f(e,"class","mensaje-error svelte-1y516rz"),f(e,"role","alert")},m(s,i){W(s,e,i),p(e,n)},p(s,i){i&32&&be(n,s[5])},d(s){s&&H(e)}}}function WS(t){let e,n,s,i;const r=[KS,zS,HS],o=[];function a(l,c){return l[3]?0:l[0]?1:2}return n=a(t),s=o[n]=r[n](t),{c(){e=v("main"),s.c(),f(e,"class","svelte-1y516rz")},m(l,c){W(l,e,c),o[n].m(e,null),i=!0},p(l,[c]){let u=n;n=a(l),n===u?o[n].p(l,c):(Hs(),ke(o[u],1,1,()=>{o[u]=null}),zs(),s=o[n],s?s.p(l,c):(s=o[n]=r[n](l),s.c()),ve(s,1),s.m(e,null))},i(l){i||(ve(s),i=!0)},o(l){ke(s),i=!1},d(l){l&&H(e),o[n].d()}}}function GS(t,e,n){let s=null,i="",r="",o=!0,a=!1,l="";za(()=>ev(Xt,m=>{n(0,s=m),n(3,o=!1)},()=>{n(5,l="No se pudo comprobar la sesión. Recarga la página e inténtalo de nuevo."),n(3,o=!1)}));const c=async()=>{n(5,l=""),n(4,a=!0);try{await ia(Xt,i.trim(),r)}catch(g){g.code==="auth/invalid-credential"||g.code==="auth/user-not-found"||g.code==="auth/wrong-password"?n(5,l="El correo o la contraseña no son correctos."):g.code==="auth/too-many-requests"?n(5,l="Demasiados intentos. Espera un momento y vuelve a intentarlo."):n(5,l="No se pudo iniciar sesión. Inténtalo de nuevo.")}finally{n(4,a=!1)}},u=async()=>{n(5,l="");try{await rd(Xt)}catch{n(5,l="No se pudo cerrar la sesión. Inténtalo de nuevo.")}};function h(){i=this.value,n(1,i)}function d(){r=this.value,n(2,r)}return[s,i,r,o,a,l,c,u,h,d]}class QS extends It{constructor(e){super(),Et(this,e,GS,WS,gt,{})}}new QS({target:document.getElementById("app")});

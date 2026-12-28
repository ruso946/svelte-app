(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();function re(){}function Nh(t){return t()}function Tc(){return Object.create(null)}function yt(t){t.forEach(Nh)}function Rh(t){return typeof t=="function"}function Ct(t,e){return t!=t?e==e:t!==e||t&&typeof t=="object"||typeof t=="function"}function Lm(t){return Object.keys(t).length===0}function Mm(t,...e){if(t==null)return re;const n=t.subscribe(...e);return n.unsubscribe?()=>n.unsubscribe():n}function an(t,e,n){t.$$.on_destroy.push(Mm(e,n))}function en(t,e,n){return t.set(n),e}function y(t,e){t.appendChild(e)}function O(t,e,n){t.insertBefore(e,n||null)}function R(t){t.parentNode&&t.parentNode.removeChild(t)}function ci(t,e){for(let n=0;n<t.length;n+=1)t[n]&&t[n].d(e)}function _(t){return document.createElement(t)}function H(t){return document.createTextNode(t)}function L(){return H(" ")}function Br(){return H("")}function te(t,e,n,s){return t.addEventListener(e,n,s),()=>t.removeEventListener(e,n,s)}function Oh(t){return function(e){return e.preventDefault(),t.call(this,e)}}function p(t,e,n){n==null?t.removeAttribute(e):t.getAttribute(e)!==n&&t.setAttribute(e,n)}function Lh(t){let e;return{p(...n){e=n,e.forEach(s=>t.push(s))},r(){e.forEach(n=>t.splice(t.indexOf(n),1))}}}function hr(t){return t===""?null:+t}function Um(t){return Array.from(t.childNodes)}function he(t,e){e=""+e,t.wholeText!==e&&(t.data=e)}function Ce(t,e){t.value=e??""}function dr(t,e){for(let n=0;n<t.options.length;n+=1){const s=t.options[n];if(s.__value===e){s.selected=!0;return}}t.selectedIndex=-1}function Fm(t){for(const e of t.options)if(!e.disabled)return e}function Mh(t){const e=t.querySelector(":checked")||Fm(t);return e&&e.__value}function Hi(t,e,n){t.classList[n?"add":"remove"](e)}function Vm(t,e,{bubbles:n=!1,cancelable:s=!1}={}){const i=document.createEvent("CustomEvent");return i.initCustomEvent(t,n,s,e),i}let zs;function Os(t){zs=t}function Uh(){if(!zs)throw new Error("Function called outside component initialization");return zs}function Fh(t){Uh().$$.on_mount.push(t)}function ui(){const t=Uh();return(e,n,{cancelable:s=!1}={})=>{const i=t.$$.callbacks[e];if(i){const r=Vm(e,n,{cancelable:s});return i.slice().forEach(o=>{o.call(t,r)}),!r.defaultPrevented}return!0}}function xm(t,e){const n=t.$$.callbacks[e.type];n&&n.slice().forEach(s=>s.call(this,e))}const Gn=[],fr=[];let Zn=[];const aa=[],Bm=Promise.resolve();let la=!1;function jm(){la||(la=!0,Bm.then(xh))}function Hs(t){Zn.push(t)}function Vh(t){aa.push(t)}const Ro=new Set;let $n=0;function xh(){if($n!==0)return;const t=zs;do{try{for(;$n<Gn.length;){const e=Gn[$n];$n++,Os(e),qm(e.$$)}}catch(e){throw Gn.length=0,$n=0,e}for(Os(null),Gn.length=0,$n=0;fr.length;)fr.pop()();for(let e=0;e<Zn.length;e+=1){const n=Zn[e];Ro.has(n)||(Ro.add(n),n())}Zn.length=0}while(Gn.length);for(;aa.length;)aa.pop()();la=!1,Ro.clear(),Os(t)}function qm(t){if(t.fragment!==null){t.update(),yt(t.before_update);const e=t.dirty;t.dirty=[-1],t.fragment&&t.fragment.p(t.ctx,e),t.after_update.forEach(Hs)}}function zm(t){const e=[],n=[];Zn.forEach(s=>t.indexOf(s)===-1?e.push(s):n.push(s)),n.forEach(s=>s()),Zn=e}const er=new Set;let kn;function Ya(){kn={r:0,c:[],p:kn}}function Xa(){kn.r||yt(kn.c),kn=kn.p}function Be(t,e){t&&t.i&&(er.delete(t),t.i(e))}function nt(t,e,n,s){if(t&&t.o){if(er.has(t))return;er.add(t),kn.c.push(()=>{er.delete(t),s&&(n&&t.d(1),s())}),t.o(e)}else s&&s()}function Bh(t,e,n){const s=t.$$.props[e];s!==void 0&&(t.$$.bound[s]=n,n(t.$$.ctx[s]))}function Wt(t){t&&t.c()}function Pt(t,e,n,s){const{fragment:i,after_update:r}=t.$$;i&&i.m(e,n),s||Hs(()=>{const o=t.$$.on_mount.map(Nh).filter(Rh);t.$$.on_destroy?t.$$.on_destroy.push(...o):yt(o),t.$$.on_mount=[]}),r.forEach(Hs)}function Dt(t,e){const n=t.$$;n.fragment!==null&&(zm(n.after_update),yt(n.on_destroy),n.fragment&&n.fragment.d(e),n.on_destroy=n.fragment=null,n.ctx=[])}function Hm(t,e){t.$$.dirty[0]===-1&&(Gn.push(t),jm(),t.$$.dirty.fill(0)),t.$$.dirty[e/31|0]|=1<<e%31}function xt(t,e,n,s,i,r,o,a=[-1]){const l=zs;Os(t);const c=t.$$={fragment:null,ctx:[],props:r,update:re,not_equal:i,bound:Tc(),on_mount:[],on_destroy:[],on_disconnect:[],before_update:[],after_update:[],context:new Map(e.context||(l?l.$$.context:[])),callbacks:Tc(),dirty:a,skip_bound:!1,root:e.target||l.$$.root};o&&o(c.root);let u=!1;if(c.ctx=n?n(t,e.props||{},(h,d,...m)=>{const g=m.length?m[0]:d;return c.ctx&&i(c.ctx[h],c.ctx[h]=g)&&(!c.skip_bound&&c.bound[h]&&c.bound[h](g),u&&Hm(t,h)),d}):[],c.update(),u=!0,yt(c.before_update),c.fragment=s?s(c.ctx):!1,e.target){if(e.hydrate){const h=Um(e.target);c.fragment&&c.fragment.l(h),h.forEach(R)}else c.fragment&&c.fragment.c();e.intro&&Be(t.$$.fragment),Pt(t,e.target,e.anchor,e.customElement),xh()}Os(l)}class Bt{$destroy(){Dt(this,1),this.$destroy=re}$on(e,n){if(!Rh(n))return re;const s=this.$$.callbacks[e]||(this.$$.callbacks[e]=[]);return s.push(n),()=>{const i=s.indexOf(n);i!==-1&&s.splice(i,1)}}$set(e){this.$$set&&!Lm(e)&&(this.$$.skip_bound=!0,this.$$set(e),this.$$.skip_bound=!1)}}/**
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
 */const jh=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Km=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},qh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,m=c&63;l||(m=64,o||(d=64)),s.push(n[u],n[h],n[d],n[m])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(jh(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Km(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new $m;const d=r<<2|a>>4;if(s.push(d),c!==64){const m=a<<4&240|c>>2;if(s.push(m),h!==64){const g=c<<6&192|h;s.push(g)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class $m extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Wm=function(t){const e=jh(t);return qh.encodeByteArray(e,!0)},pr=function(t){return Wm(t).replace(/\./g,"")},zh=function(t){try{return qh.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Gm(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Qm=()=>Gm().__FIREBASE_DEFAULTS__,Ym=()=>{if(typeof process>"u"||typeof process.env>"u")return;const t={}.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Xm=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&zh(t[1]);return e&&JSON.parse(e)},Ja=()=>{try{return Qm()||Ym()||Xm()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Hh=t=>{var e,n;return(n=(e=Ja())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Kh=t=>{const e=Hh(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Jm=()=>{var t;return(t=Ja())===null||t===void 0?void 0:t.config},$h=t=>{var e;return(e=Ja())===null||e===void 0?void 0:e[`_${t}`]};/**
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
 */class Zm{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function Wh(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t),a="";return[pr(JSON.stringify(n)),pr(JSON.stringify(o)),a].join(".")}/**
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
 */function Xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function eg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Xe())}function tg(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function ng(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function sg(){const t=Xe();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function ig(){try{return typeof indexedDB=="object"}catch{return!1}}function rg(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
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
 */const og="FirebaseError";class jt extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=og,Object.setPrototypeOf(this,jt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,hi.prototype.create)}}class hi{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?ag(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new jt(i,a,s)}}function ag(t,e){return t.replace(lg,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const lg=/\{\$([^}]+)}/g;function cg(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function mr(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(Sc(r)&&Sc(o)){if(!mr(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Sc(t){return t!==null&&typeof t=="object"}/**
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
 */function di(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Cs(t){const e={};return t.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function As(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function ug(t,e){const n=new hg(t,e);return n.subscribe.bind(n)}class hg{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");dg(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Oo),i.error===void 0&&(i.error=Oo),i.complete===void 0&&(i.complete=Oo);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function dg(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Oo(){}/**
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
 */function be(t){return t&&t._delegate?t._delegate:t}class fn{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Sn="[DEFAULT]";/**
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
 */class fg{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Zm;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(mg(e))try{this.getOrInitializeService({instanceIdentifier:Sn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Sn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Sn){return this.instances.has(e)}getOptions(e=Sn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const o=this.instances.get(i);return o&&e(o,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:pg(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Sn){return this.component?this.component.multipleInstances?e:Sn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function pg(t){return t===Sn?void 0:t}function mg(t){return t.instantiationMode==="EAGER"}/**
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
 */class gg{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new fg(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var oe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(oe||(oe={}));const yg={debug:oe.DEBUG,verbose:oe.VERBOSE,info:oe.INFO,warn:oe.WARN,error:oe.ERROR,silent:oe.SILENT},vg=oe.INFO,wg={[oe.DEBUG]:"log",[oe.VERBOSE]:"log",[oe.INFO]:"info",[oe.WARN]:"warn",[oe.ERROR]:"error"},bg=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=wg[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Za{constructor(e){this.name=e,this._logLevel=vg,this._logHandler=bg,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in oe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?yg[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,oe.DEBUG,...e),this._logHandler(this,oe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,oe.VERBOSE,...e),this._logHandler(this,oe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,oe.INFO,...e),this._logHandler(this,oe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,oe.WARN,...e),this._logHandler(this,oe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,oe.ERROR,...e),this._logHandler(this,oe.ERROR,...e)}}const _g=(t,e)=>e.some(n=>t instanceof n);let kc,Cc;function Eg(){return kc||(kc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ig(){return Cc||(Cc=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Gh=new WeakMap,ca=new WeakMap,Qh=new WeakMap,Lo=new WeakMap,el=new WeakMap;function Tg(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(cn(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Gh.set(n,t)}).catch(()=>{}),el.set(e,t),e}function Sg(t){if(ca.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});ca.set(t,e)}let ua={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return ca.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Qh.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return cn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function kg(t){ua=t(ua)}function Cg(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Mo(this),e,...n);return Qh.set(s,e.sort?e.sort():[e]),cn(s)}:Ig().includes(t)?function(...e){return t.apply(Mo(this),e),cn(Gh.get(this))}:function(...e){return cn(t.apply(Mo(this),e))}}function Ag(t){return typeof t=="function"?Cg(t):(t instanceof IDBTransaction&&Sg(t),_g(t,Eg())?new Proxy(t,ua):t)}function cn(t){if(t instanceof IDBRequest)return Tg(t);if(Lo.has(t))return Lo.get(t);const e=Ag(t);return e!==t&&(Lo.set(t,e),el.set(e,t)),e}const Mo=t=>el.get(t);function Pg(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=cn(o);return s&&o.addEventListener("upgradeneeded",l=>{s(cn(o.result),l.oldVersion,l.newVersion,cn(o.transaction))}),n&&o.addEventListener("blocked",()=>n()),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",()=>i())}).catch(()=>{}),a}const Dg=["get","getKey","getAll","getAllKeys","count"],Ng=["put","add","delete","clear"],Uo=new Map;function Ac(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Uo.get(e))return Uo.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Ng.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Dg.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Uo.set(e,r),r}kg(t=>({...t,get:(e,n,s)=>Ac(e,n)||t.get(e,n,s),has:(e,n)=>!!Ac(e,n)||t.has(e,n)}));/**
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
 */class Rg{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Og(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Og(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const ha="@firebase/app",Pc="0.9.4";/**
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
 */const On=new Za("@firebase/app"),Lg="@firebase/app-compat",Mg="@firebase/analytics-compat",Ug="@firebase/analytics",Fg="@firebase/app-check-compat",Vg="@firebase/app-check",xg="@firebase/auth",Bg="@firebase/auth-compat",jg="@firebase/database",qg="@firebase/database-compat",zg="@firebase/functions",Hg="@firebase/functions-compat",Kg="@firebase/installations",$g="@firebase/installations-compat",Wg="@firebase/messaging",Gg="@firebase/messaging-compat",Qg="@firebase/performance",Yg="@firebase/performance-compat",Xg="@firebase/remote-config",Jg="@firebase/remote-config-compat",Zg="@firebase/storage",ey="@firebase/storage-compat",ty="@firebase/firestore",ny="@firebase/firestore-compat",sy="firebase",iy="9.17.2";/**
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
 */const da="[DEFAULT]",ry={[ha]:"fire-core",[Lg]:"fire-core-compat",[Ug]:"fire-analytics",[Mg]:"fire-analytics-compat",[Vg]:"fire-app-check",[Fg]:"fire-app-check-compat",[xg]:"fire-auth",[Bg]:"fire-auth-compat",[jg]:"fire-rtdb",[qg]:"fire-rtdb-compat",[zg]:"fire-fn",[Hg]:"fire-fn-compat",[Kg]:"fire-iid",[$g]:"fire-iid-compat",[Wg]:"fire-fcm",[Gg]:"fire-fcm-compat",[Qg]:"fire-perf",[Yg]:"fire-perf-compat",[Xg]:"fire-rc",[Jg]:"fire-rc-compat",[Zg]:"fire-gcs",[ey]:"fire-gcs-compat",[ty]:"fire-fst",[ny]:"fire-fst-compat","fire-js":"fire-js",[sy]:"fire-js-all"};/**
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
 */const gr=new Map,fa=new Map;function oy(t,e){try{t.container.addComponent(e)}catch(n){On.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ln(t){const e=t.name;if(fa.has(e))return On.debug(`There were multiple attempts to register component ${e}.`),!1;fa.set(e,t);for(const n of gr.values())oy(n,t);return!0}function jr(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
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
 */const ay={["no-app"]:"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()",["bad-app-name"]:"Illegal App name: '{$appName}",["duplicate-app"]:"Firebase App named '{$appName}' already exists with different options or config",["app-deleted"]:"Firebase App named '{$appName}' already deleted",["no-options"]:"Need to provide options, when not being deployed to hosting via source.",["invalid-app-argument"]:"firebase.{$appName}() takes either no argument or a Firebase App instance.",["invalid-log-argument"]:"First argument to `onLog` must be null or a function.",["idb-open"]:"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",["idb-get"]:"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",["idb-set"]:"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",["idb-delete"]:"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},un=new hi("app","Firebase",ay);/**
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
 */class ly{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new fn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw un.create("app-deleted",{appName:this._name})}}/**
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
 */const gs=iy;function Yh(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:da,automaticDataCollectionEnabled:!1},e),i=s.name;if(typeof i!="string"||!i)throw un.create("bad-app-name",{appName:String(i)});if(n||(n=Jm()),!n)throw un.create("no-options");const r=gr.get(i);if(r){if(mr(n,r.options)&&mr(s,r.config))return r;throw un.create("duplicate-app",{appName:i})}const o=new gg(i);for(const l of fa.values())o.addComponent(l);const a=new ly(n,s,o);return gr.set(i,a),a}function tl(t=da){const e=gr.get(t);if(!e&&t===da)return Yh();if(!e)throw un.create("no-app",{appName:t});return e}function Nt(t,e,n){var s;let i=(s=ry[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${i}" with version "${e}":`];r&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),On.warn(a.join(" "));return}Ln(new fn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const cy="firebase-heartbeat-database",uy=1,Ks="firebase-heartbeat-store";let Fo=null;function Xh(){return Fo||(Fo=Pg(cy,uy,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Ks)}}}).catch(t=>{throw un.create("idb-open",{originalErrorMessage:t.message})})),Fo}async function hy(t){try{return(await Xh()).transaction(Ks).objectStore(Ks).get(Jh(t))}catch(e){if(e instanceof jt)On.warn(e.message);else{const n=un.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});On.warn(n.message)}}}async function Dc(t,e){try{const s=(await Xh()).transaction(Ks,"readwrite");return await s.objectStore(Ks).put(e,Jh(t)),s.done}catch(n){if(n instanceof jt)On.warn(n.message);else{const s=un.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});On.warn(s.message)}}}function Jh(t){return`${t.name}!${t.options.appId}`}/**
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
 */const dy=1024,fy=30*24*60*60*1e3;class py{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new gy(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Nc();if(this._heartbeatsCache===null&&(this._heartbeatsCache=await this._heartbeatsCachePromise),!(this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(i=>i.date===s)))return this._heartbeatsCache.heartbeats.push({date:s,agent:n}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(i=>{const r=new Date(i.date).valueOf();return Date.now()-r<=fy}),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache===null||this._heartbeatsCache.heartbeats.length===0)return"";const e=Nc(),{heartbeatsToSend:n,unsentEntries:s}=my(this._heartbeatsCache.heartbeats),i=pr(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}}function Nc(){return new Date().toISOString().substring(0,10)}function my(t,e=dy){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Rc(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Rc(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class gy{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ig()?rg().then(()=>!0).catch(()=>!1):!1}async read(){return await this._canUseIndexedDBPromise?await hy(this.app)||{heartbeats:[]}:{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Dc(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Dc(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Rc(t){return pr(JSON.stringify({version:2,heartbeats:t})).length}/**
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
 */function yy(t){Ln(new fn("platform-logger",e=>new Rg(e),"PRIVATE")),Ln(new fn("heartbeat",e=>new py(e),"PRIVATE")),Nt(ha,Pc,t),Nt(ha,Pc,"esm2017"),Nt("fire-js","")}yy("");function nl(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(t);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(t,s[i])&&(n[s[i]]=t[s[i]]);return n}function Zh(){return{["dependent-sdk-initialized-before-auth"]:"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const vy=Zh,ed=new hi("auth","Firebase",Zh());/**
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
 */const Oc=new Za("@firebase/auth");function tr(t,...e){Oc.logLevel<=oe.ERROR&&Oc.error(`Auth (${gs}): ${t}`,...e)}/**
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
 */function Tt(t,...e){throw sl(t,...e)}function Rt(t,...e){return sl(t,...e)}function wy(t,e,n){const s=Object.assign(Object.assign({},vy()),{[e]:n});return new hi("auth","Firebase",s).create(e,{appName:t.name})}function sl(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return ed.create(t,...e)}function q(t,e,...n){if(!t)throw sl(e,...n)}function Ht(t){const e="INTERNAL ASSERTION FAILED: "+t;throw tr(e),new Error(e)}function Qt(t,e){t||Ht(e)}/**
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
 */const Lc=new Map;function Kt(t){Qt(t instanceof Function,"Expected a class definition");let e=Lc.get(t);return e?(Qt(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Lc.set(t,e),e)}/**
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
 */function by(t,e){const n=jr(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(mr(r,e??{}))return i;Tt(i,"already-initialized")}return n.initialize({options:e})}function _y(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(Kt);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}/**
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
 */function pa(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function Ey(){return Mc()==="http:"||Mc()==="https:"}function Mc(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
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
 */function Iy(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Ey()||tg()||"connection"in navigator)?navigator.onLine:!0}function Ty(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class fi{constructor(e,n){this.shortDelay=e,this.longDelay=n,Qt(n>e,"Short delay should be less than long delay!"),this.isMobile=eg()||ng()}get(){return Iy()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function il(t,e){Qt(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class td{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;Ht("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;Ht("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;Ht("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Sy={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"internal-error",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error"};/**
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
 */const ky=new fi(3e4,6e4);function qr(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function pi(t,e,n,s,i={}){return nd(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=di(Object.assign({key:t.config.apiKey},o)).slice(1),l=await t._getAdditionalHeaders();return l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode),td.fetch()(sd(t,t.config.apiHost,n,a),Object.assign({method:e,headers:l,referrerPolicy:"no-referrer"},r))})}async function nd(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},Sy),e);try{const i=new Cy(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Ki(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ki(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Ki(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw Ki(t,"user-disabled",o);const u=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw wy(t,u,c);Tt(t,u)}}catch(i){if(i instanceof jt)throw i;Tt(t,"internal-error",{message:String(i)})}}async function zr(t,e,n,s,i={}){const r=await pi(t,e,n,s,i);return"mfaPendingCredential"in r&&Tt(t,"multi-factor-auth-required",{_serverResponse:r}),r}function sd(t,e,n,s){const i=`${e}${n}?${s}`;return t.config.emulator?il(t.config,i):`${t.config.apiScheme}://${i}`}class Cy{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Rt(this.auth,"network-request-failed")),ky.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Ki(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Rt(t,e,s);return i.customData._tokenResponse=n,i}/**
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
 */async function Ay(t,e){return pi(t,"POST","/v1/accounts:delete",e)}async function Py(t,e){return pi(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ls(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Dy(t,e=!1){const n=be(t),s=await n.getIdToken(e),i=rl(s);q(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Ls(Vo(i.auth_time)),issuedAtTime:Ls(Vo(i.iat)),expirationTime:Ls(Vo(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Vo(t){return Number(t)*1e3}function rl(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return tr("JWT malformed, contained fewer than 3 sections"),null;try{const i=zh(n);return i?JSON.parse(i):(tr("Failed to decode base64 JWT payload"),null)}catch(i){return tr("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Ny(t){const e=rl(t);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function $s(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof jt&&Ry(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Ry({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class Oy{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class id{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ls(this.lastLoginAt),this.creationTime=Ls(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function yr(t){var e;const n=t.auth,s=await t.getIdToken(),i=await $s(t,Py(n,{idToken:s}));q(i==null?void 0:i.users.length,n,"internal-error");const r=i.users[0];t._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?Uy(r.providerUserInfo):[],a=My(t.providerData,o),l=t.isAnonymous,c=!(t.email&&r.passwordHash)&&!(a!=null&&a.length),u=l?c:!1,h={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new id(r.createdAt,r.lastLoginAt),isAnonymous:u};Object.assign(t,h)}async function Ly(t){const e=be(t);await yr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function My(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Uy(t){return t.map(e=>{var{providerId:n}=e,s=nl(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function Fy(t,e){const n=await nd(t,{},async()=>{const s=di({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=sd(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",td.fetch()(o,{method:"POST",headers:a,body:s})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}/**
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
 */class Ws{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ny(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}async getToken(e,n=!1){return q(!this.accessToken||this.refreshToken,e,"user-token-expired"),!n&&this.accessToken&&!this.isExpired?this.accessToken:this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Fy(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Ws;return s&&(q(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(q(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(q(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ws,this.toJSON())}_performRefresh(){return Ht("not implemented")}}/**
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
 */function tn(t,e){q(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Dn{constructor(e){var{uid:n,auth:s,stsTokenManager:i}=e,r=nl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Oy(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new id(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await $s(this,this.stsTokenManager.getToken(this.auth,e));return q(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Dy(this,e)}reload(){return Ly(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){return new Dn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}))}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await yr(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){const e=await this.getIdToken();return await $s(this,Ay(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,i,r,o,a,l,c,u;const h=(s=n.displayName)!==null&&s!==void 0?s:void 0,d=(i=n.email)!==null&&i!==void 0?i:void 0,m=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,g=(o=n.photoURL)!==null&&o!==void 0?o:void 0,f=(a=n.tenantId)!==null&&a!==void 0?a:void 0,v=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,C=(c=n.createdAt)!==null&&c!==void 0?c:void 0,S=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:E,emailVerified:w,isAnonymous:A,providerData:U,stsTokenManager:V}=n;q(E&&V,e,"internal-error");const W=Ws.fromJSON(this.name,V);q(typeof E=="string",e,"internal-error"),tn(h,e.name),tn(d,e.name),q(typeof w=="boolean",e,"internal-error"),q(typeof A=="boolean",e,"internal-error"),tn(m,e.name),tn(g,e.name),tn(f,e.name),tn(v,e.name),tn(C,e.name),tn(S,e.name);const G=new Dn({uid:E,auth:e,email:d,emailVerified:w,displayName:h,isAnonymous:A,photoURL:g,phoneNumber:m,tenantId:f,stsTokenManager:W,createdAt:C,lastLoginAt:S});return U&&Array.isArray(U)&&(G.providerData=U.map(Z=>Object.assign({},Z))),v&&(G._redirectEventId=v),G}static async _fromIdTokenResponse(e,n,s=!1){const i=new Ws;i.updateFromServerResponse(n);const r=new Dn({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await yr(r),r}}/**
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
 */class rd{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}rd.type="NONE";const Uc=rd;/**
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
 */function nr(t,e,n){return`firebase:${t}:${e}:${n}`}class es{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=nr(this.userKey,i.apiKey,r),this.fullPersistenceKey=nr("persistence",i.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Dn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new es(Kt(Uc),e,s);const i=(await Promise.all(n.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c);let r=i[0]||Kt(Uc);const o=nr(s,e.config.apiKey,e.name);let a=null;for(const c of n)try{const u=await c._get(o);if(u){const h=Dn._fromJSON(e,u);c!==r&&(a=h),r=c;break}}catch{}const l=i.filter(c=>c._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new es(r,e,s):(r=l[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async c=>{if(c!==r)try{await c._remove(o)}catch{}})),new es(r,e,s))}}/**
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
 */function Fc(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ld(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(od(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ud(e))return"Blackberry";if(hd(e))return"Webos";if(ol(e))return"Safari";if((e.includes("chrome/")||ad(e))&&!e.includes("edge/"))return"Chrome";if(cd(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function od(t=Xe()){return/firefox\//i.test(t)}function ol(t=Xe()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ad(t=Xe()){return/crios\//i.test(t)}function ld(t=Xe()){return/iemobile/i.test(t)}function cd(t=Xe()){return/android/i.test(t)}function ud(t=Xe()){return/blackberry/i.test(t)}function hd(t=Xe()){return/webos/i.test(t)}function Hr(t=Xe()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Vy(t=Xe()){var e;return Hr(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function xy(){return sg()&&document.documentMode===10}function dd(t=Xe()){return Hr(t)||cd(t)||hd(t)||ud(t)||/windows phone/i.test(t)||ld(t)}function By(){try{return!!(window&&window!==window.top)}catch{return!1}}/**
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
 */function fd(t,e=[]){let n;switch(t){case"Browser":n=Fc(Xe());break;case"Worker":n=`${Fc(Xe())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${gs}/${s}`}/**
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
 */class jy{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */class qy{constructor(e,n,s){this.app=e,this.heartbeatServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Vc(this),this.idTokenSubscription=new Vc(this),this.beforeStateQueue=new jy(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=ed,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Kt(n)),this._initializationPromise=this.queue(async()=>{var s,i;if(!this._deleted&&(this.persistenceManager=await es.create(this,e),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUser(e){var n;const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=i==null?void 0:i._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(i=l.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await yr(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Ty()}async _delete(){this._deleted=!0}async updateCurrentUser(e){const n=e?be(e):null;return n&&q(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0)}setPersistence(e){return this.queue(async()=>{await this.assertedPersistence.setPersistence(Kt(e))})}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new hi("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Kt(e)||this._popupRedirectResolver;q(n,this,"argument-error"),this.redirectPersistenceManager=await es.create(this,[Kt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n),o=this._isInitialized?Promise.resolve():this._initializationPromise;return q(o,this,"internal-error"),o.then(()=>r(this.currentUser)),typeof n=="function"?e.addObserver(n,s,i):e.addObserver(n)}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=fd(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={["X-Client-Version"]:this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());return s&&(n["X-Firebase-Client"]=s),n}}function Kr(t){return be(t)}class Vc{constructor(e){this.auth=e,this.observer=null,this.addObserver=ug(n=>this.observer=n)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function zy(t,e,n){const s=Kr(t);q(s._canInitEmulator,s,"emulator-config-failed"),q(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!!(n!=null&&n.disableWarnings),r=pd(e),{host:o,port:a}=Hy(e),l=a===null?"":`:${a}`;s.config.emulator={url:`${r}//${o}${l}/`},s.settings.appVerificationDisabledForTesting=!0,s.emulatorConfig=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||Ky()}function pd(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Hy(t){const e=pd(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:xc(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:xc(o)}}}function xc(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Ky(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class al{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Ht("not implemented")}_getIdTokenResponse(e){return Ht("not implemented")}_linkToIdToken(e,n){return Ht("not implemented")}_getReauthenticationResolver(e){return Ht("not implemented")}}async function $y(t,e){return pi(t,"POST","/v1/accounts:update",e)}/**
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
 */async function Wy(t,e){return zr(t,"POST","/v1/accounts:signInWithPassword",qr(t,e))}/**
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
 */async function Gy(t,e){return zr(t,"POST","/v1/accounts:signInWithEmailLink",qr(t,e))}async function Qy(t,e){return zr(t,"POST","/v1/accounts:signInWithEmailLink",qr(t,e))}/**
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
 */class Gs extends al{constructor(e,n,s,i=null){super("password",s),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new Gs(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new Gs(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":return Wy(e,{returnSecureToken:!0,email:this._email,password:this._password});case"emailLink":return Gy(e,{email:this._email,oobCode:this._password});default:Tt(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":return $y(e,{idToken:n,returnSecureToken:!0,email:this._email,password:this._password});case"emailLink":return Qy(e,{idToken:n,email:this._email,oobCode:this._password});default:Tt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function ts(t,e){return zr(t,"POST","/v1/accounts:signInWithIdp",qr(t,e))}/**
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
 */const Yy="http://localhost";class Mn extends al{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Mn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Tt("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=n,r=nl(n,["providerId","signInMethod"]);if(!s||!i)return null;const o=new Mn(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ts(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,ts(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ts(e,n)}buildRequest(){const e={requestUri:Yy,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=di(n)}return e}}/**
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
 */function Xy(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Jy(t){const e=Cs(As(t)).link,n=e?Cs(As(e)).deep_link_id:null,s=Cs(As(t)).deep_link_id;return(s?Cs(As(s)).link:null)||s||n||e||t}class ll{constructor(e){var n,s,i,r,o,a;const l=Cs(As(e)),c=(n=l.apiKey)!==null&&n!==void 0?n:null,u=(s=l.oobCode)!==null&&s!==void 0?s:null,h=Xy((i=l.mode)!==null&&i!==void 0?i:null);q(c&&u&&h,"argument-error"),this.apiKey=c,this.operation=h,this.code=u,this.continueUrl=(r=l.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(a=l.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=Jy(e);try{return new ll(n)}catch{return null}}}/**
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
 */class ys{constructor(){this.providerId=ys.PROVIDER_ID}static credential(e,n){return Gs._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=ll.parseLink(n);return q(s,"argument-error"),Gs._fromEmailAndCode(e,s.code,s.tenantId)}}ys.PROVIDER_ID="password";ys.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ys.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class md{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class mi extends md{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class nn extends mi{constructor(){super("facebook.com")}static credential(e){return Mn._fromParams({providerId:nn.PROVIDER_ID,signInMethod:nn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return nn.credentialFromTaggedObject(e)}static credentialFromError(e){return nn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return nn.credential(e.oauthAccessToken)}catch{return null}}}nn.FACEBOOK_SIGN_IN_METHOD="facebook.com";nn.PROVIDER_ID="facebook.com";/**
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
 */class sn extends mi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Mn._fromParams({providerId:sn.PROVIDER_ID,signInMethod:sn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return sn.credentialFromTaggedObject(e)}static credentialFromError(e){return sn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return sn.credential(n,s)}catch{return null}}}sn.GOOGLE_SIGN_IN_METHOD="google.com";sn.PROVIDER_ID="google.com";/**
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
 */class rn extends mi{constructor(){super("github.com")}static credential(e){return Mn._fromParams({providerId:rn.PROVIDER_ID,signInMethod:rn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return rn.credentialFromTaggedObject(e)}static credentialFromError(e){return rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return rn.credential(e.oauthAccessToken)}catch{return null}}}rn.GITHUB_SIGN_IN_METHOD="github.com";rn.PROVIDER_ID="github.com";/**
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
 */class on extends mi{constructor(){super("twitter.com")}static credential(e,n){return Mn._fromParams({providerId:on.PROVIDER_ID,signInMethod:on.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return on.credentialFromTaggedObject(e)}static credentialFromError(e){return on.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return on.credential(n,s)}catch{return null}}}on.TWITTER_SIGN_IN_METHOD="twitter.com";on.PROVIDER_ID="twitter.com";/**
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
 */class os{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await Dn._fromIdTokenResponse(e,s,i),o=Bc(s);return new os({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=Bc(s);return new os({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function Bc(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class vr extends jt{constructor(e,n,s,i){var r;super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,vr.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new vr(e,n,s,i)}}function gd(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?vr._fromErrorAndOperation(t,r,e,s):r})}async function Zy(t,e,n=!1){const s=await $s(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return os._forOperation(t,"link",s)}/**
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
 */async function ev(t,e,n=!1){const{auth:s}=t,i="reauthenticate";try{const r=await $s(t,gd(s,i,e,t),n);q(r.idToken,s,"internal-error");const o=rl(r.idToken);q(o,s,"internal-error");const{sub:a}=o;return q(t.uid===a,s,"user-mismatch"),os._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&Tt(s,"user-mismatch"),r}}/**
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
 */async function yd(t,e,n=!1){const s="signIn",i=await gd(t,s,e),r=await os._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}async function tv(t,e){return yd(Kr(t),e)}function nv(t,e,n){return tv(be(t),ys.credential(e,n))}function sv(t,e,n,s){return be(t).onIdTokenChanged(e,n,s)}function iv(t,e,n){return be(t).beforeAuthStateChanged(e,n)}function rv(t,e,n,s){return be(t).onAuthStateChanged(e,n,s)}function ov(t){return be(t).signOut()}const wr="__sak";/**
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
 */class vd{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(wr,"1"),this.storage.removeItem(wr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */function av(){const t=Xe();return ol(t)||Hr(t)}const lv=1e3,cv=10;class wd extends vd{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=av()&&By(),this.fallbackToPolling=dd(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;if(n?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){const o=this.storage.getItem(s);if(e.newValue!==o)e.newValue!==null?this.storage.setItem(s,e.newValue):this.storage.removeItem(s);else if(this.localCache[s]===e.newValue&&!n)return}const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);xy()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,cv):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},lv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}wd.type="LOCAL";const uv=wd;/**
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
 */class bd extends vd{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}bd.type="SESSION";const _d=bd;/**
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
 */function hv(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class $r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new $r(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await hv(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}$r.receivers=[];/**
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
 */function cl(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class dv{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=cl("",20);i.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const d=h;if(d.data.eventId===c)switch(d.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(d.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Ot(){return window}function fv(t){Ot().location.href=t}/**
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
 */function Ed(){return typeof Ot().WorkerGlobalScope<"u"&&typeof Ot().importScripts=="function"}async function pv(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function mv(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function gv(){return Ed()?self:null}/**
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
 */const Id="firebaseLocalStorageDb",yv=1,br="firebaseLocalStorage",Td="fbase_key";class gi{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Wr(t,e){return t.transaction([br],e?"readwrite":"readonly").objectStore(br)}function vv(){const t=indexedDB.deleteDatabase(Id);return new gi(t).toPromise()}function ma(){const t=indexedDB.open(Id,yv);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(br,{keyPath:Td})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(br)?e(s):(s.close(),await vv(),e(await ma()))})})}async function jc(t,e,n){const s=Wr(t,!0).put({[Td]:e,value:n});return new gi(s).toPromise()}async function wv(t,e){const n=Wr(t,!1).get(e),s=await new gi(n).toPromise();return s===void 0?null:s.value}function qc(t,e){const n=Wr(t,!0).delete(e);return new gi(n).toPromise()}const bv=800,_v=3;class Sd{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ma(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>_v)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Ed()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=$r._getInstance(gv()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await pv(),!this.activeServiceWorker)return;this.sender=new dv(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||mv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await ma();return await jc(e,wr,"1"),await qc(e,wr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>jc(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>wv(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>qc(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=Wr(i,!1).getAll();return new gi(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),bv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Sd.type="LOCAL";const Ev=Sd;/**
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
 */function Iv(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}function Tv(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=i=>{const r=Rt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",Iv().appendChild(s)})}function Sv(t){return`__${t}${Math.floor(Math.random()*1e6)}`}new fi(3e4,6e4);/**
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
 */function kv(t,e){return e?Kt(e):(q(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class ul extends al{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ts(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ts(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ts(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Cv(t){return yd(t.auth,new ul(t),t.bypassAuthState)}function Av(t){const{auth:e,user:n}=t;return q(n,e,"internal-error"),ev(n,new ul(t),t.bypassAuthState)}async function Pv(t){const{auth:e,user:n}=t;return q(n,e,"internal-error"),Zy(n,new ul(t),t.bypassAuthState)}/**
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
 */class kd{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Cv;case"linkViaPopup":case"linkViaRedirect":return Pv;case"reauthViaPopup":case"reauthViaRedirect":return Av;default:Tt(this.auth,"internal-error")}}resolve(e){Qt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Qt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Dv=new fi(2e3,1e4);class Xn extends kd{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,Xn.currentPopupAction&&Xn.currentPopupAction.cancel(),Xn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){Qt(this.filter.length===1,"Popup operations only handle one event");const e=cl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Rt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Rt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Xn.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Rt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Dv.get())};e()}}Xn.currentPopupAction=null;/**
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
 */const Nv="pendingRedirect",sr=new Map;class Rv extends kd{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=sr.get(this.auth._key());if(!e){try{const s=await Ov(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}sr.set(this.auth._key(),e)}return this.bypassAuthState||sr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Ov(t,e){const n=Uv(e),s=Mv(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function Lv(t,e){sr.set(t._key(),e)}function Mv(t){return Kt(t._redirectPersistence)}function Uv(t){return nr(Nv,t.config.apiKey,t.name)}async function Fv(t,e,n=!1){const s=Kr(t),i=kv(s,e),o=await new Rv(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const Vv=10*60*1e3;class xv{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Bv(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Cd(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(Rt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Vv&&this.cachedEventUids.clear(),this.cachedEventUids.has(zc(e))}saveEventToCache(e){this.cachedEventUids.add(zc(e)),this.lastProcessedEventTime=Date.now()}}function zc(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Cd({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Bv(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Cd(t);default:return!1}}/**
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
 */async function jv(t,e={}){return pi(t,"GET","/v1/projects",e)}/**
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
 */const qv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,zv=/^https?/;async function Hv(t){if(t.config.emulator)return;const{authorizedDomains:e}=await jv(t);for(const n of e)try{if(Kv(n))return}catch{}Tt(t,"unauthorized-domain")}function Kv(t){const e=pa(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!zv.test(n))return!1;if(qv.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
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
 */const $v=new fi(3e4,6e4);function Hc(){const t=Ot().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Wv(t){return new Promise((e,n)=>{var s,i,r;function o(){Hc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Hc(),n(Rt(t,"network-request-failed"))},timeout:$v.get()})}if(!((i=(s=Ot().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=Ot().gapi)===null||r===void 0)&&r.load)o();else{const a=Sv("iframefcb");return Ot()[a]=()=>{gapi.load?o():n(Rt(t,"network-request-failed"))},Tv(`https://apis.google.com/js/api.js?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw ir=null,e})}let ir=null;function Gv(t){return ir=ir||Wv(t),ir}/**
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
 */const Qv=new fi(5e3,15e3),Yv="__/auth/iframe",Xv="emulator/auth/iframe",Jv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Zv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function ew(t){const e=t.config;q(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?il(e,Xv):`https://${t.config.authDomain}/${Yv}`,s={apiKey:e.apiKey,appName:t.name,v:gs},i=Zv.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${di(s).slice(1)}`}async function tw(t){const e=await Gv(t),n=Ot().gapi;return q(n,t,"internal-error"),e.open({where:document.body,url:ew(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Jv,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Rt(t,"network-request-failed"),a=Ot().setTimeout(()=>{r(o)},Qv.get());function l(){Ot().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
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
 */const nw={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},sw=500,iw=600,rw="_blank",ow="http://localhost";class Kc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function aw(t,e,n,s=sw,i=iw){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l=Object.assign(Object.assign({},nw),{width:s.toString(),height:i.toString(),top:r,left:o}),c=Xe().toLowerCase();n&&(a=ad(c)?rw:n),od(c)&&(e=e||ow,l.scrollbars="yes");const u=Object.entries(l).reduce((d,[m,g])=>`${d}${m}=${g},`,"");if(Vy(c)&&a!=="_self")return lw(e||"",a),new Kc(null);const h=window.open(e||"",a,u);q(h,t,"popup-blocked");try{h.focus()}catch{}return new Kc(h)}function lw(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const cw="__/auth/handler",uw="emulator/auth/handler";function $c(t,e,n,s,i,r){q(t.config.authDomain,t,"auth-domain-config-required"),q(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:gs,eventId:i};if(e instanceof md){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",cg(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[l,c]of Object.entries(r||{}))o[l]=c}if(e instanceof mi){const l=e.getScopes().filter(c=>c!=="");l.length>0&&(o.scopes=l.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const l of Object.keys(a))a[l]===void 0&&delete a[l];return`${hw(t)}?${di(a).slice(1)}`}function hw({config:t}){return t.emulator?il(t,uw):`https://${t.authDomain}/${cw}`}/**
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
 */const xo="webStorageSupport";class dw{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=_d,this._completeRedirectFn=Fv,this._overrideRedirectResult=Lv}async _openPopup(e,n,s,i){var r;Qt((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const o=$c(e,n,s,pa(),i);return aw(e,o,cl())}async _openRedirect(e,n,s,i){return await this._originValidation(e),fv($c(e,n,s,pa(),i)),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(Qt(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await tw(e),s=new xv(e);return n.register("authEvent",i=>(q(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(xo,{type:xo},i=>{var r;const o=(r=i==null?void 0:i[0])===null||r===void 0?void 0:r[xo];o!==void 0&&n(!!o),Tt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Hv(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return dd()||ol()||Hr()}}const fw=dw;var Wc="@firebase/auth",Gc="0.21.4";/**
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
 */class pw{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function mw(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}function gw(t){Ln(new fn("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),{apiKey:r,authDomain:o}=s.options;return((a,l)=>{q(r&&!r.includes(":"),"invalid-api-key",{appName:a.name}),q(!(o!=null&&o.includes(":")),"argument-error",{appName:a.name});const c={apiKey:r,authDomain:o,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:fd(t)},u=new qy(a,l,c);return _y(u,n),u})(s,i)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ln(new fn("auth-internal",e=>{const n=Kr(e.getProvider("auth").getImmediate());return(s=>new pw(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Nt(Wc,Gc,mw(t)),Nt(Wc,Gc,"esm2017")}/**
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
 */const yw=5*60,vw=$h("authIdTokenMaxAge")||yw;let Qc=null;const ww=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>vw)return;const i=n==null?void 0:n.token;Qc!==i&&(Qc=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function bw(t=tl()){const e=jr(t,"auth");if(e.isInitialized())return e.getImmediate();const n=by(t,{popupRedirectResolver:fw,persistence:[Ev,uv,_d]}),s=$h("authTokenSyncURL");if(s){const r=ww(s);iv(n,r,()=>r(n.currentUser)),sv(n,o=>r(o))}const i=Hh("auth");return i&&zy(n,`http://${i}`),n}gw("Browser");var _w="firebase",Ew="9.17.2";/**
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
 */Nt(_w,Ew,"app");var Iw=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},M,hl=hl||{},$=Iw||self;function _r(){}function Gr(t){var e=typeof t;return e=e!="object"?e:t?Array.isArray(t)?"array":e:"null",e=="array"||e=="object"&&typeof t.length=="number"}function yi(t){var e=typeof t;return e=="object"&&t!=null||e=="function"}function Tw(t){return Object.prototype.hasOwnProperty.call(t,Bo)&&t[Bo]||(t[Bo]=++Sw)}var Bo="closure_uid_"+(1e9*Math.random()>>>0),Sw=0;function kw(t,e,n){return t.call.apply(t.bind,arguments)}function Cw(t,e,n){if(!t)throw Error();if(2<arguments.length){var s=Array.prototype.slice.call(arguments,2);return function(){var i=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(i,s),t.apply(e,i)}}return function(){return t.apply(e,arguments)}}function Qe(t,e,n){return Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?Qe=kw:Qe=Cw,Qe.apply(null,arguments)}function $i(t,e){var n=Array.prototype.slice.call(arguments,1);return function(){var s=n.slice();return s.push.apply(s,arguments),t.apply(this,s)}}function ze(t,e){function n(){}n.prototype=e.prototype,t.X=e.prototype,t.prototype=new n,t.prototype.constructor=t,t.Wb=function(s,i,r){for(var o=Array(arguments.length-2),a=2;a<arguments.length;a++)o[a-2]=arguments[a];return e.prototype[i].apply(s,o)}}function vn(){this.s=this.s,this.o=this.o}var Aw=0;vn.prototype.s=!1;vn.prototype.na=function(){!this.s&&(this.s=!0,this.M(),Aw!=0)&&Tw(this)};vn.prototype.M=function(){if(this.o)for(;this.o.length;)this.o.shift()()};const Ad=Array.prototype.indexOf?function(t,e){return Array.prototype.indexOf.call(t,e,void 0)}:function(t,e){if(typeof t=="string")return typeof e!="string"||e.length!=1?-1:t.indexOf(e,0);for(let n=0;n<t.length;n++)if(n in t&&t[n]===e)return n;return-1};function dl(t){const e=t.length;if(0<e){const n=Array(e);for(let s=0;s<e;s++)n[s]=t[s];return n}return[]}function Yc(t,e){for(let n=1;n<arguments.length;n++){const s=arguments[n];if(Gr(s)){const i=t.length||0,r=s.length||0;t.length=i+r;for(let o=0;o<r;o++)t[i+o]=s[o]}else t.push(s)}}function Ye(t,e){this.type=t,this.g=this.target=e,this.defaultPrevented=!1}Ye.prototype.h=function(){this.defaultPrevented=!0};var Pw=function(){if(!$.addEventListener||!Object.defineProperty)return!1;var t=!1,e=Object.defineProperty({},"passive",{get:function(){t=!0}});try{$.addEventListener("test",_r,e),$.removeEventListener("test",_r,e)}catch{}return t}();function Er(t){return/^[\s\xa0]*$/.test(t)}var Xc=String.prototype.trim?function(t){return t.trim()}:function(t){return/^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(t)[1]};function jo(t,e){return t<e?-1:t>e?1:0}function Qr(){var t=$.navigator;return t&&(t=t.userAgent)?t:""}function At(t){return Qr().indexOf(t)!=-1}function fl(t){return fl[" "](t),t}fl[" "]=_r;function Dw(t){var e=Ow;return Object.prototype.hasOwnProperty.call(e,9)?e[9]:e[9]=t(9)}var Nw=At("Opera"),as=At("Trident")||At("MSIE"),Pd=At("Edge"),ga=Pd||as,Dd=At("Gecko")&&!(Qr().toLowerCase().indexOf("webkit")!=-1&&!At("Edge"))&&!(At("Trident")||At("MSIE"))&&!At("Edge"),Rw=Qr().toLowerCase().indexOf("webkit")!=-1&&!At("Edge");function Nd(){var t=$.document;return t?t.documentMode:void 0}var Ir;e:{var qo="",zo=function(){var t=Qr();if(Dd)return/rv:([^\);]+)(\)|;)/.exec(t);if(Pd)return/Edge\/([\d\.]+)/.exec(t);if(as)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(t);if(Rw)return/WebKit\/(\S+)/.exec(t);if(Nw)return/(?:Version)[ \/]?(\S+)/.exec(t)}();if(zo&&(qo=zo?zo[1]:""),as){var Ho=Nd();if(Ho!=null&&Ho>parseFloat(qo)){Ir=String(Ho);break e}}Ir=qo}var Ow={};function Lw(){return Dw(function(){let t=0;const e=Xc(String(Ir)).split("."),n=Xc("9").split("."),s=Math.max(e.length,n.length);for(let o=0;t==0&&o<s;o++){var i=e[o]||"",r=n[o]||"";do{if(i=/(\d*)(\D*)(.*)/.exec(i)||["","","",""],r=/(\d*)(\D*)(.*)/.exec(r)||["","","",""],i[0].length==0&&r[0].length==0)break;t=jo(i[1].length==0?0:parseInt(i[1],10),r[1].length==0?0:parseInt(r[1],10))||jo(i[2].length==0,r[2].length==0)||jo(i[2],r[2]),i=i[3],r=r[3]}while(t==0)}return 0<=t})}var ya;if($.document&&as){var Jc=Nd();ya=Jc||parseInt(Ir,10)||void 0}else ya=void 0;var Mw=ya;function Qs(t,e){if(Ye.call(this,t?t.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,t){var n=this.type=t.type,s=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:null;if(this.target=t.target||t.srcElement,this.g=e,e=t.relatedTarget){if(Dd){e:{try{fl(e.nodeName);var i=!0;break e}catch{}i=!1}i||(e=null)}}else n=="mouseover"?e=t.fromElement:n=="mouseout"&&(e=t.toElement);this.relatedTarget=e,s?(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0):(this.clientX=t.clientX!==void 0?t.clientX:t.pageX,this.clientY=t.clientY!==void 0?t.clientY:t.pageY,this.screenX=t.screenX||0,this.screenY=t.screenY||0),this.button=t.button,this.key=t.key||"",this.ctrlKey=t.ctrlKey,this.altKey=t.altKey,this.shiftKey=t.shiftKey,this.metaKey=t.metaKey,this.pointerId=t.pointerId||0,this.pointerType=typeof t.pointerType=="string"?t.pointerType:Uw[t.pointerType]||"",this.state=t.state,this.i=t,t.defaultPrevented&&Qs.X.h.call(this)}}ze(Qs,Ye);var Uw={2:"touch",3:"pen",4:"mouse"};Qs.prototype.h=function(){Qs.X.h.call(this);var t=this.i;t.preventDefault?t.preventDefault():t.returnValue=!1};var vi="closure_listenable_"+(1e6*Math.random()|0),Fw=0;function Vw(t,e,n,s,i){this.listener=t,this.proxy=null,this.src=e,this.type=n,this.capture=!!s,this.ha=i,this.key=++Fw,this.ba=this.ea=!1}function Yr(t){t.ba=!0,t.listener=null,t.proxy=null,t.src=null,t.ha=null}function pl(t,e,n){for(const s in t)e.call(n,t[s],s,t)}function Rd(t){const e={};for(const n in t)e[n]=t[n];return e}const Zc="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Od(t,e){let n,s;for(let i=1;i<arguments.length;i++){s=arguments[i];for(n in s)t[n]=s[n];for(let r=0;r<Zc.length;r++)n=Zc[r],Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n])}}function Xr(t){this.src=t,this.g={},this.h=0}Xr.prototype.add=function(t,e,n,s,i){var r=t.toString();t=this.g[r],t||(t=this.g[r]=[],this.h++);var o=wa(t,e,s,i);return-1<o?(e=t[o],n||(e.ea=!1)):(e=new Vw(e,this.src,r,!!s,i),e.ea=n,t.push(e)),e};function va(t,e){var n=e.type;if(n in t.g){var s=t.g[n],i=Ad(s,e),r;(r=0<=i)&&Array.prototype.splice.call(s,i,1),r&&(Yr(e),t.g[n].length==0&&(delete t.g[n],t.h--))}}function wa(t,e,n,s){for(var i=0;i<t.length;++i){var r=t[i];if(!r.ba&&r.listener==e&&r.capture==!!n&&r.ha==s)return i}return-1}var ml="closure_lm_"+(1e6*Math.random()|0),Ko={};function Ld(t,e,n,s,i){if(s&&s.once)return Ud(t,e,n,s,i);if(Array.isArray(e)){for(var r=0;r<e.length;r++)Ld(t,e[r],n,s,i);return null}return n=vl(n),t&&t[vi]?t.N(e,n,yi(s)?!!s.capture:!!s,i):Md(t,e,n,!1,s,i)}function Md(t,e,n,s,i,r){if(!e)throw Error("Invalid event type");var o=yi(i)?!!i.capture:!!i,a=yl(t);if(a||(t[ml]=a=new Xr(t)),n=a.add(e,n,s,o,r),n.proxy)return n;if(s=xw(),n.proxy=s,s.src=t,s.listener=n,t.addEventListener)Pw||(i=o),i===void 0&&(i=!1),t.addEventListener(e.toString(),s,i);else if(t.attachEvent)t.attachEvent(Vd(e.toString()),s);else if(t.addListener&&t.removeListener)t.addListener(s);else throw Error("addEventListener and attachEvent are unavailable.");return n}function xw(){function t(n){return e.call(t.src,t.listener,n)}const e=Bw;return t}function Ud(t,e,n,s,i){if(Array.isArray(e)){for(var r=0;r<e.length;r++)Ud(t,e[r],n,s,i);return null}return n=vl(n),t&&t[vi]?t.O(e,n,yi(s)?!!s.capture:!!s,i):Md(t,e,n,!0,s,i)}function Fd(t,e,n,s,i){if(Array.isArray(e))for(var r=0;r<e.length;r++)Fd(t,e[r],n,s,i);else s=yi(s)?!!s.capture:!!s,n=vl(n),t&&t[vi]?(t=t.i,e=String(e).toString(),e in t.g&&(r=t.g[e],n=wa(r,n,s,i),-1<n&&(Yr(r[n]),Array.prototype.splice.call(r,n,1),r.length==0&&(delete t.g[e],t.h--)))):t&&(t=yl(t))&&(e=t.g[e.toString()],t=-1,e&&(t=wa(e,n,s,i)),(n=-1<t?e[t]:null)&&gl(n))}function gl(t){if(typeof t!="number"&&t&&!t.ba){var e=t.src;if(e&&e[vi])va(e.i,t);else{var n=t.type,s=t.proxy;e.removeEventListener?e.removeEventListener(n,s,t.capture):e.detachEvent?e.detachEvent(Vd(n),s):e.addListener&&e.removeListener&&e.removeListener(s),(n=yl(e))?(va(n,t),n.h==0&&(n.src=null,e[ml]=null)):Yr(t)}}}function Vd(t){return t in Ko?Ko[t]:Ko[t]="on"+t}function Bw(t,e){if(t.ba)t=!0;else{e=new Qs(e,this);var n=t.listener,s=t.ha||t.src;t.ea&&gl(t),t=n.call(s,e)}return t}function yl(t){return t=t[ml],t instanceof Xr?t:null}var $o="__closure_events_fn_"+(1e9*Math.random()>>>0);function vl(t){return typeof t=="function"?t:(t[$o]||(t[$o]=function(e){return t.handleEvent(e)}),t[$o])}function Fe(){vn.call(this),this.i=new Xr(this),this.P=this,this.I=null}ze(Fe,vn);Fe.prototype[vi]=!0;Fe.prototype.removeEventListener=function(t,e,n,s){Fd(this,t,e,n,s)};function je(t,e){var n,s=t.I;if(s)for(n=[];s;s=s.I)n.push(s);if(t=t.P,s=e.type||e,typeof e=="string")e=new Ye(e,t);else if(e instanceof Ye)e.target=e.target||t;else{var i=e;e=new Ye(s,t),Od(e,i)}if(i=!0,n)for(var r=n.length-1;0<=r;r--){var o=e.g=n[r];i=Wi(o,s,!0,e)&&i}if(o=e.g=t,i=Wi(o,s,!0,e)&&i,i=Wi(o,s,!1,e)&&i,n)for(r=0;r<n.length;r++)o=e.g=n[r],i=Wi(o,s,!1,e)&&i}Fe.prototype.M=function(){if(Fe.X.M.call(this),this.i){var t=this.i,e;for(e in t.g){for(var n=t.g[e],s=0;s<n.length;s++)Yr(n[s]);delete t.g[e],t.h--}}this.I=null};Fe.prototype.N=function(t,e,n,s){return this.i.add(String(t),e,!1,n,s)};Fe.prototype.O=function(t,e,n,s){return this.i.add(String(t),e,!0,n,s)};function Wi(t,e,n,s){if(e=t.i.g[String(e)],!e)return!0;e=e.concat();for(var i=!0,r=0;r<e.length;++r){var o=e[r];if(o&&!o.ba&&o.capture==n){var a=o.listener,l=o.ha||o.src;o.ea&&va(t.i,o),i=a.call(l,s)!==!1&&i}}return i&&!s.defaultPrevented}var wl=$.JSON.stringify;function jw(){var t=jd;let e=null;return t.g&&(e=t.g,t.g=t.g.next,t.g||(t.h=null),e.next=null),e}class qw{constructor(){this.h=this.g=null}add(e,n){const s=xd.get();s.set(e,n),this.h?this.h.next=s:this.g=s,this.h=s}}var xd=new class{constructor(t,e){this.i=t,this.j=e,this.h=0,this.g=null}get(){let t;return 0<this.h?(this.h--,t=this.g,this.g=t.next,t.next=null):t=this.i(),t}}(()=>new zw,t=>t.reset());class zw{constructor(){this.next=this.g=this.h=null}set(e,n){this.h=e,this.g=n,this.next=null}reset(){this.next=this.g=this.h=null}}function Hw(t){$.setTimeout(()=>{throw t},0)}function Bd(t,e){ba||Kw(),_a||(ba(),_a=!0),jd.add(t,e)}var ba;function Kw(){var t=$.Promise.resolve(void 0);ba=function(){t.then($w)}}var _a=!1,jd=new qw;function $w(){for(var t;t=jw();){try{t.h.call(t.g)}catch(n){Hw(n)}var e=xd;e.j(t),100>e.h&&(e.h++,t.next=e.g,e.g=t)}_a=!1}function Jr(t,e){Fe.call(this),this.h=t||1,this.g=e||$,this.j=Qe(this.lb,this),this.l=Date.now()}ze(Jr,Fe);M=Jr.prototype;M.ca=!1;M.R=null;M.lb=function(){if(this.ca){var t=Date.now()-this.l;0<t&&t<.8*this.h?this.R=this.g.setTimeout(this.j,this.h-t):(this.R&&(this.g.clearTimeout(this.R),this.R=null),je(this,"tick"),this.ca&&(bl(this),this.start()))}};M.start=function(){this.ca=!0,this.R||(this.R=this.g.setTimeout(this.j,this.h),this.l=Date.now())};function bl(t){t.ca=!1,t.R&&(t.g.clearTimeout(t.R),t.R=null)}M.M=function(){Jr.X.M.call(this),bl(this),delete this.g};function _l(t,e,n){if(typeof t=="function")n&&(t=Qe(t,n));else if(t&&typeof t.handleEvent=="function")t=Qe(t.handleEvent,t);else throw Error("Invalid listener argument");return 2147483647<Number(e)?-1:$.setTimeout(t,e||0)}function qd(t){t.g=_l(()=>{t.g=null,t.i&&(t.i=!1,qd(t))},t.j);const e=t.h;t.h=null,t.m.apply(null,e)}class Ww extends vn{constructor(e,n){super(),this.m=e,this.j=n,this.h=null,this.i=!1,this.g=null}l(e){this.h=arguments,this.g?this.i=!0:qd(this)}M(){super.M(),this.g&&($.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ys(t){vn.call(this),this.h=t,this.g={}}ze(Ys,vn);var eu=[];function zd(t,e,n,s){Array.isArray(n)||(n&&(eu[0]=n.toString()),n=eu);for(var i=0;i<n.length;i++){var r=Ld(e,n[i],s||t.handleEvent,!1,t.h||t);if(!r)break;t.g[r.key]=r}}function Hd(t){pl(t.g,function(e,n){this.g.hasOwnProperty(n)&&gl(e)},t),t.g={}}Ys.prototype.M=function(){Ys.X.M.call(this),Hd(this)};Ys.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};function Zr(){this.g=!0}Zr.prototype.Aa=function(){this.g=!1};function Gw(t,e,n,s,i,r){t.info(function(){if(t.g)if(r)for(var o="",a=r.split("&"),l=0;l<a.length;l++){var c=a[l].split("=");if(1<c.length){var u=c[0];c=c[1];var h=u.split("_");o=2<=h.length&&h[1]=="type"?o+(u+"="+c+"&"):o+(u+"=redacted&")}}else o=null;else o=r;return"XMLHTTP REQ ("+s+") [attempt "+i+"]: "+e+`
`+n+`
`+o})}function Qw(t,e,n,s,i,r,o){t.info(function(){return"XMLHTTP RESP ("+s+") [ attempt "+i+"]: "+e+`
`+n+`
`+r+" "+o})}function Jn(t,e,n,s){t.info(function(){return"XMLHTTP TEXT ("+e+"): "+Xw(t,n)+(s?" "+s:"")})}function Yw(t,e){t.info(function(){return"TIMEOUT: "+e})}Zr.prototype.info=function(){};function Xw(t,e){if(!t.g)return e;if(!e)return null;try{var n=JSON.parse(e);if(n){for(t=0;t<n.length;t++)if(Array.isArray(n[t])){var s=n[t];if(!(2>s.length)){var i=s[1];if(Array.isArray(i)&&!(1>i.length)){var r=i[0];if(r!="noop"&&r!="stop"&&r!="close")for(var o=1;o<i.length;o++)i[o]=""}}}}return wl(n)}catch{return e}}var jn={},tu=null;function eo(){return tu=tu||new Fe}jn.Pa="serverreachability";function Kd(t){Ye.call(this,jn.Pa,t)}ze(Kd,Ye);function Xs(t){const e=eo();je(e,new Kd(e))}jn.STAT_EVENT="statevent";function $d(t,e){Ye.call(this,jn.STAT_EVENT,t),this.stat=e}ze($d,Ye);function tt(t){const e=eo();je(e,new $d(e,t))}jn.Qa="timingevent";function Wd(t,e){Ye.call(this,jn.Qa,t),this.size=e}ze(Wd,Ye);function wi(t,e){if(typeof t!="function")throw Error("Fn must not be null and must be a function");return $.setTimeout(function(){t()},e)}var to={NO_ERROR:0,mb:1,zb:2,yb:3,tb:4,xb:5,Ab:6,Ma:7,TIMEOUT:8,Db:9},Gd={rb:"complete",Nb:"success",Na:"error",Ma:"abort",Fb:"ready",Gb:"readystatechange",TIMEOUT:"timeout",Bb:"incrementaldata",Eb:"progress",ub:"downloadprogress",Vb:"uploadprogress"};function El(){}El.prototype.h=null;function nu(t){return t.h||(t.h=t.i())}function Qd(){}var bi={OPEN:"a",qb:"b",Na:"c",Cb:"d"};function Il(){Ye.call(this,"d")}ze(Il,Ye);function Tl(){Ye.call(this,"c")}ze(Tl,Ye);var Ea;function no(){}ze(no,El);no.prototype.g=function(){return new XMLHttpRequest};no.prototype.i=function(){return{}};Ea=new no;function _i(t,e,n,s){this.l=t,this.j=e,this.m=n,this.U=s||1,this.S=new Ys(this),this.O=Jw,t=ga?125:void 0,this.T=new Jr(t),this.H=null,this.i=!1,this.s=this.A=this.v=this.K=this.F=this.V=this.B=null,this.D=[],this.g=null,this.C=0,this.o=this.u=null,this.Y=-1,this.I=!1,this.N=0,this.L=null,this.$=this.J=this.Z=this.P=!1,this.h=new Yd}function Yd(){this.i=null,this.g="",this.h=!1}var Jw=45e3,Ia={},Tr={};M=_i.prototype;M.setTimeout=function(t){this.O=t};function Ta(t,e,n){t.K=1,t.v=io(Yt(e)),t.s=n,t.P=!0,Xd(t,null)}function Xd(t,e){t.F=Date.now(),Ei(t),t.A=Yt(t.v);var n=t.A,s=t.U;Array.isArray(s)||(s=[String(s)]),of(n.i,"t",s),t.C=0,n=t.l.H,t.h=new Yd,t.g=Cf(t.l,n?e:null,!t.s),0<t.N&&(t.L=new Ww(Qe(t.La,t,t.g),t.N)),zd(t.S,t.g,"readystatechange",t.ib),e=t.H?Rd(t.H):{},t.s?(t.u||(t.u="POST"),e["Content-Type"]="application/x-www-form-urlencoded",t.g.da(t.A,t.u,t.s,e)):(t.u="GET",t.g.da(t.A,t.u,null,e)),Xs(),Gw(t.j,t.u,t.A,t.m,t.U,t.s)}M.ib=function(t){t=t.target;const e=this.L;e&&$t(t)==3?e.l():this.La(t)};M.La=function(t){try{if(t==this.g)e:{const u=$t(this.g);var e=this.g.Ea();const h=this.g.aa();if(!(3>u)&&(u!=3||ga||this.g&&(this.h.h||this.g.fa()||ou(this.g)))){this.I||u!=4||e==7||(e==8||0>=h?Xs(3):Xs(2)),so(this);var n=this.g.aa();this.Y=n;t:if(Jd(this)){var s=ou(this.g);t="";var i=s.length,r=$t(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Cn(this),Ms(this);var o="";break t}this.h.i=new $.TextDecoder}for(e=0;e<i;e++)this.h.h=!0,t+=this.h.i.decode(s[e],{stream:r&&e==i-1});s.splice(0,i),this.h.g+=t,this.C=0,o=this.h.g}else o=this.g.fa();if(this.i=n==200,Qw(this.j,this.u,this.A,this.m,this.U,u,n),this.i){if(this.Z&&!this.J){t:{if(this.g){var a,l=this.g;if((a=l.g?l.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!Er(a)){var c=a;break t}}c=null}if(n=c)Jn(this.j,this.m,n,"Initial handshake response via X-HTTP-Initial-Response"),this.J=!0,Sa(this,n);else{this.i=!1,this.o=3,tt(12),Cn(this),Ms(this);break e}}this.P?(Zd(this,u,o),ga&&this.i&&u==3&&(zd(this.S,this.T,"tick",this.hb),this.T.start())):(Jn(this.j,this.m,o,null),Sa(this,o)),u==4&&Cn(this),this.i&&!this.I&&(u==4?If(this.l,this):(this.i=!1,Ei(this)))}else n==400&&0<o.indexOf("Unknown SID")?(this.o=3,tt(12)):(this.o=0,tt(13)),Cn(this),Ms(this)}}}catch{}finally{}};function Jd(t){return t.g?t.u=="GET"&&t.K!=2&&t.l.Da:!1}function Zd(t,e,n){let s=!0,i;for(;!t.I&&t.C<n.length;)if(i=Zw(t,n),i==Tr){e==4&&(t.o=4,tt(14),s=!1),Jn(t.j,t.m,null,"[Incomplete Response]");break}else if(i==Ia){t.o=4,tt(15),Jn(t.j,t.m,n,"[Invalid Chunk]"),s=!1;break}else Jn(t.j,t.m,i,null),Sa(t,i);Jd(t)&&i!=Tr&&i!=Ia&&(t.h.g="",t.C=0),e!=4||n.length!=0||t.h.h||(t.o=1,tt(16),s=!1),t.i=t.i&&s,s?0<n.length&&!t.$&&(t.$=!0,e=t.l,e.g==t&&e.$&&!e.K&&(e.j.info("Great, no buffering proxy detected. Bytes received: "+n.length),Nl(e),e.K=!0,tt(11))):(Jn(t.j,t.m,n,"[Invalid Chunked Response]"),Cn(t),Ms(t))}M.hb=function(){if(this.g){var t=$t(this.g),e=this.g.fa();this.C<e.length&&(so(this),Zd(this,t,e),this.i&&t!=4&&Ei(this))}};function Zw(t,e){var n=t.C,s=e.indexOf(`
`,n);return s==-1?Tr:(n=Number(e.substring(n,s)),isNaN(n)?Ia:(s+=1,s+n>e.length?Tr:(e=e.substr(s,n),t.C=s+n,e)))}M.cancel=function(){this.I=!0,Cn(this)};function Ei(t){t.V=Date.now()+t.O,ef(t,t.O)}function ef(t,e){if(t.B!=null)throw Error("WatchDog timer not null");t.B=wi(Qe(t.gb,t),e)}function so(t){t.B&&($.clearTimeout(t.B),t.B=null)}M.gb=function(){this.B=null;const t=Date.now();0<=t-this.V?(Yw(this.j,this.A),this.K!=2&&(Xs(),tt(17)),Cn(this),this.o=2,Ms(this)):ef(this,this.V-t)};function Ms(t){t.l.G==0||t.I||If(t.l,t)}function Cn(t){so(t);var e=t.L;e&&typeof e.na=="function"&&e.na(),t.L=null,bl(t.T),Hd(t.S),t.g&&(e=t.g,t.g=null,e.abort(),e.na())}function Sa(t,e){try{var n=t.l;if(n.G!=0&&(n.g==t||ka(n.h,t))){if(!t.J&&ka(n.h,t)&&n.G==3){try{var s=n.Fa.g.parse(e)}catch{s=null}if(Array.isArray(s)&&s.length==3){var i=s;if(i[0]==0){e:if(!n.u){if(n.g)if(n.g.F+3e3<t.F)Cr(n),ao(n);else break e;Dl(n),tt(18)}}else n.Ba=i[1],0<n.Ba-n.T&&37500>i[2]&&n.L&&n.A==0&&!n.v&&(n.v=wi(Qe(n.cb,n),6e3));if(1>=cf(n.h)&&n.ja){try{n.ja()}catch{}n.ja=void 0}}else An(n,11)}else if((t.J||n.g==t)&&Cr(n),!Er(e))for(i=n.Fa.g.parse(e),e=0;e<i.length;e++){let c=i[e];if(n.T=c[0],c=c[1],n.G==2)if(c[0]=="c"){n.I=c[1],n.ka=c[2];const u=c[3];u!=null&&(n.ma=u,n.j.info("VER="+n.ma));const h=c[4];h!=null&&(n.Ca=h,n.j.info("SVER="+n.Ca));const d=c[5];d!=null&&typeof d=="number"&&0<d&&(s=1.5*d,n.J=s,n.j.info("backChannelRequestTimeoutMs_="+s)),s=n;const m=t.g;if(m){const g=m.g?m.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(g){var r=s.h;r.g||g.indexOf("spdy")==-1&&g.indexOf("quic")==-1&&g.indexOf("h2")==-1||(r.j=r.l,r.g=new Set,r.h&&(Sl(r,r.h),r.h=null))}if(s.D){const f=m.g?m.g.getResponseHeader("X-HTTP-Session-Id"):null;f&&(s.za=f,we(s.F,s.D,f))}}n.G=3,n.l&&n.l.xa(),n.$&&(n.P=Date.now()-t.F,n.j.info("Handshake RTT: "+n.P+"ms")),s=n;var o=t;if(s.sa=kf(s,s.H?s.ka:null,s.V),o.J){uf(s.h,o);var a=o,l=s.J;l&&a.setTimeout(l),a.B&&(so(a),Ei(a)),s.g=o}else _f(s);0<n.i.length&&lo(n)}else c[0]!="stop"&&c[0]!="close"||An(n,7);else n.G==3&&(c[0]=="stop"||c[0]=="close"?c[0]=="stop"?An(n,7):Pl(n):c[0]!="noop"&&n.l&&n.l.wa(c),n.A=0)}}Xs(4)}catch{}}function eb(t){if(t.W&&typeof t.W=="function")return t.W();if(typeof Map<"u"&&t instanceof Map||typeof Set<"u"&&t instanceof Set)return Array.from(t.values());if(typeof t=="string")return t.split("");if(Gr(t)){for(var e=[],n=t.length,s=0;s<n;s++)e.push(t[s]);return e}e=[],n=0;for(s in t)e[n++]=t[s];return e}function tb(t){if(t.oa&&typeof t.oa=="function")return t.oa();if(!t.W||typeof t.W!="function"){if(typeof Map<"u"&&t instanceof Map)return Array.from(t.keys());if(!(typeof Set<"u"&&t instanceof Set)){if(Gr(t)||typeof t=="string"){var e=[];t=t.length;for(var n=0;n<t;n++)e.push(n);return e}e=[],n=0;for(const s in t)e[n++]=s;return e}}}function tf(t,e){if(t.forEach&&typeof t.forEach=="function")t.forEach(e,void 0);else if(Gr(t)||typeof t=="string")Array.prototype.forEach.call(t,e,void 0);else for(var n=tb(t),s=eb(t),i=s.length,r=0;r<i;r++)e.call(void 0,s[r],n&&n[r],t)}var nf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function nb(t,e){if(t){t=t.split("&");for(var n=0;n<t.length;n++){var s=t[n].indexOf("="),i=null;if(0<=s){var r=t[n].substring(0,s);i=t[n].substring(s+1)}else r=t[n];e(r,i?decodeURIComponent(i.replace(/\+/g," ")):"")}}}function Nn(t,e){if(this.g=this.s=this.j="",this.m=null,this.o=this.l="",this.h=!1,t instanceof Nn){this.h=e!==void 0?e:t.h,Sr(this,t.j),this.s=t.s,this.g=t.g,kr(this,t.m),this.l=t.l,e=t.i;var n=new Js;n.i=e.i,e.g&&(n.g=new Map(e.g),n.h=e.h),su(this,n),this.o=t.o}else t&&(n=String(t).match(nf))?(this.h=!!e,Sr(this,n[1]||"",!0),this.s=Ps(n[2]||""),this.g=Ps(n[3]||"",!0),kr(this,n[4]),this.l=Ps(n[5]||"",!0),su(this,n[6]||"",!0),this.o=Ps(n[7]||"")):(this.h=!!e,this.i=new Js(null,this.h))}Nn.prototype.toString=function(){var t=[],e=this.j;e&&t.push(Ds(e,iu,!0),":");var n=this.g;return(n||e=="file")&&(t.push("//"),(e=this.s)&&t.push(Ds(e,iu,!0),"@"),t.push(encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n=this.m,n!=null&&t.push(":",String(n))),(n=this.l)&&(this.g&&n.charAt(0)!="/"&&t.push("/"),t.push(Ds(n,n.charAt(0)=="/"?rb:ib,!0))),(n=this.i.toString())&&t.push("?",n),(n=this.o)&&t.push("#",Ds(n,ab)),t.join("")};function Yt(t){return new Nn(t)}function Sr(t,e,n){t.j=n?Ps(e,!0):e,t.j&&(t.j=t.j.replace(/:$/,""))}function kr(t,e){if(e){if(e=Number(e),isNaN(e)||0>e)throw Error("Bad port number "+e);t.m=e}else t.m=null}function su(t,e,n){e instanceof Js?(t.i=e,lb(t.i,t.h)):(n||(e=Ds(e,ob)),t.i=new Js(e,t.h))}function we(t,e,n){t.i.set(e,n)}function io(t){return we(t,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),t}function Ps(t,e){return t?e?decodeURI(t.replace(/%25/g,"%2525")):decodeURIComponent(t):""}function Ds(t,e,n){return typeof t=="string"?(t=encodeURI(t).replace(e,sb),n&&(t=t.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),t):null}function sb(t){return t=t.charCodeAt(0),"%"+(t>>4&15).toString(16)+(t&15).toString(16)}var iu=/[#\/\?@]/g,ib=/[#\?:]/g,rb=/[#\?]/g,ob=/[#\?@]/g,ab=/#/g;function Js(t,e){this.h=this.g=null,this.i=t||null,this.j=!!e}function wn(t){t.g||(t.g=new Map,t.h=0,t.i&&nb(t.i,function(e,n){t.add(decodeURIComponent(e.replace(/\+/g," ")),n)}))}M=Js.prototype;M.add=function(t,e){wn(this),this.i=null,t=vs(this,t);var n=this.g.get(t);return n||this.g.set(t,n=[]),n.push(e),this.h+=1,this};function sf(t,e){wn(t),e=vs(t,e),t.g.has(e)&&(t.i=null,t.h-=t.g.get(e).length,t.g.delete(e))}function rf(t,e){return wn(t),e=vs(t,e),t.g.has(e)}M.forEach=function(t,e){wn(this),this.g.forEach(function(n,s){n.forEach(function(i){t.call(e,i,s,this)},this)},this)};M.oa=function(){wn(this);const t=Array.from(this.g.values()),e=Array.from(this.g.keys()),n=[];for(let s=0;s<e.length;s++){const i=t[s];for(let r=0;r<i.length;r++)n.push(e[s])}return n};M.W=function(t){wn(this);let e=[];if(typeof t=="string")rf(this,t)&&(e=e.concat(this.g.get(vs(this,t))));else{t=Array.from(this.g.values());for(let n=0;n<t.length;n++)e=e.concat(t[n])}return e};M.set=function(t,e){return wn(this),this.i=null,t=vs(this,t),rf(this,t)&&(this.h-=this.g.get(t).length),this.g.set(t,[e]),this.h+=1,this};M.get=function(t,e){return t?(t=this.W(t),0<t.length?String(t[0]):e):e};function of(t,e,n){sf(t,e),0<n.length&&(t.i=null,t.g.set(vs(t,e),dl(n)),t.h+=n.length)}M.toString=function(){if(this.i)return this.i;if(!this.g)return"";const t=[],e=Array.from(this.g.keys());for(var n=0;n<e.length;n++){var s=e[n];const r=encodeURIComponent(String(s)),o=this.W(s);for(s=0;s<o.length;s++){var i=r;o[s]!==""&&(i+="="+encodeURIComponent(String(o[s]))),t.push(i)}}return this.i=t.join("&")};function vs(t,e){return e=String(e),t.j&&(e=e.toLowerCase()),e}function lb(t,e){e&&!t.j&&(wn(t),t.i=null,t.g.forEach(function(n,s){var i=s.toLowerCase();s!=i&&(sf(this,s),of(this,i,n))},t)),t.j=e}var cb=class{constructor(e,n){this.h=e,this.g=n}};function af(t){this.l=t||ub,$.PerformanceNavigationTiming?(t=$.performance.getEntriesByType("navigation"),t=0<t.length&&(t[0].nextHopProtocol=="hq"||t[0].nextHopProtocol=="h2")):t=!!($.g&&$.g.Ga&&$.g.Ga()&&$.g.Ga().$b),this.j=t?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}var ub=10;function lf(t){return t.h?!0:t.g?t.g.size>=t.j:!1}function cf(t){return t.h?1:t.g?t.g.size:0}function ka(t,e){return t.h?t.h==e:t.g?t.g.has(e):!1}function Sl(t,e){t.g?t.g.add(e):t.h=e}function uf(t,e){t.h&&t.h==e?t.h=null:t.g&&t.g.has(e)&&t.g.delete(e)}af.prototype.cancel=function(){if(this.i=hf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const t of this.g.values())t.cancel();this.g.clear()}};function hf(t){if(t.h!=null)return t.i.concat(t.h.D);if(t.g!=null&&t.g.size!==0){let e=t.i;for(const n of t.g.values())e=e.concat(n.D);return e}return dl(t.i)}function kl(){}kl.prototype.stringify=function(t){return $.JSON.stringify(t,void 0)};kl.prototype.parse=function(t){return $.JSON.parse(t,void 0)};function hb(){this.g=new kl}function db(t,e,n){const s=n||"";try{tf(t,function(i,r){let o=i;yi(i)&&(o=wl(i)),e.push(s+r+"="+encodeURIComponent(o))})}catch(i){throw e.push(s+"type="+encodeURIComponent("_badmap")),i}}function fb(t,e){const n=new Zr;if($.Image){const s=new Image;s.onload=$i(Gi,n,s,"TestLoadImage: loaded",!0,e),s.onerror=$i(Gi,n,s,"TestLoadImage: error",!1,e),s.onabort=$i(Gi,n,s,"TestLoadImage: abort",!1,e),s.ontimeout=$i(Gi,n,s,"TestLoadImage: timeout",!1,e),$.setTimeout(function(){s.ontimeout&&s.ontimeout()},1e4),s.src=t}else e(!1)}function Gi(t,e,n,s,i){try{e.onload=null,e.onerror=null,e.onabort=null,e.ontimeout=null,i(s)}catch{}}function Ii(t){this.l=t.ac||null,this.j=t.jb||!1}ze(Ii,El);Ii.prototype.g=function(){return new ro(this.l,this.j)};Ii.prototype.i=function(t){return function(){return t}}({});function ro(t,e){Fe.call(this),this.D=t,this.u=e,this.m=void 0,this.readyState=Cl,this.status=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.v=new Headers,this.h=null,this.C="GET",this.B="",this.g=!1,this.A=this.j=this.l=null}ze(ro,Fe);var Cl=0;M=ro.prototype;M.open=function(t,e){if(this.readyState!=Cl)throw this.abort(),Error("Error reopening a connection");this.C=t,this.B=e,this.readyState=1,Zs(this)};M.send=function(t){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const e={headers:this.v,method:this.C,credentials:this.m,cache:void 0};t&&(e.body=t),(this.D||$).fetch(new Request(this.B,e)).then(this.Wa.bind(this),this.ga.bind(this))};M.abort=function(){this.response=this.responseText="",this.v=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ti(this)),this.readyState=Cl};M.Wa=function(t){if(this.g&&(this.l=t,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=t.headers,this.readyState=2,Zs(this)),this.g&&(this.readyState=3,Zs(this),this.g)))if(this.responseType==="arraybuffer")t.arrayBuffer().then(this.Ua.bind(this),this.ga.bind(this));else if(typeof $.ReadableStream<"u"&&"body"in t){if(this.j=t.body.getReader(),this.u){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.A=new TextDecoder;df(this)}else t.text().then(this.Va.bind(this),this.ga.bind(this))};function df(t){t.j.read().then(t.Ta.bind(t)).catch(t.ga.bind(t))}M.Ta=function(t){if(this.g){if(this.u&&t.value)this.response.push(t.value);else if(!this.u){var e=t.value?t.value:new Uint8Array(0);(e=this.A.decode(e,{stream:!t.done}))&&(this.response=this.responseText+=e)}t.done?Ti(this):Zs(this),this.readyState==3&&df(this)}};M.Va=function(t){this.g&&(this.response=this.responseText=t,Ti(this))};M.Ua=function(t){this.g&&(this.response=t,Ti(this))};M.ga=function(){this.g&&Ti(this)};function Ti(t){t.readyState=4,t.l=null,t.j=null,t.A=null,Zs(t)}M.setRequestHeader=function(t,e){this.v.append(t,e)};M.getResponseHeader=function(t){return this.h&&this.h.get(t.toLowerCase())||""};M.getAllResponseHeaders=function(){if(!this.h)return"";const t=[],e=this.h.entries();for(var n=e.next();!n.done;)n=n.value,t.push(n[0]+": "+n[1]),n=e.next();return t.join(`\r
`)};function Zs(t){t.onreadystatechange&&t.onreadystatechange.call(t)}Object.defineProperty(ro.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(t){this.m=t?"include":"same-origin"}});var pb=$.JSON.parse;function _e(t){Fe.call(this),this.headers=new Map,this.u=t||null,this.h=!1,this.C=this.g=null,this.H="",this.m=0,this.j="",this.l=this.F=this.v=this.D=!1,this.B=0,this.A=null,this.J=ff,this.K=this.L=!1}ze(_e,Fe);var ff="",mb=/^https?$/i,gb=["POST","PUT"];M=_e.prototype;M.Ka=function(t){this.L=t};M.da=function(t,e,n,s){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.H+"; newUri="+t);e=e?e.toUpperCase():"GET",this.H=t,this.j="",this.m=0,this.D=!1,this.h=!0,this.g=this.u?this.u.g():Ea.g(),this.C=this.u?nu(this.u):nu(Ea),this.g.onreadystatechange=Qe(this.Ha,this);try{this.F=!0,this.g.open(e,String(t),!0),this.F=!1}catch(r){ru(this,r);return}if(t=n||"",n=new Map(this.headers),s)if(Object.getPrototypeOf(s)===Object.prototype)for(var i in s)n.set(i,s[i]);else if(typeof s.keys=="function"&&typeof s.get=="function")for(const r of s.keys())n.set(r,s.get(r));else throw Error("Unknown input type for opt_headers: "+String(s));s=Array.from(n.keys()).find(r=>r.toLowerCase()=="content-type"),i=$.FormData&&t instanceof $.FormData,!(0<=Ad(gb,e))||s||i||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[r,o]of n)this.g.setRequestHeader(r,o);this.J&&(this.g.responseType=this.J),"withCredentials"in this.g&&this.g.withCredentials!==this.L&&(this.g.withCredentials=this.L);try{gf(this),0<this.B&&((this.K=yb(this.g))?(this.g.timeout=this.B,this.g.ontimeout=Qe(this.qa,this)):this.A=_l(this.qa,this.B,this)),this.v=!0,this.g.send(t),this.v=!1}catch(r){ru(this,r)}};function yb(t){return as&&Lw()&&typeof t.timeout=="number"&&t.ontimeout!==void 0}M.qa=function(){typeof hl<"u"&&this.g&&(this.j="Timed out after "+this.B+"ms, aborting",this.m=8,je(this,"timeout"),this.abort(8))};function ru(t,e){t.h=!1,t.g&&(t.l=!0,t.g.abort(),t.l=!1),t.j=e,t.m=5,pf(t),oo(t)}function pf(t){t.D||(t.D=!0,je(t,"complete"),je(t,"error"))}M.abort=function(t){this.g&&this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1,this.m=t||7,je(this,"complete"),je(this,"abort"),oo(this))};M.M=function(){this.g&&(this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1),oo(this,!0)),_e.X.M.call(this)};M.Ha=function(){this.s||(this.F||this.v||this.l?mf(this):this.fb())};M.fb=function(){mf(this)};function mf(t){if(t.h&&typeof hl<"u"&&(!t.C[1]||$t(t)!=4||t.aa()!=2)){if(t.v&&$t(t)==4)_l(t.Ha,0,t);else if(je(t,"readystatechange"),$t(t)==4){t.h=!1;try{const a=t.aa();e:switch(a){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var e=!0;break e;default:e=!1}var n;if(!(n=e)){var s;if(s=a===0){var i=String(t.H).match(nf)[1]||null;if(!i&&$.self&&$.self.location){var r=$.self.location.protocol;i=r.substr(0,r.length-1)}s=!mb.test(i?i.toLowerCase():"")}n=s}if(n)je(t,"complete"),je(t,"success");else{t.m=6;try{var o=2<$t(t)?t.g.statusText:""}catch{o=""}t.j=o+" ["+t.aa()+"]",pf(t)}}finally{oo(t)}}}}function oo(t,e){if(t.g){gf(t);const n=t.g,s=t.C[0]?_r:null;t.g=null,t.C=null,e||je(t,"ready");try{n.onreadystatechange=s}catch{}}}function gf(t){t.g&&t.K&&(t.g.ontimeout=null),t.A&&($.clearTimeout(t.A),t.A=null)}function $t(t){return t.g?t.g.readyState:0}M.aa=function(){try{return 2<$t(this)?this.g.status:-1}catch{return-1}};M.fa=function(){try{return this.g?this.g.responseText:""}catch{return""}};M.Sa=function(t){if(this.g){var e=this.g.responseText;return t&&e.indexOf(t)==0&&(e=e.substring(t.length)),pb(e)}};function ou(t){try{if(!t.g)return null;if("response"in t.g)return t.g.response;switch(t.J){case ff:case"text":return t.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in t.g)return t.g.mozResponseArrayBuffer}return null}catch{return null}}M.Ea=function(){return this.m};M.Oa=function(){return typeof this.j=="string"?this.j:String(this.j)};function yf(t){let e="";return pl(t,function(n,s){e+=s,e+=":",e+=n,e+=`\r
`}),e}function Al(t,e,n){e:{for(s in n){var s=!1;break e}s=!0}s||(n=yf(n),typeof t=="string"?n!=null&&encodeURIComponent(String(n)):we(t,e,n))}function ks(t,e,n){return n&&n.internalChannelParams&&n.internalChannelParams[t]||e}function vf(t){this.Ca=0,this.i=[],this.j=new Zr,this.ka=this.sa=this.F=this.V=this.g=this.za=this.D=this.ia=this.o=this.S=this.s=null,this.ab=this.U=0,this.Za=ks("failFast",!1,t),this.L=this.v=this.u=this.m=this.l=null,this.Y=!0,this.pa=this.Ba=this.T=-1,this.Z=this.A=this.C=0,this.Xa=ks("baseRetryDelayMs",5e3,t),this.bb=ks("retryDelaySeedMs",1e4,t),this.$a=ks("forwardChannelMaxRetries",2,t),this.ta=ks("forwardChannelRequestTimeoutMs",2e4,t),this.ra=t&&t.xmlHttpFactory||void 0,this.Da=t&&t.Zb||!1,this.J=void 0,this.H=t&&t.supportsCrossDomainXhr||!1,this.I="",this.h=new af(t&&t.concurrentRequestLimit),this.Fa=new hb,this.O=t&&t.fastHandshake||!1,this.N=t&&t.encodeInitMessageHeaders||!1,this.O&&this.N&&(this.N=!1),this.Ya=t&&t.Xb||!1,t&&t.Aa&&this.j.Aa(),t&&t.forceLongPolling&&(this.Y=!1),this.$=!this.O&&this.Y&&t&&t.detectBufferingProxy||!1,this.ja=void 0,this.P=0,this.K=!1,this.la=this.B=null}M=vf.prototype;M.ma=8;M.G=1;function Pl(t){if(wf(t),t.G==3){var e=t.U++,n=Yt(t.F);we(n,"SID",t.I),we(n,"RID",e),we(n,"TYPE","terminate"),Si(t,n),e=new _i(t,t.j,e,void 0),e.K=2,e.v=io(Yt(n)),n=!1,$.navigator&&$.navigator.sendBeacon&&(n=$.navigator.sendBeacon(e.v.toString(),"")),!n&&$.Image&&(new Image().src=e.v,n=!0),n||(e.g=Cf(e.l,null),e.g.da(e.v)),e.F=Date.now(),Ei(e)}Sf(t)}function ao(t){t.g&&(Nl(t),t.g.cancel(),t.g=null)}function wf(t){ao(t),t.u&&($.clearTimeout(t.u),t.u=null),Cr(t),t.h.cancel(),t.m&&(typeof t.m=="number"&&$.clearTimeout(t.m),t.m=null)}function lo(t){lf(t.h)||t.m||(t.m=!0,Bd(t.Ja,t),t.C=0)}function vb(t,e){return cf(t.h)>=t.h.j-(t.m?1:0)?!1:t.m?(t.i=e.D.concat(t.i),!0):t.G==1||t.G==2||t.C>=(t.Za?0:t.$a)?!1:(t.m=wi(Qe(t.Ja,t,e),Tf(t,t.C)),t.C++,!0)}M.Ja=function(t){if(this.m)if(this.m=null,this.G==1){if(!t){this.U=Math.floor(1e5*Math.random()),t=this.U++;const i=new _i(this,this.j,t,void 0);let r=this.s;if(this.S&&(r?(r=Rd(r),Od(r,this.S)):r=this.S),this.o!==null||this.N||(i.H=r,r=null),this.O)e:{for(var e=0,n=0;n<this.i.length;n++){t:{var s=this.i[n];if("__data__"in s.g&&(s=s.g.__data__,typeof s=="string")){s=s.length;break t}s=void 0}if(s===void 0)break;if(e+=s,4096<e){e=n;break e}if(e===4096||n===this.i.length-1){e=n+1;break e}}e=1e3}else e=1e3;e=bf(this,i,e),n=Yt(this.F),we(n,"RID",t),we(n,"CVER",22),this.D&&we(n,"X-HTTP-Session-Id",this.D),Si(this,n),r&&(this.N?e="headers="+encodeURIComponent(String(yf(r)))+"&"+e:this.o&&Al(n,this.o,r)),Sl(this.h,i),this.Ya&&we(n,"TYPE","init"),this.O?(we(n,"$req",e),we(n,"SID","null"),i.Z=!0,Ta(i,n,null)):Ta(i,n,e),this.G=2}}else this.G==3&&(t?au(this,t):this.i.length==0||lf(this.h)||au(this))};function au(t,e){var n;e?n=e.m:n=t.U++;const s=Yt(t.F);we(s,"SID",t.I),we(s,"RID",n),we(s,"AID",t.T),Si(t,s),t.o&&t.s&&Al(s,t.o,t.s),n=new _i(t,t.j,n,t.C+1),t.o===null&&(n.H=t.s),e&&(t.i=e.D.concat(t.i)),e=bf(t,n,1e3),n.setTimeout(Math.round(.5*t.ta)+Math.round(.5*t.ta*Math.random())),Sl(t.h,n),Ta(n,s,e)}function Si(t,e){t.ia&&pl(t.ia,function(n,s){we(e,s,n)}),t.l&&tf({},function(n,s){we(e,s,n)})}function bf(t,e,n){n=Math.min(t.i.length,n);var s=t.l?Qe(t.l.Ra,t.l,t):null;e:{var i=t.i;let r=-1;for(;;){const o=["count="+n];r==-1?0<n?(r=i[0].h,o.push("ofs="+r)):r=0:o.push("ofs="+r);let a=!0;for(let l=0;l<n;l++){let c=i[l].h;const u=i[l].g;if(c-=r,0>c)r=Math.max(0,i[l].h-100),a=!1;else try{db(u,o,"req"+c+"_")}catch{s&&s(u)}}if(a){s=o.join("&");break e}}}return t=t.i.splice(0,n),e.D=t,s}function _f(t){t.g||t.u||(t.Z=1,Bd(t.Ia,t),t.A=0)}function Dl(t){return t.g||t.u||3<=t.A?!1:(t.Z++,t.u=wi(Qe(t.Ia,t),Tf(t,t.A)),t.A++,!0)}M.Ia=function(){if(this.u=null,Ef(this),this.$&&!(this.K||this.g==null||0>=this.P)){var t=2*this.P;this.j.info("BP detection timer enabled: "+t),this.B=wi(Qe(this.eb,this),t)}};M.eb=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.L=!1,this.K=!0,tt(10),ao(this),Ef(this))};function Nl(t){t.B!=null&&($.clearTimeout(t.B),t.B=null)}function Ef(t){t.g=new _i(t,t.j,"rpc",t.Z),t.o===null&&(t.g.H=t.s),t.g.N=0;var e=Yt(t.sa);we(e,"RID","rpc"),we(e,"SID",t.I),we(e,"CI",t.L?"0":"1"),we(e,"AID",t.T),we(e,"TYPE","xmlhttp"),Si(t,e),t.o&&t.s&&Al(e,t.o,t.s),t.J&&t.g.setTimeout(t.J);var n=t.g;t=t.ka,n.K=1,n.v=io(Yt(e)),n.s=null,n.P=!0,Xd(n,t)}M.cb=function(){this.v!=null&&(this.v=null,ao(this),Dl(this),tt(19))};function Cr(t){t.v!=null&&($.clearTimeout(t.v),t.v=null)}function If(t,e){var n=null;if(t.g==e){Cr(t),Nl(t),t.g=null;var s=2}else if(ka(t.h,e))n=e.D,uf(t.h,e),s=1;else return;if(t.G!=0){if(t.pa=e.Y,e.i)if(s==1){n=e.s?e.s.length:0,e=Date.now()-e.F;var i=t.C;s=eo(),je(s,new Wd(s,n)),lo(t)}else _f(t);else if(i=e.o,i==3||i==0&&0<t.pa||!(s==1&&vb(t,e)||s==2&&Dl(t)))switch(n&&0<n.length&&(e=t.h,e.i=e.i.concat(n)),i){case 1:An(t,5);break;case 4:An(t,10);break;case 3:An(t,6);break;default:An(t,2)}}}function Tf(t,e){let n=t.Xa+Math.floor(Math.random()*t.bb);return t.l||(n*=2),n*e}function An(t,e){if(t.j.info("Error code "+e),e==2){var n=null;t.l&&(n=null);var s=Qe(t.kb,t);n||(n=new Nn("//www.google.com/images/cleardot.gif"),$.location&&$.location.protocol=="http"||Sr(n,"https"),io(n)),fb(n.toString(),s)}else tt(2);t.G=0,t.l&&t.l.va(e),Sf(t),wf(t)}M.kb=function(t){t?(this.j.info("Successfully pinged google.com"),tt(2)):(this.j.info("Failed to ping google.com"),tt(1))};function Sf(t){if(t.G=0,t.la=[],t.l){const e=hf(t.h);(e.length!=0||t.i.length!=0)&&(Yc(t.la,e),Yc(t.la,t.i),t.h.i.length=0,dl(t.i),t.i.length=0),t.l.ua()}}function kf(t,e,n){var s=n instanceof Nn?Yt(n):new Nn(n,void 0);if(s.g!="")e&&(s.g=e+"."+s.g),kr(s,s.m);else{var i=$.location;s=i.protocol,e=e?e+"."+i.hostname:i.hostname,i=+i.port;var r=new Nn(null,void 0);s&&Sr(r,s),e&&(r.g=e),i&&kr(r,i),n&&(r.l=n),s=r}return n=t.D,e=t.za,n&&e&&we(s,n,e),we(s,"VER",t.ma),Si(t,s),s}function Cf(t,e,n){if(e&&!t.H)throw Error("Can't create secondary domain capable XhrIo object.");return e=n&&t.Da&&!t.ra?new _e(new Ii({jb:!0})):new _e(t.ra),e.Ka(t.H),e}function Af(){}M=Af.prototype;M.xa=function(){};M.wa=function(){};M.va=function(){};M.ua=function(){};M.Ra=function(){};function Ar(){if(as&&!(10<=Number(Mw)))throw Error("Environmental error: no available transport.")}Ar.prototype.g=function(t,e){return new mt(t,e)};function mt(t,e){Fe.call(this),this.g=new vf(e),this.l=t,this.h=e&&e.messageUrlParams||null,t=e&&e.messageHeaders||null,e&&e.clientProtocolHeaderRequired&&(t?t["X-Client-Protocol"]="webchannel":t={"X-Client-Protocol":"webchannel"}),this.g.s=t,t=e&&e.initMessageHeaders||null,e&&e.messageContentType&&(t?t["X-WebChannel-Content-Type"]=e.messageContentType:t={"X-WebChannel-Content-Type":e.messageContentType}),e&&e.ya&&(t?t["X-WebChannel-Client-Profile"]=e.ya:t={"X-WebChannel-Client-Profile":e.ya}),this.g.S=t,(t=e&&e.Yb)&&!Er(t)&&(this.g.o=t),this.A=e&&e.supportsCrossDomainXhr||!1,this.v=e&&e.sendRawJson||!1,(e=e&&e.httpSessionIdParam)&&!Er(e)&&(this.g.D=e,t=this.h,t!==null&&e in t&&(t=this.h,e in t&&delete t[e])),this.j=new ws(this)}ze(mt,Fe);mt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.H=!0);var t=this.g,e=this.l,n=this.h||void 0;tt(0),t.V=e,t.ia=n||{},t.L=t.Y,t.F=kf(t,null,t.V),lo(t)};mt.prototype.close=function(){Pl(this.g)};mt.prototype.u=function(t){var e=this.g;if(typeof t=="string"){var n={};n.__data__=t,t=n}else this.v&&(n={},n.__data__=wl(t),t=n);e.i.push(new cb(e.ab++,t)),e.G==3&&lo(e)};mt.prototype.M=function(){this.g.l=null,delete this.j,Pl(this.g),delete this.g,mt.X.M.call(this)};function Pf(t){Il.call(this);var e=t.__sm__;if(e){e:{for(const n in e){t=n;break e}t=void 0}(this.i=t)&&(t=this.i,e=e!==null&&t in e?e[t]:void 0),this.data=e}else this.data=t}ze(Pf,Il);function Df(){Tl.call(this),this.status=1}ze(Df,Tl);function ws(t){this.g=t}ze(ws,Af);ws.prototype.xa=function(){je(this.g,"a")};ws.prototype.wa=function(t){je(this.g,new Pf(t))};ws.prototype.va=function(t){je(this.g,new Df)};ws.prototype.ua=function(){je(this.g,"b")};Ar.prototype.createWebChannel=Ar.prototype.g;mt.prototype.send=mt.prototype.u;mt.prototype.open=mt.prototype.m;mt.prototype.close=mt.prototype.close;to.NO_ERROR=0;to.TIMEOUT=8;to.HTTP_ERROR=6;Gd.COMPLETE="complete";Qd.EventType=bi;bi.OPEN="a";bi.CLOSE="b";bi.ERROR="c";bi.MESSAGE="d";Fe.prototype.listen=Fe.prototype.N;_e.prototype.listenOnce=_e.prototype.O;_e.prototype.getLastError=_e.prototype.Oa;_e.prototype.getLastErrorCode=_e.prototype.Ea;_e.prototype.getStatus=_e.prototype.aa;_e.prototype.getResponseJson=_e.prototype.Sa;_e.prototype.getResponseText=_e.prototype.fa;_e.prototype.send=_e.prototype.da;_e.prototype.setWithCredentials=_e.prototype.Ka;var wb=function(){return new Ar},bb=function(){return eo()},Wo=to,_b=Gd,Eb=jn,lu={sb:0,vb:1,wb:2,Pb:3,Ub:4,Rb:5,Sb:6,Qb:7,Ob:8,Tb:9,PROXY:10,NOPROXY:11,Mb:12,Ib:13,Jb:14,Hb:15,Kb:16,Lb:17,ob:18,nb:19,pb:20},Ib=Ii,Qi=Qd,Tb=_e;const cu="@firebase/firestore";/**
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
 */class Ke{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ke.UNAUTHENTICATED=new Ke(null),Ke.GOOGLE_CREDENTIALS=new Ke("google-credentials-uid"),Ke.FIRST_PARTY=new Ke("first-party-uid"),Ke.MOCK_USER=new Ke("mock-user");/**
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
 */let bs="9.17.2";/**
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
 */const Un=new Za("@firebase/firestore");function uu(){return Un.logLevel}function F(t,...e){if(Un.logLevel<=oe.DEBUG){const n=e.map(Rl);Un.debug(`Firestore (${bs}): ${t}`,...n)}}function Xt(t,...e){if(Un.logLevel<=oe.ERROR){const n=e.map(Rl);Un.error(`Firestore (${bs}): ${t}`,...n)}}function Ca(t,...e){if(Un.logLevel<=oe.WARN){const n=e.map(Rl);Un.warn(`Firestore (${bs}): ${t}`,...n)}}function Rl(t){if(typeof t=="string")return t;try{return e=t,JSON.stringify(e)}catch{return t}/**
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
 */function K(t="Unexpected state"){const e=`FIRESTORE (${bs}) INTERNAL ASSERTION FAILED: `+t;throw Xt(e),new Error(e)}function pe(t,e){t||K()}function Y(t,e){return t}/**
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
 */const I={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class N extends jt{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class hn{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class Nf{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Sb{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Ke.UNAUTHENTICATED))}shutdown(){}}class kb{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class Cb{constructor(e){this.t=e,this.currentUser=Ke.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){let s=this.i;const i=l=>this.i!==s?(s=this.i,n(l)):Promise.resolve();let r=new hn;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new hn,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const l=r;e.enqueueRetryable(async()=>{await l.promise,await i(this.currentUser)})},a=l=>{F("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.auth.addAuthTokenListener(this.o),o()};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(F("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new hn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(s=>this.i!==e?(F("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(pe(typeof s.accessToken=="string"),new Nf(s.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const e=this.auth&&this.auth.getUid();return pe(e===null||typeof e=="string"),new Ke(e)}}class Ab{constructor(e,n,s,i){this.h=e,this.l=n,this.m=s,this.g=i,this.type="FirstParty",this.user=Ke.FIRST_PARTY,this.p=new Map}I(){return this.g?this.g():(pe(!(typeof this.h!="object"||this.h===null||!this.h.auth||!this.h.auth.getAuthHeaderValueForFirstParty)),this.h.auth.getAuthHeaderValueForFirstParty([]))}get headers(){this.p.set("X-Goog-AuthUser",this.l);const e=this.I();return e&&this.p.set("Authorization",e),this.m&&this.p.set("X-Goog-Iam-Authorization-Token",this.m),this.p}}class Pb{constructor(e,n,s,i){this.h=e,this.l=n,this.m=s,this.g=i}getToken(){return Promise.resolve(new Ab(this.h,this.l,this.m,this.g))}start(e,n){e.enqueueRetryable(()=>n(Ke.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Db{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Nb{constructor(e){this.T=e,this.forceRefresh=!1,this.appCheck=null,this.A=null}start(e,n){const s=r=>{r.error!=null&&F("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);const o=r.token!==this.A;return this.A=r.token,F("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable(()=>s(r))};const i=r=>{F("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.appCheck.addTokenListener(this.o)};this.T.onInit(r=>i(r)),setTimeout(()=>{if(!this.appCheck){const r=this.T.getImmediate({optional:!0});r?i(r):F("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(pe(typeof n.token=="string"),this.A=n.token,new Db(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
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
 */function Rb(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let s=0;s<t;s++)n[s]=Math.floor(256*Math.random());return n}/**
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
 */class Rf{static R(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/e.length)*e.length;let s="";for(;s.length<20;){const i=Rb(40);for(let r=0;r<i.length;++r)s.length<20&&i[r]<n&&(s+=e.charAt(i[r]%e.length))}return s}}function le(t,e){return t<e?-1:t>e?1:0}function ls(t,e,n){return t.length===e.length&&t.every((s,i)=>n(s,e[i]))}/**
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
 */class Re{constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new N(I.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new N(I.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<-62135596800)throw new N(I.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new N(I.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Re.fromMillis(Date.now())}static fromDate(e){return Re.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),s=Math.floor(1e6*(e-1e3*n));return new Re(n,s)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?le(this.nanoseconds,e.nanoseconds):le(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class Q{constructor(e){this.timestamp=e}static fromTimestamp(e){return new Q(e)}static min(){return new Q(new Re(0,0))}static max(){return new Q(new Re(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class ei{constructor(e,n,s){n===void 0?n=0:n>e.length&&K(),s===void 0?s=e.length-n:s>e.length-n&&K(),this.segments=e,this.offset=n,this.len=s}get length(){return this.len}isEqual(e){return ei.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof ei?e.forEach(s=>{n.push(s)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,s=this.limit();n<s;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const s=Math.min(e.length,n.length);for(let i=0;i<s;i++){const r=e.get(i),o=n.get(i);if(r<o)return-1;if(r>o)return 1}return e.length<n.length?-1:e.length>n.length?1:0}}class ye extends ei{construct(e,n,s){return new ye(e,n,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}static fromString(...e){const n=[];for(const s of e){if(s.indexOf("//")>=0)throw new N(I.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);n.push(...s.split("/").filter(i=>i.length>0))}return new ye(n)}static emptyPath(){return new ye([])}}const Ob=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class We extends ei{construct(e,n,s){return new We(e,n,s)}static isValidIdentifier(e){return Ob.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),We.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new We(["__name__"])}static fromServerFormat(e){const n=[];let s="",i=0;const r=()=>{if(s.length===0)throw new N(I.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(s),s=""};let o=!1;for(;i<e.length;){const a=e[i];if(a==="\\"){if(i+1===e.length)throw new N(I.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new N(I.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,i+=2}else a==="`"?(o=!o,i++):a!=="."||o?(s+=a,i++):(r(),i++)}if(r(),o)throw new N(I.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new We(n)}static emptyPath(){return new We([])}}/**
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
 */class B{constructor(e){this.path=e}static fromPath(e){return new B(ye.fromString(e))}static fromName(e){return new B(ye.fromString(e).popFirst(5))}static empty(){return new B(ye.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ye.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return ye.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new B(new ye(e.slice()))}}function Lb(t,e){const n=t.toTimestamp().seconds,s=t.toTimestamp().nanoseconds+1,i=Q.fromTimestamp(s===1e9?new Re(n+1,0):new Re(n,s));return new pn(i,B.empty(),e)}function Mb(t){return new pn(t.readTime,t.key,-1)}class pn{constructor(e,n,s){this.readTime=e,this.documentKey=n,this.largestBatchId=s}static min(){return new pn(Q.min(),B.empty(),-1)}static max(){return new pn(Q.max(),B.empty(),-1)}}function Ub(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=B.comparator(t.documentKey,e.documentKey),n!==0?n:le(t.largestBatchId,e.largestBatchId))}/**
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
 */const Fb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Vb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function ki(t){if(t.code!==I.FAILED_PRECONDITION||t.message!==Fb)throw t;F("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class T{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&K(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new T((s,i)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(s,i)},this.catchCallback=r=>{this.wrapFailure(n,r).next(s,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof T?n:T.resolve(n)}catch(n){return T.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):T.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):T.reject(n)}static resolve(e){return new T((n,s)=>{n(e)})}static reject(e){return new T((n,s)=>{s(e)})}static waitFor(e){return new T((n,s)=>{let i=0,r=0,o=!1;e.forEach(a=>{++i,a.next(()=>{++r,o&&r===i&&n()},l=>s(l))}),o=!0,r===i&&n()})}static or(e){let n=T.resolve(!1);for(const s of e)n=n.next(i=>i?T.resolve(i):s());return n}static forEach(e,n){const s=[];return e.forEach((i,r)=>{s.push(n.call(this,i,r))}),this.waitFor(s)}static mapArray(e,n){return new T((s,i)=>{const r=e.length,o=new Array(r);let a=0;for(let l=0;l<r;l++){const c=l;n(e[c]).next(u=>{o[c]=u,++a,a===r&&s(o)},u=>i(u))}})}static doWhile(e,n){return new T((s,i)=>{const r=()=>{e()===!0?n().next(()=>{r()},i):s()};r()})}}function Ci(t){return t.name==="IndexedDbTransactionError"}/**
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
 */class Ol{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=s=>this.ut(s),this.ct=s=>n.writeSequenceNumber(s))}ut(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ct&&this.ct(e),e}}Ol.at=-1;/**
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
 */class xb{constructor(e,n,s,i,r,o,a,l){this.databaseId=e,this.appId=n,this.persistenceKey=s,this.host=i,this.ssl=r,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.useFetchStreams=l}}class ti{constructor(e,n){this.projectId=e,this.database=n||"(default)"}static empty(){return new ti("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof ti&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */function hu(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function qn(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Of(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */function co(t){return t==null}function Pr(t){return t===0&&1/t==-1/0}function Bb(t){return typeof t=="number"&&Number.isInteger(t)&&!Pr(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */class jb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Je{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw i instanceof DOMException?new jb("Invalid base64 string: "+i):i}}(e);return new Je(n)}static fromUint8Array(e){const n=function(s){let i="";for(let r=0;r<s.length;++r)i+=String.fromCharCode(s[r]);return i}(e);return new Je(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return e=this.binaryString,btoa(e);var e}toUint8Array(){return function(e){const n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return le(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Je.EMPTY_BYTE_STRING=new Je("");const qb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function mn(t){if(pe(!!t),typeof t=="string"){let e=0;const n=qb.exec(t);if(pe(!!n),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const s=new Date(t);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:Ae(t.seconds),nanos:Ae(t.nanos)}}function Ae(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function cs(t){return typeof t=="string"?Je.fromBase64String(t):Je.fromUint8Array(t)}/**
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
 */function Lf(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function Mf(t){const e=t.mapValue.fields.__previous_value__;return Lf(e)?Mf(e):e}function ni(t){const e=mn(t.mapValue.fields.__local_write_time__.timestampValue);return new Re(e.seconds,e.nanos)}/**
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
 */const Yi={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function Fn(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Lf(t)?4:zb(t)?9007199254740991:10:K()}function Mt(t,e){if(t===e)return!0;const n=Fn(t);if(n!==Fn(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return ni(t).isEqual(ni(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const r=mn(s.timestampValue),o=mn(i.timestampValue);return r.seconds===o.seconds&&r.nanos===o.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return cs(s.bytesValue).isEqual(cs(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Ae(s.geoPointValue.latitude)===Ae(i.geoPointValue.latitude)&&Ae(s.geoPointValue.longitude)===Ae(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ae(s.integerValue)===Ae(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const r=Ae(s.doubleValue),o=Ae(i.doubleValue);return r===o?Pr(r)===Pr(o):isNaN(r)&&isNaN(o)}return!1}(t,e);case 9:return ls(t.arrayValue.values||[],e.arrayValue.values||[],Mt);case 10:return function(s,i){const r=s.mapValue.fields||{},o=i.mapValue.fields||{};if(hu(r)!==hu(o))return!1;for(const a in r)if(r.hasOwnProperty(a)&&(o[a]===void 0||!Mt(r[a],o[a])))return!1;return!0}(t,e);default:return K()}}function si(t,e){return(t.values||[]).find(n=>Mt(n,e))!==void 0}function us(t,e){if(t===e)return 0;const n=Fn(t),s=Fn(e);if(n!==s)return le(n,s);switch(n){case 0:case 9007199254740991:return 0;case 1:return le(t.booleanValue,e.booleanValue);case 2:return function(i,r){const o=Ae(i.integerValue||i.doubleValue),a=Ae(r.integerValue||r.doubleValue);return o<a?-1:o>a?1:o===a?0:isNaN(o)?isNaN(a)?0:-1:1}(t,e);case 3:return du(t.timestampValue,e.timestampValue);case 4:return du(ni(t),ni(e));case 5:return le(t.stringValue,e.stringValue);case 6:return function(i,r){const o=cs(i),a=cs(r);return o.compareTo(a)}(t.bytesValue,e.bytesValue);case 7:return function(i,r){const o=i.split("/"),a=r.split("/");for(let l=0;l<o.length&&l<a.length;l++){const c=le(o[l],a[l]);if(c!==0)return c}return le(o.length,a.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,r){const o=le(Ae(i.latitude),Ae(r.latitude));return o!==0?o:le(Ae(i.longitude),Ae(r.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return function(i,r){const o=i.values||[],a=r.values||[];for(let l=0;l<o.length&&l<a.length;++l){const c=us(o[l],a[l]);if(c)return c}return le(o.length,a.length)}(t.arrayValue,e.arrayValue);case 10:return function(i,r){if(i===Yi.mapValue&&r===Yi.mapValue)return 0;if(i===Yi.mapValue)return 1;if(r===Yi.mapValue)return-1;const o=i.fields||{},a=Object.keys(o),l=r.fields||{},c=Object.keys(l);a.sort(),c.sort();for(let u=0;u<a.length&&u<c.length;++u){const h=le(a[u],c[u]);if(h!==0)return h;const d=us(o[a[u]],l[c[u]]);if(d!==0)return d}return le(a.length,c.length)}(t.mapValue,e.mapValue);default:throw K()}}function du(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return le(t,e);const n=mn(t),s=mn(e),i=le(n.seconds,s.seconds);return i!==0?i:le(n.nanos,s.nanos)}function hs(t){return Aa(t)}function Aa(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(s){const i=mn(s);return`time(${i.seconds},${i.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?cs(t.bytesValue).toBase64():"referenceValue"in t?(n=t.referenceValue,B.fromName(n).toString()):"geoPointValue"in t?`geo(${(e=t.geoPointValue).latitude},${e.longitude})`:"arrayValue"in t?function(s){let i="[",r=!0;for(const o of s.values||[])r?r=!1:i+=",",i+=Aa(o);return i+"]"}(t.arrayValue):"mapValue"in t?function(s){const i=Object.keys(s.fields||{}).sort();let r="{",o=!0;for(const a of i)o?o=!1:r+=",",r+=`${a}:${Aa(s.fields[a])}`;return r+"}"}(t.mapValue):K();var e,n}function fu(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Pa(t){return!!t&&"integerValue"in t}function Ll(t){return!!t&&"arrayValue"in t}function pu(t){return!!t&&"nullValue"in t}function mu(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function rr(t){return!!t&&"mapValue"in t}function Us(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return qn(t.mapValue.fields,(n,s)=>e.mapValue.fields[n]=Us(s)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Us(t.arrayValue.values[n]);return e}return Object.assign({},t)}function zb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class Dr{constructor(e,n){this.position=e,this.inclusive=n}}function gu(t,e,n){let s=0;for(let i=0;i<t.position.length;i++){const r=e[i],o=t.position[i];if(r.field.isKeyField()?s=B.comparator(B.fromName(o.referenceValue),n.key):s=us(o,n.data.field(r.field)),r.dir==="desc"&&(s*=-1),s!==0)break}return s}function yu(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Mt(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class Uf{}class Pe extends Uf{constructor(e,n,s){super(),this.field=e,this.op=n,this.value=s}static create(e,n,s){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,s):new Kb(e,n,s):n==="array-contains"?new Gb(e,s):n==="in"?new Qb(e,s):n==="not-in"?new Yb(e,s):n==="array-contains-any"?new Xb(e,s):new Pe(e,n,s)}static createKeyFieldInFilter(e,n,s){return n==="in"?new $b(e,s):new Wb(e,s)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&this.matchesComparison(us(n,this.value)):n!==null&&Fn(this.value)===Fn(n)&&this.matchesComparison(us(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return K()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}getFirstInequalityField(){return this.isInequality()?this.field:null}}class St extends Uf{constructor(e,n){super(),this.filters=e,this.op=n,this.ft=null}static create(e,n){return new St(e,n)}matches(e){return Ff(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.ft!==null||(this.ft=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.ft}getFilters(){return Object.assign([],this.filters)}getFirstInequalityField(){const e=this.dt(n=>n.isInequality());return e!==null?e.field:null}dt(e){for(const n of this.getFlattenedFilters())if(e(n))return n;return null}}function Ff(t){return t.op==="and"}function Vf(t){return Hb(t)&&Ff(t)}function Hb(t){for(const e of t.filters)if(e instanceof St)return!1;return!0}function Da(t){if(t instanceof Pe)return t.field.canonicalString()+t.op.toString()+hs(t.value);if(Vf(t))return t.filters.map(e=>Da(e)).join(",");{const e=t.filters.map(n=>Da(n)).join(",");return`${t.op}(${e})`}}function xf(t,e){return t instanceof Pe?function(n,s){return s instanceof Pe&&n.op===s.op&&n.field.isEqual(s.field)&&Mt(n.value,s.value)}(t,e):t instanceof St?function(n,s){return s instanceof St&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,r,o)=>i&&xf(r,s.filters[o]),!0):!1}(t,e):void K()}function Bf(t){return t instanceof Pe?function(e){return`${e.field.canonicalString()} ${e.op} ${hs(e.value)}`}(t):t instanceof St?function(e){return e.op.toString()+" {"+e.getFilters().map(Bf).join(" ,")+"}"}(t):"Filter"}class Kb extends Pe{constructor(e,n,s){super(e,n,s),this.key=B.fromName(s.referenceValue)}matches(e){const n=B.comparator(e.key,this.key);return this.matchesComparison(n)}}class $b extends Pe{constructor(e,n){super(e,"in",n),this.keys=jf("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class Wb extends Pe{constructor(e,n){super(e,"not-in",n),this.keys=jf("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function jf(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(s=>B.fromName(s.referenceValue))}class Gb extends Pe{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Ll(n)&&si(n.arrayValue,this.value)}}class Qb extends Pe{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&si(this.value.arrayValue,n)}}class Yb extends Pe{constructor(e,n){super(e,"not-in",n)}matches(e){if(si(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&!si(this.value.arrayValue,n)}}class Xb extends Pe{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Ll(n)||!n.arrayValue.values)&&n.arrayValue.values.some(s=>si(this.value.arrayValue,s))}}/**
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
 */class Fs{constructor(e,n="asc"){this.field=e,this.dir=n}}function Jb(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Le{constructor(e,n){this.comparator=e,this.root=n||xe.EMPTY}insert(e,n){return new Le(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,xe.BLACK,null,null))}remove(e){return new Le(this.comparator,this.root.remove(e,this.comparator).copy(null,null,xe.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return n.value;s<0?n=n.left:s>0&&(n=n.right)}return null}indexOf(e){let n=0,s=this.root;for(;!s.isEmpty();){const i=this.comparator(e,s.key);if(i===0)return n+s.left.size;i<0?s=s.left:(n+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,s)=>(e(n,s),!1))}toString(){const e=[];return this.inorderTraversal((n,s)=>(e.push(`${n}:${s}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Xi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Xi(this.root,e,this.comparator,!1)}getReverseIterator(){return new Xi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Xi(this.root,e,this.comparator,!0)}}class Xi{constructor(e,n,s,i){this.isReverse=i,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=n?s(e.key,n):1,n&&i&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class xe{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??xe.RED,this.left=i??xe.EMPTY,this.right=r??xe.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,s,i,r){return new xe(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return xe.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let s,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return xe.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,xe.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,xe.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw K();const e=this.left.check();if(e!==this.right.check())throw K();return e+(this.isRed()?0:1)}}xe.EMPTY=null,xe.RED=!0,xe.BLACK=!1;xe.EMPTY=new class{constructor(){this.size=0}get key(){throw K()}get value(){throw K()}get color(){throw K()}get left(){throw K()}get right(){throw K()}copy(t,e,n,s,i){return this}insert(t,e,n){return new xe(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Oe{constructor(e){this.comparator=e,this.data=new Le(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,s)=>(e(n),!1))}forEachInRange(e,n){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const i=s.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let s;for(s=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new vu(this.data.getIterator())}getIteratorFrom(e){return new vu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(s=>{n=n.add(s)}),n}isEqual(e){if(!(e instanceof Oe)||this.size!==e.size)return!1;const n=this.data.getIterator(),s=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,r=s.getNext().key;if(this.comparator(i,r)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Oe(this.comparator);return n.data=e,n}}class vu{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class ft{constructor(e){this.fields=e,e.sort(We.comparator)}static empty(){return new ft([])}unionWith(e){let n=new Oe(We.comparator);for(const s of this.fields)n=n.add(s);for(const s of e)n=n.add(s);return new ft(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return ls(this.fields,e.fields,(n,s)=>n.isEqual(s))}}/**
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
 */class lt{constructor(e){this.value=e}static empty(){return new lt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let s=0;s<e.length-1;++s)if(n=(n.mapValue.fields||{})[e.get(s)],!rr(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Us(n)}setAll(e){let n=We.emptyPath(),s={},i=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,s,i),s={},i=[],n=a.popLast()}o?s[a.lastSegment()]=Us(o):i.push(a.lastSegment())});const r=this.getFieldsMap(n);this.applyChanges(r,s,i)}delete(e){const n=this.field(e.popLast());rr(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Mt(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let s=0;s<e.length;++s){let i=n.mapValue.fields[e.get(s)];rr(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(s)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,s){qn(n,(i,r)=>e[i]=r);for(const i of s)delete e[i]}clone(){return new lt(Us(this.value))}}function qf(t){const e=[];return qn(t.fields,(n,s)=>{const i=new We([n]);if(rr(s)){const r=qf(s.mapValue).fields;if(r.length===0)e.push(i);else for(const o of r)e.push(i.child(o))}else e.push(i)}),new ft(e)}/**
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
 */class $e{constructor(e,n,s,i,r,o,a){this.key=e,this.documentType=n,this.version=s,this.readTime=i,this.createTime=r,this.data=o,this.documentState=a}static newInvalidDocument(e){return new $e(e,0,Q.min(),Q.min(),Q.min(),lt.empty(),0)}static newFoundDocument(e,n,s,i){return new $e(e,1,n,Q.min(),s,i,0)}static newNoDocument(e,n){return new $e(e,2,n,Q.min(),Q.min(),lt.empty(),0)}static newUnknownDocument(e,n){return new $e(e,3,n,Q.min(),Q.min(),lt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(Q.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Q.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof $e&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new $e(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Zb{constructor(e,n=null,s=[],i=[],r=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=s,this.filters=i,this.limit=r,this.startAt=o,this.endAt=a,this._t=null}}function wu(t,e=null,n=[],s=[],i=null,r=null,o=null){return new Zb(t,e,n,s,i,r,o)}function Ml(t){const e=Y(t);if(e._t===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(s=>Da(s)).join(","),n+="|ob:",n+=e.orderBy.map(s=>function(i){return i.field.canonicalString()+i.dir}(s)).join(","),co(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(s=>hs(s)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(s=>hs(s)).join(",")),e._t=n}return e._t}function Ul(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!Jb(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!xf(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!yu(t.startAt,e.startAt)&&yu(t.endAt,e.endAt)}function Na(t){return B.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */class Ai{constructor(e,n=null,s=[],i=[],r=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=s,this.filters=i,this.limit=r,this.limitType=o,this.startAt=a,this.endAt=l,this.wt=null,this.gt=null,this.startAt,this.endAt}}function e_(t,e,n,s,i,r,o,a){return new Ai(t,e,n,s,i,r,o,a)}function Fl(t){return new Ai(t)}function bu(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function zf(t){return t.explicitOrderBy.length>0?t.explicitOrderBy[0].field:null}function Vl(t){for(const e of t.filters){const n=e.getFirstInequalityField();if(n!==null)return n}return null}function Hf(t){return t.collectionGroup!==null}function ns(t){const e=Y(t);if(e.wt===null){e.wt=[];const n=Vl(e),s=zf(e);if(n!==null&&s===null)n.isKeyField()||e.wt.push(new Fs(n)),e.wt.push(new Fs(We.keyField(),"asc"));else{let i=!1;for(const r of e.explicitOrderBy)e.wt.push(r),r.field.isKeyField()&&(i=!0);if(!i){const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";e.wt.push(new Fs(We.keyField(),r))}}}return e.wt}function Jt(t){const e=Y(t);if(!e.gt)if(e.limitType==="F")e.gt=wu(e.path,e.collectionGroup,ns(e),e.filters,e.limit,e.startAt,e.endAt);else{const n=[];for(const r of ns(e)){const o=r.dir==="desc"?"asc":"desc";n.push(new Fs(r.field,o))}const s=e.endAt?new Dr(e.endAt.position,e.endAt.inclusive):null,i=e.startAt?new Dr(e.startAt.position,e.startAt.inclusive):null;e.gt=wu(e.path,e.collectionGroup,n,e.filters,e.limit,s,i)}return e.gt}function Ra(t,e){e.getFirstInequalityField(),Vl(t);const n=t.filters.concat([e]);return new Ai(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function Oa(t,e,n){return new Ai(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function uo(t,e){return Ul(Jt(t),Jt(e))&&t.limitType===e.limitType}function Kf(t){return`${Ml(Jt(t))}|lt:${t.limitType}`}function La(t){return`Query(target=${function(e){let n=e.path.canonicalString();return e.collectionGroup!==null&&(n+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(n+=`, filters: [${e.filters.map(s=>Bf(s)).join(", ")}]`),co(e.limit)||(n+=", limit: "+e.limit),e.orderBy.length>0&&(n+=`, orderBy: [${e.orderBy.map(s=>function(i){return`${i.field.canonicalString()} (${i.dir})`}(s)).join(", ")}]`),e.startAt&&(n+=", startAt: ",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(s=>hs(s)).join(",")),e.endAt&&(n+=", endAt: ",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(s=>hs(s)).join(",")),`Target(${n})`}(Jt(t))}; limitType=${t.limitType})`}function ho(t,e){return e.isFoundDocument()&&function(n,s){const i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):B.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)}(t,e)&&function(n,s){for(const i of ns(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(n,s){for(const i of n.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(n,s){return!(n.startAt&&!function(i,r,o){const a=gu(i,r,o);return i.inclusive?a<=0:a<0}(n.startAt,ns(n),s)||n.endAt&&!function(i,r,o){const a=gu(i,r,o);return i.inclusive?a>=0:a>0}(n.endAt,ns(n),s))}(t,e)}function t_(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function $f(t){return(e,n)=>{let s=!1;for(const i of ns(t)){const r=n_(i,e,n);if(r!==0)return r;s=s||i.field.isKeyField()}return 0}}function n_(t,e,n){const s=t.field.isKeyField()?B.comparator(e.key,n.key):function(i,r,o){const a=r.data.field(i),l=o.data.field(i);return a!==null&&l!==null?us(a,l):K()}(t.field,e,n);switch(t.dir){case"asc":return s;case"desc":return-1*s;default:return K()}}/**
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
 */function Wf(t,e){if(t.yt){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Pr(e)?"-0":e}}function Gf(t){return{integerValue:""+t}}function s_(t,e){return Bb(e)?Gf(e):Wf(t,e)}/**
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
 */class fo{constructor(){this._=void 0}}function i_(t,e,n){return t instanceof Nr?function(s,i){const r={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&(r.fields.__previous_value__=i),{mapValue:r}}(n,e):t instanceof ii?Yf(t,e):t instanceof ri?Xf(t,e):function(s,i){const r=Qf(s,i),o=_u(r)+_u(s.It);return Pa(r)&&Pa(s.It)?Gf(o):Wf(s.Tt,o)}(t,e)}function r_(t,e,n){return t instanceof ii?Yf(t,e):t instanceof ri?Xf(t,e):n}function Qf(t,e){return t instanceof Rr?Pa(n=e)||function(s){return!!s&&"doubleValue"in s}(n)?e:{integerValue:0}:null;var n}class Nr extends fo{}class ii extends fo{constructor(e){super(),this.elements=e}}function Yf(t,e){const n=Jf(e);for(const s of t.elements)n.some(i=>Mt(i,s))||n.push(s);return{arrayValue:{values:n}}}class ri extends fo{constructor(e){super(),this.elements=e}}function Xf(t,e){let n=Jf(e);for(const s of t.elements)n=n.filter(i=>!Mt(i,s));return{arrayValue:{values:n}}}class Rr extends fo{constructor(e,n){super(),this.Tt=e,this.It=n}}function _u(t){return Ae(t.integerValue||t.doubleValue)}function Jf(t){return Ll(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function o_(t,e){return t.field.isEqual(e.field)&&function(n,s){return n instanceof ii&&s instanceof ii||n instanceof ri&&s instanceof ri?ls(n.elements,s.elements,Mt):n instanceof Rr&&s instanceof Rr?Mt(n.It,s.It):n instanceof Nr&&s instanceof Nr}(t.transform,e.transform)}class a_{constructor(e,n){this.version=e,this.transformResults=n}}class st{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new st}static exists(e){return new st(void 0,e)}static updateTime(e){return new st(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function or(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class po{}function Zf(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new mo(t.key,st.none()):new Pi(t.key,t.data,st.none());{const n=t.data,s=lt.empty();let i=new Oe(We.comparator);for(let r of e.fields)if(!i.has(r)){let o=n.field(r);o===null&&r.length>1&&(r=r.popLast(),o=n.field(r)),o===null?s.delete(r):s.set(r,o),i=i.add(r)}return new bn(t.key,s,new ft(i.toArray()),st.none())}}function l_(t,e,n){t instanceof Pi?function(s,i,r){const o=s.value.clone(),a=Iu(s.fieldTransforms,i,r.transformResults);o.setAll(a),i.convertToFoundDocument(r.version,o).setHasCommittedMutations()}(t,e,n):t instanceof bn?function(s,i,r){if(!or(s.precondition,i))return void i.convertToUnknownDocument(r.version);const o=Iu(s.fieldTransforms,i,r.transformResults),a=i.data;a.setAll(ep(s)),a.setAll(o),i.convertToFoundDocument(r.version,a).setHasCommittedMutations()}(t,e,n):function(s,i,r){i.convertToNoDocument(r.version).setHasCommittedMutations()}(0,e,n)}function Vs(t,e,n,s){return t instanceof Pi?function(i,r,o,a){if(!or(i.precondition,r))return o;const l=i.value.clone(),c=Tu(i.fieldTransforms,a,r);return l.setAll(c),r.convertToFoundDocument(r.version,l).setHasLocalMutations(),null}(t,e,n,s):t instanceof bn?function(i,r,o,a){if(!or(i.precondition,r))return o;const l=Tu(i.fieldTransforms,a,r),c=r.data;return c.setAll(ep(i)),c.setAll(l),r.convertToFoundDocument(r.version,c).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(u=>u.field))}(t,e,n,s):function(i,r,o){return or(i.precondition,r)?(r.convertToNoDocument(r.version).setHasLocalMutations(),null):o}(t,e,n)}function c_(t,e){let n=null;for(const s of t.fieldTransforms){const i=e.data.field(s.field),r=Qf(s.transform,i||null);r!=null&&(n===null&&(n=lt.empty()),n.set(s.field,r))}return n||null}function Eu(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ls(n,s,(i,r)=>o_(i,r))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Pi extends po{constructor(e,n,s,i=[]){super(),this.key=e,this.value=n,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class bn extends po{constructor(e,n,s,i,r=[]){super(),this.key=e,this.data=n,this.fieldMask=s,this.precondition=i,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}}function ep(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const s=t.data.field(n);e.set(n,s)}}),e}function Iu(t,e,n){const s=new Map;pe(t.length===n.length);for(let i=0;i<n.length;i++){const r=t[i],o=r.transform,a=e.data.field(r.field);s.set(r.field,r_(o,a,n[i]))}return s}function Tu(t,e,n){const s=new Map;for(const i of t){const r=i.transform,o=n.data.field(i.field);s.set(i.field,i_(r,o,e))}return s}class mo extends po{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class u_ extends po{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class h_{constructor(e){this.count=e}}/**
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
 */var ke,se;function d_(t){switch(t){default:return K();case I.CANCELLED:case I.UNKNOWN:case I.DEADLINE_EXCEEDED:case I.RESOURCE_EXHAUSTED:case I.INTERNAL:case I.UNAVAILABLE:case I.UNAUTHENTICATED:return!1;case I.INVALID_ARGUMENT:case I.NOT_FOUND:case I.ALREADY_EXISTS:case I.PERMISSION_DENIED:case I.FAILED_PRECONDITION:case I.ABORTED:case I.OUT_OF_RANGE:case I.UNIMPLEMENTED:case I.DATA_LOSS:return!0}}function tp(t){if(t===void 0)return Xt("GRPC error has no .code"),I.UNKNOWN;switch(t){case ke.OK:return I.OK;case ke.CANCELLED:return I.CANCELLED;case ke.UNKNOWN:return I.UNKNOWN;case ke.DEADLINE_EXCEEDED:return I.DEADLINE_EXCEEDED;case ke.RESOURCE_EXHAUSTED:return I.RESOURCE_EXHAUSTED;case ke.INTERNAL:return I.INTERNAL;case ke.UNAVAILABLE:return I.UNAVAILABLE;case ke.UNAUTHENTICATED:return I.UNAUTHENTICATED;case ke.INVALID_ARGUMENT:return I.INVALID_ARGUMENT;case ke.NOT_FOUND:return I.NOT_FOUND;case ke.ALREADY_EXISTS:return I.ALREADY_EXISTS;case ke.PERMISSION_DENIED:return I.PERMISSION_DENIED;case ke.FAILED_PRECONDITION:return I.FAILED_PRECONDITION;case ke.ABORTED:return I.ABORTED;case ke.OUT_OF_RANGE:return I.OUT_OF_RANGE;case ke.UNIMPLEMENTED:return I.UNIMPLEMENTED;case ke.DATA_LOSS:return I.DATA_LOSS;default:return K()}}(se=ke||(ke={}))[se.OK=0]="OK",se[se.CANCELLED=1]="CANCELLED",se[se.UNKNOWN=2]="UNKNOWN",se[se.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",se[se.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",se[se.NOT_FOUND=5]="NOT_FOUND",se[se.ALREADY_EXISTS=6]="ALREADY_EXISTS",se[se.PERMISSION_DENIED=7]="PERMISSION_DENIED",se[se.UNAUTHENTICATED=16]="UNAUTHENTICATED",se[se.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",se[se.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",se[se.ABORTED=10]="ABORTED",se[se.OUT_OF_RANGE=11]="OUT_OF_RANGE",se[se.UNIMPLEMENTED=12]="UNIMPLEMENTED",se[se.INTERNAL=13]="INTERNAL",se[se.UNAVAILABLE=14]="UNAVAILABLE",se[se.DATA_LOSS=15]="DATA_LOSS";/**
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
 */class _s{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s!==void 0){for(const[i,r]of s)if(this.equalsFn(i,e))return r}}has(e){return this.get(e)!==void 0}set(e,n){const s=this.mapKeyFn(e),i=this.inner[s];if(i===void 0)return this.inner[s]=[[e,n]],void this.innerSize++;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return void(i[r]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return s.length===1?delete this.inner[n]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(e){qn(this.inner,(n,s)=>{for(const[i,r]of s)e(i,r)})}isEmpty(){return Of(this.inner)}size(){return this.innerSize}}/**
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
 */const f_=new Le(B.comparator);function Zt(){return f_}const np=new Le(B.comparator);function Ns(...t){let e=np;for(const n of t)e=e.insert(n.key,n);return e}function sp(t){let e=np;return t.forEach((n,s)=>e=e.insert(n,s.overlayedDocument)),e}function Pn(){return xs()}function ip(){return xs()}function xs(){return new _s(t=>t.toString(),(t,e)=>t.isEqual(e))}const p_=new Le(B.comparator),m_=new Oe(B.comparator);function ne(...t){let e=m_;for(const n of t)e=e.add(n);return e}const g_=new Oe(le);function rp(){return g_}/**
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
 */class go{constructor(e,n,s,i,r){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=s,this.documentUpdates=i,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,n,s){const i=new Map;return i.set(e,Di.createSynthesizedTargetChangeForCurrentChange(e,n,s)),new go(Q.min(),i,rp(),Zt(),ne())}}class Di{constructor(e,n,s,i,r){this.resumeToken=e,this.current=n,this.addedDocuments=s,this.modifiedDocuments=i,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,n,s){return new Di(s,n,ne(),ne(),ne())}}/**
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
 */class ar{constructor(e,n,s,i){this.Et=e,this.removedTargetIds=n,this.key=s,this.At=i}}class op{constructor(e,n){this.targetId=e,this.Rt=n}}class ap{constructor(e,n,s=Je.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=s,this.cause=i}}class Su{constructor(){this.bt=0,this.vt=Cu(),this.Pt=Je.EMPTY_BYTE_STRING,this.Vt=!1,this.St=!0}get current(){return this.Vt}get resumeToken(){return this.Pt}get Dt(){return this.bt!==0}get Ct(){return this.St}xt(e){e.approximateByteSize()>0&&(this.St=!0,this.Pt=e)}Nt(){let e=ne(),n=ne(),s=ne();return this.vt.forEach((i,r)=>{switch(r){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:s=s.add(i);break;default:K()}}),new Di(this.Pt,this.Vt,e,n,s)}kt(){this.St=!1,this.vt=Cu()}Ot(e,n){this.St=!0,this.vt=this.vt.insert(e,n)}Mt(e){this.St=!0,this.vt=this.vt.remove(e)}Ft(){this.bt+=1}$t(){this.bt-=1}Bt(){this.St=!0,this.Vt=!0}}class y_{constructor(e){this.Lt=e,this.qt=new Map,this.Ut=Zt(),this.Kt=ku(),this.Gt=new Oe(le)}Qt(e){for(const n of e.Et)e.At&&e.At.isFoundDocument()?this.jt(n,e.At):this.zt(n,e.key,e.At);for(const n of e.removedTargetIds)this.zt(n,e.key,e.At)}Wt(e){this.forEachTarget(e,n=>{const s=this.Ht(n);switch(e.state){case 0:this.Jt(n)&&s.xt(e.resumeToken);break;case 1:s.$t(),s.Dt||s.kt(),s.xt(e.resumeToken);break;case 2:s.$t(),s.Dt||this.removeTarget(n);break;case 3:this.Jt(n)&&(s.Bt(),s.xt(e.resumeToken));break;case 4:this.Jt(n)&&(this.Yt(n),s.xt(e.resumeToken));break;default:K()}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.qt.forEach((s,i)=>{this.Jt(i)&&n(i)})}Zt(e){const n=e.targetId,s=e.Rt.count,i=this.Xt(n);if(i){const r=i.target;if(Na(r))if(s===0){const o=new B(r.path);this.zt(n,o,$e.newNoDocument(o,Q.min()))}else pe(s===1);else this.te(n)!==s&&(this.Yt(n),this.Gt=this.Gt.add(n))}}ee(e){const n=new Map;this.qt.forEach((r,o)=>{const a=this.Xt(o);if(a){if(r.current&&Na(a.target)){const l=new B(a.target.path);this.Ut.get(l)!==null||this.ne(o,l)||this.zt(o,l,$e.newNoDocument(l,e))}r.Ct&&(n.set(o,r.Nt()),r.kt())}});let s=ne();this.Kt.forEach((r,o)=>{let a=!0;o.forEachWhile(l=>{const c=this.Xt(l);return!c||c.purpose===2||(a=!1,!1)}),a&&(s=s.add(r))}),this.Ut.forEach((r,o)=>o.setReadTime(e));const i=new go(e,n,this.Gt,this.Ut,s);return this.Ut=Zt(),this.Kt=ku(),this.Gt=new Oe(le),i}jt(e,n){if(!this.Jt(e))return;const s=this.ne(e,n.key)?2:0;this.Ht(e).Ot(n.key,s),this.Ut=this.Ut.insert(n.key,n),this.Kt=this.Kt.insert(n.key,this.se(n.key).add(e))}zt(e,n,s){if(!this.Jt(e))return;const i=this.Ht(e);this.ne(e,n)?i.Ot(n,1):i.Mt(n),this.Kt=this.Kt.insert(n,this.se(n).delete(e)),s&&(this.Ut=this.Ut.insert(n,s))}removeTarget(e){this.qt.delete(e)}te(e){const n=this.Ht(e).Nt();return this.Lt.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ft(e){this.Ht(e).Ft()}Ht(e){let n=this.qt.get(e);return n||(n=new Su,this.qt.set(e,n)),n}se(e){let n=this.Kt.get(e);return n||(n=new Oe(le),this.Kt=this.Kt.insert(e,n)),n}Jt(e){const n=this.Xt(e)!==null;return n||F("WatchChangeAggregator","Detected inactive target",e),n}Xt(e){const n=this.qt.get(e);return n&&n.Dt?null:this.Lt.ie(e)}Yt(e){this.qt.set(e,new Su),this.Lt.getRemoteKeysForTarget(e).forEach(n=>{this.zt(e,n,null)})}ne(e,n){return this.Lt.getRemoteKeysForTarget(e).has(n)}}function ku(){return new Le(B.comparator)}function Cu(){return new Le(B.comparator)}/**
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
 */const v_=(()=>({asc:"ASCENDING",desc:"DESCENDING"}))(),w_=(()=>({"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"}))(),b_=(()=>({and:"AND",or:"OR"}))();class __{constructor(e,n){this.databaseId=e,this.yt=n}}function Or(t,e){return t.yt?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function lp(t,e){return t.yt?e.toBase64():e.toUint8Array()}function E_(t,e){return Or(t,e.toTimestamp())}function Lt(t){return pe(!!t),Q.fromTimestamp(function(e){const n=mn(e);return new Re(n.seconds,n.nanos)}(t))}function xl(t,e){return function(n){return new ye(["projects",n.projectId,"databases",n.database])}(t).child("documents").child(e).canonicalString()}function cp(t){const e=ye.fromString(t);return pe(fp(e)),e}function Ma(t,e){return xl(t.databaseId,e.path)}function Go(t,e){const n=cp(e);if(n.get(1)!==t.databaseId.projectId)throw new N(I.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new N(I.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new B(up(n))}function Ua(t,e){return xl(t.databaseId,e)}function I_(t){const e=cp(t);return e.length===4?ye.emptyPath():up(e)}function Fa(t){return new ye(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function up(t){return pe(t.length>4&&t.get(4)==="documents"),t.popFirst(5)}function Au(t,e,n){return{name:Ma(t,e),fields:n.value.mapValue.fields}}function T_(t,e){let n;if("targetChange"in e){e.targetChange;const s=function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:K()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],r=function(l,c){return l.yt?(pe(c===void 0||typeof c=="string"),Je.fromBase64String(c||"")):(pe(c===void 0||c instanceof Uint8Array),Je.fromUint8Array(c||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(l){const c=l.code===void 0?I.UNKNOWN:tp(l.code);return new N(c,l.message||"")}(o);n=new ap(s,i,r,a||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const i=Go(t,s.document.name),r=Lt(s.document.updateTime),o=s.document.createTime?Lt(s.document.createTime):Q.min(),a=new lt({mapValue:{fields:s.document.fields}}),l=$e.newFoundDocument(i,r,o,a),c=s.targetIds||[],u=s.removedTargetIds||[];n=new ar(c,u,l.key,l)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const i=Go(t,s.document),r=s.readTime?Lt(s.readTime):Q.min(),o=$e.newNoDocument(i,r),a=s.removedTargetIds||[];n=new ar([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const i=Go(t,s.document),r=s.removedTargetIds||[];n=new ar([],r,i,null)}else{if(!("filter"in e))return K();{e.filter;const s=e.filter;s.targetId;const i=s.count||0,r=new h_(i),o=s.targetId;n=new op(o,r)}}return n}function S_(t,e){let n;if(e instanceof Pi)n={update:Au(t,e.key,e.value)};else if(e instanceof mo)n={delete:Ma(t,e.key)};else if(e instanceof bn)n={update:Au(t,e.key,e.data),updateMask:L_(e.fieldMask)};else{if(!(e instanceof u_))return K();n={verify:Ma(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(s=>function(i,r){const o=r.transform;if(o instanceof Nr)return{fieldPath:r.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof ii)return{fieldPath:r.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof ri)return{fieldPath:r.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Rr)return{fieldPath:r.field.canonicalString(),increment:o.It};throw K()}(0,s))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:E_(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:K()}(t,e.precondition)),n}function k_(t,e){return t&&t.length>0?(pe(e!==void 0),t.map(n=>function(s,i){let r=s.updateTime?Lt(s.updateTime):Lt(i);return r.isEqual(Q.min())&&(r=Lt(i)),new a_(r,s.transformResults||[])}(n,e))):[]}function C_(t,e){return{documents:[Ua(t,e.path)]}}function A_(t,e){const n={structuredQuery:{}},s=e.path;e.collectionGroup!==null?(n.parent=Ua(t,s),n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(n.parent=Ua(t,s.popLast()),n.structuredQuery.from=[{collectionId:s.lastSegment()}]);const i=function(l){if(l.length!==0)return dp(St.create(l,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const r=function(l){if(l.length!==0)return l.map(c=>function(u){return{field:Qn(u.field),direction:N_(u.dir)}}(c))}(e.orderBy);r&&(n.structuredQuery.orderBy=r);const o=function(l,c){return l.yt||co(c)?c:{value:c}}(t,e.limit);var a;return o!==null&&(n.structuredQuery.limit=o),e.startAt&&(n.structuredQuery.startAt={before:(a=e.startAt).inclusive,values:a.position}),e.endAt&&(n.structuredQuery.endAt=function(l){return{before:!l.inclusive,values:l.position}}(e.endAt)),n}function P_(t){let e=I_(t.parent);const n=t.structuredQuery,s=n.from?n.from.length:0;let i=null;if(s>0){pe(s===1);const u=n.from[0];u.allDescendants?i=u.collectionId:e=e.child(u.collectionId)}let r=[];n.where&&(r=function(u){const h=hp(u);return h instanceof St&&Vf(h)?h.getFilters():[h]}(n.where));let o=[];n.orderBy&&(o=n.orderBy.map(u=>function(h){return new Fs(Yn(h.field),function(d){switch(d){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(h.direction))}(u)));let a=null;n.limit&&(a=function(u){let h;return h=typeof u=="object"?u.value:u,co(h)?null:h}(n.limit));let l=null;n.startAt&&(l=function(u){const h=!!u.before,d=u.values||[];return new Dr(d,h)}(n.startAt));let c=null;return n.endAt&&(c=function(u){const h=!u.before,d=u.values||[];return new Dr(d,h)}(n.endAt)),e_(e,i,o,r,a,"F",l,c)}function D_(t,e){const n=function(s,i){switch(i){case 0:return null;case 1:return"existence-filter-mismatch";case 2:return"limbo-document";default:return K()}}(0,e.purpose);return n==null?null:{"goog-listen-tags":n}}function hp(t){return t.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":const n=Yn(e.unaryFilter.field);return Pe.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=Yn(e.unaryFilter.field);return Pe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Yn(e.unaryFilter.field);return Pe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const r=Yn(e.unaryFilter.field);return Pe.create(r,"!=",{nullValue:"NULL_VALUE"});default:return K()}}(t):t.fieldFilter!==void 0?function(e){return Pe.create(Yn(e.fieldFilter.field),function(n){switch(n){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return K()}}(e.fieldFilter.op),e.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(e){return St.create(e.compositeFilter.filters.map(n=>hp(n)),function(n){switch(n){case"AND":return"and";case"OR":return"or";default:return K()}}(e.compositeFilter.op))}(t):K()}function N_(t){return v_[t]}function R_(t){return w_[t]}function O_(t){return b_[t]}function Qn(t){return{fieldPath:t.canonicalString()}}function Yn(t){return We.fromServerFormat(t.fieldPath)}function dp(t){return t instanceof Pe?function(e){if(e.op==="=="){if(mu(e.value))return{unaryFilter:{field:Qn(e.field),op:"IS_NAN"}};if(pu(e.value))return{unaryFilter:{field:Qn(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(mu(e.value))return{unaryFilter:{field:Qn(e.field),op:"IS_NOT_NAN"}};if(pu(e.value))return{unaryFilter:{field:Qn(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Qn(e.field),op:R_(e.op),value:e.value}}}(t):t instanceof St?function(e){const n=e.getFilters().map(s=>dp(s));return n.length===1?n[0]:{compositeFilter:{op:O_(e.op),filters:n}}}(t):K()}function L_(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function fp(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class M_{constructor(e,n,s,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(e,n){const s=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const r=this.mutations[i];r.key.isEqual(e.key)&&l_(r,e,s[i])}}applyToLocalView(e,n){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(n=Vs(s,e,n,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(n=Vs(s,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const s=ip();return this.mutations.forEach(i=>{const r=e.get(i.key),o=r.overlayedDocument;let a=this.applyToLocalView(o,r.mutatedFields);a=n.has(i.key)?null:a;const l=Zf(o,a);l!==null&&s.set(i.key,l),o.isValidDocument()||o.convertToNoDocument(Q.min())}),s}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),ne())}isEqual(e){return this.batchId===e.batchId&&ls(this.mutations,e.mutations,(n,s)=>Eu(n,s))&&ls(this.baseMutations,e.baseMutations,(n,s)=>Eu(n,s))}}class Bl{constructor(e,n,s,i){this.batch=e,this.commitVersion=n,this.mutationResults=s,this.docVersions=i}static from(e,n,s){pe(e.mutations.length===s.length);let i=p_;const r=e.mutations;for(let o=0;o<r.length;o++)i=i.insert(r[o].key,s[o].version);return new Bl(e,n,s,i)}}/**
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
 */class U_{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class Rn{constructor(e,n,s,i,r=Q.min(),o=Q.min(),a=Je.EMPTY_BYTE_STRING){this.target=e,this.targetId=n,this.purpose=s,this.sequenceNumber=i,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a}withSequenceNumber(e){return new Rn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken)}withResumeToken(e,n){return new Rn(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e)}withLastLimboFreeSnapshotVersion(e){return new Rn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken)}}/**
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
 */class F_{constructor(e){this.oe=e}}function V_(t){const e=P_({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Oa(e,e.limit,"L"):e}/**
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
 */class x_{constructor(){this.Ze=new B_}addToCollectionParentIndex(e,n){return this.Ze.add(n),T.resolve()}getCollectionParents(e,n){return T.resolve(this.Ze.getEntries(n))}addFieldIndex(e,n){return T.resolve()}deleteFieldIndex(e,n){return T.resolve()}getDocumentsMatchingTarget(e,n){return T.resolve(null)}getIndexType(e,n){return T.resolve(0)}getFieldIndexes(e,n){return T.resolve([])}getNextCollectionGroupToUpdate(e){return T.resolve(null)}getMinOffset(e,n){return T.resolve(pn.min())}getMinOffsetFromCollectionGroup(e,n){return T.resolve(pn.min())}updateCollectionGroup(e,n,s){return T.resolve()}updateIndexEntries(e,n){return T.resolve()}}class B_{constructor(){this.index={}}add(e){const n=e.lastSegment(),s=e.popLast(),i=this.index[n]||new Oe(ye.comparator),r=!i.has(s);return this.index[n]=i.add(s),r}has(e){const n=e.lastSegment(),s=e.popLast(),i=this.index[n];return i&&i.has(s)}getEntries(e){return(this.index[e]||new Oe(ye.comparator)).toArray()}}/**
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
 */class ds{constructor(e){this.Pn=e}next(){return this.Pn+=2,this.Pn}static Vn(){return new ds(0)}static Sn(){return new ds(-1)}}/**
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
 */class j_{constructor(){this.changes=new _s(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,$e.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const s=this.changes.get(n);return s!==void 0?T.resolve(s):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class q_{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class z_{constructor(e,n,s,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=s,this.indexManager=i}getDocument(e,n){let s=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(s=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(s!==null&&Vs(s.mutation,i,ft.empty(),Re.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(s=>this.getLocalViewOfDocuments(e,s,ne()).next(()=>s))}getLocalViewOfDocuments(e,n,s=ne()){const i=Pn();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,s).next(r=>{let o=Ns();return r.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const s=Pn();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,ne()))}populateOverlays(e,n,s){const i=[];return s.forEach(r=>{n.has(r)||i.push(r)}),this.documentOverlayCache.getOverlays(e,i).next(r=>{r.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,s,i){let r=Zt();const o=xs(),a=xs();return n.forEach((l,c)=>{const u=s.get(c.key);i.has(c.key)&&(u===void 0||u.mutation instanceof bn)?r=r.insert(c.key,c):u!==void 0?(o.set(c.key,u.mutation.getFieldMask()),Vs(u.mutation,c,u.mutation.getFieldMask(),Re.now())):o.set(c.key,ft.empty())}),this.recalculateAndSaveOverlays(e,r).next(l=>(l.forEach((c,u)=>o.set(c,u)),n.forEach((c,u)=>{var h;return a.set(c,new q_(u,(h=o.get(c))!==null&&h!==void 0?h:null))}),a))}recalculateAndSaveOverlays(e,n){const s=xs();let i=new Le((o,a)=>o-a),r=ne();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const c=n.get(l);if(c===null)return;let u=s.get(l)||ft.empty();u=a.applyToLocalView(c,u),s.set(l,u);const h=(i.get(a.batchId)||ne()).add(l);i=i.insert(a.batchId,h)})}).next(()=>{const o=[],a=i.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),c=l.key,u=l.value,h=ip();u.forEach(d=>{if(!r.has(d)){const m=Zf(n.get(d),s.get(d));m!==null&&h.set(d,m),r=r.add(d)}}),o.push(this.documentOverlayCache.saveOverlays(e,c,h))}return T.waitFor(o)}).next(()=>s)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(s=>this.recalculateAndSaveOverlays(e,s))}getDocumentsMatchingQuery(e,n,s){return function(i){return B.isDocumentKey(i.path)&&i.collectionGroup===null&&i.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):Hf(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,s):this.getDocumentsMatchingCollectionQuery(e,n,s)}getNextDocuments(e,n,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,s,i).next(r=>{const o=i-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,s.largestBatchId,i-r.size):T.resolve(Pn());let a=-1,l=r;return o.next(c=>T.forEach(c,(u,h)=>(a<h.largestBatchId&&(a=h.largestBatchId),r.get(u)?T.resolve():this.remoteDocumentCache.getEntry(e,u).next(d=>{l=l.insert(u,d)}))).next(()=>this.populateOverlays(e,c,r)).next(()=>this.computeViews(e,l,c,ne())).next(u=>({batchId:a,changes:sp(u)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new B(n)).next(s=>{let i=Ns();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,s){const i=n.collectionGroup;let r=Ns();return this.indexManager.getCollectionParents(e,i).next(o=>T.forEach(o,a=>{const l=function(c,u){return new Ai(u,null,c.explicitOrderBy.slice(),c.filters.slice(),c.limit,c.limitType,c.startAt,c.endAt)}(n,a.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,s).next(c=>{c.forEach((u,h)=>{r=r.insert(u,h)})})}).next(()=>r))}getDocumentsMatchingCollectionQuery(e,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,s.largestBatchId).next(r=>(i=r,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,s,i))).next(r=>{i.forEach((a,l)=>{const c=l.getKey();r.get(c)===null&&(r=r.insert(c,$e.newInvalidDocument(c)))});let o=Ns();return r.forEach((a,l)=>{const c=i.get(a);c!==void 0&&Vs(c.mutation,l,ft.empty(),Re.now()),ho(n,l)&&(o=o.insert(a,l))}),o})}}/**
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
 */class H_{constructor(e){this.Tt=e,this.es=new Map,this.ns=new Map}getBundleMetadata(e,n){return T.resolve(this.es.get(n))}saveBundleMetadata(e,n){var s;return this.es.set(n.id,{id:(s=n).id,version:s.version,createTime:Lt(s.createTime)}),T.resolve()}getNamedQuery(e,n){return T.resolve(this.ns.get(n))}saveNamedQuery(e,n){return this.ns.set(n.name,function(s){return{name:s.name,query:V_(s.bundledQuery),readTime:Lt(s.readTime)}}(n)),T.resolve()}}/**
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
 */class K_{constructor(){this.overlays=new Le(B.comparator),this.ss=new Map}getOverlay(e,n){return T.resolve(this.overlays.get(n))}getOverlays(e,n){const s=Pn();return T.forEach(n,i=>this.getOverlay(e,i).next(r=>{r!==null&&s.set(i,r)})).next(()=>s)}saveOverlays(e,n,s){return s.forEach((i,r)=>{this.ce(e,n,r)}),T.resolve()}removeOverlaysForBatchId(e,n,s){const i=this.ss.get(s);return i!==void 0&&(i.forEach(r=>this.overlays=this.overlays.remove(r)),this.ss.delete(s)),T.resolve()}getOverlaysForCollection(e,n,s){const i=Pn(),r=n.length+1,o=new B(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,c=l.getKey();if(!n.isPrefixOf(c.path))break;c.path.length===r&&l.largestBatchId>s&&i.set(l.getKey(),l)}return T.resolve(i)}getOverlaysForCollectionGroup(e,n,s,i){let r=new Le((c,u)=>c-u);const o=this.overlays.getIterator();for(;o.hasNext();){const c=o.getNext().value;if(c.getKey().getCollectionGroup()===n&&c.largestBatchId>s){let u=r.get(c.largestBatchId);u===null&&(u=Pn(),r=r.insert(c.largestBatchId,u)),u.set(c.getKey(),c)}}const a=Pn(),l=r.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((c,u)=>a.set(c,u)),!(a.size()>=i)););return T.resolve(a)}ce(e,n,s){const i=this.overlays.get(s.key);if(i!==null){const o=this.ss.get(i.largestBatchId).delete(s.key);this.ss.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new U_(n,s));let r=this.ss.get(n);r===void 0&&(r=ne(),this.ss.set(n,r)),this.ss.set(n,r.add(s.key))}}/**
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
 */class jl{constructor(){this.rs=new Oe(Ue.os),this.us=new Oe(Ue.cs)}isEmpty(){return this.rs.isEmpty()}addReference(e,n){const s=new Ue(e,n);this.rs=this.rs.add(s),this.us=this.us.add(s)}hs(e,n){e.forEach(s=>this.addReference(s,n))}removeReference(e,n){this.ls(new Ue(e,n))}fs(e,n){e.forEach(s=>this.removeReference(s,n))}ds(e){const n=new B(new ye([])),s=new Ue(n,e),i=new Ue(n,e+1),r=[];return this.us.forEachInRange([s,i],o=>{this.ls(o),r.push(o.key)}),r}_s(){this.rs.forEach(e=>this.ls(e))}ls(e){this.rs=this.rs.delete(e),this.us=this.us.delete(e)}ws(e){const n=new B(new ye([])),s=new Ue(n,e),i=new Ue(n,e+1);let r=ne();return this.us.forEachInRange([s,i],o=>{r=r.add(o.key)}),r}containsKey(e){const n=new Ue(e,0),s=this.rs.firstAfterOrEqual(n);return s!==null&&e.isEqual(s.key)}}class Ue{constructor(e,n){this.key=e,this.gs=n}static os(e,n){return B.comparator(e.key,n.key)||le(e.gs,n.gs)}static cs(e,n){return le(e.gs,n.gs)||B.comparator(e.key,n.key)}}/**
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
 */class $_{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.ys=1,this.ps=new Oe(Ue.os)}checkEmpty(e){return T.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,s,i){const r=this.ys;this.ys++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new M_(r,n,s,i);this.mutationQueue.push(o);for(const a of i)this.ps=this.ps.add(new Ue(a.key,r)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return T.resolve(o)}lookupMutationBatch(e,n){return T.resolve(this.Is(n))}getNextMutationBatchAfterBatchId(e,n){const s=n+1,i=this.Ts(s),r=i<0?0:i;return T.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return T.resolve(this.mutationQueue.length===0?-1:this.ys-1)}getAllMutationBatches(e){return T.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const s=new Ue(n,0),i=new Ue(n,Number.POSITIVE_INFINITY),r=[];return this.ps.forEachInRange([s,i],o=>{const a=this.Is(o.gs);r.push(a)}),T.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,n){let s=new Oe(le);return n.forEach(i=>{const r=new Ue(i,0),o=new Ue(i,Number.POSITIVE_INFINITY);this.ps.forEachInRange([r,o],a=>{s=s.add(a.gs)})}),T.resolve(this.Es(s))}getAllMutationBatchesAffectingQuery(e,n){const s=n.path,i=s.length+1;let r=s;B.isDocumentKey(r)||(r=r.child(""));const o=new Ue(new B(r),0);let a=new Oe(le);return this.ps.forEachWhile(l=>{const c=l.key.path;return!!s.isPrefixOf(c)&&(c.length===i&&(a=a.add(l.gs)),!0)},o),T.resolve(this.Es(a))}Es(e){const n=[];return e.forEach(s=>{const i=this.Is(s);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){pe(this.As(n.batchId,"removed")===0),this.mutationQueue.shift();let s=this.ps;return T.forEach(n.mutations,i=>{const r=new Ue(i.key,n.batchId);return s=s.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.ps=s})}bn(e){}containsKey(e,n){const s=new Ue(n,0),i=this.ps.firstAfterOrEqual(s);return T.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,T.resolve()}As(e,n){return this.Ts(e)}Ts(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Is(e){const n=this.Ts(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class W_{constructor(e){this.Rs=e,this.docs=new Le(B.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const s=n.key,i=this.docs.get(s),r=i?i.size:0,o=this.Rs(n);return this.docs=this.docs.insert(s,{document:n.mutableCopy(),size:o}),this.size+=o-r,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const s=this.docs.get(n);return T.resolve(s?s.document.mutableCopy():$e.newInvalidDocument(n))}getEntries(e,n){let s=Zt();return n.forEach(i=>{const r=this.docs.get(i);s=s.insert(i,r?r.document.mutableCopy():$e.newInvalidDocument(i))}),T.resolve(s)}getDocumentsMatchingQuery(e,n,s,i){let r=Zt();const o=n.path,a=new B(o.child("")),l=this.docs.getIteratorFrom(a);for(;l.hasNext();){const{key:c,value:{document:u}}=l.getNext();if(!o.isPrefixOf(c.path))break;c.path.length>o.length+1||Ub(Mb(u),s)<=0||(i.has(u.key)||ho(n,u))&&(r=r.insert(u.key,u.mutableCopy()))}return T.resolve(r)}getAllFromCollectionGroup(e,n,s,i){K()}bs(e,n){return T.forEach(this.docs,s=>n(s))}newChangeBuffer(e){return new G_(this)}getSize(e){return T.resolve(this.size)}}class G_ extends j_{constructor(e){super(),this.Xn=e}applyChanges(e){const n=[];return this.changes.forEach((s,i)=>{i.isValidDocument()?n.push(this.Xn.addEntry(e,i)):this.Xn.removeEntry(s)}),T.waitFor(n)}getFromCache(e,n){return this.Xn.getEntry(e,n)}getAllFromCache(e,n){return this.Xn.getEntries(e,n)}}/**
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
 */class Q_{constructor(e){this.persistence=e,this.vs=new _s(n=>Ml(n),Ul),this.lastRemoteSnapshotVersion=Q.min(),this.highestTargetId=0,this.Ps=0,this.Vs=new jl,this.targetCount=0,this.Ss=ds.Vn()}forEachTarget(e,n){return this.vs.forEach((s,i)=>n(i)),T.resolve()}getLastRemoteSnapshotVersion(e){return T.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return T.resolve(this.Ps)}allocateTargetId(e){return this.highestTargetId=this.Ss.next(),T.resolve(this.highestTargetId)}setTargetsMetadata(e,n,s){return s&&(this.lastRemoteSnapshotVersion=s),n>this.Ps&&(this.Ps=n),T.resolve()}xn(e){this.vs.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.Ss=new ds(n),this.highestTargetId=n),e.sequenceNumber>this.Ps&&(this.Ps=e.sequenceNumber)}addTargetData(e,n){return this.xn(n),this.targetCount+=1,T.resolve()}updateTargetData(e,n){return this.xn(n),T.resolve()}removeTargetData(e,n){return this.vs.delete(n.target),this.Vs.ds(n.targetId),this.targetCount-=1,T.resolve()}removeTargets(e,n,s){let i=0;const r=[];return this.vs.forEach((o,a)=>{a.sequenceNumber<=n&&s.get(a.targetId)===null&&(this.vs.delete(o),r.push(this.removeMatchingKeysForTargetId(e,a.targetId)),i++)}),T.waitFor(r).next(()=>i)}getTargetCount(e){return T.resolve(this.targetCount)}getTargetData(e,n){const s=this.vs.get(n)||null;return T.resolve(s)}addMatchingKeys(e,n,s){return this.Vs.hs(n,s),T.resolve()}removeMatchingKeys(e,n,s){this.Vs.fs(n,s);const i=this.persistence.referenceDelegate,r=[];return i&&n.forEach(o=>{r.push(i.markPotentiallyOrphaned(e,o))}),T.waitFor(r)}removeMatchingKeysForTargetId(e,n){return this.Vs.ds(n),T.resolve()}getMatchingKeysForTargetId(e,n){const s=this.Vs.ws(n);return T.resolve(s)}containsKey(e,n){return T.resolve(this.Vs.containsKey(n))}}/**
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
 */class Y_{constructor(e,n){this.Ds={},this.overlays={},this.Cs=new Ol(0),this.xs=!1,this.xs=!0,this.referenceDelegate=e(this),this.Ns=new Q_(this),this.indexManager=new x_,this.remoteDocumentCache=function(s){return new W_(s)}(s=>this.referenceDelegate.ks(s)),this.Tt=new F_(n),this.Os=new H_(this.Tt)}start(){return Promise.resolve()}shutdown(){return this.xs=!1,Promise.resolve()}get started(){return this.xs}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new K_,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let s=this.Ds[e.toKey()];return s||(s=new $_(n,this.referenceDelegate),this.Ds[e.toKey()]=s),s}getTargetCache(){return this.Ns}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Os}runTransaction(e,n,s){F("MemoryPersistence","Starting transaction:",e);const i=new X_(this.Cs.next());return this.referenceDelegate.Ms(),s(i).next(r=>this.referenceDelegate.Fs(i).next(()=>r)).toPromise().then(r=>(i.raiseOnCommittedEvent(),r))}$s(e,n){return T.or(Object.values(this.Ds).map(s=>()=>s.containsKey(e,n)))}}class X_ extends Vb{constructor(e){super(),this.currentSequenceNumber=e}}class ql{constructor(e){this.persistence=e,this.Bs=new jl,this.Ls=null}static qs(e){return new ql(e)}get Us(){if(this.Ls)return this.Ls;throw K()}addReference(e,n,s){return this.Bs.addReference(s,n),this.Us.delete(s.toString()),T.resolve()}removeReference(e,n,s){return this.Bs.removeReference(s,n),this.Us.add(s.toString()),T.resolve()}markPotentiallyOrphaned(e,n){return this.Us.add(n.toString()),T.resolve()}removeTarget(e,n){this.Bs.ds(n.targetId).forEach(i=>this.Us.add(i.toString()));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(r=>this.Us.add(r.toString()))}).next(()=>s.removeTargetData(e,n))}Ms(){this.Ls=new Set}Fs(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return T.forEach(this.Us,s=>{const i=B.fromPath(s);return this.Ks(e,i).next(r=>{r||n.removeEntry(i,Q.min())})}).next(()=>(this.Ls=null,n.apply(e)))}updateLimboDocument(e,n){return this.Ks(e,n).next(s=>{s?this.Us.delete(n.toString()):this.Us.add(n.toString())})}ks(e){return 0}Ks(e,n){return T.or([()=>T.resolve(this.Bs.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.$s(e,n)])}}/**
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
 */class zl{constructor(e,n,s,i){this.targetId=e,this.fromCache=n,this.Ci=s,this.xi=i}static Ni(e,n){let s=ne(),i=ne();for(const r of n.docChanges)switch(r.type){case 0:s=s.add(r.doc.key);break;case 1:i=i.add(r.doc.key)}return new zl(e,n.fromCache,s,i)}}/**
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
 */class J_{constructor(){this.ki=!1}initialize(e,n){this.Oi=e,this.indexManager=n,this.ki=!0}getDocumentsMatchingQuery(e,n,s,i){return this.Mi(e,n).next(r=>r||this.Fi(e,n,i,s)).next(r=>r||this.$i(e,n))}Mi(e,n){if(bu(n))return T.resolve(null);let s=Jt(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Oa(n,null,"F"),s=Jt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(r=>{const o=ne(...r);return this.Oi.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,s).next(l=>{const c=this.Bi(n,a);return this.Li(n,c,o,l.readTime)?this.Mi(e,Oa(n,null,"F")):this.qi(e,c,n,l)}))})))}Fi(e,n,s,i){return bu(n)||i.isEqual(Q.min())?this.$i(e,n):this.Oi.getDocuments(e,s).next(r=>{const o=this.Bi(n,r);return this.Li(n,o,s,i)?this.$i(e,n):(uu()<=oe.DEBUG&&F("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),La(n)),this.qi(e,o,n,Lb(i,-1)))})}Bi(e,n){let s=new Oe($f(e));return n.forEach((i,r)=>{ho(e,r)&&(s=s.add(r))}),s}Li(e,n,s,i){if(e.limit===null)return!1;if(s.size!==n.size)return!0;const r=e.limitType==="F"?n.last():n.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(i)>0)}$i(e,n){return uu()<=oe.DEBUG&&F("QueryEngine","Using full collection scan to execute query:",La(n)),this.Oi.getDocumentsMatchingQuery(e,n,pn.min())}qi(e,n,s,i){return this.Oi.getDocumentsMatchingQuery(e,s,i).next(r=>(n.forEach(o=>{r=r.insert(o.key,o)}),r))}}/**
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
 */class Z_{constructor(e,n,s,i){this.persistence=e,this.Ui=n,this.Tt=i,this.Ki=new Le(le),this.Gi=new _s(r=>Ml(r),Ul),this.Qi=new Map,this.ji=e.getRemoteDocumentCache(),this.Ns=e.getTargetCache(),this.Os=e.getBundleCache(),this.zi(s)}zi(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new z_(this.ji,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ji.setIndexManager(this.indexManager),this.Ui.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ki))}}function e0(t,e,n,s){return new Z_(t,e,n,s)}async function pp(t,e){const n=Y(t);return await n.persistence.runTransaction("Handle user change","readonly",s=>{let i;return n.mutationQueue.getAllMutationBatches(s).next(r=>(i=r,n.zi(e),n.mutationQueue.getAllMutationBatches(s))).next(r=>{const o=[],a=[];let l=ne();for(const c of i){o.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}for(const c of r){a.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}return n.localDocuments.getDocuments(s,l).next(c=>({Wi:c,removedBatchIds:o,addedBatchIds:a}))})})}function t0(t,e){const n=Y(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",s=>{const i=e.batch.keys(),r=n.ji.newChangeBuffer({trackRemovals:!0});return function(o,a,l,c){const u=l.batch,h=u.keys();let d=T.resolve();return h.forEach(m=>{d=d.next(()=>c.getEntry(a,m)).next(g=>{const f=l.docVersions.get(m);pe(f!==null),g.version.compareTo(f)<0&&(u.applyToRemoteDocument(g,l),g.isValidDocument()&&(g.setReadTime(l.commitVersion),c.addEntry(g)))})}),d.next(()=>o.mutationQueue.removeMutationBatch(a,u))}(n,s,e,r).next(()=>r.apply(s)).next(()=>n.mutationQueue.performConsistencyCheck(s)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(s,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,function(o){let a=ne();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(a=a.add(o.batch.mutations[l].key));return a}(e))).next(()=>n.localDocuments.getDocuments(s,i))})}function mp(t){const e=Y(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Ns.getLastRemoteSnapshotVersion(n))}function n0(t,e){const n=Y(t),s=e.snapshotVersion;let i=n.Ki;return n.persistence.runTransaction("Apply remote event","readwrite-primary",r=>{const o=n.ji.newChangeBuffer({trackRemovals:!0});i=n.Ki;const a=[];e.targetChanges.forEach((u,h)=>{const d=i.get(h);if(!d)return;a.push(n.Ns.removeMatchingKeys(r,u.removedDocuments,h).next(()=>n.Ns.addMatchingKeys(r,u.addedDocuments,h)));let m=d.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.has(h)?m=m.withResumeToken(Je.EMPTY_BYTE_STRING,Q.min()).withLastLimboFreeSnapshotVersion(Q.min()):u.resumeToken.approximateByteSize()>0&&(m=m.withResumeToken(u.resumeToken,s)),i=i.insert(h,m),function(g,f,v){return g.resumeToken.approximateByteSize()===0||f.snapshotVersion.toMicroseconds()-g.snapshotVersion.toMicroseconds()>=3e8?!0:v.addedDocuments.size+v.modifiedDocuments.size+v.removedDocuments.size>0}(d,m,u)&&a.push(n.Ns.updateTargetData(r,m))});let l=Zt(),c=ne();if(e.documentUpdates.forEach(u=>{e.resolvedLimboDocuments.has(u)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(r,u))}),a.push(s0(r,o,e.documentUpdates).next(u=>{l=u.Hi,c=u.Ji})),!s.isEqual(Q.min())){const u=n.Ns.getLastRemoteSnapshotVersion(r).next(h=>n.Ns.setTargetsMetadata(r,r.currentSequenceNumber,s));a.push(u)}return T.waitFor(a).next(()=>o.apply(r)).next(()=>n.localDocuments.getLocalViewOfDocuments(r,l,c)).next(()=>l)}).then(r=>(n.Ki=i,r))}function s0(t,e,n){let s=ne(),i=ne();return n.forEach(r=>s=s.add(r)),e.getEntries(t,s).next(r=>{let o=Zt();return n.forEach((a,l)=>{const c=r.get(a);l.isFoundDocument()!==c.isFoundDocument()&&(i=i.add(a)),l.isNoDocument()&&l.version.isEqual(Q.min())?(e.removeEntry(a,l.readTime),o=o.insert(a,l)):!c.isValidDocument()||l.version.compareTo(c.version)>0||l.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(l),o=o.insert(a,l)):F("LocalStore","Ignoring outdated watch update for ",a,". Current version:",c.version," Watch version:",l.version)}),{Hi:o,Ji:i}})}function i0(t,e){const n=Y(t);return n.persistence.runTransaction("Get next mutation batch","readonly",s=>(e===void 0&&(e=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(s,e)))}function r0(t,e){const n=Y(t);return n.persistence.runTransaction("Allocate target","readwrite",s=>{let i;return n.Ns.getTargetData(s,e).next(r=>r?(i=r,T.resolve(i)):n.Ns.allocateTargetId(s).next(o=>(i=new Rn(e,o,0,s.currentSequenceNumber),n.Ns.addTargetData(s,i).next(()=>i))))}).then(s=>{const i=n.Ki.get(s.targetId);return(i===null||s.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.Ki=n.Ki.insert(s.targetId,s),n.Gi.set(e,s.targetId)),s})}async function Va(t,e,n){const s=Y(t),i=s.Ki.get(e),r=n?"readwrite":"readwrite-primary";try{n||await s.persistence.runTransaction("Release target",r,o=>s.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Ci(o))throw o;F("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}s.Ki=s.Ki.remove(e),s.Gi.delete(i.target)}function Pu(t,e,n){const s=Y(t);let i=Q.min(),r=ne();return s.persistence.runTransaction("Execute query","readonly",o=>function(a,l,c){const u=Y(a),h=u.Gi.get(c);return h!==void 0?T.resolve(u.Ki.get(h)):u.Ns.getTargetData(l,c)}(s,o,Jt(e)).next(a=>{if(a)return i=a.lastLimboFreeSnapshotVersion,s.Ns.getMatchingKeysForTargetId(o,a.targetId).next(l=>{r=l})}).next(()=>s.Ui.getDocumentsMatchingQuery(o,e,n?i:Q.min(),n?r:ne())).next(a=>(o0(s,t_(e),a),{documents:a,Yi:r})))}function o0(t,e,n){let s=t.Qi.get(e)||Q.min();n.forEach((i,r)=>{r.readTime.compareTo(s)>0&&(s=r.readTime)}),t.Qi.set(e,s)}class Du{constructor(){this.activeTargetIds=rp()}sr(e){this.activeTargetIds=this.activeTargetIds.add(e)}ir(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nr(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class a0{constructor(){this.Ur=new Du,this.Kr={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,s){}addLocalQueryTarget(e){return this.Ur.sr(e),this.Kr[e]||"not-current"}updateQueryState(e,n,s){this.Kr[e]=n}removeLocalQueryTarget(e){this.Ur.ir(e)}isLocalQueryTarget(e){return this.Ur.activeTargetIds.has(e)}clearQueryState(e){delete this.Kr[e]}getAllActiveQueryTargets(){return this.Ur.activeTargetIds}isActiveQueryTarget(e){return this.Ur.activeTargetIds.has(e)}start(){return this.Ur=new Du,Promise.resolve()}handleUserChange(e,n,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class l0{Gr(e){}shutdown(){}}/**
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
 */class Nu{constructor(){this.Qr=()=>this.jr(),this.zr=()=>this.Wr(),this.Hr=[],this.Jr()}Gr(e){this.Hr.push(e)}shutdown(){window.removeEventListener("online",this.Qr),window.removeEventListener("offline",this.zr)}Jr(){window.addEventListener("online",this.Qr),window.addEventListener("offline",this.zr)}jr(){F("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.Hr)e(0)}Wr(){F("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.Hr)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */const c0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class u0{constructor(e){this.Yr=e.Yr,this.Zr=e.Zr}Xr(e){this.eo=e}no(e){this.so=e}onMessage(e){this.io=e}close(){this.Zr()}send(e){this.Yr(e)}ro(){this.eo()}oo(e){this.so(e)}uo(e){this.io(e)}}/**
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
 */class h0 extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http";this.co=n+"://"+e.host,this.ao="projects/"+this.databaseId.projectId+"/databases/"+this.databaseId.database+"/documents"}get ho(){return!1}lo(e,n,s,i,r){const o=this.fo(e,n);F("RestConnection","Sending: ",o,s);const a={};return this._o(a,i,r),this.wo(e,o,a,s).then(l=>(F("RestConnection","Received: ",l),l),l=>{throw Ca("RestConnection",`${e} failed with error: `,l,"url: ",o,"request:",s),l})}mo(e,n,s,i,r,o){return this.lo(e,n,s,i,r)}_o(e,n,s){e["X-Goog-Api-Client"]="gl-js/ fire/"+bs,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((i,r)=>e[r]=i),s&&s.headers.forEach((i,r)=>e[r]=i)}fo(e,n){const s=c0[e];return`${this.co}/v1/${n}:${s}`}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams}wo(e,n,s,i){return new Promise((r,o)=>{const a=new Tb;a.setWithCredentials(!0),a.listenOnce(_b.COMPLETE,()=>{try{switch(a.getLastErrorCode()){case Wo.NO_ERROR:const c=a.getResponseJson();F("Connection","XHR received:",JSON.stringify(c)),r(c);break;case Wo.TIMEOUT:F("Connection",'RPC "'+e+'" timed out'),o(new N(I.DEADLINE_EXCEEDED,"Request time out"));break;case Wo.HTTP_ERROR:const u=a.getStatus();if(F("Connection",'RPC "'+e+'" failed with status:',u,"response text:",a.getResponseText()),u>0){let h=a.getResponseJson();Array.isArray(h)&&(h=h[0]);const d=h==null?void 0:h.error;if(d&&d.status&&d.message){const m=function(g){const f=g.toLowerCase().replace(/_/g,"-");return Object.values(I).indexOf(f)>=0?f:I.UNKNOWN}(d.status);o(new N(m,d.message))}else o(new N(I.UNKNOWN,"Server responded with status "+a.getStatus()))}else o(new N(I.UNAVAILABLE,"Connection failed."));break;default:K()}}finally{F("Connection",'RPC "'+e+'" completed.')}});const l=JSON.stringify(i);a.send(n,"POST",l,s,15)})}yo(e,n,s){const i=[this.co,"/","google.firestore.v1.Firestore","/",e,"/channel"],r=wb(),o=bb(),a={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling};this.useFetchStreams&&(a.xmlHttpFactory=new Ib({})),this._o(a.initMessageHeaders,n,s),a.encodeInitMessageHeaders=!0;const l=i.join("");F("Connection","Creating WebChannel: "+l,a);const c=r.createWebChannel(l,a);let u=!1,h=!1;const d=new u0({Yr:g=>{h?F("Connection","Not sending because WebChannel is closed:",g):(u||(F("Connection","Opening WebChannel transport."),c.open(),u=!0),F("Connection","WebChannel sending:",g),c.send(g))},Zr:()=>c.close()}),m=(g,f,v)=>{g.listen(f,C=>{try{v(C)}catch(S){setTimeout(()=>{throw S},0)}})};return m(c,Qi.EventType.OPEN,()=>{h||F("Connection","WebChannel transport opened.")}),m(c,Qi.EventType.CLOSE,()=>{h||(h=!0,F("Connection","WebChannel transport closed"),d.oo())}),m(c,Qi.EventType.ERROR,g=>{h||(h=!0,Ca("Connection","WebChannel transport errored:",g),d.oo(new N(I.UNAVAILABLE,"The operation could not be completed")))}),m(c,Qi.EventType.MESSAGE,g=>{var f;if(!h){const v=g.data[0];pe(!!v);const C=v,S=C.error||((f=C[0])===null||f===void 0?void 0:f.error);if(S){F("Connection","WebChannel received error:",S);const E=S.status;let w=function(U){const V=ke[U];if(V!==void 0)return tp(V)}(E),A=S.message;w===void 0&&(w=I.INTERNAL,A="Unknown error status: "+E+" with message "+S.message),h=!0,d.oo(new N(w,A)),c.close()}else F("Connection","WebChannel received:",v),d.uo(v)}}),m(o,Eb.STAT_EVENT,g=>{g.stat===lu.PROXY?F("Connection","Detected buffering proxy"):g.stat===lu.NOPROXY&&F("Connection","Detected no buffering proxy")}),setTimeout(()=>{d.ro()},0),d}}function Qo(){return typeof document<"u"?document:null}/**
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
 */function yo(t){return new __(t,!0)}/**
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
 */class gp{constructor(e,n,s=1e3,i=1.5,r=6e4){this.Ys=e,this.timerId=n,this.po=s,this.Io=i,this.To=r,this.Eo=0,this.Ao=null,this.Ro=Date.now(),this.reset()}reset(){this.Eo=0}bo(){this.Eo=this.To}vo(e){this.cancel();const n=Math.floor(this.Eo+this.Po()),s=Math.max(0,Date.now()-this.Ro),i=Math.max(0,n-s);i>0&&F("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Eo} ms, delay with jitter: ${n} ms, last attempt: ${s} ms ago)`),this.Ao=this.Ys.enqueueAfterDelay(this.timerId,i,()=>(this.Ro=Date.now(),e())),this.Eo*=this.Io,this.Eo<this.po&&(this.Eo=this.po),this.Eo>this.To&&(this.Eo=this.To)}Vo(){this.Ao!==null&&(this.Ao.skipDelay(),this.Ao=null)}cancel(){this.Ao!==null&&(this.Ao.cancel(),this.Ao=null)}Po(){return(Math.random()-.5)*this.Eo}}/**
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
 */class yp{constructor(e,n,s,i,r,o,a,l){this.Ys=e,this.So=s,this.Do=i,this.connection=r,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.Co=0,this.xo=null,this.No=null,this.stream=null,this.ko=new gp(e,n)}Oo(){return this.state===1||this.state===5||this.Mo()}Mo(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.Fo()}async stop(){this.Oo()&&await this.close(0)}$o(){this.state=0,this.ko.reset()}Bo(){this.Mo()&&this.xo===null&&(this.xo=this.Ys.enqueueAfterDelay(this.So,6e4,()=>this.Lo()))}qo(e){this.Uo(),this.stream.send(e)}async Lo(){if(this.Mo())return this.close(0)}Uo(){this.xo&&(this.xo.cancel(),this.xo=null)}Ko(){this.No&&(this.No.cancel(),this.No=null)}async close(e,n){this.Uo(),this.Ko(),this.ko.cancel(),this.Co++,e!==4?this.ko.reset():n&&n.code===I.RESOURCE_EXHAUSTED?(Xt(n.toString()),Xt("Using maximum backoff delay to prevent overloading the backend."),this.ko.bo()):n&&n.code===I.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Go(),this.stream.close(),this.stream=null),this.state=e,await this.listener.no(n)}Go(){}auth(){this.state=1;const e=this.Qo(this.Co),n=this.Co;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([s,i])=>{this.Co===n&&this.jo(s,i)},s=>{e(()=>{const i=new N(I.UNKNOWN,"Fetching auth token failed: "+s.message);return this.zo(i)})})}jo(e,n){const s=this.Qo(this.Co);this.stream=this.Wo(e,n),this.stream.Xr(()=>{s(()=>(this.state=2,this.No=this.Ys.enqueueAfterDelay(this.Do,1e4,()=>(this.Mo()&&(this.state=3),Promise.resolve())),this.listener.Xr()))}),this.stream.no(i=>{s(()=>this.zo(i))}),this.stream.onMessage(i=>{s(()=>this.onMessage(i))})}Fo(){this.state=5,this.ko.vo(async()=>{this.state=0,this.start()})}zo(e){return F("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}Qo(e){return n=>{this.Ys.enqueueAndForget(()=>this.Co===e?n():(F("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class d0 extends yp{constructor(e,n,s,i,r,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,s,i,o),this.Tt=r}Wo(e,n){return this.connection.yo("Listen",e,n)}onMessage(e){this.ko.reset();const n=T_(this.Tt,e),s=function(i){if(!("targetChange"in i))return Q.min();const r=i.targetChange;return r.targetIds&&r.targetIds.length?Q.min():r.readTime?Lt(r.readTime):Q.min()}(e);return this.listener.Ho(n,s)}Jo(e){const n={};n.database=Fa(this.Tt),n.addTarget=function(i,r){let o;const a=r.target;return o=Na(a)?{documents:C_(i,a)}:{query:A_(i,a)},o.targetId=r.targetId,r.resumeToken.approximateByteSize()>0?o.resumeToken=lp(i,r.resumeToken):r.snapshotVersion.compareTo(Q.min())>0&&(o.readTime=Or(i,r.snapshotVersion.toTimestamp())),o}(this.Tt,e);const s=D_(this.Tt,e);s&&(n.labels=s),this.qo(n)}Yo(e){const n={};n.database=Fa(this.Tt),n.removeTarget=e,this.qo(n)}}class f0 extends yp{constructor(e,n,s,i,r,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,s,i,o),this.Tt=r,this.Zo=!1}get Xo(){return this.Zo}start(){this.Zo=!1,this.lastStreamToken=void 0,super.start()}Go(){this.Zo&&this.tu([])}Wo(e,n){return this.connection.yo("Write",e,n)}onMessage(e){if(pe(!!e.streamToken),this.lastStreamToken=e.streamToken,this.Zo){this.ko.reset();const n=k_(e.writeResults,e.commitTime),s=Lt(e.commitTime);return this.listener.eu(s,n)}return pe(!e.writeResults||e.writeResults.length===0),this.Zo=!0,this.listener.nu()}su(){const e={};e.database=Fa(this.Tt),this.qo(e)}tu(e){const n={streamToken:this.lastStreamToken,writes:e.map(s=>S_(this.Tt,s))};this.qo(n)}}/**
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
 */class p0 extends class{}{constructor(e,n,s,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=s,this.Tt=i,this.iu=!1}ru(){if(this.iu)throw new N(I.FAILED_PRECONDITION,"The client has already been terminated.")}lo(e,n,s){return this.ru(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,r])=>this.connection.lo(e,n,s,i,r)).catch(i=>{throw i.name==="FirebaseError"?(i.code===I.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new N(I.UNKNOWN,i.toString())})}mo(e,n,s,i){return this.ru(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([r,o])=>this.connection.mo(e,n,s,r,o,i)).catch(r=>{throw r.name==="FirebaseError"?(r.code===I.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new N(I.UNKNOWN,r.toString())})}terminate(){this.iu=!0}}class m0{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.ou=0,this.uu=null,this.cu=!0}au(){this.ou===0&&(this.hu("Unknown"),this.uu=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.uu=null,this.lu("Backend didn't respond within 10 seconds."),this.hu("Offline"),Promise.resolve())))}fu(e){this.state==="Online"?this.hu("Unknown"):(this.ou++,this.ou>=1&&(this.du(),this.lu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.hu("Offline")))}set(e){this.du(),this.ou=0,e==="Online"&&(this.cu=!1),this.hu(e)}hu(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}lu(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.cu?(Xt(n),this.cu=!1):F("OnlineStateTracker",n)}du(){this.uu!==null&&(this.uu.cancel(),this.uu=null)}}/**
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
 */class g0{constructor(e,n,s,i,r){this.localStore=e,this.datastore=n,this.asyncQueue=s,this.remoteSyncer={},this._u=[],this.wu=new Map,this.mu=new Set,this.gu=[],this.yu=r,this.yu.Gr(o=>{s.enqueueAndForget(async()=>{zn(this)&&(F("RemoteStore","Restarting streams for network reachability change."),await async function(a){const l=Y(a);l.mu.add(4),await Ni(l),l.pu.set("Unknown"),l.mu.delete(4),await vo(l)}(this))})}),this.pu=new m0(s,i)}}async function vo(t){if(zn(t))for(const e of t.gu)await e(!0)}async function Ni(t){for(const e of t.gu)await e(!1)}function vp(t,e){const n=Y(t);n.wu.has(e.targetId)||(n.wu.set(e.targetId,e),$l(n)?Kl(n):Es(n).Mo()&&Hl(n,e))}function wp(t,e){const n=Y(t),s=Es(n);n.wu.delete(e),s.Mo()&&bp(n,e),n.wu.size===0&&(s.Mo()?s.Bo():zn(n)&&n.pu.set("Unknown"))}function Hl(t,e){t.Iu.Ft(e.targetId),Es(t).Jo(e)}function bp(t,e){t.Iu.Ft(e),Es(t).Yo(e)}function Kl(t){t.Iu=new y_({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),ie:e=>t.wu.get(e)||null}),Es(t).start(),t.pu.au()}function $l(t){return zn(t)&&!Es(t).Oo()&&t.wu.size>0}function zn(t){return Y(t).mu.size===0}function _p(t){t.Iu=void 0}async function y0(t){t.wu.forEach((e,n)=>{Hl(t,e)})}async function v0(t,e){_p(t),$l(t)?(t.pu.fu(e),Kl(t)):t.pu.set("Unknown")}async function w0(t,e,n){if(t.pu.set("Online"),e instanceof ap&&e.state===2&&e.cause)try{await async function(s,i){const r=i.cause;for(const o of i.targetIds)s.wu.has(o)&&(await s.remoteSyncer.rejectListen(o,r),s.wu.delete(o),s.Iu.removeTarget(o))}(t,e)}catch(s){F("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Lr(t,s)}else if(e instanceof ar?t.Iu.Qt(e):e instanceof op?t.Iu.Zt(e):t.Iu.Wt(e),!n.isEqual(Q.min()))try{const s=await mp(t.localStore);n.compareTo(s)>=0&&await function(i,r){const o=i.Iu.ee(r);return o.targetChanges.forEach((a,l)=>{if(a.resumeToken.approximateByteSize()>0){const c=i.wu.get(l);c&&i.wu.set(l,c.withResumeToken(a.resumeToken,r))}}),o.targetMismatches.forEach(a=>{const l=i.wu.get(a);if(!l)return;i.wu.set(a,l.withResumeToken(Je.EMPTY_BYTE_STRING,l.snapshotVersion)),bp(i,a);const c=new Rn(l.target,a,1,l.sequenceNumber);Hl(i,c)}),i.remoteSyncer.applyRemoteEvent(o)}(t,n)}catch(s){F("RemoteStore","Failed to raise snapshot:",s),await Lr(t,s)}}async function Lr(t,e,n){if(!Ci(e))throw e;t.mu.add(1),await Ni(t),t.pu.set("Offline"),n||(n=()=>mp(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{F("RemoteStore","Retrying IndexedDB access"),await n(),t.mu.delete(1),await vo(t)})}function Ep(t,e){return e().catch(n=>Lr(t,n,e))}async function wo(t){const e=Y(t),n=gn(e);let s=e._u.length>0?e._u[e._u.length-1].batchId:-1;for(;b0(e);)try{const i=await i0(e.localStore,s);if(i===null){e._u.length===0&&n.Bo();break}s=i.batchId,_0(e,i)}catch(i){await Lr(e,i)}Ip(e)&&Tp(e)}function b0(t){return zn(t)&&t._u.length<10}function _0(t,e){t._u.push(e);const n=gn(t);n.Mo()&&n.Xo&&n.tu(e.mutations)}function Ip(t){return zn(t)&&!gn(t).Oo()&&t._u.length>0}function Tp(t){gn(t).start()}async function E0(t){gn(t).su()}async function I0(t){const e=gn(t);for(const n of t._u)e.tu(n.mutations)}async function T0(t,e,n){const s=t._u.shift(),i=Bl.from(s,e,n);await Ep(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await wo(t)}async function S0(t,e){e&&gn(t).Xo&&await async function(n,s){if(i=s.code,d_(i)&&i!==I.ABORTED){const r=n._u.shift();gn(n).$o(),await Ep(n,()=>n.remoteSyncer.rejectFailedWrite(r.batchId,s)),await wo(n)}var i}(t,e),Ip(t)&&Tp(t)}async function Ru(t,e){const n=Y(t);n.asyncQueue.verifyOperationInProgress(),F("RemoteStore","RemoteStore received new credentials");const s=zn(n);n.mu.add(3),await Ni(n),s&&n.pu.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.mu.delete(3),await vo(n)}async function k0(t,e){const n=Y(t);e?(n.mu.delete(2),await vo(n)):e||(n.mu.add(2),await Ni(n),n.pu.set("Unknown"))}function Es(t){return t.Tu||(t.Tu=function(e,n,s){const i=Y(e);return i.ru(),new d0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.Tt,s)}(t.datastore,t.asyncQueue,{Xr:y0.bind(null,t),no:v0.bind(null,t),Ho:w0.bind(null,t)}),t.gu.push(async e=>{e?(t.Tu.$o(),$l(t)?Kl(t):t.pu.set("Unknown")):(await t.Tu.stop(),_p(t))})),t.Tu}function gn(t){return t.Eu||(t.Eu=function(e,n,s){const i=Y(e);return i.ru(),new f0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.Tt,s)}(t.datastore,t.asyncQueue,{Xr:E0.bind(null,t),no:S0.bind(null,t),nu:I0.bind(null,t),eu:T0.bind(null,t)}),t.gu.push(async e=>{e?(t.Eu.$o(),await wo(t)):(await t.Eu.stop(),t._u.length>0&&(F("RemoteStore",`Stopping write stream with ${t._u.length} pending writes`),t._u=[]))})),t.Eu}/**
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
 */class Wl{constructor(e,n,s,i,r){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=s,this.op=i,this.removalCallback=r,this.deferred=new hn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}static createAndSchedule(e,n,s,i,r){const o=Date.now()+s,a=new Wl(e,n,o,i,r);return a.start(s),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new N(I.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Gl(t,e){if(Xt("AsyncQueue",`${e}: ${t}`),Ci(t))return new N(I.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class ss{constructor(e){this.comparator=e?(n,s)=>e(n,s)||B.comparator(n.key,s.key):(n,s)=>B.comparator(n.key,s.key),this.keyedMap=Ns(),this.sortedSet=new Le(this.comparator)}static emptySet(e){return new ss(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,s)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof ss)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,r=s.getNext().key;if(!i.isEqual(r))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const s=new ss;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=n,s}}/**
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
 */class Ou{constructor(){this.Au=new Le(B.comparator)}track(e){const n=e.doc.key,s=this.Au.get(n);s?e.type!==0&&s.type===3?this.Au=this.Au.insert(n,e):e.type===3&&s.type!==1?this.Au=this.Au.insert(n,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.Au=this.Au.insert(n,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.Au=this.Au.insert(n,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.Au=this.Au.remove(n):e.type===1&&s.type===2?this.Au=this.Au.insert(n,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.Au=this.Au.insert(n,{type:2,doc:e.doc}):K():this.Au=this.Au.insert(n,e)}Ru(){const e=[];return this.Au.inorderTraversal((n,s)=>{e.push(s)}),e}}class fs{constructor(e,n,s,i,r,o,a,l,c){this.query=e,this.docs=n,this.oldDocs=s,this.docChanges=i,this.mutatedKeys=r,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=l,this.hasCachedResults=c}static fromInitialDocuments(e,n,s,i,r){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new fs(e,n,ss.emptySet(n),o,s,i,!0,!1,r)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&uo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,s=e.docChanges;if(n.length!==s.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==s[i].type||!n[i].doc.isEqual(s[i].doc))return!1;return!0}}/**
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
 */class C0{constructor(){this.bu=void 0,this.listeners=[]}}class A0{constructor(){this.queries=new _s(e=>Kf(e),uo),this.onlineState="Unknown",this.vu=new Set}}async function Sp(t,e){const n=Y(t),s=e.query;let i=!1,r=n.queries.get(s);if(r||(i=!0,r=new C0),i)try{r.bu=await n.onListen(s)}catch(o){const a=Gl(o,`Initialization of query '${La(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,r),r.listeners.push(e),e.Pu(n.onlineState),r.bu&&e.Vu(r.bu)&&Ql(n)}async function kp(t,e){const n=Y(t),s=e.query;let i=!1;const r=n.queries.get(s);if(r){const o=r.listeners.indexOf(e);o>=0&&(r.listeners.splice(o,1),i=r.listeners.length===0)}if(i)return n.queries.delete(s),n.onUnlisten(s)}function P0(t,e){const n=Y(t);let s=!1;for(const i of e){const r=i.query,o=n.queries.get(r);if(o){for(const a of o.listeners)a.Vu(i)&&(s=!0);o.bu=i}}s&&Ql(n)}function D0(t,e,n){const s=Y(t),i=s.queries.get(e);if(i)for(const r of i.listeners)r.onError(n);s.queries.delete(e)}function Ql(t){t.vu.forEach(e=>{e.next()})}class Cp{constructor(e,n,s){this.query=e,this.Su=n,this.Du=!1,this.Cu=null,this.onlineState="Unknown",this.options=s||{}}Vu(e){if(!this.options.includeMetadataChanges){const s=[];for(const i of e.docChanges)i.type!==3&&s.push(i);e=new fs(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Du?this.xu(e)&&(this.Su.next(e),n=!0):this.Nu(e,this.onlineState)&&(this.ku(e),n=!0),this.Cu=e,n}onError(e){this.Su.error(e)}Pu(e){this.onlineState=e;let n=!1;return this.Cu&&!this.Du&&this.Nu(this.Cu,e)&&(this.ku(this.Cu),n=!0),n}Nu(e,n){if(!e.fromCache)return!0;const s=n!=="Offline";return(!this.options.Ou||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}xu(e){if(e.docChanges.length>0)return!0;const n=this.Cu&&this.Cu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ku(e){e=fs.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Du=!0,this.Su.next(e)}}/**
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
 */class Ap{constructor(e){this.key=e}}class Pp{constructor(e){this.key=e}}class N0{constructor(e,n){this.query=e,this.Ku=n,this.Gu=null,this.hasCachedResults=!1,this.current=!1,this.Qu=ne(),this.mutatedKeys=ne(),this.ju=$f(e),this.zu=new ss(this.ju)}get Wu(){return this.Ku}Hu(e,n){const s=n?n.Ju:new Ou,i=n?n.zu:this.zu;let r=n?n.mutatedKeys:this.mutatedKeys,o=i,a=!1;const l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,c=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((u,h)=>{const d=i.get(u),m=ho(this.query,h)?h:null,g=!!d&&this.mutatedKeys.has(d.key),f=!!m&&(m.hasLocalMutations||this.mutatedKeys.has(m.key)&&m.hasCommittedMutations);let v=!1;d&&m?d.data.isEqual(m.data)?g!==f&&(s.track({type:3,doc:m}),v=!0):this.Yu(d,m)||(s.track({type:2,doc:m}),v=!0,(l&&this.ju(m,l)>0||c&&this.ju(m,c)<0)&&(a=!0)):!d&&m?(s.track({type:0,doc:m}),v=!0):d&&!m&&(s.track({type:1,doc:d}),v=!0,(l||c)&&(a=!0)),v&&(m?(o=o.add(m),r=f?r.add(u):r.delete(u)):(o=o.delete(u),r=r.delete(u)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const u=this.query.limitType==="F"?o.last():o.first();o=o.delete(u.key),r=r.delete(u.key),s.track({type:1,doc:u})}return{zu:o,Ju:s,Li:a,mutatedKeys:r}}Yu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,s){const i=this.zu;this.zu=e.zu,this.mutatedKeys=e.mutatedKeys;const r=e.Ju.Ru();r.sort((c,u)=>function(h,d){const m=g=>{switch(g){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return K()}};return m(h)-m(d)}(c.type,u.type)||this.ju(c.doc,u.doc)),this.Zu(s);const o=n?this.Xu():[],a=this.Qu.size===0&&this.current?1:0,l=a!==this.Gu;return this.Gu=a,r.length!==0||l?{snapshot:new fs(this.query,e.zu,i,r,e.mutatedKeys,a===0,l,!1,!!s&&s.resumeToken.approximateByteSize()>0),tc:o}:{tc:o}}Pu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({zu:this.zu,Ju:new Ou,mutatedKeys:this.mutatedKeys,Li:!1},!1)):{tc:[]}}ec(e){return!this.Ku.has(e)&&!!this.zu.has(e)&&!this.zu.get(e).hasLocalMutations}Zu(e){e&&(e.addedDocuments.forEach(n=>this.Ku=this.Ku.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ku=this.Ku.delete(n)),this.current=e.current)}Xu(){if(!this.current)return[];const e=this.Qu;this.Qu=ne(),this.zu.forEach(s=>{this.ec(s.key)&&(this.Qu=this.Qu.add(s.key))});const n=[];return e.forEach(s=>{this.Qu.has(s)||n.push(new Pp(s))}),this.Qu.forEach(s=>{e.has(s)||n.push(new Ap(s))}),n}nc(e){this.Ku=e.Yi,this.Qu=ne();const n=this.Hu(e.documents);return this.applyChanges(n,!0)}sc(){return fs.fromInitialDocuments(this.query,this.zu,this.mutatedKeys,this.Gu===0,this.hasCachedResults)}}class R0{constructor(e,n,s){this.query=e,this.targetId=n,this.view=s}}class O0{constructor(e){this.key=e,this.ic=!1}}class L0{constructor(e,n,s,i,r,o){this.localStore=e,this.remoteStore=n,this.eventManager=s,this.sharedClientState=i,this.currentUser=r,this.maxConcurrentLimboResolutions=o,this.rc={},this.oc=new _s(a=>Kf(a),uo),this.uc=new Map,this.cc=new Set,this.ac=new Le(B.comparator),this.hc=new Map,this.lc=new jl,this.fc={},this.dc=new Map,this._c=ds.Sn(),this.onlineState="Unknown",this.wc=void 0}get isPrimaryClient(){return this.wc===!0}}async function M0(t,e){const n=K0(t);let s,i;const r=n.oc.get(e);if(r)s=r.targetId,n.sharedClientState.addLocalQueryTarget(s),i=r.view.sc();else{const o=await r0(n.localStore,Jt(e));n.isPrimaryClient&&vp(n.remoteStore,o);const a=n.sharedClientState.addLocalQueryTarget(o.targetId);s=o.targetId,i=await U0(n,e,s,a==="current",o.resumeToken)}return i}async function U0(t,e,n,s,i){t.mc=(h,d,m)=>async function(g,f,v,C){let S=f.view.Hu(v);S.Li&&(S=await Pu(g.localStore,f.query,!1).then(({documents:A})=>f.view.Hu(A,S)));const E=C&&C.targetChanges.get(f.targetId),w=f.view.applyChanges(S,g.isPrimaryClient,E);return Mu(g,f.targetId,w.tc),w.snapshot}(t,h,d,m);const r=await Pu(t.localStore,e,!0),o=new N0(e,r.Yi),a=o.Hu(r.documents),l=Di.createSynthesizedTargetChangeForCurrentChange(n,s&&t.onlineState!=="Offline",i),c=o.applyChanges(a,t.isPrimaryClient,l);Mu(t,n,c.tc);const u=new R0(e,n,o);return t.oc.set(e,u),t.uc.has(n)?t.uc.get(n).push(e):t.uc.set(n,[e]),c.snapshot}async function F0(t,e){const n=Y(t),s=n.oc.get(e),i=n.uc.get(s.targetId);if(i.length>1)return n.uc.set(s.targetId,i.filter(r=>!uo(r,e))),void n.oc.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Va(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),wp(n.remoteStore,s.targetId),xa(n,s.targetId)}).catch(ki)):(xa(n,s.targetId),await Va(n.localStore,s.targetId,!0))}async function V0(t,e,n){const s=$0(t);try{const i=await function(r,o){const a=Y(r),l=Re.now(),c=o.reduce((d,m)=>d.add(m.key),ne());let u,h;return a.persistence.runTransaction("Locally write mutations","readwrite",d=>{let m=Zt(),g=ne();return a.ji.getEntries(d,c).next(f=>{m=f,m.forEach((v,C)=>{C.isValidDocument()||(g=g.add(v))})}).next(()=>a.localDocuments.getOverlayedDocuments(d,m)).next(f=>{u=f;const v=[];for(const C of o){const S=c_(C,u.get(C.key).overlayedDocument);S!=null&&v.push(new bn(C.key,S,qf(S.value.mapValue),st.exists(!0)))}return a.mutationQueue.addMutationBatch(d,l,v,o)}).next(f=>{h=f;const v=f.applyToLocalDocumentSet(u,g);return a.documentOverlayCache.saveOverlays(d,f.batchId,v)})}).then(()=>({batchId:h.batchId,changes:sp(u)}))}(s.localStore,e);s.sharedClientState.addPendingMutation(i.batchId),function(r,o,a){let l=r.fc[r.currentUser.toKey()];l||(l=new Le(le)),l=l.insert(o,a),r.fc[r.currentUser.toKey()]=l}(s,i.batchId,n),await Ri(s,i.changes),await wo(s.remoteStore)}catch(i){const r=Gl(i,"Failed to persist write");n.reject(r)}}async function Dp(t,e){const n=Y(t);try{const s=await n0(n.localStore,e);e.targetChanges.forEach((i,r)=>{const o=n.hc.get(r);o&&(pe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?o.ic=!0:i.modifiedDocuments.size>0?pe(o.ic):i.removedDocuments.size>0&&(pe(o.ic),o.ic=!1))}),await Ri(n,s,e)}catch(s){await ki(s)}}function Lu(t,e,n){const s=Y(t);if(s.isPrimaryClient&&n===0||!s.isPrimaryClient&&n===1){const i=[];s.oc.forEach((r,o)=>{const a=o.view.Pu(e);a.snapshot&&i.push(a.snapshot)}),function(r,o){const a=Y(r);a.onlineState=o;let l=!1;a.queries.forEach((c,u)=>{for(const h of u.listeners)h.Pu(o)&&(l=!0)}),l&&Ql(a)}(s.eventManager,e),i.length&&s.rc.Ho(i),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function x0(t,e,n){const s=Y(t);s.sharedClientState.updateQueryState(e,"rejected",n);const i=s.hc.get(e),r=i&&i.key;if(r){let o=new Le(B.comparator);o=o.insert(r,$e.newNoDocument(r,Q.min()));const a=ne().add(r),l=new go(Q.min(),new Map,new Oe(le),o,a);await Dp(s,l),s.ac=s.ac.remove(r),s.hc.delete(e),Yl(s)}else await Va(s.localStore,e,!1).then(()=>xa(s,e,n)).catch(ki)}async function B0(t,e){const n=Y(t),s=e.batch.batchId;try{const i=await t0(n.localStore,e);Rp(n,s,null),Np(n,s),n.sharedClientState.updateMutationState(s,"acknowledged"),await Ri(n,i)}catch(i){await ki(i)}}async function j0(t,e,n){const s=Y(t);try{const i=await function(r,o){const a=Y(r);return a.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let c;return a.mutationQueue.lookupMutationBatch(l,o).next(u=>(pe(u!==null),c=u.keys(),a.mutationQueue.removeMutationBatch(l,u))).next(()=>a.mutationQueue.performConsistencyCheck(l)).next(()=>a.documentOverlayCache.removeOverlaysForBatchId(l,c,o)).next(()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,c)).next(()=>a.localDocuments.getDocuments(l,c))})}(s.localStore,e);Rp(s,e,n),Np(s,e),s.sharedClientState.updateMutationState(e,"rejected",n),await Ri(s,i)}catch(i){await ki(i)}}function Np(t,e){(t.dc.get(e)||[]).forEach(n=>{n.resolve()}),t.dc.delete(e)}function Rp(t,e,n){const s=Y(t);let i=s.fc[s.currentUser.toKey()];if(i){const r=i.get(e);r&&(n?r.reject(n):r.resolve(),i=i.remove(e)),s.fc[s.currentUser.toKey()]=i}}function xa(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const s of t.uc.get(e))t.oc.delete(s),n&&t.rc.gc(s,n);t.uc.delete(e),t.isPrimaryClient&&t.lc.ds(e).forEach(s=>{t.lc.containsKey(s)||Op(t,s)})}function Op(t,e){t.cc.delete(e.path.canonicalString());const n=t.ac.get(e);n!==null&&(wp(t.remoteStore,n),t.ac=t.ac.remove(e),t.hc.delete(n),Yl(t))}function Mu(t,e,n){for(const s of n)s instanceof Ap?(t.lc.addReference(s.key,e),q0(t,s)):s instanceof Pp?(F("SyncEngine","Document no longer in limbo: "+s.key),t.lc.removeReference(s.key,e),t.lc.containsKey(s.key)||Op(t,s.key)):K()}function q0(t,e){const n=e.key,s=n.path.canonicalString();t.ac.get(n)||t.cc.has(s)||(F("SyncEngine","New document in limbo: "+n),t.cc.add(s),Yl(t))}function Yl(t){for(;t.cc.size>0&&t.ac.size<t.maxConcurrentLimboResolutions;){const e=t.cc.values().next().value;t.cc.delete(e);const n=new B(ye.fromString(e)),s=t._c.next();t.hc.set(s,new O0(n)),t.ac=t.ac.insert(n,s),vp(t.remoteStore,new Rn(Jt(Fl(n.path)),s,2,Ol.at))}}async function Ri(t,e,n){const s=Y(t),i=[],r=[],o=[];s.oc.isEmpty()||(s.oc.forEach((a,l)=>{o.push(s.mc(l,e,n).then(c=>{if((c||n)&&s.isPrimaryClient&&s.sharedClientState.updateQueryState(l.targetId,c!=null&&c.fromCache?"not-current":"current"),c){i.push(c);const u=zl.Ni(l.targetId,c);r.push(u)}}))}),await Promise.all(o),s.rc.Ho(i),await async function(a,l){const c=Y(a);try{await c.persistence.runTransaction("notifyLocalViewChanges","readwrite",u=>T.forEach(l,h=>T.forEach(h.Ci,d=>c.persistence.referenceDelegate.addReference(u,h.targetId,d)).next(()=>T.forEach(h.xi,d=>c.persistence.referenceDelegate.removeReference(u,h.targetId,d)))))}catch(u){if(!Ci(u))throw u;F("LocalStore","Failed to update sequence numbers: "+u)}for(const u of l){const h=u.targetId;if(!u.fromCache){const d=c.Ki.get(h),m=d.snapshotVersion,g=d.withLastLimboFreeSnapshotVersion(m);c.Ki=c.Ki.insert(h,g)}}}(s.localStore,r))}async function z0(t,e){const n=Y(t);if(!n.currentUser.isEqual(e)){F("SyncEngine","User change. New user:",e.toKey());const s=await pp(n.localStore,e);n.currentUser=e,function(i,r){i.dc.forEach(o=>{o.forEach(a=>{a.reject(new N(I.CANCELLED,r))})}),i.dc.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Ri(n,s.Wi)}}function H0(t,e){const n=Y(t),s=n.hc.get(e);if(s&&s.ic)return ne().add(s.key);{let i=ne();const r=n.uc.get(e);if(!r)return i;for(const o of r){const a=n.oc.get(o);i=i.unionWith(a.view.Wu)}return i}}function K0(t){const e=Y(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=Dp.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=H0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=x0.bind(null,e),e.rc.Ho=P0.bind(null,e.eventManager),e.rc.gc=D0.bind(null,e.eventManager),e}function $0(t){const e=Y(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=B0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=j0.bind(null,e),e}class W0{constructor(){this.synchronizeTabs=!1}async initialize(e){this.Tt=yo(e.databaseInfo.databaseId),this.sharedClientState=this.Ic(e),this.persistence=this.Tc(e),await this.persistence.start(),this.localStore=this.Ec(e),this.gcScheduler=this.Ac(e,this.localStore),this.indexBackfillerScheduler=this.Rc(e,this.localStore)}Ac(e,n){return null}Rc(e,n){return null}Ec(e){return e0(this.persistence,new J_,e.initialUser,this.Tt)}Tc(e){return new Y_(ql.qs,this.Tt)}Ic(e){return new a0}async terminate(){this.gcScheduler&&this.gcScheduler.stop(),await this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class G0{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Lu(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=z0.bind(null,this.syncEngine),await k0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new A0}createDatastore(e){const n=yo(e.databaseInfo.databaseId),s=(i=e.databaseInfo,new h0(i));var i;return function(r,o,a,l){return new p0(r,o,a,l)}(e.authCredentials,e.appCheckCredentials,s,n)}createRemoteStore(e){return n=this.localStore,s=this.datastore,i=e.asyncQueue,r=a=>Lu(this.syncEngine,a,0),o=Nu.C()?new Nu:new l0,new g0(n,s,i,r,o);var n,s,i,r,o}createSyncEngine(e,n){return function(s,i,r,o,a,l,c){const u=new L0(s,i,r,o,a,l);return c&&(u.wc=!0),u}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}terminate(){return async function(e){const n=Y(e);F("RemoteStore","RemoteStore shutting down."),n.mu.add(5),await Ni(n),n.yu.shutdown(),n.pu.set("Unknown")}(this.remoteStore)}}/**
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
 */class Lp{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.vc(this.observer.next,e)}error(e){this.observer.error?this.vc(this.observer.error,e):Xt("Uncaught Error in snapshot listener:",e.toString())}Pc(){this.muted=!0}vc(e,n){this.muted||setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */class Q0{constructor(e,n,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=s,this.databaseInfo=i,this.user=Ke.UNAUTHENTICATED,this.clientId=Rf.R(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(s,async r=>{F("FirestoreClient","Received user=",r.uid),await this.authCredentialListener(r),this.user=r}),this.appCheckCredentials.start(s,r=>(F("FirestoreClient","Received new app check token=",r),this.appCheckCredentialListener(r,this.user)))}async getConfiguration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new N(I.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const e=new hn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this.onlineComponents&&await this.onlineComponents.terminate(),this.offlineComponents&&await this.offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const s=Gl(n,"Failed to shutdown persistence");e.reject(s)}}),e.promise}}async function Y0(t,e){t.asyncQueue.verifyOperationInProgress(),F("FirestoreClient","Initializing OfflineComponentProvider");const n=await t.getConfiguration();await e.initialize(n);let s=n.initialUser;t.setCredentialChangeListener(async i=>{s.isEqual(i)||(await pp(e.localStore,i),s=i)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t.offlineComponents=e}async function X0(t,e){t.asyncQueue.verifyOperationInProgress();const n=await J0(t);F("FirestoreClient","Initializing OnlineComponentProvider");const s=await t.getConfiguration();await e.initialize(n,s),t.setCredentialChangeListener(i=>Ru(e.remoteStore,i)),t.setAppCheckTokenChangeListener((i,r)=>Ru(e.remoteStore,r)),t.onlineComponents=e}async function J0(t){return t.offlineComponents||(F("FirestoreClient","Using default OfflineComponentProvider"),await Y0(t,new W0)),t.offlineComponents}async function Mp(t){return t.onlineComponents||(F("FirestoreClient","Using default OnlineComponentProvider"),await X0(t,new G0)),t.onlineComponents}function Z0(t){return Mp(t).then(e=>e.syncEngine)}async function Ba(t){const e=await Mp(t),n=e.eventManager;return n.onListen=M0.bind(null,e.syncEngine),n.onUnlisten=F0.bind(null,e.syncEngine),n}function Up(t,e,n={}){const s=new hn;return t.asyncQueue.enqueueAndForget(async()=>function(i,r,o,a,l){const c=new Lp({next:h=>{r.enqueueAndForget(()=>kp(i,u)),h.fromCache&&a.source==="server"?l.reject(new N(I.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(h)},error:h=>l.reject(h)}),u=new Cp(o,c,{includeMetadataChanges:!0,Ou:!0});return Sp(i,u)}(await Ba(t),t.asyncQueue,e,n,s)),s.promise}const Uu=new Map;/**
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
 */function Fp(t,e,n){if(!n)throw new N(I.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function eE(t,e,n,s){if(e===!0&&s===!0)throw new N(I.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Fu(t){if(!B.isDocumentKey(t))throw new N(I.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Vu(t){if(B.isDocumentKey(t))throw new N(I.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function bo(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(n){return n.constructor?n.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":K()}function it(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new N(I.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=bo(t);throw new N(I.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */class xu{constructor(e){var n;if(e.host===void 0){if(e.ssl!==void 0)throw new N(I.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(n=e.ssl)===null||n===void 0||n;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new N(I.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.useFetchStreams=!!e.useFetchStreams,eE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling)}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}/**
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
 */class _o{constructor(e,n,s,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new xu({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new N(I.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(e){if(this._settingsFrozen)throw new N(I.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new xu(e),e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new Sb;switch(n.type){case"gapi":const s=n.client;return new Pb(s,n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new N(I.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){const n=Uu.get(e);n&&(F("ComponentProvider","Removing Datastore"),Uu.delete(e),n.terminate())}(this),Promise.resolve()}}function tE(t,e,n,s={}){var i;const r=(t=it(t,_o))._getSettings();if(r.host!=="firestore.googleapis.com"&&r.host!==e&&Ca("Host has been set in both settings() and useEmulator(), emulator host will be used"),t._setSettings(Object.assign(Object.assign({},r),{host:`${e}:${n}`,ssl:!1})),s.mockUserToken){let o,a;if(typeof s.mockUserToken=="string")o=s.mockUserToken,a=Ke.MOCK_USER;else{o=Wh(s.mockUserToken,(i=t._app)===null||i===void 0?void 0:i.options.projectId);const l=s.mockUserToken.sub||s.mockUserToken.user_id;if(!l)throw new N(I.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");a=new Ke(l)}t._authCredentials=new kb(new Nf(o,a))}}/**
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
 */class rt{constructor(e,n,s){this.converter=n,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new dn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new rt(this.firestore,e,this._key)}}class _n{constructor(e,n,s){this.converter=n,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new _n(this.firestore,e,this._query)}}class dn extends _n{constructor(e,n,s){super(e,n,Fl(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new rt(this.firestore,null,new B(e))}withConverter(e){return new dn(this.firestore,e,this._path)}}function ht(t,e,...n){if(t=be(t),Fp("collection","path",e),t instanceof _o){const s=ye.fromString(e,...n);return Vu(s),new dn(t,null,s)}{if(!(t instanceof rt||t instanceof dn))throw new N(I.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(ye.fromString(e,...n));return Vu(s),new dn(t.firestore,null,s)}}function Vn(t,e,...n){if(t=be(t),arguments.length===1&&(e=Rf.R()),Fp("doc","path",e),t instanceof _o){const s=ye.fromString(e,...n);return Fu(s),new rt(t,null,new B(s))}{if(!(t instanceof rt||t instanceof dn))throw new N(I.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(ye.fromString(e,...n));return Fu(s),new rt(t.firestore,t instanceof dn?t.converter:null,new B(s))}}/**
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
 */class nE{constructor(){this.qc=Promise.resolve(),this.Uc=[],this.Kc=!1,this.Gc=[],this.Qc=null,this.jc=!1,this.zc=!1,this.Wc=[],this.ko=new gp(this,"async_queue_retry"),this.Hc=()=>{const n=Qo();n&&F("AsyncQueue","Visibility state changed to "+n.visibilityState),this.ko.Vo()};const e=Qo();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Hc)}get isShuttingDown(){return this.Kc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Jc(),this.Yc(e)}enterRestrictedMode(e){if(!this.Kc){this.Kc=!0,this.zc=e||!1;const n=Qo();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Hc)}}enqueue(e){if(this.Jc(),this.Kc)return new Promise(()=>{});const n=new hn;return this.Yc(()=>this.Kc&&this.zc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Uc.push(e),this.Zc()))}async Zc(){if(this.Uc.length!==0){try{await this.Uc[0](),this.Uc.shift(),this.ko.reset()}catch(e){if(!Ci(e))throw e;F("AsyncQueue","Operation failed with retryable error: "+e)}this.Uc.length>0&&this.ko.vo(()=>this.Zc())}}Yc(e){const n=this.qc.then(()=>(this.jc=!0,e().catch(s=>{this.Qc=s,this.jc=!1;const i=function(r){let o=r.message||"";return r.stack&&(o=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),o}(s);throw Xt("INTERNAL UNHANDLED ERROR: ",i),s}).then(s=>(this.jc=!1,s))));return this.qc=n,n}enqueueAfterDelay(e,n,s){this.Jc(),this.Wc.indexOf(e)>-1&&(n=0);const i=Wl.createAndSchedule(this,e,n,s,r=>this.Xc(r));return this.Gc.push(i),i}Jc(){this.Qc&&K()}verifyOperationInProgress(){}async ta(){let e;do e=this.qc,await e;while(e!==this.qc)}ea(e){for(const n of this.Gc)if(n.timerId===e)return!0;return!1}na(e){return this.ta().then(()=>{this.Gc.sort((n,s)=>n.targetTimeMs-s.targetTimeMs);for(const n of this.Gc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.ta()})}sa(e){this.Wc.push(e)}Xc(e){const n=this.Gc.indexOf(e);this.Gc.splice(n,1)}}function Bu(t){return function(e,n){if(typeof e!="object"||e===null)return!1;const s=e;for(const i of n)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class Ut extends _o{constructor(e,n,s,i){super(e,n,s,i),this.type="firestore",this._queue=new nE,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Vp(this),this._firestoreClient.terminate()}}function sE(t,e){const n=typeof t=="object"?t:tl(),s=typeof t=="string"?t:e||"(default)",i=jr(n,"firestore").getImmediate({identifier:s});if(!i._initialized){const r=Kh("firestore");r&&tE(i,...r)}return i}function Oi(t){return t._firestoreClient||Vp(t),t._firestoreClient.verifyNotTerminated(),t._firestoreClient}function Vp(t){var e;const n=t._freezeSettings(),s=function(i,r,o,a){return new xb(i,r,o,a.host,a.ssl,a.experimentalForceLongPolling,a.experimentalAutoDetectLongPolling,a.useFetchStreams)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,n);t._firestoreClient=new Q0(t._authCredentials,t._appCheckCredentials,t._queue,s)}/**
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
 */class ps{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ps(Je.fromBase64String(e))}catch(n){throw new N(I.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new ps(Je.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class Li{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new N(I.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new We(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Xl{constructor(e){this._methodName=e}}/**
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
 */class Jl{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new N(I.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new N(I.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return le(this._lat,e._lat)||le(this._long,e._long)}}/**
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
 */const iE=/^__.*__$/;class rE{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return this.fieldMask!==null?new bn(e,this.data,this.fieldMask,n,this.fieldTransforms):new Pi(e,this.data,n,this.fieldTransforms)}}class xp{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return new bn(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function Bp(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw K()}}class Zl{constructor(e,n,s,i,r,o){this.settings=e,this.databaseId=n,this.Tt=s,this.ignoreUndefinedProperties=i,r===void 0&&this.ia(),this.fieldTransforms=r||[],this.fieldMask=o||[]}get path(){return this.settings.path}get ra(){return this.settings.ra}oa(e){return new Zl(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.Tt,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ua(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.oa({path:s,ca:!1});return i.aa(e),i}ha(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.oa({path:s,ca:!1});return i.ia(),i}la(e){return this.oa({path:void 0,ca:!0})}fa(e){return Mr(e,this.settings.methodName,this.settings.da||!1,this.path,this.settings._a)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}ia(){if(this.path)for(let e=0;e<this.path.length;e++)this.aa(this.path.get(e))}aa(e){if(e.length===0)throw this.fa("Document fields must not be empty");if(Bp(this.ra)&&iE.test(e))throw this.fa('Document fields cannot begin and end with "__"')}}class oE{constructor(e,n,s){this.databaseId=e,this.ignoreUndefinedProperties=n,this.Tt=s||yo(e)}wa(e,n,s,i=!1){return new Zl({ra:e,methodName:n,_a:s,path:We.emptyPath(),ca:!1,da:i},this.databaseId,this.Tt,this.ignoreUndefinedProperties)}}function Mi(t){const e=t._freezeSettings(),n=yo(t._databaseId);return new oE(t._databaseId,!!e.ignoreUndefinedProperties,n)}function ec(t,e,n,s,i,r={}){const o=t.wa(r.merge||r.mergeFields?2:0,e,n,i);tc("Data must be an object, but it was:",o,s);const a=zp(s,o);let l,c;if(r.merge)l=new ft(o.fieldMask),c=o.fieldTransforms;else if(r.mergeFields){const u=[];for(const h of r.mergeFields){const d=ja(e,h,n);if(!o.contains(d))throw new N(I.INVALID_ARGUMENT,`Field '${d}' is specified in your field mask but missing from your input data.`);Kp(u,d)||u.push(d)}l=new ft(u),c=o.fieldTransforms.filter(h=>l.covers(h.field))}else l=null,c=o.fieldTransforms;return new rE(new lt(a),l,c)}class Eo extends Xl{_toFieldTransform(e){if(e.ra!==2)throw e.ra===1?e.fa(`${this._methodName}() can only appear at the top level of your update data`):e.fa(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Eo}}function jp(t,e,n,s){const i=t.wa(1,e,n);tc("Data must be an object, but it was:",i,s);const r=[],o=lt.empty();qn(s,(l,c)=>{const u=nc(e,l,n);c=be(c);const h=i.ha(u);if(c instanceof Eo)r.push(u);else{const d=Ui(c,h);d!=null&&(r.push(u),o.set(u,d))}});const a=new ft(r);return new xp(o,a,i.fieldTransforms)}function qp(t,e,n,s,i,r){const o=t.wa(1,e,n),a=[ja(e,s,n)],l=[i];if(r.length%2!=0)throw new N(I.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let d=0;d<r.length;d+=2)a.push(ja(e,r[d])),l.push(r[d+1]);const c=[],u=lt.empty();for(let d=a.length-1;d>=0;--d)if(!Kp(c,a[d])){const m=a[d];let g=l[d];g=be(g);const f=o.ha(m);if(g instanceof Eo)c.push(m);else{const v=Ui(g,f);v!=null&&(c.push(m),u.set(m,v))}}const h=new ft(c);return new xp(u,h,o.fieldTransforms)}function aE(t,e,n,s=!1){return Ui(n,t.wa(s?4:3,e))}function Ui(t,e){if(Hp(t=be(t)))return tc("Unsupported field value:",e,t),zp(t,e);if(t instanceof Xl)return function(n,s){if(!Bp(s.ra))throw s.fa(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s.fa(`${n._methodName}() is not currently supported inside arrays`);const i=n._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.ca&&e.ra!==4)throw e.fa("Nested arrays are not supported");return function(n,s){const i=[];let r=0;for(const o of n){let a=Ui(o,s.la(r));a==null&&(a={nullValue:"NULL_VALUE"}),i.push(a),r++}return{arrayValue:{values:i}}}(t,e)}return function(n,s){if((n=be(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return s_(s.Tt,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const i=Re.fromDate(n);return{timestampValue:Or(s.Tt,i)}}if(n instanceof Re){const i=new Re(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Or(s.Tt,i)}}if(n instanceof Jl)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof ps)return{bytesValue:lp(s.Tt,n._byteString)};if(n instanceof rt){const i=s.databaseId,r=n.firestore._databaseId;if(!r.isEqual(i))throw s.fa(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:xl(n.firestore._databaseId||s.databaseId,n._key.path)}}throw s.fa(`Unsupported field value: ${bo(n)}`)}(t,e)}function zp(t,e){const n={};return Of(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):qn(t,(s,i)=>{const r=Ui(i,e.ua(s));r!=null&&(n[s]=r)}),{mapValue:{fields:n}}}function Hp(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Re||t instanceof Jl||t instanceof ps||t instanceof rt||t instanceof Xl)}function tc(t,e,n){if(!Hp(n)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(n)){const s=bo(n);throw s==="an object"?e.fa(t+" a custom object"):e.fa(t+" "+s)}}function ja(t,e,n){if((e=be(e))instanceof Li)return e._internalPath;if(typeof e=="string")return nc(t,e);throw Mr("Field path arguments must be of type string or ",t,!1,void 0,n)}const lE=new RegExp("[~\\*/\\[\\]]");function nc(t,e,n){if(e.search(lE)>=0)throw Mr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Li(...e.split("."))._internalPath}catch{throw Mr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Mr(t,e,n,s,i){const r=s&&!s.isEmpty(),o=i!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(r||o)&&(l+=" (found",r&&(l+=` in field ${s}`),o&&(l+=` in document ${i}`),l+=")"),new N(I.INVALID_ARGUMENT,a+t+l)}function Kp(t,e){return t.some(n=>n.isEqual(e))}/**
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
 */class $p{constructor(e,n,s,i,r){this._firestore=e,this._userDataWriter=n,this._key=s,this._document=i,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new rt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new cE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(sc("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class cE extends $p{data(){return super.data()}}function sc(t,e){return typeof e=="string"?nc(t,e):e instanceof Li?e._internalPath:e._delegate._internalPath}/**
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
 */function Wp(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new N(I.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class ic{}class uE extends ic{}function Gp(t,e,...n){let s=[];e instanceof ic&&s.push(e),s=s.concat(n),function(i){const r=i.filter(a=>a instanceof rc).length,o=i.filter(a=>a instanceof Io).length;if(r>1||r>0&&o>0)throw new N(I.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(s);for(const i of s)t=i._apply(t);return t}class Io extends uE{constructor(e,n,s){super(),this._field=e,this._op=n,this._value=s,this.type="where"}static _create(e,n,s){return new Io(e,n,s)}_apply(e){const n=this._parse(e);return Qp(e._query,n),new _n(e.firestore,e.converter,Ra(e._query,n))}_parse(e){const n=Mi(e.firestore);return function(i,r,o,a,l,c,u){let h;if(l.isKeyField()){if(c==="array-contains"||c==="array-contains-any")throw new N(I.INVALID_ARGUMENT,`Invalid Query. You can't perform '${c}' queries on documentId().`);if(c==="in"||c==="not-in"){qu(u,c);const d=[];for(const m of u)d.push(ju(a,i,m));h={arrayValue:{values:d}}}else h=ju(a,i,u)}else c!=="in"&&c!=="not-in"&&c!=="array-contains-any"||qu(u,c),h=aE(o,r,u,c==="in"||c==="not-in");return Pe.create(l,c,h)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}function qa(t,e,n){const s=e,i=sc("where",t);return Io._create(i,s,n)}class rc extends ic{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new rc(e,n)}_parse(e){const n=this._queryConstraints.map(s=>s._parse(e)).filter(s=>s.getFilters().length>0);return n.length===1?n[0]:St.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(s,i){let r=s;const o=i.getFlattenedFilters();for(const a of o)Qp(r,a),r=Ra(r,a)}(e._query,n),new _n(e.firestore,e.converter,Ra(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}function ju(t,e,n){if(typeof(n=be(n))=="string"){if(n==="")throw new N(I.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Hf(e)&&n.indexOf("/")!==-1)throw new N(I.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const s=e.path.child(ye.fromString(n));if(!B.isDocumentKey(s))throw new N(I.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return fu(t,new B(s))}if(n instanceof rt)return fu(t,n._key);throw new N(I.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${bo(n)}.`)}function qu(t,e){if(!Array.isArray(t)||t.length===0)throw new N(I.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Qp(t,e){if(e.isInequality()){const s=Vl(t),i=e.field;if(s!==null&&!s.isEqual(i))throw new N(I.INVALID_ARGUMENT,`Invalid query. All where filters with an inequality (<, <=, !=, not-in, >, or >=) must be on the same field. But you have inequality filters on '${s.toString()}' and '${i.toString()}'`);const r=zf(t);r!==null&&hE(t,i,r)}const n=function(s,i){for(const r of s)for(const o of r.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null}(t.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new N(I.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new N(I.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}function hE(t,e,n){if(!n.isEqual(e))throw new N(I.INVALID_ARGUMENT,`Invalid query. You have a where filter with an inequality (<, <=, !=, not-in, >, or >=) on field '${e.toString()}' and so you must also use '${e.toString()}' as your first argument to orderBy(), but your first orderBy() is on field '${n.toString()}' instead.`)}class dE{convertValue(e,n="none"){switch(Fn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ae(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(cs(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 10:return this.convertObject(e.mapValue,n);default:throw K()}}convertObject(e,n){const s={};return qn(e.fields,(i,r)=>{s[i]=this.convertValue(r,n)}),s}convertGeoPoint(e){return new Jl(Ae(e.latitude),Ae(e.longitude))}convertArray(e,n){return(e.values||[]).map(s=>this.convertValue(s,n))}convertServerTimestamp(e,n){switch(n){case"previous":const s=Mf(e);return s==null?null:this.convertValue(s,n);case"estimate":return this.convertTimestamp(ni(e));default:return null}}convertTimestamp(e){const n=mn(e);return new Re(n.seconds,n.nanos)}convertDocumentKey(e,n){const s=ye.fromString(e);pe(fp(s));const i=new ti(s.get(1),s.get(3)),r=new B(s.popFirst(5));return i.isEqual(n)||Xt(`Document ${r} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),r}}/**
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
 */function oc(t,e,n){let s;return s=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,s}/**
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
 */class Rs{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Yp extends $p{constructor(e,n,s,i,r,o){super(e,n,s,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new lr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const s=this._document.data.field(sc("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,n.serverTimestamps)}}}class lr extends Yp{data(e={}){return super.data(e)}}class ac{constructor(e,n,s,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new Rs(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(s=>{e.call(n,new lr(this._firestore,this._userDataWriter,s.key,s,new Rs(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new N(I.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let r=0;return s._snapshot.docChanges.map(o=>{const a=new lr(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Rs(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:a,oldIndex:-1,newIndex:r++}})}{let r=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{const a=new lr(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Rs(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);let l=-1,c=-1;return o.type!==0&&(l=r.indexOf(o.doc.key),r=r.delete(o.doc.key)),o.type!==1&&(r=r.add(o.doc),c=r.indexOf(o.doc.key)),{type:fE(o.type),doc:a,oldIndex:l,newIndex:c}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function fE(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return K()}}class To extends dE{constructor(e){super(),this.firestore=e}convertBytes(e){return new ps(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new rt(this.firestore,null,n)}}function Xp(t){t=it(t,_n);const e=it(t.firestore,Ut),n=Oi(e),s=new To(e);return Wp(t._query),Up(n,t._query).then(i=>new ac(e,s,t,i))}function Yo(t){t=it(t,_n);const e=it(t.firestore,Ut),n=Oi(e),s=new To(e);return Up(n,t._query,{source:"server"}).then(i=>new ac(e,s,t,i))}function pE(t,e,n){t=it(t,rt);const s=it(t.firestore,Ut),i=oc(t.converter,e,n);return Fi(s,[ec(Mi(s),"setDoc",t._key,i,t.converter!==null,n).toMutation(t._key,st.none())])}function lc(t,e,n,...s){t=it(t,rt);const i=it(t.firestore,Ut),r=Mi(i);let o;return o=typeof(e=be(e))=="string"||e instanceof Li?qp(r,"updateDoc",t._key,e,n,s):jp(r,"updateDoc",t._key,e),Fi(i,[o.toMutation(t._key,st.exists(!0))])}function mE(t){return Fi(it(t.firestore,Ut),[new mo(t._key,st.none())])}function Jp(t,e){const n=it(t.firestore,Ut),s=Vn(t),i=oc(t.converter,e);return Fi(n,[ec(Mi(t.firestore),"addDoc",s._key,i,t.converter!==null,{}).toMutation(s._key,st.exists(!1))]).then(()=>s)}function Xo(t,...e){var n,s,i;t=be(t);let r={includeMetadataChanges:!1},o=0;typeof e[o]!="object"||Bu(e[o])||(r=e[o],o++);const a={includeMetadataChanges:r.includeMetadataChanges};if(Bu(e[o])){const h=e[o];e[o]=(n=h.next)===null||n===void 0?void 0:n.bind(h),e[o+1]=(s=h.error)===null||s===void 0?void 0:s.bind(h),e[o+2]=(i=h.complete)===null||i===void 0?void 0:i.bind(h)}let l,c,u;if(t instanceof rt)c=it(t.firestore,Ut),u=Fl(t._key.path),l={next:h=>{e[o]&&e[o](gE(c,t,h))},error:e[o+1],complete:e[o+2]};else{const h=it(t,_n);c=it(h.firestore,Ut),u=h._query;const d=new To(c);l={next:m=>{e[o]&&e[o](new ac(c,d,h,m))},error:e[o+1],complete:e[o+2]},Wp(t._query)}return function(h,d,m,g){const f=new Lp(g),v=new Cp(d,f,m);return h.asyncQueue.enqueueAndForget(async()=>Sp(await Ba(h),v)),()=>{f.Pc(),h.asyncQueue.enqueueAndForget(async()=>kp(await Ba(h),v))}}(Oi(c),u,a,l)}function Fi(t,e){return function(n,s){const i=new hn;return n.asyncQueue.enqueueAndForget(async()=>V0(await Z0(n),s,i)),i.promise}(Oi(t),e)}function gE(t,e,n){const s=n.docs.get(e._key),i=new To(t);return new Yp(t,i,e._key,s,new Rs(n.hasPendingWrites,n.fromCache),e.converter)}/**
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
 */class yE{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=Mi(e)}set(e,n,s){this._verifyNotCommitted();const i=Jo(e,this._firestore),r=oc(i.converter,n,s),o=ec(this._dataReader,"WriteBatch.set",i._key,r,i.converter!==null,s);return this._mutations.push(o.toMutation(i._key,st.none())),this}update(e,n,s,...i){this._verifyNotCommitted();const r=Jo(e,this._firestore);let o;return o=typeof(n=be(n))=="string"||n instanceof Li?qp(this._dataReader,"WriteBatch.update",r._key,n,s,i):jp(this._dataReader,"WriteBatch.update",r._key,n),this._mutations.push(o.toMutation(r._key,st.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Jo(e,this._firestore);return this._mutations=this._mutations.concat(new mo(n._key,st.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new N(I.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Jo(t,e){if((t=be(t)).firestore!==e)throw new N(I.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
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
 */function za(t){return Oi(t=it(t,Ut)),new yE(t,e=>Fi(t,e))}(function(t,e=!0){(function(n){bs=n})(gs),Ln(new fn("firestore",(n,{instanceIdentifier:s,options:i})=>{const r=n.getProvider("app").getImmediate(),o=new Ut(new Cb(n.getProvider("auth-internal")),new Nb(n.getProvider("app-check-internal")),function(a,l){if(!Object.prototype.hasOwnProperty.apply(a.options,["projectId"]))throw new N(I.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ti(a.options.projectId,l)}(r,s),r);return i=Object.assign({useFetchStreams:e},i),o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),Nt(cu,"3.8.4",t),Nt(cu,"3.8.4","esm2017")})();/**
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
 */const Zp="firebasestorage.googleapis.com",vE="storageBucket",wE=2*60*1e3,bE=10*60*1e3;/**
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
 */class qt extends jt{constructor(e,n,s=0){super(Zo(e),`Firebase Storage: ${n} (${Zo(e)})`),this.status_=s,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,qt.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Zo(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Ft;(function(t){t.UNKNOWN="unknown",t.OBJECT_NOT_FOUND="object-not-found",t.BUCKET_NOT_FOUND="bucket-not-found",t.PROJECT_NOT_FOUND="project-not-found",t.QUOTA_EXCEEDED="quota-exceeded",t.UNAUTHENTICATED="unauthenticated",t.UNAUTHORIZED="unauthorized",t.UNAUTHORIZED_APP="unauthorized-app",t.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",t.INVALID_CHECKSUM="invalid-checksum",t.CANCELED="canceled",t.INVALID_EVENT_NAME="invalid-event-name",t.INVALID_URL="invalid-url",t.INVALID_DEFAULT_BUCKET="invalid-default-bucket",t.NO_DEFAULT_BUCKET="no-default-bucket",t.CANNOT_SLICE_BLOB="cannot-slice-blob",t.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",t.NO_DOWNLOAD_URL="no-download-url",t.INVALID_ARGUMENT="invalid-argument",t.INVALID_ARGUMENT_COUNT="invalid-argument-count",t.APP_DELETED="app-deleted",t.INVALID_ROOT_OPERATION="invalid-root-operation",t.INVALID_FORMAT="invalid-format",t.INTERNAL_ERROR="internal-error",t.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Ft||(Ft={}));function Zo(t){return"storage/"+t}function _E(){const t="An unknown error occurred, please check the error payload for server response.";return new qt(Ft.UNKNOWN,t)}function EE(){return new qt(Ft.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function IE(){return new qt(Ft.CANCELED,"User canceled the upload/download.")}function TE(t){return new qt(Ft.INVALID_URL,"Invalid URL '"+t+"'.")}function SE(t){return new qt(Ft.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+t+"'.")}function zu(t){return new qt(Ft.INVALID_ARGUMENT,t)}function em(){return new qt(Ft.APP_DELETED,"The Firebase app was deleted.")}function kE(t){return new qt(Ft.INVALID_ROOT_OPERATION,"The operation '"+t+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}/**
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
 */class It{constructor(e,n){this.bucket=e,this.path_=n}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,n){let s;try{s=It.makeFromUrl(e,n)}catch{return new It(e,"")}if(s.path==="")return s;throw SE(e)}static makeFromUrl(e,n){let s=null;const i="([A-Za-z0-9.\\-_]+)";function r(w){w.path.charAt(w.path.length-1)==="/"&&(w.path_=w.path_.slice(0,-1))}const o="(/(.*))?$",a=new RegExp("^gs://"+i+o,"i"),l={bucket:1,path:3};function c(w){w.path_=decodeURIComponent(w.path)}const u="v[A-Za-z0-9_]+",h=n.replace(/[.]/g,"\\."),d="(/([^?#]*).*)?$",m=new RegExp(`^https?://${h}/${u}/b/${i}/o${d}`,"i"),g={bucket:1,path:3},f=n===Zp?"(?:storage.googleapis.com|storage.cloud.google.com)":n,v="([^?#]*)",C=new RegExp(`^https?://${f}/${i}/${v}`,"i"),E=[{regex:a,indices:l,postModify:r},{regex:m,indices:g,postModify:c},{regex:C,indices:{bucket:1,path:2},postModify:c}];for(let w=0;w<E.length;w++){const A=E[w],U=A.regex.exec(e);if(U){const V=U[A.indices.bucket];let W=U[A.indices.path];W||(W=""),s=new It(V,W),A.postModify(s);break}}if(s==null)throw TE(e);return s}}class CE{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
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
 */function AE(t,e,n){let s=1,i=null,r=null,o=!1,a=0;function l(){return a===2}let c=!1;function u(...v){c||(c=!0,e.apply(null,v))}function h(v){i=setTimeout(()=>{i=null,t(m,l())},v)}function d(){r&&clearTimeout(r)}function m(v,...C){if(c){d();return}if(v){d(),u.call(null,v,...C);return}if(l()||o){d(),u.call(null,v,...C);return}s<64&&(s*=2);let E;a===1?(a=2,E=0):E=(s+Math.random())*1e3,h(E)}let g=!1;function f(v){g||(g=!0,d(),!c&&(i!==null?(v||(a=2),clearTimeout(i),h(0)):v||(a=1)))}return h(0),r=setTimeout(()=>{o=!0,f(!0)},n),f}function PE(t){t(!1)}/**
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
 */function DE(t){return t!==void 0}function Hu(t,e,n,s){if(s<e)throw zu(`Invalid value for '${t}'. Expected ${e} or greater.`);if(s>n)throw zu(`Invalid value for '${t}'. Expected ${n} or less.`)}function NE(t){const e=encodeURIComponent;let n="?";for(const s in t)if(t.hasOwnProperty(s)){const i=e(s)+"="+e(t[s]);n=n+i+"&"}return n=n.slice(0,-1),n}/**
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
 */var Ur;(function(t){t[t.NO_ERROR=0]="NO_ERROR",t[t.NETWORK_ERROR=1]="NETWORK_ERROR",t[t.ABORT=2]="ABORT"})(Ur||(Ur={}));/**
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
 */function RE(t,e){const n=t>=500&&t<600,i=[408,429].indexOf(t)!==-1,r=e.indexOf(t)!==-1;return n||i||r}/**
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
 */class OE{constructor(e,n,s,i,r,o,a,l,c,u,h,d=!0){this.url_=e,this.method_=n,this.headers_=s,this.body_=i,this.successCodes_=r,this.additionalRetryCodes_=o,this.callback_=a,this.errorCallback_=l,this.timeout_=c,this.progressCallback_=u,this.connectionFactory_=h,this.retry=d,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((m,g)=>{this.resolve_=m,this.reject_=g,this.start_()})}start_(){const e=(s,i)=>{if(i){s(!1,new Ji(!1,null,!0));return}const r=this.connectionFactory_();this.pendingConnection_=r;const o=a=>{const l=a.loaded,c=a.lengthComputable?a.total:-1;this.progressCallback_!==null&&this.progressCallback_(l,c)};this.progressCallback_!==null&&r.addUploadProgressListener(o),r.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&r.removeUploadProgressListener(o),this.pendingConnection_=null;const a=r.getErrorCode()===Ur.NO_ERROR,l=r.getStatus();if(!a||RE(l,this.additionalRetryCodes_)&&this.retry){const u=r.getErrorCode()===Ur.ABORT;s(!1,new Ji(!1,null,u));return}const c=this.successCodes_.indexOf(l)!==-1;s(!0,new Ji(c,r))})},n=(s,i)=>{const r=this.resolve_,o=this.reject_,a=i.connection;if(i.wasSuccessCode)try{const l=this.callback_(a,a.getResponse());DE(l)?r(l):r()}catch(l){o(l)}else if(a!==null){const l=_E();l.serverResponse=a.getErrorText(),this.errorCallback_?o(this.errorCallback_(a,l)):o(l)}else if(i.canceled){const l=this.appDelete_?em():IE();o(l)}else{const l=EE();o(l)}};this.canceled_?n(!1,new Ji(!1,null,!0)):this.backoffId_=AE(e,n,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&PE(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Ji{constructor(e,n,s){this.wasSuccessCode=e,this.connection=n,this.canceled=!!s}}function LE(t,e){e!==null&&e.length>0&&(t.Authorization="Firebase "+e)}function ME(t,e){t["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function UE(t,e){e&&(t["X-Firebase-GMPID"]=e)}function FE(t,e){e!==null&&(t["X-Firebase-AppCheck"]=e)}function VE(t,e,n,s,i,r,o=!0){const a=NE(t.urlParams),l=t.url+a,c=Object.assign({},t.headers);return UE(c,e),LE(c,n),ME(c,r),FE(c,s),new OE(l,t.method,c,t.body,t.successCodes,t.additionalRetryCodes,t.handler,t.errorHandler,t.timeout,t.progressCallback,i,o)}/**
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
 */function xE(t){if(t.length===0)return null;const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function BE(t){const e=t.lastIndexOf("/",t.length-2);return e===-1?t:t.slice(e+1)}/**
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
 */class Fr{constructor(e,n){this._service=e,n instanceof It?this._location=n:this._location=It.makeFromUrl(n,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,n){return new Fr(e,n)}get root(){const e=new It(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return BE(this._location.path)}get storage(){return this._service}get parent(){const e=xE(this._location.path);if(e===null)return null;const n=new It(this._location.bucket,e);return new Fr(this._service,n)}_throwIfRoot(e){if(this._location.path==="")throw kE(e)}}function Ku(t,e){const n=e==null?void 0:e[vE];return n==null?null:It.makeFromBucketSpec(n,t)}function jE(t,e,n,s={}){t.host=`${e}:${n}`,t._protocol="http";const{mockUserToken:i}=s;i&&(t._overrideAuthToken=typeof i=="string"?i:Wh(i,t.app.options.projectId))}class qE{constructor(e,n,s,i,r){this.app=e,this._authProvider=n,this._appCheckProvider=s,this._url=i,this._firebaseVersion=r,this._bucket=null,this._host=Zp,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=wE,this._maxUploadRetryTime=bE,this._requests=new Set,i!=null?this._bucket=It.makeFromBucketSpec(i,this._host):this._bucket=Ku(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=It.makeFromBucketSpec(this._url,e):this._bucket=Ku(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){Hu("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){Hu("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const n=await e.getToken();if(n!==null)return n.accessToken}return null}async _getAppCheckToken(){const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Fr(this,e)}_makeRequest(e,n,s,i,r=!0){if(this._deleted)return new CE(em());{const o=VE(e,this._appId,s,i,n,this._firebaseVersion,r);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,n){const[s,i]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,n,s,i).getPromise()}}const $u="@firebase/storage",Wu="0.11.2";/**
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
 */const tm="storage";function zE(t=tl(),e){t=be(t);const s=jr(t,tm).getImmediate({identifier:e}),i=Kh("storage");return i&&HE(s,...i),s}function HE(t,e,n,s={}){jE(t,e,n,s)}function KE(t,{instanceIdentifier:e}){const n=t.getProvider("app").getImmediate(),s=t.getProvider("auth-internal"),i=t.getProvider("app-check-internal");return new qE(n,s,i,e,gs)}function $E(){Ln(new fn(tm,KE,"PUBLIC").setMultipleInstances(!0)),Nt($u,Wu,""),Nt($u,Wu,"esm2017")}$E();const WE={apiKey:"AIzaSyDuGOTHz4qCZA1bbNNmmKi39HhEz9nXgnY",authDomain:"db-pacientes.firebaseapp.com",projectId:"db-pacientes",storageBucket:"db-pacientes.appspot.com",messagingSenderId:"404316742828",appId:"1:404316742828:web:9316fea39b46abfcd4ab09"},cc=Yh(WE);zE(cc);const ea=bw(cc),Se=sE(cc);function Gu(t,e,n){const s=t.slice();return s[12]=e[n],s[14]=n,s}function Qu(t){let e,n=t[12].plan+"",s;return{c(){e=_("option"),s=H(n),e.__value=t[14],e.value=e.__value},m(i,r){O(i,e,r),y(e,s)},p(i,r){r&4&&n!==(n=i[12].plan+"")&&he(s,n)},d(i){i&&R(e)}}}function GE(t){let e,n,s,i,r,o,a=t[2],l=[];for(let c=0;c<a.length;c+=1)l[c]=Qu(Gu(t,a,c));return{c(){e=_("div"),n=_("input"),s=L(),i=_("select");for(let c=0;c<l.length;c+=1)l[c].c();p(n,"type","checkbox"),p(n,"name","CheckBoxParticular"),p(n,"id","CheckBoxParticular"),p(i,"name","plan"),p(i,"id","plan"),p(i,"class","svelte-1de4xhy"),t[1]===void 0&&Hs(()=>t[8].call(i)),Hi(i,"SelectPlanVisible",t[0]),Hi(i,"SelectPlanHidden",t[3]),p(e,"id","selectPlanContainer"),p(e,"class","svelte-1de4xhy")},m(c,u){O(c,e,u),y(e,n),n.checked=t[0],y(e,s),y(e,i);for(let h=0;h<l.length;h+=1)l[h]&&l[h].m(i,null);dr(i,t[1]),r||(o=[te(n,"change",t[7]),te(n,"change",t[4]),te(i,"change",t[8]),te(i,"change",t[5])],r=!0)},p(c,[u]){if(u&1&&(n.checked=c[0]),u&4){a=c[2];let h;for(h=0;h<a.length;h+=1){const d=Gu(c,a,h);l[h]?l[h].p(d,u):(l[h]=Qu(d),l[h].c(),l[h].m(i,null))}for(;h<l.length;h+=1)l[h].d(1);l.length=a.length}u&2&&dr(i,c[1]),u&1&&Hi(i,"SelectPlanVisible",c[0]),u&8&&Hi(i,"SelectPlanHidden",c[3])},i:re,o:re,d(c){c&&R(e),ci(l,c),r=!1,yt(o)}}}function QE(t,e,n){let{planes:s}=e,{planSeleccionado:i}=e,{SelectPlanVisible:r}=e,{indicePlan:o}=e,a;const l=f=>{n(0,r=f)},c=()=>{h("clickCheckPlan",{valor:{SelectPlanVisible:r}})},u=f=>{var v=f.target.checked;l(v),c()},h=ui(),d=f=>{n(1,o=parseInt(f.target.value)),console.log(`tipo de dato indicePlan: ${typeof o}, indicePlan ${o}`),console.log(`planSeleccionado.plan antes de modificarlo${i.plan}, indicePlan ${o}`),n(6,i=s[o]),console.log(`planSeleccionado.plan despues de modificarlo${i.plan}, indicePlan ${o}`),h("cambioPlan",i)};function m(){r=this.checked,n(0,r)}function g(){o=Mh(this),n(1,o)}return t.$$set=f=>{"planes"in f&&n(2,s=f.planes),"planSeleccionado"in f&&n(6,i=f.planSeleccionado),"SelectPlanVisible"in f&&n(0,r=f.SelectPlanVisible),"indicePlan"in f&&n(1,o=f.indicePlan)},t.$$.update=()=>{t.$$.dirty&1&&n(3,a=!r)},[r,o,s,a,u,d,i,m,g]}class YE extends Bt{constructor(e){super(),xt(this,e,QE,GE,Ct,{planes:2,planSeleccionado:6,SelectPlanVisible:0,indicePlan:1})}}var XE=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function JE(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var nm={exports:{}};/*!
 * Toastify js 1.12.0
 * https://github.com/apvarun/toastify-js
 * @license MIT licensed
 *
 * Copyright (C) 2018 Varun A P
 */(function(t){(function(e,n){t.exports?t.exports=n():e.Toastify=n()})(XE,function(e){var n=function(o){return new n.lib.init(o)},s="1.12.0";n.defaults={oldestFirst:!0,text:"Toastify is awesome!",node:void 0,duration:3e3,selector:void 0,callback:function(){},destination:void 0,newWindow:!1,close:!1,gravity:"toastify-top",positionLeft:!1,position:"",backgroundColor:"",avatar:"",className:"",stopOnFocus:!0,onClick:function(){},offset:{x:0,y:0},escapeMarkup:!0,ariaLive:"polite",style:{background:""}},n.lib=n.prototype={toastify:s,constructor:n,init:function(o){return o||(o={}),this.options={},this.toastElement=null,this.options.text=o.text||n.defaults.text,this.options.node=o.node||n.defaults.node,this.options.duration=o.duration===0?0:o.duration||n.defaults.duration,this.options.selector=o.selector||n.defaults.selector,this.options.callback=o.callback||n.defaults.callback,this.options.destination=o.destination||n.defaults.destination,this.options.newWindow=o.newWindow||n.defaults.newWindow,this.options.close=o.close||n.defaults.close,this.options.gravity=o.gravity==="bottom"?"toastify-bottom":n.defaults.gravity,this.options.positionLeft=o.positionLeft||n.defaults.positionLeft,this.options.position=o.position||n.defaults.position,this.options.backgroundColor=o.backgroundColor||n.defaults.backgroundColor,this.options.avatar=o.avatar||n.defaults.avatar,this.options.className=o.className||n.defaults.className,this.options.stopOnFocus=o.stopOnFocus===void 0?n.defaults.stopOnFocus:o.stopOnFocus,this.options.onClick=o.onClick||n.defaults.onClick,this.options.offset=o.offset||n.defaults.offset,this.options.escapeMarkup=o.escapeMarkup!==void 0?o.escapeMarkup:n.defaults.escapeMarkup,this.options.ariaLive=o.ariaLive||n.defaults.ariaLive,this.options.style=o.style||n.defaults.style,o.backgroundColor&&(this.options.style.background=o.backgroundColor),this},buildToast:function(){if(!this.options)throw"Toastify is not initialized";var o=document.createElement("div");o.className="toastify on "+this.options.className,this.options.position?o.className+=" toastify-"+this.options.position:this.options.positionLeft===!0?(o.className+=" toastify-left",console.warn("Property `positionLeft` will be depreciated in further versions. Please use `position` instead.")):o.className+=" toastify-right",o.className+=" "+this.options.gravity,this.options.backgroundColor&&console.warn('DEPRECATION NOTICE: "backgroundColor" is being deprecated. Please use the "style.background" property.');for(var a in this.options.style)o.style[a]=this.options.style[a];if(this.options.ariaLive&&o.setAttribute("aria-live",this.options.ariaLive),this.options.node&&this.options.node.nodeType===Node.ELEMENT_NODE)o.appendChild(this.options.node);else if(this.options.escapeMarkup?o.innerText=this.options.text:o.innerHTML=this.options.text,this.options.avatar!==""){var l=document.createElement("img");l.src=this.options.avatar,l.className="toastify-avatar",this.options.position=="left"||this.options.positionLeft===!0?o.appendChild(l):o.insertAdjacentElement("afterbegin",l)}if(this.options.close===!0){var c=document.createElement("button");c.type="button",c.setAttribute("aria-label","Close"),c.className="toast-close",c.innerHTML="&#10006;",c.addEventListener("click",function(v){v.stopPropagation(),this.removeElement(this.toastElement),window.clearTimeout(this.toastElement.timeOutValue)}.bind(this));var u=window.innerWidth>0?window.innerWidth:screen.width;(this.options.position=="left"||this.options.positionLeft===!0)&&u>360?o.insertAdjacentElement("afterbegin",c):o.appendChild(c)}if(this.options.stopOnFocus&&this.options.duration>0){var h=this;o.addEventListener("mouseover",function(v){window.clearTimeout(o.timeOutValue)}),o.addEventListener("mouseleave",function(){o.timeOutValue=window.setTimeout(function(){h.removeElement(o)},h.options.duration)})}if(typeof this.options.destination<"u"&&o.addEventListener("click",function(v){v.stopPropagation(),this.options.newWindow===!0?window.open(this.options.destination,"_blank"):window.location=this.options.destination}.bind(this)),typeof this.options.onClick=="function"&&typeof this.options.destination>"u"&&o.addEventListener("click",function(v){v.stopPropagation(),this.options.onClick()}.bind(this)),typeof this.options.offset=="object"){var d=i("x",this.options),m=i("y",this.options),g=this.options.position=="left"?d:"-"+d,f=this.options.gravity=="toastify-top"?m:"-"+m;o.style.transform="translate("+g+","+f+")"}return o},showToast:function(){this.toastElement=this.buildToast();var o;if(typeof this.options.selector=="string"?o=document.getElementById(this.options.selector):this.options.selector instanceof HTMLElement||typeof ShadowRoot<"u"&&this.options.selector instanceof ShadowRoot?o=this.options.selector:o=document.body,!o)throw"Root element is not defined";var a=n.defaults.oldestFirst?o.firstChild:o.lastChild;return o.insertBefore(this.toastElement,a),n.reposition(),this.options.duration>0&&(this.toastElement.timeOutValue=window.setTimeout(function(){this.removeElement(this.toastElement)}.bind(this),this.options.duration)),this},hideToast:function(){this.toastElement.timeOutValue&&clearTimeout(this.toastElement.timeOutValue),this.removeElement(this.toastElement)},removeElement:function(o){o.className=o.className.replace(" on",""),window.setTimeout(function(){this.options.node&&this.options.node.parentNode&&this.options.node.parentNode.removeChild(this.options.node),o.parentNode&&o.parentNode.removeChild(o),this.options.callback.call(o),n.reposition()}.bind(this),400)}},n.reposition=function(){for(var o={top:15,bottom:15},a={top:15,bottom:15},l={top:15,bottom:15},c=document.getElementsByClassName("toastify"),u,h=0;h<c.length;h++){r(c[h],"toastify-top")===!0?u="toastify-top":u="toastify-bottom";var d=c[h].offsetHeight;u=u.substr(9,u.length-1);var m=15,g=window.innerWidth>0?window.innerWidth:screen.width;g<=360?(c[h].style[u]=l[u]+"px",l[u]+=d+m):r(c[h],"toastify-left")===!0?(c[h].style[u]=o[u]+"px",o[u]+=d+m):(c[h].style[u]=a[u]+"px",a[u]+=d+m)}return this};function i(o,a){return a.offset[o]?isNaN(a.offset[o])?a.offset[o]:a.offset[o]+"px":"0px"}function r(o,a){return!o||typeof a!="string"?!1:!!(o.className&&o.className.trim().split(/\s+/gi).indexOf(a)>-1)}return n.lib.init.prototype=n.lib,n})})(nm);var ZE=nm.exports;const dt=JE(ZE),sm="SweetAlert2:",eI=t=>{const e=[];for(let n=0;n<t.length;n++)e.indexOf(t[n])===-1&&e.push(t[n]);return e},uc=t=>t.charAt(0).toUpperCase()+t.slice(1),gt=t=>Array.prototype.slice.call(t),ct=t=>{console.warn(`${sm} ${typeof t=="object"?t.join(" "):t}`)},Hn=t=>{console.error(`${sm} ${t}`)},Yu=[],tI=t=>{Yu.includes(t)||(Yu.push(t),ct(t))},nI=(t,e)=>{tI(`"${t}" is deprecated and will be removed in the next major release. Please use "${e}" instead.`)},So=t=>typeof t=="function"?t():t,hc=t=>t&&typeof t.toPromise=="function",Vi=t=>hc(t)?t.toPromise():Promise.resolve(t),dc=t=>t&&Promise.resolve(t)===t,is={title:"",titleText:"",text:"",html:"",footer:"",icon:void 0,iconColor:void 0,iconHtml:void 0,template:void 0,toast:!1,showClass:{popup:"swal2-show",backdrop:"swal2-backdrop-show",icon:"swal2-icon-show"},hideClass:{popup:"swal2-hide",backdrop:"swal2-backdrop-hide",icon:"swal2-icon-hide"},customClass:{},target:"body",color:void 0,backdrop:!0,heightAuto:!0,allowOutsideClick:!0,allowEscapeKey:!0,allowEnterKey:!0,stopKeydownPropagation:!0,keydownListenerCapture:!1,showConfirmButton:!0,showDenyButton:!1,showCancelButton:!1,preConfirm:void 0,preDeny:void 0,confirmButtonText:"OK",confirmButtonAriaLabel:"",confirmButtonColor:void 0,denyButtonText:"No",denyButtonAriaLabel:"",denyButtonColor:void 0,cancelButtonText:"Cancel",cancelButtonAriaLabel:"",cancelButtonColor:void 0,buttonsStyling:!0,reverseButtons:!1,focusConfirm:!0,focusDeny:!1,focusCancel:!1,returnFocus:!0,showCloseButton:!1,closeButtonHtml:"&times;",closeButtonAriaLabel:"Close this dialog",loaderHtml:"",showLoaderOnConfirm:!1,showLoaderOnDeny:!1,imageUrl:void 0,imageWidth:void 0,imageHeight:void 0,imageAlt:"",timer:void 0,timerProgressBar:!1,width:void 0,padding:void 0,background:void 0,input:void 0,inputPlaceholder:"",inputLabel:"",inputValue:"",inputOptions:{},inputAutoTrim:!0,inputAttributes:{},inputValidator:void 0,returnInputValueOnDeny:!1,validationMessage:void 0,grow:!1,position:"center",progressSteps:[],currentProgressStep:void 0,progressStepsDistance:void 0,willOpen:void 0,didOpen:void 0,didRender:void 0,willClose:void 0,didClose:void 0,didDestroy:void 0,scrollbarPadding:!0},sI=["allowEscapeKey","allowOutsideClick","background","buttonsStyling","cancelButtonAriaLabel","cancelButtonColor","cancelButtonText","closeButtonAriaLabel","closeButtonHtml","color","confirmButtonAriaLabel","confirmButtonColor","confirmButtonText","currentProgressStep","customClass","denyButtonAriaLabel","denyButtonColor","denyButtonText","didClose","didDestroy","footer","hideClass","html","icon","iconColor","iconHtml","imageAlt","imageHeight","imageUrl","imageWidth","preConfirm","preDeny","progressSteps","returnFocus","reverseButtons","showCancelButton","showCloseButton","showConfirmButton","showDenyButton","text","title","titleText","willClose"],iI={},rI=["allowOutsideClick","allowEnterKey","backdrop","focusConfirm","focusDeny","focusCancel","returnFocus","heightAuto","keydownListenerCapture"],im=t=>Object.prototype.hasOwnProperty.call(is,t),rm=t=>sI.indexOf(t)!==-1,Ha=t=>iI[t],oI=t=>{im(t)||ct(`Unknown parameter "${t}"`)},aI=t=>{rI.includes(t)&&ct(`The parameter "${t}" is incompatible with toasts`)},lI=t=>{Ha(t)&&nI(t,Ha(t))},cI=t=>{!t.backdrop&&t.allowOutsideClick&&ct('"allowOutsideClick" parameter requires `backdrop` parameter to be set to `true`');for(const e in t)oI(e),t.toast&&aI(e),lI(e)},uI="swal2-",om=t=>{const e={};for(const n in t)e[t[n]]=uI+t[n];return e},b=om(["container","shown","height-auto","iosfix","popup","modal","no-backdrop","no-transition","toast","toast-shown","show","hide","close","title","html-container","actions","confirm","deny","cancel","default-outline","footer","icon","icon-content","image","input","file","range","select","radio","checkbox","label","textarea","inputerror","input-label","validation-message","progress-steps","active-progress-step","progress-step","progress-step-line","loader","loading","styled","top","top-start","top-end","top-left","top-right","center","center-start","center-end","center-left","center-right","bottom","bottom-start","bottom-end","bottom-left","bottom-right","grow-row","grow-column","grow-fullscreen","rtl","timer-progress-bar","timer-progress-bar-container","scrollbar-measure","icon-success","icon-warning","icon-info","icon-question","icon-error"]),Bs=om(["success","warning","info","question","error"]),Ze=()=>document.body.querySelector(`.${b.container}`),xi=t=>{const e=Ze();return e?e.querySelector(t):null},bt=t=>xi(`.${t}`),ce=()=>bt(b.popup),Bi=()=>bt(b.icon),am=()=>bt(b.title),Vr=()=>bt(b["html-container"]),lm=()=>bt(b.image),cm=()=>bt(b["progress-steps"]),ko=()=>bt(b["validation-message"]),kt=()=>xi(`.${b.actions} .${b.confirm}`),yn=()=>xi(`.${b.actions} .${b.deny}`),hI=()=>bt(b["input-label"]),Is=()=>xi(`.${b.loader}`),xn=()=>xi(`.${b.actions} .${b.cancel}`),ji=()=>bt(b.actions),um=()=>bt(b.footer),Co=()=>bt(b["timer-progress-bar"]),fc=()=>bt(b.close),dI=`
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
`,pc=()=>{const t=gt(ce().querySelectorAll('[tabindex]:not([tabindex="-1"]):not([tabindex="0"])')).sort((n,s)=>{const i=parseInt(n.getAttribute("tabindex")),r=parseInt(s.getAttribute("tabindex"));return i>r?1:i<r?-1:0}),e=gt(ce().querySelectorAll(dI)).filter(n=>n.getAttribute("tabindex")!=="-1");return eI(t.concat(e)).filter(n=>pt(n))},mc=()=>Gt(document.body,b.shown)&&!Gt(document.body,b["toast-shown"])&&!Gt(document.body,b["no-backdrop"]),Ao=()=>ce()&&Gt(ce(),b.toast),fI=()=>ce().hasAttribute("data-loading"),rs={previousBodyPadding:null},Ge=(t,e)=>{if(t.textContent="",e){const s=new DOMParser().parseFromString(e,"text/html");gt(s.querySelector("head").childNodes).forEach(i=>{t.appendChild(i)}),gt(s.querySelector("body").childNodes).forEach(i=>{t.appendChild(i)})}},Gt=(t,e)=>{if(!e)return!1;const n=e.split(/\s+/);for(let s=0;s<n.length;s++)if(!t.classList.contains(n[s]))return!1;return!0},pI=(t,e)=>{gt(t.classList).forEach(n=>{!Object.values(b).includes(n)&&!Object.values(Bs).includes(n)&&!Object.values(e.showClass).includes(n)&&t.classList.remove(n)})},wt=(t,e,n)=>{if(pI(t,e),e.customClass&&e.customClass[n]){if(typeof e.customClass[n]!="string"&&!e.customClass[n].forEach)return ct(`Invalid type of customClass.${n}! Expected string or iterable object, got "${typeof e.customClass[n]}"`);ie(t,e.customClass[n])}},gc=(t,e)=>{if(!e)return null;switch(e){case"select":case"textarea":case"file":return t.querySelector(`.${b.popup} > .${b[e]}`);case"checkbox":return t.querySelector(`.${b.popup} > .${b.checkbox} input`);case"radio":return t.querySelector(`.${b.popup} > .${b.radio} input:checked`)||t.querySelector(`.${b.popup} > .${b.radio} input:first-child`);case"range":return t.querySelector(`.${b.popup} > .${b.range} input`);default:return t.querySelector(`.${b.popup} > .${b.input}`)}},hm=t=>{if(t.focus(),t.type!=="file"){const e=t.value;t.value="",t.value=e}},dm=(t,e,n)=>{!t||!e||(typeof e=="string"&&(e=e.split(/\s+/).filter(Boolean)),e.forEach(s=>{Array.isArray(t)?t.forEach(i=>{n?i.classList.add(s):i.classList.remove(s)}):n?t.classList.add(s):t.classList.remove(s)}))},ie=(t,e)=>{dm(t,e,!0)},Vt=(t,e)=>{dm(t,e,!1)},ln=(t,e)=>{const n=gt(t.childNodes);for(let s=0;s<n.length;s++)if(Gt(n[s],e))return n[s]},js=(t,e,n)=>{n===`${parseInt(n)}`&&(n=parseInt(n)),n||parseInt(n)===0?t.style[e]=typeof n=="number"?`${n}px`:n:t.style.removeProperty(e)},qe=(t,e="flex")=>{t.style.display=e},et=t=>{t.style.display="none"},Xu=(t,e,n,s)=>{const i=t.querySelector(e);i&&(i.style[n]=s)},Po=(t,e,n)=>{e?qe(t,n):et(t)},pt=t=>!!(t&&(t.offsetWidth||t.offsetHeight||t.getClientRects().length)),mI=()=>!pt(kt())&&!pt(yn())&&!pt(xn()),Ju=t=>t.scrollHeight>t.clientHeight,fm=t=>{const e=window.getComputedStyle(t),n=parseFloat(e.getPropertyValue("animation-duration")||"0"),s=parseFloat(e.getPropertyValue("transition-duration")||"0");return n>0||s>0},yc=(t,e=!1)=>{const n=Co();pt(n)&&(e&&(n.style.transition="none",n.style.width="100%"),setTimeout(()=>{n.style.transition=`width ${t/1e3}s linear`,n.style.width="0%"},10))},gI=()=>{const t=Co(),e=parseInt(window.getComputedStyle(t).width);t.style.removeProperty("transition"),t.style.width="100%";const n=parseInt(window.getComputedStyle(t).width),s=e/n*100;t.style.removeProperty("transition"),t.style.width=`${s}%`},pm=()=>typeof window>"u"||typeof document>"u",yI=100,X={},vI=()=>{X.previousActiveElement&&X.previousActiveElement.focus?(X.previousActiveElement.focus(),X.previousActiveElement=null):document.body&&document.body.focus()},wI=t=>new Promise(e=>{if(!t)return e();const n=window.scrollX,s=window.scrollY;X.restoreFocusTimeout=setTimeout(()=>{vI(),e()},yI),window.scrollTo(n,s)}),bI=`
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
`.replace(/(^|\n)\s*/g,""),_I=()=>{const t=Ze();return t?(t.remove(),Vt([document.documentElement,document.body],[b["no-backdrop"],b["toast-shown"],b["has-column"]]),!0):!1},Tn=()=>{X.currentInstance.resetValidationMessage()},EI=()=>{const t=ce(),e=ln(t,b.input),n=ln(t,b.file),s=t.querySelector(`.${b.range} input`),i=t.querySelector(`.${b.range} output`),r=ln(t,b.select),o=t.querySelector(`.${b.checkbox} input`),a=ln(t,b.textarea);e.oninput=Tn,n.onchange=Tn,r.onchange=Tn,o.onchange=Tn,a.oninput=Tn,s.oninput=()=>{Tn(),i.value=s.value},s.onchange=()=>{Tn(),s.nextSibling.value=s.value}},II=t=>typeof t=="string"?document.querySelector(t):t,TI=t=>{const e=ce();e.setAttribute("role",t.toast?"alert":"dialog"),e.setAttribute("aria-live",t.toast?"polite":"assertive"),t.toast||e.setAttribute("aria-modal","true")},SI=t=>{window.getComputedStyle(t).direction==="rtl"&&ie(Ze(),b.rtl)},kI=t=>{const e=_I();if(pm()){Hn("SweetAlert2 requires document to initialize");return}const n=document.createElement("div");n.className=b.container,e&&ie(n,b["no-transition"]),Ge(n,bI);const s=II(t.target);s.appendChild(n),TI(t),SI(s),EI()},vc=(t,e)=>{t instanceof HTMLElement?e.appendChild(t):typeof t=="object"?CI(t,e):t&&Ge(e,t)},CI=(t,e)=>{t.jquery?AI(e,t):Ge(e,t.toString())},AI=(t,e)=>{if(t.textContent="",0 in e)for(let n=0;n in e;n++)t.appendChild(e[n].cloneNode(!0));else t.appendChild(e.cloneNode(!0))},oi=(()=>{if(pm())return!1;const t=document.createElement("div"),e={WebkitAnimation:"webkitAnimationEnd",animation:"animationend"};for(const n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&typeof t.style[n]<"u")return e[n];return!1})(),PI=()=>{const t=document.createElement("div");t.className=b["scrollbar-measure"],document.body.appendChild(t);const e=t.getBoundingClientRect().width-t.clientWidth;return document.body.removeChild(t),e},DI=(t,e)=>{const n=ji(),s=Is();!e.showConfirmButton&&!e.showDenyButton&&!e.showCancelButton?et(n):qe(n),wt(n,e,"actions"),NI(n,s,e),Ge(s,e.loaderHtml),wt(s,e,"loader")};function NI(t,e,n){const s=kt(),i=yn(),r=xn();ta(s,"confirm",n),ta(i,"deny",n),ta(r,"cancel",n),RI(s,i,r,n),n.reverseButtons&&(n.toast?(t.insertBefore(r,s),t.insertBefore(i,s)):(t.insertBefore(r,e),t.insertBefore(i,e),t.insertBefore(s,e)))}function RI(t,e,n,s){if(!s.buttonsStyling)return Vt([t,e,n],b.styled);ie([t,e,n],b.styled),s.confirmButtonColor&&(t.style.backgroundColor=s.confirmButtonColor,ie(t,b["default-outline"])),s.denyButtonColor&&(e.style.backgroundColor=s.denyButtonColor,ie(e,b["default-outline"])),s.cancelButtonColor&&(n.style.backgroundColor=s.cancelButtonColor,ie(n,b["default-outline"]))}function ta(t,e,n){Po(t,n[`show${uc(e)}Button`],"inline-block"),Ge(t,n[`${e}ButtonText`]),t.setAttribute("aria-label",n[`${e}ButtonAriaLabel`]),t.className=b[e],wt(t,n,`${e}Button`),ie(t,n[`${e}ButtonClass`])}function OI(t,e){typeof e=="string"?t.style.background=e:e||ie([document.documentElement,document.body],b["no-backdrop"])}function LI(t,e){e in b?ie(t,b[e]):(ct('The "position" parameter is not valid, defaulting to "center"'),ie(t,b.center))}function MI(t,e){if(e&&typeof e=="string"){const n=`grow-${e}`;n in b&&ie(t,b[n])}}const UI=(t,e)=>{const n=Ze();n&&(OI(n,e.backdrop),LI(n,e.position),MI(n,e.grow),wt(n,e,"container"))},J={awaitingPromise:new WeakMap,promise:new WeakMap,innerParams:new WeakMap,domCache:new WeakMap},FI=["input","file","range","select","radio","checkbox","textarea"],VI=(t,e)=>{const n=ce(),s=J.innerParams.get(t),i=!s||e.input!==s.input;FI.forEach(r=>{const o=b[r],a=ln(n,o);jI(r,e.inputAttributes),a.className=o,i&&et(a)}),e.input&&(i&&xI(e),qI(e))},xI=t=>{if(!at[t.input])return Hn(`Unexpected type of input! Expected "text", "email", "password", "number", "tel", "select", "radio", "checkbox", "textarea", "file" or "url", got "${t.input}"`);const e=mm(t.input),n=at[t.input](e,t);qe(n),setTimeout(()=>{hm(n)})},BI=t=>{for(let e=0;e<t.attributes.length;e++){const n=t.attributes[e].name;["type","value","style"].includes(n)||t.removeAttribute(n)}},jI=(t,e)=>{const n=gc(ce(),t);if(n){BI(n);for(const s in e)n.setAttribute(s,e[s])}},qI=t=>{const e=mm(t.input);t.customClass&&ie(e,t.customClass.input)},wc=(t,e)=>{(!t.placeholder||e.inputPlaceholder)&&(t.placeholder=e.inputPlaceholder)},qi=(t,e,n)=>{if(n.inputLabel){t.id=b.input;const s=document.createElement("label"),i=b["input-label"];s.setAttribute("for",t.id),s.className=i,ie(s,n.customClass.inputLabel),s.innerText=n.inputLabel,e.insertAdjacentElement("beforebegin",s)}},mm=t=>{const e=b[t]?b[t]:b.input;return ln(ce(),e)},at={};at.text=at.email=at.password=at.number=at.tel=at.url=(t,e)=>(typeof e.inputValue=="string"||typeof e.inputValue=="number"?t.value=e.inputValue:dc(e.inputValue)||ct(`Unexpected type of inputValue! Expected "string", "number" or "Promise", got "${typeof e.inputValue}"`),qi(t,t,e),wc(t,e),t.type=e.input,t);at.file=(t,e)=>(qi(t,t,e),wc(t,e),t);at.range=(t,e)=>{const n=t.querySelector("input"),s=t.querySelector("output");return n.value=e.inputValue,n.type=e.input,s.value=e.inputValue,qi(n,t,e),t};at.select=(t,e)=>{if(t.textContent="",e.inputPlaceholder){const n=document.createElement("option");Ge(n,e.inputPlaceholder),n.value="",n.disabled=!0,n.selected=!0,t.appendChild(n)}return qi(t,t,e),t};at.radio=t=>(t.textContent="",t);at.checkbox=(t,e)=>{const n=gc(ce(),"checkbox");n.value="1",n.id=b.checkbox,n.checked=!!e.inputValue;const s=t.querySelector("span");return Ge(s,e.inputPlaceholder),t};at.textarea=(t,e)=>{t.value=e.inputValue,wc(t,e),qi(t,t,e);const n=s=>parseInt(window.getComputedStyle(s).marginLeft)+parseInt(window.getComputedStyle(s).marginRight);return setTimeout(()=>{if("MutationObserver"in window){const s=parseInt(window.getComputedStyle(ce()).width),i=()=>{const r=t.offsetWidth+n(t);r>s?ce().style.width=`${r}px`:ce().style.width=null};new MutationObserver(i).observe(t,{attributes:!0,attributeFilter:["style"]})}}),t};const zI=(t,e)=>{const n=Vr();wt(n,e,"htmlContainer"),e.html?(vc(e.html,n),qe(n,"block")):e.text?(n.textContent=e.text,qe(n,"block")):et(n),VI(t,e)},HI=(t,e)=>{const n=um();Po(n,e.footer),e.footer&&vc(e.footer,n),wt(n,e,"footer")},KI=(t,e)=>{const n=fc();Ge(n,e.closeButtonHtml),wt(n,e,"closeButton"),Po(n,e.showCloseButton),n.setAttribute("aria-label",e.closeButtonAriaLabel)},$I=(t,e)=>{const n=J.innerParams.get(t),s=Bi();if(n&&e.icon===n.icon){eh(s,e),Zu(s,e);return}if(!e.icon&&!e.iconHtml)return et(s);if(e.icon&&Object.keys(Bs).indexOf(e.icon)===-1)return Hn(`Unknown icon! Expected "success", "error", "warning", "info" or "question", got "${e.icon}"`),et(s);qe(s),eh(s,e),Zu(s,e),ie(s,e.showClass.icon)},Zu=(t,e)=>{for(const n in Bs)e.icon!==n&&Vt(t,Bs[n]);ie(t,Bs[e.icon]),YI(t,e),WI(),wt(t,e,"icon")},WI=()=>{const t=ce(),e=window.getComputedStyle(t).getPropertyValue("background-color"),n=t.querySelectorAll("[class^=swal2-success-circular-line], .swal2-success-fix");for(let s=0;s<n.length;s++)n[s].style.backgroundColor=e},GI=`
  <div class="swal2-success-circular-line-left"></div>
  <span class="swal2-success-line-tip"></span> <span class="swal2-success-line-long"></span>
  <div class="swal2-success-ring"></div> <div class="swal2-success-fix"></div>
  <div class="swal2-success-circular-line-right"></div>
`,QI=`
  <span class="swal2-x-mark">
    <span class="swal2-x-mark-line-left"></span>
    <span class="swal2-x-mark-line-right"></span>
  </span>
`,eh=(t,e)=>{t.textContent="",e.iconHtml?Ge(t,th(e.iconHtml)):e.icon==="success"?Ge(t,GI):e.icon==="error"?Ge(t,QI):Ge(t,th({question:"?",warning:"!",info:"i"}[e.icon]))},YI=(t,e)=>{if(e.iconColor){t.style.color=e.iconColor,t.style.borderColor=e.iconColor;for(const n of[".swal2-success-line-tip",".swal2-success-line-long",".swal2-x-mark-line-left",".swal2-x-mark-line-right"])Xu(t,n,"backgroundColor",e.iconColor);Xu(t,".swal2-success-ring","borderColor",e.iconColor)}},th=t=>`<div class="${b["icon-content"]}">${t}</div>`,XI=(t,e)=>{const n=lm();if(!e.imageUrl)return et(n);qe(n,""),n.setAttribute("src",e.imageUrl),n.setAttribute("alt",e.imageAlt),js(n,"width",e.imageWidth),js(n,"height",e.imageHeight),n.className=b.image,wt(n,e,"image")},JI=t=>{const e=document.createElement("li");return ie(e,b["progress-step"]),Ge(e,t),e},ZI=t=>{const e=document.createElement("li");return ie(e,b["progress-step-line"]),t.progressStepsDistance&&(e.style.width=t.progressStepsDistance),e},eT=(t,e)=>{const n=cm();if(!e.progressSteps||e.progressSteps.length===0)return et(n);qe(n),n.textContent="",e.currentProgressStep>=e.progressSteps.length&&ct("Invalid currentProgressStep parameter, it should be less than progressSteps.length (currentProgressStep like JS arrays starts from 0)"),e.progressSteps.forEach((s,i)=>{const r=JI(s);if(n.appendChild(r),i===e.currentProgressStep&&ie(r,b["active-progress-step"]),i!==e.progressSteps.length-1){const o=ZI(e);n.appendChild(o)}})},tT=(t,e)=>{const n=am();Po(n,e.title||e.titleText,"block"),e.title&&vc(e.title,n),e.titleText&&(n.innerText=e.titleText),wt(n,e,"title")},nT=(t,e)=>{const n=Ze(),s=ce();e.toast?(js(n,"width",e.width),s.style.width="100%",s.insertBefore(Is(),Bi())):js(s,"width",e.width),js(s,"padding",e.padding),e.color&&(s.style.color=e.color),e.background&&(s.style.background=e.background),et(ko()),sT(s,e)},sT=(t,e)=>{t.className=`${b.popup} ${pt(t)?e.showClass.popup:""}`,e.toast?(ie([document.documentElement,document.body],b["toast-shown"]),ie(t,b.toast)):ie(t,b.modal),wt(t,e,"popup"),typeof e.customClass=="string"&&ie(t,e.customClass),e.icon&&ie(t,b[`icon-${e.icon}`])},gm=(t,e)=>{nT(t,e),UI(t,e),eT(t,e),$I(t,e),XI(t,e),tT(t,e),KI(t,e),zI(t,e),DI(t,e),HI(t,e),typeof e.didRender=="function"&&e.didRender(ce())},Ts=Object.freeze({cancel:"cancel",backdrop:"backdrop",close:"close",esc:"esc",timer:"timer"}),iT=()=>{gt(document.body.children).forEach(e=>{e===Ze()||e.contains(Ze())||(e.hasAttribute("aria-hidden")&&e.setAttribute("data-previous-aria-hidden",e.getAttribute("aria-hidden")),e.setAttribute("aria-hidden","true"))})},ym=()=>{gt(document.body.children).forEach(e=>{e.hasAttribute("data-previous-aria-hidden")?(e.setAttribute("aria-hidden",e.getAttribute("data-previous-aria-hidden")),e.removeAttribute("data-previous-aria-hidden")):e.removeAttribute("aria-hidden")})},vm=["swal-title","swal-html","swal-footer"],rT=t=>{const e=typeof t.template=="string"?document.querySelector(t.template):t.template;if(!e)return{};const n=e.content;return dT(n),Object.assign(oT(n),aT(n),lT(n),cT(n),uT(n),hT(n,vm))},oT=t=>{const e={};return gt(t.querySelectorAll("swal-param")).forEach(n=>{Bn(n,["name","value"]);const s=n.getAttribute("name"),i=n.getAttribute("value");typeof is[s]=="boolean"&&i==="false"&&(e[s]=!1),typeof is[s]=="object"&&(e[s]=JSON.parse(i))}),e},aT=t=>{const e={};return gt(t.querySelectorAll("swal-button")).forEach(n=>{Bn(n,["type","color","aria-label"]);const s=n.getAttribute("type");e[`${s}ButtonText`]=n.innerHTML,e[`show${uc(s)}Button`]=!0,n.hasAttribute("color")&&(e[`${s}ButtonColor`]=n.getAttribute("color")),n.hasAttribute("aria-label")&&(e[`${s}ButtonAriaLabel`]=n.getAttribute("aria-label"))}),e},lT=t=>{const e={},n=t.querySelector("swal-image");return n&&(Bn(n,["src","width","height","alt"]),n.hasAttribute("src")&&(e.imageUrl=n.getAttribute("src")),n.hasAttribute("width")&&(e.imageWidth=n.getAttribute("width")),n.hasAttribute("height")&&(e.imageHeight=n.getAttribute("height")),n.hasAttribute("alt")&&(e.imageAlt=n.getAttribute("alt"))),e},cT=t=>{const e={},n=t.querySelector("swal-icon");return n&&(Bn(n,["type","color"]),n.hasAttribute("type")&&(e.icon=n.getAttribute("type")),n.hasAttribute("color")&&(e.iconColor=n.getAttribute("color")),e.iconHtml=n.innerHTML),e},uT=t=>{const e={},n=t.querySelector("swal-input");n&&(Bn(n,["type","label","placeholder","value"]),e.input=n.getAttribute("type")||"text",n.hasAttribute("label")&&(e.inputLabel=n.getAttribute("label")),n.hasAttribute("placeholder")&&(e.inputPlaceholder=n.getAttribute("placeholder")),n.hasAttribute("value")&&(e.inputValue=n.getAttribute("value")));const s=t.querySelectorAll("swal-input-option");return s.length&&(e.inputOptions={},gt(s).forEach(i=>{Bn(i,["value"]);const r=i.getAttribute("value"),o=i.innerHTML;e.inputOptions[r]=o})),e},hT=(t,e)=>{const n={};for(const s in e){const i=e[s],r=t.querySelector(i);r&&(Bn(r,[]),n[i.replace(/^swal-/,"")]=r.innerHTML.trim())}return n},dT=t=>{const e=vm.concat(["swal-param","swal-button","swal-image","swal-icon","swal-input","swal-input-option"]);gt(t.children).forEach(n=>{const s=n.tagName.toLowerCase();e.indexOf(s)===-1&&ct(`Unrecognized element <${s}>`)})},Bn=(t,e)=>{gt(t.attributes).forEach(n=>{e.indexOf(n.name)===-1&&ct([`Unrecognized attribute "${n.name}" on <${t.tagName.toLowerCase()}>.`,`${e.length?`Allowed attributes are: ${e.join(", ")}`:"To set the value, use HTML within the element."}`])})},nh={email:(t,e)=>/^[a-zA-Z0-9.+_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]{2,24}$/.test(t)?Promise.resolve():Promise.resolve(e||"Invalid email address"),url:(t,e)=>/^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-z]{2,63}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)$/.test(t)?Promise.resolve():Promise.resolve(e||"Invalid URL")};function fT(t){t.inputValidator||Object.keys(nh).forEach(e=>{t.input===e&&(t.inputValidator=nh[e])})}function pT(t){(!t.target||typeof t.target=="string"&&!document.querySelector(t.target)||typeof t.target!="string"&&!t.target.appendChild)&&(ct('Target parameter is not valid, defaulting to "body"'),t.target="body")}function mT(t){fT(t),t.showLoaderOnConfirm&&!t.preConfirm&&ct(`showLoaderOnConfirm is set to true, but preConfirm is not defined.
showLoaderOnConfirm should be used together with preConfirm, see usage example:
https://sweetalert2.github.io/#ajax-request`),pT(t),typeof t.title=="string"&&(t.title=t.title.split(`
`).join("<br />")),kI(t)}class gT{constructor(e,n){this.callback=e,this.remaining=n,this.running=!1,this.start()}start(){return this.running||(this.running=!0,this.started=new Date,this.id=setTimeout(this.callback,this.remaining)),this.remaining}stop(){return this.running&&(this.running=!1,clearTimeout(this.id),this.remaining-=new Date().getTime()-this.started.getTime()),this.remaining}increase(e){const n=this.running;return n&&this.stop(),this.remaining+=e,n&&this.start(),this.remaining}getTimerLeft(){return this.running&&(this.stop(),this.start()),this.remaining}isRunning(){return this.running}}const yT=()=>{rs.previousBodyPadding===null&&document.body.scrollHeight>window.innerHeight&&(rs.previousBodyPadding=parseInt(window.getComputedStyle(document.body).getPropertyValue("padding-right")),document.body.style.paddingRight=`${rs.previousBodyPadding+PI()}px`)},vT=()=>{rs.previousBodyPadding!==null&&(document.body.style.paddingRight=`${rs.previousBodyPadding}px`,rs.previousBodyPadding=null)},wT=()=>{if((/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)&&!Gt(document.body,b.iosfix)){const e=document.body.scrollTop;document.body.style.top=`${e*-1}px`,ie(document.body,b.iosfix),_T(),bT()}},bT=()=>{const t=navigator.userAgent,e=!!t.match(/iPad/i)||!!t.match(/iPhone/i),n=!!t.match(/WebKit/i);e&&n&&!t.match(/CriOS/i)&&ce().scrollHeight>window.innerHeight-44&&(Ze().style.paddingBottom="44px")},_T=()=>{const t=Ze();let e;t.ontouchstart=n=>{e=ET(n)},t.ontouchmove=n=>{e&&(n.preventDefault(),n.stopPropagation())}},ET=t=>{const e=t.target,n=Ze();return IT(t)||TT(t)?!1:e===n||!Ju(n)&&e.tagName!=="INPUT"&&e.tagName!=="TEXTAREA"&&!(Ju(Vr())&&Vr().contains(e))},IT=t=>t.touches&&t.touches.length&&t.touches[0].touchType==="stylus",TT=t=>t.touches&&t.touches.length>1,ST=()=>{if(Gt(document.body,b.iosfix)){const t=parseInt(document.body.style.top,10);Vt(document.body,b.iosfix),document.body.style.top="",document.body.scrollTop=t*-1}},wm=10,kT=t=>{const e=Ze(),n=ce();typeof t.willOpen=="function"&&t.willOpen(n);const i=window.getComputedStyle(document.body).overflowY;PT(e,n,t),setTimeout(()=>{CT(e,n)},wm),mc()&&(AT(e,t.scrollbarPadding,i),iT()),!Ao()&&!X.previousActiveElement&&(X.previousActiveElement=document.activeElement),typeof t.didOpen=="function"&&setTimeout(()=>t.didOpen(n)),Vt(e,b["no-transition"])},bm=t=>{const e=ce();if(t.target!==e)return;const n=Ze();e.removeEventListener(oi,bm),n.style.overflowY="auto"},CT=(t,e)=>{oi&&fm(e)?(t.style.overflowY="hidden",e.addEventListener(oi,bm)):t.style.overflowY="auto"},AT=(t,e,n)=>{wT(),e&&n!=="hidden"&&yT(),setTimeout(()=>{t.scrollTop=0})},PT=(t,e,n)=>{ie(t,n.showClass.backdrop),e.style.setProperty("opacity","0","important"),qe(e,"grid"),setTimeout(()=>{ie(e,n.showClass.popup),e.style.removeProperty("opacity")},wm),ie([document.documentElement,document.body],b.shown),n.heightAuto&&n.backdrop&&!n.toast&&ie([document.documentElement,document.body],b["height-auto"])},ms=t=>{let e=ce();e||new li,e=ce();const n=Is();Ao()?et(Bi()):DT(e,t),qe(n),e.setAttribute("data-loading",!0),e.setAttribute("aria-busy",!0),e.focus()},DT=(t,e)=>{const n=ji(),s=Is();!e&&pt(kt())&&(e=kt()),qe(n),e&&(et(e),s.setAttribute("data-button-to-replace",e.className)),s.parentNode.insertBefore(s,e),ie([t,n],b.loading)},NT=(t,e)=>{e.input==="select"||e.input==="radio"?UT(t,e):["text","email","number","tel","textarea"].includes(e.input)&&(hc(e.inputValue)||dc(e.inputValue))&&(ms(kt()),FT(t,e))},RT=(t,e)=>{const n=t.getInput();if(!n)return null;switch(e.input){case"checkbox":return OT(n);case"radio":return LT(n);case"file":return MT(n);default:return e.inputAutoTrim?n.value.trim():n.value}},OT=t=>t.checked?1:0,LT=t=>t.checked?t.value:null,MT=t=>t.files.length?t.getAttribute("multiple")!==null?t.files:t.files[0]:null,UT=(t,e)=>{const n=ce(),s=i=>VT[e.input](n,Ka(i),e);hc(e.inputOptions)||dc(e.inputOptions)?(ms(kt()),Vi(e.inputOptions).then(i=>{t.hideLoading(),s(i)})):typeof e.inputOptions=="object"?s(e.inputOptions):Hn(`Unexpected type of inputOptions! Expected object, Map or Promise, got ${typeof e.inputOptions}`)},FT=(t,e)=>{const n=t.getInput();et(n),Vi(e.inputValue).then(s=>{n.value=e.input==="number"?parseFloat(s)||0:`${s}`,qe(n),n.focus(),t.hideLoading()}).catch(s=>{Hn(`Error in inputValue promise: ${s}`),n.value="",qe(n),n.focus(),t.hideLoading()})},VT={select:(t,e,n)=>{const s=ln(t,b.select),i=(r,o,a)=>{const l=document.createElement("option");l.value=a,Ge(l,o),l.selected=sh(a,n.inputValue),r.appendChild(l)};e.forEach(r=>{const o=r[0],a=r[1];if(Array.isArray(a)){const l=document.createElement("optgroup");l.label=o,l.disabled=!1,s.appendChild(l),a.forEach(c=>i(l,c[1],c[0]))}else i(s,a,o)}),s.focus()},radio:(t,e,n)=>{const s=ln(t,b.radio);e.forEach(r=>{const o=r[0],a=r[1],l=document.createElement("input"),c=document.createElement("label");l.type="radio",l.name=b.radio,l.value=o,sh(o,n.inputValue)&&(l.checked=!0);const u=document.createElement("span");Ge(u,a),u.className=b.label,c.appendChild(l),c.appendChild(u),s.appendChild(c)});const i=s.querySelectorAll("input");i.length&&i[0].focus()}},Ka=t=>{const e=[];return typeof Map<"u"&&t instanceof Map?t.forEach((n,s)=>{let i=n;typeof i=="object"&&(i=Ka(i)),e.push([s,i])}):Object.keys(t).forEach(n=>{let s=t[n];typeof s=="object"&&(s=Ka(s)),e.push([n,s])}),e},sh=(t,e)=>e&&e.toString()===t.toString();function ih(){const t=J.innerParams.get(this);if(!t)return;const e=J.domCache.get(this);et(e.loader),Ao()?t.icon&&qe(Bi()):xT(e),Vt([e.popup,e.actions],b.loading),e.popup.removeAttribute("aria-busy"),e.popup.removeAttribute("data-loading"),e.confirmButton.disabled=!1,e.denyButton.disabled=!1,e.cancelButton.disabled=!1}const xT=t=>{const e=t.popup.getElementsByClassName(t.loader.getAttribute("data-button-to-replace"));e.length?qe(e[0],"inline-block"):mI()&&et(t.actions)};function BT(t){const e=J.innerParams.get(t||this),n=J.domCache.get(t||this);return n?gc(n.popup,e.input):null}const ai={swalPromiseResolve:new WeakMap,swalPromiseReject:new WeakMap},jT=()=>pt(ce()),_m=()=>kt()&&kt().click(),qT=()=>yn()&&yn().click(),zT=()=>xn()&&xn().click(),Em=t=>{t.keydownTarget&&t.keydownHandlerAdded&&(t.keydownTarget.removeEventListener("keydown",t.keydownHandler,{capture:t.keydownListenerCapture}),t.keydownHandlerAdded=!1)},HT=(t,e,n,s)=>{Em(e),n.toast||(e.keydownHandler=i=>$T(t,i,s),e.keydownTarget=n.keydownListenerCapture?window:ce(),e.keydownListenerCapture=n.keydownListenerCapture,e.keydownTarget.addEventListener("keydown",e.keydownHandler,{capture:e.keydownListenerCapture}),e.keydownHandlerAdded=!0)},$a=(t,e,n)=>{const s=pc();if(s.length)return e=e+n,e===s.length?e=0:e===-1&&(e=s.length-1),s[e].focus();ce().focus()},Im=["ArrowRight","ArrowDown"],KT=["ArrowLeft","ArrowUp"],$T=(t,e,n)=>{const s=J.innerParams.get(t);s&&(e.isComposing||e.keyCode===229||(s.stopKeydownPropagation&&e.stopPropagation(),e.key==="Enter"?WT(t,e,s):e.key==="Tab"?GT(e,s):[...Im,...KT].includes(e.key)?QT(e.key):e.key==="Escape"&&YT(e,s,n)))},WT=(t,e,n)=>{if(So(n.allowEnterKey)&&e.target&&t.getInput()&&e.target.outerHTML===t.getInput().outerHTML){if(["textarea","file"].includes(n.input))return;_m(),e.preventDefault()}},GT=(t,e)=>{const n=t.target,s=pc();let i=-1;for(let r=0;r<s.length;r++)if(n===s[r]){i=r;break}t.shiftKey?$a(e,i,-1):$a(e,i,1),t.stopPropagation(),t.preventDefault()},QT=t=>{const e=kt(),n=yn(),s=xn();if(![e,n,s].includes(document.activeElement))return;const i=Im.includes(t)?"nextElementSibling":"previousElementSibling";let r=document.activeElement;for(let o=0;o<ji().children.length;o++){if(r=r[i],!r)return;if(pt(r)&&r instanceof HTMLButtonElement)break}r instanceof HTMLButtonElement&&r.focus()},YT=(t,e,n)=>{So(e.allowEscapeKey)&&(t.preventDefault(),n(Ts.esc))};function Tm(t,e,n,s){Ao()?rh(t,s):(wI(n).then(()=>rh(t,s)),Em(X)),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)?(e.setAttribute("style","display:none !important"),e.removeAttribute("class"),e.innerHTML=""):e.remove(),mc()&&(vT(),ST(),ym()),XT()}function XT(){Vt([document.documentElement,document.body],[b.shown,b["height-auto"],b["no-backdrop"],b["toast-shown"]])}function Zi(t){t=tS(t);const e=ai.swalPromiseResolve.get(this),n=ZT(this);this.isAwaitingPromise()?t.isDismissed||(zi(this),e(t)):n&&e(t)}function JT(){return!!J.awaitingPromise.get(this)}const ZT=t=>{const e=ce();if(!e)return!1;const n=J.innerParams.get(t);if(!n||Gt(e,n.hideClass.popup))return!1;Vt(e,n.showClass.popup),ie(e,n.hideClass.popup);const s=Ze();return Vt(s,n.showClass.backdrop),ie(s,n.hideClass.backdrop),nS(t,e,n),!0};function eS(t){const e=ai.swalPromiseReject.get(this);zi(this),e&&e(t)}const zi=t=>{t.isAwaitingPromise()&&(J.awaitingPromise.delete(t),J.innerParams.get(t)||t._destroy())},tS=t=>typeof t>"u"?{isConfirmed:!1,isDenied:!1,isDismissed:!0}:Object.assign({isConfirmed:!1,isDenied:!1,isDismissed:!1},t),nS=(t,e,n)=>{const s=Ze(),i=oi&&fm(e);typeof n.willClose=="function"&&n.willClose(e),i?sS(t,e,s,n.returnFocus,n.didClose):Tm(t,s,n.returnFocus,n.didClose)},sS=(t,e,n,s,i)=>{X.swalCloseEventFinishedCallback=Tm.bind(null,t,n,s,i),e.addEventListener(oi,function(r){r.target===e&&(X.swalCloseEventFinishedCallback(),delete X.swalCloseEventFinishedCallback)})},rh=(t,e)=>{setTimeout(()=>{typeof e=="function"&&e.bind(t.params)(),t._destroy()})};function Sm(t,e,n){const s=J.domCache.get(t);e.forEach(i=>{s[i].disabled=n})}function km(t,e){if(!t)return!1;if(t.type==="radio"){const s=t.parentNode.parentNode.querySelectorAll("input");for(let i=0;i<s.length;i++)s[i].disabled=e}else t.disabled=e}function iS(){Sm(this,["confirmButton","denyButton","cancelButton"],!1)}function rS(){Sm(this,["confirmButton","denyButton","cancelButton"],!0)}function oS(){return km(this.getInput(),!1)}function aS(){return km(this.getInput(),!0)}function lS(t){const e=J.domCache.get(this),n=J.innerParams.get(this);Ge(e.validationMessage,t),e.validationMessage.className=b["validation-message"],n.customClass&&n.customClass.validationMessage&&ie(e.validationMessage,n.customClass.validationMessage),qe(e.validationMessage);const s=this.getInput();s&&(s.setAttribute("aria-invalid",!0),s.setAttribute("aria-describedby",b["validation-message"]),hm(s),ie(s,b.inputerror))}function cS(){const t=J.domCache.get(this);t.validationMessage&&et(t.validationMessage);const e=this.getInput();e&&(e.removeAttribute("aria-invalid"),e.removeAttribute("aria-describedby"),Vt(e,b.inputerror))}function uS(){return J.domCache.get(this).progressSteps}function hS(t){const e=ce(),n=J.innerParams.get(this);if(!e||Gt(e,n.hideClass.popup))return ct("You're trying to update the closed or closing popup, that won't work. Use the update() method in preConfirm parameter or show a new popup.");const s=dS(t),i=Object.assign({},n,s);gm(this,i),J.innerParams.set(this,i),Object.defineProperties(this,{params:{value:Object.assign({},this.params,t),writable:!1,enumerable:!0}})}const dS=t=>{const e={};return Object.keys(t).forEach(n=>{rm(n)?e[n]=t[n]:ct(`Invalid parameter to update: "${n}". Updatable params are listed here: https://github.com/sweetalert2/sweetalert2/blob/master/src/utils/params.js

If you think this parameter should be updatable, request it here: https://github.com/sweetalert2/sweetalert2/issues/new?template=02_feature_request.md`)}),e};function fS(){const t=J.domCache.get(this),e=J.innerParams.get(this);if(!e){Cm(this);return}t.popup&&X.swalCloseEventFinishedCallback&&(X.swalCloseEventFinishedCallback(),delete X.swalCloseEventFinishedCallback),X.deferDisposalTimer&&(clearTimeout(X.deferDisposalTimer),delete X.deferDisposalTimer),typeof e.didDestroy=="function"&&e.didDestroy(),pS(this)}const pS=t=>{Cm(t),delete t.params,delete X.keydownHandler,delete X.keydownTarget,delete X.currentInstance},Cm=t=>{t.isAwaitingPromise()?(na(J,t),J.awaitingPromise.set(t,!0)):(na(ai,t),na(J,t))},na=(t,e)=>{for(const n in t)t[n].delete(e)},Am=Object.freeze(Object.defineProperty({__proto__:null,_destroy:fS,close:Zi,closeModal:Zi,closePopup:Zi,closeToast:Zi,disableButtons:rS,disableInput:aS,disableLoading:ih,enableButtons:iS,enableInput:oS,getInput:BT,getProgressSteps:uS,handleAwaitingPromise:zi,hideLoading:ih,isAwaitingPromise:JT,rejectPromise:eS,resetValidationMessage:cS,showValidationMessage:lS,update:hS},Symbol.toStringTag,{value:"Module"})),mS=t=>{const e=J.innerParams.get(t);t.disableButtons(),e.input?Pm(t,"confirm"):_c(t,!0)},gS=t=>{const e=J.innerParams.get(t);t.disableButtons(),e.returnInputValueOnDeny?Pm(t,"deny"):bc(t,!1)},yS=(t,e)=>{t.disableButtons(),e(Ts.cancel)},Pm=(t,e)=>{const n=J.innerParams.get(t);if(!n.input)return Hn(`The "input" parameter is needed to be set when using returnInputValueOn${uc(e)}`);const s=RT(t,n);n.inputValidator?vS(t,s,e):t.getInput().checkValidity()?e==="deny"?bc(t,s):_c(t,s):(t.enableButtons(),t.showValidationMessage(n.validationMessage))},vS=(t,e,n)=>{const s=J.innerParams.get(t);t.disableInput(),Promise.resolve().then(()=>Vi(s.inputValidator(e,s.validationMessage))).then(r=>{t.enableButtons(),t.enableInput(),r?t.showValidationMessage(r):n==="deny"?bc(t,e):_c(t,e)})},bc=(t,e)=>{const n=J.innerParams.get(t||globalThis);n.showLoaderOnDeny&&ms(yn()),n.preDeny?(J.awaitingPromise.set(t||globalThis,!0),Promise.resolve().then(()=>Vi(n.preDeny(e,n.validationMessage))).then(i=>{i===!1?(t.hideLoading(),zi(t)):t.closePopup({isDenied:!0,value:typeof i>"u"?e:i})}).catch(i=>Dm(t||globalThis,i))):t.closePopup({isDenied:!0,value:e})},oh=(t,e)=>{t.closePopup({isConfirmed:!0,value:e})},Dm=(t,e)=>{t.rejectPromise(e)},_c=(t,e)=>{const n=J.innerParams.get(t||globalThis);n.showLoaderOnConfirm&&ms(),n.preConfirm?(t.resetValidationMessage(),J.awaitingPromise.set(t||globalThis,!0),Promise.resolve().then(()=>Vi(n.preConfirm(e,n.validationMessage))).then(i=>{pt(ko())||i===!1?(t.hideLoading(),zi(t)):oh(t,typeof i>"u"?e:i)}).catch(i=>Dm(t||globalThis,i))):oh(t,e)},wS=(t,e,n)=>{J.innerParams.get(t).toast?bS(t,e,n):(ES(e),IS(e),TS(t,e,n))},bS=(t,e,n)=>{e.popup.onclick=()=>{const s=J.innerParams.get(t);s&&(_S(s)||s.timer||s.input)||n(Ts.close)}},_S=t=>t.showConfirmButton||t.showDenyButton||t.showCancelButton||t.showCloseButton;let xr=!1;const ES=t=>{t.popup.onmousedown=()=>{t.container.onmouseup=function(e){t.container.onmouseup=void 0,e.target===t.container&&(xr=!0)}}},IS=t=>{t.container.onmousedown=()=>{t.popup.onmouseup=function(e){t.popup.onmouseup=void 0,(e.target===t.popup||t.popup.contains(e.target))&&(xr=!0)}}},TS=(t,e,n)=>{e.container.onclick=s=>{const i=J.innerParams.get(t);if(xr){xr=!1;return}s.target===e.container&&So(i.allowOutsideClick)&&n(Ts.backdrop)}},SS=t=>typeof t=="object"&&t.jquery,ah=t=>t instanceof Element||SS(t),kS=t=>{const e={};return typeof t[0]=="object"&&!ah(t[0])?Object.assign(e,t[0]):["title","html","icon"].forEach((n,s)=>{const i=t[s];typeof i=="string"||ah(i)?e[n]=i:i!==void 0&&Hn(`Unexpected type of ${n}! Expected "string" or "Element", got ${typeof i}`)}),e};function CS(...t){const e=this;return new e(...t)}function AS(t){class e extends this{_main(s,i){return super._main(s,Object.assign({},t,i))}}return e}const PS=()=>X.timeout&&X.timeout.getTimerLeft(),Nm=()=>{if(X.timeout)return gI(),X.timeout.stop()},Rm=()=>{if(X.timeout){const t=X.timeout.start();return yc(t),t}},DS=()=>{const t=X.timeout;return t&&(t.running?Nm():Rm())},NS=t=>{if(X.timeout){const e=X.timeout.increase(t);return yc(e,!0),e}},RS=()=>X.timeout&&X.timeout.isRunning();let lh=!1;const Wa={};function OS(t="data-swal-template"){Wa[t]=this,lh||(document.body.addEventListener("click",LS),lh=!0)}const LS=t=>{for(let e=t.target;e&&e!==document;e=e.parentNode)for(const n in Wa){const s=e.getAttribute(n);if(s){Wa[n].fire({template:s});return}}},MS=Object.freeze(Object.defineProperty({__proto__:null,argsToParams:kS,bindClickHandler:OS,clickCancel:zT,clickConfirm:_m,clickDeny:qT,enableLoading:ms,fire:CS,getActions:ji,getCancelButton:xn,getCloseButton:fc,getConfirmButton:kt,getContainer:Ze,getDenyButton:yn,getFocusableElements:pc,getFooter:um,getHtmlContainer:Vr,getIcon:Bi,getImage:lm,getInputLabel:hI,getLoader:Is,getPopup:ce,getTimerLeft:PS,getTimerProgressBar:Co,getTitle:am,getValidationMessage:ko,increaseTimer:NS,isDeprecatedParameter:Ha,isLoading:fI,isTimerRunning:RS,isUpdatableParameter:rm,isValidParameter:im,isVisible:jT,mixin:AS,resumeTimer:Rm,showLoading:ms,stopTimer:Nm,toggleTimer:DS},Symbol.toStringTag,{value:"Module"}));let Ga;class Ss{constructor(...e){if(typeof window>"u")return;Ga=this;const n=Object.freeze(this.constructor.argsToParams(e));Object.defineProperties(this,{params:{value:n,writable:!1,enumerable:!0,configurable:!0}});const s=this._main(this.params);J.promise.set(this,s)}_main(e,n={}){cI(Object.assign({},n,e)),X.currentInstance&&(X.currentInstance._destroy(),mc()&&ym()),X.currentInstance=this;const s=FS(e,n);mT(s),Object.freeze(s),X.timeout&&(X.timeout.stop(),delete X.timeout),clearTimeout(X.restoreFocusTimeout);const i=VS(this);return gm(this,s),J.innerParams.set(this,s),US(this,i,s)}then(e){return J.promise.get(this).then(e)}finally(e){return J.promise.get(this).finally(e)}}const US=(t,e,n)=>new Promise((s,i)=>{const r=o=>{t.closePopup({isDismissed:!0,dismiss:o})};ai.swalPromiseResolve.set(t,s),ai.swalPromiseReject.set(t,i),e.confirmButton.onclick=()=>mS(t),e.denyButton.onclick=()=>gS(t),e.cancelButton.onclick=()=>yS(t,r),e.closeButton.onclick=()=>r(Ts.close),wS(t,e,r),HT(t,X,n,r),NT(t,n),kT(n),xS(X,n,r),BS(e,n),setTimeout(()=>{e.container.scrollTop=0})}),FS=(t,e)=>{const n=rT(t),s=Object.assign({},is,e,n,t);return s.showClass=Object.assign({},is.showClass,s.showClass),s.hideClass=Object.assign({},is.hideClass,s.hideClass),s},VS=t=>{const e={popup:ce(),container:Ze(),actions:ji(),confirmButton:kt(),denyButton:yn(),cancelButton:xn(),loader:Is(),closeButton:fc(),validationMessage:ko(),progressSteps:cm()};return J.domCache.set(t,e),e},xS=(t,e,n)=>{const s=Co();et(s),e.timer&&(t.timeout=new gT(()=>{n("timer"),delete t.timeout},e.timer),e.timerProgressBar&&(qe(s),wt(s,e,"timerProgressBar"),setTimeout(()=>{t.timeout&&t.timeout.running&&yc(e.timer)})))},BS=(t,e)=>{if(!e.toast){if(!So(e.allowEnterKey))return qS();jS(t,e)||$a(e,-1,1)}},jS=(t,e)=>e.focusDeny&&pt(t.denyButton)?(t.denyButton.focus(),!0):e.focusCancel&&pt(t.cancelButton)?(t.cancelButton.focus(),!0):e.focusConfirm&&pt(t.confirmButton)?(t.confirmButton.focus(),!0):!1,qS=()=>{document.activeElement instanceof HTMLElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()};Object.assign(Ss.prototype,Am);Object.assign(Ss,MS);Object.keys(Am).forEach(t=>{Ss[t]=function(...e){if(Ga)return Ga[t](...e)}});Ss.DismissReason=Ts;Ss.version="11.4.8";const li=Ss;li.default=li;const Wn=[];function Do(t,e=re){let n;const s=new Set;function i(a){if(Ct(t,a)&&(t=a,n)){const l=!Wn.length;for(const c of s)c[1](),Wn.push(c,t);if(l){for(let c=0;c<Wn.length;c+=2)Wn[c][0](Wn[c+1]);Wn.length=0}}}function r(a){i(a(t))}function o(a,l=re){const c=[a,l];return s.add(c),s.size===1&&(n=e(i)||re),a(t),()=>{s.delete(c),s.size===0&&n&&(n(),n=null)}}return{set:i,update:r,subscribe:o}}const sa=Do({nombre:"nombreDefault",apellido:"apellidoDefault",id:"idDefault",plan:"particular",nroSocio:""}),cr=Do(""),ur=Do(""),qs=Do("");function ch(t,e,n){const s=t.slice();return s[7]=e[n],s[9]=n,s}function uh(t){let e,n,s=t[1],i=[];for(let r=0;r<s.length;r+=1)i[r]=hh(ch(t,s,r));return{c(){e=_("div"),n=_("ul");for(let r=0;r<i.length;r+=1)i[r].c();p(n,"class","sinPunto svelte-1ru9vt8"),p(e,"class","listadoPacientes svelte-1ru9vt8")},m(r,o){O(r,e,o),y(e,n);for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(n,null)},p(r,o){if(o&7){s=r[1];let a;for(a=0;a<s.length;a+=1){const l=ch(r,s,a);i[a]?i[a].p(l,o):(i[a]=hh(l),i[a].c(),i[a].m(n,null))}for(;a<i.length;a+=1)i[a].d(1);i.length=s.length}},d(r){r&&R(e),ci(i,r)}}}function hh(t){let e,n,s,i,r=!1,o,a,l=`${t[7].apellido??""}, ${t[7].nombre??""}`.slice(0,20).padEnd(21," ")+`${t[7].plan=="particular"?"":t[7].plan&&typeof t[7].plan=="object"?t[7].nroSocio+"   plan "+t[7].plan.plan:""}`,c,u,h,d,m,g;return d=Lh(t[5][0]),{c(){e=_("li"),n=_("input"),o=L(),a=_("label"),c=H(l),h=L(),p(n,"type","radio"),p(n,"id",s=t[7].id),p(n,"name","pacientes"),n.__value=i=t[7].id,n.value=n.__value,p(n,"class","svelte-1ru9vt8"),p(a,"for",u=t[7].id),p(a,"class","svelte-1ru9vt8"),p(e,"class","svelte-1ru9vt8"),d.p(n)},m(f,v){O(f,e,v),y(e,n),n.checked=n.__value===t[0],y(e,o),y(e,a),y(a,c),y(e,h),m||(g=[te(n,"change",t[4]),te(n,"change",t[2])],m=!0)},p(f,v){v&2&&s!==(s=f[7].id)&&p(n,"id",s),v&2&&i!==(i=f[7].id)&&(n.__value=i,n.value=n.__value,r=!0),(r||v&3)&&(n.checked=n.__value===f[0]),v&2&&l!==(l=`${f[7].apellido??""}, ${f[7].nombre??""}`.slice(0,20).padEnd(21," ")+`${f[7].plan=="particular"?"":f[7].plan&&typeof f[7].plan=="object"?f[7].nroSocio+"   plan "+f[7].plan.plan:""}`)&&he(c,l),v&2&&u!==(u=f[7].id)&&p(a,"for",u)},d(f){f&&R(e),d.r(),m=!1,yt(g)}}}function zS(t){let e,n=t[1].length>0&&uh(t);return{c(){n&&n.c(),e=Br()},m(s,i){n&&n.m(s,i),O(s,e,i)},p(s,[i]){s[1].length>0?n?n.p(s,i):(n=uh(s),n.c(),n.m(e.parentNode,e)):n&&(n.d(1),n=null)},i:re,o:re,d(s){n&&n.d(s),s&&R(e)}}}function HS(t,e,n){let{pacientesFiltrada:s}=e,{planSelect:i}=e,{selectedPatientId:r}=e;const o=ui(),a=u=>{const h=u.currentTarget.value,d=s.findIndex(g=>g.id===h),m=s[d];m&&(n(3,i=m.plan),o("cambioSelectPaciente",[d,i,h]),console.log(`dispatch cambioSelectPaciente, idPaciente ${h} valorindiceSelectPaciente: 
      ${d}, planSelect ${i!=null&&i.plan?i.plan:"particular"}`))},l=[[]];function c(){r=this.__value,n(0,r)}return t.$$set=u=>{"pacientesFiltrada"in u&&n(1,s=u.pacientesFiltrada),"planSelect"in u&&n(3,i=u.planSelect),"selectedPatientId"in u&&n(0,r=u.selectedPatientId)},[r,s,a,i,c,l]}class KS extends Bt{constructor(e){super(),xt(this,e,HS,zS,Ct,{pacientesFiltrada:1,planSelect:3,selectedPatientId:0})}}const Qa=t=>{if(typeof t!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(t))return!1;const[e,n,s]=t.split("-").map(Number),i=new Date(e,n-1,s);return i.getFullYear()===e&&i.getMonth()===n-1&&i.getDate()===s},ia=(t,e=[])=>{const n=[];String(t.nombre??"").trim()||n.push("El nombre es obligatorio."),String(t.apellido??"").trim()||n.push("El apellido es obligatorio."),t.plan!=="particular"&&!String(t.nroSocio??"").trim()&&n.push("El número de socio es obligatorio."),t.plan==="particular"||t.plan&&typeof t.plan=="object"&&typeof t.plan.plan=="string"&&t.plan.plan.trim()||n.push("Selecciona un plan válido.");const i=String(t.nroSocio??"").trim().toLowerCase();return t.plan!=="particular"&&i&&e.some(r=>r.id!==t.id&&String(r.nroSocio??"").trim().toLowerCase()===i)&&n.push("Ya existe un paciente con ese número de socio."),n},dh=t=>{const e=[],n=t.valorPago!==""&&t.valorPago!==null&&t.valorPago!==void 0,s=t.valorSesion!==""&&t.valorSesion!==null&&t.valorSesion!==void 0,i=Number(t.valorPago),r=Number(t.valorSesion);return(!n||!Number.isFinite(i)||i<0)&&e.push("El pago debe ser un importe válido mayor o igual a cero."),(!s||!Number.isFinite(r)||r<0)&&e.push("El valor de la sesión debe ser válido y no negativo."),Qa(t.diaSesion)||e.push("La fecha de sesión no es válida."),i>0&&!t.fechaPago?e.push("Indica una fecha de pago válida."):t.fechaPago&&!Qa(t.fechaPago)&&e.push("La fecha de pago no es válida."),e},ra=(t,e)=>t.find(n=>n.id===e),$S=(t,e)=>t.filter(n=>n.id!==e),fh=(t,e,n=6e4)=>{if(!e)return n;const s=t.reduce((i,r)=>{const o=r.valorSesion,a=Number(o);return r.pacienteID!==e||!Qa(r.diaSesion)||typeof o!="number"&&typeof o!="string"||String(o).trim()===""||!Number.isFinite(a)||a<0?i:!i||r.diaSesion>i.diaSesion?r:i},void 0);return s?Number(s.valorSesion):n},Om=(t,e,n)=>e?t.filter(s=>s.pacienteID===e&&typeof s.diaSesion=="string"&&Number(s.diaSesion.slice(5,7))===Number(n)):[];function WS(t){let e,n,s,i,r,o,a,l,c,u,h,d,m,g,f,v,C,S,E,w,A,U,V,W,G,Z,P,j,x,vt,me,ut,De,ve,ae,He,de,fe,ue,Ee,k,ee,ge,ot,Me,Ne,En,D;function Ie(z){t[22](z)}let Ve={pacientesFiltrada:t[4],planSelect:GS};return t[2]!==void 0&&(Ve.selectedPatientId=t[2]),A=new KS({props:Ve}),fr.push(()=>Bh(A,"selectedPatientId",Ie)),A.$on("cambioSelectPaciente",t[16]),Me=new YE({props:{planes:t[1],planSeleccionado:t[0],SelectPlanVisible:t[7],indicePlan:t[6]}}),Me.$on("cambioPlan",t[15]),Me.$on("clickCheckPlan",t[17]),{c(){e=_("body"),n=_("div"),s=_("div"),i=_("button"),r=H("create"),a=L(),l=_("button"),c=H("update"),h=L(),d=_("button"),m=H("delete"),f=L(),v=_("div"),C=_("label"),C.textContent="filtrar por apellido",S=_("input"),E=L(),w=_("div"),Wt(A.$$.fragment),V=L(),W=_("div"),G=_("label"),G.textContent="nombre",Z=_("input"),P=L(),j=_("label"),j.textContent="apellido",x=_("input"),vt=L(),me=_("div"),ut=_("label"),ut.textContent="nº socio",De=L(),ve=_("div"),ae=_("input"),de=L(),fe=_("button"),ue=H("✎"),k=L(),ee=_("label"),ge=H(t[11]),ot=L(),Wt(Me.$$.fragment),i.disabled=o=!String(t[8]??"").trim()||!String(t[9]??"").trim()||!t[0]||t[0]!=="particular"&&!String(t[10]??"").trim(),p(i,"class","svelte-1mj4hri"),l.disabled=u=!String(t[8]??"").trim()||!String(t[9]??"").trim()||!t[0]||t[0]!=="particular"&&!String(t[10]??"").trim()||!t[5],p(l,"class","svelte-1mj4hri"),d.disabled=g=!t[5],p(d,"class","svelte-1mj4hri"),p(s,"class","buttons svelte-1mj4hri"),p(n,"id","botones"),p(n,"class","svelte-1mj4hri"),p(C,"for","filterPrefix"),p(C,"class","svelte-1mj4hri"),p(S,"name","filterPrefix"),p(S,"id","filterPrefix"),p(S,"placeholder","filter prefix"),p(S,"class","svelte-1mj4hri"),p(v,"id","filter"),p(v,"class","svelte-1mj4hri"),p(w,"id","selectPacientes"),p(w,"class","svelte-1mj4hri"),p(G,"for","nombre"),p(G,"class","svelte-1mj4hri"),p(Z,"name","nombre"),p(Z,"id","nombre"),p(Z,"placeholder","nombre"),p(Z,"class","svelte-1mj4hri"),p(j,"for","apellido"),p(j,"class","svelte-1mj4hri"),p(x,"name","apellido"),p(x,"id","apellido"),p(x,"placeholder","apellido"),p(x,"class","svelte-1mj4hri"),p(W,"id","formInputsI"),p(W,"class","svelte-1mj4hri"),p(ut,"for","inputNroSocio"),p(ut,"class","svelte-1mj4hri"),p(ae,"id","inputNroSocio"),p(ae,"name","nroSocio"),p(ae,"placeholder","nro de Socio"),ae.disabled=He=t[0]==="particular",p(ae,"class","svelte-1mj4hri"),fe.disabled=Ee=t[0]==="particular",p(fe,"class","svelte-1mj4hri"),p(ve,"class","formRow svelte-1mj4hri"),p(ee,"id","labelPlan"),p(ee,"for","plan"),p(ee,"class","svelte-1mj4hri"),p(me,"id","formInputsD"),p(me,"class","svelte-1mj4hri"),p(e,"class","svelte-1mj4hri")},m(z,Te){O(z,e,Te),y(e,n),y(n,s),y(s,i),y(i,r),y(s,a),y(s,l),y(l,c),y(s,h),y(s,d),y(d,m),y(e,f),y(e,v),y(v,C),y(v,S),Ce(S,t[3]),y(e,E),y(e,w),Pt(A,w,null),y(e,V),y(e,W),y(W,G),y(W,Z),Ce(Z,t[8]),y(W,P),y(W,j),y(W,x),Ce(x,t[9]),y(e,vt),y(e,me),y(me,ut),y(me,De),y(me,ve),y(ve,ae),Ce(ae,t[10]),y(ve,de),y(ve,fe),y(fe,ue),y(me,k),y(me,ee),y(ee,ge),y(me,ot),Pt(Me,me,null),Ne=!0,En||(D=[te(i,"click",t[12]),te(l,"click",t[13]),te(d,"click",t[14]),te(S,"input",t[21]),te(Z,"input",t[23]),te(x,"input",t[24]),te(ae,"input",t[25]),te(fe,"click",QS)],En=!0)},p(z,Te){(!Ne||Te[0]&1793&&o!==(o=!String(z[8]??"").trim()||!String(z[9]??"").trim()||!z[0]||z[0]!=="particular"&&!String(z[10]??"").trim()))&&(i.disabled=o),(!Ne||Te[0]&1825&&u!==(u=!String(z[8]??"").trim()||!String(z[9]??"").trim()||!z[0]||z[0]!=="particular"&&!String(z[10]??"").trim()||!z[5]))&&(l.disabled=u),(!Ne||Te[0]&32&&g!==(g=!z[5]))&&(d.disabled=g),Te[0]&8&&S.value!==z[3]&&Ce(S,z[3]);const _t={};Te[0]&16&&(_t.pacientesFiltrada=z[4]),!U&&Te[0]&4&&(U=!0,_t.selectedPatientId=z[2],Vh(()=>U=!1)),A.$set(_t),Te[0]&256&&Z.value!==z[8]&&Ce(Z,z[8]),Te[0]&512&&x.value!==z[9]&&Ce(x,z[9]),(!Ne||Te[0]&1&&He!==(He=z[0]==="particular"))&&(ae.disabled=He),Te[0]&1024&&ae.value!==z[10]&&Ce(ae,z[10]),(!Ne||Te[0]&1&&Ee!==(Ee=z[0]==="particular"))&&(fe.disabled=Ee),(!Ne||Te[0]&2048)&&he(ge,z[11]);const zt={};Te[0]&2&&(zt.planes=z[1]),Te[0]&1&&(zt.planSeleccionado=z[0]),Te[0]&128&&(zt.SelectPlanVisible=z[7]),Te[0]&64&&(zt.indicePlan=z[6]),Me.$set(zt)},i(z){Ne||(Be(A.$$.fragment,z),Be(Me.$$.fragment,z),Ne=!0)},o(z){nt(A.$$.fragment,z),nt(Me.$$.fragment,z),Ne=!1},d(z){z&&R(e),Dt(A),Dt(Me),En=!1,yt(D)}}}let GS="particular";function QS(t){const e=document.getElementById("inputNroSocio");console.log(`input ${e}`),e.select(),e.setSelectionRange(0,99999),document.execCommand("copy")}function YS(t,e,n){let s,i,r,o,a;an(t,qs,k=>n(26,i=k)),an(t,ur,k=>n(27,r=k)),an(t,cr,k=>n(28,o=k)),an(t,sa,k=>n(29,a=k));let{pacientes:l=[]}=e,{sesiones:c}=e,{planes:u}=e,{planSeleccionado:h}=e,{optionsPlan:d}=e,m,g,f=!1,v="",C="",S="",E="",w=[],A="particular";const U=k=>{n(8,C=(k==null?void 0:k.nombre)??""),n(9,S=(k==null?void 0:k.apellido)??""),n(10,E=(k==null?void 0:k.nroSocio)??""),n(0,h=(k==null?void 0:k.plan)??"particular");const ee=!k||k.plan==="particular";n(7,f=!ee),n(11,A=ee?"particular":"plan")},V=()=>({nombre:String(C??"").trim(),apellido:String(S??"").trim(),nroSocio:String(E??"").trim(),plan:h}),W=k=>{dt({text:k.join(" "),duration:5e3,style:{background:"red"}}).showToast()},G=async()=>{const k=V(),ee=ia(k,l);if(ee.length>0){W(ee);return}try{const ge=await Jp(ht(Se,"Pacientes"),{...k,createdAt:new Date().toLocaleDateString()});return dt({text:"Nuevo paciente agregado"}).showToast(),ge.id}catch(ge){console.error(ge),dt({text:"No se pudo agregar el paciente.",style:{background:"red"}}).showToast();return}},Z=async()=>{const k=await G();k&&n(2,g=k)},P=async k=>{try{return await lc(Vn(Se,"Pacientes",k.id),k),dt({text:`paciente ${k.apellido}, ${k.nombre} actualizado`,style:{background:"linear-gradient(to right, #00b09b, #96c93d)"}}).showToast(),!0}catch(ee){return console.error(ee),dt({text:"No se pudo actualizar el paciente.",style:{background:"red"}}).showToast(),!1}},j=async()=>{if(!(s!=null&&s.id))return;const k={...s,...V()},ee=ia(k,l);if(ee.length>0){W(ee);return}await P(k)&&n(18,l=l.map(ge=>ge.id===k.id?k:ge))},x=async k=>{const ee=Gp(ht(Se,"sesiones"),qa("pacienteID","==",k.id)),ge=await Xp(ee);let ot=0;for(;ge.docs.length-ot>499;){const Ne=za(Se);ge.docs.slice(ot,ot+499).forEach(En=>Ne.delete(En.ref)),await Ne.commit(),ot+=499}const Me=za(Se);ge.docs.slice(ot).forEach(Ne=>Me.delete(Ne.ref)),Me.delete(Vn(Se,"Pacientes",k.id)),await Me.commit()},vt=async()=>{if(!(s!=null&&s.id))return;const k=s;if((await li.fire({title:"Are you sure?",text:"This will also delete the patient's sessions.",icon:"warning",showCancelButton:!0,confirmButtonColor:"#3085d6",cancelButtonColor:"#d33",confirmButtonText:"Yes, delete it!"})).isConfirmed)try{await x(k),n(18,l=$S(l,k.id)),n(2,g=void 0),dt({text:"Paciente y sesiones eliminados",style:{background:"red"}}).showToast()}catch(ge){console.error(ge),await li.fire("No se pudo eliminar","No se pudo completar el borrado. Verifica los datos en Firestore.","error")}},me=async k=>{if(!(s!=null&&s.id))return;const ee={...s,plan:k,...V()},ge=ia(ee,l);if(ge.length>0){W(ge);return}await P(ee)&&n(18,l=l.map(ot=>ot.id===ee.id?ee:ot))},ut=async k=>{var ee;s&&(n(0,h=k.detail),((ee=s.plan)==null?void 0:ee.plan)!==h.plan&&await me(h))},De=k=>{k?(n(11,A="particular"),n(7,f=!1)):(n(11,A="plan"),n(7,f=!0))},ve=k=>{var Me;const ee=k.detail[1];n(2,g=k.detail[2]);const ge=typeof ee=="string"?"particular":ee.plan;n(0,h=ge==="particular"?"particular":(Me=ra(w,g))==null?void 0:Me.plan),h!="particular"&&n(6,m=u.findIndex(Ne=>Ne.plan===ge)),De(ge==="particular")},ae=async k=>{const ee=k.detail.valor.SelectPlanVisible;if(!ee)n(0,h="particular");else if(ee&&h=="particular"){if(u.length===0){W(["No hay planes disponibles para seleccionar."]),De(!1);return}n(0,h=u[0]??"particular")}await me(h),De(!ee)};function He(){v=this.value,n(3,v)}function de(k){g=k,n(2,g),n(4,w),n(18,l),n(3,v)}function fe(){C=this.value,n(8,C)}function ue(){S=this.value,n(9,S)}function Ee(){E=this.value,n(10,E)}return t.$$set=k=>{"pacientes"in k&&n(18,l=k.pacientes),"sesiones"in k&&n(19,c=k.sesiones),"planes"in k&&n(1,u=k.planes),"planSeleccionado"in k&&n(0,h=k.planSeleccionado),"optionsPlan"in k&&n(20,d=k.optionsPlan)},t.$$.update=()=>{t.$$.dirty[0]&262152&&n(4,w=l.filter(k=>`${k.apellido??""}, ${k.nombre??""}`.toLowerCase().startsWith(v.toLowerCase()))),t.$$.dirty[0]&20&&w.length>0&&!ra(w,g)&&n(2,g=w[0].id),t.$$.dirty[0]&16&&w.length===0&&n(2,g=void 0),t.$$.dirty[0]&20&&n(5,s=ra(w,g)),t.$$.dirty[0]&32&&(s?(en(sa,a=s,a),en(cr,o=s.apellido??"",o),en(ur,r=s.nombre??"",r),en(qs,i=s.id,i)):(en(sa,a=void 0,a),en(cr,o="",o),en(ur,r="",r),en(qs,i="",i))),t.$$.dirty[0]&32&&U(s)},[h,u,g,v,w,s,m,f,C,S,E,A,Z,j,vt,ut,ve,ae,l,c,d,He,de,fe,ue,Ee]}class XS extends Bt{constructor(e){super(),xt(this,e,YS,WS,Ct,{pacientes:18,sesiones:19,planes:1,planSeleccionado:0,optionsPlan:20},null,[-1,-1])}}const JS=(t,e,n,s)=>{if(!e)return 0;const i=String(n).padStart(2,"0"),r=String(s);return t.reduce((o,a)=>{if(a.pacienteID!==e||typeof a.diaSesion!="string"||a.diaSesion.slice(0,4)!==r||a.diaSesion.slice(5,7)!==i)return o;const l=Number(a.valorPago??0);return o+(Number.isFinite(l)?l:0)},0)},ZS=(t,e)=>{const n={totalSessionValue:0,totalPayments:0,invalidSessionCount:0};return e?(t.forEach(s=>{if(s.pacienteID!==e)return;const i=ph(s.valorSesion),r=ph(s.valorPago);if(i===void 0||r===void 0){n.invalidSessionCount+=1;return}n.totalSessionValue+=i,n.totalPayments+=r}),{...n,debt:n.invalidSessionCount>0?null:Math.max(n.totalSessionValue-n.totalPayments,0)}):{...n,debt:0}},ph=t=>{if(typeof t!="number"&&typeof t!="string"||typeof t=="string"&&t.trim()==="")return;const e=Number(t);return Number.isFinite(e)&&e>=0?e:void 0},ek=(t,e,n)=>t.filter(i=>i[e]===n).reduce((i,r)=>({count:i.count+1,payments:i.payments+(Number(r.valorPago)||0),sessionValues:i.sessionValues+(Number(r.valorSesion)||0)}),{count:0,payments:0,sessionValues:0});function mh(t,e,n){const s=t.slice();return s[6]=e[n],s}function gh(t){let e,n=`listar mes de ${t[6].nombre} - ${t[6].nro.toString().padStart(2,"0")}`,s;return{c(){e=_("option"),s=H(n),e.__value=t[6].nro,e.value=e.__value},m(i,r){O(i,e,r),y(e,s)},p:re,d(i){i&&R(e)}}}function tk(t){let e,n,s,i,r=t[1],o=[];for(let a=0;a<r.length;a+=1)o[a]=gh(mh(t,r,a));return{c(){e=_("main"),n=_("select");for(let a=0;a<o.length;a+=1)o[a].c();p(n,"name","mes"),p(n,"id","mesRegistro"),p(n,"class","svelte-2ytts5"),t[0]===void 0&&Hs(()=>t[4].call(n)),p(e,"class","svelte-2ytts5")},m(a,l){O(a,e,l),y(e,n);for(let c=0;c<o.length;c+=1)o[c]&&o[c].m(n,null);dr(n,t[0]),s||(i=[te(n,"change",t[3]),te(n,"change",t[4])],s=!0)},p(a,[l]){if(l&2){r=a[1];let c;for(c=0;c<r.length;c+=1){const u=mh(a,r,c);o[c]?o[c].p(u,l):(o[c]=gh(u),o[c].c(),o[c].m(n,null))}for(;c<o.length;c+=1)o[c].d(1);o.length=r.length}l&3&&dr(n,a[0])},i:re,o:re,d(a){a&&R(e),ci(o,a),s=!1,yt(i)}}}function nk(t,e,n){let s=new Date().getMonth()+1,i=[{nro:1,nombre:"enero"},{nro:2,nombre:"febrero"},{nro:3,nombre:"marzo"},{nro:4,nombre:"abri"},{nro:5,nombre:"mayo"},{nro:6,nombre:"junio"},{nro:7,nombre:"julio"},{nro:8,nombre:"agosto"},{nro:9,nombre:"setiembre"},{nro:10,nombre:"octubre"},{nro:11,nombre:"noviembre"},{nro:12,nombre:"diciembre"}];const r=ui(),o=c=>{r("cambioMes",c)},a=c=>o(c.target.value);function l(){s=Mh(this),n(0,s),n(1,i)}return[s,i,o,a,l]}class sk extends Bt{constructor(e){super(),xt(this,e,nk,tk,Ct,{})}}function yh(t,e,n){const s=t.slice();return s[17]=e[n],s[19]=n,s}function oa(t){const e=t.slice(),n=e[9](e[3],e[17][e[3]]);return e[20]=n,e}function vh(t){let e;function n(r,o){return r[1].length===0?rk:ik}let s=n(t),i=s(t);return{c(){i.c(),e=Br()},m(r,o){i.m(r,o),O(r,e,o)},p(r,o){s===(s=n(r))&&i?i.p(r,o):(i.d(1),i=s(r),i&&(i.c(),i.m(e.parentNode,e)))},d(r){i.d(r),r&&R(e)}}}function ik(t){let e,n,s,i,r,o,a,l,c,u,h,d,m,g,f,v,C,S,E,w,A,U,V,W=t[1],G=[];for(let P=0;P<W.length;P+=1)G[P]=bh(yh(t,W,P));let Z=t[2]&&_h(t);return{c(){e=_("button"),e.textContent="Cerrar",n=L(),s=_("button"),s.textContent="ordena por nombre",i=L(),r=_("button"),r.textContent="ordena por OS",o=L(),a=_("button"),a.textContent="ordena por fecha sesion",l=L(),c=_("div"),u=_("table"),h=_("tr"),h.innerHTML=`<th class="svelte-7zqtsu">n°</th> 
          <th class="svelte-7zqtsu">dia</th> 
          <th class="svelte-7zqtsu">paciente</th> 
          <th class="svelte-7zqtsu">plan</th> 
          <th class="svelte-7zqtsu">pago</th> 
          <th class="svelte-7zqtsu">sesion</th>`,d=L(),m=_("tbody");for(let P=0;P<G.length;P+=1)G[P].c();g=L(),f=_("div"),v=_("div"),C=_("button"),C.textContent="Cerrar",S=L(),E=_("div"),w=_("button"),w.innerHTML='<i class="bx bx-show svelte-7zqtsu"></i>',A=L(),Z&&Z.c(),p(e,"class","svelte-7zqtsu"),p(s,"class","svelte-7zqtsu"),p(r,"class","svelte-7zqtsu"),p(a,"class","svelte-7zqtsu"),p(h,"class","cabecera svelte-7zqtsu"),p(m,"class","svelte-7zqtsu"),p(u,"class","svelte-7zqtsu"),p(c,"id","tabla"),p(c,"class","svelte-7zqtsu"),p(C,"class"," svelte-7zqtsu"),p(v,"class","col col-2 px-2 mt-3 svelte-7zqtsu"),p(w,"class","transparente svelte-7zqtsu"),p(E,"class","col col-1 px-2 mt-3 svelte-7zqtsu"),p(f,"class","row svelte-7zqtsu")},m(P,j){O(P,e,j),O(P,n,j),O(P,s,j),O(P,i,j),O(P,r,j),O(P,o,j),O(P,a,j),O(P,l,j),O(P,c,j),y(c,u),y(u,h),y(u,d),y(u,m);for(let x=0;x<G.length;x+=1)G[x]&&G[x].m(m,null);O(P,g,j),O(P,f,j),y(f,v),y(v,C),y(f,S),y(f,E),y(E,w),y(f,A),Z&&Z.m(f,null),U||(V=[te(e,"click",t[12]),te(s,"click",t[6]),te(r,"click",t[7]),te(a,"click",t[8]),te(C,"click",t[13]),te(w,"click",t[14])],U=!0)},p(P,j){if(j&522){W=P[1];let x;for(x=0;x<W.length;x+=1){const vt=yh(P,W,x);G[x]?G[x].p(vt,j):(G[x]=bh(vt),G[x].c(),G[x].m(m,null))}for(;x<G.length;x+=1)G[x].d(1);G.length=W.length}P[2]?Z?Z.p(P,j):(Z=_h(P),Z.c(),Z.m(f,null)):Z&&(Z.d(1),Z=null)},d(P){P&&R(e),P&&R(n),P&&R(s),P&&R(i),P&&R(r),P&&R(o),P&&R(a),P&&R(l),P&&R(c),ci(G,P),P&&R(g),P&&R(f),Z&&Z.d(),U=!1,yt(V)}}}function rk(t){let e;return{c(){e=_("p"),e.textContent="No hay registros para este mes.",p(e,"class","svelte-7zqtsu")},m(n,s){O(n,e,s)},p:re,d(n){n&&R(e)}}}function wh(t){let e,n,s,i,r=`cant sesiones: ${t[20].count}`,o,a,l,c=t[20].payments+"",u,h,d=t[20].sessionValues+"",m;return{c(){e=_("tr"),n=_("td"),s=_("td"),i=_("td"),o=H(r),a=_("td"),a.textContent="subtotales",l=_("td"),u=H(c),h=_("td"),m=H(d),p(n,"class","svelte-7zqtsu"),p(s,"class","svelte-7zqtsu"),p(i,"class","svelte-7zqtsu"),p(a,"class","svelte-7zqtsu"),p(l,"class","svelte-7zqtsu"),p(h,"class","svelte-7zqtsu"),p(e,"class","subtotalRow svelte-7zqtsu")},m(g,f){O(g,e,f),y(e,n),y(e,s),y(e,i),y(i,o),y(e,a),y(e,l),y(l,u),y(e,h),y(h,m)},p(g,f){f&10&&r!==(r=`cant sesiones: ${g[20].count}`)&&he(o,r),f&10&&c!==(c=g[20].payments+"")&&he(u,c),f&10&&d!==(d=g[20].sessionValues+"")&&he(m,d)},d(g){g&&R(e)}}}function bh(t){let e,n,s,i=t[19]+1+"",r,o,a,l=`${Eh(t[17].diaSesion.slice(8,10),2,!1)}`,c,u,h,d=`${t[17].apellido}, ${t[17].nombre}`,m,g,f,v=t[17].plan.slice(0,4)+"",C,S,E,w=t[17].valorPago+"",A,U,V,W=t[17].valorSesion+"",G,Z,P=(t[19]===t[1].length-1||t[1][t[19]+1][t[3]]!==t[17][t[3]])&&wh(oa(t));return{c(){P&&P.c(),e=L(),n=_("tr"),s=_("td"),r=H(i),o=L(),a=_("td"),c=H(l),u=L(),h=_("td"),m=H(d),g=L(),f=_("td"),C=H(v),S=L(),E=_("td"),A=H(w),U=L(),V=_("td"),G=H(W),Z=L(),p(s,"class","svelte-7zqtsu"),p(a,"class","dia svelte-7zqtsu"),p(h,"class","nombre svelte-7zqtsu"),p(f,"class","plan svelte-7zqtsu"),p(E,"class","svelte-7zqtsu"),p(V,"class","svelte-7zqtsu"),p(n,"class","svelte-7zqtsu")},m(j,x){P&&P.m(j,x),O(j,e,x),O(j,n,x),y(n,s),y(s,r),y(n,o),y(n,a),y(a,c),y(n,u),y(n,h),y(h,m),y(n,g),y(n,f),y(f,C),y(n,S),y(n,E),y(E,A),y(n,U),y(n,V),y(V,G),y(n,Z)},p(j,x){j[19]===j[1].length-1||j[1][j[19]+1][j[3]]!==j[17][j[3]]?P?P.p(oa(j),x):(P=wh(oa(j)),P.c(),P.m(e.parentNode,e)):P&&(P.d(1),P=null),x&2&&l!==(l=`${Eh(j[17].diaSesion.slice(8,10),2,!1)}`)&&he(c,l),x&2&&d!==(d=`${j[17].apellido}, ${j[17].nombre}`)&&he(m,d),x&2&&v!==(v=j[17].plan.slice(0,4)+"")&&he(C,v),x&2&&w!==(w=j[17].valorPago+"")&&he(A,w),x&2&&W!==(W=j[17].valorSesion+"")&&he(G,W)},d(j){P&&P.d(j),j&&R(e),j&&R(n)}}}function _h(t){let e,n,s,i=t[4](t[1]).totalColPagos+"",r,o,a,l,c=t[4](t[1]).totalColValorSesion+"",u;return{c(){e=_("div"),n=_("h6"),s=H("Total pagos: $"),r=H(i),o=L(),a=_("h6"),l=H("Total valor sesion: $"),u=H(c),p(n,"class","row px-2 svelte-7zqtsu"),p(a,"class","row px-2 svelte-7zqtsu"),p(e,"class","bordeTotales col col-8 m-3 p-2 svelte-7zqtsu")},m(h,d){O(h,e,d),y(e,n),y(n,s),y(n,r),y(e,o),y(e,a),y(a,l),y(a,u)},p(h,d){d&2&&i!==(i=h[4](h[1]).totalColPagos+"")&&he(r,i),d&2&&c!==(c=h[4](h[1]).totalColValorSesion+"")&&he(u,c)},d(h){h&&R(e)}}}function ok(t){let e,n,s,i;e=new sk({}),e.$on("cambioMes",t[11]);let r=t[0]&&vh(t);return{c(){Wt(e.$$.fragment),n=L(),s=_("div"),r&&r.c(),p(s,"class","listadoSesionesPorMes svelte-7zqtsu")},m(o,a){Pt(e,o,a),O(o,n,a),O(o,s,a),r&&r.m(s,null),i=!0},p(o,[a]){o[0]?r?r.p(o,a):(r=vh(o),r.c(),r.m(s,null)):r&&(r.d(1),r=null)},i(o){i||(Be(e.$$.fragment,o),i=!0)},o(o){nt(e.$$.fragment,o),i=!1},d(o){Dt(e,o),o&&R(n),o&&R(s),r&&r.d()}}}function Eh(t,e,n){let s=String(t);return s.length>e?s=s.slice(0,e):s.length<e&&n?s=s.padStart(e,"_"):s.length<e&&!n&&(s=s.padEnd(e,"_")),s}function ak(t,e){const n=t.plan.toUpperCase(),s=e.plan.toUpperCase();return n<s?-1:n>s?1:0}function lk(t,e){const n=`${t.apellido}, ${t.nombre}`.toUpperCase(),s=`${e.apellido}, ${e.nombre}`.toUpperCase();return n<s?-1:n>s?1:0}function ck(t,e){const n=t.diaSesion.toUpperCase(),s=e.diaSesion.toUpperCase();return n<s?-1:n>s?1:0}function uk(t,e,n){let{mesSeleccionado:s}=e,{vistaCalculos:i}=e,{arrayParaLaVista:r}=e,o=!1;const a=ui(),l=w=>{var A=0,U=0;return console.log(w),w.forEach(V=>{A+=V.valorPago,U+=V.valorSesion}),{totalColPagos:A,totalColValorSesion:U}},c=w=>{i==!1?(a("vistaPulsado",w),n(10,s=w),n(0,i=!i)):(a("vistaPulsado",w),n(10,s=w)),console.log(l(r),`mes: ${s}, cant de sesiones: ${r.length}`)},u=w=>{n(10,s=w),c(w)};let h="diaSesion";function d(){n(1,r=[...r].sort(lk)),n(3,h="apellido")}function m(){n(1,r=[...r].sort(ak)),n(3,h="plan")}function g(){n(1,r=[...r].sort(ck)),n(3,h="diaSesion")}const f=(w,A)=>ek(r,w,A),v=w=>u(w.detail),C=()=>n(0,i=!i),S=()=>n(0,i=!i),E=()=>n(2,o=!o);return t.$$set=w=>{"mesSeleccionado"in w&&n(10,s=w.mesSeleccionado),"vistaCalculos"in w&&n(0,i=w.vistaCalculos),"arrayParaLaVista"in w&&n(1,r=w.arrayParaLaVista)},[i,r,o,h,l,u,d,m,g,f,s,v,C,S,E]}class hk extends Bt{constructor(e){super(),xt(this,e,uk,ok,Ct,{mesSeleccionado:10,vistaCalculos:0,arrayParaLaVista:1})}}let dk=t=>{let e=new Date,n;const s=e.getDate().toString().padStart(2,"0"),i=e.getHours().toString().padStart(2,"0"),r=e.getMinutes().toString().padStart(2,"0");t>=1&&t<=12?n=t:n=e.getMonth()+1;let o=n.toString().padStart(2,"0"),a=e.getFullYear(),l=a.toString();const c=`${l}_${o}_${s}_${i}${r}`;let u=`${l}-${o}-01`,h=new Date(a,n,0).getDate(),d=`${l}-${o}-${h.toString().padStart(2,"0")}`;return{fechaActual:c,fechaInicio:u,fechaFin:d}};const fk=ht(Se,"sesiones");ht(Se,"Pacientes");ht(Se,"Planes");const pk=async t=>{const e=dk(t),n=e.fechaInicio,s=e.fechaFin;try{return(await Xp(Gp(fk,qa("diaSesion",">=",n),qa("diaSesion","<=",s)))).docs.map(r=>({...r.data(),id:r.id}))}catch(i){throw console.error(i),i}};function mk(t){let e,n,s;return{c(){e=_("p"),n=H("total por paciente: "),s=H(t[0])},m(i,r){O(i,e,r),y(e,n),y(e,s)},p(i,[r]){r&1&&he(s,i[0])},i:re,o:re,d(i){i&&R(e)}}}function gk(t,e,n){let{varSumaValorPagoPorPaciente:s}=e;return t.$$set=i=>{"varSumaValorPagoPorPaciente"in i&&n(0,s=i.varSumaValorPagoPorPaciente)},[s]}class yk extends Bt{constructor(e){super(),xt(this,e,gk,mk,Ct,{varSumaValorPagoPorPaciente:0})}}function Ih(t,e,n){const s=t.slice();return s[9]=e[n],s}function Th(t){let e,n,s,i,r=!1,o,a,l=`${t[9].diaSesion.slice(8,10)} -sesion: $${t[9].valorSesion}-pago: ${t[9].fechaPago.slice(5,10)} $${t[9].valorPago}`,c,u,h,d,m,g;return d=Lh(t[7][0]),{c(){e=_("li"),n=_("input"),o=L(),a=_("label"),c=H(l),h=L(),p(n,"type","radio"),p(n,"id",s=t[9].id),p(n,"name","sesiones"),n.__value=i=t[9].id,n.value=n.__value,p(n,"class","svelte-1dpczvl"),p(a,"for",u=t[9].id),p(a,"class","svelte-1dpczvl"),p(e,"class","svelte-1dpczvl"),d.p(n)},m(f,v){O(f,e,v),y(e,n),n.checked=n.__value===t[0],y(e,o),y(e,a),y(a,c),y(e,h),m||(g=[te(n,"change",t[2]),te(n,"change",t[6])],m=!0)},p(f,v){v&2&&s!==(s=f[9].id)&&p(n,"id",s),v&2&&i!==(i=f[9].id)&&(n.__value=i,n.value=n.__value,r=!0),(r||v&3)&&(n.checked=n.__value===f[0]),v&2&&l!==(l=`${f[9].diaSesion.slice(8,10)} -sesion: $${f[9].valorSesion}-pago: ${f[9].fechaPago.slice(5,10)} $${f[9].valorPago}`)&&he(c,l),v&2&&u!==(u=f[9].id)&&p(a,"for",u)},d(f){f&&R(e),d.r(),m=!1,yt(g)}}}function vk(t){let e,n,s=t[1],i=[];for(let r=0;r<s.length;r+=1)i[r]=Th(Ih(t,s,r));return{c(){e=_("div"),n=_("ul");for(let r=0;r<i.length;r+=1)i[r].c();p(n,"class","sinPunto svelte-1dpczvl"),p(e,"class","selectorSesiones svelte-1dpczvl")},m(r,o){O(r,e,o),y(e,n);for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(n,null)},p(r,[o]){if(o&7){s=r[1];let a;for(a=0;a<s.length;a+=1){const l=Ih(r,s,a);i[a]?i[a].p(l,o):(i[a]=Th(l),i[a].c(),i[a].m(n,null))}for(;a<i.length;a+=1)i[a].d(1);i.length=s.length}},i:re,o:re,d(r){r&&R(e),ci(i,r)}}}function wk(t,e,n){let s;an(t,qs,d=>n(5,s=d));let{mesSeleccionado:i}=e,{sesiones:r}=e,{selectedSessionId:o}=e;const a=ui();let l=[];const c=d=>{console.log(o,d.target.value),a("cambioSelectorSesion",d.target.value)},u=[[]];function h(){o=this.__value,n(0,o)}return t.$$set=d=>{"mesSeleccionado"in d&&n(3,i=d.mesSeleccionado),"sesiones"in d&&n(4,r=d.sesiones),"selectedSessionId"in d&&n(0,o=d.selectedSessionId)},t.$$.update=()=>{t.$$.dirty&56&&n(1,l=Om(r,s,i))},[o,l,c,i,r,s,h,u]}class bk extends Bt{constructor(e){super(),xt(this,e,wk,vk,Ct,{mesSeleccionado:3,sesiones:4,selectedSessionId:0})}}function Sh(t){let e,n,s=`Mes: ${t[1]}`,i,r,o,a,l,c,u,h,d,m,g,f,v=t[14]&&t[15]&&kh(t);function C(E){t[29](E)}let S={mesSeleccionado:t[1],sesiones:t[0]};return t[2]!==void 0&&(S.selectedSessionId=t[2]),l=new bk({props:S}),fr.push(()=>Bh(l,"selectedSessionId",C)),l.$on("cambioSelectorSesion",t[16]),h=new yk({props:{varSumaValorPagoPorPaciente:t[8]}}),g=new hk({props:{vistaCalculos:t[6],arrayParaLaVista:t[7],mesSeleccionado:t[1]}}),g.$on("vistaPulsado",t[30]),{c(){e=_("div"),n=_("h5"),i=H(s),r=L(),v&&v.c(),o=L(),a=_("div"),Wt(l.$$.fragment),u=L(),Wt(h.$$.fragment),d=L(),m=_("div"),Wt(g.$$.fragment),p(n,"class","svelte-15yt3zk"),p(e,"class","tituloSelectorSesiones svelte-15yt3zk"),p(a,"class","selectorSesiones svelte-15yt3zk"),p(m,"class","svelte-15yt3zk")},m(E,w){O(E,e,w),y(e,n),y(n,i),y(e,r),v&&v.m(e,null),O(E,o,w),O(E,a,w),Pt(l,a,null),y(a,u),Pt(h,a,null),O(E,d,w),O(E,m,w),Pt(g,m,null),f=!0},p(E,w){(!f||w[0]&2)&&s!==(s=`Mes: ${E[1]}`)&&he(i,s),E[14]&&E[15]?v?v.p(E,w):(v=kh(E),v.c(),v.m(e,null)):v&&(v.d(1),v=null);const A={};w[0]&2&&(A.mesSeleccionado=E[1]),w[0]&1&&(A.sesiones=E[0]),!c&&w[0]&4&&(c=!0,A.selectedSessionId=E[2],Vh(()=>c=!1)),l.$set(A);const U={};w[0]&256&&(U.varSumaValorPagoPorPaciente=E[8]),h.$set(U);const V={};w[0]&64&&(V.vistaCalculos=E[6]),w[0]&128&&(V.arrayParaLaVista=E[7]),w[0]&2&&(V.mesSeleccionado=E[1]),g.$set(V)},i(E){f||(Be(l.$$.fragment,E),Be(h.$$.fragment,E),Be(g.$$.fragment,E),f=!0)},o(E){nt(l.$$.fragment,E),nt(h.$$.fragment,E),nt(g.$$.fragment,E),f=!1},d(E){E&&R(e),v&&v.d(),E&&R(o),E&&R(a),Dt(l),Dt(h),E&&R(d),E&&R(m),Dt(g)}}}function kh(t){let e,n,s,i,r;return{c(){e=_("p"),n=H("Paciente: "),s=H(t[14]),i=H(", "),r=H(t[15]),p(e,"class","svelte-15yt3zk")},m(o,a){O(o,e,a),y(e,n),y(e,s),y(e,i),y(e,r)},p(o,a){a[0]&16384&&he(s,o[14]),a[0]&32768&&he(r,o[15])},d(o){o&&R(e)}}}function Ch(t){let e,n,s;function i(a,l){var c;return((c=a[9])==null?void 0:c.plan)==="particular"?Ek:_k}let r=i(t),o=r(t);return{c(){e=_("div"),n=_("h5"),n.textContent="Deuda acumulada",s=L(),o.c(),p(n,"class","svelte-15yt3zk"),p(e,"class","resumen-deuda svelte-15yt3zk"),p(e,"aria-live","polite")},m(a,l){O(a,e,l),y(e,n),y(e,s),o.m(e,null)},p(a,l){r===(r=i(a))&&o?o.p(a,l):(o.d(1),o=r(a),o&&(o.c(),o.m(e,null)))},d(a){a&&R(e),o.d()}}}function _k(t){let e;return{c(){e=_("p"),e.textContent="El cálculo de deuda está disponible solo para particulares.",p(e,"class","svelte-15yt3zk")},m(n,s){O(n,e,s)},p:re,d(n){n&&R(e)}}}function Ek(t){let e;function n(r,o){return r[10].invalidSessionCount>0?Tk:Ik}let s=n(t),i=s(t);return{c(){i.c(),e=Br()},m(r,o){i.m(r,o),O(r,e,o)},p(r,o){s===(s=n(r))&&i?i.p(r,o):(i.d(1),i=s(r),i&&(i.c(),i.m(e.parentNode,e)))},d(r){i.d(r),r&&R(e)}}}function Ik(t){let e,n,s=t[10].totalSessionValue+"",i,r,o,a,l=t[10].totalPayments+"",c,u,h;function d(f,v){return f[10].debt>0?kk:Sk}let m=d(t),g=m(t);return{c(){e=_("p"),n=H("Total de sesiones: $"),i=H(s),r=L(),o=_("p"),a=H("Total de pagos: $"),c=H(l),u=L(),g.c(),h=Br(),p(e,"class","svelte-15yt3zk"),p(o,"class","svelte-15yt3zk")},m(f,v){O(f,e,v),y(e,n),y(e,i),O(f,r,v),O(f,o,v),y(o,a),y(o,c),O(f,u,v),g.m(f,v),O(f,h,v)},p(f,v){v[0]&1024&&s!==(s=f[10].totalSessionValue+"")&&he(i,s),v[0]&1024&&l!==(l=f[10].totalPayments+"")&&he(c,l),m===(m=d(f))&&g?g.p(f,v):(g.d(1),g=m(f),g&&(g.c(),g.m(h.parentNode,h)))},d(f){f&&R(e),f&&R(r),f&&R(o),f&&R(u),g.d(f),f&&R(h)}}}function Tk(t){let e;return{c(){e=_("p"),e.textContent="No se puede calcular: hay sesiones con importes inválidos.",p(e,"role","alert"),p(e,"class","svelte-15yt3zk")},m(n,s){O(n,e,s)},p:re,d(n){n&&R(e)}}}function Sk(t){let e;return{c(){e=_("p"),e.textContent="Sin deuda.",p(e,"class","svelte-15yt3zk")},m(n,s){O(n,e,s)},p:re,d(n){n&&R(e)}}}function kk(t){let e,n,s=t[10].debt+"",i;return{c(){e=_("p"),n=H("Deuda pendiente: $"),i=H(s),p(e,"class","svelte-15yt3zk")},m(r,o){O(r,e,o),y(e,n),y(e,i)},p(r,o){o[0]&1024&&s!==(s=r[10].debt+"")&&he(i,s)},d(r){r&&R(e)}}}function Ck(t){let e,n,s,i,r,o,a,l,c,u,h,d,m,g,f,v,C,S,E,w,A,U,V,W,G,Z,P,j,x,vt,me,ut,De,ve,ae,He,de=t[0].length>0&&Sh(t),fe=t[5]&&Ch(t);return{c(){e=_("main"),n=_("body"),de&&de.c(),s=L(),fe&&fe.c(),i=L(),r=_("div"),o=_("form"),a=_("div"),l=_("div"),c=_("label"),c.textContent="pago",u=_("input"),h=L(),d=_("label"),d.textContent="valor sesion",m=_("input"),g=L(),f=_("div"),v=_("label"),v.textContent="Dia Sesion",C=_("input"),S=L(),E=_("label"),E.textContent="Fecha Pago",w=_("input"),A=L(),U=_("div"),V=_("button"),W=H("update"),Z=L(),P=_("button"),j=H("delete"),vt=L(),me=_("button"),ut=H("Agregar sesión"),p(c,"for","valorPago"),p(c,"class","svelte-15yt3zk"),p(u,"name","valorPago"),p(u,"id","valorPago"),p(u,"type","number"),p(u,"step","1000"),p(u,"min","0"),p(u,"placeholder","Valor pago"),p(u,"class","svelte-15yt3zk"),p(d,"for","valorSesion"),p(d,"class","svelte-15yt3zk"),p(m,"name","valorSesion"),p(m,"id","valorSesion"),p(m,"type","number"),p(m,"step","1000"),p(m,"min","0"),p(m,"placeholder","Valor sesión"),p(m,"class","svelte-15yt3zk"),p(l,"id","inputsFormSesionesI"),p(l,"class","svelte-15yt3zk"),p(v,"for","diaSesion"),p(v,"class","svelte-15yt3zk"),p(C,"name","diaSesion"),p(C,"id","diaSesion"),p(C,"type","date"),p(C,"placeholder","Día sesión"),p(C,"class","svelte-15yt3zk"),p(E,"for","fechaPago"),p(E,"class","svelte-15yt3zk"),p(w,"name","fechaPago"),p(w,"id","fechaPago"),p(w,"type","date"),p(w,"placeholder","Fecha pago"),p(w,"class","svelte-15yt3zk"),p(f,"id","inputsFormSesionesD"),p(f,"class","svelte-15yt3zk"),V.disabled=G=!t[3],p(V,"class","svelte-15yt3zk"),P.disabled=x=!t[3],p(P,"class","svelte-15yt3zk"),me.disabled=De=!t[5],p(me,"class","svelte-15yt3zk"),p(U,"id","botonesFormSesiones"),p(U,"class","buttons svelte-15yt3zk"),p(a,"id","form-Sesiones"),p(a,"class","svelte-15yt3zk"),p(o,"class","svelte-15yt3zk"),p(r,"id","contenedor-form-sesiones"),p(r,"class","svelte-15yt3zk"),p(n,"class","svelte-15yt3zk"),p(e,"class","svelte-15yt3zk")},m(ue,Ee){O(ue,e,Ee),y(e,n),de&&de.m(n,null),y(n,s),fe&&fe.m(n,null),y(n,i),y(n,r),y(r,o),y(o,a),y(a,l),y(l,c),y(l,u),Ce(u,t[11]),y(l,h),y(l,d),y(l,m),Ce(m,t[12]),y(a,g),y(a,f),y(f,v),y(f,C),Ce(C,t[4]),y(f,S),y(f,E),y(f,w),Ce(w,t[13]),y(a,A),y(a,U),y(U,V),y(V,W),y(U,Z),y(U,P),y(P,j),y(U,vt),y(U,me),y(me,ut),ve=!0,ae||(He=[te(u,"input",t[31]),te(m,"input",t[32]),te(C,"input",t[33]),te(w,"input",t[34]),te(V,"click",t[35]),te(P,"click",t[36]),te(me,"click",t[17]),te(o,"submit",Oh(t[28]))],ae=!0)},p(ue,Ee){ue[0].length>0?de?(de.p(ue,Ee),Ee[0]&1&&Be(de,1)):(de=Sh(ue),de.c(),Be(de,1),de.m(n,s)):de&&(Ya(),nt(de,1,1,()=>{de=null}),Xa()),ue[5]?fe?fe.p(ue,Ee):(fe=Ch(ue),fe.c(),fe.m(n,i)):fe&&(fe.d(1),fe=null),Ee[0]&2048&&hr(u.value)!==ue[11]&&Ce(u,ue[11]),Ee[0]&4096&&hr(m.value)!==ue[12]&&Ce(m,ue[12]),Ee[0]&16&&Ce(C,ue[4]),Ee[0]&8192&&Ce(w,ue[13]),(!ve||Ee[0]&8&&G!==(G=!ue[3]))&&(V.disabled=G),(!ve||Ee[0]&8&&x!==(x=!ue[3]))&&(P.disabled=x),(!ve||Ee[0]&32&&De!==(De=!ue[5]))&&(me.disabled=De)},i(ue){ve||(Be(de),ve=!0)},o(ue){nt(de),ve=!1},d(ue){ue&&R(e),de&&de.d(),fe&&fe.d(),ae=!1,yt(He)}}}function Ak(t,e,n){let s,i,r;an(t,qs,D=>n(5,s=D)),an(t,cr,D=>n(14,i=D)),an(t,ur,D=>n(15,r=D));let{sesiones:o}=e,{pacientes:a}=e,{planes:l}=e,{planSeleccionado:c}=e,u=!1,h=[],d,m=0;const g=new Date,f=()=>{const D=new Date;return`${D.getFullYear()}-${String(D.getMonth()+1).padStart(2,"0")}-${String(D.getDate()).padStart(2,"0")}`};let v=g.getMonth()+1,C=g.getFullYear(),S=v;console.log(`mesSeleccionado ${S}`);let E,w,A,U,V=!1,W=[],G,Z;const P=D=>{n(2,E=D.detail),n(3,w=W.find(Ie=>Ie.id===E)),w&&(n(11,De=w.valorPago),n(12,ve=w.valorSesion),n(13,He=w.fechaPago),n(4,ae=w.diaSesion))},j=()=>({valorPago:De,valorSesion:ve,diaSesion:ae,fechaPago:He}),x=D=>{dt({text:D.join(" "),duration:5e3,style:{background:"red"}}).showToast()},vt=async()=>{if(!s){x(["Selecciona un paciente antes de agregar."]);return}const D=j(),Ie=dh(D);if(Ie.length>0){x(Ie);return}console.log("Add sesion",w),n(26,V=!0);try{const Ve=await Jp(ht(Se,"sesiones"),{...D,valorPago:Number(D.valorPago),valorSesion:Number(D.valorSesion),pacienteID:s});console.log("sesion agregada"),dt({text:"Nueva sesion agregada"}).showToast(),n(2,E=Ve.id)}catch(Ve){console.error(Ve),x(["No se pudo agregar la sesión."])}finally{n(26,V=!1)}},me=async D=>{if(!(D!=null&&D.id)||D.pacienteID!==s){x(["Selecciona una sesión del paciente actual."]);return}const Ie=j(),Ve=dh(Ie);if(Ve.length>0){x(Ve);return}console.log("Update sesion",D);try{await lc(Vn(Se,"sesiones",D.id),{...Ie,valorPago:Number(Ie.valorPago),valorSesion:Number(Ie.valorSesion)}),dt({text:"sesion actualizada",style:{background:"linear-gradient(to right, #00b09b, #96c93d)"}}).showToast()}catch(z){console.error(z),x(["No se pudo actualizar la sesión."])}},ut=async D=>{if(!(D!=null&&D.id)||D.pacienteID!==s){x(["Selecciona una sesión del paciente actual."]);return}console.log("Delete sesion",D);try{await mE(Vn(Se,"sesiones",D.id)),n(2,E=void 0),dt({text:"Sesion eliminada",style:{background:"red"}}).showToast()}catch(Ie){console.error(Ie),x(["No se pudo eliminar la sesión."])}};let De=6e4,ve=6e4,ae=f(),He=f();v.toString().padStart(2,"0"),C.toString();const de=async D=>{const Ie=++m;n(1,S=Number(D)||v),n(7,h=[]),n(6,u=!1);try{const Ve=await fe(S);if(Ie!==m)return;n(7,h=Ve[1]),n(6,u=!0)}catch(Ve){if(Ie!==m)return;console.error("Error al obtener los registros del mes:",Ve),dt({text:"No se pudieron cargar los registros del mes.",style:{background:"red"}}).showToast()}},fe=async D=>{D||(D=v);try{const Ie=await pk(D);let Ve=0,z=0,Te=[];for(const _t of Ie){const zt=_t.pacienteID,In=a.find(Et=>Et.id===zt);if(!In){console.warn(`Se omite la sesión ${_t.id??"(sin id)"}: no existe el paciente ${zt}.`);continue}const Kn=Number(_t.valorPago??0),No=Number(_t.valorSesion??0);if(!Number.isFinite(Kn)||!Number.isFinite(No)){console.warn(`Se omite la sesión ${_t.id??"(sin id)"}: tiene importes inválidos.`);continue}if(In.plan==="particular")Ve+=Kn,z+=Math.max(No-Kn,0);else{const Et=In.plan,Ec=Number(Et==null?void 0:Et.valorCoseguro),Ic=Number(Et==null?void 0:Et.valorOs);if(!Et||typeof Et!="object"||typeof Et.plan!="string"||!Number.isFinite(Ec)||!Number.isFinite(Ic)){console.warn(`Se omite la sesión ${_t.id??"(sin id)"}: el plan del paciente ${zt} no tiene valores válidos.`);continue}Ve+=Ic+Kn,z+=Math.max(Ec-Kn,0)}Te.push({diaSesion:_t.diaSesion,apellido:In.apellido,nombre:In.nombre,plan:In.plan==="particular"?"particular":In.plan.plan,valorPago:Kn,valorSesion:No})}return[Ve,Te]}catch(Ie){throw console.error("Error al obtener las sesiones y los pagos:",Ie),Ie}};function ue(D){xm.call(this,t,D)}function Ee(D){E=D,n(2,E),n(24,A),n(5,s),n(25,U),n(1,S),n(0,o),n(39,f),n(4,ae)}const k=async D=>de(D.detail);function ee(){De=hr(this.value),n(11,De),n(24,A),n(5,s),n(25,U),n(1,S),n(0,o),n(39,f),n(4,ae),n(2,E),n(26,V)}function ge(){ve=hr(this.value),n(12,ve),n(24,A),n(5,s),n(25,U),n(1,S),n(0,o),n(39,f),n(4,ae),n(2,E),n(26,V)}function ot(){ae=this.value,n(4,ae),n(24,A),n(5,s),n(25,U),n(1,S),n(0,o),n(39,f)}function Me(){He=this.value,n(13,He),n(24,A),n(5,s),n(25,U),n(1,S),n(0,o),n(39,f),n(4,ae)}const Ne=()=>me(w),En=()=>ut(w);return t.$$set=D=>{"sesiones"in D&&n(0,o=D.sesiones),"pacientes"in D&&n(21,a=D.pacientes),"planes"in D&&n(22,l=D.planes),"planSeleccionado"in D&&n(23,c=D.planSeleccionado)},t.$$.update=()=>{if(t.$$.dirty[0]&50331699&&(A!==s||U!==S)){n(24,A=s),n(25,U=S),n(2,E=void 0);const D=fh(o,s);n(11,De=D),n(12,ve=D),n(4,ae=f()),n(13,He=ae)}if(t.$$.dirty[0]&67108901&&!E&&!V){const D=fh(o,s);n(11,De=D),n(12,ve=D)}t.$$.dirty[0]&2097184&&n(9,G=a.find(D=>D.id===s)),t.$$.dirty[0]&33&&n(10,Z=ZS(o,s)),t.$$.dirty[0]&35&&n(27,W=Om(o,s,S)),t.$$.dirty[0]&6291457&&console.log("luego de las subscripciones a pacientes, planes y sesiones: sesiones>",o,"pacientes>",a,"planes>",l),t.$$.dirty[0]&134217740&&(n(3,w=W.find(D=>D.id===E)),console.log(w||"sin seleccion de sesion")),t.$$.dirty[0]&35&&n(8,d=JS(o,s,S,C))},[o,S,E,w,ae,s,u,h,d,G,Z,De,ve,He,i,r,P,vt,me,ut,de,a,l,c,A,U,V,W,ue,Ee,k,ee,ge,ot,Me,Ne,En]}class Pk extends Bt{constructor(e){super(),xt(this,e,Ak,Ck,Ct,{sesiones:0,pacientes:21,planes:22,planSeleccionado:23},null,[-1,-1])}}const Dk=(t,e)=>Object.entries(t).map(([n,s])=>({name:`${n}_${e}_BU`,documents:s.map(i=>{if(typeof i.id!="string"||!i.id.trim())throw new Error(`El registro de ${n} no tiene un ID válido.`);const{id:r,...o}=i;return{id:r,data:o}})}));function Nk(t){let e,n=t[4]?"generando backup...":"generar backup firestore",s,i,r,o,a,l,c,u,h,d,m,g;return l=new XS({props:{sesiones:t[2],pacientes:t[3],planes:t[0],optionsPlan:t[1],planSeleccionado:Ah}}),h=new Pk({props:{sesiones:t[2],pacientes:t[3],planes:t[0],planSeleccionado:Ah}}),{c(){e=_("button"),s=H(n),i=L(),r=_("div"),o=_("h5"),o.textContent="Listados de Pacientes",a=L(),Wt(l.$$.fragment),c=L(),u=_("div"),Wt(h.$$.fragment),e.disabled=t[4],p(o,"class","svelte-1kxrp0t"),p(r,"class","contenedor-pacientes svelte-1kxrp0t"),p(u,"class","contenedor-sesiones svelte-1kxrp0t")},m(f,v){O(f,e,v),y(e,s),O(f,i,v),O(f,r,v),y(r,o),y(r,a),Pt(l,r,null),O(f,c,v),O(f,u,v),Pt(h,u,null),d=!0,m||(g=te(e,"click",t[7]),m=!0)},p(f,v){(!d||v&16)&&n!==(n=f[4]?"generando backup...":"generar backup firestore")&&he(s,n),(!d||v&16)&&(e.disabled=f[4]);const C={};v&4&&(C.sesiones=f[2]),v&8&&(C.pacientes=f[3]),v&1&&(C.planes=f[0]),v&2&&(C.optionsPlan=f[1]),l.$set(C);const S={};v&4&&(S.sesiones=f[2]),v&8&&(S.pacientes=f[3]),v&1&&(S.planes=f[0]),h.$set(S)},i(f){d||(Be(l.$$.fragment,f),Be(h.$$.fragment,f),d=!0)},o(f){nt(l.$$.fragment,f),nt(h.$$.fragment,f),d=!1},d(f){f&&R(e),f&&R(i),f&&R(r),Dt(l),f&&R(c),f&&R(u),Dt(h),m=!1,g()}}}function Rk(t){let e;return{c(){e=_("p"),e.textContent="Cargando datos de Firestore...",p(e,"class","estado svelte-1kxrp0t"),p(e,"aria-live","polite")},m(n,s){O(n,e,s)},p:re,i:re,o:re,d(n){n&&R(e)}}}function Ok(t){let e,n;return{c(){e=_("p"),n=H(t[6]),p(e,"class","estado error svelte-1kxrp0t"),p(e,"role","alert")},m(s,i){O(s,e,i),y(e,n)},p(s,i){i&64&&he(n,s[6])},i:re,o:re,d(s){s&&R(e)}}}function Lk(t){let e,n,s,i;const r=[Ok,Rk,Nk],o=[];function a(l,c){return l[6]?0:!l[5].sesiones||!l[5].pacientes||!l[5].planes?1:2}return n=a(t),s=o[n]=r[n](t),{c(){e=_("body"),s.c(),p(e,"class","svelte-1kxrp0t")},m(l,c){O(l,e,c),o[n].m(e,null),i=!0},p(l,[c]){let u=n;n=a(l),n===u?o[n].p(l,c):(Ya(),nt(o[u],1,1,()=>{o[u]=null}),Xa(),s=o[n],s?s.p(l,c):(s=o[n]=r[n](l),s.c()),Be(s,1),s.m(e,null))},i(l){i||(Be(s),i=!0)},o(l){nt(s),i=!1},d(l){l&&R(e),o[n].d()}}}let Ah="particular";function Mk(t,e,n){let s=[],i=[],r=[],o=[],a=!1,l={sesiones:!1,pacientes:!1,planes:!1},c="";const u=d=>m=>{console.error(`Error al suscribirse a ${d}:`,m),n(6,c=`No se pudieron cargar los datos de ${d}. Recarga la página o inténtalo más tarde.`)};Fh(()=>{const d=[],m=ht(Se,"sesiones"),g=ht(Se,"Pacientes"),f=ht(Se,"planes"),v=Xo(m,E=>{n(2,s=E.docs.map(w=>({...w.data(),id:w.id})).sort((w,A)=>String(w.diaSesion??"").localeCompare(String(A.diaSesion??"")))),n(5,l={...l,sesiones:!0})},u("sesiones"));console.log("desde onMount CRUDSesiones",s),d.push(v);const C=Xo(g,E=>{n(3,i=E.docs.map(w=>({...w.data(),id:w.id})).sort((w,A)=>String(w.apellido??"").localeCompare(String(A.apellido??"")))),n(5,l={...l,pacientes:!0})},u("pacientes"));d.push(C);const S=Xo(f,E=>{n(0,r=E.docs.map(w=>({...w.data(),id:w.id})).sort((w,A)=>String(w.plan??"").localeCompare(String(A.plan??"")))),n(5,l={...l,planes:!0})},u("planes"));return d.push(S),()=>{d.forEach(E=>E())}});const h=async()=>{if(a)return;n(4,a=!0);const d=new Date().toISOString(),m=d.replace(/\D/g,"");try{const[g,f,v]=await Promise.all([Yo(ht(Se,"sesiones")),Yo(ht(Se,"planes")),Yo(ht(Se,"Pacientes"))]),C=U=>U.docs.map(V=>({...V.data(),id:V.id})),S=Dk({sesiones:C(g),planes:C(f),Pacientes:C(v)},m),E=S.flatMap(({name:U,documents:V})=>V.map(({id:W,data:G})=>({ref:Vn(Se,U,W),data:G}))),w=Object.fromEntries(S.map(({name:U,documents:V})=>[U,V.length])),A=Vn(ht(Se,"backups"),m);await pE(A,{backupId:m,createdAt:d,status:"in_progress",collections:w});for(let U=0;U<E.length;U+=500){const V=za(Se);E.slice(U,U+500).forEach(({ref:W,data:G})=>V.set(W,G)),await V.commit()}await lc(A,{status:"complete",completedAt:new Date().toISOString()}),dt({text:"Backup completo de pacientes, sesiones y planes.",style:{background:"linear-gradient(to right, #00b09b, #96c93d)"}}).showToast()}catch(g){console.error("Error al completar el backup de Firestore:",g),dt({text:"El backup no se completó. Revisa Firestore antes de reintentarlo.",style:{background:"red"}}).showToast()}finally{n(4,a=!1)}};return t.$$.update=()=>{t.$$.dirty&3&&(r.length!=0?(console.log(r),n(1,o=r.map(d=>d.plan)),o.push("particular"),o.sort(),console.log(o)):console.log("no hay planes"))},[r,o,s,i,a,l,c,h]}class Uk extends Bt{constructor(e){super(),xt(this,e,Mk,Lk,Ct,{})}}function Fk(t){let e,n,s,i,r,o,a,l,c,u,h,d,m,g,f=t[4]?"Ingresando...":"Ingresar",v,C,S,E=t[5]&&Ph(t);return{c(){e=_("div"),n=_("form"),s=_("h1"),s.textContent="Iniciar sesión",i=L(),r=_("label"),r.textContent="Correo electrónico",o=L(),a=_("input"),l=L(),c=_("label"),c.textContent="Contraseña",u=L(),h=_("input"),d=L(),E&&E.c(),m=L(),g=_("button"),v=H(f),p(s,"class","svelte-1y516rz"),p(r,"for","email"),p(r,"class","svelte-1y516rz"),p(a,"id","email"),p(a,"class","form-control svelte-1y516rz"),p(a,"type","email"),p(a,"autocomplete","username"),a.required=!0,p(c,"for","password"),p(c,"class","svelte-1y516rz"),p(h,"id","password"),p(h,"class","form-control svelte-1y516rz"),p(h,"type","password"),p(h,"autocomplete","current-password"),h.required=!0,p(g,"class","btn btn-success svelte-1y516rz"),p(g,"type","submit"),g.disabled=t[4],p(n,"class","formulario-ingreso svelte-1y516rz"),p(e,"class","ingreso svelte-1y516rz")},m(w,A){O(w,e,A),y(e,n),y(n,s),y(n,i),y(n,r),y(n,o),y(n,a),Ce(a,t[1]),y(n,l),y(n,c),y(n,u),y(n,h),Ce(h,t[2]),y(n,d),E&&E.m(n,null),y(n,m),y(n,g),y(g,v),C||(S=[te(a,"input",t[8]),te(h,"input",t[9]),te(n,"submit",Oh(t[6]))],C=!0)},p(w,A){A&2&&a.value!==w[1]&&Ce(a,w[1]),A&4&&h.value!==w[2]&&Ce(h,w[2]),w[5]?E?E.p(w,A):(E=Ph(w),E.c(),E.m(n,m)):E&&(E.d(1),E=null),A&16&&f!==(f=w[4]?"Ingresando...":"Ingresar")&&he(v,f),A&16&&(g.disabled=w[4])},i:re,o:re,d(w){w&&R(e),E&&E.d(),C=!1,yt(S)}}}function Vk(t){let e,n,s,i=t[0].email+"",r,o,a,l,c,u,h,d,m,g=t[5]&&Dh(t);return u=new Uk({}),{c(){e=_("div"),n=_("header"),s=_("span"),r=H(i),o=L(),a=_("button"),a.textContent="Cerrar sesión",l=L(),g&&g.c(),c=L(),Wt(u.$$.fragment),p(s,"class","svelte-1y516rz"),p(a,"class","btn btn-outline-secondary svelte-1y516rz"),p(a,"type","button"),p(n,"class","barra-sesion svelte-1y516rz"),p(e,"class","contenedorPadre svelte-1y516rz")},m(f,v){O(f,e,v),y(e,n),y(n,s),y(s,r),y(n,o),y(n,a),y(e,l),g&&g.m(e,null),y(e,c),Pt(u,e,null),h=!0,d||(m=te(a,"click",t[7]),d=!0)},p(f,v){(!h||v&1)&&i!==(i=f[0].email+"")&&he(r,i),f[5]?g?g.p(f,v):(g=Dh(f),g.c(),g.m(e,c)):g&&(g.d(1),g=null)},i(f){h||(Be(u.$$.fragment,f),h=!0)},o(f){nt(u.$$.fragment,f),h=!1},d(f){f&&R(e),g&&g.d(),Dt(u),d=!1,m()}}}function xk(t){let e;return{c(){e=_("div"),e.textContent="Comprobando sesión...",p(e,"class","ingreso svelte-1y516rz"),p(e,"aria-live","polite")},m(n,s){O(n,e,s)},p:re,i:re,o:re,d(n){n&&R(e)}}}function Ph(t){let e,n;return{c(){e=_("p"),n=H(t[5]),p(e,"class","mensaje-error svelte-1y516rz"),p(e,"role","alert")},m(s,i){O(s,e,i),y(e,n)},p(s,i){i&32&&he(n,s[5])},d(s){s&&R(e)}}}function Dh(t){let e,n;return{c(){e=_("p"),n=H(t[5]),p(e,"class","mensaje-error svelte-1y516rz"),p(e,"role","alert")},m(s,i){O(s,e,i),y(e,n)},p(s,i){i&32&&he(n,s[5])},d(s){s&&R(e)}}}function Bk(t){let e,n,s,i;const r=[xk,Vk,Fk],o=[];function a(l,c){return l[3]?0:l[0]?1:2}return n=a(t),s=o[n]=r[n](t),{c(){e=_("main"),s.c(),p(e,"class","svelte-1y516rz")},m(l,c){O(l,e,c),o[n].m(e,null),i=!0},p(l,[c]){let u=n;n=a(l),n===u?o[n].p(l,c):(Ya(),nt(o[u],1,1,()=>{o[u]=null}),Xa(),s=o[n],s?s.p(l,c):(s=o[n]=r[n](l),s.c()),Be(s,1),s.m(e,null))},i(l){i||(Be(s),i=!0)},o(l){nt(s),i=!1},d(l){l&&R(e),o[n].d()}}}function jk(t,e,n){let s=null,i="",r="",o=!0,a=!1,l="";Fh(()=>rv(ea,g=>{n(0,s=g),n(3,o=!1)},()=>{n(5,l="No se pudo comprobar la sesión. Recarga la página e inténtalo de nuevo."),n(3,o=!1)}));const c=async()=>{n(5,l=""),n(4,a=!0);try{await nv(ea,i.trim(),r)}catch(m){m.code==="auth/invalid-credential"||m.code==="auth/user-not-found"||m.code==="auth/wrong-password"?n(5,l="El correo o la contraseña no son correctos."):m.code==="auth/too-many-requests"?n(5,l="Demasiados intentos. Espera un momento y vuelve a intentarlo."):n(5,l="No se pudo iniciar sesión. Inténtalo de nuevo.")}finally{n(4,a=!1)}},u=async()=>{n(5,l="");try{await ov(ea)}catch{n(5,l="No se pudo cerrar la sesión. Inténtalo de nuevo.")}};function h(){i=this.value,n(1,i)}function d(){r=this.value,n(2,r)}return[s,i,r,o,a,l,c,u,h,d]}class qk extends Bt{constructor(e){super(),xt(this,e,jk,Bk,Ct,{})}}new qk({target:document.getElementById("app")});

var i={},me={},he=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ge=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,a=document.querySelector(`meta[property=csp-nonce]`),o=a?.nonce||a?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/ehagaki/`+e}(t,n);let a=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),s=a.pathname.endsWith(`.css`);return he(i,a.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=s?e.styles:e.all,n=s?me[a.href]:void 0;if(!n&&t.has(a.href))return;let r=document.createElement(`link`);if(r.rel=s?`stylesheet`:`modulepreload`,s||(r.as=`script`),r.crossOrigin=``,r.href=a.href,o&&r.setAttribute(`nonce`,o),n&&delete me[a.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),s)return new Promise((e,t)=>{let n=i=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),i.type===`error`?(me[a.href]=r,t(Error(`Unable to preload CSS for ${a}`))):e(i)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function a(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&a(e.reason);return e().catch(a)})},e=(e,t,n)=>ge(e,t,n).then(e=>e?.());function a(e,t={},...n){let r=document.createElement(e),{class:i,label:a,...o}=t;return i&&(r.className=i),a&&r.setAttribute(`aria-label`,a),Object.assign(r,o),r.append(...n.filter(e=>e!==void 0)),r}var o=new Intl.NumberFormat(void 0,{numberingSystem:`latn`}),s=o.formatToParts(1e6).find(({type:e})=>e===`group`)?.value??`,`,c=e=>o.format(e),l=e=>String(e)===`1`?`sat`:`sats`,u=e=>c(Math.floor(e/1e3)),d=[[`year`,31536e3],[`month`,2592e3],[`day`,86400],[`hour`,3600],[`minute`,60]];function f(e){if(e)try{let t=new URL(e);return t.protocol===`https:`||t.protocol===`http:`?t.href:void 0}catch{}}function p(e){let[t=0,n=0,r=0]=e.map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4);return .2126*t+.7152*n+.0722*r}var m=.179;function h(e,t){let n=t?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!n)return;let r=n.length===3?[...n].map(e=>e+e).join(``):n,i=p([0,2,4].map(e=>parseInt(r.slice(e,e+2),16)/255));e.style.setProperty(`--button`,`#${r}`),e.style.setProperty(`--on-button`,i>m?`#000`:`#fff`),e.style.setProperty(`--bolt`,`currentColor`)}var g=`any-zap`,_=[`target`,`to`,`relays`,`show`,`view`,`heading`,`color`,`theme`,`amount-colors`,`anonymous`,`lang`];function v(e){let t=e.localName===g,n=n=>b(e,t?n:`data-anyzap-${n}`),r=n(`target`);if(!r)throw Error(`The element names nothing to zap`);let i=n(`view`),a=n(`theme`),o=e.getAttribute(t?`anonymous`:`data-anyzap-anonymous`);return{target:r===`page`?[document.querySelector(`link[rel="canonical"][href]`)?.href,document.querySelector(`meta[property="og:url"]`)?.content].map(f).find(e=>e!==void 0)??document.location.href:r,to:n(`to`),relays:n(`relays`)?.split(`,`),heading:n(`heading`),view:ee(i)?i:`send`,amountColors:n(`amount-colors`)!==`false`,anonymous:o!==null&&o!==`false`,lang:n(`lang`),color:n(`color`),theme:a===`light`||a===`dark`?a:void 0,login:y(e)}}var y=e=>b(e,e.localName===g?`login`:`data-anyzap-login`)!==`false`,b=(e,t)=>e.getAttribute(t)?.trim()||void 0,ee=e=>e===`list`||e===`send`;function x(e,t=``){if(!Number.isSafeInteger(e)||e<0){let n=t&&`"${t}" `;throw Error(`${n}expected integer >= 0, got ${e}`)}}function S(e,t,n=``){let r=e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`,i=e?.length,a=t!==void 0;if(!r||a&&i!==t){let o=n&&`"${n}" `,s=a?` of length ${t}`:``,c=r?`length=${i}`:`type=${typeof e}`;throw Error(o+`expected Uint8Array`+s+`, got `+c)}return e}function C(e,t=!0){if(e.destroyed)throw Error(`Hash instance has been destroyed`);if(t&&e.finished)throw Error(`Hash#digest() has already been called`)}function w(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function T(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function E(e,t){return e<<32-t|e>>>t}var te=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`,ne=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,`0`));function D(e){if(S(e),te)return e.toHex();let t=``;for(let n=0;n<e.length;n++)t+=ne[e[n]];return t}var O={_0:48,_9:57,A:65,F:70,a:97,f:102};function re(e){if(e>=O._0&&e<=O._9)return e-O._0;if(e>=O.A&&e<=O.F)return e-(O.A-10);if(e>=O.a&&e<=O.f)return e-(O.a-10)}function k(e){if(typeof e!=`string`)throw Error(`hex string expected, got `+typeof e);if(te)return Uint8Array.fromHex(e);let t=e.length,n=t/2;if(t%2)throw Error(`hex string expected, got unpadded hex of length `+t);let r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=2){let n=re(e.charCodeAt(i)),a=re(e.charCodeAt(i+1));if(n===void 0||a===void 0){let t=e[i]+e[i+1];throw Error(`hex string expected, got non-hex character "`+t+`" at index `+i)}r[t]=n*16+a}return r}function ie(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];S(r),t+=r.length}let n=new Uint8Array(t);for(let t=0,r=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.length}return n}function ae(e=32){let t=typeof globalThis==`object`?globalThis.crypto:null;if(typeof t?.getRandomValues!=`function`)throw Error(`crypto.getRandomValues must be defined`);return t.getRandomValues(new Uint8Array(e))}function oe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`}function se(e,t){return Array.isArray(t)?t.length===0?!0:e?t.every(e=>typeof e==`string`):t.every(e=>Number.isSafeInteger(e)):!1}function ce(e){if(typeof e!=`function`)throw Error(`function expected`);return!0}function le(e,t){if(typeof t!=`string`)throw Error(`${e}: string expected`);return!0}function ue(e){if(!Number.isSafeInteger(e))throw Error(`invalid integer: ${e}`)}function de(e){if(!Array.isArray(e))throw Error(`array expected`)}function fe(e,t){if(!se(!0,t))throw Error(`${e}: array of strings expected`)}function pe(e,t){if(!se(!1,t))throw Error(`${e}: array of numbers expected`)}function t(...e){let t=e=>e,n=(e,t)=>n=>e(t(n));return{encode:e.map(e=>e.encode).reduceRight(n,t),decode:e.map(e=>e.decode).reduce(n,t)}}function n(e){let t=typeof e==`string`?e.split(``):e,n=t.length;fe(`alphabet`,t);let r=new Map(t.map((e,t)=>[e,t]));return{encode:r=>(de(r),r.map(r=>{if(!Number.isSafeInteger(r)||r<0||r>=n)throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);return t[r]})),decode:t=>(de(t),t.map(t=>{le(`alphabet.decode`,t);let n=r.get(t);if(n===void 0)throw Error(`Unknown letter: "${t}". Allowed: ${e}`);return n}))}}function r(e=``){return le(`join`,e),{encode:t=>(fe(`join.decode`,t),t.join(e)),decode:t=>(le(`join.decode`,t),t.split(e))}}var _e=(e,t)=>t===0?e:_e(t,e%t),et=(e,t)=>e+(t-_e(e,t)),tt=(()=>{let e=[];for(let t=0;t<40;t++)e.push(2**t);return e})();function nt(e,t,n,r){if(de(e),t<=0||t>32)throw Error(`convertRadix2: wrong from=${t}`);if(n<=0||n>32)throw Error(`convertRadix2: wrong to=${n}`);if(et(t,n)>32)throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${et(t,n)}`);let i=0,a=0,o=tt[t],s=tt[n]-1,c=[];for(let r of e){if(ue(r),r>=o)throw Error(`convertRadix2: invalid data word=${r} from=${t}`);if(i=i<<t|r,a+t>32)throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);for(a+=t;a>=n;a-=n)c.push((i>>a-n&s)>>>0);let e=tt[a];if(e===void 0)throw Error(`invalid carry`);i&=e-1}if(i=i<<n-a&s,!r&&a>=t)throw Error(`Excess padding`);if(!r&&i>0)throw Error(`Non-zero padding: ${i}`);return r&&a>0&&c.push(i>>>0),c}function rt(e,t=!1){if(ue(e),e<=0||e>32)throw Error(`radix2: bits should be in (0..32]`);if(et(8,e)>32||et(e,8)>32)throw Error(`radix2: carry overflow`);return{encode:n=>{if(!oe(n))throw Error(`radix2.encode input should be Uint8Array`);return nt(Array.from(n),8,e,!t)},decode:n=>(pe(`radix2.decode`,n),Uint8Array.from(nt(n,e,8,t)))}}function it(e){return ce(e),function(...t){try{return e.apply(null,t)}catch{}}}var at=t(n(`qpzry9x8gf2tvdw0s3jn54khce6mua7l`),r(``)),ot=[996825010,642813549,513874426,0x3d4233dd,705979059];function st(e){let t=e>>25,n=(e&33554431)<<5;for(let e=0;e<ot.length;e++)(t>>e&1)==1&&(n^=ot[e]);return n}function ct(e,t,n=1){let r=e.length,i=1;for(let t=0;t<r;t++){let n=e.charCodeAt(t);if(n<33||n>126)throw Error(`Invalid prefix (${e})`);i=st(i)^n>>5}i=st(i);for(let t=0;t<r;t++)i=st(i)^e.charCodeAt(t)&31;for(let e of t)i=st(i)^e;for(let e=0;e<6;e++)i=st(i);return i^=n,at.encode(nt([i%tt[30]],30,5,!1))}var A=function(e){let t=rt(5),n=t.decode,r=t.encode,i=it(n);function a(e,t,n=90){le(`bech32.encode prefix`,e),oe(t)&&(t=Array.from(t)),pe(`bech32.encode`,t);let r=e.length;if(r===0)throw TypeError(`Invalid prefix length ${r}`);let i=r+7+t.length;if(n!==!1&&i>n)throw TypeError(`Length ${i} exceeds limit ${n}`);let a=e.toLowerCase(),o=ct(a,t,1);return`${a}1${at.encode(t)}${o}`}function o(e,t=90){le(`bech32.decode input`,e);let n=e.length;if(n<8||t!==!1&&n>t)throw TypeError(`invalid string length: ${n} (${e}). Expected (8..${t})`);let r=e.toLowerCase();if(e!==r&&e!==e.toUpperCase())throw Error(`String must be lowercase or uppercase`);let i=r.lastIndexOf(`1`);if(i===0||i===-1)throw Error(`Letter "1" must be present between prefix and data only`);let a=r.slice(0,i),o=r.slice(i+1);if(o.length<6)throw Error(`Data must be at least 6 characters long`);let s=at.decode(o).slice(0,-6),c=ct(a,s,1);if(!o.endsWith(c))throw Error(`Invalid checksum in ${e}: expected "${c}"`);return{prefix:a,words:s}}return{encode:a,decode:o,encodeFromBytes:function(e,t){return a(e,r(t))},decodeToBytes:function(e){let{prefix:t,words:r}=o(e,!1);return{prefix:t,words:r,bytes:n(r)}},decodeUnsafe:it(o),fromWords:n,fromWordsUnsafe:i,toWords:r}}(`bech32`),lt=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`?{encode(e){return function(e){if(!oe(e))throw Error(`Uint8Array expected`)}(e),e.toHex()},decode(e){return le(`hex`,e),Uint8Array.fromHex(e)}}:t(rt(4),n(`0123456789abcdef`),r(``),function(e){return ce(e),{encode:e=>e,decode:t=>e(t)}}(e=>{if(typeof e!=`string`||e.length%2!=0)throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);return e.toLowerCase()})),ut=new TextDecoder(`utf-8`),dt=new TextEncoder,ft=5e3;function pt(e){let{prefix:t,words:n}=A.decode(e,ft),r=new Uint8Array(A.fromWords(n));switch(t){case`nprofile`:{let e=mt(r);if(!e[0]?.[0])throw Error(`missing TLV 0 for nprofile`);if(e[0][0].length!==32)throw Error(`TLV 0 should be 32 bytes`);return{type:`nprofile`,data:{pubkey:D(e[0][0]),relays:e[1]?e[1].map(e=>ut.decode(e)):[]}}}case`nevent`:{let e=mt(r);if(!e[0]?.[0])throw Error(`missing TLV 0 for nevent`);if(e[0][0].length!==32)throw Error(`TLV 0 should be 32 bytes`);if(e[2]&&e[2][0].length!==32)throw Error(`TLV 2 should be 32 bytes`);if(e[3]&&e[3][0].length!==4)throw Error(`TLV 3 should be 4 bytes`);return{type:`nevent`,data:{id:D(e[0][0]),relays:e[1]?e[1].map(e=>ut.decode(e)):[],author:e[2]?.[0]?D(e[2][0]):void 0,kind:e[3]?.[0]?parseInt(D(e[3][0]),16):void 0}}}case`naddr`:{let e=mt(r);if(!e[0]?.[0])throw Error(`missing TLV 0 for naddr`);if(!e[2]?.[0])throw Error(`missing TLV 2 for naddr`);if(e[2][0].length!==32)throw Error(`TLV 2 should be 32 bytes`);if(!e[3]?.[0])throw Error(`missing TLV 3 for naddr`);if(e[3][0].length!==4)throw Error(`TLV 3 should be 4 bytes`);return{type:`naddr`,data:{identifier:ut.decode(e[0][0]),pubkey:D(e[2][0]),kind:parseInt(D(e[3][0]),16),relays:e[1]?e[1].map(e=>ut.decode(e)):[]}}}case`nsec`:return{type:t,data:r};case`npub`:case`note`:return{type:t,data:D(r)};default:throw Error(`unknown prefix ${t}`)}}function mt(e){let t={},n=e;for(;n.length>0;){if(n.length<2)throw Error(`not enough data to read TLV`);let e=n[0],r=n[1],i=n.slice(2,2+r);if(n=n.slice(2+r),i.length<r)throw Error(`not enough data to read on TLV ${e}`);t[e]=t[e]||[],t[e].push(i)}return t}function ht(e){return function(e,t){return gt(e,t)}(`npub`,k(e))}function gt(e,t){let n=A.toWords(t);return A.encode(e,n,ft)}function _t(e){var t,n;let r;return e.kind!==void 0&&(r=(t=e.kind,n=new Uint8Array(4),n[0]=t>>24&255,n[1]=t>>16&255,n[2]=t>>8&255,n[3]=t&255,n)),gt(`nevent`,tn({0:[k(e.id)],1:(e.relays||[]).map(e=>dt.encode(e)),2:e.author?[k(e.author)]:[],3:r?[new Uint8Array(r)]:[]}))}function en(e){let t=new ArrayBuffer(4);return new DataView(t).setUint32(0,e.kind,!1),gt(`naddr`,tn({0:[dt.encode(e.identifier)],1:(e.relays||[]).map(e=>dt.encode(e)),2:[k(e.pubkey)],3:[new Uint8Array(t)]}))}function tn(e){let t=[];return Object.entries(e).reverse().forEach(([e,n])=>{n.forEach(n=>{if(n.length>255)throw Error(`TLV ${e} value is too long (${n.length} bytes, max 255)`);let r=new Uint8Array(n.length+2);r.set([parseInt(e)],0),r.set([n.length],1),r.set(n,2),t.push(r)})}),ie(...t)}var nn,rn=new Set,an=()=>nn;function on(e){let t=e?.pubkey===nn?.pubkey;if(nn=e,!t)for(let e of[...rn])e()}var sn=[`wss://relay.primal.net`,`wss://relay.ditto.pub`,`wss://nos.lol`],cn=[`wss://directory.yabu.me`,`wss://purplepag.es`,`wss://indexer.coracle.social`,`wss://user.kindpag.es`,`wss://profiles.nostr1.com`],j=[1,21,100,200,500,1e3,2e3,5e3,1e4],ln=100,un=[[1e4,`zap-amount-10k`],[5e3,`zap-amount-5k`],[2e3,`zap-amount-2k`],[1e3,`zap-amount-1k`],[500,`zap-amount-500`],[200,`zap-amount-200`],[100,`zap-amount-100`]],dn=5e3;function fn(e,t){let n=t?un.find(([t])=>e>=t)?.[1]:void 0;return[...n?[n]:[],...e>=dn?[`big`]:[]]}var pn=`lightning:`,mn=[[`Wallet of Satoshi`,`walletofsatoshi:lightning:`],[`Alby Go`,`alby:lightning:`],[`Blink`,`blink:`],[`Phoenix`,`phoenix:lightning:`],[`ZEUS`,`zeusln:`],[`Muun`,`muun:`]],hn=`https://lokuyow.github.io/anyzap/`,gn={profiles:`anyzap:v2:profiles`,providers:`anyzap:v2:providers`,feeds:`anyzap:v2:feeds`,refs:`anyzap:v2:refs`},_n={profiles:200,providers:50,feeds:20,refs:100},er=/^[0-9a-f]{64}$/i;function tr(){try{return typeof localStorage<`u`?localStorage:void 0}catch{}}var nr=class{#e;#t;#n;#r;#i;constructor(e=tr()){this.#e=e}getProfile(e){return this.#a().get(e)}setProfile(e,t){this.setProfiles([[e,t]])}setProfiles(e){if(e.length===0)return;let t=this.#a();for(let[n,r]of e)t.set(n,r);this.#u(`profiles`,t)}getProvider(e,t){let n=this.#o(),r=n.get(e);if(r){if(Date.now()-r.cachedAt>=t){n.delete(e),this.#u(`providers`,n);return}return r.provider}}setProvider(e,t){let n=this.#o();n.set(e,{provider:t,cachedAt:Date.now()}),this.#u(`providers`,n)}getFeed(e,t){let n=this.#s(),r=n.get(e);if(!r)return;let i=Date.now()-r.cachedAt;if(i<t)return r;i>=864e5&&(n.delete(e),this.#u(`feeds`,n))}setFeed(e,t,n=Date.now()){let r=[...t.receipts].sort((e,t)=>t.createdAt-e.createdAt),i=r.length>20,a=i?r.slice(0,20):r,o=!i&&t.isDone,s=t.isDone?-1/0:t.until??1/0,c=i?Math.max(a[19].createdAt,s):t.until,l=c===1/0?void 0:c,u={receipts:a,isDone:o,...l===void 0?{}:{until:l},relays:[...new Set(t.relays)],...t.isPartial?{isPartial:!0}:{},...t.recipient===void 0?{}:{recipient:t.recipient},cachedAt:n},d=this.#s(),f=t.payee??d.get(e)?.payee,p=(t.shown??d.get(e)?.shown??[]).filter(e=>!a.some(({id:t})=>t===e.id));f&&(u.payee=f),p.length>0&&(u.shown=p.slice(0,10)),d.set(e,u),this.#u(`feeds`,d)}addReceipt(e,t){let n=this.#s().get(e);if(!n)return;let r=`${t.signer} ${t.invoice}`;n.receipts.some(e=>e.id===t.id||`${e.signer} ${e.invoice}`===r)||ir(n,t)||this.setFeed(e,{receipts:[...n.receipts,t],isDone:n.isDone,until:n.until,relays:n.relays,isPartial:n.isPartial,recipient:n.recipient},n.cachedAt)}getReference(e,t){let n=this.#c(),r=n.get(e);if(r){if(Date.now()-r.cachedAt>=t){n.delete(e),this.#u(`refs`,n);return}return r}}setReference(e,t){let n=this.#c();n.set(e,{...t,cachedAt:Date.now()}),this.#u(`refs`,n)}#a(){return this.#t??=this.#l(`profiles`,sr)}#o(){return this.#n??=this.#l(`providers`,cr)}#s(){return this.#r??=this.#l(`feeds`,ur)}#c(){return this.#i??=this.#l(`refs`,dr)}#l(e,t){let n=new Map;if(!this.#e)return n;try{let r=this.#e.getItem(gn[e]);if(!r)return n;let i=JSON.parse(r);if(!M(i))return n;for(let[e,r]of Object.entries(i)){let i=t(r);i&&n.set(e,i)}}catch{return new Map}return ar(n,_n[e]),n}#u(e,t){if(ar(t,_n[e]),!this.#e)return;let n=()=>{let n={};for(let[r,i]of t)if(e===`providers`){let e=i;n[r]={...e,provider:{...e.provider,maxMsats:Number.isFinite(e.provider.maxMsats)?e.provider.maxMsats:null}}}else n[r]=i;return JSON.stringify(n)};try{this.#e.setItem(gn[e],n())}catch{ar(t,Math.floor(t.size/2));try{this.#e.setItem(gn[e],n())}catch{}}}};function rr(e,t,n){let r={};for(let t of Object.keys(e).sort()){let n=e[t];n!==void 0&&(r[t]=n)}let i=[...new Set(t)].sort().join(`,`);return`${JSON.stringify(r)}|${i}|${n??``}`}function ir({receipts:e,isDone:t,until:n},r){if(t||e.length!==20)return!1;let i=e[19].createdAt;return r.createdAt<=i&&(n===void 0||n>=i)}function ar(e,t){if(e.size<=t)return;let n=[...e.entries()].sort((e,t)=>e[1].cachedAt-t[1].cachedAt),r=n.length-t;for(let t=0;t<r;t++)e.delete(n[t][0])}function M(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function N(e){return typeof e==`number`&&Number.isFinite(e)}function or(e){return typeof e==`string`?e:void 0}function sr(e){if(!M(e)||!N(e.cachedAt))return;let t,n;if(M(e.profile)){let{id:n,createdAt:r,value:i}=e.profile;if(typeof n==`string`&&N(r)&&M(i)){let e={};for(let t of[`name`,`picture`,`nip05`,`lud16`,`lud06`]){let n=or(i[t]);n!==void 0&&(e[t]=n)}t={id:n,createdAt:r,value:e}}}if(M(e.list)){let{id:t,createdAt:r,tags:i}=e.list;typeof t==`string`&&N(r)&&Array.isArray(i)&&(n={id:t,createdAt:r,tags:i.filter(e=>Array.isArray(e)&&e[0]===`r`&&e.every(e=>typeof e==`string`))})}if(t||n)return{...t?{profile:t}:{},...n?{list:n}:{},...typeof e.thorough==`boolean`?{thorough:e.thorough}:{},cachedAt:e.cachedAt}}function cr(e){if(!M(e)||!N(e.cachedAt)||!M(e.provider))return;let{label:t,lnurl:n,callback:r,nostrPubkey:i,minMsats:a,maxMsats:o,commentAllowed:s,metadataHash:c}=e.provider;if(typeof t!=`string`||typeof n!=`string`||!function(e){if(typeof e!=`string`)return!1;try{return new URL(e).protocol===`https:`}catch{return!1}}(r)||typeof i!=`string`||!er.test(i)||!N(a)||!N(s))return;let l=o===null?1/0:N(o)?o:void 0;if(!(l===void 0||l<=0))return{provider:{label:t,lnurl:n,callback:r,nostrPubkey:i.toLowerCase(),minMsats:a,maxMsats:l,commentAllowed:s,...typeof c==`string`?{metadataHash:c}:{}},cachedAt:e.cachedAt}}function lr(e){if(!M(e))return;let{id:t,createdAt:n,signer:r,recipient:i,sender:a,comment:o,msats:s,invoice:c,zappedEventId:l,zappedAddress:u}=e;if(!(typeof t!=`string`||!N(n)||typeof r!=`string`||typeof o!=`string`||!N(s)||s<=0||typeof c!=`string`)&&(i===void 0||typeof i==`string`)&&(a===void 0||typeof a==`string`)&&(l===void 0||typeof l==`string`)&&(u===void 0||typeof u==`string`))return{id:t,createdAt:n,signer:r,...i===void 0?{}:{recipient:i},...a===void 0?{}:{sender:a},comment:o,msats:s,invoice:c,...l===void 0?{}:{zappedEventId:l},...u===void 0?{}:{zappedAddress:u}}}function ur(e){if(!M(e)||!N(e.cachedAt)||typeof e.isDone!=`boolean`||!Array.isArray(e.receipts)||!Array.isArray(e.relays))return;let t=e.relays.filter(e=>typeof e==`string`),n=e.receipts.map(lr).filter(e=>e!==void 0);if(n.length!==e.receipts.length||e.until!==void 0&&!N(e.until)||e.recipient!==void 0&&typeof e.recipient!=`string`)return;let r=Array.isArray(e.shown)?e.shown.map(lr).filter(e=>e!==void 0):[],i=function(e){if(!M(e))return;let{pubkey:t,signer:n}=e;if(typeof t==`string`&&er.test(t)&&typeof n==`string`&&er.test(n))return{pubkey:t,signer:n}}(e.payee);return{receipts:n,...i?{payee:i}:{},...r.length>0?{shown:r}:{},isDone:e.isDone,...e.until===void 0?{}:{until:e.until},relays:t,...e.isPartial===!0?{isPartial:!0}:{},...e.recipient===void 0?{}:{recipient:e.recipient},cachedAt:e.cachedAt}}function dr(e){if(!M(e)||!N(e.cachedAt))return;let{text:t,url:n,id:r,createdAt:i}=e;if(typeof t==`string`&&typeof n==`string`&&typeof r==`string`&&N(i))return{text:t,url:n,id:r,createdAt:i,cachedAt:e.cachedAt}}function fr(e,t,n){return e&t^~e&n}function pr(e,t,n){return e&t^e&n^t&n}var mr=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,r){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=T(this.buffer)}update(e){C(this),S(e);let{view:t,buffer:n,blockLen:r}=this,i=e.length;for(let a=0;a<i;){let o=Math.min(r-this.pos,i-a);if(o===r){let t=T(e);for(;r<=i-a;a+=r)this.process(t,a)}else n.set(e.subarray(a,a+o),this.pos),this.pos+=o,a+=o,this.pos===r&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){C(this),function(e,t){S(e,void 0,`digestInto() output`);let n=t.outputLen;if(e.length<n)throw Error(`"digestInto() output" expected to be of length >=`+n)}(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:r,isLE:i}=this,{pos:a}=this;t[a++]=128,w(this.buffer.subarray(a)),this.padOffset>r-a&&(this.process(n,0),a=0);for(let e=a;e<r;e++)t[e]=0;n.setBigUint64(r-8,BigInt(this.length*8),i),this.process(n,0);let o=T(e),s=this.outputLen;if(s%4)throw Error(`_sha2: outputLen must be aligned to 32bit`);let c=s/4,l=this.get();if(c>l.length)throw Error(`_sha2: outputLen bigger than state`);for(let e=0;e<c;e++)o.setUint32(4*e,l[e],i)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneInto(e){(e||=new this.constructor).set(...this.get());let{blockLen:t,buffer:n,length:r,finished:i,destroyed:a,pos:o}=this;return e.destroyed=a,e.finished=i,e.length=r,e.pos=o,r%t&&e.buffer.set(n),e}clone(){return this._cloneInto()}},P=Uint32Array.from([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),hr=Uint32Array.from([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]),F=new Uint32Array(64),gr=class extends mr{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:t,C:n,D:r,E:i,F:a,G:o,H:s}=this;return[e,t,n,r,i,a,o,s]}set(e,t,n,r,i,a,o,s){this.A=e|0,this.B=t|0,this.C=n|0,this.D=r|0,this.E=i|0,this.F=a|0,this.G=o|0,this.H=s|0}process(e,t){for(let n=0;n<16;n++,t+=4)F[n]=e.getUint32(t,!1);for(let e=16;e<64;e++){let t=F[e-15],n=F[e-2],r=E(t,7)^E(t,18)^t>>>3,i=E(n,17)^E(n,19)^n>>>10;F[e]=i+F[e-7]+r+F[e-16]|0}let{A:n,B:r,C:i,D:a,E:o,F:s,G:c,H:l}=this;for(let e=0;e<64;e++){let t=E(o,6)^E(o,11)^E(o,25),u=l+t+fr(o,s,c)+hr[e]+F[e]|0,d=(E(n,2)^E(n,13)^E(n,22))+pr(n,r,i)|0;l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0}n=n+this.A|0,r=r+this.B|0,i=i+this.C|0,a=a+this.D|0,o=o+this.E|0,s=s+this.F|0,c=c+this.G|0,l=l+this.H|0,this.set(n,r,i,a,o,s,c,l)}roundClean(){w(F)}destroy(){this.set(0,0,0,0,0,0,0,0),w(this.buffer)}},_r=class extends gr{A=P[0]|0;B=P[1]|0;C=P[2]|0;D=P[3]|0;E=P[4]|0;F=P[5]|0;G=P[6]|0;H=P[7]|0;constructor(){super(32)}},ei=function(e,t={}){let n=(t,n)=>e(n).update(t).digest(),r=e(void 0);return n.outputLen=r.outputLen,n.blockLen=r.blockLen,n.create=t=>e(t),Object.assign(n,t),Object.freeze(n)}(()=>new _r,{oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,1])}),ti=BigInt(0),ni=BigInt(1);function ri(e,t=``){if(typeof e!=`boolean`){let n=t&&`"${t}" `;throw Error(n+`expected boolean, got type=`+typeof e)}return e}function ii(e){if(typeof e!=`string`)throw Error(`hex string expected, got `+typeof e);return e===``?ti:BigInt(`0x`+e)}function ai(e){return ii(D(e))}function oi(e){return ii(D(function(e){return Uint8Array.from(e)}(S(e)).reverse()))}function si(e,t){x(t),e=function(e){if(typeof e==`bigint`){if(!li(e))throw Error(`positive bigint expected, got `+e)}else x(e);return e}(e);let n=k(e.toString(16).padStart(t*2,`0`));if(n.length!==t)throw Error(`number too large`);return n}function ci(e,t){return si(e,t).reverse()}var li=e=>typeof e==`bigint`&&ti<=e,ui=e=>(ni<<BigInt(e))-ni;function di(e,t={},n={}){if(!e||typeof e!=`object`)throw Error(`expected valid options object`);let r=(t,n)=>Object.entries(t).forEach(([t,r])=>function(t,n,r){let i=e[t];if(r&&i===void 0)return;let a=typeof i;if(a!==n||i===null)throw Error(`param "${t}" is invalid: expected ${n}, got ${a}`)}(t,r,n));r(t,!1),r(n,!0)}function fi(e){let t=new WeakMap;return(n,...r)=>{let i=t.get(n);if(i!==void 0)return i;let a=e(n,...r);return t.set(n,a),a}}var I=BigInt(0),L=BigInt(1),R=BigInt(2),pi=BigInt(3),mi=BigInt(4),hi=BigInt(5),gi=BigInt(7),_i=BigInt(8),ea=BigInt(9),ta=BigInt(16);function z(e,t){let n=e%t;return n>=I?n:t+n}function B(e,t,n){let r=e;for(;t-->I;)r*=r,r%=n;return r}function na(e,t){if(e===I)throw Error(`invert: expected non-zero number`);if(t<=I)throw Error(`invert: expected positive modulus, got `+t);let n=z(e,t),r=t,i=I,a=L,o=L,s=I;for(;n!==I;){let e=r/n,t=r%n,c=i-o*e,l=a-s*e;r=n,n=t,i=o,a=s,o=c,s=l}if(r!==L)throw Error(`invert: does not exist`);return z(i,t)}function ra(e,t,n){if(!e.eql(e.sqr(t),n))throw Error(`Cannot find square root`)}function ia(e,t){let n=(e.ORDER+L)/mi,r=e.pow(t,n);return ra(e,r,t),r}function aa(e,t){let n=(e.ORDER-hi)/_i,r=e.mul(t,R),i=e.pow(r,n),a=e.mul(t,i),o=e.mul(e.mul(a,R),i),s=e.mul(a,e.sub(o,e.ONE));return ra(e,s,t),s}function oa(e){if(e<pi)throw Error(`sqrt is not defined for small field`);let t=e-L,n=0;for(;t%R===I;)t/=R,n++;let r=R,i=da(e);for(;la(i,r)===1;)if(r++>1e3)throw Error(`Cannot find square root: probably non-prime P`);if(n===1)return ia;let a=i.pow(r,t),o=(t+L)/R;return function(e,r){if(e.is0(r))return r;if(la(e,r)!==1)throw Error(`Cannot find square root`);let i=n,s=e.mul(e.ONE,a),c=e.pow(r,t),l=e.pow(r,o);for(;!e.eql(c,e.ONE);){if(e.is0(c))return e.ZERO;let t=1,n=e.sqr(c);for(;!e.eql(n,e.ONE);)if(t++,n=e.sqr(n),t===i)throw Error(`Cannot find square root`);let r=L<<BigInt(i-t-1),a=e.pow(s,r);i=t,s=e.sqr(a),c=e.mul(c,s),l=e.mul(l,a)}return l}}var sa=[`create`,`isValid`,`is0`,`neg`,`inv`,`sqrt`,`sqr`,`eql`,`add`,`sub`,`mul`,`pow`,`div`,`addN`,`subN`,`mulN`,`sqrN`];function ca(e,t,n=!1){let r=Array(t.length).fill(n?e.ZERO:void 0),i=t.reduce((t,n,i)=>e.is0(n)?t:(r[i]=t,e.mul(t,n)),e.ONE),a=e.inv(i);return t.reduceRight((t,n,i)=>e.is0(n)?t:(r[i]=e.mul(t,r[i]),e.mul(t,n)),a),r}function la(e,t){let n=(e.ORDER-L)/R,r=e.pow(t,n),i=e.eql(r,e.ONE),a=e.eql(r,e.ZERO),o=e.eql(r,e.neg(e.ONE));if(!i&&!a&&!o)throw Error(`invalid Legendre symbol result`);return i?1:a?0:-1}var ua=class{ORDER;BITS;BYTES;isLE;ZERO=I;ONE=L;_lengths;_sqrt;_mod;constructor(e,t={}){if(e<=I)throw Error(`invalid field: expected ORDER > 0, got `+e);let n;this.isLE=!1,typeof t==`object`&&t&&(typeof t.BITS==`number`&&(n=t.BITS),typeof t.sqrt==`function`&&(this.sqrt=t.sqrt),typeof t.isLE==`boolean`&&(this.isLE=t.isLE),t.allowedLengths&&(this._lengths=t.allowedLengths?.slice()),typeof t.modFromBytes==`boolean`&&(this._mod=t.modFromBytes));let{nBitLength:r,nByteLength:i}=function(e,t){t!==void 0&&x(t);let n=t===void 0?e.toString(2).length:t;return{nBitLength:n,nByteLength:Math.ceil(n/8)}}(e,n);if(i>2048)throw Error(`invalid field: expected ORDER of <= 2048 bytes`);this.ORDER=e,this.BITS=r,this.BYTES=i,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return z(e,this.ORDER)}isValid(e){if(typeof e!=`bigint`)throw Error(`invalid field element: expected bigint, got `+typeof e);return I<=e&&e<this.ORDER}is0(e){return e===I}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&L)===L}neg(e){return z(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return z(e*e,this.ORDER)}add(e,t){return z(e+t,this.ORDER)}sub(e,t){return z(e-t,this.ORDER)}mul(e,t){return z(e*t,this.ORDER)}pow(e,t){return function(e,t,n){if(n<I)throw Error(`invalid exponent, negatives unsupported`);if(n===I)return e.ONE;if(n===L)return t;let r=e.ONE,i=t;for(;n>I;)n&L&&(r=e.mul(r,i)),i=e.sqr(i),n>>=L;return r}(this,e,t)}div(e,t){return z(e*na(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return na(e,this.ORDER)}sqrt(e){var t;return this._sqrt||=(t=this.ORDER)%mi===pi?ia:t%_i===hi?aa:t%ta===ea?function(e){let t=da(e),n=oa(e),r=n(t,t.neg(t.ONE)),i=n(t,r),a=n(t,t.neg(r)),o=(e+gi)/ta;return(e,t)=>{let n=e.pow(t,o),s=e.mul(n,r),c=e.mul(n,i),l=e.mul(n,a),u=e.eql(e.sqr(s),t),d=e.eql(e.sqr(c),t);n=e.cmov(n,s,u),s=e.cmov(l,c,d);let f=e.eql(e.sqr(s),t),p=e.cmov(n,s,f);return ra(e,p,t),p}}(t):oa(t),this._sqrt(this,e)}toBytes(e){return this.isLE?ci(e,this.BYTES):si(e,this.BYTES)}fromBytes(e,t=!1){S(e);let{_lengths:n,BYTES:r,isLE:i,ORDER:a,_mod:o}=this;if(n){if(!n.includes(e.length)||e.length>r)throw Error(`Field.fromBytes: expected `+n+` bytes, got `+e.length);let t=new Uint8Array(r);t.set(e,i?0:t.length-e.length),e=t}if(e.length!==r)throw Error(`Field.fromBytes: expected `+r+` bytes, got `+e.length);let s=i?oi(e):ai(e);if(o&&(s=z(s,a)),!t&&!this.isValid(s))throw Error(`invalid field element: outside of range 0..ORDER`);return s}invertBatch(e){return ca(this,e)}cmov(e,t,n){return n?t:e}};function da(e,t={}){return new ua(e,t)}function fa(e){if(typeof e!=`bigint`)throw Error(`field order must be bigint`);let t=e.toString(2).length;return Math.ceil(t/8)}function pa(e,t,n=!1){S(e);let r=e.length,i=fa(t),a=function(e){let t=fa(e);return t+Math.ceil(t/2)}(t);if(r<16||r<a||r>1024)throw Error(`expected `+a+`-1024 bytes of input, got `+r);let o=z(n?oi(e):ai(e),t-L)+L;return n?ci(o,i):si(o,i)}var V=BigInt(0),H=BigInt(1);function ma(e,t){let n=t.negate();return e?n:t}function ha(e,t){let n=ca(e.Fp,t.map(e=>e.Z));return t.map((t,r)=>e.fromAffine(t.toAffine(n[r])))}function ga(e,t){if(!Number.isSafeInteger(e)||e<=0||e>t)throw Error(`invalid window size, expected [1..`+t+`], got W=`+e)}function _a(e,t){ga(e,t);let n=Math.ceil(t/e)+1,r=2**(e-1),i=2**e;return{windows:n,windowSize:r,mask:ui(e),maxNumber:i,shiftBy:BigInt(e)}}function eo(e,t,n){let{windowSize:r,mask:i,maxNumber:a,shiftBy:o}=n,s=Number(e&i),c=e>>o;s>r&&(s-=a,c+=H);let l=t*r,u=l+Math.abs(s)-1,d=s===0,f=s<0,p=t%2!=0;return{nextN:c,offset:u,isZero:d,isNeg:f,isNegF:p,offsetF:l}}var to=new WeakMap,no=new WeakMap;function ro(e){return no.get(e)||1}function io(e){if(e!==V)throw Error(`invalid wNAF`)}var ao=class{BASE;ZERO;Fn;bits;constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,n=this.ZERO){let r=e;for(;t>V;)t&H&&(n=n.add(r)),r=r.double(),t>>=H;return n}precomputeWindow(e,t){let{windows:n,windowSize:r}=_a(t,this.bits),i=[],a=e,o=a;for(let e=0;e<n;e++){o=a,i.push(o);for(let e=1;e<r;e++)o=o.add(a),i.push(o);a=o.double()}return i}wNAF(e,t,n){if(!this.Fn.isValid(n))throw Error(`invalid scalar`);let r=this.ZERO,i=this.BASE,a=_a(e,this.bits);for(let e=0;e<a.windows;e++){let{nextN:o,offset:s,isZero:c,isNeg:l,isNegF:u,offsetF:d}=eo(n,e,a);n=o,c?i=i.add(ma(u,t[d])):r=r.add(ma(l,t[s]))}return io(n),{p:r,f:i}}wNAFUnsafe(e,t,n,r=this.ZERO){let i=_a(e,this.bits);for(let e=0;e<i.windows&&n!==V;e++){let{nextN:a,offset:o,isZero:s,isNeg:c}=eo(n,e,i);if(n=a,!s){let e=t[o];r=r.add(c?e.negate():e)}}return io(n),r}getPrecomputes(e,t,n){let r=to.get(t);return r||(r=this.precomputeWindow(t,e),e!==1&&(typeof n==`function`&&(r=n(r)),to.set(t,r))),r}cached(e,t,n){let r=ro(e);return this.wNAF(r,this.getPrecomputes(r,e,n),t)}unsafe(e,t,n,r){let i=ro(e);return i===1?this._unsafeLadder(e,t,r):this.wNAFUnsafe(i,this.getPrecomputes(i,e,n),t,r)}createCache(e,t){ga(t,this.bits),no.set(e,t),to.delete(e)}hasCache(e){return ro(e)!==1}};function oo(e,t,n){if(t){if(t.ORDER!==e)throw Error(`Field.ORDER must match order: Fp == p, Fn == n`);return function(e){return di(e,sa.reduce((e,t)=>(e[t]=`function`,e),{ORDER:`bigint`,BYTES:`number`,BITS:`number`})),e}(t),t}return da(e,{isLE:n})}function so(e,t,n={},r){if(r===void 0&&(r=e===`edwards`),!t||typeof t!=`object`)throw Error(`expected valid ${e} CURVE object`);for(let e of[`p`,`n`,`h`]){let n=t[e];if(!(typeof n==`bigint`&&n>V))throw Error(`CURVE.${e} must be positive bigint`)}let i=oo(t.p,n.Fp,r),a=oo(t.n,n.Fn,r),o=[`Gx`,`Gy`,`a`,e===`weierstrass`?`b`:`d`];for(let e of o)if(!i.isValid(t[e]))throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:i,Fn:a}}var co=(e,t)=>(e+(e>=0?t:-t)/fo)/t,lo=BigInt(0),uo=BigInt(1),fo=BigInt(2),po=BigInt(3),mo=BigInt(4),ho={p:BigInt(`0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f`),n:BigInt(`0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141`),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt(`0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798`),Gy:BigInt(`0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8`)},go={beta:BigInt(`0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee`),basises:[[BigInt(`0x3086d221a7d46bcde86c90e49284eb15`),-BigInt(`0xe4437ed6010e88286f547fa90abfe4c3`)],[BigInt(`0x114ca50f7a8e2f3f657c1108d9d44cfd8`),BigInt(`0x3086d221a7d46bcde86c90e49284eb15`)]]},_o=BigInt(0),es=BigInt(2),ts=da(ho.p,{sqrt:function(e){let t=ho.p,n=BigInt(3),r=BigInt(6),i=BigInt(11),a=BigInt(22),o=BigInt(23),s=BigInt(44),c=BigInt(88),l=e*e*e%t,u=l*l*e%t,d=B(B(B(u,n,t)*u%t,n,t)*u%t,es,t)*l%t,f=B(d,i,t)*d%t,p=B(f,a,t)*f%t,m=B(p,s,t)*p%t,h=B(B(B(B(B(B(m,c,t)*m%t,s,t)*p%t,n,t)*u%t,o,t)*f%t,r,t)*l%t,es,t);if(!ts.eql(ts.sqr(h),e))throw Error(`Cannot find square root`);return h}}),ns=function(e,t={}){let n=so(`weierstrass`,e,t),{Fp:r,Fn:i}=n,a=n.CURVE,{h:o,n:s}=a;di(t,{},{allowInfinityPoint:`boolean`,clearCofactor:`function`,isTorsionFree:`function`,fromBytes:`function`,toBytes:`function`,endo:`object`});let{endo:c}=t;if(c&&(!r.is0(a.a)||typeof c.beta!=`bigint`||!Array.isArray(c.basises)))throw Error(`invalid endo: expected "beta": bigint and "basises": array`);let l=function(e,t){return{secretKey:t.BYTES,publicKey:1+e.BYTES,publicKeyUncompressed:1+2*e.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}(r,i);function u(){if(!r.isOdd)throw Error(`compression is not supported: Field does not have .isOdd()`)}let d=t.toBytes||function(e,t,n){let{x:i,y:a}=t.toAffine(),o=r.toBytes(i);return ri(n,`isCompressed`),n?(u(),ie(function(e){return Uint8Array.of(e?2:3)}(!r.isOdd(a)),o)):ie(Uint8Array.of(4),o,r.toBytes(a))},f=t.fromBytes||function(e){S(e,void 0,`Point`);let{publicKey:t,publicKeyUncompressed:n}=l,i=e.length,a=e[0],o=e.subarray(1);if(i===t&&(a===2||a===3)){let e=r.fromBytes(o);if(!r.isValid(e))throw Error(`bad point: is not on curve, wrong x`);let t=p(e),n;try{n=r.sqrt(t)}catch(e){let t=e instanceof Error?`: `+e.message:``;throw Error(`bad point: is not on curve, sqrt error`+t)}u();let i=r.isOdd(n);return(a&1)==1!==i&&(n=r.neg(n)),{x:e,y:n}}if(i===n&&a===4){let e=r.BYTES,t=r.fromBytes(o.subarray(0,e)),n=r.fromBytes(o.subarray(e,e*2));if(!m(t,n))throw Error(`bad point: is not on curve`);return{x:t,y:n}}throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`)};function p(e){let t=r.sqr(e),n=r.mul(t,e);return r.add(r.add(n,r.mul(e,a.a)),a.b)}function m(e,t){let n=r.sqr(t),i=p(e);return r.eql(n,i)}if(!m(a.Gx,a.Gy))throw Error(`bad curve params: generator point`);let h=r.mul(r.pow(a.a,po),mo),g=r.mul(r.sqr(a.b),BigInt(27));if(r.is0(r.add(h,g)))throw Error(`bad curve params: a or b`);function _(e,t,n=!1){if(!r.isValid(t)||n&&r.is0(t))throw Error(`bad point coordinate ${e}`);return t}function v(e){if(!(e instanceof C))throw Error(`Weierstrass Point expected`)}function y(e){if(!c||!c.basises)throw Error(`no endo`);return function(e,t,n){let[[r,i],[a,o]]=t,s=co(o*e,n),c=co(-i*e,n),l=e-s*r-c*a,u=-s*i-c*o,d=l<lo,f=u<lo;d&&(l=-l),f&&(u=-u);let p=ui(Math.ceil(function(e){let t=0;for(;e>ti;e>>=ni,t+=1);return t}(n)/2))+uo;if(l<lo||l>=p||u<lo||u>=p)throw Error(`splitScalar (endomorphism): failed, k=`+e);return{k1neg:d,k1:l,k2neg:f,k2:u}}(e,c.basises,i.ORDER)}let b=fi((e,t)=>{let{X:n,Y:i,Z:a}=e;if(r.eql(a,r.ONE))return{x:n,y:i};let o=e.is0();t??=o?r.ONE:r.inv(a);let s=r.mul(n,t),c=r.mul(i,t),l=r.mul(a,t);if(o)return{x:r.ZERO,y:r.ZERO};if(!r.eql(l,r.ONE))throw Error(`invZ was invalid`);return{x:s,y:c}}),ee=fi(e=>{if(e.is0()){if(t.allowInfinityPoint&&!r.is0(e.Y))return;throw Error(`bad point: ZERO`)}let{x:n,y:i}=e.toAffine();if(!r.isValid(n)||!r.isValid(i))throw Error(`bad point: x or y not field elements`);if(!m(n,i))throw Error(`bad point: equation left != right`);if(!e.isTorsionFree())throw Error(`bad point: not in prime-order subgroup`);return!0});function x(e,t,n,i,a){return n=new C(r.mul(n.X,e),n.Y,n.Z),t=ma(i,t),n=ma(a,n),t.add(n)}class C{static BASE=new C(a.Gx,a.Gy,r.ONE);static ZERO=new C(r.ZERO,r.ONE,r.ZERO);static Fp=r;static Fn=i;X;Y;Z;constructor(e,t,n){this.X=_(`x`,e),this.Y=_(`y`,t,!0),this.Z=_(`z`,n),Object.freeze(this)}static CURVE(){return a}static fromAffine(e){let{x:t,y:n}=e||{};if(!e||!r.isValid(t)||!r.isValid(n))throw Error(`invalid affine point`);if(e instanceof C)throw Error(`projective point not allowed`);return r.is0(t)&&r.is0(n)?C.ZERO:new C(t,n,r.ONE)}static fromBytes(e){let t=C.fromAffine(f(S(e,void 0,`point`)));return t.assertValidity(),t}static fromHex(e){return C.fromBytes(k(e))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(e=8,t=!0){return T.createCache(this,e),t||this.multiply(po),this}assertValidity(){ee(this)}hasEvenY(){let{y:e}=this.toAffine();if(!r.isOdd)throw Error(`Field doesn't support isOdd`);return!r.isOdd(e)}equals(e){v(e);let{X:t,Y:n,Z:i}=this,{X:a,Y:o,Z:s}=e,c=r.eql(r.mul(t,s),r.mul(a,i)),l=r.eql(r.mul(n,s),r.mul(o,i));return c&&l}negate(){return new C(this.X,r.neg(this.Y),this.Z)}double(){let{a:e,b:t}=a,n=r.mul(t,po),{X:i,Y:o,Z:s}=this,c=r.ZERO,l=r.ZERO,u=r.ZERO,d=r.mul(i,i),f=r.mul(o,o),p=r.mul(s,s),m=r.mul(i,o);return m=r.add(m,m),u=r.mul(i,s),u=r.add(u,u),c=r.mul(e,u),l=r.mul(n,p),l=r.add(c,l),c=r.sub(f,l),l=r.add(f,l),l=r.mul(c,l),c=r.mul(m,c),u=r.mul(n,u),p=r.mul(e,p),m=r.sub(d,p),m=r.mul(e,m),m=r.add(m,u),u=r.add(d,d),d=r.add(u,d),d=r.add(d,p),d=r.mul(d,m),l=r.add(l,d),p=r.mul(o,s),p=r.add(p,p),d=r.mul(p,m),c=r.sub(c,d),u=r.mul(p,f),u=r.add(u,u),u=r.add(u,u),new C(c,l,u)}add(e){v(e);let{X:t,Y:n,Z:i}=this,{X:o,Y:s,Z:c}=e,l=r.ZERO,u=r.ZERO,d=r.ZERO,f=a.a,p=r.mul(a.b,po),m=r.mul(t,o),h=r.mul(n,s),g=r.mul(i,c),_=r.add(t,n),y=r.add(o,s);_=r.mul(_,y),y=r.add(m,h),_=r.sub(_,y),y=r.add(t,i);let b=r.add(o,c);return y=r.mul(y,b),b=r.add(m,g),y=r.sub(y,b),b=r.add(n,i),l=r.add(s,c),b=r.mul(b,l),l=r.add(h,g),b=r.sub(b,l),d=r.mul(f,y),l=r.mul(p,g),d=r.add(l,d),l=r.sub(h,d),d=r.add(h,d),u=r.mul(l,d),h=r.add(m,m),h=r.add(h,m),g=r.mul(f,g),y=r.mul(p,y),h=r.add(h,g),g=r.sub(m,g),g=r.mul(f,g),y=r.add(y,g),m=r.mul(h,y),u=r.add(u,m),m=r.mul(b,y),l=r.mul(_,l),l=r.sub(l,m),m=r.mul(_,h),d=r.mul(b,d),d=r.add(d,m),new C(l,u,d)}subtract(e){return this.add(e.negate())}is0(){return this.equals(C.ZERO)}multiply(e){let{endo:n}=t;if(!i.isValidNot0(e))throw Error(`invalid scalar: out of range`);let r,a,o=e=>T.cached(this,e,e=>ha(C,e));if(n){let{k1neg:t,k1:i,k2neg:s,k2:c}=y(e),{p:l,f:u}=o(i),{p:d,f}=o(c);a=u.add(f),r=x(n.beta,l,d,t,s)}else{let{p:t,f:n}=o(e);r=t,a=n}return ha(C,[r,a])[0]}multiplyUnsafe(e){let{endo:n}=t,r=this;if(!i.isValid(e))throw Error(`invalid scalar: out of range`);if(e===lo||r.is0())return C.ZERO;if(e===uo)return r;if(T.hasCache(this))return this.multiply(e);if(n){let{k1neg:t,k1:i,k2neg:a,k2:o}=y(e),{p1:s,p2:c}=function(e,t,n,r){let i=t,a=e.ZERO,o=e.ZERO;for(;n>V||r>V;)n&H&&(a=a.add(i)),r&H&&(o=o.add(i)),i=i.double(),n>>=H,r>>=H;return{p1:a,p2:o}}(C,r,i,o);return x(n.beta,s,c,t,a)}return T.unsafe(r,e)}toAffine(e){return b(this,e)}isTorsionFree(){let{isTorsionFree:e}=t;return o===uo?!0:e?e(C,this):T.unsafe(this,s).is0()}clearCofactor(){let{clearCofactor:e}=t;return o===uo?this:e?e(C,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(e=!0){return ri(e,`isCompressed`),this.assertValidity(),d(C,this,e)}toHex(e=!0){return D(this.toBytes(e))}toString(){return`<Point ${this.is0()?`ZERO`:this.toHex()}>`}}let w=i.BITS,T=new ao(C,t.endo?Math.ceil(w/2):w);return C.BASE.precompute(8),C}(ho,{Fp:ts,endo:go}),rs={};function is(e,...t){let n=rs[e];if(n===void 0){let t=ei(function(e){return Uint8Array.from(e,(t,n)=>{let r=t.charCodeAt(0);if(t.length!==1||r>127)throw Error(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);return r})}(e));n=ie(t,t),rs[e]=n}return ei(ie(n,...t))}var as=e=>e.toBytes(!0).slice(1),os=e=>e%es===_o;function ss(e){let{Fn:t,BASE:n}=ns,r=t.fromBytes(e),i=n.multiply(r);return{scalar:os(i.y)?r:t.neg(r),bytes:as(i)}}function cs(e){let t=ts;if(!t.isValidNot0(e))throw Error(`invalid x: Fail if x ≥ p`);let n=t.create(e*e),r=t.create(n*e+BigInt(7)),i=t.sqrt(r);os(i)||(i=t.neg(i));let a=ns.fromAffine({x:e,y:i});return a.assertValidity(),a}var ls=ai;function us(...e){return ns.Fn.create(ls(is(`BIP0340/challenge`,...e)))}function ds(e){return ss(e).bytes}function fs(e,t,n=ae(32)){let{Fn:r}=ns,i=S(e,void 0,`message`),{bytes:a,scalar:o}=ss(t),s=S(n,32,`auxRand`),{bytes:c,scalar:l}=ss(is(`BIP0340/nonce`,r.toBytes(o^ls(is(`BIP0340/aux`,s))),a,i)),u=us(c,a,i),d=new Uint8Array(64);if(d.set(c,0),d.set(r.toBytes(r.create(l+u*o)),32),!ps(d,i,a))throw Error(`sign: Invalid signature produced`);return d}function ps(e,t,n){let{Fp:r,Fn:i,BASE:a}=ns,o=S(e,64,`signature`),s=S(t,void 0,`message`),c=S(n,32,`publicKey`);try{let e=cs(ls(c)),t=ls(o.subarray(0,32));if(!r.isValidNot0(t))return!1;let n=ls(o.subarray(32,64));if(!i.isValidNot0(n))return!1;let l=us(i.toBytes(t),as(e),s),u=a.multiplyUnsafe(n).add(e.multiplyUnsafe(i.neg(l))),{x:d,y:f}=u.toAffine();return!(u.is0()||!os(f)||d!==t)}catch{return!1}}var U=(()=>{let e=(e=ae(48))=>pa(e,ho.n);return{keygen:function(e,t){return function(n){let r=e(n);return{secretKey:r,publicKey:t(r)}}}(e,ds),getPublicKey:ds,sign:fs,verify:ps,Point:ns,utils:{randomSecretKey:e,taggedHash:is,lift_x:cs,pointToBytes:as},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();new TextDecoder(`utf-8`);var ms=new TextEncoder,hs=Symbol(`verified`),gs=e=>e instanceof Object;function _s(e){return D(ei(ms.encode(function(e){if(!function(e){if(!gs(e)||typeof e.kind!=`number`||typeof e.content!=`string`||typeof e.created_at!=`number`||typeof e.pubkey!=`string`||!function(e){if(e.length!==64)return!1;for(let t=0;t<64;t++){let n=e.charCodeAt(t);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}(e.pubkey)||!Array.isArray(e.tags))return!1;for(let t=0;t<e.tags.length;t++){let n=e.tags[t];if(!Array.isArray(n))return!1;for(let e=0;e<n.length;e++)if(typeof n[e]!=`string`)return!1}return!0}(e))throw Error(`can't serialize event with wrong or missing properties`);return JSON.stringify([0,e.pubkey,e.created_at,e.kind,e.tags,e.content])}(e))))}var ec=new class{generateSecretKey(){return U.utils.randomSecretKey()}getPublicKey(e){return D(U.getPublicKey(e))}finalizeEvent(e,t){return e.pubkey=D(U.getPublicKey(t)),e.id=_s(e),e.sig=D(U.sign(k(_s(e)),t)),e[hs]=!0,e}verifyEvent(e){if(typeof e[hs]==`boolean`)return e[hs];try{let t=_s(e);if(t!==e.id)return e[hs]=!1,!1;let n=U.verify(k(e.sig),k(t),k(e.pubkey));return e[hs]=n,n}catch{return e[hs]=!1,!1}}},tc=ec.generateSecretKey;ec.getPublicKey;var nc=ec.finalizeEvent,rc=ec.verifyEvent,ic={en:{titleTo:e=>`To ${e}`,close:`Close`,back:`Back`,zap:`Send a Zap`,zapShort:`Zap`,zapAmount:e=>`Send ${e} ${l(e)}`,received:`Received Zaps`,seeReceived:`See received Zaps`,openList:`Open the list of Zaps`,loading:`Loading...`,empty:[`No Zaps yet!`,`Send the first Zap!`],more:`Show more`,showing:e=>`Showing ${e} Zaps`,noneVerified:`No Zaps could be verified yet.`,openUnverified:`See the unverified Zaps`,unreachable:`Couldn't reach the relays.`,retry:`Try again`,anonymousSender:`anonymous`,nameless:`nameless`,unverified:`unverified`,unverifiedHint:`This can't be shown to have reached the recipient. It may be for somebody else, from an unfamiliar wallet, or fake.`,openPost:`Open the zapped post`,sendTo:`To`,you:`You`,preview:`This is how it will look`,extensionAccount:`Extension account`,showName:`Show my name`,logIn:`Log in to show my name`,change:`Change`,changeAccount:`Change the account`,amount:`Amount in sats`,pickAmount:`Pick an amount`,comment:`Comment (optional)`,anonymous:`Zap anonymously`,publicNamed:`Anyone will be able to see your name, the amount and your comment.`,publicAnonymous:`Your name won't be shown. Anyone will be able to see the amount and your comment.`,approveInApp:`Approve it in your signer app`,approveInNosskey:`Approve it in Nosskey`,split:e=>`This post asks to split Zaps between ${e} people. This Zap will go to the author alone.`,doubts:{contact:`The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.`,otherAdmin:`This Zap goes to somebody other than the administrator that the relay names. Check who it is first.`,unknownAdmin:`It couldn't be checked whether this account runs the relay. Check who it is first.`},checkingRecipient:`Checking the recipient...`,confirmContact:`Zap this account`,gettingInvoice:`Getting an invoice...`,wholeSats:`Enter a whole number of sats.`,range:(e,t)=>`The recipient's wallet accepts ${e} to ${t} sats.`,payment:`Payment`,payTo:e=>`to ${e}`,waiting:`Waiting for the payment... If you have paid already, you can close this. Don't pay again.`,copy:`Copy invoice`,copied:`Copied!`,copyFailed:`Couldn't copy`,browserWallet:`Pay with the browser wallet`,browserWalletFailed:`The browser wallet didn't pay. You can pay with the QR code instead.`,wallet:`Lightning wallet`,defaultWallet:`Default wallet`,otherWallet:`Another wallet`,openWallet:`Open wallet`,sent:`Payment sent. Waiting for the Zap to arrive...`,arrived:`Your Zap has arrived`,errors:{noPost:`Couldn't find the post to zap on the relays.`,noRecipient:`This page doesn't say who receives its Zaps, so there is nobody to zap.`,relayUnreachable:`Couldn't read the relay's information, so there is nobody to zap.`,noRelayContact:`The relay doesn't say whose it is, so there is nobody to zap.`,noProfile:`Couldn't find the recipient's profile on the relays.`,noAddress:`The recipient has no Lightning address, so they can't receive Zaps.`,walletUnreachable:`Couldn't reach the recipient's Lightning wallet.`,zapsUnsupported:`The recipient's wallet doesn't support Zaps.`,walletInvalid:`The recipient's wallet sent an invalid answer.`,walletRefused:`The recipient's wallet refused the request.`,wrongAmount:`The recipient's wallet sent an invoice for a different amount, so it isn't shown.`,notAZap:`The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.`,notSigned:`The Zap wasn't signed. Try again, or send it anonymously.`,badSignature:`The signature that came back is invalid.`},unknownError:`Something went wrong. Please try again.`},ja:{titleTo:e=>`${e} へのZap`,close:`閉じる`,back:`戻る`,zap:`Zapを送る`,zapShort:`Zap`,zapAmount:e=>`${e} ${l(e)}を送る`,received:`届いたZap`,seeReceived:`届いたZapを見る`,openList:`Zapの一覧を開く`,loading:`読み込み中...`,empty:[`まだZapがありません`,`最初のZapを送ろう！`],more:`もっと見る`,showing:e=>`${e}件のZapを表示しています`,noneVerified:`確認できたZapはまだありません。`,openUnverified:`未確認のZapを見る`,unreachable:`リレーにつながりませんでした。`,retry:`もう一度試す`,anonymousSender:`匿名`,nameless:`名前なし`,unverified:`未確認`,unverifiedHint:`受取人に届いたと確認できません。別の人に届いたものや、知らないウォレットのもの、偽のZapの可能性があります。`,openPost:`Zapされた投稿を開く`,sendTo:`送り先`,you:`あなた`,preview:`こう表示されます`,extensionAccount:`拡張機能のアカウント`,showName:`名前を表示`,logIn:`ログインして名前を出す`,change:`変更`,changeAccount:`アカウントを変更`,amount:`金額（sats）`,pickAmount:`金額を選ぶ`,comment:`コメント（任意）`,anonymous:`匿名で送る`,publicNamed:`あなたの名前、金額、コメントは誰でも見られます。`,publicAnonymous:`名前は出ません。金額とコメントは誰でも見られます。`,approveInApp:`署名アプリで許可してください`,approveInNosskey:`Nosskeyで許可してください`,split:e=>`この投稿はZapを${e}人で分ける設定ですが、このZapは投稿者だけに届きます。`,doubts:{contact:`リレーが連絡先として公開しているアカウントです。運営者の受取口とは限らないので、先に誰のアカウントかを確かめてください。`,otherAdmin:`このZapは、リレーが公開している管理者とは別の人に届きます。先に誰のアカウントかを確かめてください。`,unknownAdmin:`このアカウントがリレーの管理者かどうかを確かめられませんでした。先に誰のアカウントかを確かめてください。`},checkingRecipient:`受取人を確認中...`,confirmContact:`このアカウントに送る`,gettingInvoice:`インボイスを取得中...`,wholeSats:`satsを整数で入力してください。`,range:(e,t)=>`受取人のウォレットが受け取れるのは${e}〜${t} satsです。`,payment:`支払い`,payTo:e=>`宛先: ${e}`,waiting:`支払いを待っています... 支払い済みなら閉じてかまいません。もう一度払う必要はありません。`,copy:`インボイスをコピー`,copied:`コピーしました`,copyFailed:`コピーできませんでした`,browserWallet:`ブラウザのウォレットで払う`,browserWalletFailed:`ブラウザのウォレットでは支払われませんでした。QRコードでも支払えます。`,wallet:`ライトニングウォレット`,defaultWallet:`標準のウォレット`,otherWallet:`ほかのウォレットを選ぶ`,openWallet:`ウォレットを開く`,sent:`支払いました。Zapが届くのを待っています...`,arrived:`Zapが届きました`,errors:{noPost:`Zapする投稿がリレーに見つかりませんでした。`,noRecipient:`このページにはZapの受取人が設定されていないため、送り先がありません。`,relayUnreachable:`リレーの情報を読めないため、Zapの送り先が分かりません。`,noRelayContact:`リレーが管理者のアカウントを公開していないため、Zapの送り先がありません。`,noProfile:`受取人のプロフィールがリレーに見つかりませんでした。`,noAddress:`受取人がライトニングアドレスを設定していないため、Zapを送れません。`,walletUnreachable:`受取人のウォレットにつながりませんでした。`,zapsUnsupported:`受取人のウォレットはZapに対応していません。`,walletInvalid:`受取人のウォレットから正しい応答がありませんでした。`,walletRefused:`受取人のウォレットに断られました。`,wrongAmount:`受取人のウォレットから違う金額のインボイスが届いたため、表示しません。`,notAZap:`受取人のウォレットがZapではない通常のインボイスを返したため、表示しません。`,notSigned:`署名されませんでした。もう一度試すか、匿名で送ってください。`,badSignature:`正しい署名が返りませんでした。`},unknownError:`うまくいきませんでした。もう一度試してください。`}};function ac(e){let t=e?[e]:navigator.languages;for(let e of t){let t=e.toLowerCase().split(`-`)[0];if(t===`ja`||t===`en`)return t}return`en`}var oc=e=>ic[e];function sc(e,t){if(e.length<=t)return e;let n=[...e];return n.length>t?`${n.slice(0,t-1).join(``)}…`:e}var cc=(e,t,n)=>e.length>t?`${e.slice(0,t-n-1)}…${e.slice(-n)}`:e;function lc(e,t){if(!(e instanceof W))return t.unknownError;let n=t.errors[e.code];return e.detail?`${n} (${e.detail})`:n}var uc=`be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479`,dc=new Set([uc,`79f00d3f5a19ec806189fcab03c1be4ff81d18ee4f653c88fac41fe03570f432`,`f81611363554b64306467234d7396ec88455707633f54738f6c4683535098cd3`,`f819a63879ab06d51eafe069a0417f49ef58b374254011ad7b5cadc1159fa63d`,`8fe53b37518e3dbe9bab26d912292001d8b882de9456b7b08b615f912dc8bf4a`,`8b7cd4981e30ed2dd6b5ef1f816763453b282b3e44f41ef2a3da77ff5ef8d141`,`abd32a8bc530142cc04a23f9c07239dbbc6664f4f7eeceb8092c0e3530f94e9d`,`beeb48407a6f087ea8f76dc384a5d88c67ced9bd9fb0cdba90930210df3d92e7`,`00e43ba66facdb5bd6abe821b049af419f7762090a6c575fa3ef3513da5850ee`,`8576fd19bfe693cba6f0aee33b8427334306846ec61b65e2d617209e1c021046`,`6538925ebfb661f418d8c7d074bee2e8afd778701dd89070c2da936d571e55c3`]),W=class extends Error{code;detail;constructor(e,t){super(t?`${e}: ${t}`:e),this.code=e,this.detail=t}},fc=/^[0-9a-f]{64}$/i,pc=/^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i,mc=/(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i,hc=new Set;function gc(e){if(hc.has(e.callback)||e.nostrPubkey.toLowerCase()===uc)return!0;try{return mc.test(new URL(e.callback).hostname)}catch{return!1}}function _c(e){hc.add(e.callback)}var el=90,tl=50,nl=e=>cc(e,el,tl);function rl(e){let t=e.lud16?.match(pc);if(t){let[e,n,r]=t;return{url:`https://${r}/.well-known/lnurlp/${encodeURIComponent(n.toLowerCase())}`,label:nl(e)}}if(e.lud06)try{let{prefix:t,words:n}=A.decode(e.lud06.toLowerCase(),2e3),r=new URL(new TextDecoder().decode(A.fromWords(n)));if(t===`lnurl`&&r.protocol===`https:`)return{url:r.href,label:nl(r.host)}}catch{}}var il=e=>A.encode(`lnurl`,A.toWords(new TextEncoder().encode(e)),2e3),al=3e5,ol=new Map,sl=new Map;function cl(e,t={}){let{force:n=!1,cache:r}=t;if(!n){let t=ol.get(e.url);if(t&&t.expiresAt>Date.now())return t.provider;let n=r?.getProvider(e.url,216e5);if(n){let t=Promise.resolve(n),r=Date.now()+al;return ol.set(e.url,{provider:t,expiresAt:r}),sl.set(e.url,{provider:n,expiresAt:r}),t}}let i=ll(e),a=Date.now()+al;return ol.set(e.url,{provider:i,expiresAt:a}),i.then(t=>{sl.set(e.url,{provider:t,expiresAt:Date.now()+al}),r?.setProvider(e.url,t)},()=>{ol.get(e.url)?.provider===i&&ol.delete(e.url)}),i}async function ll(e){let{callback:t,allowsNostr:n,nostrPubkey:r,minSendable:i,maxSendable:a,commentAllowed:o,metadata:s}=await ml(e.url);if(n!==!0||typeof r!=`string`||!fc.test(r))throw new W(`zapsUnsupported`);if(typeof t!=`string`||!function(e){try{return new URL(e).protocol===`https:`}catch{return!1}}(t))throw new W(`walletInvalid`);return{label:e.label,lnurl:il(e.url),callback:t,nostrPubkey:r.toLowerCase(),minMsats:Number(i)||1e3,maxMsats:Number(a)||1/0,commentAllowed:Number(o)||0,metadataHash:typeof s==`string`?await pl(s):void 0}}async function ul(e,t,n){let r=new URL(e.callback);r.searchParams.set(`amount`,String(n)),r.searchParams.set(`nostr`,JSON.stringify(t)),r.searchParams.set(`lnurl`,e.lnurl);let i=t.content;i&&i.length<=e.commentAllowed&&r.searchParams.set(`comment`,i);let{pr:a}=await ml(r.href);if(typeof a!=`string`)throw new W(`walletInvalid`);if(fl(a)!==n)throw new W(`wrongAmount`);if(e.metadataHash&&function(e){let t=e.toLowerCase();if(!t.includes(`1`))return;let n=A.decodeUnsafe(t,!1);if(!n||!/^ln(?:bc|tb|bcrt)/.test(n.prefix))return;let{words:r}=n,i=r.length-104;for(let e=7;e+3<=i;){let t=r[e],n=r[e+1]<<5|r[e+2],a=e+3;if((e=a+n)>i)return;if(t===23&&n===52){let t=A.fromWordsUnsafe(r.slice(a,e));return t?.length===32?lt.encode(t):void 0}}}(a)===e.metadataHash)throw new W(`notAZap`);return a}var dl=21e17;function fl(e){let t=function(e){let t=e.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);if(!t)return;let n=BigInt(t[1]);switch(t[2].toLowerCase()){case`m`:return Number(n*100000000n);case`u`:return Number(n*100000n);case`n`:return Number(n*100n);case`p`:return n%10n==0n?Number(n/10n):void 0;default:return Number(n*100000000000n)}}(e);return t!==void 0&&t<=dl?t:void 0}async function pl(e){let t=globalThis.crypto?.subtle;if(t)try{let n=await t.digest(`SHA-256`,new TextEncoder().encode(e));return lt.encode(new Uint8Array(n))}catch{}}async function ml(e){let t;try{t=await(await fetch(e,{signal:AbortSignal.timeout(15e3),credentials:`omit`})).json()}catch{throw new W(`walletUnreachable`)}if(!t||typeof t!=`object`)throw new W(`walletInvalid`);let n=t;if(n.status===`ERROR`)throw new W(`walletRefused`,typeof n.reason==`string`?n.reason.slice(0,200):void 0);return n}var G=(e,t)=>e.tags.find(e=>e[0]===t)?.[1],hl=86400,gl=({signer:e,recipient:t},n)=>t===n.pubkey&&(e===n.signer||dc.has(e));function _l(e){let{target:t,recipient:n,address:r=t.address,kind:i,msats:a,comment:o,relays:s,lnurl:c}=e,l=[[`relays`,...s],[`amount`,String(a)],[`lnurl`,c],[`p`,n]];return t.eventId&&l.push([`e`,t.eventId]),r&&l.push([`a`,r]),i!==void 0&&l.push([`k`,String(i)]),{kind:9734,created_at:Math.floor(Date.now()/1e3),content:o,tags:l}}function eu(e){return nc({...e,tags:[...e.tags,[`anon`]]},tc())}async function tu(e,t,n){let r;try{r=await(t?t.signEvent(e,n):window.nostr?.signEvent(e))}catch{}if(!r||typeof r!=`object`)throw new W(`notSigned`);let{id:i,pubkey:a,created_at:o,kind:s,tags:c,content:l,sig:u}=r,d={id:i,pubkey:a,created_at:o,kind:s,tags:c,content:l,sig:u},f=!1;try{f=s===e.kind&&l===e.content&&JSON.stringify(c)===JSON.stringify(e.tags)&&rc(d)}catch{}if(!f)throw new W(`badSignature`);if(t?.pubkey&&a!==t.pubkey)throw new W(`notSigned`);return d}var nu=600,ru=class{#e;#t;#n;#r;#i;#a;#o=new Set;#s=[];#c=new AbortController;#l=Math.floor(Date.now()/1e3);#u=1/0;#d=!1;#f;#p=!1;#m;constructor(e,t,n,r,i){if(this.#e=e,this.#t=t.then(e=>this.#n=e),this.#t.catch(()=>{}),this.#a=r,i){let e=[...i.receipts].sort((e,t)=>t.createdAt-e.createdAt);for(let t of e){if(this.#o.has(t.id))continue;let e=`${t.signer} ${t.invoice}`;this.#o.add(t.id),this.#o.add(e),this.#s.push(t)}let t=new Set(i.relays);this.#i={relays:t,until:i.until,isDone:i.isDone,readAt:i.cachedAt};let r=n.filter(e=>t.has(e)),a=n.filter(e=>!t.has(e));this.#r=[],r.length>0&&this.#r.push(this.#h(this.#i,r)),a.length>0||this.#r.length===0?this.#r.push({relays:a.length>0?a:n,hasAnswered:!1,isDone:!1}):this.#u=i.isDone?-1/0:i.until??1/0}else this.#r=[{relays:n,hasAnswered:!1,isDone:!1}]}#h({until:e,isDone:t,readAt:n},r){return{relays:r,until:e,isDone:t,readAt:n,complete:r,hasAnswered:!0}}get#g(){return this.#r.flatMap(({relays:e})=>e)}addRelays(e){let t=this.#g,n=e.filter(e=>!t.includes(e));if(n.length===0||this.#c.signal.aborted)return!1;let r=this.#i,i=r?n.filter(e=>r.relays.has(e)):[],a=r?n.filter(e=>!r.relays.has(e)):n;if(i.length>0&&r&&this.#r.push(this.#h(r,i)),a.length>0){let e={relays:a,hasAnswered:!1,isDone:!1};this.#r.push(e),this.#d&&this.#n&&this.#_(e,this.#n)}return this.#f&&this.listen(),a.length>0||i.length>0&&!r.isDone}snapshot(){let e=this.#r.filter(({hasAnswered:e})=>e);if(e.length===0)return;let t=[...this.#s].sort((e,t)=>t.createdAt-e.createdAt),n=[...new Set(e.flatMap(({complete:e=[]})=>e))],r={relays:n,isPartial:this.#g.some(e=>!n.includes(e)),cachedAt:Math.min(...e.map(({readAt:e=0})=>e))};if(t.length>20){let e=t.slice(0,20),n=this.#r.filter(({hasAnswered:e,isDone:t})=>e&&!t),i=Math.max(e[19].createdAt,...n.map(({until:e=1/0})=>e));return{receipts:e,isDone:!1,...Number.isFinite(i)?{until:i}:{},...r}}let i=this.#r.every(e=>e.isDone),a=i||!Number.isFinite(this.#u)?void 0:this.#u;return{receipts:t,isDone:i,...a===void 0?{}:{until:a},...r}}async loadMore(){this.#d=!0;let e=await this.#t,t=({until:e=1/0})=>e;for(;;){let n=this.#r.filter(({isDone:e})=>!e);if(n.length===0)return`end`;let r=Math.max(...n.map(t));if(r<this.#u)return this.#u=r,`more`;let i=n.filter(e=>t(e)===r),a=t=>Promise.all(t.map(t=>t.loading??this.#_(t,e))),o=await a(i);if(this.#c.signal.aborted)return`end`;let s=i.filter((e,t)=>!o[t]);if(s.length>0&&s.length===i.length){let e=await a(n.filter(e=>!i.includes(e))),t=s.some(({hasAnswered:e})=>e),r=this.#r.some(({hasAnswered:e})=>e);if(this.#c.signal.aborted)return`end`;if(!e.some(Boolean)&&(t||!r))return`unreachable`}for(let e of s)e.isDone=!0,e.complete=[]}}#_(e,t){return e.loading=this.#v(e,t).finally(()=>e.loading=void 0),e.loading}async#v(e,{receiptFilter:t}){let{relays:n,until:r}=e,i=new Map,a=!1,o=Date.now(),s=[],c=!1,l,u=()=>{},d=new Promise(e=>u=()=>e(!0)),f=()=>{c&&i.size>=20&&u()},p=this.#e.collect(n,{...t,limit:20,until:r},e=>{i.set(e.id,e.created_at),a=this.#b(e)||a,f()},{timeoutMs:8e3,signal:this.#c.signal,onAnswer:e=>{s.push(e),l??=setTimeout(()=>{c=!0,f()},2e3)}}),m=await Promise.race([p,d]);if(clearTimeout(l),!m)return!1;if(e.hasAnswered=!0,e.readAt??=o,e.complete=e.complete?.filter(e=>s.includes(e))??[...s],i.size<20)return e.isDone=!0,!0;let h=[...i.values()].sort((e,t)=>t-e)[19];return e.until=a||h!==r?h:h-1,!0}#y(e){return this.#m?{kinds:[9735],"#p":[this.#m]}:e.receiptFilter}get isListening(){return this.#p}listen({reconnect:e=!1,since:t}={}){if(this.#c.signal.aborted)return;if(this.#p=!0,!this.#n){this.#t.then(()=>{this.#p&&this.listen({reconnect:e,since:t})}).catch(()=>{});return}this.#f?.(),e&&!this.#r.some(({loading:e})=>e)&&this.#e.disconnect(this.#g);let n=this.#y(this.#n);this.#f=this.#e.subscribe(this.#g,{...n,since:t??this.#l-nu},e=>this.#b(e))}expectFrom(e){if(e===this.#m)return;let t=this.#n,n=t&&this.#y(t);this.#m=e,!(this.#f&&function(e,t){let n=e=>JSON.stringify(Object.entries(e).sort().map(([e,t])=>[e,Array.isArray(t)?[...t].sort():t]));return n(e)===n(t)}(n,this.#y(t)))&&this.listen()}stopListening(){this.#m=void 0,this.#p=!1,this.#f?.(),this.#f=void 0}close(){this.#c.abort(),this.stopListening()}#b(e){if(!this.#n||this.#c.signal.aborted||this.#o.has(e.id))return!1;this.#o.add(e.id);let t=function(e,t){if(e.kind!==9735||e.created_at>Date.now()/1e3+hl)return;let n=G(e,`bolt11`),r=G(e,`description`);if(!n||!r)return;let i=function(e){let t=e.replace(/[\u0000-\u001f]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,`0`)}`);for(let n of new Set([e,t]))try{let e=JSON.parse(n),t=typeof e==`string`?JSON.parse(e):e;if(t.kind===9734&&rc(t))return t}catch{}}(r);if(!i)return;let a=fl(n),o=G(i,`amount`);if(!a||o!==void 0&&Number(o)!==a)return;let s=G(i,`e`),c=G(i,`a`),l=c!==void 0&&(c===t.address||c===t.strictAddress);if(t.type===`profile`&&t.address===void 0&&G(i,`p`)===t.pubkey||t.type===`event`&&s===t.eventId||l)return{id:e.id,createdAt:e.created_at,signer:e.pubkey,recipient:G(i,`p`),sender:i.tags.some(e=>e[0]===`anon`)?void 0:i.pubkey,comment:i.content.trim(),msats:a,invoice:n.toLowerCase(),zappedEventId:s,zappedAddress:c}}(e,this.#n);if(!t)return!0;let n=`${t.signer} ${t.invoice}`;return this.#o.has(n)||(this.#s.push(t),this.#a(t)),this.#o.add(n),!0}};async function iu(e,t,n,r){return n.length===0||!await function(e,t,n,r){if(r.aborted)return Promise.resolve(!1);let i={kinds:[9735],"#p":[t],limit:1},a=new AbortController,o=()=>a.abort();return r.addEventListener(`abort`,o),new Promise(t=>{let s=n.map(async n=>{!await e.collect([n],i,()=>{},{timeoutMs:3e3,signal:a.signal})||a.signal.aborted||(t(!0),o())});Promise.all(s).then(()=>{r.removeEventListener(`abort`,o),t(!1)})})}(e,t,n,r)?sn:[...new Set([...n,...sn])]}var au=class{#e;#t;#n;#r;#i;#a=!1;constructor(e,t,n){this.#e=e,this.#t=n,this.#i=Promise.resolve(t),n.addEventListener(`abort`,()=>this.#r?.abort.abort())}setInbox(e,t){this.#n={recipient:e,relays:t},this.#o()}prepare(){this.#a=!0,this.#o()}reset(){this.#r?.abort.abort(),this.#r=void 0}async relays(){let e,t;do e=this.#i,t=await e;while(e!==this.#i);return t}#o(){if(!this.#a||!this.#n||this.#t.aborted)return;let{recipient:e,relays:t}=this.#n,n=[e,...t].join(` `);if(this.#r?.key===n)return;this.#r?.abort.abort();let r=new AbortController;this.#r={key:n,abort:r},this.#i=iu(this.#e,e,t,r.signal)}};typeof document>`u`||document.currentScript?.src;var ou=0;async function su(){try{return await ge(()=>import(`./login-bridge-DYwYwv9g.js`),[])}catch(e){throw ou++,e}}new TextDecoder(`utf-8`);var cu=new TextEncoder;function lu(e){try{e.indexOf(`://`)===-1&&(e=`wss://`+e);let t=new URL(e);return t.protocol===`http:`?t.protocol=`ws:`:t.protocol===`https:`&&(t.protocol=`wss:`),t.pathname=t.pathname.replace(/\/+/g,`/`),t.pathname.endsWith(`/`)&&(t.pathname=t.pathname.slice(0,-1)),(t.port===`80`&&t.protocol===`ws:`||t.port===`443`&&t.protocol===`wss:`)&&(t.port=``),t.searchParams.sort(),t.hash=``,t.toString()}catch{throw Error(`Invalid URL: ${e}`)}}var uu=Symbol(`verified`),du=e=>e instanceof Object;function fu(e){return D(ei(cu.encode(function(e){if(!function(e){if(!du(e)||typeof e.kind!=`number`||typeof e.content!=`string`||typeof e.created_at!=`number`||typeof e.pubkey!=`string`||!function(e){if(e.length!==64)return!1;for(let t=0;t<64;t++){let n=e.charCodeAt(t);if(isNaN(n)||n<48||n>102||n>57&&n<97)return!1}return!0}(e.pubkey)||!Array.isArray(e.tags))return!1;for(let t=0;t<e.tags.length;t++){let n=e.tags[t];if(!Array.isArray(n))return!1;for(let e=0;e<n.length;e++)if(typeof n[e]!=`string`)return!1}return!0}(e))throw Error(`can't serialize event with wrong or missing properties`);return JSON.stringify([0,e.pubkey,e.created_at,e.kind,e.tags,e.content])}(e))))}var pu=new class{generateSecretKey(){return U.utils.randomSecretKey()}getPublicKey(e){return D(U.getPublicKey(e))}finalizeEvent(e,t){return e.pubkey=D(U.getPublicKey(t)),e.id=fu(e),e.sig=D(U.sign(k(fu(e)),t)),e[uu]=!0,e}verifyEvent(e){if(typeof e[uu]==`boolean`)return e[uu];try{let t=fu(e);if(t!==e.id)return e[uu]=!1,!1;let n=U.verify(k(e.sig),k(t),k(e.pubkey));return e[uu]=n,n}catch{return e[uu]=!1,!1}}};pu.generateSecretKey,pu.getPublicKey,pu.finalizeEvent;var mu=pu.verifyEvent,hu=22242;function gu(e,t){if(e.ids&&e.ids.indexOf(t.id)===-1||e.kinds&&e.kinds.indexOf(t.kind)===-1||e.authors&&e.authors.indexOf(t.pubkey)===-1)return!1;for(let n in e)if(n[0]===`#`){let r=e[`#${n.slice(1)}`];if(r&&!t.tags.find(([e,t])=>e===n.slice(1)&&r.indexOf(t)!==-1))return!1}return!(e.since&&t.created_at<e.since||e.until&&t.created_at>e.until)}function _u(e,t){for(let n=0;n<e.length;n++)if(gu(e[n],t))return!0;return!1}function ed(e,t){return{kind:hu,created_at:Math.floor(Date.now()/1e3),tags:[[`relay`,e],[`challenge`,t]],content:``}}var td=class extends Error{constructor(e,t){super(`Tried to send message '${e} on a closed connection to ${t}.`),this.name=`SendingOnClosedConnection`}},nd=class{url;_connected=!1;onclose=null;onnotice=e=>console.debug(`NOTICE from ${this.url}: ${e}`);onauth;baseEoseTimeout=4400;publishTimeout=4400;pingFrequency=29e3;pingTimeout=2e4;resubscribeBackoff=[1e4,1e4,1e4,2e4,2e4,3e4,6e4];openSubs=new Map;enablePing;enableReconnect;idleTimeout=0;idleSince=Date.now();ongoingOperations=0;reconnectTimeoutHandle;pingIntervalHandle;reconnectAttempts=0;skipReconnection=!1;idleTimeoutHandle;connectionPromise;openCountRequests=new Map;openEventPublishes=new Map;ws;challenge;authPromise;serial=0;verifyEvent;_WebSocket;constructor(e,t){this.url=lu(e),this.verifyEvent=t.verifyEvent,this._WebSocket=t.websocketImplementation||WebSocket,this.enablePing=t.enablePing,this.enableReconnect=t.enableReconnect||!1,t.idleTimeout&&(this.idleTimeout=t.idleTimeout)}static async connect(e,t){let n=new nd(e,t);return await n.connect(t),n}closeAllSubscriptions(e){for(let[t,n]of this.openSubs)n.close(e);this.openSubs.clear();for(let[t,n]of this.openEventPublishes)n.reject(Error(e));this.openEventPublishes.clear();for(let[t,n]of this.openCountRequests)n.reject(Error(e));this.openCountRequests.clear()}get connected(){return this._connected}clearIdleTimeout(){this.idleTimeoutHandle&&=(clearTimeout(this.idleTimeoutHandle),void 0)}scheduleIdleClose(){this.clearIdleTimeout(),this.idleTimeout>0&&(this.idleTimeoutHandle=setTimeout(()=>{this.ongoingOperations===0&&this.idleSince&&this.close()},this.idleTimeout))}async reconnect(){let e=this.resubscribeBackoff[Math.min(this.reconnectAttempts,this.resubscribeBackoff.length-1)];this.reconnectAttempts++,this.reconnectTimeoutHandle=setTimeout(async()=>{try{await this.connect()}catch{}},e)}handleHardClose(e){this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null),this.pingIntervalHandle&&=(clearInterval(this.pingIntervalHandle),void 0),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.enableReconnect&&!this.skipReconnection?this.reconnect():(this.onclose?.(),this.closeAllSubscriptions(e))}async connect(e){let t;return this.connectionPromise||=(this.challenge=void 0,this.authPromise=void 0,this.skipReconnection=!1,new Promise((n,r)=>{e?.timeout&&(t=setTimeout(()=>{r(`connection timed out`),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose(`relay connection timed out`)},e.timeout)),e?.abort&&(e.abort.onabort=r);try{this.ws=new this._WebSocket(this.url)}catch(e){clearTimeout(t),r(e);return}this.ws.onopen=()=>{this.reconnectTimeoutHandle&&=(clearTimeout(this.reconnectTimeoutHandle),void 0),clearTimeout(t),this._connected=!0;let e=this.reconnectAttempts>0;this.reconnectAttempts=0;for(let t of this.openSubs.values()){t.eosed=!1;let n=e?t.lastEmitted:void 0,r;if(n!==void 0){r=t.filters.map(e=>e.since),t.filters=t.filters.map(e=>({...e}));let e=Math.min(Math.floor(Date.now()/1e3),n);for(let n of t.filters)n.since=e}if(t.fire(),r)for(let e=0;e<t.filters.length;e++){let n=r[e];n===void 0?delete t.filters[e].since:t.filters[e].since=n}}this.enablePing&&(this.pingIntervalHandle=setInterval(()=>this.pingpong(),this.pingFrequency)),n()},this.ws.onerror=()=>{clearTimeout(t),r(`connection failed`),this.connectionPromise=void 0,this.reconnectAttempts===0&&(this.skipReconnection=!0),this.ws?.close?.(),this.handleHardClose(`relay connection failed`)},this.ws.onclose=e=>{clearTimeout(t),r(e.message||`websocket closed`),this.handleHardClose(`relay connection closed`)},this.ws.onmessage=this._onmessage.bind(this)})),this.connectionPromise}waitForPingPong(){return new Promise(e=>{this.ws.once(`pong`,()=>e(!0)),this.ws.ping()})}waitForDummyReq(){return new Promise((e,t)=>{if(!this.connectionPromise)return t(Error(`no connection to ${this.url}, can't ping`));try{let t=this.subscribe([{ids:[`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],limit:1}],{label:`<forced-ping>`,oneose:()=>{e(!0),t.close()},onclose(){e(!0)},eoseTimeout:this.pingTimeout+1e3})}catch(e){t(e)}})}async pingpong(){this.ws?.readyState===1&&(await Promise.any([this.ws&&this.ws.ping&&this.ws.once?this.waitForPingPong():this.waitForDummyReq(),new Promise(e=>setTimeout(()=>e(!1),this.pingTimeout))])||this.ws?.readyState===this._WebSocket.OPEN&&this.ws?.close())}async send(e){if(!this.connectionPromise)throw new td(e,this.url);this.connectionPromise.then(()=>{this.ws?.send(e)})}async auth(e){let t=this.challenge;if(!t)throw Error(`can't perform auth, no challenge was received`);if(this.authPromise)return this.authPromise;let n=new Promise(async(n,r)=>{try{let i=await e(ed(this.url,t)),a=setTimeout(()=>{let e=this.openEventPublishes.get(i.id);e&&(e.reject(Error(`auth timed out`)),this.openEventPublishes.delete(i.id))},this.publishTimeout);this.openEventPublishes.set(i.id,{resolve:n,reject:r,timeout:a});try{await this.send(`["AUTH",`+JSON.stringify(i)+`]`)}catch(e){throw clearTimeout(a),this.openEventPublishes.delete(i.id),e}}catch(e){r(e)}});return n.catch(()=>{this.authPromise===n&&(this.authPromise=void 0)}),this.authPromise=n,n}async publish(e){this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++;let t=new Promise((t,n)=>{let r=setTimeout(()=>{let t=this.openEventPublishes.get(e.id);t&&(t.reject(Error(`publish timed out`)),this.openEventPublishes.delete(e.id))},this.publishTimeout);this.openEventPublishes.set(e.id,{resolve:t,reject:n,timeout:r})});try{await this.send(`["EVENT",`+JSON.stringify(e)+`]`)}catch(t){let n=this.openEventPublishes.get(e.id);n&&(n.reject(t),this.openEventPublishes.delete(e.id))}return this.ongoingOperations--,this.ongoingOperations===0&&(this.idleSince=Date.now(),this.scheduleIdleClose()),t}async count(e,t){return(await this.countWithHLL(e,t)).count}async countWithHLL(e,t){this.serial++;let n=t?.id||`count:`+this.serial,r=new Promise((e,t)=>{this.openCountRequests.set(n,{resolve:e,reject:t})});try{await this.send(`["COUNT","`+n+`",`+JSON.stringify(e).substring(1))}catch(e){let t=this.openCountRequests.get(n);t&&(t.reject(e),this.openCountRequests.delete(n))}return r}subscribe(e,t){t.label!==`<forced-ping>`&&(this.idleSince=void 0,this.clearIdleTimeout(),this.ongoingOperations++);let n=this.prepareSubscription(e,t);return n.fire(),t.abort&&(t.abort.onabort=()=>n.close(String(t.abort.reason||`<aborted>`))),n}prepareSubscription(e,t){this.serial++;let n=t.id||(t.label?t.label+`:`:`sub:`)+this.serial,r=new rd(this,n,e,t);return this.openSubs.set(n,r),r}close(){this.skipReconnection=!0,this.reconnectTimeoutHandle&&=(clearTimeout(this.reconnectTimeoutHandle),void 0),this.pingIntervalHandle&&=(clearInterval(this.pingIntervalHandle),void 0),this.closeAllSubscriptions(`relay connection closed by us`),this._connected=!1,this.connectionPromise=void 0,this.idleSince=void 0,this.clearIdleTimeout(),this.onclose?.(),this.ws&&(this.ws.onopen=null,this.ws.onerror=null,this.ws.onclose=null,this.ws.readyState!==this._WebSocket.CLOSING&&this.ws.readyState!==this._WebSocket.CLOSED&&this.ws.close())}_onmessage(e){let t=e.data;if(!t)return;let n=function(e){let t=e.slice(0,22).indexOf(`"EVENT"`);if(t===-1)return null;let n=e.slice(t+7+1).indexOf(`"`);if(n===-1)return null;let r=t+7+1+n,i=e.slice(r+1,80).indexOf(`"`);if(i===-1)return null;let a=r+1+i;return e.slice(r+1,a)}(t);if(n){let e=this.openSubs.get(n);if(!e)return;let r=function(e,t){let n=e.indexOf(`"${t}":`)+5,r=e.slice(n).indexOf(`"`)+n+1;return e.slice(r,r+64)}(t,`id`),i=e.alreadyHaveEvent?.(r);if(e.receivedEvent?.(this,r),i)return}try{let e=JSON.parse(t);switch(e[0]){case`EVENT`:{let t=this.openSubs.get(e[1]),n=e[2];_u(t.filters,n)&&this.verifyEvent(n,this.url)?((!t.lastEmitted||t.lastEmitted<n.created_at)&&(t.lastEmitted=n.created_at),t.onevent(n)):t.oninvalidevent?.(n);return}case`COUNT`:{let t=e[1],n=e[2],r=this.openCountRequests.get(t);r&&(r.resolve(n),this.openCountRequests.delete(t));return}case`EOSE`:{let t=this.openSubs.get(e[1]);if(!t)return;t.receivedEose();return}case`OK`:{let t=e[1],n=e[2],r=e[3],i=this.openEventPublishes.get(t);i&&(clearTimeout(i.timeout),n?i.resolve(r):i.reject(Error(r)),this.openEventPublishes.delete(t));return}case`CLOSED`:{let t=e[1],n=this.openSubs.get(t);if(!n){let n=this.openCountRequests.get(t);n&&(n.reject(Error(e[2])),this.openCountRequests.delete(t));return}n.closed=!0,n.close(e[2]);return}case`NOTICE`:this.onnotice(e[1]);return;case`AUTH`:this.challenge=e[1],this.onauth&&this.auth(this.onauth).catch(e=>{e instanceof td||console.warn(`automatic auth failed:`,e)});return;default:this.openSubs.get(e[1])?.oncustom?.(e)}}catch(e){try{let[n,r,i]=JSON.parse(t);console.warn(`[nostr] relay ${this.url} error processing message:`,e,i)}catch{console.warn(`[nostr] relay ${this.url} error processing message:`,e)}}}},rd=class{relay;id;lastEmitted;closed=!1;eosed=!1;filters;alreadyHaveEvent;receivedEvent;onevent;oninvalidevent;oneose;onclose;oncustom;eoseTimeout;eoseTimeoutHandle;constructor(e,t,n,r){if(n.length===0)throw Error(`subscription can't be created with zero filters`);this.relay=e,this.filters=n,this.id=t,this.alreadyHaveEvent=r.alreadyHaveEvent,this.receivedEvent=r.receivedEvent,this.eoseTimeout=r.eoseTimeout||e.baseEoseTimeout,this.oneose=r.oneose,this.onclose=r.onclose,this.oninvalidevent=r.oninvalidevent,this.onevent=r.onevent||(e=>{console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`,e)})}fire(){this.relay.send(`["REQ","`+this.id+`",`+JSON.stringify(this.filters).substring(1)).catch(()=>{clearTimeout(this.eoseTimeoutHandle),this.close(`relay connection closed`)}),this.eoseTimeoutHandle=setTimeout(this.receivedEose.bind(this),this.eoseTimeout)}receivedEose(){this.eosed||(clearTimeout(this.eoseTimeoutHandle),this.eosed=!0,this.oneose?.())}close(e=`closed by caller`){!this.closed&&this.relay.connected&&(this.relay.send(`["CLOSE",`+JSON.stringify(this.id)+`]`).catch(e=>{e instanceof td||console.warn(`sending CLOSE failed:`,e)}),this.closed=!0),this.relay.openSubs.delete(this.id),this.id.startsWith(`<forced-ping>`)||(this.relay.ongoingOperations--,this.relay.ongoingOperations===0&&(this.relay.idleSince=Date.now(),this.relay.scheduleIdleClose())),this.onclose?.(e)}},K=256,id=K*2;new TextEncoder;function ad(e){if(e.length!==id||!/^[0-9a-f]+$/.test(e))return;let t=new Uint8Array(K);for(let n=0;n<K;n++)t[n]=parseInt(e.slice(n*2,n*2+2),16);return t}function od(e,t){if(e.length===0&&(e=new Uint8Array(K)),e.length!==K)throw Error(`invalid number of registers ${e.length}`);if(t.length!==K)throw Error(`invalid number of registers ${t.length}`);for(let n=0;n<K;n++)t[n]>e[n]&&(e[n]=t[n]);return e}var sd=class{relays=new Map;seenOn=new Map;trackRelays=!1;verifyEvent;enablePing;enableReconnect;idleTimeout=2e4;automaticallyAuth;onRelayConnectionFailure;onRelayConnectionSuccess;allowConnectingToRelay;maxWaitForConnection;_WebSocket;constructor(e){this.verifyEvent=e.verifyEvent,this._WebSocket=e.websocketImplementation,this.enablePing=e.enablePing,this.enableReconnect=e.enableReconnect||!1,e.idleTimeout&&(this.idleTimeout=e.idleTimeout),this.automaticallyAuth=e.automaticallyAuth,this.onRelayConnectionFailure=e.onRelayConnectionFailure,this.onRelayConnectionSuccess=e.onRelayConnectionSuccess,this.allowConnectingToRelay=e.allowConnectingToRelay,this.maxWaitForConnection=e.maxWaitForConnection||3e3}async ensureRelay(e,t){e=lu(e);let n=this.relays.get(e);if(n||(n=new nd(e,{verifyEvent:this.verifyEvent,websocketImplementation:this._WebSocket,enablePing:this.enablePing,enableReconnect:this.enableReconnect,idleTimeout:this.idleTimeout}),n.onclose=()=>{this.relays.delete(e)},this.relays.set(e,n)),this.automaticallyAuth){let t=this.automaticallyAuth(e);t&&(n.onauth=t)}try{await n.connect({timeout:t?.connectionTimeout,abort:t?.abort})}catch(t){throw this.relays.delete(e),t}return n}close(e){e.map(lu).forEach(e=>{this.relays.get(e)?.close(),this.relays.delete(e)})}subscribe(e,t,n){let r=[],i=[];for(let n=0;n<e.length;n++){let a=lu(e[n]);r.find(e=>e.url===a)||i.indexOf(a)===-1&&(i.push(a),r.push({url:a,filter:t}))}return this.subscribeMap(r,n)}subscribeMany(e,t,n){return this.subscribe(e,t,n)}subscribeMap(e,t){let n=new Map;for(let t of e){let{url:e,filter:r}=t;n.has(e)||n.set(e,[]),n.get(e).push(r)}let r=Array.from(n.entries()).map(([e,t])=>({url:e,filters:t}));this.trackRelays&&(t.receivedEvent=(e,t)=>{let n=this.seenOn.get(t);n||(n=new Set,this.seenOn.set(t,n)),n.add(e)});let i=new Set,a=[],o=[],s=e=>{o[e]||(o[e]=!0,o.filter(e=>e).length===r.length&&(t.oneose?.(),s=()=>{}))},c=[],l=(e,n,i)=>{c[e]||(s(e),c[e]={url:n,reason:i},c.filter(e=>e).length===r.length&&(t.onclose?.(c),l=()=>{}))},u=e=>t.alreadyHaveEvent?.(e)?!0:i.has(e),d=function(e){i.add(e.id),t.onevent?.call(this,e)},f=Promise.all(r.map(async({url:e,filters:n},r)=>{if(this.allowConnectingToRelay?.(e,[`read`,n])===!1){l(r,e,`connection skipped by allowConnectingToRelay`);return}let i;try{i=await this.ensureRelay(e,{connectionTimeout:this.maxWaitForConnection<(t.maxWait||0)?Math.max(t.maxWait*.8,t.maxWait-1e3):this.maxWaitForConnection,abort:t.abort})}catch(t){this.onRelayConnectionFailure?.(e),l(r,e,t?.message||String(t));return}this.onRelayConnectionSuccess?.(e);let o=i.subscribe(n,{...t,oneose:()=>s(r),onclose:a=>{a.startsWith(`auth-required: `)&&t.onauth?i.auth(t.onauth).then(()=>{i.subscribe(n,{...t,oneose:()=>s(r),onclose:t=>{l(r,e,t)},onevent:t.onevent&&d,alreadyHaveEvent:u,eoseTimeout:t.maxWait,abort:t.abort})}).catch(t=>{l(r,e,`auth was required and attempted, but failed with: ${t}`)}):l(r,e,a)},onevent:t.onevent&&d,alreadyHaveEvent:u,eoseTimeout:t.maxWait,abort:t.abort});a.push(o)}));return{async close(e){await f,a.forEach(t=>{t.close(e)})}}}subscribeEose(e,t,n){let r;return r=this.subscribe(e,t,{...n,oneose(){let t=`closed automatically on eose`;r?r.close(t):n.onclose?.(e.map(e=>({url:e,reason:t})))}})}subscribeManyEose(e,t,n){return this.subscribeEose(e,t,n)}async querySync(e,t,n){return new Promise(async r=>{let i=[];this.subscribeEose(e,t,{...n,onevent(e){i.push(e)},onclose(e){r(i)}})})}async get(e,t,n){t.limit=1;let r=await this.querySync(e,t,n);return r.sort((e,t)=>t.created_at-e.created_at),r[0]||null}async countMany(e,t,n,r){let i=function(e,t){switch(t){case`reactions`:return{"#e":[e],kinds:[7]};case`reposts`:return{"#e":[e],kinds:[6]};case`quotes`:return{"#q":[e],kinds:[1,1111]};case`replies`:return{"#e":[e],kinds:[1]};case`comments`:return{"#E":[e],kinds:[1111]};case`followers`:return{"#p":[e],kinds:[3]}}}(t,n),a=[];for(let t=0;t<e.length;t++){let n=lu(e[t]);a.indexOf(n)===-1&&a.push(n)}let o=await Promise.all(a.map(async e=>{if(this.allowConnectingToRelay?.(e,[`read`,[i]])===!1)return null;let t;try{t=await this.ensureRelay(e,{connectionTimeout:this.maxWaitForConnection<(r?.maxWait||0)?Math.max(r.maxWait*.8,r.maxWait-1e3):this.maxWaitForConnection,abort:r?.abort})}catch{return this.onRelayConnectionFailure?.(e),null}return this.onRelayConnectionSuccess?.(e),t.countWithHLL([i],{id:r?.id}).catch(()=>null)})),s=0,c;for(let e of o){if(!e||(e.count>s&&(s=e.count),!e.hll||e.hll.length!==512))continue;let t=ad(e.hll);t&&(c=od(c||new Uint8Array,t))}return c?{count:s,hll:function(e){if(e.length!==K)throw Error(`invalid number of registers ${e.length}`);let t=``;for(let n=0;n<K;n++)t+=e[n].toString(16).padStart(2,`0`);return t}(c)}:{count:s}}publish(e,t,n){return e.map(lu).map(async(e,r,i)=>{if(i.indexOf(e)!==r)return Promise.reject(`duplicate url`);if(this.allowConnectingToRelay?.(e,[`write`,t])===!1)return Promise.reject(`connection skipped by allowConnectingToRelay`);let a;try{a=await this.ensureRelay(e,{connectionTimeout:this.maxWaitForConnection<(n?.maxWait||0)?Math.max(n.maxWait*.8,n.maxWait-1e3):this.maxWaitForConnection,abort:n?.abort})}catch(t){return this.onRelayConnectionFailure?.(e),Promise.reject(`connection failure: `+String(t))}return a.publish(t).catch(async e=>{if(e instanceof Error&&e.message.startsWith(`auth-required: `)&&n?.onauth)return await a.auth(n.onauth),a.publish(t);throw e}).then(e=>{if(this.trackRelays){let e=this.seenOn.get(t.id);e||(e=new Set,this.seenOn.set(t.id,e)),e.add(a)}return e})})}listConnectionStatus(){let e=new Map;return this.relays.forEach((t,n)=>e.set(n,t.connected)),e}destroy(){this.relays.forEach(e=>e.close()),this.relays=new Map}pruneIdleRelays(e=1e4){let t=[];for(let[n,r]of this.relays)r.idleSince&&Date.now()-r.idleSince>=e&&(this.relays.delete(n),t.push(n),r.close());return t}},cd;try{cd=WebSocket}catch{}var ld=class extends sd{constructor(e){super({verifyEvent:mu,websocketImplementation:cd,maxWaitForConnection:3e3,...e})}};function ud(e={}){let t=new ld,n=e.idleDisconnectMs??5e3,r=new Map,i=new Map,a=e=>{let t=i.get(e);t!==void 0&&(clearTimeout(t),i.delete(e))},o=e=>{for(let t of new Set(e))a(t),r.set(t,(r.get(t)??0)+1)},s=e=>{let o=(r.get(e)??0)-1;o>0?r.set(e,o):(r.delete(e),a(e),n<=0?t.close([e]):i.set(e,setTimeout(()=>{i.delete(e),(r.get(e)??0)===0&&t.close([e])},n)))},c=e=>{for(let t of new Set(e))s(t)};return{collect(e,n,r,{timeoutMs:i,signal:a,onAnswer:c}){if(e.length===0||a?.aborted)return Promise.resolve(!1);let l=[...new Set(e)];return o(l),new Promise(e=>{let o=new Set,u=new Map,d=0,f=!1,p=!1,m=e=>{let t=u.get(e);t&&(u.delete(e),t.close(),s(e))},h=t=>{if(!p){p=!0,clearTimeout(_),a?.removeEventListener(`abort`,g);for(let e of[...u.keys()])m(e);e(t)}},g=()=>h(f),_=setTimeout(()=>h(f),i);a?.addEventListener(`abort`,g);for(let e of l){let a=!1;d++;let s=t.subscribe([e],n,{maxWait:i,alreadyHaveEvent:e=>o.has(e),onevent:e=>{p||(o.add(e.id),f=!0,r(e))},oneose:()=>queueMicrotask(()=>{if(!p){let t=a;m(e),t||(f=!0,c?.(e))}--d===0&&h(f)}),onclose:()=>a=!0});u.set(e,s)}})},subscribe(e,n,r){if(e.length===0)return()=>{};let i=[...new Set(e)],a=!1;o(i);let s=t.subscribe(i,n,{onevent:e=>{a||r(e)}});return()=>{a||(a=!0,s.close(),c(i))}},disconnect(e){for(let t of e)a(t);t.close(e)}}}var dd=/^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;function q(e,{publicOnly:t=!1}={}){let n=new Set;for(let r of e){let e;try{e=new URL(r.trim())}catch{continue}e.protocol!==`wss:`&&(t||e.protocol!==`ws:`)||t&&dd.test(e.hostname)||(e.hash=``,n.add(e.pathname===`/`&&!e.search?e.origin:e.href))}return[...n]}var fd=50,pd=200,md=100,hd=3e5,gd=200,_d=5,ef=12,tf=4;function J(e,t){return t?e.created_at===t.created_at?e.id<t.id:e.created_at>t.created_at:!0}var nf=e=>af(e,`read`).slice(0,_d),rf=e=>af(e,`write`).slice(0,tf),af=(e,t)=>q(e.tags.filter(([e,n,r])=>e===`r`&&n&&r!==t).map(([,e])=>e),{publicOnly:!0});async function of(e,t,n,r){let i;return await e.collect(q(n),{kinds:[10002],authors:[t]},e=>{J(e,i)&&(i=e)},r),i}var sf=class{#e=new Map;add(e,t){let n=this.#e.get(e)??new Set;return this.#e.set(e,n.add(t)),()=>{n.delete(t),n.size===0&&this.#e.get(e)===n&&this.#e.delete(e)}}call(e,t){for(let n of[...this.#e.get(e)??[]])n(t)}},cf=class{#e;#t;#n=new Map;#r=new Map;#i=new Set;#a=new sf;#o=new sf;#s=new Map;#c=new Map;#l=new Map;#u=new Map;#d=new Map;constructor(e,t){this.#e=e,this.#t=t}get(e){return this.#g(e),this.#n.get(e)?.profile}watch(e,t){let n=this.#a.add(e,t),r=this.get(e);return r&&t(r),n}watchRelayList(e,t){let n=this.#o.add(e,t),r=this.relayList(e);return r&&t(r),n}relayList(e){return this.#g(e),this.#r.get(e)}load(e,t=[],n={}){let{force:r=!1,fast:i=!1,preferRelays:a=!1}=n;this.#g(e);let o=this.#s.get(e);if(o){let n=this.#f(o,e,t,r,i);if(n)return n}else if(!r){let t=this.#p(e,i);if(t!==void 0)return Promise.resolve(t)}return this.#m(e,t,i,a)}#f({promise:e,batch:t},n,r,i,a){if(!t.started){a||t.thorough.add(n);for(let e of r)t.relays.add(e);return e}let o=t.thorough.has(n);if(i||!a&&!o)return;let s=t.preferRelays&&!o?[]:cn,c=new Set(q([...s,...t.relays]));return q(r).every(e=>c.has(e))?e:void 0}#p(e,t){let n=this.#n.has(e)||this.#r.has(e),r=this.#t&&n?216e5:hd,i=t?Math.max(this.#c.get(e)??-1/0,this.#l.get(e)??-1/0):this.#l.get(e)??-1/0;if(Date.now()-i<r)return!0;let a=this.#u.get(e);if(a&&(t||a.thorough)&&Date.now()-a.at<hd)return!1}#m(e,t,n,r){let i=r&&t.length>0,a=i?q(t).sort().join(`,`):``,o=this.#_(a,i);o.pubkeys.add(e),n||o.thorough.add(e);for(let e of t)o.relays.add(e);let s=o.settled.finally(()=>{this.#s.get(e)?.batch===o&&this.#s.delete(e)}).then(t=>{let n=o.thorough.has(e);if(!t.has(e))return this.#h(e,n),!1;let r=Date.now();return this.#c.set(e,r),n&&this.#l.set(e,r),!0});return this.#s.set(e,{promise:s,batch:o}),s}#h(e,t){let n=Date.now(),r=this.#u.get(e);!t&&r?.thorough&&n-r.at<hd||this.#u.set(e,{at:n,thorough:t})}#g(e){if(this.#i.has(e))return;this.#i.add(e);let t=this.#t?.getProfile(e);if(!(!t||Date.now()-t.cachedAt>=216e5)){if(t.profile){let n={id:t.profile.id,pubkey:e,created_at:t.profile.createdAt,kind:0,tags:[],content:``,sig:``};J(n,this.#n.get(e)?.event)&&this.#n.set(e,{event:n,profile:t.profile.value})}if(t.list){let n={id:t.list.id,pubkey:e,created_at:t.list.createdAt,kind:10002,tags:t.list.tags,content:``,sig:``};J(n,this.#r.get(e))&&this.#r.set(e,n)}this.#c.set(e,t.cachedAt),t.thorough&&this.#l.set(e,t.cachedAt)}}#_(e,t){let n=this.#d.get(e);if(n)return n;let r={key:e,pubkeys:new Set,thorough:new Set,relays:new Set,preferRelays:t,started:!1,settled:Promise.resolve(new Set)};return r.settled=new Promise(e=>setTimeout(e,fd)).then(()=>(r.started=!0,this.#d.get(e)===r&&this.#d.delete(e),this.#v([...r.pubkeys],new Set(r.thorough),[...r.relays],r.preferRelays))),this.#d.set(e,r),r}async#v(e,t,n,r){let i=new Set,a=new Set,o=new Set,s=new Set,c,l=e=>{e.kind===0&&a.add(e.pubkey),e.kind===10002&&o.add(e.pubkey),this.#x(e),a.has(e.pubkey)&&(s.add(e.pubkey),c??=setTimeout(()=>{c=void 0,this.#b([...s],new Set),s.clear()},md))},u=()=>(clearTimeout(c),this.#b(e.filter(e=>a.has(e)||o.has(e)&&!this.#n.has(e)),t),a),d=new Set,f=[],p=e,m=q([...cn,...n]);if(r&&n.length>0){let r=q(n),a=e.some(e=>t.has(e));await this.#y(r,e,!a,l);for(let t of r)for(let n of e)i.add(`${t} ${n}`);if((p=e.filter(e=>!this.#n.has(e)||t.has(e))).length===0)return u();m=q(cn.filter(e=>!r.includes(e)))}let h=e=>t.has(e)||!this.#n.has(e),g,_=()=>{g=void 0;let e=new Map;for(let t of p){if(!h(t))continue;let n=this.#r.get(t);for(let r of n?nf(n):[])m.includes(r)||i.has(`${r} ${t}`)||e.set(r,[...e.get(r)??[],t])}let t=[...e].sort((e,t)=>t[1].length-e[1].length);for(let[e,n]of t)if(!(!d.has(e)&&d.size>=ef)){d.add(e);for(let t of n)i.add(`${e} ${t}`);f.push(this.#e.collect([e],{kinds:[0,10002],authors:n},l,{timeoutMs:8e3}))}},v=()=>g??=setTimeout(_,pd);p.some(e=>this.#r.has(e)&&h(e))&&v();let y=p.some(e=>t.has(e));return await this.#y(m,p,!y,e=>{l(e),e.kind===10002&&h(e.pubkey)&&v()}),clearTimeout(g),_(),await Promise.all(f),u()}async#y(e,t,n,r){if(e.length===0||t.length===0)return;let i=n?new AbortController:void 0,a,o=()=>{!i||a||!t.every(e=>this.#n.has(e))||(a=setTimeout(()=>i.abort(),300))};try{await this.#e.collect(e,{kinds:[0,10002],authors:t},e=>{r(e),o()},{timeoutMs:8e3,signal:i?.signal})}finally{clearTimeout(a)}}#b(e,t){if(!this.#t)return;let n=Date.now(),r=[];for(let i of e){let e=this.#n.get(i),a=this.#r.get(i);if(!e&&!a)continue;let o=n-(this.#l.get(i)??-1/0)<216e5;r.push([i,{...e?{profile:{id:e.event.id,createdAt:e.event.created_at,value:e.profile}}:{},...a?{list:{id:a.id,createdAt:a.created_at,tags:a.tags.filter(e=>e[0]===`r`)}}:{},thorough:t.has(i)||o,cachedAt:n}])}this.#t.setProfiles(r)}idOf(e){return this.#g(e),this.#n.get(e)?.event.id}offer(e){if(!e||typeof e!=`object`||e.kind!==0&&e.kind!==10002)return!1;let{id:t,pubkey:n,created_at:r,kind:i,tags:a,content:o,sig:s}=e,c={id:t,pubkey:n,created_at:r,kind:i,tags:a,content:o,sig:s};try{if(!rc(c))return!1}catch{return!1}return this.#x(c),!0}#x(e){if(e.kind===10002){if(!J(e,this.#r.get(e.pubkey)))return;this.#r.set(e.pubkey,e),this.#o.call(e.pubkey,e);return}if(e.kind!==0||!J(e,this.#n.get(e.pubkey)?.event))return;let t=function(e){let t={};try{let n=JSON.parse(e.content);n&&typeof n==`object`&&(t=n)}catch{}let n=e=>{let n=t[e];return typeof n==`string`&&n.trim()?n.trim():void 0},r=n(`display_name`)??n(`name`);return{name:r&&sc(r.replace(/\s+/g,` `),gd),picture:n(`picture`),nip05:n(`nip05`),lud16:n(`lud16`),lud06:n(`lud06`)}}(e);this.#n.set(e.pubkey,{event:e,profile:t}),this.#a.call(e.pubkey,t)}},lf;function Y(){if(!lf){let e=new nr,t=ud();lf={client:t,profiles:new cf(t,e),cache:e}}return lf}var uf=`anyzap-login`,df=[`nip07`,`nosskey`,`nip46`],ff=class{look={language:`en`,theme:`light`};#e;#t;#n=()=>{};constructor(){let e=function(){try{let{pubkey:e,method:t}=JSON.parse(sessionStorage.getItem(uf)??localStorage.getItem(uf)??`{}`);return/^[0-9a-f]{64}$/.test(e)&&mf(t)?{pubkey:e,method:t}:void 0}catch{}}();e&&on(this.#a(e.pubkey,e.method))}async open(e){let t=an()!==void 0,n=await this.#r();if(e?.aborted||!t&&an())return;let r=()=>n.close();e?.addEventListener(`abort`,r),await n.openAccount(),e?.removeEventListener(`abort`,r)}#r(){let{language:e,theme:t}=this.look;if(this.#e&&this.#t?.language===e&&this.#t.theme===t)return this.#e;let n=this.#i({language:e,theme:t},this.#e);return this.#t={language:e,theme:t},this.#e=n,n.catch(()=>{this.#e===n&&(this.#e=void 0)}),n}async#i({language:e,theme:t},n){let{createKeytten:r}=await su(),i=await n?.catch(()=>{});this.#n(),i?.destroy();let a=r({appName:`anyzap`,methods:df,permissions:[`sign_event:9734`],storagePrefix:`anyzap:`,locale:e,theme:t,colors:{background:`#fff`,accent:`#0f0f0f`,dark:{background:`#1a1b1e`,accent:`#f1f1f2`}},getProfile:async e=>{let{profiles:t}=Y();await t.load(e,[],{fast:!0});let{name:n,picture:r}=t.get(e)??{};return{name:n,picture:f(r)}}}),{status:o}=await a.restore(),s=o===`failed`;return this.#n=a.session.subscribe(({isAuthenticated:e,method:t,pubkey:n})=>{let r=an()!==void 0,i=e&&mf(t)?{pubkey:n,method:t}:void 0;on(i&&this.#a(i.pubkey,i.method)),(i||r)&&!s&&function(e){let t=JSON.stringify(e??{});try{sessionStorage.setItem(uf,t),e?localStorage.setItem(uf,t):localStorage.removeItem(uf)}catch{}}(i),s=!1}),a}#a(e,t){return{pubkey:e,waiting:()=>{let{approveInApp:e,approveInNosskey:n}=oc(this.look.language);return t===`nip46`?e:t===`nosskey`?n:void 0},signEvent:async(t,n)=>{let r=await this.#r();if(r.session.value.pubkey!==e)throw Error(`no longer logged in`);return(await r.core.createAuthService(n).getEventSigner()).signEvent(t)}}}},pf,mf=e=>df.includes(e),hf=39735;function gf(e,t){let n=e.trim().replace(/^nostr:/i,``);if(/^https?:/i.test(n)){if(!t)throw new W(`noRecipient`);return ep(`page`,function(e){let t=new URL(e);if(t.protocol!==`https:`&&t.protocol!==`http:`)throw Error(`Not a web page`);if(/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(t.hostname)){let[,e,n]=t.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/)??[];if(e)return`https://x.com/${e.toLowerCase()}/status/${n}`}let n=lp(t);if(n&&/^[\w-]{11}$/.test(n))return`https://www.youtube.com/watch?v=${n}`;let r=t.hostname.replace(/^(?:(?:m|mobile)\.)+/,``)+(t.port&&`:${t.port}`),i=t.pathname.replace(/\/+/g,`/`).replace(/\/$/,``),a=new URLSearchParams(t.search);for(let e of[...a.keys()])/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(e)&&a.delete(e);a.sort();let o=a.toString();return`https://${r}${i}${o&&`?${o}`}`}(n),t)}if(/^wss?:/i.test(n)){if(!t)throw Error(`The recipient of a relay has to be looked up first`);return ep(`relay`,cp(n),t)}let r=pt(n),i={label:up(n),link:`https://njump.me/${n}`},a=[9735];switch(r.type){case`npub`:case`nprofile`:{let e=r.type===`npub`?r.data:r.data.pubkey,n=r.type===`npub`?[]:r.data.relays??[],o={...i,type:`profile`,pubkey:e,relayHints:n};if(!t||t===e)return{...o,receiptFilter:{kinds:a,"#p":[e]}};let s=`0:${e}:`,c=`${hf}:${t}:${ht(e)}`;return{...o,address:s,strictAddress:c,receiptFilter:{kinds:a,"#a":[s,c]}}}case`note`:return{...i,type:`event`,eventId:r.data,relayHints:[],receiptFilter:{kinds:a,"#e":[r.data]}};case`nevent`:{let{id:e,author:t,kind:n,relays:o=[]}=r.data;return{...i,type:`event`,eventId:e,pubkey:t,kind:n,relayHints:o,receiptFilter:{kinds:a,"#e":[e]}}}case`naddr`:{let{kind:e,pubkey:t,identifier:n,relays:o=[]}=r.data,s=`${e}:${t}:${n}`;return{...i,type:`address`,pubkey:t,address:s,kind:e,relayHints:o,receiptFilter:{kinds:a,"#a":[s]}}}default:throw Error(`Unsupported identifier: ${r.type}`)}}var _f=e=>e.replace(/^(https|wss):\/\//,`$1//`).replaceAll(`:`,`%3A`);function ep(e,t,n){let r=`${hf}:${n}:${t}`,i=`${hf}:${n}:${_f(t)}`;return{...rp(t),type:e,pubkey:n,address:r,strictAddress:i,url:t,relayHints:[],receiptFilter:{kinds:[9735],"#a":[r,i]}}}var tp=36,np=24,rp=e=>{let t=e.replace(/^\w+:\/\//,``),[n]=t.split(/[/?#]/,1);return{label:cc(n,tp,np)+function(e){try{let t=decodeURI(e);return/[\p{C}\p{Z}]/u.test(t)?e:t}catch{return e}}(t.slice(n.length)),link:`https://${t}`}};function ip(e){return/^wss?:/i.test(e.trim())?{type:`relay`,...rp(cp(e.trim()))}:gf(e,`0`.repeat(64))}async function ap(e,t){return t||!/^wss?:/i.test(e.trim())?gf(e,t):{...gf(e,await op(cp(e.trim()))),isContact:!0}}async function op(e,t=15e3){let n;try{n=await(await fetch(e.replace(/^wss:/,`https:`),{headers:{accept:`application/nostr+json`},signal:AbortSignal.timeout(t),credentials:`omit`})).json()}catch{throw new W(`relayUnreachable`)}let r=n?.pubkey;if(typeof r!=`string`||!/^[0-9a-f]{64}$/i.test(r))throw new W(`noRelayContact`);return r.toLowerCase()}function sp(e){let t=gf(e);if(t.type!==`profile`||!t.pubkey)throw Error(`Not an npub`);return t.pubkey}function cp(e){let t=new URL(e);if(t.protocol!==`wss:`&&t.protocol!==`ws:`)throw Error(`Not a relay`);return`wss://${t.host}${t.pathname.replace(/\/+/g,`/`).replace(/\/$/,``)}`}function lp({hostname:e,pathname:t,searchParams:n}){if(e===`youtu.be`)return t.split(`/`)[1];if(/^((www|m)\.)?youtube\.com$/.test(e))return t===`/watch`?n.get(`v`):t.startsWith(`/shorts/`)?t.split(`/`)[2]:void 0}var up=e=>e.length>20?`${e.slice(0,12)}...${e.slice(-4)}`:e,dp=class{target;event;#e;#t;#n;#r;#i;#a;#o;#s;#c;#l;#u=!1;constructor(e){this.#e=e,this.#t=e.client,this.#n=e.listener,this.#r=e.signal,this.#r.addEventListener(`abort`,()=>this.#i?.()),this.#l=this.#d(e.force)}async settled(){let e=await this.#l;if(!this.#c)throw new W(this.#s?`walletUnreachable`:`noAddress`);return{target:this.target,pubkey:e,provider:await this.#c}}retry(){return this.#u?(this.#l=this.#d(!0),!0):!this.#o||!this.#s||this.#c?!1:(this.#m(this.#o,this.#a),!0)}#d(e){this.#u=!1;let t=this.#f(e);return t.catch(e=>{this.#u=!0,this.#_(e)}),t}async#f(e){let{profiles:t,pubkey:n,relays:r}=this.#e,i=this.target=await this.#e.target,a=q(i.relayHints,{publicOnly:!0}).slice(0,3),o=q([...r,...a]),s=r.length>0?o:q([...sn,...a]);i.isContact&&!this.#r.aborted&&this.#n.onDoubt?.(`contact`);let c=function(e,t){if(!e||typeof e!=`object`)return;let{id:n,pubkey:r,created_at:i,kind:a,tags:o,content:s,sig:c}=e,l={id:n,pubkey:r,created_at:i,kind:a,tags:o,content:s,sig:c};try{if(!rc(l))return}catch{return}if(t.type===`event`)return l.id===t.eventId?l:void 0;if(t.type===`address`){let e=t.address.split(`:`).slice(2).join(`:`);return l.kind===t.kind&&l.pubkey===t.pubkey&&(G(l,`d`)??``)===e?l:void 0}}(this.#e.event,i);c&&(this.event=c);let l=c?Promise.resolve(c):this.#h(i,s,o);n&&i.type===`relay`&&this.#n.onDoubt&&this.#p(i.url,n);let u=n;if(!u){let e=await l,t=e?function(e){let t=e.tags.filter(e=>e[0]===`zap`&&/^[0-9a-f]{64}$/.test(e[1]??``)),n=t.some(e=>e[3]);return t.filter(e=>!n||Number(e[3])>0).map(e=>({pubkey:e[1],relay:e[2]||void 0}))}(e):[],[n]=t;n&&t.length===1?(u=n.pubkey,n.relay&&(o=[...o,...q([n.relay],{publicOnly:!0})])):(u=e?.pubkey??(i.type===`event`?void 0:i.pubkey),t.length>1&&!this.#r.aborted&&this.#n.onSplit?.(t.length))}if(!u)throw new W(`noPost`);if(this.#r.aborted)return u;this.#n.onPubkey?.(u),this.#i?.();let d=[t.watch(u,e=>{this.#a=u,this.#o=e,this.#n.onProfile?.(e,u),this.#m(e,u)}),t.watchRelayList(u,e=>this.#n.onRelayList?.(e,u))];this.#i=()=>d.forEach(e=>e());let[,f]=await Promise.all([l,t.load(u,o,{force:e,fast:this.#e.fast,preferRelays:this.#e.preferRelays})]),p=this.#e.profileId!==void 0&&t.idOf(u)===this.#e.profileId;if(e&&!f&&!p)throw this.#s=void 0,this.#c=void 0,new W(`noProfile`);if(!this.#o)throw new W(`noProfile`);if(!rl(this.#o))throw new W(`noAddress`);return u}async#p(e,t){let n=await op(e,5e3).catch(()=>{});this.#r.aborted||this.#n.onDoubt?.(n===t?void 0:n?`otherAdmin`:`unknownAdmin`)}#m(e,t){let n=rl(e);if(n&&n.url===this.#s&&this.#c||(this.#s=n?.url,this.#c=void 0,this.#n.onProvider(void 0,t),!n))return;let r=cl(n,{force:this.#e.force,cache:this.#e.cache});this.#c=r,r.then(e=>{this.#c===r&&!this.#r.aborted&&this.#n.onProvider(e,t)},e=>{this.#c===r&&(this.#c=void 0,this.#_(e))})}async#h(e,t,n){let{type:r,eventId:i,address:a,kind:o,pubkey:s}=e;if(r!==`event`&&r!==`address`)return;let c=i?{ids:[i]}:{kinds:[o],authors:[s],"#d":[a.split(`:`).slice(2).join(`:`)]};if(await this.#g(t,c),this.event||!s||this.#e.pubkey||this.#r.aborted)return this.event;let l=new Set(t),u=async e=>{let t=nf(e).filter(e=>!l.has(e));for(let e of t)l.add(e);await this.#g(t,c)},d=i?this.#e.profiles.relayList(s):void 0;if(d&&await u(d),this.event||this.#r.aborted)return this.event;let f=await of(this.#t,s,[...cn,...n],{timeoutMs:3e3,signal:this.#r});return f&&(this.#e.profiles.offer(f),await u(f)),this.event}async#g(e,t){if(this.#r.aborted)return;let n=new AbortController,r=()=>n.abort();this.#r.addEventListener(`abort`,r),await this.#t.collect(e,t,e=>{J(e,this.event)&&(this.event=e),t.ids&&r()},{timeoutMs:t.ids?8e3:3e3,signal:n.signal}),this.#r.removeEventListener(`abort`,r)}#_(e){this.#r.aborted||this.#n.onError?.(e)}},fp=100,pp=300,mp=class{#e;#t;#n;#r;#i=new Map;#a=new Map;#o=new Map;#s=new Set;#c=new Map;#l;constructor(e,t,n,r){this.#e=e,this.#t=r,this.#n=t,this.#r=n,n.addEventListener(`abort`,()=>{clearTimeout(this.#l);for(let e of this.#c.keys())e.abort()},{once:!0})}watch(e,t){let n=function(e){let t=e.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];if(t)try{return rp(new URL(t).href.replace(/\/$/,``))}catch{return}let n=e.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);if(n){let[,e,t]=n,r=t.replace(/^\[([0-9a-f.]|%3A)+\]/i,e=>e.replace(/%3A/gi,`:`)).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i,`$1:$2`);try{let t=new URL(`${e}://${r}`);return t.pathname=t.pathname.replace(/%3A/gi,`:`),rp(t.href.replace(/\/$/,``))}catch{return}}let r=e.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];if(r)try{if(pt(r).type===`npub`)return{label:up(r),link:`https://njump.me/${r}`}}catch{}}(e);if(n){t({text:n.label,url:n.link});return}let r=this.#o.get(e);if(r){r.push(t);let n=this.#i.get(e),i=this.#a.get(e);n?t(hp(n)):i&&t({text:i.text,url:i.url});return}this.#o.set(e,[t]);let i=this.#t?.getReference(e,216e5);i?(this.#a.set(e,i),t({text:i.text,url:i.url})):this.#r.aborted||(this.#s.size===0&&(this.#l=setTimeout(()=>this.#u(),fp)),this.#s.add(e))}addRelays(e){let t=e.filter(e=>!this.#n.includes(e));if(t.length===0||this.#r.aborted)return;this.#n=[...this.#n,...t];let n=[...this.#o.keys()].filter(e=>!this.#i.has(e)&&!this.#a.has(e)&&!this.#s.has(e));this.#d(n,t)}#u(){if(this.#r.aborted)return;let e=[...this.#s];this.#s.clear(),this.#d(e,this.#n)}#d(e,t){let n={timeoutMs:8e3,signal:this.#r},r=e.filter(e=>/^[0-9a-f]{64}$/.test(e));r.length>0&&this.#f(r,t);let i=e.map(e=>e.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter(e=>e!==null);if(i.length>0){let e=e=>[...new Set(i.map(t=>t[e]))],r={kinds:e(1).map(Number),authors:e(2),"#d":e(3)};this.#e.collect(t,r,e=>this.#m(`${e.kind}:${e.pubkey}:${G(e,`d`)??``}`,e),n)}}#f(e,t){let n=new AbortController;this.#c.set(n,e);let r={timeoutMs:8e3,signal:n.signal};this.#e.collect(t,{ids:e},e=>this.#m(e.id,e),r).finally(()=>this.#c.delete(n))}#p(){for(let[e,t]of this.#c)t.every(e=>this.#i.has(e))&&e.abort()}#m(e,t){if(this.#r.aborted||!this.#o.has(e))return;let n=this.#i.get(e),r=this.#a.get(e);if(!n&&r&&(n={...t,id:r.id,created_at:r.createdAt}),!J(t,n))return;this.#i.set(e,t),this.#p();let i=hp(t);this.#t?.setReference(e,{...i,id:t.id,createdAt:t.created_at});for(let t of this.#o.get(e)??[])t(i)}};function hp(e){let{id:t,kind:n,pubkey:r}=e,i=G(e,`d`),a=n>=3e4&&n<4e4&&i!==void 0&&new TextEncoder().encode(i).length<=255?en({kind:n,pubkey:r,identifier:i}):_t({id:t,kind:n,author:r});return{text:function(e){if(e.kind===40)try{let{name:t}=JSON.parse(e.content);if(typeof t==`string`)return sc(t,pp)}catch{}return sc((e.kind===1?void 0:G(e,`title`)??G(e,`name`)??G(e,`alt`))||e.content,pp)||`kind ${e.kind}`}(e),url:`https://njump.me/${a}`}}var gp=`/*
 * For the widget in the page and for the dialog: the cards of the Zaps, their colors, and the
 * main button.
 *
 * Sizes are in px, because rem would follow the page that the widget is in, and many pages change
 * what a rem is.
 */

.look {
  --button: #0f0f0f;
  --on-button: #fff;
  --bolt: #ffca28;
  /* Behind a Zap without a color. Works on light and on dark. */
  --plain: rgb(128 132 140 / 0.16);
  --plain-line: rgb(128 132 140 / 0.55);
  --caution: #8a4b00;

  &.dark {
    --button: #fff;
    --on-button: #0f0f0f;
    --bolt: #c98500;
    --caution: #ffb95e;
  }
}

*,
*::before {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

p {
  margin: 0;
}

button {
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.icon {
  flex-shrink: 0;
  width: 1em;
  height: 1em;
}

/* Said by screen readers, and shown to nobody else. */
.said {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The main button */

.zap-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 40px;
  padding: 8px 16px 8px 13px;
  border-radius: 6px;
  background: var(--button);
  color: var(--on-button);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  text-decoration: none;

  & .bolt {
    color: var(--bolt);
  }

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline-color: var(--button);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.busy {
    cursor: progress;
  }
}

/* A list of Zaps */

.cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  overflow: hidden;
  border-radius: 6px;
  background: var(--body, var(--plain));
  color: var(--on-body, inherit);
  font-size: 15px;
  line-height: 1.55;

  &.is-unverified {
    outline: 1px dashed var(--plain-line);
    outline-offset: -1px;
  }
}

.card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 11px;
  min-height: 52px;
  padding: 7px 14px 7px 11px;
  background: var(--top, transparent);
  color: var(--on-top, inherit);
}

/* The picture and the name stay side by side. In a narrow place, the amount goes below them. */
.from {
  display: flex;
  flex: 1 1 140px;
  align-items: center;
  gap: 11px;
  min-width: 0;

  & > a:first-child {
    display: block;
    flex-shrink: 0;
    border-radius: 50%;
  }
}

.avatar {
  display: block;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff;
  object-fit: cover;
}

.sender {
  flex: 1;
  min-width: 0;
  line-height: 1.3;
}

.sender-name {
  display: block;
  width: fit-content;
  max-width: 100%;
  overflow: hidden;
  color: inherit;
  font-weight: 700;
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:is(a):hover {
    text-decoration: underline;
  }

  &.skeleton {
    width: 110px;
  }
}

.sender-details {
  display: flex;
  gap: 8px;
  overflow: hidden;
  font-size: 12px;
  white-space: nowrap;

  & > :not(.unverified) {
    opacity: 0.9;
  }
}

time,
.unverified {
  flex-shrink: 0;
}

.sender-id {
  overflow: hidden;
  text-overflow: ellipsis;

  &:empty {
    display: none;
  }
}

.unverified {
  color: var(--caution);
  font-weight: 700;
  cursor: help;
}

.amount {
  /* A number that is wider than the card would be cut off, so then it may break. */
  max-width: 100%;
  margin-left: auto;
  font-size: 22px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-align: end;
  overflow-wrap: anywhere;

  & small {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0;
  }
}

.comment {
  /* Holds the longest comment that this form takes. Longer ones from elsewhere scroll. */
  max-height: 340px;
  padding: 8px 14px 10px;
  overflow-y: auto;
  overflow-wrap: anywhere;
  font-weight: 500;
  white-space: pre-wrap;
  /* No last line of a single letter, where the browser can. */
  text-wrap: pretty;
}

.reference {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 14px;
  border-top: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  color: inherit;
  font-size: 13px;
  text-decoration: none;

  & span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover span {
    text-decoration: underline;
  }

  &:focus-visible {
    outline-offset: -3px;
  }
}

/* The largest Zaps take more room. */

.card.big {
  & .avatar {
    width: 44px;
    height: 44px;
  }

  & .amount {
    font-size: 29px;

    & small {
      font-size: 13px;
    }
  }

  & .comment {
    padding: 11px 16px 14px;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.5;
  }
}

/* The smallest, and those that nobody vouches for, take less. */

.card:not([class*="zap-amount-"], .big) {
  & .card-top {
    padding-bottom: 5px;
  }

  & .avatar {
    width: 32px;
    height: 32px;
    margin: 0 2px;
  }

  & .amount {
    font-size: 17px;
    font-weight: 700;
  }

  & .comment {
    padding: 0 14px 10px 58px;
    font-weight: 400;
  }
}

/*
 * The colors by amount, with white or black text on them. All of these are those of nostr-zap-view
 * and must stay as they are.
 */

.zap-amount-100 {
  --top: #1565c0;
  --body: #1e88e5;
  --on-top: #fff;
  --on-body: #fff;
}

.zap-amount-200 {
  --top: #00b8d4;
  --body: #00e5ff;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-500 {
  --top: #00bfa5;
  --body: #1de9b6;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-1k {
  --top: #ffb300;
  --body: #ffca28;
  --on-top: #000;
  --on-body: #000;
}

.zap-amount-2k {
  --top: #e65100;
  --body: #f57c00;
  --on-top: #fff;
  --on-body: #fff;
}

.zap-amount-5k {
  --top: #c2185b;
  --body: #e91e63;
  --on-top: #fff;
  --on-body: #fff;
}

.zap-amount-10k {
  --top: #d00000;
  --body: #e62117;
  --on-top: #fff;
  --on-body: #fff;
}

.skeleton {
  border-radius: 3px;
  background: var(--plain-line);
  color: transparent !important;
  animation: skeleton 1.6s ease-in-out infinite alternate;
}

@keyframes skeleton {
  to {
    opacity: 0.4;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
  }
}
`,_p=`:host {
  all: initial;
}

.dialog {
  --ink: #0f0f0f;
  --paper: #fff;
  --soft: #5b5f66;
  --line: #dcdde0;
  --field: #f3f4f5;
  --edge: #85888f;
  --error: #c00000;
  --good: #e2f4ea;
  --caution-soft: #fff6e5;

  width: 400px;
  max-width: calc(100vw - 16px);
  /* Hangs from the top, so that what appears further down doesn't move the buttons above it. */
  --above: max(8px, min(9dvh, 80px));
  max-height: min(740px, calc(100dvh - var(--above) - 8px));
  margin: var(--above) auto auto;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
  color-scheme: light;
  font: 15px/1.5 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans", "Noto Sans JP",
    "Yu Gothic UI", Meiryo, sans-serif;
  text-align: start;

  &.dark {
    --ink: #f1f1f2;
    --paper: #1a1b1e;
    --soft: #a9adb4;
    --line: #36383d;
    --field: #292b30;
    --edge: #7d818a;
    --error: #ff9a90;
    --good: #143d2a;
    --caution-soft: #3a2c12;

    color-scheme: dark;
  }

  &[open] {
    display: flex;
    flex-direction: column;
  }

  &.is-list {
    height: 100dvh;
  }

  &::backdrop {
    background: rgb(0 0 0 / 0.55);
  }
}

input,
select,
textarea {
  font: inherit;
  color: inherit;
}

:focus-visible {
  outline-color: var(--ink);
}

/* Header */

header {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  min-height: 64px;
  padding: 10px 8px;
}

.heading {
  flex: 1;
  min-width: 0;
  padding: 0 10px;

  .back-button:not([hidden]) + & {
    padding-left: 0;
  }
}

.dialog-title {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
  line-height: 1.35;
}

.dialog-title:not(.said),
.zapped {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.zapped {
  color: var(--soft);
  font-size: 13px;

  & a {
    color: inherit;
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }
}

.close-button,
.back-button {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  align-self: flex-start;
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 8px;
  font-size: 20px;

  &:hover {
    background: var(--field);
  }

  &:focus-visible {
    outline-offset: -2px;
  }
}

/* Under every view, and out of the way of what it holds */

.site-link {
  flex-shrink: 0;
  /* Into the space that the view above leaves at its end. */
  margin-top: -6px;
  color: var(--soft);
  font-size: 11px;
  line-height: 24px;
  text-align: center;

  & a {
    display: inline-block;
    padding: 0 10px;
    color: inherit;
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }

  /* On a short screen, such as a phone on its side, the form and the QR code need the room. */
  @media (max-height: 500px) {
    display: none;
  }
}

/* Views */

/* The dialog is as high as what it holds. "flex: 1" would start from 0%, which some versions of
   Safari take for 0 there, and then only the header is left. */
.view {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  outline: none;
}

.footer {
  padding: 10px 14px 14px;
  border-top: 1px solid var(--line);
}

.wide {
  width: 100%;
  min-height: 50px;
  border-radius: 8px;
  font-size: 17px;
}

.list-button {
  min-height: 46px;
  margin-top: -4px;
  padding: 8px 14px;
  border: 1.5px solid var(--edge);
  font-size: 15px;
  font-weight: 700;

  &:hover {
    background: var(--field);
  }
}

.secondary-button {
  min-height: 46px;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--field);
  font-weight: 700;

  &:hover {
    background: var(--line);
  }

  &:disabled {
    opacity: 0.5;
    cursor: progress;
  }
}

.notice {
  margin: 0 14px 12px;
  padding: 10px 14px;
  border-radius: 6px;
  background: var(--good);
  font-weight: 700;
  text-align: center;

  &:empty {
    margin: 0;
    padding: 0;
  }
}

/* The list */

.dialog-list {
  flex: 1 1 auto;
  grid-auto-rows: max-content;
  align-content: start;
  padding: 4px 14px 14px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;

  &:focus-visible {
    outline-offset: -2px;
  }

  /* The bolt and the words under it stand in the middle of the free space. */
  &.is-empty {
    align-content: center;
  }
}

.card.just-arrived {
  animation: just-arrived 3s ease-out;
}

@keyframes just-arrived {
  0%,
  60% {
    box-shadow: 0 0 0 2px var(--paper), 0 0 0 5px var(--ink);
  }
}

.list-end {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 10px;
  text-align: center;

  &:only-child {
    min-height: 240px;
  }

  &.empty {
    gap: 2px;
    font-weight: 700;
  }

  & .waiting-bolt {
    width: 56px;
    margin-bottom: 16px;
  }

  & .invitation {
    color: var(--soft);
    font-size: 14px;
    font-weight: 400;
  }
}

.loading-spinner {
  width: 26px;
  height: 26px;
  border: 3px solid var(--line);
  border-top-color: var(--ink);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Sending */

.send-view,
.invoice-view {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 14px;
  padding: 4px 18px 18px;
  overflow-y: auto;
  overscroll-behavior: contain;

  & > * {
    flex-shrink: 0;
  }
}

.recipient {
  display: flex;
  align-items: center;
  gap: 11px;
  line-height: 1.35;

  & .avatar {
    width: 40px;
    height: 40px;
  }

  & > div {
    flex: 1;
    min-width: 0;
  }

  & small {
    display: block;
    color: var(--soft);
    font-size: 12px;
  }
}

.recipient-name {
  display: -webkit-box;
  width: fit-content;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  color: inherit;
  font-weight: 700;
  overflow-wrap: anywhere;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &.skeleton {
    width: 140px;
  }
}

.recipient-address {
  min-height: 17px;
  color: var(--soft);
  font-size: 12.5px;
  overflow-wrap: anywhere;
}

.about {
  /* Nothing above: the form scrolls, and what is above its edge can't be reached. */
  margin-bottom: -2px;

  & strong {
    display: block;
    overflow-wrap: anywhere;
  }
}

.fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

/* The Zap as it will look, which is also where it is written */

.card.draft {
  border-radius: 10px;

  & .card-top {
    display: block;
    padding: 12px 16px 14px;
  }

  & .you {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 11px;
    line-height: 1.3;

    /* A long name is cut. The button for the login goes below instead, where it has no room. */
    & .sender {
      flex-basis: 70px;
    }

    &.is-nobody .sender {
      flex-basis: auto;
    }

    & .sender-name:focus-visible {
      outline-offset: -2px;
    }
  }

  & .sender-hint {
    display: block;
    font-size: 12px;
    opacity: 0.9;
  }

  & .show-me {
    max-width: 100%;
    min-height: 36px;
    padding: 6px 12px;
    border: 1.5px solid currentColor;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;

    &:hover {
      background: rgb(128 132 140 / 0.25);
    }

    &[aria-disabled="true"] {
      opacity: 0.6;
      cursor: progress;
    }
  }

  & .avatar {
    width: 36px;
    height: 36px;
    margin: 0;
  }

  & .comment {
    display: block;
    width: 100%;
    min-height: 78px;
    max-height: 200px;
    padding: 13px 16px 14px;
    border: none;
    border-radius: 0;
    background: none;
    /* An iPhone zooms in on smaller text than this. */
    font-size: 16px;
    resize: none;

    &::placeholder {
      color: inherit;
      opacity: 0.85;
    }

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: -5px;
    }
  }
}

.card.draft.big .comment {
  font-size: 19px;
}

.sats {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-top: 8px;
  font-size: 46px;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  cursor: text;

  & small {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0;
  }

  &.is-long {
    font-size: 28px;
  }
}

/* The input is as wide as what is in it, because the invisible copy next to it is. */
.typed {
  display: inline-grid;
  min-width: 1.2em;
  max-width: calc(100% - 50px);
  border-bottom: 2px dashed color-mix(in srgb, currentColor 60%, transparent);

  &:focus-within {
    border-bottom-style: solid;
    border-bottom-color: currentColor;
  }

  & > * {
    grid-area: 1 / 1;
    min-width: 0;
    padding: 0 2px 2px 0;
    font-variant-numeric: tabular-nums;
  }

  & span {
    visibility: hidden;
    white-space: pre;
  }

  & input {
    width: 0;
    min-width: 100%;
    border: none;
    border-radius: 0;
    background: none;
    letter-spacing: inherit;
    line-height: inherit;

    &:focus-visible {
      outline: none;
    }

    &::selection {
      background: var(--on-top, var(--ink));
      color: var(--top, var(--paper));
    }
  }
}

/* The scale. Each stop is a radio button, so a finger that scrolls past can't change the amount. */

.scale {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--stops), minmax(0, 1fr));
  margin: 0;
  padding: 0;
  border: none;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.stop {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 50px;
  color: var(--soft);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 11px;
    right: 0;
    left: 0;
    height: 10px;
    background: var(--top, var(--line));
  }

  &:first-of-type::before {
    border-radius: 5px 0 0 5px;
  }

  &:last-of-type::before {
    border-radius: 0 5px 5px 0;
  }

  & input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  & span {
    padding: 0 5px 1px;
    border-radius: 4px;
  }

  &:hover {
    color: var(--ink);
  }

  & input:checked + span {
    color: var(--ink);
    font-weight: 900;
  }

  & input:focus-visible + span {
    outline: 2px solid var(--ink);
  }
}

.knob {
  position: absolute;
  top: 2px;
  left: calc((var(--at) + 0.5) * 100% / var(--stops));
  width: 28px;
  height: 28px;
  margin-left: -14px;
  border: 7px solid var(--top, var(--edge));
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 1.5px var(--paper), 0 2px 7px rgb(0 0 0 / 0.4);
  pointer-events: none;
  transition: left 0.12s;
}

.check {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 32px;
  cursor: pointer;

  & input {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin: 0;
    accent-color: var(--ink);
  }
}

.consent {
  display: grid;
  gap: 6px;
  padding: 12px 14px;
  border-radius: 8px;
  border-left: 5px solid #ffb300;
  background: var(--caution-soft);
  font-size: 14px;

  & .check {
    font-weight: 700;
  }
}

.fine {
  display: grid;
  gap: 4px;
  color: var(--soft);
  font-size: 13px;
  line-height: 1.55;
}

.error {
  color: var(--error);
  font-weight: 700;
  overflow-wrap: anywhere;

  &:empty {
    display: none;
  }
}

/* Paying */

.invoice-view {
  gap: 10px;
}

.due {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 12px;
  padding: 12px 16px;
  background: var(--top, var(--plain));
  color: var(--on-top, inherit);

  & .amount {
    margin: 0;
    font-size: 29px;
  }

  & .payee {
    min-width: 0;
    font-size: 13px;
    overflow-wrap: anywhere;
  }
}

.qr {
  align-self: center;
  width: min(256px, 100%);
  padding: 4px;
  border-radius: 8px;
  background: #fff;
  color: #000;
  cursor: pointer;

  & svg {
    display: block;
    width: 100%;
  }
}

.status {
  font-size: 13.5px;
}

.invoice-view .zap-button {
  min-height: 48px;
  border-radius: 8px;
}

.pay-row {
  display: flex;
  gap: 8px;

  & > select {
    flex: 1 1 172px;
  }

  /* On the smallest screens the name in the select gives way, and not this. */
  & > a {
    flex: 1 1 140px;
    padding: 8px 10px;
    white-space: nowrap;
  }

  & .secondary-button {
    display: grid;
    place-items: center;
    color: inherit;
    text-decoration: none;
  }
}

select {
  width: 100%;
  min-width: 0;
  min-height: 48px;
  padding: 8px 10px;
  border: 1px solid var(--edge);
  border-radius: 8px;
  background: var(--paper);
  font-size: 16px;
}
`,em=`/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */

.waiting-bolt {
  display: block;
  flex-shrink: 0;

  & .body {
    fill: #7f828a;
    stroke: #7f828a;
    stroke-linejoin: round;
    stroke-width: 11;
  }

  & .face {
    fill: #fff;
    animation: look-around 6s ease-in-out var(--loops, infinite);
  }

  & .eyes {
    transform-origin: 33.5px 32px;
    animation: blink 6s ease-in-out var(--loops, infinite);
  }

  & .mouth {
    fill: none;
    stroke: #fff;
    stroke-linecap: round;
    stroke-width: 1.6;
  }
}

@keyframes blink {
  0%,
  44%,
  48%,
  90%,
  94%,
  100% {
    transform: none;
  }

  46%,
  92% {
    transform: scaleY(0.18);
  }
}

@keyframes look-around {
  0%,
  18%,
  72%,
  100% {
    transform: none;
  }

  26%,
  42% {
    transform: translateX(-2px);
  }

  52%,
  66% {
    transform: translateX(2px);
  }
}
`,tm=.18,nm=.4;function rm(e){if(!e.startsWith(`rgb`)){let t=a(`span`,{hidden:!0});t.style.color=`color-mix(in srgb, ${e}, ${e})`,document.documentElement.append(t),e=getComputedStyle(t).color.replace(`color(srgb`,``),t.remove()}let t=e.startsWith(`rgb`)?255:1,[n=0,r=0,i=0,o=1]=(e.match(/[\d.]+(?:e-?\d+)?/gi)??[]).map(Number);return{luminance:p([n,r,i].map(e=>e/t)),alpha:o}}function im(e){let t=rm(getComputedStyle(e).color).luminance;return t<=tm?`light`:t>nm||t>(function(e){for(let t=e;t;t=t.parentElement){let{backgroundColor:e,backgroundImage:n}=getComputedStyle(t);if(n!==`none`)return;let{luminance:r,alpha:i}=rm(e);if(i>.5)return r}}(e)??1)?`dark`:`light`}var am=`http://www.w3.org/2000/svg`;function om(e,t,n=!1){let r=document.createElementNS(am,`svg`);r.setAttribute(`class`,`icon ${e}`),r.setAttribute(`viewBox`,`0 0 24 24`),r.setAttribute(`aria-hidden`,`true`);let i=document.createElementNS(am,`path`);return i.setAttribute(`d`,t),i.setAttribute(n?`fill`:`stroke`,`none`),i.setAttribute(n?`stroke`:`fill`,`currentColor`),n&&i.setAttribute(`stroke-width`,`2.4`),r.append(i),r}var sm=()=>om(`bolt`,`M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z`),X=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(X||{}),cm=[0,1],lm=[1,0],um=[2,3],dm=[3,2],fm={L:cm,M:lm,Q:um,H:dm},pm=/^\d*$/,mm=/^[A-Z0-9 $%*+./:-]*$/,hm=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,gm=1,_m=40,eh=3,th=3,nh=40,rh=10,ih=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],ah=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],oh=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<gm||e>_m)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,X.Timing),this.setFunctionModule(e,6,e%2==0,X.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Q(r,e));this.setFunctionModule(8,7,Q(r,6)),this.setFunctionModule(8,8,Q(r,7)),this.setFunctionModule(7,8,Q(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Q(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Q(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Q(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Q(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,X.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,X.Alignment)}setFunctionModule(e,t,n,r=X.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==_h(t,n))throw RangeError(`Invalid argument`);let r=ah[n[0]][t],i=ih[n[0]][t],a=Math.floor(gh(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=function(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=tg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=tg(n,2)}return t}(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=eg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(gh(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Q(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=eh:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*nh),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*nh}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=eh:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*nh),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*nh}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=th)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*rh}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Z(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Q(e,t){return!!(e>>>t&1)}var sh=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},ch=[1,10,12,14],lh=[2,9,11,13],uh=[4,8,16,16];function dh(e,t){return e[Math.floor((t+7)/17)+1]}function fh(e){let t=[];for(let n of e)Z(n,8,t);return new sh(uh,e.length,t)}function ph(e){return pm.test(e)}function mh(e){return mm.test(e)}function hh(e,t){let n=0;for(let r of e){let e=dh(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function gh(e){if(e<gm||e>_m)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function _h(e,t){return Math.floor(gh(e)/8)-ih[t[0]][e]*ah[t[0]][e]}function eg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=tg(t,e))}return n}function tg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function ng(e,t,n=1,r=40,i=-1,a=!0){if(!(gm<=n&&n<=r&&r<=_m)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=_h(o,t)*8,i=hh(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[lm,um,dm])a&&s<=_h(o,e)*8&&(t=e);let c=[];for(let t of e){Z(t.mode[0],4,c),Z(t.numChars,dh(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=_h(o,t)*8;Z(0,Math.min(4,l-c.length),c),Z(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Z(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new oh(o,t,u,i)}function rg(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=X.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}var ig=`anyzap.wallet`,ag=1e3,og=class{#e=a(`span`,{class:`number`});#t=a(`small`);#n=a(`div`,{class:`payee`});#r=a(`div`,{},this.#n,a(`div`,{class:`amount`},this.#e,this.#t));#i=a(`div`,{class:`qr`,onclick:()=>this.#C()});#a=a(`button`,{type:`button`,class:`secondary-button`,onclick:()=>this.#C()});#o=a(`button`,{type:`button`,class:`zap-button`,onclick:()=>this.#w()});#s=a(`option`,{value:pn});#c=a(`select`,{name:`wallet`},this.#s);#l=a(`a`);#u=a(`div`,{class:`pay-row`},this.#c,this.#l);#d=a(`p`,{class:`status`,role:`status`});#f;#p;#m;#h;#g;#_=0;#v;#y;element=a(`div`,{class:`invoice-view`},this.#r,this.#i,this.#d,this.#o,this.#u,this.#a);constructor(e,t,n){this.#f=e,this.#p=t,this.#m=n,this.#i.setAttribute(`aria-hidden`,`true`),this.#o.textContent=e.browserWallet,this.#l.textContent=e.openWallet,this.#c.append(...mn.map(([e,t])=>a(`option`,{value:t},e))),this.#c.setAttribute(`aria-label`,e.wallet);let r=function(e){try{return localStorage.getItem(e)}catch{return null}}(ig);mn.some(([,e])=>e===r)&&(this.#c.value=r),this.#c.addEventListener(`change`,()=>this.#S()),this.#l.addEventListener(`click`,()=>function(e,t){try{localStorage.setItem(e,t)}catch{}}(ig,this.#c.value)),this.#l.addEventListener(`pointerenter`,()=>this.#S()),this.#l.addEventListener(`focus`,()=>{this.#S(),this.#l.hidden&&this.#o.focus()})}show(e){this.#b(),this.#h=e,this.#x();let t=e.msats/1e3;this.#e.textContent=c(t),this.#t.textContent=` ${l(t)}`,this.#r.className=[`card due`,...fn(t,this.#p)].join(` `),this.#n.textContent=this.#f.payTo(e.payee),this.#i.replaceChildren(function(e){let{data:t,size:n}=function(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:ph(e)?[function(e){if(!ph(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Z(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new sh(ch,e.length,t)}(e)]:mh(e)?[function(e){if(!mh(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=hm.indexOf(e.charAt(n))*45;r+=hm.indexOf(e.charAt(n+1)),Z(r,11,t)}return n<e.length&&Z(hm.indexOf(e.charAt(n)),6,t),new sh(lh,e.length,t)}(e)]:[fh(function(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}(e))]:Array.isArray(e)?[fh(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=ng(c,fm[n],i,a,o,r),u=rg({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}(e,{border:2}),r=t.flatMap((e,t)=>e.map((e,n)=>e?`M${n} ${t}h1v1h-1z`:``)).join(``),i=`http://www.w3.org/2000/svg`,a=document.createElementNS(i,`svg`);a.setAttribute(`viewBox`,`0 0 ${n} ${n}`),a.setAttribute(`shape-rendering`,`crispEdges`);let o=document.createElementNS(i,`path`);return o.setAttribute(`d`,r),a.append(o),a}(`lightning:${e.bolt11}`.toUpperCase())),this.#a.textContent=this.#f.copy,this.#d.textContent=this.#f.waiting,this.#S()}refresh(){this.#h&&this.#u.hidden&&this.#o.hidden&&window.webln&&(this.#v=setTimeout(()=>{this.#v=void 0,this.#x()},ag),this.#x(),this.#S())}clear(){this.#b(),this.#h=void 0}#b(){clearTimeout(this.#v),clearTimeout(this.#y),this.#v=void 0}#x(){let e=this.#g!==void 0&&this.#g===this.#h;this.#o.disabled=e||this.#_>0||this.#v!==void 0}#S(){let e=!!window.webln,t=matchMedia(`(any-pointer: coarse)`).matches;this.#o.hidden=!e,this.#u.hidden=!t,this.#a.className=t||e?`secondary-button`:`zap-button`,this.#s.textContent=e?this.#f.otherWallet:this.#f.defaultWallet,this.#l.hidden=e&&this.#c.value===pn,this.#l.className=e?`secondary-button`:`zap-button`,this.#l.href=this.#c.value+(this.#h?.bolt11??``)}async#C(){let e=this.#h,t;if(e){try{await navigator.clipboard.writeText(e.bolt11),t=this.#f.copied}catch{t=this.#f.copyFailed}e===this.#h&&(this.#a.textContent=t,clearTimeout(this.#y),this.#y=setTimeout(()=>this.#a.textContent=this.#f.copy,2e3))}}async#w(){let{webln:e}=window,t=this.#h;if(e&&t){this.#g=t,this.#x(),this.#d.textContent=this.#f.waiting;try{if(await e.enable(),t!==this.#h)return;this.#_++;try{await e.sendPayment(t.bolt11)}finally{this.#_--}t===this.#h&&this.#m()}catch{t===this.#h&&(this.#d.textContent=this.#f.browserWalletFailed)}finally{this.#g===t&&(this.#g=void 0),this.#x()}}}},sg=/^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/,cg=function({ttlMs:e=3e5,timeoutMs:t=5e3}={}){let n=new Map;return async(r,i)=>{let a=r?.match(sg);if(!a)return;let[o,s=`_`,c]=a,l=`https://${c}/.well-known/nostr.json?name=${encodeURIComponent(s)}`,u=n.get(l);if(!u||u.expiresAt<=Date.now()){let r={pubkey:lg(l,s,t),expiresAt:1/0};n.set(l,r),r.pubkey.then(t=>{t===void 0?n.delete(l):r.expiresAt=Date.now()+e}),u=r}return await u.pubkey===i?o.replace(/^_@/,`@`):void 0}}();async function lg(e,t,n){try{let r=await fetch(e,{redirect:`manual`,credentials:`omit`,signal:AbortSignal.timeout(n)});if(r.status!==200)return;let{names:i}=await r.json(),a=i[t];return typeof a==`string`?a:void 0}catch{}}var ug=`data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="%23b9bcc2" d="M0 0h48v48H0z"/><circle cx="24" cy="19" r="8" fill="%23fff"/><path d="M8 48c0-13 8-19 16-19s16 6 16 19z" fill="%23fff"/></svg>%0A`;function dg(e){let t=a(`img`,{class:`avatar`,src:ug,alt:``,width:e,height:e,loading:`lazy`,referrerPolicy:`no-referrer`});return t.addEventListener(`error`,()=>{t.src!==ug&&(t.src=ug)}),t}function fg(e,t){e.src=f(t)??ug}var pg=class{receipt;element;#e;#t;constructor(e,t){this.receipt=e,this.#e=t;let{sender:n,comment:r,msats:i,createdAt:o}=e,s=u(i),{text:c,language:f}=t,p=dg(44),m=n?function(e,t){return a(`a`,{href:e,target:`_blank`,rel:`noopener noreferrer`},t)}(mg(n),p):p,h=a(n?`a`:`span`,{class:`sender-name`}),g=a(`span`,{class:`sender-id`});n?(m.tabIndex=-1,m.setAttribute(`aria-hidden`,`true`),Object.assign(h,{href:mg(n),target:`_blank`,rel:`noopener noreferrer`}),this.#r(n,p,h,g)):h.textContent=c.anonymousSender;let _=new Date(o*1e3),v=a(`time`,{dateTime:_.toISOString(),title:_.toLocaleString()},function(e,t){let n=Math.max(0,Date.now()/1e3-e),[r,i]=d.find(([,e])=>n>=e)??[`second`,1];return new Intl.RelativeTimeFormat(t,{style:`short`,numeric:`auto`}).format(r===`second`?0:-Math.floor(n/i),r)}(o,f));this.#t=a(`span`,{class:`unverified`,title:c.unverifiedHint,hidden:!0},c.unverified),this.element=a(`li`,{class:`card`},a(`div`,{class:`card-top`},a(`div`,{class:`from`},m,a(`div`,{class:`sender`},h,a(`div`,{class:`sender-details`},v,this.#t,g))),a(`div`,{class:`amount`},a(`span`,{class:`number`},s),a(`small`,{},` ${l(s)}`))),r?a(`p`,{class:`comment`},r):void 0,this.#n())}setVerified(e){this.#t.hidden=e!==!1,this.element.className=[`card`,...e?fn(this.receipt.msats/1e3,this.#e.amountColors):[],...e===!1?[`is-unverified`]:[]].join(` `)}#n(){let{references:e,text:t}=this.#e,n=this.receipt.zappedAddress??this.receipt.zappedEventId;if(!e||!n)return;let r=a(`span`,{},t.openPost),i=a(`a`,{class:`reference`,target:`_blank`,rel:`noopener noreferrer`},om(`arrow-turn`,`M5 4v11h13m-5-5 5 5-5 5`,!0),r),o=({text:e,url:t})=>{i.href=t,r.textContent=e},s=function(e){let[t,n,...r]=e.split(`:`);try{return`https://njump.me/${n?en({kind:Number(t),pubkey:n,identifier:r.join(`:`)}):_t({id:e})}`}catch{}}(n);return s&&(i.href=s),e.watch(n,o),i}#r(e,t,n,r){let{profiles:i,relays:a,signal:o,text:s,checkNames:c}=this.#e;n.classList.add(`skeleton`),n.textContent=`...`;let l=t=>{n.classList.remove(`skeleton`),n.textContent=t??s.nameless,n.title=t??``,t||(r.textContent=up(ht(e)))},u,d,f=i.watch(e,n=>{let{nip05:i}=n;i!==u&&(d=void 0),r.textContent=``,l(n.name),d&&(r.textContent=d),fg(t,n.picture),c&&i!==u&&(u=i,cg(i,e).then(e=>{o.aborted||i!==u||(e?r.textContent=d=e:u=void 0)}))});o.addEventListener(`abort`,f),i.load(e,a,{fast:!0,preferRelays:a.length>0}).then(()=>{i.get(e)||l(void 0)})}},mg=e=>{var t;return`https://njump.me/${t={pubkey:e},gt(`nprofile`,tn({0:[k(t.pubkey)],1:(t.relays||[]).map(e=>dt.encode(e))}))}`},hg=`http://www.w3.org/2000/svg`;function $(e,t,...n){let r=document.createElementNS(hg,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return r.append(...n),r}var gg=e=>$(`circle`,{cx:e,cy:`32`,r:`2.5`});function _g(){return $(`svg`,{class:`waiting-bolt`,viewBox:`11 8 45 54`,"aria-hidden":`true`},$(`path`,{class:`body`,d:`M35 14 17 36h14l-3 20 22-26H35z`}),$(`g`,{class:`face`},$(`g`,{class:`eyes`},gg(`28`),gg(`39`)),$(`path`,{class:`mouth`,d:`M31.5 36.5q2 2 4 0`})))}function e_({empty:[e,t]}){return[a(`div`,{},e),a(`div`,{class:`invitation`},t)]}var t_=class{#e;#t=[];#n=a(`li`,{class:`list-end`});#r;#i;#a=``;#o=!1;#s=!1;element=a(`ul`,{class:`cards dialog-list`,tabIndex:0},this.#n);constructor(e){this.#e=e,this.element.setAttribute(`aria-label`,e.text.received),this.element.setAttribute(`role`,`list`),this.#r=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&this.#l()},{root:this.element,rootMargin:`400px`}),e.signal.addEventListener(`abort`,()=>this.#r.disconnect())}start(e){e?.seeded?e.isDone?this.#u(this.#t.length===0?`empty`:`nothing`):this.#r.observe(this.#n):this.#l()}resume(){this.#o?this.#s=!0:this.#l()}add(e){let t=new pg(e,this.#e),n=this.#t.findIndex(({receipt:t})=>t.createdAt<e.createdAt);n===-1&&(n=this.#t.length),this.element.insertBefore(t.element,this.#t[n]?.element??this.#n),this.#t.splice(n,0,t),this.#c(t),this.#n.classList.contains(`empty`)&&this.#u(`nothing`)}setPayee(e){this.#i=e,this.#t.forEach(e=>this.#c(e))}#c(e){let t=this.#i;e.setVerified(t===void 0?void 0:t!==null&&gl(e.receipt,t))}highlight(e){let t=this.#t.find(({receipt:{id:t}})=>t===e.id);t&&(t.element.classList.add(`just-arrived`),t.element.scrollIntoView({block:`nearest`}))}async#l(){if(this.#o)return;this.#o=!0,this.#s=!1,this.#r.unobserve(this.#n),this.#u(`loading`);let e=await this.#e.feed.loadMore().catch(e=>(this.#a=lc(e,this.#e.text),`failed`));if(this.#o=!1,!this.#e.signal.aborted){if(this.#s)return this.#l();(e===`more`||e===`end`)&&this.#e.onPageLoaded?.(e),e===`more`?this.#r.observe(this.#n):e===`unreachable`?this.#u(`unreachable`):e===`failed`?this.#u(`failed`):this.#u(this.#t.length===0?`empty`:`nothing`)}}#u(e){let{text:t}=this.#e;this.#n.className=`list-end ${e}`,this.#n.hidden=e===`nothing`,this.element.classList.toggle(`is-empty`,e===`empty`);let n={loading:[a(`div`,{class:`loading-spinner`,role:`img`,label:t.loading})],nothing:[],failed:[a(`div`,{role:`alert`},this.#a)],empty:[_g(),...e_(t)],unreachable:[a(`div`,{role:`alert`},t.unreachable),a(`button`,{type:`button`,class:`secondary-button`,onclick:()=>{this.#l()}},t.retry)]};this.#n.replaceChildren(...n[e])}},n_=class{#e;#t=a(`span`,{});#n=a(`small`,{},`sats`);input=a(`input`,{type:`text`,name:`amount`,inputMode:`numeric`,autocomplete:`off`,maxLength:14});element;constructor(e,t){this.#e=t;let{input:n}=this;n.setAttribute(`aria-label`,e),this.#t.setAttribute(`aria-hidden`,`true`),this.element=a(`label`,{class:`sats`},a(`span`,{class:`typed`},this.#t,n),this.#n),n.addEventListener(`input`,e=>{e.isComposing||this.#r(),this.#i(),t()}),n.addEventListener(`compositionend`,()=>{this.#r(),this.#i(),t()})}get sats(){return function(e){let t=e.normalize(`NFKC`).replaceAll(s,``).replace(/\s/g,``);return/^\d+$/.test(t)?Number(t):NaN}(this.input.value)}set sats(e){this.input.value=c(e),this.#i(),this.#e()}#r(){let{input:e}=this,{sats:t}=this;if(Number.isNaN(t))return;let n=(e.value.slice(e.selectionEnd??e.value.length).normalize(`NFKC`).match(/\d/g)??[]).length,r=c(t);if(r===e.value)return;let i=r.length;for(let e=n;e>0&&i>0;i--)/\d/.test(r[i-1])&&e--;e.value=r,e.setSelectionRange(i,i)}#i(){this.#t.textContent=this.input.value,this.#n.textContent=l(this.sats),this.element.classList.toggle(`is-long`,this.input.value.length>7)}},r_=8,i_=e=>e>=1e3?`${e/1e3}k`:String(e),a_=class{#e;#t;#n;#r=a(`span`,{class:`knob`});element;constructor(e,t,n){this.#e=n,this.#t=t,this.#n=j.map(e=>{let t=a(`input`,{type:`radio`,name:`scale`,value:String(e),label:`${c(e)} ${l(e)}`});return t.addEventListener(`change`,()=>n(e)),t}),this.element=a(`fieldset`,{class:`scale`},a(`legend`,{class:`said`},e),...this.#n.map((e,t)=>a(`label`,{class:`stop ${this.#i(j[t])}`},e,a(`span`,{},i_(j[t])))),this.#r),this.element.style.setProperty(`--stops`,String(j.length)),this.#a()}show(e){this.#n.forEach((t,n)=>t.checked=j[n]===e),this.#r.hidden=!(e>0),!this.#r.hidden&&(this.#r.className=`knob ${this.#i(e)}`,this.#r.style.setProperty(`--at`,String(function(e){let t=j.findIndex(t=>e<t);if(t===0)return 0;if(t===-1)return j.length-1;let[n,r]=[j[t-1],j[t]];return t-1+Math.log(e/n)/Math.log(r/n)}(e))))}#i(e){return this.#t&&un.find(([t])=>e>=t)?.[1]||``}#a(){let{element:e}=this,t,n=!1;e.addEventListener(`pointerdown`,e=>{t=e.isPrimary&&e.button===0?e.clientX:void 0,n=!1}),e.addEventListener(`pointermove`,r=>{if(t===void 0||!r.isPrimary)return;if(r.buttons===0)return void(t=void 0);if(!n&&Math.abs(r.clientX-t)<r_)return;n=!0,e.setPointerCapture(r.pointerId);let{left:i,width:a}=e.getBoundingClientRect(),o=Math.floor((r.clientX-i)/a*j.length),s=j[Math.min(Math.max(o,0),j.length-1)];this.#n[j.indexOf(s)].checked||this.#e(s)});for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,()=>{t=void 0,setTimeout(()=>n=!1)});e.addEventListener(`click`,e=>{n&&e.detail>0&&e.preventDefault()},{capture:!0})}},o_=3e4,s_,c_=class{#e;#t=dg(36);#n=a(`b`,{class:`sender-name`,tabIndex:-1});#r=a(`span`,{class:`sender-hint`});#i=a(`button`,{type:`button`,class:`show-me`,onclick:()=>{this.#h()}});element;#a=!0;#o=!1;#s=!1;#c;#l;#u=!1;#d;#f;constructor(e){this.#e=e,this.element=a(`div`,{class:`you`},this.#t,a(`div`,{class:`sender`},this.#n,this.#r),this.#i),e.signal.addEventListener(`abort`,()=>this.#d?.()),this.#v()}update(e){let t=this.#e.account(),n=t?t.pubkey:this.#e.allowExtension?s_:void 0,r=this.#e.allowExtension&&!!window.nostr?.getPublicKey;e===this.#a&&r===this.#o&&n===this.#l||(this.#a=e,this.#o=r,n!==this.#l&&this.#p(n),this.#v())}showExtension(e){s_=e,this.update(this.#a)}#p(e){let{profiles:t,relays:n,signal:r}=this.#e;this.#l=e,this.#d?.(),this.#d=void 0,e&&!r.aborted&&(this.#u=!0,this.#d=t.watch(e,()=>this.#v()),t.load(e,n,{fast:!0,preferRelays:n.length>0}).then(()=>{e===this.#l&&(this.#u=!1,this.#v())}))}get#m(){let e=this.#o||!!this.#e.account();if(!(this.#a&&e))return this.#l?this.#e.logIn?`change`:void 0:this.#o?`showName`:this.#e.logIn?`logIn`:void 0}async#h(){let e=this.#m;if(!(this.#s||!e)){this.#_(!0);try{await(e===`showName`?this.#g():this.#e.logIn()),this.#c=void 0}catch{this.#c=e}this.#_(!1),this.#v()}}async#g(){let e=async()=>{let e=await window.nostr.getPublicKey();if(!/^[0-9a-f]{64}$/.test(e))throw Error(`no public key`);if(s_)return;let t=this.#i.getRootNode().activeElement===this.#i;this.showExtension(e),t&&this.#n.focus()},t=new Promise((e,t)=>setTimeout(t,o_));await Promise.race([e(),t])}#_(e){this.#s=e,this.#i.setAttribute(`aria-disabled`,String(e))}#v(){let{text:e,profiles:t}=this.#e,n=this.#a?void 0:this.#l,r=n?t.get(n):void 0,i=n!==void 0&&!r&&this.#u,a=this.#m,o=this.#a?e.anonymousSender:e.you;this.#n.textContent=i?`...`:n?r?.name??e.nameless:o,this.#n.title=r?.name??``,this.#n.classList.toggle(`skeleton`,i),this.#r.textContent=n&&!r?.name?up(ht(n)):a===`showName`?e.extensionAccount:e.preview;let s=a===`logIn`;this.#r.hidden=s,this.element.classList.toggle(`is-nobody`,s),this.#i.hidden=!a;let c=a!==void 0&&a===this.#c;this.#i.textContent=a?c?e.retry:e[a]:``,a===`change`&&!c?this.#i.setAttribute(`aria-label`,e.changeAccount):this.#i.removeAttribute(`aria-label`),r?.picture!==this.#f&&(this.#f=r?.picture,fg(this.#t,r?.picture))}},l_=class{#e;#t;#n=dg(40);#r=a(`a`,{class:`recipient-name skeleton`,target:`_blank`,rel:`noopener noreferrer`},`...`);#i=a(`div`,{class:`recipient-address`});recipient;#a;#o;#s=a(`textarea`,{class:`comment`,name:`comment`,rows:2,maxLength:300});#c;#l;#u=a(`input`,{type:`checkbox`,name:`anonymous`});#d=a(`label`,{class:`check`,hidden:!0},this.#u);#f=a(`input`,{type:`checkbox`,name:`confirm`});#p=a(`div`,{class:`consent`,hidden:!0});#m;#h=a(`p`,{class:`error`,role:`alert`});#g=a(`span`);#_=a(`button`,{type:`submit`,class:`zap-button wide`,disabled:!0},sm(),this.#g);#v=a(`p`,{hidden:!0});#y=a(`p`,{role:`status`});#b;#x=!1;#S;#C;#w=!1;#T;#E=!1;#D=!1;element;constructor(e){this.#e=e;let t=this.#t=e.text;this.recipient=a(`div`,{class:`recipient`},this.#n,a(`div`,{},a(`small`,{},t.sendTo),this.#r,this.#i)),this.#o=new n_(t.amount,()=>this.#N()),this.#l=new a_(t.pickAmount,e.amountColors,e=>{this.#D=!0,this.#o.sats=e}),this.#s.placeholder=t.comment,this.#s.setAttribute(`aria-label`,t.comment),this.#a=new c_({...e,logIn:e.logIn?()=>this.#k():void 0}),this.#c=a(`div`,{class:`card draft`},a(`div`,{class:`card-top`},this.#a.element,this.#o.element),this.#s),this.#d.append(t.anonymous),this.#u.checked=e.anonymous,this.#u.addEventListener(`change`,()=>this.#N()),this.#f.addEventListener(`change`,()=>this.#N()),this.#s.addEventListener(`input`,()=>this.#M()),this.#m=a(`div`,{class:`fields`},this.#c,this.#l.element,this.#d,this.#p),this.element=a(`form`,{class:`send-view`,noValidate:!0},e.about,this.#m,this.#h,this.#_,a(`button`,{type:`button`,class:`wide list-button`,onclick:()=>e.onList()},t.seeReceived),a(`div`,{class:`fine`},this.#v,this.#y)),this.element.addEventListener(`input`,()=>this.#D=!0),this.element.addEventListener(`submit`,e=>{e.preventDefault(),this.#O()}),this.#o.sats=ln,this.refresh()}async#O(){if(this.#_.disabled)return;let e=this.#A();e&&(this.#w=!0,this.#h.textContent=``,this.#N(),await this.#e.onSubmit(e),this.#w=!1,this.#T=void 0,this.#N(),this.#h.textContent&&this.#_.focus())}async#k(){if(!this.#e.logIn)return;let e=this.#e.account()?.pubkey;await this.#e.logIn();let t=this.#e.account()?.pubkey;t&&t!==e&&!this.#w&&(this.#u.checked=!1),this.refresh(),this.#N()}refresh(){if(this.#w)return;let e=!!(this.#e.account()??(this.#e.allowExtension&&window.nostr));e===this.#E?this.#a.update(this.#j):(this.#E=e,e&&this.#D&&(this.#u.checked=!0),this.#d.hidden=!e,this.#N())}showProgress(e){this.#T=e,this.#N()}showExtension(e){this.#a.showExtension(e)}reset(){this.#o.sats=ln,this.#s.value=``,this.#s.style.height=``,this.#D=!1}setRecipient(e){this.#C=e,this.#r.href=`https://njump.me/${e}`}setProfile(e){this.#r.classList.remove(`skeleton`),this.#r.textContent=e.name??this.#t.nameless,this.#r.title=e.name??``,fg(this.#n,e.picture)}setProvider(e){this.#S=e,this.#i.textContent=e?.label??``,e&&(this.#h.textContent=``),this.#N()}showSplit(e){this.#v.textContent=this.#t.split(e),this.#v.hidden=!1}awaitCheck(){this.#x=!0,this.#N()}setDoubt(e){let{doubts:t,confirmContact:n}=this.#t;if(this.#x=!1,e!==this.#b&&(this.#f.checked=!1),this.#b=e,this.#p.hidden=!e,e){let r=a(`label`,{class:`check`},this.#f,n);this.#p.replaceChildren(a(`p`,{},t[e]),r)}this.#N()}focus(){return window.matchMedia(`(hover: hover) and (pointer: fine)`).matches?(this.#o.input.select(),this.#o.input.focus(),!0):!1}showError(e){this.#r.classList.remove(`skeleton`),this.#r.textContent===`...`&&(this.#r.textContent=this.#C?this.#t.nameless:``),!this.#S&&this.#C&&(this.#i.textContent=up(this.#C)),this.#h.textContent=e}clearError(){this.#h.textContent=``}#A(){let{sats:e}=this.#o,{minMsats:t,maxMsats:n}=this.#S??{minMsats:1e3,maxMsats:1/0};if(!Number.isInteger(e)||!Number.isSafeInteger(e*1e3)||e<1)this.showError(this.#t.wholeSats);else if(e*1e3<t||e*1e3>n){let e=c(Math.ceil(t/1e3)),r=c(Math.floor(n/1e3));this.showError(this.#t.range(e,r))}else return{msats:e*1e3,comment:this.#s.value.trim(),anonymous:this.#j}}get#j(){return!this.#E||this.#u.checked}#M(){this.#s.clientWidth!==0&&(this.#s.style.height=`auto`,this.#s.style.height=`${this.#s.scrollHeight}px`)}#N(){let{sats:e}=this.#o;this.#l.show(e),this.#c.className=[`card draft`,...fn(e,this.#e.amountColors)].join(` `),this.#M();let t=!this.#p.hidden&&!this.#f.checked;this.#_.disabled=this.#w||!this.#S||this.#x||t,this.#_.classList.toggle(`busy`,this.#w),this.#m.inert=this.#w;let{gettingInvoice:n,checkingRecipient:r,zapAmount:i,zap:a,publicNamed:o,publicAnonymous:s}=this.#t;this.#a.update(this.#j);let l=this.#j?s:o;this.#y.textContent!==l&&(this.#y.textContent=l);let u=e>0?i(c(e)):a,d=this.#x&&this.#S!==void 0;this.#g.textContent=this.#w?this.#T??n:d?r:u}},u_=/^[0-9a-f]{64}$/i,d_,f_=class{#e=new AbortController;#t=a(`div`);#n;#r=a(`button`,{type:`button`,class:`back-button`},om(`arrow-left`,`M20 12H5m7-7-7 7 7 7`,!0));#i=a(`button`,{type:`button`,class:`zap-button wide`},sm());#a=a(`h2`,{id:`title`});#o=a(`p`,{class:`notice`,role:`status`});#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;#v;#y;#b;#x;#S;#C;#w;#T=0;#E;#D;#O=!1;#k;#A;constructor(e,{place:t=document.body,onReceipt:n}={}){let r=this.#f=e.to?sp(e.to):void 0,i=ip(e.target);if(e.signer&&typeof e.signer.signEvent!=`function`)throw Error(`Invalid signer`);let o=e.signer?.pubkey;if(o!==void 0&&!u_.test(o))throw Error(`Invalid signer pubkey`);let{client:s,profiles:c,cache:l}=Y(),{signal:u}=this.#e,d=ac(e.lang),f=this.#l=oc(d),p=e.theme??im(t);d_?.close(),this.#b=e.signer?{pubkey:o?.toLowerCase(),signEvent:t=>e.signer.signEvent(t)}:void 0,this.#x=!this.#b&&e.login!==!1;let m=this.#x?pf??=new ff:void 0;m&&(m.look={language:d,theme:p});let g=function(e,t){if(!/^wss?:/i.test(e.trim())||t)try{return gf(e,t)}catch{}}(e.target,r),_=ap(e.target,r),v=q(e.relays??[]);this.#u=v.length>0?v:sn,this.#d=g?rr(g.receiptFilter,v,r):void 0;let y=this.#d?l.getFeed(this.#d,3e5):void 0;this.#k=y,this.#A=this.#u.some(e=>!y?.relays.includes(e)),this.#m=new au(s,this.#u,u);let b=e.amountColors??!0;this.#h=new ru(s,_,this.#u,e=>{this.#V(e),n?.(e)},y);let ee=i.type===`profile`?new mp(s,this.#u,u,l):void 0;this.#_=new t_({feed:this.#h,profiles:c,relays:v,references:ee,checkNames:!0,amountColors:b,text:f,language:d,signal:u,onPageLoaded:()=>this.#L()}),this.#v=new l_({text:f,anonymous:e.anonymous??!1,amountColors:b,profiles:c,relays:v,signal:u,account:()=>this.#z(),allowExtension:!this.#b,logIn:m?()=>m.open((this.#D=new AbortController).signal):void 0,onSubmit:e=>this.#B(e),onList:()=>this.#N(`list`),about:this.#j(e.heading,i,r!==void 0)});let x=e.signer?.getPublicKey;if(this.#b&&!this.#b.pubkey&&x){let t=this.#b;Promise.resolve().then(()=>x.call(e.signer)).then(e=>{u.aborted||t.pubkey||typeof e!=`string`||!u_.test(e)||(t.pubkey=e.toLowerCase(),this.#v.refresh())},()=>{})}r&&i.type===`relay`&&this.#v.awaitCheck(),this.#y=new og(f,b,()=>{this.#P(`list`),this.#v.reset(),this.#I(f.sent),this.#H()});let{profile:S}=e,C=S?.kind===0&&c.offer(S);this.#g=new dp({client:s,profiles:c,cache:l,target:_,event:e.event,profileId:C?S.id:void 0,pubkey:r,relays:v,force:!0,signal:u,listener:{onPubkey:e=>{this.#p=e,this.#v.setRecipient(ht(e))},onProfile:e=>this.#v.setProfile(e),onProvider:(e,t)=>{this.#v.setProvider(e),this.#_.setPayee(e&&{pubkey:t,signer:e.nostrPubkey}),e&&this.#L()},onRelayList:(e,t)=>{if(v.length>0)return;let n=rf(e);this.#m.setInbox(t,n),this.#h.addRelays(n)&&(this.#O?this.#_.resume():this.#A=!0),ee?.addRelays(nf(e))},onSplit:e=>this.#v.showSplit(e),onDoubt:e=>this.#v.setDoubt(e),onError:e=>{this.#v.setProvider(void 0),this.#v.showError(lc(e,f)),this.#_.setPayee(null)}}}),this.#s={list:a(`div`,{class:`view`},this.#_.element,a(`div`,{class:`footer`},this.#i)),send:a(`div`,{class:`view`},this.#v.element),invoice:a(`div`,{class:`view`},this.#y.element)};for(let e of Object.values(this.#s))e.tabIndex=-1;let w=f.titleTo(i.label);this.#c={list:{title:e.heading?.trim()||f.received,below:a(`p`,{class:`zapped`},p_(i))},send:{title:w,isHidden:!0,below:this.#v.recipient},invoice:{title:f.payment,below:a(`p`,{class:`zapped`},w)}},this.#n=this.#M(p,d),h(this.#n,e.color),this.#P(e.view??`send`),this.#C=setInterval(()=>{this.#v.refresh(),this.#y.refresh()},300),this.#x&&u.addEventListener(`abort`,function(e){return rn.add(e),()=>{rn.delete(e)}}(()=>this.#v.refresh())),d_=this,document.body.append(this.#t),this.#n.showModal(),this.#H(),this.#s.list.hidden||this.#F()}close(){this.#n.close(),this.#U()}#j(e,t,n){let r=e?.trim(),i=t.type===`profile`&&!n;if(r||!i)return a(`div`,{class:`about`},r?a(`strong`,{},r):void 0,i?void 0:a(`p`,{class:`zapped`},p_(t,this.#l.titleTo(t.label))))}#M(e,t){let n=a(`button`,{type:`button`,class:`close-button`,label:this.#l.close},om(`cross`,`m5 5 14 14M19 5 5 19`,!0));this.#r.setAttribute(`aria-label`,this.#l.back),this.#i.append(this.#l.zap);let r=a(`dialog`,{class:`look dialog ${e}`,lang:t},a(`header`,{},this.#r,a(`div`,{class:`heading`},this.#a,...Object.values(this.#c).map(({below:e})=>e)),n),this.#o,...Object.values(this.#s),a(`p`,{class:`site-link`},a(`a`,{href:hn,target:`_blank`,rel:`noopener noreferrer`},`anyzap v1.3.1`)));r.setAttribute(`aria-labelledby`,`title`),this.#t.attachShadow({mode:`open`}).append(a(`style`,{},gp+em+_p),r);let{signal:i}=this.#e;n.addEventListener(`click`,()=>this.close()),this.#r.addEventListener(`click`,()=>this.#N(`send`)),this.#i.addEventListener(`click`,()=>{this.#g.retry()&&(this.#m.reset(),this.#v.clearError()),this.#P(`send`),this.#H()});let o=performance.now(),s=!1;r.addEventListener(`pointerdown`,e=>{s=e.target===r&&performance.now()-o>500}),r.addEventListener(`click`,e=>{e.target===r&&s&&this.close()}),r.addEventListener(`close`,()=>this.#U()),window.addEventListener(`popstate`,()=>this.close(),{signal:i});let c=0;return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?c=Date.now():this.#h.isListening&&this.#h.listen({reconnect:Date.now()-c>3e3})},{signal:i}),r}#N(e){this.#s.invoice.hidden||this.#R(void 0),this.#T++,this.#E?.abort(),this.#D?.abort(),this.#P(e),this.#H()}#P(e){for(let[t,n]of Object.entries(this.#s))n.hidden=t!==e;for(let[t,{below:n}]of Object.entries(this.#c))n.hidden=t!==e;let{title:t,isHidden:n}=this.#c[e];this.#a.textContent=t,this.#a.className=`dialog-title${n?` said`:``}`,this.#n.classList.toggle(`is-list`,e===`list`),this.#r.hidden=e!==`invoice`,e!==`list`&&this.#I(``),e!==`invoice`&&this.#y.clear(),e===`send`&&this.#m.prepare(),e===`list`&&this.#n.open&&this.#F()}#F(){if(this.#O)return;this.#O=!0;let e=this.#k;for(let t of e?.receipts??[])this.#_.add(t);let t=e&&!this.#A&&(e.isDone||e.receipts.length>0);this.#_.start(t?{seeded:!0,isDone:e.isDone}:void 0),this.#h.isListening||this.#h.listen(e?{since:Math.floor(e.cachedAt/1e3)-nu}:void 0)}#I(e){this.#o.textContent=e}#L(){if(!this.#d||!this.#O)return;let e=this.#h.snapshot();if(!e)return;let t=this.#p??this.#f;Y().cache.setFeed(this.#d,{...e,recipient:t},e.cachedAt)}#R(e){this.#S=e,clearInterval(this.#w),e||this.#O?this.#h.expectFrom(e?.recipient):this.#h.stopListening(),e&&(this.#w=setInterval(()=>this.#h.listen(),1e4))}#z(){return this.#b??(this.#x?an():void 0)}async#B({msats:e,comment:t,anonymous:n}){let r=++this.#T;this.#D?.abort();let i=this.#z(),a=()=>r!==this.#T||this.#e.signal.aborted;try{let{target:r,pubkey:o,provider:s}=await this.#g.settled(),c=await this.#m.relays();if(a())return;let l=async l=>{let u=_l({target:r,recipient:o,address:l,kind:this.#g.event?.kind??r.kind,msats:e,comment:t,relays:c,lnurl:s.lnurl}),d;if(!n&&!this.#b&&this.#z()?.pubkey!==i?.pubkey)throw new W(`notSigned`);if(n)d=eu(u);else{this.#v.showProgress(i?.waiting?.());let{signal:e}=this.#E=new AbortController,t=new Promise(t=>e.addEventListener(`abort`,()=>t(void 0)));(d=await Promise.race([tu(u,i,e),t]))&&!i&&this.#v.showExtension(d.pubkey),d&&this.#b&&!this.#b.pubkey&&(this.#b.pubkey=d.pubkey,this.#v.refresh())}if(d&&!a())return this.#v.showProgress(void 0),ul(s,d,e)},u=!!(r.strictAddress&&gc(s)),d;try{d=await l(u?r.strictAddress:r.address)}catch(e){if(e instanceof W&&e.code===`notAZap`&&!u&&r.strictAddress&&!a())(d=await l(r.strictAddress))&&_c(s);else throw e}if(!d||a())return;this.#R({bolt11:d.toLowerCase(),providerKey:s.nostrPubkey,recipient:o}),this.#P(`invoice`),this.#y.show({bolt11:d,msats:e,payee:s.label}),this.#H()}catch(e){a()||this.#v.showError(lc(e,this.#l))}}#V(e){this.#d&&Y().cache.addReceipt(this.#d,e),this.#_.add(e);let t=this.#S;if(t&&e.invoice===t.bolt11&&e.signer===t.providerKey){if(this.#R(void 0),!this.#s.send.hidden){this.#I(this.#l.arrived);return}this.#s.invoice.hidden||(this.#P(`list`),this.#v.reset()),this.#I(this.#l.arrived),this.#_.highlight(e),this.#H()}}#H(){!this.#s.send.hidden&&this.#v.focus()||(this.#s.list.hidden?Object.values(this.#s).find(e=>!e.hidden)?.focus():this.#_.element.focus())}#U(){this.#e.signal.aborted||(d_===this&&(d_=void 0),clearInterval(this.#w),clearInterval(this.#C),this.#y.clear(),this.#e.abort(),this.#E?.abort(),this.#D?.abort(),this.#h.close(),this.#t.remove())}};function p_({label:e,link:t},n=e){return a(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,title:e},n)}var m_=`/* The widget in somebody else's page. It takes that page's font and text color. */

:host {
  display: block;
}

:host([hidden]) {
  display: none !important;
}

.look {
  font-size: 15px;
  font-style: normal;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: normal;
  text-align: start;
  text-indent: 0;
  text-shadow: none;
  text-transform: none;
  white-space: normal;
  word-break: normal;

  /* The page named its look itself, so its text color may not fit. */
  &.is-named {
    color: #0f0f0f;

    &.dark {
      color: #f1f1f2;
    }
  }
}

.theme-sensor {
  position: absolute;
  transition: color 1ms;
}

/* The list */

.list-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 12px;
  overflow-wrap: anywhere;

  & strong {
    font-size: 18px;
    font-weight: 900;
  }
}

/* As high as two cards, so that the page doesn't move if there is nothing to show after all. */
.waiting,
.message,
.empty {
  height: 110px;
}

.waiting {
  display: grid;
  gap: 6px;

  & span {
    border-radius: 6px;
    background: var(--plain);
    animation: skeleton 1.6s ease-in-out infinite alternate;
  }
}

.message,
.empty {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 20px;
  height: auto;
  min-height: 110px;
  padding: 12px 16px;
  border-radius: 6px;
  background: var(--plain);
  font-weight: 700;
  text-align: center;
  overflow-wrap: anywhere;
}

.empty {
  & .waiting-bolt {
    /* Somebody may be reading next to it, so it rests after a while. */
    --loops: 3;

    width: 42px;
  }

  & .invitation {
    font-size: 14px;
    font-weight: 400;
    opacity: 0.75;
  }
}

.list-foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  & > * {
    margin-top: 6px;
  }
}

.more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 44px;
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 700;

  &:hover {
    background: var(--plain);
  }

  &.quiet {
    font-weight: 400;
    text-decoration: underline;
  }

  &[aria-disabled="true"] {
    opacity: 0.65;
    cursor: progress;
  }
}

/* One row */

.row {
  display: flex;
  align-items: center;
  gap: 8px;

  & .zap-button {
    flex-shrink: 0;
    min-height: 34px;
    padding: 6px 12px 6px 9px;
    border-radius: 5px;
    font-size: 14px;
  }
}

/*
 * What doesn't fit wraps to a second line, which is cut off. So the row never pushes the page down.
 * Those in the first line then share the room that is left. If all fit, none is left to share.
 * If one more nearly fits, page-row.ts sets --squeeze, up to 1, to move them closer together.
 */
.supporters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
  height: 34px;
  padding: 0;
  border-radius: 5px;
  overflow: hidden;
  text-align: start;
}

.is-measuring .chip {
  flex-grow: 0;
}

.chip {
  display: inline-flex;
  flex-grow: 1;
  align-items: center;
  justify-content: center;
  gap: calc(6px - 3px * var(--squeeze, 0));
  height: 34px;
  padding: 0 calc(9px - 5px * var(--squeeze, 0)) 0 calc(5px - 3px * var(--squeeze, 0));
  border-radius: 5px;
  background: var(--top, var(--plain));
  color: var(--on-top, inherit);
  font-size: 14px;
  font-weight: 800;
  white-space: nowrap;

  & .avatar {
    width: 24px;
    height: 24px;
  }
}
`,h_=(e,t)=>e.length===t.length&&e.every(({id:e},n)=>e===t[n]),g_=class{#e;#t=new Map;#n=a(`ul`,{class:`cards`,hidden:!0});#r=a(`div`,{class:`waiting`},a(`span`),a(`span`));#i=a(`p`,{hidden:!0});#a=a(`span`);#o=om(`chevron-down`,`m5 9 7 7 7-7`,!0);#s=a(`button`,{type:`button`,class:`more`,hidden:!0,onclick:()=>this.#m()},this.#a,this.#o);#c;#l=a(`p`,{class:`said`,role:`status`});element;#u=5;#d=[];#f;#p;constructor(e){this.#e=e;let{text:t}=e.card;this.#n.setAttribute(`aria-label`,t.received),this.#n.setAttribute(`role`,`list`),this.#c=a(`button`,{type:`button`,class:`more quiet`,hidden:!0,onclick:()=>e.onOpen()},t.openUnverified),this.element=a(`div`,{},this.#n,this.#r,a(`div`,{class:`list-foot`},this.#i,this.#s,this.#c),this.#l)}get limit(){return this.#u}update(e){this.#f=e;let{text:t}=this.#e.card,{verified:n,hasUnverified:r,state:i,failure:o}=e,s=n.slice(0,this.#u);h_(s,this.#d)||(this.#h(s),this.#d=s.map(({id:e})=>e));let c=i===`unreachable`||i===`failed`,l=i===`unreachable`?t.unreachable:i===`failed`?o:``;if(this.#n.hidden=s.length===0,this.#r.hidden=s.length>0,s.length>0)this.#r.className!==``&&(this.#r.className=``,this.#r.replaceChildren());else if(i===`loading`)this.#r.className!==`waiting`&&(this.#r.className=`waiting`,this.#r.replaceChildren(a(`span`),a(`span`)));else if(c||r){let e=c?l:t.noneVerified;(this.#r.className!==`message`||this.#r.textContent!==e)&&(this.#r.className=`message`,this.#r.replaceChildren(e))}else this.#r.className!==`empty`&&(this.#r.className=`empty`,this.#r.replaceChildren(_g(),a(`div`,{},...e_(t))));this.#i.hidden=!c||s.length===0,this.#i.textContent=this.#i.hidden?``:l;let u=i===`loading`,d=this.#s.matches(`:focus`),f=i===`unreachable`;if(u||(this.#s.hidden=!(f||i===`more`||n.length>s.length)),this.#s.setAttribute(`aria-disabled`,String(u)),this.#a.textContent=u?t.loading:f?t.retry:t.more,this.#o.toggleAttribute(`hidden`,u||f),this.#c.hidden=!r||!this.#s.hidden&&s.length>0,u||this.#p===void 0)return;let p=this.#n.children[this.#p];this.#p=void 0,this.#l.textContent=t.showing(s.length),d&&this.#s.hidden&&(p?.querySelector(`a`)??this.#c).focus()}#m(){let e=this.#f;if(!e||e.state===`loading`)return;this.#p=this.#n.childElementCount;let{verified:t,state:n}=e;if(n===`unreachable`)return this.#e.onMore();this.#u=Math.min(this.#u,t.length)+10,t.length>this.#u||n===`end`?this.update(e):this.#e.onMore()}#h(e){let t=e.map(e=>this.#t.get(e.id)??this.#g(e));for(let[e,{element:n}]of t.entries()){let t=this.#n.children[e];t!==n&&this.#n.insertBefore(n,t??null)}for(;this.#n.childElementCount>t.length;)this.#n.lastElementChild.remove()}#g(e){let t=new pg(e,this.#e.card);return t.setVerified(!0),this.#t.set(e.id,t),t}},__=11,e1=class{limit=10;element;#e;#t=new Map;#n;#r=[];#i=!1;#a=0;constructor(e,t){this.#e=e,this.#n=a(`span`,{class:`said`},e.text.openList),this.element=a(`button`,{type:`button`,class:`supporters`,hidden:!0,onclick:t});let n=new ResizeObserver(()=>{cancelAnimationFrame(this.#a),this.#a=requestAnimationFrame(()=>this.#o())});n.observe(this.element),e.signal.addEventListener(`abort`,()=>{n.disconnect(),cancelAnimationFrame(this.#a)})}update({verified:e}){let t=e.slice(0,this.limit);h_(t,this.#r)||(this.#r=t.map(({id:e})=>e),this.element.replaceChildren(...t.map(e=>this.#s(e)),this.#n)),this.element.hidden=e.length===0,this.#o(),!this.#i&&!this.element.hidden&&(this.#i=!0,document.fonts.ready.then(()=>this.#o()))}#o(){let{element:e}=this;e.style.removeProperty(`--squeeze`),e.classList.add(`is-measuring`);let t=getComputedStyle(e),n=parseFloat(t.width),r=parseFloat(t.columnGap),i=-r,a=0,o=0;for(let t of e.querySelectorAll(`.chip`)){i+=r+parseFloat(getComputedStyle(t).width),a++;let e=i+.5-n;if(e>.5){e<=a*__&&(o=e/(a*__));break}}e.classList.remove(`is-measuring`),o&&e.style.setProperty(`--squeeze`,String(o))}#s({id:e,sender:t,msats:n}){let r=this.#t.get(e);if(r)return r;let{profiles:i,relays:o,amountColors:s,text:c,signal:d}=this.#e,f=dg(24),p=a(`span`,{class:`chip ${s&&un.find(([e])=>n/1e3>=e)?.[1]||``}`},f,u(n),a(`span`,{class:`said`},` ${l(u(n))}`)),m=e=>{f.alt=e,p.title=e};if(m(t?c.nameless:c.anonymousSender),t){let e=i.watch(t,e=>{m(e.name??c.nameless),fg(f,e.picture)});d.addEventListener(`abort`,e),i.load(t,o,{fast:!0,preferRelays:o.length>0})}return this.#t.set(e,p),p}},t1=class{#e;#t;#n;#r;#i=new AbortController;#a;#o;#s;#c;#l;#u;#d;#f;#p;#m=[];#h;#g=!1;#_=!1;#v;#y=[];#b=new Set;#x;#S=()=>{};#C=new Promise(e=>this.#S=e);#w=`loading`;#T=``;#E=!1;#D;#O=!1;constructor(e,t,n){this.#e=e,this.#t=n,this.#n=ac(n.lang);let r=this.#r=oc(this.#n);this.#s=q(n.relays??[]),this.#o=this.#s.length>0?this.#s:sn;let i=e.getAttribute(`show`),o=i===`row`,s=this.#j(o?r.zapShort:r.zap,i===`button`?n.view:`send`),c=()=>this.#k(`list`),l=a(`div`,{lang:this.#n});i===`button`?l.append(s):o?(this.#a=new e1(this.#M(),c),l.append(a(`div`,{class:`row`},this.#a.element,s))):(this.#a=new g_({card:this.#M(),onMore:()=>{this.#z()},onOpen:c}),l.append(a(`div`,{class:`list-head`},a(`strong`,{},r.received),s),this.#a.element));let u=()=>l.className=`look ${this.#A}${n.theme?` is-named`:``}`;u(),l.append(function(e){let t=a(`span`,{class:`theme-sensor`});return t.setAttribute(`aria-hidden`,`true`),t.addEventListener(`transitionend`,e),t}(u)),h(l,n.color),t.replaceChildren(a(`style`,{},gp+em+m_),l),this.#a&&this.#N()}close(){this.#i.abort()}open(e=this.#t.view){let{signer:t,login:n}=this.#e,r=this.#h?.target?.type===`event`?this.#h.event:void 0;return new f_({...this.#t,view:e,event:r,signer:t??void 0,login:n},{place:this.#e,onReceipt:e=>this.#V(e)})}#k(e){try{this.open(e)}catch(e){console.error(`[anyzap]`,e)}}get#A(){return this.#t.theme??im(this.#e)}#j(e,t){let n=a(`slot`),r=a(`span`,{},e),i=sm(),o=()=>{let e=this.#e.textContent?.trim();r.hidden=!!e,i.toggleAttribute(`hidden`,!!e?.includes(`⚡`))};return n.addEventListener(`slotchange`,o),o(),a(`button`,{type:`button`,class:`zap-button`,onclick:()=>this.#k(t)},i,r,n)}#M(){let{client:e,profiles:t,cache:n}=Y(),{signal:r}=this.#i;return ip(this.#t.target).type===`profile`&&(this.#c=new mp(e,this.#o,r,n)),{profiles:t,relays:this.#s,references:this.#c,checkNames:!1,amountColors:this.#t.amountColors??!0,text:this.#r,language:this.#n,signal:r}}#N(){let e=new IntersectionObserver(t=>{t.some(e=>e.isIntersecting)&&(e.disconnect(),this.#P())},{rootMargin:`200px`});e.observe(this.#e),this.#i.signal.addEventListener(`abort`,()=>e.disconnect())}#P(){let{profiles:e,cache:t}=Y(),{target:n,to:r}=this.#t,i=this.#d=r?sp(r):void 0,a=function(e,t){if(!/^wss?:/i.test(e.trim())||t)try{return gf(e,t)}catch{}}(n,i);this.#f=ap(n,i),this.#u=a?rr(a.receiptFilter,this.#s,i):void 0;let o=this.#u?t.getFeed(this.#u,864e5):void 0;if(o){for(let e of[...o.receipts,...o.shown??[]])this.#B(e)&&this.#y.push(e);this.#y.sort((e,t)=>t.createdAt-e.createdAt);let n=i??o.recipient??(a&&a.type!==`event`?a.pubkey:void 0),r=n?e.get(n):void 0,s=r?rl(r):void 0,c=s?function(e,t){let n=sl.get(e.url);if(n&&n.expiresAt>Date.now())return n.provider;let r=t?.getProvider(e.url,216e5);return r&&sl.set(e.url,{provider:r,expiresAt:Date.now()+al}),r}(s,t):void 0,l=o.payee?.pubkey===(i??o.payee?.pubkey)?o.payee:void 0,u=n&&c?{pubkey:n,signer:c.nostrPubkey}:l,d=Date.now()-o.cachedAt<3e5;if(d&&(this.#p=o),d&&!o.isPartial){if(u){this.#x=u,this.#S(),this.#w=o.isDone?`end`:`more`,this.#E=!0,this.#U();return}this.#v=o.isDone?`end`:`more`,this.#I();return}u&&(this.#x=u,this.#S(),this.#E=!0,this.#_=!0,this.#U())}this.#F(this.#p),this.#I(),this.#z(!0)}#F(e){if(this.#l)return this.#l;let{client:t}=Y(),n=this.#l=new ru(t,this.#f,this.#o,e=>this.#V(e),e);return this.#i.signal.addEventListener(`abort`,()=>n.close()),n.addRelays(this.#m),n}#I(){if(this.#g)return;this.#g=!0;let{client:e,profiles:t,cache:n}=Y(),{signal:r}=this.#i,i=this.#s.length>0;this.#h=new dp({client:e,profiles:t,cache:n,target:this.#f,pubkey:this.#d,relays:this.#s,force:!1,fast:i,preferRelays:i,signal:r,listener:{onProvider:(e,t)=>{e&&this.#L({pubkey:t,signer:e.nostrPubkey})},onRelayList:e=>{this.#s.length>0||(this.#c?.addRelays(nf(e)),this.#m=rf(e),this.#l?.addRelays(this.#m)&&(this.#w===`loading`?this.#O=!0:this.#z(!0)))},onError:()=>this.#L(null)}})}#L(e){this.#x=e,this.#S(),this.#v!==void 0&&(this.#w=this.#v,this.#v=void 0,this.#E=!0),e&&this.#R(),this.#U()}#R({isReading:e=!1}={}){if(!this.#u||!this.#l||!e&&this.#w!==`more`&&this.#w!==`end`)return;let t=this.#l.snapshot();if(!t)return;let n=this.#x?.pubkey??this.#d,r=this.#x??void 0,i=r?this.#H.slice(0,this.#a.limit):void 0;Y().cache.setFeed(this.#u,{...t,receipts:this.#y,recipient:n,payee:r,shown:i},t.cachedAt)}async#z(e=!1){let t=this.#l??this.#F(this.#p);this.#p=void 0,this.#v=void 0,this.#I();let{signal:n}=this.#i;this.#w=`loading`,this.#U();let r=`more`;for(let i=0;i<3&&!(!e&&!this.#O&&this.#H.length>this.#a.limit);i++){if(e=this.#O=!1,r=await t.loadMore().catch(e=>(this.#T=lc(e,this.#r),`failed`)),this.#y.length>0&&await this.#C,n.aborted)return;if((r===`more`||r===`end`)&&this.#R({isReading:!0}),!this.#O&&(r!==`more`||!this.#x))break}let i=r===`end`&&this.#O?`more`:r;this.#w=i===`unreachable`&&this.#_&&this.#y.length>0&&this.#x?`more`:i,this.#E=!0,this.#R(),this.#U()}#B(e){let t=`${e.signer} ${e.invoice}`;return this.#b.has(e.id)||this.#b.has(t)?!1:(this.#b.add(e.id),this.#b.add(t),!0)}#V(e){if(this.#i.signal.aborted||!this.#B(e))return;let t=this.#y.findIndex(({createdAt:t})=>t<e.createdAt);this.#y.splice(t<0?this.#y.length:t,0,e),this.#u&&Y().cache.addReceipt(this.#u,e),this.#U()}get#H(){let e=this.#x;return e?this.#y.filter(t=>gl(t,e)):[]}#U(){let e=this.#H;if(this.#E)this.#a?.update({verified:e,hasUnverified:this.#x!==void 0&&e.length<this.#y.length,state:this.#w,failure:this.#T});else{if(e.length===0||this.#D)return;this.#D=setTimeout(()=>{this.#E=!0,this.#U()},1500),this.#i.signal.addEventListener(`abort`,()=>clearTimeout(this.#D))}}},n1=Symbol.for(`anyzap`);function r1(e){let t=e.composedPath().find(e=>e instanceof Element&&e.localName!==g&&e.hasAttribute(`data-anyzap-target`));if(t)try{new f_(v(t),{place:t.parentElement??document.body}),e.preventDefault()}catch(e){console.error(`[anyzap]`,e)}}(function(){if(typeof document>`u`)return;let e=document;e[n1]||(e[n1]=!0,document.addEventListener(`click`,r1,{capture:!0}),customElements.get(g)||customElements.define(g,class extends HTMLElement{static observedAttributes=_;#e;#t=!1;#n;constructor(){super();let e=this;for(let t of[`signer`,`login`]){if(!Object.hasOwn(this,t))continue;let n=e[t];delete e[t],Object.assign(this,{[t]:n})}}get signer(){return this.#n}set signer(e){this.#n=e}get login(){return y(this)}set login(e){String(e)===`false`?this.setAttribute(`login`,`false`):this.removeAttribute(`login`)}connectedCallback(){this.#r()}open(e){return this.#t&&this.#i(),this.#e?.open(e)}disconnectedCallback(){this.#r()}attributeChangedCallback(e,t,n){t!==n&&this.#r()}#r(){this.#t||(this.#t=!0,queueMicrotask(()=>{this.#t&&this.#i()}))}#i(){if(this.#t=!1,this.#e?.close(),this.#e=void 0,this.isConnected)try{let e=this.shadowRoot??this.attachShadow({mode:`open`});this.#e=new t1(this,e,v(this))}catch(e){console.error(`[anyzap]`,e)}}}))})();export{e as n,ge as t};
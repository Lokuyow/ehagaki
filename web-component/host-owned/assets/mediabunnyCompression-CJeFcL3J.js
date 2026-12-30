import { x as e } from "./embedComposerContextValidation-Cjw7pH2h.js";
import { n as w } from "./HostOwnedComposerLiteApp-p08j50Q6.js";
var t = /* @__PURE__ */ e(((e, t) => {
	t.exports = {};
}));
function D(e) {
	if (!e) throw Error("Assertion failed.");
}
var i = Math.PI / 180, a = 180 / Math.PI, o = (e) => {
	let t = (e % 360 + 360) % 360;
	if (t === 0 || t === 90 || t === 180 || t === 270) return t;
	throw Error(`Invalid rotation ${e}.`);
}, s = [
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1
], c = (e, t, n) => {
	let [r, i, , a, o] = e, s = Math.abs(r) * t + Math.abs(a) * n, c = Math.abs(i) * t + Math.abs(o) * n;
	return m(m(f(-t / 2, -n / 2), e), f(s / 2, c / 2));
}, l = (e) => {
	let [t, n] = e;
	return o(tt(Math.atan2(n, u(e) ? -t : t) * a, 90));
}, u = (e) => {
	let [t, n, , r, i] = e;
	return t * i - n * r < 0;
}, d = (e) => {
	let t = e * i, n = Math.round(Math.cos(t)), r = Math.round(Math.sin(t));
	return [
		n,
		r,
		0,
		-r,
		n,
		0,
		0,
		0,
		1
	];
}, f = (e, t) => [
	1,
	0,
	0,
	0,
	1,
	0,
	e,
	t,
	1
], p = (e, t) => [
	e,
	0,
	0,
	0,
	t,
	0,
	0,
	0,
	1
], m = (e, t) => {
	let n = Array(9);
	for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) n[3 * r + i] = e[3 * r] * t[i] + e[3 * r + 1] * t[3 + i] + e[3 * r + 2] * t[6 + i];
	return n;
}, h = (e, t, n, r) => ({
	rotation: o(e + (t ? -n : n)),
	flip: t !== r
}), g = (e) => e && e[e.length - 1], _ = (e) => e >= 0 && e < 2 ** 32, v = (e) => e >= -(2 ** 31) && e < 2 ** 31, y = (e) => {
	let t = 0;
	for (; e.readBits(1) === 0 && t < 32;) t++;
	if (t >= 32) throw Error("Invalid exponential-Golomb code.");
	return 2 ** t - 1 + e.readBits(t);
}, b = (e, t) => {
	let n = t + 1, r = Math.floor(Math.log2(n));
	e.writeBits(r, 0), e.writeBits(1, 1), e.writeBits(r, n - 2 ** r);
}, x = (e) => {
	let t = y(e);
	return t % 2 == 0 ? -(t / 2) : (t + 1) / 2;
}, S = (e) => e.constructor === Uint8Array ? e : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e), C = (e) => e.constructor === DataView ? e : ArrayBuffer.isView(e) ? new DataView(e.buffer, e.byteOffset, e.byteLength) : new DataView(e), n = globalThis.TextEncoder === void 0 ? class {
	constructor() {
		this.encoding = "utf-8";
	}
	encode(e = "") {
		let t = new Uint8Array(3 * e.length), n = 0;
		for (let r = 0; r < e.length; r++) {
			let i = e.charCodeAt(r);
			if (i < 128) t[n++] = i;
			else if (i < 2048) t[n++] = 192 | i >> 6, t[n++] = 128 | i & 63;
			else if (i < 55296 || i > 57343) t[n++] = 224 | i >> 12, t[n++] = 128 | i >> 6 & 63, t[n++] = 128 | i & 63;
			else {
				let a = r + 1 < e.length ? e.charCodeAt(r + 1) : 0;
				i < 56320 && a >= 56320 && a <= 57343 ? (i = 65536 + (i - 55296 << 10) + (a - 56320), r++, t[n++] = 240 | i >> 18, t[n++] = 128 | i >> 12 & 63, t[n++] = 128 | i >> 6 & 63, t[n++] = 128 | i & 63) : (t[n++] = 239, t[n++] = 191, t[n++] = 189);
			}
		}
		return t.slice(0, n);
	}
} : globalThis.TextEncoder, T = globalThis.TextDecoder === void 0 ? class {
	constructor(e = "utf-8") {
		let t = e.trim().toLowerCase();
		if (t === "utf-8" || t === "utf8" || t === "unicode-1-1-utf-8") this.encoding = "utf-8";
		else if (t === "utf-16le" || t === "utf-16") this.encoding = "utf-16le";
		else if (t === "utf-16be") this.encoding = "utf-16be";
		else throw RangeError(`The encoding label provided ('${e}') is invalid.`);
	}
	decode(e) {
		let t = e ? S(e) : /* @__PURE__ */ new Uint8Array(), n = [];
		if (this.encoding === "utf-8") {
			let e = t.length >= 3 && t[0] === 239 && t[1] === 187 && t[2] === 191 ? 3 : 0;
			for (; e < t.length;) {
				let r = t[e], i, a;
				if (r < 128) {
					n.push(r), e++;
					continue;
				}
				if (r >= 194 && r < 224) i = 1, a = r & 31;
				else if (r >= 224 && r < 240) i = 2, a = r & 15;
				else if (r >= 240 && r < 245) i = 3, a = r & 7;
				else {
					n.push(65533), e++;
					continue;
				}
				let o = r === 224 ? 160 : r === 240 ? 144 : 128, s = r === 237 ? 159 : r === 244 ? 143 : 191, c = 1;
				for (; c <= i; c++) {
					let n = e + c < t.length ? t[e + c] : 0;
					if (n < o || n > s) break;
					a = a << 6 | n & 63, o = 128, s = 191;
				}
				e += c, c <= i ? n.push(65533) : a >= 65536 ? (a -= 65536, n.push(55296 | a >> 10, 56320 | a & 1023)) : n.push(a);
			}
		} else {
			let e = this.encoding === "utf-16le", r = e ? 255 : 254, i = e ? 254 : 255, a = t.length >= 2 && t[0] === r && t[1] === i ? 2 : 0;
			for (; a + 1 < t.length;) {
				let r = e ? t[a] | t[a + 1] << 8 : t[a] << 8 | t[a + 1];
				if (a += 2, r >= 55296 && r <= 56319) {
					let i = a + 1 < t.length ? e ? t[a] | t[a + 1] << 8 : t[a] << 8 | t[a + 1] : -1;
					i >= 56320 && i <= 57343 ? (n.push(r, i), a += 2) : (n.push(65533), a + 1 === t.length && a++);
				} else r >= 56320 && r <= 57343 ? n.push(65533) : n.push(r);
			}
			a < t.length && n.push(65533);
		}
		let r = "";
		for (let e = 0; e < n.length; e += 8192) r += String.fromCharCode(...n.slice(e, e + 8192));
		return r;
	}
} : globalThis.TextDecoder, E = /* #__PURE__ */ new T(), ee = /* #__PURE__ */ new T("utf-8", { fatal: !0 }), te = /* #__PURE__ */ new n(), r = (e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [t, e])), ne = {
	bt709: 1,
	bt470bg: 5,
	smpte170m: 6,
	bt2020: 9,
	smpte432: 12
}, re = /* #__PURE__ */ r(ne), ie = {
	bt709: 1,
	smpte170m: 6,
	linear: 8,
	"iec61966-2-1": 13,
	pq: 16,
	hlg: 18
}, ae = /* #__PURE__ */ r(ie), oe = {
	rgb: 0,
	bt709: 1,
	bt470bg: 5,
	smpte170m: 6,
	"bt2020-ncl": 9
}, se = /* #__PURE__ */ r(oe), ce = (e) => !!e && !!e.primaries && !!e.transfer && !!e.matrix && e.fullRange != null, le = {
	primaries: void 0,
	transfer: void 0,
	matrix: void 0,
	fullRange: void 0
}, ue = (e) => e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer || ArrayBuffer.isView(e), de = class {
	constructor() {
		this.currentPromise = Promise.resolve(), this.pending = 0;
	}
	async acquire() {
		let e, t = new Promise((t) => {
			let n = !1;
			e = () => {
				n ||= (t(), this.pending--, !0);
			};
		}), n = this.currentPromise;
		return this.currentPromise = t, this.pending++, await n, e;
	}
}, fe = /^[0-9a-fA-F]+$/, pe = (e) => [...e].map((e) => e.toString(16).padStart(2, "0")).join(""), me = (e) => {
	D(e.length % 2 == 0);
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < e.length; n += 2) t[n / 2] = parseInt(e.slice(n, n + 2), 16);
	return t;
}, he = (e) => (e = e >> 1 & 0x55555555 | (e & 0x55555555) << 1, e = e >> 2 & 858993459 | (e & 858993459) << 2, e = e >> 4 & 0xf0f0f0f | (e & 0xf0f0f0f) << 4, e = e >> 8 & 0xff00ff | (e & 0xff00ff) << 8, (e = e >> 16 & 65535 | (e & 65535) << 16) >>> 0), ge = (e, t, n) => {
	let r = 0, i = e.length - 1, a = -1;
	for (; r <= i;) {
		let o = r + i >> 1, s = n(e[o]);
		s === t ? (a = o, i = o - 1) : s < t ? r = o + 1 : i = o - 1;
	}
	return a;
}, O = (e, t, n) => {
	let r = 0, i = e.length - 1, a = -1;
	for (; r <= i;) {
		let o = r + (i - r + 1) / 2 | 0;
		n(e[o]) <= t ? (a = o, r = o + 1) : i = o - 1;
	}
	return a;
}, _e = (e, t, n) => {
	let r = O(e, n(t), n);
	e.splice(r + 1, 0, t);
}, k = () => {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}, ve = (e, t) => {
	let n = e.indexOf(t);
	n !== -1 && e.splice(n, 1);
}, ye = (e, t) => {
	for (let n = e.length - 1; n >= 0; n--) if (t(e[n])) return e[n];
}, be = (e, t) => {
	for (let n = e.length - 1; n >= 0; n--) if (t(e[n])) return n;
	return -1;
}, xe = async function* (e) {
	Symbol.iterator in e ? yield* e[Symbol.iterator]() : yield* e[Symbol.asyncIterator]();
}, Se = (e) => {
	if (!(Symbol.iterator in e) && !(Symbol.asyncIterator in e)) throw TypeError("Argument must be an iterable or async iterable.");
}, A = (e) => {
	throw Error(`Unexpected value: ${e}`);
}, Ce = (e, t, n) => {
	let r = e.getUint8(t), i = e.getUint8(t + 1), a = e.getUint8(t + 2);
	return n ? r | i << 8 | a << 16 : r << 16 | i << 8 | a;
}, we = (e, t, n) => Ce(e, t, n) << 8 >> 8, Te = (e, t, n, r) => {
	n >>>= 0, n &= 0xffffff, r ? (e.setUint8(t, n & 255), e.setUint8(t + 1, n >>> 8 & 255), e.setUint8(t + 2, n >>> 16 & 255)) : (e.setUint8(t, n >>> 16 & 255), e.setUint8(t + 1, n >>> 8 & 255), e.setUint8(t + 2, n & 255));
}, Ee = (e, t, n, r) => {
	(n = j(n, -8388608, 8388607)) < 0 && (n = n + 16777216 & 0xffffff), Te(e, t, n, r);
}, j = (e, t, n) => Math.max(t, Math.min(n, e)), et = (e) => {
	let t = Math.round(e);
	return Math.abs(e / t - 1) < 10 * 2 ** -52 ? t : e;
}, tt = (e, t) => Math.round(e / t) * t, nt = (e, t) => Math.round(e * t) / t, rt = (e, t) => Math.floor(e / t) * t, it = (e, t) => Math.floor(e * t) / t, at = (e) => {
	let t = 0;
	for (; e;) t++, e >>= 1;
	return t;
}, ot = (e) => {
	let t = 0;
	for (; e !== 0;) e &= e - 1, t++;
	return t;
}, st = /^[a-z]{3}$/, ct = (e) => st.test(e), lt = 1e6 * (1 + 2 ** -52), ut = (e, t) => {
	let n = e < 0 ? -1 : 1;
	e = Math.abs(e);
	let r = 0, i = 1, a = 1, o = 0, s = e;
	for (;;) {
		let e = Math.floor(s), c = e * a + r, l = e * o + i;
		if (l > t) return {
			num: n * a,
			den: o
		};
		if (r = a, i = o, a = c, o = l, s = 1 / (s - e), !isFinite(s)) break;
	}
	return {
		num: n * a,
		den: o
	};
}, dt = class {
	constructor() {
		this.currentPromise = Promise.resolve();
	}
	call(e) {
		let t = this.currentPromise.then(e);
		return this.currentPromise = t.catch(() => {}), t;
	}
}, ft = null, pt = () => ft === null ? ft = !!(typeof navigator < "u" && (navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))) : ft, mt = null, ht = () => mt === null ? mt = typeof navigator < "u" && navigator.userAgent?.includes("Firefox") : mt, gt = null, _t = () => gt === null ? gt = !(typeof navigator > "u" || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent)) : gt, vt = null, yt = () => {
	if (vt !== null) return vt;
	if (typeof navigator > "u") return null;
	let e = /\bChrome\/(\d+)/.exec(navigator.userAgent);
	return e ? vt = Number(e[1]) : null;
}, bt = null, xt = (e) => globalThis.isSecureContext !== void 0 && !globalThis.isSecureContext ? `${e} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.` : `${e} is not available in this environment.`, St = (async () => {})().constructor, M = (e) => e instanceof St || e instanceof Promise || typeof e?.then == "function", Ct = (e, t) => e === -1 ? t : e, wt = (e, t, n, r) => e <= r && n <= t, Tt = function* (e) {
	for (let t in e) {
		let n = e[t];
		n !== void 0 && (yield {
			key: t,
			value: n
		});
	}
}, Et = (e) => {
	let t;
	try {
		t = atob(e);
	} catch {
		throw Error("Invalid base64 string.");
	}
	let n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}, en = (e, t) => {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}, tn = () => {
	Symbol.dispose ??= Symbol("Symbol.dispose");
}, nn = (e) => typeof e == "number" && !Number.isNaN(e), rn = (e, t) => {
	if (/^(?:[a-z][a-z0-9+.-]*:\/\/|(?:data|blob):)/i.test(t)) return t;
	if (e.includes("://")) {
		let t = e.search(/[?#]/);
		t !== -1 && (e = e.slice(0, t));
	}
	let n = t.search(/[?#]/), r = n === -1 ? "" : t.slice(n), i;
	if (n !== -1 && (t = t.slice(0, n)), t === "") i = e;
	else if (t.startsWith("/")) {
		let n = e.indexOf("://");
		if (n === -1) i = t;
		else if (t.startsWith("//")) i = e.slice(0, n + 1) + t;
		else {
			let r = e.indexOf("/", n + 3);
			i = r === -1 ? e + t : e.slice(0, r) + t;
		}
	} else {
		let n = e.indexOf("://"), r = e.lastIndexOf("/");
		i = n !== -1 && r === n + 2 ? e + "/" + t : r === -1 ? t : e.slice(0, r + 1) + t;
	}
	let a = "", o = i.indexOf("://");
	if (o !== -1) {
		let e = i.indexOf("/", o + 3);
		e !== -1 && (a = i.slice(0, e), i = i.slice(e));
	}
	let s = i.split("/"), c = [];
	for (let e of s) e === ".." ? c.length === 0 || c[c.length - 1] === ".." ? c.push("..") : (c.length !== 1 || c[0] !== "") && c.pop() : e !== "." && c.push(e);
	return a + c.join("/") + r;
}, an = (e, t) => {
	let n = e.indexOf("#"), r = n === -1 ? e : e.slice(0, n), i = r.indexOf("?");
	return i === -1 ? null : new URLSearchParams(r.slice(i + 1)).get(t);
}, on = (e, t) => {
	let n = 0;
	for (let r = 0; r < e.length; r++) t(e[r]) && n++;
	return n;
}, sn = (e, t) => {
	let n = -1, r = 1e400;
	for (let i = 0; i < e.length; i++) {
		let a = t(e[i]);
		(n === -1 || a < r) && (r = a, n = i);
	}
	return n;
}, cn = (e) => {
	D(Number.isInteger(e.num)), D(Number.isInteger(e.den)), D(e.den !== 0);
	let t = Math.abs(e.num), n = Math.abs(e.den);
	for (; n !== 0;) {
		let e = t % n;
		t = n, n = e;
	}
	let r = t || 1;
	return {
		num: e.num / r,
		den: e.den / r
	};
}, ln = (e, t) => {
	if (typeof e != "object" || !e) throw TypeError(`${t} must be an object.`);
	if (!Number.isInteger(e.left) || e.left < 0) throw TypeError(`${t}.left must be a non-negative integer.`);
	if (!Number.isInteger(e.top) || e.top < 0) throw TypeError(`${t}.top must be a non-negative integer.`);
	if (!Number.isInteger(e.width) || e.width < 0) throw TypeError(`${t}.width must be a non-negative integer.`);
	if (!Number.isInteger(e.height) || e.height < 0) throw TypeError(`${t}.height must be a non-negative integer.`);
}, un = /* @__PURE__ */ new Map(), dn = (e, t) => {
	let n = globalThis[Symbol.for("mediabunny:workerUrl")];
	if (n !== void 0 && typeof n != "string" && !(n instanceof URL)) throw TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");
	if (n !== void 0) return new Worker(n, { name: e });
	let r = un.get(t);
	return r || (r = URL.createObjectURL(new Blob([`(${t.toString()})();`], { type: "text/javascript" })), un.set(t, r)), new Worker(r, { name: e });
}, fn = (e) => new Promise((t) => setTimeout(t, e)), pn = (e) => Array.isArray(e) ? e : [e], mn = class {
	constructor() {
		this._listeners = /* @__PURE__ */ new Map();
	}
	on(e, t, n) {
		this._listeners.has(e) || this._listeners.set(e, /* @__PURE__ */ new Set());
		let r = {
			fn: t,
			once: n?.once ?? !1
		};
		return this._listeners.get(e).add(r), () => {
			this._listeners.get(e)?.delete(r);
		};
	}
	_emit(...e) {
		let [t, n] = e, r = this._listeners.get(t);
		if (r) {
			for (let e of [...r]) if (r.has(e)) {
				e.once && r.delete(e);
				try {
					e.fn(n);
				} catch (e) {
					console.error(e);
				}
			}
		}
	}
}, hn = (e) => Math.ceil(e / 2) * 2, gn = (e) => typeof e == "object" && !!e && Object.getPrototypeOf(e) === Object.prototype && Object.values(e).every((e) => typeof e == "string"), _n = (e, t = 0, n = 1) => {
	let r = /* @__PURE__ */ new Date(0);
	return r.setUTCFullYear(e, t, n), r;
}, vn = /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2})(?:\.(\d+))?)?)?)?)?)?(?:Z|([+-])(\d{2})(?::?(\d{2}))?)?$/, yn = (e) => {
	let t = vn.exec(e);
	if (!t) return null;
	let [, n, r = "01", i = "01", a = "00", o = "00", s = "00", c = "", l = "+", u = "00", d = "00"] = t, f = `${n}-${r}-${i}T${a}:${o}:${s}`, p = /* @__PURE__ */ new Date(`${f}.${c.padEnd(3, "0").slice(0, 3)}Z`);
	if (Number.isNaN(p.getTime()) || !p.toISOString().startsWith(f) || Number(u) > 23 || Number(d) > 59) return null;
	let m = (l === "-" ? -1 : 1) * (60 * Number(u) + Number(d));
	return p.setTime(p.getTime() - 6e4 * m), p;
}, bn;
{
	let e = bn ||= {};
	e[e.Silent = 0] = "Silent", e[e.Errors = 1] = "Errors", e[e.Warnings = 2] = "Warnings", e[e.Info = 3] = "Info";
}
var N = class e {
	constructor() {}
	static get level() {
		return e._level;
	}
	static set level(t) {
		if (t !== bn.Silent && t !== bn.Errors && t !== bn.Warnings && t !== bn.Info) throw TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
		e._level = t;
	}
	static get _emitter() {
		return e._emitterInstance ??= new mn();
	}
	static on(t, n, r) {
		return e._emitter.on(t, n, r);
	}
	static _error(...t) {
		e._emitter._emit("error", t), e._level >= bn.Errors && console.error(...t);
	}
	static _warn(...t) {
		e._emitter._emit("warn", t), e._level >= bn.Warnings && console.warn(...t);
	}
	static _info(...t) {
		e._emitter._emit("info", t), e._level >= bn.Info && console.info(...t);
	}
};
N._level = bn.Info, N._emitterInstance = null;
var xn = class {
	constructor(e, t) {
		if (this.data = e, this.mimeType = t, !(e instanceof Uint8Array)) throw TypeError("data must be a Uint8Array.");
		if (typeof t != "string") throw TypeError("mimeType must be a string.");
	}
}, Sn = class {
	constructor(e, t, n, r) {
		if (this.data = e, this.mimeType = t, this.name = n, this.description = r, !(e instanceof Uint8Array)) throw TypeError("data must be a Uint8Array.");
		if (t !== void 0 && typeof t != "string") throw TypeError("mimeType, when provided, must be a string.");
		if (n !== void 0 && typeof n != "string") throw TypeError("name, when provided, must be a string.");
		if (r !== void 0 && typeof r != "string") throw TypeError("description, when provided, must be a string.");
	}
}, Cn = (e) => {
	if (!e || typeof e != "object") throw TypeError("tags must be an object.");
	if (e.title !== void 0 && typeof e.title != "string") throw TypeError("tags.title, when provided, must be a string.");
	if (e.description !== void 0 && typeof e.description != "string") throw TypeError("tags.description, when provided, must be a string.");
	if (e.artist !== void 0 && typeof e.artist != "string") throw TypeError("tags.artist, when provided, must be a string.");
	if (e.album !== void 0 && typeof e.album != "string") throw TypeError("tags.album, when provided, must be a string.");
	if (e.albumArtist !== void 0 && typeof e.albumArtist != "string") throw TypeError("tags.albumArtist, when provided, must be a string.");
	if (e.trackNumber !== void 0 && (!Number.isInteger(e.trackNumber) || e.trackNumber <= 0)) throw TypeError("tags.trackNumber, when provided, must be a positive integer.");
	if (e.tracksTotal !== void 0 && (!Number.isInteger(e.tracksTotal) || e.tracksTotal <= 0)) throw TypeError("tags.tracksTotal, when provided, must be a positive integer.");
	if (e.discNumber !== void 0 && (!Number.isInteger(e.discNumber) || e.discNumber <= 0)) throw TypeError("tags.discNumber, when provided, must be a positive integer.");
	if (e.discsTotal !== void 0 && (!Number.isInteger(e.discsTotal) || e.discsTotal <= 0)) throw TypeError("tags.discsTotal, when provided, must be a positive integer.");
	if (e.genre !== void 0 && typeof e.genre != "string") throw TypeError("tags.genre, when provided, must be a string.");
	if (e.date !== void 0 && (!(e.date instanceof Date) || Number.isNaN(e.date.getTime()))) throw TypeError("tags.date, when provided, must be a valid Date.");
	if (e.creationTime !== void 0 && e.creationTime !== null && (!(e.creationTime instanceof Date) || Number.isNaN(e.creationTime.getTime()))) throw TypeError("tags.creationTime, when provided, must be a valid Date or null.");
	if (e.beatsPerMinute !== void 0 && (!Number.isInteger(e.beatsPerMinute) || e.beatsPerMinute <= 0)) throw TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
	if (e.lyrics !== void 0 && typeof e.lyrics != "string") throw TypeError("tags.lyrics, when provided, must be a string.");
	if (e.images !== void 0) {
		if (!Array.isArray(e.images)) throw TypeError("tags.images, when provided, must be an array.");
		for (let t of e.images) {
			if (!t || typeof t != "object") throw TypeError("Each image in tags.images must be an object.");
			if (!(t.data instanceof Uint8Array)) throw TypeError("Each image.data must be a Uint8Array.");
			if (typeof t.mimeType != "string") throw TypeError("Each image.mimeType must be a string.");
			if (![
				"coverFront",
				"coverBack",
				"unknown"
			].includes(t.kind)) throw TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");
			if (t.name !== void 0 && typeof t.name != "string") throw TypeError("Each image.name, when provided, must be a string.");
			if (t.description !== void 0 && typeof t.description != "string") throw TypeError("Each image.description, when provided, must be a string.");
		}
	}
	if (e.comment !== void 0 && typeof e.comment != "string") throw TypeError("tags.comment, when provided, must be a string.");
	if (e.raw !== void 0) {
		if (!e.raw || typeof e.raw != "object") throw TypeError("tags.raw, when provided, must be an object.");
		for (let t of Object.values(e.raw)) if (t !== null && typeof t != "string" && !(Array.isArray(t) && t.every((e) => typeof e == "string")) && !(t instanceof Uint8Array) && !(Array.isArray(t) && t.every((e) => e instanceof Uint8Array)) && !(t instanceof xn) && !(t instanceof Sn) && !gn(t)) throw TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.");
	}
}, wn = {
	default: !0,
	primary: !0,
	forced: !1,
	original: !1,
	commentary: !1,
	hearingImpaired: !1,
	visuallyImpaired: !1
}, Tn = (e) => {
	if (!e || typeof e != "object") throw TypeError("disposition must be an object.");
	if (e.default !== void 0 && typeof e.default != "boolean") throw TypeError("disposition.default must be a boolean.");
	if (e.primary !== void 0 && typeof e.primary != "boolean") throw TypeError("disposition.primary must be a boolean.");
	if (e.forced !== void 0 && typeof e.forced != "boolean") throw TypeError("disposition.forced must be a boolean.");
	if (e.original !== void 0 && typeof e.original != "boolean") throw TypeError("disposition.original must be a boolean.");
	if (e.commentary !== void 0 && typeof e.commentary != "boolean") throw TypeError("disposition.commentary must be a boolean.");
	if (e.hearingImpaired !== void 0 && typeof e.hearingImpaired != "boolean") throw TypeError("disposition.hearingImpaired must be a boolean.");
	if (e.visuallyImpaired !== void 0 && typeof e.visuallyImpaired != "boolean") throw TypeError("disposition.visuallyImpaired must be a boolean.");
}, P = class e {
	constructor(e) {
		this.bytes = e, this.pos = 0;
	}
	seekToByte(e) {
		this.pos = 8 * e;
	}
	readBit() {
		let e = Math.floor(this.pos / 8), t = this.bytes[e] ?? 0, n = 7 - (this.pos & 7), r = (t & 1 << n) >> n;
		return this.pos++, r;
	}
	readBits(e) {
		if (e === 1) return this.readBit();
		let t = 0;
		for (let n = 0; n < e; n++) t = 2 * t + this.readBit();
		return t;
	}
	writeBits(e, t) {
		let n = this.pos + e;
		for (let e = this.pos; e < n; e++) {
			let r = Math.floor(e / 8), i = this.bytes[r], a = 7 - (e & 7), o = Math.floor(t / 2 ** (n - e - 1)) & 1;
			i &= ~(1 << a), i |= o << a, this.bytes[r] = i;
		}
		this.pos = n;
	}
	copyBits(e, t) {
		let n = 0;
		for (; n < e - 7; n += 8) this.writeBits(8, t.readBits(8));
		let r = e - n;
		r > 0 && this.writeBits(r, t.readBits(r));
	}
	readAlignedByte() {
		if (this.pos % 8 != 0) throw Error("Bitstream is not byte-aligned.");
		let e = this.pos / 8, t = this.bytes[e] ?? 0;
		return this.pos += 8, t;
	}
	skipBits(e) {
		this.pos += e;
	}
	getBitsLeft() {
		return this.bytes.length * 8 - this.pos;
	}
	clone() {
		let t = new e(this.bytes);
		return t.pos = this.pos, t;
	}
}, En = [
	96e3,
	88200,
	64e3,
	48e3,
	44100,
	32e3,
	24e3,
	22050,
	16e3,
	12e3,
	11025,
	8e3,
	7350
], er = [
	-1,
	1,
	2,
	3,
	4,
	5,
	6,
	8
], tr = [
	1,
	2,
	3,
	4,
	6,
	7,
	17,
	19,
	20,
	21,
	22
], nr = (e) => {
	if (!e || e.byteLength < 2) throw TypeError("AAC description must be at least 2 bytes long.");
	let t = new P(e), n = rr(t), { frequencyIndex: r, sampleRate: i } = ir(t), a = t.readBits(4), o = null;
	a >= 1 && a <= 7 && (o = er[a]);
	let s = n, c = n === 5 || n === 29, l = !1, u = i;
	(n === 5 || n === 29) && (l = n === 29, u = ir(t).sampleRate, (s = rr(t)) === 22 && t.skipBits(4));
	let d = 1024, f = null;
	if (tr.includes(s) && (d = t.readBits(1) ? 960 : 1024, a === 0 && (t.readBits(1) && t.skipBits(14), t.skipBits(1), f = mr(t), o = hr(f))), n !== 5 && n !== 29) for (; t.getBitsLeft() > 15;) {
		let e = t.pos;
		if (t.readBits(11) !== 695) t.pos = e + 1;
		else {
			rr(t) === 5 && t.readBits(1) && (c = !0, u = ir(t).sampleRate, t.getBitsLeft() > 11 && t.readBits(11) === 1352 && (l = !!t.readBits(1)));
			break;
		}
	}
	return o !== null && o > 1 && (l = !1), {
		objectType: n,
		coreObjectType: s,
		frequencyIndex: r,
		channelConfiguration: a,
		coreSampleRate: i,
		outputSampleRate: u,
		outputNumberOfChannels: l && o === 1 ? 2 : o,
		frameLength: d,
		sbrPresent: c,
		programConfigElement: f
	};
}, rr = (e) => {
	let t = e.readBits(5);
	return t === 31 ? 32 + e.readBits(6) : t;
}, ir = (e) => {
	let t = e.readBits(4);
	return t === 15 ? {
		frequencyIndex: t,
		sampleRate: e.readBits(24)
	} : {
		frequencyIndex: t,
		sampleRate: t < En.length ? En[t] : null
	};
}, ar = (e) => {
	let t = e.objectType === 5 || e.objectType === 29, n = e.objectType === 29, r = t ? e.outputSampleRate / 2 : e.outputSampleRate, i = n ? 1 : e.outputNumberOfChannels, a = e.programConfigElement ? 0 : er.indexOf(i);
	if (a === -1) throw TypeError(`Unsupported number of channels: ${e.outputNumberOfChannels}`);
	let o = 16;
	e.objectType >= 32 && (o += 6), cr(r) === 15 && (o += 24), t && (o += 9, cr(e.outputSampleRate) === 15 && (o += 24));
	let s = Math.ceil(o / 8) + (e.programConfigElement ? ur(e.programConfigElement) : 0), c = new Uint8Array(s), l = new P(c);
	return or(l, e.objectType), sr(l, r), l.writeBits(4, a), t && (sr(l, e.outputSampleRate), or(l, 2)), l.writeBits(3, 0), e.programConfigElement && dr(l, e.programConfigElement), c.subarray(0, Math.ceil(l.pos / 8));
}, or = (e, t) => {
	t < 32 ? e.writeBits(5, t) : (e.writeBits(5, 31), e.writeBits(6, t - 32));
}, sr = (e, t) => {
	let n = cr(t);
	e.writeBits(4, n), n === 15 && e.writeBits(24, t);
}, cr = (e) => {
	let t = En.indexOf(e);
	return t === -1 ? 15 : t;
}, lr = (e) => {
	let { coreObjectType: t, frequencyIndex: n, frameLength: r } = e, { channelConfiguration: i, programConfigElement: a } = e;
	if (t < 1 || t > 4) throw Error(`AAC object type ${t} can't be stored in ADTS.`);
	if (n >= En.length) throw Error(`AAC sampling frequency index ${n} can't be stored in ADTS.`);
	if (i === 11 || i === 12) {
		let e = {
			isCpe: !0,
			tagSelect: 1
		};
		a = {
			elementInstanceTag: 0,
			objectType: t - 1,
			samplingFrequencyIndex: n,
			frontElements: [{
				isCpe: !1,
				tagSelect: 0
			}, {
				isCpe: !0,
				tagSelect: 0
			}],
			sideElements: i === 12 ? [e] : [],
			backElements: i === 11 ? [e, {
				isCpe: !1,
				tagSelect: 1
			}] : [{
				isCpe: !0,
				tagSelect: 2
			}],
			lfeElementTags: [0],
			assocDataElementTags: [],
			ccElements: [],
			monoMixdownElementNumber: null,
			stereoMixdownElementNumber: null,
			matrixMixdown: null,
			comment: /* @__PURE__ */ new Uint8Array()
		}, i = 0;
	}
	if (i > 7) throw Error(`AAC channel configuration ${i} can't be stored in ADTS.`);
	if (r !== 1024) throw Error(`AAC frame length ${r} can't be stored in ADTS.`);
	let o = new Uint8Array(7 + (a ? ur(a) : 0)), s = new P(o), c = t - 1;
	return s.writeBits(12, 4095), s.writeBits(1, 0), s.writeBits(2, 0), s.writeBits(1, 1), s.writeBits(2, c), s.writeBits(4, n), s.writeBits(1, 0), s.writeBits(3, i), s.writeBits(1, 0), s.writeBits(1, 0), s.writeBits(1, 0), s.writeBits(1, 0), s.skipBits(13), s.writeBits(11, 2047), s.writeBits(2, 0), a && (s.pos = 56, s.writeBits(3, 5), dr(s, a), o = o.subarray(0, s.pos / 8)), {
		header: o,
		bitstream: s
	};
}, ur = (e) => 64 + e.comment.byteLength, dr = (e, t) => {
	e.writeBits(4, t.elementInstanceTag), e.writeBits(2, t.objectType), e.writeBits(4, t.samplingFrequencyIndex), e.writeBits(4, t.frontElements.length), e.writeBits(4, t.sideElements.length), e.writeBits(4, t.backElements.length), e.writeBits(2, t.lfeElementTags.length), e.writeBits(3, t.assocDataElementTags.length), e.writeBits(4, t.ccElements.length), e.writeBits(1, +(t.monoMixdownElementNumber !== null)), t.monoMixdownElementNumber !== null && e.writeBits(4, t.monoMixdownElementNumber), e.writeBits(1, +(t.stereoMixdownElementNumber !== null)), t.stereoMixdownElementNumber !== null && e.writeBits(4, t.stereoMixdownElementNumber), e.writeBits(1, +(t.matrixMixdown !== null)), t.matrixMixdown && (e.writeBits(2, t.matrixMixdown.index), e.writeBits(1, +t.matrixMixdown.pseudoSurroundEnabled));
	for (let n of [
		...t.frontElements,
		...t.sideElements,
		...t.backElements
	]) e.writeBits(1, +n.isCpe), e.writeBits(4, n.tagSelect);
	for (let n of [...t.lfeElementTags, ...t.assocDataElementTags]) e.writeBits(4, n);
	for (let n of t.ccElements) e.writeBits(1, +n.isIndependentlySwitched), e.writeBits(4, n.tagSelect);
	e.pos = 8 * Math.ceil(e.pos / 8), e.writeBits(8, t.comment.byteLength), e.bytes.set(t.comment, e.pos / 8), e.pos += 8 * t.comment.byteLength;
}, fr = (e, t) => {
	if (t >= 8192) throw Error(`AAC frame too large for ADTS (${t} bytes, at most 8191 allowed).`);
	e.pos = 30, e.writeBits(13, t);
}, pr = (e) => {
	let t = new P(e);
	if (t.readBits(3) !== 5) return null;
	let n = mr(t), r = t.pos / 8;
	if (r > e.byteLength) throw Error("Invalid ADTS frame: its program config element extends past the end of the frame.");
	return {
		programConfigElement: n,
		size: r
	};
}, mr = (e) => {
	let t = e.readBits(4), n = e.readBits(2), r = e.readBits(4), i = e.readBits(4), a = e.readBits(4), o = e.readBits(4), s = e.readBits(2), c = e.readBits(3), l = e.readBits(4), u = e.readBits(1) ? e.readBits(4) : null, d = e.readBits(1) ? e.readBits(4) : null, f = e.readBits(1) ? {
		index: e.readBits(2),
		pseudoSurroundEnabled: !!e.readBits(1)
	} : null, p = (t) => Array.from({ length: t }, () => ({
		isCpe: !!e.readBits(1),
		tagSelect: e.readBits(4)
	})), m = p(i), h = p(a), g = p(o), _ = Array.from({ length: s }, () => e.readBits(4)), v = Array.from({ length: c }, () => e.readBits(4)), y = Array.from({ length: l }, () => ({
		isIndependentlySwitched: !!e.readBits(1),
		tagSelect: e.readBits(4)
	}));
	e.pos = 8 * Math.ceil(e.pos / 8);
	let b = e.readBits(8), x = e.bytes.slice(e.pos / 8, e.pos / 8 + b);
	return e.pos += 8 * b, {
		elementInstanceTag: t,
		objectType: n,
		samplingFrequencyIndex: r,
		frontElements: m,
		sideElements: h,
		backElements: g,
		lfeElementTags: _,
		assocDataElementTags: v,
		ccElements: y,
		monoMixdownElementNumber: u,
		stereoMixdownElementNumber: d,
		matrixMixdown: f,
		comment: x
	};
}, hr = (e) => [
	...e.frontElements,
	...e.sideElements,
	...e.backElements
].reduce((e, t) => e + (t.isCpe ? 2 : 1), e.lfeElementTags.length), gr = [
	44100,
	48e3,
	32e3
], _r = [
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	32,
	40,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	160,
	192,
	224,
	256,
	320,
	-1,
	-1,
	32,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	160,
	192,
	224,
	256,
	320,
	384,
	-1,
	-1,
	32,
	64,
	96,
	128,
	160,
	192,
	224,
	256,
	288,
	320,
	352,
	384,
	416,
	448,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	8,
	16,
	24,
	32,
	40,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	144,
	160,
	-1,
	-1,
	8,
	16,
	24,
	32,
	40,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	144,
	160,
	-1,
	-1,
	32,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	144,
	160,
	176,
	192,
	224,
	256,
	-1
], vr = 0x58696e67, yr = (e, t) => e === 3 ? t === 3 ? 21 : 36 : t === 3 ? 13 : 21, br = (e, t) => {
	let n = e >>> 24, r = e >>> 16 & 255, i = e >>> 8 & 255, a = e & 255;
	if (n !== 255 && r !== 255 && i !== 255 && a !== 255) return {
		header: null,
		bytesAdvanced: 4
	};
	if (n !== 255 || (r & 224) != 224) return {
		header: null,
		bytesAdvanced: 1
	};
	let o = 0, s = 0;
	r & 16 ? o = r & 8 ? 0 : 1 : s = o = 1;
	let c = r >> 3 & 3, l = r >> 1 & 3, u = i >> 4 & 15, d = i >> 2 & 3;
	if (c === 1 || d === 3) return {
		header: null,
		bytesAdvanced: 1
	};
	let f = i >> 1 & 1, p = a >> 6 & 3, m = a >> 4 & 3, h = a >> 3 & 1, g = a >> 2 & 1, _ = a & 3, v = _r[o * 16 * 4 + l * 16 + u];
	if (v === -1) return {
		header: null,
		bytesAdvanced: 1
	};
	let y = v * 1e3, b = gr[d] >> o + s, x = ((e, t, n, r, i) => t === 0 ? 0 : t === 1 ? Math.floor(144 * n / (r << e)) + i : t === 2 ? Math.floor(144 * n / r) + i : (Math.floor(12 * n / r) + i) * 4)(o, l, y, b, f), S;
	return t !== null && t < x ? {
		header: null,
		bytesAdvanced: 1
	} : (S = c === 3 ? l === 3 ? 384 : 1152 : l === 3 ? 384 : l === 2 ? 1152 : 576, {
		header: {
			totalSize: x,
			mpegVersionId: c,
			lowSamplingFrequency: o,
			layer: l,
			bitrate: y,
			frequencyIndex: d,
			sampleRate: b,
			channel: p,
			modeExtension: m,
			copyright: h,
			original: g,
			emphasis: _,
			audioSamplesInFrame: S
		},
		bytesAdvanced: 1
	});
}, xr = (e) => {
	let t = 0x7f000000, n = 0;
	for (; t !== 0;) n >>= 1, n |= e & t, t >>= 8;
	return n;
}, Sr;
{
	let e = Sr ||= {};
	e[e.FrameCount = 1] = "FrameCount", e[e.FileSize = 2] = "FileSize", e[e.Toc = 4] = "Toc", e[e.Quality = 8] = "Quality";
}
var Cr = (e) => e === 3 ? 1 : 2, wr = [
	48e3,
	44100,
	32e3
], Tr = [
	24e3,
	22050,
	16e3
], Er = "Mediabunny v1.66.8", ei = class {
	constructor(e) {
		this.input = e;
	}
	dispose() {}
}, ti = /* #__PURE__ */ new Uint8Array(), F = class e {
	constructor(e, t, n, r, i = -1, a, o) {
		if (this.data = e, this.type = t, this.timestamp = n, this.duration = r, this.sequenceNumber = i, e === ti && a === void 0) throw Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
		if (a === void 0 && (a = e.byteLength), !(e instanceof Uint8Array)) throw TypeError("data must be a Uint8Array.");
		if (t !== "key" && t !== "delta") throw TypeError("type must be either \"key\" or \"delta\".");
		if (!Number.isFinite(n)) throw TypeError("timestamp must be a number.");
		if (!Number.isFinite(r) || r < 0) throw TypeError("duration must be a non-negative number.");
		if (!Number.isFinite(i)) throw TypeError("sequenceNumber must be a number.");
		if (!Number.isInteger(a) || a < 0) throw TypeError("byteLength must be a non-negative integer.");
		if (o !== void 0 && (typeof o != "object" || !o)) throw TypeError("sideData, when provided, must be an object.");
		if (o?.alpha !== void 0 && !(o.alpha instanceof Uint8Array)) throw TypeError("sideData.alpha, when provided, must be a Uint8Array.");
		if (o?.alphaByteLength !== void 0 && (!Number.isInteger(o.alphaByteLength) || o.alphaByteLength < 0)) throw TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
		this.byteLength = a, this.sideData = o ?? {}, this.sideData.alpha && this.sideData.alphaByteLength === void 0 && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength);
	}
	get isMetadataOnly() {
		return this.data === ti;
	}
	get microsecondTimestamp() {
		return Math.trunc(lt * this.timestamp);
	}
	get microsecondDuration() {
		return Math.trunc(lt * this.duration);
	}
	toEncodedVideoChunk() {
		if (this.isMetadataOnly) throw TypeError("Metadata-only packets cannot be converted to a video chunk.");
		if (typeof EncodedVideoChunk > "u") throw Error("EncodedVideoChunk is not available in this environment.");
		return new EncodedVideoChunk({
			data: this.data,
			type: this.type,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration
		});
	}
	alphaToEncodedVideoChunk(e = this.type) {
		if (!this.sideData.alpha) throw TypeError("This packet does not contain alpha side data.");
		if (this.isMetadataOnly) throw TypeError("Metadata-only packets cannot be converted to a video chunk.");
		if (typeof EncodedVideoChunk > "u") throw Error("EncodedVideoChunk is not available in this environment.");
		return new EncodedVideoChunk({
			data: this.sideData.alpha,
			type: e,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration
		});
	}
	toEncodedAudioChunk() {
		if (this.isMetadataOnly) throw TypeError("Metadata-only packets cannot be converted to an audio chunk.");
		if (typeof EncodedAudioChunk > "u") throw Error("EncodedAudioChunk is not available in this environment.");
		return new EncodedAudioChunk({
			data: this.data,
			type: this.type,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration
		});
	}
	static fromEncodedChunk(t, n) {
		if (!(t instanceof EncodedVideoChunk || t instanceof EncodedAudioChunk)) throw TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
		let r = new Uint8Array(t.byteLength);
		return t.copyTo(r), new e(r, t.type, t.timestamp / 1e6, (t.duration ?? 0) / 1e6, void 0, void 0, n);
	}
	clone(t) {
		if (t !== void 0 && (typeof t != "object" || !t)) throw TypeError("options, when provided, must be an object.");
		if (t?.data !== void 0 && !(t.data instanceof Uint8Array)) throw TypeError("options.data, when provided, must be a Uint8Array.");
		if (t?.type !== void 0 && t.type !== "key" && t.type !== "delta") throw TypeError("options.type, when provided, must be either \"key\" or \"delta\".");
		if (t?.timestamp !== void 0 && !Number.isFinite(t.timestamp)) throw TypeError("options.timestamp, when provided, must be a number.");
		if (t?.duration !== void 0 && !Number.isFinite(t.duration)) throw TypeError("options.duration, when provided, must be a number.");
		if (t?.sequenceNumber !== void 0 && !Number.isFinite(t.sequenceNumber)) throw TypeError("options.sequenceNumber, when provided, must be a number.");
		if (t?.sideData !== void 0 && (typeof t.sideData != "object" || t.sideData === null)) throw TypeError("options.sideData, when provided, must be an object.");
		return new e(t?.data ?? this.data, t?.type ?? this.type, t?.timestamp ?? this.timestamp, t?.duration ?? this.duration, t?.sequenceNumber ?? this.sequenceNumber, t?.data?.byteLength ?? this.byteLength, t?.sideData ?? this.sideData);
	}
}, ni = 0x7c25b080, ri = (e) => {
	let t = (e.hasVideo ? "video/" : e.hasAudio ? "audio/" : "application/") + (e.isQuickTime ? "quicktime" : "mp4");
	if (e.codecStrings.length > 0) {
		let n = [...new Set(e.codecStrings)];
		t += `; codecs="${n.join(", ")}"`;
	}
	return t;
}, ii = (e) => {
	if (e.length < 24) throw Error("Invalid pssh box: too small.");
	let t = C(e), n = 0, r = t.getUint8(n);
	n += 1, n += 3;
	let i = pe(e.subarray(n, n + 16));
	n += 16;
	let a = null;
	if (r > 0) {
		let r = t.getUint32(n);
		if ((n += 4) + 16 * r + 4 > e.length) throw Error("Invalid pssh box: key ID count exceeds box size.");
		if (r > 0) {
			a = [];
			for (let t = 0; t < r; t++) a.push(pe(e.subarray(n, n + 16))), n += 16;
		}
	}
	let o = t.getUint32(n);
	return n += 4, {
		systemId: i,
		keyIds: a,
		data: e.slice(n, n + o)
	};
}, ai = (e, t) => {
	if (e.systemId !== t.systemId || !en(e.data, t.data)) return !1;
	let n = e.keyIds, r = t.keyIds;
	return !n || !r ? n === r : n.length === r.length && n.every((e, t) => e === r[t]);
}, oi = (e) => {
	let t = U(e), n = W(e, 4), r = 8;
	t === 1 && (t = pg(e), r = 16);
	let i = t - r;
	return i < 0 ? null : {
		name: n,
		totalSize: t,
		headerSize: r,
		contentSize: i
	};
}, si = (e) => ug(e) / 65536, ci = (e) => ug(e) / 0x40000000, li = (e) => {
	let t = 0;
	for (let n = 0; n < 4; n++) {
		t <<= 7;
		let n = V(e);
		if (t |= n & 127, !(n & 128)) break;
	}
	return t;
}, ui = (e) => {
	if (V(e) !== 3) throw Error("Invalid esds: expected ES_Descriptor.");
	li(e), e.skip(2);
	let t = V(e), n = !!(t & 128), r = !!(t & 64), i = !!(t & 32);
	if (n && e.skip(2), r) {
		let t = V(e);
		e.skip(t);
	}
	if (i && e.skip(2), V(e) !== 4) throw Error("Invalid esds: expected DecoderConfigDescriptor.");
	let a = li(e), o = e.filePos, s = V(e);
	e.skip(12);
	let c = null;
	if (a > e.filePos - o) {
		if (V(e) !== 5) throw Error("Invalid esds: expected DecoderSpecificInfo.");
		c = B(e, li(e));
	}
	return {
		objectTypeIndication: s,
		decoderSpecificInfo: c
	};
}, di = (e) => {
	let t = H(e);
	return e.skip(2), t = Math.min(t, e.remainingLength), E.decode(B(e, t));
}, fi = (e) => {
	let t = oi(e);
	if (!t || t.name !== "data" || t.contentSize < 8 || e.remainingLength < 8) return null;
	let n = U(e);
	e.skip(4);
	let r = B(e, t.contentSize - 8);
	switch (n) {
		case 1: return E.decode(r);
		case 2: return new T("utf-16be").decode(r);
		case 13: return new xn(r, "image/jpeg");
		case 14: return new xn(r, "image/png");
		case 27: return new xn(r, "image/bmp");
		default: return r;
	}
}, pi = /* @__PURE__ */ new Uint32Array(256), mi = /* @__PURE__ */ new Uint32Array(256), hi = /* @__PURE__ */ new Uint32Array(256), gi = /* @__PURE__ */ new Uint32Array(256), _i = /* @__PURE__ */ new Uint32Array(256), vi = /* @__PURE__ */ new Uint32Array(256), yi = /* @__PURE__ */ new Uint32Array(10), bi = !1, xi = () => {
	let e = /* @__PURE__ */ new Uint8Array(256), t = /* @__PURE__ */ new Uint8Array(256), n = /* @__PURE__ */ new Uint8Array(256);
	for (let e = 0, r = 1; e < 256; e++) n[e] = r, t[r] = e, r = r ^ r << 1 ^ (r & 128 ? 283 : 0);
	let r = (e, r) => e && r ? n[(t[e] + t[r]) % 255] : 0;
	e[0] = 99;
	for (let r = 1; r < 256; r++) {
		let i = n[255 - t[r]], a = i ^ i << 1 ^ i << 2 ^ i << 3 ^ i << 4;
		a = a >>> 8 ^ a & 255 ^ 99, e[r] = a;
	}
	for (let t = 0; t < 256; t++) {
		let n = e[t], i = e.indexOf(t);
		pi[t] = n << 24 | n << 16 | n << 8 | n, vi[t] = i << 24 | i << 16 | i << 8 | i;
		let a = r(i, 14), o = r(i, 9), s = r(i, 13), c = r(i, 11), l = a << 24 | o << 16 | s << 8 | c;
		mi[t] = l, hi[t] = l >>> 8 | l << 24, gi[t] = l >>> 16 | l << 16, _i[t] = l >>> 24 | l << 8;
	}
	let i = 1;
	for (let e = 0; e < 10; e++) yi[e] = i << 24, i = i << 1 ^ (i & 128 ? 283 : 0);
	bi = !0;
}, Si = class {
	constructor() {
		this.roundkey = /* @__PURE__ */ new Uint32Array(44), this.iv = new Uint32Array(16 / Uint32Array.BYTES_PER_ELEMENT), this.in = /* @__PURE__ */ new Uint8Array(16), this.out = /* @__PURE__ */ new Uint8Array(16), this.inView = new DataView(this.in.buffer), this.outView = new DataView(this.out.buffer);
	}
	init({ key: e, iv: t }) {
		D(e.byteLength === 16), D(t.byteLength === 16), bi || xi();
		let n = new DataView(e.buffer, e.byteOffset, e.byteLength), r = new DataView(t.buffer, t.byteOffset, t.byteLength);
		this.roundkey[0] = n.getUint32(0, !1), this.roundkey[1] = n.getUint32(4, !1), this.roundkey[2] = n.getUint32(8, !1), this.roundkey[3] = n.getUint32(12, !1), this.iv[0] = r.getUint32(0, !1), this.iv[1] = r.getUint32(4, !1), this.iv[2] = r.getUint32(8, !1), this.iv[3] = r.getUint32(12, !1);
		for (let e = 4; e < 44; e += 4) {
			let t = this.roundkey[e - 1];
			this.roundkey[e] = this.roundkey[e - 4] ^ pi[t >>> 16 & 255] & 0xff000000 ^ pi[t >>> 8 & 255] & 0xff0000 ^ pi[t >>> 0 & 255] & 65280 ^ pi[t >>> 24 & 255] & 255 ^ yi[e / 4 - 1], this.roundkey[e + 1] = this.roundkey[e - 3] ^ this.roundkey[e], this.roundkey[e + 2] = this.roundkey[e - 2] ^ this.roundkey[e + 1], this.roundkey[e + 3] = this.roundkey[e - 1] ^ this.roundkey[e + 2];
		}
		for (let e = 0, t = 40; e < t; e += 4, t -= 4) for (let n = 0; n < 4; n++) {
			let r = this.roundkey[e + n];
			this.roundkey[e + n] = this.roundkey[t + n], this.roundkey[t + n] = r;
		}
		for (let e = 4; e < 40; e += 4) for (let t = 0; t < 4; t++) {
			let n = this.roundkey[e + t];
			this.roundkey[e + t] = mi[pi[n >>> 24 & 255] & 255] ^ hi[pi[n >>> 16 & 255] & 255] ^ gi[pi[n >>> 8 & 255] & 255] ^ _i[pi[n >>> 0 & 255] & 255];
		}
	}
	decrypt() {
		let e = this.inView.getUint32(0, !1) ^ this.roundkey[0], t = this.inView.getUint32(4, !1) ^ this.roundkey[1], n = this.inView.getUint32(8, !1) ^ this.roundkey[2], r = this.inView.getUint32(12, !1) ^ this.roundkey[3], i = this.inView.getUint32(0, !1), a = this.inView.getUint32(4, !1), o = this.inView.getUint32(8, !1), s = this.inView.getUint32(12, !1), c, l, u, d;
		for (let i = 1; i < 10; i++) {
			let a = i * 4;
			c = mi[e >>> 24] ^ hi[r >>> 16 & 255] ^ gi[n >>> 8 & 255] ^ _i[t & 255] ^ this.roundkey[a], l = mi[t >>> 24] ^ hi[e >>> 16 & 255] ^ gi[r >>> 8 & 255] ^ _i[n & 255] ^ this.roundkey[a + 1], u = mi[n >>> 24] ^ hi[t >>> 16 & 255] ^ gi[e >>> 8 & 255] ^ _i[r & 255] ^ this.roundkey[a + 2], d = mi[r >>> 24] ^ hi[n >>> 16 & 255] ^ gi[t >>> 8 & 255] ^ _i[e & 255] ^ this.roundkey[a + 3], e = c, t = l, n = u, r = d;
		}
		let f = vi[e >>> 24 & 255] & 0xff000000 ^ vi[r >>> 16 & 255] & 0xff0000 ^ vi[n >>> 8 & 255] & 65280 ^ vi[t >>> 0 & 255] & 255 ^ this.roundkey[40], p = vi[t >>> 24 & 255] & 0xff000000 ^ vi[e >>> 16 & 255] & 0xff0000 ^ vi[r >>> 8 & 255] & 65280 ^ vi[n >>> 0 & 255] & 255 ^ this.roundkey[41], m = vi[n >>> 24 & 255] & 0xff000000 ^ vi[t >>> 16 & 255] & 0xff0000 ^ vi[e >>> 8 & 255] & 65280 ^ vi[r >>> 0 & 255] & 255 ^ this.roundkey[42], h = vi[r >>> 24 & 255] & 0xff000000 ^ vi[n >>> 16 & 255] & 0xff0000 ^ vi[t >>> 8 & 255] & 65280 ^ vi[e >>> 0 & 255] & 255 ^ this.roundkey[43];
		this.outView.setUint32(0, f ^ this.iv[0], !1), this.outView.setUint32(4, p ^ this.iv[1], !1), this.outView.setUint32(8, m ^ this.iv[2], !1), this.outView.setUint32(12, h ^ this.iv[3], !1), this.iv[0] = i, this.iv[1] = a, this.iv[2] = o, this.iv[3] = s;
	}
}, Ci = (e, t, n) => {
	let r = !1, i = !1, a = 0, o = 2 ** 16, s = new Si(), c = () => {
		i || (i = !0, n());
	};
	return new ReadableStream({
		pull: async (n) => {
			try {
				let i = r ? null : Promise.resolve(t());
				i?.catch(() => {});
				let l = o + 16, u = e.requestSliceRange(a, 0, l);
				if (M(u) && (u = await u), !u || u.length === 0) throw Error("Invalid ciphertext.");
				let d = u.length;
				if (d % 16 != 0) throw Error("Invalid ciphertext.");
				let f = d === l ? d - 16 : d, p = B(u, f), m = new Uint8Array(f);
				i && (s.init(await i), r = !0);
				for (let e = 0; e < f; e += 16) s.in.set(p.subarray(e, e + 16)), s.decrypt(), m.set(s.out, e);
				if (f < d) n.enqueue(m), a += f;
				else {
					let e = m[f - 1];
					if (e === 0 || e > 16) throw Error("Invalid PKCS#7 padding. Incorrect key or corrupted data.");
					let t = m.subarray(0, f - e);
					n.enqueue(t), n.close(), c();
				}
			} catch (e) {
				throw c(), e;
			}
		},
		cancel: () => {
			c();
		}
	});
}, wi = [
	2,
	1,
	1,
	2,
	2,
	2,
	2,
	1,
	1,
	2,
	2,
	1,
	1
], Ti = 64, Ei = class e extends ei {
	constructor(e) {
		super(e), this.moovSlice = null, this.currentTrack = null, this.tracks = [], this.idToTrack = /* @__PURE__ */ new Map(), this.metadataPromise = null, this.movieTimescale = -1, this.movieDurationInTimescale = -1, this.movieMatrix = s, this.isQuickTime = !1, this.metadataTags = {}, this.currentMetadataKeys = null, this.isFragmented = !1, this.fragmentTrackDefaults = /* @__PURE__ */ new Map(), this.psshBoxes = [], this.currentFragment = null, this.isReadingTraf = !1, this.currentFragmentTrackState = null, this.lastReadFragment = null, this.fragmentSummaries = /* @__PURE__ */ new Map(), this.decryptionKeyCache = /* @__PURE__ */ new Map(), this.boxNestingDepth = 0, this.reader = e._reader;
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.tracks.map((e) => e.trackBacking);
	}
	async getMimeType() {
		await this.readMetadata();
		let e = await this.getTrackBackings(), t = await Promise.all(e.map((e) => e.getDecoderConfig().then((e) => e?.codec ?? null)));
		return ri({
			isQuickTime: this.isQuickTime,
			hasVideo: this.tracks.some((e) => e.info?.type === "video"),
			hasAudio: this.tracks.some((e) => e.info?.type === "audio"),
			codecStrings: t.filter(Boolean)
		});
	}
	async getMetadataTags() {
		return await this.readMetadata(), this.metadataTags;
	}
	readMetadata() {
		return this.metadataPromise ??= (async () => {
			let e = 0, t = !1, n = !1;
			for (;;) {
				let r = this.reader.requestSliceRange(e, 8, 16);
				if (M(r) && (r = await r), !r) break;
				let i = e, a = oi(r);
				if (!a) break;
				if ((a.name === "ftyp" || a.name === "styp") && r.remainingLength >= 4) {
					let e = W(r, 4);
					this.isQuickTime = e === "qt  ";
				} else if (a.name === "moov") {
					let e = this.reader.requestSlice(r.filePos, a.contentSize);
					if (M(e) && (e = await e), !e) break;
					if (this.moovSlice = e, this.readContiguousBoxes(this.moovSlice), this.movieTimescale === -1) throw Error("Invalid moov box: missing mvhd box.");
					let o = this.metadataTags.raw?.iTunSMPB;
					for (let e of this.tracks) {
						if (typeof o == "string" && e.info?.type === "audio" && e.info.codec === "aac" && e.timestampOffset === 0) {
							let t = Number.parseInt(o.trim().split(/\s+/)[1] ?? "", 16);
							if (t > 0) {
								let n = t / e.info.sampleRate;
								e.timestampOffset = Math.round(n * e.timescale);
							}
						}
						let t = e.editListPreviousSegmentDurations / this.movieTimescale;
						e.timestampOffset -= Math.round(t * e.timescale);
					}
					t = this.isFragmented && this.reader.fileSize !== null && this.reader.fileSize > i + a.totalSize, n = !0;
					break;
				} else if (a.name === "moof") {
					if (!this.input._initInput) throw Error("\"moof\" box encountered with no \"moov\" box present; this file is likely a Segment as described in ISO/IEC 14496-12 Section 8.16. A separate init file that contains a \"moov\" box is required to read this file, please provide it using InputOptions.initInput.");
					await this.copyMetadataFromInitInput(this.input._initInput), t = !1, n = !0;
					break;
				}
				e = i + a.totalSize;
			}
			if (!n) {
				if (!this.input._initInput) throw Error("No \"moov\" box found; the file is invalid or incomplete.");
				await this.copyMetadataFromInitInput(this.input._initInput);
			}
			if (t) {
				D(this.reader.fileSize !== null);
				let e = this.reader.requestSlice(this.reader.fileSize - 4, 4);
				M(e) && (e = await e), D(e);
				let t = U(e), n = this.reader.fileSize - t;
				if (n >= 0 && n <= this.reader.fileSize - 16) {
					let e = this.reader.requestSliceRange(n, 8, 16);
					if (M(e) && (e = await e), e) {
						let t = oi(e);
						if (t && t.name === "mfra") {
							let n = this.reader.requestSlice(e.filePos, t.contentSize);
							M(n) && (n = await n), n && this.readContiguousBoxes(n);
						}
					}
				}
			}
			for (let e of this.tracks) {
				let t = e.fragmentLookupTable;
				t.sort((e, t) => e.timestamp - t.timestamp);
				let n = 0;
				for (let e of t) (n === 0 || e.timestamp !== t[n - 1].timestamp) && (t[n++] = e);
				t.length = n;
			}
		})();
	}
	async copyMetadataFromInitInput(t) {
		let n = await t._getDemuxer();
		if (n.constructor !== e) throw Error("Init input must match the input's format.");
		await n.readMetadata(), this.movieTimescale = n.movieTimescale, this.movieDurationInTimescale = n.movieDurationInTimescale, this.movieMatrix = n.movieMatrix, this.metadataTags = n.metadataTags, this.isFragmented = !0, this.fragmentTrackDefaults = n.fragmentTrackDefaults, this.psshBoxes = n.psshBoxes;
		for (let e of n.tracks) {
			let t = {
				id: e.id,
				demuxer: this,
				trackBacking: null,
				disposition: e.disposition,
				timescale: e.timescale,
				durationInMediaTimescale: e.durationInMediaTimescale,
				durationInMovieTimescale: e.durationInMovieTimescale,
				matrix: e.matrix,
				internalCodecId: e.internalCodecId,
				name: e.name,
				languageCode: e.languageCode,
				sampleTableByteOffset: null,
				sampleTable: null,
				fragmentLookupTable: [],
				fragmentPositionCache: [],
				editListPreviousSegmentDurations: e.editListPreviousSegmentDurations,
				timestampOffset: e.timestampOffset,
				encryptionInfo: e.encryptionInfo,
				encryptionAuxInfo: null,
				frmaCodecString: null,
				maxBitrate: e.maxBitrate,
				avgBitrate: e.avgBitrate,
				info: e.info
			};
			e.trackBacking && (D(t.info), t.info.type === "video" && t.info.width !== -1 ? (t.trackBacking = new ta(t), this.tracks.push(t), this.idToTrack.set(t.id, t)) : t.info.type === "audio" && t.info.numberOfChannels !== -1 && (t.trackBacking = new na(t), this.tracks.push(t), this.idToTrack.set(t.id, t)));
		}
	}
	getSampleTableForTrack(e) {
		if (e.sampleTable) return e.sampleTable;
		let t = {
			sampleTimingEntries: [],
			sampleCompositionTimeOffsets: [],
			sampleSizes: [],
			sampleCount: 0,
			cumulativeSampleSizes: null,
			keySampleIndices: null,
			chunkOffsets: [],
			sampleToChunk: [],
			sortedCompositionTimeOffsets: null
		};
		if (e.sampleTable = t, e.sampleTableByteOffset === null) return t;
		D(this.moovSlice);
		let n = this.moovSlice.slice(e.sampleTableByteOffset);
		this.currentTrack = e;
		try {
			this.traverseBox(n);
		} catch (t) {
			throw e.sampleTable = null, t;
		} finally {
			this.currentTrack = null;
		}
		let r = g(t.sampleTimingEntries), i = O(t.sampleToChunk, t.chunkOffsets.length - 1, (e) => e.startChunkIndex), a = t.sampleToChunk[i];
		if (t.sampleCount = Math.min(t.sampleCount, r ? r.startIndex + r.count : 0, a ? a.startSampleIndex + (t.chunkOffsets.length - a.startChunkIndex) * a.samplesPerChunk : 0), ha(t.sampleTimingEntries, t.sampleCount), ha(t.sampleCompositionTimeOffsets, t.sampleCount), e.info?.type === "audio" && e.info.codec && xv.includes(e.info.codec) && t.sampleCompositionTimeOffsets.length === 0 && t.sampleTimingEntries.length > 0) {
			D(e.info?.type === "audio");
			let n = by(e.info.codec), r = [], i = [];
			for (let a = 0; a < t.sampleToChunk.length; a++) {
				let o = t.sampleToChunk[a], s = t.sampleToChunk[a + 1], c = Math.min(s ? s.startChunkIndex : 1e400, t.chunkOffsets.length) - o.startChunkIndex, l = i.length;
				for (let a = 0; a < c; a++) {
					let s = o.startSampleIndex + a * o.samplesPerChunk, c = s + o.samplesPerChunk, l = O(t.sampleTimingEntries, s, (e) => e.startIndex), u = t.sampleTimingEntries[l], d = O(t.sampleTimingEntries, c, (e) => e.startIndex), f = t.sampleTimingEntries[d], p = u.startDecodeTimestamp + (s - u.startIndex) * u.delta, m = f.startDecodeTimestamp + (c - f.startIndex) * f.delta - p, h = g(r);
					h && h.delta === m ? h.count++ : r.push({
						startIndex: i.length,
						startDecodeTimestamp: p,
						count: 1,
						delta: m
					});
					let _ = Math.round(m * e.info.sampleRate / e.timescale) * n.sampleSize * e.info.numberOfChannels;
					i.push(_);
				}
				o.startSampleIndex = l, o.samplesPerChunk = 1;
			}
			t.sampleTimingEntries = r, t.sampleSizes = i, t.sampleCount = i.length;
		}
		if (t.sampleCompositionTimeOffsets.length > 0) {
			let e = t.sampleCompositionTimeOffsets, n = g(e), r = n.startIndex + n.count;
			r < t.sampleCount && e.push({
				startIndex: r,
				count: t.sampleCount - r,
				offset: 0,
				startTimestamp: -1,
				lastTimestamp: -1,
				maxLastTimestamp: -1
			});
			let i = e.filter((e) => e.count > 0), a = t.sampleTimingEntries, o = 0, s = (e) => {
				for (; o + 1 < a.length && a[o + 1].startIndex <= e;) o++;
				let t = a[o];
				return t.startDecodeTimestamp + (e - t.startIndex) * t.delta;
			};
			for (let e of i) {
				let t = e.startIndex + e.count - 1;
				e.startTimestamp = s(e.startIndex) + e.offset, e.lastTimestamp = s(t) + e.offset;
			}
			i.sort((e, t) => e.startTimestamp - t.startTimestamp || e.startIndex - t.startIndex);
			let c = -1e400;
			for (let e of i) c = Math.max(c, e.lastTimestamp), e.maxLastTimestamp = c;
			t.sortedCompositionTimeOffsets = i;
		}
		if (t.sampleSizes.length > 1) {
			t.cumulativeSampleSizes = [0];
			for (let e = 0; e < t.sampleSizes.length; e++) t.cumulativeSampleSizes.push(t.cumulativeSampleSizes[e] + t.sampleSizes[e]);
		}
		return t;
	}
	readFragment(e) {
		if (this.lastReadFragment?.moofOffset === e) return this.lastReadFragment.promise;
		let t = (async () => {
			let t = this.reader.requestSliceRange(e, 8, 16);
			M(t) && (t = await t), D(t);
			let n = oi(t);
			D(n?.name === "moof");
			let r = this.reader.requestSlice(e, n.totalSize);
			if (M(r) && (r = await r), !r) return null;
			this.traverseBox(r);
			let i = this.currentFragment;
			D(i && i.moofOffset === e), this.currentFragment = null, this.fragmentSummaries.set(e, {
				moofSize: i.moofSize,
				trackIds: new Set(i.trackData.keys())
			});
			for (let [, e] of i.trackData) {
				let t = e.track, { fragmentPositionCache: n } = t;
				if (!e.startTimestampIsFinal) {
					let r = ge(t.fragmentLookupTable, i.moofOffset, (e) => e.moofOffset), a = t.fragmentLookupTable[r];
					if (a && e.trunSampleCounts.length >= a.trunNumber && e.trunSampleCounts[a.trunNumber - 1] >= a.sampleNumber) {
						let t = 0;
						for (let n = 1; n < a.trunNumber; n++) t += e.trunSampleCounts[n - 1];
						t += a.sampleNumber - 1;
						let n = e.samples[t];
						D(n), fa(e, a.timestamp - n.presentationTimestamp);
					} else {
						let r = O(n, i.moofOffset - 1, (e) => e.moofOffset);
						if (r !== -1) fa(e, n[r].endDecodeTimestamp);
						else {
							let n = g(this.getSampleTableForTrack(t).sampleTimingEntries);
							if (n) {
								let { startDecodeTimestamp: t, count: r, delta: i } = n;
								fa(e, t + r * i);
							}
						}
					}
					e.startTimestampIsFinal = !0;
				}
				let r = O(n, e.startTimestamp, (e) => e.startTimestamp), a = n[r], o = n[r + 1];
				if ((!a || a.moofOffset < i.moofOffset) && (!o || o.moofOffset > i.moofOffset) && n.splice(r + 1, 0, {
					moofOffset: i.moofOffset,
					startTimestamp: e.startTimestamp,
					endDecodeTimestamp: e.endDecodeTimestamp,
					hasKeyFrame: e.firstKeyFrameTimestamp !== null
				}), e.encryptionAuxInfo && t.encryptionInfo) {
					let n = await _a(this.reader, t.encryptionInfo, e.encryptionAuxInfo);
					for (let t = 0; t < Math.min(e.samples.length, n.length); t++) {
						let r = n[t];
						e.samples[t].encryption = r;
					}
				}
			}
			return i;
		})();
		return this.lastReadFragment = {
			moofOffset: e,
			promise: t
		}, t.catch(() => {
			this.lastReadFragment?.promise === t && (this.lastReadFragment = null);
		}), t;
	}
	readContiguousBoxes(e) {
		if (this.boxNestingDepth === Ti) throw Error("Invalid file: boxes are nested too deeply.");
		let t = e.filePos;
		this.boxNestingDepth++;
		try {
			for (; e.filePos - t <= e.length - 8 && this.traverseBox(e););
		} finally {
			this.boxNestingDepth--;
		}
	}
	*iterateContiguousBoxes(e) {
		let t = e.filePos;
		for (; e.filePos - t <= e.length - 8;) {
			let t = e.filePos, n = oi(e);
			if (!n) break;
			yield {
				boxInfo: n,
				slice: e
			}, e.filePos = t + n.totalSize;
		}
	}
	traverseBox(e) {
		let t = e.filePos, n = oi(e);
		if (!n) return !1;
		let r = e.filePos, i = t + n.totalSize;
		switch (n.name) {
			case "mdia":
			case "minf":
			case "dinf":
			case "mfra":
			case "edts":
			case "sinf":
			case "schi":
				this.readContiguousBoxes(e.slice(r, n.contentSize));
				break;
			case "mvhd":
				{
					let t = V(e), n;
					if (e.skip(3), t === 1 ? (n = pg(e), e.skip(8), this.movieTimescale = U(e), this.movieDurationInTimescale = pg(e)) : (n = U(e), e.skip(4), this.movieTimescale = U(e), this.movieDurationInTimescale = U(e)), n !== 0 && (this.metadataTags.creationTime = /* @__PURE__ */ new Date(1e3 * (n - ni))), this.movieTimescale === 0) throw Error("Invalid mvhd box: timescale must not be 0.");
					e.skip(16), this.movieMatrix = pa(e);
				}
				break;
			case "trak":
				{
					if (this.currentFragment || this.currentTrack) break;
					let t = {
						id: -1,
						demuxer: this,
						trackBacking: null,
						disposition: {
							...wn,
							primary: !1
						},
						info: null,
						timescale: -1,
						durationInMovieTimescale: -1,
						durationInMediaTimescale: -1,
						matrix: s,
						internalCodecId: null,
						name: null,
						languageCode: "und",
						sampleTableByteOffset: -1,
						sampleTable: null,
						fragmentLookupTable: [],
						fragmentPositionCache: [],
						editListPreviousSegmentDurations: 0,
						timestampOffset: 0,
						encryptionInfo: null,
						encryptionAuxInfo: null,
						frmaCodecString: null,
						maxBitrate: null,
						avgBitrate: null
					};
					this.currentTrack = t, this.readContiguousBoxes(e.slice(r, n.contentSize)), t.id !== -1 && t.timescale !== -1 && t.info !== null && t.sampleTableByteOffset !== -1 && (t.info.type === "video" && t.info.width !== -1 ? (t.trackBacking = new ta(t), this.tracks.push(t), this.idToTrack.set(t.id, t)) : t.info.type === "audio" && t.info.numberOfChannels !== -1 && (t.trackBacking = new na(t), this.tracks.push(t), this.idToTrack.set(t.id, t))), this.currentTrack = null;
				}
				break;
			case "tkhd":
				{
					let t = this.currentTrack;
					if (!t || this.currentFragment) break;
					let n = V(e), r = !!(og(e) & 1);
					if (t.disposition.default = r, n === 0) e.skip(8), t.id = U(e), e.skip(4), t.durationInMovieTimescale = U(e);
					else if (n === 1) e.skip(16), t.id = U(e), e.skip(4), t.durationInMovieTimescale = pg(e);
					else throw Error(`Incorrect track header version ${n}.`);
					e.skip(16), t.matrix = m(pa(e), this.movieMatrix);
				}
				break;
			case "elst":
				{
					let t = this.currentTrack;
					if (!t) break;
					let n = V(e);
					e.skip(3);
					let r = !1, i = 0, a = U(e);
					for (let o = 0; o < a; o++) {
						let a = n === 1 ? pg(e) : U(e), o = n === 1 ? mg(e) : ug(e), s = si(e);
						if (r) {
							N._warn("Unsupported edit list: multiple edits are not currently supported. Only using first edit.");
							break;
						}
						if (o === -1) i += a;
						else {
							if (s !== 1) {
								N._warn("Unsupported edit list entry: media rate must be 1.");
								break;
							}
							t.editListPreviousSegmentDurations = i, t.timestampOffset = o, r = !0;
						}
					}
				}
				break;
			case "mdhd":
				{
					let t = this.currentTrack;
					if (!t) break;
					let n = V(e);
					if (e.skip(3), n === 0 ? (e.skip(8), t.timescale = U(e), t.durationInMediaTimescale = U(e)) : n === 1 && (e.skip(16), t.timescale = U(e), t.durationInMediaTimescale = pg(e)), t.durationInMediaTimescale === 2 ** (n === 1 ? 64 : 32) - 1 && (t.durationInMediaTimescale = -1), t.timescale === 0) throw Error("Invalid mdhd box: timescale must not be 0.");
					let r = H(e);
					if (r > 0) {
						t.languageCode = "";
						for (let e = 0; e < 3; e++) t.languageCode = String.fromCharCode(96 + (r & 31)) + t.languageCode, r >>= 5;
						ct(t.languageCode) || (t.languageCode = "und");
					}
				}
				break;
			case "hdlr":
				{
					let t = this.currentTrack;
					if (!t) break;
					e.skip(8);
					let n = W(e, 4);
					n === "vide" ? t.info = {
						type: "video",
						width: -1,
						height: -1,
						squarePixelWidth: -1,
						squarePixelHeight: -1,
						codec: null,
						codecDescription: null,
						colorSpace: { ...le },
						avcType: null,
						avcCodecInfo: null,
						hevcType: null,
						hevcCodecInfo: null,
						vp9CodecInfo: null,
						av1CodecInfo: null,
						proresCodecInfo: null,
						proresFormat: null
					} : n === "soun" && (t.info = {
						type: "audio",
						numberOfChannels: -1,
						sampleRate: -1,
						codec: null,
						codecDescription: null,
						aacCodecInfo: null,
						dtsFormat: null,
						pcmLittleEndian: !1,
						pcmSampleSize: null
					});
				}
				break;
			case "stbl":
				{
					let i = this.currentTrack;
					if (!i) break;
					i.sampleTableByteOffset = t, this.readContiguousBoxes(e.slice(r, n.contentSize));
				}
				break;
			case "stsd":
				{
					let t = this.currentTrack;
					if (!t || t.info === null || t.sampleTable) break;
					let n = V(e);
					e.skip(3);
					let r = U(e);
					for (let i = 0; i < r; i++) {
						let r = e.filePos, i = oi(e);
						if (!i) break;
						t.internalCodecId = i.name;
						let a = i.name.toLowerCase();
						if (t.info.type === "video") {
							e.skip(24), t.info.width = H(e), t.info.height = H(e), t.info.squarePixelWidth = t.info.width, t.info.squarePixelHeight = t.info.height, e.skip(50), t.frmaCodecString = null, this.readContiguousBoxes(e.slice(e.filePos, r + i.totalSize - e.filePos));
							let n = a === "encv" ? t.frmaCodecString : a;
							t.frmaCodecString = null, n === "avc1" || n === "avc3" || n === "aivx" || n === "xalg" || n === "avlg" ? (t.info.codec = "avc", t.info.avcType = n === "avc3" || n === "aivx" ? 3 : 1) : n === "hvc1" || n === "hev1" ? (t.info.codec = "hevc", t.info.hevcType = n) : n === "vp08" ? t.info.codec = "vp8" : n === "vp09" ? t.info.codec = "vp9" : n === "av01" ? t.info.codec = "av1" : ay.includes(a) ? (t.info.codec = "prores", t.info.proresFormat = a) : n === null ? N._warn("Unknown encrypted video codec due to missing frma box.") : N._warn(`Unsupported video codec (sample entry type '${i.name}').`);
						} else {
							e.skip(8);
							let o = H(e);
							e.skip(6);
							let s = H(e), c = H(e);
							e.skip(4);
							let l = U(e) / 65536, u = null;
							n === 0 && o > 0 && (o === 1 ? (e.skip(4), c = 8 * U(e), e.skip(8)) : o === 2 && (e.skip(4), l = _g(e), s = U(e), e.skip(4), c = U(e), u = U(e), e.skip(8))), t.info.numberOfChannels = s, t.info.sampleRate = l || t.timescale, t.frmaCodecString = null, this.readContiguousBoxes(e.slice(e.filePos, r + i.totalSize - e.filePos));
							let d = a === "enca" ? t.frmaCodecString : a;
							if (t.frmaCodecString = null, d !== "mp4a") {
								if (d === ".mp3") t.info.codec = "mp3";
								else if (d === "opus") t.info.codec = "opus", t.info.sampleRate = _y;
								else if (d === "flac") t.info.codec = "flac";
								else if (d === "ulaw") t.info.codec = "ulaw";
								else if (d === "alaw") t.info.codec = "alaw";
								else if (d === "ac-3") t.info.codec = "ac3";
								else if (d === "ec-3") t.info.codec = "eac3";
								else if (oy.includes(d)) t.info.codec = "dts", t.info.dtsFormat = d;
								else if (d === "mlpa") t.info.codec = "truehd";
								else if (d === "twos") c === 8 ? t.info.codec = "pcm-s8" : c === 16 ? t.info.codec = t.info.pcmLittleEndian ? "pcm-s16" : "pcm-s16be" : (N._warn(`Unsupported sample size ${c} for codec 'twos'.`), t.info.codec = null);
								else if (d === "sowt") c === 8 ? t.info.codec = "pcm-s8" : c === 16 ? t.info.codec = "pcm-s16" : (N._warn(`Unsupported sample size ${c} for codec 'sowt'.`), t.info.codec = null);
								else if (d === "raw ") t.info.codec = "pcm-u8";
								else if (d === "in24") t.info.codec = t.info.pcmLittleEndian ? "pcm-s24" : "pcm-s24be";
								else if (d === "in32") t.info.codec = t.info.pcmLittleEndian ? "pcm-s32" : "pcm-s32be";
								else if (d === "fl32") t.info.codec = t.info.pcmLittleEndian ? "pcm-f32" : "pcm-f32be";
								else if (d === "fl64") t.info.codec = t.info.pcmLittleEndian ? "pcm-f64" : "pcm-f64be";
								else if (d === "ipcm") {
									let e = t.info.pcmSampleSize;
									t.info.pcmLittleEndian ? e === 16 ? t.info.codec = "pcm-s16" : e === 24 ? t.info.codec = "pcm-s24" : e === 32 ? t.info.codec = "pcm-s32" : (N._warn(`Invalid ipcm sample size ${e}.`), t.info.codec = null) : e === 16 ? t.info.codec = "pcm-s16be" : e === 24 ? t.info.codec = "pcm-s24be" : e === 32 ? t.info.codec = "pcm-s32be" : (N._warn(`Invalid ipcm sample size ${e}.`), t.info.codec = null);
								} else if (d === "fpcm") {
									let e = t.info.pcmSampleSize;
									t.info.pcmLittleEndian ? e === 32 ? t.info.codec = "pcm-f32" : e === 64 ? t.info.codec = "pcm-f64" : (N._warn(`Invalid fpcm sample size ${e}.`), t.info.codec = null) : e === 32 ? t.info.codec = "pcm-f32be" : e === 64 ? t.info.codec = "pcm-f64be" : (N._warn(`Invalid fpcm sample size ${e}.`), t.info.codec = null);
								} else if (d === "lpcm" && u !== null) {
									let e = c + 7 >> 3, n = !!(u & 1), r = !!(u & 2), i = u & 4 ? -1 : 0;
									c > 0 && c <= 64 && (n ? c === 32 ? t.info.codec = r ? "pcm-f32be" : "pcm-f32" : c === 64 && (t.info.codec = r ? "pcm-f64be" : "pcm-f64") : i & 1 << e - 1 ? e === 1 ? t.info.codec = "pcm-s8" : e === 2 ? t.info.codec = r ? "pcm-s16be" : "pcm-s16" : e === 3 ? t.info.codec = r ? "pcm-s24be" : "pcm-s24" : e === 4 && (t.info.codec = r ? "pcm-s32be" : "pcm-s32") : e === 1 && (t.info.codec = "pcm-u8")), t.info.codec === null && N._warn("Unsupported PCM format.");
								} else d === null ? N._warn("Unknown encrypted audio codec due to missing frma box.") : N._warn(`Unsupported audio codec (sample entry type '${i.name}').`);
							}
						}
						e.filePos = r + i.totalSize;
					}
				}
				break;
			case "frma":
				{
					let t = this.currentTrack;
					if (!t) break;
					t.frmaCodecString = W(e, 4).toLowerCase();
				}
				break;
			case "schm":
				{
					let t = this.currentTrack;
					if (!t) break;
					e.skip(4);
					let n = W(e, 4);
					n === "cenc" || n === "cens" || n === "cbcs" ? t.encryptionInfo = {
						scheme: n,
						defaultKid: null,
						defaultIsProtected: null,
						defaultPerSampleIvSize: null,
						defaultConstantIv: null,
						defaultCryptByteBlock: null,
						defaultSkipByteBlock: null
					} : N._warn(`Unsupported encryption scheme '${n}'.`);
				}
				break;
			case "tenc":
				{
					let t = this.currentTrack;
					if (!t || !t.encryptionInfo) break;
					let n = V(e);
					e.skip(3), e.skip(1);
					let r = V(e);
					if (n > 0 ? (t.encryptionInfo.defaultCryptByteBlock = r >> 4, t.encryptionInfo.defaultSkipByteBlock = r & 15) : (t.encryptionInfo.defaultCryptByteBlock = 0, t.encryptionInfo.defaultSkipByteBlock = 0), t.encryptionInfo.defaultIsProtected = V(e) !== 0, t.encryptionInfo.defaultPerSampleIvSize = V(e), t.encryptionInfo.defaultKid = pe(B(e, 16)), t.encryptionInfo.defaultPerSampleIvSize > 16) throw Error("Invalid tenc box: IV size must not exceed 16 bytes.");
					if (t.encryptionInfo.defaultIsProtected && t.encryptionInfo.defaultPerSampleIvSize === 0) {
						let n = V(e);
						if (n > 16) throw Error("Invalid tenc box: IV size must not exceed 16 bytes.");
						let r = /* @__PURE__ */ new Uint8Array(16);
						r.set(B(e, n), 0), t.encryptionInfo.defaultConstantIv = r;
					}
				}
				break;
			case "avcC":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "video" || n.contentSize === 0) break;
					t.info.codecDescription = B(e, n.contentSize);
					let r = s_(t.info.codecDescription)?.sequenceParameterSets[0], i = r && u_(r);
					i && ma(t, i.pixelAspectRatio);
				}
				break;
			case "hvcC":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "video" || n.contentSize === 0) break;
					t.info.codecDescription = B(e, n.contentSize);
					let r = T_(t.info.codecDescription)?.arrays.find((e) => e.nalUnitType === G.SPS_NUT)?.nalUnits[0], i = r && h_(r);
					i && ma(t, i.pixelAspectRatio);
				}
				break;
			case "vpcC":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "video") break;
					e.skip(4);
					let n = V(e), r = V(e), i = V(e), a = i >> 4, o = i >> 1 & 7, s = i & 1, c = V(e), l = V(e), u = V(e);
					t.info.vp9CodecInfo = {
						profile: n,
						level: r,
						bitDepth: a,
						chromaSubsampling: o,
						videoFullRangeFlag: s,
						colourPrimaries: c,
						transferCharacteristics: l,
						matrixCoefficients: u
					};
				}
				break;
			case "av1C":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "video") break;
					e.skip(1);
					let r = V(e), i = r >> 5, a = r & 31, o = V(e), s = o >> 7, c = o >> 6 & 1, l = o >> 5 & 1, u = o >> 4 & 1, d = o >> 3 & 1, f = o >> 2 & 1, p = o & 3, m = i === 2 && c ? l ? 12 : 10 : c ? 10 : 8;
					e.skip(1);
					let h = a1(B(e, n.contentSize - 4));
					t.info.av1CodecInfo = {
						profile: i,
						level: a,
						tier: s,
						bitDepth: m,
						monochrome: u,
						chromaSubsamplingX: d,
						chromaSubsamplingY: f,
						chromaSamplePosition: p,
						videoFullRangeFlag: h?.videoFullRangeFlag ?? 0,
						colourPrimaries: h?.colourPrimaries ?? 2,
						transferCharacteristics: h?.transferCharacteristics ?? 2,
						matrixCoefficients: h?.matrixCoefficients ?? 2
					};
				}
				break;
			case "colr":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "video") break;
					let n = W(e, 4);
					if (n !== "nclx" && n !== "nclc") break;
					let r = H(e), i = H(e), a = H(e), o;
					n === "nclx" && (o = !!(V(e) & 128)), t.info.colorSpace = {
						primaries: re[r],
						transfer: ae[i],
						matrix: se[a],
						fullRange: o
					};
				}
				break;
			case "pasp":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "video") break;
					let n = U(e), r = U(e);
					n > 0 && r > 0 && (t.info.squarePixelWidth = t.info.width, t.info.squarePixelHeight = t.info.height, n > r ? t.info.squarePixelWidth = Math.round(t.info.width * n / r) : t.info.squarePixelHeight = Math.round(t.info.height * r / n));
				}
				break;
			case "btrt":
				{
					let t = this.currentTrack;
					if (!t) break;
					e.skip(4);
					let n = U(e), r = U(e);
					t.maxBitrate = n > 0 ? n : null, t.avgBitrate = r > 0 ? r : null;
				}
				break;
			case "wave":
				this.readContiguousBoxes(e.slice(r, n.contentSize));
				break;
			case "esds":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					e.skip(4);
					let { objectTypeIndication: n, decoderSpecificInfo: r } = ui(e);
					if (n === 64 || n === 103 ? (t.info.codec = "aac", t.info.aacCodecInfo = {
						isMpeg2: n === 103,
						objectType: null
					}) : n === 105 || n === 107 ? t.info.codec = "mp3" : n === 221 ? t.info.codec = "vorbis" : n === 169 ? t.info.codec = "dts" : N._warn(`Unsupported audio codec (objectTypeIndication ${n}) - discarding track.`), r && (t.info.codecDescription = r, t.info.codec === "aac")) {
						let e = nr(t.info.codecDescription);
						e.outputNumberOfChannels !== null && (t.info.numberOfChannels = e.outputNumberOfChannels), e.outputSampleRate !== null && (t.info.sampleRate = e.outputSampleRate);
					}
				}
				break;
			case "enda":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					t.info.pcmLittleEndian = !!(H(e) & 255);
				}
				break;
			case "pcmC":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					e.skip(4);
					let n = V(e);
					t.info.pcmLittleEndian = !!(n & 1), t.info.pcmSampleSize = V(e);
				}
				break;
			case "srat":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					e.skip(4), t.info.sampleRate = U(e);
				}
				break;
			case "dOps":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					e.skip(1);
					let r = V(e), i = H(e), a = U(e), o = sg(e), s = V(e), c = s === 0 ? /* @__PURE__ */ new Uint8Array() : B(e, n.contentSize - 11), l = new Uint8Array(19 + c.byteLength), u = new DataView(l.buffer);
					u.setUint32(0, 0x4f707573, !1), u.setUint32(4, 0x48656164, !1), u.setUint8(8, 1), u.setUint8(9, r), u.setUint16(10, i, !0), u.setUint32(12, a, !0), u.setInt16(16, o, !0), u.setUint8(18, s), l.set(c, 19), t.info.codecDescription = l, t.info.numberOfChannels = r;
				}
				break;
			case "dfLa":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					e.skip(4);
					let n = e.filePos;
					for (; e.filePos < i;) {
						let n = V(e), r = og(e);
						if ((n & 127) === g1.STREAMINFO) {
							e.skip(10);
							let n = U(e), r = n >>> 12, i = (n >> 9 & 7) + 1;
							t.info.sampleRate = r, t.info.numberOfChannels = i, e.skip(20);
						} else e.skip(r);
						if (n & 128) break;
					}
					let r = e.filePos;
					e.filePos = n;
					let a = B(e, r - n), o = new Uint8Array(4 + a.byteLength);
					new DataView(o.buffer).setUint32(0, 0x664c6143, !1), o.set(a, 4), t.info.codecDescription = o;
				}
				break;
			case "dac3":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					let n = new P(B(e, 3)), r = n.readBits(2);
					n.skipBits(8);
					let i = n.readBits(3), a = n.readBits(1);
					r < 3 && (t.info.sampleRate = wr[r]), t.info.numberOfChannels = v1[i] + a;
				}
				break;
			case "dec3":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					let r = T1(B(e, n.contentSize));
					if (!r) {
						N._warn("Invalid dec3 box contents, ignoring.");
						break;
					}
					let i = E1(r);
					i !== null && (t.info.sampleRate = i), t.info.numberOfChannels = e0(r);
				}
				break;
			case "ddts":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					let r = _0(B(e, Math.min(n.contentSize, 20)));
					if (!r) {
						N._warn("Invalid ddts box contents, ignoring.");
						break;
					}
					t.info.sampleRate = r.sampleRate, r.numberOfChannels !== null && (t.info.numberOfChannels = r.numberOfChannels);
				}
				break;
			case "dmlp":
				{
					let t = this.currentTrack;
					if (!t || t.info?.type !== "audio") break;
					let n = U(e), r = n >>> 28;
					if (r === 15) {
						N._warn("Invalid dmlp box contents, ignoring.");
						break;
					}
					t.info.sampleRate = (r & 8 ? 44100 : 48e3) << (r & 7);
					let i = n >>> 15 & 31, a = n & 8191 || i, o = 0;
					for (let e = 0; e < wi.length; e++) a & 1 << e && (o += wi[e]);
					t.info.numberOfChannels = o;
				}
				break;
			case "stts":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4);
					let n = U(e), r = 0, i = 0;
					for (let a = 0; a < n; a++) {
						let n = U(e), a = U(e);
						t.sampleTable.sampleTimingEntries.push({
							startIndex: r,
							startDecodeTimestamp: i,
							count: n,
							delta: a
						}), r += n, i += n * a;
					}
				}
				break;
			case "ctts":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4);
					let n = U(e), r = 0;
					for (let i = 0; i < n; i++) {
						let n = U(e), i = ug(e);
						t.sampleTable.sampleCompositionTimeOffsets.push({
							startIndex: r,
							count: n,
							offset: i,
							startTimestamp: -1,
							lastTimestamp: -1,
							maxLastTimestamp: -1
						}), r += n;
					}
				}
				break;
			case "stsz":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4);
					let n = U(e), r = U(e);
					if (n === 0) for (let n = 0; n < r; n++) {
						let n = U(e);
						t.sampleTable.sampleSizes.push(n);
					}
					else t.sampleTable.sampleSizes.push(n);
					t.sampleTable.sampleCount = r;
				}
				break;
			case "stz2":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4), e.skip(3);
					let n = V(e), r = U(e);
					if (n !== 4 && n !== 8 && n !== 16) throw Error(`Invalid stz2 box: unsupported field size ${n}.`);
					let i = new P(B(e, Math.ceil(r * n / 8)));
					for (let e = 0; e < r; e++) {
						let e = i.readBits(n);
						t.sampleTable.sampleSizes.push(e);
					}
					t.sampleTable.sampleCount = r;
				}
				break;
			case "stss":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4), t.sampleTable.keySampleIndices = [];
					let n = U(e);
					for (let r = 0; r < n; r++) {
						let n = U(e) - 1;
						t.sampleTable.keySampleIndices.push(n);
					}
					t.sampleTable.keySampleIndices.sort((e, t) => e - t), t.sampleTable.keySampleIndices[0] !== 0 && t.sampleTable.keySampleIndices.unshift(0);
				}
				break;
			case "stsc":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4);
					let n = U(e), r = 0;
					for (let i = 0; i < n; i++) {
						let n = U(e) - 1, i = U(e), a = U(e), o = g(t.sampleTable.sampleToChunk);
						o && n <= o.startChunkIndex ? r++ : t.sampleTable.sampleToChunk.push({
							startSampleIndex: -1,
							startChunkIndex: n,
							samplesPerChunk: i,
							sampleDescriptionIndex: a
						});
					}
					r > 0 && N._warn(`Skipped ${r} invalid stsc entries whose chunk indices weren't strictly increasing.`);
					let i = 0;
					for (let e = 0; e < t.sampleTable.sampleToChunk.length; e++) if (t.sampleTable.sampleToChunk[e].startSampleIndex = i, e < t.sampleTable.sampleToChunk.length - 1) {
						let n = t.sampleTable.sampleToChunk[e + 1].startChunkIndex - t.sampleTable.sampleToChunk[e].startChunkIndex;
						i += n * t.sampleTable.sampleToChunk[e].samplesPerChunk;
					}
				}
				break;
			case "stco":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4);
					let n = U(e);
					for (let r = 0; r < n; r++) {
						let n = U(e);
						t.sampleTable.chunkOffsets.push(n);
					}
				}
				break;
			case "co64":
				{
					let t = this.currentTrack;
					if (!t || !t.sampleTable) break;
					e.skip(4);
					let n = U(e);
					for (let r = 0; r < n; r++) {
						let n = pg(e);
						t.sampleTable.chunkOffsets.push(n);
					}
				}
				break;
			case "mvex":
				this.isFragmented = !0, this.readContiguousBoxes(e.slice(r, n.contentSize));
				break;
			case "mehd":
				{
					let t = V(e);
					e.skip(3);
					let n = t === 1 ? pg(e) : U(e);
					this.movieDurationInTimescale = n;
				}
				break;
			case "trex":
				{
					e.skip(4);
					let t = U(e), n = U(e), r = U(e), i = U(e), a = U(e);
					this.fragmentTrackDefaults.set(t, {
						trackId: t,
						defaultSampleDescriptionIndex: n,
						defaultSampleDuration: r,
						defaultSampleSize: i,
						defaultSampleFlags: a
					});
				}
				break;
			case "tfra":
				{
					let t = V(e);
					e.skip(3);
					let n = U(e), r = this.idToTrack.get(n);
					if (!r) break;
					let i = U(e), a = (i & 48) >> 4, o = (i & 12) >> 2, s = i & 3, c = [
						V,
						H,
						og,
						U
					], l = c[a], u = c[o], d = c[s], f = U(e);
					for (let n = 0; n < f; n++) {
						let n = t === 1 ? pg(e) : U(e), i = t === 1 ? pg(e) : U(e);
						l(e);
						let a = u(e), o = d(e);
						a >= 1 && o >= 1 && r.fragmentLookupTable.push({
							timestamp: n,
							moofOffset: i,
							trunNumber: a,
							sampleNumber: o
						});
					}
				}
				break;
			case "moof":
				if (this.currentFragment) break;
				this.currentFragment = {
					moofOffset: t,
					moofSize: n.totalSize,
					implicitBaseDataOffset: t,
					trackData: /* @__PURE__ */ new Map(),
					psshBoxes: [],
					sampleCount: 0
				};
				try {
					this.readContiguousBoxes(e.slice(r, n.contentSize));
				} catch (e) {
					throw this.currentFragment = null, e;
				} finally {
					this.currentTrack = null, this.currentFragmentTrackState = null;
				}
				break;
			case "traf":
				{
					if (!this.currentFragment || this.isReadingTraf) break;
					this.isReadingTraf = !0;
					try {
						this.readContiguousBoxes(e.slice(r, n.contentSize));
					} finally {
						this.isReadingTraf = !1;
					}
					let t = this.currentFragmentTrackState;
					if (this.currentFragmentTrackState = null, this.currentTrack) {
						D(t);
						let e = this.currentFragment.trackData.get(this.currentTrack.id);
						e: if (e) {
							if (e.samples.length === 0) {
								this.currentFragment.trackData.delete(this.currentTrack.id);
								break e;
							}
							e.presentationTimestamps = e.samples.map((e, t) => ({
								presentationTimestamp: e.presentationTimestamp,
								sampleIndex: t
							})).sort((e, t) => e.presentationTimestamp - t.presentationTimestamp);
							for (let t = 0; t < e.presentationTimestamps.length; t++) {
								let n = e.presentationTimestamps[t], r = e.samples[n.sampleIndex];
								e.firstKeyFrameTimestamp === null && r.isKeyFrame && (e.firstKeyFrameTimestamp = r.presentationTimestamp), t < e.presentationTimestamps.length - 1 && (r.duration = e.presentationTimestamps[t + 1].presentationTimestamp - n.presentationTimestamp);
							}
							let n = e.samples[e.presentationTimestamps[0].sampleIndex], r = e.samples[g(e.presentationTimestamps).sampleIndex];
							e.startTimestamp = n.presentationTimestamp, e.endTimestamp = r.presentationTimestamp + r.duration, e.endDecodeTimestamp = t.currentTimestamp, t.startTimestamp !== null && (fa(e, t.startTimestamp), e.startTimestampIsFinal = !0), t.encryptionAuxInfo && !e.samples[0].encryption && (e.encryptionAuxInfo = t.encryptionAuxInfo);
						}
						this.currentTrack = null;
					}
				}
				break;
			case "pssh":
				{
					if (this.input._formatOptions.isobmff?._suppressPsshParsing) break;
					let t = ii(B(e, n.contentSize));
					this.currentFragment ? this.currentFragment.psshBoxes.push(t) : this.currentTrack || this.psshBoxes.push(t);
				}
				break;
			case "tfhd":
				{
					if (!this.currentFragment || !this.isReadingTraf || this.currentFragmentTrackState) break;
					e.skip(1);
					let t = og(e), n = !!(t & 1), r = !!(t & 2), i = !!(t & 8), a = !!(t & 16), o = !!(t & 32), s = !!(t & 65536), c = !!(t & 131072), l = U(e), u = this.fragmentTrackDefaults.get(l), d = {
						baseDataOffset: this.currentFragment.implicitBaseDataOffset,
						sampleDescriptionIndex: u?.defaultSampleDescriptionIndex ?? null,
						defaultSampleDuration: u?.defaultSampleDuration ?? null,
						defaultSampleSize: u?.defaultSampleSize ?? null,
						defaultSampleFlags: u?.defaultSampleFlags ?? null,
						startTimestamp: null,
						encryptionAuxInfo: null,
						currentOffset: null,
						currentTimestamp: 0
					};
					this.currentFragmentTrackState = d, n ? d.baseDataOffset = pg(e) : c && (d.baseDataOffset = this.currentFragment.moofOffset), r && (d.sampleDescriptionIndex = U(e)), i && (d.defaultSampleDuration = U(e)), a && (d.defaultSampleSize = U(e)), o && (d.defaultSampleFlags = U(e)), s && (d.defaultSampleDuration = 0);
					let f = this.idToTrack.get(l);
					if (!f) break;
					if (this.currentFragment.trackData.has(l)) {
						N._warn(`Multiple traf boxes for track ${l} in the same moof box; ignoring the samples of all but the first.`);
						break;
					}
					this.currentTrack = f;
				}
				break;
			case "tfdt":
				{
					if (!this.currentFragmentTrackState) break;
					let t = V(e);
					e.skip(3);
					let n = t === 0 ? U(e) : pg(e);
					this.currentFragmentTrackState.startTimestamp = n;
				}
				break;
			case "trun":
				{
					let t = this.currentFragmentTrackState;
					if (!t || !this.currentFragment) break;
					let n = this.currentTrack;
					e.skip(1);
					let r = og(e), i = !!(r & 1), a = !!(r & 4), o = !!(r & 256), s = !!(r & 512), c = !!(r & 1024), l = !!(r & 2048), u = U(e), { defaultSampleDuration: d, defaultSampleSize: f, defaultSampleFlags: p } = t;
					if (u > 0 && (!o && d === null || !s && f === null || !c && p === null)) throw Error("Invalid trun box: sample values are missing and there are no defaults.");
					if (this.currentFragment.sampleCount += u, this.currentFragment.sampleCount > 2 ** 20) throw Error("Too many (> 2^20) samples in fragment.");
					let m = null;
					i && (m = ug(e));
					let h = null;
					a && (h = U(e));
					let g = m === null ? t.currentOffset ?? t.baseDataOffset : t.baseDataOffset + m, _ = null;
					n && ((_ = this.currentFragment.trackData.get(n.id) ?? null) || (_ = {
						track: n,
						startTimestamp: 0,
						endTimestamp: 0,
						endDecodeTimestamp: 0,
						firstKeyFrameTimestamp: null,
						samples: [],
						presentationTimestamps: [],
						startTimestampIsFinal: !1,
						trunSampleCounts: [],
						encryptionAuxInfo: null
					}, this.currentFragment.trackData.set(n.id, _)), _.trunSampleCounts.push(u));
					for (let n = 0; n < u; n++) {
						let r, i, a;
						r = o ? U(e) : d, i = s ? U(e) : f, a = c ? U(e) : p, n === 0 && h !== null && (a = h);
						let u = 0;
						l && (u = ug(e)), _?.samples.push({
							presentationTimestamp: t.currentTimestamp + u,
							duration: r,
							byteOffset: g,
							byteSize: i,
							isKeyFrame: !(a & 65536),
							encryption: null
						}), g += i, t.currentTimestamp += r;
					}
					t.currentOffset = g, this.currentFragment.implicitBaseDataOffset = g;
				}
				break;
			case "saiz":
				{
					let t = this.currentTrack;
					if (!t || !t.encryptionInfo) break;
					if (e.skip(1), og(e) & 1) {
						let n = W(e, 4), r = U(e);
						if (n !== t.encryptionInfo.scheme || r !== 0) break;
					}
					let n = V(e), r = U(e), i = null;
					n === 0 && r > 0 && (i = B(e, r));
					let a = ga(t, this.currentFragmentTrackState);
					a.defaultSampleInfoSize = n, a.sampleSizes = i, a.sampleCount = r;
				}
				break;
			case "saio":
				{
					let t = this.currentTrack;
					if (!t || !t.encryptionInfo) break;
					let n = V(e);
					if (og(e) & 1) {
						let n = W(e, 4), r = U(e);
						if (n !== t.encryptionInfo.scheme || r !== 0) break;
					}
					let r = U(e);
					if (r === 0) break;
					r > 1 && N._warn("Multiple saio entries are not supported; using the first offset only.");
					let i = n === 0 ? U(e) : Number(pg(e));
					this.currentFragment && (D(this.currentFragmentTrackState), i += this.currentFragmentTrackState.baseDataOffset);
					let a = ga(t, this.currentFragmentTrackState);
					a.offset = i;
				}
				break;
			case "senc":
				{
					let t = this.currentTrack;
					if (!t || !t.encryptionInfo) break;
					let n = this.currentFragment?.trackData.get(t.id);
					if (!n) break;
					e.skip(1);
					let r = !!(og(e) & 2), i = U(e), a = t.encryptionInfo.defaultPerSampleIvSize;
					if (a === null) throw Error("Invalid file: encrypted track is missing its tenc box.");
					for (let o = 0; o < Math.min(i, n.samples.length); o++) {
						let i = /* @__PURE__ */ new Uint8Array(16);
						if (a > 0) i.set(B(e, a), 0);
						else if (t.encryptionInfo.defaultConstantIv) i.set(t.encryptionInfo.defaultConstantIv, 0);
						else throw Error("Invalid file: encrypted sample has no IV.");
						let s = null;
						if (r) {
							let t = H(e);
							s = [];
							for (let n = 0; n < t; n++) {
								let t = H(e), n = U(e);
								s.push({
									clearLen: t,
									protectedLen: n
								});
							}
						}
						let c = n.samples[o];
						c.encryption = {
							iv: i,
							subsamples: s
						};
					}
				}
				break;
			case "udta":
				{
					let t = this.iterateContiguousBoxes(e.slice(r, n.contentSize));
					for (let { boxInfo: e, slice: n } of t) {
						if (e.name !== "meta" && !this.currentTrack) {
							let t = n.filePos;
							this.metadataTags.raw ??= {}, e.name[0] === "©" ? this.metadataTags.raw[e.name] ??= di(n) : this.metadataTags.raw[e.name] ??= B(n, e.contentSize), n.filePos = t;
						}
						switch (e.name) {
							case "meta":
								n.skip(-e.headerSize), this.traverseBox(n);
								break;
							case "©nam":
								this.currentTrack ? this.currentTrack.name = di(n) : this.metadataTags.title ??= di(n);
								break;
							case "name":
								this.currentTrack ? this.currentTrack.name = E.decode(B(n, e.contentSize)) : this.metadataTags.title ??= di(n);
								break;
							case "©des":
								this.currentTrack || (this.metadataTags.description ??= di(n));
								break;
							case "©ART":
								this.currentTrack || (this.metadataTags.artist ??= di(n));
								break;
							case "©alb":
								this.currentTrack || (this.metadataTags.album ??= di(n));
								break;
							case "albr":
								this.currentTrack || (this.metadataTags.albumArtist ??= di(n));
								break;
							case "©gen":
								this.currentTrack || (this.metadataTags.genre ??= di(n));
								break;
							case "©day":
								if (!this.currentTrack) {
									let e = yn(di(n));
									e && (this.metadataTags.date ??= e);
								}
								break;
							case "©cmt":
								this.currentTrack || (this.metadataTags.comment ??= di(n));
								break;
							case "©lyr": this.currentTrack || (this.metadataTags.lyrics ??= di(n));
						}
					}
				}
				break;
			case "meta":
				{
					if (this.currentTrack) break;
					let t = U(e) !== 0;
					this.currentMetadataKeys = /* @__PURE__ */ new Map(), t ? this.readContiguousBoxes(e.slice(r, n.contentSize)) : this.readContiguousBoxes(e.slice(r + 4, n.contentSize - 4)), this.currentMetadataKeys = null;
				}
				break;
			case "keys":
				{
					if (!this.currentMetadataKeys) break;
					e.skip(4);
					let t = U(e);
					for (let n = 0; n < t; n++) {
						let t = U(e);
						if (t < 8) throw Error("Invalid keys box: key size must be at least 8.");
						e.skip(4);
						let r = E.decode(B(e, t - 8));
						this.currentMetadataKeys.set(n + 1, r);
					}
				}
				break;
			case "ilst": {
				if (!this.currentMetadataKeys) break;
				let t = this.iterateContiguousBoxes(e.slice(r, n.contentSize));
				for (let { boxInfo: e, slice: n } of t) {
					let t = e.name, r = (t.charCodeAt(0) << 24) + (t.charCodeAt(1) << 16) + (t.charCodeAt(2) << 8) + t.charCodeAt(3);
					this.currentMetadataKeys.has(r) && (t = this.currentMetadataKeys.get(r));
					let i = null;
					if (t === "----") {
						let r = null, a = n.slice(n.filePos, e.contentSize), o = this.iterateContiguousBoxes(a);
						for (let { boxInfo: e, slice: t } of o) if (e.name === "name" && r === null) {
							if (e.contentSize < 4) throw Error("Invalid 'name' box: too small.");
							t.skip(4), r = E.decode(B(t, e.contentSize - 4));
						} else e.name === "data" && i === null && (t.filePos -= e.headerSize, i = fi(t));
						if (r === null) continue;
						t = r;
					} else i = fi(n);
					switch (this.metadataTags.raw ??= {}, this.metadataTags.raw[t] ??= i, t) {
						case "©nam":
						case "titl":
						case "com.apple.quicktime.title":
						case "title":
							typeof i == "string" && (this.metadataTags.title ??= i);
							break;
						case "©des":
						case "desc":
						case "dscp":
						case "com.apple.quicktime.description":
						case "description":
							typeof i == "string" && (this.metadataTags.description ??= i);
							break;
						case "©ART":
						case "com.apple.quicktime.artist":
						case "artist":
							typeof i == "string" && (this.metadataTags.artist ??= i);
							break;
						case "©alb":
						case "albm":
						case "com.apple.quicktime.album":
						case "album":
							typeof i == "string" && (this.metadataTags.album ??= i);
							break;
						case "aART":
						case "album_artist":
							typeof i == "string" && (this.metadataTags.albumArtist ??= i);
							break;
						case "©cmt":
						case "com.apple.quicktime.comment":
						case "comment":
							typeof i == "string" && (this.metadataTags.comment ??= i);
							break;
						case "©gen":
						case "gnre":
						case "com.apple.quicktime.genre":
						case "genre":
							typeof i == "string" && (this.metadataTags.genre ??= i);
							break;
						case "©lyr":
						case "lyrics":
							typeof i == "string" && (this.metadataTags.lyrics ??= i);
							break;
						case "©day":
						case "rldt":
						case "com.apple.quicktime.creationdate":
						case "date":
							if (typeof i == "string") {
								let e = yn(i);
								e && (this.metadataTags.date ??= e);
							}
							break;
						case "tmpo":
							if (i instanceof Uint8Array && i.length >= 2) {
								let e = C(i).getInt16(0, !1);
								e > 0 && (this.metadataTags.beatsPerMinute ??= e);
							}
							break;
						case "covr":
						case "com.apple.quicktime.artwork":
							i instanceof xn ? (this.metadataTags.images ??= [], this.metadataTags.images.push({
								data: i.data,
								kind: "coverFront",
								mimeType: i.mimeType
							})) : i instanceof Uint8Array && (this.metadataTags.images ??= [], this.metadataTags.images.push({
								data: i,
								kind: "coverFront",
								mimeType: "image/*"
							}));
							break;
						case "track":
							if (typeof i == "string") {
								let e = i.split("/"), t = Number.parseInt(e[0], 10), n = e[1] && Number.parseInt(e[1], 10);
								Number.isInteger(t) && t > 0 && (this.metadataTags.trackNumber ??= t), n && Number.isInteger(n) && n > 0 && (this.metadataTags.tracksTotal ??= n);
							}
							break;
						case "trkn":
							if (i instanceof Uint8Array && i.length >= 6) {
								let e = C(i), t = e.getUint16(2, !1), n = e.getUint16(4, !1);
								t > 0 && (this.metadataTags.trackNumber ??= t), n > 0 && (this.metadataTags.tracksTotal ??= n);
							}
							break;
						case "disc":
						case "disk": if (i instanceof Uint8Array && i.length >= 6) {
							let e = C(i), t = e.getUint16(2, !1), n = e.getUint16(4, !1);
							t > 0 && (this.metadataTags.discNumber ??= t), n > 0 && (this.metadataTags.discsTotal ??= n);
						}
					}
				}
			}
		}
		return e.filePos = i, !0;
	}
}, ea = class {
	constructor(e) {
		this.internalTrack = e, this.packetToSampleIndex = /* @__PURE__ */ new WeakMap(), this.packetToFragmentLocation = /* @__PURE__ */ new WeakMap(), this.nextEac3Frames = /* @__PURE__ */ new WeakMap(), this.inFileSampleCount = null;
	}
	getNumber() {
		let e = this.internalTrack.demuxer, t = this.internalTrack.trackBacking.getType(), n = 0;
		for (let r of e.tracks) if (r.trackBacking.getType() === t && n++, r === this.internalTrack) break;
		return n;
	}
	getCodec() {
		throw Error("Not implemented on base class.");
	}
	getInternalCodecId() {
		return this.internalTrack.internalCodecId;
	}
	getName() {
		return this.internalTrack.name;
	}
	getLanguageCode() {
		return this.internalTrack.languageCode;
	}
	getTimeResolution() {
		return this.internalTrack.timescale;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getDisposition() {
		return this.internalTrack.disposition;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return this.internalTrack.maxBitrate;
	}
	getAverageBitrate() {
		return this.internalTrack.avgBitrate;
	}
	async getDurationFromMetadata() {
		let e = this.internalTrack;
		return e.durationInMediaTimescale <= 0 || e.demuxer.isFragmented && e.demuxer.getSampleTableForTrack(e).sampleCount > 0 ? null : (D(e.trackBacking), ((await e.trackBacking.getFirstPacket({ metadataOnly: !0 }))?.timestamp ?? 0) + e.durationInMediaTimescale / e.timescale);
	}
	async getLiveRefreshInterval() {
		return null;
	}
	async getFirstPacket(e) {
		let t = await this.fetchPacketForSampleIndex(0, e);
		return t || !this.internalTrack.demuxer.isFragmented ? t : this.fetchFirstFragmentedPacket(!1, e);
	}
	mapTimestampIntoTimescale(e) {
		return et(e * this.internalTrack.timescale) + this.internalTrack.timestampOffset;
	}
	async getPacket(e, t) {
		let n = this.mapTimestampIntoTimescale(e), r = await this.fetchPacketForTimestamp(n, t, ra);
		if (!this.internalTrack.demuxer.isFragmented) return r;
		let i = this.internalTrack.demuxer.reader.fileSize !== null, a = () => this.performFragmentedLookup(null, (e) => {
			let t = e.trackData.get(this.internalTrack.id);
			if (!t) return {
				sampleIndex: -1,
				correctSampleFound: !1
			};
			let r = O(t.presentationTimestamps, n, (e) => e.presentationTimestamp);
			for (; r !== -1;) {
				let e = t.samples[t.presentationTimestamps[r].sampleIndex];
				if (this.isFragmentSampleInFile(e)) break;
				r--;
			}
			return {
				sampleIndex: r === -1 ? -1 : t.presentationTimestamps[r].sampleIndex,
				correctSampleFound: r !== -1 && n < t.endTimestamp
			};
		}, n, n, t), o = await a();
		return !o && !i && this.internalTrack.demuxer.reader.fileSize !== null && (o = await a()), !r || !o ? r ?? o : r.timestamp > o.timestamp ? r : o;
	}
	async getNextPacket(e, t) {
		let n = this.nextEac3Frames.get(e);
		if (n) return n;
		let r = this.packetToSampleIndex.get(e);
		if (r !== void 0) {
			let e = await this.fetchPacketForSampleIndex(r + 1, t);
			return e || !this.internalTrack.demuxer.isFragmented ? e : this.fetchFirstFragmentedPacket(!1, t);
		}
		let i = this.packetToFragmentLocation.get(e);
		if (i === void 0) throw Error("Packet was not created from this track.");
		return this.performFragmentedLookup(i.fragment, (e) => {
			if (e === i.fragment) {
				let t = e.trackData.get(this.internalTrack.id);
				if (i.sampleIndex + 1 < t.samples.length) return {
					sampleIndex: i.sampleIndex + 1,
					correctSampleFound: !0
				};
			} else if (e.trackData.get(this.internalTrack.id)) return {
				sampleIndex: 0,
				correctSampleFound: !0
			};
			return {
				sampleIndex: -1,
				correctSampleFound: !1
			};
		}, -1e400, 1e400, t);
	}
	async getKeyPacket(e, t) {
		let n = this.mapTimestampIntoTimescale(e), r = await this.fetchPacketForTimestamp(n, t, ia);
		if (!this.internalTrack.demuxer.isFragmented) return r;
		let i = this.internalTrack.demuxer.reader.fileSize !== null, a = () => this.performFragmentedLookup(null, (e) => {
			let t = e.trackData.get(this.internalTrack.id);
			if (!t) return {
				sampleIndex: -1,
				correctSampleFound: !1
			};
			let r = be(t.presentationTimestamps, (e) => {
				let r = t.samples[e.sampleIndex];
				return r.isKeyFrame && e.presentationTimestamp <= n && this.isFragmentSampleInFile(r);
			});
			return {
				sampleIndex: r === -1 ? -1 : t.presentationTimestamps[r].sampleIndex,
				correctSampleFound: r !== -1 && n < t.endTimestamp
			};
		}, n, n, t, !0), o = await a();
		return !o && !i && this.internalTrack.demuxer.reader.fileSize !== null && (o = await a()), !r || !o ? r ?? o : r.timestamp > o.timestamp ? r : o;
	}
	async getNextKeyPacket(e, t) {
		let n = this.nextEac3Frames.get(e);
		if (n) return n;
		let r = this.packetToSampleIndex.get(e);
		if (r !== void 0) {
			let e = da(this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), r), n = await this.fetchPacketForSampleIndex(e, t);
			return n || !this.internalTrack.demuxer.isFragmented ? n : this.fetchFirstFragmentedPacket(!0, t);
		}
		let i = this.packetToFragmentLocation.get(e);
		if (i === void 0) throw Error("Packet was not created from this track.");
		return this.performFragmentedLookup(i.fragment, (e) => {
			if (e === i.fragment) {
				let t = e.trackData.get(this.internalTrack.id);
				for (let e = i.sampleIndex + 1; e < t.samples.length; e++) if (t.samples[e].isKeyFrame) return {
					sampleIndex: e,
					correctSampleFound: !0
				};
			} else {
				let t = e.trackData.get(this.internalTrack.id);
				if (t && t.firstKeyFrameTimestamp !== null) {
					let e = t.samples.findIndex((e) => e.isKeyFrame);
					return D(e !== -1), {
						sampleIndex: e,
						correctSampleFound: !0
					};
				}
			}
			return {
				sampleIndex: -1,
				correctSampleFound: !1
			};
		}, -1e400, 1e400, t);
	}
	fetchFirstFragmentedPacket(e, t) {
		return this.performFragmentedLookup(null, (t) => {
			let n = t.trackData.get(this.internalTrack.id)?.samples.findIndex((t) => !e || t.isKeyFrame) ?? -1;
			return {
				sampleIndex: n,
				correctSampleFound: n !== -1
			};
		}, -1e400, 1e400, t);
	}
	async fetchPacketForTimestamp(e, t, n) {
		let r = this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), i = n(r, e, r.sampleCount), a = await this.fetchPacketForSampleIndex(i, t, e), o = this.internalTrack.demuxer.reader.fileSize;
		return a || i === -1 || o === null ? a : (this.inFileSampleCount ??= aa(r, o), this.fetchPacketForSampleIndex(n(r, e, this.inFileSampleCount), t, e));
	}
	async fetchPacketForSampleIndex(e, t, n = -1e400) {
		if (e === -1) return null;
		let r = oa(this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), e);
		if (!r) return null;
		let i = this.internalTrack.demuxer.reader.fileSize, a;
		if (i !== null && r.sampleOffset + r.sampleSize > i) return null;
		if (t.metadataOnly && this.internalTrack.info?.codec !== "eac3") a = ti;
		else {
			let t = this.internalTrack.demuxer.reader.requestSlice(r.sampleOffset, r.sampleSize);
			if (M(t) && (t = await t), !t) return null;
			if (a = B(t, r.sampleSize), this.internalTrack.encryptionInfo) {
				let t = null;
				if (this.internalTrack.encryptionAuxInfo) {
					let n = await _a(this.internalTrack.demuxer.reader, this.internalTrack.encryptionInfo, this.internalTrack.encryptionAuxInfo);
					e < n.length && (t = n[e]);
				}
				(t ??= va(this.internalTrack.encryptionInfo)) && (a = await ya(this.internalTrack, t, a, null));
			}
		}
		let o = (r.presentationTimestamp - this.internalTrack.timestampOffset) / this.internalTrack.timescale, s = r.duration / this.internalTrack.timescale, c = new F(a, r.isKeyFrame ? "key" : "delta", o, s, e, r.sampleSize);
		return this.internalTrack.info?.codec === "eac3" ? this.splitEac3Sample(c, t, n, this.packetToSampleIndex, e) : (this.packetToSampleIndex.set(c, e), c);
	}
	async fetchPacketInFragment(e, t, n, r) {
		if (t === -1) return null;
		let i = e.trackData.get(this.internalTrack.id).samples[t], a;
		if (D(i), !this.isFragmentSampleInFile(i)) return null;
		if (n.metadataOnly && this.internalTrack.info?.codec !== "eac3") a = ti;
		else {
			let t = this.internalTrack.demuxer.reader.requestSlice(i.byteOffset, i.byteSize);
			if (M(t) && (t = await t), !t) return null;
			if (a = B(t, i.byteSize), this.internalTrack.encryptionInfo) {
				let t = i.encryption ?? va(this.internalTrack.encryptionInfo);
				t && (a = await ya(this.internalTrack, t, a, e));
			}
		}
		let o = (i.presentationTimestamp - this.internalTrack.timestampOffset) / this.internalTrack.timescale, s = i.duration / this.internalTrack.timescale, c = new F(a, i.isKeyFrame ? "key" : "delta", o, s, e.moofOffset + t, i.byteSize);
		return this.internalTrack.info?.codec === "eac3" ? this.splitEac3Sample(c, n, r, this.packetToFragmentLocation, {
			fragment: e,
			sampleIndex: t
		}) : (this.packetToFragmentLocation.set(c, {
			fragment: e,
			sampleIndex: t
		}), c);
	}
	isFragmentSampleInFile(e) {
		let t = this.internalTrack.demuxer.reader.fileSize;
		return t === null || e.byteOffset + e.byteSize <= t;
	}
	async performFragmentedLookup(e, t, n, r, i, a = !1) {
		let { demuxer: o, fragmentLookupTable: s, fragmentPositionCache: c } = this.internalTrack, l = null, u = -1;
		if (e) {
			let { sampleIndex: r, correctSampleFound: a } = t(e);
			if (a) return this.fetchPacketInFragment(e, r, i, n);
			r !== -1 && (l = e, u = r);
		}
		let d = O(s, n, (e) => e.timestamp), f = O(c, n, (e) => e.startTimestamp), p = 1e400;
		for (;;) {
			for (; d !== -1 && s[d].moofOffset >= p;) d--;
			for (; f !== -1 && (c[f].moofOffset >= p || a && !c[f].hasKeyFrame);) f--;
			let m = Math.max(s[d]?.moofOffset ?? 0, c[f]?.moofOffset ?? 0) || null, h, g = null;
			e ? m === null || e.moofOffset >= m ? (h = e.moofOffset + e.moofSize, g = e) : h = m : h = m ?? 0;
			let _ = g ? g.moofOffset : h;
			for (; h < p;) {
				if (g) {
					let e = g.trackData.get(this.internalTrack.id);
					if (e && e.startTimestamp > r) break;
					g = null;
				}
				let e = o.fragmentSummaries.get(h);
				if (e && !e.trackIds.has(this.internalTrack.id)) {
					h += e.moofSize;
					continue;
				}
				let a = o.reader.requestSliceRange(h, 8, 16);
				if (M(a) && (a = await a), !a) break;
				let s = h, c = oi(a);
				if (!c) break;
				if (c.name === "moof") {
					if (!(g = await o.readFragment(s))) break;
					let { sampleIndex: e, correctSampleFound: r } = t(g);
					if (r) return this.fetchPacketInFragment(g, e, i, n);
					e !== -1 && (l = g, u = e);
				}
				h = s + c.totalSize;
			}
			if (m === null || l && l.moofOffset >= m) break;
			p = _, e = null;
		}
		return l ? this.fetchPacketInFragment(l, u, i, n) : null;
	}
	splitEac3Sample(e, t, n, r, i) {
		let a = this.internalTrack.info;
		D(a?.type === "audio");
		let o = w1(e.data) ?? [{
			offset: 0,
			size: e.data.byteLength,
			blockCount: 6
		}], s = (n - this.internalTrack.timestampOffset) / this.internalTrack.timescale, c = null, l = null, u = 0;
		for (let n = 0; n < o.length; n++) {
			let d = o[n], f = e.timestamp + 256 * u / a.sampleRate, p = o.length === 1 ? e.duration : 256 * d.blockCount / a.sampleRate, m = new F(t.metadataOnly ? ti : e.data.subarray(d.offset, d.offset + d.size), "key", f, p, 8 * e.sequenceNumber + n, d.size);
			r.set(m, i), l && this.nextEac3Frames.set(l, m), (n === 0 || f <= s) && (c = m), l = m, u += d.blockCount;
		}
		return D(c), c;
	}
}, ta = class extends ea {
	constructor(e) {
		super(e), this.decoderConfigPromise = null;
	}
	getType() {
		return "video";
	}
	getCodec() {
		return this.internalTrack.info.codec;
	}
	getCodedWidth() {
		return this.internalTrack.info.width;
	}
	getCodedHeight() {
		return this.internalTrack.info.height;
	}
	getSquarePixelWidth() {
		return this.internalTrack.info.squarePixelWidth;
	}
	getSquarePixelHeight() {
		return this.internalTrack.info.squarePixelHeight;
	}
	getTransformationMatrix() {
		return [...this.internalTrack.matrix];
	}
	async getColorSpace() {
		let e = await this.getDecoderConfig();
		return e ? {
			primaries: e.colorSpace?.primaries,
			transfer: e.colorSpace?.transfer,
			matrix: e.colorSpace?.matrix,
			fullRange: e.colorSpace?.fullRange
		} : this.internalTrack.info.colorSpace;
	}
	async canBeTransparent() {
		return this.internalTrack.info.codec === "prores" && (this.internalTrack.info.proresFormat === "ap4h" || this.internalTrack.info.proresFormat === "ap4x");
	}
	async getDecoderConfig() {
		return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
			if (this.internalTrack.info.codec === "avc" && !this.internalTrack.info.codecDescription) {
				let e = await this.getFirstPacket({});
				this.internalTrack.info.avcCodecInfo = e && a_(e.data);
			} else if (this.internalTrack.info.codec === "hevc" && !this.internalTrack.info.codecDescription) {
				let e = await this.getFirstPacket({});
				this.internalTrack.info.hevcCodecInfo = e && g_(e.data);
			} else if (this.internalTrack.info.codec === "vp9" && (!this.internalTrack.info.vp9CodecInfo || !r1(this.internalTrack.info.vp9CodecInfo))) {
				let e = await this.getFirstPacket({}), t = e && n1(e.data);
				t && (this.internalTrack.info.vp9CodecInfo = {
					...this.internalTrack.info.vp9CodecInfo ?? t,
					videoFullRangeFlag: t.videoFullRangeFlag,
					colourPrimaries: t.colourPrimaries,
					transferCharacteristics: t.transferCharacteristics,
					matrixCoefficients: t.matrixCoefficients
				});
			} else if (this.internalTrack.info.codec === "av1" && (!this.internalTrack.info.av1CodecInfo || !o1(this.internalTrack.info.av1CodecInfo))) {
				let e = await this.getFirstPacket({}), t = e && a1(e.data);
				t && (this.internalTrack.info.av1CodecInfo = t);
			} else if (this.internalTrack.info.codec === "prores" && !this.internalTrack.info.proresCodecInfo) {
				let e = await this.getFirstPacket({});
				this.internalTrack.info.proresCodecInfo = e && s1(e.data);
			}
			if (!ce(this.internalTrack.info.colorSpace)) {
				let e = dy(this.internalTrack.info);
				this.internalTrack.info.colorSpace.primaries ??= e.primaries, this.internalTrack.info.colorSpace.transfer ??= e.transfer, this.internalTrack.info.colorSpace.matrix ??= e.matrix, this.internalTrack.info.colorSpace.fullRange ??= e.fullRange;
			}
			let e = {
				codec: uy(this.internalTrack.info),
				codedWidth: this.internalTrack.info.width,
				codedHeight: this.internalTrack.info.height,
				description: this.internalTrack.info.codecDescription ?? void 0,
				colorSpace: this.internalTrack.info.colorSpace
			};
			return (this.internalTrack.info.width !== this.internalTrack.info.squarePixelWidth || this.internalTrack.info.height !== this.internalTrack.info.squarePixelHeight) && (e.displayAspectWidth = this.internalTrack.info.squarePixelWidth, e.displayAspectHeight = this.internalTrack.info.squarePixelHeight), e;
		})() : null;
	}
}, na = class extends ea {
	constructor(e) {
		super(e), this.decoderConfigPromise = null;
	}
	getType() {
		return "audio";
	}
	getCodec() {
		return this.internalTrack.info.codec;
	}
	getNumberOfChannels() {
		return this.internalTrack.info.numberOfChannels;
	}
	getSampleRate() {
		return this.internalTrack.info.sampleRate;
	}
	async getDecoderConfig() {
		return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
			if (this.internalTrack.info.codec === "dts" && !this.internalTrack.info.dtsFormat) {
				let e = await this.getFirstPacket({});
				this.internalTrack.info.dtsFormat = e && m0(e.data);
			}
			return {
				codec: py(this.internalTrack.info),
				numberOfChannels: this.internalTrack.info.numberOfChannels,
				sampleRate: this.internalTrack.info.sampleRate,
				description: this.internalTrack.info.codecDescription ?? void 0
			};
		})() : null;
	}
}, ra = (e, t, n) => {
	if (e.sortedCompositionTimeOffsets) return sa(e, t, !1, n);
	{
		let r = O(e.sampleTimingEntries, t, (e) => e.startDecodeTimestamp);
		if (r === -1) return -1;
		let i = e.sampleTimingEntries[r], a = i.delta === 0 ? i.startIndex + i.count - 1 : i.startIndex + Math.min(Math.floor((t - i.startDecodeTimestamp) / i.delta), i.count - 1);
		return Math.min(a, n - 1);
	}
}, ia = (e, t, n) => {
	if (!e.keySampleIndices) return ra(e, t, n);
	if (e.sortedCompositionTimeOffsets) return sa(e, t, !0, n);
	{
		let r = ra(e, t, n), i = O(e.keySampleIndices, r, (e) => e);
		return e.keySampleIndices[i] ?? -1;
	}
}, aa = (e, t) => {
	let n = 0, r = e.sampleCount;
	for (; n < r;) {
		let i = Math.floor((n + r) / 2), a = oa(e, i);
		D(a), a.sampleOffset + a.sampleSize <= t ? n = i + 1 : r = i;
	}
	return n;
}, oa = (e, t) => {
	if (t >= e.sampleCount) return null;
	let n = O(e.sampleTimingEntries, t, (e) => e.startIndex), r = e.sampleTimingEntries[n], i = r.startDecodeTimestamp + (t - r.startIndex) * r.delta, a = O(e.sampleCompositionTimeOffsets, t, (e) => e.startIndex), o = e.sampleCompositionTimeOffsets[a];
	o && t - o.startIndex < o.count && (i += o.offset);
	let s = e.sampleSizes[Math.min(t, e.sampleSizes.length - 1)], c = O(e.sampleToChunk, t, (e) => e.startSampleIndex), l = e.sampleToChunk[c], u = l.startChunkIndex + Math.floor((t - l.startSampleIndex) / l.samplesPerChunk), d = e.chunkOffsets[u], f = l.startSampleIndex + (u - l.startChunkIndex) * l.samplesPerChunk, p = d;
	e.sampleSizes.length === 1 ? p += s * (t - f) : p += e.cumulativeSampleSizes[t] - e.cumulativeSampleSizes[f];
	let m = r.delta;
	if (e.sortedCompositionTimeOffsets) {
		let n = ca(e, t, i);
		n !== null && (m = n - i);
	}
	return {
		presentationTimestamp: i,
		duration: m,
		sampleOffset: p,
		sampleSize: s,
		chunkOffset: d,
		isKeyFrame: !e.keySampleIndices || ge(e.keySampleIndices, t, (e) => e) !== -1
	};
}, sa = (e, t, n, r) => {
	let i = e.sortedCompositionTimeOffsets, a = -1, o = -1e400, s = O(i, t, (e) => e.startTimestamp);
	for (let c = s; c >= 0; c--) {
		let s = i[c];
		if (s.maxLastTimestamp < o) break;
		let l = Math.min(s.lastTimestamp <= t ? s.startIndex + s.count - 1 : la(e, s, (e, n) => n > t) - 1, r - 1);
		if (n) {
			let t = O(e.keySampleIndices, l, (e) => e);
			l = e.keySampleIndices[t] ?? -1;
		}
		if (l < s.startIndex) continue;
		let u = ua(e, l) + s.offset;
		(u > o || u === o && l > a) && (a = l, o = u);
	}
	return a;
}, ca = (e, t, n) => {
	let r = e.sortedCompositionTimeOffsets, i = O(r, n, (e) => e.startTimestamp), a = r[i + 1]?.startTimestamp ?? null;
	for (let o = i; o >= 0; o--) {
		let i = r[o];
		if (i.maxLastTimestamp < n) break;
		let s = la(e, i, (e, r) => r > n || r === n && e > t);
		if (s === i.startIndex + i.count) continue;
		let c = ua(e, s) + i.offset;
		(a === null || c < a) && (a = c);
	}
	return a;
}, la = (e, t, n) => {
	let r = t.startIndex, i = t.startIndex + t.count;
	for (; r < i;) {
		let a = Math.floor((r + i) / 2);
		n(a, ua(e, a) + t.offset) ? i = a : r = a + 1;
	}
	return r;
}, ua = (e, t) => {
	let n = O(e.sampleTimingEntries, t, (e) => e.startIndex), r = e.sampleTimingEntries[n];
	return r.startDecodeTimestamp + (t - r.startIndex) * r.delta;
}, da = (e, t) => {
	if (!e.keySampleIndices) return t + 1;
	let n = O(e.keySampleIndices, t, (e) => e);
	return e.keySampleIndices[n + 1] ?? -1;
}, fa = (e, t) => {
	e.startTimestamp += t, e.endTimestamp += t, e.endDecodeTimestamp += t;
	for (let n of e.samples) n.presentationTimestamp += t;
	for (let n of e.presentationTimestamps) n.presentationTimestamp += t;
}, pa = (e) => [
	si(e),
	si(e),
	ci(e),
	si(e),
	si(e),
	ci(e),
	si(e),
	si(e),
	ci(e)
], ma = (e, t) => {
	let n = e.info;
	if (n.type !== "video") return;
	let { num: r, den: i } = t;
	r > 0 && i > 0 && r !== i && (r > i ? (n.squarePixelWidth = Math.round(n.width * r / i), n.squarePixelHeight = n.height) : (n.squarePixelWidth = n.width, n.squarePixelHeight = Math.round(n.height * i / r)));
}, ha = (e, t) => {
	for (; e.length > 0 && g(e).startIndex >= t;) e.pop();
	let n = g(e);
	n && (n.count = Math.min(n.count, t - n.startIndex));
}, ga = (e, t) => t ? t.encryptionAuxInfo ??= {
	defaultSampleInfoSize: 0,
	sampleSizes: null,
	sampleCount: 0,
	offset: null,
	resolved: null
} : e.encryptionAuxInfo ??= {
	defaultSampleInfoSize: 0,
	sampleSizes: null,
	sampleCount: 0,
	offset: null,
	resolved: null
}, _a = async (e, t, n) => {
	if (n.resolved) return n.resolved;
	if (n.offset === null || n.sampleCount === 0) throw Error("Incomplete saiz/saio info; cannot resolve encryption data.");
	let r = 0;
	if (n.defaultSampleInfoSize > 0) r = n.defaultSampleInfoSize * n.sampleCount;
	else {
		D(n.sampleSizes);
		for (let e = 0; e < n.sampleCount; e++) r += n.sampleSizes[e];
	}
	let i = e.requestSlice(n.offset, r);
	if (M(i) && (i = await i), !i) throw Error("Failed to read auxiliary encryption info.");
	let a = t.defaultPerSampleIvSize;
	if (a === null) throw Error("Invalid file: encrypted track is missing its tenc box.");
	let o = [];
	for (let e = 0; e < n.sampleCount; e++) {
		let r = n.defaultSampleInfoSize > 0 ? n.defaultSampleInfoSize : n.sampleSizes[e], s = /* @__PURE__ */ new Uint8Array(16);
		if (a > 0) s.set(B(i, a), 0);
		else if (t.defaultConstantIv) s.set(t.defaultConstantIv, 0);
		else throw Error("Invalid file: encrypted sample has no IV.");
		let c = null;
		if (r > a) {
			let e = H(i);
			c = [];
			for (let t = 0; t < e; t++) {
				let e = H(i), t = U(i);
				c.push({
					clearLen: e,
					protectedLen: t
				});
			}
		}
		o.push({
			iv: s,
			subsamples: c
		});
	}
	return n.resolved = o, o;
}, va = (e) => e.defaultConstantIv ? {
	iv: e.defaultConstantIv,
	subsamples: null
} : null, ya = async (e, t, n, r) => {
	D(e.encryptionInfo);
	let i = e.encryptionInfo;
	if (i.defaultKid === null) throw Error("Invalid file: encrypted track is missing its tenc box.");
	let a = i.defaultKid, o, s = e.demuxer.decryptionKeyCache.get(a);
	if (s) o = await s;
	else {
		if (!e.demuxer.input._formatOptions.isobmff?.resolveKeyId) throw Error("Encrypted media samples encountered. To decrypt them, please provide a callback for InputOptions.formatOptions.isobmff.resolveKeyId.");
		let t = (async () => {
			let t = e.demuxer.psshBoxes;
			if (r) {
				t = [...t, ...r.psshBoxes].filter((e) => e.keyIds === null || e.keyIds.includes(a));
				for (let e = 0; e < t.length - 1; e++) for (let n = e + 1; n < t.length; n++) ai(t[e], t[n]) && (t.splice(n, 1), n--);
			}
			let n = await e.demuxer.input._formatOptions.isobmff.resolveKeyId({
				keyId: a,
				psshBoxes: t
			});
			if (!(typeof n == "string" && n.length === 32 && fe.test(n) || n instanceof Uint8Array && n.byteLength === 16)) throw TypeError("resolveKeyId must return a 32-character hex string or a 16-byte Uint8Array containing the decryption key.");
			return n instanceof Uint8Array ? n : me(n);
		})();
		e.demuxer.decryptionKeyCache.set(a, t), o = await t;
	}
	return i.scheme === "cenc" || i.scheme === "cens" ? ba(o, i, t, n) : xa(o, i, t, n);
}, ba = async (e, t, n, r) => {
	let i = /* @__PURE__ */ new Uint8Array(16);
	i.set(n.iv, 0);
	let a = await crypto.subtle.importKey("raw", e, { name: "AES-CTR" }, !1, ["decrypt"]), o = async (e) => {
		let t = await crypto.subtle.decrypt({
			name: "AES-CTR",
			counter: i,
			length: 64
		}, a, e);
		return new Uint8Array(t);
	};
	if (!n.subsamples) return o(r);
	D(t.defaultCryptByteBlock !== null && t.defaultSkipByteBlock !== null);
	let s = Sa(n.subsamples, t.defaultCryptByteBlock, t.defaultSkipByteBlock, r.length), c = 0;
	for (let e of s) for (let t of e.perSubsample) c += t.length;
	let l = new Uint8Array(c), u = 0;
	for (let e of s) for (let t of e.perSubsample) l.set(r.subarray(t.offset, t.offset + t.length), u), u += t.length;
	let d = await o(l), f = new Uint8Array(r), p = 0;
	for (let e of s) for (let t of e.perSubsample) f.set(d.subarray(p, p + t.length), t.offset), p += t.length;
	return f;
}, xa = (e, t, n, r) => {
	let i = new Si();
	i.init({
		key: e,
		iv: n.iv
	});
	let a = t.defaultCryptByteBlock, o = t.defaultSkipByteBlock;
	if (D(a !== null && o !== null), !n.subsamples) {
		let e = new Uint8Array(r), t = Math.floor(r.length / 16);
		for (let n = 0; n < t; n++) {
			let t = n * 16;
			i.in.set(r.subarray(t, t + 16)), i.decrypt(), e.set(i.out, t);
		}
		return e;
	}
	if (a === 0 && o === 0) throw Error("cbcs with subsamples requires pattern encryption.");
	let s = new Uint8Array(r), c = Sa(n.subsamples, a, o, r.length), l = new DataView(n.iv.buffer, n.iv.byteOffset, 16);
	for (let e of c) {
		i.iv[0] = l.getUint32(0, !1), i.iv[1] = l.getUint32(4, !1), i.iv[2] = l.getUint32(8, !1), i.iv[3] = l.getUint32(12, !1);
		for (let t of e.perSubsample) {
			let e = t.length / 16;
			for (let n = 0; n < e; n++) {
				let e = t.offset + n * 16;
				i.in.set(r.subarray(e, e + 16)), i.decrypt(), s.set(i.out, e);
			}
		}
	}
	return s;
}, Sa = (e, t, n, r) => {
	let i = [], a = t !== 0 || n !== 0, o = 0;
	for (let s of e) {
		if (o + s.clearLen + s.protectedLen > r) throw Error("Invalid encryption info: subsamples exceed the sample size.");
		o += s.clearLen;
		let e = [];
		if (!a) s.protectedLen > 0 && e.push({
			offset: o,
			length: s.protectedLen
		}), o += s.protectedLen;
		else {
			let r = s.protectedLen, i = o;
			for (; r > 0 && !(r < 16 * t);) {
				let a = 16 * t;
				e.push({
					offset: i,
					length: a
				}), i += a, r -= a;
				let o = Math.min(16 * n, r);
				i += o, r -= o;
			}
			o += s.protectedLen;
		}
		i.push({ perSubsample: e });
	}
	return i;
}, I;
{
	let e = I ||= {};
	e[e.EBML = 440786851] = "EBML", e[e.EBMLVersion = 17030] = "EBMLVersion", e[e.EBMLReadVersion = 17143] = "EBMLReadVersion", e[e.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", e[e.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", e[e.DocType = 17026] = "DocType", e[e.DocTypeVersion = 17031] = "DocTypeVersion", e[e.DocTypeReadVersion = 17029] = "DocTypeReadVersion", e[e.Void = 236] = "Void", e[e.Segment = 408125543] = "Segment", e[e.SeekHead = 290298740] = "SeekHead", e[e.Seek = 19899] = "Seek", e[e.SeekID = 21419] = "SeekID", e[e.SeekPosition = 21420] = "SeekPosition", e[e.Duration = 17545] = "Duration", e[e.Info = 357149030] = "Info", e[e.TimestampScale = 2807729] = "TimestampScale", e[e.DateUTC = 17505] = "DateUTC", e[e.Title = 31657] = "Title", e[e.MuxingApp = 19840] = "MuxingApp", e[e.WritingApp = 22337] = "WritingApp", e[e.Tracks = 374648427] = "Tracks", e[e.TrackEntry = 174] = "TrackEntry", e[e.TrackNumber = 215] = "TrackNumber", e[e.TrackUID = 29637] = "TrackUID", e[e.TrackType = 131] = "TrackType", e[e.FlagEnabled = 185] = "FlagEnabled", e[e.FlagDefault = 136] = "FlagDefault", e[e.FlagForced = 21930] = "FlagForced", e[e.FlagOriginal = 21934] = "FlagOriginal", e[e.FlagHearingImpaired = 21931] = "FlagHearingImpaired", e[e.FlagVisualImpaired = 21932] = "FlagVisualImpaired", e[e.FlagCommentary = 21935] = "FlagCommentary", e[e.FlagLacing = 156] = "FlagLacing", e[e.MaxBlockAdditionID = 21998] = "MaxBlockAdditionID", e[e.Name = 21358] = "Name", e[e.Language = 2274716] = "Language", e[e.LanguageBCP47 = 2274717] = "LanguageBCP47", e[e.CodecID = 134] = "CodecID", e[e.CodecPrivate = 25506] = "CodecPrivate", e[e.CodecDelay = 22186] = "CodecDelay", e[e.SeekPreRoll = 22203] = "SeekPreRoll", e[e.DefaultDuration = 2352003] = "DefaultDuration", e[e.Video = 224] = "Video", e[e.PixelWidth = 176] = "PixelWidth", e[e.PixelHeight = 186] = "PixelHeight", e[e.DisplayWidth = 21680] = "DisplayWidth", e[e.DisplayHeight = 21690] = "DisplayHeight", e[e.DisplayUnit = 21682] = "DisplayUnit", e[e.StereoMode = 21432] = "StereoMode", e[e.AlphaMode = 21440] = "AlphaMode", e[e.Audio = 225] = "Audio", e[e.SamplingFrequency = 181] = "SamplingFrequency", e[e.OutputSamplingFrequency = 30901] = "OutputSamplingFrequency", e[e.Channels = 159] = "Channels", e[e.BitDepth = 25188] = "BitDepth", e[e.SimpleBlock = 163] = "SimpleBlock", e[e.BlockGroup = 160] = "BlockGroup", e[e.Block = 161] = "Block", e[e.BlockAdditions = 30113] = "BlockAdditions", e[e.BlockMore = 166] = "BlockMore", e[e.BlockAdditional = 165] = "BlockAdditional", e[e.BlockAddID = 238] = "BlockAddID", e[e.BlockDuration = 155] = "BlockDuration", e[e.ReferenceBlock = 251] = "ReferenceBlock", e[e.Cluster = 524531317] = "Cluster", e[e.Timestamp = 231] = "Timestamp", e[e.Cues = 475249515] = "Cues", e[e.CuePoint = 187] = "CuePoint", e[e.CueTime = 179] = "CueTime", e[e.CueTrackPositions = 183] = "CueTrackPositions", e[e.CueTrack = 247] = "CueTrack", e[e.CueClusterPosition = 241] = "CueClusterPosition", e[e.CueRelativePosition = 240] = "CueRelativePosition", e[e.Colour = 21936] = "Colour", e[e.MatrixCoefficients = 21937] = "MatrixCoefficients", e[e.TransferCharacteristics = 21946] = "TransferCharacteristics", e[e.Primaries = 21947] = "Primaries", e[e.Range = 21945] = "Range", e[e.Projection = 30320] = "Projection", e[e.ProjectionType = 30321] = "ProjectionType", e[e.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", e[e.ProjectionPosePitch = 30324] = "ProjectionPosePitch", e[e.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", e[e.Attachments = 423732329] = "Attachments", e[e.AttachedFile = 24999] = "AttachedFile", e[e.FileDescription = 18046] = "FileDescription", e[e.FileName = 18030] = "FileName", e[e.FileMediaType = 18016] = "FileMediaType", e[e.FileData = 18012] = "FileData", e[e.FileUID = 18094] = "FileUID", e[e.Chapters = 272869232] = "Chapters", e[e.Tags = 307544935] = "Tags", e[e.Tag = 29555] = "Tag", e[e.Targets = 25536] = "Targets", e[e.TargetTypeValue = 26826] = "TargetTypeValue", e[e.TargetType = 25546] = "TargetType", e[e.TagTrackUID = 25541] = "TagTrackUID", e[e.TagEditionUID = 25545] = "TagEditionUID", e[e.TagChapterUID = 25540] = "TagChapterUID", e[e.TagAttachmentUID = 25542] = "TagAttachmentUID", e[e.SimpleTag = 26568] = "SimpleTag", e[e.TagName = 17827] = "TagName", e[e.TagLanguage = 17530] = "TagLanguage", e[e.TagString = 17543] = "TagString", e[e.TagBinary = 17541] = "TagBinary", e[e.ContentEncodings = 28032] = "ContentEncodings", e[e.ContentEncoding = 25152] = "ContentEncoding", e[e.ContentEncodingOrder = 20529] = "ContentEncodingOrder", e[e.ContentEncodingScope = 20530] = "ContentEncodingScope", e[e.ContentCompression = 20532] = "ContentCompression", e[e.ContentCompAlgo = 16980] = "ContentCompAlgo", e[e.ContentCompSettings = 16981] = "ContentCompSettings", e[e.ContentEncryption = 20533] = "ContentEncryption";
}
var Ca = [I.EBML, I.Segment], wa = [
	I.SeekHead,
	I.Info,
	I.Cluster,
	I.Tracks,
	I.Cues,
	I.Attachments,
	I.Chapters,
	I.Tags
], Ta = [...Ca, ...wa], Ea = Date.UTC(2001, 0, 1), eo = (e) => {
	if (e.remainingLength < 1) return null;
	let t = V(e);
	if (e.skip(-1), t === 0) return null;
	let n = 1, r = 128;
	for (; (t & r) === 0;) n++, r >>= 1;
	return e.remainingLength < n ? null : n;
}, to = (e) => {
	if (e.remainingLength < 1) return null;
	let t = V(e);
	if (t === 0) return null;
	let n = 1, r = 128;
	for (; (t & r) === 0;) n++, r >>= 1;
	if (e.remainingLength < n - 1) return null;
	let i = t & r - 1;
	for (let t = 1; t < n; t++) i *= 256, i += V(e);
	return i;
}, L = (e, t) => {
	if (t > 8) throw Error("Bad unsigned int size " + t);
	let n = 0;
	for (let r = 0; r < t; r++) n *= 256, n += V(e);
	return n;
}, no = (e, t) => {
	if (t > 8) throw Error("Bad unsigned int size " + t);
	let n = 0n;
	for (let r = 0; r < t; r++) n <<= 8n, n += BigInt(V(e));
	return n;
}, ro = (e, t) => t === 0 ? 0n : BigInt.asIntN(8 * t, no(e, t)), io = (e) => {
	let t = eo(e);
	return t === null || e.remainingLength < t ? null : L(e, t);
}, ao = (e) => {
	let t = e.filePos, n = to(e);
	if (n === null) return null;
	if (n !== 2 ** (7 * (e.filePos - t)) - 1) return n;
}, oo = (e) => {
	D(e.remainingLength >= 2);
	let t = io(e);
	if (t === null) return null;
	let n = ao(e);
	return n === null ? null : {
		id: t,
		size: n
	};
}, so = (e, t) => {
	let n = B(e, t), r = "";
	for (let e = 0; e < t && n[e] !== 0; e++) r += String.fromCharCode(n[e]);
	return r;
}, co = (e, t) => {
	let n = B(e, t), r = 0;
	for (; r < t && n[r] !== 0;) r += 1;
	return E.decode(n.subarray(0, r));
}, lo = (e, t) => {
	if (t === 0) return 0;
	if (t !== 4 && t !== 8) throw Error("Bad float size " + t);
	return t === 4 ? gg(e) : _g(e);
}, uo = async (e, t, n, r) => {
	let i = new Set(n), a = t;
	for (; r === null || a < r;) {
		let t = e.requestSliceRange(a, 2, 16);
		if (M(t) && (t = await t), !t) break;
		let n = oo(t);
		if (!n) break;
		if (i.has(n.id)) return {
			pos: a,
			found: !0
		};
		mo(n.size), a = t.filePos + n.size;
	}
	return {
		pos: r !== null && r > a ? r : a,
		found: !1
	};
}, fo = async (e, t, n, r) => {
	let i = 2 ** 16, a = new Set(n), o = t;
	for (; o < r;) {
		let t = e.requestSliceRange(o, 0, Math.min(i, r - o));
		if (M(t) && (t = await t), !t || t.length === 0) break;
		let n = Math.max(t.length - 8, 1);
		for (let e = 0; e < n; e++) {
			t.filePos = o;
			let e = io(t);
			if (e !== null && a.has(e)) return o;
			o++;
		}
	}
	return null;
}, po = {
	avc: "V_MPEG4/ISO/AVC",
	hevc: "V_MPEGH/ISO/HEVC",
	vp8: "V_VP8",
	vp9: "V_VP9",
	av1: "V_AV1",
	prores: "V_PRORES",
	aac: "A_AAC",
	mp3: "A_MPEG/L3",
	opus: "A_OPUS",
	vorbis: "A_VORBIS",
	flac: "A_FLAC",
	ac3: "A_AC3",
	eac3: "A_EAC3",
	dts: "A_DTS",
	truehd: "A_TRUEHD",
	"pcm-u8": "A_PCM/INT/LIT",
	"pcm-s16": "A_PCM/INT/LIT",
	"pcm-s16be": "A_PCM/INT/BIG",
	"pcm-s24": "A_PCM/INT/LIT",
	"pcm-s24be": "A_PCM/INT/BIG",
	"pcm-s32": "A_PCM/INT/LIT",
	"pcm-s32be": "A_PCM/INT/BIG",
	"pcm-f32": "A_PCM/FLOAT/IEEE",
	"pcm-f64": "A_PCM/FLOAT/IEEE",
	webvtt: "S_TEXT/WEBVTT"
};
function mo(e) {
	if (e === void 0) throw Error("Undefined element size is used in a place where it is not supported.");
}
var ho = (e) => {
	let t = (e.hasVideo ? "video/" : e.hasAudio ? "audio/" : "application/") + (e.isWebM ? "webm" : "x-matroska");
	if (e.codecStrings.length > 0) {
		let n = [...new Set(e.codecStrings.filter(Boolean))];
		t += `; codecs="${n.join(", ")}"`;
	}
	return t;
}, go;
{
	let e = go ||= {};
	e[e.None = 0] = "None", e[e.Xiph = 1] = "Xiph", e[e.FixedSize = 2] = "FixedSize", e[e.Ebml = 3] = "Ebml";
}
var _o;
{
	let e = _o ||= {};
	e[e.Block = 1] = "Block", e[e.Private = 2] = "Private", e[e.Next = 4] = "Next";
}
var vo;
{
	let e = vo ||= {};
	e[e.Zlib = 0] = "Zlib", e[e.Bzlib = 1] = "Bzlib", e[e.lzo1x = 2] = "lzo1x", e[e.HeaderStripping = 3] = "HeaderStripping";
}
var yo = [
	{
		id: I.SeekHead,
		flag: "seekHeadSeen"
	},
	{
		id: I.Info,
		flag: "infoSeen"
	},
	{
		id: I.Tracks,
		flag: "tracksSeen"
	},
	{
		id: I.Cues,
		flag: "cuesSeen"
	}
], bo = 10 * 2 ** 20, xo = 64, So = class extends ei {
	constructor(e) {
		super(e), this.readMetadataPromise = null, this.segments = [], this.currentSegment = null, this.currentTrack = null, this.currentCluster = null, this.currentBlock = null, this.currentBlockAdditional = null, this.currentCueTime = null, this.currentDecodingInstruction = null, this.currentProjection = null, this.currentTagTargetIsMovie = !0, this.currentSimpleTagName = null, this.currentAttachedFile = null, this.isWebM = !1, this.claimedSeekTargets = /* @__PURE__ */ new Set(), this.elementNestingDepth = 0, this.reader = e._reader;
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.segments.flatMap((e) => e.tracks.map((e) => e.trackBacking));
	}
	async getMimeType() {
		await this.readMetadata();
		let e = await this.getTrackBackings(), t = await Promise.all(e.map((e) => e.getDecoderConfig().then((e) => e?.codec ?? null)));
		return ho({
			isWebM: this.isWebM,
			hasVideo: this.segments.some((e) => e.tracks.some((e) => e.info?.type === "video")),
			hasAudio: this.segments.some((e) => e.tracks.some((e) => e.info?.type === "audio")),
			codecStrings: t.filter(Boolean)
		});
	}
	async getMetadataTags() {
		await this.readMetadata();
		for (let e of this.segments) e.metadataTagsPromise ||= this.reader.fileSize === null ? Promise.resolve() : this.loadSegmentMetadata(e), await e.metadataTagsPromise;
		let e = {};
		for (let t of this.segments) e = {
			...e,
			...t.metadataTags
		};
		return e;
	}
	readMetadata() {
		return this.readMetadataPromise ??= (async () => {
			let e = 0;
			for (;;) {
				let t = this.reader.requestSliceRange(e, 2, 16);
				if (M(t) && (t = await t), !t) break;
				let n = oo(t);
				if (!n) break;
				let r = n.id, i = n.size, a = t.filePos;
				if (r === I.EBML) {
					mo(i);
					let e = this.reader.requestSlice(a, i);
					if (M(e) && (e = await e), !e) break;
					this.readContiguousElements(e);
				} else if (r === I.Segment) {
					if (await this.readSegment(a, i), i === void 0 || this.reader.fileSize === null) break;
				} else if (r === I.Cluster) {
					if (this.reader.fileSize === null) break;
					i === void 0 && (i = (await uo(this.reader, a, Ta, this.reader.fileSize)).pos - a);
					let e = g(this.segments);
					e && (e.elementEndPos = a + i);
				}
				mo(i), e = a + i;
			}
			if (this.segments.length === 0) throw Error("No Segment element found; the file is invalid or incomplete.");
		})();
	}
	async readSegment(e, t) {
		this.currentSegment = {
			seekHeadSeen: !1,
			infoSeen: !1,
			tracksSeen: !1,
			cuesSeen: !1,
			tagsSeen: !1,
			attachmentsSeen: !1,
			timestampScale: -1,
			timestampFactor: -1,
			duration: -1,
			seekEntries: [],
			tracks: [],
			idToTrack: /* @__PURE__ */ new Map(),
			cuePoints: [],
			dataStartPos: e,
			elementEndPos: t === void 0 ? null : e + t,
			clusterSeekStartPos: e,
			lastReadCluster: null,
			clusterSummaries: /* @__PURE__ */ new Map(),
			metadataTags: {},
			metadataTagsPromise: null
		}, this.segments.push(this.currentSegment);
		let n = e, r = /* @__PURE__ */ new Set();
		for (; this.currentSegment.elementEndPos === null || n < this.currentSegment.elementEndPos;) {
			let t = this.reader.requestSliceRange(n, 2, 16);
			if (M(t) && (t = await t), !t) break;
			let i = n, a = oo(t);
			if (!a || !wa.includes(a.id) && a.id !== I.Void) {
				let e = await fo(this.reader, i + 1, wa, Math.min(this.currentSegment.elementEndPos ?? 1e400, i + bo));
				if (e) {
					n = e;
					continue;
				}
				break;
			}
			let { id: o, size: s } = a, c = t.filePos, l = yo.findIndex((e) => e.id === o);
			if (l !== -1) {
				let t = yo[l].flag;
				this.currentSegment[t] = !0, o === I.SeekHead && r.add(i - e), mo(s);
				let n = this.reader.requestSlice(c, s);
				M(n) && (n = await n), n && this.readContiguousElements(n);
			} else if (o === I.Tags || o === I.Attachments) {
				o === I.Tags ? this.currentSegment.tagsSeen = !0 : this.currentSegment.attachmentsSeen = !0, mo(s);
				let e = this.reader.requestSlice(c, s);
				M(e) && (e = await e), e && this.readContiguousElements(e);
			} else if (o === I.Cluster) {
				this.currentSegment.clusterSeekStartPos = i;
				break;
			}
			if (s === void 0) break;
			n = c + s;
		}
		if (this.reader.fileSize !== null) for (let t = 0; t < this.currentSegment.seekEntries.length; t++) {
			let n = this.currentSegment.seekEntries[t];
			if (n.id !== I.SeekHead || r.has(n.segmentPosition) || (r.add(n.segmentPosition), !this.claimSeekTarget(e + n.segmentPosition))) continue;
			let i = this.reader.requestSliceRange(e + n.segmentPosition, 2, 16);
			if (M(i) && (i = await i), !i) continue;
			let a = oo(i);
			if (!a || a.id !== I.SeekHead) continue;
			let { size: o } = a;
			mo(o);
			let s = this.reader.requestSlice(i.filePos, o);
			M(s) && (s = await s), s && this.readContiguousElements(s);
		}
		if (this.currentSegment.seekEntries.sort((e, t) => e.segmentPosition - t.segmentPosition), this.reader.fileSize !== null) for (let t of this.currentSegment.seekEntries) {
			let n = yo.find((e) => e.id === t.id);
			if (!n || this.currentSegment[n.flag] || !this.claimSeekTarget(e + t.segmentPosition)) continue;
			let r = this.reader.requestSliceRange(e + t.segmentPosition, 2, 16);
			if (M(r) && (r = await r), !r) continue;
			let i = oo(r);
			if (!i) continue;
			let { id: a, size: o } = i;
			if (a !== n.id) continue;
			mo(o), this.currentSegment[n.flag] = !0;
			let s = this.reader.requestSlice(r.filePos, o);
			M(s) && (s = await s), s && this.readContiguousElements(s);
		}
		this.currentSegment.timestampScale === -1 && (this.currentSegment.timestampScale = 1e6, this.currentSegment.timestampFactor = 1e3);
		for (let e of this.currentSegment.tracks) e.defaultDurationNs !== null && (e.defaultDuration = this.currentSegment.timestampFactor * e.defaultDurationNs / 1e9), e.codecDelay = Math.round(this.currentSegment.timestampFactor * e.codecDelayNs / 1e9);
		for (let e of this.currentSegment.cuePoints) {
			let t = this.currentSegment.idToTrack.get(e.trackId);
			t && t.cuePoints.push(e);
		}
		for (let e of this.currentSegment.tracks) {
			let t = e.cuePoints;
			t.sort((e, t) => e.time - t.time);
			let n = 0;
			for (let e of t) (n === 0 || e.time !== t[n - 1].time) && (t[n++] = e);
			t.length = n;
		}
		let i = null, a = -1e400;
		for (let e of this.currentSegment.tracks) e.cuePoints.length > a && (a = e.cuePoints.length, i = e);
		for (let e of this.currentSegment.tracks) e.cuePoints.length === 0 && (e.cuePoints = i.cuePoints);
		this.currentSegment = null;
	}
	async readCluster(e, t) {
		if (t.lastReadCluster?.elementStartPos === e) return t.lastReadCluster;
		let n = this.reader.requestSliceRange(e, 2, 16);
		M(n) && (n = await n), D(n);
		let r = oo(n);
		D(r), D(r.id === I.Cluster);
		let i = r.size, a = n.filePos;
		i === void 0 && (i = (await uo(this.reader, a, Ta, t.elementEndPos)).pos - a);
		let o = this.reader.requestSliceRange(a, 0, i);
		M(o) && (o = await o);
		let s = {
			segment: t,
			elementStartPos: e,
			elementEndPos: a + i,
			dataStartPos: a,
			timestamp: -1,
			trackData: /* @__PURE__ */ new Map()
		};
		if (o) {
			this.currentCluster = s;
			try {
				s.elementEndPos = this.readContiguousElements(o, Ta);
			} finally {
				this.currentCluster = null, this.currentBlock = null;
			}
		}
		for (let [, t] of s.trackData) {
			let n = t.track;
			D(t.blocks.length > 0);
			let r = n.info?.type === "audio" ? n.info.codec : null, i = r !== null && (n.decodingInstructions.length === 0 || !Tv.includes(r));
			for (let e of t.blocks) {
				if (e.timestamp += s.timestamp, e.frames = this.getBlockFrames(e), i) {
					e.isKeyFrame = !1;
					for (let t of e.frames) t.isKeyFrame = m1(r, e.data.subarray(t.offset, t.offset + t.size)) === "key", e.isKeyFrame ||= t.isKeyFrame;
				}
				t.hasKeyFrame ||= e.isKeyFrame;
			}
			t.presentationTimestamps = t.blocks.map((e, t) => ({
				timestamp: e.timestamp,
				blockIndex: t
			})).sort((e, t) => e.timestamp - t.timestamp);
			for (let e = 0; e < t.presentationTimestamps.length; e++) {
				let r = t.presentationTimestamps[e], i = t.blocks[r.blockIndex];
				e < t.presentationTimestamps.length - 1 ? i.duration = t.presentationTimestamps[e + 1].timestamp - i.timestamp : i.duration === 0 && n.defaultDuration != null && (i.duration = Math.round(i.frames.length * n.defaultDuration));
			}
			let a = t.blocks[t.presentationTimestamps[0].blockIndex], o = t.blocks[g(t.presentationTimestamps).blockIndex];
			t.startTimestamp = a.timestamp, t.endTimestamp = o.timestamp + o.duration;
			let c = O(n.clusterPositionCache, t.startTimestamp, (e) => e.startTimestamp), l = n.clusterPositionCache[c], u = n.clusterPositionCache[c + 1];
			(!l || l.elementStartPos < e) && (!u || u.elementStartPos > e) && n.clusterPositionCache.splice(c + 1, 0, {
				elementStartPos: s.elementStartPos,
				startTimestamp: t.startTimestamp,
				hasKeyFrame: t.hasKeyFrame
			});
		}
		return t.lastReadCluster = s, t.clusterSummaries.set(e, {
			elementEndPos: s.elementEndPos,
			trackIds: new Set(s.trackData.keys())
		}), s;
	}
	getTrackDataInCluster(e, t) {
		let n = e.trackData.get(t);
		if (!n) {
			let r = e.segment.idToTrack.get(t);
			if (!r) return null;
			n = {
				track: r,
				startTimestamp: 0,
				endTimestamp: 0,
				hasKeyFrame: !1,
				blocks: [],
				presentationTimestamps: [],
				lastBlockDurationResolved: !1
			}, e.trackData.set(t, n);
		}
		return n;
	}
	getBlockFrames(e) {
		if (e.lacing === go.None) return [{
			offset: 0,
			size: e.data.byteLength,
			filePos: e.dataFilePos,
			isKeyFrame: e.isKeyFrame
		}];
		let t = rg.tempFromBytes(e.data);
		if (t.length === 0) throw Error("Invalid laced block: no data.");
		let n = [], r = V(t) + 1;
		switch (e.lacing) {
			case go.Xiph:
				{
					let e = 0;
					for (let i = 0; i < r - 1; i++) {
						let r = 0;
						for (; t.bufferPos < t.length;) {
							let i = V(t);
							if (r += i, i < 255) {
								n.push(r), e += r;
								break;
							}
						}
					}
					n.push(t.length - (t.bufferPos + e));
				}
				break;
			case go.FixedSize:
				{
					let e = t.length - 1, i = Math.floor(e / r);
					for (let e = 0; e < r; e++) n.push(i);
				}
				break;
			case go.Ebml:
				{
					if (r === 1) {
						n.push(t.length - t.bufferPos);
						break;
					}
					let e = to(t);
					if (e === null) throw Error("Invalid EBML lacing: bad frame size.");
					let i = e;
					n.push(i);
					let a = i;
					for (let e = 1; e < r - 1; e++) {
						let e = t.bufferPos, r = to(t);
						if (r === null) throw Error("Invalid EBML lacing: bad frame size.");
						let o = r - ((1 << (t.bufferPos - e) * 7 - 1) - 1);
						i += o, n.push(i), a += i;
					}
					n.push(t.length - (t.bufferPos + a));
				}
				break;
			default: D(!1);
		}
		if (n.length !== r || n.some((e) => e <= 0)) throw Error("Invalid block lacing: frame sizes don't match the block.");
		let i = [], a = t.bufferPos;
		for (let t of n) i.push({
			offset: a,
			size: t,
			filePos: e.dataFilePos + a,
			isKeyFrame: e.isKeyFrame
		}), a += t;
		return i;
	}
	async loadSegmentMetadata(e) {
		for (let t of e.seekEntries) {
			if ((t.id !== I.Tags || e.tagsSeen) && (t.id !== I.Attachments || e.attachmentsSeen) || !this.claimSeekTarget(e.dataStartPos + t.segmentPosition)) continue;
			let n = this.reader.requestSliceRange(e.dataStartPos + t.segmentPosition, 2, 16);
			if (M(n) && (n = await n), !n) continue;
			let r = oo(n);
			if (!r || r.id !== t.id) continue;
			let { size: i } = r;
			mo(i);
			let a = this.reader.requestSlice(n.filePos, i);
			if (M(a) && (a = await a), a) {
				D(!this.currentSegment), this.currentSegment = e;
				try {
					this.readContiguousElements(a);
				} finally {
					this.currentSegment = null;
				}
			}
			t.id === I.Tags ? e.tagsSeen = !0 : t.id === I.Attachments && (e.attachmentsSeen = !0);
		}
	}
	claimSeekTarget(e) {
		return !this.claimedSeekTargets.has(e) && (this.claimedSeekTargets.add(e), !0);
	}
	readContiguousElements(e, t) {
		if (this.elementNestingDepth === xo) throw Error("Invalid file: elements are nested too deeply.");
		this.elementNestingDepth++;
		try {
			for (; e.remainingLength >= 2;) {
				let n = e.filePos;
				if (!this.traverseElement(e, t)) return n;
			}
			return e.filePos;
		} finally {
			this.elementNestingDepth--;
		}
	}
	traverseElement(e, t) {
		let n = oo(e);
		if (!n || t && t.includes(n.id)) return !1;
		let { id: r, size: a } = n, s = e.filePos;
		if (mo(a), s + a > e.end) return !1;
		switch (r) {
			case I.DocType:
				this.isWebM = so(e, a) === "webm";
				break;
			case I.Seek:
				{
					if (!this.currentSegment) break;
					let t = {
						id: -1,
						segmentPosition: -1
					};
					this.currentSegment.seekEntries.push(t), this.readContiguousElements(e.slice(s, a)), (t.id === -1 || t.segmentPosition === -1) && this.currentSegment.seekEntries.pop();
				}
				break;
			case I.SeekID:
				{
					let t = this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length - 1];
					if (!t) break;
					t.id = L(e, a);
				}
				break;
			case I.SeekPosition:
				{
					let t = this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length - 1];
					if (!t) break;
					t.segmentPosition = L(e, a);
				}
				break;
			case I.TimestampScale:
				{
					if (!this.currentSegment) break;
					let t = a === 0 ? 1e6 : L(e, a);
					if (t === 0) throw Error("Invalid TimestampScale element: must not be 0.");
					this.currentSegment.timestampScale = t, this.currentSegment.timestampFactor = 1e9 / t;
				}
				break;
			case I.Duration:
				if (!this.currentSegment) break;
				this.currentSegment.duration = lo(e, a);
				break;
			case I.DateUTC:
				{
					if (!this.currentSegment) break;
					let t = ro(e, a);
					this.currentSegment.metadataTags.creationTime = new Date(Ea + Number(t / 1000000n));
				}
				break;
			case I.Title:
				if (!this.currentSegment) break;
				this.currentSegment.metadataTags.title ??= co(e, a);
				break;
			case I.TrackEntry:
				if (!this.currentSegment || (this.currentTrack = {
					id: -1,
					segment: this.currentSegment,
					demuxer: this,
					clusterPositionCache: [],
					cuePoints: [],
					disposition: {
						...wn,
						primary: !1
					},
					trackBacking: null,
					codecId: null,
					codecPrivate: null,
					defaultDuration: null,
					defaultDurationNs: null,
					codecDelay: 0,
					codecDelayNs: 0,
					name: null,
					languageCode: "eng",
					hasLanguageBcp47: !1,
					decodingInstructions: [],
					info: null
				}, this.readContiguousElements(e.slice(s, a)), !this.currentTrack)) break;
				if (this.currentTrack.decodingInstructions.some((e) => e.data?.type !== "decompress" || e.scope !== _o.Block || e.data.algorithm !== vo.HeaderStripping) && (N._warn(`Track #${this.currentTrack.id} has an unsupported content encoding; dropping.`), this.currentTrack = null), this.currentTrack && this.currentSegment.idToTrack.has(this.currentTrack.id) && (N._warn(`Track #${this.currentTrack.id} is defined more than once; dropping.`), this.currentTrack = null), this.currentTrack && this.currentTrack.id !== -1 && this.currentTrack.codecId && this.currentTrack.info) {
					let e = this.currentTrack.codecId.indexOf("/"), t = e === -1 ? this.currentTrack.codecId : this.currentTrack.codecId.slice(0, e);
					if (this.currentTrack.info.type === "video" && this.currentTrack.info.width !== -1 && this.currentTrack.info.height !== -1) {
						this.currentTrack.info.squarePixelWidth = this.currentTrack.info.width, this.currentTrack.info.squarePixelHeight = this.currentTrack.info.height;
						let e = this.currentTrack.info.displayWidth, n = this.currentTrack.info.displayHeight, r = this.currentTrack.info.stereoMode;
						if (e !== null && [
							1,
							8,
							9,
							11
						].includes(r) && (e *= 2), n !== null && [
							2,
							3,
							6,
							7
						].includes(r) && (n *= 2), this.currentTrack.info.displayUnit === 0 && (e ??= this.currentTrack.info.width, n ??= this.currentTrack.info.height), this.currentTrack.info.displayUnit !== 4 && e !== null && n !== null) {
							let t = e * this.currentTrack.info.height, r = n * this.currentTrack.info.width;
							t > 0 && r > 0 && (t > r ? this.currentTrack.info.squarePixelWidth = Math.round(this.currentTrack.info.width * t / r) : this.currentTrack.info.squarePixelHeight = Math.round(this.currentTrack.info.height * r / t));
						}
						if (this.currentTrack.codecId === po.avc) this.currentTrack.info.codec = "avc", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate;
						else if (this.currentTrack.codecId === po.hevc) this.currentTrack.info.codec = "hevc", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate;
						else if (t === po.vp8) this.currentTrack.info.codec = "vp8";
						else if (t === po.vp9) this.currentTrack.info.codec = "vp9";
						else if (t === po.av1) this.currentTrack.info.codec = "av1";
						else if (t === po.prores) {
							let e = this.currentTrack.codecPrivate ? E.decode(this.currentTrack.codecPrivate) : "";
							ay.includes(e) && (this.currentTrack.info.codec = "prores", this.currentTrack.info.proresFormat = e);
						}
						let i = this.currentTrack;
						this.currentTrack.trackBacking = new To(i), this.currentSegment.tracks.push(this.currentTrack), this.currentSegment.idToTrack.set(this.currentTrack.id, this.currentTrack);
					} else if (this.currentTrack.info.type === "audio") {
						if (this.currentTrack.info.outputSampleRate !== null && (this.currentTrack.info.sampleRate = this.currentTrack.info.outputSampleRate), t === po.aac) {
							if (this.currentTrack.info.codec = "aac", this.currentTrack.info.aacCodecInfo = {
								isMpeg2: this.currentTrack.codecId.includes("MPEG2"),
								objectType: null
							}, this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate, !this.currentTrack.codecPrivate && this.currentTrack.codecId !== po.aac) {
								let e = this.currentTrack.codecId.split("/")[2] ?? "", t = [
									"MAIN",
									"LC",
									"SSR",
									"LTP"
								].indexOf(e) + 1;
								if (t === 0) throw Error(`Unknown Matroska AAC codec ID '${this.currentTrack.codecId}'.`);
								let n = this.currentTrack.codecId.endsWith("/SBR");
								n && this.currentTrack.info.outputSampleRate === null && (this.currentTrack.info.sampleRate *= 2), this.currentTrack.info.codecDescription = ar({
									objectType: n ? 5 : t,
									outputSampleRate: this.currentTrack.info.sampleRate,
									outputNumberOfChannels: this.currentTrack.info.numberOfChannels,
									programConfigElement: null
								});
							}
						} else this.currentTrack.codecId === po.mp3 ? this.currentTrack.info.codec = "mp3" : t === po.opus ? (this.currentTrack.info.codec = "opus", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate, this.currentTrack.info.sampleRate = _y) : t === po.vorbis ? (this.currentTrack.info.codec = "vorbis", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === po.flac ? (this.currentTrack.info.codec = "flac", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === po.ac3 ? (this.currentTrack.info.codec = "ac3", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === po.eac3 ? (this.currentTrack.info.codec = "eac3", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === po.dts ? (this.currentTrack.info.codec = "dts", this.currentTrack.codecId === "A_DTS/EXPRESS" ? this.currentTrack.info.dtsFormat = "dtse" : this.currentTrack.codecId === "A_DTS/LOSSLESS" && (this.currentTrack.info.dtsFormat = "dtsl")) : t === po.truehd ? this.currentTrack.info.codec = "truehd" : this.currentTrack.codecId === "A_PCM/INT/LIT" ? this.currentTrack.info.bitDepth === 8 ? this.currentTrack.info.codec = "pcm-u8" : this.currentTrack.info.bitDepth === 16 ? this.currentTrack.info.codec = "pcm-s16" : this.currentTrack.info.bitDepth === 24 ? this.currentTrack.info.codec = "pcm-s24" : this.currentTrack.info.bitDepth === 32 && (this.currentTrack.info.codec = "pcm-s32") : this.currentTrack.codecId === "A_PCM/INT/BIG" ? this.currentTrack.info.bitDepth === 8 ? this.currentTrack.info.codec = "pcm-u8" : this.currentTrack.info.bitDepth === 16 ? this.currentTrack.info.codec = "pcm-s16be" : this.currentTrack.info.bitDepth === 24 ? this.currentTrack.info.codec = "pcm-s24be" : this.currentTrack.info.bitDepth === 32 && (this.currentTrack.info.codec = "pcm-s32be") : this.currentTrack.codecId === "A_PCM/FLOAT/IEEE" && (this.currentTrack.info.bitDepth === 32 ? this.currentTrack.info.codec = "pcm-f32" : this.currentTrack.info.bitDepth === 64 && (this.currentTrack.info.codec = "pcm-f64"));
						let e = this.currentTrack;
						this.currentTrack.trackBacking = new Eo(e), this.currentSegment.tracks.push(this.currentTrack), this.currentSegment.idToTrack.set(this.currentTrack.id, this.currentTrack);
					}
				}
				this.currentTrack = null;
				break;
			case I.TrackNumber:
				if (!this.currentTrack) break;
				this.currentTrack.id = L(e, a);
				break;
			case I.TrackType:
				{
					if (!this.currentTrack) break;
					let t = L(e, a);
					t === 1 ? this.currentTrack.info = {
						type: "video",
						width: -1,
						height: -1,
						displayWidth: null,
						displayHeight: null,
						displayUnit: 0,
						stereoMode: 0,
						squarePixelWidth: -1,
						squarePixelHeight: -1,
						horizontalScale: 1,
						verticalScale: 1,
						rotation: 0,
						codec: null,
						codecDescription: null,
						colorSpace: { ...le },
						alphaMode: !1,
						proresFormat: null
					} : t === 2 && (this.currentTrack.info = {
						type: "audio",
						numberOfChannels: 1,
						sampleRate: 8e3,
						outputSampleRate: null,
						bitDepth: -1,
						codec: null,
						codecDescription: null,
						aacCodecInfo: null,
						dtsFormat: null
					});
				}
				break;
			case I.FlagEnabled:
				if (!this.currentTrack) break;
				a === 0 || L(e, a) || (this.currentTrack = null);
				break;
			case I.FlagDefault:
				if (!this.currentTrack) break;
				this.currentTrack.disposition.default = a === 0 || !!L(e, a);
				break;
			case I.FlagForced:
				if (!this.currentTrack) break;
				this.currentTrack.disposition.forced = !!L(e, a);
				break;
			case I.FlagOriginal:
				if (!this.currentTrack) break;
				this.currentTrack.disposition.original = !!L(e, a);
				break;
			case I.FlagHearingImpaired:
				if (!this.currentTrack) break;
				this.currentTrack.disposition.hearingImpaired = !!L(e, a);
				break;
			case I.FlagVisualImpaired:
				if (!this.currentTrack) break;
				this.currentTrack.disposition.visuallyImpaired = !!L(e, a);
				break;
			case I.FlagCommentary:
				if (!this.currentTrack) break;
				this.currentTrack.disposition.commentary = !!L(e, a);
				break;
			case I.CodecID:
				if (!this.currentTrack) break;
				this.currentTrack.codecId = so(e, a);
				break;
			case I.CodecPrivate:
				if (!this.currentTrack) break;
				this.currentTrack.codecPrivate = B(e, a);
				break;
			case I.DefaultDuration:
				if (!this.currentTrack) break;
				this.currentTrack.defaultDurationNs = L(e, a);
				break;
			case I.CodecDelay:
				if (!this.currentTrack) break;
				this.currentTrack.codecDelayNs = L(e, a);
				break;
			case I.Name:
				if (!this.currentTrack) break;
				this.currentTrack.name = co(e, a);
				break;
			case I.Language:
				if (!this.currentTrack || this.currentTrack.hasLanguageBcp47) break;
				this.currentTrack.languageCode = a === 0 ? "eng" : so(e, a), ct(this.currentTrack.languageCode) || (this.currentTrack.languageCode = "und");
				break;
			case I.LanguageBCP47:
				{
					if (!this.currentTrack) break;
					let t = so(e, a).split("-")[0];
					t ? this.currentTrack.languageCode = t : this.currentTrack.languageCode = "und", this.currentTrack.hasLanguageBcp47 = !0;
				}
				break;
			case I.Video:
				if (this.currentTrack?.info?.type !== "video") break;
				this.readContiguousElements(e.slice(s, a));
				break;
			case I.PixelWidth:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.width = L(e, a);
				break;
			case I.PixelHeight:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.height = L(e, a);
				break;
			case I.DisplayWidth:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.displayWidth = L(e, a);
				break;
			case I.DisplayHeight:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.displayHeight = L(e, a);
				break;
			case I.DisplayUnit:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.displayUnit = L(e, a);
				break;
			case I.StereoMode:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.stereoMode = L(e, a);
				break;
			case I.AlphaMode:
				if (this.currentTrack?.info?.type !== "video") break;
				this.currentTrack.info.alphaMode = L(e, a) === 1;
				break;
			case I.Colour:
				if (this.currentTrack?.info?.type !== "video") break;
				this.readContiguousElements(e.slice(s, a));
				break;
			case I.MatrixCoefficients:
				{
					if (this.currentTrack?.info?.type !== "video") break;
					let t = se[a === 0 ? 2 : L(e, a)];
					this.currentTrack.info.colorSpace.matrix = t;
				}
				break;
			case I.Range:
				{
					if (this.currentTrack?.info?.type !== "video") break;
					let t = L(e, a);
					this.currentTrack.info.colorSpace.fullRange = t === 1 || t === 2 ? t === 2 : void 0;
				}
				break;
			case I.TransferCharacteristics:
				{
					if (this.currentTrack?.info?.type !== "video") break;
					let t = ae[a === 0 ? 2 : L(e, a)];
					this.currentTrack.info.colorSpace.transfer = t;
				}
				break;
			case I.Primaries:
				{
					if (this.currentTrack?.info?.type !== "video") break;
					let t = re[a === 0 ? 2 : L(e, a)];
					this.currentTrack.info.colorSpace.primaries = t;
				}
				break;
			case I.Projection:
				{
					if (this.currentTrack?.info?.type !== "video") break;
					let t = this.currentTrack.info, n = {
						type: 0,
						yaw: 0,
						pitch: 0,
						roll: 0
					};
					if (this.currentProjection = n, this.readContiguousElements(e.slice(s, a)), this.currentProjection = null, n.type !== 0) break;
					let r = (e) => {
						try {
							return Math.round(Math.cos(o(e) * i));
						} catch {
							return 1;
						}
					};
					t.horizontalScale = r(n.yaw), t.verticalScale = r(n.pitch);
					try {
						t.rotation = o(-n.roll);
					} catch {}
				}
				break;
			case I.ProjectionType:
				if (!this.currentProjection) break;
				this.currentProjection.type = L(e, a);
				break;
			case I.ProjectionPoseYaw:
				if (!this.currentProjection) break;
				this.currentProjection.yaw = lo(e, a);
				break;
			case I.ProjectionPosePitch:
				if (!this.currentProjection) break;
				this.currentProjection.pitch = lo(e, a);
				break;
			case I.ProjectionPoseRoll:
				if (!this.currentProjection) break;
				this.currentProjection.roll = lo(e, a);
				break;
			case I.Audio:
				if (this.currentTrack?.info?.type !== "audio") break;
				this.readContiguousElements(e.slice(s, a));
				break;
			case I.SamplingFrequency:
				{
					if (this.currentTrack?.info?.type !== "audio") break;
					let t = a === 0 ? 8e3 : lo(e, a);
					if (!(t > 0) || !Number.isFinite(t)) throw Error("Invalid SamplingFrequency element: must be a positive, finite number.");
					this.currentTrack.info.sampleRate = t;
				}
				break;
			case I.OutputSamplingFrequency:
				{
					if (this.currentTrack?.info?.type !== "audio") break;
					let t = lo(e, a);
					if (!(t > 0) || !Number.isFinite(t)) throw Error("Invalid OutputSamplingFrequency element: must be a positive, finite number.");
					this.currentTrack.info.outputSampleRate = t;
				}
				break;
			case I.Channels:
				{
					if (this.currentTrack?.info?.type !== "audio") break;
					let t = a === 0 ? 1 : L(e, a);
					if (t === 0) throw Error("Invalid Channels element: must not be 0.");
					this.currentTrack.info.numberOfChannels = t;
				}
				break;
			case I.BitDepth:
				if (this.currentTrack?.info?.type !== "audio") break;
				this.currentTrack.info.bitDepth = L(e, a);
				break;
			case I.CuePoint:
				if (!this.currentSegment) break;
				this.readContiguousElements(e.slice(s, a)), this.currentCueTime = null;
				break;
			case I.CueTime:
				this.currentCueTime = L(e, a);
				break;
			case I.CueTrackPositions:
				{
					if (this.currentCueTime === null || !this.currentSegment) break;
					let t = {
						time: this.currentCueTime,
						trackId: -1,
						clusterPosition: -1
					};
					this.currentSegment.cuePoints.push(t), this.readContiguousElements(e.slice(s, a)), (t.trackId === -1 || t.clusterPosition === -1) && this.currentSegment.cuePoints.pop();
				}
				break;
			case I.CueTrack:
				{
					let t = this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length - 1];
					if (!t) break;
					t.trackId = L(e, a);
				}
				break;
			case I.CueClusterPosition:
				{
					let t = this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length - 1];
					if (!t) break;
					D(this.currentSegment), t.clusterPosition = this.currentSegment.dataStartPos + L(e, a);
				}
				break;
			case I.Timestamp:
				if (!this.currentCluster) break;
				this.currentCluster.timestamp = L(e, a);
				break;
			case I.SimpleBlock:
				{
					if (!this.currentCluster) break;
					let t = e.slice(s, a), n = to(t);
					if (n === null || t.remainingLength < 3) break;
					let r = this.getTrackDataInCluster(this.currentCluster, n);
					if (!r) break;
					let i = sg(t), o = V(t), c = o >> 1 & 3, l = !!(o & 128), u = t.filePos, d = B(t, t.remainingLength);
					r.blocks.push({
						timestamp: i,
						duration: 0,
						isKeyFrame: l,
						data: d,
						dataFilePos: u,
						lacing: c,
						frames: [],
						processed: !1,
						mainAdditional: null
					});
				}
				break;
			case I.BlockGroup:
				if (!this.currentCluster) break;
				this.readContiguousElements(e.slice(s, a)), this.currentBlock = null;
				break;
			case I.Block:
				{
					if (!this.currentCluster) break;
					let t = e.slice(s, a), n = to(t);
					if (n === null || t.remainingLength < 3) break;
					let r = this.getTrackDataInCluster(this.currentCluster, n);
					if (!r) break;
					let i = sg(t), o = V(t) >> 1 & 3, c = t.filePos, l = B(t, t.remainingLength);
					this.currentBlock = {
						timestamp: i,
						duration: 0,
						isKeyFrame: !0,
						data: l,
						dataFilePos: c,
						lacing: o,
						frames: [],
						processed: !1,
						mainAdditional: null
					}, r.blocks.push(this.currentBlock);
				}
				break;
			case I.BlockAdditions:
				this.readContiguousElements(e.slice(s, a));
				break;
			case I.BlockMore:
				{
					let t = this.currentBlock;
					if (!t) break;
					let n = {
						addId: 1,
						data: null
					};
					this.currentBlockAdditional = n, this.readContiguousElements(e.slice(s, a)), n.data && n.addId === 1 && (t.mainAdditional = n.data), this.currentBlockAdditional = null;
				}
				break;
			case I.BlockAdditional:
				if (!this.currentBlockAdditional) break;
				this.currentBlockAdditional.data = B(e, a);
				break;
			case I.BlockAddID:
				if (!this.currentBlockAdditional) break;
				this.currentBlockAdditional.addId = a === 0 ? 1 : L(e, a);
				break;
			case I.BlockDuration:
				if (!this.currentBlock) break;
				this.currentBlock.duration = L(e, a);
				break;
			case I.ReferenceBlock:
				if (!this.currentBlock) break;
				this.currentBlock.isKeyFrame = !1;
				break;
			case I.Tag:
				this.currentTagTargetIsMovie = !0, this.readContiguousElements(e.slice(s, a));
				break;
			case I.Targets:
				this.readContiguousElements(e.slice(s, a));
				break;
			case I.TargetTypeValue:
				(a === 0 ? 50 : L(e, a)) !== 50 && (this.currentTagTargetIsMovie = !1);
				break;
			case I.TagTrackUID:
			case I.TagEditionUID:
			case I.TagChapterUID:
			case I.TagAttachmentUID:
				this.currentTagTargetIsMovie = !1;
				break;
			case I.SimpleTag:
				if (!this.currentTagTargetIsMovie) break;
				this.currentSimpleTagName = null, this.readContiguousElements(e.slice(s, a));
				break;
			case I.TagName:
				this.currentSimpleTagName = co(e, a);
				break;
			case I.TagString:
				{
					if (!this.currentSimpleTagName) break;
					let t = co(e, a);
					this.processTagValue(this.currentSimpleTagName, t);
				}
				break;
			case I.TagBinary:
				{
					if (!this.currentSimpleTagName) break;
					let t = B(e, a);
					this.processTagValue(this.currentSimpleTagName, t);
				}
				break;
			case I.AttachedFile:
				{
					if (!this.currentSegment || this.currentAttachedFile) break;
					this.currentAttachedFile = {
						fileUid: null,
						fileName: null,
						fileMediaType: null,
						fileData: null,
						fileDescription: null
					}, this.readContiguousElements(e.slice(s, a));
					let t = this.currentSegment.metadataTags;
					if (this.currentAttachedFile.fileUid && this.currentAttachedFile.fileData && (t.raw ??= {}, t.raw[this.currentAttachedFile.fileUid.toString()] = new Sn(this.currentAttachedFile.fileData, this.currentAttachedFile.fileMediaType ?? void 0, this.currentAttachedFile.fileName ?? void 0, this.currentAttachedFile.fileDescription ?? void 0)), this.currentAttachedFile.fileMediaType?.startsWith("image/") && this.currentAttachedFile.fileData) {
						let e = this.currentAttachedFile.fileName, n = "unknown";
						if (e) {
							let t = e.toLowerCase();
							t.startsWith("cover.") ? n = "coverFront" : t.startsWith("back.") && (n = "coverBack");
						}
						t.images ??= [], t.images.push({
							data: this.currentAttachedFile.fileData,
							mimeType: this.currentAttachedFile.fileMediaType,
							kind: n,
							name: this.currentAttachedFile.fileName ?? void 0,
							description: this.currentAttachedFile.fileDescription ?? void 0
						});
					}
					this.currentAttachedFile = null;
				}
				break;
			case I.FileUID:
				if (!this.currentAttachedFile) break;
				this.currentAttachedFile.fileUid = no(e, a);
				break;
			case I.FileName:
				if (!this.currentAttachedFile) break;
				this.currentAttachedFile.fileName = co(e, a);
				break;
			case I.FileMediaType:
				if (!this.currentAttachedFile) break;
				this.currentAttachedFile.fileMediaType = so(e, a);
				break;
			case I.FileData:
				if (!this.currentAttachedFile) break;
				this.currentAttachedFile.fileData = B(e, a);
				break;
			case I.FileDescription:
				if (!this.currentAttachedFile) break;
				this.currentAttachedFile.fileDescription = co(e, a);
				break;
			case I.ContentEncodings:
				{
					let t = this.currentTrack;
					if (!t) break;
					this.readContiguousElements(e.slice(s, a)), t.decodingInstructions.sort((e, t) => t.order - e.order);
				}
				break;
			case I.ContentEncoding:
				{
					let t = this.currentTrack;
					if (!t) break;
					let n = {
						order: 0,
						scope: _o.Block,
						data: null
					};
					this.currentDecodingInstruction = n, this.readContiguousElements(e.slice(s, a)), n.data && t.decodingInstructions.push(n), this.currentDecodingInstruction = null;
				}
				break;
			case I.ContentEncodingOrder:
				if (!this.currentDecodingInstruction) break;
				this.currentDecodingInstruction.order = L(e, a);
				break;
			case I.ContentEncodingScope:
				if (!this.currentDecodingInstruction) break;
				this.currentDecodingInstruction.scope = a === 0 ? _o.Block : L(e, a);
				break;
			case I.ContentCompression:
				if (!this.currentDecodingInstruction) break;
				this.currentDecodingInstruction.data = {
					type: "decompress",
					algorithm: vo.Zlib,
					settings: null
				}, this.readContiguousElements(e.slice(s, a));
				break;
			case I.ContentCompAlgo:
				if (this.currentDecodingInstruction?.data?.type !== "decompress") break;
				this.currentDecodingInstruction.data.algorithm = L(e, a);
				break;
			case I.ContentCompSettings:
				if (this.currentDecodingInstruction?.data?.type !== "decompress") break;
				this.currentDecodingInstruction.data.settings = B(e, a);
				break;
			case I.ContentEncryption:
				if (!this.currentDecodingInstruction) break;
				this.currentDecodingInstruction.data = { type: "decrypt" };
		}
		return e.filePos = s + a, !0;
	}
	decodeBlockData(e, t) {
		D(e.decodingInstructions.length > 0);
		let n = t;
		for (let t of e.decodingInstructions) if (D(t.data), t.data.type === "decompress" && t.data.algorithm === vo.HeaderStripping && t.data.settings && t.data.settings.length > 0) {
			let e = t.data.settings, r = new Uint8Array(e.length + n.length);
			r.set(e, 0), r.set(n, e.length), n = r;
		}
		return n;
	}
	processTagValue(e, t) {
		if (!this.currentSegment?.metadataTags) return;
		let n = this.currentSegment.metadataTags;
		if (n.raw ??= {}, n.raw[e] ??= t, typeof t == "string") switch (e.toLowerCase()) {
			case "title":
				n.title ??= t;
				break;
			case "description":
				n.description ??= t;
				break;
			case "artist":
				n.artist ??= t;
				break;
			case "album":
				n.album ??= t;
				break;
			case "album_artist":
				n.albumArtist ??= t;
				break;
			case "genre":
				n.genre ??= t;
				break;
			case "bpm":
				{
					let e = Number.parseInt(t, 10);
					Number.isInteger(e) && e > 0 && (n.beatsPerMinute ??= e);
				}
				break;
			case "comment":
				n.comment ??= t;
				break;
			case "lyrics":
				n.lyrics ??= t;
				break;
			case "date":
				{
					let e = yn(t);
					e && (n.date ??= e);
				}
				break;
			case "track_number":
			case "part_number":
				{
					let e = t.split("/"), r = Number.parseInt(e[0], 10), i = e[1] && Number.parseInt(e[1], 10);
					Number.isInteger(r) && r > 0 && (n.trackNumber ??= r), i && Number.isInteger(i) && i > 0 && (n.tracksTotal ??= i);
				}
				break;
			case "disc_number":
			case "disc": {
				let e = t.split("/"), r = Number.parseInt(e[0], 10), i = e[1] && Number.parseInt(e[1], 10);
				Number.isInteger(r) && r > 0 && (n.discNumber ??= r), i && Number.isInteger(i) && i > 0 && (n.discsTotal ??= i);
			}
		}
	}
	getDurationFromMetadata(e) {
		if (e.duration <= 0) return null;
		let t = Math.min(...e.tracks.map((e) => e.codecDelay));
		return (e.duration - t) / e.timestampFactor;
	}
}, Co = class {
	constructor(e) {
		this.internalTrack = e, this.packetToClusterLocation = /* @__PURE__ */ new WeakMap();
	}
	getNumber() {
		let e = this.internalTrack.demuxer, t = this.internalTrack.trackBacking.getType(), n = 0;
		for (let r of e.segments) for (let e of r.tracks) if (e.trackBacking.getType() === t && n++, e === this.internalTrack) return n;
		D(!1);
	}
	getCodec() {
		throw Error("Not implemented on base class.");
	}
	getInternalCodecId() {
		return this.internalTrack.codecId;
	}
	getName() {
		return this.internalTrack.name;
	}
	getLanguageCode() {
		return this.internalTrack.languageCode;
	}
	getTimeResolution() {
		return this.internalTrack.segment.timestampFactor;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getDisposition() {
		return this.internalTrack.disposition;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		return this.internalTrack.demuxer.getDurationFromMetadata(this.internalTrack.segment);
	}
	async getLiveRefreshInterval() {
		return null;
	}
	async getFirstPacket(e) {
		return this.doPacketLookup(null, (e) => e.trackData.get(this.internalTrack.id) ? {
			blockIndex: 0,
			correctBlockFound: !0
		} : {
			blockIndex: -1,
			correctBlockFound: !1
		}, -1e400, 1e400, () => 0, e);
	}
	intoTimescale(e) {
		return et(e * this.internalTrack.segment.timestampFactor) + this.internalTrack.codecDelay;
	}
	async getPacket(e, t) {
		let n = this.intoTimescale(e);
		return this.doPacketLookup(null, (e) => {
			let t = e.trackData.get(this.internalTrack.id);
			if (!t) return {
				blockIndex: -1,
				correctBlockFound: !1
			};
			let r = O(t.presentationTimestamps, n, (e) => e.timestamp);
			return {
				blockIndex: r === -1 ? -1 : t.presentationTimestamps[r].blockIndex,
				correctBlockFound: r !== -1 && n < t.endTimestamp
			};
		}, n, n, (e) => {
			let t = e.frames.length - 1;
			for (; t > 0 && wo(e, t) > n;) t--;
			return t;
		}, t);
	}
	async getNextPacket(e, t) {
		let n = this.packetToClusterLocation.get(e);
		if (n === void 0) throw Error("Packet was not created from this track.");
		let { cluster: r, blockIndex: i, frameIndex: a } = n, o = r.trackData.get(this.internalTrack.id).blocks[i];
		return a + 1 < o.frames.length ? this.fetchPacketInCluster(r, i, () => a + 1, t) : this.doPacketLookup(n.cluster, (e) => {
			if (e === n.cluster) {
				let t = e.trackData.get(this.internalTrack.id);
				if (n.blockIndex + 1 < t.blocks.length) return {
					blockIndex: n.blockIndex + 1,
					correctBlockFound: !0
				};
			} else if (e.trackData.get(this.internalTrack.id)) return {
				blockIndex: 0,
				correctBlockFound: !0
			};
			return {
				blockIndex: -1,
				correctBlockFound: !1
			};
		}, -1e400, 1e400, () => 0, t);
	}
	async getKeyPacket(e, t) {
		let n = this.intoTimescale(e);
		return this.doPacketLookup(null, (e) => {
			let t = e.trackData.get(this.internalTrack.id);
			if (!t) return {
				blockIndex: -1,
				correctBlockFound: !1
			};
			let r = be(t.presentationTimestamps, (e) => t.blocks[e.blockIndex].isKeyFrame && e.timestamp <= n);
			return {
				blockIndex: r === -1 ? -1 : t.presentationTimestamps[r].blockIndex,
				correctBlockFound: r !== -1 && n < t.endTimestamp
			};
		}, n, n, (e) => {
			for (let t = e.frames.length - 1; t > 0; t--) if (e.frames[t].isKeyFrame && wo(e, t) <= n) return t;
			return e.frames.findIndex((e) => e.isKeyFrame);
		}, t, !0);
	}
	async getNextKeyPacket(e, t) {
		let n = this.packetToClusterLocation.get(e);
		if (n === void 0) throw Error("Packet was not created from this track.");
		let { cluster: r, blockIndex: i, frameIndex: a } = n, o = r.trackData.get(this.internalTrack.id).blocks[i].frames.findIndex((e, t) => t > a && e.isKeyFrame);
		return o === -1 ? this.doPacketLookup(n.cluster, (e) => {
			if (e === n.cluster) {
				let t = e.trackData.get(this.internalTrack.id);
				for (let e = n.blockIndex + 1; e < t.blocks.length; e++) if (t.blocks[e].isKeyFrame) return {
					blockIndex: e,
					correctBlockFound: !0
				};
			} else {
				let t = e.trackData.get(this.internalTrack.id);
				if (t && t.hasKeyFrame) {
					let e = t.blocks.findIndex((e) => e.isKeyFrame);
					return D(e !== -1), {
						blockIndex: e,
						correctBlockFound: !0
					};
				}
			}
			return {
				blockIndex: -1,
				correctBlockFound: !1
			};
		}, -1e400, 1e400, (e) => e.frames.findIndex((e) => e.isKeyFrame), t) : this.fetchPacketInCluster(r, i, () => o, t);
	}
	async doPacketLookup(e, t, n, r, i, a, o = !1) {
		let s = await this.performClusterLookup(e, t, n, r, o);
		return s && this.fetchPacketInCluster(s.cluster, s.blockIndex, i, a);
	}
	async fetchPacketInCluster(e, t, n, r) {
		let i = e.trackData.get(this.internalTrack.id), a = i.blocks[t];
		D(a);
		let { demuxer: o, decodingInstructions: s, info: c } = this.internalTrack, l = c?.codec === "prores";
		if (!a.processed && (s.length > 0 || l)) {
			let e = a.frames.map((e) => {
				let t = a.data.subarray(e.offset, e.offset + e.size);
				if (s.length > 0 && (t = o.decodeBlockData(this.internalTrack, t)), l && !(t.length >= 8 && t[4] === 105 && t[5] === 99 && t[6] === 112 && t[7] === 102)) {
					let e = new Uint8Array(t.length + 8);
					C(e).setUint32(0, e.length, !1), e[4] = 105, e[5] = 99, e[6] = 112, e[7] = 102, e.set(t, 8), t = e;
				}
				return t;
			}), t = 0;
			for (let n = 0; n < e.length; n++) a.frames[n].offset = t, a.frames[n].size = e[n].byteLength, t += e[n].byteLength;
			if (e.length === 1) a.data = e[0];
			else {
				a.data = new Uint8Array(t);
				for (let t = 0; t < e.length; t++) a.data.set(e[t], a.frames[t].offset);
			}
		}
		if (a.processed = !0, !i.lastBlockDurationResolved && a.duration === 0 && t === g(i.presentationTimestamps).blockIndex) {
			let t = await this.performClusterLookup(e, (t) => t !== e && t.trackData.has(this.internalTrack.id) ? {
				blockIndex: 0,
				correctBlockFound: !0
			} : {
				blockIndex: -1,
				correctBlockFound: !1
			}, -1e400, 1e400);
			if (t) {
				let e = t.cluster.trackData.get(this.internalTrack.id).startTimestamp;
				e > a.timestamp && (a.duration = e - a.timestamp, i.endTimestamp = e);
			} else if (c?.type === "audio" && c.codec) {
				let e = {
					codec: py(c),
					numberOfChannels: c.numberOfChannels,
					sampleRate: c.sampleRate,
					description: c.codecDescription ?? void 0
				};
				try {
					let t = 0, n = null;
					for (let r of a.frames) {
						let i = a.data.subarray(r.offset, r.offset + r.size);
						t += h1(c.codec, e, i, n), n = i;
					}
					a.duration = Math.round(this.internalTrack.segment.timestampFactor * t), i.endTimestamp = a.timestamp + a.duration;
				} catch {}
			}
			i.lastBlockDurationResolved = !0;
		}
		let u = n(a), d = a.frames[u];
		D(d);
		let f = a.data.subarray(d.offset, d.offset + d.size), p = r.metadataOnly ? ti : f, { codecDelay: m, segment: h } = this.internalTrack, _ = wo(a, u), v = (_ - m) / h.timestampFactor, y = (wo(a, u + 1) - _) / h.timestampFactor, b = {};
		a.mainAdditional && c?.type === "video" && c.alphaMode && (b.alpha = r.metadataOnly ? ti : a.mainAdditional, b.alphaByteLength = a.mainAdditional.byteLength);
		let x = new F(p, d.isKeyFrame ? "key" : "delta", v, y, d.filePos, f.byteLength, b);
		return this.packetToClusterLocation.set(x, {
			cluster: e,
			blockIndex: t,
			frameIndex: u
		}), x;
	}
	async performClusterLookup(e, t, n, r, i = !1) {
		let { demuxer: a, segment: o, cuePoints: s, clusterPositionCache: c } = this.internalTrack, l = null, u = -1;
		if (e) {
			let { blockIndex: n, correctBlockFound: r } = t(e);
			if (r) return {
				cluster: e,
				blockIndex: n
			};
			n !== -1 && (l = e, u = n);
		}
		let d = O(s, n, (e) => e.time), f = O(c, n, (e) => e.startTimestamp), p = 1e400;
		for (;;) {
			for (; d !== -1 && s[d].clusterPosition >= p;) d--;
			for (; f !== -1 && (c[f].elementStartPos >= p || i && !c[f].hasKeyFrame);) f--;
			let n = Math.max(s[d]?.clusterPosition ?? 0, c[f]?.elementStartPos ?? 0) || null, m, h = null;
			e ? n === null || e.elementStartPos >= n ? (m = e.elementEndPos, h = e) : m = n : m = n ?? o.clusterSeekStartPos;
			let g = h ? h.elementStartPos : m;
			for (; (o.elementEndPos === null || m <= o.elementEndPos - 2) && m < p;) {
				if (h) {
					let e = h.trackData.get(this.internalTrack.id);
					if (e && e.startTimestamp > r) break;
					h = null;
				}
				let e = o.clusterSummaries.get(m);
				if (e && !e.trackIds.has(this.internalTrack.id)) {
					m = e.elementEndPos;
					continue;
				}
				let n = a.reader.requestSliceRange(m, 2, 16);
				if (M(n) && (n = await n), !n) break;
				let i = m, s = oo(n);
				if (o.elementEndPos === null && s && Ca.includes(s.id)) {
					o.elementEndPos = i;
					break;
				}
				if (!s || !wa.includes(s.id) && s.id !== I.Void) {
					let e = await fo(a.reader, i + 1, wa, Math.min(o.elementEndPos ?? 1e400, i + bo));
					if (e) {
						m = e;
						continue;
					}
					break;
				}
				let c = s.id, d = s.size, f = n.filePos;
				if (c === I.Cluster) {
					h = await a.readCluster(i, o), d = h.elementEndPos - f;
					let { blockIndex: e, correctBlockFound: n } = t(h);
					if (n) return {
						cluster: h,
						blockIndex: e
					};
					e !== -1 && (l = h, u = e);
				}
				d === void 0 && (D(c !== I.Cluster), d = (await uo(a.reader, f, Ta, o.elementEndPos)).pos - f), m = f + d;
			}
			if (n === null || l && l.elementStartPos >= n) break;
			p = g, e = null;
		}
		return l ? {
			cluster: l,
			blockIndex: u
		} : null;
	}
}, wo = (e, t) => e.timestamp + Math.floor(e.duration * t / e.frames.length), To = class extends Co {
	constructor(e) {
		super(e), this.decoderConfigPromise = null;
	}
	getType() {
		return "video";
	}
	getCodec() {
		return this.internalTrack.info.codec;
	}
	getCodedWidth() {
		return this.internalTrack.info.width;
	}
	getCodedHeight() {
		return this.internalTrack.info.height;
	}
	getSquarePixelWidth() {
		return this.internalTrack.info.squarePixelWidth;
	}
	getSquarePixelHeight() {
		return this.internalTrack.info.squarePixelHeight;
	}
	getTransformationMatrix() {
		let e = this.internalTrack.info;
		return c(m(p(e.horizontalScale, e.verticalScale), d(e.rotation)), e.width, e.height);
	}
	async getColorSpace() {
		let e = await this.getDecoderConfig();
		return e ? {
			primaries: e.colorSpace?.primaries,
			transfer: e.colorSpace?.transfer,
			matrix: e.colorSpace?.matrix,
			fullRange: e.colorSpace?.fullRange
		} : this.internalTrack.info.colorSpace;
	}
	async canBeTransparent() {
		return this.internalTrack.info.alphaMode || this.internalTrack.info.codec === "prores" && (this.internalTrack.info.proresFormat === "ap4h" || this.internalTrack.info.proresFormat === "ap4x");
	}
	async getDecoderConfig() {
		return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
			let e = this.internalTrack.codecPrivate, t = this.internalTrack.info.codec === "av1" && e ? a1(e.subarray(4)) : null, n = null;
			(this.internalTrack.info.codec === "vp9" || this.internalTrack.info.codec === "av1" && !t || this.internalTrack.info.codec === "prores" || this.internalTrack.info.codec === "avc" && !this.internalTrack.info.codecDescription || this.internalTrack.info.codec === "hevc" && !this.internalTrack.info.codecDescription) && (n = await this.getFirstPacket({})), this.internalTrack.info.codec === "av1" && n && (t = a1(n.data));
			let r = {
				width: this.internalTrack.info.width,
				height: this.internalTrack.info.height,
				codec: this.internalTrack.info.codec,
				codecDescription: this.internalTrack.info.codecDescription,
				colorSpace: this.internalTrack.info.colorSpace,
				avcType: 1,
				avcCodecInfo: this.internalTrack.info.codec === "avc" && n ? a_(n.data) : null,
				hevcType: "hev1",
				hevcCodecInfo: this.internalTrack.info.codec === "hevc" && n ? g_(n.data) : null,
				vp9CodecInfo: this.internalTrack.info.codec === "vp9" && n ? n1(n.data) : null,
				av1CodecInfo: t,
				proresCodecInfo: this.internalTrack.info.codec === "prores" && n ? s1(n.data) : null,
				proresFormat: this.internalTrack.info.proresFormat
			};
			if (!ce(this.internalTrack.info.colorSpace)) {
				let e = dy(r);
				this.internalTrack.info.colorSpace.primaries ??= e.primaries, this.internalTrack.info.colorSpace.transfer ??= e.transfer, this.internalTrack.info.colorSpace.matrix ??= e.matrix, this.internalTrack.info.colorSpace.fullRange ??= e.fullRange;
			}
			let i = {
				codec: uy(r),
				codedWidth: this.internalTrack.info.width,
				codedHeight: this.internalTrack.info.height,
				description: this.internalTrack.info.codecDescription ?? void 0,
				colorSpace: this.internalTrack.info.colorSpace
			};
			return (this.internalTrack.info.width !== this.internalTrack.info.squarePixelWidth || this.internalTrack.info.height !== this.internalTrack.info.squarePixelHeight) && (i.displayAspectWidth = this.internalTrack.info.squarePixelWidth, i.displayAspectHeight = this.internalTrack.info.squarePixelHeight), i;
		})() : null;
	}
}, Eo = class extends Co {
	constructor(e) {
		super(e), this.decoderConfigPromise = null;
	}
	getType() {
		return "audio";
	}
	getCodec() {
		return this.internalTrack.info.codec;
	}
	getNumberOfChannels() {
		return this.internalTrack.info.numberOfChannels;
	}
	getSampleRate() {
		return this.internalTrack.info.sampleRate;
	}
	async getDecoderConfig() {
		return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
			if (this.internalTrack.info.codec === "dts" && !this.internalTrack.info.dtsFormat) {
				let e = await this.getFirstPacket({});
				this.internalTrack.info.dtsFormat = e && m0(e.data);
			}
			return {
				codec: py({
					codec: this.internalTrack.info.codec,
					codecDescription: this.internalTrack.info.codecDescription,
					aacCodecInfo: this.internalTrack.info.aacCodecInfo,
					dtsFormat: this.internalTrack.info.dtsFormat
				}),
				numberOfChannels: this.internalTrack.info.numberOfChannels,
				sampleRate: this.internalTrack.info.sampleRate,
				description: this.internalTrack.info.codecDescription ?? void 0
			};
		})() : null;
	}
}, es;
{
	let e = es ||= {};
	e[e.Unsynchronisation = 128] = "Unsynchronisation", e[e.ExtendedHeader = 64] = "ExtendedHeader", e[e.ExperimentalIndicator = 32] = "ExperimentalIndicator", e[e.Footer = 16] = "Footer";
}
var ts;
{
	let e = ts ||= {};
	e[e.ISO_8859_1 = 0] = "ISO_8859_1", e[e.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", e[e.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", e[e.UTF_8 = 3] = "UTF_8";
}
var ns = /* @__PURE__ */ "Blues.Classic rock.Country.Dance.Disco.Funk.Grunge.Hip-hop.Jazz.Metal.New age.Oldies.Other.Pop.Rhythm and blues.Rap.Reggae.Rock.Techno.Industrial.Alternative.Ska.Death metal.Pranks.Soundtrack.Euro-techno.Ambient.Trip-hop.Vocal.Jazz & funk.Fusion.Trance.Classical.Instrumental.Acid.House.Game.Sound clip.Gospel.Noise.Alternative rock.Bass.Soul.Punk.Space.Meditative.Instrumental pop.Instrumental rock.Ethnic.Gothic.Darkwave.Techno-industrial.Electronic.Pop-folk.Eurodance.Dream.Southern rock.Comedy.Cult.Gangsta.Top 40.Christian rap.Pop/funk.Jungle music.Native US.Cabaret.New wave.Psychedelic.Rave.Showtunes.Trailer.Lo-fi.Tribal.Acid punk.Acid jazz.Polka.Retro.Musical.Rock 'n' roll.Hard rock.Folk.Folk rock.National folk.Swing.Fast fusion.Bebop.Latin.Revival.Celtic.Bluegrass.Avantgarde.Gothic rock.Progressive rock.Psychedelic rock.Symphonic rock.Slow rock.Big band.Chorus.Easy listening.Acoustic.Humour.Speech.Chanson.Opera.Chamber music.Sonata.Symphony.Booty bass.Primus.Porn groove.Satire.Slow jam.Club.Tango.Samba.Folklore.Ballad.Power ballad.Rhythmic Soul.Freestyle.Duet.Punk rock.Drum solo.A cappella.Euro-house.Dance hall.Goa music.Drum & bass.Club-house.Hardcore techno.Terror.Indie.Britpop.Negerpunk.Polsk punk.Beat.Christian gangsta rap.Heavy metal.Black metal.Crossover.Contemporary Christian.Christian rock.Merengue.Salsa.Thrash metal.Anime.Jpop.Synthpop.Christmas.Art rock.Baroque.Bhangra.Big beat.Breakbeat.Chillout.Downtempo.Dub.EBM.Eclectic.Electro.Electroclash.Emo.Experimental.Garage.Global.IDM.Illbient.Industro-Goth.Jam Band.Krautrock.Leftfield.Lounge.Math rock.New romantic.Nu-breakz.Post-punk.Post-rock.Psytrance.Shoegaze.Space rock.Trop rock.World music.Neoclassical.Audiobook.Audio theatre.Neue Deutsche Welle.Podcast.Indie rock.G-Funk.Dubstep.Garage rock.Psybient".split("."), rs = (e, t) => {
	let n = e.filePos;
	t.raw ??= {}, t.raw.TAG ??= B(e, 125), e.filePos = n;
	let r = is(e, 30);
	r && (t.title ??= r);
	let i = is(e, 30);
	i && (t.artist ??= i);
	let a = is(e, 30);
	a && (t.album ??= a);
	let o = is(e, 4), s = Number.parseInt(o, 10);
	Number.isInteger(s) && s > 0 && (t.date ??= _n(s));
	let c = B(e, 30), l;
	if (c[28] === 0 && c[29] !== 0) {
		let n = c[29];
		n > 0 && (t.trackNumber ??= n), e.skip(-30), l = is(e, 28), e.skip(2);
	} else e.skip(-30), l = is(e, 30);
	l && (t.comment ??= l);
	let u = V(e);
	u < ns.length && (t.genre ??= ns[u]);
}, is = (e, t) => {
	let n = B(e, t), r = Ct(n.indexOf(0), n.length), i = n.subarray(0, r), a = "";
	for (let e = 0; e < i.length; e++) a += String.fromCharCode(i[e]);
	return a.trimEnd();
}, as = async (e, t) => {
	let n = t;
	for (;;) {
		let t = e.requestSlice(n, 10);
		if (M(t) && (t = await t), !t) return n;
		let r = os(t);
		if (!r) return n;
		n = t.filePos + r.size;
	}
}, os = (e) => {
	let t = e.filePos, n = W(e, 3), r = V(e), i = V(e), a = V(e), o = U(e);
	if (n !== "ID3" || r === 255 || i === 255 || o & 0x80808080) return e.filePos = t, null;
	let s = xr(o);
	return r === 4 && a & es.Footer && (s += 10), {
		majorVersion: r,
		revision: i,
		flags: a,
		size: s
	};
}, ss = (e, t, n) => {
	if (![
		2,
		3,
		4
	].includes(t.majorVersion)) {
		N._warn(`Unsupported ID3v2 major version: ${t.majorVersion}`);
		return;
	}
	if (t.majorVersion === 2 && t.flags & es.ExtendedHeader) {
		N._warn("Skipping compressed ID3v2.2 tag");
		return;
	}
	let r = new cs(t, B(e, t.majorVersion === 4 && t.flags & es.Footer ? t.size - 10 : t.size));
	if (t.flags & es.Unsynchronisation && t.majorVersion <= 3 && r.ununsynchronizeAll(), t.flags & es.ExtendedHeader) {
		if (r.bytes.length < 4) return;
		let e = r.readU32();
		t.majorVersion === 3 ? r.pos += e : r.pos += xr(e) - 4;
	}
	let i = null, a = null;
	for (; r.pos <= r.bytes.length - r.frameHeaderSize();) {
		let e = r.readId3V2Frame();
		if (!e) break;
		let o = Math.min(r.pos + e.size, r.bytes.length), s = o, c = !1, l = !1, u = !1, d = !1, f = !1;
		if (t.majorVersion === 3 ? (c = !!(e.flags & 64), l = !!(e.flags & 128), d = !!(e.flags & 32)) : t.majorVersion === 4 && (d = !!(e.flags & 64), c = !!(e.flags & 4), l = !!(e.flags & 8), u = !!(e.flags & 2) || !!(t.flags & es.Unsynchronisation), f = !!(e.flags & 1)), c) {
			N._warn(`Skipping encrypted ID3v2 frame ${e.id}`), r.pos = o;
			continue;
		}
		if (l) {
			N._warn(`Skipping compressed ID3v2 frame ${e.id}`), r.pos = o;
			continue;
		}
		d && (r.pos += 1), f && (r.pos += 4), u && (s = r.ununsynchronizeRegion(r.pos, s));
		let p = r.pos, m = (t) => {
			if (s - r.pos < t) throw Error(`Invalid ID3v2 ${e.id} frame: too short.`);
		};
		if (n.raw ??= {}, e.id === "TXXX" || e.id === "TXX") {
			let t = n.raw[e.id] ??= {};
			m(1);
			let i = r.readId3V2TextEncoding(), a = r.readId3V2Text(i, s), o = r.readId3V2Text(i, s);
			t[a] ??= o;
		} else if (e.id[0] === "T") n.raw[e.id] ??= r.readId3V2EncodingAndText(s);
		else {
			let t = r.readBytes(s - r.pos), i = n.raw[e.id];
			i instanceof Uint8Array ? n.raw[e.id] = [i, t] : Array.isArray(i) ? i.push(t) : n.raw[e.id] ??= t;
		}
		switch (r.pos = p, e.id) {
			case "TIT2":
			case "TT2":
				n.title ??= r.readId3V2EncodingAndText(s);
				break;
			case "TIT3":
			case "TT3":
				n.description ??= r.readId3V2EncodingAndText(s);
				break;
			case "TPE1":
			case "TP1":
				n.artist ??= r.readId3V2EncodingAndText(s);
				break;
			case "TALB":
			case "TAL":
				n.album ??= r.readId3V2EncodingAndText(s);
				break;
			case "TPE2":
			case "TP2":
				n.albumArtist ??= r.readId3V2EncodingAndText(s);
				break;
			case "TRCK":
			case "TRK":
				{
					let e = r.readId3V2EncodingAndText(s).split("/"), t = Number.parseInt(e[0], 10), i = e[1] && Number.parseInt(e[1], 10);
					Number.isInteger(t) && t > 0 && (n.trackNumber ??= t), i && Number.isInteger(i) && i > 0 && (n.tracksTotal ??= i);
				}
				break;
			case "TPOS":
			case "TPA":
				{
					let e = r.readId3V2EncodingAndText(s).split("/"), t = Number.parseInt(e[0], 10), i = e[1] && Number.parseInt(e[1], 10);
					Number.isInteger(t) && t > 0 && (n.discNumber ??= t), i && Number.isInteger(i) && i > 0 && (n.discsTotal ??= i);
				}
				break;
			case "TCON":
			case "TCO":
				{
					let e = r.readId3V2EncodingAndText(s), t = /^\((\d+)\)/.exec(e);
					if (t) {
						let e = Number.parseInt(t[1]);
						if (ns[e] !== void 0) {
							n.genre ??= ns[e];
							break;
						}
					}
					if (t = /^\d+$/.exec(e)) {
						let e = Number.parseInt(t[0]);
						if (ns[e] !== void 0) {
							n.genre ??= ns[e];
							break;
						}
					}
					n.genre ??= e;
				}
				break;
			case "TDRC":
				{
					let e = yn(r.readId3V2EncodingAndText(s));
					e && (n.date ??= e);
				}
				break;
			case "TYER":
			case "TYE":
				{
					let e = r.readId3V2EncodingAndText(s), t = Number.parseInt(e, 10);
					Number.isInteger(t) && (i ??= t);
				}
				break;
			case "TDAT":
			case "TDA":
				a ??= r.readId3V2EncodingAndText(s);
				break;
			case "TBPM":
			case "TBP":
				{
					let e = r.readId3V2EncodingAndText(s), t = Number.parseInt(e, 10);
					Number.isInteger(t) && t > 0 && (n.beatsPerMinute ??= t);
				}
				break;
			case "USLT":
			case "ULT":
				{
					m(4);
					let e = r.readId3V2TextEncoding();
					r.pos += 3, r.readId3V2Text(e, s), n.lyrics ??= r.readId3V2Text(e, s);
				}
				break;
			case "COMM":
			case "COM":
				{
					m(4);
					let e = r.readId3V2TextEncoding();
					r.pos += 3, r.readId3V2Text(e, s) === "" && (n.comment ??= r.readId3V2Text(e, s));
				}
				break;
			case "APIC":
			case "PIC":
				{
					m(1);
					let e = r.readId3V2TextEncoding(), i;
					if (t.majorVersion === 2) {
						m(3);
						let e = r.readAscii(3);
						i = e === "PNG" ? "image/png" : e === "JPG" ? "image/jpeg" : "image/*";
					} else i = r.readId3V2Text(ts.ISO_8859_1, s);
					m(1);
					let a = r.readU8(), o = r.readId3V2Text(e, s).trimEnd(), c = s - r.pos;
					if (c >= 0) {
						let e = r.readBytes(c);
						n.images ||= [], n.images.push({
							data: e,
							mimeType: i,
							kind: a === 3 ? "coverFront" : a === 4 ? "coverBack" : "unknown",
							description: o
						});
					}
				}
				break;
			default: r.pos += e.size;
		}
		r.pos = o;
	}
	if (i !== null) {
		let e = _n(i), t = /^(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])$/.exec(a ?? "");
		if (t) {
			let n = Number(t[1]), r = _n(i, Number(t[2]) - 1, n);
			r.getUTCDate() === n && (e = r);
		}
		Number.isNaN(e.getTime()) || (n.date ??= e);
	}
}, cs = class {
	constructor(e, t) {
		this.header = e, this.bytes = t, this.pos = 0, this.ownsBytes = !1, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength);
	}
	frameHeaderSize() {
		return this.header.majorVersion === 2 ? 6 : 10;
	}
	ununsynchronizeAll() {
		let e = new Uint8Array(this.bytes.length), t = 0;
		for (let n = 0; n < this.bytes.length; n++) {
			let r = this.bytes[n];
			e[t++] = r, r === 255 && n !== this.bytes.length - 1 && this.bytes[n + 1] === 0 && n++;
		}
		this.bytes = e.subarray(0, t), this.view = C(this.bytes);
	}
	ununsynchronizeRegion(e, t) {
		this.ownsBytes ||= (this.bytes = this.bytes.slice(), this.view = C(this.bytes), !0);
		let n = e;
		for (let r = e; r < t; r++) {
			let e = this.bytes[r];
			this.bytes[n++] = e, e === 255 && r !== t - 1 && this.bytes[r + 1] === 0 && r++;
		}
		return n;
	}
	readBytes(e) {
		let t = this.bytes.subarray(this.pos, this.pos + e);
		return this.pos += e, t;
	}
	readU8() {
		let e = this.view.getUint8(this.pos);
		return this.pos += 1, e;
	}
	readU16() {
		let e = this.view.getUint16(this.pos, !1);
		return this.pos += 2, e;
	}
	readU24() {
		let e = this.view.getUint16(this.pos, !1), t = this.view.getUint8(this.pos + 2);
		return this.pos += 3, e * 256 + t;
	}
	readU32() {
		let e = this.view.getUint32(this.pos, !1);
		return this.pos += 4, e;
	}
	readAscii(e) {
		let t = "";
		for (let n = 0; n < e; n++) t += String.fromCharCode(this.view.getUint8(this.pos + n));
		return this.pos += e, t;
	}
	readId3V2Frame() {
		if (this.header.majorVersion === 2) {
			let e = this.readAscii(3);
			return e === "\0\0\0" ? null : {
				id: e,
				size: this.readU24(),
				flags: 0
			};
		}
		{
			let e = this.readAscii(4);
			if (e === "\0\0\0\0") return null;
			let t = this.readU32(), n = !(t & 0x80808080), r = this.header.majorVersion === 4 && n ? xr(t) : t, i = this.readU16(), a = this.pos, o = (e) => {
				let t = a + e;
				if (t > this.bytes.length) return !1;
				if (t <= this.bytes.length - this.frameHeaderSize()) {
					this.pos = t;
					let e = this.readAscii(4);
					if (e !== "\0\0\0\0" && !/[0-9A-Z]{4}/.test(e)) return !1;
				}
				return !0;
			};
			if (n && !o(r)) {
				let e = this.header.majorVersion === 4 ? t : xr(t);
				o(e) && (r = e);
			}
			return this.pos = a, {
				id: e,
				size: r,
				flags: i
			};
		}
	}
	readId3V2TextEncoding() {
		let e = this.readU8();
		if (e > 3) throw Error(`Unsupported text encoding: ${e}`);
		return e;
	}
	readId3V2Text(e, t) {
		let n = this.pos, r = this.readBytes(t - this.pos);
		switch (e) {
			case ts.ISO_8859_1: {
				let e = "";
				for (let t = 0; t < r.length; t++) {
					let i = r[t];
					if (i === 0) {
						this.pos = n + t + 1;
						break;
					}
					e += String.fromCharCode(i);
				}
				return e;
			}
			case ts.UTF_16_WITH_BOM:
				if (r[0] === 255 && r[1] === 254) {
					let e = new T("utf-16le"), t = Ct(r.findIndex((e, t) => e === 0 && r[t + 1] === 0 && t % 2 == 0), r.length);
					return this.pos = n + Math.min(t + 2, r.length), e.decode(r.subarray(2, t));
				}
				if (r[0] === 254 && r[1] === 255) {
					let e = new T("utf-16be"), t = Ct(r.findIndex((e, t) => e === 0 && r[t + 1] === 0 && t % 2 == 0), r.length);
					return this.pos = n + Math.min(t + 2, r.length), e.decode(r.subarray(2, t));
				}
				if (r[0] === 0 && r[1] === 0) return this.pos = n + 2, "";
				{
					let e = Ct(r.findIndex((e) => e === 0), r.length);
					return this.pos = n + Math.min(e + 1, r.length), E.decode(r.subarray(0, e));
				}
			case ts.UTF_16_BE_NO_BOM: {
				let e = new T("utf-16be"), t = Ct(r.findIndex((e, t) => e === 0 && r[t + 1] === 0 && t % 2 == 0), r.length);
				return this.pos = n + Math.min(t + 2, r.length), e.decode(r.subarray(0, t));
			}
			case ts.UTF_8: {
				let e = Ct(r.findIndex((e) => e === 0), r.length);
				return this.pos = n + Math.min(e + 1, r.length), E.decode(r.subarray(0, e));
			}
		}
	}
	readId3V2EncodingAndText(e) {
		if (this.pos >= e) return "";
		let t = this.readId3V2TextEncoding();
		return this.readId3V2Text(t, e);
	}
}, ls = async (e, t, n, r) => {
	let i = t;
	for (;;) {
		let a = await us(e, i, t + n, r);
		if (!a) return null;
		let { header: o } = a, s = yr(o.mpegVersionId, o.channel), c = e.requestSlice(a.startPos + s, 4);
		if (M(c) && (c = await c), c) {
			let e = U(c);
			if (e === 0x58696e67 || e === 0x496e666f) return a;
		}
		let l = a.startPos + o.totalSize;
		if (l === e.fileSize) return a;
		if (l + 128 === e.fileSize) {
			let t = e.requestSlice(l, 3);
			if (M(t) && (t = await t), t && W(t, 3) === "TAG") return a;
		}
		let u = await us(e, l, l + 4);
		if (u && u.header.channel === o.channel && u.header.sampleRate === o.sampleRate) return a;
		i = a.startPos + 1;
	}
}, us = async (e, t, n, r = null) => {
	let i = 2 ** 16, a = t;
	for (; n === null || a < n;) {
		let t = n === null ? i : Math.min(i, n - a), o = e.requestSliceRange(a, 4, t);
		if (M(o) && (o = await o), !o || o.length < 4) break;
		for (; o.remainingLength >= 4;) {
			let t = o.filePos, n = br(U(o), e.fileSize === null ? null : e.fileSize - a);
			if (n.header && (!r || n.header.sampleRate === r.sampleRate && n.header.mpegVersionId === r.mpegVersionId && n.header.layer === r.layer && Cr(n.header.channel) === Cr(r.channel))) return {
				header: n.header,
				startPos: a
			};
			o.filePos = t + n.bytesAdvanced, a = o.filePos;
		}
	}
	return null;
}, ds = 32, fs = class extends ei {
	constructor(e) {
		super(e), this.metadataPromise = null, this.firstFrameHeader = null, this.firstFrameHeaderPos = null, this.xingFrameHeader = null, this.xingFrameHeaderPos = null, this.loadedSamples = [], this.metadataTags = null, this.xingData = null, this.trackBackings = [], this.readingMutex = new de(), this.lastSampleLoaded = !1, this.lastLoadedPos = 0, this.nextTimestampInSamples = 0, this.primingDelay = 0, this.reader = e._reader;
	}
	async readMetadata() {
		return this.metadataPromise ??= (async () => {
			for (; !this.firstFrameHeader && !this.lastSampleLoaded;) await this.advanceReader();
			if (!this.firstFrameHeader && this.xingFrameHeader && (this.firstFrameHeader = this.xingFrameHeader, this.firstFrameHeaderPos = this.xingFrameHeaderPos), !this.firstFrameHeader) throw Error("No valid MP3 frame found.");
			this.trackBackings = [new ps(this)];
		})();
	}
	async advanceReader() {
		let e;
		if (this.lastLoadedPos === 0) {
			let t = await as(this.reader, 0);
			e = await ls(this.reader, t, 4096, null);
		} else if (!(e = await us(this.reader, this.lastLoadedPos, this.lastLoadedPos + 2, this.firstFrameHeader))) {
			if (this.firstFrameHeader) {
				let e = this.reader.requestSlice(this.lastLoadedPos, 5);
				if (M(e) && (e = await e), e) for (let t = 0; t < 2; t++) {
					e.filePos = this.lastLoadedPos + t;
					let { header: n } = br(U(e), null);
					if (n && n.sampleRate !== this.firstFrameHeader.sampleRate) {
						N._warn(`The sample rate changes mid-stream (from ${this.firstFrameHeader.sampleRate} Hz to ${n.sampleRate} Hz), which isn't properly supported or handled by Mediabunny.`), this.lastSampleLoaded = !0;
						return;
					}
				}
			}
			let t = await as(this.reader, this.lastLoadedPos + 1);
			e = await ls(this.reader, t, 2 ** 16, this.firstFrameHeader);
		}
		if (!e) {
			this.lastSampleLoaded = !0;
			return;
		}
		let t = e.header;
		this.lastLoadedPos = e.startPos + t.totalSize - 1;
		let n = yr(t.mpegVersionId, t.channel), r = this.reader.requestSlice(e.startPos + n, 4);
		if (M(r) && (r = await r), r) {
			let i = U(r);
			if (i === 0x58696e67 || i === 0x496e666f) {
				if (this.xingFrameHeader || (this.xingFrameHeader = t, this.xingFrameHeaderPos = e.startPos), !this.xingData) {
					let r = this.reader.requestSlice(e.startPos + n + 4, 8);
					if (M(r) && (r = await r), r) {
						let a = C(B(r, 8)), o = a.getUint32(0, !1);
						this.xingData = {
							isVbr: i === vr,
							frameCount: o & Sr.FrameCount ? a.getUint32(4, !1) : null
						};
						let s = e.startPos + n + 8 + (o & Sr.FrameCount ? 4 : 0) + (o & Sr.FileSize ? 4 : 0) + (o & Sr.Toc ? 100 : 0) + (o & Sr.Quality ? 4 : 0);
						if (!this.firstFrameHeader && s + 24 <= e.startPos + t.totalSize) {
							let e = this.reader.requestSlice(s, 24);
							if (M(e) && (e = await e), e) {
								let t = B(e, 24), n = String.fromCharCode(...t.subarray(0, 4));
								(n === "LAME" || n === "Lavf" || n === "Lavc") && (this.primingDelay = (t[21] << 4 | t[22] >> 4) + 529, this.nextTimestampInSamples = -this.primingDelay);
							}
						}
					}
				}
				return;
			}
		}
		let i = t.layer === 1 ? this.reader.requestSlice(e.startPos + 4 + 32, 18) : null;
		if (M(i) && (i = await i), i) {
			let n = U(i), r = H(i);
			if (n === 0x56425249 && r === 1) {
				if (this.xingFrameHeader || (this.xingFrameHeader = t, this.xingFrameHeaderPos = e.startPos), !this.xingData) {
					i.skip(8);
					let e = U(i);
					this.xingData = {
						isVbr: !0,
						frameCount: e
					};
				}
				return;
			}
		}
		this.firstFrameHeader || (this.firstFrameHeader = t, this.firstFrameHeaderPos = e.startPos);
		let a = t.audioSamplesInFrame / this.firstFrameHeader.sampleRate, o = {
			timestamp: this.nextTimestampInSamples / this.firstFrameHeader.sampleRate,
			duration: a,
			dataStart: e.startPos,
			dataSize: t.totalSize
		};
		this.loadedSamples.push(o), this.nextTimestampInSamples += t.audioSamplesInFrame;
	}
	async getMimeType() {
		return "audio/mpeg";
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.trackBackings;
	}
	async getMetadataTags() {
		let e = await this.readingMutex.acquire();
		try {
			if (await this.readMetadata(), this.metadataTags) return this.metadataTags;
			this.metadataTags = {};
			let e = 0, t = !1;
			for (;;) {
				let n = this.reader.requestSlice(e, 10);
				if (M(n) && (n = await n), !n) break;
				let r = os(n);
				if (!r) break;
				t = !0;
				let i = this.reader.requestSlice(n.filePos, r.size);
				if (M(i) && (i = await i), !i) break;
				ss(i, r, this.metadataTags), e = n.filePos + r.size;
			}
			if (!t && this.reader.fileSize !== null && this.reader.fileSize >= 128) {
				let e = this.reader.requestSlice(this.reader.fileSize - 128, 128);
				M(e) && (e = await e), D(e), W(e, 3) === "TAG" && rs(e, this.metadataTags);
			}
			return this.metadataTags;
		} finally {
			e();
		}
	}
}, ps = class {
	constructor(e) {
		this.demuxer = e;
	}
	getType() {
		return "audio";
	}
	getNumber() {
		return 1;
	}
	getTimeResolution() {
		return D(this.demuxer.firstFrameHeader), this.demuxer.firstFrameHeader.sampleRate;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		let e = this.demuxer;
		if (D(e.firstFrameHeader !== null), D(e.firstFrameHeaderPos !== null), e.xingData && e.xingData.frameCount !== null) return (e.xingData.frameCount * e.firstFrameHeader.audioSamplesInFrame - e.primingDelay) / e.firstFrameHeader.sampleRate;
		if (!e.xingData?.isVbr && e.reader.fileSize !== null) {
			let t = e.reader.fileSize;
			if (t - e.firstFrameHeaderPos >= 128) {
				let n = e.reader.requestSlice(t - 128, 3);
				M(n) && (n = await n), D(n), W(n, 3) === "TAG" && (t -= 128);
			}
			if (t - e.firstFrameHeaderPos >= ds) {
				let n = e.reader.requestSlice(t - ds, ds);
				if (M(n) && (n = await n), D(n), W(n, 8) === "APETAGEX") {
					n.skip(4);
					let r = lg(n);
					n.skip(4);
					let i = !!(lg(n) & 1 << 31);
					if ((t -= r + (i ? ds : 0)) < e.firstFrameHeaderPos) throw Error("Invalid APE tag size.");
				}
			}
			let n = ((e, t, n, r) => t === 0 ? 0 : t === 1 ? 144 * n / (r << e) : t === 2 ? 144 * n / r : 12 * n / r * 4)(e.firstFrameHeader.lowSamplingFrequency, e.firstFrameHeader.layer, e.firstFrameHeader.bitrate, e.firstFrameHeader.sampleRate), r = (t - e.firstFrameHeaderPos) / n;
			return (Math.round(r) * e.firstFrameHeader.audioSamplesInFrame - e.primingDelay) / e.firstFrameHeader.sampleRate;
		}
		return null;
	}
	async getLiveRefreshInterval() {
		return null;
	}
	getName() {
		return null;
	}
	getLanguageCode() {
		return "und";
	}
	getCodec() {
		return "mp3";
	}
	getInternalCodecId() {
		return null;
	}
	getNumberOfChannels() {
		return D(this.demuxer.firstFrameHeader), Cr(this.demuxer.firstFrameHeader.channel);
	}
	getSampleRate() {
		return D(this.demuxer.firstFrameHeader), this.demuxer.firstFrameHeader.sampleRate;
	}
	getDisposition() {
		return { ...wn };
	}
	async getDecoderConfig() {
		return D(this.demuxer.firstFrameHeader), {
			codec: "mp3",
			numberOfChannels: Cr(this.demuxer.firstFrameHeader.channel),
			sampleRate: this.demuxer.firstFrameHeader.sampleRate
		};
	}
	async getPacketAtIndex(e, t) {
		if (e === -1) return null;
		let n = this.demuxer.loadedSamples[e];
		if (!n) return null;
		let r = this.demuxer.reader.fileSize, i;
		if (r !== null && n.dataStart + n.dataSize > r) return null;
		if (t.metadataOnly) i = ti;
		else {
			let e = this.demuxer.reader.requestSlice(n.dataStart, n.dataSize);
			if (M(e) && (e = await e), !e) return null;
			i = B(e, n.dataSize);
		}
		return new F(i, "key", n.timestamp, n.duration, e, n.dataSize);
	}
	getFirstPacket(e) {
		return this.getPacketAtIndex(0, e);
	}
	async getNextPacket(e, t) {
		let n = await this.demuxer.readingMutex.acquire();
		try {
			let n = ge(this.demuxer.loadedSamples, e.timestamp, (e) => e.timestamp);
			if (n === -1) throw Error("Packet was not created from this track.");
			let r = n + 1;
			for (; r >= this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
			return this.getPacketAtIndex(r, t);
		} finally {
			n();
		}
	}
	async getPacket(e, t) {
		let n = await this.demuxer.readingMutex.acquire();
		try {
			let n = this.getSampleRate(), r = et(e * n) / n;
			for (;;) {
				let e = O(this.demuxer.loadedSamples, r, (e) => e.timestamp);
				if (e === -1 && this.demuxer.loadedSamples.length > 0) return null;
				if (this.demuxer.lastSampleLoaded || e >= 0 && e + 1 < this.demuxer.loadedSamples.length) return this.getPacketAtIndex(e, t);
				await this.demuxer.advanceReader();
			}
		} finally {
			n();
		}
	}
	getKeyPacket(e, t) {
		return this.getPacket(e, t);
	}
	getNextKeyPacket(e, t) {
		return this.getNextPacket(e, t);
	}
}, ms = /* @__PURE__ */ new Uint32Array(256);
for (let e = 0; e < 256; e++) {
	let t = e << 24;
	for (let e = 0; e < 8; e++) t = t & 0x80000000 ? t << 1 ^ 79764919 : t << 1;
	ms[e] = t >>> 0 | 0;
}
var hs = (e, t, n) => {
	let r = 0, i = null;
	if (e.length > 0) {
		if (t.codec === "vorbis") {
			D(t.vorbisInfo);
			let a = (1 << at(t.vorbisInfo.modeBlockflags.length - 1)) - 1 << 1, o = (e[0] & a) >> 1;
			if (o >= t.vorbisInfo.modeBlockflags.length) throw Error("Invalid mode number.");
			let s = n ?? t.vorbisInfo.blocksizes[0], c = t.vorbisInfo.modeBlockflags[o];
			if (i = t.vorbisInfo.blocksizes[c], c === 1) {
				let n = (a | 1) + 1, r = e[0] & n ? 1 : 0;
				s = t.vorbisInfo.blocksizes[r];
			}
			r = s + i >> 2;
		} else t.codec === "opus" && (r = u1(e).durationInSamples);
	}
	return {
		durationInSamples: r,
		vorbisBlockSize: i
	};
}, gs = (e) => {
	let t = "audio/ogg";
	if (e.codecStrings.length > 0) {
		let n = [...new Set(e.codecStrings)];
		t += `; codecs="${n.join(", ")}"`;
	}
	return t;
}, _s = 65307, vs = (e) => {
	let t = e.filePos;
	if (lg(e) !== 0x5367674f) return null;
	e.skip(1);
	let n = V(e), r = hg(e), i = lg(e), a = lg(e), o = lg(e), s = V(e);
	if (s === 0 || e.remainingLength < s) return null;
	let c = new Uint8Array(s);
	for (let t = 0; t < s; t++) c[t] = V(e);
	let l = 27 + s, u = c.reduce((e, t) => e + t, 0);
	return {
		headerStartPos: t,
		totalSize: l + u,
		dataStartPos: t + l,
		dataSize: u,
		headerType: n,
		granulePosition: r,
		serialNumber: i,
		sequenceNumber: a,
		checksum: o,
		lacingValues: c
	};
}, ys = (e, t, n) => {
	for (; e.filePos < t - 3;) {
		let t = lg(e), r = t & 255, i = t >>> 8 & 255, a = t >>> 16 & 255, o = t >>> 24 & 255;
		if (r === 79 || i === 79 || a === 79 || o === 79) {
			if (e.skip(-4), t === 0x5367674f) {
				if (n === void 0 || e.filePos + 18 > e.end) return !0;
				e.skip(14);
				let t = lg(e);
				if (e.skip(-18), t === n) return !0;
			}
			e.skip(1);
		}
	}
	return !1;
}, bs = 64, xs = 30, Ss = 19, Cs = class extends ei {
	constructor(e) {
		super(e), this.metadataPromise = null, this.bitstreams = [], this.trackBackings = [], this.metadataTags = {}, this.reader = e._reader;
	}
	async readMetadata() {
		return this.metadataPromise ??= (async () => {
			let e = 0;
			for (;;) {
				let t = this.reader.requestSliceRange(e, 27, 282);
				if (M(t) && (t = await t), !t) break;
				let n = vs(t);
				if (!n || !(n.headerType & 2)) break;
				if (this.bitstreams.length === bs) throw Error(`Too many (> ${bs}) logical bitstreams.`);
				this.bitstreams.push({
					serialNumber: n.serialNumber,
					bosPage: n,
					description: null,
					numberOfChannels: -1,
					sampleRate: -1,
					codecInfo: {
						codec: null,
						vorbisInfo: null,
						opusInfo: null
					},
					lastMetadataPacket: null
				}), e = n.headerStartPos + n.totalSize;
			}
			for (let e of this.bitstreams) {
				let t = await this.readPacket(e.bosPage, 0);
				t && (t.data.byteLength >= xs && t.data[0] === 1 && t.data[1] === 118 && t.data[2] === 111 && t.data[3] === 114 && t.data[4] === 98 && t.data[5] === 105 && t.data[6] === 115 ? await this.readVorbisMetadata(t, e) : t.data.byteLength >= Ss && t.data[0] === 79 && t.data[1] === 112 && t.data[2] === 117 && t.data[3] === 115 && t.data[4] === 72 && t.data[5] === 101 && t.data[6] === 97 && t.data[7] === 100 && await this.readOpusMetadata(t, e), e.codecInfo.codec !== null && this.trackBackings.push(new ws(e, this)));
			}
		})();
	}
	async readVorbisMetadata(e, t) {
		let n = await this.findNextPacketStart(e);
		if (!n) return;
		let r = await this.readPacket(n.startPage, n.startSegmentIndex);
		if (!r || !(n = await this.findNextPacketStart(r))) return;
		let i = await this.readPacket(n.startPage, n.startSegmentIndex);
		if (!i || r.data[0] !== 3 || i.data[0] !== 5) return;
		let a = C(e.data), o = a.getUint8(11), s = a.getUint32(12, !0);
		if (o === 0 || s === 0) throw Error("Invalid Vorbis identification header: channel count and sample rate must not be 0.");
		let c = [], l = (e) => {
			for (; c.push(Math.min(255, e)), !(e < 255);) e -= 255;
		};
		l(e.data.length), l(r.data.length);
		let u = new Uint8Array(1 + c.length + e.data.length + r.data.length + i.data.length);
		u[0] = 2, u.set(c, 1), u.set(e.data, 1 + c.length), u.set(r.data, 1 + c.length + e.data.length), u.set(i.data, 1 + c.length + e.data.length + r.data.length), t.codecInfo.codec = "vorbis", t.description = u, t.lastMetadataPacket = i, t.numberOfChannels = o, t.sampleRate = s;
		let d = a.getUint8(28);
		t.codecInfo.vorbisInfo = {
			blocksizes: [1 << (d & 15), 1 << (d >> 4)],
			modeBlockflags: d1(i.data).modeBlockflags
		}, _1(r.data.subarray(7), this.metadataTags);
	}
	async readOpusMetadata(e, t) {
		let n = await this.findNextPacketStart(e);
		if (!n) return;
		let r = await this.readPacket(n.startPage, n.startSegmentIndex);
		if (!r) return;
		t.codecInfo.codec = "opus", t.description = e.data, t.lastMetadataPacket = r;
		let i = c1(e.data);
		t.numberOfChannels = i.outputChannelCount, t.sampleRate = _y, t.codecInfo.opusInfo = { preSkip: i.preSkip }, _1(r.data.subarray(8), this.metadataTags);
	}
	async readPacket(e, t) {
		D(t < e.lacingValues.length);
		let n = 0;
		for (let r = 0; r < t; r++) n += e.lacingValues[r];
		let r = e, i = n, a = t, o = [];
		e: for (;;) {
			let t = this.reader.requestSlice(r.dataStartPos, r.dataSize);
			if (M(t) && (t = await t), !t) return null;
			let s = B(t, r.dataSize);
			for (;;) {
				if (a === r.lacingValues.length) {
					o.push(s.subarray(n, i));
					break;
				}
				let e = r.lacingValues[a];
				if (i += e, e < 255) {
					o.push(s.subarray(n, i));
					break e;
				}
				a++;
			}
			let c = r.headerStartPos + r.totalSize;
			for (;;) {
				let t = this.reader.requestSliceRange(c, 27, 282);
				if (M(t) && (t = await t), !t) return null;
				let n = vs(t);
				if (!n) return null;
				if ((r = n).serialNumber === e.serialNumber) break;
				c = r.headerStartPos + r.totalSize;
			}
			a = i = n = 0;
		}
		let s = o.reduce((e, t) => e + t.length, 0);
		if (s === 0) throw Error("Invalid Ogg stream: empty packets are only allowed at the very end of a stream.");
		let c = new Uint8Array(s), l = 0;
		for (let e = 0; e < o.length; e++) {
			let t = o[e];
			c.set(t, l), l += t.length;
		}
		return {
			data: c,
			endPage: r,
			endSegmentIndex: a
		};
	}
	async findNextPacketStart(e) {
		let t = e.endPage, n = e.endSegmentIndex + 1;
		if (n === t.lacingValues.length) {
			if (t.headerType & 4) return null;
			let e = t.headerStartPos + t.totalSize;
			for (;;) {
				let r = this.reader.requestSliceRange(e, 27, 282);
				if (M(r) && (r = await r), !r) return null;
				let i = vs(r);
				if (!i) return null;
				if (i.serialNumber === t.serialNumber) {
					t = i, n = 0;
					break;
				}
				e = i.headerStartPos + i.totalSize;
			}
		}
		return t.headerType & 4 && n === t.lacingValues.length - 1 && t.lacingValues[n] === 0 ? null : {
			startPage: t,
			startSegmentIndex: n
		};
	}
	async getMimeType() {
		return await this.readMetadata(), gs({ codecStrings: (await Promise.all(this.trackBackings.map((e) => e.getDecoderConfig().then((e) => e?.codec ?? null)))).filter(Boolean) });
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.trackBackings;
	}
	async getMetadataTags() {
		return await this.readMetadata(), this.metadataTags;
	}
}, ws = class {
	constructor(e, t) {
		this.bitstream = e, this.demuxer = t, this.encodedPacketToMetadata = /* @__PURE__ */ new WeakMap(), this.sequentialScanCache = [], this.sequentialScanMutex = new de(), this.firstTimestampInSamplesPromise = null;
		let n = e.codecInfo.codec;
		D(n), n === "vorbis" ? this.internalSampleRate = e.sampleRate : n === "opus" ? this.internalSampleRate = _y : (A(n), D(!1));
	}
	getType() {
		return "audio";
	}
	getNumber() {
		let e = this.demuxer.trackBackings.findIndex((e) => e.bitstream === this.bitstream);
		return D(e !== -1), e + 1;
	}
	getNumberOfChannels() {
		return this.bitstream.numberOfChannels;
	}
	getSampleRate() {
		return this.bitstream.sampleRate;
	}
	getTimeResolution() {
		return this.bitstream.sampleRate;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		return null;
	}
	async getLiveRefreshInterval() {
		return null;
	}
	getCodec() {
		return this.bitstream.codecInfo.codec;
	}
	getInternalCodecId() {
		return null;
	}
	async getDecoderConfig() {
		return D(this.bitstream.codecInfo.codec), {
			codec: this.bitstream.codecInfo.codec,
			numberOfChannels: this.bitstream.numberOfChannels,
			sampleRate: this.bitstream.sampleRate,
			description: this.bitstream.description ?? void 0
		};
	}
	getName() {
		return null;
	}
	getLanguageCode() {
		return "und";
	}
	getDisposition() {
		return {
			...wn,
			primary: !1
		};
	}
	granulePositionToTimestampInSamples(e) {
		let t = this.bitstream.codecInfo.codec;
		if (D(t), t === "vorbis") return e;
		if (t === "opus") return D(this.bitstream.codecInfo.opusInfo), e - this.bitstream.codecInfo.opusInfo.preSkip;
		A(t), D(!1);
	}
	createEncodedPacketFromOggPacket(e, t, n) {
		if (!e) return null;
		let { durationInSamples: r, vorbisBlockSize: i } = hs(e.data, this.bitstream.codecInfo, t.vorbisLastBlocksize), a = new F(n.metadataOnly ? ti : e.data, "key", t.timestampInSamples / this.internalSampleRate, r / this.internalSampleRate, e.endPage.headerStartPos + e.endSegmentIndex, e.data.byteLength);
		return this.encodedPacketToMetadata.set(a, {
			packet: e,
			timestampInSamples: t.timestampInSamples,
			durationInSamples: r,
			vorbisLastBlockSize: t.vorbisLastBlocksize,
			vorbisBlockSize: i
		}), a;
	}
	getFirstTimestampInSamples() {
		return this.firstTimestampInSamplesPromise ??= (async () => {
			let e = this.granulePositionToTimestampInSamples(0);
			D(this.bitstream.lastMetadataPacket);
			let t = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
			if (!t) return e;
			let n = null, r = 0, i = null, a = null;
			for (; t;) {
				let e = await this.demuxer.readPacket(t.startPage, t.startSegmentIndex);
				if (!e || (n ??= e.endPage, e.endPage.headerStartPos !== n.headerStartPos)) break;
				let { durationInSamples: o, vorbisBlockSize: s } = hs(e.data, this.bitstream.codecInfo, a);
				r += o, i ??= o, a = s, t = await this.demuxer.findNextPacketStart(e);
			}
			if (!n) return e;
			D(i !== null);
			let o = n.granulePosition - r;
			if (n.granulePosition !== -1 && !(n.headerType & 4)) return e + o;
			let s = this.bitstream.codecInfo.codec, c;
			return D(s), s === "vorbis" ? c = -i : s === "opus" ? c = 0 : (A(s), D(!1)), e + Math.max(o, c);
		})();
	}
	async getFirstPacket(e) {
		D(this.bitstream.lastMetadataPacket);
		let t = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
		if (!t) return null;
		let n = await this.getFirstTimestampInSamples(), r = await this.demuxer.readPacket(t.startPage, t.startSegmentIndex);
		return this.createEncodedPacketFromOggPacket(r, {
			timestampInSamples: n,
			vorbisLastBlocksize: null
		}, e);
	}
	async getNextPacket(e, t) {
		let n = this.encodedPacketToMetadata.get(e);
		if (!n) throw Error("Packet was not created from this track.");
		let r = await this.demuxer.findNextPacketStart(n.packet);
		if (!r) return null;
		let i = n.timestampInSamples + n.durationInSamples, a = await this.demuxer.readPacket(r.startPage, r.startSegmentIndex);
		return this.createEncodedPacketFromOggPacket(a, {
			timestampInSamples: i,
			vorbisLastBlocksize: n.vorbisBlockSize
		}, t);
	}
	async getPacket(e, t) {
		if (this.demuxer.reader.fileSize === null) return this.getPacketSequential(e, t);
		let n = et(e * this.internalSampleRate), r = await this.getFirstTimestampInSamples();
		if (n === r) return this.getFirstPacket(t);
		if (n < r) return null;
		D(this.bitstream.lastMetadataPacket);
		let i = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
		if (!i) return null;
		let a = i.startPage, o = this.demuxer.reader.fileSize, s = [a];
		e: for (; a.headerStartPos + a.totalSize < o;) {
			let e = a.headerStartPos, t = Math.floor((e + o) / 2), r = t;
			for (;;) {
				let e = Math.min(r + _s, o - 27), i = this.demuxer.reader.requestSlice(r, Math.max(e - r, 0));
				if (M(i) && (i = await i), !i || !ys(i, e, this.bitstream.serialNumber)) {
					if (o <= t + 27) break e;
					o = t + 27;
					continue e;
				}
				let c = i.filePos, l = this.demuxer.reader.requestSliceRange(c, 27, 282);
				M(l) && (l = await l);
				let u = l && vs(l);
				if (!u || u.serialNumber !== this.bitstream.serialNumber) r = c + 4;
				else if (u.granulePosition === -1) r = u.headerStartPos + u.totalSize;
				else {
					this.granulePositionToTimestampInSamples(u.granulePosition) > n || u.headerStartPos + u.totalSize > this.demuxer.reader.fileSize ? o = u.headerStartPos : (a = u, s.push(u));
					continue e;
				}
			}
		}
		let c = i.startPage;
		for (let e of s) {
			if (e.granulePosition === a.granulePosition) break;
			(!c || e.headerStartPos > c.headerStartPos) && (c = e);
		}
		let l = c, u = [l];
		for (; l.serialNumber !== this.bitstream.serialNumber || l.granulePosition !== a.granulePosition;) {
			let e = l.headerStartPos + l.totalSize, t = this.demuxer.reader.requestSliceRange(e, 27, 282);
			M(t) && (t = await t);
			let n = t && vs(t);
			if (!n) {
				l = a, u.push(a);
				break;
			}
			(l = n).serialNumber === this.bitstream.serialNumber && u.push(l);
		}
		let d = null, f, p, m = l, h = 0;
		if (l.headerStartPos === i.startPage.headerStartPos) f = r, p = !0, d = 0;
		else {
			D(l.granulePosition !== -1), f = 0, p = !1;
			for (let e = l.lacingValues.length - 1; e >= 0; e--) if (l.lacingValues[e] < 255) {
				d = e + 1;
				break;
			}
			if (d === null) throw Error("Invalid page with granule position: no packets end on this page.");
			h = d - 1;
			let e = {
				data: ti,
				endPage: m,
				endSegmentIndex: h
			}, t = await this.demuxer.findNextPacketStart(e);
			if (t) {
				let e = Es(u, l, d);
				D(e);
				let n = Ts(u, e.page, e.segmentIndex);
				n ? (l = n.page, d = n.segmentIndex) : (l = t.startPage, d = t.startSegmentIndex, f = this.granulePositionToTimestampInSamples(m.granulePosition), p = !0);
			} else for (;;) {
				let e = Es(u, l, d);
				if (!e) break;
				let t = Ts(u, e.page, e.segmentIndex);
				if (!t) break;
				if (l = t.page, d = t.segmentIndex, e.page.headerStartPos !== m.headerStartPos) {
					m = e.page, h = e.segmentIndex;
					break;
				}
			}
		}
		let g = null, _ = null;
		for (; l !== null;) {
			D(d !== null);
			let e = await this.demuxer.readPacket(l, d);
			if (!e) break;
			if (!(l.headerStartPos === i.startPage.headerStartPos && d < i.startSegmentIndex)) {
				let r = this.createEncodedPacketFromOggPacket(e, {
					timestampInSamples: f,
					vorbisLastBlocksize: _?.vorbisBlockSize ?? null
				}, t);
				D(r);
				let i = this.encodedPacketToMetadata.get(r);
				if (D(i), !p && e.endPage.headerStartPos === m.headerStartPos && e.endSegmentIndex === h ? (f = this.granulePositionToTimestampInSamples(m.granulePosition), p = !0, r = this.createEncodedPacketFromOggPacket(e, {
					timestampInSamples: f - i.durationInSamples,
					vorbisLastBlocksize: _?.vorbisBlockSize ?? null
				}, t), D(r), i = this.encodedPacketToMetadata.get(r), D(i)) : f += i.durationInSamples, g = r, _ = i, p && (f > n || i.timestampInSamples === n)) break;
			}
			let r = await this.demuxer.findNextPacketStart(e);
			if (!r) break;
			l = r.startPage, d = r.startSegmentIndex;
		}
		return g;
	}
	async getPacketSequential(e, t) {
		let n = await this.sequentialScanMutex.acquire();
		try {
			let n = et(e * this.internalSampleRate);
			e = n / this.internalSampleRate;
			let r = O(this.sequentialScanCache, n, (e) => e.timestampInSamples), i;
			if (r !== -1) {
				let e = this.sequentialScanCache[r];
				i = this.createEncodedPacketFromOggPacket(e.packet, {
					timestampInSamples: e.timestampInSamples,
					vorbisLastBlocksize: e.vorbisLastBlockSize
				}, t);
			} else if ((i = await this.getFirstPacket(t)) && i.timestamp > e) return null;
			let a = 0;
			for (; i && i.timestamp < e;) {
				let n = await this.getNextPacket(i, t);
				if (!n || n.timestamp > e) break;
				if (i = n, ++a === 100) {
					a = 0;
					let e = this.encodedPacketToMetadata.get(i);
					D(e), this.sequentialScanCache.length > 0 && D(g(this.sequentialScanCache).timestampInSamples <= e.timestampInSamples), this.sequentialScanCache.push(e);
				}
			}
			return i;
		} finally {
			n();
		}
	}
	getKeyPacket(e, t) {
		return this.getPacket(e, t);
	}
	getNextKeyPacket(e, t) {
		return this.getNextPacket(e, t);
	}
}, Ts = (e, t, n) => {
	let r = t, i = n;
	e: for (;;) {
		for (i--; i >= 0; i--) if (r.lacingValues[i] < 255) {
			i++;
			break e;
		}
		if (D(i === -1), !(r.headerType & 1)) {
			i = 0;
			break;
		}
		let t = ye(e, (e) => e.headerStartPos < r.headerStartPos);
		if (!t) return null;
		r = t, i = r.lacingValues.length;
	}
	if (D(i !== -1), i === r.lacingValues.length) {
		let t = e[e.indexOf(r) + 1];
		D(t), r = t, i = 0;
	}
	return {
		page: r,
		segmentIndex: i
	};
}, Es = (e, t, n) => {
	if (n > 0) return {
		page: t,
		segmentIndex: n - 1
	};
	let r = ye(e, (e) => e.headerStartPos < t.headerStartPos);
	return r ? {
		page: r,
		segmentIndex: r.lacingValues.length - 1
	} : null;
}, ec;
{
	let e = ec ||= {};
	e[e.PCM = 1] = "PCM", e[e.IEEE_FLOAT = 3] = "IEEE_FLOAT", e[e.ALAW = 6] = "ALAW", e[e.MULAW = 7] = "MULAW", e[e.EXTENSIBLE = 65534] = "EXTENSIBLE";
}
var tc = class extends ei {
	constructor(e) {
		super(e), this.metadataPromise = null, this.dataStart = -1, this.dataSize = -1, this.dataSizeCapped = !1, this.dataSizeIsPlaceholder = !1, this.audioInfo = null, this.trackBackings = [], this.metadataTags = {}, this.reader = e._reader;
	}
	async readMetadata() {
		return this.metadataPromise ??= (async () => {
			let e = this.reader.requestSlice(0, 12);
			M(e) && (e = await e), D(e);
			let t = W(e, 4), n = t !== "RIFX", r = t === "RF64", i = cg(e, n), a = !r && i === 0, o = r || a || i === 0xffffffff ? this.reader.fileSize : Math.min(i + 8, this.reader.fileSize ?? 1e400);
			if (W(e, 4) !== "WAVE") throw Error("Invalid WAVE file - wrong format");
			let s = 0, c = null, l = e.filePos;
			for (; o === null || l < o;) {
				let e = this.reader.requestSlice(l, 8);
				if (M(e) && (e = await e), !e) break;
				let t = W(e, 4), i = cg(e, n), u = e.filePos;
				if (r && s === 0 && t !== "ds64") throw Error("Invalid RF64 file: First chunk must be \"ds64\".");
				if (t === "fmt ") await this.parseFmtChunk(u, i, n);
				else if (t === "data") {
					if (c ??= i, (a && c === 0 || !r && c === 0xffffffff) && (i = c = 2 ** 53 - 1), this.dataSizeIsPlaceholder = c === 2 ** 53 - 1, r && (i = c), this.dataStart = e.filePos, this.dataSize = Math.max(Math.min(c, (o ?? 1e400) - this.dataStart), 0), this.reader.fileSize === null) break;
				} else if (t === "ds64") {
					let e = this.reader.requestSlice(u, i);
					if (M(e) && (e = await e), !e) break;
					if (i < 16) throw Error("Invalid RF64 file: \"ds64\" chunk is too small.");
					let t = Math.min(fg(e, n), 2 ** 53 - 1);
					c = Math.min(fg(e, n), 2 ** 53 - 1), a = t === 0, o = a ? this.reader.fileSize : Math.min(t + 8, this.reader.fileSize ?? 1e400);
				} else t === "LIST" ? await this.parseListChunk(u, i, n) : (t === "ID3 " || t === "id3 ") && await this.parseId3Chunk(u, i);
				l = u + i + (i & 1), s++;
			}
			if (!this.audioInfo) throw Error("Invalid WAVE file - missing \"fmt \" chunk");
			if (this.dataStart === -1) throw Error("Invalid WAVE file - missing \"data\" chunk");
			let u = this.audioInfo.blockSizeInBytes;
			this.dataSize = Math.floor(this.dataSize / u) * u, this.maybeCapDataSize(), this.trackBackings.push(new rc(this));
		})();
	}
	async parseFmtChunk(e, t, n) {
		let r = this.reader.requestSlice(e, t);
		if (M(r) && (r = await r), !r) return;
		if (t < 14) throw Error("Invalid WAVE file - \"fmt \" chunk is too small");
		let i = ag(r, n), a = ag(r, n), o = cg(r, n), s;
		if (r.skip(6), a === 0 || o === 0) throw Error("Invalid WAVE file - channel count and sample rate must be positive");
		if (s = t < 16 ? 8 : ag(r, n), t >= 18 && i !== 357) {
			let e = ag(r, n), a = t - 18;
			if (Math.min(a, e) >= 22 && i === ec.EXTENSIBLE) {
				r.skip(6);
				let e = B(r, 16);
				i = e[0] | e[1] << 8;
			}
		}
		if ((i === ec.MULAW || i === ec.ALAW) && (s = 8), i !== ec.PCM && i !== ec.IEEE_FLOAT && i !== ec.ALAW && i !== ec.MULAW) throw Error(`Unsupported WAVE codec (format tag ${i}). Only integer/float PCM, A-law, and μ-law are supported.`);
		if (i === ec.PCM && ![
			8,
			16,
			24,
			32
		].includes(s)) throw Error(`Unsupported WAVE PCM bit depth (${s}). Only 8, 16, 24, and 32 bits are supported.`);
		if (i === ec.IEEE_FLOAT && ![32, 64].includes(s)) throw Error(`Unsupported WAVE float bit depth (${s}). Only 32 and 64 bits are supported.`);
		let c = Math.ceil(s / 8);
		this.audioInfo = {
			format: i,
			numberOfChannels: a,
			sampleRate: o,
			sampleSizeInBytes: c,
			blockSizeInBytes: a * c
		};
	}
	async parseListChunk(e, t, n) {
		if (t < 4) return;
		let r = this.reader.requestSlice(e, t);
		if (M(r) && (r = await r), !r) return;
		let i = W(r, 4);
		if (i !== "INFO" && i !== "INF0") return;
		let a = r.filePos;
		for (; a <= e + t - 8;) {
			r.filePos = a;
			let e = W(r, 4), t = cg(r, n);
			if (t > r.remainingLength) break;
			let i = B(r, t), o = i.indexOf(0), s = i.subarray(0, o === -1 ? i.length : o), c;
			try {
				c = ee.decode(s);
			} catch {
				c = "";
				for (let e of s) c += String.fromCharCode(e);
			}
			switch (this.metadataTags.raw ??= {}, this.metadataTags.raw[e] = c, e) {
				case "INAM":
				case "TITL":
					this.metadataTags.title ??= c;
					break;
				case "TIT3":
					this.metadataTags.description ??= c;
					break;
				case "IART":
					this.metadataTags.artist ??= c;
					break;
				case "IPRD":
					this.metadataTags.album ??= c;
					break;
				case "IPRT":
				case "ITRK":
				case "TRCK":
					{
						let e = c.split("/"), t = Number.parseInt(e[0], 10), n = e[1] && Number.parseInt(e[1], 10);
						Number.isInteger(t) && t > 0 && (this.metadataTags.trackNumber ??= t), n && Number.isInteger(n) && n > 0 && (this.metadataTags.tracksTotal ??= n);
					}
					break;
				case "ICRD":
					{
						let e = yn(c);
						e && (this.metadataTags.date ??= e);
					}
					break;
				case "YEAR":
					{
						let e = Number.parseInt(c, 10), t = _n(e);
						e > 0 && !Number.isNaN(t.getTime()) && (this.metadataTags.date ??= t);
					}
					break;
				case "IGNR":
				case "GENR":
					this.metadataTags.genre ??= c;
					break;
				case "ICMT":
				case "CMNT":
				case "COMM": this.metadataTags.comment ??= c;
			}
			a += 8 + t + (t & 1);
		}
	}
	async parseId3Chunk(e, t) {
		if (t < 10) return;
		let n = this.reader.requestSlice(e, t);
		if (M(n) && (n = await n), !n) return;
		let r = os(n);
		if (r) {
			let i = t - 10;
			r.size = Math.min(r.size, i), r.size > 0 && ss(n.slice(e + 10, r.size), r, this.metadataTags);
		}
	}
	getCodec() {
		if (D(this.audioInfo), this.audioInfo.format === ec.MULAW) return "ulaw";
		if (this.audioInfo.format === ec.ALAW) return "alaw";
		if (this.audioInfo.format === ec.PCM) {
			if (this.audioInfo.sampleSizeInBytes === 1) return "pcm-u8";
			if (this.audioInfo.sampleSizeInBytes === 2) return "pcm-s16";
			if (this.audioInfo.sampleSizeInBytes === 3) return "pcm-s24";
			if (this.audioInfo.sampleSizeInBytes === 4) return "pcm-s32";
		}
		if (this.audioInfo.format === ec.IEEE_FLOAT) {
			if (this.audioInfo.sampleSizeInBytes === 4) return "pcm-f32";
			if (this.audioInfo.sampleSizeInBytes === 8) return "pcm-f64";
		}
		D(!1);
	}
	maybeCapDataSize() {
		if (D(this.audioInfo), this.dataSizeCapped) return;
		let e = this.reader.fileSize;
		e !== null && (this.dataSize = Math.min(this.dataSize, rt(e - this.dataStart, this.audioInfo.blockSizeInBytes)), this.dataSizeCapped = !0);
	}
	async getMimeType() {
		return "audio/wav";
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.trackBackings;
	}
	async getMetadataTags() {
		return await this.readMetadata(), this.metadataTags;
	}
}, nc = 2048, rc = class {
	constructor(e) {
		this.demuxer = e;
	}
	getType() {
		return "audio";
	}
	getNumber() {
		return 1;
	}
	getCodec() {
		return this.demuxer.getCodec();
	}
	getInternalCodecId() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.format;
	}
	async getDecoderConfig() {
		let e = this.demuxer.getCodec();
		return e ? (D(this.demuxer.audioInfo), {
			codec: e,
			numberOfChannels: this.demuxer.audioInfo.numberOfChannels,
			sampleRate: this.demuxer.audioInfo.sampleRate
		}) : null;
	}
	getNumberOfChannels() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.numberOfChannels;
	}
	getSampleRate() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
	}
	getTimeResolution() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		return D(this.demuxer.dataSize !== -1), this.demuxer.maybeCapDataSize(), this.demuxer.dataSizeIsPlaceholder && !this.demuxer.dataSizeCapped ? null : this.demuxer.dataSize / this.demuxer.audioInfo.blockSizeInBytes / this.demuxer.audioInfo.sampleRate;
	}
	async getLiveRefreshInterval() {
		return null;
	}
	getName() {
		return null;
	}
	getLanguageCode() {
		return "und";
	}
	getDisposition() {
		return { ...wn };
	}
	async getPacketAtIndex(e, t) {
		D(e >= 0), D(this.demuxer.audioInfo);
		let n = this.demuxer.audioInfo.blockSizeInBytes;
		this.demuxer.maybeCapDataSize();
		let r = this.demuxer.reader.fileSize, i = e * nc * n;
		if (i >= this.demuxer.dataSize) return null;
		let a = Math.min(nc * n, this.demuxer.dataSize - i), o;
		if (r === null) {
			let n = this.demuxer.reader.requestSlice(this.demuxer.dataStart + i, a);
			if (M(n) && (n = await n), !n) return D(this.demuxer.reader.fileSize !== null), this.getPacketAtIndex(e, t);
		}
		if (t.metadataOnly) o = ti;
		else {
			let e = this.demuxer.reader.requestSlice(this.demuxer.dataStart + i, a);
			M(e) && (e = await e), D(e), o = B(e, a);
		}
		let s = e * nc / this.demuxer.audioInfo.sampleRate, c = a / n / this.demuxer.audioInfo.sampleRate;
		return new F(o, "key", s, c, e, a);
	}
	getFirstPacket(e) {
		return this.getPacketAtIndex(0, e);
	}
	async getPacket(e, t) {
		D(this.demuxer.audioInfo);
		let n = Math.floor(Math.min(et(e * this.demuxer.audioInfo.sampleRate) / nc, (this.demuxer.dataSize - 1) / (nc * this.demuxer.audioInfo.blockSizeInBytes)));
		return n < 0 ? null : await this.getPacketAtIndex(n, t) || this.getPacket(e, t);
	}
	getNextPacket(e, t) {
		D(this.demuxer.audioInfo);
		let n = Math.round(e.timestamp * this.demuxer.audioInfo.sampleRate / nc);
		return this.getPacketAtIndex(n + 1, t);
	}
	getKeyPacket(e, t) {
		return this.getPacket(e, t);
	}
	getNextKeyPacket(e, t) {
		return this.getNextPacket(e, t);
	}
}, ic = 1024, ac = class extends ei {
	constructor(e) {
		super(e), this.metadataPromise = null, this.firstFrameHeader = null, this.numberOfChannels = null, this.loadedSamples = [], this.metadataTags = null, this.trackBackings = [], this.readingMutex = new de(), this.lastSampleLoaded = !1, this.lastLoadedPos = 0, this.nextTimestampInSamples = 0, this.reader = e._reader;
	}
	async readMetadata() {
		return this.metadataPromise ??= (async () => {
			for (; !this.firstFrameHeader && !this.lastSampleLoaded;) await this.advanceReader();
			let e = this.firstFrameHeader;
			if (D(e), e.channelConfiguration === 0) {
				let t = e.crcCheck === null ? 7 : 9, n = this.reader.requestSlice(e.startPos + t, e.frameLength - t);
				if (M(n) && (n = await n), !n) throw Error("Invalid ADTS file: the first frame is cut off.");
				let r = pr(B(n, e.frameLength - t));
				if (!r) throw Error("Invalid ADTS file: frames with channel configuration 0 must begin with a program config element.");
				this.numberOfChannels = hr(r.programConfigElement);
			} else this.numberOfChannels = er[e.channelConfiguration];
			this.trackBackings = [new oc(this)];
		})();
	}
	async advanceReader() {
		let e;
		if (this.lastLoadedPos === 0) {
			let t = await as(this.reader, 0);
			e = await yg(this.reader, t, 4096, null);
		} else {
			let t = this.reader.requestSliceRange(this.lastLoadedPos, 7, 9);
			if (M(t) && (t = await t), !(e = t && bg(t))) {
				D(this.firstFrameHeader);
				let t = await as(this.reader, this.lastLoadedPos);
				e = await yg(this.reader, t, 2 ** 16, this.firstFrameHeader);
			}
		}
		if (!e) {
			this.lastSampleLoaded = !0;
			return;
		}
		let t = this.reader.requestSlice(e.startPos + e.frameLength - 1, 1);
		if (M(t) && (t = await t), !t) {
			this.lastSampleLoaded = !0;
			return;
		}
		this.firstFrameHeader ??= e;
		let n = En[this.firstFrameHeader.samplingFrequencyIndex];
		if (D(n !== void 0), e.samplingFrequencyIndex !== this.firstFrameHeader.samplingFrequencyIndex) {
			N._warn(`The sample rate changes mid-stream (from ${n} Hz to ${En[e.samplingFrequencyIndex]} Hz), which isn't properly supported or handled by Mediabunny.`), this.lastSampleLoaded = !0;
			return;
		}
		let r = {
			timestamp: this.nextTimestampInSamples / n,
			duration: ic / n,
			dataStart: e.startPos,
			dataSize: e.frameLength
		};
		this.loadedSamples.push(r), this.nextTimestampInSamples += ic, this.lastLoadedPos = e.startPos + e.frameLength;
	}
	async getMimeType() {
		return "audio/aac";
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.trackBackings;
	}
	async getMetadataTags() {
		let e = await this.readingMutex.acquire();
		try {
			if (await this.readMetadata(), this.metadataTags) return this.metadataTags;
			this.metadataTags = {};
			let e = 0;
			for (;;) {
				let t = this.reader.requestSlice(e, 10);
				if (M(t) && (t = await t), !t) break;
				let n = os(t);
				if (!n) break;
				let r = this.reader.requestSlice(t.filePos, n.size);
				if (M(r) && (r = await r), !r) break;
				ss(r, n, this.metadataTags), e = t.filePos + n.size;
			}
			return this.metadataTags;
		} finally {
			e();
		}
	}
}, oc = class {
	constructor(e) {
		this.demuxer = e;
	}
	getType() {
		return "audio";
	}
	getNumber() {
		return 1;
	}
	getTimeResolution() {
		return this.getSampleRate();
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		return null;
	}
	async getLiveRefreshInterval() {
		return null;
	}
	getName() {
		return null;
	}
	getLanguageCode() {
		return "und";
	}
	getCodec() {
		return "aac";
	}
	getInternalCodecId() {
		return D(this.demuxer.firstFrameHeader), this.demuxer.firstFrameHeader.objectType;
	}
	getNumberOfChannels() {
		return D(this.demuxer.numberOfChannels !== null), this.demuxer.numberOfChannels;
	}
	getSampleRate() {
		D(this.demuxer.firstFrameHeader);
		let e = En[this.demuxer.firstFrameHeader.samplingFrequencyIndex];
		return D(e !== void 0), e;
	}
	getDisposition() {
		return { ...wn };
	}
	async getDecoderConfig() {
		return D(this.demuxer.firstFrameHeader), {
			codec: `mp4a.40.${this.demuxer.firstFrameHeader.objectType}`,
			numberOfChannels: this.getNumberOfChannels(),
			sampleRate: this.getSampleRate()
		};
	}
	async getPacketAtIndex(e, t) {
		if (e === -1) return null;
		let n = this.demuxer.loadedSamples[e];
		if (!n) return null;
		let r = this.demuxer.reader.fileSize, i;
		if (r !== null && n.dataStart + n.dataSize > r) return null;
		if (t.metadataOnly) i = ti;
		else {
			let e = this.demuxer.reader.requestSlice(n.dataStart, n.dataSize);
			if (M(e) && (e = await e), !e) return null;
			i = B(e, n.dataSize);
		}
		return new F(i, "key", n.timestamp, n.duration, e, n.dataSize);
	}
	getFirstPacket(e) {
		return this.getPacketAtIndex(0, e);
	}
	async getNextPacket(e, t) {
		let n = await this.demuxer.readingMutex.acquire();
		try {
			let n = ge(this.demuxer.loadedSamples, e.timestamp, (e) => e.timestamp);
			if (n === -1) throw Error("Packet was not created from this track.");
			let r = n + 1;
			for (; r >= this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
			return this.getPacketAtIndex(r, t);
		} finally {
			n();
		}
	}
	async getPacket(e, t) {
		let n = await this.demuxer.readingMutex.acquire();
		try {
			let n = this.getSampleRate(), r = et(e * n) / n;
			for (;;) {
				let e = O(this.demuxer.loadedSamples, r, (e) => e.timestamp);
				if (e === -1 && this.demuxer.loadedSamples.length > 0) return null;
				if (this.demuxer.lastSampleLoaded || e >= 0 && e + 1 < this.demuxer.loadedSamples.length) return this.getPacketAtIndex(e, t);
				await this.demuxer.advanceReader();
			}
		} finally {
			n();
		}
	}
	getKeyPacket(e, t) {
		return this.getPacket(e, t);
	}
	getNextKeyPacket(e, t) {
		return this.getNextPacket(e, t);
	}
}, sc = (e) => e === 0 ? null : e === 1 ? 192 : e >= 2 && e <= 5 ? 144 * 2 ** e : e === 6 ? "uncommon-u8" : e === 7 ? "uncommon-u16" : e >= 8 && e <= 15 ? 2 ** e : null, cc = (e, t) => {
	switch (e) {
		case 0: return t;
		case 1: return 88200;
		case 2: return 176400;
		case 3: return 192e3;
		case 4: return 8e3;
		case 5: return 16e3;
		case 6: return 22050;
		case 7: return 24e3;
		case 8: return 32e3;
		case 9: return 44100;
		case 10: return 48e3;
		case 11: return 96e3;
		case 12: return "uncommon-u8";
		case 13: return "uncommon-u16";
		case 14: return "uncommon-u16-10";
		default: return null;
	}
}, lc = (e) => {
	let t = 0, n = new P(B(e, 1));
	for (; n.readBits(1) === 1;) t++;
	if (t === 0) return n.readBits(7);
	let r = [], i = t - 1, a = new P(B(e, i)), o = 8 - t - 1;
	for (let e = 0; e < o; e++) r.unshift(n.readBits(1));
	for (let e = 0; e < i; e++) for (let e = 0; e < 8; e++) {
		let t = a.readBits(1);
		e < 2 || r.unshift(t);
	}
	return r.reduce((e, t, n) => e + t * 2 ** n, 0);
}, uc = (e, t) => {
	if (t === "uncommon-u16") return H(e) + 1;
	if (t === "uncommon-u8") return V(e) + 1;
	if (typeof t == "number") return t;
	A(t), D(!1);
}, dc = (e, t) => t === "uncommon-u16" ? H(e) : t === "uncommon-u16-10" ? H(e) * 10 : t === "uncommon-u8" ? 1e3 * V(e) : typeof t == "number" ? t : null, fc = (e) => {
	let t = 0;
	for (let n of e) {
		t ^= n;
		for (let e = 0; e < 8; e++) t & 128 ? t = t << 1 ^ 7 : t <<= 1, t &= 255;
	}
	return t;
}, pc = class extends ei {
	constructor(e) {
		super(e), this.loadedSamples = [], this.metadataPromise = null, this.trackBacking = null, this.metadataTags = {}, this.audioInfo = null, this.lastLoadedPos = null, this.blockingBit = null, this.readingMutex = new de(), this.lastSampleLoaded = !1, this.reader = e._reader;
	}
	async getMetadataTags() {
		return await this.readMetadata(), this.metadataTags;
	}
	async getTrackBackings() {
		return await this.readMetadata(), D(this.trackBacking), [this.trackBacking];
	}
	async getMimeType() {
		return "audio/flac";
	}
	async readMetadata() {
		return this.metadataPromise ??= (async () => {
			let e = 0;
			for (;;) {
				let t = this.reader.requestSlice(e, 10);
				if (M(t) && (t = await t), !t) break;
				let n = os(t);
				if (!n) break;
				let r = this.reader.requestSlice(t.filePos, n.size);
				M(r) && (r = await r), D(r), ss(r, n, this.metadataTags), e = t.filePos + n.size;
			}
			for (e += 4; this.reader.fileSize === null || e < this.reader.fileSize;) {
				let t = this.reader.requestSlice(e, 4);
				if (M(t) && (t = await t), e += 4, t === null) throw Error(`Metadata block at position ${e} is too small! Corrupted file.`);
				D(t);
				let n = V(t), r = og(t), i = !!(n & 128);
				switch (n & 127) {
					case g1.STREAMINFO: {
						if (r < 34) throw Error(`StreamInfo block at position ${e} is too small! Corrupted file.`);
						let t = this.reader.requestSlice(e, r);
						if (M(t) && (t = await t), t === null) throw Error(`StreamInfo block at position ${e} is too small! Corrupted file.`);
						let n = B(t, 34), i = new P(n), a = i.readBits(16), o = i.readBits(16), s = i.readBits(24), c = i.readBits(24), l = i.readBits(20);
						if (l === 0) throw Error("Invalid StreamInfo block: sample rate is 0. Corrupted file.");
						let u = i.readBits(3) + 1;
						i.readBits(5);
						let d = i.readBits(36);
						i.skipBits(128);
						let f = /* @__PURE__ */ new Uint8Array(42);
						f.set(new Uint8Array([
							102,
							76,
							97,
							67
						]), 0), f.set(new Uint8Array([
							128,
							0,
							0,
							34
						]), 4), f.set(n, 8), this.audioInfo = {
							numberOfChannels: u,
							sampleRate: l,
							totalSamples: d,
							minimumBlockSize: a,
							maximumBlockSize: o,
							minimumFrameSize: s,
							maximumFrameSize: c,
							description: f
						}, this.trackBacking = new mc(this);
						break;
					}
					case g1.VORBIS_COMMENT: {
						let t = this.reader.requestSlice(e, r);
						if (M(t) && (t = await t), !t) throw Error(`Vorbis comment block at position ${e} exceeds the file. Corrupted file.`);
						_1(B(t, r), this.metadataTags);
						break;
					}
					case g1.PICTURE: {
						let t = this.reader.requestSlice(e, r);
						if (M(t) && (t = await t), !t) throw Error(`Picture block at position ${e} exceeds the file. Corrupted file.`);
						try {
							let e = U(t), n = U(t), r = E.decode(B(t, n)), i = U(t), a = E.decode(B(t, i));
							t.skip(16);
							let o = U(t), s = B(t, o);
							this.metadataTags.images ??= [], this.metadataTags.images.push({
								data: s,
								mimeType: r,
								kind: e === 3 ? "coverFront" : e === 4 ? "coverBack" : "unknown",
								description: a
							});
						} catch {}
					}
				}
				if (e += r, i) break;
			}
			if (this.lastLoadedPos = e, !this.audioInfo) throw Error("Missing STREAMINFO metadata block! Corrupted FLAC file.");
		})();
	}
	async readNextFlacFrame(e) {
		D(this.audioInfo);
		let t = this.audioInfo.maximumBlockSize * this.audioInfo.numberOfChannels * 4 + 16 + 2, n = this.audioInfo.minimumFrameSize || 10, r = (this.audioInfo.maximumFrameSize || t) + 16, i = await this.reader.requestSliceRange(e, 6, r);
		if (!i) return null;
		let a = this.readFlacFrameHeader(i);
		if (!a) return null;
		for (i.filePos = e + n;;) {
			if (i.filePos > i.end - 6) return {
				num: a.num,
				blockSize: a.blockSize,
				sampleRate: a.sampleRate,
				size: i.end - e,
				isLastFrame: !0
			};
			if (V(i) === 255) {
				let t = i.filePos;
				if (V(i) !== (this.blockingBit === 1 ? 249 : 248)) {
					i.filePos = t;
					continue;
				}
				i.skip(-2);
				let n = i.filePos - e, r = this.readFlacFrameHeader(i);
				if (!r) {
					i.filePos = t;
					continue;
				}
				if (this.blockingBit === 0) {
					if (r.num - a.num !== 1) {
						i.filePos = t;
						continue;
					}
				} else if (r.num - a.num !== a.blockSize) {
					i.filePos = t;
					continue;
				}
				return {
					num: a.num,
					blockSize: a.blockSize,
					sampleRate: a.sampleRate,
					size: n,
					isLastFrame: !1
				};
			}
		}
	}
	readFlacFrameHeader(e) {
		let t = e.filePos, n = new P(B(e, 4));
		if (n.readBits(15) !== 32764) return null;
		let r = n.readBits(1);
		if (this.blockingBit !== null && r !== this.blockingBit) return null;
		let i = sc(n.readBits(4));
		if (!i) return null;
		D(this.audioInfo);
		let a = cc(n.readBits(4), this.audioInfo.sampleRate);
		if (!a || (n.readBits(4), n.readBits(3), n.readBits(1) !== 0)) return null;
		let o = V(e);
		if (e.skip(-1), t + (4 + Math.max(Math.clz32(~o << 24), 1) + (i === "uncommon-u16" ? 2 : +(i === "uncommon-u8")) + (a === "uncommon-u8" ? 1 : typeof a == "number" ? 0 : 2) + 1) > e.end) return null;
		let s = lc(e), c = uc(e, i), l = dc(e, a);
		if (l === null || l !== this.audioInfo.sampleRate) return null;
		let u = e.filePos - t, d = V(e);
		return e.skip(-u), e.skip(-1), d === fc(B(e, u)) ? (this.blockingBit = r, {
			num: s,
			blockSize: c,
			sampleRate: l
		}) : null;
	}
	async advanceReader() {
		await this.readMetadata(), D(this.lastLoadedPos !== null), D(this.audioInfo);
		let e = this.lastLoadedPos, t = await this.readNextFlacFrame(e);
		if (!t) {
			this.lastSampleLoaded = !0;
			return;
		}
		let n = this.loadedSamples[this.loadedSamples.length - 1], r = {
			blockOffset: n ? n.blockOffset + n.blockSize : 0,
			blockSize: t.blockSize,
			byteOffset: e,
			byteSize: t.size
		};
		this.lastLoadedPos += t.size, this.loadedSamples.push(r), t.isLastFrame && (this.lastSampleLoaded = !0);
	}
}, mc = class {
	constructor(e) {
		this.demuxer = e;
	}
	getType() {
		return "audio";
	}
	getNumber() {
		return 1;
	}
	getCodec() {
		return "flac";
	}
	getInternalCodecId() {
		return null;
	}
	getNumberOfChannels() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.numberOfChannels;
	}
	getSampleRate() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
	}
	getName() {
		return null;
	}
	getLanguageCode() {
		return "und";
	}
	getTimeResolution() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		return D(this.demuxer.audioInfo), this.demuxer.audioInfo.totalSamples === 0 ? null : this.demuxer.audioInfo.totalSamples / this.demuxer.audioInfo.sampleRate;
	}
	async getLiveRefreshInterval() {
		return null;
	}
	getDisposition() {
		return { ...wn };
	}
	async getDecoderConfig() {
		return D(this.demuxer.audioInfo), {
			codec: "flac",
			numberOfChannels: this.demuxer.audioInfo.numberOfChannels,
			sampleRate: this.demuxer.audioInfo.sampleRate,
			description: this.demuxer.audioInfo.description
		};
	}
	async getPacket(e, t) {
		if (D(this.demuxer.audioInfo), e < 0) return null;
		let n = await this.demuxer.readingMutex.acquire();
		try {
			let n = et(e * this.demuxer.audioInfo.sampleRate);
			for (;;) {
				let e = O(this.demuxer.loadedSamples, n, (e) => e.blockOffset);
				if (e === -1) {
					if (this.demuxer.lastSampleLoaded) return null;
					await this.demuxer.advanceReader();
					continue;
				}
				let r = this.demuxer.loadedSamples[e];
				if (r.blockOffset + r.blockSize <= n) {
					if (this.demuxer.lastSampleLoaded) return this.getPacketAtIndex(this.demuxer.loadedSamples.length - 1, t);
					await this.demuxer.advanceReader();
				} else return this.getPacketAtIndex(e, t);
			}
		} finally {
			n();
		}
	}
	async getNextPacket(e, t) {
		let n = await this.demuxer.readingMutex.acquire();
		try {
			let n = e.sequenceNumber + 1;
			if (this.demuxer.lastSampleLoaded && n >= this.demuxer.loadedSamples.length) return null;
			for (; n >= this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
			return this.getPacketAtIndex(n, t);
		} finally {
			n();
		}
	}
	getKeyPacket(e, t) {
		return this.getPacket(e, t);
	}
	getNextKeyPacket(e, t) {
		return this.getNextPacket(e, t);
	}
	async getPacketAtIndex(e, t) {
		let n = this.demuxer.loadedSamples[e], r;
		if (!n) return null;
		if (t.metadataOnly) r = ti;
		else {
			let e = this.demuxer.reader.requestSlice(n.byteOffset, n.byteSize);
			if (M(e) && (e = await e), !e) return null;
			r = B(e, n.byteSize);
		}
		D(this.demuxer.audioInfo);
		let i = n.blockOffset / this.demuxer.audioInfo.sampleRate, a = n.blockSize / this.demuxer.audioInfo.sampleRate;
		return new F(r, "key", i, a, e, n.byteSize);
	}
	async getFirstPacket(e) {
		let t = await this.demuxer.readingMutex.acquire();
		try {
			for (; this.demuxer.loadedSamples.length === 0 && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
			return this.getPacketAtIndex(0, e);
		} finally {
			t();
		}
	}
}, hc = 9e4, gc = 2 ** 33, _c = [
	{
		stride: 188,
		prefixSize: 0
	},
	{
		stride: 204,
		prefixSize: 0
	},
	{
		stride: 192,
		prefixSize: 4
	}
], vc = Math.max(..._c.map((e) => e.stride)), yc = vc + 1, bc = 3 * vc, xc = (e) => {
	for (let { stride: t, prefixSize: n } of _c) if (e[n] === 71 && e[n + t] === 71) return {
		packetOffset: n,
		packetStride: t,
		dataStartPos: 0
	};
	for (let t = 1; t < vc; t++) for (let { stride: n, prefixSize: r } of _c) if (e[t] === 71 && e[t + n] === 71 && e[t + 2 * n] === 71) return {
		packetOffset: t,
		packetStride: n,
		dataStartPos: Math.max(t - r, 0)
	};
	return null;
}, Sc = (e) => {
	let t = "video/MP2T", n = [...new Set(e.filter(Boolean))];
	return n.length > 0 && (t += `; codecs="${n.join(", ")}"`), t;
}, Cc = (e) => {
	let t = 60 * hc;
	return { reference: e >= gc - t ? e - t - gc : e - t };
}, wc = (e, t) => t.reference + ((e, t) => e - Math.floor(e / t) * t)(e - t.reference, gc), Tc = "PES packet is missing PTS where it was expected. PES packets without PTS are not currently supported. If you think this file should be supported, please report it.", Ec = 5, el = 0x48444d56, tl = 0x48445052, nl = 0x44545300, rl = /* @__PURE__ */ new Set([
	133,
	134,
	162
]), il = /* @__PURE__ */ new Set(), al = class e extends ei {
	constructor(e) {
		super(e), this.metadataPromise = null, this.elementaryStreams = [], this.trackBackingEntries = [], this.packetOffset = 0, this.packetStride = -1, this.sectionEndPositions = [], this.seekChunkSize = 5242880, this.minReferencePointByteDistance = -1, this.timestampWrapInfo = null, this.reader = e._reader;
	}
	async readMetadata() {
		return this.metadataPromise ??= (async () => {
			let t = this.reader.requestSliceRange(0, yc, bc);
			M(t) && (t = await t), D(t);
			let n = xc(B(t, t.length));
			D(n), this.packetOffset = n.packetOffset, this.packetStride = n.packetStride, this.minReferencePointByteDistance = 256 * this.packetStride;
			let r = this.packetOffset, i = null, a = !1, o = !1, s = null;
			for (;;) {
				let t = await this.readPacketHeader(r);
				if (!t) break;
				if (t.payloadUnitStartIndicator === 0 || o && !this.elementaryStreams.some((e) => e.pid === t.pid && !e.initialized)) {
					r += this.packetStride;
					continue;
				}
				let n = this.elementaryStreams.some((e) => e.pid === t.pid), c = await this.readSection(r, !n, !o);
				if (!c) break;
				let l = !1;
				if (!o && c.pid !== 0 && (i === null || c.pid === i) && (c.payload[0] !== 0 || c.payload[1] !== 0 || c.payload[2] !== 1)) {
					let e = new P(c.payload), t = e.readAlignedByte();
					e.skipBits(8 * t), l = e.readBits(8) === 2;
				}
				if (c.pid === 0 && !a) {
					let e = new P(c.payload), t = e.readAlignedByte();
					e.skipBits(8 * t), e.skipBits(14);
					let n = e.readBits(10), r = e.pos + 8 * n;
					e.skipBits(40);
					let o = !1;
					for (; r - e.pos > 32;) {
						let t = e.readBits(16);
						e.skipBits(3);
						let n = e.readBits(13);
						t !== 0 && (i === null ? i = n : o = !0);
					}
					if (o && N._warn("MPEG-TS file contains multiple programs; only the first one is exposed."), i === null) throw Error("Program Association Table must link to a Program Map Table.");
					a = !0;
				} else if (l) {
					let e = new P(c.payload), t = e.readAlignedByte();
					e.skipBits(8 * t), e.skipBits(12);
					let n = e.readBits(12), r = e.pos + 8 * n;
					e.skipBits(43), e.readBits(13), e.skipBits(6);
					let i = e.readBits(10), a = e.pos + 8 * i, s = !1;
					for (; e.pos < a;) {
						let t = e.readBits(8), n = e.readBits(8), r = e.pos + 8 * n;
						if (t === Ec && n >= 4) {
							let t = e.readBits(32);
							s ||= t === el || t === tl;
						}
						e.pos = r;
					}
					for (e.pos = a; r - e.pos > 32;) {
						let t = e.readBits(8);
						e.skipBits(3);
						let n = e.readBits(13);
						e.skipBits(6);
						let r = e.readBits(10), i = e.pos + 8 * r, a = !1, o = !1, c = !1;
						for (; e.pos < i;) {
							let t = e.readBits(8), n = e.readBits(8), r = e.pos + 8 * n;
							if (t === 106) a = !0;
							else if (t === 122 || t === 204) o = !0;
							else if (t === 123) c = !0;
							else if (t === Ec && n >= 4) {
								let t = e.readBits(32);
								c ||= (t & 0xffffff00) === nl;
							}
							e.pos = r;
						}
						let l = null, u = s && rl.has(t) ? 130 : t;
						switch (u) {
							case 27:
							case 36:
								l = {
									type: "video",
									codec: t === 27 ? "avc" : "hevc",
									decoderConfig: null,
									avcCodecInfo: null,
									hevcCodecInfo: null,
									colorSpace: {
										primaries: null,
										transfer: null,
										matrix: null,
										fullRange: null
									},
									width: -1,
									height: -1,
									squarePixelWidth: -1,
									squarePixelHeight: -1,
									reorderSize: -1
								};
								break;
							case 3:
							case 4:
							case 15:
							case 129:
							case 135:
							case 130:
							case 138:
								{
									let e;
									e = u === 3 || u === 4 ? "mp3" : u === 15 ? "aac" : u === 129 ? "ac3" : u === 135 ? "eac3" : "dts", l = {
										type: "audio",
										codec: e,
										decoderConfig: null,
										aacCodecInfo: null,
										dtsFormat: null,
										numberOfChannels: -1,
										sampleRate: -1
									};
								}
								break;
							case 6:
								o ? l = {
									type: "audio",
									codec: "eac3",
									decoderConfig: null,
									aacCodecInfo: null,
									dtsFormat: null,
									numberOfChannels: -1,
									sampleRate: -1
								} : a ? l = {
									type: "audio",
									codec: "ac3",
									decoderConfig: null,
									aacCodecInfo: null,
									dtsFormat: null,
									numberOfChannels: -1,
									sampleRate: -1
								} : c && (l = {
									type: "audio",
									codec: "dts",
									decoderConfig: null,
									aacCodecInfo: null,
									dtsFormat: null,
									numberOfChannels: -1,
									sampleRate: -1
								});
								break;
							default: il.has(t) || (N._warn(`Note: MPEG-TS streams with stream_type 0x${t.toString(16)} are not currently supported.`), il.add(t));
						}
						l && this.elementaryStreams.push({
							demuxer: this,
							pid: n,
							streamType: t,
							initialized: !1,
							firstSection: null,
							canBeTrustedWithKeyPackets: !1,
							info: l,
							referencePesPackets: []
						});
					}
					o = !0;
				} else {
					let t = this.elementaryStreams.find((e) => e.pid === c.pid);
					e: if (t && !t.initialized) {
						if (!ol(this, c, !0)) throw Error(`Couldn't read first PES packet for Elementary Stream with PID ${t.pid}`);
						t.firstSection = c, t.canBeTrustedWithKeyPackets = c.randomAccessIndicator === 1;
						let n = new dl(t, c.startPos);
						if (t.info.type === "video") {
							let r = 0;
							for (;;) {
								if (r === 1 && this.input._initInput) {
									if (!s) {
										if ((s = await this.input._initInput._getDemuxer()).constructor !== e) throw Error("Init input must match the input's format.");
										await s.readMetadata();
									}
									let n = s.elementaryStreams.find((e) => e.pid === c.pid && e.info.codec === t.info.codec && e.initialized);
									if (n) {
										t.info = n.info, t.initialized = !0;
										break e;
									}
								}
								r++;
								let i = n;
								if (i.suppliedPacket = null, await n.markNextPacket(), t.info.codec === "avc") {
									if (!n.suppliedPacket) throw Error("Invalid AVC video stream; could not extract AVCDecoderConfigurationRecord from any packet.");
									if (t.info.avcCodecInfo = a_(n.suppliedPacket.data), !t.info.avcCodecInfo) continue;
									let e = t.info.avcCodecInfo.sequenceParameterSets[0];
									D(e);
									let r = u_(e);
									t.info.width = r.displayWidth, t.info.height = r.displayHeight;
									let i = r.pixelAspectRatio.num, a = r.pixelAspectRatio.den;
									t.info.squarePixelWidth = t.info.width, t.info.squarePixelHeight = t.info.height, i > 0 && a > 0 && (i > a ? t.info.squarePixelWidth = Math.round(t.info.width * i / a) : t.info.squarePixelHeight = Math.round(t.info.height * a / i)), t.info.colorSpace = {
										primaries: re[r.colourPrimaries],
										transfer: ae[r.transferCharacteristics],
										matrix: se[r.matrixCoefficients],
										fullRange: !!r.fullRangeFlag
									}, t.info.reorderSize = r.maxDecFrameBuffering;
									break;
								}
								if (t.info.codec === "hevc") {
									if (!n.suppliedPacket) throw Error("Invalid HEVC video stream; could not extract HVCDecoderConfigurationRecord from first packet.");
									if (t.info.hevcCodecInfo = g_(n.suppliedPacket.data), !t.info.hevcCodecInfo) continue;
									let e = t.info.hevcCodecInfo.arrays.find((e) => e.nalUnitType === G.SPS_NUT).nalUnits[0];
									D(e);
									let r = h_(e);
									t.info.width = r.displayWidth, t.info.height = r.displayHeight;
									let i = r.pixelAspectRatio.num, a = r.pixelAspectRatio.den;
									t.info.squarePixelWidth = t.info.width, t.info.squarePixelHeight = t.info.height, i > 0 && a > 0 && (i > a ? t.info.squarePixelWidth = Math.round(t.info.width * i / a) : t.info.squarePixelHeight = Math.round(t.info.height * a / i)), t.info.colorSpace = {
										primaries: re[r.colourPrimaries],
										transfer: ae[r.transferCharacteristics],
										matrix: se[r.matrixCoefficients],
										fullRange: !!r.fullRangeFlag
									}, t.info.reorderSize = r.maxDecFrameBuffering;
									break;
								}
								throw Error("Unhandled.");
							}
							t.info.decoderConfig = {
								codec: uy({
									width: t.info.width,
									height: t.info.height,
									codec: t.info.codec,
									codecDescription: null,
									colorSpace: t.info.colorSpace,
									avcType: 1,
									avcCodecInfo: t.info.avcCodecInfo,
									hevcType: "hev1",
									hevcCodecInfo: t.info.hevcCodecInfo,
									vp9CodecInfo: null,
									av1CodecInfo: null,
									proresFormat: null
								}),
								codedWidth: t.info.width,
								codedHeight: t.info.height,
								colorSpace: t.info.colorSpace
							}, (t.info.width !== t.info.squarePixelWidth || t.info.height !== t.info.squarePixelHeight) && (t.info.decoderConfig.displayAspectWidth = t.info.squarePixelWidth, t.info.decoderConfig.displayAspectHeight = t.info.squarePixelHeight), t.initialized = !0;
						} else {
							if (await n.markNextPacket(), !n.suppliedPacket) throw Error(`Couldn't parse first media packet for Elementary Stream with PID ${t.pid}`);
							if (t.info.codec === "aac") {
								let e = bg(rg.tempFromBytes(n.suppliedPacket.data));
								if (!e) throw Error("Invalid AAC audio stream; could not read ADTS frame header from first packet.");
								if (t.info.aacCodecInfo = {
									isMpeg2: !1,
									objectType: e.objectType
								}, e.channelConfiguration === 0) {
									let r = e.crcCheck === null ? 7 : 9, i = pr(n.suppliedPacket.data.subarray(r, e.frameLength));
									if (!i) throw Error("Invalid AAC audio stream; ADTS frames with channel configuration 0 must begin with a program config element.");
									t.info.numberOfChannels = hr(i.programConfigElement);
								} else t.info.numberOfChannels = er[e.channelConfiguration];
								t.info.sampleRate = En[e.samplingFrequencyIndex];
							} else if (t.info.codec === "mp3") {
								let e = br(U(rg.tempFromBytes(n.suppliedPacket.data)), n.suppliedPacket.data.byteLength);
								if (!e.header) throw Error("Invalid MP3 audio stream; could not read frame header from first packet.");
								t.info.numberOfChannels = Cr(e.header.channel), t.info.sampleRate = e.header.sampleRate;
							} else if (t.info.codec === "ac3") {
								let e = y1(n.suppliedPacket.data);
								if (!e) throw Error("Invalid AC-3 audio stream; could not read sync frame from first packet.");
								if (e.fscod === 3) throw Error("Invalid AC-3 audio stream; reserved sample rate code found in first packet.");
								t.info.numberOfChannels = v1[e.acmod] + e.lfeon, t.info.sampleRate = wr[e.fscod];
							} else if (t.info.codec === "eac3") {
								let e = C1(n.suppliedPacket.data);
								if (!e) throw Error("Invalid E-AC-3 audio stream; could not read sync frame from first packet.");
								let r = E1(e);
								if (r === null) throw Error("Invalid E-AC-3 audio stream; reserved sample rate code found in first packet.");
								t.info.numberOfChannels = e0(e), t.info.sampleRate = r;
							} else if (t.info.codec === "dts") {
								let e = p0(n.suppliedPacket.data);
								if (!e) throw Error("Invalid DTS audio stream; could not read frame header from first packet.");
								t.info.numberOfChannels = e.numberOfChannels, t.info.sampleRate = e.sampleRate, e.core && (t.info.dtsFormat = e.hasExtensions ? "dtsh" : "dtsc");
							} else throw Error("Unhandled.");
							t.info.decoderConfig = {
								codec: py({
									codec: t.info.codec,
									codecDescription: null,
									aacCodecInfo: t.info.aacCodecInfo,
									dtsFormat: t.info.dtsFormat
								}),
								numberOfChannels: t.info.numberOfChannels,
								sampleRate: t.info.sampleRate
							}, t.initialized = !0;
						}
					}
				}
				if (o && this.elementaryStreams.every((e) => e.initialized)) break;
				l ? r = this.packetOffset : r += this.packetStride;
			}
			if (!o) throw Error(a ? "No Program Map Table found in the file." : "No Program Association Table found in the file.");
			for (let e of this.elementaryStreams) e.initialized && (e.info.type === "video" ? this.trackBackingEntries.push(new cl(e)) : this.trackBackingEntries.push(new ll(e)));
		})();
	}
	async getTrackBackings() {
		return await this.readMetadata(), this.trackBackingEntries;
	}
	async getMetadataTags() {
		return {};
	}
	async getMimeType() {
		return await this.readMetadata(), Sc(await Promise.all(this.trackBackingEntries.map((e) => e.getDecoderConfig().then((e) => e?.codec ?? null))));
	}
	async readSection(e, t, n = !1) {
		let r = e, i = e, a = [], o = 0, s = null, c = !0, l = 0, u;
		for (;;) {
			let e = await this.readPacket(i);
			if (i += this.packetStride, !e) break;
			if (!s) D(e.payloadUnitStartIndicator === 1), s = e;
			else {
				if (e.pid !== s.pid) {
					if (n) {
						c = !1;
						break;
					}
					continue;
				}
				if (e.payloadUnitStartIndicator === 1) break;
			}
			let u = !!(e.adaptationFieldControl & 2), d = !!(e.adaptationFieldControl & 1), f = 0;
			if (u && (f = 1 + e.body[0], e === s && f > 1 && (l = e.body[1] >> 6 & 1)), d && (f === 0 ? (a.push(e.body), o += e.body.byteLength) : (a.push(e.body.subarray(f)), o += e.body.byteLength - f)), r = i, !t && o >= 64 || ge(this.sectionEndPositions, r, (e) => e) !== -1) {
				c = !1;
				break;
			}
		}
		if (c) {
			let e = O(this.sectionEndPositions, r, (e) => e);
			this.sectionEndPositions.splice(e + 1, 0, r);
		}
		if (!s) return null;
		if (a.length === 1) u = a[0];
		else {
			let e = a.reduce((e, t) => e + t.length, 0);
			u = new Uint8Array(e);
			let t = 0;
			for (let e of a) u.set(e, t), t += e.length;
		}
		return {
			startPos: e,
			pid: s.pid,
			payload: u,
			randomAccessIndicator: l
		};
	}
	async readPacketHeader(e) {
		let t = this.reader.requestSlice(e, 4);
		if (M(t) && (t = await t), !t) return null;
		if (V(t) !== 71) throw Error("Invalid TS packet sync byte; the file is likely corrupted.");
		let n = H(t);
		n >> 15;
		let r = n >> 14 & 1;
		n >> 13 & 1;
		let i = n & 8191, a = V(t);
		a >> 6;
		let o = a >> 4 & 3;
		return a & 15, {
			payloadUnitStartIndicator: r,
			pid: i,
			adaptationFieldControl: o
		};
	}
	async readPacket(e) {
		let t = this.reader.requestSlice(e, 188);
		if (M(t) && (t = await t), !t) return null;
		let n = B(t, 188);
		if (n[0] !== 71) throw Error("Invalid TS packet sync byte; the file is likely corrupted.");
		let r = (n[1] << 8) + n[2];
		r >> 15;
		let i = r >> 14 & 1;
		r >> 13 & 1;
		let a = r & 8191, o = n[3];
		o >> 6;
		let s = o >> 4 & 3;
		return o & 15, {
			payloadUnitStartIndicator: i,
			pid: a,
			adaptationFieldControl: s,
			body: n.subarray(4)
		};
	}
	normalizeTimestamp(e) {
		return this.timestampWrapInfo ??= Cc(e), wc(e, this.timestampWrapInfo);
	}
}, ol = (e, t, n) => {
	if (t.payload.byteLength < 3) return null;
	let r = new P(t.payload);
	if (r.readBits(24) !== 1) return null;
	let i = r.readBits(8);
	if (r.skipBits(16), i === 188 || i === 190 || i === 191 || i === 240 || i === 241 || i === 255 || i === 242 || i === 248) return null;
	r.skipBits(8);
	let a = r.readBits(2);
	r.skipBits(14);
	let o = null;
	if (a === 2 || a === 3) o = 0, r.skipBits(4), o += r.readBits(3) * (1 << 30), r.skipBits(1), o += r.readBits(15) * 32768, r.skipBits(1), o += r.readBits(15), o = e.normalizeTimestamp(o);
	else if (n) throw Error(Tc);
	return {
		sectionStartPos: t.startPos,
		pts: o,
		randomAccessIndicator: t.randomAccessIndicator
	};
}, sl = class e {
	constructor(e) {
		this.elementaryStream = e, this.packetBuffers = /* @__PURE__ */ new WeakMap(), this.packetSectionStarts = /* @__PURE__ */ new WeakMap();
	}
	getNumber() {
		let t = this.elementaryStream.demuxer, n = this.elementaryStream.info.type, r = 0;
		for (let i of t.trackBackingEntries) if (i.getType() === n && r++, D(i instanceof e), i.elementaryStream === this.elementaryStream) break;
		return r;
	}
	getCodec() {
		throw Error("Not implemented on base class.");
	}
	getInternalCodecId() {
		return this.elementaryStream.streamType;
	}
	getName() {
		return null;
	}
	getLanguageCode() {
		return "und";
	}
	getDisposition() {
		return {
			...wn,
			primary: !1
		};
	}
	getTimeResolution() {
		return hc;
	}
	isRelativeToUnixEpoch() {
		return !1;
	}
	getUnixTimeForTimestamp() {
		return null;
	}
	getPairingMask() {
		return 1n;
	}
	getBitrate() {
		return null;
	}
	getAverageBitrate() {
		return null;
	}
	async getDurationFromMetadata() {
		return null;
	}
	async getLiveRefreshInterval() {
		return null;
	}
	createEncodedPacket(e, t, n) {
		let r;
		return r = this.allPacketsAreKeyPackets() || e.randomAccessIndicator === 1 ? "key" : "delta", new F(n.metadataOnly ? ti : e.data, r, e.pts / hc, Math.max(t / hc, 0), e.sequenceNumber, e.data.byteLength);
	}
	async getFirstPacket(e) {
		let t = this.elementaryStream.firstSection;
		D(t);
		let n = new dl(this.elementaryStream, t.startPos), r = new fl(this, n), i = await r.readNext();
		if (!i) return null;
		let a = this.createEncodedPacket(i.packet, i.duration, e);
		return this.packetBuffers.set(a, r), this.packetSectionStarts.set(a, i.packet.sectionStartPos), a;
	}
	async getNextPacket(e, t) {
		let n = this.packetBuffers.get(e);
		if (n) {
			this.packetBuffers.delete(e);
			let r = await n.readNext();
			if (!r) return null;
			let i = this.createEncodedPacket(r.packet, r.duration, t);
			return this.packetBuffers.set(i, n), this.packetSectionStarts.set(i, r.packet.sectionStartPos), i;
		}
		let r = this.packetSectionStarts.get(e);
		if (r === void 0) throw Error("Packet was not created from this track.");
		let i = this.elementaryStream.demuxer, a = r, o = this.getReorderSize(), s = r - i.packetStride;
		for (; o > 0 && s >= i.packetOffset;) {
			let e = await i.readPacketHeader(s);
			if (D(e), e.pid === this.elementaryStream.pid && e.payloadUnitStartIndicator === 1) {
				let e = await i.readSection(s, !1);
				D(e);
				let t = ol(i, e, !1);
				t && t.pts !== null && (a = s, o--);
			}
			s -= i.packetStride;
		}
		let c = new dl(this.elementaryStream, a);
		n = new fl(this, c);
		let l = e.sequenceNumber;
		for (;;) {
			let e = await n.readNext();
			if (!e) return null;
			if (e.packet.sequenceNumber > l) {
				let r = this.createEncodedPacket(e.packet, e.duration, t);
				return this.packetBuffers.set(r, n), this.packetSectionStarts.set(r, e.packet.sectionStartPos), r;
			}
		}
	}
	async getNextKeyPacket(e, t) {
		let n = e;
		for (;;) {
			if (!(n = await this.getNextPacket(n, t))) return null;
			if (n.type === "key") return n;
		}
	}
	getPacket(e, t) {
		return this.doPacketLookup(e, !1, t);
	}
	getKeyPacket(e, t) {
		return this.doPacketLookup(e, !0, t);
	}
	async doPacketLookup(e, t, n) {
		let r = et(e * hc), i = this.elementaryStream.demuxer, { reader: a, seekChunkSize: o } = i, s = this.elementaryStream.pid, c = async (e, t) => {
			let n = e;
			for (; n < t;) {
				let e = await i.readPacketHeader(n);
				if (!e) return null;
				if (e.pid === s && e.payloadUnitStartIndicator === 1) {
					let e = await i.readSection(n, !1);
					if (!e) return null;
					let t = ol(i, e, !1);
					if (t && t.pts !== null) return t;
				}
				n += i.packetStride;
			}
			return null;
		}, l = this.elementaryStream.firstSection;
		D(l);
		let u = ol(i, l, !0);
		D(u);
		let d, f = this.elementaryStream.referencePesPackets, p = O(f, r, (e) => e.pts), m = p === -1 ? null : f[p];
		if (m && r - m.pts < 45e3) d = m.sectionStartPos;
		else {
			let e = 0;
			if (a.fileSize !== null && r >= u.pts) {
				let t = Math.ceil(a.fileSize / o);
				if (t > 1) {
					let n = 0, a = t - 1;
					for (e = n; n <= a;) {
						let t = Math.floor((n + a) / 2), s = rt(t * o, i.packetStride) + u.sectionStartPos, l = await c(s, s + o);
						l && l.pts <= r ? (e = t, n = t + 1) : a = t - 1;
					}
				}
			}
			d = rt(e * o, i.packetStride) + u.sectionStartPos;
		}
		let h = await c(d, a.fileSize ?? 1e400);
		h ||= u;
		let _ = this.getReorderSize(), v = async (e, t) => {
			let i = new dl(this.elementaryStream, e), a = new fl(this, i);
			for (; !((g(a.presentationOrderPackets)?.pts ?? -1e400) >= r || !await a.readNextPacket()););
			let o = be(a.presentationOrderPackets, t);
			if (o === -1) return null;
			let s = a.presentationOrderPackets[o];
			a.decodeOrderPackets.splice(0, a.decodeOrderPackets.indexOf(s));
			let c = await a.readNext();
			D(c);
			let l = this.createEncodedPacket(c.packet, c.duration, n);
			return this.packetBuffers.set(l, a), this.packetSectionStarts.set(l, c.packet.sectionStartPos), l;
		};
		if (!t || this.allPacketsAreKeyPackets()) {
			e: for (;;) {
				let e = h.sectionStartPos + i.packetStride;
				for (;;) {
					let t = await i.readPacketHeader(e);
					if (!t) break e;
					if (t.pid === s && t.payloadUnitStartIndicator === 1) {
						let t = await i.readSection(e, !1);
						if (t) {
							let e = ol(i, t, !1);
							if (e && e.pts !== null) {
								if (e.pts > r) break e;
								h = e, ul(this.elementaryStream, h);
								break;
							}
						}
					}
					e += i.packetStride;
				}
			}
			e: for (let e = 0; e < _ + 1; e++) {
				let e = h.sectionStartPos - i.packetStride;
				for (; e >= u.sectionStartPos;) {
					let t = await i.readPacketHeader(e);
					if (!t) break e;
					if (t.pid === s && t.payloadUnitStartIndicator === 1) {
						let t = await i.readSection(e, !1);
						if (t) {
							let e = ol(i, t, !1);
							if (e && e.pts !== null) {
								h = e;
								break;
							}
						}
					}
					e -= i.packetStride;
				}
				if (e < u.sectionStartPos) break;
			}
			return v(h.sectionStartPos, (e) => e.pts <= r);
		}
		{
			let e = d, t = null;
			for (;;) {
				let n = null, l = e <= u.sectionStartPos, d;
				d = l ? u : await c(e, t ?? a.fileSize ?? 1e400);
				let f = !1, p = 0, m = null;
				e: for (; d && !(t !== null && d.sectionStartPos >= t);) {
					if (d.pts <= r) {
						let e;
						if (this.elementaryStream.canBeTrustedWithKeyPackets) e = d.randomAccessIndicator === 1;
						else {
							for (m ??= new dl(this.elementaryStream, d.sectionStartPos); (!m.suppliedPacket || m.suppliedPacket.sectionStartPos < d.sectionStartPos) && (m.suppliedPacket = null, await m.markNextPacket(), m.suppliedPacket););
							e = m.suppliedPacket?.sectionStartPos === d.sectionStartPos && m.suppliedPacket.randomAccessIndicator === 1;
						}
						e && (n = d);
					}
					if (d.pts > r && (f = !0), f && ++p > _) break;
					let e = d.sectionStartPos + i.packetStride;
					for (;;) {
						let t = await i.readPacketHeader(e);
						if (!t) break e;
						if (t.pid === s && t.payloadUnitStartIndicator === 1) {
							let t = await i.readSection(e, !1);
							if (t) {
								let e = ol(i, t, !1);
								if (e && e.pts !== null) {
									d = e, ul(this.elementaryStream, d);
									break;
								}
							}
						}
						e += i.packetStride;
					}
				}
				if (n) {
					let e = n;
					if (p === 0) e: for (let t = 0; t < _ + 1; t++) {
						let t = e.sectionStartPos - i.packetStride;
						for (; t >= u.sectionStartPos;) {
							let n = await i.readPacketHeader(t);
							if (!n) break e;
							if (n.pid === s && n.payloadUnitStartIndicator === 1) {
								let n = await i.readSection(t, !1);
								if (n) {
									let t = ol(i, n, !1);
									if (t && t.pts !== null) {
										e = t;
										break;
									}
								}
							}
							t -= i.packetStride;
						}
						if (t < u.sectionStartPos) break;
					}
					let t = await v(e.sectionStartPos, (e) => e.pts <= r && e.randomAccessIndicator === 1);
					if (t) return t;
				}
				if (l) return null;
				t = e, e = Math.max(rt(e - u.sectionStartPos - o, i.packetStride) + u.sectionStartPos, u.sectionStartPos);
			}
		}
	}
}, cl = class extends sl {
	getType() {
		return "video";
	}
	getCodec() {
		return this.elementaryStream.info.codec;
	}
	getCodedWidth() {
		return this.elementaryStream.info.width;
	}
	getCodedHeight() {
		return this.elementaryStream.info.height;
	}
	getSquarePixelWidth() {
		return this.elementaryStream.info.squarePixelWidth;
	}
	getSquarePixelHeight() {
		return this.elementaryStream.info.squarePixelHeight;
	}
	getTransformationMatrix() {
		return [...s];
	}
	async getColorSpace() {
		return this.elementaryStream.info.colorSpace;
	}
	async canBeTransparent() {
		return !1;
	}
	async getDecoderConfig() {
		return D(this.elementaryStream.info.decoderConfig), this.elementaryStream.info.decoderConfig;
	}
	allPacketsAreKeyPackets() {
		return !1;
	}
	getReorderSize() {
		return this.elementaryStream.info.reorderSize;
	}
}, ll = class extends sl {
	getType() {
		return "audio";
	}
	getCodec() {
		return this.elementaryStream.info.codec;
	}
	getNumberOfChannels() {
		return this.elementaryStream.info.numberOfChannels;
	}
	getSampleRate() {
		return this.elementaryStream.info.sampleRate;
	}
	async getDecoderConfig() {
		return D(this.elementaryStream.info.decoderConfig), this.elementaryStream.info.decoderConfig;
	}
	allPacketsAreKeyPackets() {
		return !0;
	}
	getReorderSize() {
		return 0;
	}
}, ul = (e, t) => {
	let n = e.referencePesPackets, r = O(n, t.sectionStartPos, (e) => e.sectionStartPos), i = e.demuxer.minReferencePointByteDistance;
	if (r >= 0) {
		let e = n[r];
		if (t.pts <= e.pts || t.sectionStartPos - e.sectionStartPos < i) return !1;
	}
	if (r < n.length - 1) {
		let e = n[r + 1];
		if (e.pts < t.pts || e.sectionStartPos - t.sectionStartPos < i) return !1;
	}
	return n.splice(r + 1, 0, {
		sectionStartPos: t.sectionStartPos,
		pts: t.pts,
		randomAccessIndicator: t.randomAccessIndicator
	}), !0;
}, dl = class {
	constructor(e, t) {
		this.reachedEnd = !1, this.isInPesPacket = !1, this.pesHeaderBytesLeft = 0, this.pesDataBytesLeft = 0, this.currentPos = 0, this.endPos = 0, this.scratch = new Uint8Array(2 ** 16), this.scratchStartPos = 0, this.pesPackets = [], this.pesPacketDataStartPositions = [], this.lastSuppliedPesPacket = null, this.nextPts = null, this.suppliedPacket = null, this.elementaryStream = e, this.pid = e.pid, this.demuxer = e.demuxer, this.nextTsPacketPos = t;
	}
	ensureBuffered(e) {
		let t = this.endPos - this.currentPos;
		return t >= e ? e : this.bufferData(e - t).then(() => Math.min(this.endPos - this.currentPos, e));
	}
	async bufferData(e) {
		let t = this.endPos + e;
		for (; this.endPos < t && !this.reachedEnd;) {
			let e = this.nextTsPacketPos, t = await this.demuxer.readPacket(e);
			if (!t) {
				this.reachedEnd = !0;
				break;
			}
			if (this.nextTsPacketPos += this.demuxer.packetStride, t.pid !== this.pid) continue;
			if (t.payloadUnitStartIndicator === 1) {
				this.isInPesPacket = !1;
				let t = await this.demuxer.readSection(e, !1);
				D(t);
				let n = ol(this.demuxer, t, !1);
				if (!n) continue;
				let r = new P(t.payload);
				r.skipBits(32);
				let i = r.readBits(16);
				r.skipBits(16);
				let a = r.readBits(8);
				this.pesHeaderBytesLeft = r.pos / 8 + a, this.pesDataBytesLeft = i > 0 ? Math.max(6 + i - this.pesHeaderBytesLeft, 0) : 1e400, this.isInPesPacket = !0, this.pesPackets.push(n), this.pesPacketDataStartPositions.push(this.endPos);
			}
			if (!this.isInPesPacket || !(t.adaptationFieldControl & 1)) continue;
			let n = t.body, r = t.adaptationFieldControl & 2 ? 1 + n[0] : 0, i = Math.min(this.pesHeaderBytesLeft, Math.max(n.byteLength - r, 0));
			this.pesHeaderBytesLeft -= i, r += i;
			let a = Math.min(n.byteLength, r + this.pesDataBytesLeft);
			if (a <= r) continue;
			let o = a - r;
			this.pesDataBytesLeft -= o;
			let s = this.endPos - this.scratchStartPos;
			if (s + o > this.scratch.byteLength) {
				let e = new Uint8Array(2 * this.scratch.byteLength);
				e.set(this.scratch.subarray(0, s)), this.scratch = e;
			}
			this.scratch.set(n.subarray(r, a), s), this.endPos += o;
		}
	}
	readBytes(e) {
		let t = this.currentPos - this.scratchStartPos;
		return this.currentPos += e, this.scratch.subarray(t, t + e);
	}
	readU8() {
		return this.scratch[this.currentPos++ - this.scratchStartPos];
	}
	seekTo(e) {
		D(e >= this.scratchStartPos), this.currentPos = e;
	}
	skip(e) {
		this.seekTo(this.currentPos + e);
	}
	async markNextPacket() {
		D(!this.suppliedPacket);
		let e = this.elementaryStream;
		if (e.info.type === "video") {
			let t = e.info.codec;
			if (t !== "avc" && t !== "hevc") throw Error("Unhandled.");
			let n = t === "avc" ? 1 : 2, r = null, i = !1, a = 0;
			for (;;) {
				let e = this.ensureBuffered(1024);
				if (M(e) && (e = await e), e === 0) break;
				let o = this.currentPos, s = this.readBytes(e), c = s.byteLength, l = 0;
				for (; l < c;) {
					let e = s.indexOf(0, l);
					if (e === -1 || e >= c) break;
					l = e;
					let u = o + l;
					if (l + 3 >= c) {
						this.seekTo(u);
						break;
					}
					let d = s[l + 1], f = s[l + 2], p = s[l + 3], m = 0;
					if (d === 0 && f === 0 && p === 1 ? m = 4 : d === 0 && f === 1 && (m = 3), m === 0) {
						l++;
						continue;
					}
					r ??= u;
					let h = l + m, g = h + n;
					if (g + 1 > c) {
						this.seekTo(u);
						break;
					}
					let _ = s[h], v, b, x, S;
					if (t === "avc") v = Tg(_), b = v === xg.NON_IDR_SLICE || v === xg.SLICE_DPA || v === xg.IDR, x = v === xg.SEI || v === xg.SPS || v === xg.PPS || v === xg.AUD, S = v === xg.AUD;
					else {
						if (v = m_(_), ((_ & 1) << 5 | s[h + 1] >> 3) > 0) {
							l += m;
							continue;
						}
						b = v <= G.RASL_R || v >= G.BLA_W_LP && v <= 21, x = v >= G.VPS_NUT && v <= 35 || v === G.PREFIX_SEI_NUT || v >= 41 && v <= 44 || v >= 48 && v <= 55, S = v === G.AUD_NUT;
					}
					let C = !1;
					if (b) {
						let e;
						if (t === "avc") {
							let t = new P(s.subarray(g)), n;
							try {
								n = y(t);
							} catch {
								n = null;
							}
							if (n === null || t.getBitsLeft() < 0) {
								this.seekTo(u);
								break;
							}
							e = !i || n <= a, a = n;
						} else e = s[g] >> 7 == 1;
						e && (i ? C = !0 : i = !0);
					} else x && i ? C = !0 : S && (r = u);
					if (C) {
						let e = u - r;
						return this.seekTo(r), this.supplyPacket(e, 0);
					}
					l += m;
				}
				if (e < 1024) break;
			}
			if (i) {
				D(r !== null);
				let e = this.endPos - r;
				return this.seekTo(r), this.supplyPacket(e, 0);
			}
		} else {
			let t = e.info.codec;
			for (;;) {
				let n = this.ensureBuffered(128);
				M(n) && (n = await n);
				let r = this.currentPos;
				for (; this.currentPos - r < n;) {
					let n = this.readU8();
					if (t === "aac") {
						if (n !== 255) continue;
						this.skip(-1);
						let t = this.currentPos, r = this.ensureBuffered(9);
						if (M(r) && (r = await r), r < 9) return;
						let i = this.readBytes(9), a = bg(rg.tempFromBytes(i));
						if (a) {
							this.seekTo(t);
							let n = this.ensureBuffered(a.frameLength);
							return M(n) && (n = await n), this.supplyPacket(n, ic * hc / e.info.sampleRate);
						}
						this.seekTo(t + 1);
					} else if (t === "mp3") {
						if (n !== 255) continue;
						this.skip(-1);
						let t = this.currentPos, r = this.ensureBuffered(4);
						if (M(r) && (r = await r), r < 4) return;
						let i = br(C(this.readBytes(4)).getUint32(0), null);
						if (i.header) {
							this.seekTo(t);
							let n = this.ensureBuffered(i.header.totalSize);
							M(n) && (n = await n);
							let r = i.header.audioSamplesInFrame * hc / e.info.sampleRate;
							return this.supplyPacket(n, r);
						}
						this.seekTo(t + 1);
					} else if (t === "ac3") {
						if (n !== 11) continue;
						this.skip(-1);
						let t = this.currentPos, r = this.ensureBuffered(5);
						if (M(r) && (r = await r), r < 5) return;
						let i = this.readBytes(5);
						if (i[0] !== 11 || i[1] !== 119) {
							this.seekTo(t + 1);
							continue;
						}
						let a = i[4] >> 6, o = i[4] & 63;
						if (a === 3 || o > 37) {
							this.seekTo(t + 1);
							continue;
						}
						let s = b1[3 * o + a];
						D(s !== void 0), this.seekTo(t), r = this.ensureBuffered(s), M(r) && (r = await r);
						let c = x1 * hc / e.info.sampleRate;
						return this.supplyPacket(r, c);
					} else if (t === "eac3") {
						if (n !== 11) continue;
						this.skip(-1);
						let t = this.currentPos, r = this.ensureBuffered(5);
						if (M(r) && (r = await r), r < 5) return;
						let i = this.readBytes(5);
						if (i[0] !== 11 || i[1] !== 119) {
							this.seekTo(t + 1);
							continue;
						}
						let a = (((i[2] & 7) << 8 | i[3]) + 1) * 2, o = S1[i[4] >> 6 == 3 ? 3 : i[4] >> 4 & 3];
						for (;;) {
							this.seekTo(t);
							let e = a + 4, n = this.ensureBuffered(e);
							if (M(n) && (n = await n), n < e) break;
							this.seekTo(t + a);
							let r = this.readBytes(4);
							if (r[0] !== 11 || r[1] !== 119 || r[2] >> 6 != 1) break;
							a += 2 * (((r[2] & 7) << 8 | r[3]) + 1);
						}
						this.seekTo(t), r = this.ensureBuffered(a), M(r) && (r = await r);
						let s = o * 256 * hc / e.info.sampleRate;
						return this.supplyPacket(r, s);
					} else if (t === "dts") {
						if (n !== 127 && n !== 100) continue;
						this.skip(-1);
						let t = this.currentPos, r = this.ensureBuffered(18);
						if (M(r) && (r = await r), r < 18) return;
						let i = this.readBytes(18), a = h0(i), o = a ? null : g0(i);
						if (!a && !o) {
							this.seekTo(t + 1);
							continue;
						}
						if (o && !o.asset) {
							this.seekTo(t);
							let e = Math.min(o.frameSize, t0), n = this.ensureBuffered(e);
							M(n) && (n = await n), o = g0(this.readBytes(n)) ?? o;
						}
						let s = a ? a.frameSize : o.frameSize;
						if (a) {
							let e = Math.ceil(a.frameSize / 4) * 4;
							for (;;) {
								this.seekTo(t);
								let n = e + 10, r = this.ensureBuffered(n);
								if (M(r) && (r = await r), r < n) break;
								this.seekTo(t + e);
								let i = g0(this.readBytes(10));
								if (!i) break;
								s = e += i.frameSize;
							}
						}
						let c = a?.sampleCount ?? o.asset?.sampleCount;
						if (c === void 0) {
							this.seekTo(t + 1);
							continue;
						}
						this.seekTo(t), r = this.ensureBuffered(s), M(r) && (r = await r);
						let l = c * hc / e.info.sampleRate;
						return this.supplyPacket(r, l);
					} else throw Error("Unhandled.");
				}
				if (n < 128) break;
			}
		}
	}
	supplyPacket(e, t) {
		let n = be(this.pesPacketDataStartPositions, (e) => e <= this.currentPos);
		D(n !== -1);
		let r = this.pesPackets[n], i = this.pesPacketDataStartPositions[n], a;
		if (this.lastSuppliedPesPacket === r) D(this.nextPts !== null), a = this.nextPts;
		else {
			if (r.pts === null) throw Error(Tc);
			a = r.pts, ul(this.elementaryStream, r);
		}
		this.lastSuppliedPesPacket = r, this.nextPts = a + t;
		let o = r.sectionStartPos, s = o + (this.currentPos - i), c = this.readBytes(e).slice(), l = r.randomAccessIndicator;
		if (l === 0 && !this.elementaryStream.canBeTrustedWithKeyPackets) {
			if (this.elementaryStream.info.type === "audio") l = 1;
			else if (this.elementaryStream.info.decoderConfig) {
				let e = f1(this.elementaryStream.info.codec, this.elementaryStream.info.decoderConfig, c) === "key";
				l = Number(e);
			}
		}
		let u = Math.round(a);
		this.suppliedPacket = {
			pts: u,
			intrinsicDuration: Math.round(a + t) - u,
			data: c,
			sequenceNumber: s,
			sectionStartPos: o,
			randomAccessIndicator: l
		};
		let d = this.currentPos - this.scratchStartPos;
		this.scratch.copyWithin(0, d, this.endPos - this.scratchStartPos), this.scratchStartPos = this.currentPos;
		let f = be(this.pesPacketDataStartPositions, (e) => e <= this.currentPos);
		this.pesPackets.splice(0, f), this.pesPacketDataStartPositions.splice(0, f);
	}
}, fl = class {
	constructor(e, t) {
		this.decodeOrderPackets = [], this.reorderBuffer = [], this.presentationOrderPackets = [], this.reachedEnd = !1, this.lastDuration = 0, this.backing = e, this.context = t, this.reorderSize = e.getReorderSize(), D(this.reorderSize >= 0);
	}
	async readNext() {
		if (this.decodeOrderPackets.length === 0 && !await this.readNextPacket()) return null;
		await this.ensureCurrentPacketHasNext();
		let e = this.decodeOrderPackets[0], t = this.presentationOrderPackets.indexOf(e), n;
		for (t !== -1 && t < this.presentationOrderPackets.length - 1 ? (n = this.presentationOrderPackets[t + 1].pts - e.pts, this.lastDuration = n) : n = e.intrinsicDuration > 0 ? e.intrinsicDuration : t > 0 ? e.pts - this.presentationOrderPackets[t - 1].pts : this.lastDuration, this.decodeOrderPackets.shift(); this.presentationOrderPackets.length > 0;) {
			let e = this.presentationOrderPackets[0];
			if (this.decodeOrderPackets.includes(e)) break;
			this.presentationOrderPackets.shift();
		}
		return {
			packet: e,
			duration: n
		};
	}
	async readNextPacket() {
		if (this.reachedEnd) return !1;
		let e;
		return this.context.suppliedPacket || await this.context.markNextPacket(), e = this.context.suppliedPacket, this.context.suppliedPacket = null, e ? (this.decodeOrderPackets.push(e), this.processPacketThroughReorderBuffer(e), !0) : (this.reachedEnd = !0, this.flushReorderBuffer(), !1);
	}
	async ensureCurrentPacketHasNext() {
		let e = this.decodeOrderPackets[0];
		for (D(e);;) {
			let t = this.presentationOrderPackets.indexOf(e);
			if (t !== -1 && t <= this.presentationOrderPackets.length - 2 || this.decodeOrderPackets.length > 4 * (this.reorderSize + 1) || !await this.readNextPacket()) break;
		}
	}
	processPacketThroughReorderBuffer(e) {
		if (this.reorderBuffer.push(e), this.reorderBuffer.length > this.reorderSize) {
			let e = 0;
			for (let t = 1; t < this.reorderBuffer.length; t++) this.reorderBuffer[t].pts < this.reorderBuffer[e].pts && (e = t);
			let t = this.reorderBuffer[e];
			this.presentationOrderPackets.push(t), this.reorderBuffer.splice(e, 1);
		}
	}
	flushReorderBuffer() {
		this.reorderBuffer.sort((e, t) => e.pts - t.pts), this.presentationOrderPackets.push(...this.reorderBuffer), this.reorderBuffer.length = 0;
	}
}, pl = "application/vnd.apple.mpegurl", ml = "#EXT-X-STREAM-INF:", hl = "#EXT-X-I-FRAME-STREAM-INF:", gl = "#EXT-X-MEDIA:", _l = "#EXT-X-DEFINE:", vl = "#EXTINF:", yl = "#EXT-X-MAP:", bl = "#EXT-X-KEY:", xl = "#EXT-X-MEDIA-SEQUENCE:", Sl = "#EXT-X-BYTERANGE:", Cl = "#EXT-X-PROGRAM-DATE-TIME:", wl = "#EXT-X-DISCONTINUITY-SEQUENCE:", Tl = "#EXT-X-TARGETDURATION:", El = "#EXT-X-PLAYLIST-TYPE:", eu = "com.apple.streaming.transportStreamTimestamp", tu = (e) => e.length === 0 || e.startsWith("#") && !e.startsWith("#EXT"), nu = class {
	constructor(e, t) {
		this._attributes = {};
		let n = "", r = "", i = !1, a = !1, o = !1, s = () => {
			if (!n) return;
			let e = n.trim().toLowerCase();
			Object.prototype.hasOwnProperty.call(this._attributes, e) && N._warn(`Duplicate AttributeName "${e}"; using last value`);
			let a = o || r.startsWith("0x") || r.startsWith("0X");
			this._attributes[e] = a && t ? t.substitute(r) : r, n = "", r = "", i = !1, o = !1;
		};
		for (let t = 0; t < e.length; t++) {
			let c = e[t];
			c === "\"" ? (i && !a && r.length === 0 && (o = !0), a = !a) : c === "=" && !i && !a ? i = !0 : c === "," && !a ? s() : i ? r += c : n += c;
		}
		if (a) throw Error("Invalid M3U8 file; unterminated quoted-string AttributeValue.");
		s();
	}
	get(e) {
		return this._attributes[e.toLowerCase()] ?? null;
	}
	getAsNumber(e) {
		let t = this.get(e);
		if (t === null) return null;
		let n = Number(t);
		return Number.isFinite(n) ? n : null;
	}
	merge(e) {
		Object.assign(this._attributes, e._attributes);
	}
}, ru = /^[A-Za-z0-9_-]+$/, iu = /\{\$([A-Za-z0-9_-]+)\}/g, au = 2 ** 26, ou = class {
	constructor(e, t) {
		this.playlistPath = e, this.importedVariables = t, this.variables = /* @__PURE__ */ new Map(), this.totalSubstitutedLength = 0;
	}
	define(e) {
		let t = new nu(e, this), n = t.get("name"), r = t.get("import"), i = t.get("queryparam");
		if ([
			n,
			r,
			i
		].filter((e) => e !== null).length !== 1) throw Error("Invalid #EXT-X-DEFINE tag; exactly one of NAME, IMPORT, or QUERYPARAM must be present.");
		if (n !== null) {
			let e = t.get("value");
			if (e === null) throw Error("Invalid #EXT-X-DEFINE tag; NAME requires VALUE.");
			this.set(n, e);
		} else if (r !== null) {
			let e = this.importedVariables?.get(r);
			if (e === void 0) throw Error(`Invalid #EXT-X-DEFINE tag; cannot import undefined variable "${r}".`);
			this.set(r, e);
		} else if (i !== null) {
			let e = an(this.playlistPath, i);
			if (e === null) throw Error(`Invalid #EXT-X-DEFINE tag; query parameter "${i}" is missing.`);
			this.set(i, e);
		}
	}
	substitute(e) {
		return e.replaceAll(iu, (e, t) => {
			let n = this.variables.get(t);
			if (n === void 0) throw Error(`Invalid M3U8 file; variable "${t}" is referenced before being defined.`);
			if (this.totalSubstitutedLength += n.length, this.totalSubstitutedLength > au) throw Error("Invalid M3U8 file; variable substitution produces an excessive amount of data.");
			return n;
		});
	}
	get(e) {
		return this.variables.get(e);
	}
	set(e, t) {
		if (!ru.test(e)) throw Error(`Invalid #EXT-X-DEFINE tag; invalid variable name "${e}".`);
		if (this.variables.has(e)) throw Error(`Invalid #EXT-X-DEFINE tag; variable "${e}" is already defined.`);
		this.variables.set(e, t);
	}
}, su = class {
	constructor(e, t, n) {
		this.nextInputCacheAge = 0, this.inputCache = [], this.trackBackingsPromise = null, this.firstSegment = null, this.hasOnlyKeyPackets = !1, this.learnedSegmentTimestampOffset = null, this.segmentMediaOffsets = /* @__PURE__ */ new WeakMap(), this.input = e, this.path = t, this.trackDeclarations = n;
	}
	async getDurationFromMetadata(e) {
		let t = await this.getSegmentAt(1e400, { skipLiveWait: e.skipLiveWait });
		return t ? t.timestamp + await this.getFirstSegmentTimestampOffset() + t.duration : null;
	}
	async getUnixTimeForTimestamp(e) {
		let t = await this.getSegmentAt(e, { skipLiveWait: !0 });
		if (!(t ??= await this.getFirstSegment({})) || t.unixEpochTimestamp === null) return null;
		let n = e - (t.timestamp + await this.getFirstSegmentTimestampOffset());
		return t.unixEpochTimestamp + n;
	}
	async getTrackBackings() {
		return this.trackBackingsPromise ??= (async () => {
			let e = [];
			if (this.trackDeclarations) {
				for (let t of this.trackDeclarations) if (t.type === "video") {
					let n = on(e, (e) => e.getType() === "video") + 1;
					e.push(new du(this, t, n));
				} else if (t.type === "audio") {
					let n = on(e, (e) => e.getType() === "audio") + 1;
					e.push(new fu(this, t, n));
				}
			} else {
				if (this.firstSegment = await this.getFirstSegment({}), !this.firstSegment) return [];
				let t = await this.getInputForSegment(this.firstSegment.initSegment ?? this.firstSegment).getTracks();
				for (let n of t) if (n.type === "video") {
					let t = on(e, (e) => e.getType() === "video") + 1;
					e.push(new du(this, { type: "video" }, t));
				} else if (n.type === "audio") {
					let t = on(e, (e) => e.getType() === "audio") + 1;
					e.push(new fu(this, { type: "audio" }, t));
				}
			}
			return e;
		})();
	}
	getMediaOffset(e, t) {
		let n = this.segmentMediaOffsets.get(e);
		return n || (n = (async () => {
			let n = await this.getRawTimestampOffset(t);
			if (n === null) return e.timestamp;
			let r = n + await this.getMediaOffsetForDiscontinuity(e.discontinuityNumber), i = this.getTimestampWrapPeriod();
			if (i < 1e400) {
				let n = await cu(t);
				if (n !== null) {
					let t = n + r;
					r += i * Math.round((e.timestamp - t) / i);
				}
			}
			return r;
		})(), this.segmentMediaOffsets.set(e, n), n);
	}
	dispose() {
		for (let e of this.inputCache) e.input.dispose();
		this.inputCache.length = 0;
	}
}, cu = async (e) => {
	let t = await e.getTracks(), n = [...t.filter((e) => e.type === "video"), ...t.filter((e) => e.type !== "video")];
	for (let e of n) {
		let t = await e.getFirstTimestampOrNull();
		if (t !== null) return t;
	}
	return null;
}, lu = class {
	constructor(e, t, n) {
		this.packetInfos = /* @__PURE__ */ new WeakMap(), this.hydrationPromise = null, this.metadataInputTrack = null, this.segmentedInput = e, this.decl = t, this.number = n;
	}
	hydrate() {
		return this.hydrationPromise ??= (async () => {
			let e = await this.getFirstSegment(), t = null;
			if (e.initSegment) t = (await this.segmentedInput.getInputForSegment(e.initSegment).getTracks()).find((e) => e.type === this.decl.type && e.number === this.number) ?? null;
			else {
				let n = e;
				for (; n && !(t = (await this.segmentedInput.getInputForSegment(n).getTracks()).find((e) => e.type === this.decl.type && e.number === this.number) ?? null);) n = await this.segmentedInput.getNextSegment(n, {});
			}
			if (!t) throw Error("No matching track found in underlying media data.");
			this.metadataInputTrack = t;
		})();
	}
	getType() {
		return this.decl.type;
	}
	getNumber() {
		return this.number;
	}
	delegate(e) {
		return this.metadataInputTrack ? e() : this.hydrate().then(e);
	}
	async getDecoderConfig() {
		return this.delegate(() => this.metadataInputTrack._backing.getDecoderConfig());
	}
	getHasOnlyKeyPackets() {
		return this.delegate(() => this.segmentedInput.hasOnlyKeyPackets || (this.metadataInputTrack._backing.getHasOnlyKeyPackets?.() ?? null));
	}
	getPairingMask() {
		return 1n;
	}
	getCodec() {
		return this.delegate(() => this.metadataInputTrack._backing.getCodec());
	}
	getInternalCodecId() {
		return this.delegate(() => this.metadataInputTrack._backing.getInternalCodecId());
	}
	getDisposition() {
		return this.delegate(() => this.metadataInputTrack._backing.getDisposition());
	}
	getLanguageCode() {
		return this.delegate(() => this.metadataInputTrack._backing.getLanguageCode());
	}
	getName() {
		return this.delegate(() => this.metadataInputTrack._backing.getName());
	}
	getTimeResolution() {
		return this.delegate(() => this.metadataInputTrack._backing.getTimeResolution());
	}
	async isRelativeToUnixEpoch() {
		let e = await this.getFirstSegment();
		return e.unixEpochTimestamp === e.timestamp;
	}
	getUnixTimeForTimestamp(e) {
		return this.segmentedInput.getUnixTimeForTimestamp(e);
	}
	getBitrate() {
		return this.delegate(() => this.metadataInputTrack._backing.getBitrate());
	}
	getAverageBitrate() {
		return this.delegate(() => this.metadataInputTrack._backing.getAverageBitrate());
	}
	getDurationFromMetadata(e) {
		return this.segmentedInput.getDurationFromMetadata(e);
	}
	getLiveRefreshInterval() {
		return this.segmentedInput.getLiveRefreshInterval();
	}
	async createAdjustedPacket(e, t, n) {
		D(e.sequenceNumber >= 0);
		let r = await this.getFirstSegment(), i = await this.segmentedInput.getMediaOffset(t, n.input), a = t.timestamp - r.timestamp, o = e.clone({
			timestamp: nt(e.timestamp + i, await n.getTimeResolution()),
			sequenceNumber: Math.floor(1e8 * a) + e.sequenceNumber
		});
		return this.packetInfos.set(o, {
			segment: t,
			track: n,
			sourcePacket: e
		}), o;
	}
	async getFirstPacket(e) {
		let t = await this.getFirstSegment();
		this.segmentedInput.getMediaOffsetForDiscontinuity(t.discontinuityNumber).catch(() => {});
		let n = t;
		for (; n;) {
			let t = (await this.segmentedInput.getInputForSegment(n).getTracks()).find((e) => e.type === this.decl.type && e.number === this.number);
			if (t) {
				let r = await t._backing.getFirstPacket(e);
				if (r) return this.createAdjustedPacket(r, n, t);
			}
			n = await this.segmentedInput.getNextSegment(n, { skipLiveWait: e.skipLiveWait });
		}
		return null;
	}
	async getFirstSegment() {
		if (this.segmentedInput.firstSegment ??= await this.segmentedInput.getFirstSegment({}), !this.segmentedInput.firstSegment) throw Error("Missing first segment, can't retrieve track.");
		return this.segmentedInput.firstSegment;
	}
	getNextPacket(e, t) {
		return this._getNextInternal(e, t, !1);
	}
	getNextKeyPacket(e, t) {
		return this._getNextInternal(e, t, !0);
	}
	async _getNextInternal(e, t, n) {
		let r = this.packetInfos.get(e);
		if (!r) throw Error("Packet was not created from this track.");
		let i = n ? await r.track._backing.getNextKeyPacket(r.sourcePacket, t) : await r.track._backing.getNextPacket(r.sourcePacket, t);
		if (i) return this.createAdjustedPacket(i, r.segment, r.track);
		let a = r.segment;
		for (;;) {
			let e = await this.segmentedInput.getNextSegment(a, { skipLiveWait: t.skipLiveWait });
			if (!e) return null;
			let i = (await this.segmentedInput.getInputForSegment(e).getTracks()).find((e) => e.type === r.track.type && e.number === r.track.number);
			if (!i) {
				a = e;
				continue;
			}
			let o = await i._backing.getFirstPacket(t);
			if (o && n && o.type !== "key" && (o = await i._backing.getNextKeyPacket(o, t)), !o) a = e;
			else return this.createAdjustedPacket(o, e, i);
		}
	}
	getPacket(e, t) {
		return this._getPacketInternal(e, t, !1);
	}
	getKeyPacket(e, t) {
		return this._getPacketInternal(e, t, !0);
	}
	async _getPacketInternal(e, t, n) {
		let r = await this.segmentedInput.getSegmentAt(e, { skipLiveWait: t.skipLiveWait });
		if (!(r ??= await this.segmentedInput.getFirstSegment({}))) return null;
		for (this.segmentedInput.getMediaOffsetForDiscontinuity(r.discontinuityNumber).catch(() => {}); r;) {
			let i = this.segmentedInput.getInputForSegment(r), a = (await i.getTracks()).find((e) => e.type === this.decl.type && e.number === this.number);
			if (!a) {
				r = await this.segmentedInput.getPreviousSegment(r, { skipLiveWait: t.skipLiveWait });
				continue;
			}
			let o = await this.segmentedInput.getMediaOffset(r, i), s = this.segmentedInput.learnedSegmentTimestampOffset === null ? await a._backing.getFirstPacket({
				...t,
				metadataOnly: !0
			}) : null;
			if (s) {
				let n = s.timestamp + o;
				this.segmentedInput.learnedSegmentTimestampOffset = n - r.timestamp;
				let i = e - n;
				if (i < -r.duration || i >= 2 * r.duration) {
					let n = await this.segmentedInput.getSegmentAt(e, { skipLiveWait: t.skipLiveWait });
					if (n !== r) {
						r = n;
						continue;
					}
				}
			}
			let c = uu(e, o, await a.getTimeResolution()), l = n ? await a._backing.getKeyPacket(c, t) : await a._backing.getPacket(c, t);
			if (!l) {
				r = await this.segmentedInput.getPreviousSegment(r, { skipLiveWait: t.skipLiveWait });
				continue;
			}
			let u = n ? await a._backing.getPacket(c, {
				...t,
				metadataOnly: !0
			}) : l;
			if (D(u), c >= u.timestamp + u.duration) {
				let i = await this.segmentedInput.getNextSegment(r, { skipLiveWait: t.skipLiveWait });
				if (i) {
					let a = this.segmentedInput.getInputForSegment(i), o = (await a.getTracks()).find((e) => e.type === this.decl.type && e.number === this.number), s = o ? await o._backing.getFirstPacket({
						...t,
						metadataOnly: !0
					}) : null;
					if (s && n && s.type !== "key" && (s = await o._backing.getNextKeyPacket(s, {
						...t,
						metadataOnly: !0
					})), s) {
						let t = uu(e, await this.segmentedInput.getMediaOffset(i, a), await o.getTimeResolution());
						if (s.timestamp <= t) {
							r = i;
							continue;
						}
					}
				}
			}
			return this.createAdjustedPacket(l, r, a);
		}
		return null;
	}
}, uu = (e, t, n) => (Math.floor(et(n * e)) - Math.round(n * t)) / n, du = class extends lu {
	getType() {
		return "video";
	}
	getCodec() {
		return this.delegate(() => this.metadataInputTrack._backing.getCodec());
	}
	getCodedWidth() {
		return this.delegate(() => this.metadataInputTrack._backing.getCodedWidth());
	}
	getCodedHeight() {
		return this.delegate(() => this.metadataInputTrack._backing.getCodedHeight());
	}
	getSquarePixelWidth() {
		return this.delegate(() => this.metadataInputTrack._backing.getSquarePixelWidth());
	}
	getSquarePixelHeight() {
		return this.delegate(() => this.metadataInputTrack._backing.getSquarePixelHeight());
	}
	getTransformationMatrix() {
		return this.delegate(() => this.metadataInputTrack._backing.getTransformationMatrix());
	}
	async getColorSpace() {
		return this.delegate(() => this.metadataInputTrack._backing.getColorSpace());
	}
	async canBeTransparent() {
		return this.delegate(() => this.metadataInputTrack._backing.canBeTransparent());
	}
	async getDecoderConfig() {
		return this.delegate(() => this.metadataInputTrack._backing.getDecoderConfig());
	}
}, fu = class extends lu {
	getType() {
		return "audio";
	}
	getCodec() {
		return this.delegate(() => this.metadataInputTrack._backing.getCodec());
	}
	getNumberOfChannels() {
		return this.delegate(() => this.metadataInputTrack._backing.getNumberOfChannels());
	}
	getSampleRate() {
		return this.delegate(() => this.metadataInputTrack._backing.getSampleRate());
	}
	async getDecoderConfig() {
		return this.delegate(() => this.metadataInputTrack._backing.getDecoderConfig());
	}
};
t(), tn();
var pu = 1e400, mu = class extends mn {
	constructor() {
		super(), this._disposed = !1, this._refCount = 0, this._usedForHls = !1, this._refFinalizationRegistry = null, this._sizePromise = null, this.onread = null, typeof FinalizationRegistry < "u" && (this._refFinalizationRegistry = new FinalizationRegistry((e) => {
			e._decrementRefCount();
		}));
	}
	async getSizeOrNull() {
		if (this._disposed) throw new tg();
		return this._sizePromise ??= (async () => {
			let e = this._getFileSize();
			return e === void 0 && (await this._read(0, 1, 0, pu), e = this._getFileSize(), D(e !== void 0)), e;
		})();
	}
	async getSize() {
		if (this._disposed) throw new tg();
		let e = await this.getSizeOrNull();
		if (e === null) throw Error("Cannot determine the size of an unsized source.");
		return e;
	}
	slice(e, t) {
		if (!Number.isInteger(e) || e < 0) throw TypeError("offset must be a non-negative integer.");
		if (t !== void 0 && (!Number.isInteger(t) || t < 0)) throw TypeError("length, when provided, must be a non-negative integer.");
		return new Eu(this, e, t);
	}
	_dispatchRead(e, t) {
		this.onread?.(e, t), this._emit("read", {
			start: e,
			end: t
		});
	}
	ref() {
		return new hu(this);
	}
	_incrementRefCount() {
		this._refCount++;
	}
	_decrementRefCount() {
		this._refCount--, this._refCount === 0 && (this._dispose(), this._disposed = !0);
	}
}, hu = class {
	constructor(e) {
		if (this._freed = !1, e._disposed) throw Error("Cannot ref a disposed source.");
		e._incrementRefCount(), e._refFinalizationRegistry?.register(this, e, this), this._source = e;
	}
	get source() {
		if (!this._source) throw Error("Can't get source; ref has already been freed.");
		return this._source;
	}
	get freed() {
		return this._freed;
	}
	free() {
		if (this._freed) throw Error("Illegal operation: double free on SourceRef.");
		let e = this.source;
		D(e._refCount > 0), e._decrementRefCount(), e._refFinalizationRegistry?.unregister(this), this._freed = !0, this._source = null;
	}
	[Symbol.dispose]() {
		this.freed || this.free();
	}
}, gu = class extends mu {
	constructor(e, t) {
		if (typeof e != "string") throw TypeError("rootPath must be a string.");
		if (typeof t != "function") throw TypeError("requestHandler must be a function.");
		super(), this.rootPath = e, this.requestHandler = t;
	}
	_resolveRequest(e) {
		let t = this.requestHandler(e), n = (e) => {
			if (!(e instanceof mu || e instanceof hu)) throw TypeError("requestHandler must return or resolve to a Source or SourceRef.");
			let t = e instanceof mu ? e.ref() : e;
			return t.source._usedForHls ||= this._usedForHls, t;
		};
		return M(t) ? t.then(n) : n(t);
	}
}, _u = (e, t) => e.path === t.path, vu = class extends gu {
	constructor() {
		super(...arguments), this._root = null, this._rootRequest = null, this._removeRootReadListener = null;
	}
	_read(e, t, n, r) {
		if (!this._root) {
			if (!this._rootRequest) {
				let e = this._resolveRequest({
					path: this.rootPath,
					isRoot: !0
				}), t = (e) => {
					let t = e instanceof mu ? e.ref() : e;
					return this._root = t, this._rootRequest = null, this._removeRootReadListener = t.source.on("read", ({ start: e, end: t }) => {
						this._dispatchRead(e, t);
					}), t;
				};
				M(e) ? this._rootRequest = e.then(t) : (t(e), D(this._root));
			}
			if (this._rootRequest) return this._rootRequest.then(() => this._read(e, t, n, r));
		}
		let i = this._root.source;
		return t > (i._getFileSize() ?? 1e400) ? null : i._read(e, t, n, r);
	}
	_getFileSize() {
		if (this._root) return this._root.source._getFileSize();
	}
	_dispose() {
		this._root ? (this._removeRootReadListener(), this._root.free()) : this._rootRequest && this._rootRequest.then((e) => {
			this._removeRootReadListener(), e.free();
		}).catch(() => {});
	}
}, yu = typeof FinalizationRegistry < "u" ? new FinalizationRegistry((e) => {
	e.cancel().catch(() => {});
}) : null, bu = class extends mu {
	constructor(e, t = {}) {
		if (!(e instanceof Blob)) throw TypeError("blob must be a Blob.");
		if (!t || typeof t != "object") throw TypeError("options must be an object.");
		if (t.maxCacheSize !== void 0 && (!nn(t.maxCacheSize) || t.maxCacheSize < 0)) throw TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
		if (t.useStreamReader !== void 0 && typeof t.useStreamReader != "boolean") throw TypeError("options.useStreamReader, when provided, must be a boolean.");
		if (t.handleUnhandledError !== void 0 && typeof t.handleUnhandledError != "function") throw TypeError("options.handleUnhandledError, when provided, must be a function.");
		super(), this._readers = /* @__PURE__ */ new WeakMap(), this._blob = e, this._options = t, this._orchestrator = new Tu({
			maxCacheSize: t.maxCacheSize ?? 8 * 2 ** 20,
			maxWorkerCount: 4,
			runWorker: this._runWorker.bind(this),
			onIdleWorkerRemoved: (e) => {
				let t = this._readers.get(e);
				t && (this._readers.delete(e), yu?.unregister(e), t.cancel().catch(() => {}));
			},
			prefetchProfile: wu.fileSystem,
			handleUnhandledError: t.handleUnhandledError
		}), this._orchestrator.fileSize = e.size;
	}
	_getFileSize() {
		return this._orchestrator.fileSize;
	}
	_read(e, t, n, r) {
		return this._orchestrator.read(e, t, n, r);
	}
	async _runWorker(e) {
		D(e.strictTarget);
		let t = this._readers.get(e);
		for (t === void 0 && (("stream" in this._blob) && !pt() && this._options.useStreamReader !== !1 ? (t = this._blob.slice(e.currentPos).stream().getReader(), yu?.register(e, t, e)) : t = null, this._readers.set(e, t)); e.currentPos < e.targetPos && !e.aborted;) if (t) {
			let { done: n, value: r } = await t.read();
			if (n) throw this._orchestrator.onWorkerFinished(e), Error("Blob reader stopped unexpectedly before all requested data was read.");
			if (e.aborted) break;
			this._dispatchRead(e.currentPos, e.currentPos + r.length), this._orchestrator.supplyWorkerData(e, r);
		} else {
			let t = await this._blob.slice(e.currentPos, e.targetPos).arrayBuffer();
			if (e.aborted) break;
			this._dispatchRead(e.currentPos, e.currentPos + t.byteLength), this._orchestrator.supplyWorkerData(e, new Uint8Array(t));
		}
		this._orchestrator.signalWorkerStoppedRunning(e), e.aborted && await t?.cancel().catch(() => {});
	}
	_dispose() {
		this._orchestrator.dispose();
	}
}, xu = .5 * 2 ** 20;
typeof FinalizationRegistry < "u" && new FinalizationRegistry((e) => {
	e.close();
});
var Su = class extends mu {
	constructor(e, t = {}) {
		if (!(e instanceof ReadableStream)) throw TypeError("stream must be a ReadableStream.");
		if (!t || typeof t != "object") throw TypeError("options must be an object.");
		if (t.handleUnhandledError !== void 0 && typeof t.handleUnhandledError != "function") throw TypeError("options.handleUnhandledError, when provided, must be a function.");
		if (t.maxCacheSize !== void 0 && (!nn(t.maxCacheSize) || t.maxCacheSize < 0)) throw TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
		super(), this._reader = null, this._cache = [], this._pendingSlices = [], this._currentIndex = 0, this._targetIndex = 0, this._maxRequestedIndex = 0, this._endIndex = null, this._pulling = !1, this._cacheMissErrorMessage = "Attempted to read data from an already-evicted part of the cache. With ReadableStreamSource, you must access the data more sequentially or increase the size of its cache.", this._stream = e, this._maxCacheSize = t.maxCacheSize ?? 32 * 2 ** 20, this._handleUnhandledError = t.handleUnhandledError;
	}
	_getFileSize() {
		return this._endIndex;
	}
	_read(e, t) {
		if (this._endIndex !== null && t > this._endIndex) return null;
		this._maxRequestedIndex = Math.max(this._maxRequestedIndex, t);
		let n = O(this._cache, e, (e) => e.start), r = n === -1 ? null : this._cache[n];
		if (r && r.start <= e && t <= r.end) return {
			bytes: r.bytes,
			view: r.view,
			offset: r.start
		};
		let i = e, a = [];
		if (n !== -1) for (let r = n; r < this._cache.length; r++) {
			let n = this._cache[r];
			if (n.start >= t) break;
			let o = Math.max(e, n.start);
			o > i && this._throwDueToCacheMiss();
			let s = Math.min(t, n.end);
			o < s && (a.push({
				start: o,
				bytes: n.bytes.subarray(o - n.start, s - n.start)
			}), i = s);
		}
		if (i === t) return Cu(e, t, a);
		this._currentIndex > i && this._throwDueToCacheMiss();
		let { promise: o, resolve: s, reject: c } = k();
		return this._pendingSlices.push({
			start: e,
			end: t,
			parts: a,
			resolve: s,
			reject: c
		}), this._targetIndex = Math.max(this._targetIndex, t), this._pulling || (this._pulling = !0, this._pull().catch((e) => {
			if (this._pulling = !1, this._pendingSlices.length > 0) this._pendingSlices.forEach((t) => t.reject(e)), this._pendingSlices.length = 0;
			else if (this._handleUnhandledError) this._handleUnhandledError(e);
			else throw e;
		})), o;
	}
	_throwDueToCacheMiss() {
		throw Error(this._cacheMissErrorMessage);
	}
	async _pull() {
		for (this._reader ??= this._stream.getReader(); this._currentIndex < this._targetIndex && !this._disposed;) {
			let { done: e, value: t } = await this._reader.read();
			if (e) {
				for (let e of this._pendingSlices) e.resolve(null);
				this._pendingSlices.length = 0, this._endIndex = this._currentIndex;
				break;
			}
			let n = this._currentIndex, r = this._currentIndex + t.byteLength;
			this._dispatchRead(n, r);
			for (let e = 0; e < this._pendingSlices.length; e++) {
				let i = this._pendingSlices[e], a = Math.max(n, i.start), o = Math.min(r, i.end);
				a < o && (i.parts.push({
					start: a,
					bytes: t.subarray(a - n, o - n)
				}), o === i.end && (i.resolve(Cu(i.start, i.end, i.parts)), this._pendingSlices.splice(e, 1), e--));
			}
			for (this._cache.push({
				start: n,
				end: r,
				bytes: t,
				view: C(t),
				age: 0
			}); this._cache.length > 0;) {
				let e = this._cache[0];
				if (this._maxRequestedIndex - e.end <= this._maxCacheSize) break;
				this._cache.shift();
			}
			this._currentIndex += t.byteLength;
		}
		this._pulling = !1;
	}
	_dispose() {
		for (let e of this._pendingSlices) e.reject(new tg());
		this._pendingSlices.length = 0, this._cache.length = 0, (this._reader ?? this._stream).cancel().catch(() => {});
	}
}, Cu = (e, t, n) => {
	let r = new Uint8Array(t - e);
	for (let t of n) r.set(t.bytes, t.start - e);
	return {
		bytes: r,
		view: C(r),
		offset: e
	};
}, wu = {
	none: (e, t) => ({
		start: e,
		end: t
	}),
	fileSystem: (e, t) => {
		let n = 2 ** 16;
		return e = Math.floor((e - n) / n) * n, t = Math.ceil((t + n) / n) * n, {
			start: e,
			end: t
		};
	},
	network: (e, t, n) => {
		let r = 2 ** 16;
		e = Math.max(0, Math.floor((e - r) / r) * r);
		for (let r of n) {
			let n = 8 * 2 ** 20, i = Math.max((r.startPos + r.targetPos) / 2, r.targetPos - n);
			if (wt(e, t, i, r.targetPos)) {
				let e = r.targetPos - r.startPos, i = Math.ceil((e + 1) / n) * n, a = 2 ** Math.ceil(Math.log2(e + 1)), o = Math.min(a, i);
				t = Math.max(t, r.startPos + o);
			}
		}
		return t = Math.max(t, e + xu), {
			start: e,
			end: t
		};
	}
}, Tu = class {
	constructor(e) {
		this.options = e, this.fileSize = null, this.nextAge = 0, this.workers = [], this.cache = [], this.currentCacheSize = 0, this.disposed = !1, this.queuedReads = [];
	}
	read(e, t, n, r) {
		D(!this.disposed);
		let i = this.options.prefetchProfile(e, t, this.workers), a = Math.max(i.start, n), o = Math.min(i.end, this.fileSize ?? 1e400, r);
		D(a <= e && t <= o);
		let s = null, c = O(this.cache, e, (e) => e.start), l = c === -1 ? null : this.cache[c];
		l && l.start <= e && t <= l.end && (l.age = this.nextAge++, s = {
			bytes: l.bytes,
			view: l.view,
			offset: l.start
		});
		let u = O(this.cache, a, (e) => e.start), d = s ? null : new Uint8Array(t - e), f = 0, p = a, m = [];
		if (u !== -1) {
			for (let n = u; n < this.cache.length; n++) {
				let r = this.cache[n];
				if (r.start >= o) break;
				if (r.end <= a) continue;
				let i = Math.max(a, r.start), s = Math.min(o, r.end);
				if (D(i <= s), p < i && m.push({
					start: p,
					end: i
				}), p = s, d) {
					let n = Math.max(e, r.start), i = Math.min(t, r.end);
					if (n < i) {
						let t = n - e;
						d.set(r.bytes.subarray(n - r.start, i - r.start), t), t === f && (f = i - e);
					}
				}
				r.age = this.nextAge++;
			}
			p < o && m.push({
				start: p,
				end: o
			});
		} else m.push({
			start: a,
			end: o
		});
		if (d && f >= d.length && (s = {
			bytes: d,
			view: C(d),
			offset: e
		}), m.length === 0) return D(s), s;
		let { promise: h, resolve: g, reject: _ } = k(), v = [];
		for (let n of m) {
			let r = Math.max(e, n.start), i = Math.min(t, n.end);
			r === n.start && i === n.end ? v.push(n) : r < i && v.push({
				start: r,
				end: i
			});
		}
		let y = d && {
			start: e,
			bytes: d,
			holes: v,
			resolve: g,
			reject: _
		};
		e: for (let e of m) {
			for (let t of this.workers) if (this.checkHoleAgainstWorker(t, e, y ? [y] : [])) {
				this.checkQueuedReadsAgainstWorker(t);
				continue e;
			}
			let t = e.end < o || this.fileSize !== null, n = this.createWorker(e.start, e.end, t);
			if (n) y && (n.pendingSlices = [y]), this.runWorker(n);
			else {
				let n = O(this.queuedReads, e.start, (e) => e.hole.start), r = n === -1 ? null : this.queuedReads[n];
				for (r && e.start <= r.hole.end ? (r.hole.end = Math.max(r.hole.end, e.end), r.strictTarget &&= t, y && r.pendingSlices.push(y)) : (n++, r = {
					hole: {
						start: e.start,
						end: e.end
					},
					strictTarget: t,
					pendingSlices: y ? [y] : [],
					age: this.nextAge++
				}, this.queuedReads.splice(n, 0, r)); n + 1 < this.queuedReads.length;) {
					let e = this.queuedReads[n + 1];
					if (e.hole.start > r.hole.end) break;
					r.hole.end = Math.max(r.hole.end, e.hole.end), r.pendingSlices.push(...e.pendingSlices), r.strictTarget &&= e.strictTarget, r.age = Math.min(r.age, e.age), this.queuedReads.splice(n + 1, 1);
				}
			}
		}
		return s ? h.catch((e) => {
			if (!this.disposed) {
				if (this.options.handleUnhandledError) this.options.handleUnhandledError(e);
				else throw e;
			}
		}) : (D(d), s = h.then((t) => t && {
			bytes: t,
			view: C(t),
			offset: e
		})), s;
	}
	checkHoleAgainstWorker(e, t, n) {
		if (wt(t.start - 2 ** 17, t.start, e.currentPos, e.targetPos)) {
			e.targetPos = Math.max(e.targetPos, t.end);
			for (let t = 0; t < n.length; t++) {
				let r = n[t];
				e.pendingSlices.includes(r) || e.pendingSlices.push(r);
			}
			return e.running || this.runWorker(e), !0;
		}
		return !1;
	}
	checkQueuedReadsAgainstWorker(e) {
		let t = !1;
		for (let n = 0; n < this.queuedReads.length; n++) {
			let r = this.queuedReads[n];
			if (this.checkHoleAgainstWorker(e, r.hole, r.pendingSlices)) this.queuedReads.splice(n, 1), n--, t = !0;
			else if (t) break;
		}
	}
	createWorker(e, t, n) {
		if (this.workers.length >= this.options.maxWorkerCount) {
			let e = null, t = null;
			for (let n = 0; n < this.workers.length; n++) {
				let r = this.workers[n];
				!r.running && r.pendingSlices.length === 0 && (!e || r.age < e.age) && (t = n, e = r);
			}
			if (e) D(t !== null), D(e.pendingSlices.length === 0), this.workers.splice(t, 1), this.options.onIdleWorkerRemoved?.(e);
			else return null;
		}
		let r = {
			startPos: e,
			currentPos: e,
			targetPos: t,
			strictTarget: n,
			running: !1,
			aborted: this.disposed,
			pendingSlices: [],
			age: this.nextAge++
		};
		return this.workers.push(r), r;
	}
	runWorker(e) {
		D(!e.running), D(e.currentPos < e.targetPos), e.running = !0, e.age = this.nextAge++, this.options.runWorker(e).catch((t) => {
			if (e.running = !1, e.pendingSlices.length > 0) e.pendingSlices.forEach((e) => e.reject(t)), e.pendingSlices.length = 0;
			else if (!e.aborted && !this.disposed) {
				if (this.options.handleUnhandledError) this.options.handleUnhandledError(t);
				else throw t;
			}
		}).finally(() => {
			if (!e.running && this.queuedReads.length > 0) {
				let e = 0;
				for (let t = 1; t < this.queuedReads.length; t++) this.queuedReads[t].age < this.queuedReads[e].age && (e = t);
				let t = this.queuedReads[e], n = this.createWorker(t.hole.start, t.hole.end, t.strictTarget);
				if (!n) return;
				this.queuedReads.splice(e, 1), n.pendingSlices = t.pendingSlices, this.runWorker(n);
			}
		});
	}
	supplyWorkerData(e, t) {
		D(!e.aborted);
		let n = e.currentPos, r = n + t.length;
		this.insertIntoCache({
			start: n,
			end: r,
			bytes: t,
			view: C(t),
			age: this.nextAge++
		}), e.currentPos += t.length, e.currentPos > e.targetPos && (e.targetPos = e.currentPos, this.checkQueuedReadsAgainstWorker(e));
		for (let i = 0; i < e.pendingSlices.length; i++) {
			let a = e.pendingSlices[i], o = Math.max(n, a.start), s = Math.min(r, a.start + a.bytes.length);
			o < s && a.bytes.set(t.subarray(o - n, s - n), o - a.start);
			for (let e = 0; e < a.holes.length; e++) {
				let t = a.holes[e];
				n <= t.start && r > t.start && (t.start = r), t.end <= t.start && (a.holes.splice(e, 1), e--);
			}
			a.holes.length === 0 && (a.resolve(a.bytes), e.pendingSlices.splice(i, 1), i--);
		}
		for (let t = 0; t < this.workers.length; t++) {
			let i = this.workers[t];
			e === i || i.running || wt(n, r, i.currentPos, i.targetPos) && (this.workers.splice(t, 1), this.options.onIdleWorkerRemoved?.(i), t--);
		}
	}
	supplyFileSize(e) {
		D(this.fileSize === null), this.fileSize = e;
		for (let t of this.workers) {
			t.targetPos = Math.min(t.targetPos, e), t.strictTarget = !0;
			for (let n = 0; n < t.pendingSlices.length; n++) {
				let r = t.pendingSlices[n];
				for (let i of r.holes) if (i.end > e) {
					r.resolve(null), t.pendingSlices.splice(n, 1), n--;
					break;
				}
			}
		}
		for (let t = 0; t < this.queuedReads.length; t++) {
			let n = this.queuedReads[t];
			for (let t = 0; t < n.pendingSlices.length; t++) {
				let r = n.pendingSlices[t];
				r.start + r.bytes.length > e && (r.resolve(null), n.pendingSlices.splice(t, 1), t--);
			}
			n.hole.start >= e ? (this.queuedReads.splice(t, 1), t--) : (n.hole.end = Math.min(n.hole.end, e), n.strictTarget = !0);
		}
	}
	signalWorkerStoppedRunning(e) {
		e.running = !1, e.aborted || (e.pendingSlices.length = 0);
	}
	onWorkerFinished(e) {
		let t = this.workers.indexOf(e);
		D(t !== -1), e.running = !1, this.workers.splice(t, 1), this.options.onIdleWorkerRemoved?.(e), this.fileSize === null && this.supplyFileSize(e.currentPos);
		for (let t of e.pendingSlices) t.start + t.bytes.length > e.currentPos && t.resolve(null);
	}
	insertIntoCache(e) {
		if (this.options.maxCacheSize === 0) return;
		let t = O(this.cache, e.start, (e) => e.start) + 1;
		if (t > 0) {
			let n = this.cache[t - 1];
			if (n.end >= e.end) return;
			if (n.end > e.start) {
				let r = new Uint8Array(e.end - n.start);
				r.set(n.bytes, 0), r.set(e.bytes, e.start - n.start), this.currentCacheSize += e.end - n.end, n.bytes = r, n.view = C(r), n.end = e.end, t--, e = n;
			} else this.cache.splice(t, 0, e), this.currentCacheSize += e.bytes.length;
		} else this.cache.splice(t, 0, e), this.currentCacheSize += e.bytes.length;
		for (let n = t + 1; n < this.cache.length; n++) {
			let t = this.cache[n];
			if (e.end <= t.start) break;
			if (e.end >= t.end) {
				this.cache.splice(n, 1), this.currentCacheSize -= t.bytes.length, n--;
				continue;
			}
			let r = new Uint8Array(t.end - e.start);
			r.set(e.bytes, 0), r.set(t.bytes, t.start - e.start), this.currentCacheSize -= e.end - t.start, e.bytes = r, e.view = C(r), e.end = t.end, this.cache.splice(n, 1);
			break;
		}
		for (; this.currentCacheSize > this.options.maxCacheSize;) {
			let e = 0, t = this.cache[0];
			for (let n = 1; n < this.cache.length; n++) {
				let r = this.cache[n];
				r.age < t.age && (e = n, t = r);
			}
			if (this.currentCacheSize - t.bytes.length <= this.options.maxCacheSize) break;
			this.cache.splice(e, 1), this.currentCacheSize -= t.bytes.length;
		}
	}
	dispose() {
		for (let e of this.workers) {
			for (let t of e.pendingSlices) t.reject(new tg());
			e.pendingSlices.length = 0, e.aborted = !0, e.running || this.options.onIdleWorkerRemoved?.(e);
		}
		for (let e of this.queuedReads) for (let t of e.pendingSlices) t.reject(new tg());
		this.workers.length = 0, this.cache.length = 0, this.queuedReads.length = 0, this.disposed = !0;
	}
}, Eu = class extends mu {
	constructor(e, t, n) {
		if (super(), this._ref = null, this._removeReadListener = null, e._disposed) throw Error("Cannot create a slice of a disposed source.");
		this._baseSource = e, this._offset = t, this._length = n ?? null;
	}
	_getFileSize() {
		if (this._length !== null) return this._length;
		let e = this._baseSource._getFileSize();
		return e == null ? e : Math.max(e - this._offset, 0);
	}
	_read(e, t, n, r) {
		if (this._length !== null && t > this._length) return null;
		let i = this._baseSource._getFileSize(), a = typeof i == "number" && this._offset + t > i ? null : this._baseSource._read(this._offset + e, this._offset + t, this._offset + n, this._offset + Math.min(r, this._length ?? 1e400)), o = (e) => {
			if (!e) {
				if (this._length !== null) {
					let e = this._offset + this._length;
					throw Error(`Underlying data too short, expected a length of at least ${e} bytes.`);
				}
				return null;
			}
			return e.offset -= this._offset, e;
		};
		return M(a) ? a.then(o) : o(a);
	}
	_dispose() {
		this._ref?.free(), this._removeReadListener?.();
	}
	ref() {
		return this._ref || (this._ref = this._baseSource.ref(), this._removeReadListener = this._baseSource.on("read", ({ start: e, end: t }) => {
			let n = Math.max(e - this._offset, 0), r = Math.min(t - this._offset, this._length ?? 1e400);
			n < r && this._dispatchRead(n, r);
		})), super.ref();
	}
}, ed = function(e, t, n) {
	if (t != null) {
		if (typeof t != "object" && typeof t != "function") throw TypeError("Object expected.");
		var r, i;
		if (n) {
			if (!Symbol.asyncDispose) throw TypeError("Symbol.asyncDispose is not defined.");
			r = t[Symbol.asyncDispose];
		}
		if (r === void 0) {
			if (!Symbol.dispose) throw TypeError("Symbol.dispose is not defined.");
			r = t[Symbol.dispose], n && (i = r);
		}
		if (typeof r != "function") throw TypeError("Object not disposable.");
		i && (r = function() {
			try {
				i.call(this);
			} catch (e) {
				return Promise.reject(e);
			}
		}), e.stack.push({
			value: t,
			dispose: r,
			async: n
		});
	} else n && e.stack.push({ async: !0 });
	return t;
}, td = (function(e) {
	return function(t) {
		function n(n) {
			t.error = t.hasError ? new e(n, t.error, "An error was suppressed during disposal.") : n, t.hasError = !0;
		}
		var r, i = 0;
		function a() {
			for (; r = t.stack.pop();) try {
				if (!r.async && i === 1) return i = 0, t.stack.push(r), Promise.resolve().then(a);
				if (r.dispose) {
					var e = r.dispose.call(r.value);
					if (r.async) return i |= 2, Promise.resolve(e).then(a, function(e) {
						return n(e), a();
					});
				} else i |= 1;
			} catch (e) {
				n(e);
			}
			if (i === 1) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
			if (t.hasError) throw t.error;
		}
		return a();
	};
})(typeof SuppressedError == "function" ? SuppressedError : function(e, t, n) {
	var r = Error(n);
	return r.name = "SuppressedError", r.error = e, r.suppressed = t, r;
}), nd = /^0[xX][0-9a-fA-F]+$/, rd = /^data:.*;base64,/i, id = 1e9, ad = class extends su {
	constructor(e, t, n, r) {
		super(e.input, t, n), this.segments = [], this.nextLines = null, this.currentUpdateSegmentsPromise = null, this.streamHasEnded = !1, this.neverRemovesSegments = !1, this.lastSegmentUpdateTime = -1e400, this.refreshInterval = 5, this.segmentTimestampOffsetPromise = null, this.rootPath = t, this.demuxer = e, this.nextLines = r;
	}
	runUpdateSegments() {
		return this.currentUpdateSegmentsPromise ??= (async () => {
			try {
				let e = this.getRemainingWaitTimeMs();
				e > 0 && await fn(e), this.lastSegmentUpdateTime = performance.now(), await this.updateSegments();
			} finally {
				this.currentUpdateSegmentsPromise = null;
			}
		})();
	}
	getRemainingWaitTimeMs() {
		let e = performance.now() - this.lastSegmentUpdateTime, t = Math.max(0, 1e3 * this.refreshInterval - e);
		return t <= 50 ? 0 : t;
	}
	async updateSegments() {
		let e = this.nextLines;
		if (this.nextLines = null, !e) {
			let t = {
				stack: [],
				error: void 0,
				hasError: !1
			};
			try {
				let n = ed(t, await this.demuxer.input._getSourceUncached({
					path: this.rootPath,
					isRoot: !1
				}), !1), r = new ng(n.source), i = r.requestSliceRange(0, 0, 64);
				if (M(i) && (i = await i), i && !E.decode(B(i, i.length)).trimStart().startsWith("#EXTM3U")) throw Error("Invalid M3U8 file; expected first line to be #EXTM3U.");
				let a = await r.requestEntireFile();
				D(a), e = vg(a, a.length, { ignore: tu }), n.source instanceof gu && (this.rootPath = n.source.rootPath);
			} catch (e) {
				t.error = e, t.hasError = !0;
			} finally {
				td(t);
			}
		}
		let t = this.input._formatOptions.hls?.offsetTimestampsByDateTime !== !1 && (this.segments.length === 0 || this.segments[0].unixEpochTimestamp === this.segments[0].timestamp), n = new ou(this.rootPath, this.demuxer.hasMasterPlaylist ? this.demuxer.masterPlaylistVariables : null), r = !1, i = 0, a = null, o = null, s = null, c = 0, l = 0, u = null, d = null, f = null, p = null, m = null, h = g(this.segments) ?? null, _ = (e) => {
			let t = e.indexOf("@"), n = Number(t === -1 ? e : e.slice(0, t));
			if (!Number.isInteger(n) || n < 0) throw Error(`Invalid #EXT-X-BYTERANGE length '${e}'.`);
			let r = null;
			if (t !== -1 && (r = Number(e.slice(t + 1)), !Number.isInteger(r) || r < 0)) throw Error(`Invalid #EXT-X-BYTERANGE offset '${e}'.`);
			return {
				length: n,
				offset: r
			};
		}, v = (e) => {
			if (c = e, h && (D(h.sequenceNumber !== null), h.sequenceNumber < e)) {
				let t = (e - h.sequenceNumber) * h.duration;
				i = h.timestamp + t, u = h.firstSegment ?? h, d = h.initSegment, m = h.lastProgramDateTimeSeconds, a = h.unixEpochTimestamp === null ? null : h.unixEpochTimestamp + t, h = null;
			}
		};
		for (let g = 0; g < e.length; g++) {
			let y = e[g];
			if (r) {
				if (!y.startsWith("#")) {
					if (!h) {
						if (o === null) throw Error("Invalid M3U8 file; a segment must be preceded by an #EXTINF tag.");
						let e = s;
						if (e && e.method === "AES-128" && !e.iv) {
							let t = /* @__PURE__ */ new Uint8Array(16), n = C(t);
							n.setUint32(8, Math.floor(c / 2 ** 32)), n.setUint32(12, c), e = {
								...e,
								iv: t
							};
						}
						let t = {
							path: rn(this.rootPath, n.substitute(y)),
							offset: p?.offset ?? 0,
							length: p?.length ?? null
						};
						u && u.discontinuityNumber !== l && (u = null);
						let r = {
							index: this.segments.length,
							timestamp: i,
							unixEpochTimestamp: a,
							discontinuityNumber: l,
							firstSegment: u,
							sequenceNumber: c,
							location: t,
							duration: o,
							encryption: e,
							initSegment: d,
							lastProgramDateTimeSeconds: m
						};
						u ??= r, i += o, a !== null && (a += o), this.segments.push(r);
					}
					o = null, p === null ? f = null : p = null, v(c + 1);
				}
				if (y.startsWith("#EXTINF:")) {
					if (h) continue;
					let e = y.slice(vl.length), t = e.indexOf(","), n = t === -1 ? e : e.slice(0, t), r = Number(n);
					if (!Number.isFinite(r) || r < 0 || r > id) throw Error(`Invalid #EXTINF tag duration '${n}'.`);
					o = r;
				} else if (y.startsWith("#EXT-X-DEFINE:")) n.define(y.slice(_l.length));
				else if (y.startsWith("#EXT-X-MAP:")) {
					let e = new nu(y.slice(yl.length), n), t = e.get("uri");
					if (!t) throw Error("Invalid #EXT-X-MAP tag; missing URI attribute.");
					let r = e.get("byterange"), o = null;
					if (r !== null && (o = _(r)), o && o.offset === null) throw Error("Invalid #EXT-X-MAP tag; BYTERANGE attribute must have a specified offset.");
					if (!h) {
						let e = {
							path: rn(this.rootPath, t),
							offset: o?.offset ?? 0,
							length: o?.length ?? null
						};
						if (s?.method === "AES-128" && !s.iv) throw Error("IV attribute must be set on #EXT-X-KEY tag preceding the #EXT-X-MAP tag.");
						d = {
							index: -1,
							timestamp: i,
							unixEpochTimestamp: a,
							discontinuityNumber: l,
							firstSegment: null,
							sequenceNumber: null,
							location: e,
							duration: 0,
							encryption: s,
							initSegment: null,
							lastProgramDateTimeSeconds: m
						};
					}
				} else if (y.startsWith("#EXT-X-KEY:")) {
					let e = new nu(y.slice(bl.length), n), t = e.get("method");
					if (t === "NONE") s = null;
					else if (t === "AES-128") {
						let t = e.get("uri");
						if (!t) throw Error("Invalid #EXT-X-KEY: AES-128 requires a URI attribute.");
						let n = null, r = e.get("iv");
						if (r) {
							if (!nd.test(r)) throw Error(`Unsupported IV format '${r}'.`);
							let e = r.slice(2);
							e = e.padStart(32, "0"), e = e.slice(-32), n = /* @__PURE__ */ new Uint8Array(16);
							for (let t = 0; t < 16; t++) {
								let r = 2 * t;
								n[t] = parseInt(e.slice(r, r + 2), 16);
							}
						}
						let i = e.get("keyformat") ?? "identity";
						if (i !== "identity") throw Error("For AES-128 encryption, only the 'identity' KEYFORMAT is currently supported. If you think other formats should be supported, please raise an issue.");
						s = {
							method: "AES-128",
							keyUri: rn(this.rootPath, t),
							iv: n,
							keyFormat: i
						};
					} else if (t === "SAMPLE-AES" || t === "SAMPLE-AES-CTR") {
						let n = e.get("uri");
						if (!n) throw Error(`Invalid #EXT-X-KEY: ${t} requires a URI attribute.`);
						if ((e.get("keyformat") ?? "identity") === "identity") throw Error("For SAMPLE-AES and SAMPLE-AES-CTR encryption, the 'identity' KEYFORMAT is not supported. If you think this format should be supported, please raise an issue.");
						let r = null;
						if (rd.test(n)) {
							let e = n.indexOf(","), t = Et(n.slice(e + 1));
							if (t.length >= 8 && t[4] === 112 && t[5] === 115 && t[6] === 115 && t[7] === 104) {
								let e = C(t).getUint32(0);
								r = ii(t.subarray(8, Math.min(e, t.length)));
							}
						}
						s = {
							method: t,
							psshBox: r
						};
					} else throw Error(`Unsupported encryption method '${t}'. If you think this method should be supported, please raise an issue.`);
				} else if (y.startsWith("#EXT-X-MEDIA-SEQUENCE:")) {
					let e = y.slice(xl.length), t = Number(e);
					if (!Number.isSafeInteger(t) || t < 0) throw Error(`Invalid EXT-X-MEDIA-SEQUENCE value '${e}'.`);
					v(t);
				} else if (y.startsWith("#EXT-X-BYTERANGE:")) {
					let e = _(y.slice(Sl.length));
					if (e.offset === null) {
						if (f === null) throw Error("Invalid M3U8 file; #EXT-X-BYTERANGE without offset requires a previous byte range.");
						e.offset = f;
					}
					p = e, f = e.offset + e.length;
				} else if (y.startsWith("#EXT-X-PROGRAM-DATE-TIME:")) {
					if (h) continue;
					let e = y.slice(Cl.length), n = Date.parse(e);
					if (!Number.isFinite(n)) continue;
					let r = n / 1e3;
					if (m === r) continue;
					if (m === null && this.segments.length > 0) {
						let e = r - i;
						for (let n of this.segments) n.unixEpochTimestamp = n.timestamp + e, t && (n.timestamp = n.unixEpochTimestamp);
					}
					a = m = r, t && (i = r);
				} else if (y === "#EXT-X-DISCONTINUITY") u = null, l++;
				else if (y.startsWith("#EXT-X-DISCONTINUITY-SEQUENCE:")) {
					let e = y.slice(wl.length), t = Number(e);
					if (!Number.isSafeInteger(t) || t < 0) throw Error(`Invalid EXT-X-DISCONTINUITY-SEQUENCE value '${e}'.`);
					l = t;
				} else if (y.startsWith("#EXT-X-TARGETDURATION:")) {
					let e = y.slice(Tl.length), t = Number(e);
					if (!Number.isFinite(t) || t < 0 || t > id) throw Error(`Invalid EXT-X-TARGETDURATION value '${e}'.`);
					this.refreshInterval = j(t, .5, 3600);
				} else if (y === "#EXT-X-I-FRAMES-ONLY") this.hasOnlyKeyPackets = !0;
				else if (y === "#EXT-X-ENDLIST") {
					this.streamHasEnded = !0;
					break;
				} else if (y.startsWith("#EXT-X-PLAYLIST-TYPE:")) {
					let e = y.slice(El.length).toLowerCase();
					e === "vod" && (this.streamHasEnded = !0), (e === "vod" || e === "event") && (this.neverRemovesSegments = !0);
				}
			} else {
				if (y !== "#EXTM3U") throw Error("Invalid M3U8 file; expected first line to be #EXTM3U.");
				r = !0;
			}
		}
		if (!r) throw Error("Invalid M3U8 file; no #EXTM3U header.");
	}
	async getFirstSegment() {
		return this.segments.length === 0 && !this.streamHasEnded && await this.runUpdateSegments(), this.segments[0] ?? null;
	}
	async getSegmentAt(e, t) {
		this.segments.length === 0 && !this.streamHasEnded && !(t.skipLiveWait && this.getRemainingWaitTimeMs() > 0) && await this.runUpdateSegments();
		let n = e - (this.learnedSegmentTimestampOffset ?? 0), r = !!t.skipLiveWait && this.getRemainingWaitTimeMs() > 0;
		for (;;) {
			let e = O(this.segments, n, (e) => e.timestamp);
			if (e === -1) return null;
			if (e < this.segments.length - 1 || this.streamHasEnded || r) return this.segments[e];
			let i = this.segments[e];
			if (n < i.timestamp + i.duration) return i;
			await this.runUpdateSegments(), t.skipLiveWait && (r = !0);
		}
	}
	async getNextSegment(e, t) {
		let n = e.index;
		D(n !== -1);
		let r = n + 1, i = !!t.skipLiveWait && this.getRemainingWaitTimeMs() > 0;
		for (;;) {
			if (r < this.segments.length) return this.segments[r];
			if (this.streamHasEnded || i) return null;
			await this.runUpdateSegments(), t.skipLiveWait && (i = !0);
		}
	}
	async getPreviousSegment(e) {
		let t = e.index;
		return D(t !== -1), this.segments[t - 1] ?? null;
	}
	getInputForSegment(e) {
		let t = e, n = this.inputCache.find((e) => e.segment === t);
		if (n) return n.age = this.nextInputCacheAge++, n.input;
		let r = null;
		t.initSegment ? (r = this.getInputForSegment(t.initSegment)).getTracks().catch(() => {}) : t.firstSegment && (r = this.getInputForSegment(t.firstSegment));
		let i = {
			...this.input._formatOptions,
			isobmff: {
				...this.input._formatOptions.isobmff,
				resolveKeyId: this.input._formatOptions.isobmff?.resolveKeyId && ((e) => {
					if (!t.encryption || t.encryption.method !== "SAMPLE-AES" && t.encryption.method !== "SAMPLE-AES-CTR" || !t.encryption.psshBox) return this.input._formatOptions.isobmff.resolveKeyId(e);
					let n = e.psshBoxes, { psshBox: r } = t.encryption;
					return (r.keyIds === null || r.keyIds.includes(e.keyId)) && !n.some((e) => ai(e, r)) && (n = [...n, r]), this.input._formatOptions.isobmff.resolveKeyId({
						...e,
						psshBoxes: n
					});
				})
			}
		}, a = new Eh({
			source: new vu(t.location.path, async (e) => {
				D(e.isRoot);
				let n = {
					...e,
					isRoot: !1
				}, r, i = t.location.offset > 0 || t.location.length !== null;
				if (!t.encryption || t.encryption.method === "SAMPLE-AES" || t.encryption.method === "SAMPLE-AES-CTR") {
					if (r = await this.input._getSourceCached(n), i) {
						let e = r.source.slice(t.location.offset, t.location.length ?? void 0).ref();
						r.free(), r = e;
					}
				} else if (t.encryption.method === "AES-128") {
					let e = t.encryption;
					D(e.iv);
					let a = await this.input._getSourceCached(n);
					if (i) {
						let e = a.source.slice(t.location.offset, t.location.length ?? void 0).ref();
						a.free(), a = e;
					}
					r = new Su(Ci(new ng(a.source), async () => {
						let t = {
							stack: [],
							error: void 0,
							hasError: !1
						};
						try {
							let n = await new ng(ed(t, await this.input._getSourceCached({
								path: e.keyUri,
								isRoot: !1
							}, 2), !1).source).requestSlice(0, 16);
							if (!n) throw Error("Invalid AES-128 key; expected at least 16 bytes of data.");
							return {
								key: B(n, 16),
								iv: e.iv
							};
						} catch (e) {
							t.error = e, t.hasError = !0;
						} finally {
							td(t);
						}
					}, () => {
						a.free();
					})).ref();
				} else D(!1);
				return r;
			}),
			formats: this.input._formats.filter((e) => !(e instanceof tf)),
			initInput: r ?? void 0,
			formatOptions: i
		});
		if (a._onFormatDetermined = (e) => {
			if ((t.encryption?.method === "SAMPLE-AES" || t.encryption?.method === "SAMPLE-AES-CTR") && !e._isIsobmff) throw Error("The SAMPLE-AES and SAMPLE-AES-CTR encryption methods are currently only supported for ISOBMFF files.");
		}, this.inputCache.push({
			segment: t,
			input: a,
			age: this.nextInputCacheAge++
		}), this.inputCache.length > 4) {
			let e = sn(this.inputCache, (e) => e.age);
			D(e !== -1), this.inputCache.splice(e, 1);
		}
		return a;
	}
	async getLiveRefreshInterval() {
		return !this.streamHasEnded && this.getRemainingWaitTimeMs() === 0 && await this.runUpdateSegments(), this.streamHasEnded ? null : this.refreshInterval;
	}
	getMediaOffsetForDiscontinuity(e) {
		return this.demuxer.getMediaOffsetForDiscontinuity(e);
	}
	getFirstSegmentTimestampOffset() {
		return this.segmentTimestampOffsetPromise ??= (async () => {
			let e = this.demuxer.getReferenceSegmentedInput();
			if (this === e) return 0;
			let [t, n] = await Promise.all([this.getFirstSegment(), e.getFirstSegment()]);
			if (D(t), n && (this.listsAllSegments() && e.listsAllSegments() || t.unixEpochTimestamp === t.timestamp && n.unixEpochTimestamp === n.timestamp)) return 0;
			let r = this.getInputForSegment(t);
			if (this.getMediaOffsetForDiscontinuity(t.discontinuityNumber).catch(() => {}), await this.getRawTimestampOffset(r) === null) return 0;
			let i = await cu(r);
			if (i === null) throw Error("The playlist's first segment contains no media.");
			let a = i + await this.getMediaOffset(t, r) - t.timestamp;
			return this.learnedSegmentTimestampOffset ??= a, a;
		})();
	}
	listsAllSegments() {
		return this.segments[0].sequenceNumber === 0 || this.neverRemovesSegments;
	}
	async getRawTimestampOffset(e) {
		if ((await e.getFormat()).supportsTimestampedMediaData) return 0;
		let t = (await e.getMetadataTags()).raw?.PRIV;
		for (let n of pn(t)) {
			if (!(n instanceof Uint8Array) || n.length !== 53 || E.decode(n.subarray(0, 44)) !== "com.apple.streaming.transportStreamTimestamp" || n[44] !== 0) continue;
			let t = C(n), r = t.getUint32(eu.length + 1), i = t.getUint32(eu.length + 5);
			if (r > 1) continue;
			let a = 2 ** 32 * r + i;
			return wc(a, Cc(a)) / hc - await e.getFirstTimestamp();
		}
		return null;
	}
	getTimestampWrapPeriod() {
		return gc / hc;
	}
}, od = 256, sd = 256, cd = class extends ei {
	constructor(e) {
		super(e), this.metadataPromise = null, this.trackBackings = null, this.internalTracks = null, this.segmentedInputs = [], this.hasMasterPlaylist = !0, this.masterPlaylistVariables = null, this.mediaOffsets = /* @__PURE__ */ new Map();
	}
	readMetadata() {
		return this.metadataPromise ??= (async () => {
			D(this.input._rootSource instanceof gu);
			let e = await this.input._reader.requestEntireFile();
			D(e);
			let t = vg(e, e.length, { ignore: tu }), { rootPath: n } = this.input._rootSource, r = new ou(n, null), i = [], a = [];
			for (let e = 1; e < t.length; e++) {
				let o = t[e];
				if (o.startsWith("#EXT-X-DEFINE:")) r.define(o.slice(_l.length));
				else if (o.startsWith("#EXT-X-STREAM-INF:")) {
					let a = e, s = t[++e];
					if (s === void 0) throw Error("Incorrect M3U8 file; a line must follow the #EXT-X-STREAM-INF tag.");
					s = r.substitute(s);
					let c = rn(n, s), l = new nu(o.slice(ml.length), r);
					if (l.getAsNumber("bandwidth") === null) throw Error("Invalid M3U8 file; #EXT-X-STREAM-INF tag requires a BANDWIDTH attribute with a valid numerical value.");
					i.push({
						fullPath: c,
						attributes: l,
						lineNumber: a,
						hasOnlyKeyPackets: !1
					});
				} else if (o.startsWith("#EXT-X-I-FRAME-STREAM-INF:")) {
					let t = new nu(o.slice(hl.length), r), a = t.get("uri");
					if (a === null) throw Error("Invalid M3U8 file; #EXT-X-I-FRAME-STREAM-INF tag requires a URI attribute.");
					if (t.getAsNumber("bandwidth") === null) throw Error("Invalid M3U8 file; #EXT-X-I-FRAME-STREAM-INF tag requires a BANDWIDTH attribute with a valid numerical value.");
					let s = rn(n, a);
					i.push({
						fullPath: s,
						attributes: t,
						lineNumber: e,
						hasOnlyKeyPackets: !0
					});
				} else if (o.startsWith("#EXT-X-MEDIA:")) {
					let t = new nu(o.slice(gl.length), r);
					if (t.get("type") === null) throw Error("Invalid M3U8 file; #EXT-X-MEDIA tag requires a TYPE attribute.");
					if (t.get("group-id") === null) throw Error("Invalid M3U8 file; #EXT-X-MEDIA tag requires a GROUP-ID attribute.");
					let i = null, s = t.get("uri");
					s !== null && (i = rn(n, s)), a.push({
						fullPath: i,
						attributes: t,
						lineNumber: e
					});
				} else if (o.startsWith("#EXTINF:")) {
					let e = new ad(this, n, null, t);
					this.segmentedInputs = [e], this.hasMasterPlaylist = !1, this.trackBackings = await e.getTrackBackings();
					return;
				}
			}
			if (i.length > od || a.length > sd) throw Error("Unsupported M3U8 file; too many variant streams or media tags.");
			this.masterPlaylistVariables = r;
			let o = await Promise.all(i.map(async (e, t) => {
				let r = [], i = e.attributes.get("codecs"), o;
				if (i) o = i.split(",").map((e) => e.trim());
				else {
					let t = await this.getSegmentedInputForPath(e.fullPath).getTrackBackings(), n = await Promise.all(t.map(async (e) => ({
						track: e,
						codec: await e.getCodec()
					})));
					o = await Promise.all(n.filter((e) => e.codec !== null).map((e) => e.track.getDecoderConfig().then((e) => e.codec)));
				}
				let s = e.attributes.get("video"), c = e.attributes.get("audio"), l = o.some((e) => bv.includes(xy(e))), u = o.some((e) => Cv.includes(xy(e)));
				if (s !== null && !l) {
					let e = a.find((e) => {
						let t = e.attributes.get("group-id"), n = e.attributes.get("type");
						return t === s && n.toLowerCase() === "video";
					});
					e: if (e) {
						let t = e.attributes.get("uri");
						if (t === null) break e;
						let r = rn(n, t), i = (await this.getSegmentedInputForPath(r).getTrackBackings()).find((e) => e.getType() === "video");
						if (!i || await i.getCodec() === null) break e;
						let a = await i.getDecoderConfig().then((e) => e?.codec ?? null);
						D(a !== null), o.push(a);
					}
				}
				if (c !== null && !u) {
					let e = a.find((e) => {
						let t = e.attributes.get("group-id"), n = e.attributes.get("type");
						return t === c && n.toLowerCase() === "audio";
					});
					e: if (e) {
						let t = e.attributes.get("uri");
						if (t === null) break e;
						let r = rn(n, t), i = (await this.getSegmentedInputForPath(r).getTrackBackings()).find((e) => e.getType() === "audio");
						if (!i || await i.getCodec() === null) break e;
						let a = await i.getDecoderConfig().then((e) => e?.codec ?? null);
						D(a !== null), o.push(a);
					}
				}
				o = [...new Set(o)];
				let d = e.attributes.getAsNumber("bandwidth");
				D(d !== null);
				let f = e.attributes.getAsNumber("average-bandwidth"), p = e.attributes.get("name"), m = async (e, t, n) => {
					let r = new Set(e.map((e) => xy(e)));
					if (r.size === 1) {
						let [t] = r;
						return D(t), {
							codec: t,
							fullCodecString: e.length === 1 ? e[0] : null
						};
					}
					let i = (await this.getSegmentedInputForPath(t).getTrackBackings()).filter((e) => e.getType() === n);
					if (i.length !== 1) throw Error(`Unsupported M3U8 file; a variant stream lists several ${n} codecs, but its media doesn't contain exactly one ${n} track.`);
					let a = await i[0].getCodec();
					if (a === null) return null;
					let o = await i[0].getDecoderConfig();
					return D(o), {
						codec: a,
						fullCodecString: o.codec
					};
				}, h = o.filter((e) => bv.includes(xy(e))), g = o.filter((e) => Cv.includes(xy(e)));
				for (let n of o) if (n === h[0]) {
					let n = a.filter((e) => e.attributes.get("group-id") === s && e.attributes.get("type").toLowerCase() === "video");
					if (n.length === 0) {
						let n = e.attributes.get("resolution"), i = null, a = null;
						if (n) {
							let e = n.match(/^(\d+)x(\d+)$/);
							e && (i = Number(e[1]), a = Number(e[2]));
						}
						let o = await m(h, e.fullPath, "video");
						o && r.push({
							demuxer: this,
							backingTrack: null,
							default: !0,
							autoselect: !0,
							languageCode: "und",
							lineNumber: e.lineNumber,
							fullPath: e.fullPath,
							codec: o.codec,
							fullCodecString: o.fullCodecString,
							pairingMask: 1n << BigInt(t),
							peakBitrate: d,
							averageBitrate: f,
							name: p,
							hasOnlyKeyPackets: e.hasOnlyKeyPackets,
							info: {
								type: "video",
								width: i,
								height: a
							}
						});
					} else {
						let i = await Promise.all(n.map((t) => m(h, t.fullPath ?? e.fullPath, "video")));
						for (let a = 0; a < n.length; a++) {
							let o = n[a], s = i[a];
							if (!s) continue;
							let c = o.attributes.get("resolution") ?? e.attributes.get("resolution"), l = null, u = null;
							if (c) {
								let e = c.match(/^(\d+)x(\d+)$/);
								e && (l = Number(e[1]), u = Number(e[2]));
							}
							r.push({
								demuxer: this,
								backingTrack: null,
								default: fd(o.attributes),
								autoselect: fd(o.attributes) || pd(o.attributes),
								languageCode: md(o.attributes.get("language")),
								lineNumber: o.lineNumber,
								fullPath: o.fullPath ?? e.fullPath,
								codec: s.codec,
								fullCodecString: s.fullCodecString,
								pairingMask: 1n << BigInt(t),
								peakBitrate: o.fullPath === null ? d : null,
								averageBitrate: o.fullPath === null ? f : null,
								name: o.attributes.get("name"),
								hasOnlyKeyPackets: e.hasOnlyKeyPackets,
								info: {
									type: "video",
									width: l,
									height: u
								}
							});
						}
					}
				} else if (n === g[0]) {
					let n = a.filter((e) => e.attributes.get("group-id") === c && e.attributes.get("type").toLowerCase() === "audio");
					if (n.length === 0) {
						let n = await m(g, e.fullPath, "audio");
						if (n) {
							let i = e.attributes.get("channels");
							r.push({
								demuxer: this,
								backingTrack: null,
								default: !0,
								autoselect: !0,
								languageCode: "und",
								lineNumber: e.lineNumber,
								fullPath: e.fullPath,
								codec: n.codec,
								fullCodecString: n.fullCodecString,
								pairingMask: 1n << BigInt(t),
								peakBitrate: d,
								averageBitrate: f,
								name: p,
								hasOnlyKeyPackets: e.hasOnlyKeyPackets,
								info: {
									type: "audio",
									numberOfChannels: hd(i)
								}
							});
						}
					} else {
						let i = await Promise.all(n.map((t) => m(g, t.fullPath ?? e.fullPath, "audio")));
						for (let a = 0; a < n.length; a++) {
							let o = n[a], s = i[a];
							if (!s) continue;
							let c = o.attributes.get("channels") ?? e.attributes.get("channels");
							r.push({
								demuxer: this,
								backingTrack: null,
								default: fd(o.attributes),
								autoselect: fd(o.attributes) || pd(o.attributes),
								languageCode: md(o.attributes.get("language")),
								lineNumber: o.lineNumber,
								fullPath: o.fullPath ?? e.fullPath,
								codec: s.codec,
								fullCodecString: s.fullCodecString,
								pairingMask: 1n << BigInt(t),
								peakBitrate: o.fullPath === null ? d : null,
								averageBitrate: o.fullPath === null ? f : null,
								name: o.attributes.get("name"),
								hasOnlyKeyPackets: e.hasOnlyKeyPackets,
								info: {
									type: "audio",
									numberOfChannels: hd(c)
								}
							});
						}
					}
				}
				return r;
			})), s = [], c = (e) => {
				let t = s.find((t) => t.fullPath === e.fullPath && t.info.type === e.info.type);
				t ? (t.pairingMask |= e.pairingMask, t.default ||= e.default, t.autoselect ||= e.autoselect, t.lineNumber = Math.min(t.lineNumber, e.lineNumber), e.peakBitrate !== null && (t.peakBitrate = Math.max(t.peakBitrate ?? -1e400, e.peakBitrate)), e.averageBitrate !== null && (t.averageBitrate = Math.max(t.averageBitrate ?? -1e400, e.averageBitrate)), t.languageCode === "und" && (t.languageCode = e.languageCode)) : s.push(e);
			};
			for (let e of o) for (let t of e) c(t);
			s.sort((e, t) => e.lineNumber - t.lineNumber), this.trackBackings = [];
			for (let e of s) e.info.type === "video" ? this.trackBackings.push(new ud(e)) : this.trackBackings.push(new dd(e));
			this.internalTracks = s;
		})();
	}
	async getTrackBackings() {
		return await this.readMetadata(), D(this.trackBackings), this.trackBackings;
	}
	getMediaOffsetForDiscontinuity(e) {
		let t = this.mediaOffsets.get(e);
		return t || (t = (async () => {
			let t = this.getReferenceSegmentedInput(), n = await t.getFirstSegment();
			for (; n && n.discontinuityNumber < e;) n = await t.getNextSegment(n, {});
			if (!n || n.discontinuityNumber !== e) throw Error(`The reference playlist contains no segment in discontinuity ${e}, so the discontinuity can't be synchronized across tracks. If you think this is a bug, please raise an issue and include the playlist.`);
			let r = t.getInputForSegment(n), i = await t.getRawTimestampOffset(r) ?? 0, a = await cu(r);
			if (a === null) throw Error("The reference playlist's segment contains no media.");
			return n.timestamp - (i + a);
		})(), this.mediaOffsets.set(e, t), t);
	}
	getReferenceSegmentedInput() {
		if (!this.hasMasterPlaylist) return this.segmentedInputs[0];
		D(this.internalTracks);
		let e = this.internalTracks.filter((e) => !e.hasOnlyKeyPackets), t = e.length > 0 ? e : this.internalTracks, n = t.filter((e) => e.info.type === "video"), r = n.length > 0 ? n : t, i = sn(r, (e) => e.peakBitrate ?? 1e400);
		return D(i !== -1), this.getSegmentedInputForPath(r[i].fullPath);
	}
	getSegmentedInputForPath(e) {
		let t = this.segmentedInputs.find((t) => t.path === e);
		if (t) return t;
		let n = null;
		return this.internalTracks && (n = this.internalTracks.filter((t) => t.fullPath === e).map((e) => ({ type: e.info.type }))), t = new ad(this, e, n, null), this.segmentedInputs.push(t), t;
	}
	async getMetadataTags() {
		return {};
	}
	async getMimeType() {
		return pl;
	}
	dispose() {
		if (this.segmentedInputs) {
			for (let e of this.segmentedInputs) e.dispose();
			this.segmentedInputs.length = 0;
		}
	}
}, ld = class {
	constructor(e) {
		this.internalTrack = e, this.hydrationPromise = null;
	}
	hydrate() {
		return this.hydrationPromise ??= (async () => {
			let e = this.internalTrack.demuxer.getSegmentedInputForPath(this.internalTrack.fullPath), t = null, n = (await e.getTrackBackings()).filter((e) => e.getType() === this.getType());
			if (n.length === 1) t = n[0];
			else if (this instanceof ud) {
				for (let e of n) if (await e.getCodec() === this.getCodec()) {
					t = e;
					break;
				}
			} else {
				D(this instanceof dd);
				for (let e of n) if (await e.getCodec() === this.getCodec()) {
					t = e;
					break;
				}
			}
			if (!t) throw Error("Could not find matching track in underlying media data.");
			this.internalTrack.backingTrack = t;
		})();
	}
	delegate(e) {
		return this.internalTrack.backingTrack ? e() : this.hydrate().then(e);
	}
	getCodec() {
		throw Error("Not implemented on base class.");
	}
	getDisposition() {
		return {
			...wn,
			default: this.internalTrack.autoselect,
			primary: this.internalTrack.default
		};
	}
	getPairingMask() {
		return this.internalTrack.pairingMask;
	}
	getInternalCodecId() {
		return null;
	}
	getLanguageCode() {
		return this.internalTrack.languageCode;
	}
	getName() {
		return this.internalTrack.name;
	}
	getNumber() {
		D(this.internalTrack.demuxer.internalTracks);
		let e = this.internalTrack.info.type, t = 0;
		for (let n of this.internalTrack.demuxer.internalTracks) if (n.info.type === e && t++, n === this.internalTrack) break;
		return t;
	}
	getTimeResolution() {
		return this.delegate(() => this.internalTrack.backingTrack.getTimeResolution());
	}
	isRelativeToUnixEpoch() {
		return this.delegate(() => this.internalTrack.backingTrack.isRelativeToUnixEpoch());
	}
	getUnixTimeForTimestamp(e) {
		return this.delegate(() => this.internalTrack.backingTrack.getUnixTimeForTimestamp(e));
	}
	getBitrate() {
		return this.internalTrack.peakBitrate;
	}
	getAverageBitrate() {
		return this.internalTrack.averageBitrate;
	}
	async getDurationFromMetadata(e) {
		return await this.hydrate(), this.internalTrack.backingTrack.getDurationFromMetadata(e);
	}
	async getLiveRefreshInterval() {
		return await this.hydrate(), this.internalTrack.backingTrack.getLiveRefreshInterval();
	}
	getHasOnlyKeyPackets() {
		return this.internalTrack.hasOnlyKeyPackets || null;
	}
	async getFirstPacket(e) {
		return this.prefetchReferencePlaylist(), await this.hydrate(), this.internalTrack.backingTrack.getFirstPacket(e);
	}
	async getPacket(e, t) {
		return this.prefetchReferencePlaylist(), await this.hydrate(), this.internalTrack.backingTrack.getPacket(e, t);
	}
	async getKeyPacket(e, t) {
		return this.prefetchReferencePlaylist(), await this.hydrate(), this.internalTrack.backingTrack.getKeyPacket(e, t);
	}
	async getNextPacket(e, t) {
		return await this.hydrate(), this.internalTrack.backingTrack.getNextPacket(e, t);
	}
	async getNextKeyPacket(e, t) {
		return await this.hydrate(), this.internalTrack.backingTrack.getNextKeyPacket(e, t);
	}
	prefetchReferencePlaylist() {
		this.internalTrack.demuxer.getReferenceSegmentedInput().getFirstSegment().catch(() => {});
	}
}, ud = class extends ld {
	constructor(e) {
		super(e);
	}
	get backingVideoTrack() {
		return this.internalTrack.backingTrack;
	}
	getType() {
		return "video";
	}
	getCodec() {
		return this.internalTrack.codec;
	}
	getCodedWidth() {
		return this.delegate(() => this.backingVideoTrack.getCodedWidth());
	}
	getCodedHeight() {
		return this.delegate(() => this.backingVideoTrack.getCodedHeight());
	}
	getSquarePixelWidth() {
		return this.delegate(() => this.backingVideoTrack.getSquarePixelWidth());
	}
	getSquarePixelHeight() {
		return this.delegate(() => this.backingVideoTrack.getSquarePixelHeight());
	}
	getMetadataDisplayWidth() {
		return this.backingVideoTrack ? null : this.internalTrack.info.width;
	}
	getMetadataDisplayHeight() {
		return this.backingVideoTrack ? null : this.internalTrack.info.height;
	}
	getTransformationMatrix() {
		return this.delegate(() => this.backingVideoTrack.getTransformationMatrix());
	}
	async getColorSpace() {
		return await this.hydrate(), this.backingVideoTrack.getColorSpace();
	}
	async canBeTransparent() {
		return await this.hydrate(), this.backingVideoTrack.canBeTransparent();
	}
	getMetadataCodecParameterString() {
		return this.backingVideoTrack ? null : this.internalTrack.fullCodecString;
	}
	async getDecoderConfig() {
		if (await this.hydrate(), await this.backingVideoTrack.getCodec() !== this.getCodec()) throw Error("The codec in the playlist doesn't match the codec of the media data.");
		return this.backingVideoTrack.getDecoderConfig();
	}
}, dd = class extends ld {
	constructor(e) {
		super(e);
	}
	get backingAudioTrack() {
		return this.internalTrack.backingTrack;
	}
	getType() {
		return "audio";
	}
	getCodec() {
		return this.internalTrack.codec;
	}
	getNumberOfChannels() {
		return this.internalTrack.info.numberOfChannels === null ? this.delegate(() => this.backingAudioTrack.getNumberOfChannels()) : this.internalTrack.info.numberOfChannels;
	}
	getSampleRate() {
		return this.delegate(() => this.backingAudioTrack.getSampleRate());
	}
	getMetadataCodecParameterString() {
		return this.backingAudioTrack ? null : this.internalTrack.fullCodecString;
	}
	async getDecoderConfig() {
		if (await this.hydrate(), await this.backingAudioTrack.getCodec() !== this.getCodec()) throw Error("The codec in the playlist doesn't match the codec of the media data.");
		return this.backingAudioTrack.getDecoderConfig();
	}
}, fd = (e) => {
	let t = e.get("default");
	if (t === null) return !1;
	let n = t.toUpperCase();
	if (n === "YES") return !0;
	if (n === "NO") return !1;
	throw Error(`Invalid M3U8 file; #EXT-X-MEDIA DEFAULT attribute must be YES or NO, got "${t}".`);
}, pd = (e) => {
	let t = e.get("autoselect");
	if (t === null) return !1;
	let n = t.toUpperCase();
	if (n === "YES") return !0;
	if (n === "NO") return !1;
	throw Error(`Invalid M3U8 file; #EXT-X-MEDIA AUTOSELECT attribute must be YES or NO, got "${t}".`);
}, md = (e) => e === null ? "und" : e.split("-")[0] || "und", hd = (e) => {
	if (e === null) return null;
	let [t, n] = e.split("/");
	if (n !== void 0 && n !== "-") return null;
	let r = Number(t);
	return Number.isInteger(r) && r > 0 ? r : null;
}, gd = class {
	constructor() {
		this._isIsobmff = !1;
	}
}, _d = class extends gd {
	constructor() {
		super(...arguments), this._isIsobmff = !0;
	}
	async _findMajorBrand(e) {
		let t = 0;
		for (let n = 0; n < 10; n++) {
			let n = e._reader.requestSlice(t, 8);
			if (M(n) && (n = await n), !n) return null;
			let r = U(n), i = 8;
			if (r === 1) {
				let n = e._reader.requestSlice(t + 8, 8);
				if (M(n) && (n = await n), !n) return null;
				r = pg(n), i = 16;
			}
			if (r < i) return null;
			let a = W(n, 4);
			if (a === "ftyp" || a === "styp") {
				let n = e._reader.requestSlice(t + i, 4);
				return M(n) && (n = await n), n ? { majorBrand: W(n, 4) } : null;
			}
			if (a === "moof" || a === "sidx" || a === "moov" || a === "mdat") return { majorBrand: null };
			if (a === "emsg" || a === "prft" || a === "free" || a === "skip" || a === "wide") t += r;
			else return null;
		}
		return null;
	}
	_createDemuxer(e) {
		return new Ei(e);
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
}, vd = class extends _d {
	async _getMatchPosition(e) {
		let t = await this._findMajorBrand(e);
		return t && t.majorBrand !== "qt  " ? 0 : null;
	}
	get name() {
		return "MP4";
	}
	get mimeType() {
		return "video/mp4";
	}
}, yd = class extends _d {
	async _getMatchPosition(e) {
		return (await this._findMajorBrand(e))?.majorBrand === "qt  " ? 0 : null;
	}
	get name() {
		return "QuickTime File Format";
	}
	get mimeType() {
		return "video/quicktime";
	}
}, bd = class extends gd {
	async isSupportedEBMLOfDocType(e, t) {
		let n = e._reader.requestSlice(0, 16);
		if (M(n) && (n = await n), !n) return !1;
		let r = eo(n);
		if (r === null || r < 1 || r > 8 || L(n, r) !== I.EBML) return !1;
		let i = ao(n);
		if (typeof i != "number") return !1;
		let a = e._reader.requestSlice(n.filePos, i);
		if (M(a) && (a = await a), !a) return !1;
		let o = n.filePos;
		for (; a.filePos <= o + i - 2;) {
			let e = oo(a);
			if (!e) break;
			let { id: n, size: r } = e, s = a.filePos;
			if (r === void 0 || s + r > o + i || r > 8 && n !== I.DocType) return !1;
			switch (n) {
				case I.EBMLReadVersion:
					if (L(a, r) !== 1) return !1;
					break;
				case I.DocType:
					if (so(a, r) !== t) return !1;
					break;
				case I.DocTypeReadVersion: if (L(a, r) > 4) return !1;
			}
			a.filePos = s + r;
		}
		return !0;
	}
	async _getMatchPosition(e) {
		return await this.isSupportedEBMLOfDocType(e, "matroska") ? 0 : null;
	}
	_createDemuxer(e) {
		return new So(e);
	}
	get name() {
		return "Matroska";
	}
	get mimeType() {
		return "video/x-matroska";
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
}, xd = class extends bd {
	async _getMatchPosition(e) {
		return await this.isSupportedEBMLOfDocType(e, "webm") ? 0 : null;
	}
	get name() {
		return "WebM";
	}
	get mimeType() {
		return "video/webm";
	}
}, Sd = class extends gd {
	async _getMatchPosition(e) {
		let t = await as(e._reader, 0), n = await ls(e._reader, t, 4096, null);
		return n ? n.startPos === t ? 0 : n.startPos : null;
	}
	_createDemuxer(e) {
		return new fs(e);
	}
	get name() {
		return "MP3";
	}
	get mimeType() {
		return "audio/mpeg";
	}
	get supportsTimestampedMediaData() {
		return !1;
	}
}, Cd = class extends gd {
	async _getMatchPosition(e) {
		let t = e._reader.requestSlice(0, 12);
		if (M(t) && (t = await t), !t) return null;
		let n = W(t, 4);
		return n !== "RIFF" && n !== "RIFX" && n !== "RF64" ? null : (t.skip(4), W(t, 4) === "WAVE" ? 0 : null);
	}
	_createDemuxer(e) {
		return new tc(e);
	}
	get name() {
		return "WAVE";
	}
	get mimeType() {
		return "audio/wav";
	}
	get supportsTimestampedMediaData() {
		return !1;
	}
}, wd = class extends gd {
	async _getMatchPosition(e) {
		let t = e._reader.requestSlice(0, 4);
		return M(t) && (t = await t), t && W(t, 4) === "OggS" ? 0 : null;
	}
	_createDemuxer(e) {
		return new Cs(e);
	}
	get name() {
		return "Ogg";
	}
	get mimeType() {
		return "application/ogg";
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
}, Td = class extends gd {
	async _getMatchPosition(e) {
		let t = await as(e._reader, 0), n = e._reader.requestSlice(t, 4);
		return M(n) && (n = await n), n && W(n, 4) === "fLaC" ? 0 : null;
	}
	get name() {
		return "FLAC";
	}
	get mimeType() {
		return "audio/flac";
	}
	get supportsTimestampedMediaData() {
		return !1;
	}
	_createDemuxer(e) {
		return new pc(e);
	}
}, Ed = class extends gd {
	async _getMatchPosition(e) {
		let t = await as(e._reader, 0), n = await yg(e._reader, t, 4096, null);
		return n ? n.startPos === t ? 0 : n.startPos : null;
	}
	_createDemuxer(e) {
		return new ac(e);
	}
	get name() {
		return "ADTS";
	}
	get mimeType() {
		return "audio/aac";
	}
	get supportsTimestampedMediaData() {
		return !1;
	}
}, ef = class extends gd {
	async _getMatchPosition(e) {
		let t = e._reader.requestSliceRange(0, yc, bc);
		if (M(t) && (t = await t), !t) return null;
		let n = xc(B(t, t.length));
		return n && n.dataStartPos;
	}
	_createDemuxer(e) {
		return new al(e);
	}
	get name() {
		return "MPEG Transport Stream";
	}
	get mimeType() {
		return "video/MP2T";
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
}, tf = class extends gd {
	async _getMatchPosition(e) {
		let t = e._reader.requestSlice(0, 7);
		if (M(t) && (t = await t), !t || W(t, 7) !== "#EXTM3U") return null;
		if (!(e._rootSource instanceof gu)) throw TypeError("HLS inputs require `InputOptions.source` to be a PathedSource or a ref to one.");
		return e._rootSource._usedForHls = !0, 0;
	}
	_createDemuxer(e) {
		return new cd(e);
	}
	get name() {
		return "HTTP Live Streaming (HLS)";
	}
	get mimeType() {
		return pl;
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
}, nf = [
	/* #__PURE__ */ new tf(),
	/* #__PURE__ */ new vd(),
	/* #__PURE__ */ new yd(),
	/* #__PURE__ */ new bd(),
	/* #__PURE__ */ new xd(),
	/* #__PURE__ */ new Cd(),
	/* #__PURE__ */ new wd(),
	/* #__PURE__ */ new Td(),
	/* #__PURE__ */ new Sd(),
	/* #__PURE__ */ new Ed(),
	/* #__PURE__ */ new ef()
], rf = (e, t) => {
	if (!e || typeof e != "object") throw TypeError(`${t}, when provided, must be an object.`);
	if (e.isobmff !== void 0) {
		if (!e.isobmff || typeof e.isobmff != "object") throw TypeError(`${t}.isobmff, when provided, must be an object.`);
		if (e.isobmff.resolveKeyId !== void 0 && typeof e.isobmff.resolveKeyId != "function") throw TypeError(`${t}.isobmff.resolveKeyId, when provided, must be a function.`);
	}
	if (e.hls !== void 0) {
		if (!e.hls || typeof e.hls != "object") throw TypeError(`${t}.hls, when provided, must be an object.`);
		if (e.hls.offsetTimestampsByDateTime !== void 0 && typeof e.hls.offsetTimestampsByDateTime != "boolean") throw TypeError(`${t}.hls.offsetTimestampsByDateTime, when provided, must be a boolean.`);
	}
}, af = /* @__PURE__ */ new Map(), of = (e, t) => {
	if (!t || typeof t != "object") throw TypeError("options must be an object.");
	if (t.codec !== void 0 && typeof t.codec != "string") throw TypeError("options.codec, when provided, must be a string.");
	if (t.codec !== void 0 && xy(t.codec) !== e) throw TypeError(`options.codec, when provided, must match the specified codec (${e}).`);
	if (t.numberOfChannels !== void 0 && (!Number.isInteger(t.numberOfChannels) || t.numberOfChannels <= 0)) throw TypeError("options.numberOfChannels, when provided, must be a positive integer.");
	if (t.sampleRate !== void 0 && (!Number.isInteger(t.sampleRate) || t.sampleRate <= 0)) throw TypeError("options.sampleRate, when provided, must be a positive integer.");
	if (t.description !== void 0 && !ue(t.description)) throw TypeError("options.description, when provided, must be a buffer source.");
}, sf = async (e, t = {}) => {
	if (!Cv.includes(e)) return !1;
	of(e, t);
	let n = {
		...t,
		numberOfChannels: t.numberOfChannels ?? 2,
		sampleRate: t.sampleRate ?? 48e3,
		codec: t.codec ?? fy(e)
	};
	if (n.description === void 0) {
		let e = my(n);
		if (e === !1) return !1;
		n.description = e;
	}
	let r = cf(n), i = af.get(r);
	if (i) return i;
	let a = (async () => gm.some((t) => t.supports(e, n)) || xv.includes(e) ? !0 : typeof AudioDecoder > "u" ? !1 : (await AudioDecoder.isConfigSupported(n)).supported === !0)();
	return af.set(r, a), a;
}, cf = (e) => JSON.stringify({
	...e,
	description: e.description && [...S(e.description)]
}), lf = function(e, t, n) {
	if (t != null) {
		if (typeof t != "object" && typeof t != "function") throw TypeError("Object expected.");
		var r, i;
		if (n) {
			if (!Symbol.asyncDispose) throw TypeError("Symbol.asyncDispose is not defined.");
			r = t[Symbol.asyncDispose];
		}
		if (r === void 0) {
			if (!Symbol.dispose) throw TypeError("Symbol.dispose is not defined.");
			r = t[Symbol.dispose], n && (i = r);
		}
		if (typeof r != "function") throw TypeError("Object not disposable.");
		i && (r = function() {
			try {
				i.call(this);
			} catch (e) {
				return Promise.reject(e);
			}
		}), e.stack.push({
			value: t,
			dispose: r,
			async: n
		});
	} else n && e.stack.push({ async: !0 });
	return t;
}, uf = (function(e) {
	return function(t) {
		function n(n) {
			t.error = t.hasError ? new e(n, t.error, "An error was suppressed during disposal.") : n, t.hasError = !0;
		}
		var r, i = 0;
		function a() {
			for (; r = t.stack.pop();) try {
				if (!r.async && i === 1) return i = 0, t.stack.push(r), Promise.resolve().then(a);
				if (r.dispose) {
					var e = r.dispose.call(r.value);
					if (r.async) return i |= 2, Promise.resolve(e).then(a, function(e) {
						return n(e), a();
					});
				} else i |= 1;
			} catch (e) {
				n(e);
			}
			if (i === 1) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
			if (t.hasError) throw t.error;
		}
		return a();
	};
})(typeof SuppressedError == "function" ? SuppressedError : function(e, t, n) {
	var r = Error(n);
	return r.name = "SuppressedError", r.error = e, r.suppressed = t, r;
});
tn();
var df = -1e400, ff = -1e400, pf = null;
typeof FinalizationRegistry < "u" && (pf = new FinalizationRegistry((e) => {
	let t = performance.now();
	e.type === "video" ? (t - df >= 1e3 && (N._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), df = t), typeof VideoFrame < "u" && e.data instanceof VideoFrame && e.data.close()) : (t - ff >= 1e3 && (N._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), ff = t), typeof AudioData < "u" && e.data instanceof AudioData && e.data.close());
}));
var mf = class {
	constructor() {
		this._referenceCount = 0, this._lastAllocationBuffer = null;
	}
}, hf = [
	"I420",
	"I420P10",
	"I420P12",
	"I420A",
	"I420AP10",
	"I420AP12",
	"I422",
	"I422P10",
	"I422P12",
	"I422A",
	"I422AP10",
	"I422AP12",
	"I444",
	"I444P10",
	"I444P12",
	"I444A",
	"I444AP10",
	"I444AP12",
	"NV12",
	"RGBA",
	"RGBX",
	"BGRA",
	"BGRX"
], gf = new Set(hf), _f = class e {
	get codedWidth() {
		return this.visibleRect.width;
	}
	get codedHeight() {
		return this.visibleRect.height;
	}
	get displayWidth() {
		return this.rotation % 180 == 0 ? this.squarePixelWidth : this.squarePixelHeight;
	}
	get displayHeight() {
		return this.rotation % 180 == 0 ? this.squarePixelHeight : this.squarePixelWidth;
	}
	get microsecondTimestamp() {
		return Math.trunc(lt * this.timestamp);
	}
	get microsecondDuration() {
		return Math.trunc(lt * this.duration);
	}
	get hasAlpha() {
		return this.format && this.format.includes("A");
	}
	constructor(t, n) {
		if (this._closed = !1, t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer || ArrayBuffer.isView(t)) {
			if (!n || typeof n != "object") throw TypeError("init must be an object.");
			if (n.format === void 0 || !gf.has(n.format)) throw TypeError("init.format must be one of: " + hf.join(", "));
			if (!Number.isInteger(n.codedWidth) || n.codedWidth <= 0) throw TypeError("init.codedWidth must be a positive integer.");
			if (!Number.isInteger(n.codedHeight) || n.codedHeight <= 0) throw TypeError("init.codedHeight must be a positive integer.");
			if (n.rotation !== void 0 && ![
				0,
				90,
				180,
				270
			].includes(n.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
			if (n.flip !== void 0 && typeof n.flip != "boolean") throw TypeError("init.flip, when provided, must be a boolean.");
			if (!Number.isFinite(n.timestamp)) throw TypeError("init.timestamp must be a number.");
			if (n.duration !== void 0 && (!Number.isFinite(n.duration) || n.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
			if (n.layout !== void 0) {
				if (!Array.isArray(n.layout)) throw TypeError("init.layout, when provided, must be an array.");
				for (let e of n.layout) {
					if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError("Each entry in init.layout must be an object.");
					if (!Number.isInteger(e.offset) || e.offset < 0) throw TypeError("plane.offset must be a non-negative integer.");
					if (!Number.isInteger(e.stride) || e.stride < 0) throw TypeError("plane.stride must be a non-negative integer.");
				}
				let e = rp(n.format).length;
				if (n.layout.length !== e) throw TypeError(`init.layout must have ${e} entries for format ${n.format}.`);
			}
			if (n.visibleRect !== void 0 && ep(n.visibleRect), n.displayWidth !== void 0 && (!Number.isInteger(n.displayWidth) || n.displayWidth <= 0)) throw TypeError("init.displayWidth, when provided, must be a positive integer.");
			if (n.displayHeight !== void 0 && (!Number.isInteger(n.displayHeight) || n.displayHeight <= 0)) throw TypeError("init.displayHeight, when provided, must be a positive integer.");
			if (n.displayWidth !== void 0 != (n.displayHeight !== void 0)) throw TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
			this.format = n.format, this.rotation = n.rotation ?? 0, this.flip = n.flip ?? !1, this.timestamp = n.timestamp, this.duration = n.duration ?? 0;
			let e = n.layout ?? np(n.format, n.codedWidth, n.codedHeight), r = n.colorSpace ?? null;
			r === null && (r = this.format === "RGBA" || this.format === "RGBX" || this.format === "BGRA" || this.format === "BGRX" ? {
				primaries: "bt709",
				transfer: "iec61966-2-1",
				matrix: "rgb",
				fullRange: !0
			} : {
				primaries: "bt709",
				transfer: "bt709",
				matrix: "bt709",
				fullRange: !1
			}), this.visibleRect = {
				left: n.visibleRect?.left ?? 0,
				top: n.visibleRect?.top ?? 0,
				width: n.visibleRect?.width ?? n.codedWidth,
				height: n.visibleRect?.height ?? n.codedHeight
			}, n.displayWidth === void 0 ? (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height) : (this.squarePixelWidth = this.rotation % 180 == 0 ? n.displayWidth : n.displayHeight, this.squarePixelHeight = this.rotation % 180 == 0 ? n.displayHeight : n.displayWidth), this._data = n._doNotCopy ? S(t) : S(t).slice(), this._layout = e, this.colorSpace = new Cf(r);
		} else if (typeof VideoFrame < "u" && t instanceof VideoFrame) {
			if (t.codedWidth === 0) throw TypeError("data must not be a closed VideoFrame.");
			if (n?.rotation !== void 0 && ![
				0,
				90,
				180,
				270
			].includes(n.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
			if (n?.flip !== void 0 && typeof n.flip != "boolean") throw TypeError("init.flip, when provided, must be a boolean.");
			if (n?.timestamp !== void 0 && !Number.isFinite(n?.timestamp)) throw TypeError("init.timestamp, when provided, must be a number.");
			if (n?.duration !== void 0 && (!Number.isFinite(n.duration) || n.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
			n?.visibleRect !== void 0 && ep(n.visibleRect), this._data = t, this._layout = null, this.format = t.format, this.visibleRect = {
				left: t.visibleRect?.x ?? 0,
				top: t.visibleRect?.y ?? 0,
				width: t.visibleRect?.width ?? t.codedWidth,
				height: t.visibleRect?.height ?? t.codedHeight
			}, this.rotation = n?.rotation ?? 0, this.flip = n?.flip ?? !1, this.squarePixelWidth = t.displayWidth, this.squarePixelHeight = t.displayHeight, this.timestamp = n?.timestamp ?? t.timestamp / 1e6, this.duration = n?.duration ?? (t.duration ?? 0) / 1e6;
			let { primaries: e, transfer: r, matrix: i, fullRange: a } = t.colorSpace;
			this.colorSpace = new Cf({
				primaries: e !== null && e in ne ? e : null,
				transfer: r !== null && r in ie ? r : null,
				matrix: i !== null && i in oe ? i : null,
				fullRange: a
			});
		} else if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof SVGImageElement < "u" && t instanceof SVGImageElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap || typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof OffscreenCanvas < "u" && t instanceof OffscreenCanvas) {
			if (!n || typeof n != "object") throw TypeError("init must be an object.");
			if (n.rotation !== void 0 && ![
				0,
				90,
				180,
				270
			].includes(n.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
			if (n.flip !== void 0 && typeof n.flip != "boolean") throw TypeError("init.flip, when provided, must be a boolean.");
			if (!Number.isFinite(n.timestamp)) throw TypeError("init.timestamp must be a number.");
			if (n.duration !== void 0 && (!Number.isFinite(n.duration) || n.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
			if (n.visibleRect !== void 0 && ep(n.visibleRect), typeof VideoFrame < "u") return new e(new VideoFrame(t, {
				timestamp: Math.trunc(n.timestamp * lt),
				duration: Math.trunc((n.duration ?? 0) * lt) || void 0,
				visibleRect: n.visibleRect && {
					x: n.visibleRect.left,
					y: n.visibleRect.top,
					width: n.visibleRect.width,
					height: n.visibleRect.height
				}
			}), n);
			let r = 0, i = 0;
			if ("naturalWidth" in t ? (r = t.naturalWidth, i = t.naturalHeight) : "videoWidth" in t ? (r = t.videoWidth, i = t.videoHeight) : "width" in t && (r = Number(t.width), i = Number(t.height)), !r || !i) throw TypeError("Could not determine dimensions.");
			let a = n.visibleRect ?? {
				left: 0,
				top: 0,
				width: r,
				height: i
			}, o = new OffscreenCanvas(a.width, a.height), s = o.getContext("2d", {
				alpha: ht(),
				willReadFrequently: !0
			});
			if (!s) throw Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
			s.drawImage(t, -a.left, -a.top), this._data = o, this._layout = null, this.format = "RGBX", this.visibleRect = {
				left: 0,
				top: 0,
				width: a.width,
				height: a.height
			}, this.squarePixelWidth = a.width, this.squarePixelHeight = a.height, this.rotation = n.rotation ?? 0, this.flip = n.flip ?? !1, this.timestamp = n.timestamp, this.duration = n.duration ?? 0, this.colorSpace = new Cf({
				matrix: "rgb",
				primaries: "bt709",
				transfer: "iec61966-2-1",
				fullRange: !0
			});
		} else if (t instanceof mf) {
			if (!n || typeof n != "object") throw TypeError("init must be an object.");
			if (n.rotation !== void 0 && ![
				0,
				90,
				180,
				270
			].includes(n.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
			if (n.flip !== void 0 && typeof n.flip != "boolean") throw TypeError("init.flip, when provided, must be a boolean.");
			if (!Number.isFinite(n.timestamp)) throw TypeError("init.timestamp must be a number.");
			if (n.duration !== void 0 && (!Number.isFinite(n.duration) || n.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
			if (this.format = t.getFormat(), this.format !== null && !hf.includes(this.format)) throw TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
			if (this.visibleRect = {
				left: 0,
				top: 0,
				width: t.getCodedWidth(),
				height: t.getCodedHeight()
			}, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw TypeError("getCodedWidth() must return a positive integer.");
			if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw TypeError("getCodedHeight() must return a positive integer.");
			if (this.squarePixelWidth = t.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw TypeError("getSquarePixelWidth() must return a positive integer.");
			if (this.squarePixelHeight = t.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw TypeError("getSquarePixelHeight() must return a positive integer.");
			this.rotation = n.rotation ?? 0, this.flip = n.flip ?? !1, this.timestamp = n.timestamp, this.duration = n.duration ?? 0, this.colorSpace = t.getColorSpace(), this._data = t, t._referenceCount++;
		} else throw TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
		this.encodeOptions = n?.encodeOptions ?? {}, this.pixelAspectRatio = cn({
			num: this.squarePixelWidth * this.codedHeight,
			den: this.squarePixelHeight * this.codedWidth
		}), pf?.register(this, {
			type: "video",
			data: this._data
		}, this);
	}
	clone() {
		if (this._closed) throw Error("VideoSample is closed.");
		return D(this._data !== null), this._data instanceof mf ? new e(this._data, {
			timestamp: this.timestamp,
			duration: this.duration,
			rotation: this.rotation,
			flip: this.flip,
			encodeOptions: this.encodeOptions
		}) : wf(this._data) ? new e(this._data.clone(), {
			timestamp: this.timestamp,
			duration: this.duration,
			rotation: this.rotation,
			flip: this.flip,
			encodeOptions: this.encodeOptions
		}) : this._data instanceof Uint8Array ? (D(this._layout), new e(this._data, {
			format: this.format,
			layout: this._layout,
			codedWidth: this.codedWidth,
			codedHeight: this.codedHeight,
			timestamp: this.timestamp,
			duration: this.duration,
			colorSpace: this.colorSpace,
			rotation: this.rotation,
			flip: this.flip,
			visibleRect: this.visibleRect,
			displayWidth: this.displayWidth,
			displayHeight: this.displayHeight,
			encodeOptions: this.encodeOptions,
			_doNotCopy: !0
		})) : new e(this._data, {
			format: this.format,
			codedWidth: this.codedWidth,
			codedHeight: this.codedHeight,
			timestamp: this.timestamp,
			duration: this.duration,
			colorSpace: this.colorSpace,
			rotation: this.rotation,
			flip: this.flip,
			visibleRect: this.visibleRect,
			displayWidth: this.displayWidth,
			displayHeight: this.displayHeight,
			encodeOptions: this.encodeOptions
		});
	}
	close() {
		this._closed ||= (pf?.unregister(this), this._data instanceof mf ? (this._data._referenceCount--, this._data._referenceCount === 0 && this._data.close()) : wf(this._data) ? this._data.close() : this._data = null, !0);
	}
	allocationSize(e = {}) {
		if (tp(e), this._closed) throw Error("VideoSample is closed.");
		if ((e.format ?? this.format) == null) throw Error("Cannot get allocation size when format is null.");
		return wf(this._data) ? this._data.allocationSize(e) : ip(this, e).allocationSize;
	}
	async copyTo(t, n = {}) {
		if (!ue(t)) throw TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
		if (tp(n), this._closed) throw Error("VideoSample is closed.");
		if ((n.format ?? this.format) == null) throw Error("Cannot copy video sample data when format is null.");
		if (D(this._data !== null), wf(this._data)) return this._data.copyTo(t, n);
		if (n.format && ![
			"RGBA",
			"RGBX",
			"BGRA",
			"BGRX"
		].includes(this.format) && [
			"RGBA",
			"RGBX",
			"BGRA",
			"BGRX"
		].includes(n.format)) {
			if (this._data instanceof mf) {
				let r = {
					stack: [],
					error: void 0,
					hasError: !1
				};
				try {
					let i = lf(r, await this._data.toRgbSample({
						timestamp: this.timestamp,
						duration: this.duration,
						rotation: this.rotation,
						flip: this.flip
					}, n.colorSpace ?? "srgb"), !1);
					if (!(i instanceof e)) throw TypeError("toRgbSample() must return a VideoSample.");
					if (![
						"RGBA",
						"RGBX",
						"BGRA",
						"BGRX"
					].includes(i.format)) throw Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${i.format}' instead.`);
					return await i.copyTo(t, n);
				} catch (e) {
					r.error = e, r.hasError = !0;
				} finally {
					uf(r);
				}
			} else {
				if (typeof VideoFrame > "u") throw Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
				let e = this.toVideoFrame();
				try {
					return await e.copyTo(t, n);
				} finally {
					e.close();
				}
			}
		}
		let r = ip(this, n);
		D(this.format);
		let i = S(t);
		if (i.byteLength < r.allocationSize) throw TypeError(`Destination buffer too small. Required: ${r.allocationSize}, Available: ${i.byteLength}`);
		let a = rp(this.format), o;
		if (this._data instanceof mf) {
			let e = this._data.getDataPlanes();
			if (M(e) && (e = await e), !Array.isArray(e) || e.some((e) => !(e.data instanceof Uint8Array) || !Number.isInteger(e.stride) || e.stride < 0)) throw TypeError("getDataPlanes() must return an array of objects with a Uint8Array \"data\" property and a non-negative integer \"stride\" property.");
			o = e;
		} else if (this._data instanceof Uint8Array) D(this._layout), D(this._layout.length === a.length), o = this._layout.map((e, t) => {
			let n = Math.ceil((this.visibleRect.top + this.visibleRect.height) / a[t].heightDivisor);
			return {
				data: this._data.subarray(e.offset, e.offset + e.stride * n),
				stride: e.stride
			};
		});
		else {
			let e = this._data.getContext("2d");
			D(e), o = [{
				data: S(e.getImageData(0, 0, this.codedWidth, this.codedHeight).data),
				stride: 4 * this.codedWidth
			}];
		}
		let s = [], c = a.length;
		for (let e = 0; e < c; e++) {
			let t = r.computedLayouts[e], n = o[e].stride, a = o[e].data, c = t.sourceTop * n;
			c += t.sourceLeftBytes;
			let l = t.destinationOffset, u = t.sourceWidthBytes, d = {
				offset: l,
				stride: t.destinationStride
			};
			for (let e = 0; e < t.sourceHeight; e++) {
				if (c + u > a.byteLength) throw Error("Source buffer OOB read.");
				if (l + u > i.byteLength) throw Error("Destination buffer OOB write.");
				let e = a.subarray(c, c + u);
				i.set(e, l), c += n, l += t.destinationStride;
			}
			s.push(d);
		}
		if (n.format !== void 0) {
			let e = this.format.startsWith("RGB") !== n.format.startsWith("RGB"), t = this.format.includes("X") && n.format.includes("A");
			if (e || t) {
				let n = r.computedLayouts[0];
				for (let r = 0; r < n.sourceHeight; r++) {
					let a = n.destinationOffset + r * n.destinationStride, o = a + n.sourceWidthBytes;
					for (let n = a; n < o; n += 4) {
						if (e) {
							let e = i[n], t = i[n + 2];
							i[n] = t, i[n + 2] = e;
						}
						t && (i[n + 3] = 255);
					}
				}
			}
		}
		return s;
	}
	toVideoFrame() {
		if (this._closed) throw Error("VideoSample is closed.");
		D(this._data !== null);
		let e = this.colorSpace.primaries !== null || this.colorSpace.transfer !== null || this.colorSpace.matrix !== null || this.colorSpace.fullRange !== null;
		if (this._data instanceof mf) {
			if (this.format === null) throw Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
			let t = this._data.getDataPlanes();
			if (M(t)) throw Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
			let n = t.reduce((e, t) => e + t.data.byteLength, 0), r = new Uint8Array(n), i = 0, a = [];
			for (let e of t) r.set(e.data, i), a.push(i), i += e.data.byteLength;
			return new VideoFrame(r, {
				format: this.format,
				layout: t.map((e, t) => ({
					offset: a[t],
					stride: e.stride
				})),
				codedWidth: this.codedWidth,
				codedHeight: this.codedHeight,
				timestamp: this.microsecondTimestamp,
				duration: this.microsecondDuration || void 0,
				colorSpace: e ? this.colorSpace : void 0,
				visibleRect: this.visibleRect,
				displayWidth: this.squarePixelWidth,
				displayHeight: this.squarePixelHeight
			});
		}
		return wf(this._data) ? new VideoFrame(this._data, {
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration || void 0
		}) : this._data instanceof Uint8Array ? (D(this._layout), new VideoFrame(this._data, {
			format: this.format,
			codedWidth: this.visibleRect.left + this.visibleRect.width,
			codedHeight: this.visibleRect.top + this.visibleRect.height,
			layout: this._layout,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration || void 0,
			colorSpace: e ? this.colorSpace : void 0,
			visibleRect: {
				x: this.visibleRect.left,
				y: this.visibleRect.top,
				width: this.visibleRect.width,
				height: this.visibleRect.height
			},
			displayWidth: this.squarePixelWidth,
			displayHeight: this.squarePixelHeight
		})) : new VideoFrame(this._data, {
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration || void 0
		});
	}
	draw(e, t, n, r, i, a, o, s, c) {
		let l = 0, u = 0, d = this.displayWidth, f = this.displayHeight, p = 0, m = 0, h = this.displayWidth, g = this.displayHeight;
		if (a === void 0 ? (p = t, m = n, r !== void 0 && (h = r, g = i)) : (l = t, u = n, d = r, f = i, p = a, m = o, s === void 0 ? (h = d, g = f) : (h = s, g = c)), !(typeof CanvasRenderingContext2D < "u" && e instanceof CanvasRenderingContext2D || typeof OffscreenCanvasRenderingContext2D < "u" && e instanceof OffscreenCanvasRenderingContext2D)) throw TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
		if (!Number.isFinite(l)) throw TypeError("sx must be a number.");
		if (!Number.isFinite(u)) throw TypeError("sy must be a number.");
		if (!Number.isFinite(d) || d < 0) throw TypeError("sWidth must be a non-negative number.");
		if (!Number.isFinite(f) || f < 0) throw TypeError("sHeight must be a non-negative number.");
		if (!Number.isFinite(p)) throw TypeError("dx must be a number.");
		if (!Number.isFinite(m)) throw TypeError("dy must be a number.");
		if (!Number.isFinite(h) || h < 0) throw TypeError("dWidth must be a non-negative number.");
		if (!Number.isFinite(g) || g < 0) throw TypeError("dHeight must be a non-negative number.");
		if (this._closed) throw Error("VideoSample is closed.");
		({sx: l, sy: u, sWidth: d, sHeight: f} = this._unmapSourceRegion(l, u, d, f, this.rotation, this.flip));
		let _ = this.toCanvasImageSource();
		e.save();
		let v = p + h / 2, y = m + g / 2;
		e.translate(v, y), this.flip && e.scale(-1, 1), e.rotate(this.rotation * Math.PI / 180);
		let b = this.rotation % 180 == 0 ? 1 : h / g;
		e.scale(1 / b, b), e.drawImage(_, l, u, d, f, -h / 2, -g / 2, h, g), e.restore();
	}
	drawWithFit(e, t) {
		if (!(typeof CanvasRenderingContext2D < "u" && e instanceof CanvasRenderingContext2D || typeof OffscreenCanvasRenderingContext2D < "u" && e instanceof OffscreenCanvasRenderingContext2D)) throw TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
		if (!t || typeof t != "object") throw TypeError("options must be an object.");
		if (![
			"fill",
			"contain",
			"cover"
		].includes(t.fit)) throw TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
		if (t.rotation !== void 0 && ![
			0,
			90,
			180,
			270
		].includes(t.rotation)) throw TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
		if (t.flip !== void 0 && typeof t.flip != "boolean") throw TypeError("options.flip, when provided, must be a boolean.");
		t.crop !== void 0 && Ef(t.crop, "options.");
		let n = e.canvas.width, r = e.canvas.height, i = t.rotation ?? this.rotation, a = t.flip ?? this.flip, [o, s] = i % 180 == 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth], c = t.crop;
		c &&= Tf(c, o, s);
		let l, u, d, f, { sx: p, sy: m, sWidth: h, sHeight: g } = this._unmapSourceRegion(c?.left ?? 0, c?.top ?? 0, c?.width ?? o, c?.height ?? s, i, a);
		if (t.fit === "fill") u = l = 0, d = n, f = r;
		else {
			let [e, i] = c ? [c.width, c.height] : [o, s], a = t.fit === "contain" ? Math.min(n / e, r / i) : Math.max(n / e, r / i);
			d = e * a, f = i * a, l = (n - d) / 2, u = (r - f) / 2;
		}
		let _ = this.toCanvasImageSource();
		e.save();
		let v = i % 180 == 0 ? 1 : d / f;
		e.translate(n / 2, r / 2), a && e.scale(-1, 1), e.rotate(i * Math.PI / 180), e.scale(1 / v, v), e.translate(-n / 2, -r / 2), e.drawImage(_, p, m, h, g, l, u, d, f), e.restore();
	}
	_unmapSourceRegion(e, t, n, r, i, a) {
		return a && (e = (i % 180 == 0 ? this.squarePixelWidth : this.squarePixelHeight) - e - n), i === 90 ? [e, t, n, r] = [
			t,
			this.squarePixelHeight - e - n,
			r,
			n
		] : i === 180 ? [e, t] = [this.squarePixelWidth - e - n, this.squarePixelHeight - t - r] : i === 270 && ([e, t, n, r] = [
			this.squarePixelWidth - t - r,
			e,
			r,
			n
		]), {
			sx: e,
			sy: t,
			sWidth: n,
			sHeight: r
		};
	}
	_drawWithFitAndMipmapping(e, t, n) {
		let r = e.width, i = e.height, [a, o] = n.rotation % 180 == 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth], s = n.crop ? n.crop.width : a, c = n.crop ? n.crop.height : o, l = 0;
		2 * r < s && 2 * i < c && (l = Math.floor(Math.log2(Math.min(s / r, c / i))));
		let u = r * 2 ** l, d = i * 2 ** l, { canvas: f, context: p, isNew: m } = l > 0 ? Sf(u, d) : {
			canvas: e,
			context: t,
			isNew: n.targetIsFresh
		};
		p.imageSmoothingQuality = "high", n.fillBlack ? (p.fillStyle = "black", p.fillRect(0, 0, u, d)) : m || p.clearRect(0, 0, u, d), this.drawWithFit(p, {
			fit: n.fit,
			rotation: n.rotation,
			flip: n.flip,
			crop: n.crop
		}), p.globalCompositeOperation = "copy";
		for (let e = l; e > 1; e--) {
			let t = r * 2 ** e, n = i * 2 ** e;
			p.drawImage(f, 0, 0, t, n, 0, 0, t / 2, n / 2);
		}
		p.globalCompositeOperation = "source-over", l > 0 && (t.imageSmoothingQuality = "high", t.globalCompositeOperation = "copy", t.drawImage(f, 0, 0, 2 * r, 2 * i, 0, 0, r, i), t.globalCompositeOperation = "source-over");
	}
	toCanvasImageSource() {
		if (this._closed) throw Error("VideoSample is closed.");
		if (D(this._data !== null), this._data instanceof mf || this._data instanceof Uint8Array) {
			let e = this.toVideoFrame();
			return queueMicrotask(() => e.close()), e;
		}
		return this._data;
	}
	async transform(t) {
		if (!t || typeof t != "object") throw TypeError("options must be an object.");
		if (t.width !== void 0 && (!Number.isInteger(t.width) || t.width <= 0)) throw TypeError("options.width, when provided, must be a positive integer.");
		if (t.height !== void 0 && (!Number.isInteger(t.height) || t.height <= 0)) throw TypeError("options.height, when provided, must be a positive integer.");
		if (t.roundDimensionsTo !== void 0 && (!Number.isInteger(t.roundDimensionsTo) || t.roundDimensionsTo <= 0)) throw TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
		if (t.fit !== void 0 && ![
			"fill",
			"contain",
			"cover"
		].includes(t.fit)) throw TypeError("options.fit, when provided, must be one of \"fill\", \"contain\", or \"cover\".");
		if (t.width !== void 0 && t.height !== void 0 && t.fit === void 0) throw TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
		if (t.rotate !== void 0 && ![
			0,
			90,
			180,
			270
		].includes(t.rotate)) throw TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
		if (t.flip !== void 0 && typeof t.flip != "boolean") throw TypeError("options.flip, when provided, must be a boolean.");
		if (t.crop !== void 0 && Ef(t.crop, "options."), t.alpha !== void 0 && !["keep", "discard"].includes(t.alpha)) throw TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
		let { rotation: n, flip: r } = h(this.rotation, this.flip, t.rotate ?? 0, t.flip ?? !1), [i, a] = n % 180 == 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth], o = t.crop;
		o &&= Tf(o, i, a);
		let s = o ? o.width : i, c = o ? o.height : a, l = s / c, u, d;
		t.width !== void 0 && t.height === void 0 ? (u = t.width, d = u / l) : t.width === void 0 && t.height !== void 0 ? (d = t.height, u = d * l) : t.width !== void 0 && t.height !== void 0 ? (u = t.width, d = t.height) : (u = s, d = c), u = tt(u, t.roundDimensionsTo ?? 1), d = tt(d, t.roundDimensionsTo ?? 1);
		let f = {
			width: u,
			height: d,
			fit: t.fit ?? "fill",
			rotation: n,
			flip: r,
			crop: o ?? {
				left: 0,
				top: 0,
				width: i,
				height: a
			},
			alpha: t.alpha ?? "keep"
		};
		for (let e of vf) {
			let t = e(this, f);
			if (M(t) && (t = await t), t !== null) return t;
		}
		let { canvas: p, context: m, isNew: g } = Sf(f.width, f.height);
		return this._drawWithFitAndMipmapping(p, m, {
			fit: f.fit,
			rotation: f.rotation,
			flip: f.flip,
			crop: f.crop,
			targetIsFresh: g,
			fillBlack: f.alpha === "discard"
		}), new e(p, {
			timestamp: this.timestamp,
			duration: this.duration,
			rotation: 0,
			flip: !1,
			encodeOptions: this.encodeOptions
		});
	}
	setRotation(e) {
		if (![
			0,
			90,
			180,
			270
		].includes(e)) throw TypeError("newRotation must be 0, 90, 180, or 270.");
		this.rotation = e;
	}
	setFlip(e) {
		if (typeof e != "boolean") throw TypeError("newFlip must be a boolean.");
		this.flip = e;
	}
	setTimestamp(e) {
		if (!Number.isFinite(e)) throw TypeError("newTimestamp must be a number.");
		this.timestamp = e;
	}
	setDuration(e) {
		if (!Number.isFinite(e) || e < 0) throw TypeError("newDuration must be a non-negative number.");
		this.duration = e;
	}
	setEncodeOptions(e) {
		if (!e || typeof e != "object") throw TypeError("newEncodeOptions must be an object.");
		this.encodeOptions = e;
	}
	[Symbol.dispose]() {
		this.close();
	}
}, vf = [], yf = 3, bf = [], xf = 0, Sf = (e, t) => {
	for (let n of bf) if (n.canvas.width === e && n.canvas.height === t) return n.age = xf++, {
		canvas: n.canvas,
		context: n.context,
		isNew: !1
	};
	let n;
	if (typeof OffscreenCanvas < "u") n = new OffscreenCanvas(e, t);
	else {
		if (typeof window > "u" || typeof document > "u") throw Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
		n = document.createElement("canvas"), n.width = e, n.height = t;
	}
	let r = n.getContext("2d", {
		alpha: !0,
		willReadFrequently: !1
	});
	if (!r) throw Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
	return bf.length >= yf && bf.splice(sn(bf, (e) => e.age), 1), bf.push({
		canvas: n,
		context: r,
		age: xf++
	}), {
		canvas: n,
		context: r,
		isNew: !0
	};
}, Cf = class {
	constructor(e) {
		if (e !== void 0) {
			if (!e || typeof e != "object") throw TypeError("init.colorSpace, when provided, must be an object.");
			let t = Object.keys(ne);
			if (e.primaries != null && !t.includes(e.primaries)) throw TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);
			let n = Object.keys(ie);
			if (e.transfer != null && !n.includes(e.transfer)) throw TypeError(`init.colorSpace.transfer, when provided, must be one of ${n.join(", ")}.`);
			let r = Object.keys(oe);
			if (e.matrix != null && !r.includes(e.matrix)) throw TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(", ")}.`);
			if (e.fullRange != null && typeof e.fullRange != "boolean") throw TypeError("init.colorSpace.fullRange, when provided, must be a boolean.");
		}
		this.primaries = e?.primaries ?? null, this.transfer = e?.transfer ?? null, this.matrix = e?.matrix ?? null, this.fullRange = e?.fullRange ?? null;
	}
	toJSON() {
		return {
			primaries: this.primaries,
			transfer: this.transfer,
			matrix: this.matrix,
			fullRange: this.fullRange
		};
	}
}, wf = (e) => typeof VideoFrame < "u" && e instanceof VideoFrame, Tf = (e, t, n) => {
	let r = Math.min(e.left, t), i = Math.min(e.top, n), a = Math.min(e.width, t - r), o = Math.min(e.height, n - i);
	return D(a >= 0), D(o >= 0), {
		left: r,
		top: i,
		width: a,
		height: o
	};
}, Ef = (e, t) => {
	if (!e || typeof e != "object") throw TypeError(t + "crop, when provided, must be an object.");
	if (!Number.isInteger(e.left) || e.left < 0) throw TypeError(t + "crop.left must be a non-negative integer.");
	if (!Number.isInteger(e.top) || e.top < 0) throw TypeError(t + "crop.top must be a non-negative integer.");
	if (!Number.isInteger(e.width) || e.width < 0) throw TypeError(t + "crop.width must be a non-negative integer.");
	if (!Number.isInteger(e.height) || e.height < 0) throw TypeError(t + "crop.height must be a non-negative integer.");
}, ep = (e) => {
	if (ln(e, "init.visibleRect"), e.width === 0 || e.height === 0) throw TypeError("init.visibleRect must not be empty.");
}, tp = (e) => {
	if (!e || typeof e != "object") throw TypeError("options must be an object.");
	if (e.colorSpace !== void 0 && !["display-p3", "srgb"].includes(e.colorSpace)) throw TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
	if (e.format !== void 0 && typeof e.format != "string") throw TypeError("options.format, when provided, must be a string.");
	if (e.layout !== void 0) {
		if (!Array.isArray(e.layout)) throw TypeError("options.layout, when provided, must be an array.");
		for (let t of e.layout) {
			if (!t || typeof t != "object") throw TypeError("Each entry in options.layout must be an object.");
			if (!Number.isInteger(t.offset) || t.offset < 0) throw TypeError("plane.offset must be a non-negative integer.");
			if (!Number.isInteger(t.stride) || t.stride < 0) throw TypeError("plane.stride must be a non-negative integer.");
		}
	}
	if (e.rect !== void 0) {
		if (!e.rect || typeof e.rect != "object") throw TypeError("options.rect, when provided, must be an object.");
		if (e.rect.x !== void 0 && (!Number.isInteger(e.rect.x) || e.rect.x < 0)) throw TypeError("options.rect.x, when provided, must be a non-negative integer.");
		if (e.rect.y !== void 0 && (!Number.isInteger(e.rect.y) || e.rect.y < 0)) throw TypeError("options.rect.y, when provided, must be a non-negative integer.");
		if (e.rect.width !== void 0 && (!Number.isInteger(e.rect.width) || e.rect.width < 0)) throw TypeError("options.rect.width, when provided, must be a non-negative integer.");
		if (e.rect.height !== void 0 && (!Number.isInteger(e.rect.height) || e.rect.height < 0)) throw TypeError("options.rect.height, when provided, must be a non-negative integer.");
	}
}, np = (e, t, n) => {
	let r = rp(e), i = [], a = 0;
	for (let e of r) {
		let r = Math.ceil(t / e.widthDivisor), o = Math.ceil(n / e.heightDivisor), s = r * e.sampleBytes, c = s * o;
		i.push({
			offset: a,
			stride: s
		}), a += c;
	}
	return i;
}, rp = (e) => {
	let t = (e, t, n, r, i) => {
		let a = [
			{
				sampleBytes: e,
				widthDivisor: 1,
				heightDivisor: 1
			},
			{
				sampleBytes: t,
				widthDivisor: n,
				heightDivisor: r
			},
			{
				sampleBytes: t,
				widthDivisor: n,
				heightDivisor: r
			}
		];
		return i && a.push({
			sampleBytes: e,
			widthDivisor: 1,
			heightDivisor: 1
		}), a;
	};
	switch (e) {
		case "I420": return t(1, 1, 2, 2, !1);
		case "I420P10":
		case "I420P12": return t(2, 2, 2, 2, !1);
		case "I420A": return t(1, 1, 2, 2, !0);
		case "I420AP10":
		case "I420AP12": return t(2, 2, 2, 2, !0);
		case "I422": return t(1, 1, 2, 1, !1);
		case "I422P10":
		case "I422P12": return t(2, 2, 2, 1, !1);
		case "I422A": return t(1, 1, 2, 1, !0);
		case "I422AP10":
		case "I422AP12": return t(2, 2, 2, 1, !0);
		case "I444": return t(1, 1, 1, 1, !1);
		case "I444P10":
		case "I444P12": return t(2, 2, 1, 1, !1);
		case "I444A": return t(1, 1, 1, 1, !0);
		case "I444AP10":
		case "I444AP12": return t(2, 2, 1, 1, !0);
		case "NV12": return [{
			sampleBytes: 1,
			widthDivisor: 1,
			heightDivisor: 1
		}, {
			sampleBytes: 2,
			widthDivisor: 2,
			heightDivisor: 2
		}];
		case "RGBA":
		case "RGBX":
		case "BGRA":
		case "BGRX": return [{
			sampleBytes: 4,
			widthDivisor: 1,
			heightDivisor: 1
		}];
		default: A(e), D(!1);
	}
}, ip = (e, t) => {
	let n = ap({
		x: e.visibleRect.left,
		y: e.visibleRect.top,
		width: e.visibleRect.width,
		height: e.visibleRect.height
	}, t.rect, e.visibleRect.left + e.visibleRect.width, e.visibleRect.top + e.visibleRect.height, e.format), r = t.layout, i;
	if (!t.format || t.format === e.format) i = e.format;
	else if ([
		"RGBA",
		"RGBX",
		"BGRA",
		"BGRX"
	].includes(t.format)) i = t.format;
	else throw Error("NotSupportedError: Invalid destination format.");
	return sp(n, i, r);
}, ap = (e, t, n, r, i) => {
	let a = { ...e };
	if (t !== void 0) {
		if (!t.width || !t.height) throw TypeError("visibleRect dimensions cannot be zero.");
		if ((t.x || 0) + (t.width || 0) > n) throw TypeError("visibleRect exceeds codedWidth.");
		if ((t.y || 0) + (t.height || 0) > r) throw TypeError("visibleRect exceeds codedHeight.");
		a.x = t.x || 0, a.y = t.y || 0, a.width = t.width || 0, a.height = t.height || 0;
	}
	if (!op(i, a)) throw TypeError("visibleRect alignment is invalid for the format.");
	return a;
}, op = (e, t) => {
	if (e === null) return !0;
	let n = rp(e);
	for (let e = 0; e < n.length; e++) {
		let r = n[e], i = r.widthDivisor, a = r.heightDivisor;
		if ((t.x || 0) % i !== 0 || (t.y || 0) % a !== 0) return !1;
	}
	return !0;
}, sp = (e, t, n) => {
	let r = rp(t), i = r.length;
	if (n !== void 0 && n.length !== i) throw TypeError(`Layout must have ${i} planes.`);
	let a = 0, o = [], s = [];
	for (let t = 0; t < i; t++) {
		let i = r[t], c = i.sampleBytes, l = i.widthDivisor, u = i.heightDivisor, d = {
			destinationOffset: 0,
			destinationStride: 0,
			sourceTop: 0,
			sourceHeight: 0,
			sourceLeftBytes: 0,
			sourceWidthBytes: 0
		};
		if (d.sourceTop = Math.ceil(Math.trunc(e.y || 0) / u), d.sourceHeight = Math.ceil(Math.trunc(e.height || 0) / u), d.sourceLeftBytes = Math.floor(Math.trunc(e.x || 0) / l) * c, d.sourceWidthBytes = Math.ceil(Math.trunc(e.width || 0) / l) * c, n !== void 0) {
			let e = n[t];
			if (e.stride < d.sourceWidthBytes) throw TypeError(`Stride for plane ${t} is too small.`);
			d.destinationOffset = e.offset, d.destinationStride = e.stride;
		} else d.destinationOffset = a, d.destinationStride = d.sourceWidthBytes;
		let f = d.destinationStride * d.sourceHeight + d.destinationOffset;
		if (f > 0xffffffff) throw TypeError("Allocation size exceeds limit.");
		s.push(f), a = Math.max(a, f);
		for (let e = 0; e < t; e++) {
			let n = o[e];
			if (!(s[t] <= n.destinationOffset || s[e] <= d.destinationOffset)) throw TypeError("Planes overlap.");
		}
		o.push(d);
	}
	return {
		allocationSize: a,
		computedLayouts: o
	};
}, cp = /* @__PURE__ */ new Set([
	"f32",
	"f32-planar",
	"s16",
	"s16-planar",
	"s32",
	"s32-planar",
	"u8",
	"u8-planar"
]), lp = class {
	constructor() {
		this._referenceCount = 0;
	}
}, up = class e {
	get microsecondTimestamp() {
		return Math.trunc(lt * this.timestamp);
	}
	get microsecondDuration() {
		return Math.trunc(lt * this.duration);
	}
	constructor(e) {
		if (this._closed = !1, hp(e)) {
			if (e.format === null) throw TypeError("AudioData with null format is not supported.");
			this._data = e, this.format = e.format, this.sampleRate = e.sampleRate, this.numberOfFrames = e.numberOfFrames, this.numberOfChannels = e.numberOfChannels, this.timestamp = e.timestamp / 1e6, this.duration = e.numberOfFrames / e.sampleRate;
		} else if (e instanceof lp) {
			if (this.format = e.getFormat(), !cp.has(this.format)) throw TypeError("getFormat() must return an AudioSampleFormat.");
			if (this.sampleRate = e.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw TypeError("getSampleRate() must return a positive integer.");
			if (this.numberOfFrames = e.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw TypeError("getNumberOfFrames() must return a non-negative integer.");
			if (this.numberOfChannels = e.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw TypeError("getNumberOfChannels() must return a positive integer.");
			if (this.timestamp = e.getTimestamp(), !Number.isFinite(this.timestamp)) throw TypeError("getTimestamp() must return a finite number.");
			this.duration = this.numberOfFrames / this.sampleRate, this._data = e, e._referenceCount++;
		} else {
			if (!e || typeof e != "object") throw TypeError("Invalid AudioDataInit: must be an object.");
			if (!cp.has(e.format)) throw TypeError("Invalid AudioDataInit: invalid format.");
			if (!Number.isFinite(e.sampleRate) || e.sampleRate <= 0) throw TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
			if (!Number.isInteger(e.numberOfChannels) || e.numberOfChannels <= 0) throw TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
			if (!Number.isFinite(e?.timestamp)) throw TypeError("init.timestamp must be a number.");
			let t = e.data.byteLength / (dp(e.format) * e.numberOfChannels), n;
			if (!Number.isInteger(t)) throw TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
			if (this.format = e.format, this.sampleRate = e.sampleRate, this.numberOfFrames = t, this.numberOfChannels = e.numberOfChannels, this.timestamp = e.timestamp, this.duration = t / e.sampleRate, e.data instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e.data instanceof SharedArrayBuffer) n = new Uint8Array(e.data);
			else if (ArrayBuffer.isView(e.data)) n = new Uint8Array(e.data.buffer, e.data.byteOffset, e.data.byteLength);
			else throw TypeError("Invalid AudioDataInit: data is not a BufferSource.");
			let r = this.numberOfFrames * this.numberOfChannels * dp(this.format);
			if (n.byteLength < r) throw TypeError("Invalid AudioDataInit: insufficient data size.");
			this._data = e._doNotCopy ? n : n.slice();
		}
		pf?.register(this, {
			type: "audio",
			data: this._data
		}, this);
	}
	allocationSize(e) {
		if (!e || typeof e != "object") throw TypeError("options must be an object.");
		if (!Number.isInteger(e.planeIndex) || e.planeIndex < 0) throw TypeError("planeIndex must be a non-negative integer.");
		if (e.format !== void 0 && !cp.has(e.format)) throw TypeError("Invalid format.");
		if (e.frameOffset !== void 0 && (!Number.isInteger(e.frameOffset) || e.frameOffset < 0)) throw TypeError("frameOffset must be a non-negative integer.");
		if (e.frameCount !== void 0 && (!Number.isInteger(e.frameCount) || e.frameCount < 0)) throw TypeError("frameCount must be a non-negative integer.");
		if (this._closed) throw Error("AudioSample is closed.");
		let t = e.format ?? this.format, n = e.frameOffset ?? 0;
		if (n > 0 && n >= this.numberOfFrames) throw RangeError("frameOffset out of range");
		let r = e.frameCount === void 0 ? this.numberOfFrames - n : e.frameCount;
		if (r > this.numberOfFrames - n) throw RangeError("frameCount out of range");
		let i = dp(t), a = fp(t);
		if (a && e.planeIndex >= this.numberOfChannels || !a && e.planeIndex !== 0) throw RangeError("planeIndex out of range");
		return (a ? r : r * this.numberOfChannels) * i;
	}
	copyTo(e, t) {
		if (!ue(e)) throw TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
		if (!t || typeof t != "object") throw TypeError("options must be an object.");
		if (!Number.isInteger(t.planeIndex) || t.planeIndex < 0) throw TypeError("planeIndex must be a non-negative integer.");
		if (t.format !== void 0 && !cp.has(t.format)) throw TypeError("Invalid format.");
		if (t.frameOffset !== void 0 && (!Number.isInteger(t.frameOffset) || t.frameOffset < 0)) throw TypeError("frameOffset must be a non-negative integer.");
		if (t.frameCount !== void 0 && (!Number.isInteger(t.frameCount) || t.frameCount < 0)) throw TypeError("frameCount must be a non-negative integer.");
		if (this._closed) throw Error("AudioSample is closed.");
		let { format: n, frameCount: r, frameOffset: i } = t, { planeIndex: a } = t, o = this.format, s = n ?? this.format;
		if (!s) throw Error("Destination format not determined");
		let c = this.numberOfFrames, l = this.numberOfChannels, u = i ?? 0;
		if (u > 0 && u >= c) throw RangeError("frameOffset out of range");
		let d = r === void 0 ? c - u : r;
		if (d > c - u) throw RangeError("frameCount out of range");
		let f = dp(s), p = fp(s);
		if (p && a >= l || !p && a !== 0) throw RangeError("planeIndex out of range");
		let m = (p ? d : d * l) * f;
		if (e.byteLength < m) throw RangeError("Destination buffer is too small");
		let h = C(e), g = mp(s);
		if (hp(this._data)) {
			if (pt() && l > 2 && s !== o) {
				_p(this._data, h, o, s, l, a, u, d);
				return;
			}
			try {
				this._data.copyTo(e, {
					planeIndex: a,
					frameOffset: u,
					frameCount: d,
					format: s
				});
				return;
			} catch (e) {
				if (s === "f32-planar") throw e;
				o = "f32-planar";
			}
		}
		let _ = pp(o), v = dp(o), y = fp(o), b;
		if (this._data instanceof lp) {
			let e = (e) => {
				let t = this._data.getDataPlane(e);
				if (!(t instanceof Uint8Array)) throw TypeError("getDataPlane() must return a Uint8Array.");
				let n = c * v * (y ? 1 : l);
				if (t.byteLength !== n) throw TypeError(`Data plane ${e} has invalid size. Expected exactly ${n} bytes, got ${t.byteLength} bytes.`);
				return t;
			};
			if (y) {
				if (p) b = e(a), a = 0;
				else {
					b = new Uint8Array(c * v * l);
					for (let t = 0; t < l; t++) {
						let n = e(t);
						b.set(n, t * c * v);
					}
				}
			} else b = e(0);
		} else if (this._data instanceof Uint8Array) b = this._data;
		else if (D(o === "f32-planar"), p) b = new Uint8Array(this._data.allocationSize({
			format: "f32-planar",
			planeIndex: a
		})), this._data.copyTo(b, {
			format: "f32-planar",
			planeIndex: a
		}), a = 0;
		else {
			b = new Uint8Array(this._data.allocationSize({
				format: "f32-planar",
				planeIndex: 0
			}) * l);
			for (let e = 0; e < l; e++) this._data.copyTo(b.subarray(e * c * v, (e + 1) * c * v), {
				format: "f32-planar",
				planeIndex: e
			});
		}
		let x = C(b);
		for (let e = 0; e < d; e++) if (p) {
			let t = e * f, n;
			n = y ? (a * c + (e + u)) * v : ((e + u) * l + a) * v, g(h, t, _(x, n));
		} else for (let t = 0; t < l; t++) {
			let n = (e * l + t) * f, r;
			r = y ? (t * c + (e + u)) * v : ((e + u) * l + t) * v, g(h, n, _(x, r));
		}
	}
	clone() {
		if (this._closed) throw Error("AudioSample is closed.");
		if (this._data instanceof lp) {
			let t = new e(this._data);
			return t.setTimestamp(this.timestamp), t;
		}
		if (hp(this._data)) {
			let t = new e(this._data.clone());
			return t.setTimestamp(this.timestamp), t;
		}
		return new e({
			format: this.format,
			sampleRate: this.sampleRate,
			numberOfFrames: this.numberOfFrames,
			numberOfChannels: this.numberOfChannels,
			timestamp: this.timestamp,
			data: this._data,
			_doNotCopy: !0
		});
	}
	trim(t, n = this.numberOfFrames) {
		if (!Number.isInteger(t) || t < 0) throw TypeError("startFrame must be a non-negative integer.");
		if (!Number.isInteger(n) || n < 0) throw TypeError("endFrame must be a non-negative integer.");
		if (t > this.numberOfFrames) throw RangeError("startFrame out of range.");
		if (n > this.numberOfFrames) throw RangeError("endFrame out of range.");
		if (n < t) throw RangeError("endFrame must not be less than startFrame.");
		if (this._closed) throw Error("AudioSample is closed.");
		let r = n - t, i = dp(this.format), a;
		if (fp(this.format)) {
			let e = r * i;
			if (a = new Uint8Array(e * this.numberOfChannels), r > 0) for (let n = 0; n < this.numberOfChannels; n++) this.copyTo(a.subarray(n * e, (n + 1) * e), {
				planeIndex: n,
				format: this.format,
				frameOffset: t,
				frameCount: r
			});
		} else a = new Uint8Array(r * this.numberOfChannels * i), r > 0 && this.copyTo(a, {
			planeIndex: 0,
			format: this.format,
			frameOffset: t,
			frameCount: r
		});
		return new e({
			data: a,
			format: this.format,
			sampleRate: this.sampleRate,
			numberOfChannels: this.numberOfChannels,
			timestamp: this.timestamp + t / this.sampleRate,
			_doNotCopy: !0
		});
	}
	close() {
		this._closed ||= (pf?.unregister(this), this._data instanceof lp ? (this._data._referenceCount--, this._data._referenceCount === 0 && this._data.close()) : hp(this._data) ? this._data.close() : this._data = /* @__PURE__ */ new Uint8Array(), !0);
	}
	toAudioData() {
		if (this._closed) throw Error("AudioSample is closed.");
		return this._data instanceof lp ? this._createAudioDataFromData() : hp(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
			format: this.format,
			sampleRate: this.sampleRate,
			numberOfFrames: this.numberOfFrames,
			numberOfChannels: this.numberOfChannels,
			timestamp: this.microsecondTimestamp,
			data: this._data.buffer instanceof ArrayBuffer ? this._data : this._data.slice()
		});
	}
	_createAudioDataFromData() {
		if (fp(this.format)) {
			let e = this.allocationSize({
				planeIndex: 0,
				format: this.format
			}), t = new ArrayBuffer(e * this.numberOfChannels);
			for (let n = 0; n < this.numberOfChannels; n++) this.copyTo(new Uint8Array(t, n * e, e), {
				planeIndex: n,
				format: this.format
			});
			return new AudioData({
				format: this.format,
				sampleRate: this.sampleRate,
				numberOfFrames: this.numberOfFrames,
				numberOfChannels: this.numberOfChannels,
				timestamp: this.microsecondTimestamp,
				data: t
			});
		}
		{
			let e = new ArrayBuffer(this.allocationSize({
				planeIndex: 0,
				format: this.format
			}));
			return this.copyTo(e, {
				planeIndex: 0,
				format: this.format
			}), new AudioData({
				format: this.format,
				sampleRate: this.sampleRate,
				numberOfFrames: this.numberOfFrames,
				numberOfChannels: this.numberOfChannels,
				timestamp: this.microsecondTimestamp,
				data: e
			});
		}
	}
	toAudioBuffer() {
		if (this._closed) throw Error("AudioSample is closed.");
		let e = new AudioBuffer({
			numberOfChannels: this.numberOfChannels,
			length: this.numberOfFrames,
			sampleRate: this.sampleRate
		}), t = new Float32Array(this.allocationSize({
			planeIndex: 0,
			format: "f32-planar"
		}) / 4);
		for (let n = 0; n < this.numberOfChannels; n++) this.copyTo(t, {
			planeIndex: n,
			format: "f32-planar"
		}), e.copyToChannel(t, n);
		return e;
	}
	setTimestamp(e) {
		if (!Number.isFinite(e)) throw TypeError("newTimestamp must be a number.");
		this.timestamp = e;
	}
	[Symbol.dispose]() {
		this.close();
	}
	static *_fromAudioBuffer(t, n) {
		if (!(t instanceof AudioBuffer)) throw TypeError("audioBuffer must be an AudioBuffer.");
		let r = t.numberOfChannels, i = t.sampleRate, a = t.length, o = Math.floor(24e4 / r), s = 0, c = a;
		for (; c > 0;) {
			let a = Math.min(o, c), l = new Float32Array(r * a);
			for (let e = 0; e < r; e++) t.copyFromChannel(l.subarray(e * a, (e + 1) * a), e, s);
			yield new e({
				format: "f32-planar",
				sampleRate: i,
				numberOfFrames: a,
				numberOfChannels: r,
				timestamp: n + s / i,
				data: l,
				_doNotCopy: !0
			}), s += a, c -= a;
		}
	}
	static fromAudioBuffer(t, n) {
		if (!(t instanceof AudioBuffer)) throw TypeError("audioBuffer must be an AudioBuffer.");
		let r = t.numberOfChannels, i = t.sampleRate, a = t.length, o = Math.floor(24e4 / r), s = 0, c = a, l = [];
		for (; c > 0;) {
			let a = Math.min(o, c), u = new Float32Array(r * a);
			for (let e = 0; e < r; e++) t.copyFromChannel(u.subarray(e * a, (e + 1) * a), e, s);
			let d = new e({
				format: "f32-planar",
				sampleRate: i,
				numberOfFrames: a,
				numberOfChannels: r,
				timestamp: n + s / i,
				data: u,
				_doNotCopy: !0
			});
			l.push(d), s += a, c -= a;
		}
		return l;
	}
}, dp = (e) => {
	switch (e) {
		case "u8":
		case "u8-planar": return 1;
		case "s16":
		case "s16-planar": return 2;
		case "s32":
		case "s32-planar":
		case "f32":
		case "f32-planar": return 4;
		default: throw Error("Unknown AudioSampleFormat");
	}
}, fp = (e) => {
	switch (e) {
		case "u8-planar":
		case "s16-planar":
		case "s32-planar":
		case "f32-planar": return !0;
		default: return !1;
	}
}, pp = (e) => {
	switch (e) {
		case "u8":
		case "u8-planar": return (e, t) => (e.getUint8(t) - 128) / 128;
		case "s16":
		case "s16-planar": return (e, t) => e.getInt16(t, !0) / 32768;
		case "s32":
		case "s32-planar": return (e, t) => e.getInt32(t, !0) / 0x80000000;
		case "f32":
		case "f32-planar": return (e, t) => e.getFloat32(t, !0);
	}
}, mp = (e) => {
	switch (e) {
		case "u8":
		case "u8-planar": return (e, t, n) => e.setUint8(t, j(Math.round(n * 128) + 128, 0, 255));
		case "s16":
		case "s16-planar": return (e, t, n) => e.setInt16(t, j(Math.round(n * 32768), -32768, 32767), !0);
		case "s32":
		case "s32-planar": return (e, t, n) => e.setInt32(t, j(Math.round(n * 0x80000000), -0x80000000, 0x7fffffff), !0);
		case "f32":
		case "f32-planar": return (e, t, n) => e.setFloat32(t, n, !0);
	}
}, hp = (e) => typeof AudioData < "u" && e instanceof AudioData, gp = (e) => {
	switch (e) {
		case "u8-planar": return "u8";
		case "s16-planar": return "s16";
		case "s32-planar": return "s32";
		case "f32-planar": return "f32";
		default: return e;
	}
}, _p = (e, t, n, r, i, a, o, s) => {
	let c = pp(n), l = mp(r), u = dp(n), d = dp(r), f = fp(n);
	if (fp(r)) {
		if (f) {
			let r = new ArrayBuffer(s * u), i = C(r);
			e.copyTo(r, {
				planeIndex: a,
				frameOffset: o,
				frameCount: s,
				format: n
			});
			for (let e = 0; e < s; e++) {
				let n = e * u;
				l(t, e * d, c(i, n));
			}
		} else {
			let r = new ArrayBuffer(s * i * u), f = C(r);
			e.copyTo(r, {
				planeIndex: 0,
				frameOffset: o,
				frameCount: s,
				format: n
			});
			for (let e = 0; e < s; e++) {
				let n = (e * i + a) * u;
				l(t, e * d, c(f, n));
			}
		}
	} else if (f) {
		let r = s * u, a = new ArrayBuffer(r), f = C(a);
		for (let r = 0; r < i; r++) {
			e.copyTo(a, {
				planeIndex: r,
				frameOffset: o,
				frameCount: s,
				format: n
			});
			for (let e = 0; e < s; e++) {
				let n = e * u;
				l(t, (e * i + r) * d, c(f, n));
			}
		}
	} else {
		let r = new ArrayBuffer(s * i * u), a = C(r);
		e.copyTo(r, {
			planeIndex: 0,
			frameOffset: o,
			frameCount: s,
			format: n
		});
		for (let e = 0; e < s; e++) for (let n = 0; n < i; n++) {
			let r = e * i + n, o = r * u;
			l(t, r * d, c(a, o));
		}
	}
}, vp = (e, t) => {
	let n = e.allocationSize({
		format: t,
		planeIndex: 0
	}), r = new ArrayBuffer(n);
	return e.copyTo(r, {
		format: t,
		planeIndex: 0
	}), new up({
		data: r,
		format: t,
		numberOfChannels: e.numberOfChannels,
		sampleRate: e.sampleRate,
		timestamp: e.timestamp,
		duration: e.duration,
		_doNotCopy: !0
	});
}, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = (e) => {
	if (!e || typeof e != "object") throw TypeError("Encoding config must be an object.");
	if (!bv.includes(e.codec)) throw TypeError(`Invalid video codec '${e.codec}'. Must be one of: ${bv.join(", ")}.`);
	let t = e.bitrate;
	if (e.quality === void 0 && t === void 0) throw TypeError("config.quality must be provided.");
	if (e.quality !== void 0 && t !== void 0) throw TypeError("config.quality and config.bitrate cannot both be provided.");
	if (e.quality !== void 0 && !(e.quality instanceof R)) throw TypeError("config.quality, when provided, must be a Quality.");
	if (t !== void 0 && !(t instanceof R) && (!Number.isInteger(t) || t <= 0)) throw TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
	if (e.keyFrameInterval !== void 0 && (!Number.isFinite(e.keyFrameInterval) || e.keyFrameInterval < 0)) throw TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
	if (e.sizeChangeBehavior !== void 0 && ![
		"deny",
		"passThrough",
		"fill",
		"contain",
		"cover"
	].includes(e.sizeChangeBehavior)) throw TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
	if (e.transform !== void 0) {
		if (typeof e.transform != "object" || !e.transform) throw TypeError("config.transform, when provided, must be an object.");
		if (e.transform.width !== void 0 && (!Number.isInteger(e.transform.width) || e.transform.width <= 0)) throw TypeError("config.transform.width, when provided, must be a positive integer.");
		if (e.transform.height !== void 0 && (!Number.isInteger(e.transform.height) || e.transform.height <= 0)) throw TypeError("config.transform.height, when provided, must be a positive integer.");
		if (e.transform.fit !== void 0 && ![
			"fill",
			"contain",
			"cover"
		].includes(e.transform.fit)) throw TypeError("config.transform.fit, when provided, must be one of \"fill\", \"contain\", or \"cover\".");
		if (e.transform.width !== void 0 && e.transform.height !== void 0 && e.transform.fit === void 0 && ![
			"fill",
			"contain",
			"cover"
		].includes(e.sizeChangeBehavior)) throw TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
		if (e.transform.fit !== void 0 && [
			"fill",
			"contain",
			"cover"
		].includes(e.sizeChangeBehavior) && e.transform.fit !== e.sizeChangeBehavior) throw TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
		if (e.transform.rotate !== void 0 && ![
			0,
			90,
			180,
			270
		].includes(e.transform.rotate)) throw TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
		if (e.transform.flip !== void 0 && typeof e.transform.flip != "boolean") throw TypeError("config.transform.flip, when provided, must be a boolean.");
		if (e.transform.crop !== void 0 && Ef(e.transform.crop, "config.transform."), e.transform.alpha !== void 0 && !["keep", "discard"].includes(e.transform.alpha)) throw TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");
		if (e.transform.process !== void 0 && typeof e.transform.process != "function") throw TypeError("config.transform.process, when provided, must be a function.");
		if (e.transform.frameRate !== void 0 && (!Number.isFinite(e.transform.frameRate) || e.transform.frameRate <= 0)) throw TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
		if (e.transform.force !== void 0 && typeof e.transform.force != "boolean") throw TypeError("config.transform.force, when provided, must be a boolean.");
	}
	if (e.onEncodedPacket !== void 0 && typeof e.onEncodedPacket != "function") throw TypeError("config.onEncodedPacket, when provided, must be a function.");
	if (e.onEncoderConfig !== void 0 && typeof e.onEncoderConfig != "function") throw TypeError("config.onEncoderConfig, when provided, must be a function.");
	if (e.onEncodedSample !== void 0 && typeof e.onEncodedSample != "function") throw TypeError("config.onEncodedSample, when provided, must be a function.");
	Sp(e.codec, e);
}, Sp = (e, t) => {
	if (!t || typeof t != "object") throw TypeError("Encoding options must be an object.");
	if (t.alpha !== void 0 && !["discard", "keep"].includes(t.alpha)) throw TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
	let n = t.bitrateMode;
	if (n !== void 0 && !["constant", "variable"].includes(n)) throw TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
	if (t.latencyMode !== void 0 && !["quality", "realtime"].includes(t.latencyMode)) throw TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
	if (t.fullCodecString !== void 0 && typeof t.fullCodecString != "string") throw TypeError("fullCodecString, when provided, must be a string.");
	if (t.fullCodecString !== void 0 && xy(t.fullCodecString) !== e) throw TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${e}).`);
	if (t.hardwareAcceleration !== void 0 && ![
		"no-preference",
		"prefer-hardware",
		"prefer-software"
	].includes(t.hardwareAcceleration)) throw TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
	if (t.scalabilityMode !== void 0 && typeof t.scalabilityMode != "string") throw TypeError("scalabilityMode, when provided, must be a string.");
	if (t.contentHint !== void 0 && typeof t.contentHint != "string") throw TypeError("contentHint, when provided, must be a string.");
}, Cp = (e) => {
	let t = e.bitrateMode, n = e.quality._toVideoRateControl(e.codec, e.width, e.height, t), r = (t, n, r) => ({
		codec: e.fullCodecString ?? cy(e.codec, e.width, e.height, r, e.alpha === "keep"),
		width: e.width,
		height: e.height,
		displayWidth: e.squarePixelWidth,
		displayHeight: e.squarePixelHeight,
		bitrate: t,
		bitrateMode: n,
		alpha: e.alpha ?? "discard",
		framerate: e.framerate,
		latencyMode: e.latencyMode,
		hardwareAcceleration: e.hardwareAcceleration,
		scalabilityMode: e.scalabilityMode,
		contentHint: e.contentHint,
		...Sy(e.codec)
	}), i = [];
	return n.quantizer !== null && i.push({
		config: r(void 0, "quantizer", n.bitrate),
		quantizer: n.quantizer
	}), n.bitrateMode !== "quantizer" && i.push({
		config: r(n.bitrate, n.bitrateMode, n.bitrate),
		quantizer: null
	}), D(i.length > 0), i;
}, wp = (e) => {
	if (!e || typeof e != "object") throw TypeError("Encoding config must be an object.");
	if (!Cv.includes(e.codec)) throw TypeError(`Invalid audio codec '${e.codec}'. Must be one of: ${Cv.join(", ")}.`);
	let t = e.bitrate;
	if (e.quality === void 0 && t === void 0 && !(xv.includes(e.codec) || e.codec === "flac" || e.codec === "truehd")) throw TypeError("config.quality must be provided for compressed audio codecs.");
	if (e.quality !== void 0 && t !== void 0) throw TypeError("config.quality and config.bitrate cannot both be provided.");
	if (e.quality !== void 0 && !(e.quality instanceof R)) throw TypeError("config.quality, when provided, must be a Quality.");
	if (t !== void 0 && !(t instanceof R) && (!Number.isInteger(t) || t <= 0)) throw TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
	if (e.transform !== void 0) {
		if (typeof e.transform != "object" || !e.transform) throw TypeError("config.transform, when provided, must be an object.");
		if (e.transform.numberOfChannels !== void 0 && (!Number.isInteger(e.transform.numberOfChannels) || e.transform.numberOfChannels <= 0)) throw TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
		if (e.transform.sampleRate !== void 0 && (!Number.isInteger(e.transform.sampleRate) || e.transform.sampleRate <= 0)) throw TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
		if (e.transform.sampleFormat !== void 0 && ![
			"u8",
			"s16",
			"s32",
			"f32"
		].includes(e.transform.sampleFormat)) throw TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
		if (e.transform.process !== void 0 && typeof e.transform.process != "function") throw TypeError("config.transform.process, when provided, must be a function.");
	}
	if (e.onEncodedPacket !== void 0 && typeof e.onEncodedPacket != "function") throw TypeError("config.onEncodedPacket, when provided, must be a function.");
	if (e.onEncoderConfig !== void 0 && typeof e.onEncoderConfig != "function") throw TypeError("config.onEncoderConfig, when provided, must be a function.");
	if (e.onEncodedSample !== void 0 && typeof e.onEncodedSample != "function") throw TypeError("config.onEncodedSample, when provided, must be a function.");
	Tp(e.codec, e);
}, Tp = (e, t) => {
	if (!t || typeof t != "object") throw TypeError("Encoding options must be an object.");
	let n = t.bitrateMode;
	if (n !== void 0 && !["constant", "variable"].includes(n)) throw TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
	if (t.fullCodecString !== void 0 && typeof t.fullCodecString != "string") throw TypeError("fullCodecString, when provided, must be a string.");
	if (t.fullCodecString !== void 0 && xy(t.fullCodecString) !== e) throw TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${e}).`);
}, Ep = (e) => {
	let t = e.bitrateMode;
	return {
		codec: e.fullCodecString ?? fy(e.codec),
		numberOfChannels: e.numberOfChannels,
		sampleRate: e.sampleRate,
		bitrate: e.quality?._toAudioBitrate(e.codec, e.numberOfChannels),
		bitrateMode: e.quality?._bitrateMode ?? t,
		...Cy(e.codec)
	};
}, R = class {
	constructor(e) {
		if ((typeof e == "number" || typeof e == "string") && (e = { quality: e }), !e || typeof e != "object") throw TypeError("options must be an object.");
		if (e.bitrateMode !== void 0 && !["constant", "variable"].includes(e.bitrateMode)) throw TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
		if ("quality" in e) {
			if (typeof e.quality == "string" ? !Object.prototype.hasOwnProperty.call(em, e.quality) : typeof e.quality != "number" || Number.isNaN(e.quality)) throw TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
			if (e.preferBitrate !== void 0 && typeof e.preferBitrate != "boolean") throw TypeError("options.preferBitrate, when provided, must be a boolean.");
			if ("bitrate" in e || "quantizer" in e) throw TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
			this._quality = typeof e.quality == "string" ? em[e.quality] : e.quality, this._preferBitrate = e.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0;
		} else {
			if (e.bitrate !== void 0 && (!Number.isInteger(e.bitrate) || e.bitrate <= 0)) throw TypeError("options.bitrate, when provided, must be a positive integer.");
			if (e.quantizer !== void 0 && (!Number.isInteger(e.quantizer) || e.quantizer < 0)) throw TypeError("options.quantizer, when provided, must be a non-negative integer.");
			if (e.bitrate === void 0 && e.quantizer === void 0) throw TypeError("At least one of options.bitrate or options.quantizer must be set.");
			if ("preferBitrate" in e) throw TypeError("options.preferBitrate can only be combined with options.quality.");
			this._quality = void 0, this._preferBitrate = !1, this._bitrate = e.bitrate, this._quantizer = e.quantizer;
		}
		this._bitrateMode = e.bitrateMode;
	}
	_toVideoRateControl(e, t, n, r) {
		let i = tm[e], a = null, o = this._bitrateMode ?? r ?? "variable", s;
		if (this._quantizer !== void 0) {
			if (!i) {
				if (this._bitrate === void 0) throw Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`);
			} else if (this._quantizer < i.min || this._quantizer > i.max) {
				if (this._bitrate === void 0) throw Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${i.min} and ${i.max}.`);
			} else a = this._quantizer, this._bitrate === void 0 && (o = "quantizer");
		} else this._bitrate === void 0 && i && !this._preferBitrate && (D(this._quality !== void 0), a = j(Math.round(((e, t, n) => e + (t - e) * n)(i.worst, i.best, this._quality)), i.min, i.max));
		if (this._bitrate !== void 0) s = this._bitrate;
		else {
			let r = this._quality;
			r === void 0 && (D(a !== null && i), r = j((a - i.worst) / (i.best - i.worst), 0, 1)), s = rm(e, t, n, nm(r));
		}
		return {
			quantizer: a,
			bitrate: s,
			bitrateMode: o
		};
	}
	_toVideoBitrate(e, t, n) {
		return this._bitrate === void 0 ? (D(this._quality !== void 0), rm(e, t, n, nm(this._quality))) : this._bitrate;
	}
	_toAudioBitrate(e, t) {
		if (xv.includes(e) || e === "flac" || e === "truehd") return;
		if (this._bitrate !== void 0) return this._bitrate;
		if (this._quality === void 0) throw Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
		let n = nm(this._quality), r = {
			aac: 128e3,
			opus: 64e3,
			mp3: 16e4,
			vorbis: 64e3,
			ac3: 384e3,
			eac3: 192e3,
			dts: 768e3
		}[e];
		if (!r) throw Error(`Unhandled codec: ${e}`);
		let i = r * n;
		return (e === "opus" || e === "vorbis") && (i *= t / 2), e === "aac" ? i = [
			96e3,
			128e3,
			16e4,
			192e3
		].reduce((e, t) => Math.abs(t - i) < Math.abs(e - i) ? t : e) : e === "opus" || e === "vorbis" ? i = Math.max(6e3, i) : e === "mp3" && (i = [
			8e3,
			16e3,
			24e3,
			32e3,
			4e4,
			48e3,
			64e3,
			8e4,
			96e3,
			112e3,
			128e3,
			16e4,
			192e3,
			224e3,
			256e3,
			32e4
		].reduce((e, t) => Math.abs(t - i) < Math.abs(e - i) ? t : e)), Math.round(i / 1e3) * 1e3;
	}
}, em = {
	"very-low": 0,
	low: .25,
	medium: .5,
	high: .75,
	"very-high": 1
}, tm = {
	avc: {
		min: 0,
		max: 51,
		worst: 41,
		best: 16
	},
	hevc: {
		min: 0,
		max: 51,
		worst: 41,
		best: 16
	},
	vp9: (yt() ?? 1e400) < 145 ? {
		min: 0,
		max: 63,
		worst: 52,
		best: 20
	} : {
		min: 0,
		max: 255,
		worst: 208,
		best: 80
	},
	av1: {
		min: 0,
		max: 255,
		worst: 208,
		best: 80
	}
}, nm = (e) => .3 * Math.exp(2.5538 * e), rm = (e, t, n, r) => {
	let i = 3e6 * (t * n / 2073600) ** .95 * {
		avc: 1,
		hevc: .6,
		vp9: .6,
		av1: .4,
		vp8: 1.2,
		prores: 22e7 / 3e6
	}[e] * r;
	return Math.ceil(i / 1e3) * 1e3;
}, im = (e, t) => {
	if (e === "avc") return { avc: { quantizer: t } };
	if (e === "hevc") return { hevc: { quantizer: t } };
	if (e === "vp9") return { vp9: { quantizer: t } };
	if (e === "av1") return { av1: { quantizer: t } };
	D(!1);
}, am = /* #__PURE__ */ new R("very-low"), om = /* #__PURE__ */ new R("medium"), sm = /* #__PURE__ */ new R("high"), cm = async (e, t = {}) => {
	let { width: n = 1280, height: r = 720, quality: i, bitrate: a, frameRate: o, ...s } = t;
	if (!bv.includes(e)) return !1;
	if (!Number.isInteger(n) || n <= 0) throw TypeError("width must be a positive integer.");
	if (!Number.isInteger(r) || r <= 0) throw TypeError("height must be a positive integer.");
	if (i !== void 0 && !(i instanceof R)) throw TypeError("quality, when provided, must be a Quality.");
	if (i !== void 0 && a !== void 0) throw TypeError("quality and bitrate cannot both be provided.");
	if (a !== void 0 && !(a instanceof R) && (!Number.isInteger(a) || a <= 0)) throw TypeError("bitrate must be a positive integer or a quality.");
	if (o !== void 0 && (!Number.isFinite(o) || o <= 0)) throw TypeError("frameRate, when provided, must be a finite positive number.");
	Sp(e, s);
	let c = um(i, a) ?? new R("medium"), l;
	try {
		l = Cp({
			codec: e,
			width: n,
			height: r,
			quality: c,
			framerate: o,
			...s,
			alpha: "discard"
		});
	} catch {
		return !1;
	}
	let u = JSON.stringify(l), d = yp.get(u);
	if (d) return d;
	let f = (async () => {
		for (let { config: t } of l) if (_m.some((n) => n.supports(e, t))) return !0;
		if (typeof VideoEncoder > "u" || (n % 2 == 1 || r % 2 == 1) && (e === "avc" || e === "hevc")) return !1;
		for (let { config: t, quantizer: i } of l) {
			try {
				if (!(await VideoEncoder.isConfigSupported(t)).supported) continue;
			} catch {
				continue;
			}
			if (!ht() || await new Promise(async (a) => {
				let o = new VideoEncoder({
					output: () => {},
					error: () => a(!1)
				});
				try {
					o.configure(t);
					let s = new Uint8Array(n * r * 4), c = new VideoFrame(s, {
						format: "RGBA",
						codedWidth: n,
						codedHeight: r,
						timestamp: 0
					});
					o.encode(c, i === null ? void 0 : im(e, i)), c.close(), await o.flush(), a(!0);
				} catch {
					a(!1);
				} finally {
					o.state !== "closed" && o.close();
				}
			})) return !0;
		}
		return !1;
	})();
	return yp.set(u, f), f;
}, lm = async (e, t = {}) => {
	let { numberOfChannels: n = 2, sampleRate: r = 48e3, quality: i, bitrate: a, ...o } = t;
	if (!Cv.includes(e)) return !1;
	if (!Number.isInteger(n) || n <= 0) throw TypeError("numberOfChannels must be a positive integer.");
	if (!Number.isInteger(r) || r <= 0) throw TypeError("sampleRate must be a positive integer.");
	if (i !== void 0 && !(i instanceof R)) throw TypeError("quality, when provided, must be a Quality.");
	if (i !== void 0 && a !== void 0) throw TypeError("quality and bitrate cannot both be provided.");
	if (a !== void 0 && !(a instanceof R) && (!Number.isInteger(a) || a <= 0)) throw TypeError("bitrate must be a positive integer.");
	Tp(e, o);
	let s = Ep({
		codec: e,
		numberOfChannels: n,
		sampleRate: r,
		quality: um(i, a) ?? new R("medium"),
		...o
	}), c = JSON.stringify(s), l = bp.get(c);
	if (l) return l;
	let u = (async () => {
		if (vm.some((t) => t.supports(e, s)) || xv.includes(e)) return !0;
		if (typeof AudioEncoder > "u") return !1;
		try {
			return (await AudioEncoder.isConfigSupported(s)).supported === !0;
		} catch {
			return !1;
		}
	})();
	return bp.set(c, u), u;
}, um = (e, t) => {
	if (e !== void 0) return e;
	if (t !== void 0) return t instanceof R ? t : new R({ bitrate: t });
}, dm = async (e = Cv, t) => {
	let n = await Promise.all(e.map((e) => lm(e, t)));
	return e.filter((e, t) => n[t]);
}, fm = async (e, t) => {
	for (let n of e) if (await cm(n, t)) return n;
	return null;
}, pm = class {
	static supports(e, t) {
		return !1;
	}
}, mm = class {
	static supports(e, t) {
		return !1;
	}
}, hm = [], gm = [], _m = [], vm = [], ym = (e) => {
	if (e.prototype instanceof pm) {
		if (_m.includes(e)) {
			N._warn("Video encoder already registered.");
			return;
		}
		_m.push(e), yp.clear();
	} else if (e.prototype instanceof mm) {
		if (vm.includes(e)) {
			N._warn("Audio encoder already registered.");
			return;
		}
		vm.push(e), bp.clear();
	} else throw TypeError("Encoder must be a CustomVideoEncoder or CustomAudioEncoder.");
}, bm = (e) => {
	let t = e >> 2, n = 4096, r = 0, i = 12, a = 0;
	for (t < 0 && (t = -t, r = 128), (t += 33) > 8191 && (t = 8191); (t & n) !== n && i >= 5;) n >>= 1, i--;
	return a = t >> i - 4 & 15, ~(r | i - 5 << 4 | a) & 255;
}, xm = (e) => {
	let t = 0, n = 0, r = ~e;
	r & 128 && (r &= -129, t = -1), n = ((r & 240) >> 4) + 5;
	let i = (1 << n | (r & 15) << n - 4 | 1 << n - 5) - 33;
	return (t === 0 ? i : -i) << 2;
}, Sm = (e) => {
	let t = 2048, n = 0, r = 11, i = 0, a = e >> 3;
	for (a < 0 ? a = -a - 1 : n = 128, a > 4095 && (a = 4095); (a & t) !== t && r >= 5;) t >>= 1, r--;
	return i = a >> (r === 4 ? 1 : r - 4) & 15, (n | r - 4 << 4 | i) ^ 85;
}, Cm = (e) => {
	let t = 0, n = 0, r = e ^ 85;
	r & 128 && (r &= -129, t = -1), n = ((r & 240) >> 4) + 4;
	let i = 0;
	return i = n === 4 ? r << 1 | 1 : 1 << n | (r & 15) << n - 4 | 1 << n - 5, (t === 0 ? -i : i) << 3;
}, wm = (e) => {
	if (!e || typeof e != "object") throw TypeError("options must be an object.");
	if (e.metadataOnly !== void 0 && typeof e.metadataOnly != "boolean") throw TypeError("options.metadataOnly, when defined, must be a boolean.");
	if (e.verifyKeyPackets !== void 0 && typeof e.verifyKeyPackets != "boolean") throw TypeError("options.verifyKeyPackets, when defined, must be a boolean.");
	if (e.verifyKeyPackets && e.metadataOnly) throw TypeError("options.verifyKeyPackets and options.metadataOnly cannot be enabled together.");
	if (e.skipLiveWait !== void 0 && typeof e.skipLiveWait != "boolean") throw TypeError("options.skipLiveWait, when defined, must be a boolean.");
}, Tm = (e) => {
	if (!nn(e)) throw TypeError("timestamp must be a number.");
}, Em = (e, t, n) => n.verifyKeyPackets ? t.then(async (t) => {
	if (!t || t.type === "delta") return t;
	let n = await e.determinePacketType(t);
	return n && (t.type = n), t;
}) : t, eh = class {
	constructor(e) {
		if (!(e instanceof ph)) throw TypeError("track must be an InputTrack.");
		this._track = e;
	}
	async getFirstPacket(e = {}) {
		if (wm(e), this._track.input._disposed) throw new tg();
		return Em(this._track, this._track._backing.getFirstPacket(e), e);
	}
	async getFirstKeyPacket(e = {}) {
		wm(e);
		let t = await this.getFirstPacket(e);
		return t ? t.type === "key" ? t : this.getNextKeyPacket(t, e) : null;
	}
	async getPacket(e, t = {}) {
		if (Tm(e), wm(t), this._track.input._disposed) throw new tg();
		return Em(this._track, this._track._backing.getPacket(e, t), t);
	}
	async getNextPacket(e, t = {}) {
		if (!(e instanceof F)) throw TypeError("packet must be an EncodedPacket.");
		if (wm(t), this._track.input._disposed) throw new tg();
		return Em(this._track, this._track._backing.getNextPacket(e, t), t);
	}
	async getKeyPacket(e, t = {}) {
		if (Tm(e), wm(t), this._track.input._disposed) throw new tg();
		if (!t.verifyKeyPackets) return this._track._backing.getKeyPacket(e, t);
		let n = await this._track._backing.getKeyPacket(e, t);
		for (; n;) {
			if (D(n.type === "key"), await this._track.determinePacketType(n) !== "delta") return n;
			let e = 1 / await this._track.getTimeResolution(), r;
			for (; !(!(r = await this._track._backing.getKeyPacket(n.timestamp - e, t)) || r.timestamp < n.timestamp);) e *= 2;
			n = r;
		}
		return null;
	}
	async getNextKeyPacket(e, t = {}) {
		if (!(e instanceof F)) throw TypeError("packet must be an EncodedPacket.");
		if (wm(t), this._track.input._disposed) throw new tg();
		if (!t.verifyKeyPackets) return this._track._backing.getNextKeyPacket(e, t);
		let n = await this._track._backing.getNextKeyPacket(e, t);
		for (; n;) {
			if (D(n.type === "key"), await this._track.determinePacketType(n) !== "delta") return n;
			n = await this._track._backing.getNextKeyPacket(n, t);
		}
		return null;
	}
	packets(e, t, n = {}) {
		if (e !== void 0 && !(e instanceof F)) throw TypeError("startPacket must be an EncodedPacket.");
		if (e !== void 0 && e.isMetadataOnly && !n?.metadataOnly) throw TypeError("startPacket can only be metadata-only if options.metadataOnly is enabled.");
		if (t !== void 0 && !(t instanceof F)) throw TypeError("endPacket must be an EncodedPacket.");
		if (wm(n), this._track.input._disposed) throw new tg();
		let r = [], { promise: i, resolve: a } = k(), { promise: o, resolve: s } = k(), c = !1, l = !1, u = null, d = !1, f = () => {
			if (r.length >= 128) return !0;
			if (r.length < 8) return !1;
			let e = 1e400, t = -1e400;
			for (let n of r) e = Math.min(e, n.timestamp), t = Math.max(t, n.timestamp);
			return t - e >= 1;
		};
		(async () => {
			let u = e ?? await this.getFirstPacket(n);
			for (; u && !l && !this._track.input._disposed && !(t && u.sequenceNumber >= t?.sequenceNumber);) f() ? ({promise: o, resolve: s} = k(), await o) : (r.push(u), a(), {promise: i, resolve: a} = k(), u = await this.getNextPacket(u, n));
			c = !0, a();
		})().catch((e) => {
			d || (u = e, d = !0, a());
		});
		let p = this._track;
		return {
			async next() {
				for (;;) if (p.input._disposed) throw new tg();
				else if (l) return {
					value: void 0,
					done: !0
				};
				else if (d) throw u;
				else if (r.length > 0) {
					let e = r.shift();
					return s(), {
						value: e,
						done: !1
					};
				} else if (c) return {
					value: void 0,
					done: !0
				};
				else await i;
			},
			async return() {
				return l = !0, s(), a(), {
					value: void 0,
					done: !0
				};
			},
			async throw(e) {
				throw e;
			},
			[Symbol.asyncIterator]() {
				return this;
			}
		};
	}
}, th = 4, nh = class {
	constructor(e, t) {
		this.onSample = e, this.onError = t, this.onDequeue = null;
	}
}, rh = class {
	mediaSamplesInRange(e = -1e400, t = 1e400, n) {
		Tm(e), Tm(t);
		let r = [], i = !1, a = null, { promise: o, resolve: s } = k(), { promise: c, resolve: l } = k(), u = !1, d = !1, f = !1, p = null, m = null, h = !1, g = {
			...n,
			verifyKeyPackets: !0,
			metadataOnly: !1
		}, _ = this._track, v = () => {
			a?.close(), a = null;
			for (let e of r) e.close();
			r.length = 0;
		}, y = () => {
			f = !0, d = !0, l(), s();
		};
		return _.input._disposed || _.input._disposeCallbacks.add(y), (async () => {
			p = await this._createDecoder((n) => {
				l(), n.timestamp >= t && (d = !0), d ? n.close() : (a && (n.timestamp > e ? (r.push(a), i = !0) : a.close()), n.timestamp >= e && (r.push(n), i = !0), a = i ? null : n, r.length > 0 && (s(), {promise: o, resolve: s} = k()));
			}, (e) => {
				f || (m = e, h = !0, y(), v());
			}), p.onDequeue = () => l();
			let n = this._createPacketSink(), { keyPacket: _ } = await ih(n, e, await this._getPreRollDuration(), g), b = _ ?? await n.getFirstKeyPacket(g), x = b, S = n.packets(b ?? void 0, void 0, g);
			for (await S.next(); x && !d && !this._track.input._disposed;) {
				if (r.length + p.getDecodeQueueSize() >= th) {
					({promise: c, resolve: l} = k()), await c;
					continue;
				}
				p.decode(x);
				let e = await S.next();
				if (e.done) break;
				x = e.value;
			}
			await S.return(), !f && !this._track.input._disposed && await p.flush(), !i && a && (r.push(a), a = null), u = !0, s();
		})().catch((e) => {
			f || (m = e, h = !0, y(), v());
		}).finally(() => {
			_.input._disposeCallbacks.delete(y), p?.close(), _.input._disposed && v();
		}), {
			async next() {
				for (;;) if (_.input._disposed) throw y(), v(), new tg();
				else if (h) throw h = !1, m;
				else if (f) return {
					value: void 0,
					done: !0
				};
				else if (r.length > 0) {
					let e = r.shift();
					return l(), {
						value: e,
						done: !1
					};
				} else if (!u) await o;
				else return {
					value: void 0,
					done: !0
				};
			},
			async return() {
				return y(), v(), {
					value: void 0,
					done: !0
				};
			},
			async throw(e) {
				throw await this.return(), e;
			},
			[Symbol.asyncIterator]() {
				return this;
			}
		};
	}
	mediaSamplesAtTimestamps(e, t) {
		Se(e);
		let n = xe(e), r = [], i = [], { promise: a, resolve: o } = k(), { promise: s, resolve: c } = k(), l = !1, u = !1, { promise: d, resolve: f } = k(), p = null, m = null, h = !1, g = (e) => {
			i.push(e), o(), {promise: a, resolve: o} = k();
		}, _ = null, v = (e) => {
			for (let t = 0; t < e; t++) g(_ && (t < e - 1 ? _.clone() : _));
			e === 0 && _?.close(), _ = null;
		}, y = {
			...t,
			verifyKeyPackets: !0,
			metadataOnly: !1
		}, b = this._track, x = () => {
			_?.close(), _ = null;
			for (let e of i) e?.close();
			i.length = 0;
		}, S = () => {
			u = !0, f(), c(), o();
		};
		return b.input._disposed || b.input._disposeCallbacks.add(S), (async () => {
			p = await this._createDecoder((e) => {
				if (c(), u) {
					e.close();
					return;
				}
				let t = 0;
				for (; r.length > 0 && e.timestamp - r[0] > 1e-10;) t++, r.shift();
				v(t), _ = e;
			}, (e) => {
				u || (m = e, h = !0, S(), x());
			}), p.onDequeue = () => c();
			let e = this._createPacketSink(), t = await this._getPreRollDuration(), a = null, b = -1e400, C = null, w = null, T = -1, E = async () => {
				D(C), D(p);
				let t = w;
				for (; !t || t.sequenceNumber < T;) {
					for (; i.length + p.getDecodeQueueSize() >= th && !u;) ({promise: s, resolve: c} = k()), await s;
					if (u) break;
					let n = t ? await e.getNextPacket(t, y) : C;
					if (!n) throw Error("Internal error: couldn't get next packet when one was expected.");
					p.decode(n), t = n;
				}
				w = t;
			}, ee = async () => {
				D(p), await p.flush(), v(r.length), r.length = 0;
			};
			try {
				for (;;) {
					let i = n.next();
					i.catch(() => {});
					let o = await Promise.race([i, d]);
					if ({promise: d, resolve: f} = k(), !o || o.done) break;
					let s = o.value;
					if (Tm(s), u || this._track.input._disposed) break;
					let c = await ih(e, s, t, y), l = c.targetPacket, p = c.keyPacket;
					if (l && !p) {
						let t = await e.getFirstKeyPacket(y);
						t && t.timestamp <= l.timestamp && (p = t);
					}
					!l || !p ? (a && await ee(), g(null), a = null) : ((!a || p.sequenceNumber > T + 1 || s < b) && (a && await ee(), C = p, w = null, T = -1), r.push(s), T = Math.max(l.sequenceNumber, T), a = l, b = s, await E());
				}
			} finally {
				n.return().catch(() => {});
			}
			!u && !this._track.input._disposed && await ee(), l = !0, o();
		})().catch((e) => {
			u || (m = e, h = !0, S(), x());
		}).finally(() => {
			b.input._disposeCallbacks.delete(S), p?.close(), b.input._disposed && x();
		}), {
			async next() {
				for (;;) if (b.input._disposed) throw S(), x(), new tg();
				else if (h) throw h = !1, m;
				else if (u) return {
					value: void 0,
					done: !0
				};
				else if (i.length > 0) {
					let e = i.shift();
					return D(e !== void 0), c(), {
						value: e,
						done: !1
					};
				} else if (!l) await a;
				else return {
					value: void 0,
					done: !0
				};
			},
			async return() {
				return S(), x(), {
					value: void 0,
					done: !0
				};
			},
			async throw(e) {
				throw await this.return(), e;
			},
			[Symbol.asyncIterator]() {
				return this;
			}
		};
	}
}, ih = async (e, t, n, r) => {
	let [i, a] = await Promise.all([e.getPacket(t, r), e.getKeyPacket(t - n, r)]);
	return i && a && a.timestamp > i.timestamp - n ? {
		targetPacket: i,
		keyPacket: await e.getKeyPacket(i.timestamp - n, r)
	} : {
		targetPacket: i,
		keyPacket: a
	};
}, ah = class extends nh {
	constructor(e, t, n, r, i, a, o) {
		super(e, t), this.codec = n, this.decoderConfig = r, this.rotation = i, this.flip = a, this.timeResolution = o, this.decoder = null, this.customDecoder = null, this.customDecoderCallSerializer = new dt(), this.customDecoderQueueSize = 0, this.inputTimestamps = [], this.sampleQueue = [], this.currentPacketIndex = 0, this.raslSkipped = !1, this.alphaDecoder = null, this.alphaHadKeyframe = !1, this.colorQueue = [], this.alphaQueue = [], this.merger = null, this.decodedAlphaChunkCount = 0, this.alphaDecoderQueueSize = 0, this.nullAlphaFrameQueue = [], this.currentAlphaPacketIndex = 0, this.alphaRaslSkipped = !1, this.finalSamples = [], this.mergeAlphaPromises = [], this.flushing = !1, this.frameCopyContext = null;
		let s = hm.find((e) => e.supports(n, r));
		if (s) this.customDecoder = new s(), this.customDecoder.codec = n, this.customDecoder.config = r, this.customDecoder.onSample = (e) => {
			if (!(e instanceof _f)) throw TypeError("The argument passed to onSample must be a VideoSample.");
			this.finalizeAndEmitSample(e);
		}, this.customDecoder.onError = (e) => {
			t(e);
		}, this.customDecoderCallSerializer.call(() => this.customDecoder.init()).catch((e) => t(e));
		else {
			let e = (e) => {
				if (this.alphaQueue.length > 0) {
					let t = this.alphaQueue.shift();
					D(t !== void 0), this.mergeAlpha(e, t);
				} else this.colorQueue.push(e);
			};
			if (_t()) {
				if (n === "avc" && this.decoderConfig.description) {
					let e = s_(S(this.decoderConfig.description));
					if (e && e.sequenceParameterSets.length > 0) {
						let t = u_(e.sequenceParameterSets[0]);
						t && t.frameMbsOnlyFlag === 0 && (this.decoderConfig = {
							...this.decoderConfig,
							hardwareAcceleration: "prefer-software"
						});
						let n = !1;
						for (let t = 0; t < e.sequenceParameterSets.length; t++) {
							let r = u_(e.sequenceParameterSets[t]);
							r && r.maxDecFrameBuffering !== 0 && r.bitstreamRestrictionFlag !== 1 && (e.sequenceParameterSets[t] = f_(r), n = !0);
						}
						n && (this.decoderConfig = {
							...this.decoderConfig,
							description: o_(e)
						});
					}
				}
				ce(this.decoderConfig.colorSpace) || (this.decoderConfig = {
					...this.decoderConfig,
					colorSpace: {
						primaries: this.decoderConfig.colorSpace?.primaries ?? "bt709",
						matrix: this.decoderConfig.colorSpace?.matrix ?? "bt709",
						transfer: this.decoderConfig.colorSpace?.transfer ?? "bt709",
						fullRange: this.decoderConfig.colorSpace?.fullRange ?? !1
					}
				});
			}
			let t = (/* @__PURE__ */ Error("Decoding error")).stack;
			this.decoder = new VideoDecoder({
				output: (t) => {
					try {
						e(this.copyFrameIfNeeded(t));
					} catch (e) {
						this.onError(e);
					}
				},
				error: (e) => {
					e.stack = t, this.onError(e);
				}
			}), this.decoder.addEventListener("dequeue", () => {
				this.onDequeue?.();
			}), this.decoder.configure(this.decoderConfig);
		}
	}
	getDecodeQueueSize() {
		return this.customDecoder ? this.customDecoderQueueSize : (D(this.decoder), Math.max(this.decoder.decodeQueueSize, this.alphaDecoder?.decodeQueueSize ?? 0) + this.finalSamples.length);
	}
	decode(e) {
		if (this.codec === "hevc" && this.currentPacketIndex > 0 && !this.raslSkipped) {
			if (this.hasHevcRaslPicture(e.data)) return;
			this.raslSkipped = !0;
		}
		if (this.customDecoder) this.customDecoderQueueSize++, this.customDecoderCallSerializer.call(() => this.customDecoder.decode(e)).catch((e) => this.onError(e)).finally(() => {
			this.customDecoderQueueSize--, this.onDequeue?.();
		});
		else {
			if (D(this.decoder), !pt()) {
				let t = p1(this.codec, e.data);
				for (let n = 0; n < t; n++) _e(this.inputTimestamps, e.timestamp, (e) => e);
			}
			if (_t() && this.currentPacketIndex === 0) {
				let t = this.fixFirstPacketDataForChromium(e.data);
				t && (e = e.clone({ data: t }));
			}
			this.decoder.decode(e.toEncodedVideoChunk()), this.decodeAlphaData(e);
		}
		this.currentPacketIndex++;
	}
	decodeAlphaData(e) {
		if (!e.sideData.alpha) {
			this.pushNullAlphaFrame();
			return;
		}
		if (this.merger ||= new oh(), !this.alphaDecoder) {
			let e = (e) => {
				if (this.colorQueue.length > 0) {
					let t = this.colorQueue.shift();
					D(t !== void 0), this.mergeAlpha(t, e);
				} else this.alphaQueue.push(e);
				for (this.decodedAlphaChunkCount++; this.nullAlphaFrameQueue.length > 0 && this.nullAlphaFrameQueue[0] === this.decodedAlphaChunkCount;) if (this.nullAlphaFrameQueue.shift(), this.colorQueue.length > 0) {
					let e = this.colorQueue.shift();
					D(e !== void 0), this.mergeAlpha(e, null);
				} else this.alphaQueue.push(null);
				this.alphaDecoderQueueSize--;
			}, t = (/* @__PURE__ */ Error("Decoding error")).stack;
			this.alphaDecoder = new VideoDecoder({
				output: (t) => {
					try {
						e(this.copyFrameIfNeeded(t));
					} catch (e) {
						this.onError(e);
					}
				},
				error: (e) => {
					e.stack = t, this.onError(e);
				}
			}), this.alphaDecoder.addEventListener("dequeue", () => {
				this.onDequeue?.();
			}), this.alphaDecoder.configure({
				...this.decoderConfig,
				colorSpace: {
					fullRange: !0,
					matrix: "bt709",
					primaries: "bt709",
					transfer: "bt709"
				}
			});
		}
		let t = f1(this.codec, this.decoderConfig, e.sideData.alpha);
		if (this.alphaHadKeyframe ||= t === "key", this.alphaHadKeyframe) {
			if (this.codec === "hevc" && this.currentAlphaPacketIndex > 0 && !this.alphaRaslSkipped) {
				if (this.hasHevcRaslPicture(e.sideData.alpha)) {
					this.pushNullAlphaFrame();
					return;
				}
				this.alphaRaslSkipped = !0;
			}
			if (_t() && this.currentAlphaPacketIndex === 0) {
				let t = this.fixFirstPacketDataForChromium(e.sideData.alpha);
				t && (e = e.clone({ sideData: {
					...e.sideData,
					alpha: t
				} }));
			}
			this.currentAlphaPacketIndex++, this.alphaDecoder.decode(e.alphaToEncodedVideoChunk(t ?? e.type)), this.alphaDecoderQueueSize++;
		} else this.pushNullAlphaFrame();
	}
	fixFirstPacketDataForChromium(e) {
		if (this.codec === "avc") {
			let t = [], n = !1;
			for (let r of wg(e, this.decoderConfig)) {
				let i = Tg(e[r.offset]);
				if (n ||= i >= 1 && i <= 5, i === xg.AUD) {
					if (n) break;
					t.length = 0;
				}
				i >= 20 && i <= 31 || t.push(e.subarray(r.offset, r.offset + r.length));
			}
			if (!this.decoderConfig.description) for (let e = 0; e < t.length; e++) {
				let n = t[e];
				if (Tg(n[0]) !== xg.SPS) continue;
				let r = u_(n);
				r && r.maxDecFrameBuffering !== 0 && r.bitstreamRestrictionFlag !== 1 && (t[e] = f_(r));
			}
			return i_(t, this.decoderConfig);
		}
		return this.codec === "hevc" ? e1(e, this.decoderConfig) : null;
	}
	pushNullAlphaFrame() {
		this.alphaDecoderQueueSize === 0 ? this.alphaQueue.push(null) : this.nullAlphaFrameQueue.push(this.decodedAlphaChunkCount + this.alphaDecoderQueueSize);
	}
	hasHevcRaslPicture(e) {
		for (let t of p_(e, this.decoderConfig)) {
			let n = m_(e[t.offset]);
			if (n === G.RASL_N || n === G.RASL_R) return !0;
		}
		return !1;
	}
	sampleHandler(e) {
		if (pt()) {
			if (this.sampleQueue.length > 0 && e.timestamp >= g(this.sampleQueue).timestamp) {
				for (let e of this.sampleQueue) this.finalizeAndEmitSample(e);
				this.sampleQueue.length = 0;
			}
			_e(this.sampleQueue, e, (e) => e.timestamp);
		} else {
			let t = this.inputTimestamps.shift();
			D(t !== void 0), e.setTimestamp(t), this.finalizeAndEmitSample(e);
		}
	}
	finalizeAndEmitSample(e) {
		e.setTimestamp(Math.round(e.timestamp * this.timeResolution) / this.timeResolution), e.setDuration(Math.round(e.duration * this.timeResolution) / this.timeResolution), e.setRotation(this.rotation), e.setFlip(this.flip), this.onSample(e);
	}
	async mergeAlpha(e, t) {
		let n = k();
		this.mergeAlphaPromises.push(n.promise);
		let r = { sample: null };
		this.finalSamples.push(r);
		try {
			for (t ? (D(this.merger), r.sample = new _f(await this.merger.merge(e, t))) : r.sample = new _f(e); this.finalSamples.length > 0 && this.finalSamples[0].sample !== null;) {
				let e = this.finalSamples.shift();
				this.sampleHandler(e.sample);
			}
		} catch (e) {
			for (ve(this.finalSamples, r); this.finalSamples.length > 0 && this.finalSamples[0].sample !== null;) this.finalSamples.shift().sample.close();
			this.onError(e);
		} finally {
			ve(this.mergeAlphaPromises, n.promise), n.resolve();
		}
	}
	copyFrameIfNeeded(e) {
		if (!_t() || !(bt === null ? bt = typeof navigator < "u" && /Android/.test(navigator.userAgent) : bt)) return e;
		let t = e.visibleRect, n = t.width, r = t.height;
		if (!this.frameCopyContext) {
			let e;
			if (!(e = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(n, r).getContext("2d", { alpha: !1 }) : document.createElement("canvas").getContext("2d", { alpha: !1 }))) throw Error("The '2d' canvas context is required to decode video on Chromium for Android.");
			this.frameCopyContext = e;
		}
		let i = this.frameCopyContext.canvas;
		(i.width !== n || i.height !== r) && (i.width = n, i.height = r), this.frameCopyContext.drawImage(e, 0, 0, n, r), this.flushing && this.frameCopyContext.getImageData(0, 0, 1, 1);
		let a = new VideoFrame(i, {
			timestamp: e.timestamp,
			duration: e.duration ?? void 0,
			displayWidth: e.displayWidth,
			displayHeight: e.displayHeight
		});
		return e.close(), a;
	}
	async flush() {
		if (this.customDecoder ? await this.customDecoderCallSerializer.call(() => this.customDecoder.flush()) : (D(this.decoder), this.flushing = !0, await Promise.all([this.decoder.flush(), this.alphaDecoder?.flush()]), this.flushing = !1, await Promise.all(this.mergeAlphaPromises), this.inputTimestamps.length = 0, this.colorQueue.forEach((e) => e.close()), this.colorQueue.length = 0, this.alphaQueue.forEach((e) => e?.close()), this.alphaQueue.length = 0, this.alphaHadKeyframe = !1, this.decodedAlphaChunkCount = 0, this.alphaDecoderQueueSize = 0, this.nullAlphaFrameQueue.length = 0, this.currentAlphaPacketIndex = 0, this.alphaRaslSkipped = !1), pt()) {
			for (let e of this.sampleQueue) this.finalizeAndEmitSample(e);
			this.sampleQueue.length = 0;
		}
		this.currentPacketIndex = 0, this.raslSkipped = !1;
	}
	close() {
		this.customDecoder ? this.customDecoderCallSerializer.call(() => this.customDecoder.close()).catch((e) => this.onError(e)) : (D(this.decoder), this.decoder.state !== "closed" && this.decoder.close(), this.alphaDecoder && this.alphaDecoder.state !== "closed" && this.alphaDecoder.close(), this.colorQueue.forEach((e) => e.close()), this.colorQueue.length = 0, this.alphaQueue.forEach((e) => e?.close()), this.alphaQueue.length = 0, this.merger?.close());
		for (let e of this.sampleQueue) e.close();
		this.sampleQueue.length = 0;
	}
}, oh = class {
	constructor() {
		this.workers = [], this.nextWorkerIndex = 0, this.pendingRequests = /* @__PURE__ */ new Map(), this.nextRequestId = 0;
	}
	merge(e, t) {
		if (this.workers.length === 0) {
			let e = j(navigator.hardwareConcurrency, 1, 4);
			for (let t = 0; t < e; t++) {
				let e = dn("color-alpha-merger", sh);
				e.addEventListener("message", (e) => {
					let t = e.data, n = this.pendingRequests.get(t.id);
					n ? (this.pendingRequests.delete(t.id), "error" in t ? n.reject(Error(t.error)) : n.resolve(t.frame)) : "frame" in t && t.frame.close();
				}), e.addEventListener("error", (e) => {
					let t = Error(e.message || "Color/alpha merge worker error.");
					for (let e of this.pendingRequests.values()) e.reject(t);
					this.pendingRequests.clear();
				}), this.workers.push(e);
			}
		}
		let n = this.nextRequestId++, r = k();
		this.pendingRequests.set(n, r);
		let i = this.workers[this.nextWorkerIndex];
		return this.nextWorkerIndex = (this.nextWorkerIndex + 1) % this.workers.length, i.postMessage({
			id: n,
			color: e,
			alpha: t
		}, { transfer: [e, t] }), r.promise;
	}
	close() {
		for (let e of this.workers) e.terminate();
		this.workers.length = 0;
		let e = /* @__PURE__ */ Error("Color/alpha merger closed.");
		for (let t of this.pendingRequests.values()) t.reject(e);
		this.pendingRequests.clear();
	}
}, sh = () => {
	let e = null, t = null, n = Promise.resolve();
	self.addEventListener("message", (e) => {
		let { id: t, color: i, alpha: a } = e.data;
		n = n.then(async () => {
			try {
				let e = await r(i, a);
				self.postMessage({
					id: t,
					frame: e
				}, { transfer: [e] });
			} catch (e) {
				self.postMessage({
					id: t,
					error: e.message
				});
			} finally {
				i.close(), a.close();
			}
		});
	});
	let r = async (e, t) => {
		let n = e.format, r = t.format;
		if (!n || !r) throw Error("CPU color/alpha merging requires a known VideoFrame format.");
		let s = n.includes("P10"), c = n.includes("P12"), l = r.includes("P10"), u = r.includes("P12");
		if (l !== s || u !== c) throw Error(`CPU color/alpha merging requires the alpha frame to have the same bit depth as the color frame (color: '${n}', alpha: '${r}').`);
		if (n === "RGBX" || n === "RGBA" || n === "BGRX" || n === "BGRA") return await i(e, t, n);
		if (n === "I420" || n === "I420P10" || n === "I420P12" || n === "I422" || n === "I422P10" || n === "I422P12" || n === "I444" || n === "I444P10" || n === "I444P12") return await a(e, t, n);
		if (n === "NV12") return await o(e, t);
		throw Error(`CPU color/alpha merging does not support format '${n}'.`);
	}, i = async (e, t, n) => {
		let r = e.visibleRect?.width ?? e.codedWidth, i = e.visibleRect?.height ?? e.codedHeight, a = r * i, o = new Uint8Array(a * 4);
		await e.copyTo(o);
		let c = await s(t, r, i, 1);
		for (let e = 0, t = 3; e < a; e++, t += 4) o[t] = c[e];
		let l = {
			format: n === "RGBX" || n === "RGBA" ? "RGBA" : "BGRA",
			codedWidth: r,
			codedHeight: i,
			displayWidth: e.displayWidth,
			displayHeight: e.displayHeight,
			colorSpace: e.colorSpace.toJSON(),
			timestamp: e.timestamp,
			duration: e.duration ?? void 0,
			transfer: [o.buffer]
		};
		return new VideoFrame(o, l);
	}, a = async (e, t, n) => {
		let r = e.visibleRect?.width ?? e.codedWidth, i = e.visibleRect?.height ?? e.codedHeight, a = n.includes("P10"), o = n.includes("P12"), c = a || o ? 2 : 1, l, u;
		n.startsWith("I420") ? (l = Math.ceil(r / 2), u = Math.ceil(i / 2)) : (l = n.startsWith("I422") ? Math.ceil(r / 2) : r, u = i);
		let d = r * i, f = l * u, p = d * c, m = f * c, h = d * c, g = p + 2 * m + h, _ = new Uint8Array(g);
		await e.copyTo(_);
		let v = await s(t, r, i, c), y = p + 2 * m;
		_.set(v, y);
		let b = {
			format: n.slice(0, 4) + "A" + n.slice(4),
			codedWidth: r,
			codedHeight: i,
			displayWidth: e.displayWidth,
			displayHeight: e.displayHeight,
			colorSpace: e.colorSpace.toJSON(),
			timestamp: e.timestamp,
			duration: e.duration ?? void 0,
			transfer: [_.buffer]
		};
		return new VideoFrame(_, b);
	}, o = async (e, n) => {
		let r = e.visibleRect?.width ?? e.codedWidth, i = e.visibleRect?.height ?? e.codedHeight, a = r * i, o = Math.ceil(r / 2) * Math.ceil(i / 2), c = e.allocationSize();
		t && t.byteLength === c || (t = new Uint8Array(c)), await e.copyTo(t);
		let l = new Uint8Array(a + 2 * o + a);
		l.set(t.subarray(0, a), 0);
		let u = a + o;
		for (let e = 0; e < o; e++) l[a + e] = t[a + e * 2], l[u + e] = t[a + e * 2 + 1];
		let d = await s(n, r, i, 1);
		l.set(d, a + 2 * o);
		let f = {
			format: "I420A",
			codedWidth: r,
			codedHeight: i,
			displayWidth: e.displayWidth,
			displayHeight: e.displayHeight,
			colorSpace: e.colorSpace.toJSON(),
			timestamp: e.timestamp,
			duration: e.duration ?? void 0,
			transfer: [l.buffer]
		};
		return new VideoFrame(l, f);
	}, s = async (t, n, r, i) => {
		let a = t.allocationSize();
		e && e.byteLength === a || (e = new Uint8Array(a)), await t.copyTo(e);
		let o = t.format;
		if (o === "RGBA" || o === "BGRA" || o === "RGBX" || o === "BGRX") {
			let t = o === "RGBA" || o === "RGBX" ? 0 : 2, i = n * r;
			for (let n = 0; n < i; n++) e[n] = e[n * 4 + t];
			return e.subarray(0, i);
		}
		{
			let a = e.subarray(0, n * r * i);
			if (t.colorSpace.fullRange === !1) {
				let e = o.includes("P12") ? 12 : o.includes("P10") ? 10 : 8, t = 16 << e - 8, s = 235 << e - 8, c = (1 << e) - 1, l = i === 2 ? new Uint16Array(a.buffer, 0, n * r) : a;
				for (let e = 0; e < l.length; e++) {
					let n = Math.round((l[e] - t) * c / (s - t));
					l[e] = Math.min(Math.max(n, 0), c);
				}
			}
			return a;
		}
	};
}, ch = (e) => {
	if (!e || typeof e != "object") throw TypeError("decoderOptions must be an object.");
	if (e.hardwareAcceleration !== void 0 && ![
		"no-preference",
		"prefer-hardware",
		"prefer-software"
	].includes(e.hardwareAcceleration)) throw TypeError("decoderOptions.hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
	if (e.optimizeForLatency !== void 0 && typeof e.optimizeForLatency != "boolean") throw TypeError("decoderOptions.optimizeForLatency, when provided, must be a boolean.");
}, lh = class extends rh {
	constructor(e, t = {}) {
		if (!(e instanceof hh)) throw TypeError("videoTrack must be an InputVideoTrack.");
		ch(t), super(), this._track = e, this._decoderOptions = t;
	}
	async _createDecoder(e, t) {
		if (!await this._track.canDecode()) throw Error(typeof VideoDecoder > "u" ? xt("VideoDecoder") : "This video track cannot be decoded in this environment. Make sure to check decodability before using a track.");
		let n = await this._track.getCodec(), r = await this._track.getRotation(), i = await this._track.getFlip(), a = await this._track.getDecoderConfig(), o = await this._track.getTimeResolution();
		return D(n && a), a = {
			...a,
			hardwareAcceleration: this._decoderOptions.hardwareAcceleration,
			optimizeForLatency: this._decoderOptions.optimizeForLatency
		}, new ah(e, t, n, a, r, i, o);
	}
	_createPacketSink() {
		return new eh(this._track);
	}
	async _getPreRollDuration() {
		return 0;
	}
	async getSample(e, t = {}) {
		Tm(e);
		for await (let n of this.mediaSamplesAtTimestamps([e], t)) return n;
		throw Error("Internal error: Iterator returned nothing.");
	}
	samples(e, t, n = {}) {
		return this.mediaSamplesInRange(e, t, n);
	}
	samplesAtTimestamps(e, t = {}) {
		return this.mediaSamplesAtTimestamps(e, t);
	}
}, uh = class extends nh {
	constructor(e, t, n, r) {
		super(e, t), this.decoder = null, this.customDecoder = null, this.customDecoderCallSerializer = new dt(), this.customDecoderQueueSize = 0, this.currentTimestamp = null, this.expectedFirstTimestamp = null, this.timestampOffset = 0, this.packetsSinceFlush = 0, this.inputTimestampShift = 0, this.referencePacketIndex = +(n === "vorbis");
		let i = n === "opus" && r.description ? c1(S(r.description)).preSkip / _y : 0, a = (t) => {
			if (t.numberOfFrames === 0) {
				t.close();
				return;
			}
			let n = t.timestamp;
			this.expectedFirstTimestamp !== null && this.currentTimestamp === null && (this.timestampOffset = this.expectedFirstTimestamp + i - n), n += this.timestampOffset, (this.currentTimestamp === null || Math.abs(n - this.currentTimestamp) >= t.duration) && (this.currentTimestamp = n);
			let a = this.currentTimestamp;
			this.currentTimestamp += t.duration;
			let o = r.sampleRate;
			t.setTimestamp(Math.round(a * o) / o), e(t);
		}, o = gm.find((e) => e.supports(n, r));
		if (o) this.customDecoder = new o(), this.customDecoder.codec = n, this.customDecoder.config = r, this.customDecoder.onSample = (e) => {
			if (!(e instanceof up)) throw TypeError("The argument passed to onSample must be an AudioSample.");
			a(e);
		}, this.customDecoder.onError = (e) => {
			t(e);
		}, this.customDecoderCallSerializer.call(() => this.customDecoder.init()).catch((e) => t(e));
		else {
			let e = (/* @__PURE__ */ Error("Decoding error")).stack;
			this.decoder = new AudioDecoder({
				output: (e) => {
					try {
						a(new up(e));
					} catch (e) {
						this.onError(e);
					}
				},
				error: (t) => {
					t.stack = e, this.onError(t);
				}
			}), this.decoder.addEventListener("dequeue", () => {
				this.onDequeue?.();
			}), this.decoder.configure(r);
		}
	}
	getDecodeQueueSize() {
		return this.customDecoder ? this.customDecoderQueueSize : (D(this.decoder), this.decoder.decodeQueueSize);
	}
	decode(e) {
		if (this.customDecoder) this.customDecoderQueueSize++, this.customDecoderCallSerializer.call(() => this.customDecoder.decode(e)).catch((e) => this.onError(e)).finally(() => {
			this.customDecoderQueueSize--, this.onDequeue?.();
		});
		else {
			D(this.decoder), this.packetsSinceFlush === 0 && (this.inputTimestampShift = -e.timestamp), this.packetsSinceFlush === this.referencePacketIndex && (this.expectedFirstTimestamp = e.timestamp), this.packetsSinceFlush++;
			let t = e.clone({ timestamp: e.timestamp + this.inputTimestampShift });
			this.decoder.decode(t.toEncodedAudioChunk());
		}
	}
	async flush() {
		this.customDecoder ? await this.customDecoderCallSerializer.call(() => this.customDecoder.flush()) : (D(this.decoder), await this.decoder.flush()), this.currentTimestamp = null, this.expectedFirstTimestamp = null, this.packetsSinceFlush = 0, this.inputTimestampShift = 0, this.timestampOffset = 0;
	}
	close() {
		this.customDecoder ? this.customDecoderCallSerializer.call(() => this.customDecoder.close()).catch((e) => this.onError(e)) : (D(this.decoder), this.decoder.state !== "closed" && this.decoder.close());
	}
}, dh = class extends nh {
	constructor(e, t, n) {
		super(e, t), this.decoderConfig = n, this.currentTimestamp = null, D(xv.includes(n.codec)), this.codec = n.codec;
		let { dataType: r, sampleSize: i, littleEndian: a } = by(this.codec);
		switch (this.inputSampleSize = i, i) {
			case 1:
				r === "unsigned" ? this.readInputValue = (e, t) => e.getUint8(t) - 128 : r === "signed" ? this.readInputValue = (e, t) => e.getInt8(t) : r === "ulaw" ? this.readInputValue = (e, t) => xm(e.getUint8(t)) : r === "alaw" ? this.readInputValue = (e, t) => Cm(e.getUint8(t)) : D(!1);
				break;
			case 2:
				r === "unsigned" ? this.readInputValue = (e, t) => e.getUint16(t, a) - 2 ** 15 : r === "signed" ? this.readInputValue = (e, t) => e.getInt16(t, a) : D(!1);
				break;
			case 3:
				r === "unsigned" ? this.readInputValue = (e, t) => Ce(e, t, a) - 2 ** 23 : r === "signed" ? this.readInputValue = (e, t) => we(e, t, a) : D(!1);
				break;
			case 4:
				r === "unsigned" ? this.readInputValue = (e, t) => e.getUint32(t, a) - 2 ** 31 : r === "signed" ? this.readInputValue = (e, t) => e.getInt32(t, a) : r === "float" ? this.readInputValue = (e, t) => e.getFloat32(t, a) : D(!1);
				break;
			case 8:
				r === "float" ? this.readInputValue = (e, t) => e.getFloat64(t, a) : D(!1);
				break;
			default: A(i), D(!1);
		}
		switch (i) {
			case 1:
				r === "ulaw" || r === "alaw" ? (this.outputSampleSize = 2, this.outputFormat = "s16", this.writeOutputValue = (e, t, n) => e.setInt16(t, n, !0)) : (this.outputSampleSize = 1, this.outputFormat = "u8", this.writeOutputValue = (e, t, n) => e.setUint8(t, n + 128));
				break;
			case 2:
				this.outputSampleSize = 2, this.outputFormat = "s16", this.writeOutputValue = (e, t, n) => e.setInt16(t, n, !0);
				break;
			case 3:
				this.outputSampleSize = 4, this.outputFormat = "s32", this.writeOutputValue = (e, t, n) => e.setInt32(t, n << 8, !0);
				break;
			case 4:
				this.outputSampleSize = 4, r === "float" ? (this.outputFormat = "f32", this.writeOutputValue = (e, t, n) => e.setFloat32(t, n, !0)) : (this.outputFormat = "s32", this.writeOutputValue = (e, t, n) => e.setInt32(t, n, !0));
				break;
			case 8:
				this.outputSampleSize = 4, this.outputFormat = "f32", this.writeOutputValue = (e, t, n) => e.setFloat32(t, n, !0);
				break;
			default: A(i), D(!1);
		}
	}
	getDecodeQueueSize() {
		return 0;
	}
	decode(e) {
		let t = C(e.data), n = Math.floor(e.byteLength / this.decoderConfig.numberOfChannels / this.inputSampleSize);
		if (n === 0) return;
		let r = n * this.decoderConfig.numberOfChannels * this.outputSampleSize, i = new ArrayBuffer(r), a = new DataView(i);
		for (let e = 0; e < n * this.decoderConfig.numberOfChannels; e++) {
			let n = e * this.inputSampleSize, r = e * this.outputSampleSize, i = this.readInputValue(t, n);
			this.writeOutputValue(a, r, i);
		}
		let o = n / this.decoderConfig.sampleRate;
		(this.currentTimestamp === null || Math.abs(e.timestamp - this.currentTimestamp) >= o) && (this.currentTimestamp = e.timestamp);
		let s = this.currentTimestamp;
		this.currentTimestamp += o;
		let c = this.decoderConfig.sampleRate, l = new up({
			format: this.outputFormat,
			data: i,
			numberOfChannels: this.decoderConfig.numberOfChannels,
			sampleRate: c,
			numberOfFrames: n,
			timestamp: nt(s, c),
			_doNotCopy: !0
		});
		this.onSample(l);
	}
	async flush() {
		this.currentTimestamp = null;
	}
	close() {}
}, fh = class extends rh {
	constructor(e) {
		if (!(e instanceof _h)) throw TypeError("audioTrack must be an InputAudioTrack.");
		super(), this._track = e;
	}
	async _createDecoder(e, t) {
		if (!await this._track.canDecode()) throw Error(typeof AudioDecoder > "u" ? xt("AudioDecoder") : "This audio track cannot be decoded in this environment. Make sure to check decodability before using a track.");
		let n = await this._track.getCodec(), r = await this._track.getDecoderConfig();
		return D(n && r), xv.includes(r.codec) ? new dh(e, t, r) : new uh(e, t, n, r);
	}
	_createPacketSink() {
		return new eh(this._track);
	}
	async _getPreRollDuration() {
		let e = await this._track.getPreRollDuration();
		return D(e !== null), e;
	}
	async getSample(e, t = {}) {
		Tm(e);
		for await (let n of this.mediaSamplesAtTimestamps([e], t)) return n;
		throw Error("Internal error: Iterator returned nothing.");
	}
	samples(e, t, n = {}) {
		return this.mediaSamplesInRange(e, t, n);
	}
	samplesAtTimestamps(e, t = {}) {
		return this.mediaSamplesAtTimestamps(e, t);
	}
}, ph = class e {
	constructor(e, t) {
		this.input = e, this._backing = t;
	}
	isVideoTrack() {
		return this instanceof hh;
	}
	isAudioTrack() {
		return this instanceof _h;
	}
	get id() {
		let e = this.input._trackBackingsCache;
		D(e);
		let t = e.indexOf(this._backing);
		return D(t !== -1), t + 1;
	}
	get number() {
		return this._backing.getNumber();
	}
	async getInternalCodecId() {
		return this._backing.getInternalCodecId();
	}
	get internalCodecId() {
		return z(this._backing.getInternalCodecId(), "internalCodecId", "getInternalCodecId");
	}
	async getLanguageCode() {
		return this._backing.getLanguageCode();
	}
	get languageCode() {
		return z(this._backing.getLanguageCode(), "languageCode", "getLanguageCode");
	}
	async getName() {
		return this._backing.getName();
	}
	get name() {
		return z(this._backing.getName(), "name", "getName");
	}
	async getTimeResolution() {
		return this._backing.getTimeResolution();
	}
	get timeResolution() {
		return z(this._backing.getTimeResolution(), "timeResolution", "getTimeResolution");
	}
	async isRelativeToUnixEpoch() {
		return this._backing.isRelativeToUnixEpoch();
	}
	async getUnixTimeForTimestamp(e) {
		return this._backing.getUnixTimeForTimestamp(e);
	}
	async hasUnixTimeMapping() {
		return await this._backing.getUnixTimeForTimestamp(await this.getFirstTimestamp()) !== null;
	}
	async getDisposition() {
		return this._backing.getDisposition();
	}
	get disposition() {
		return z(this._backing.getDisposition(), "disposition", "getDisposition");
	}
	async getBitrate() {
		return this._backing.getBitrate();
	}
	async getAverageBitrate() {
		return this._backing.getAverageBitrate();
	}
	async getFirstTimestamp() {
		return await this.getFirstTimestampOrNull() ?? 0;
	}
	async getFirstTimestampOrNull() {
		return (await this._backing.getFirstPacket({ metadataOnly: !0 }))?.timestamp ?? null;
	}
	async computeDuration(e) {
		return await this.computeDurationOrNull(e) ?? 0;
	}
	async computeDurationOrNull(e) {
		let t = await this._backing.getPacket(1e400, {
			metadataOnly: !0,
			...e
		});
		return t ? nt(t.timestamp + t.duration, await this.getTimeResolution()) : null;
	}
	async getDurationFromMetadata(e = {}) {
		return this._backing.getDurationFromMetadata(e);
	}
	async computePacketStats(e = 1e400, t) {
		let n = new eh(this), r = 1e400, i = -1e400, a = 0, o = 0;
		for await (let s of n.packets(void 0, void 0, {
			metadataOnly: !0,
			...t
		})) {
			if (a >= e && s.timestamp >= i && i > r) break;
			r = Math.min(r, s.timestamp), i = Math.max(i, s.timestamp + s.duration), a++, o += s.byteLength;
		}
		let s = i - r;
		return {
			packetCount: a,
			averagePacketRate: a > 0 ? Number((a / s).toPrecision(16)) : 0,
			averageBitrate: o > 0 ? Number((8 * o / s).toPrecision(16)) : 0
		};
	}
	async isLive() {
		return await this._backing.getLiveRefreshInterval() !== null;
	}
	async getLiveRefreshInterval() {
		return this._backing.getLiveRefreshInterval();
	}
	canBePairedWith(t) {
		if (!(t instanceof e)) throw TypeError("other must be an InputTrack.");
		return this.input !== t.input || this === t ? !1 : (this._backing.getPairingMask() & t._backing.getPairingMask()) !== 0n;
	}
	async getPairableTracks(e) {
		return this.input.getTracks(xh({ filter: (e) => e.canBePairedWith(this) }, e));
	}
	async getPairableVideoTracks(e) {
		return this.input.getVideoTracks(xh({ filter: (e) => e.canBePairedWith(this) }, e));
	}
	async getPairableAudioTracks(e) {
		return this.input.getAudioTracks(xh({ filter: (e) => e.canBePairedWith(this) }, e));
	}
	async getPrimaryPairableVideoTrack(e) {
		return this.input.getPrimaryVideoTrack(xh({ filter: (e) => e.canBePairedWith(this) }, e));
	}
	async getPrimaryPairableAudioTrack(e) {
		return this.input.getPrimaryAudioTrack(xh({ filter: (e) => e.canBePairedWith(this) }, e));
	}
	async hasPairableTrack(e) {
		e &&= mh(e);
		let t = await this.input.getTracks();
		for (let n of t) if (this.canBePairedWith(n) && (!e || await e(n))) return !0;
		return !1;
	}
	hasPairableVideoTrack(e) {
		return e &&= mh(e), this.hasPairableTrack(async (t) => t.isVideoTrack() && (!e || await e(t)));
	}
	hasPairableAudioTrack(e) {
		return e &&= mh(e), this.hasPairableTrack(async (t) => t.isAudioTrack() && (!e || await e(t)));
	}
}, z = (e, t, n) => {
	if (M(e)) throw Error(`'${t}' is deprecated and not available synchronously for this track. Use the preferred '${n}()' instead.`);
	return e;
}, mh = (e) => {
	if (e !== void 0 && typeof e != "function") throw TypeError("predicate, when provided, must be a function.");
	return e ? (t) => {
		let n = (e) => {
			if (typeof e != "boolean") throw TypeError("predicate must return or resolve to a boolean value.");
			return e;
		}, r = e(t);
		return M(r) ? r.then(n) : n(r);
	} : void 0;
}, hh = class extends ph {
	constructor(e, t) {
		super(e, t), this._pixelAspectRatioCache = null;
	}
	get type() {
		return "video";
	}
	async getCodec() {
		return this._backing.getCodec();
	}
	get codec() {
		return z(this._backing.getCodec(), "codec", "getCodec");
	}
	async hasOnlyKeyPackets() {
		return await this._backing.getHasOnlyKeyPackets?.() ?? await this._backing.getCodec() === "prores";
	}
	async getCodedWidth() {
		return this._backing.getCodedWidth();
	}
	get codedWidth() {
		return z(this._backing.getCodedWidth(), "codedWidth", "getCodedWidth");
	}
	async getCodedHeight() {
		return this._backing.getCodedHeight();
	}
	get codedHeight() {
		return z(this._backing.getCodedHeight(), "codedHeight", "getCodedHeight");
	}
	async getTransformationMatrix() {
		return this._backing.getTransformationMatrix();
	}
	async getRotation() {
		return l(await this._backing.getTransformationMatrix());
	}
	get rotation() {
		return l(z(this._backing.getTransformationMatrix(), "rotation", "getRotation"));
	}
	async getFlip() {
		return u(await this._backing.getTransformationMatrix());
	}
	async getSquarePixelWidth() {
		return this._backing.getSquarePixelWidth();
	}
	get squarePixelWidth() {
		return z(this._backing.getSquarePixelWidth(), "squarePixelWidth", "getSquarePixelWidth");
	}
	async getSquarePixelHeight() {
		return this._backing.getSquarePixelHeight();
	}
	get squarePixelHeight() {
		return z(this._backing.getSquarePixelHeight(), "squarePixelHeight", "getSquarePixelHeight");
	}
	async getPixelAspectRatio() {
		return this._pixelAspectRatioCache ??= gh(await this.getSquarePixelWidth() * await this.getCodedHeight(), await this.getSquarePixelHeight() * await this.getCodedWidth());
	}
	get pixelAspectRatio() {
		return this._pixelAspectRatioCache ??= gh(z(this._backing.getSquarePixelWidth(), "pixelAspectRatio", "getPixelAspectRatio") * z(this._backing.getCodedHeight(), "pixelAspectRatio", "getPixelAspectRatio"), z(this._backing.getSquarePixelHeight(), "pixelAspectRatio", "getPixelAspectRatio") * z(this._backing.getCodedWidth(), "pixelAspectRatio", "getPixelAspectRatio"));
	}
	async getDisplayWidth() {
		return await this._backing.getMetadataDisplayWidth?.() ?? (await this.getRotation() % 180 == 0 ? this.getSquarePixelWidth() : this.getSquarePixelHeight());
	}
	get displayWidth() {
		let e = this._backing.getMetadataDisplayWidth?.();
		if (e !== void 0) {
			let t = z(e, "displayWidth", "getDisplayWidth");
			if (t !== null) return t;
		}
		return z(l(z(this._backing.getTransformationMatrix(), "displayWidth", "getDisplayWidth")) % 180 == 0 ? this._backing.getSquarePixelWidth() : this._backing.getSquarePixelHeight(), "displayWidth", "getDisplayWidth");
	}
	async getDisplayHeight() {
		return await this._backing.getMetadataDisplayHeight?.() ?? (await this.getRotation() % 180 == 0 ? this.getSquarePixelHeight() : this.getSquarePixelWidth());
	}
	get displayHeight() {
		let e = this._backing.getMetadataDisplayHeight?.();
		if (e !== void 0) {
			let t = z(e, "displayHeight", "getDisplayHeight");
			if (t !== null) return t;
		}
		return z(l(z(this._backing.getTransformationMatrix(), "displayHeight", "getDisplayHeight")) % 180 == 0 ? this._backing.getSquarePixelHeight() : this._backing.getSquarePixelWidth(), "displayHeight", "getDisplayHeight");
	}
	async getColorSpace() {
		return this._backing.getColorSpace();
	}
	async hasHighDynamicRange() {
		let e = await this._backing.getColorSpace();
		return e.transfer === "pq" || e.transfer === "hlg";
	}
	async canBeTransparent() {
		return this._backing.canBeTransparent();
	}
	async getDecoderConfig() {
		return this._backing.getDecoderConfig();
	}
	async getCodecParameterString() {
		return await this._backing.getMetadataCodecParameterString?.() ?? (await this._backing.getDecoderConfig())?.codec ?? null;
	}
	async canDecode() {
		try {
			let e = await this._backing.getDecoderConfig();
			if (!e) return !1;
			let t = await this._backing.getCodec();
			return D(t !== null), hm.some((n) => n.supports(t, e)) ? !0 : typeof VideoDecoder > "u" ? !1 : (await VideoDecoder.isConfigSupported(e)).supported === !0;
		} catch (e) {
			return N._error("Error during decodability check:", e), !1;
		}
	}
	async determinePacketType(e) {
		if (!(e instanceof F)) throw TypeError("packet must be an EncodedPacket.");
		if (e.isMetadataOnly) throw TypeError("packet must not be metadata-only to determine its type.");
		let t = await this.getCodec();
		if (t === null) return null;
		let n = await this.getDecoderConfig();
		return D(n), f1(t, n, e.data);
	}
	async computeFrameRateMetrics(e = {}) {
		if (!e || typeof e != "object") throw TypeError("options must be an object.");
		if (e.targetPacketCount !== void 0 && (!nn(e.targetPacketCount) || e.targetPacketCount < 0)) throw TypeError("options.targetPacketCount must be a non-negative number.");
		let t = await this.getTimeResolution(), n = e.targetPacketCount ?? 256, r = new eh(this), i = [], a = -1e400, o = 0;
		for await (let e of r.packets(void 0, void 0, { metadataOnly: !0 })) {
			if (i.length >= n && e.timestamp >= a) break;
			i.push(e.timestamp), a = Math.max(a, e.timestamp), o++;
		}
		let s = new Float64Array(i.length);
		for (let e = 0; e < i.length; e++) s[e] = Math.round(i[e] * t);
		s.sort();
		let c = 1;
		for (let e = 1; e < s.length; e++) s[e] !== s[c - 1] && (s[c++] = s[e]);
		if (c < 2) return {
			underlyingFrameRate: null,
			bestGuessFrameRate: t,
			minFrameRate: t,
			maxFrameRate: t,
			averageFrameRate: t,
			medianFrameRate: t,
			frameRateIsConstant: !0,
			probedPacketCount: o
		};
		let l = s.subarray(0, c), u = Ch(l, t), d = u ?? t, f = u === null ? null : t / u, p = /* @__PURE__ */ new Map(), m = 1e400, h = -1e400, g = 0;
		for (let e = 1; e < c; e++) {
			let t = l[e] - l[e - 1], n = f === null ? t : Math.max(1, Math.round(t / f));
			p.set(n, (p.get(n) ?? 0) + 1), m = Math.min(m, n), h = Math.max(h, n), g += n;
		}
		let _ = c - 1, v = [...p.keys()].sort((e, t) => e - t), y = _ - 1 >> 1, b = _ >> 1, x = 0, S = 0, C = 0;
		for (let e of v) if (C += p.get(e), x === 0 && C > y && (x = e), C > b) {
			S = e;
			break;
		}
		let w = (d / x + d / S) / 2;
		return {
			underlyingFrameRate: u,
			bestGuessFrameRate: u === null ? Th(w) : u,
			minFrameRate: d / h,
			maxFrameRate: d / m,
			averageFrameRate: d * _ / g,
			medianFrameRate: w,
			frameRateIsConstant: u !== null && m === 1 && h === 1,
			probedPacketCount: o
		};
	}
}, gh = (e, t) => e === 0 || t === 0 ? {
	num: 1,
	den: 1
} : cn({
	num: e,
	den: t
}), _h = class extends ph {
	constructor(e, t) {
		super(e, t);
	}
	get type() {
		return "audio";
	}
	async getCodec() {
		return this._backing.getCodec();
	}
	get codec() {
		return z(this._backing.getCodec(), "codec", "getCodec");
	}
	async hasOnlyKeyPackets() {
		let e = await this._backing.getCodec();
		return await this._backing.getHasOnlyKeyPackets?.() ?? (e === null || !Tv.includes(e));
	}
	async getNumberOfChannels() {
		return this._backing.getNumberOfChannels();
	}
	get numberOfChannels() {
		return z(this._backing.getNumberOfChannels(), "numberOfChannels", "getNumberOfChannels");
	}
	async getSampleRate() {
		return this._backing.getSampleRate();
	}
	get sampleRate() {
		return z(this._backing.getSampleRate(), "sampleRate", "getSampleRate");
	}
	async getDecoderConfig() {
		return this._backing.getDecoderConfig();
	}
	async getCodecParameterString() {
		return await this._backing.getMetadataCodecParameterString?.() ?? (await this._backing.getDecoderConfig())?.codec ?? null;
	}
	async getPreRollDuration() {
		let e = await this._backing.getCodec();
		if (e === null) return null;
		let t = await this._backing.getDecoderConfig();
		return D(t), hy(e, t);
	}
	async canDecode() {
		try {
			let e = await this._backing.getDecoderConfig();
			if (!e) return !1;
			let t = await this._backing.getCodec();
			return D(t !== null), gm.some((n) => n.supports(t, e)) || xv.includes(e.codec) ? !0 : typeof AudioDecoder > "u" ? !1 : (await AudioDecoder.isConfigSupported(e)).supported === !0;
		} catch (e) {
			return N._error("Error during decodability check:", e), !1;
		}
	}
	async determinePacketType(e) {
		if (!(e instanceof F)) throw TypeError("packet must be an EncodedPacket.");
		if (e.isMetadataOnly) throw TypeError("packet must not be metadata-only to determine its type.");
		let t = await this.getCodec();
		return t === null ? null : m1(t, e.data);
	}
}, vh = (e) => -(e ?? -1e400), yh = (e) => -e, bh = (e) => {
	if (typeof e != "object" || !e) throw TypeError("query must be an object.");
	if (e.filter !== void 0 && typeof e.filter != "function") throw TypeError("query.filter, when provided, must be a function.");
	if (e.sortBy !== void 0 && typeof e.sortBy != "function") throw TypeError("query.sortBy, when provided, must be a function.");
	return {
		filter: e.filter ? (t) => {
			let n = (e) => {
				if (typeof e != "boolean") throw TypeError("query.filter must return or resolve to a boolean.");
				return e;
			}, r = e.filter(t);
			return M(r) ? r.then(n) : n(r);
		} : void 0,
		sortBy: e.sortBy ? (t) => {
			let n = (e) => {
				if (typeof e != "number" && (!Array.isArray(e) || !e.every((e) => typeof e == "number"))) throw TypeError("query.sortBy must return or resolve to a number or an array of numbers.");
				return e;
			}, r = e.sortBy(t);
			return M(r) ? r.then(n) : n(r);
		} : void 0
	};
}, xh = (e, t) => ({
	filter: e?.filter || t?.filter ? (n) => {
		let r = e?.filter?.(n) ?? !0, i = (e) => e === !1 ? !1 : t?.filter?.(n) ?? !0;
		return M(r) ? r.then(i) : i(r);
	} : void 0,
	sortBy: e?.sortBy || t?.sortBy ? (n) => {
		let r = e?.sortBy?.(n) ?? [], i = t?.sortBy?.(n) ?? [], a = (e, t) => [...Array.isArray(e) ? e : [e], ...Array.isArray(t) ? t : [t]];
		return M(r) || M(i) ? Promise.all([r, i]).then(([e, t]) => a(e, t)) : a(r, i);
	} : void 0
}), Sh = async (e, t) => {
	let n = e;
	if (t?.filter) {
		let r = e.map((e) => t.filter(e));
		if (r.some((e) => M(e))) {
			let t = await Promise.all(r);
			n = e.filter((e, n) => t[n]);
		} else n = e.filter((e, t) => r[t]);
	}
	if (!t?.sortBy) return n;
	let r = n.map((e) => t.sortBy(e)), i = r.some((e) => M(e)) ? await Promise.all(r) : r;
	return n.map((e, t) => ({
		track: e,
		sortValue: i[t]
	})).sort((e, t) => {
		let n = Array.isArray(e.sortValue) ? e.sortValue : [e.sortValue], r = Array.isArray(t.sortValue) ? t.sortValue : [t.sortValue], i = Math.max(n.length, r.length);
		for (let e = 0; e < i; e++) {
			let t = n[e] ?? 0, i = r[e] ?? 0;
			if (t !== i) return t - i;
		}
		return 0;
	}).map((e) => e.track);
}, Ch = (e, t) => {
	let n = 1 + 1e-9, r = [
		12,
		15,
		20,
		24e3 / 1001,
		24,
		25,
		3e4 / 1001,
		30,
		48,
		50,
		6e4 / 1001,
		60,
		100,
		12e4 / 1001,
		120,
		144,
		240
	];
	if (e.length < 2) return null;
	let i = new Float64Array(e.length - 1);
	for (let t = 1; t < e.length; t++) {
		let n = e[t] - e[t - 1];
		if (!(n > 0)) return null;
		i[t - 1] = n;
	}
	let a = i.slice();
	a.sort();
	let o = a[Math.floor(a.length * .05)], s = 1;
	for (let e = 0; e < 6; e++) {
		let e = 0, t = 0;
		for (let r of i) {
			let i = Math.max(1, Math.round(r / o));
			Math.abs(r - i * o) >= n + i * s || (e += r, t += i);
		}
		if (t === 0) return null;
		let r = e / t;
		if (s = 1 / Math.min(t, 1e3), Math.abs(r - o) <= 1e-12 * Math.max(1, o)) {
			o = r;
			break;
		}
		o = r;
	}
	let c = 0, l = 0, u = 0;
	for (let e of i) {
		let t = Math.max(1, Math.round(e / o));
		Math.abs(e - t * o) >= n + t * s || (c++, l += e, u += t);
	}
	if (c / i.length < .98) return null;
	o = l / u;
	let d = 1 / Math.min(u, 1e3), f = Math.max(2 ** -52, o - d), p = o + d, m = t / p, h = t / f, g = t / o, _ = null, v = 1e400;
	for (let e of r) {
		if (e < m || e > h) continue;
		let t = Math.abs(e / g - 1);
		t < v && (_ = e, v = t);
	}
	if (_ === null) {
		let e = wh(f, p, 1e6), n = wh(m, h, 1e6);
		if (n && (!e || n.den < e.den || n.den === e.den && n.num <= e.num)) _ = n.num / n.den;
		else if (e) _ = t * e.den / e.num;
		else return null;
	}
	let y = t / _, b = 0;
	for (let e of i) {
		let t = Math.max(1, Math.round(e / y));
		Math.abs(e - t * y) < n && b++;
	}
	return b / i.length < .98 ? null : _;
}, wh = (e, t, n) => {
	for (let r = 1; r <= n; r++) {
		let n = Math.floor(e * r) + 1;
		if (n / r < t) return cn({
			num: n,
			den: r
		});
	}
	return null;
}, Th = (e) => {
	let t = [
		24 / 1.001,
		30 / 1.001,
		60 / 1.001,
		120 / 1.001
	], n = [
		12,
		15,
		20,
		24,
		25,
		30,
		48,
		50,
		60,
		100,
		120,
		144,
		240
	];
	for (let n of t) if (Math.abs(n / e - 1) <= 5e-4) return n;
	let r = e, i = 1e400;
	for (let t of n) {
		let n = Math.abs(t / e - 1);
		n <= .025 && n < i && (r = t, i = n);
	}
	return r;
};
tn();
var Eh = class e extends mn {
	get disposed() {
		return this._disposed;
	}
	constructor(t) {
		if (super(), this._demuxerPromise = null, this._format = null, this._trackBackingsCache = null, this._backingToTrack = /* @__PURE__ */ new Map(), this._disposed = !1, this._disposeCallbacks = /* @__PURE__ */ new Set(), this._nextSourceCacheAge = 0, this._sourceRefs = [], this._sourceCache = [], this._sourceCachePromises = [], this._onFormatDetermined = null, !t || typeof t != "object") throw TypeError("options must be an object.");
		if (!Array.isArray(t.formats) || t.formats.some((e) => !(e instanceof gd))) throw TypeError("options.formats must be an array of InputFormat.");
		if (!(t.source instanceof mu || t.source instanceof hu)) throw TypeError("options.source must be a Source or SourceRef.");
		if (t.source instanceof mu && t.source._disposed) throw TypeError("options.source must not be a disposed Source.");
		if (t.initInput !== void 0 && !(t.initInput instanceof e)) throw TypeError("options.initInput, when provided, must be an Input.");
		t.formatOptions !== void 0 && rf(t.formatOptions, "formatOptions"), this._formats = t.formats, this._initInput = t.initInput ?? null, this._formatOptions = t.formatOptions ?? {}, this._rootRef = t.source instanceof mu ? t.source.ref() : t.source, this._sourceRefs.push(this._rootRef);
	}
	get _rootSource() {
		if (this._disposed) throw new tg();
		return this._rootRef.source;
	}
	async _getSourceUncached(e) {
		D(this._rootSource instanceof gu);
		let t = await this._rootSource._resolveRequest(e);
		return this._emit("source", {
			source: t.source,
			request: e,
			isRoot: e.isRoot
		}), t;
	}
	_getSourceCached(e, t = 1) {
		let n = this._sourceCache.find((n) => n.cacheGroup === t && _u(n.request, e));
		if (n) return n.age = this._nextSourceCacheAge++, Promise.resolve(n.sourceRef.source.ref());
		let r = this._sourceCachePromises.find((n) => n.cacheGroup === t && _u(n.request, e));
		if (r) return r.promise.then((e) => e.sourceRef.source.ref());
		let i = (async () => {
			let n;
			try {
				n = await this._getSourceUncached(e);
			} finally {
				let t = this._sourceCachePromises.findIndex((t) => t.request === e);
				D(t !== -1), this._sourceCachePromises.splice(t, 1);
			}
			if (this._disposed) throw n.free(), new tg();
			if (on(this._sourceCache, (e) => e.cacheGroup === t && e.sourceRef.source._refCount === 1) >= 4) {
				let e = sn(this._sourceCache, (e) => e.cacheGroup === t && e.sourceRef.source._refCount === 1 ? e.age : 1e400);
				D(e !== -1);
				let n = this._sourceCache[e];
				this._sourceCache.splice(e, 1), n.sourceRef.free(), ve(this._sourceRefs, n.sourceRef);
			}
			return this._sourceRefs.push(n), {
				request: e,
				sourceRef: n,
				age: this._nextSourceCacheAge++,
				cacheGroup: t
			};
		})();
		return this._sourceCachePromises.push({
			request: e,
			cacheGroup: t,
			promise: i
		}), i.then((e) => {
			let t = e.sourceRef.source.ref();
			return this._sourceCache.push(e), t;
		});
	}
	_getDemuxer() {
		return this._demuxerPromise ??= (async () => {
			this._reader = new ng(this._rootSource), this._emit("source", {
				source: this._rootSource,
				request: null,
				isRoot: !0
			});
			let e = null, t = 1e400;
			for (let n of this._formats) {
				let r = await n._getMatchPosition(this);
				if (r !== null && r < t && (e = n, t = r, r === 0)) break;
			}
			if (!e) throw new eg();
			return this._format = e, this._onFormatDetermined?.(e), e._createDemuxer(this);
		})();
	}
	get source() {
		return this._rootSource;
	}
	async getFormat() {
		return await this._getDemuxer(), D(this._format), this._format;
	}
	async canRead() {
		try {
			return await this._getDemuxer(), !0;
		} catch (e) {
			if (e instanceof eg) return !1;
			throw e;
		}
	}
	async getFirstTimestamp(e) {
		e ??= await this.getTracks();
		let t = e.filter((e) => e !== null);
		if (t.length === 0) return 0;
		let n = await Promise.all(t.map((e) => e.getFirstTimestampOrNull())), r = Math.min(...n.map((e) => e ?? 1e400));
		return r === 1e400 ? 0 : r;
	}
	async computeDuration(e, t) {
		e ??= await this.getTracks();
		let n = e.filter((e) => e !== null);
		if (n.length === 0) return 0;
		let r = await Promise.all(n.map((e) => e.computeDurationOrNull(t))), i = Math.max(...r.map((e) => e ?? -1e400));
		return i === -1e400 ? 0 : i;
	}
	async getDurationFromMetadata(e, t) {
		e ??= await this.getTracks();
		let n = e.filter((e) => e !== null), r = (await Promise.all(n.map((e) => e.getDurationFromMetadata(t)))).filter((e) => e !== null);
		return r.length === 0 ? null : Math.max(...r);
	}
	async getTracks(e) {
		return e &&= bh(e), Sh((await this._getTrackBackings()).map((e) => this._wrapBackingAsTrack(e)), e);
	}
	async getVideoTracks(e) {
		return e &&= bh(e), Sh((await this.getTracks()).filter((e) => e.isVideoTrack()), e);
	}
	async getAudioTracks(e) {
		return e &&= bh(e), Sh((await this.getTracks()).filter((e) => e.isAudioTrack()), e);
	}
	async getPrimaryVideoTrack(e) {
		e &&= bh(e);
		let t = xh(e, { sortBy: async (e) => [
			yh((await e.getDisposition()).default),
			yh(await e.hasPairableAudioTrack()),
			yh(!await e.hasOnlyKeyPackets()),
			vh(await e.getBitrate())
		] });
		return (await this.getVideoTracks(t))[0] ?? null;
	}
	async getPrimaryAudioTrack(e) {
		e &&= bh(e);
		let t = await this.getPrimaryVideoTrack(), n = xh(e, { sortBy: async (e) => [
			yh(!t || e.canBePairedWith(t)),
			yh((await e.getDisposition()).default),
			vh(await e.getBitrate())
		] });
		return (await this.getAudioTracks(n))[0] ?? null;
	}
	async _getTrackBackings() {
		let e = await this._getDemuxer();
		return this._trackBackingsCache ??= await e.getTrackBackings();
	}
	_wrapBackingAsTrack(e) {
		let t = this._backingToTrack.get(e);
		if (t) return t;
		let n = e.getType() === "video" ? new hh(this, e) : new _h(this, e);
		return this._backingToTrack.set(e, n), n;
	}
	async getMimeType() {
		return (await this._getDemuxer()).getMimeType();
	}
	async getMetadataTags() {
		return (await this._getDemuxer()).getMetadataTags();
	}
	dispose() {
		if (!this._disposed) {
			this._disposed = !0;
			for (let e of this._disposeCallbacks) e();
			this._disposeCallbacks.clear();
			for (let e of this._sourceRefs) e.free();
			this._sourceRefs.length = 0, this._sourceCache.length = 0, this._demuxerPromise && this._demuxerPromise.then((e) => e.dispose()).catch(() => {});
		}
	}
	[Symbol.dispose]() {
		this.dispose();
	}
}, eg = class extends Error {
	constructor(e = "Input has an unsupported or unrecognizable format.") {
		super(e), this.name = "UnsupportedInputFormatError";
	}
}, tg = class extends Error {
	constructor(e = "Input has been disposed.") {
		super(e), this.name = "InputDisposedError";
	}
}, ng = class {
	constructor(e) {
		this.source = e;
	}
	get fileSize() {
		let e = this.source._getFileSize();
		if (e === void 0) throw Error("Reading file size too early; read required first.");
		return e;
	}
	get fileSizeNonStrict() {
		return this.source._getFileSize() ?? null;
	}
	requestSlice(e, t) {
		if (this.source._disposed) throw new tg();
		if (e < 0 || this.fileSizeNonStrict !== null && e + t > this.fileSizeNonStrict) return null;
		if (t === 0) {
			let t = /* @__PURE__ */ new Uint8Array();
			return new rg(t, C(t), 0, e, e);
		}
		let n = e + t, r = this.source._read(e, n, 0, pu);
		return M(r) ? r.then((t) => t ? new rg(t.bytes, t.view, t.offset, e, n) : null) : r ? new rg(r.bytes, r.view, r.offset, e, n) : null;
	}
	requestSliceRange(e, t, n) {
		if (this.source._disposed) throw new tg();
		if (e < 0) return null;
		if (this.fileSizeNonStrict !== null) return this.requestSlice(e, j(this.fileSizeNonStrict - e, t, n));
		{
			let r = this.requestSlice(e, n), i = (r) => r || (D(this.fileSizeNonStrict !== null), this.requestSlice(e, j(this.fileSizeNonStrict - e, t, n)));
			return M(r) ? r.then(i) : i(r);
		}
	}
	requestEntireFile() {
		return this.fileSizeNonStrict === null ? (async () => {
			let e = [], t = 0;
			for (;;) {
				if (e.length === 1 && this.fileSizeNonStrict !== null) return this.requestSlice(0, this.fileSizeNonStrict);
				let n = this.requestSliceRange(t, 0, 1024);
				if (M(n) && (n = await n), !n || n.length === 0) break;
				let r = B(n, n.length);
				e.push(r), t += n.length;
			}
			let n = new Uint8Array(t), r = 0;
			for (let t of e) n.set(t, r), r += t.length;
			return new rg(n, C(n), 0, 0, t);
		})() : this.requestSlice(0, this.fileSizeNonStrict);
	}
}, rg = class e {
	constructor(e, t, n, r, i) {
		this.bytes = e, this.view = t, this.offset = n, this.start = r, this.end = i, this.bufferPos = r - n;
	}
	static tempFromBytes(t) {
		return new e(t, C(t), 0, 0, t.length);
	}
	get length() {
		return this.end - this.start;
	}
	get filePos() {
		return this.offset + this.bufferPos;
	}
	set filePos(e) {
		this.bufferPos = e - this.offset;
	}
	get remainingLength() {
		return Math.max(this.end - this.filePos, 0);
	}
	skip(e) {
		this.bufferPos += e;
	}
	slice(t, n = this.end - t) {
		if (t < this.start || t + n > this.end) throw RangeError("Slicing outside of original slice.");
		return new e(this.bytes, this.view, this.offset, t, t + n);
	}
}, ig = (e, t) => {
	if (t < 0 || e.filePos < e.start || e.filePos + t > e.end) throw RangeError(`Tried reading [${e.filePos}, ${e.filePos + t}), but slice is [${e.start}, ${e.end}). This is likely an internal error, please report it alongside the file that caused it.`);
}, B = (e, t) => {
	ig(e, t);
	let n = e.bytes.subarray(e.bufferPos, e.bufferPos + t);
	return e.bufferPos += t, n;
}, V = (e) => (ig(e, 1), e.view.getUint8(e.bufferPos++)), ag = (e, t) => {
	ig(e, 2);
	let n = e.view.getUint16(e.bufferPos, t);
	return e.bufferPos += 2, n;
}, H = (e) => {
	ig(e, 2);
	let t = e.view.getUint16(e.bufferPos, !1);
	return e.bufferPos += 2, t;
}, og = (e) => {
	ig(e, 3);
	let t = Ce(e.view, e.bufferPos, !1);
	return e.bufferPos += 3, t;
}, sg = (e) => {
	ig(e, 2);
	let t = e.view.getInt16(e.bufferPos, !1);
	return e.bufferPos += 2, t;
}, cg = (e, t) => {
	ig(e, 4);
	let n = e.view.getUint32(e.bufferPos, t);
	return e.bufferPos += 4, n;
}, U = (e) => {
	ig(e, 4);
	let t = e.view.getUint32(e.bufferPos, !1);
	return e.bufferPos += 4, t;
}, lg = (e) => {
	ig(e, 4);
	let t = e.view.getUint32(e.bufferPos, !0);
	return e.bufferPos += 4, t;
}, ug = (e) => {
	ig(e, 4);
	let t = e.view.getInt32(e.bufferPos, !1);
	return e.bufferPos += 4, t;
}, dg = (e) => {
	ig(e, 4);
	let t = e.view.getInt32(e.bufferPos, !0);
	return e.bufferPos += 4, t;
}, fg = (e, t) => {
	let n, r;
	return t ? (n = cg(e, !0), r = cg(e, !0)) : (r = cg(e, !1), n = cg(e, !1)), r * 4294967296 + n;
}, pg = (e) => {
	let t = U(e), n = U(e);
	return t * 4294967296 + n;
}, mg = (e) => {
	let t = ug(e), n = U(e);
	return t * 4294967296 + n;
}, hg = (e) => {
	let t = lg(e);
	return dg(e) * 4294967296 + t;
}, gg = (e) => {
	ig(e, 4);
	let t = e.view.getFloat32(e.bufferPos, !1);
	return e.bufferPos += 4, t;
}, _g = (e) => {
	ig(e, 8);
	let t = e.view.getFloat64(e.bufferPos, !1);
	return e.bufferPos += 8, t;
}, W = (e, t) => {
	ig(e, t);
	let n = "";
	for (let r = 0; r < t; r++) n += String.fromCharCode(e.bytes[e.bufferPos++]);
	return n;
}, vg = (e, t, n) => E.decode(B(e, t)).split("\n").map((e) => e.trim()).filter((e) => e.length > 0 && !n?.ignore?.(e)), yg = async (e, t, n, r) => {
	let i = (e, t) => e.objectType === t.objectType && e.samplingFrequencyIndex === t.samplingFrequencyIndex && e.channelConfiguration === t.channelConfiguration, a = e.requestSliceRange(t, 7, n + 9);
	if (M(a) && (a = await a), !a) return null;
	for (let o = t; o < Math.min(t + n, a.end); o++) {
		if (a.filePos = o, V(a) !== 255) continue;
		a.filePos = o;
		let t = bg(a);
		if (!t || r && !i(t, r)) continue;
		let n = o + t.frameLength;
		if (n === e.fileSize) return t;
		let s = e.requestSliceRange(n, 7, 9);
		M(s) && (s = await s);
		let c = s && bg(s);
		if (c && i(t, c)) return t;
	}
	return null;
}, bg = (e) => {
	let t = e.filePos;
	if (e.remainingLength < 7) return null;
	let n = new P(B(e, 7));
	if (n.readBits(12) !== 4095 || (n.skipBits(1), n.readBits(2) !== 0)) return null;
	let r = n.readBits(1), i = n.readBits(2) + 1, a = n.readBits(4);
	if (a >= En.length) return null;
	n.skipBits(1);
	let o = n.readBits(3);
	n.skipBits(1), n.skipBits(1), n.skipBits(1), n.skipBits(1);
	let s = n.readBits(13);
	n.skipBits(11);
	let c = n.readBits(2) + 1;
	if (c !== 1) return null;
	let l = null;
	if (r === 0) {
		if (e.remainingLength < 2) return null;
		l = H(e);
	}
	return s < e.filePos - t ? null : {
		objectType: i,
		samplingFrequencyIndex: a,
		channelConfiguration: o,
		frameLength: s,
		numberOfAacFrames: c,
		crcCheck: l,
		startPos: t
	};
}, xg;
{
	let e = xg ||= {};
	e[e.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", e[e.SLICE_DPA = 2] = "SLICE_DPA", e[e.SLICE_DPB = 3] = "SLICE_DPB", e[e.SLICE_DPC = 4] = "SLICE_DPC", e[e.IDR = 5] = "IDR", e[e.SEI = 6] = "SEI", e[e.SPS = 7] = "SPS", e[e.PPS = 8] = "PPS", e[e.AUD = 9] = "AUD", e[e.SPS_EXT = 13] = "SPS_EXT";
}
var G;
{
	let e = G ||= {};
	e[e.RASL_N = 8] = "RASL_N", e[e.RASL_R = 9] = "RASL_R", e[e.BLA_W_LP = 16] = "BLA_W_LP", e[e.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", e[e.VPS_NUT = 32] = "VPS_NUT", e[e.SPS_NUT = 33] = "SPS_NUT", e[e.PPS_NUT = 34] = "PPS_NUT", e[e.AUD_NUT = 35] = "AUD_NUT", e[e.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", e[e.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT";
}
var Sg = function* (e) {
	let t = 0, n = -1;
	for (; t < e.length - 2;) {
		let r = e.indexOf(0, t);
		if (r === -1 || r >= e.length - 2) break;
		t = r;
		let i = 0;
		t + 3 < e.length && e[t + 1] === 0 && e[t + 2] === 0 && e[t + 3] === 1 ? i = 4 : e[t + 1] === 0 && e[t + 2] === 1 && (i = 3), i === 0 ? t++ : (n !== -1 && t > n && (yield {
			offset: n,
			length: t - n
		}), t = n = t + i);
	}
	n !== -1 && n < e.length && (yield {
		offset: n,
		length: e.length - n
	});
}, Cg = function* (e, t) {
	let n = 0, r = new DataView(e.buffer, e.byteOffset, e.byteLength);
	for (; n + t <= e.length;) {
		let e;
		t === 1 ? e = r.getUint8(n) : t === 2 ? e = r.getUint16(n, !1) : t === 3 ? e = Ce(r, n, !1) : (D(t === 4), e = r.getUint32(n, !1)), n += t, yield {
			offset: n,
			length: e
		}, n += e;
	}
}, wg = (e, t) => t.description ? Cg(e, (S(t.description)[4] & 3) + 1) : Sg(e), Tg = (e) => e & 31, Eg = (e) => {
	let t = new Uint8Array(e.length), n = e.length, r = 0;
	for (let i = 0; i < n; i++) i + 2 < n && e[i] === 0 && e[i + 1] === 0 && e[i + 2] === 3 ? (t[r++] = 0, t[r++] = 0, i += 2) : t[r++] = e[i];
	return t.subarray(0, r);
}, e_ = (e) => {
	let t = [], n = 0;
	for (let r of e) n === 2 && r <= 3 && (t.push(3), n = 0), t.push(r), n = r === 0 ? n + 1 : 0;
	return new Uint8Array(t);
}, t_ = new Uint8Array([
	0,
	0,
	0,
	1
]), n_ = (e) => {
	let t = e.reduce((e, t) => e + t_.byteLength + t.byteLength, 0), n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t_, r), r += t_.byteLength, n.set(t, r), r += t.byteLength;
	return n;
}, r_ = (e, t) => {
	let n = e.reduce((e, n) => e + t + n.byteLength, 0), r = new Uint8Array(n), i = 0;
	for (let n of e) {
		let e = new DataView(r.buffer, r.byteOffset, r.byteLength);
		switch (t) {
			case 1:
				e.setUint8(i, n.byteLength);
				break;
			case 2:
				e.setUint16(i, n.byteLength, !1);
				break;
			case 3:
				Te(e, i, n.byteLength, !1);
				break;
			case 4: e.setUint32(i, n.byteLength, !1);
		}
		i += t, r.set(n, i), i += n.byteLength;
	}
	return r;
}, i_ = (e, t) => t.description ? r_(e, (S(t.description)[4] & 3) + 1) : n_(e), a_ = (e) => {
	try {
		let t = [], n = [], r = [];
		for (let i of Sg(e)) {
			let a = e.subarray(i.offset, i.offset + i.length), o = Tg(a[0]);
			o === xg.SPS && t.length < 31 ? t.push(a) : o === xg.PPS && n.length < 255 ? n.push(a) : o === xg.SPS_EXT && r.length < 255 && r.push(a);
		}
		if (t.length === 0 || n.length === 0) return null;
		let i = u_(t[0]);
		if (!i) return null;
		let a = c_(i.profileIdc);
		return {
			configurationVersion: 1,
			avcProfileIndication: i.profileIdc,
			profileCompatibility: i.constraintFlags,
			avcLevelIndication: i.levelIdc,
			lengthSizeMinusOne: 3,
			sequenceParameterSets: t,
			pictureParameterSets: n,
			chromaFormat: a ? i.chromaFormatIdc : null,
			bitDepthLumaMinus8: a ? i.bitDepthLumaMinus8 : null,
			bitDepthChromaMinus8: a ? i.bitDepthChromaMinus8 : null,
			sequenceParameterSetExt: a ? r : null
		};
	} catch (e) {
		return N._error("Error building AVC Decoder Configuration Record:", e), null;
	}
}, o_ = (e) => {
	let t = [];
	t.push(e.configurationVersion), t.push(e.avcProfileIndication), t.push(e.profileCompatibility), t.push(e.avcLevelIndication), t.push(252 | e.lengthSizeMinusOne & 3), t.push(224 | e.sequenceParameterSets.length & 31);
	for (let n of e.sequenceParameterSets) {
		let e = n.byteLength;
		t.push(e >> 8), t.push(e & 255);
		for (let r = 0; r < e; r++) t.push(n[r]);
	}
	t.push(e.pictureParameterSets.length);
	for (let n of e.pictureParameterSets) {
		let e = n.byteLength;
		t.push(e >> 8), t.push(e & 255);
		for (let r = 0; r < e; r++) t.push(n[r]);
	}
	if (c_(e.avcProfileIndication) && e.chromaFormat !== null) {
		D(e.bitDepthLumaMinus8 !== null), D(e.bitDepthChromaMinus8 !== null), D(e.sequenceParameterSetExt !== null), t.push(252 | e.chromaFormat & 3), t.push(248 | e.bitDepthLumaMinus8 & 7), t.push(248 | e.bitDepthChromaMinus8 & 7), t.push(e.sequenceParameterSetExt.length);
		for (let n of e.sequenceParameterSetExt) {
			let e = n.byteLength;
			t.push(e >> 8), t.push(e & 255);
			for (let r = 0; r < e; r++) t.push(n[r]);
		}
	}
	return new Uint8Array(t);
}, s_ = (e) => {
	try {
		let t = C(e), n = 0, r = t.getUint8(n++), i = t.getUint8(n++), a = t.getUint8(n++), o = t.getUint8(n++), s = t.getUint8(n++) & 3, c = t.getUint8(n++) & 31, l = [];
		for (let r = 0; r < c; r++) {
			let r = t.getUint16(n, !1);
			n += 2, l.push(e.subarray(n, n + r)), n += r;
		}
		let u = t.getUint8(n++), d = [];
		for (let r = 0; r < u; r++) {
			let r = t.getUint16(n, !1);
			n += 2, d.push(e.subarray(n, n + r)), n += r;
		}
		let f = {
			configurationVersion: r,
			avcProfileIndication: i,
			profileCompatibility: a,
			avcLevelIndication: o,
			lengthSizeMinusOne: s,
			sequenceParameterSets: l,
			pictureParameterSets: d,
			chromaFormat: null,
			bitDepthLumaMinus8: null,
			bitDepthChromaMinus8: null,
			sequenceParameterSetExt: null
		};
		if (c_(i) && n + 4 <= e.length) {
			let r = t.getUint8(n++) & 3, i = t.getUint8(n++) & 7, a = t.getUint8(n++) & 7, o = t.getUint8(n++);
			f.chromaFormat = r, f.bitDepthLumaMinus8 = i, f.bitDepthChromaMinus8 = a;
			let s = [];
			for (let r = 0; r < o; r++) {
				let r = t.getUint16(n, !1);
				n += 2, s.push(e.subarray(n, n + r)), n += r;
			}
			f.sequenceParameterSetExt = s;
		}
		return f;
	} catch (e) {
		return N._error("Error deserializing AVC Decoder Configuration Record:", e), null;
	}
}, c_ = (e) => e !== 66 && e !== 77 && e !== 88, l_ = {
	1: {
		num: 1,
		den: 1
	},
	2: {
		num: 12,
		den: 11
	},
	3: {
		num: 10,
		den: 11
	},
	4: {
		num: 16,
		den: 11
	},
	5: {
		num: 40,
		den: 33
	},
	6: {
		num: 24,
		den: 11
	},
	7: {
		num: 20,
		den: 11
	},
	8: {
		num: 32,
		den: 11
	},
	9: {
		num: 80,
		den: 33
	},
	10: {
		num: 18,
		den: 11
	},
	11: {
		num: 15,
		den: 11
	},
	12: {
		num: 64,
		den: 33
	},
	13: {
		num: 160,
		den: 99
	},
	14: {
		num: 4,
		den: 3
	},
	15: {
		num: 3,
		den: 2
	},
	16: {
		num: 2,
		den: 1
	}
}, u_ = (e) => {
	try {
		let t = Eg(e), n = new P(t);
		if (n.skipBits(1), n.skipBits(2), n.readBits(5) !== 7) return null;
		let r = n.readAlignedByte(), i = n.readAlignedByte(), a = n.readAlignedByte();
		y(n);
		let o = 1, s = 0, c = 0, l = 0;
		if ((r === 100 || r === 110 || r === 122 || r === 244 || r === 44 || r === 83 || r === 86 || r === 118 || r === 128 || r === 138 || r === 139 || r === 134 || r === 135 || r === 144) && ((o = y(n)) === 3 && (l = n.readBits(1)), s = y(n), c = y(n), n.skipBits(1), n.readBits(1))) {
			for (let e = 0; e < (o === 3 ? 12 : 8); e++) if (n.readBits(1)) {
				let t = e < 6 ? 16 : 64, r = 8, i = 8;
				for (let e = 0; e < t; e++) {
					if (i !== 0) {
						let e = x(n);
						i = (r + e + 256) % 256;
					}
					r = i === 0 ? r : i;
				}
			}
		}
		y(n);
		let u = y(n);
		if (u === 0) y(n);
		else if (u === 1) {
			n.skipBits(1), x(n), x(n);
			let e = y(n);
			for (let t = 0; t < e; t++) x(n);
		}
		let d = y(n);
		n.skipBits(1);
		let f = y(n), p = y(n), m = n.readBits(1);
		m || n.skipBits(1);
		let h = 16 * (f + 1), _ = 16 * (2 - m) * (p + 1), v = h, b = _;
		if (n.skipBits(1), n.readBits(1)) {
			let e = y(n), t = y(n), r = y(n), i = y(n), a, s;
			if ((l === 0 ? o : 0) === 0) a = 1, s = 2 - m;
			else {
				let e = o === 3 ? 1 : 2, t = o === 1 ? 2 : 1;
				a = e, s = t * (2 - m);
			}
			v -= a * (e + t), b -= s * (r + i);
		}
		if (v <= 0 || b <= 0) return null;
		let S = 2, C = 2, w = 2, T = 0, E = {
			num: 1,
			den: 1
		}, ee = null, te = null, ne = null, re = null, ie = n.pos;
		if (n.readBits(1)) {
			if (n.readBits(1)) {
				let e = n.readBits(8);
				if (e === 255) E = {
					num: n.readBits(16),
					den: n.readBits(16)
				};
				else {
					let t = l_[e];
					t && (E = t);
				}
			}
			n.readBits(1) && n.skipBits(1), n.readBits(1) && (n.skipBits(3), T = n.readBits(1), n.readBits(1) && (S = n.readBits(8), C = n.readBits(8), w = n.readBits(8))), n.readBits(1) && (y(n), y(n)), n.readBits(1) && (n.skipBits(32), n.skipBits(32), n.skipBits(1));
			let e = n.readBits(1);
			e && d_(n);
			let t = n.readBits(1);
			t && d_(n), (e || t) && n.skipBits(1), n.skipBits(1), ne = n.pos, (re = n.readBits(1)) && (n.skipBits(1), y(n), y(n), y(n), y(n), ee = Math.min(y(n), 16), te = Math.min(y(n), 16));
		}
		if (ee === null) {
			D(te === null);
			let e = i & 16;
			if ((r === 44 || r === 86 || r === 100 || r === 110 || r === 122 || r === 244) && e) ee = 0, te = 0;
			else {
				let t = f + 1, n = p + 1, i = (2 - m) * n, o = a === 11 && e && (r === 66 || r === 77 || r === 88), s = Ev.find((e) => e.level >= (o ? 10 : a)) ?? g(Ev), c = Math.min(Math.floor(s.maxDpbMbs / (t * i)), 16);
				ee = c, te = Math.min(Math.max(c, d), 16);
			}
		}
		return D(te !== null), {
			emulationUnpreventedBytes: t,
			profileIdc: r,
			constraintFlags: i,
			levelIdc: a,
			frameMbsOnlyFlag: m,
			chromaFormatIdc: o,
			bitDepthLumaMinus8: s,
			bitDepthChromaMinus8: c,
			codedWidth: h,
			codedHeight: _,
			displayWidth: v,
			displayHeight: b,
			pixelAspectRatio: E,
			colourPrimaries: S,
			matrixCoefficients: w,
			transferCharacteristics: C,
			fullRangeFlag: T,
			numReorderFrames: ee,
			maxDecFrameBuffering: te,
			vuiParametersFlagBitOffset: ie,
			bitstreamRestrictionFlagBitOffset: ne,
			bitstreamRestrictionFlag: re
		};
	} catch (e) {
		return N._error("Error parsing AVC SPS:", e), null;
	}
}, d_ = (e) => {
	let t = y(e);
	e.skipBits(4), e.skipBits(4);
	for (let n = 0; n <= t; n++) y(e), y(e), e.skipBits(1);
	e.skipBits(5), e.skipBits(5), e.skipBits(5), e.skipBits(5);
}, f_ = (e) => {
	D(e.bitstreamRestrictionFlag !== 1);
	let t = new Uint8Array(e.emulationUnpreventedBytes.byteLength + 64), n = new P(e.emulationUnpreventedBytes), r = new P(t);
	e.bitstreamRestrictionFlag === null ? (r.copyBits(e.vuiParametersFlagBitOffset, n), r.writeBits(1, 1), r.writeBits(1, 0), r.writeBits(1, 0), r.writeBits(1, 0), r.writeBits(1, 0), r.writeBits(1, 0), r.writeBits(1, 0), r.writeBits(1, 0), r.writeBits(1, 0)) : (D(e.bitstreamRestrictionFlagBitOffset !== null), r.copyBits(e.bitstreamRestrictionFlagBitOffset, n)), r.writeBits(1, 1), r.writeBits(1, 1), b(r, 2), b(r, 1), b(r, 16), b(r, 16), b(r, e.numReorderFrames), b(r, e.maxDecFrameBuffering), r.writeBits(1, 1), r.writeBits((8 - r.pos % 8) % 8, 0);
	let i = r.pos / 8;
	return D(Number.isInteger(i)), e_(t.subarray(0, i));
}, p_ = (e, t) => t.description ? Cg(e, (S(t.description)[21] & 3) + 1) : Sg(e), m_ = (e) => e >> 1 & 63, h_ = (e) => {
	try {
		let t = new P(Eg(e));
		t.skipBits(16), t.readBits(4);
		let n = t.readBits(3), r = t.readBits(1), { general_profile_space: i, general_tier_flag: a, general_profile_idc: o, general_profile_compatibility_flags: s, general_constraint_indicator_flags: c, general_level_idc: l } = __(t, n);
		y(t);
		let u = y(t), d = 0;
		u === 3 && (d = t.readBits(1));
		let f = y(t), p = y(t), m = f, h = p;
		if (t.readBits(1)) {
			let e = y(t), n = y(t), r = y(t), i = y(t), a = 1, o = 1, s = d === 0 ? u : 0;
			s === 1 ? (a = 2, o = 2) : s === 2 && (a = 2, o = 1), m -= (e + n) * a, h -= (r + i) * o;
		}
		if (m <= 0 || h <= 0) return null;
		let g = y(t), _ = y(t), v = y(t), b = t.readBits(1) ? 0 : n, x = 0;
		for (let e = b; e <= n; e++) y(t), x = y(t), y(t);
		if (y(t), y(t), y(t), y(t), y(t), y(t), t.readBits(1) && t.readBits(1) && v_(t), t.skipBits(1), t.skipBits(1), t.readBits(1) && (t.skipBits(4), t.skipBits(4), y(t), y(t), t.skipBits(1)), y_(t, y(t)), t.readBits(1)) {
			let e = y(t);
			for (let n = 0; n < e; n++) t.skipBits(v + 4), t.skipBits(1);
		}
		t.skipBits(1), t.skipBits(1);
		let S = 2, C = 2, w = 2, T = 0, E = 0, ee = {
			num: 1,
			den: 1
		};
		if (t.readBits(1)) {
			let e = x_(t, n);
			ee = e.pixelAspectRatio, S = e.colourPrimaries, C = e.transferCharacteristics, w = e.matrixCoefficients, T = e.fullRangeFlag, E = e.minSpatialSegmentationIdc;
		}
		return {
			displayWidth: m,
			displayHeight: h,
			pixelAspectRatio: ee,
			colourPrimaries: S,
			transferCharacteristics: C,
			matrixCoefficients: w,
			fullRangeFlag: T,
			maxDecFrameBuffering: Math.min(x + 1, 16),
			spsMaxSubLayersMinus1: n,
			spsTemporalIdNestingFlag: r,
			generalProfileSpace: i,
			generalTierFlag: a,
			generalProfileIdc: o,
			generalProfileCompatibilityFlags: s,
			generalConstraintIndicatorFlags: c,
			generalLevelIdc: l,
			chromaFormatIdc: u,
			bitDepthLumaMinus8: g,
			bitDepthChromaMinus8: _,
			minSpatialSegmentationIdc: E
		};
	} catch (e) {
		return N._error("Error parsing HEVC SPS:", e), null;
	}
}, g_ = (e) => {
	try {
		let t = [], n = [], r = [], i = [], a = [], o = 65535;
		for (let s of Sg(e)) {
			let c = e.subarray(s.offset, s.offset + s.length), l = m_(c[0]);
			l === G.VPS_NUT && t.length < o ? t.push(c) : l === G.SPS_NUT && n.length < o ? n.push(c) : l === G.PPS_NUT && r.length < o ? r.push(c) : l === G.PREFIX_SEI_NUT && i.length < o ? i.push(c) : l === G.SUFFIX_SEI_NUT && a.length < o && a.push(c);
		}
		if (n.length === 0 || r.length === 0) return null;
		let s = h_(n[0]);
		if (!s) return null;
		let c = 0;
		if (r.length > 0) {
			let e = new P(Eg(r[0]));
			e.skipBits(16), y(e), y(e), e.skipBits(1), e.skipBits(1), e.skipBits(3), e.skipBits(1), e.skipBits(1), y(e), y(e), x(e), e.skipBits(1), e.skipBits(1), e.readBits(1) && y(e), x(e), x(e), e.skipBits(1), e.skipBits(1), e.skipBits(1), e.skipBits(1);
			let t = e.readBits(1), n = e.readBits(1);
			c = !t && !n ? 0 : t && !n ? 2 : !t && n ? 3 : 0;
		}
		let l = [
			...t.length ? [{
				arrayCompleteness: 1,
				nalUnitType: G.VPS_NUT,
				nalUnits: t
			}] : [],
			...n.length ? [{
				arrayCompleteness: 1,
				nalUnitType: G.SPS_NUT,
				nalUnits: n
			}] : [],
			...r.length ? [{
				arrayCompleteness: 1,
				nalUnitType: G.PPS_NUT,
				nalUnits: r
			}] : [],
			...i.length ? [{
				arrayCompleteness: 0,
				nalUnitType: G.PREFIX_SEI_NUT,
				nalUnits: i
			}] : [],
			...a.length ? [{
				arrayCompleteness: 0,
				nalUnitType: G.SUFFIX_SEI_NUT,
				nalUnits: a
			}] : []
		];
		return {
			configurationVersion: 1,
			generalProfileSpace: s.generalProfileSpace,
			generalTierFlag: s.generalTierFlag,
			generalProfileIdc: s.generalProfileIdc,
			generalProfileCompatibilityFlags: s.generalProfileCompatibilityFlags,
			generalConstraintIndicatorFlags: s.generalConstraintIndicatorFlags,
			generalLevelIdc: s.generalLevelIdc,
			minSpatialSegmentationIdc: s.minSpatialSegmentationIdc,
			parallelismType: c,
			chromaFormatIdc: s.chromaFormatIdc,
			bitDepthLumaMinus8: s.bitDepthLumaMinus8,
			bitDepthChromaMinus8: s.bitDepthChromaMinus8,
			avgFrameRate: 0,
			constantFrameRate: 0,
			numTemporalLayers: s.spsMaxSubLayersMinus1 + 1,
			temporalIdNested: s.spsTemporalIdNestingFlag,
			lengthSizeMinusOne: 3,
			arrays: l
		};
	} catch (e) {
		return N._error("Error building HEVC Decoder Configuration Record:", e), null;
	}
}, __ = (e, t) => {
	let n = e.readBits(2), r = e.readBits(1), i = e.readBits(5), a = 0;
	for (let t = 0; t < 32; t++) a = a << 1 | e.readBits(1);
	let o = /* @__PURE__ */ new Uint8Array(6);
	for (let t = 0; t < 6; t++) o[t] = e.readBits(8);
	let s = e.readBits(8), c = [], l = [];
	for (let n = 0; n < t; n++) c.push(e.readBits(1)), l.push(e.readBits(1));
	if (t > 0) for (let n = t; n < 8; n++) e.skipBits(2);
	for (let n = 0; n < t; n++) c[n] && e.skipBits(88), l[n] && e.skipBits(8);
	return {
		general_profile_space: n,
		general_tier_flag: r,
		general_profile_idc: i,
		general_profile_compatibility_flags: a,
		general_constraint_indicator_flags: o,
		general_level_idc: s
	};
}, v_ = (e) => {
	for (let t = 0; t < 4; t++) for (let n = 0; n < (t === 3 ? 2 : 6); n++) if (!e.readBits(1)) y(e);
	else {
		let n = Math.min(64, 1 << 4 + (t << 1));
		t > 1 && x(e);
		for (let t = 0; t < n; t++) x(e);
	}
}, y_ = (e, t) => {
	let n = [];
	for (let r = 0; r < t; r++) n[r] = b_(e, r, t, n);
}, b_ = (e, t, n, r) => {
	let i = 0, a = 0, o = 0;
	if (t !== 0 && (a = e.readBits(1)), a) {
		o = t === n ? t - (y(e) + 1) : t - 1, e.readBits(1), y(e);
		let a = r[o] ?? 0;
		for (let t = 0; t <= a; t++) (e.readBits(1) || e.readBits(1)) && i++;
	} else {
		let t = y(e), n = y(e);
		for (let n = 0; n < t; n++) y(e), e.readBits(1);
		for (let t = 0; t < n; t++) y(e), e.readBits(1);
		i = t + n;
	}
	return i;
}, x_ = (e, t) => {
	let n = 2, r = 2, i = 2, a = 0, o = 0, s = {
		num: 1,
		den: 1
	};
	if (e.readBits(1)) {
		let t = e.readBits(8);
		if (t === 255) s = {
			num: e.readBits(16),
			den: e.readBits(16)
		};
		else {
			let e = l_[t];
			e && (s = e);
		}
	}
	return e.readBits(1) && e.readBits(1), e.readBits(1) && (e.readBits(3), a = e.readBits(1), e.readBits(1) && (n = e.readBits(8), r = e.readBits(8), i = e.readBits(8))), e.readBits(1) && (y(e), y(e)), e.readBits(1), e.readBits(1), e.readBits(1), e.readBits(1) && (y(e), y(e), y(e), y(e)), e.readBits(1) && (e.readBits(32), e.readBits(32), e.readBits(1) && y(e), e.readBits(1) && S_(e, !0, t)), e.readBits(1) && (e.readBits(1), e.readBits(1), e.readBits(1), o = y(e), y(e), y(e), y(e), y(e)), {
		pixelAspectRatio: s,
		colourPrimaries: n,
		transferCharacteristics: r,
		matrixCoefficients: i,
		fullRangeFlag: a,
		minSpatialSegmentationIdc: o
	};
}, S_ = (e, t, n) => {
	let r = !1, i = !1, a = !1;
	t && (r = e.readBits(1) === 1, i = e.readBits(1) === 1, r || i) && ((a = e.readBits(1) === 1) && (e.readBits(8), e.readBits(5), e.readBits(1), e.readBits(5)), e.readBits(4), e.readBits(4), a && e.readBits(4), e.readBits(5), e.readBits(5), e.readBits(5));
	for (let t = 0; t <= n; t++) {
		let t = e.readBits(1) === 1, n = !0;
		t || (n = e.readBits(1) === 1);
		let o = !1;
		n ? y(e) : o = e.readBits(1) === 1;
		let s = 1;
		o || (s = y(e) + 1), r && C_(e, s, a), i && C_(e, s, a);
	}
}, C_ = (e, t, n) => {
	for (let r = 0; r < t; r++) y(e), y(e), n && (y(e), y(e)), e.readBits(1);
}, w_ = (e) => {
	let t = [];
	t.push(e.configurationVersion), t.push((e.generalProfileSpace & 3) << 6 | (e.generalTierFlag & 1) << 5 | e.generalProfileIdc & 31), t.push(e.generalProfileCompatibilityFlags >>> 24 & 255), t.push(e.generalProfileCompatibilityFlags >>> 16 & 255), t.push(e.generalProfileCompatibilityFlags >>> 8 & 255), t.push(e.generalProfileCompatibilityFlags & 255), t.push(...e.generalConstraintIndicatorFlags), t.push(e.generalLevelIdc & 255), t.push(240 | e.minSpatialSegmentationIdc >> 8 & 15), t.push(e.minSpatialSegmentationIdc & 255), t.push(252 | e.parallelismType & 3), t.push(252 | e.chromaFormatIdc & 3), t.push(248 | e.bitDepthLumaMinus8 & 7), t.push(248 | e.bitDepthChromaMinus8 & 7), t.push(e.avgFrameRate >> 8 & 255), t.push(e.avgFrameRate & 255), t.push((e.constantFrameRate & 3) << 6 | (e.numTemporalLayers & 7) << 3 | (e.temporalIdNested & 1) << 2 | e.lengthSizeMinusOne & 3), t.push(e.arrays.length & 255);
	for (let n of e.arrays) {
		t.push((n.arrayCompleteness & 1) << 7 | n.nalUnitType & 63), t.push(n.nalUnits.length >> 8 & 255), t.push(n.nalUnits.length & 255);
		for (let e of n.nalUnits) {
			t.push(e.length >> 8 & 255), t.push(e.length & 255);
			for (let n = 0; n < e.length; n++) t.push(e[n]);
		}
	}
	return new Uint8Array(t);
}, T_ = (e) => {
	try {
		let t = C(e), n = 0, r = t.getUint8(n++), i = t.getUint8(n++), a = i >> 6 & 3, o = i >> 5 & 1, s = i & 31, c = t.getUint32(n, !1);
		n += 4;
		let l = e.subarray(n, n + 6);
		n += 6;
		let u = t.getUint8(n++), d = (t.getUint8(n++) & 15) << 8 | t.getUint8(n++), f = t.getUint8(n++) & 3, p = t.getUint8(n++) & 3, m = t.getUint8(n++) & 7, h = t.getUint8(n++) & 7, g = t.getUint16(n, !1);
		n += 2;
		let _ = t.getUint8(n++), v = _ >> 6 & 3, y = _ >> 3 & 7, b = _ >> 2 & 1, x = _ & 3, S = t.getUint8(n++), w = [];
		for (let r = 0; r < S; r++) {
			let r = t.getUint8(n++), i = r >> 7 & 1, a = r & 63, o = t.getUint16(n, !1);
			n += 2;
			let s = [];
			for (let r = 0; r < o; r++) {
				let r = t.getUint16(n, !1);
				n += 2, s.push(e.subarray(n, n + r)), n += r;
			}
			w.push({
				arrayCompleteness: i,
				nalUnitType: a,
				nalUnits: s
			});
		}
		return {
			configurationVersion: r,
			generalProfileSpace: a,
			generalTierFlag: o,
			generalProfileIdc: s,
			generalProfileCompatibilityFlags: c,
			generalConstraintIndicatorFlags: l,
			generalLevelIdc: u,
			minSpatialSegmentationIdc: d,
			parallelismType: f,
			chromaFormatIdc: p,
			bitDepthLumaMinus8: m,
			bitDepthChromaMinus8: h,
			avgFrameRate: g,
			constantFrameRate: v,
			numTemporalLayers: y,
			temporalIdNested: b,
			lengthSizeMinusOne: x,
			arrays: w
		};
	} catch (e) {
		return N._error("Error deserializing HEVC Decoder Configuration Record:", e), null;
	}
}, E_;
{
	let e = E_ ||= {};
	e[e.audAllowed = 0] = "audAllowed", e[e.beforeFirstVcl = 1] = "beforeFirstVcl", e[e.afterFirstVcl = 2] = "afterFirstVcl", e[e.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", e[e.noMoreDataAllowed = 4] = "noMoreDataAllowed";
}
var e1 = (e, t) => {
	let n = /* @__PURE__ */ new Set(), r = E_.audAllowed;
	for (let i of p_(e, t)) {
		if (r === E_.noMoreDataAllowed) {
			n.add(i.offset);
			continue;
		}
		let t = m_(e[i.offset]);
		if (r === E_.eoBitstreamAllowed && t !== 37) {
			n.add(i.offset);
			continue;
		}
		let a = !1;
		t === 35 ? r > E_.audAllowed ? a = !0 : r = E_.beforeFirstVcl : t <= 31 ? r > E_.afterFirstVcl ? a = !0 : r = E_.afterFirstVcl : t === 36 ? r === E_.afterFirstVcl ? r = E_.eoBitstreamAllowed : a = !0 : t === 37 ? r < E_.afterFirstVcl ? a = !0 : r = E_.noMoreDataAllowed : t === 32 || t === 33 || t === 34 || t === 39 || t >= 41 && t <= 44 || t >= 48 && t <= 55 ? r > E_.beforeFirstVcl ? a = !0 : r = E_.beforeFirstVcl : (t === 38 || t === 40 || t >= 45 && t <= 47 || t >= 56 && t <= 63) && r < E_.afterFirstVcl && (a = !0), a && n.add(i.offset);
	}
	if (n.size === 0) return null;
	let i = [];
	for (let r of p_(e, t)) n.has(r.offset) || i.push(e.subarray(r.offset, r.offset + r.length));
	return t.description ? r_(i, (S(t.description)[21] & 3) + 1) : n_(i);
}, t1 = {
	1: {
		colourPrimaries: 5,
		transferCharacteristics: 6,
		matrixCoefficients: 5
	},
	2: {
		colourPrimaries: 1,
		transferCharacteristics: 1,
		matrixCoefficients: 1
	},
	3: {
		colourPrimaries: 6,
		transferCharacteristics: 6,
		matrixCoefficients: 6
	},
	4: {
		colourPrimaries: 7,
		transferCharacteristics: 7,
		matrixCoefficients: 7
	},
	5: {
		colourPrimaries: 9,
		transferCharacteristics: 14,
		matrixCoefficients: 9
	},
	7: {
		colourPrimaries: 1,
		transferCharacteristics: 13,
		matrixCoefficients: 0
	}
}, n1 = (e) => {
	let t = new P(e);
	if (t.readBits(2) !== 2) return null;
	let n = t.readBits(1), r = (t.readBits(1) << 1) + n;
	if (r === 3 && t.skipBits(1), t.readBits(1) === 1 || t.readBits(1) !== 0 || (t.skipBits(2), t.readBits(24) !== 4817730)) return null;
	let i = 8;
	r >= 2 && (i = t.readBits(1) ? 12 : 10);
	let a = t.readBits(3), o = 0, s = 0;
	if (a !== 7) {
		if (s = t.readBits(1), r === 1 || r === 3) {
			let e = t.readBits(1), n = t.readBits(1);
			o = !e && !n ? 3 : e && !n ? 2 : 1, t.skipBits(1);
		} else o = 1;
	} else o = 3, s = 1, (r === 1 || r === 3) && t.skipBits(1);
	let c = t.readBits(16), l = t.readBits(16), u = (c + 1) * (l + 1), d = g(ty).level;
	for (let e of ty) if (u <= e.maxPictureSize) {
		d = e.level;
		break;
	}
	let f = t1[a], p = f?.colourPrimaries ?? 2, m = f?.transferCharacteristics ?? 2, h = f?.matrixCoefficients ?? 2;
	return {
		profile: r,
		level: d,
		bitDepth: i,
		chromaSubsampling: o,
		videoFullRangeFlag: s,
		colourPrimaries: p,
		transferCharacteristics: m,
		matrixCoefficients: h
	};
}, r1 = (e) => e.colourPrimaries !== 2 || e.transferCharacteristics !== 2 || e.matrixCoefficients !== 2, i1 = function* (e) {
	let t = new P(e), n = () => {
		let e = 0;
		for (let n = 0; n < 8; n++) {
			let r = t.readAlignedByte();
			if (e += (r & 127) * 2 ** (n * 7), !(r & 128)) break;
			if (n === 7 && r & 128) return null;
		}
		return e > 2 ** 32 - 1 ? null : e;
	};
	for (; t.getBitsLeft() >= 8;) {
		t.skipBits(1);
		let r = t.readBits(4), i = t.readBits(1), a = t.readBits(1), o;
		if (t.skipBits(1), i && t.skipBits(8), a) {
			let e = n();
			if (e === null) return;
			o = e;
		} else o = Math.floor(t.getBitsLeft() / 8);
		D(t.pos % 8 == 0), yield {
			type: r,
			data: e.subarray(t.pos / 8, t.pos / 8 + o)
		}, t.skipBits(o * 8);
	}
}, a1 = (e) => {
	for (let { type: t, data: n } of i1(e)) {
		if (t !== 1) continue;
		let e = new P(n), r = e.readBits(3);
		e.readBits(1);
		let i = e.readBits(1), a = 0, o = 0, s = 0;
		if (i) a = e.readBits(5);
		else {
			let t = e.readBits(1), n = 0;
			if (t) {
				if (e.skipBits(32), e.skipBits(32), e.readBits(1)) {
					let t = 0;
					for (; t < 32 && !e.readBits(1);) t++;
					t < 32 && e.skipBits(t);
				}
				(n = e.readBits(1)) && (s = e.readBits(5), e.skipBits(32), e.skipBits(5), e.skipBits(5));
			}
			let r = e.readBits(1), i = e.readBits(5);
			for (let t = 0; t <= i; t++) {
				e.skipBits(12);
				let i = e.readBits(5);
				if (t === 0 && (a = i), i > 7) {
					let n = e.readBits(1);
					t === 0 && (o = n);
				}
				if (n && e.readBits(1)) {
					let t = s + 1;
					e.skipBits(t), e.skipBits(t), e.skipBits(1);
				}
				r && e.readBits(1) && e.skipBits(4);
			}
		}
		let c = e.readBits(4), l = e.readBits(4), u = c + 1;
		e.skipBits(u);
		let d = l + 1;
		if (e.skipBits(d), !i && e.readBits(1) && (e.skipBits(4), e.skipBits(3)), e.skipBits(1), e.skipBits(1), e.skipBits(1), !i) {
			e.skipBits(1), e.skipBits(1), e.skipBits(1), e.skipBits(1);
			let t = e.readBits(1);
			t && (e.skipBits(1), e.skipBits(1)), (e.readBits(1) ? 2 : e.readBits(1)) > 0 && (e.readBits(1) || e.skipBits(1)), t && e.skipBits(3);
		}
		e.skipBits(1), e.skipBits(1), e.skipBits(1);
		let f = e.readBits(1), p = 8;
		r === 2 && f ? p = e.readBits(1) ? 12 : 10 : r <= 2 && (p = f ? 10 : 8);
		let m = 0;
		r !== 1 && (m = e.readBits(1));
		let h = 2, g = 2, _ = 2;
		e.readBits(1) && (h = e.readBits(8), g = e.readBits(8), _ = e.readBits(8));
		let v = 0, y = 1, b = 1, x = 0;
		return m ? v = e.readBits(1) : h === 1 && g === 13 && _ === 0 ? (v = 1, y = 0, b = 0) : (v = e.readBits(1), r === 0 ? (y = 1, b = 1) : r === 1 ? (y = 0, b = 0) : p === 12 ? (y = e.readBits(1), b = y ? e.readBits(1) : 0) : (y = 1, b = 0), y && b && (x = e.readBits(2))), {
			profile: r,
			level: a,
			tier: o,
			bitDepth: p,
			monochrome: m,
			chromaSubsamplingX: y,
			chromaSubsamplingY: b,
			chromaSamplePosition: x,
			videoFullRangeFlag: v,
			colourPrimaries: h,
			transferCharacteristics: g,
			matrixCoefficients: _
		};
	}
	return null;
}, o1 = (e) => e.colourPrimaries !== 2 || e.transferCharacteristics !== 2 || e.matrixCoefficients !== 2, s1 = (e) => {
	if (e.length < 28) return null;
	let t = C(e);
	return t.getUint32(4) !== 0x69637066 || t.getUint16(8) < 20 ? null : {
		fullRange: !1,
		colourPrimaries: t.getUint8(22),
		transferCharacteristics: t.getUint8(23),
		matrixCoefficients: t.getUint8(24)
	};
}, c1 = (e) => {
	if (e.byteLength < 19) throw Error("Invalid Opus identification header: too short.");
	let t = C(e), n = t.getUint8(9), r = t.getUint16(10, !0), i = t.getUint32(12, !0), a = t.getInt16(16, !0), o = t.getUint8(18), s = null;
	return o && (s = e.subarray(19)), {
		outputChannelCount: n,
		preSkip: r,
		inputSampleRate: i,
		outputGain: a,
		channelMappingFamily: o,
		channelMappingTable: s
	};
}, l1 = [
	480,
	960,
	1920,
	2880,
	480,
	960,
	1920,
	2880,
	480,
	960,
	1920,
	2880,
	480,
	960,
	480,
	960,
	120,
	240,
	480,
	960,
	120,
	240,
	480,
	960,
	120,
	240,
	480,
	960,
	120,
	240,
	480,
	960
], u1 = (e) => {
	let t = e[0] >> 3, n = e[0] & 3, r;
	return r = n === 0 ? 1 : n === 1 || n === 2 ? 2 : e[1] & 63, { durationInSamples: l1[t] * r };
}, d1 = (e) => {
	if (e.length < 7) throw Error("Setup header is too short.");
	if (e[0] !== 5) throw Error("Wrong packet type in Setup header.");
	if (String.fromCharCode(...e.slice(1, 7)) !== "vorbis") throw Error("Invalid packet signature in Setup header.");
	let t = e.length, n = new Uint8Array(t);
	for (let r = 0; r < t; r++) n[r] = e[t - 1 - r];
	let r = new P(n), i = 0;
	for (; r.getBitsLeft() > 97;) if (r.readBits(1) === 1) {
		i = r.pos;
		break;
	}
	if (i === 0) throw Error("Invalid Setup header: framing bit not found.");
	let a = 0, o = !1, s = 0;
	for (; r.getBitsLeft() >= 97;) {
		let e = r.pos, t = r.readBits(8), n = r.readBits(16), i = r.readBits(16);
		if (t > 63 || n !== 0 || i !== 0) {
			r.pos = e;
			break;
		}
		if (r.skipBits(1), ++a > 64) break;
		r.clone().readBits(6) + 1 === a && (o = !0, s = a);
	}
	if (!o) throw Error("Invalid Setup header: mode header not found.");
	if (s > 63) throw Error(`Unsupported mode count: ${s}.`);
	let c = s;
	r.pos = 0, r.skipBits(i);
	let l = Array(c).fill(0);
	for (let e = c - 1; e >= 0; e--) r.skipBits(40), l[e] = r.readBits(1);
	return { modeBlockflags: l };
}, f1 = (e, t, n) => {
	switch (e) {
		case "avc":
			for (let e of wg(n, t)) {
				let t = Tg(n[e.offset]);
				if (t >= xg.NON_IDR_SLICE && t <= xg.SLICE_DPC) return "delta";
				if (t === xg.IDR) return "key";
				if (t === xg.SEI && !_t()) {
					let t = Eg(n.subarray(e.offset, e.offset + e.length)), r = 1;
					do {
						let e = 0;
						for (;;) {
							let n = t[r++];
							if (n === void 0 || (e += n, n < 255)) break;
						}
						let n = 0;
						for (;;) {
							let e = t[r++];
							if (e === void 0 || (n += e, e < 255)) break;
						}
						if (e === 6) {
							let e = new P(t);
							e.pos = 8 * r;
							let n = -1;
							try {
								n = y(e);
							} catch {}
							let i = e.readBits(1);
							if (n === 0 && i === 1) return "key";
						}
						r += n;
					} while (r < t.length - 1);
				}
			}
			return "delta";
		case "hevc":
			for (let e of p_(n, t)) {
				let t = m_(n[e.offset]);
				if (t < G.BLA_W_LP) return "delta";
				if (t <= G.RSV_IRAP_VCL23) return "key";
			}
			return "delta";
		case "vp8": return n[0] & 1 ? "delta" : "key";
		case "vp9": {
			let e = new P(n);
			if (e.readBits(2) !== 2) return null;
			let t = e.readBits(1);
			return (e.readBits(1) << 1) + t === 3 && e.skipBits(1), e.readBits(1) ? null : e.readBits(1) === 0 ? "key" : "delta";
		}
		case "av1": {
			let e = !1;
			for (let { type: t, data: r } of i1(n)) if (t === 1) {
				let t = new P(r);
				t.skipBits(4), e = !!t.readBits(1);
			} else if (t === 3 || t === 6 || t === 7) {
				if (e) return "key";
				let t = new P(r);
				if (t.readBits(1)) return null;
				let n = t.readBits(2), i = t.readBits(1);
				return n === 0 && i === 1 ? "key" : "delta";
			}
			return null;
		}
		case "prores": return "key";
		default: A(e), D(!1);
	}
}, p1 = (e, t) => {
	if (e === "vp8") return t[0] >> 4 & 1;
	if (e === "vp9") {
		let e = (e) => {
			let t = new P(e);
			t.skipBits(2);
			let n = t.readBits(1), r = t.readBits(1);
			return n === 1 && r === 1 && t.skipBits(1), t.readBits(1) === 1 || (t.skipBits(1), t.readBits(1) === 1);
		}, n = t[t.length - 1];
		if ((n & 224) == 192) {
			let r = (n & 7) + 1, i = (n >> 3 & 3) + 1, a = t.length - (2 + r * i);
			if (t[a] === n) {
				let n = 0, o = 0;
				for (let s = 0; s < r; s++) {
					let r = 0;
					for (let e = 0; e < i; e++) r += t[a + 1 + s * i + e] * 2 ** (8 * e);
					e(t.subarray(o, o + r)) && n++, o += r;
				}
				return n;
			}
		}
		return +!!e(t);
	}
	return 1;
}, m1 = (e, t) => e === "truehd" ? (t.byteLength >= 8 ? C(t).getUint32(4) : null) === 0xf8726fba ? "key" : "delta" : "key", h1 = (e, t, n, r) => {
	let { sampleRate: i, numberOfChannels: a } = t;
	if (n.length === 0) return 0;
	switch (e) {
		case "aac": {
			if (t.description) {
				let e = nr(S(t.description));
				if (e.coreSampleRate === null) throw Error("Invalid AAC sampling frequency index.");
				return e.frameLength / e.coreSampleRate;
			}
			if (n.length < 7 || n[0] !== 255 || n[1] >> 4 != 15) throw Error("Invalid ADTS frame header.");
			let e = En[n[2] >> 2 & 15];
			if (e === void 0) throw Error("Invalid AAC sampling frequency index.");
			return 1024 * ((n[6] & 3) + 1) / e;
		}
		case "opus": return u1(n).durationInSamples / _y;
		case "mp3": {
			if (n.length < 4) throw Error("Invalid MP3 frame header.");
			let { header: e } = br(C(n).getUint32(0), null);
			if (!e) throw Error("Invalid MP3 frame header.");
			return e.audioSamplesInFrame / e.sampleRate;
		}
		case "vorbis": {
			D(t.description);
			let e = S(t.description), i = 1, a = [];
			for (let t = 0; t < 2; t++) {
				let t = 0;
				for (;;) {
					let n = e[i++];
					if (t += n, n < 255) break;
				}
				a.push(t);
			}
			let o = C(e).getUint32(i + 12, !0), s = e[i + 28], c = e.subarray(i + a[0] + a[1]), l = {
				codec: "vorbis",
				vorbisInfo: {
					blocksizes: [1 << (s & 15), 1 << (s >> 4)],
					modeBlockflags: d1(c).modeBlockflags
				},
				opusInfo: null
			}, { durationInSamples: u } = hs(n, l, r ? hs(r, l, null).vorbisBlockSize : null);
			return u / o;
		}
		case "flac": {
			if (n.length < 4 || (n[0] << 8 | n[1]) >> 1 != 32764) throw Error("Invalid FLAC frame header.");
			let e = sc(n[2] >> 4);
			if (e === null) throw Error("Invalid FLAC block size.");
			D(t.description);
			let r = S(t.description), i = r[18] << 12 | r[19] << 4 | r[20] >> 4, a = cc(n[2] & 15, i);
			if (a === null) throw Error("Invalid FLAC sample rate.");
			let o = rg.tempFromBytes(n);
			o.skip(4), lc(o);
			let s = uc(o, e), c = dc(o, a);
			if (!c) throw Error("Invalid FLAC sample rate.");
			return s / c;
		}
		case "ac3": {
			let e = 0, t = 0;
			for (; t < n.length;) {
				if (t + 5 > n.length || n[t] !== 11 || n[t + 1] !== 119) throw Error("Invalid AC-3 syncframe.");
				let r = n[t + 4] >> 6, i = n[t + 4] & 63;
				if (r === 3 || 3 * i >= b1.length) throw Error("Invalid AC-3 syncframe.");
				e += x1 / wr[r], t += b1[3 * i + r];
			}
			return e;
		}
		case "eac3": {
			let e = w1(n);
			if (!e) throw Error("Invalid E-AC-3 syncframes.");
			let t = n[4] >> 6, r = t === 3 ? Tr[n[4] >> 4 & 3] : wr[t];
			if (r === void 0) throw Error("Invalid E-AC-3 sample rate.");
			return 256 * e.reduce((e, t) => e + t.blockCount, 0) / r;
		}
		case "dts": {
			if (n.length >= 9 && C(n).getUint32(0) === 0x7ffe8001) {
				let e = ((n[4] & 1) << 6 | n[5] >> 2) + 1, t = r0[n[8] >> 2 & 15];
				if (t === 0) throw Error("Invalid DTS sample rate.");
				return 32 * e / t;
			}
			let e = p0(n);
			if (!e) throw Error("Invalid DTS frame.");
			return e.sampleCount / e.sampleRate;
		}
		case "truehd": {
			let e = i % 44100 == 0 ? 44100 : 48e3, t = 0, r = 0;
			for (; r < n.length;) {
				let i = r + 2 <= n.length ? 2 * ((n[r] & 15) << 8 | n[r + 1]) : 0;
				if (i < 4 || r + i > n.length) throw Error("Invalid TrueHD access unit.");
				t += 40 / e, r += i;
			}
			return t;
		}
		case "pcm-s16":
		case "pcm-s16be":
		case "pcm-s24":
		case "pcm-s24be":
		case "pcm-s32":
		case "pcm-s32be":
		case "pcm-f32":
		case "pcm-f32be":
		case "pcm-f64":
		case "pcm-f64be":
		case "pcm-u8":
		case "pcm-s8":
		case "ulaw":
		case "alaw": return Math.floor(n.length / (by(e).sampleSize * a)) / i;
		default: A(e), D(!1);
	}
}, g1;
{
	let e = g1 ||= {};
	e[e.STREAMINFO = 0] = "STREAMINFO", e[e.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", e[e.PICTURE = 6] = "PICTURE";
}
var _1 = (e, t) => {
	let n = C(e), r = 0;
	if (e.length < 4) return;
	let i = n.getUint32(r, !0);
	r += 4;
	let a = E.decode(e.subarray(r, r + i));
	if (r += i, i > 0 && (t.raw ??= {}, t.raw.vendor ??= a), r + 4 > e.length) return;
	let o = n.getUint32(r, !0);
	r += 4;
	for (let i = 0; i < o && !(r + 4 > e.length); i++) {
		let i = n.getUint32(r, !0);
		r += 4;
		let a = E.decode(e.subarray(r, r + i));
		r += i;
		let o = a.indexOf("=");
		if (o === -1) continue;
		let s = a.slice(0, o).toUpperCase(), c = a.slice(o + 1);
		switch (t.raw ??= {}, Array.isArray(t.raw[s]) ? t.raw[s].push(c) : typeof t.raw[s] == "string" ? t.raw[s] = [t.raw[s], c] : t.raw[s] ??= c, s) {
			case "TITLE":
				t.title ??= c;
				break;
			case "DESCRIPTION":
				t.description ??= c;
				break;
			case "ARTIST":
				t.artist ??= c;
				break;
			case "ALBUM":
				t.album ??= c;
				break;
			case "ALBUMARTIST":
				t.albumArtist ??= c;
				break;
			case "COMMENT":
				t.comment ??= c;
				break;
			case "LYRICS":
				t.lyrics ??= c;
				break;
			case "TRACKNUMBER":
				{
					let e = c.split("/"), n = Number.parseInt(e[0], 10), r = e[1] && Number.parseInt(e[1], 10);
					Number.isInteger(n) && n > 0 && (t.trackNumber ??= n), r && Number.isInteger(r) && r > 0 && (t.tracksTotal ??= r);
				}
				break;
			case "TRACKTOTAL":
				{
					let e = Number.parseInt(c, 10);
					Number.isInteger(e) && e > 0 && (t.tracksTotal ??= e);
				}
				break;
			case "DISCNUMBER":
				{
					let e = c.split("/"), n = Number.parseInt(e[0], 10), r = e[1] && Number.parseInt(e[1], 10);
					Number.isInteger(n) && n > 0 && (t.discNumber ??= n), r && Number.isInteger(r) && r > 0 && (t.discsTotal ??= r);
				}
				break;
			case "DISCTOTAL":
				{
					let e = Number.parseInt(c, 10);
					Number.isInteger(e) && e > 0 && (t.discsTotal ??= e);
				}
				break;
			case "DATE":
				{
					let e = yn(c);
					e && (t.date ??= e);
				}
				break;
			case "BPM":
				{
					let e = Number.parseInt(c, 10);
					Number.isInteger(e) && e > 0 && (t.beatsPerMinute ??= e);
				}
				break;
			case "GENRE":
				t.genre ??= c;
				break;
			case "METADATA_BLOCK_PICTURE": try {
				let e = Et(c), n = C(e), r = n.getUint32(0, !1), i = n.getUint32(4, !1), a = E.decode(e.subarray(8, 8 + i)), o = n.getUint32(8 + i, !1), s = E.decode(e.subarray(12 + i, 12 + i + o)), l = n.getUint32(i + o + 28), u = e.subarray(i + o + 32, i + o + 32 + l);
				t.images ??= [], t.images.push({
					data: u,
					mimeType: a,
					kind: r === 3 ? "coverFront" : r === 4 ? "coverBack" : "unknown",
					name: void 0,
					description: s || void 0
				});
			} catch {}
		}
	}
}, v1 = [
	2,
	1,
	2,
	3,
	3,
	4,
	4,
	5
], y1 = (e) => {
	if (e.length < 7 || e[0] !== 11 || e[1] !== 119) return null;
	let t = new P(e);
	t.skipBits(16), t.skipBits(16);
	let n = t.readBits(2);
	if (n === 3) return null;
	let r = t.readBits(6), i = t.readBits(5);
	if (i > 8) return null;
	let a = t.readBits(3), o = t.readBits(3);
	return o & 1 && o !== 1 && t.skipBits(2), o & 4 && t.skipBits(2), o === 2 && t.skipBits(2), {
		fscod: n,
		bsid: i,
		bsmod: a,
		acmod: o,
		lfeon: t.readBits(1),
		bitRateCode: Math.floor(r / 2)
	};
}, b1 = [
	128,
	138,
	192,
	128,
	140,
	192,
	160,
	174,
	240,
	160,
	176,
	240,
	192,
	208,
	288,
	192,
	210,
	288,
	224,
	242,
	336,
	224,
	244,
	336,
	256,
	278,
	384,
	256,
	280,
	384,
	320,
	348,
	480,
	320,
	350,
	480,
	384,
	416,
	576,
	384,
	418,
	576,
	448,
	486,
	672,
	448,
	488,
	672,
	512,
	556,
	768,
	512,
	558,
	768,
	640,
	696,
	960,
	640,
	698,
	960,
	768,
	834,
	1152,
	768,
	836,
	1152,
	896,
	974,
	1344,
	896,
	976,
	1344,
	1024,
	1114,
	1536,
	1024,
	1116,
	1536,
	1280,
	1392,
	1920,
	1280,
	1394,
	1920,
	1536,
	1670,
	2304,
	1536,
	1672,
	2304,
	1792,
	1950,
	2688,
	1792,
	1952,
	2688,
	2048,
	2228,
	3072,
	2048,
	2230,
	3072,
	2304,
	2506,
	3456,
	2304,
	2508,
	3456,
	2560,
	2786,
	3840,
	2560,
	2788,
	3840
], x1 = 1536;
new Uint8Array([
	5,
	4,
	65,
	67,
	45,
	51
]), new Uint8Array([
	5,
	4,
	69,
	65,
	67,
	51
]);
var S1 = [
	1,
	2,
	3,
	6
], C1 = (e) => {
	if (e.length < 6 || e[0] !== 11 || e[1] !== 119) return null;
	let t = new P(e);
	t.skipBits(16);
	let n = t.readBits(2);
	if (t.skipBits(3), n !== 0 && n !== 2) return null;
	let r = t.readBits(11), i = t.readBits(2), a = 0, o;
	i === 3 ? (a = t.readBits(2), o = 3) : o = t.readBits(2);
	let s = t.readBits(3), c = t.readBits(1), l = t.readBits(5);
	if (l < 11 || l > 16) return null;
	let u = S1[o], d;
	d = i < 3 ? wr[i] / 1e3 : Tr[a] / 1e3;
	let f = Math.round((r + 1) * d / (u * 16)), p = 0, m = 0, h = 2 * (r + 1);
	for (; h + 2 <= e.length && (t.seekToByte(h), t.readBits(16) === 2935 && t.readBits(2) === 1);) {
		t.skipBits(3);
		let e = t.readBits(11);
		t.skipBits(4);
		let n = t.readBits(3);
		if (t.skipBits(11), t.readBits(1) && t.skipBits(8), n === 0 && (t.skipBits(5), t.readBits(1) && t.skipBits(8)), t.readBits(1)) {
			let e = t.readBits(16);
			for (let t = 0; t < 8; t++) e & 1 << 10 - t && (m |= 1 << t);
			e & 2 && (m |= 256);
		}
		p++, h += 2 * (e + 1);
	}
	return {
		dataRate: f,
		substreams: [{
			fscod: i,
			fscod2: a,
			bsid: l,
			bsmod: 0,
			acmod: s,
			lfeon: c,
			numDepSub: p,
			chanLoc: m
		}]
	};
}, w1 = (e) => {
	let t = [], n = 0;
	for (; n < e.length;) {
		if (n + 6 > e.length || e[n] !== 11 || e[n + 1] !== 119) return null;
		let r = e[n + 2] >> 6, i = (e[n + 2] & 7) << 8 | e[n + 3], a = e[n + 4] >> 6 == 3 ? 3 : e[n + 4] >> 4 & 3, o = e[n + 5] >> 3, s = 2 * (i + 1);
		if (o <= 10 || n + s > e.length) return null;
		if (r === 1) {
			let e = g(t);
			if (!e) return null;
			e.size += s;
		} else t.push({
			offset: n,
			size: s,
			blockCount: S1[a]
		});
		n += s;
	}
	return t;
}, T1 = (e) => {
	if (e.length < 2) return null;
	let t = new P(e), n = t.readBits(13), r = t.readBits(3), i = [];
	for (let n = 0; n <= r && !(Math.ceil(t.pos / 8) + 3 > e.length); n++) {
		let e = t.readBits(2), n = t.readBits(5);
		t.skipBits(1), t.skipBits(1);
		let r = t.readBits(3), a = t.readBits(3), o = t.readBits(1);
		t.skipBits(3);
		let s = t.readBits(4), c = 0;
		s > 0 ? c = t.readBits(9) : t.skipBits(1), i.push({
			fscod: e,
			fscod2: null,
			bsid: n,
			bsmod: r,
			acmod: a,
			lfeon: o,
			numDepSub: s,
			chanLoc: c
		});
	}
	return i.length === 0 ? null : {
		dataRate: n,
		substreams: i
	};
}, E1 = (e) => {
	let t = e.substreams[0];
	return D(t), t.fscod < 3 ? wr[t.fscod] : t.fscod2 !== null && t.fscod2 < 3 ? Tr[t.fscod2] : null;
}, e0 = (e) => {
	let t = e.substreams[0];
	D(t);
	let n = v1[t.acmod] + t.lfeon;
	if (t.numDepSub > 0) {
		let e = [
			2,
			2,
			1,
			1,
			2,
			2,
			2,
			1,
			1
		];
		for (let r = 0; r < 9; r++) t.chanLoc & 1 << r && (n += e[r]);
	}
	return n;
}, t0 = 4096, n0 = 8, r0 = [
	0,
	8e3,
	16e3,
	32e3,
	0,
	0,
	11025,
	22050,
	44100,
	0,
	0,
	12e3,
	24e3,
	48e3,
	96e3,
	192e3
], i0 = [
	32e3,
	56e3,
	64e3,
	96e3,
	112e3,
	128e3,
	192e3,
	224e3,
	256e3,
	32e4,
	384e3,
	448e3,
	512e3,
	576e3,
	64e4,
	768e3,
	96e4,
	1024e3,
	1152e3,
	128e4,
	1344e3,
	1408e3,
	1411200,
	1472e3,
	1536e3,
	192e4,
	2048e3,
	3072e3,
	384e4,
	0,
	0,
	0
], a0 = [
	16,
	16,
	20,
	20,
	0,
	24,
	24,
	0
], o0 = [
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	6,
	6,
	6,
	7,
	8,
	8
], s0 = [
	1,
	2,
	2,
	2,
	2,
	3,
	18,
	19,
	6,
	7,
	518,
	323,
	83,
	519,
	582,
	535
], c0 = 8, l0 = 44646, u0 = [
	32e3,
	44100,
	48e3,
	0
], d0 = [
	8e3,
	16e3,
	32e3,
	64e3,
	128e3,
	22050,
	44100,
	88200,
	176400,
	352800,
	12e3,
	24e3,
	48e3,
	96e3,
	192e3,
	384e3
], f0 = [
	512,
	1024,
	2048,
	4096
], p0 = (e) => {
	let t = h0(e), n = C(e), r = t ? Math.ceil(t.frameSize / 4) * 4 : 0, i = null;
	for (; r + 4 <= e.length && n.getUint32(r) === 0x64582025;) {
		let t = g0(e.subarray(r));
		if (!t) break;
		i ??= t, r += t.frameSize;
	}
	if (t) return {
		frameSize: i ? r : t.frameSize,
		sampleRate: t.sampleRate,
		numberOfChannels: t.numberOfChannels,
		sampleCount: t.sampleCount,
		channelLayout: t.channelLayout,
		pcmResolution: t.pcmResolution,
		bitRate: t.bitRate,
		core: t,
		hasExtensions: i !== null
	};
	if (!i?.asset) return null;
	let { asset: a } = i;
	return {
		frameSize: r,
		sampleRate: a.sampleRate,
		numberOfChannels: a.numberOfChannels,
		sampleCount: a.sampleCount,
		channelLayout: a.channelLayout,
		pcmResolution: a.pcmResolution,
		bitRate: 0,
		core: null,
		hasExtensions: !0
	};
}, m0 = (e) => {
	let t = p0(e);
	return t?.core ? t.hasExtensions ? "dtsh" : "dtsc" : null;
}, h0 = (e) => {
	if (e.length < 18 || e[0] !== 127 || e[1] !== 254 || e[2] !== 128 || e[3] !== 1) return null;
	let t = new P(e);
	if (t.skipBits(32), t.skipBits(1), t.readBits(5) !== 31) return null;
	let n = t.readBits(1), r = t.readBits(7) + 1;
	if (r % n0 !== 0) return null;
	let i = t.readBits(14) + 1;
	if (i < 96) return null;
	let a = t.readBits(6);
	if (a >= o0.length) return null;
	let o = r0[t.readBits(4)];
	if (o === 0) return null;
	let s = i0[t.readBits(5)];
	if (t.readBits(1) !== 0) return null;
	t.skipBits(4);
	let c = t.readBits(3), l = t.readBits(1);
	t.skipBits(1);
	let u = t.readBits(2);
	if (u === 3) return null;
	t.skipBits(1), n && t.skipBits(16), t.skipBits(7);
	let d = a0[t.readBits(3)];
	if (d === 0) return null;
	let f = u !== 0;
	return {
		frameSize: i,
		sampleRate: o,
		numberOfChannels: o0[a] + +!!f,
		sampleCount: r * 32,
		channelLayout: s0[a] | (f ? c0 : 0),
		amode: a,
		lfePresent: f,
		bitRate: s,
		pcmResolution: d,
		extAudioId: l ? c : null
	};
}, g0 = (e) => {
	if (e.length < 10 || e[0] !== 100 || e[1] !== 88 || e[2] !== 32 || e[3] !== 37) return null;
	let t = new P(e);
	t.skipBits(32), t.skipBits(8);
	let n = t.readBits(2), r = t.readBits(1), i = 8 + 4 * r, a = 16 + 4 * r;
	t.skipBits(i);
	let o = t.readBits(a) + 1, s = {
		frameSize: o,
		asset: null
	};
	if (!t.readBits(1)) return s;
	let c = u0[t.readBits(2)], l = 512 * (t.readBits(3) + 1);
	t.readBits(1) && t.skipBits(36);
	let u = t.readBits(3) + 1, d = t.readBits(3) + 1, f = [];
	for (let e = 0; e < u; e++) f.push(t.readBits(n + 1));
	for (let e of f) t.skipBits(8 * ot(e));
	if (t.readBits(1)) {
		t.skipBits(2);
		let e = t.readBits(2) + 1 << 2, n = t.readBits(2) + 1;
		t.skipBits(n * e);
	}
	for (let e = 0; e < d; e++) t.skipBits(a);
	t.skipBits(9), t.skipBits(3), t.readBits(1) && t.skipBits(4), t.readBits(1) && t.skipBits(24), t.readBits(1) && t.skipBits(8 * (t.readBits(10) + 1));
	let p = t.readBits(5) + 1, m = d0[t.readBits(4)], h = t.readBits(8) + 1, g = 0;
	if (t.readBits(1) && (h > 2 && t.skipBits(1), h > 6 && t.skipBits(1), t.readBits(1))) {
		let e = t.readBits(2) + 1 << 2;
		g = t.readBits(e);
	}
	return c === 0 || t.getBitsLeft() < 0 ? s : {
		frameSize: o,
		asset: {
			sampleRate: m,
			numberOfChannels: h,
			sampleCount: Math.round(l * m / c),
			channelLayout: g,
			pcmResolution: p
		}
	};
}, _0 = (e) => {
	if (e.length < 20) return null;
	let t = C(e), n = t.getUint32(0);
	if (n === 0) return null;
	let r = new P(e);
	r.seekToByte(13);
	let i = r.readBits(2);
	r.skipBits(5);
	let a = r.readBits(1), o = r.readBits(6);
	r.skipBits(14), r.skipBits(1), r.skipBits(3);
	let s = r.readBits(16), c = null;
	return s === 0 ? o < o0.length && (c = o0[o] + a) : c = b0(s), {
		sampleRate: n,
		maxBitrate: t.getUint32(4),
		avgBitrate: t.getUint32(8),
		pcmSampleDepth: e[12],
		sampleCount: f0[i],
		channelLayout: s,
		numberOfChannels: c
	};
}, v0 = {
	0: 2,
	2: 4,
	6: 3
}, y0 = (e) => {
	let t = /* @__PURE__ */ new Uint8Array(20), n = C(t);
	n.setUint32(0, e.sampleRate), n.setUint32(4, e.bitRate), n.setUint32(8, e.bitRate), t[12] = e.pcmResolution;
	let r = 0;
	if (e.core && !e.hasExtensions) {
		let { extAudioId: t } = e.core;
		r = t === null ? 1 : v0[t] ?? 0;
	}
	let i = new P(t);
	return i.seekToByte(13), i.writeBits(2, Math.max(f0.indexOf(e.sampleCount), 0)), i.writeBits(5, r), i.writeBits(1, +!!e.core?.lfePresent), i.writeBits(6, e.core?.amode ?? 0), i.writeBits(14, e.core ? e.core.frameSize - 1 : 0), i.writeBits(1, 0), i.writeBits(3, 0), i.writeBits(16, e.channelLayout), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(5, 0), t;
}, b0 = (e) => ot(e) + ot(e & l0), x0 = /<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g, S0 = (e) => {
	let t = Math.round(1e3 * e), n = Math.floor(t / 36e5), r = Math.floor(t % 36e5 / 6e4), i = Math.floor(t % 6e4 / 1e3), a = t % 1e3;
	return n.toString().padStart(2, "0") + ":" + r.toString().padStart(2, "0") + ":" + i.toString().padStart(2, "0") + "." + a.toString().padStart(3, "0");
}, C0 = class {
	constructor(e) {
		this.sourceSampleRate = null, this.sourceNumberOfChannels = null, this.startTime = null, this.bufferStartFrame = 0, this.maxWrittenFrame = null, this.targetSampleRate = e.targetSampleRate, this.targetNumberOfChannels = e.targetNumberOfChannels, this.onSample = e.onSample, this.bufferSizeInFrames = Math.floor(this.targetSampleRate * 5), this.bufferSizeInSamples = this.bufferSizeInFrames * this.targetNumberOfChannels;
	}
	doChannelMixerSetup() {
		D(this.sourceNumberOfChannels !== null);
		let e = this.sourceNumberOfChannels, t = this.targetNumberOfChannels;
		this.channelMixer = e === 1 && t === 2 ? (t, n) => t[n * e] : e === 1 && t === 4 ? (t, n, r) => t[n * e] * +(r < 2) : e === 1 && t === 6 ? (t, n, r) => t[n * e] * +(r === 2) : e === 2 && t === 1 ? (t, n) => {
			let r = n * e;
			return .5 * (t[r] + t[r + 1]);
		} : e === 2 && t === 4 || e === 2 && t === 6 ? (t, n, r) => r < 2 ? t[n * e + r] : 0 : e === 4 && t === 1 ? (t, n) => {
			let r = n * e;
			return .25 * (t[r] + t[r + 1] + t[r + 2] + t[r + 3]);
		} : e === 4 && t === 2 ? (t, n, r) => {
			let i = n * e;
			return .5 * (t[i + r] + t[i + r + 2]);
		} : e === 4 && t === 6 ? (t, n, r) => {
			let i = n * e;
			return r < 2 ? t[i + r] : r === 2 || r === 3 ? 0 : t[i + r - 2];
		} : e === 6 && t === 1 ? (t, n) => {
			let r = n * e;
			return Math.SQRT1_2 * (t[r] + t[r + 1]) + t[r + 2] + .5 * (t[r + 4] + t[r + 5]);
		} : e === 6 && t === 2 ? (t, n, r) => {
			let i = n * e;
			return t[i + r] + Math.SQRT1_2 * (t[i + 2] + t[i + r + 4]);
		} : e === 6 && t === 4 ? (t, n, r) => {
			let i = n * e;
			return r < 2 ? t[i + r] + Math.SQRT1_2 * t[i + 2] : t[i + r + 2];
		} : (t, n, r) => r < e ? t[n * e + r] : 0;
	}
	ensureTempBufferSize(e) {
		let t = this.tempSourceBuffer.length;
		for (; t < e;) t *= 2;
		if (t !== this.tempSourceBuffer.length) {
			let e = new Float32Array(t);
			e.set(this.tempSourceBuffer), this.tempSourceBuffer = e;
		}
	}
	async add(e) {
		if (this.sourceSampleRate === null) {
			this.sourceSampleRate = e.sampleRate, this.sourceNumberOfChannels = e.numberOfChannels, this.startTime = e.timestamp;
			let t = Math.ceil(this.targetSampleRate / this.sourceSampleRate);
			this.bufferCapacityInFrames = this.bufferSizeInFrames + t, this.outputBuffer = new Float32Array(this.bufferCapacityInFrames * this.targetNumberOfChannels), this.tempSourceBuffer = new Float32Array(this.sourceSampleRate * this.sourceNumberOfChannels), this.doChannelMixerSetup();
		}
		D(this.startTime !== null);
		let t = e.numberOfFrames * e.numberOfChannels;
		this.ensureTempBufferSize(t);
		let n = e.allocationSize({
			planeIndex: 0,
			format: "f32"
		}), r = new Float32Array(this.tempSourceBuffer.buffer, 0, n / 4);
		e.copyTo(r, {
			planeIndex: 0,
			format: "f32"
		});
		let i = Math.round((e.timestamp - this.startTime) * this.sourceSampleRate), a = i + e.numberOfFrames, o = Math.floor((i - 1) * this.targetSampleRate / this.sourceSampleRate) + 1, s = Math.ceil(a * this.targetSampleRate / this.sourceSampleRate);
		for (let t = o; t < s; t++) {
			if (t < this.bufferStartFrame) continue;
			for (; t >= this.bufferStartFrame + this.bufferCapacityInFrames;) await this.finalizeCurrentBuffer(), this.bufferStartFrame += this.bufferSizeInFrames;
			let n = t - this.bufferStartFrame;
			D(n < this.bufferCapacityInFrames);
			let a = t * this.sourceSampleRate / this.targetSampleRate - i, o = Math.floor(a), s = Math.ceil(a), c = a - o;
			for (let t = 0; t < this.targetNumberOfChannels; t++) {
				let i = 0, a = 0;
				o >= 0 && o < e.numberOfFrames && (i = this.channelMixer(r, o, t)), s >= 0 && s < e.numberOfFrames && (a = this.channelMixer(r, s, t));
				let l = i + c * (a - i), u = n * this.targetNumberOfChannels + t;
				this.outputBuffer[u] += l;
			}
			this.maxWrittenFrame = this.maxWrittenFrame === null ? n : Math.max(this.maxWrittenFrame, n);
		}
	}
	async finalizeCurrentBuffer() {
		if (this.maxWrittenFrame === null) return;
		D(this.startTime !== null);
		let e = Math.min(this.maxWrittenFrame + 1, this.bufferSizeInFrames) * this.targetNumberOfChannels, t = new Float32Array(e);
		t.set(this.outputBuffer.subarray(0, e));
		let n = new up({
			format: "f32",
			sampleRate: this.targetSampleRate,
			numberOfChannels: this.targetNumberOfChannels,
			timestamp: this.startTime + this.bufferStartFrame / this.targetSampleRate,
			data: t,
			_doNotCopy: !0
		});
		await this.onSample(n), this.outputBuffer.copyWithin(0, this.bufferSizeInSamples), this.outputBuffer.fill(0, this.outputBuffer.length - this.bufferSizeInSamples), this.maxWrittenFrame = this.maxWrittenFrame >= this.bufferSizeInFrames ? this.maxWrittenFrame - this.bufferSizeInFrames : null;
	}
	async finalize() {
		for (; this.maxWrittenFrame !== null;) await this.finalizeCurrentBuffer(), this.bufferStartFrame += this.bufferSizeInFrames;
	}
}, w0 = function(e, t, n) {
	if (t != null) {
		if (typeof t != "object" && typeof t != "function") throw TypeError("Object expected.");
		var r, i;
		if (n) {
			if (!Symbol.asyncDispose) throw TypeError("Symbol.asyncDispose is not defined.");
			r = t[Symbol.asyncDispose];
		}
		if (r === void 0) {
			if (!Symbol.dispose) throw TypeError("Symbol.dispose is not defined.");
			r = t[Symbol.dispose], n && (i = r);
		}
		if (typeof r != "function") throw TypeError("Object not disposable.");
		i && (r = function() {
			try {
				i.call(this);
			} catch (e) {
				return Promise.reject(e);
			}
		}), e.stack.push({
			value: t,
			dispose: r,
			async: n
		});
	} else n && e.stack.push({ async: !0 });
	return t;
}, T0 = (function(e) {
	return function(t) {
		function n(n) {
			t.error = t.hasError ? new e(n, t.error, "An error was suppressed during disposal.") : n, t.hasError = !0;
		}
		var r, i = 0;
		function a() {
			for (; r = t.stack.pop();) try {
				if (!r.async && i === 1) return i = 0, t.stack.push(r), Promise.resolve().then(a);
				if (r.dispose) {
					var e = r.dispose.call(r.value);
					if (r.async) return i |= 2, Promise.resolve(e).then(a, function(e) {
						return n(e), a();
					});
				} else i |= 1;
			} catch (e) {
				n(e);
			}
			if (i === 1) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
			if (t.hasError) throw t.error;
		}
		return a();
	};
})(typeof SuppressedError == "function" ? SuppressedError : function(e, t, n) {
	var r = Error(n);
	return r.name = "SuppressedError", r.error = e, r.suppressed = t, r;
}), E0 = class {
	constructor() {
		this._connectedTrack = null, this._closingPromise = null, this._nominalBitrate = null;
	}
	_ensureValidAdd() {
		if (!this._connectedTrack) throw Error("Source is not connected to an output track.");
		if (this._connectedTrack.output.state === "canceled") throw Error("Output has been canceled.");
		if (this._connectedTrack.output.state === "finalizing" || this._connectedTrack.output.state === "finalized") throw Error("Output has been finalized.");
		if (this._connectedTrack.output.state === "pending") throw Error("Output has not started.");
		if (this._closingPromise) throw Error("Source is closed.");
	}
	async _start() {}
	async _flushAndClose(e) {}
	close() {
		if (this._closingPromise) return;
		let e = this._connectedTrack;
		if (!e) throw Error("Cannot call close without connecting the source to an output track.");
		if (e.output.state === "pending") throw Error("Cannot call close before output has been started.");
		this._closingPromise = (async () => {
			await this._flushAndClose(!1), e.output.state !== "finalizing" && e.output.state !== "finalized" && await e.output._muxer.onTrackClose(e);
		})(), this._closingPromise.catch(() => {});
	}
	async _flushOrWaitForOngoingClose(e) {
		return this._closingPromise ??= this._flushAndClose(e);
	}
}, ev = class extends E0 {
	constructor(e) {
		if (super(), !bv.includes(e)) throw TypeError(`Invalid video codec '${e}'. Must be one of: ${bv.join(", ")}.`);
		this._codec = e;
	}
}, tv = (e, t) => {
	if (e.metadata.hasOnlyKeyPackets && t.type !== "key") throw Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.");
}, nv = class extends ev {
	constructor(e) {
		super(e);
	}
	add(e, t) {
		if (!(e instanceof F)) throw TypeError("packet must be an EncodedPacket.");
		if (e.isMetadataOnly) throw TypeError("Metadata-only packets cannot be added.");
		if (t !== void 0 && (!t || typeof t != "object")) throw TypeError("meta, when provided, must be an object.");
		return this._ensureValidAdd(), tv(this._connectedTrack, e), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, e, t);
	}
}, rv = class {
	setError(e) {
		this.errorSet ||= (this.error = e, !0);
	}
	constructor(e, t) {
		this.source = e, this.encodingConfig = t, this.ensureEncoderPromise = null, this.encoderInitialized = !1, this.encoder = null, this.encoderConfig = null, this.encodersReclaimed = !1, this.muxer = null, this.lastMultipleOfKeyFrameInterval = null, this.emittedEncoderPackets = 0, this.chunkTimestampsAreShiftedByDuration = !1, this.codedWidth = null, this.codedHeight = null, this.outputWidth = null, this.outputHeight = null, this.addMutex = new de(), this.frameRateLastSample = null, this.frameRateLastTimestamp = null, this.frameRateLastEndTimestamp = null, this.preciseTimings = [], this.customEncoder = null, this.customEncoderCallSerializer = new dt(), this.customEncoderQueueSize = 0, this.defaultEncodeOptions = {}, this.alphaEncoder = null, this.splitter = null, this.splitterCreationFailed = !1, this.alphaFrameQueue = [], this.error = null, this.errorSet = !1, this.lastMuxerPromise = Promise.resolve(), this.closed = !1;
	}
	async add(e, t, n) {
		let r = e, i = null;
		try {
			if (this.checkForEncoderError(), i = await this.addMutex.acquire(), this.closed) return;
			let a = this.encodingConfig, o = a.sizeChangeBehavior ?? "deny", s = !1;
			if (this.codedWidth !== null && this.codedHeight !== null) {
				if ((e.codedWidth !== this.codedWidth || e.codedHeight !== this.codedHeight) && (s = !0, o === "deny")) throw Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`);
			} else this.codedWidth = e.codedWidth, this.codedHeight = e.codedHeight;
			if (a.transform?.width !== void 0 || a.transform?.height !== void 0 || a.transform?.rotate !== void 0 || a.transform?.flip !== void 0 || a.transform?.crop !== void 0 || a.transform?.alpha === "discard" || a.transform?.force === !0 || s && o !== "passThrough") {
				let n = a.transform?.width, r = a.transform?.height, i = a.transform?.fit ?? "fill";
				o !== "deny" && o !== "passThrough" && (i = o), s && o !== "passThrough" && (D(this.outputWidth), D(this.outputHeight), n = this.outputWidth, r = this.outputHeight);
				let c = await e.transform({
					width: n,
					height: r,
					roundDimensionsTo: 2,
					crop: a.transform?.crop,
					rotate: a.transform?.rotate,
					flip: a.transform?.flip,
					fit: i,
					alpha: a.transform?.alpha
				});
				(this.outputWidth === null || this.outputHeight === null) && (this.outputWidth = c.displayWidth, this.outputHeight = c.displayHeight), t && e.close(), e = c, t = !0;
			} else (this.outputWidth === null || this.outputHeight === null) && (this.outputWidth = e.codedWidth, this.outputHeight = e.codedHeight);
			let c = a.transform?.frameRate;
			if (c !== void 0) {
				let i = e.timestamp + e.duration, a = it(e.timestamp, c);
				if (this.frameRateLastSample !== null) {
					if (a <= this.frameRateLastTimestamp) {
						this.frameRateLastSample.close(), this.frameRateLastSample = e.clone(), this.frameRateLastEndTimestamp = i;
						return;
					}
					await this.padFrameRate(a, n);
				}
				if (e === r) {
					let n = e.clone();
					t && e.close(), e = n, t = !0;
				}
				e.setTimestamp(a), e.setDuration(1 / c), this.frameRateLastSample?.close(), this.frameRateLastSample = e.clone(), this.frameRateLastTimestamp = a, this.frameRateLastEndTimestamp = i;
			}
			await this.processAndEncode(e, n);
		} finally {
			i?.(), t && e.close();
		}
	}
	async processAndEncode(e, t) {
		let n = this.encodingConfig, r;
		if (n.transform?.process) {
			let t = n.transform.process(e);
			if (M(t) && (t = await t), t === null) return;
			Array.isArray(t) || (t = [t]);
			let i = [];
			try {
				for (let n of t) n instanceof _f ? i.push(n) : typeof VideoFrame < "u" && n instanceof VideoFrame ? i.push(new _f(n)) : i.push(new _f(n, {
					timestamp: e.timestamp,
					duration: e.duration
				}));
			} catch (n) {
				for (let t of i) t !== e && t.close();
				for (let n of t) (n instanceof _f && n !== e || typeof VideoFrame < "u" && n instanceof VideoFrame) && n.close();
				throw n;
			}
			r = i;
		} else r = [e];
		try {
			for (let e of r) {
				if (this.encoderInitialized || (this.ensureEncoderPromise || this.ensureEncoder(e), this.encoderInitialized || await this.ensureEncoderPromise), D(this.encoderInitialized), this.closed) break;
				this.encodersReclaimed && this.recreateWebCodecsEncoders();
				let n = this.encodingConfig.keyFrameInterval ?? 2, r = Math.floor(e.timestamp / n), i = {
					...this.defaultEncodeOptions,
					...e.encodeOptions,
					...t
				}, a = {
					...i,
					keyFrame: i.keyFrame === void 0 ? n === 0 || r !== this.lastMultipleOfKeyFrameInterval : i.keyFrame
				};
				if (this.lastMultipleOfKeyFrameInterval = r, this.encodingConfig.onEncodedSample?.(e), this.customEncoder) {
					this.customEncoderQueueSize++;
					let t = e.clone(), n = this.customEncoderCallSerializer.call(() => this.customEncoder.encode(t, a)).catch((e) => this.setError(e)).finally(() => {
						this.customEncoderQueueSize--, t.close();
					});
					this.customEncoderQueueSize >= 4 && await n;
				} else {
					D(this.encoder);
					let t = e.toVideoFrame(), n = O(this.preciseTimings, t.timestamp, (e) => e.microsecondTimestamp), r = n === -1 ? null : this.preciseTimings[n];
					if (r && r.microsecondTimestamp === t.timestamp ? (r.timestamp !== e.timestamp && (r.timestampIsValid = !1), r.duration !== e.duration && (r.durationIsValid = !1)) : (this.preciseTimings.splice(n + 1, 0, {
						microsecondTimestamp: t.timestamp,
						timestamp: e.timestamp,
						duration: e.duration,
						timestampIsValid: !0,
						durationIsValid: !0
					}), this.preciseTimings.length > 128 && this.preciseTimings.shift()), !this.alphaEncoder) try {
						this.encoder.encode(t, a);
					} finally {
						t.close();
					}
					else if (t.format && !t.format.includes("A") || this.splitterCreationFailed) {
						this.alphaFrameQueue.push(null);
						try {
							this.encoder.encode(t, a);
						} finally {
							t.close();
						}
					} else {
						this.splitter ||= new ov();
						let { colorFrame: e, alphaFrame: n } = await this.splitter.split(t);
						this.alphaFrameQueue.push(n);
						try {
							this.encoder.encode(e, a);
						} finally {
							e.close();
						}
					}
					this.encoder.encodeQueueSize >= 4 && await new Promise((e) => this.encoder.addEventListener("dequeue", e, { once: !0 }));
				}
				await this.lastMuxerPromise;
			}
		} finally {
			for (let t of r) t !== e && t.close();
		}
	}
	async padFrameRate(e, t) {
		let n = this.encodingConfig.transform.frameRate;
		D(this.frameRateLastSample);
		let r = Math.round((e - this.frameRateLastTimestamp) * n);
		for (let e = 1; e < r; e++) {
			let r = {
				stack: [],
				error: void 0,
				hasError: !1
			};
			try {
				let i = w0(r, this.frameRateLastSample.clone(), !1);
				i.setTimestamp(this.frameRateLastTimestamp + e / n), i.setDuration(1 / n), await this.processAndEncode(i, t);
			} catch (e) {
				r.error = e, r.hasError = !0;
			} finally {
				T0(r);
			}
		}
	}
	ensureEncoder(e) {
		this.ensureEncoderPromise = (async () => {
			let t = um(this.encodingConfig.quality, this.encodingConfig.bitrate);
			D(t !== void 0);
			let n = Cp({
				...this.encodingConfig,
				quality: t,
				width: e.codedWidth,
				height: e.codedHeight,
				squarePixelWidth: e.squarePixelWidth,
				squarePixelHeight: e.squarePixelHeight,
				framerate: this.source._connectedTrack?.metadata.frameRate
			}), r = null, i;
			for (let e of n) {
				let t = e.config;
				if (this.encodingConfig.onEncoderConfig?.(t), i = _m.find((e) => e.supports(this.encodingConfig.codec, t))) {
					r = e;
					break;
				}
				if (typeof VideoEncoder < "u") {
					if (t.alpha = "discard", this.encodingConfig.alpha === "keep" && (t.latencyMode = "quality"), (t.width % 2 == 1 || t.height % 2 == 1) && (this.encodingConfig.codec === "avc" || this.encodingConfig.codec === "hevc")) throw Error(`The dimensions ${t.width}x${t.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);
					try {
						if ((await VideoEncoder.isConfigSupported(t)).supported) {
							r = e;
							break;
						}
					} catch {}
				}
			}
			if (!r) {
				if (typeof VideoEncoder > "u") throw Error(xt("VideoEncoder"));
				let e = n[0].config, t = n.map(({ config: e, quantizer: t }) => t === null ? `${e.bitrate} bps` : `quantizer ${t}`);
				throw Error(`This specific encoder configuration (${e.codec}, ${t.join(" / ")}, ${e.width}x${e.height}, hardware acceleration: ${e.hardwareAcceleration ?? "no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`);
			}
			let a = r.config;
			r.quantizer === null ? this.source._nominalBitrate = a.bitrate ?? null : this.defaultEncodeOptions = im(this.encodingConfig.codec, r.quantizer), i ? (this.customEncoder = new i(), this.customEncoder.codec = this.encodingConfig.codec, this.customEncoder.config = a, this.customEncoder.onPacket = (e, t) => {
				if (!(e instanceof F)) throw TypeError("The first argument passed to onPacket must be an EncodedPacket.");
				if (t !== void 0 && (!t || typeof t != "object")) throw TypeError("The second argument passed to onPacket must be an object or undefined.");
				tv(this.source._connectedTrack, e), this.encodingConfig.onEncodedPacket?.(e, t), this.lastMuxerPromise = this.muxer.addEncodedVideoPacket(this.source._connectedTrack, e, t).catch((e) => {
					this.setError(e);
				});
			}, this.customEncoder.onError = (e) => {
				this.setError(e);
			}, await this.customEncoder.init()) : (this.encoderConfig = a, this.encodingConfig.codec === "avc" && ht() && (this.chunkTimestampsAreShiftedByDuration = await av()), this.createWebCodecsEncoders()), D(this.source._connectedTrack), this.muxer = this.source._connectedTrack.output._muxer, this.encoderInitialized = !0;
		})(), this.ensureEncoderPromise.catch((e) => this.setError(e));
	}
	createWebCodecsEncoders() {
		let e = this.encoderConfig;
		D(e);
		let t = [], n = [], r = 0, i = 0, a = (e, t) => {
			e instanceof DOMException && e.name === "QuotaExceededError" && /reclaimed/i.test(e.message) ? this.encodersReclaimed = !0 : (e.stack = t, this.setError(e));
		}, o = (/* @__PURE__ */ Error("Encoding error")).stack;
		if (this.encoder = new VideoEncoder({
			output: (e, a) => {
				try {
					if (!this.alphaEncoder) {
						this.addPacket(e, null, a);
						return;
					}
					let o = this.alphaFrameQueue.shift();
					D(o !== void 0), o ? (this.alphaEncoder.encode(o, {
						...this.defaultEncodeOptions,
						keyFrame: e.type === "key"
					}), i++, o.close(), t.push({
						chunk: e,
						meta: a
					})) : i === 0 ? this.addPacket(e, null, a) : (n.push(r + i), t.push({
						chunk: e,
						meta: a
					}));
				} catch (e) {
					this.setError(e);
				}
			},
			error: (e) => a(e, o)
		}), this.encoder.configure(e), this.encodingConfig.alpha === "keep") {
			let o = (/* @__PURE__ */ Error("Encoding error")).stack;
			this.alphaEncoder = new VideoEncoder({
				output: (e, a) => {
					try {
						i--;
						let a = t.shift();
						for (D(a !== void 0), this.addPacket(a.chunk, e, a.meta), r++; n.length > 0 && n[0] === r;) {
							n.shift();
							let e = t.shift();
							D(e !== void 0), this.addPacket(e.chunk, null, e.meta);
						}
					} catch (e) {
						this.setError(e);
					}
				},
				error: (e) => a(e, o)
			}), this.alphaEncoder.configure(e);
		}
	}
	addPacket(e, t, n) {
		let r = {};
		if (t) {
			let e = new Uint8Array(t.byteLength);
			t.copyTo(e), r.alpha = e;
		}
		let i = F.fromEncodedChunk(e, r), a = this.encoderConfig;
		if (D(a), n?.decoderConfig && (n.decoderConfig.codec = uy({
			width: a.width,
			height: a.height,
			codec: this.encodingConfig.codec,
			codecDescription: n.decoderConfig.description ? S(n.decoderConfig.description) : null,
			colorSpace: n.decoderConfig.colorSpace ?? null,
			avcType: a.codec.includes("avc1.") ? 1 : a.codec.includes("avc3.") ? 3 : null,
			avcCodecInfo: this.encodingConfig.codec === "avc" && !n.decoderConfig.description ? a_(i.data) : null,
			hevcType: a.codec.includes("hev1.") ? "hev1" : a.codec.includes("hvc1.") ? "hvc1" : null,
			hevcCodecInfo: this.encodingConfig.codec === "hevc" && !n.decoderConfig.description ? g_(i.data) : null,
			vp9CodecInfo: this.encodingConfig.codec === "vp9" ? n1(i.data) : null,
			av1CodecInfo: this.encodingConfig.codec === "av1" ? a1(i.data) : null,
			proresFormat: null
		}), this.encodingConfig.codec === "avc" && n.decoderConfig.description && ht())) {
			let e = s_(S(n.decoderConfig.description)), t = e?.sequenceParameterSets[0];
			if (t && t[0] === t[1]) {
				D(e), t = t.subarray(1);
				let r = e.pictureParameterSets[0];
				r &&= r.subarray(1);
				let i = o_({
					...e,
					sequenceParameterSets: [t],
					pictureParameterSets: r ? [r] : []
				});
				n.decoderConfig.description = i;
			}
		}
		let o = e.timestamp;
		this.chunkTimestampsAreShiftedByDuration && (o -= e.duration ?? 0, i = i.clone({ timestamp: o / 1e6 }));
		let s = O(this.preciseTimings, o, (e) => e.microsecondTimestamp), c = s === -1 ? null : this.preciseTimings[s], l = null;
		this.emittedEncoderPackets === 0 && i.type === "delta" && n?.decoderConfig && (l = f1(this.encodingConfig.codec, n.decoderConfig, i.data)), (c && c.microsecondTimestamp === o || l !== null) && (i = i.clone({
			timestamp: c?.timestampIsValid ? c.timestamp : void 0,
			duration: c?.durationIsValid ? c.duration : void 0,
			type: l ?? void 0
		})), tv(this.source._connectedTrack, i), this.encodingConfig.onEncodedPacket?.(i, n), this.lastMuxerPromise = this.muxer.addEncodedVideoPacket(this.source._connectedTrack, i, n).catch((e) => {
			this.setError(e);
		}), this.emittedEncoderPackets++;
	}
	recreateWebCodecsEncoders() {
		D(this.encoder), this.encoder.state !== "closed" && this.encoder.close(), this.alphaEncoder && this.alphaEncoder.state !== "closed" && this.alphaEncoder.close(), this.alphaFrameQueue.forEach((e) => e?.close()), this.alphaFrameQueue.length = 0, this.encodersReclaimed = !1, this.lastMultipleOfKeyFrameInterval = null, this.createWebCodecsEncoders();
	}
	async flushAndClose(e) {
		await this.ensureEncoderPromise?.catch(() => {});
		try {
			if (!e) {
				this.checkForEncoderError();
				let e = await this.addMutex.acquire();
				try {
					if (this.frameRateLastSample) {
						let e = this.encodingConfig.transform.frameRate, t = it(this.frameRateLastEndTimestamp, e);
						await this.padFrameRate(t);
					}
				} finally {
					e();
				}
			}
			this.closed = !0, e || (this.customEncoder ? this.customEncoderCallSerializer.call(() => this.customEncoder.flush()).catch((e) => this.setError(e)) : this.encoder && !this.encodersReclaimed && (await this.encoder.flush(), await this.alphaEncoder?.flush(), await fn(25)));
		} finally {
			this.closed = !0, this.frameRateLastSample?.close(), this.frameRateLastSample = null, this.customEncoder ? await this.customEncoderCallSerializer.call(() => this.customEncoder.close()).catch((e) => this.setError(e)) : this.encoder && (this.encoder.state !== "closed" && this.encoder.close(), this.alphaEncoder && this.alphaEncoder.state !== "closed" && this.alphaEncoder.close(), this.alphaFrameQueue.forEach((e) => e?.close()), this.alphaFrameQueue.length = 0, this.splitter?.close());
		}
		e || (await this.lastMuxerPromise, this.checkForEncoderError());
	}
	getQueueSize() {
		return this.customEncoder ? this.addMutex.pending + this.customEncoderQueueSize : this.addMutex.pending + (this.encoder?.encodeQueueSize ?? 0);
	}
	checkForEncoderError() {
		if (this.errorSet) throw this.error;
	}
}, iv = null, av = () => iv ??= (async () => {
	let e = null, t = new VideoEncoder({
		output: (t) => {
			e ??= t.timestamp;
		},
		error: () => {}
	});
	try {
		t.configure({
			codec: "avc1.64001f",
			width: 1280,
			height: 720
		});
		let e = new VideoFrame(/* @__PURE__ */ new Uint8Array(1382400), {
			format: "I420",
			codedWidth: 1280,
			codedHeight: 720,
			timestamp: 0,
			duration: 500
		});
		t.encode(e, { keyFrame: !0 }), e.close(), await t.flush();
	} catch {
		return iv = null, !1;
	} finally {
		t.state !== "closed" && t.close();
	}
	return e === 500;
})(), ov = class {
	constructor() {
		this.worker = null, this.pendingRequests = /* @__PURE__ */ new Map(), this.nextRequestId = 0;
	}
	split(e) {
		this.worker || (this.worker = dn("color-alpha-splitter", sv), this.worker.addEventListener("message", (e) => {
			let t = e.data, n = this.pendingRequests.get(t.id);
			n && (this.pendingRequests.delete(t.id), "error" in t ? n.reject(Error(t.error)) : n.resolve({
				colorFrame: t.colorFrame,
				alphaFrame: t.alphaFrame
			}));
		}), this.worker.addEventListener("error", (e) => {
			let t = Error(e.message || "Color/alpha splitter worker error.");
			for (let e of this.pendingRequests.values()) e.reject(t);
			this.pendingRequests.clear();
		}));
		let t = this.nextRequestId++, n = k();
		return this.pendingRequests.set(t, n), this.worker.postMessage({
			id: t,
			sourceFrame: e
		}, { transfer: [e] }), n.promise;
	}
	close() {
		this.worker?.terminate(), this.worker = null;
		let e = /* @__PURE__ */ Error("Color/alpha splitter closed.");
		for (let t of this.pendingRequests.values()) t.reject(e);
		this.pendingRequests.clear();
	}
}, sv = () => {
	let e = null, t = Promise.resolve();
	self.addEventListener("message", (e) => {
		let { id: r, sourceFrame: i } = e.data;
		t = t.then(async () => {
			try {
				let { colorFrame: e, alphaFrame: t } = await n(i);
				self.postMessage({
					id: r,
					colorFrame: e,
					alphaFrame: t
				}, { transfer: [e, t] });
			} catch (e) {
				self.postMessage({
					id: r,
					error: e.message
				});
			} finally {
				i.close();
			}
		});
	});
	let n = async (t) => {
		let n = t.format;
		if (!n) throw Error("CPU color/alpha splitting requires a known VideoFrame format.");
		let a = t.allocationSize();
		if (e && e.byteLength === a || (e = new Uint8Array(a)), await t.copyTo(e), n === "RGBA" || n === "BGRA") return r(e, n, t);
		if (n === "I420A" || n === "I420AP10" || n === "I420AP12" || n === "I422A" || n === "I422AP10" || n === "I422AP12" || n === "I444A" || n === "I444AP10" || n === "I444AP12") return i(e, n, t);
		throw Error(`CPU color/alpha splitting does not support format '${n}'.`);
	}, r = (e, t, n) => {
		let r = n.visibleRect?.width ?? n.codedWidth, i = n.visibleRect?.height ?? n.codedHeight, a = r * i, o = a + Math.ceil(r / 2) * Math.ceil(i / 2) * 2, s = new Uint8Array(o);
		for (let t = 0, n = 3; t < a; t++, n += 4) s[t] = e[n];
		s.fill(128, a);
		let c = new VideoFrame(e, {
			format: t === "RGBA" ? "RGBX" : "BGRX",
			codedWidth: r,
			codedHeight: i,
			timestamp: n.timestamp,
			duration: n.duration ?? void 0
		}), l = {
			format: "I420",
			codedWidth: r,
			codedHeight: i,
			timestamp: n.timestamp,
			duration: n.duration ?? void 0,
			colorSpace: {
				fullRange: !0,
				matrix: "bt709",
				primaries: "bt709",
				transfer: "bt709"
			},
			transfer: [s.buffer]
		};
		return {
			colorFrame: c,
			alphaFrame: new VideoFrame(s, l)
		};
	}, i = (e, t, n) => {
		let r = n.visibleRect?.width ?? n.codedWidth, i = n.visibleRect?.height ?? n.codedHeight, a = t.includes("P10"), o = t.includes("P12"), s = a || o ? 2 : 1, c, l;
		t.startsWith("I420") ? (c = Math.ceil(r / 2), l = Math.ceil(i / 2)) : (c = t.startsWith("I422") ? Math.ceil(r / 2) : r, l = i);
		let u = r * i, d = c * l, f = u * s, p = d * s, m = u * s, h = f + p * 2, g = t.replace("A", ""), _ = Math.ceil(r / 2) * Math.ceil(i / 2), v = m + _ * s * 2, y = new Uint8Array(v);
		y.set(e.subarray(h, h + m), 0);
		let b = a ? 512 : o ? 2048 : 128;
		s === 1 ? y.fill(b, m) : new Uint16Array(y.buffer, m, 2 * _).fill(b);
		let x = a ? "I420P10" : o ? "I420P12" : "I420", S = new VideoFrame(e.subarray(0, h), {
			format: g,
			codedWidth: r,
			codedHeight: i,
			timestamp: n.timestamp,
			duration: n.duration ?? void 0,
			colorSpace: n.colorSpace
		}), C = {
			format: x,
			codedWidth: r,
			codedHeight: i,
			timestamp: n.timestamp,
			duration: n.duration ?? void 0,
			colorSpace: {
				fullRange: !0,
				matrix: "bt709",
				primaries: "bt709",
				transfer: "bt709"
			},
			transfer: [y.buffer]
		};
		return {
			colorFrame: S,
			alphaFrame: new VideoFrame(y, C)
		};
	};
}, cv = class extends ev {
	constructor(e) {
		xp(e), super(e.codec), this._encoder = new rv(this, e);
	}
	add(e, t) {
		if (!(e instanceof _f)) throw TypeError("videoSample must be a VideoSample.");
		return this._ensureValidAdd(), this._encoder.add(e, !1, t);
	}
	_flushAndClose(e) {
		return this._encoder.flushAndClose(e);
	}
}, lv = class extends E0 {
	constructor(e) {
		if (super(), !Cv.includes(e)) throw TypeError(`Invalid audio codec '${e}'. Must be one of: ${Cv.join(", ")}.`);
		this._codec = e;
	}
}, uv = class extends lv {
	constructor(e) {
		super(e);
	}
	add(e, t) {
		if (!(e instanceof F)) throw TypeError("packet must be an EncodedPacket.");
		if (e.isMetadataOnly) throw TypeError("Metadata-only packets cannot be added.");
		if (t !== void 0 && (!t || typeof t != "object")) throw TypeError("meta, when provided, must be an object.");
		return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, e, t);
	}
}, dv = 2048, fv = class {
	setError(e) {
		this.errorSet ||= (this.error = e, !0);
	}
	constructor(e, t) {
		this.source = e, this.encodingConfig = t, this.ensureEncoderPromise = null, this.encoderInitialized = !1, this.encoder = null, this.muxer = null, this.lastNumberOfChannels = null, this.lastSampleRate = null, this.addMutex = new de(), this.isPcmEncoder = !1, this.outputSampleSize = null, this.writeOutputValue = null, this.pcmMeta = null, this.pcmStartTimestamp = 0, this.pcmEmittedFrames = 0, this.pcmReadBuffer = /* @__PURE__ */ new ArrayBuffer(0), this.pcmScratchView = null, this.pcmScratchFrames = 0, this.customEncoder = null, this.customEncoderCallSerializer = new dt(), this.customEncoderQueueSize = 0, this.lastEndSampleIndex = null, this.resampler = null, this.error = null, this.errorSet = !1, this.lastMuxerPromise = Promise.resolve(), this.closed = !1;
	}
	async add(e, t) {
		let n = null;
		try {
			if (this.checkForEncoderError(), n = await this.addMutex.acquire(), this.closed) return;
			if (this.lastNumberOfChannels !== null && this.lastSampleRate !== null) {
				if (e.numberOfChannels !== this.lastNumberOfChannels || e.sampleRate !== this.lastSampleRate) throw Error(`Audio parameters must remain constant. Expected ${this.lastNumberOfChannels} channels at ${this.lastSampleRate} Hz, got ${e.numberOfChannels} channels at ${e.sampleRate} Hz.`);
			} else this.lastNumberOfChannels = e.numberOfChannels, this.lastSampleRate = e.sampleRate;
			let r = this.encodingConfig;
			r.transform?.numberOfChannels !== void 0 || r.transform?.sampleRate !== void 0 ? (this.resampler ||= new C0({
				targetNumberOfChannels: r.transform.numberOfChannels ?? e.numberOfChannels,
				targetSampleRate: r.transform.sampleRate ?? e.sampleRate,
				onSample: async (e) => {
					await this.processAndEncode(e, !0);
				}
			}), await this.resampler.add(e)) : await this.processAndEncode(e, t);
		} finally {
			n?.(), t && e.close();
		}
	}
	async processAndEncode(e, t) {
		let n = this.encodingConfig;
		if (n.transform?.sampleFormat !== void 0 && gp(e.format) !== n.transform.sampleFormat) {
			let r = vp(e, n.transform.sampleFormat);
			t && e.close(), e = r, t = !0;
		}
		if (n.transform?.process) try {
			let t = n.transform.process(e);
			if (M(t) && (t = await t), t === null) return;
			Array.isArray(t) || (t = [t]);
			try {
				for (let e of t) if (!(e instanceof up)) throw TypeError("The audio process function must return an AudioSample, null, or an array of AudioSamples.");
				for (let n of t) await this.encodeSample(n, n !== e);
			} finally {
				for (let n of t) n instanceof up && n !== e && n.close();
			}
		} finally {
			t && e.close();
		}
		else await this.encodeSample(e, t);
	}
	async encodeSample(e, t) {
		try {
			if (e.numberOfFrames === 0 || (this.encoderInitialized || (this.ensureEncoderPromise || this.ensureEncoder(e), this.encoderInitialized || await this.ensureEncoderPromise), D(this.encoderInitialized), this.closed)) return;
			{
				let t = Math.round(e.timestamp * e.sampleRate), n = Math.round((e.timestamp + e.duration) * e.sampleRate);
				if (this.lastEndSampleIndex === null) this.lastEndSampleIndex = n;
				else {
					let n = t - this.lastEndSampleIndex;
					if (n >= 64) {
						let t = dp(e.format) * e.numberOfChannels, r = new Uint8Array(t * Math.min(n, e.sampleRate));
						(e.format === "u8" || e.format === "u8-planar") && r.fill(128);
						let i = n;
						for (; i > 0;) {
							let n = Math.min(i, e.sampleRate), a = new up({
								data: r.subarray(0, t * n),
								_doNotCopy: !0,
								format: e.format,
								sampleRate: e.sampleRate,
								numberOfChannels: e.numberOfChannels,
								numberOfFrames: n,
								timestamp: this.lastEndSampleIndex / e.sampleRate
							});
							await this.encodeSample(a, !0), i -= n;
						}
					}
					this.lastEndSampleIndex += e.numberOfFrames;
				}
			}
			if (this.encodingConfig.onEncodedSample?.(e), this.customEncoder) {
				this.customEncoderQueueSize++;
				let t = e.clone(), n = this.customEncoderCallSerializer.call(() => this.customEncoder.encode(t)).catch((e) => this.setError(e)).finally(() => {
					this.customEncoderQueueSize--, t.close();
				});
				this.customEncoderQueueSize >= 4 && await n, await this.lastMuxerPromise;
			} else if (this.isPcmEncoder) await this.doPcmEncoding(e, t);
			else {
				D(this.encoder), this.checkForEncoderError();
				let n = e.toAudioData();
				try {
					this.encoder.encode(n);
				} finally {
					n.close();
				}
				t && e.close(), this.encoder.encodeQueueSize >= 4 && await new Promise((e) => this.encoder.addEventListener("dequeue", e, { once: !0 })), await this.lastMuxerPromise;
			}
		} finally {
			t && e.close();
		}
	}
	async doPcmEncoding(e, t) {
		D(this.outputSampleSize), D(this.writeOutputValue);
		let { numberOfChannels: n, numberOfFrames: r, sampleRate: i, timestamp: a } = e;
		this.pcmMeta || (this.pcmMeta = { decoderConfig: {
			codec: this.encodingConfig.codec,
			numberOfChannels: n,
			sampleRate: i
		} }, this.pcmStartTimestamp = a);
		let o = e.format === "s32" || e.format === "s32-planar", s = o ? "s32" : "f32", c = o ? 1 / 0x80000000 : 1, l = e.allocationSize({
			planeIndex: 0,
			format: s
		});
		this.pcmReadBuffer.byteLength < l && (this.pcmReadBuffer = new ArrayBuffer(l));
		let u = o ? new Int32Array(this.pcmReadBuffer, 0, l / 4) : new Float32Array(this.pcmReadBuffer, 0, l / 4);
		e.copyTo(u, {
			planeIndex: 0,
			format: s
		}), t && e.close();
		let d = 0;
		for (; d < r;) {
			this.pcmScratchView ??= /* @__PURE__ */ new DataView(new ArrayBuffer(dv * n * this.outputSampleSize));
			let e = Math.min(dv - this.pcmScratchFrames, r - d), t = this.pcmScratchFrames * n, i = d * n;
			for (let r = 0; r < e * n; r++) this.writeOutputValue(this.pcmScratchView, (t + r) * this.outputSampleSize, u[i + r] * c);
			this.pcmScratchFrames += e, d += e, this.pcmScratchFrames === 2048 && await this.emitPcmScratchPacket();
		}
	}
	async emitPcmScratchPacket() {
		D(this.outputSampleSize), D(this.pcmScratchView), D(this.pcmMeta?.decoderConfig);
		let { numberOfChannels: e, sampleRate: t } = this.pcmMeta.decoderConfig, n = this.pcmScratchFrames * e * this.outputSampleSize, r = new F(new Uint8Array(this.pcmScratchView.buffer, 0, n), "key", this.pcmStartTimestamp + this.pcmEmittedFrames / t, this.pcmScratchFrames / t);
		this.pcmEmittedFrames += this.pcmScratchFrames, this.pcmScratchView = null, this.pcmScratchFrames = 0, this.encodingConfig.onEncodedPacket?.(r, this.pcmMeta), await this.muxer.addEncodedAudioPacket(this.source._connectedTrack, r, this.pcmMeta);
	}
	ensureEncoder(e) {
		this.ensureEncoderPromise = (async () => {
			let { format: t, numberOfChannels: n, sampleRate: r, timestamp: i } = e, a = um(this.encodingConfig.quality, this.encodingConfig.bitrate), o = Ep({
				numberOfChannels: n,
				sampleRate: r,
				...this.encodingConfig,
				quality: a
			});
			this.encodingConfig.onEncoderConfig?.(o), this.source._nominalBitrate = o.bitrate ?? null;
			let s = vm.find((e) => e.supports(this.encodingConfig.codec, o));
			if (s) this.customEncoder = new s(), this.customEncoder.codec = this.encodingConfig.codec, this.customEncoder.config = o, this.customEncoder.onPacket = (e, t) => {
				if (!(e instanceof F)) throw TypeError("The first argument passed to onPacket must be an EncodedPacket.");
				if (t !== void 0 && (!t || typeof t != "object")) throw TypeError("The second argument passed to onPacket must be an object or undefined.");
				this.encodingConfig.onEncodedPacket?.(e, t), this.lastMuxerPromise = this.muxer.addEncodedAudioPacket(this.source._connectedTrack, e, t).catch((e) => {
					this.setError(e);
				});
			}, this.customEncoder.onError = (e) => {
				this.setError(e);
			}, await this.customEncoder.init();
			else if (xv.includes(this.encodingConfig.codec)) this.initPcmEncoder();
			else {
				if (typeof AudioEncoder > "u") throw Error(xt("AudioEncoder"));
				let e;
				try {
					e = (await AudioEncoder.isConfigSupported(o)).supported ?? !1;
				} catch {
					e = !1;
				}
				if (!e) throw Error(`This specific encoder configuration (${o.codec}, ${o.bitrate} bps, ${o.numberOfChannels} channels, ${o.sampleRate} Hz) is not supported in this environment. Consider using another codec or changing your audio parameters.`);
				let a = 0;
				try {
					a = await mv(this.encodingConfig.codec, o.codec);
				} catch (e) {
					N._error(`Couldn't detect the encoder priming delay for ${o.codec}. The encoded audio may be slightly out of sync.`, e);
				}
				let s = a / o.sampleRate, c = 0, l = (/* @__PURE__ */ Error("Encoding error")).stack;
				this.encoder = new AudioEncoder({
					output: (e, t) => {
						try {
							t?.decoderConfig && (_v(this.encodingConfig.codec, o, t.decoderConfig), this.encodingConfig.codec === "opus" && t.decoderConfig.description && (c = c1(S(t.decoderConfig.description)).preSkip / _y));
							let n = F.fromEncodedChunk(e);
							n = n.clone({
								timestamp: nt(n.timestamp - s - c, o.sampleRate),
								duration: e.duration == null ? void 0 : nt(n.duration, o.sampleRate)
							}), ht() && (c = 0), this.encodingConfig.onEncodedPacket?.(n, t), this.lastMuxerPromise = this.muxer.addEncodedAudioPacket(this.source._connectedTrack, n, t).catch((e) => {
								this.setError(e);
							});
						} catch (e) {
							this.setError(e);
						}
					},
					error: (e) => {
						e.stack = l, this.setError(e);
					}
				}), this.encoder.configure(o), this.encodingConfig.codec === "aac" && pt() && gv(this.encoder, t, n, r, i);
			}
			D(this.source._connectedTrack), this.muxer = this.source._connectedTrack.output._muxer, this.encoderInitialized = !0;
		})(), this.ensureEncoderPromise.catch((e) => this.setError(e));
	}
	initPcmEncoder() {
		this.isPcmEncoder = !0;
		let { dataType: e, sampleSize: t, littleEndian: n } = by(this.encodingConfig.codec);
		switch (this.outputSampleSize = t, t) {
			case 1:
				e === "unsigned" ? this.writeOutputValue = (e, t, n) => e.setUint8(t, j(Math.round(n * 128) + 128, 0, 255)) : e === "signed" ? this.writeOutputValue = (e, t, n) => {
					e.setInt8(t, j(Math.round(n * 128), -128, 127));
				} : e === "ulaw" ? this.writeOutputValue = (e, t, n) => {
					let r = j(Math.round(n * 32768), -32768, 32767);
					e.setUint8(t, bm(r));
				} : e === "alaw" ? this.writeOutputValue = (e, t, n) => {
					let r = j(Math.round(n * 32768), -32768, 32767);
					e.setUint8(t, Sm(r));
				} : D(!1);
				break;
			case 2:
				e === "unsigned" ? this.writeOutputValue = (e, t, r) => e.setUint16(t, j(Math.round(r * 32768) + 32768, 0, 65535), n) : e === "signed" ? this.writeOutputValue = (e, t, r) => e.setInt16(t, j(Math.round(r * 32768), -32768, 32767), n) : D(!1);
				break;
			case 3:
				e === "unsigned" ? this.writeOutputValue = (e, t, r) => Te(e, t, j(Math.round(r * 8388608) + 8388608, 0, 0xffffff), n) : e === "signed" ? this.writeOutputValue = (e, t, r) => Ee(e, t, j(Math.round(r * 8388608), -8388608, 8388607), n) : D(!1);
				break;
			case 4:
				e === "unsigned" ? this.writeOutputValue = (e, t, r) => e.setUint32(t, j(Math.round(r * 0x80000000) + 0x80000000, 0, 0xffffffff), n) : e === "signed" ? this.writeOutputValue = (e, t, r) => e.setInt32(t, j(Math.round(r * 0x80000000), -0x80000000, 0x7fffffff), n) : e === "float" ? this.writeOutputValue = (e, t, r) => e.setFloat32(t, r, n) : D(!1);
				break;
			case 8:
				e === "float" ? this.writeOutputValue = (e, t, r) => e.setFloat64(t, r, n) : D(!1);
				break;
			default: A(t), D(!1);
		}
	}
	async flushAndClose(e) {
		await this.ensureEncoderPromise?.catch(() => {});
		try {
			if (!e) {
				this.checkForEncoderError();
				let e = await this.addMutex.acquire();
				try {
					this.resampler && await this.resampler.finalize(), this.pcmScratchFrames > 0 && await this.emitPcmScratchPacket();
				} finally {
					e();
				}
			}
			this.closed = !0, e || (this.customEncoder ? this.customEncoderCallSerializer.call(() => this.customEncoder.flush()).catch((e) => this.setError(e)) : this.encoder && await this.encoder.flush());
		} finally {
			this.closed = !0, this.resampler = null, this.customEncoder ? await this.customEncoderCallSerializer.call(() => this.customEncoder.close()).catch((e) => this.setError(e)) : this.encoder && this.encoder.state !== "closed" && this.encoder.close();
		}
		e || (await this.lastMuxerPromise, this.checkForEncoderError());
	}
	getQueueSize() {
		return this.customEncoder ? this.addMutex.pending + this.customEncoderQueueSize : this.isPcmEncoder ? this.addMutex.pending : this.addMutex.pending + (this.encoder?.encodeQueueSize ?? 0);
	}
	checkForEncoderError() {
		if (this.errorSet) throw this.error;
	}
}, pv = /* @__PURE__ */ new Map(), mv = (e, t) => {
	let n = pv.get(t);
	return n || (n = (async () => {
		let n = 48e3, r = {
			codec: t,
			numberOfChannels: 1,
			sampleRate: n,
			...Cy(e)
		}, i = "f32-planar", a = [], o = null, s = null, c = -1e400, l = 0, u = null, d = new AudioEncoder({
			output: (e, t) => {
				t?.decoderConfig && (o ??= t.decoderConfig), a.push(e);
			},
			error: (e) => {
				u ??= e;
			}
		}), f = (e) => {
			for (let t = 0; t < e.length; t++) e[t] > c && (c = e[t], s = l + t);
			l += e.length;
		};
		try {
			d.configure(r), e === "aac" && pt() && gv(d, i, 1, n, 0);
			let t = /* @__PURE__ */ new Float32Array(8192);
			t[4096] = 1;
			let a = new AudioData({
				data: t,
				format: i,
				numberOfChannels: 1,
				numberOfFrames: 8192,
				sampleRate: n,
				timestamp: 0
			});
			if (d.encode(a), a.close(), await d.flush(), u) throw u;
		} catch (e) {
			throw u ?? e;
		} finally {
			d.state !== "closed" && d.close();
		}
		D(o && a.length > 0);
		let p = o;
		_v(e, r, p);
		let m = async () => {
			if (typeof AudioDecoder > "u") throw Error(xt("AudioDecoder"));
			let e = new AudioDecoder({
				output: (e) => {
					try {
						let t = new Float32Array(e.numberOfFrames);
						e.copyTo(t, {
							planeIndex: 0,
							format: i
						}), f(t);
					} finally {
						e.close();
					}
				},
				error: (e) => {
					u ??= e;
				}
			});
			try {
				e.configure(p);
				for (let t of a) e.decode(t);
				if (await e.flush(), u) throw u;
				D(s !== null);
			} finally {
				e.state !== "closed" && e.close();
			}
		};
		try {
			await m();
		} catch (t) {
			let r = u ?? t;
			if (e !== "aac" || typeof OfflineAudioContext > "u") throw r;
			try {
				let e = hv(a, p), t = await new OfflineAudioContext(1, 1, n).decodeAudioData(e);
				s = null, c = -1e400, l = 0, f(t.getChannelData(0)), D(s !== null);
			} catch {
				throw r;
			}
		}
		D(s !== null);
		let h = Math.round(a[0].timestamp / 1e6 * n);
		return s - 4096 + h;
	})(), pv.set(t, n), n.catch(() => pv.delete(t)), n);
}, hv = (e, t) => {
	D(t.description);
	let { header: n, bitstream: r } = lr(nr(S(t.description))), i = new Uint8Array(e.reduce((e, t) => e + n.byteLength + t.byteLength, 0)), a = 0;
	for (let t of e) {
		let e = n.byteLength + t.byteLength;
		fr(r, e), i.set(n, a), t.copyTo(i.subarray(a + n.byteLength, a + e)), a += e;
	}
	return i.buffer;
}, gv = (e, t, n, r, i) => {
	let a = dp(t), o = new Uint8Array(a * 1024 * n);
	(t === "u8" || t === "u8-planar") && o.fill(128);
	let s = new AudioData({
		data: o,
		format: t,
		numberOfChannels: n,
		numberOfFrames: 1024,
		sampleRate: r,
		timestamp: Math.round(1e6 * (i - 1024 / r))
	});
	e.encode(s), s.close();
}, _v = (e, t, n) => {
	if (e === "aac") {
		if (n.description && n.description.byteLength > 0 && S(n.description)[0] === 3) {
			let { decoderSpecificInfo: e } = ui(rg.tempFromBytes(S(n.description)));
			n.description = e ?? void 0;
		}
		(!n.description || n.description.byteLength < 2 || nr(S(n.description)).objectType === 0) && (n.description = ar({
			objectType: Number(g(t.codec.split("."))),
			outputNumberOfChannels: n.numberOfChannels,
			outputSampleRate: n.sampleRate,
			programConfigElement: null
		}));
	}
}, vv = class extends lv {
	constructor(e) {
		wp(e), super(e.codec), this._encoder = new fv(this, e);
	}
	add(e) {
		if (!(e instanceof up)) throw TypeError("audioSample must be an AudioSample.");
		return this._ensureValidAdd(), this._encoder.add(e, !1);
	}
	_flushAndClose(e) {
		return this._encoder.flushAndClose(e);
	}
}, yv = class extends E0 {
	constructor(e) {
		if (super(), !wv.includes(e)) throw TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${wv.join(", ")}.`);
		this._codec = e;
	}
}, bv = [
	"avc",
	"hevc",
	"vp9",
	"av1",
	"vp8",
	"prores"
], xv = [
	"pcm-s16",
	"pcm-s16be",
	"pcm-s24",
	"pcm-s24be",
	"pcm-s32",
	"pcm-s32be",
	"pcm-f32",
	"pcm-f32be",
	"pcm-f64",
	"pcm-f64be",
	"pcm-u8",
	"pcm-s8",
	"ulaw",
	"alaw"
], Sv = [
	"aac",
	"opus",
	"mp3",
	"vorbis",
	"flac",
	"ac3",
	"eac3",
	"dts",
	"truehd"
], Cv = [...Sv, ...xv], wv = ["webvtt"], Tv = ["truehd"], Ev = [
	{
		maxMacroblocks: 99,
		maxBitrate: 64e3,
		maxDpbMbs: 396,
		level: 10
	},
	{
		maxMacroblocks: 396,
		maxBitrate: 192e3,
		maxDpbMbs: 900,
		level: 11
	},
	{
		maxMacroblocks: 396,
		maxBitrate: 384e3,
		maxDpbMbs: 2376,
		level: 12
	},
	{
		maxMacroblocks: 396,
		maxBitrate: 768e3,
		maxDpbMbs: 2376,
		level: 13
	},
	{
		maxMacroblocks: 396,
		maxBitrate: 2e6,
		maxDpbMbs: 2376,
		level: 20
	},
	{
		maxMacroblocks: 792,
		maxBitrate: 4e6,
		maxDpbMbs: 4752,
		level: 21
	},
	{
		maxMacroblocks: 1620,
		maxBitrate: 4e6,
		maxDpbMbs: 8100,
		level: 22
	},
	{
		maxMacroblocks: 1620,
		maxBitrate: 1e7,
		maxDpbMbs: 8100,
		level: 30
	},
	{
		maxMacroblocks: 3600,
		maxBitrate: 14e6,
		maxDpbMbs: 18e3,
		level: 31
	},
	{
		maxMacroblocks: 5120,
		maxBitrate: 2e7,
		maxDpbMbs: 20480,
		level: 32
	},
	{
		maxMacroblocks: 8192,
		maxBitrate: 2e7,
		maxDpbMbs: 32768,
		level: 40
	},
	{
		maxMacroblocks: 8192,
		maxBitrate: 5e7,
		maxDpbMbs: 32768,
		level: 41
	},
	{
		maxMacroblocks: 8704,
		maxBitrate: 5e7,
		maxDpbMbs: 34816,
		level: 42
	},
	{
		maxMacroblocks: 22080,
		maxBitrate: 135e6,
		maxDpbMbs: 110400,
		level: 50
	},
	{
		maxMacroblocks: 36864,
		maxBitrate: 24e7,
		maxDpbMbs: 184320,
		level: 51
	},
	{
		maxMacroblocks: 36864,
		maxBitrate: 24e7,
		maxDpbMbs: 184320,
		level: 52
	},
	{
		maxMacroblocks: 139264,
		maxBitrate: 24e7,
		maxDpbMbs: 696320,
		level: 60
	},
	{
		maxMacroblocks: 139264,
		maxBitrate: 48e7,
		maxDpbMbs: 696320,
		level: 61
	},
	{
		maxMacroblocks: 139264,
		maxBitrate: 8e8,
		maxDpbMbs: 696320,
		level: 62
	}
], ey = [
	{
		maxPictureSize: 36864,
		maxBitrate: 128e3,
		tier: "L",
		level: 30
	},
	{
		maxPictureSize: 122880,
		maxBitrate: 15e5,
		tier: "L",
		level: 60
	},
	{
		maxPictureSize: 245760,
		maxBitrate: 3e6,
		tier: "L",
		level: 63
	},
	{
		maxPictureSize: 552960,
		maxBitrate: 6e6,
		tier: "L",
		level: 90
	},
	{
		maxPictureSize: 983040,
		maxBitrate: 1e7,
		tier: "L",
		level: 93
	},
	{
		maxPictureSize: 2228224,
		maxBitrate: 12e6,
		tier: "L",
		level: 120
	},
	{
		maxPictureSize: 2228224,
		maxBitrate: 3e7,
		tier: "H",
		level: 120
	},
	{
		maxPictureSize: 2228224,
		maxBitrate: 2e7,
		tier: "L",
		level: 123
	},
	{
		maxPictureSize: 2228224,
		maxBitrate: 5e7,
		tier: "H",
		level: 123
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 25e6,
		tier: "L",
		level: 150
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 1e8,
		tier: "H",
		level: 150
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 4e7,
		tier: "L",
		level: 153
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 16e7,
		tier: "H",
		level: 153
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 6e7,
		tier: "L",
		level: 156
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 24e7,
		tier: "H",
		level: 156
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 6e7,
		tier: "L",
		level: 180
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 24e7,
		tier: "H",
		level: 180
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 12e7,
		tier: "L",
		level: 183
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 48e7,
		tier: "H",
		level: 183
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 24e7,
		tier: "L",
		level: 186
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 8e8,
		tier: "H",
		level: 186
	}
], ty = [
	{
		maxPictureSize: 36864,
		maxBitrate: 2e5,
		level: 10
	},
	{
		maxPictureSize: 73728,
		maxBitrate: 8e5,
		level: 11
	},
	{
		maxPictureSize: 122880,
		maxBitrate: 18e5,
		level: 20
	},
	{
		maxPictureSize: 245760,
		maxBitrate: 36e5,
		level: 21
	},
	{
		maxPictureSize: 552960,
		maxBitrate: 72e5,
		level: 30
	},
	{
		maxPictureSize: 983040,
		maxBitrate: 12e6,
		level: 31
	},
	{
		maxPictureSize: 2228224,
		maxBitrate: 18e6,
		level: 40
	},
	{
		maxPictureSize: 2228224,
		maxBitrate: 3e7,
		level: 41
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 6e7,
		level: 50
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 12e7,
		level: 51
	},
	{
		maxPictureSize: 8912896,
		maxBitrate: 18e7,
		level: 52
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 18e7,
		level: 60
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 24e7,
		level: 61
	},
	{
		maxPictureSize: 35651584,
		maxBitrate: 48e7,
		level: 62
	}
], ny = [
	{
		maxPictureSize: 147456,
		maxHSize: 2048,
		maxVSize: 1152,
		maxBitrate: 15e5,
		tier: "M",
		level: 0
	},
	{
		maxPictureSize: 278784,
		maxHSize: 2816,
		maxVSize: 1584,
		maxBitrate: 3e6,
		tier: "M",
		level: 1
	},
	{
		maxPictureSize: 665856,
		maxHSize: 4352,
		maxVSize: 2448,
		maxBitrate: 6e6,
		tier: "M",
		level: 4
	},
	{
		maxPictureSize: 1065024,
		maxHSize: 5504,
		maxVSize: 3096,
		maxBitrate: 1e7,
		tier: "M",
		level: 5
	},
	{
		maxPictureSize: 2359296,
		maxHSize: 6144,
		maxVSize: 3456,
		maxBitrate: 12e6,
		tier: "M",
		level: 8
	},
	{
		maxPictureSize: 2359296,
		maxHSize: 6144,
		maxVSize: 3456,
		maxBitrate: 3e7,
		tier: "H",
		level: 8
	},
	{
		maxPictureSize: 2359296,
		maxHSize: 6144,
		maxVSize: 3456,
		maxBitrate: 2e7,
		tier: "M",
		level: 9
	},
	{
		maxPictureSize: 2359296,
		maxHSize: 6144,
		maxVSize: 3456,
		maxBitrate: 5e7,
		tier: "H",
		level: 9
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 3e7,
		tier: "M",
		level: 12
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 1e8,
		tier: "H",
		level: 12
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 4e7,
		tier: "M",
		level: 13
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 16e7,
		tier: "H",
		level: 13
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 6e7,
		tier: "M",
		level: 14
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 24e7,
		tier: "H",
		level: 14
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 6e7,
		tier: "M",
		level: 15
	},
	{
		maxPictureSize: 8912896,
		maxHSize: 8192,
		maxVSize: 4352,
		maxBitrate: 24e7,
		tier: "H",
		level: 15
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 6e7,
		tier: "M",
		level: 16
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 24e7,
		tier: "H",
		level: 16
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 1e8,
		tier: "M",
		level: 17
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 48e7,
		tier: "H",
		level: 17
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 16e7,
		tier: "M",
		level: 18
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 8e8,
		tier: "H",
		level: 18
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 16e7,
		tier: "M",
		level: 19
	},
	{
		maxPictureSize: 35651584,
		maxHSize: 16384,
		maxVSize: 8704,
		maxBitrate: 8e8,
		tier: "H",
		level: 19
	}
], ry = ".01.01.01.01.00", iy = ".0.110.01.01.01.0", ay = [
	"ap4x",
	"ap4h",
	"apch",
	"apcn",
	"apcs",
	"apco"
], oy = [
	"dtsc",
	"dtsh",
	"dtsl",
	"dtse"
], sy = [
	{
		fourCc: "apco",
		bitrate: 45e6,
		alpha: !1
	},
	{
		fourCc: "apcs",
		bitrate: 102e6,
		alpha: !1
	},
	{
		fourCc: "apcn",
		bitrate: 147e6,
		alpha: !1
	},
	{
		fourCc: "apch",
		bitrate: 22e7,
		alpha: !1
	},
	{
		fourCc: "ap4h",
		bitrate: 33e7,
		alpha: !0
	},
	{
		fourCc: "ap4x",
		bitrate: 5e8,
		alpha: !0
	}
], cy = (e, t, n, r, i) => {
	if (e === "avc") {
		let e = pt(), i = e ? 66 : 100, a = Math.ceil(t / 16) * Math.ceil(n / 16), o = Ev.find((e) => a <= e.maxMacroblocks && r <= e.maxBitrate) ?? g(Ev), s = o ? o.level : 0;
		return `avc1.${i.toString(16).padStart(2, "0")}${e ? "40" : "00"}${s.toString(16).padStart(2, "0")}`;
	}
	if (e === "hevc") {
		let e = t * n, i = ey.find((t) => e <= t.maxPictureSize && r <= t.maxBitrate) ?? g(ey);
		return `hvc1.1.6.${i.tier}${i.level}.B0`;
	}
	if (e === "vp8") return "vp8";
	if (e === "vp9") {
		let e = t * n;
		return `vp09.00.${(ty.find((t) => e <= t.maxPictureSize && r <= t.maxBitrate) ?? g(ty)).level.toString().padStart(2, "0")}.08`;
	}
	if (e === "av1") {
		let e = t * n, i = ny.find((i) => e <= i.maxPictureSize && t <= i.maxHSize && n <= i.maxVSize && r <= i.maxBitrate) ?? g(ny);
		return `av01.0.${i.level.toString().padStart(2, "0")}${i.tier}.08`;
	}
	if (e === "prores") {
		let e = (t * n / 2073600) ** .95, a = sy.filter((e) => e.alpha === i), o = a[0].fourCc, s = 1e400;
		for (let { fourCc: t, bitrate: n } of a) {
			let i = Math.abs(n * e - r);
			i < s && (s = i, o = t);
		}
		return o;
	}
	throw A(e), TypeError(`Unhandled codec '${String(e)}'.`);
}, ly = (e) => {
	let t = e.split("."), n = Number(t[1]), r = t[2], i = Number(r.slice(0, -1)), a = (n << 5) + i, o = +(r.slice(-1) === "H"), s = Number(t[3]), c = s === 8 ? 0 : 1, l = +(s === 12), u = t[4] ? Number(t[4]) : 0, d = t[5] ? Number(t[5][0]) : 1, f = t[5] ? Number(t[5][1]) : 1, p = t[5] ? Number(t[5][2]) : 0;
	return [
		129,
		a,
		(o << 7) + (c << 6) + (l << 5) + (u << 4) + (d << 3) + (f << 2) + p,
		0
	];
}, uy = (e) => {
	let { codec: t, codecDescription: n, colorSpace: r, avcCodecInfo: i, hevcCodecInfo: a, vp9CodecInfo: o, av1CodecInfo: s, proresFormat: c } = e;
	if (t === "avc") {
		if (D(e.avcType !== null), i) {
			let t = new Uint8Array([
				i.avcProfileIndication,
				i.profileCompatibility,
				i.avcLevelIndication
			]);
			return `avc${e.avcType}.${pe(t)}`;
		}
		if (!n || n.byteLength < 4) throw TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
		return `avc${e.avcType}.${pe(n.subarray(1, 4))}`;
	}
	if (t === "hevc") {
		D(e.hevcType !== null);
		let t, r, i, o, s, c;
		if (a) t = a.generalProfileSpace, r = a.generalProfileIdc, i = he(a.generalProfileCompatibilityFlags), o = a.generalTierFlag, s = a.generalLevelIdc, c = [...a.generalConstraintIndicatorFlags];
		else {
			if (!n || n.byteLength < 23) throw TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
			let e = C(n), a = e.getUint8(1);
			t = a >> 6 & 3, r = a & 31, i = he(e.getUint32(2)), o = a >> 5 & 1, s = e.getUint8(12), c = [];
			for (let t = 0; t < 6; t++) c.push(e.getUint8(6 + t));
		}
		let l = `${e.hevcType}.`;
		for (l += [
			"",
			"A",
			"B",
			"C"
		][t] + r, l += ".", l += i.toString(16).toUpperCase(), l += ".", l += o === 0 ? "L" : "H", l += s; c.length > 0 && c[c.length - 1] === 0;) c.pop();
		return c.length > 0 && (l += ".", l += c.map((e) => e.toString(16).toUpperCase()).join(".")), l;
	}
	if (t === "vp8") return "vp8";
	if (t === "vp9") {
		let t = e.width * e.height, n = g(ty).level;
		for (let e of ty) if (t <= e.maxPictureSize) {
			n = e.level;
			break;
		}
		if (!o) return `vp09.00.${n.toString().padStart(2, "0")}.08`;
		let r = o.profile.toString().padStart(2, "0"), i = (o.level === 0 ? n : o.level).toString().padStart(2, "0"), a = o.bitDepth.toString().padStart(2, "0"), s = o.chromaSubsampling.toString().padStart(2, "0"), c = o.colourPrimaries.toString().padStart(2, "0"), l = o.transferCharacteristics.toString().padStart(2, "0"), u = o.matrixCoefficients.toString().padStart(2, "0"), d = o.videoFullRangeFlag.toString().padStart(2, "0"), f = `vp09.${r}.${i}.${a}.${s}`;
		return (f += `.${c}.${l}.${u}.${d}`).endsWith(ry) && (f = f.slice(0, -15)), f;
	}
	if (t === "av1") {
		if (!s) {
			let t = e.width * e.height, n = g(ny).level;
			for (let r of ny) if (t <= r.maxPictureSize && e.width <= r.maxHSize && e.height <= r.maxVSize) {
				n = r.level;
				break;
			}
			return `av01.0.${n.toString().padStart(2, "0")}M.08`;
		}
		let t = s.profile, n = s.level.toString().padStart(2, "0"), i = s.tier ? "H" : "M", a = s.bitDepth.toString().padStart(2, "0"), o = s.monochrome ? "1" : "0", c = 100 * s.chromaSubsamplingX + 10 * s.chromaSubsamplingY + 1 * (s.chromaSubsamplingX && s.chromaSubsamplingY ? s.chromaSamplePosition : 0), l, u, d, f;
		o1(s) ? (l = s.colourPrimaries, u = s.transferCharacteristics, d = s.matrixCoefficients, f = s.videoFullRangeFlag) : (l = r?.primaries ? ne[r.primaries] : 1, u = r?.transfer ? ie[r.transfer] : 1, d = r?.matrix ? oe[r.matrix] : 1, f = +!!r?.fullRange);
		let p = `av01.${t}.${n}${i}.${a}`;
		return p += `.${o}.${c.toString().padStart(3, "0")}`, p += `.${l.toString().padStart(2, "0")}`, p += `.${u.toString().padStart(2, "0")}`, p += `.${d.toString().padStart(2, "0")}`, (p += `.${f}`).endsWith(iy) && (p = p.slice(0, -17)), p;
	}
	if (t === "prores") return c ?? "apch";
	throw t !== null && A(t), TypeError(`Unhandled codec '${t}'.`);
}, dy = (e) => {
	switch (e.codec) {
		case "avc":
			{
				let t = e.avcCodecInfo?.sequenceParameterSets[0];
				if (!t && e.codecDescription && (t = s_(e.codecDescription)?.sequenceParameterSets[0]), t) {
					let e = u_(t);
					if (e) return {
						primaries: re[e.colourPrimaries],
						transfer: ae[e.transferCharacteristics],
						matrix: se[e.matrixCoefficients],
						fullRange: !!e.fullRangeFlag
					};
				}
			}
			break;
		case "hevc":
			{
				let t = e.hevcCodecInfo?.arrays.find((e) => e.nalUnitType === G.SPS_NUT)?.nalUnits[0];
				if (!t && e.codecDescription && (t = T_(e.codecDescription)?.arrays.find((e) => e.nalUnitType === G.SPS_NUT)?.nalUnits[0]), t) {
					let e = h_(t);
					if (e) return {
						primaries: re[e.colourPrimaries],
						transfer: ae[e.transferCharacteristics],
						matrix: se[e.matrixCoefficients],
						fullRange: !!e.fullRangeFlag
					};
				}
			}
			break;
		case "vp9":
			if (e.vp9CodecInfo) return {
				primaries: re[e.vp9CodecInfo.colourPrimaries],
				transfer: ae[e.vp9CodecInfo.transferCharacteristics],
				matrix: se[e.vp9CodecInfo.matrixCoefficients],
				fullRange: !!e.vp9CodecInfo.videoFullRangeFlag
			};
			break;
		case "av1":
			if (e.av1CodecInfo) return {
				primaries: re[e.av1CodecInfo.colourPrimaries],
				transfer: ae[e.av1CodecInfo.transferCharacteristics],
				matrix: se[e.av1CodecInfo.matrixCoefficients],
				fullRange: !!e.av1CodecInfo.videoFullRangeFlag
			};
			break;
		case "prores": if (e.proresCodecInfo) return {
			primaries: re[e.proresCodecInfo.colourPrimaries],
			transfer: ae[e.proresCodecInfo.transferCharacteristics],
			matrix: e.proresCodecInfo.matrixCoefficients === 0 ? void 0 : se[e.proresCodecInfo.matrixCoefficients],
			fullRange: e.proresCodecInfo.fullRange
		};
	}
	return {
		primaries: void 0,
		transfer: void 0,
		matrix: void 0,
		fullRange: void 0
	};
}, fy = (e) => {
	if (e === "aac") return "mp4a.40.2";
	if (e === "mp3") return "mp3";
	if (e === "opus") return "opus";
	if (e === "vorbis") return "vorbis";
	if (e === "flac") return "flac";
	if (e === "ac3") return "ac-3";
	if (e === "eac3") return "ec-3";
	if (e === "dts") return "dtsc";
	if (e === "truehd") return "mlpa";
	if (xv.includes(e)) return e;
	throw TypeError(`Unhandled codec '${e}'.`);
}, py = (e) => {
	let { codec: t, codecDescription: n, aacCodecInfo: r, dtsFormat: i } = e;
	if (t === "aac") {
		if (!r) throw TypeError("AAC codec info must be provided.");
		if (r.isMpeg2) return "mp4a.67";
		{
			let e;
			return e = r.objectType === null ? nr(n).objectType : r.objectType, `mp4a.40.${e}`;
		}
	}
	if (t === "mp3") return "mp3";
	if (t === "opus") return "opus";
	if (t === "vorbis") return "vorbis";
	if (t === "flac") return "flac";
	if (t === "ac3") return "ac-3";
	if (t === "eac3") return "ec-3";
	if (t === "dts") return i ?? "dtsc";
	if (t === "truehd") return "mlpa";
	if (t && xv.includes(t)) return t;
	throw TypeError(`Unhandled codec '${t}'.`);
}, my = (e) => {
	switch (e.codec) {
		case "flac": {
			let t = Et("ZkxhQ4AAACIQABAAAAYtACWtCsRC8AANRBhVFucAcYu5ASE2m1Dxv8tw");
			return e.sampleRate >= 1 << 20 || e.numberOfChannels > 8 ? !1 : (t[18] = e.sampleRate >>> 12, t[19] = e.sampleRate >>> 4, t[20] = (e.sampleRate & 15) << 4 | e.numberOfChannels - 1 << 1, t);
		}
		case "vorbis": {
			let t = Et("Ah7/AgF2b3JiaXMAAAAAAoC7AAAAAAAAgLUBAAAAAAC4AQN2b3JiaXMNAAAATGF2ZjU4Ljc2LjEwMAgAAAAMAAAAbGFuZ3VhZ2U9dW5kGQAAAGhhbmRsZXJfbmFtZT1Tb3VuZEhhbmRsZXIWAAAAdmVuZG9yX2lkPVswXVswXVswXVswXSAAAABlbmNvZGVyPUxhdmM1OC4xMzQuMTAwIGxpYnZvcmJpcxAAAABtYWpvcl9icmFuZD1pc29tEQAAAG1pbm9yX3ZlcnNpb249NTEyIgAAAGNvbXBhdGlibGVfYnJhbmRzPWlzb21pc28yYXZjMW1wNDEmAAAAREVTQ1JJUFRJT049TWFkZSB3aXRoIFJlbW90aW9uIDQuMC4yNzgBBXZvcmJpcyVCQ1YBAEAAACRzGCpGpXMWhBAaQlAZ4xxCzmvsGUJMEYIcMkxbyyVzkCGkoEKIWyiB0JBVAABAAACHQXgUhIpBCCGEJT1YkoMnPQghhIg5eBSEaUEIIYQQQgghhBBCCCGERTlokoMnQQgdhOMwOAyD5Tj4HIRFOVgQgydB6CCED0K4moOsOQghhCQ1SFCDBjnoHITCLCiKgsQwuBaEBDUojILkMMjUgwtCiJqDSTX4GoRnQXgWhGlBCCGEJEFIkIMGQcgYhEZBWJKDBjm4FITLQagahCo5CB+EIDRkFQCQAACgoiiKoigKEBqyCgDIAAAQQFEUx3EcyZEcybEcCwgNWQUAAAEACAAAoEiKpEiO5EiSJFmSJVmSJVmS5omqLMuyLMuyLMsyEBqyCgBIAABQUQxFcRQHCA1ZBQBkAAAIoDiKpViKpWiK54iOCISGrAIAgAAABAAAEDRDUzxHlETPVFXXtm3btm3btm3btm3btm1blmUZCA1ZBQBAAAAQ0mlmqQaIMAMZBkJDVgEACAAAgBGKMMSA0JBVAABAAACAGEoOogmtOd+c46BZDppKsTkdnEi1eZKbirk555xzzsnmnDHOOeecopxZDJoJrTnnnMSgWQqaCa0555wnsXnQmiqtOeeccc7pYJwRxjnnnCateZCajbU555wFrWmOmkuxOeecSLl5UptLtTnnnHPOOeecc84555zqxekcnBPOOeecqL25lpvQxTnnnE/G6d6cEM4555xzzjnnnHPOOeecIDRkFQAABABAEIaNYdwpCNLnaCBGEWIaMulB9+gwCRqDnELq0ehopJQ6CCWVcVJKJwgNWQUAAAIAQAghhRRSSCGFFFJIIYUUYoghhhhyyimnoIJKKqmooowyyyyzzDLLLLPMOuyssw47DDHEEEMrrcRSU2011lhr7jnnmoO0VlprrbVSSimllFIKQkNWAQAgAAAEQgYZZJBRSCGFFGKIKaeccgoqqIDQkFUAACAAgAAAAABP8hzRER3RER3RER3RER3R8RzPESVREiVREi3TMjXTU0VVdWXXlnVZt31b2IVd933d933d+HVhWJZlWZZlWZZlWZZlWZZlWZYgNGQVAAACAAAghBBCSCGFFFJIKcYYc8w56CSUEAgNWQUAAAIACAAAAHAUR3EcyZEcSbIkS9IkzdIsT/M0TxM9URRF0zRV0RVdUTdtUTZl0zVdUzZdVVZtV5ZtW7Z125dl2/d93/d93/d93/d93/d9XQdCQ1YBABIAADqSIymSIimS4ziOJElAaMgqAEAGAEAAAIriKI7jOJIkSZIlaZJneZaomZrpmZ4qqkBoyCoAABAAQAAAAAAAAIqmeIqpeIqoeI7oiJJomZaoqZoryqbsuq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq4LhIasAgAkAAB0JEdyJEdSJEVSJEdygNCQVQCADACAAAAcwzEkRXIsy9I0T/M0TxM90RM901NFV3SB0JBVAAAgAIAAAAAAAAAMybAUy9EcTRIl1VItVVMt1VJF1VNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVN0zRNEwgNWQkAkAEAkBBTLS3GmgmLJGLSaqugYwxS7KWxSCpntbfKMYUYtV4ah5RREHupJGOKQcwtpNApJq3WVEKFFKSYYyoVUg5SIDRkhQAQmgHgcBxAsixAsiwAAAAAAAAAkDQN0DwPsDQPAAAAAAAAACRNAyxPAzTPAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA0jRA8zxA8zwAAAAAAAAA0DwP8DwR8EQRAAAAAAAAACzPAzTRAzxRBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA0jRA8zxA8zwAAAAAAAAAsDwP8EQR0DwRAAAAAAAAACzPAzxRBDzRAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEOAAABBgIRQasiIAiBMAcEgSJAmSBM0DSJYFTYOmwTQBkmVB06BpME0AAAAAAAAAAAAAJE2DpkHTIIoASdOgadA0iCIAAAAAAAAAAAAAkqZB06BpEEWApGnQNGgaRBEAAAAAAAAAAAAAzzQhihBFmCbAM02IIkQRpgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAGHAAAAgwoQwUGrIiAIgTAHA4imUBAIDjOJYFAACO41gWAABYliWKAABgWZooAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAYcAAACDChDBQashIAiAIAcCiKZQHHsSzgOJYFJMmyAJYF0DyApgFEEQAIAAAocAAACLBBU2JxgEJDVgIAUQAABsWxLE0TRZKkaZoniiRJ0zxPFGma53meacLzPM80IYqiaJoQRVE0TZimaaoqME1VFQAAUOAAABBgg6bE4gCFhqwEAEICAByKYlma5nmeJ4qmqZokSdM8TxRF0TRNU1VJkqZ5niiKommapqqyLE3zPFEURdNUVVWFpnmeKIqiaaqq6sLzPE8URdE0VdV14XmeJ4qiaJqq6roQRVE0TdNUTVV1XSCKpmmaqqqqrgtETxRNU1Vd13WB54miaaqqq7ouEE3TVFVVdV1ZBpimaaqq68oyQFVV1XVdV5YBqqqqruu6sgxQVdd1XVmWZQCu67qyLMsCAAAOHAAAAoygk4wqi7DRhAsPQKEhKwKAKAAAwBimFFPKMCYhpBAaxiSEFEImJaXSUqogpFJSKRWEVEoqJaOUUmopVRBSKamUCkIqJZVSAADYgQMA2IGFUGjISgAgDwCAMEYpxhhzTiKkFGPOOScRUoox55yTSjHmnHPOSSkZc8w556SUzjnnnHNSSuacc845KaVzzjnnnJRSSuecc05KKSWEzkEnpZTSOeecEwAAVOAAABBgo8jmBCNBhYasBABSAQAMjmNZmuZ5omialiRpmud5niiapiZJmuZ5nieKqsnzPE8URdE0VZXneZ4oiqJpqirXFUXTNE1VVV2yLIqmaZqq6rowTdNUVdd1XZimaaqq67oubFtVVdV1ZRm2raqq6rqyDFzXdWXZloEsu67s2rIAAPAEBwCgAhtWRzgpGgssNGQlAJABAEAYg5BCCCFlEEIKIYSUUggJAAAYcAAACDChDBQashIASAUAAIyx1lprrbXWQGettdZaa62AzFprrbXWWmuttdZaa6211lJrrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmstpZRSSimllFJKKaWUUkoppZRSSgUA+lU4APg/2LA6wknRWGChISsBgHAAAMAYpRhzDEIppVQIMeacdFRai7FCiDHnJKTUWmzFc85BKCGV1mIsnnMOQikpxVZjUSmEUlJKLbZYi0qho5JSSq3VWIwxqaTWWoutxmKMSSm01FqLMRYjbE2ptdhqq7EYY2sqLbQYY4zFCF9kbC2m2moNxggjWywt1VprMMYY3VuLpbaaizE++NpSLDHWXAAAd4MDAESCjTOsJJ0VjgYXGrISAAgJACAQUooxxhhzzjnnpFKMOeaccw5CCKFUijHGnHMOQgghlIwx5pxzEEIIIYRSSsaccxBCCCGEkFLqnHMQQgghhBBKKZ1zDkIIIYQQQimlgxBCCCGEEEoopaQUQgghhBBCCKmklEIIIYRSQighlZRSCCGEEEIpJaSUUgohhFJCCKGElFJKKYUQQgillJJSSimlEkoJJYQSUikppRRKCCGUUkpKKaVUSgmhhBJKKSWllFJKIYQQSikFAAAcOAAABBhBJxlVFmGjCRcegEJDVgIAZAAAkKKUUiktRYIipRikGEtGFXNQWoqocgxSzalSziDmJJaIMYSUk1Qy5hRCDELqHHVMKQYtlRhCxhik2HJLoXMOAAAAQQCAgJAAAAMEBTMAwOAA4XMQdAIERxsAgCBEZohEw0JweFAJEBFTAUBigkIuAFRYXKRdXECXAS7o4q4DIQQhCEEsDqCABByccMMTb3jCDU7QKSp1IAAAAAAADADwAACQXAAREdHMYWRobHB0eHyAhIiMkAgAAAAAABcAfAAAJCVAREQ0cxgZGhscHR4fICEiIyQBAIAAAgAAAAAggAAEBAQAAAAAAAIAAAAEBA=="), n = C(t);
			return n.setUint8(15, e.numberOfChannels), n.setUint32(16, e.sampleRate, !0), t;
		}
	}
}, hy = (e, t) => {
	switch (e) {
		case "aac": {
			if (!t.description) return 1024 / t.sampleRate;
			let e = nr(S(t.description));
			if (e.coreSampleRate === null) throw Error("Invalid AAC sampling frequency index.");
			return (e.sbrPresent ? 3 : 1) * e.frameLength / e.coreSampleRate;
		}
		case "opus": return vy;
		case "mp3": {
			let { sampleRate: e, numberOfChannels: n } = t, r = e >= 32e3, i = r ? 1152 : 576, a = r ? 32e3 : 8e3, o = r ? 511 : 255, s = r ? n === 1 ? 17 : 32 : n === 1 ? 9 : 17, c = Math.floor(i / 8 * a / e) - 4 - s;
			return (1 + Math.ceil(o / c)) * i / e;
		}
		case "vorbis": {
			D(t.description);
			let e = S(t.description), n = 1, r = 2;
			for (; r > 0;) e[n++] < 255 && r--;
			return (1 << (e[n + 28] >> 4)) / 2 / t.sampleRate;
		}
		case "ac3":
		case "eac3": return 256 / t.sampleRate;
		case "dts": return 512 / t.sampleRate;
		case "flac":
		case "truehd":
		case "pcm-s16":
		case "pcm-s16be":
		case "pcm-s24":
		case "pcm-s24be":
		case "pcm-s32":
		case "pcm-s32be":
		case "pcm-f32":
		case "pcm-f32be":
		case "pcm-f64":
		case "pcm-f64be":
		case "pcm-u8":
		case "pcm-s8":
		case "ulaw":
		case "alaw": return 0;
		default: A(e), D(!1);
	}
}, gy = (e, t) => {
	switch (e) {
		case "aac": return 1024;
		case "opus": return .02 * t;
		case "mp3": return 576;
		case "vorbis": return 256;
		case "flac": return 1152;
		case "ac3": return 1536;
		case "eac3": return 256;
		case "dts": return 512;
		case "truehd": return 40;
		case "pcm-s16":
		case "pcm-s16be":
		case "pcm-s24":
		case "pcm-s24be":
		case "pcm-s32":
		case "pcm-s32be":
		case "pcm-f32":
		case "pcm-f32be":
		case "pcm-f64":
		case "pcm-f64be":
		case "pcm-u8":
		case "pcm-s8":
		case "ulaw":
		case "alaw": return dv;
		default: A(e), D(!1);
	}
}, _y = 48e3, vy = .4, yy = /^pcm-([usf])(\d+)(be)?$/, by = (e) => {
	if (D(xv.includes(e)), e === "ulaw") return {
		dataType: "ulaw",
		sampleSize: 1,
		littleEndian: !0,
		silentValue: 255
	};
	if (e === "alaw") return {
		dataType: "alaw",
		sampleSize: 1,
		littleEndian: !0,
		silentValue: 213
	};
	let t = yy.exec(e), n;
	D(t), n = t[1] === "u" ? "unsigned" : t[1] === "s" ? "signed" : "float";
	let r = Number(t[2]) / 8, i = t[3] !== "be";
	return {
		dataType: n,
		sampleSize: r,
		littleEndian: i,
		silentValue: e === "pcm-u8" ? 128 : 0
	};
}, xy = (e) => e.startsWith("avc1") || e.startsWith("avc3") ? "avc" : e.startsWith("hev1") || e.startsWith("hvc1") ? "hevc" : e === "vp8" ? "vp8" : e.startsWith("vp09") ? "vp9" : e.startsWith("av01") ? "av1" : ay.includes(e) ? "prores" : e === "mp3" || e === "mp4a.69" || e === "mp4a.6B" || e === "mp4a.6b" || e === "mp4a.40.34" ? "mp3" : e.startsWith("mp4a.40.") || e === "mp4a.67" ? "aac" : e === "opus" || e === "Opus" ? "opus" : e === "vorbis" ? "vorbis" : e === "flac" || e === "fLaC" ? "flac" : e === "ac-3" || e === "ac3" ? "ac3" : e === "ec-3" || e === "eac3" ? "eac3" : oy.includes(e) ? "dts" : e === "mlpa" ? "truehd" : e === "ulaw" ? "ulaw" : e === "alaw" ? "alaw" : yy.test(e) ? e : e === "webvtt" ? "webvtt" : null, Sy = (e) => e === "avc" ? { avc: { format: "avc" } } : e === "hevc" ? { hevc: { format: "hevc" } } : {}, Cy = (e) => e === "aac" ? { aac: { format: "aac" } } : e === "opus" ? { opus: { format: "opus" } } : {}, wy = [
	"avc1",
	"avc3",
	"hev1",
	"hvc1",
	"vp8",
	"vp09",
	"av01",
	...ay
], Ty = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/, Ey = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/, e2 = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/, t2 = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/, n2 = (e, t) => {
	if (!e) throw TypeError("Video chunk metadata must be provided.");
	if (typeof e != "object") throw TypeError("Video chunk metadata must be an object.");
	if (!e.decoderConfig) throw TypeError("Video chunk metadata must include a decoder configuration.");
	if (typeof e.decoderConfig != "object") throw TypeError("Video chunk metadata decoder configuration must be an object.");
	if (typeof e.decoderConfig.codec != "string") throw TypeError("Video chunk metadata decoder configuration must specify a codec string.");
	if (!wy.some((t) => e.decoderConfig.codec.startsWith(t))) throw TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
	if (!Number.isInteger(e.decoderConfig.codedWidth) || e.decoderConfig.codedWidth <= 0) throw TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
	if (!Number.isInteger(e.decoderConfig.codedHeight) || e.decoderConfig.codedHeight <= 0) throw TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
	if (e.decoderConfig.displayAspectWidth !== void 0 && (!Number.isInteger(e.decoderConfig.displayAspectWidth) || e.decoderConfig.displayAspectWidth <= 0)) throw TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
	if (e.decoderConfig.displayAspectHeight !== void 0 && (!Number.isInteger(e.decoderConfig.displayAspectHeight) || e.decoderConfig.displayAspectHeight <= 0)) throw TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
	if (e.decoderConfig.displayAspectWidth !== void 0 != (e.decoderConfig.displayAspectHeight !== void 0)) throw TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
	if (e.decoderConfig.description !== void 0 && !ue(e.decoderConfig.description)) throw TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
	if (e.decoderConfig.colorSpace !== void 0) {
		let { colorSpace: t } = e.decoderConfig;
		if (typeof t != "object") throw TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
		let n = Object.keys(ne);
		if (t.primaries != null && !n.includes(t.primaries)) throw TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${n.join(", ")}.`);
		let r = Object.keys(ie);
		if (t.transfer != null && !r.includes(t.transfer)) throw TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${r.join(", ")}.`);
		let i = Object.keys(oe);
		if (t.matrix != null && !i.includes(t.matrix)) throw TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${i.join(", ")}.`);
		if (t.fullRange != null && typeof t.fullRange != "boolean") throw TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.");
	}
	if (e.decoderConfig.codec.startsWith("avc1") || e.decoderConfig.codec.startsWith("avc3")) {
		if (!Ty.test(e.decoderConfig.codec)) throw TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.");
	} else if (e.decoderConfig.codec.startsWith("hev1") || e.decoderConfig.codec.startsWith("hvc1")) {
		if (!Ey.test(e.decoderConfig.codec)) throw TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.");
	} else if (e.decoderConfig.codec.startsWith("vp8")) {
		if (e.decoderConfig.codec !== "vp8") throw TypeError("Video chunk metadata decoder configuration codec string for VP8 must be \"vp8\".");
	} else if (e.decoderConfig.codec.startsWith("vp09")) {
		if (!e2.test(e.decoderConfig.codec)) throw TypeError("Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section \"Codecs Parameter String\" of https://www.webmproject.org/vp9/mp4/.");
	} else if (e.decoderConfig.codec.startsWith("av01")) {
		if (!t2.test(e.decoderConfig.codec)) throw TypeError("Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section \"Codecs Parameter String\" of https://aomediacodec.github.io/av1-isobmff/.");
	} else if (ay.some((t) => e.decoderConfig.codec.startsWith(t)) && !ay.some((t) => e.decoderConfig.codec === t)) throw TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ay.join(", ")}.`);
	if (t !== null && xy(e.decoderConfig.codec) !== t) throw TypeError(`Video chunk metadata decoder configuration codec string '${e.decoderConfig.codec}' does not fit to the track codec '${t}'.`);
}, r2 = [
	"mp4a",
	"mp3",
	"opus",
	"vorbis",
	"flac",
	"ulaw",
	"alaw",
	"pcm",
	"ac-3",
	"ec-3",
	"dts",
	"mlpa"
], i2 = (e, t) => {
	if (!e) throw TypeError("Audio chunk metadata must be provided.");
	if (typeof e != "object") throw TypeError("Audio chunk metadata must be an object.");
	if (!e.decoderConfig) throw TypeError("Audio chunk metadata must include a decoder configuration.");
	if (typeof e.decoderConfig != "object") throw TypeError("Audio chunk metadata decoder configuration must be an object.");
	if (typeof e.decoderConfig.codec != "string") throw TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
	if (!r2.some((t) => e.decoderConfig.codec.startsWith(t))) throw TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
	if (!Number.isInteger(e.decoderConfig.sampleRate) || e.decoderConfig.sampleRate <= 0) throw TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
	if (!Number.isInteger(e.decoderConfig.numberOfChannels) || e.decoderConfig.numberOfChannels <= 0) throw TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
	if (e.decoderConfig.description !== void 0 && !ue(e.decoderConfig.description)) throw TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
	if (e.decoderConfig.codec.startsWith("mp4a") && e.decoderConfig.codec !== "mp4a.69" && e.decoderConfig.codec !== "mp4a.6B" && e.decoderConfig.codec !== "mp4a.6b") {
		if (![
			"mp4a.40.2",
			"mp4a.40.02",
			"mp4a.40.5",
			"mp4a.40.05",
			"mp4a.40.29",
			"mp4a.40.42",
			"mp4a.67"
		].includes(e.decoderConfig.codec)) throw TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.");
	} else if (e.decoderConfig.codec.startsWith("mp3") || e.decoderConfig.codec.startsWith("mp4a")) {
		if (e.decoderConfig.codec !== "mp3" && e.decoderConfig.codec !== "mp4a.69" && e.decoderConfig.codec !== "mp4a.6B" && e.decoderConfig.codec !== "mp4a.6b") throw TypeError("Audio chunk metadata decoder configuration codec string for MP3 must be \"mp3\", \"mp4a.69\" or \"mp4a.6B\".");
	} else if (e.decoderConfig.codec.startsWith("opus")) {
		if (e.decoderConfig.codec !== "opus") throw TypeError("Audio chunk metadata decoder configuration codec string for Opus must be \"opus\".");
		if (e.decoderConfig.description && e.decoderConfig.description.byteLength < 18) throw TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.");
	} else if (e.decoderConfig.codec.startsWith("vorbis")) {
		if (e.decoderConfig.codec !== "vorbis") throw TypeError("Audio chunk metadata decoder configuration codec string for Vorbis must be \"vorbis\".");
		if (!e.decoderConfig.description) throw TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.");
	} else if (e.decoderConfig.codec.startsWith("flac")) {
		if (e.decoderConfig.codec !== "flac") throw TypeError("Audio chunk metadata decoder configuration codec string for FLAC must be \"flac\".");
		if (!e.decoderConfig.description || e.decoderConfig.description.byteLength < 42) throw TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.");
	} else if (e.decoderConfig.codec.startsWith("ac-3") || e.decoderConfig.codec.startsWith("ac3")) {
		if (e.decoderConfig.codec !== "ac-3") throw TypeError("Audio chunk metadata decoder configuration codec string for AC-3 must be \"ac-3\".");
	} else if (e.decoderConfig.codec.startsWith("ec-3") || e.decoderConfig.codec.startsWith("eac3")) {
		if (e.decoderConfig.codec !== "ec-3") throw TypeError("Audio chunk metadata decoder configuration codec string for EC-3 must be \"ec-3\".");
	} else if (e.decoderConfig.codec.startsWith("dts")) {
		if (!oy.includes(e.decoderConfig.codec)) throw TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${oy.join(", ")}.`);
	} else if (e.decoderConfig.codec.startsWith("mlpa")) {
		if (e.decoderConfig.codec !== "mlpa") throw TypeError("Audio chunk metadata decoder configuration codec string for TrueHD must be \"mlpa\".");
	} else if ((e.decoderConfig.codec.startsWith("pcm") || e.decoderConfig.codec.startsWith("ulaw") || e.decoderConfig.codec.startsWith("alaw")) && !xv.includes(e.decoderConfig.codec)) throw TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${xv.join(", ")}).`);
	if (t !== null && xy(e.decoderConfig.codec) !== t) throw TypeError(`Audio chunk metadata decoder configuration codec string '${e.decoderConfig.codec}' does not fit to the track codec '${t}'.`);
}, a2 = (e) => {
	if (!e) throw TypeError("Subtitle metadata must be provided.");
	if (typeof e != "object") throw TypeError("Subtitle metadata must be an object.");
	if (!e.config) throw TypeError("Subtitle metadata must include a config object.");
	if (typeof e.config != "object") throw TypeError("Subtitle metadata config must be an object.");
	if (typeof e.config.description != "string") throw TypeError("Subtitle metadata config description must be a string.");
}, o2 = class {
	constructor(e) {
		this.mutex = new de(), this.trackPacketOrderValidators = /* @__PURE__ */ new WeakMap(), this.output = e;
	}
	async onTrackClose(e) {}
	validateTimestamp(e, t, n) {
		let r = this.trackPacketOrderValidators.get(e);
		r || (r = new s2(), this.trackPacketOrderValidators.set(e, r));
		let i = n ? "key" : "delta";
		if (r.digest(t, i)) return;
		if (r.maxTimestamp === null) throw Error("First packet must be a key packet.");
		let a = i === "key" ? r.maxTimestamp : r.maxTimestampBeforeLastKeyPacket;
		throw Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${t}s, but largest timestamp is ${a}s.`);
	}
}, s2 = class {
	constructor() {
		this.maxTimestamp = null, this.maxTimestampBeforeLastKeyPacket = null;
	}
	check(e, t) {
		if (this.maxTimestamp === null) return t === "key";
		let n = t === "key" ? this.maxTimestamp : this.maxTimestampBeforeLastKeyPacket;
		return n === null || e >= n;
	}
	digest(e, t) {
		return this.check(e, t) ? (t === "key" && (this.maxTimestampBeforeLastKeyPacket = this.maxTimestamp), this.maxTimestamp = Math.max(this.maxTimestamp ?? -1e400, e), !0) : !1;
	}
}, c2 = class extends o2 {
	async start() {}
	async getMimeType() {
		return "application/x-black-hole";
	}
	async addEncodedVideoPacket() {}
	async addEncodedAudioPacket() {}
	async addSubtitleCue() {}
	async finalize() {}
}, l2 = class {
	constructor(e) {
		this.writer = e, this.helper = /* @__PURE__ */ new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = /* @__PURE__ */ new WeakMap();
	}
	writeU32(e) {
		this.helperView.setUint32(0, e, !1), this.writer.write(this.helper.subarray(0, 4));
	}
	writeU64(e) {
		this.helperView.setUint32(0, Math.floor(e / 2 ** 32), !1), this.helperView.setUint32(4, e, !1), this.writer.write(this.helper.subarray(0, 8));
	}
	writeAscii(e) {
		for (let t = 0; t < e.length; t++) this.helperView.setUint8(t % 8, e.charCodeAt(t)), t % 8 == 7 && this.writer.write(this.helper);
		e.length % 8 != 0 && this.writer.write(this.helper.subarray(0, e.length % 8));
	}
	writeBox(e) {
		if (this.offsets.set(e, this.writer.getPos()), e.contents && !e.children) this.writeBoxHeader(e, e.size ?? e.contents.byteLength + 8), this.writer.write(e.contents);
		else {
			let t = this.writer.getPos();
			if (this.writeBoxHeader(e, 0), e.contents && this.writer.write(e.contents), e.children) for (let t of e.children) t && this.writeBox(t);
			let n = this.writer.getPos(), r = e.size ?? n - t;
			this.writer.seek(t), this.writeBoxHeader(e, r), this.writer.seek(n);
		}
	}
	writeBoxHeader(e, t) {
		this.writeU32(e.largeSize ? 1 : t), this.writeAscii(e.type), e.largeSize && this.writeU64(t);
	}
	measureBoxHeader(e) {
		return 8 + (e.largeSize ? 8 : 0);
	}
	patchBox(e) {
		let t = this.offsets.get(e);
		D(t !== void 0);
		let n = this.writer.getPos();
		this.writer.seek(t), this.writeBox(e), this.writer.seek(n);
	}
	measureBox(e) {
		if (e.contents && !e.children) return this.measureBoxHeader(e) + e.contents.byteLength;
		{
			let t = this.measureBoxHeader(e);
			if (e.contents && (t += e.contents.byteLength), e.children) for (let n of e.children) n && (t += this.measureBox(n));
			return t;
		}
	}
}, K = /* #__PURE__ */ new Uint8Array(8), u2 = /* #__PURE__ */ new DataView(K.buffer), q = (e) => [(e % 256 + 256) % 256], J = (e) => (u2.setUint16(0, e, !1), [K[0], K[1]]), d2 = (e) => (u2.setInt16(0, e, !1), [K[0], K[1]]), f2 = (e) => (u2.setUint32(0, e, !1), [
	K[1],
	K[2],
	K[3]
]), Y = (e) => (u2.setUint32(0, e, !1), [
	K[0],
	K[1],
	K[2],
	K[3]
]), p2 = (e) => (u2.setInt32(0, e, !1), [
	K[0],
	K[1],
	K[2],
	K[3]
]), m2 = (e) => (u2.setUint32(0, Math.floor(e / 2 ** 32), !1), u2.setUint32(4, e, !1), [
	K[0],
	K[1],
	K[2],
	K[3],
	K[4],
	K[5],
	K[6],
	K[7]
]), h2 = (e) => (u2.setInt32(0, Math.floor(e / 2 ** 32), !1), u2.setUint32(4, e, !1), [
	K[0],
	K[1],
	K[2],
	K[3],
	K[4],
	K[5],
	K[6],
	K[7]
]), g2 = (e) => (u2.setInt16(0, 256 * e, !1), [K[0], K[1]]), _2 = (e) => (u2.setInt32(0, 2 ** 16 * e, !1), [
	K[0],
	K[1],
	K[2],
	K[3]
]), v2 = (e) => (u2.setInt32(0, 2 ** 30 * e, !1), [
	K[0],
	K[1],
	K[2],
	K[3]
]), y2 = (e, t) => {
	let n = [], r = e;
	do {
		let e = r & 127;
		r >>= 7, n.length > 0 && (e |= 128), n.push(e), t !== void 0 && t--;
	} while (r > 0 || t);
	return n.reverse();
}, X = (e, t = !1) => {
	let n = Array(e.length).fill(null).map((t, n) => e.charCodeAt(n));
	return t && n.push(0), n;
}, b2 = (e) => [
	_2(e[0]),
	_2(e[1]),
	v2(e[2]),
	_2(e[3]),
	_2(e[4]),
	v2(e[5]),
	_2(e[6]),
	_2(e[7]),
	v2(e[8])
], Z = (e, t, n) => ({
	type: e,
	contents: t && new Uint8Array(t.flat(10)),
	children: n
}), Q = (e, t, n, r, i) => Z(e, [
	q(t),
	f2(n),
	r ?? []
], i), x2 = (e) => e.isQuickTime ? Z("ftyp", [
	X("qt  "),
	Y(512),
	X("qt  ")
]) : e.fragmented ? e.cmaf ? Z("ftyp", [
	X("iso5"),
	Y(512),
	X("iso5"),
	X("iso6"),
	X("mp41"),
	X("cmfc"),
	X("dash")
]) : Z("ftyp", [
	X("iso5"),
	Y(512),
	X("iso5"),
	X("iso6"),
	X("mp41")
]) : Z("ftyp", [
	X("isom"),
	Y(512),
	X("isom"),
	e.holdsAvc ? X("avc1") : [],
	X("mp41")
]), S2 = () => Z("styp", [
	X("iso5"),
	Y(0),
	X("iso5"),
	X("iso6"),
	X("mp41"),
	X("cmfc"),
	X("dash")
]), C2 = (e, t) => {
	D(t < 2 ** 31);
	let n = Math.max(0, e.minWrittenTimestamp), r = Math.max(0, e.maxWrittenEndTimestamp - n);
	Number.isFinite(r) || (r = 0);
	let i = $(r, rb);
	if (i >= 2 ** 32) throw Error("CMAF segments must be shorter than 20.712612 hours.");
	return Q("sidx", 1, 0, [
		Y(1),
		Y(rb),
		m2($(n, rb)),
		m2(0),
		J(0),
		J(1),
		Y(t),
		Y(i),
		Y(0)
	]);
}, w2 = (e) => ({
	type: "mdat",
	largeSize: e
}), T2 = (e) => Z("moov", void 0, [
	E2(e.creationTime, e.trackDatas),
	...e.trackDatas.map((t) => e4(t, e.creationTime)),
	e.isFragmented ? y3(e.trackDatas) : null,
	o6(e)
]), E2 = (e, t) => {
	let n = Math.max(0, ...t.map((e) => Math.max(0, $(ob(e), rb) + $(e.startTimestampOffset ?? 0, rb)))), r = Math.max(0, ...t.map((e) => e.track.id)) + 1, i = !_(e) || !_(n), a = i ? m2 : Y;
	return Q("mvhd", +i, 0, [
		a(e),
		a(e),
		Y(rb),
		a(n),
		_2(1),
		g2(1),
		Array(10).fill(0),
		b2(s),
		Array(24).fill(0),
		Y(r)
	]);
}, e4 = (e, t) => {
	let n = ab(e), r = e.startTimestampOffset !== null && e.startTimestampOffset !== 0;
	return Z("trak", void 0, [
		t4(e, t),
		r ? n4(e) : null,
		r4(e, t),
		n.name === void 0 ? null : Z("udta", void 0, [Z("name", [...te.encode(n.name)])])
	]);
}, t4 = (e, t) => {
	let n = Math.max(0, $(ob(e), rb) + $(e.startTimestampOffset ?? 0, rb)), r = !_(t) || !_(n), i = r ? m2 : Y, a;
	if (e.type === "video" && e.track.metadata.transformationMatrix) a = e.track.metadata.transformationMatrix;
	else if (e.type === "video") {
		let { rotation: t, flip: n } = e.track.metadata;
		a = c(m(d(t ?? 0), p(n ? -1 : 1, 1)), e.info.width, e.info.height);
	} else a = s;
	let o = 2;
	e.track.metadata.disposition?.default !== !1 && (o |= 1);
	let l = e.type === "video" ? 0 : e.type === "audio" ? 1 : e.type === "subtitle" ? 2 : A(e);
	return Q("tkhd", +r, o, [
		i(t),
		i(t),
		Y(e.track.id),
		Y(0),
		i(n),
		Array(8).fill(0),
		J(0),
		J(l),
		g2(+(e.type === "audio")),
		J(0),
		b2(a),
		_2(e.type === "video" ? e.info.width : 0),
		_2(e.type === "video" ? e.info.height : 0)
	]);
}, n4 = (e) => {
	let t = e.startTimestampOffset;
	if (D(t !== null), t > 0) {
		let n = $(t, rb), r = $(ob(e), rb), i = !_(n) || !_(r), a = i ? m2 : Y, o = i ? h2 : p2;
		return Z("edts", void 0, [Q("elst", +!!i, 0, [
			Y(2),
			a(n),
			o(-1),
			_2(1),
			a(r),
			o(0),
			_2(1)
		])]);
	}
	{
		let n = $(-t, e.timescale), r = Math.max(0, $(ob(e), rb) + $(t, rb)), i = !v(n) || !_(r), a = i ? m2 : Y, o = i ? h2 : p2;
		return Z("edts", void 0, [Q("elst", +!!i, 0, [
			Y(1),
			a(r),
			o(n),
			_2(1)
		])]);
	}
}, r4 = (e, t) => Z("mdia", void 0, [
	i4(e, t),
	s4(!0, a4[e.type], o4[e.type], void 0, e.muxer.isQuickTime),
	c4(e)
]), i4 = (e, t) => {
	let n = $(ob(e), e.timescale), r = !_(t) || !_(n), i = r ? m2 : Y;
	return Q("mdhd", +r, 0, [
		i(t),
		i(t),
		Y(e.timescale),
		i(n),
		J(x6(e.track.metadata.languageCode ?? "und")),
		J(0)
	]);
}, a4 = {
	video: "vide",
	audio: "soun",
	subtitle: "text"
}, o4 = {
	video: "MediabunnyVideoHandler",
	audio: "MediabunnySoundHandler",
	subtitle: "MediabunnyTextHandler"
}, s4 = (e, t, n, r = "\0\0\0\0", i = !1) => Q("hdlr", 0, 0, [
	e ? X("mhlr") : Y(0),
	X(t),
	X(r),
	Y(0),
	Y(0),
	i ? [q(n.length), X(n)] : X(n, !0)
]), c4 = (e) => Z("minf", void 0, [
	l4[e.type](),
	u4(),
	p4(e)
]), l4 = {
	video: () => Q("vmhd", 0, 1, [
		J(0),
		J(0),
		J(0),
		J(0)
	]),
	audio: () => Q("smhd", 0, 0, [J(0), J(0)]),
	subtitle: () => Q("nmhd", 0, 0)
}, u4 = () => Z("dinf", void 0, [d4()]), d4 = () => Q("dref", 0, 0, [Y(1)], [f4()]), f4 = () => Q("url ", 0, 1), p4 = (e) => {
	let t = e.compositionTimeOffsetTable.length > 1 || e.compositionTimeOffsetTable.some((e) => e.sampleCompositionTimeOffset !== 0);
	return Z("stbl", void 0, [
		m4(e),
		d3(e),
		t ? g3(e) : null,
		t ? _3(e) : null,
		p3(e),
		m3(e),
		h3(e),
		f3(e),
		...v3(e.samples, !1)
	]);
}, m4 = (e) => {
	let t;
	if (e.type === "video") t = h4(h6(e.track.source._codec, e.info.decoderConfig.codec), e);
	else if (e.type === "audio") {
		let n = _6(e.track.source._codec, e.info.decoderConfig.codec, e.muxer.isQuickTime);
		D(n), t = C4(n, e);
	} else e.type === "subtitle" && (t = l3(y6[e.track.source._codec], e));
	return D(t), Q("stsd", 0, 0, [Y(1)], [t]);
}, h4 = (e, t) => Z(e, [
	[
		,
		,
		,
		,
		,
		,
	].fill(0),
	J(1),
	J(0),
	J(0),
	Array(12).fill(0),
	J(t.info.width),
	J(t.info.height),
	Y(4718592),
	Y(4718592),
	Y(0),
	J(1),
	q(Er.length),
	X(Er),
	Array(31 - Er.length).fill(0),
	J(t.info.hasAlphaChannel ? 32 : 24),
	d2(65535)
], [
	g6[t.track.source._codec]?.(t) ?? null,
	_4(t),
	((e) => !e || e.primaries == null && e.transfer == null && e.matrix == null && e.fullRange == null)(t.info.decoderConfig.colorSpace) ? null : v4(t),
	g4(t)
]), g4 = (e) => e.avgBitrate === 0 && e.maxBitrate === 0 ? null : Z("btrt", [
	Y(0),
	Y(e.maxBitrate),
	Y(e.avgBitrate)
]), _4 = (e) => e.info.pixelAspectRatio.num === e.info.pixelAspectRatio.den ? null : Z("pasp", [Y(e.info.pixelAspectRatio.num), Y(e.info.pixelAspectRatio.den)]), v4 = (e) => {
	let t = e.info.decoderConfig.colorSpace;
	return Z("colr", [
		X(e.muxer.isQuickTime ? "nclc" : "nclx"),
		J(t?.primaries == null ? 2 : ne[t.primaries]),
		J(t?.transfer == null ? 2 : ie[t.transfer]),
		J(t?.matrix == null ? 2 : oe[t.matrix]),
		e.muxer.isQuickTime ? [] : q(!!t?.fullRange << 7)
	]);
}, y4 = (e) => e.info.decoderConfig && Z("avcC", [...S(e.info.decoderConfig.description)]), b4 = (e) => e.info.decoderConfig && Z("hvcC", [...S(e.info.decoderConfig.description)]), x4 = (e) => {
	if (!e.info.decoderConfig) return null;
	let t = e.info.decoderConfig, n = t.codec.split("."), r = Number(n[1]), i = Number(n[2]), a = n[3] ? Number(n[3]) : 8, o = n[4] ? Number(n[4]) : 1, s = n[8] ? Number(n[8]) : Number(t.colorSpace?.fullRange ?? 0), c = (a << 4) + (o << 1) + s, l = n[5] ? Number(n[5]) : t.colorSpace?.primaries ? ne[t.colorSpace.primaries] : 1, u = n[6] ? Number(n[6]) : t.colorSpace?.transfer ? ie[t.colorSpace.transfer] : 1, d = n[7] ? Number(n[7]) : t.colorSpace?.matrix ? oe[t.colorSpace.matrix] : 1;
	return Q("vpcC", 1, 0, [
		q(r),
		q(i),
		q(c),
		q(l),
		q(u),
		q(d),
		J(0)
	]);
}, S4 = (e) => Z("av1C", ly(e.info.decoderConfig.codec)), C4 = (e, t) => {
	let n = 0, r, i = 16, a = t.info.sampleRate, o = v6(t.track.source._codec, t.muxer.isQuickTime)?.(t) ?? null, s = xv.includes(t.track.source._codec);
	if (s) {
		let { sampleSize: e } = by(t.track.source._codec);
		i = 8 * e;
	} else if (t.track.source._codec === "flac") {
		let e = t.info.decoderConfig?.description;
		D(e);
		let n = new P(S(e));
		for (n.skipBits(167), i = n.readBits(5) + 1; a >= 2 ** 16;) a = Math.floor(a / 2);
	}
	if (t.muxer.isQuickTime && t.track.source._codec !== "truehd" && (n = t.info.sampleRate < 2 ** 16 && t.info.numberOfChannels <= 2 ? 1 : 2), n === 0) r = [
		[
			,
			,
			,
			,
			,
			,
		].fill(0),
		J(1),
		J(n),
		J(0),
		Y(0),
		J(t.info.numberOfChannels),
		J(i),
		J(0),
		J(0),
		t.track.source._codec === "truehd" ? Y(t.info.sampleRate) : [J(a < 2 ** 16 ? a : 0), J(0)]
	];
	else if (n === 1) {
		let e = s ? 0 : -2;
		r = [
			[
				,
				,
				,
				,
				,
				,
			].fill(0),
			J(1),
			J(n),
			J(0),
			Y(0),
			J(t.info.numberOfChannels),
			J(Math.min(i, 16)),
			d2(e),
			J(0),
			J(t.info.sampleRate < 2 ** 16 ? t.info.sampleRate : 0),
			J(0),
			s ? [
				Y(1),
				Y(i / 8),
				Y(t.info.numberOfChannels * i / 8)
			] : [
				Y(0),
				Y(0),
				Y(0)
			],
			Y(2)
		];
	} else if (n === 2) {
		let a = 0;
		if (s) {
			let { dataType: n, littleEndian: r } = by(t.track.source._codec);
			n !== "ulaw" && n !== "alaw" && (e = "lpcm", o = null, a = n === "float" | (r ? 0 : 2) | (n === "signed" ? 4 : 0) | 8);
		}
		r = [
			[
				,
				,
				,
				,
				,
				,
			].fill(0),
			J(1),
			J(n),
			J(0),
			Y(0),
			J(3),
			J(16),
			d2(-2),
			J(0),
			Y(65536),
			Y(72),
			((e) => (u2.setFloat64(0, e, !1), [
				K[0],
				K[1],
				K[2],
				K[3],
				K[4],
				K[5],
				K[6],
				K[7]
			]))(t.info.sampleRate),
			Y(t.info.numberOfChannels),
			Y(0x7f000000),
			s ? [
				Y(i),
				Y(a),
				Y(t.info.numberOfChannels * i / 8),
				Y(1)
			] : [
				Y(0),
				Y(0),
				Y(0),
				Y(0)
			]
		];
	} else A(n), D(!1);
	return Z(e, r, [
		(e === "ipcm" || e === "fpcm") && t.info.sampleRate >= 2 ** 16 ? w4(t) : null,
		o,
		g4(t)
	]);
}, w4 = (e) => Q("srat", 0, 0, [Y(e.info.sampleRate)]), T4 = (e) => {
	let t;
	switch (e.track.source._codec) {
		case "aac":
			t = 64;
			break;
		case "mp3":
			t = 107;
			break;
		case "vorbis":
			t = 221;
			break;
		default: throw Error(`Unhandled audio codec: ${e.track.source._codec}`);
	}
	let n = [
		...q(t),
		...q(21),
		...f2(0),
		...Y(e.maxBitrate),
		...Y(e.avgBitrate)
	];
	if (e.info.decoderConfig.description) {
		let t = S(e.info.decoderConfig.description);
		n = [
			...n,
			...q(5),
			...y2(t.byteLength),
			...t
		];
	}
	return n = [
		...J(1),
		...q(0),
		...q(4),
		...y2(n.length),
		...n,
		...q(6),
		...q(1),
		...q(2)
	], n = [
		...q(3),
		...y2(n.length),
		...n
	], Q("esds", 0, 0, n);
}, E4 = (e) => Z("wave", void 0, [
	e3(e),
	e.track.source._codec === "ac3" ? a3(e) : e.track.source._codec === "eac3" ? o3(e) : t3(e),
	Z("\0\0\0\0")
]), e3 = (e) => Z("frma", [X(_6(e.track.source._codec, e.info.decoderConfig.codec, e.muxer.isQuickTime))]), t3 = (e) => {
	let { littleEndian: t } = by(e.track.source._codec);
	return Z("enda", [J(+t)]);
}, n3 = (e) => {
	let t = e.info.numberOfChannels, n = 312, r = e.info.sampleRate, i = 0, a = 0, o = /* @__PURE__ */ new Uint8Array(), s = e.info.decoderConfig?.description;
	if (s) {
		D(s.byteLength >= 18);
		let e = c1(S(s));
		t = e.outputChannelCount, n = e.preSkip, r = e.inputSampleRate, i = e.outputGain, a = e.channelMappingFamily, e.channelMappingTable && (o = e.channelMappingTable);
	}
	return Z("dOps", [
		q(0),
		q(t),
		J(n),
		Y(r),
		d2(i),
		q(a),
		...o
	]);
}, r3 = (e) => {
	let t = e.info.decoderConfig?.description;
	return D(t), Q("dfLa", 0, 0, [...S(t).subarray(4)]);
}, i3 = (e) => {
	let { littleEndian: t, sampleSize: n } = by(e.track.source._codec);
	return Q("pcmC", 0, 0, [q(+t), q(8 * n)]);
}, a3 = (e) => {
	D(e.info.primingPacket);
	let t = y1(e.info.primingPacket.data);
	if (!t) throw Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
	let n = /* @__PURE__ */ new Uint8Array(3), r = new P(n);
	return r.writeBits(2, t.fscod), r.writeBits(5, t.bsid), r.writeBits(3, t.bsmod), r.writeBits(3, t.acmod), r.writeBits(1, t.lfeon), r.writeBits(5, t.bitRateCode), r.writeBits(5, 0), Z("dac3", [...n]);
}, o3 = (e) => {
	D(e.info.primingPacket);
	let t = C1(e.info.primingPacket.data);
	if (!t) throw Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
	let n = 16;
	for (let e of t.substreams) n += 23, e.numDepSub > 0 ? n += 9 : n += 1;
	let r = Math.ceil(n / 8), i = new Uint8Array(r), a = new P(i);
	a.writeBits(13, t.dataRate), a.writeBits(3, t.substreams.length - 1);
	for (let e of t.substreams) a.writeBits(2, e.fscod), a.writeBits(5, e.bsid), a.writeBits(1, 0), a.writeBits(1, 0), a.writeBits(3, e.bsmod), a.writeBits(3, e.acmod), a.writeBits(1, e.lfeon), a.writeBits(3, 0), a.writeBits(4, e.numDepSub), e.numDepSub > 0 ? a.writeBits(9, e.chanLoc) : a.writeBits(1, 0);
	return Z("dec3", [...i]);
}, s3 = (e) => {
	D(e.info.primingPacket);
	let t = p0(e.info.primingPacket.data);
	if (!t) throw Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
	return Z("ddts", [...y0(t)]);
}, c3 = (e) => {
	D(e.info.primingPacket);
	let t = e.info.primingPacket.data;
	if (m1("truehd", t) !== "key") throw Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");
	let n = C(t), r = n.getUint32(8), i = n.getUint16(18) & 32767;
	return Z("dmlp", [
		Y(r),
		J(i << 1),
		Y(0)
	]);
}, l3 = (e, t) => Z(e, [[
	,
	,
	,
	,
	,
	,
].fill(0), J(1)], [b6[t.track.source._codec](t), g4(t)]), u3 = (e) => Z("vttC", [...te.encode(e.info.config.description)]), d3 = (e) => Q("stts", 0, 0, [Y(e.timeToSampleTable.length), e.timeToSampleTable.map((e) => [Y(e.sampleCount), Y(e.sampleDelta)])]), f3 = (e) => {
	if (e.samples.every((e) => e.type === "key")) return null;
	let t = [...e.samples.entries()].filter(([, e]) => e.type === "key");
	return Q("stss", 0, 0, [Y(t.length), t.map(([e]) => Y(e + 1))]);
}, p3 = (e) => Q("stsc", 0, 0, [Y(e.compactlyCodedChunkTable.length), e.compactlyCodedChunkTable.map((e) => [
	Y(e.firstChunk),
	Y(e.samplesPerChunk),
	Y(1)
])]), m3 = (e) => {
	if (e.type === "audio" && e.info.requiresPcmTransformation) {
		let { sampleSize: t } = by(e.track.source._codec);
		return Q("stsz", 0, 0, [Y(t * e.info.numberOfChannels), Y(e.samples.reduce((t, n) => t + $(n.duration, e.timescale), 0))]);
	}
	return Q("stsz", 0, 0, [
		Y(0),
		Y(e.samples.length),
		e.samples.map((e) => Y(e.size))
	]);
}, h3 = (e) => e.finalizedChunks.length > 0 && g(e.finalizedChunks).offset >= 2 ** 32 ? Q("co64", 0, 0, [Y(e.finalizedChunks.length), e.finalizedChunks.map((e) => m2(e.offset))]) : Q("stco", 0, 0, [Y(e.finalizedChunks.length), e.finalizedChunks.map((e) => Y(e.offset))]), g3 = (e) => Q("ctts", 1, 0, [Y(e.compositionTimeOffsetTable.length), e.compositionTimeOffsetTable.map((e) => [Y(e.sampleCount), p2(e.sampleCompositionTimeOffset)])]), _3 = (e) => {
	if (D(e.compositionTimeOffsetTable.length > 0), e.samples.length === 0) return null;
	let t = 1e400, n = -1e400, r = 1e400, i = -1e400;
	for (let r = 0; r < e.compositionTimeOffsetTable.length; r++) {
		let i = e.compositionTimeOffsetTable[r];
		t = Math.min(t, i.sampleCompositionTimeOffset), n = Math.max(n, i.sampleCompositionTimeOffset);
	}
	for (let t = 0; t < e.samples.length; t++) {
		let n = e.samples[t];
		r = Math.min(r, $(n.timestamp, e.timescale)), i = Math.max(i, $(n.timestamp + n.duration, e.timescale));
	}
	let a = Math.max(-t, 0);
	return i >= 2 ** 31 ? null : Q("cslg", 0, 0, [
		p2(a),
		p2(t),
		p2(n),
		p2(r),
		p2(i)
	]);
}, v3 = (e, t) => {
	let n = [];
	for (let t of e) if (n.length === 0) n.push({
		sampleCount: 1,
		prerollSamples: t.prerollSamples
	});
	else {
		let e = n[n.length - 1];
		e.prerollSamples === t.prerollSamples ? e.sampleCount++ : n.push({
			sampleCount: 1,
			prerollSamples: t.prerollSamples
		});
	}
	let r = n.filter((e) => e.prerollSamples !== 0);
	if (r.length === 0) return [];
	let i = t ? 65537 : 1;
	return [Q("sgpd", 1, 0, [
		X("roll"),
		Y(2),
		Y(r.length),
		...r.map((e) => d2(e.prerollSamples))
	]), Q("sbgp", 0, 0, [
		X("roll"),
		Y(n.length),
		...n.map((e) => [Y(e.sampleCount), Y(e.prerollSamples === 0 ? 0 : i++)])
	])];
}, y3 = (e) => Z("mvex", void 0, e.map(b3)), b3 = (e) => Q("trex", 0, 0, [
	Y(e.track.id),
	Y(1),
	Y(0),
	Y(0),
	Y(0)
]), x3 = (e, t) => Z("moof", void 0, [S3(e), ...t.map(w3)]), S3 = (e) => Q("mfhd", 0, 0, [Y(e)]), C3 = (e) => {
	let t = 0, n = 0, r = e.type === "delta";
	return n |= +r, (t |= r ? 1 : 2) << 24 | n << 16;
}, w3 = (e) => Z("traf", void 0, [
	T3(e),
	E3(e),
	e6(e),
	...v3(e.currentChunk.samples, !0)
]), T3 = (e) => {
	D(e.currentChunk);
	let t = 0;
	t |= 8, t |= 16, t |= 32, t |= 131072;
	let n = e.currentChunk.samples[1] ?? e.currentChunk.samples[0], r = {
		duration: n.timescaleUnitsToNextSample,
		size: n.size,
		flags: C3(n)
	};
	return Q("tfhd", 0, t, [
		Y(e.track.id),
		Y(r.duration),
		Y(r.size),
		Y(r.flags)
	]);
}, E3 = (e) => (D(e.currentChunk), Q("tfdt", 1, 0, [m2($(e.currentChunk.samples[0].decodeTimestamp, e.timescale))])), e6 = (e) => {
	D(e.currentChunk);
	let t = e.currentChunk.offset - e.currentChunk.moofOffset || 0;
	D(v(t));
	let n = e.currentChunk.samples.map((e) => e.timescaleUnitsToNextSample), r = e.currentChunk.samples.map((e) => e.size), i = e.currentChunk.samples.map(C3), a = e.currentChunk.samples.map((t) => $(t.timestamp - t.decodeTimestamp, e.timescale)), o = new Set(n), s = new Set(r), c = new Set(i), l = new Set(a), u = c.size === 2 && i.lastIndexOf(i[0]) === 0, d = o.size > 1, f = s.size > 1, p = !u && c.size > 1, m = l.size > 1 || [...l].some((e) => e !== 0), h = 0;
	return h |= 1, h |= 4 * u, h |= 256 * d, h |= 512 * f, h |= 1024 * p, h |= 2048 * m, Q("trun", 1, h, [
		Y(e.currentChunk.samples.length),
		p2(t),
		u ? Y(i[0]) : [],
		e.currentChunk.samples.map((e, t) => [
			d ? Y(n[t]) : [],
			f ? Y(r[t]) : [],
			p ? Y(i[t]) : [],
			m ? p2(a[t]) : []
		])
	]);
}, t6 = (e) => Q("tfra", 1, 0, [
	Y(e.track.id),
	Y(63),
	Y(e.tfraEntries.length),
	e.tfraEntries.map((t) => [
		m2($(t.timestamp, e.timescale)),
		m2(t.moofOffset),
		Y(t.trafIndex + 1),
		Y(1),
		Y(t.sampleIndex + 1)
	])
]), n6 = () => Q("mfro", 0, 0, [Y(0)]), r6 = () => Z("vtte"), i6 = (e, t, n, r, i) => Z("vttc", void 0, [
	i === null ? null : Z("vsid", [p2(i)]),
	n === null ? null : Z("iden", [...te.encode(n)]),
	t === null ? null : Z("ctim", [...te.encode(S0(t))]),
	r === null ? null : Z("sttg", [...te.encode(r)]),
	Z("payl", [...te.encode(e)])
]), a6 = (e) => Z("vtta", [...te.encode(e)]), o6 = (e) => {
	let t = [], n = e.format._options.metadataFormat ?? "auto", r = e.output._metadataTags;
	if (n === "mdir" || n === "auto" && !e.isQuickTime) {
		let e = f6(r);
		e && t.push(e);
	} else if (n === "mdta") {
		let e = p6(r);
		e && t.push(e);
	} else (n === "udta" || n === "auto" && e.isQuickTime) && s6(t, e.output._metadataTags);
	return t.length === 0 ? null : Z("udta", void 0, t);
}, s6 = (e, t) => {
	for (let { key: n, value: r } of Tt(t)) switch (n) {
		case "title":
			e.push(c6("©nam", r));
			break;
		case "description":
			e.push(c6("©des", r));
			break;
		case "artist":
			e.push(c6("©ART", r));
			break;
		case "album":
			e.push(c6("©alb", r));
			break;
		case "albumArtist":
			e.push(c6("albr", r));
			break;
		case "genre":
			e.push(c6("©gen", r));
			break;
		case "date":
			e.push(c6("©day", r.toISOString().slice(0, 10)));
			break;
		case "comment":
			e.push(c6("©cmt", r));
			break;
		case "lyrics":
			e.push(c6("©lyr", r));
			break;
		case "raw":
		case "creationTime":
		case "discNumber":
		case "discsTotal":
		case "trackNumber":
		case "tracksTotal":
		case "beatsPerMinute":
		case "images": break;
		default: A(n);
	}
	if (t.raw) for (let n in t.raw) {
		let r = t.raw[n];
		r == null || n.length !== 4 || e.some((e) => e.type === n) || (typeof r == "string" ? e.push(c6(n, r)) : r instanceof Uint8Array && e.push(Z(n, Array.from(r))));
	}
}, c6 = (e, t) => {
	let n = te.encode(t);
	return Z(e, [
		J(n.length),
		J(x6("und")),
		Array.from(n)
	]);
}, l6 = {
	"image/jpeg": 13,
	"image/png": 14,
	"image/bmp": 27
}, u6 = /* @__PURE__ */ new Set([
	"HMMT",
	"loci",
	"chpl"
]), d6 = (e, t) => {
	let n = [];
	for (let { key: r, value: i } of Tt(e)) switch (r) {
		case "title":
			n.push({
				key: t ? "title" : "©nam",
				value: m6(i)
			});
			break;
		case "description":
			n.push({
				key: t ? "description" : "©des",
				value: m6(i)
			});
			break;
		case "artist":
			n.push({
				key: t ? "artist" : "©ART",
				value: m6(i)
			});
			break;
		case "album":
			n.push({
				key: t ? "album" : "©alb",
				value: m6(i)
			});
			break;
		case "albumArtist":
			n.push({
				key: t ? "album_artist" : "aART",
				value: m6(i)
			});
			break;
		case "comment":
			n.push({
				key: t ? "comment" : "©cmt",
				value: m6(i)
			});
			break;
		case "genre":
			n.push({
				key: t ? "genre" : "©gen",
				value: m6(i)
			});
			break;
		case "beatsPerMinute":
			t || n.push({
				key: "tmpo",
				value: Z("data", [
					Y(21),
					Y(0),
					J(i)
				])
			});
			break;
		case "lyrics":
			n.push({
				key: t ? "lyrics" : "©lyr",
				value: m6(i)
			});
			break;
		case "date":
			n.push({
				key: t ? "date" : "©day",
				value: m6(i.toISOString().slice(0, 10))
			});
			break;
		case "images":
			for (let e of i) e.kind === "coverFront" && n.push({
				key: "covr",
				value: Z("data", [
					Y(l6[e.mimeType] ?? 0),
					Y(0),
					Array.from(e.data)
				])
			});
			break;
		case "trackNumber":
			if (t) {
				let t = e.tracksTotal === void 0 ? i.toString() : `${i}/${e.tracksTotal}`;
				n.push({
					key: "track",
					value: m6(t)
				});
			} else n.push({
				key: "trkn",
				value: Z("data", [
					Y(0),
					Y(0),
					J(0),
					J(i),
					J(e.tracksTotal ?? 0),
					J(0)
				])
			});
			break;
		case "discNumber":
			t || n.push({
				key: "disk",
				value: Z("data", [
					Y(0),
					Y(0),
					J(0),
					J(i),
					J(e.discsTotal ?? 0),
					J(0)
				])
			});
			break;
		case "tracksTotal":
		case "discsTotal":
		case "raw":
		case "creationTime": break;
		default: A(r);
	}
	if (e.raw) for (let r in e.raw) {
		let i = e.raw[r];
		i == null || !t && (r.length !== 4 || u6.has(r)) || n.some((e) => e.key === r) || (typeof i == "string" ? n.push({
			key: r,
			value: m6(i)
		}) : i instanceof Uint8Array ? n.push({
			key: r,
			value: Z("data", [
				Y(0),
				Y(0),
				Array.from(i)
			])
		}) : i instanceof xn && n.push({
			key: r,
			value: Z("data", [
				Y(l6[i.mimeType] ?? 0),
				Y(0),
				Array.from(i.data)
			])
		}));
	}
	return n;
}, f6 = (e) => {
	let t = d6(e, !1);
	return t.length === 0 ? null : Q("meta", 0, 0, void 0, [s4(!1, "mdir", "", "appl"), Z("ilst", void 0, t.map((e) => Z(e.key, void 0, [e.value])))]);
}, p6 = (e) => {
	let t = d6(e, !0);
	return t.length === 0 ? null : Z("meta", void 0, [
		s4(!1, "mdta", ""),
		Q("keys", 0, 0, [Y(t.length)], t.map((e) => Z("mdta", [...te.encode(e.key)]))),
		Z("ilst", void 0, t.map((e, t) => Z(String.fromCharCode(...Y(t + 1)), void 0, [e.value])))
	]);
}, m6 = (e) => Z("data", [
	Y(1),
	Y(0),
	...te.encode(e)
]), h6 = (e, t) => {
	switch (e) {
		case "avc": return t.startsWith("avc3") ? "avc3" : "avc1";
		case "hevc": return "hvc1";
		case "vp8": return "vp08";
		case "vp9": return "vp09";
		case "av1": return "av01";
		case "prores": return t;
	}
}, g6 = {
	avc: y4,
	hevc: b4,
	vp8: x4,
	vp9: x4,
	av1: S4,
	prores: null
}, _6 = (e, t, n) => {
	switch (e) {
		case "aac": return "mp4a";
		case "mp3": return n ? ".mp3" : "mp4a";
		case "opus": return "Opus";
		case "vorbis": return "mp4a";
		case "flac": return "fLaC";
		case "ulaw": return "ulaw";
		case "alaw": return "alaw";
		case "pcm-u8": return "raw ";
		case "pcm-s8": return "sowt";
		case "ac3": return "ac-3";
		case "eac3": return "ec-3";
		case "dts": return t;
		case "truehd": return "mlpa";
	}
	if (n) switch (e) {
		case "pcm-s16": return "sowt";
		case "pcm-s16be": return "twos";
		case "pcm-s24":
		case "pcm-s24be": return "in24";
		case "pcm-s32":
		case "pcm-s32be": return "in32";
		case "pcm-f32":
		case "pcm-f32be": return "fl32";
		case "pcm-f64":
		case "pcm-f64be": return "fl64";
	}
	else switch (e) {
		case "pcm-s16":
		case "pcm-s16be":
		case "pcm-s24":
		case "pcm-s24be":
		case "pcm-s32":
		case "pcm-s32be": return "ipcm";
		case "pcm-f32":
		case "pcm-f32be":
		case "pcm-f64":
		case "pcm-f64be": return "fpcm";
	}
}, v6 = (e, t) => {
	switch (e) {
		case "aac": return T4;
		case "mp3": return t ? null : T4;
		case "opus": return n3;
		case "vorbis": return T4;
		case "flac": return r3;
		case "ac3": return t ? E4 : a3;
		case "eac3": return t ? E4 : o3;
		case "dts": return s3;
		case "truehd": return c3;
	}
	if (t) switch (e) {
		case "pcm-s24":
		case "pcm-s24be":
		case "pcm-s32":
		case "pcm-s32be":
		case "pcm-f32":
		case "pcm-f32be":
		case "pcm-f64":
		case "pcm-f64be": return E4;
	}
	else switch (e) {
		case "pcm-s16":
		case "pcm-s16be":
		case "pcm-s24":
		case "pcm-s24be":
		case "pcm-s32":
		case "pcm-s32be":
		case "pcm-f32":
		case "pcm-f32be":
		case "pcm-f64":
		case "pcm-f64be": return i3;
	}
	return null;
}, y6 = { webvtt: "wvtt" }, b6 = { webvtt: u3 }, x6 = (e) => {
	D(e.length === 3);
	let t = 0;
	for (let n = 0; n < 3; n++) t <<= 5, t += e.charCodeAt(n) - 96;
	return t;
}, S6 = class {
	constructor(e, t) {
		if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, e._writerAcquired) throw Error("Can't have multiple Writers for the same Target.");
		if (e._closed) throw Error("Can't create a Writer for a Target that has already been closed.");
		this.target = e, e._setMonotonicity(t), e._writerAcquired = !0;
	}
	start() {
		D(!this.started), this.target._start(), this.started = !0;
	}
	write(e) {
		D(this.started && !this.finalized), this.maybeTrackWrites(e), this.target._write(e, this.pos), this.pos += e.byteLength;
	}
	seek(e) {
		this.pos = e;
	}
	getPos() {
		return this.pos;
	}
	async flush() {
		return D(this.started && !this.finalized), this.target._flush();
	}
	async finalize() {
		D(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0;
	}
	maybeTrackWrites(e) {
		if (!this.trackedWrites) return;
		let t = this.getPos();
		if (t < this.trackedStart) {
			if (t + e.byteLength <= this.trackedStart) return;
			e = e.subarray(this.trackedStart - t), t = this.trackedStart;
		}
		let n = t + e.byteLength - this.trackedStart, r = this.trackedWrites.byteLength;
		for (; r < n;) r *= 2;
		if (r !== this.trackedWrites.byteLength) {
			let e = new Uint8Array(r);
			e.set(this.trackedWrites, 0), this.trackedWrites = e;
		}
		this.trackedWrites.set(e, t - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, t + e.byteLength);
	}
	startTrackingWrites() {
		this.trackedWrites = /* @__PURE__ */ new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart;
	}
	stopTrackingWrites() {
		if (!this.trackedWrites) throw Error("Internal error: Can't get tracked writes since nothing was tracked.");
		let e = {
			data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
			start: this.trackedStart,
			end: this.trackedEnd
		};
		return this.trackedWrites = null, e;
	}
}, C6 = class extends mn {
	constructor() {
		super(...arguments), this._writerAcquired = !1, this._closed = !1, this._monotonicity = null, this.onwrite = null;
	}
	_close() {
		return this._closed = !0, this._release();
	}
	_setMonotonicity(e) {
		this._monotonicity !== !1 && (this._monotonicity = e);
	}
	_dispatchWrite(e, t) {
		this.onwrite?.(e, t), this._emit("write", {
			start: e,
			end: t
		});
	}
	slice(e) {
		if (!Number.isInteger(e) || e < 0) throw TypeError("offset must be a non-negative integer.");
		return new tb(this, e);
	}
}, w6 = 2 ** 16, T6 = 2 ** 32, E6 = class extends C6 {
	constructor(e = {}) {
		if (super(), this.buffer = null, this._maxPos = 0, !e || typeof e != "object") throw TypeError("BufferTarget options, when provided, must be an object.");
		if (e.onFinalize !== void 0 && typeof e.onFinalize != "function") throw TypeError("options.onFinalize, when provided, must be a function.");
		if (this._options = e, this._supportsResize = "resize" in /* @__PURE__ */ new ArrayBuffer(0), this._supportsResize) try {
			this._buffer = new ArrayBuffer(w6, { maxByteLength: T6 });
		} catch {
			this._buffer = new ArrayBuffer(w6), this._supportsResize = !1;
		}
		else this._buffer = new ArrayBuffer(w6);
		this._bytes = new Uint8Array(this._buffer);
	}
	_ensureSize(e) {
		D(this._buffer), D(this._bytes);
		let t = this._buffer.byteLength;
		for (; t < e;) t *= 2;
		if (t !== this._buffer.byteLength) {
			if (t > T6) throw Error(`ArrayBuffer exceeded maximum size of ${T6} bytes. Please consider using another target.`);
			if (this._supportsResize) this._buffer.resize(t);
			else {
				let e = new ArrayBuffer(t), n = new Uint8Array(e);
				n.set(this._bytes, 0), this._buffer = e, this._bytes = n;
			}
		}
	}
	_start() {}
	_write(e, t) {
		D(this._bytes), this._ensureSize(t + e.byteLength), this._bytes.set(e, t), this._maxPos = Math.max(this._maxPos, t + e.byteLength), this._dispatchWrite(t, t + e.byteLength);
	}
	async _flush() {}
	async _finalize() {
		D(this._buffer), this.buffer = "transferToFixedLength" in this._buffer ? this._buffer.transferToFixedLength(this._maxPos) : this._buffer.slice(0, this._maxPos), this._buffer = null, this._bytes = null, this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized");
	}
	async _release() {}
	_getSlice(e, t) {
		return D(this._bytes), this._bytes.slice(e, t);
	}
}, eb = class extends C6 {
	_start() {}
	_write(e, t) {
		this._dispatchWrite(t, t + e.byteLength);
	}
	async _flush() {}
	async _finalize() {
		this._emit("finalized");
	}
	async _release() {}
}, tb = class extends C6 {
	constructor(e, t) {
		super(), this._baseTarget = e, this._offset = t;
	}
	_start() {}
	_write(e, t) {
		this._baseTarget._write(e, this._offset + t), this._dispatchWrite(t, t + e.byteLength);
	}
	_flush() {
		return this._baseTarget._flush();
	}
	async _finalize() {
		this._emit("finalized");
	}
	async _release() {}
	_setMonotonicity(e) {
		super._setMonotonicity(e), this._baseTarget._setMonotonicity(e);
	}
}, nb = class {
	constructor(e, t) {
		if (this.rootPath = e, this.getTarget = t, typeof e != "string") throw TypeError("rootPath must be a string.");
		if (typeof t != "function") throw TypeError("getTarget must be a function.");
	}
}, rb = 57600, ib = .5, ab = (e) => {
	let t = {}, n = e.track;
	return n.metadata.name !== void 0 && (t.name = n.metadata.name), t;
}, $ = (e, t, n = !0) => {
	let r = e * t;
	return n ? Math.round(r) : r;
}, ob = (e) => {
	if (e.samples.length === 0) return 0;
	let t = 1e400, n = -1e400;
	for (let r = 0; r < e.samples.length; r++) {
		let i = e.samples[r];
		i.timestamp < t && (t = i.timestamp), i.timestamp + i.duration > n && (n = i.timestamp + i.duration);
	}
	return t === 1e400 ? 0 : n - t;
}, sb = class extends o2 {
	constructor(e, t) {
		super(e), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new E6(), this.auxWriter = new S6(this.auxTarget, !1), this.auxBoxWriter = new l2(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.closedTracks = /* @__PURE__ */ new Set(), this.allTracksKnown = k(), this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1e400, this.minWrittenTimestamp = 1e400, this.maxWrittenEndTimestamp = -1e400, this.segmentHeaderSize = null, this.format = t, this.formatOptions = { ...t._options }, this.isQuickTime = t instanceof fb, this.isCmaf = t instanceof db, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (t instanceof db ? 1e400 : 1), this.auxWriter.start();
	}
	async start() {
		let e = await this.mutex.acquire();
		try {
			let e = this.output._metadataTags.creationTime === void 0 ? /* @__PURE__ */ new Date() : this.output._metadataTags.creationTime;
			if (this.creationTime = e ? Math.floor(e.getTime() / 1e3) + ni : 0, e && this.creationTime <= 0) throw Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");
			if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((e) => this.formatOptions.fastStart === void 0 ? e instanceof E6 : this.formatOptions.fastStart === "in-memory" || this.formatOptions.fastStart === "fragmented"), this.boxWriter = new l2(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof E6 && "in-memory"), this.isFragmented = this.fastStart === "fragmented"), this.isCmaf) {
				if (!this.output._hasInitTarget()) throw Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
				let e = new S6(await this.output._getInitTarget(), !0);
				e.start(), this.initWriter = e, this.initBoxWriter = new l2(e);
			}
			let t = this.output.tracks.some((e) => e.isVideoTrack() && e.source._codec === "avc");
			{
				let e = this.initBoxWriter ?? this.boxWriter;
				if (D(e), this.formatOptions.onFtyp && e.writer.startTrackingWrites(), e.writeBox(x2({
					isQuickTime: this.isQuickTime,
					holdsAvc: t,
					fragmented: this.isFragmented,
					cmaf: this.isCmaf
				})), this.formatOptions.onFtyp) {
					let { data: t, start: n } = e.writer.stopTrackingWrites();
					this.formatOptions.onFtyp(t, n);
				}
				this.ftypSize = e.writer.getPos(), this.isCmaf && await this.initWriter.flush();
			}
			if (this.fastStart !== "in-memory") {
				if (this.fastStart === "reserve") for (let e of this.output.tracks) {
					if (e.metadata.maximumPacketCount === void 0) throw Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");
					if (e.metadata.maximumPacketCount > 2 ** 32 - 1) throw Error(`Track #${e.id} has a maximumPacketCount of ${e.metadata.maximumPacketCount}, which exceeds the maximum of ${2 ** 32 - 1} packets per track that a non-fragmented file can hold.`);
				}
				else this.isFragmented || (D(this.writer), D(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = w2(!0), this.boxWriter.writeBox(this.mdat));
			}
			await this.writer?.flush();
			for (let e of this.output.tracks) e.isVideoTrack() && e.metadata.decoderConfig ? this.getVideoTrackData(e, e.metadata.primingPacket ?? null, { decoderConfig: e.metadata.decoderConfig }) : e.isAudioTrack() && e.metadata.decoderConfig && this.getAudioTrackData(e, e.metadata.primingPacket ?? null, { decoderConfig: e.metadata.decoderConfig });
		} finally {
			e();
		}
	}
	allTracksAreKnown() {
		for (let e of this.output.tracks) if (!this.closedTracks.has(e) && !this.trackDatas.some((t) => t.track === e)) return !1;
		return !0;
	}
	async getMimeType() {
		await this.allTracksKnown.promise;
		let e = this.trackDatas.map((e) => e.type === "video" || e.type === "audio" ? e.info.decoderConfig.codec : { webvtt: "wvtt" }[e.track.source._codec]);
		return ri({
			isQuickTime: this.isQuickTime,
			hasVideo: this.trackDatas.some((e) => e.type === "video"),
			hasAudio: this.trackDatas.some((e) => e.type === "audio"),
			codecStrings: e
		});
	}
	getVideoTrackData(e, t, n) {
		let r = this.trackDatas.find((t) => t.track === e);
		if (r) return r;
		n2(n, e.source._codec), D(n), D(n.decoderConfig);
		let i = { ...n.decoderConfig };
		D(i.codedWidth !== void 0), D(i.codedHeight !== void 0);
		let a = !1;
		if (e.source._codec === "avc" && !i.description) {
			if (!t) throw Error("No AVC description provided; you must therefore provide a priming packet.");
			let e = a_(t.data);
			if (!e) throw Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
			i.description = o_(e), a = !0;
		} else if (e.source._codec === "hevc" && !i.description) {
			if (!t) throw Error("No HEVC description provided; you must therefore provide a priming packet.");
			let e = g_(t.data);
			if (!e) throw Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
			i.description = w_(e), a = !0;
		}
		let o = ut(1 / (e.metadata.frameRate ?? 57600), 1e6).den, s = i.displayAspectWidth, c = i.displayAspectHeight, l = s === void 0 || c === void 0 ? {
			num: 1,
			den: 1
		} : cn({
			num: s * i.codedHeight,
			den: c * i.codedWidth
		}), u = i.codec === "ap4h" || i.codec === "ap4x", d = {
			muxer: this,
			track: e,
			type: "video",
			info: {
				width: i.codedWidth,
				height: i.codedHeight,
				pixelAspectRatio: l,
				decoderConfig: i,
				requiresAnnexBTransformation: a,
				hasAlphaChannel: u
			},
			timescale: o,
			samples: [],
			sampleQueue: [],
			timestampProcessingQueue: [],
			timeToSampleTable: [],
			compositionTimeOffsetTable: [],
			lastTimescaleUnits: null,
			lastSample: null,
			startTimestampOffset: null,
			finalizedChunks: [],
			currentChunk: null,
			tfraEntries: [],
			compactlyCodedChunkTable: [],
			avgBitrate: e.source._nominalBitrate ?? e.metadata.averageBitrate ?? 0,
			maxBitrate: e.source._nominalBitrate ?? e.metadata.bitrate ?? 0
		};
		return this.trackDatas.push(d), this.trackDatas.sort((e, t) => e.track.id - t.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), d;
	}
	getAudioTrackData(e, t, n) {
		let r = this.trackDatas.find((t) => t.track === e);
		if (r) return r;
		i2(n, e.source._codec), D(n), D(n.decoderConfig);
		let i = { ...n.decoderConfig }, a = !1;
		if (e.source._codec === "aac" && !i.description) {
			if (!t) throw Error("No AAC description provided; you must therefore provide a priming packet.");
			let e = bg(rg.tempFromBytes(t.data));
			if (!e) throw Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
			let n, r = null;
			if (e.channelConfiguration === 0) {
				let i = e.crcCheck === null ? 7 : 9, a = pr(t.data.subarray(i));
				if (!a) throw Error("ADTS frames with channel configuration 0 must begin with a program config element.");
				r = a.programConfigElement, n = hr(r);
			} else n = er[e.channelConfiguration];
			i.description = ar({
				objectType: e.objectType,
				outputSampleRate: En[e.samplingFrequencyIndex],
				outputNumberOfChannels: n,
				programConfigElement: r
			}), a = !0;
		}
		if (!t) {
			if (e.source._codec === "ac3" || e.source._codec === "eac3") throw Error("AC-3/E-AC-3 require a priming packet.");
			if (e.source._codec === "dts") throw Error("DTS requires a priming packet.");
			if (e.source._codec === "truehd") throw Error("TrueHD requires a priming packet.");
		}
		let o = {
			muxer: this,
			track: e,
			type: "audio",
			info: {
				numberOfChannels: n.decoderConfig.numberOfChannels,
				sampleRate: n.decoderConfig.sampleRate,
				decoderConfig: i,
				requiresPcmTransformation: !this.isFragmented && xv.includes(e.source._codec),
				expectedNextPcmPacketTimestamp: null,
				requiresAdtsStripping: a,
				primingPacket: t,
				pendingEac3Packets: [],
				preroll: {
					packetCount: 0,
					accumulatedAudioSamples: 0,
					audioSampleDurationHistory: []
				}
			},
			timescale: i.sampleRate,
			samples: [],
			sampleQueue: [],
			timestampProcessingQueue: [],
			timeToSampleTable: [],
			compositionTimeOffsetTable: [],
			lastTimescaleUnits: null,
			lastSample: null,
			startTimestampOffset: null,
			finalizedChunks: [],
			currentChunk: null,
			tfraEntries: [],
			compactlyCodedChunkTable: [],
			avgBitrate: e.source._nominalBitrate ?? e.metadata.averageBitrate ?? 0,
			maxBitrate: e.source._nominalBitrate ?? e.metadata.bitrate ?? 0
		};
		return this.trackDatas.push(o), this.trackDatas.sort((e, t) => e.track.id - t.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), o;
	}
	getSubtitleTrackData(e, t) {
		let n = this.trackDatas.find((t) => t.track === e);
		if (n) return n;
		a2(t), D(t), D(t.config);
		let r = {
			muxer: this,
			track: e,
			type: "subtitle",
			info: { config: t.config },
			timescale: 1e3,
			samples: [],
			sampleQueue: [],
			timestampProcessingQueue: [],
			timeToSampleTable: [],
			compositionTimeOffsetTable: [],
			lastTimescaleUnits: null,
			lastSample: null,
			startTimestampOffset: null,
			finalizedChunks: [],
			currentChunk: null,
			tfraEntries: [],
			compactlyCodedChunkTable: [],
			avgBitrate: e.source._nominalBitrate ?? e.metadata.averageBitrate ?? 0,
			maxBitrate: e.source._nominalBitrate ?? e.metadata.bitrate ?? 0,
			lastCueEndTimestamp: null,
			cueQueue: [],
			nextSourceId: 0,
			cueToSourceId: /* @__PURE__ */ new WeakMap()
		};
		return this.trackDatas.push(r), this.trackDatas.sort((e, t) => e.track.id - t.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), r;
	}
	async addEncodedVideoPacket(e, t, n) {
		let r = await this.mutex.acquire();
		try {
			let r = this.getVideoTrackData(e, t, n), i = t.data;
			if (r.info.requiresAnnexBTransformation) {
				let e = [...Sg(i)].map((e) => i.subarray(e.offset, e.offset + e.length));
				if (e.length === 0) throw Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
				i = r_(e, 4);
			}
			this.validateTimestamp(r.track, t.timestamp, t.type === "key");
			let a = this.createSampleForTrack(r, i, t.timestamp, t.duration, t.type, 0);
			await this.registerSample(r, a);
		} finally {
			r();
		}
	}
	async addEncodedAudioPacket(e, t, n) {
		let r = await this.mutex.acquire();
		try {
			let r = this.getAudioTrackData(e, t, n), i = t.data;
			if (r.info.requiresAdtsStripping) {
				let e = bg(rg.tempFromBytes(i));
				if (!e) throw Error("Expected ADTS frame, didn't get one.");
				let t = e.crcCheck === null ? 7 : 9;
				if (i = i.subarray(t), e.channelConfiguration === 0) {
					let e = pr(i);
					e && (i = i.subarray(e.size));
				}
			}
			if (this.validateTimestamp(r.track, t.timestamp, t.type === "key"), e.source._codec === "eac3") {
				let e = w1(i), n = e ? e.reduce((e, t) => e + t.blockCount, 0) : 6, a = r.info.pendingEac3Packets, o = a.reduce((e, t) => e + t.blockCount, 0) + n;
				if (o > 6) throw Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");
				a.push({
					packet: t,
					blockCount: n
				}), o === 6 && await this.writePendingEac3Packets(r);
				return;
			}
			let a = t.timestamp, o = t.duration;
			if (r.info.requiresPcmTransformation) {
				let e = by(r.info.decoderConfig.codec).sampleSize * r.info.numberOfChannels;
				if (o = i.byteLength / e / r.info.sampleRate, r.info.expectedNextPcmPacketTimestamp !== null) {
					let e = a - r.info.expectedNextPcmPacketTimestamp;
					if (e < .01) a = r.info.expectedNextPcmPacketTimestamp;
					else {
						let t = await this.padWithSilence(r, r.info.expectedNextPcmPacketTimestamp, e);
						a = r.info.expectedNextPcmPacketTimestamp + t;
					}
				}
				r.info.expectedNextPcmPacketTimestamp = a + o;
			}
			let { preroll: s } = r.info, c = 0;
			if (e.source._codec === "aac" || e.source._codec === "vorbis") c = -Math.min(1, s.packetCount);
			else if (e.source._codec === "mp3") c = -Math.min(2, s.packetCount);
			else if (e.source._codec === "opus") {
				let e = Math.round(vy * _y);
				c = -s.audioSampleDurationHistory.length;
				let t = u1(i);
				for (s.accumulatedAudioSamples += t.durationInSamples, s.audioSampleDurationHistory.push(t.durationInSamples); s.accumulatedAudioSamples - s.audioSampleDurationHistory[0] >= e;) s.accumulatedAudioSamples -= s.audioSampleDurationHistory.shift(), D(s.audioSampleDurationHistory.length > 0);
			}
			s.packetCount++;
			let l = this.createSampleForTrack(r, i, a, o, t.type, c);
			await this.registerSample(r, l);
		} finally {
			r();
		}
	}
	async padWithSilence(e, t, n) {
		let r = $(n, e.timescale), { sampleSize: i, silentValue: a } = by(e.info.decoderConfig.codec), o = i * e.info.numberOfChannels, s = new Uint8Array(o * Math.min(r, e.timescale)).fill(a);
		for (let n = 0; n < r; n += e.timescale) {
			let i = Math.min(r - n, e.timescale), a = this.createSampleForTrack(e, s.subarray(0, o * i), t + n / e.timescale, i / e.timescale, "key", 0);
			await this.registerSample(e, a);
		}
		return r / e.timescale;
	}
	async addSubtitleCue(e, t, n) {
		let r = await this.mutex.acquire();
		try {
			let r = this.getSubtitleTrackData(e, n);
			if (this.validateTimestamp(r.track, t.timestamp, !0), e.source._codec === "webvtt") {
				let e = $(t.timestamp, r.timescale) / r.timescale, n = $(t.timestamp + t.duration, r.timescale) / r.timescale;
				n > e && r.cueQueue.push({
					cue: t,
					start: e,
					end: n
				}), await this.processWebVTTCues(r, e);
			}
		} finally {
			r();
		}
	}
	async processWebVTTCues(e, t) {
		for (; e.cueQueue.length > 0;) {
			e.lastCueEndTimestamp ??= Math.min(0, e.cueQueue[0].start);
			let n = /* @__PURE__ */ new Set([]);
			for (let { start: r, end: i } of e.cueQueue) D(r <= t), D(e.lastCueEndTimestamp <= i), n.add(Math.max(r, e.lastCueEndTimestamp)), n.add(i);
			let r = [...n].sort((e, t) => e - t), i = r[0], a = r[1] ?? i;
			if (t < a) break;
			if (e.lastCueEndTimestamp < i) {
				this.auxWriter.seek(0);
				let t = r6();
				this.auxBoxWriter.writeBox(t);
				let n = this.auxTarget._getSlice(0, this.auxWriter.getPos()), r = this.createSampleForTrack(e, n, e.lastCueEndTimestamp, i - e.lastCueEndTimestamp, "key", 0);
				await this.registerSample(e, r), e.lastCueEndTimestamp = i;
			}
			this.auxWriter.seek(0);
			for (let t = 0; t < e.cueQueue.length; t++) {
				let { cue: n, start: r, end: o } = e.cueQueue[t];
				if (r >= a) break;
				x0.lastIndex = 0;
				let s = x0.test(n.text), c = e.cueToSourceId.get(n);
				if (c === void 0 && a < o && (c = e.nextSourceId++, e.cueToSourceId.set(n, c)), n.notes) {
					let e = a6(n.notes);
					this.auxBoxWriter.writeBox(e);
				}
				let l = i6(n.text, s ? i : null, n.identifier ?? null, n.settings ?? null, c ?? null);
				this.auxBoxWriter.writeBox(l), o === a && e.cueQueue.splice(t--, 1);
			}
			let o = this.auxTarget._getSlice(0, this.auxWriter.getPos()), s = this.createSampleForTrack(e, o, i, a - i, "key", 0);
			await this.registerSample(e, s), e.lastCueEndTimestamp = a;
		}
	}
	createSampleForTrack(e, t, n, r, i, a) {
		return {
			timestamp: n,
			decodeTimestamp: n,
			duration: r,
			data: t,
			size: t.byteLength,
			type: i,
			timescaleUnitsToNextSample: $(r, e.timescale),
			prerollSamples: a
		};
	}
	processTimestamps(e, t) {
		if (e.timestampProcessingQueue.length === 0) return;
		if (e.type === "audio" && e.info.requiresPcmTransformation) {
			D(!this.isFragmented), e.startTimestampOffset ??= e.timestampProcessingQueue[0].timestamp;
			let t = 0;
			for (let n = 0; n < e.timestampProcessingQueue.length; n++) {
				let r = $(e.timestampProcessingQueue[n].duration, e.timescale);
				t += r;
			}
			if (e.timeToSampleTable.length === 0) e.timeToSampleTable.push({
				sampleCount: t,
				sampleDelta: 1
			});
			else {
				let n = g(e.timeToSampleTable);
				n.sampleCount += t;
			}
			e.timestampProcessingQueue.length = 0;
			return;
		}
		let n = e.timestampProcessingQueue, r = n.map((e) => e.timestamp).sort((e, t) => e - t), i = $(r[0], e.timescale), a;
		this.isFragmented ? e.startTimestampOffset ??= Math.min(r[0], 0) : e.startTimestampOffset ??= r[0], e.lastTimescaleUnits === null ? a = i : (D(e.lastSample), a = Math.round(e.lastTimescaleUnits) + e.lastSample.timescaleUnitsToNextSample);
		let o = 0;
		for (let t = 0; t < n.length; t++) {
			let s = n[t], c = a + $(r[t], e.timescale) - i;
			s.decodeTimestamp = c / e.timescale;
			let l = $(s.timestamp, e.timescale) - c, u = $(s.duration, e.timescale);
			if (e.lastTimescaleUnits !== null) {
				D(e.lastSample);
				let t = $(s.decodeTimestamp, e.timescale, !1), n = Math.round(t - e.lastTimescaleUnits);
				if (D(n >= 0), e.lastTimescaleUnits += n, e.lastSample.timescaleUnitsToNextSample = n, o = n, !this.isFragmented) {
					let t = g(e.timeToSampleTable);
					if (D(t), t.sampleCount === 1) {
						t.sampleDelta = n;
						let r = e.timeToSampleTable[e.timeToSampleTable.length - 2];
						r && r.sampleDelta === n && (r.sampleCount++, e.timeToSampleTable.pop(), t = r);
					} else t.sampleDelta !== n && (t.sampleCount--, e.timeToSampleTable.push(t = {
						sampleCount: 1,
						sampleDelta: n
					}));
					t.sampleDelta === u ? t.sampleCount++ : e.timeToSampleTable.push({
						sampleCount: 1,
						sampleDelta: u
					});
					let r = g(e.compositionTimeOffsetTable);
					D(r), r.sampleCompositionTimeOffset === l ? r.sampleCount++ : e.compositionTimeOffsetTable.push({
						sampleCount: 1,
						sampleCompositionTimeOffset: l
					});
				}
			} else e.lastTimescaleUnits = $(s.decodeTimestamp, e.timescale, !1), this.isFragmented || (e.timeToSampleTable.push({
				sampleCount: 1,
				sampleDelta: u
			}), e.compositionTimeOffsetTable.push({
				sampleCount: 1,
				sampleCompositionTimeOffset: l
			}));
			e.lastSample = s;
		}
		if (e.timestampProcessingQueue.length = 0, D(e.lastSample), D(e.lastTimescaleUnits !== null), t) {
			let n = $(t.timestamp, e.timescale) - Math.round(e.lastTimescaleUnits);
			e.lastSample.timescaleUnitsToNextSample = n > 0 ? n : o;
		}
	}
	async registerSample(e, t) {
		t.type === "key" && this.processTimestamps(e, t), e.timestampProcessingQueue.push(t), e.sampleQueue.push(t), await this.interleaveSamples();
	}
	async addSampleToTrack(e, t) {
		if (!this.isFragmented && (e.samples.push(t), this.fastStart === "reserve")) {
			let t = e.track.metadata.maximumPacketCount;
			if (D(t !== void 0), e.samples.length > t) throw Error(`Track #${e.track.id} has already reached the maximum packet count (${t}). Either add fewer packets or increase the maximum packet count.`);
		}
		let n = !1;
		if (!e.currentChunk) n = !0;
		else {
			e.currentChunk.startTimestamp = Math.min(e.currentChunk.startTimestamp, t.timestamp);
			let r = t.timestamp - e.currentChunk.startTimestamp;
			if (this.isFragmented) {
				let i = this.trackDatas.every((n) => {
					if (e === n) return t.type === "key";
					let r = n.sampleQueue[0];
					return r ? r.type === "key" : this.closedTracks.has(n.track);
				}), a = this.wroteFragmentedHeader || this.trackDatas.every((e) => e.startTimestampOffset !== null || this.closedTracks.has(e.track));
				r >= this.minimumFragmentDuration && i && t.timestamp > this.maxWrittenTimestamp && a && (n = !0, await this.finalizeFragment());
			} else n = r >= ib;
		}
		if (n) {
			if (!this.isFragmented) {
				let e = this.trackDatas.filter((e) => e.currentChunk && t.timestamp - e.currentChunk.startTimestamp >= ib).sort((e, t) => e.currentChunk.startTimestamp - t.currentChunk.startTimestamp);
				for (let t of e) await this.finalizeCurrentChunk(t);
			}
			e.currentChunk = {
				startTimestamp: t.timestamp,
				samples: [],
				offset: null,
				moofOffset: null
			};
		}
		D(e.currentChunk), e.currentChunk.samples.push(t), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, t.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, t.timestamp + t.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, t.timestamp));
	}
	async finalizeCurrentChunk(e) {
		D(!this.isFragmented), D(this.writer);
		let t = e.currentChunk;
		D(t), e.currentChunk = null, e.finalizedChunks.push(t);
		let n = t.samples.length;
		if (e.type === "audio" && e.info.requiresPcmTransformation && (n = t.samples.reduce((t, n) => t + $(n.duration, e.timescale), 0)), (e.compactlyCodedChunkTable.length === 0 || g(e.compactlyCodedChunkTable).samplesPerChunk !== n) && e.compactlyCodedChunkTable.push({
			firstChunk: e.finalizedChunks.length,
			samplesPerChunk: n
		}), this.fastStart === "in-memory") t.offset = 0, this.finalizedChunks.push(t);
		else {
			t.offset = this.writer.getPos();
			for (let e of t.samples) D(e.data), this.writer.write(e.data), e.data = null;
			t.samples.length = 0, await this.writer.flush();
		}
	}
	async interleaveSamples(e = !1) {
		if (e || this.allTracksAreKnown()) {
			this.fastStart === "reserve" && !this.mdat && await this.createFastStartReserveMdat();
			e: for (;;) {
				let t = null, n = 1e400;
				for (let r of this.trackDatas) {
					if (!e && r.sampleQueue.length === 0 && !this.closedTracks.has(r.track)) break e;
					r.sampleQueue.length > 0 && r.sampleQueue[0].timestamp < n && (t = r, n = r.sampleQueue[0].timestamp);
				}
				if (!t) break;
				let r = t.sampleQueue.shift();
				await this.addSampleToTrack(t, r);
			}
		}
	}
	async finalizeFragment(e = !this.isCmaf) {
		if (D(this.isFragmented), !this.wroteFragmentedHeader) {
			this.wroteFragmentedHeader = !0;
			let e = this.initBoxWriter ?? this.boxWriter;
			D(e), this.formatOptions.onMoov && e.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
			let t = T2(this);
			if (e.writeBox(t), this.formatOptions.onMoov) {
				let { data: t, start: n } = e.writer.stopTrackingWrites();
				this.formatOptions.onMoov(t, n);
			}
			if (this.isCmaf) {
				D(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new l2(this.writer);
				let e = this.boxWriter.measureBox(S2()), t = this.boxWriter.measureBox(C2(this, 0));
				this.segmentHeaderSize = e + t, this.writer.seek(this.segmentHeaderSize);
			}
		}
		D(this.writer), D(this.boxWriter);
		let t = this.trackDatas.filter((e) => e.currentChunk);
		if (t.length === 0) {
			e && await this.writer.flush();
			return;
		}
		let n = this.nextFragmentNumber++, r = x3(n, t), i = this.writer.getPos(), a = i + this.boxWriter.measureBox(r), o = a + 8, s = 1e400;
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			D(n.currentChunk), D(n.startTimestampOffset !== null), s = Math.min(s, n.currentChunk.startTimestamp), n.currentChunk.offset = o, n.currentChunk.moofOffset = i, n.currentChunk.startTimestamp -= n.startTimestampOffset;
			for (let e of n.currentChunk.samples) o += e.size, e.timestamp -= n.startTimestampOffset, e.decodeTimestamp -= n.startTimestampOffset;
		}
		let c = o - a, l = c >= 2 ** 32;
		if (l) {
			for (let e of t) e.currentChunk.offset += 8;
			c += 8;
		}
		if (g(t).currentChunk.offset - i >= 2 ** 31) throw Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");
		this.formatOptions.onMoof && this.writer.startTrackingWrites();
		let u = x3(n, t);
		if (this.boxWriter.writeBox(u), this.formatOptions.onMoof) {
			let { data: e, start: t } = this.writer.stopTrackingWrites();
			this.formatOptions.onMoof(e, t, s);
		}
		D(this.writer.getPos() === a), this.formatOptions.onMdat && this.writer.startTrackingWrites();
		let d = w2(l);
		d.size = c, this.boxWriter.writeBox(d), this.writer.seek(a + (l ? 16 : 8));
		for (let e of t) for (let t of e.currentChunk.samples) this.writer.write(t.data), t.data = null;
		if (this.formatOptions.onMdat) {
			let { data: e, start: t } = this.writer.stopTrackingWrites();
			this.formatOptions.onMdat(e, t);
		}
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (D(n.currentChunk), !this.isCmaf) {
				let t = n.currentChunk.samples.findIndex((e) => e.type === "key");
				t !== -1 && n.tfraEntries.push({
					timestamp: n.currentChunk.samples[t].timestamp,
					moofOffset: i,
					trafIndex: e,
					sampleIndex: t
				});
			}
			n.currentChunk = null;
		}
		e && await this.writer.flush();
	}
	async createFastStartReserveMdat() {
		D(this.writer), D(this.boxWriter), this.ensureOneEnabledTrack();
		let e = T2(this), t = this.boxWriter.measureBox(e) + this.computeSampleTableSizeUpperBound() + 4096;
		D(this.ftypSize !== null), this.writer.seek(this.ftypSize + t), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = w2(!0), this.boxWriter.writeBox(this.mdat);
	}
	computeSampleTableSizeUpperBound() {
		D(this.fastStart === "reserve");
		let e = 0;
		for (let t of this.trackDatas) {
			let n = t.track.metadata.maximumPacketCount;
			D(n !== void 0), e += 8 * Math.ceil(2 / 3 * n), e += 4 * n, e += 8 * Math.ceil(2 / 3 * n), e += 12 * Math.ceil(2 / 3 * n), e += 4 * n, e += 8 * n, t.type === "audio" && (e += 2 * n, e += 8 * n);
		}
		return e;
	}
	async onTrackClose(e) {
		let t = await this.mutex.acquire();
		try {
			let t = this.trackDatas.find((t) => t.track === e);
			t?.type === "subtitle" && e.source._codec === "webvtt" && await this.processWebVTTCues(t, 1e400), t?.type === "audio" && t.info.pendingEac3Packets.length > 0 && await this.writePendingEac3Packets(t), this.closedTracks.add(e), t && this.processTimestamps(t), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveSamples();
		} finally {
			t();
		}
	}
	ensureOneEnabledTrack() {
		for (let e of [
			"video",
			"audio",
			"subtitle"
		]) {
			let t = this.trackDatas.filter((t) => t.type === e);
			if (t.length !== 0 && !t.some((e) => e.track.metadata.disposition?.default !== !1)) {
				let e = t[0];
				e.track.metadata.disposition = {
					...e.track.metadata.disposition,
					default: !0
				};
			}
		}
	}
	async forceFragmentFinalization() {
		D(this.isFragmented);
		let e = await this.mutex.acquire();
		try {
			for (let e of this.trackDatas) e.type === "subtitle" && e.track.source._codec === "webvtt" && await this.processWebVTTCues(e, 1e400), this.processTimestamps(e);
			await this.interleaveSamples(!0), await this.finalizeFragment();
		} finally {
			e();
		}
	}
	async writePendingEac3Packets(e) {
		let t = e.info.pendingEac3Packets.map((e) => e.packet);
		e.info.pendingEac3Packets.length = 0;
		let n = t[0].data;
		if (t.length > 1) {
			n = new Uint8Array(t.reduce((e, t) => e + t.data.byteLength, 0));
			let e = 0;
			for (let r of t) n.set(r.data, e), e += r.data.byteLength;
		}
		let r = t.reduce((e, t) => e + t.duration, 0), i = this.createSampleForTrack(e, n, t[0].timestamp, r, "key", 0);
		await this.registerSample(e, i);
	}
	async finalize() {
		let e = await this.mutex.acquire();
		this.allTracksKnown.resolve(), this.ensureOneEnabledTrack();
		for (let e of this.trackDatas) e.type === "subtitle" && e.track.source._codec === "webvtt" && await this.processWebVTTCues(e, 1e400), e.type === "audio" && e.info.pendingEac3Packets.length > 0 && await this.writePendingEac3Packets(e), this.closedTracks.add(e.track), this.processTimestamps(e);
		if (await this.interleaveSamples(!0), this.isFragmented) await this.finalizeFragment(!1);
		else {
			let e = this.trackDatas.filter((e) => e.currentChunk).sort((e, t) => e.currentChunk.startTimestamp - t.currentChunk.startTimestamp);
			for (let t of e) await this.finalizeCurrentChunk(t);
			for (let e of this.trackDatas) {
				let t = ob(e);
				if (t > 0) {
					let n = 0;
					for (let t of e.samples) n += t.size;
					e.avgBitrate = Math.round(8 * n / t);
				} else e.avgBitrate = 0;
				let n = 0, r = 0, i = 0;
				for (let t = 0; t < e.samples.length; t++) {
					let a = e.samples[t];
					for (r += a.size; a.decodeTimestamp - e.samples[n].decodeTimestamp >= 1;) r -= e.samples[n].size, n++;
					i = Math.max(i, r);
				}
				if (e.maxBitrate = 8 * i, e.startTimestampOffset !== null) for (let t = 0; t < e.samples.length; t++) {
					let n = e.samples[t];
					n.timestamp -= e.startTimestampOffset, n.decodeTimestamp -= e.startTimestampOffset;
				}
			}
		}
		if (D(this.writer), D(this.boxWriter), this.fastStart === "in-memory") {
			this.mdat = w2(!1);
			let e, t = null;
			for (;;) {
				let n = this.boxWriter.measureBox(T2(this)), r = this.boxWriter.measureBox(this.mdat), i = n + r;
				if (i === t) break;
				t = i, e = r;
				let a = this.writer.getPos() + i;
				for (let t of this.finalizedChunks) {
					t.offset = a;
					for (let { data: n } of t.samples) D(n), a += n.byteLength, e += n.byteLength;
				}
				e >= 2 ** 32 && (this.mdat.largeSize = !0);
			}
			this.formatOptions.onMoov && this.writer.startTrackingWrites();
			let n = T2(this);
			if (this.boxWriter.writeBox(n), this.formatOptions.onMoov) {
				let { data: e, start: t } = this.writer.stopTrackingWrites();
				this.formatOptions.onMoov(e, t);
			}
			this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = e, this.boxWriter.writeBox(this.mdat);
			for (let e of this.finalizedChunks) {
				for (let t of e.samples) D(t.data), this.writer.write(t.data), t.data = null;
				await this.writer.flush();
			}
			if (this.formatOptions.onMdat) {
				let { data: e, start: t } = this.writer.stopTrackingWrites();
				this.formatOptions.onMdat(e, t);
			}
		} else if (this.isFragmented) {
			if (this.isCmaf) {
				let e = this.segmentHeaderSize === null ? 0 : this.writer.getPos() - this.segmentHeaderSize;
				if (e >= 2 ** 31) throw Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");
				this.writer.seek(0), this.boxWriter.writeBox(S2()), this.boxWriter.writeBox(C2(this, e));
			} else {
				let e = this.writer.getPos(), t = ((e) => Z("mfra", void 0, [...e.map(t6), n6()]))(this.trackDatas);
				this.boxWriter.writeBox(t);
				let n = this.writer.getPos() - e;
				this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(n);
			}
		} else {
			D(this.mdat);
			let e = this.boxWriter.offsets.get(this.mdat);
			D(e !== void 0);
			let t = this.writer.getPos() - e;
			if (this.mdat.size = t, this.mdat.largeSize = t >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
				let { data: e, start: t } = this.writer.stopTrackingWrites();
				this.formatOptions.onMdat(e, t);
			}
			let n = T2(this);
			if (this.fastStart === "reserve") {
				D(this.ftypSize !== null);
				let e = this.boxWriter.offsets.get(this.mdat) - this.ftypSize, t = this.boxWriter.measureBox(n);
				if (t + 8 > e) throw Error(`The moov box (${t} bytes) plus a free box (8 bytes) exceed the space reserved for them (${e} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);
				this.writer.seek(this.ftypSize + t), this.boxWriter.writeBox(((e) => ({
					type: "free",
					size: e
				}))(e - t)), this.writer.seek(this.ftypSize);
			}
			if (this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(n), this.formatOptions.onMoov) {
				let { data: e, start: t } = this.writer.stopTrackingWrites();
				this.formatOptions.onMoov(e, t);
			}
		}
		e();
	}
}, cb = class {
	get supportsVideoRotationMetadata() {
		return this.supportsVideoTransformationMetadata;
	}
	get requiresMaximumPacketCount() {
		return !1;
	}
	getSupportedVideoCodecs() {
		return this.getSupportedCodecs().filter((e) => bv.includes(e));
	}
	getSupportedAudioCodecs() {
		return this.getSupportedCodecs().filter((e) => Cv.includes(e));
	}
	getSupportedSubtitleCodecs() {
		return this.getSupportedCodecs().filter((e) => wv.includes(e));
	}
	_codecUnsupportedHint(e) {
		return "";
	}
	_isFragmentedIsobmff() {
		return !1;
	}
	_withoutXingHeader() {
		return this;
	}
}, lb = class extends cb {
	constructor(e = {}) {
		if (!e || typeof e != "object") throw TypeError("options must be an object.");
		if (e.fastStart !== void 0 && ![
			!1,
			"in-memory",
			"reserve",
			"fragmented"
		].includes(e.fastStart)) throw TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
		if (e.minimumFragmentDuration !== void 0 && (!nn(e.minimumFragmentDuration) || e.minimumFragmentDuration < 0)) throw TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
		if (e.onFtyp !== void 0 && typeof e.onFtyp != "function") throw TypeError("options.onFtyp, when provided, must be a function.");
		if (e.onMoov !== void 0 && typeof e.onMoov != "function") throw TypeError("options.onMoov, when provided, must be a function.");
		if (e.onMdat !== void 0 && typeof e.onMdat != "function") throw TypeError("options.onMdat, when provided, must be a function.");
		if (e.onMoof !== void 0 && typeof e.onMoof != "function") throw TypeError("options.onMoof, when provided, must be a function.");
		if (e.metadataFormat !== void 0 && ![
			"mdir",
			"mdta",
			"udta",
			"auto"
		].includes(e.metadataFormat)) throw TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
		super(), this._options = e;
	}
	getSupportedTrackCounts() {
		let e = 2 ** 32 - 1;
		return {
			video: {
				min: 0,
				max: e
			},
			audio: {
				min: 0,
				max: e
			},
			subtitle: {
				min: 0,
				max: e
			},
			total: {
				min: 0,
				max: e
			}
		};
	}
	get supportsVideoTransformationMetadata() {
		return !0;
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
	get negativeTimestampSupport() {
		return "full";
	}
	get requiresMaximumPacketCount() {
		return this._options.fastStart === "reserve";
	}
	_createMuxer(e) {
		return new sb(e, this);
	}
	_isFragmentedIsobmff() {
		return this._options.fastStart === "fragmented";
	}
}, ub = class extends lb {
	constructor(e) {
		super(e);
	}
	get _name() {
		return "MP4";
	}
	get fileExtension() {
		return ".mp4";
	}
	get mimeType() {
		return "video/mp4";
	}
	getSupportedCodecs() {
		return [
			...bv,
			...Sv,
			"pcm-s16",
			"pcm-s16be",
			"pcm-s24",
			"pcm-s24be",
			"pcm-s32",
			"pcm-s32be",
			"pcm-f32",
			"pcm-f32be",
			"pcm-f64",
			"pcm-f64be",
			...wv
		];
	}
	_codecUnsupportedHint(e) {
		return new fb().getSupportedCodecs().includes(e) ? " Switching to MOV will grant support for this codec." : "";
	}
}, db = class extends lb {
	constructor(e) {
		super(e);
	}
	get _name() {
		return "CMAF";
	}
	get fileExtension() {
		return ".m4s";
	}
	get mimeType() {
		return "video/mp4";
	}
	getSupportedCodecs() {
		return [
			...bv,
			...Sv,
			"pcm-s16",
			"pcm-s16be",
			"pcm-s24",
			"pcm-s24be",
			"pcm-s32",
			"pcm-s32be",
			"pcm-f32",
			"pcm-f32be",
			"pcm-f64",
			"pcm-f64be",
			...wv
		];
	}
}, fb = class extends lb {
	constructor(e) {
		super(e);
	}
	get _name() {
		return "MOV";
	}
	get fileExtension() {
		return ".mov";
	}
	get mimeType() {
		return "video/quicktime";
	}
	getSupportedCodecs() {
		return [...bv, ...Cv];
	}
	_codecUnsupportedHint(e) {
		return new ub().getSupportedCodecs().includes(e) ? " Switching to MP4 will grant support for this codec." : "";
	}
}, pb = class extends cb {
	_createMuxer(e) {
		return new c2(e);
	}
	get _name() {
		return "Null";
	}
	getSupportedTrackCounts() {
		return {
			video: {
				min: 0,
				max: 1e400
			},
			audio: {
				min: 0,
				max: 1e400
			},
			subtitle: {
				min: 0,
				max: 1e400
			},
			total: {
				min: 0,
				max: 1e400
			}
		};
	}
	get fileExtension() {
		return "";
	}
	get mimeType() {
		return "application/x-black-hole";
	}
	getSupportedCodecs() {
		return [
			...bv,
			...Cv,
			...wv
		];
	}
	get supportsVideoTransformationMetadata() {
		return !0;
	}
	get supportsTimestampedMediaData() {
		return !0;
	}
	get negativeTimestampSupport() {
		return "full";
	}
}, mb = [
	"video",
	"audio",
	"subtitle"
], hb = class e {
	constructor(e, t, n, r, i) {
		this.id = e, this.output = t, this.type = n, this.source = r, this.metadata = i;
	}
	isVideoTrack() {
		return this.type === "video";
	}
	isAudioTrack() {
		return this.type === "audio";
	}
	isSubtitleTrack() {
		return this.type === "subtitle";
	}
	canBePairedWith(t) {
		if (!(t instanceof e)) throw TypeError("other must be an OutputTrack.");
		if (this === t) return !1;
		let n = pn(this.metadata.group), r = pn(t.metadata.group);
		for (let e of n) if (this.type !== t.type && r.some((t) => e === t) || r.some((t) => e._pairedGroups.has(t))) return !0;
		return !1;
	}
}, gb = class extends hb {
	constructor(e, t, n, r) {
		super(e, t, "video", n, r);
	}
}, _b = class extends hb {
	constructor(e, t, n, r) {
		super(e, t, "audio", n, r);
	}
}, vb = class extends hb {
	constructor(e, t, n, r) {
		super(e, t, "subtitle", n, r);
	}
}, yb = class e {
	constructor() {
		this._pairedGroups = /* @__PURE__ */ new Set();
	}
	pairWith(t) {
		if (!(t instanceof e)) throw TypeError("other must be an OutputTrackGroup.");
		if (this === t) throw TypeError("Cannot pair a group with itself.");
		this._pairedGroups.add(t), t._pairedGroups.add(this);
	}
}, bb = (e) => {
	if (!e || typeof e != "object") throw TypeError("metadata must be an object.");
	if (e.languageCode !== void 0 && !ct(e.languageCode)) throw TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
	if (e.name !== void 0 && typeof e.name != "string") throw TypeError("metadata.name, when provided, must be a string.");
	if (e.disposition !== void 0 && Tn(e.disposition), e.maximumPacketCount !== void 0 && (!Number.isInteger(e.maximumPacketCount) || e.maximumPacketCount < 0)) throw TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
	if (e.bitrate !== void 0 && (!Number.isFinite(e.bitrate) || e.bitrate < 0)) throw TypeError("metadata.bitrate, when provided, must be a non-negative number.");
	if (e.averageBitrate !== void 0 && (!Number.isFinite(e.averageBitrate) || e.averageBitrate < 0)) throw TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
	if (e.group !== void 0 && !(e.group instanceof yb) && (!Array.isArray(e.group) || e.group.some((e) => !(e instanceof yb)))) throw TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.");
}, xb = class extends mn {
	get target() {
		let e = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
		if (this._rootTargetPromise) throw TypeError(e);
		let t = this._getRootTarget();
		if (M(t)) throw t.catch(() => {}), TypeError(e);
		return t;
	}
	constructor(e) {
		if (super(), this.state = "pending", this.defaultTrackGroup = new yb(), this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = /* @__PURE__ */ new Set(), this._targetsClosed = !1, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._canceled = k(), this._finalizePromise = null, this._mutex = new de(), this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !e || typeof e != "object") throw TypeError("options must be an object.");
		if (!(e.format instanceof cb)) throw TypeError("options.format must be an OutputFormat.");
		if (!(e.target instanceof C6 || e.target instanceof nb)) throw TypeError("options.target must be a Target or a PathedTarget.");
		if (e.target instanceof C6 && this._rememberTarget(e.target), e.initTarget !== void 0 && !(e.initTarget instanceof C6) && typeof e.initTarget != "function") throw Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
		if (e.onFinalize !== void 0 && typeof e.onFinalize != "function") throw TypeError("options.onFinalize, when provided, must be a function.");
		this.format = e.format, this._target = e.target, this._onFinalize = e.onFinalize ?? null, this._initTarget = e.initTarget ?? null, this._initTarget instanceof C6 && this._rememberTarget(this._initTarget), this._muxer = e.format._createMuxer(this);
	}
	_getTargetValidated(e) {
		D(this._target instanceof nb);
		let t = this._target.getTarget(e), n = (e) => {
			if (!(e instanceof C6)) throw TypeError("getTarget must return a Target.");
			return e;
		};
		return M(t) ? t.then(n) : n(t);
	}
	async _getTarget(e) {
		D(this._target instanceof nb);
		let t = await this._getTargetValidated(e);
		if (this._emit("target", {
			target: t,
			request: e,
			isRoot: e.isRoot
		}), this._targetsClosed) throw await t._close(), Error(this.state === "canceled" ? "Output has been canceled." : "Output has already been finalized.");
		return this._rememberTarget(t), t;
	}
	_rememberTarget(e) {
		this._unfinalizedTargets.add(e), e.on("finalized", () => this._unfinalizedTargets.delete(e), { once: !0 });
	}
	async _getInitTarget() {
		if (D(this._initTarget !== null), this._initTarget instanceof C6) return this._initTarget;
		let e = await this._initTarget();
		if (!(e instanceof C6)) throw TypeError("initTarget must return or resolve to a Target.");
		return this._targetsClosed ? await e._close() : this._rememberTarget(e), e;
	}
	_hasInitTarget() {
		return this._initTarget !== null;
	}
	_getRootTarget() {
		if (this._rootTarget) return this._rootTarget;
		if (this._rootTargetPromise) return this._rootTargetPromise;
		if (this._target instanceof C6) return this._emit("target", {
			target: this._target,
			request: null,
			isRoot: !0
		}), this._rootTarget = this._target, this._target;
		let e = {
			path: this._target.rootPath,
			isRoot: !0,
			mimeType: this.format.mimeType
		}, t = this._getTargetValidated(e), n = (t) => (this._targetsClosed ? t._close().catch(() => {}) : this._rememberTarget(t), this._emit("target", {
			target: t,
			request: e,
			isRoot: !0
		}), this._rootTarget = t, t);
		return M(t) ? this._rootTargetPromise = t.then(n) : n(t);
	}
	_getRootWriter(e) {
		return this._rootWriterPromise ??= (async () => {
			let t = await this._getRootTarget(), n = new S6(t, typeof e == "boolean" ? e : e(t));
			return n.start(), n;
		})();
	}
	addVideoTrack(e, t = {}) {
		if (!(e instanceof ev)) throw TypeError("source must be a VideoSource.");
		if (bb(t), t.rotation !== void 0 && ![
			0,
			90,
			180,
			270
		].includes(t.rotation)) throw TypeError(`Invalid video rotation: ${t.rotation}. Has to be 0, 90, 180 or 270.`);
		if (t.flip !== void 0 && typeof t.flip != "boolean") throw TypeError("metadata.flip, when provided, must be a boolean.");
		if (t.transformationMatrix !== void 0 && (!Array.isArray(t.transformationMatrix) || t.transformationMatrix.length !== 9 || !t.transformationMatrix.every((e) => Number.isFinite(e)))) throw TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
		if (t.frameRate !== void 0 && (!Number.isFinite(t.frameRate) || t.frameRate <= 0)) throw TypeError(`Invalid video frame rate: ${t.frameRate}. Must be a positive number.`);
		if (t.hasOnlyKeyPackets !== void 0 && typeof t.hasOnlyKeyPackets != "boolean") throw TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
		if (t.canBeTransparent !== void 0 && typeof t.canBeTransparent != "boolean") throw TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
		if (t.decoderConfig !== void 0 && n2({ decoderConfig: t.decoderConfig }, e._codec), t.primingPacket !== void 0) {
			if (!(t.primingPacket instanceof F)) throw TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
			if (t.decoderConfig === void 0) throw TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.");
		}
		let n = { ...t };
		return n.group ??= this.defaultTrackGroup, this._addTrack(new gb(this.tracks.length + 1, this, e, n));
	}
	addAudioTrack(e, t = {}) {
		if (!(e instanceof lv)) throw TypeError("source must be an AudioSource.");
		if (bb(t), t.decoderConfig !== void 0 && i2({ decoderConfig: t.decoderConfig }, e._codec), t.primingPacket !== void 0) {
			if (!(t.primingPacket instanceof F)) throw TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
			if (t.decoderConfig === void 0) throw TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.");
		}
		let n = { ...t };
		return n.group ??= this.defaultTrackGroup, this._addTrack(new _b(this.tracks.length + 1, this, e, n));
	}
	addSubtitleTrack(e, t = {}) {
		if (!(e instanceof yv)) throw TypeError("source must be a SubtitleSource.");
		bb(t);
		let n = { ...t };
		return n.group ??= this.defaultTrackGroup, this._addTrack(new vb(this.tracks.length + 1, this, e, n));
	}
	setMetadataTags(e) {
		if (Cn(e), this.state !== "pending") throw Error("Cannot set metadata tags after output has been started or canceled.");
		this._metadataTags = e;
	}
	_addTrack(e) {
		if (this.state !== "pending") throw Error("Cannot add track after output has been started or canceled.");
		if (e.source._connectedTrack) throw Error("Source is already used for a track.");
		let t = this.format.getSupportedTrackCounts(), n = this.tracks.reduce((t, n) => t + +(n.type === e.type), 0), r = t[e.type].max;
		if (n === r) throw Error(r === 0 ? `${this.format._name} does not support ${e.type} tracks.` : `${this.format._name} does not support more than ${r} ${e.type} track${r === 1 ? "" : "s"}.`);
		let i = t.total.max;
		if (this.tracks.length === i) throw Error(`${this.format._name} does not support more than ${i} track${i === 1 ? "" : "s"} in total.`);
		if (e.isVideoTrack()) {
			let t = this.format.getSupportedVideoCodecs();
			if (t.length === 0) throw Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(e.source._codec));
			if (!t.includes(e.source._codec)) throw Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${t.map((e) => `'${e}'`).join(", ")}.` + this.format._codecUnsupportedHint(e.source._codec));
		} else if (e.isAudioTrack()) {
			let t = this.format.getSupportedAudioCodecs();
			if (t.length === 0) throw Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(e.source._codec));
			if (!t.includes(e.source._codec)) throw Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${t.map((e) => `'${e}'`).join(", ")}.` + this.format._codecUnsupportedHint(e.source._codec));
		} else if (e.isSubtitleTrack()) {
			let t = this.format.getSupportedSubtitleCodecs();
			if (t.length === 0) throw Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(e.source._codec));
			if (!t.includes(e.source._codec)) throw Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${t.map((e) => `'${e}'`).join(", ")}.` + this.format._codecUnsupportedHint(e.source._codec));
		}
		return this.tracks.push(e), e.source._connectedTrack = e, e;
	}
	hasEnoughTracks() {
		let e = this.format.getSupportedTrackCounts();
		for (let t of mb) if (this.tracks.reduce((e, n) => e + +(n.type === t), 0) < e[t].min) return !1;
		let t = e.total.min;
		return !(this.tracks.length < t);
	}
	async start() {
		let e = this.format.getSupportedTrackCounts();
		for (let t of mb) {
			let n = this.tracks.reduce((e, n) => e + +(n.type === t), 0), r = e[t].min;
			if (n < r) throw Error(r === e[t].max ? `${this.format._name} requires exactly ${r} ${t} track${r === 1 ? "" : "s"}.` : `${this.format._name} requires at least ${r} ${t} track${r === 1 ? "" : "s"}.`);
		}
		let t = e.total.min;
		if (this.tracks.length < t) throw Error(t === e.total.max ? `${this.format._name} requires exactly ${t} track${t === 1 ? "" : "s"}.` : `${this.format._name} requires at least ${t} track${t === 1 ? "" : "s"}.`);
		if (this._cancelPromise || this.state === "canceled") throw Error("Output has been canceled.");
		return this._startPromise ? (N._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
			this.state = "started";
			let e = this._mutex.acquire();
			try {
				try {
					await this._muxer.start();
					let e = this.tracks.map((e) => e.source._start());
					await Promise.all(e);
				} finally {
					(await e)();
				}
			} catch (e) {
				throw await this.cancel(), e;
			}
		})();
	}
	getMimeType() {
		return Promise.race([this._muxer.getMimeType(), this._canceled.promise.then(() => {
			throw Error("Output has been canceled.");
		})]);
	}
	async cancel() {
		if (this._cancelPromise || this.state === "canceled") return this._cancelPromise ?? void 0;
		if (this.state === "finalized") N._warn("Output has already been finalized.");
		else return this._finalizePromise ? this._finalizePromise.catch(() => {}) : this._cancelPromise = (async () => {
			let e = await this._mutex.acquire();
			try {
				this.state = "canceled", this._canceled.resolve();
				let e = this.tracks.map((e) => e.source._flushOrWaitForOngoingClose(!0).catch(() => {}));
				await Promise.all(e), this._targetsClosed = !0, await Promise.all([...this._unfinalizedTargets].map((e) => e._close().catch(() => {}))), this._unfinalizedTargets.clear();
			} finally {
				e();
			}
		})();
	}
	async finalize() {
		if (this.state === "pending") throw Error("Cannot finalize before starting.");
		if (this._cancelPromise || this.state === "canceled") throw Error("Cannot finalize after canceling.");
		return this._finalizePromise ? (N._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
			let e = await this._mutex.acquire();
			try {
				this.state = "finalizing";
				let e = this.tracks.map((e) => e.source._flushOrWaitForOngoingClose(!1));
				if (await Promise.all(e), await this._muxer.finalize(), this._rootWriterPromise) {
					let e = await this._rootWriterPromise;
					e.finalized || (await e.flush(), await e.finalize());
				}
				this._onFinalize && await this._onFinalize(), this.state = "finalized";
			} catch (e) {
				throw this.state = "canceled", this._canceled.resolve(), e;
			} finally {
				this._targetsClosed = !0, await Promise.all([...this._unfinalizedTargets].map((e) => e._close().catch(() => {}))), this._unfinalizedTargets.clear(), e();
			}
		})();
	}
}, Sb = function(e, t, n) {
	if (t != null) {
		if (typeof t != "object" && typeof t != "function") throw TypeError("Object expected.");
		var r, i;
		if (n) {
			if (!Symbol.asyncDispose) throw TypeError("Symbol.asyncDispose is not defined.");
			r = t[Symbol.asyncDispose];
		}
		if (r === void 0) {
			if (!Symbol.dispose) throw TypeError("Symbol.dispose is not defined.");
			r = t[Symbol.dispose], n && (i = r);
		}
		if (typeof r != "function") throw TypeError("Object not disposable.");
		i && (r = function() {
			try {
				i.call(this);
			} catch (e) {
				return Promise.reject(e);
			}
		}), e.stack.push({
			value: t,
			dispose: r,
			async: n
		});
	} else n && e.stack.push({ async: !0 });
	return t;
}, Cb = (function(e) {
	return function(t) {
		function n(n) {
			t.error = t.hasError ? new e(n, t.error, "An error was suppressed during disposal.") : n, t.hasError = !0;
		}
		var r, i = 0;
		function a() {
			for (; r = t.stack.pop();) try {
				if (!r.async && i === 1) return i = 0, t.stack.push(r), Promise.resolve().then(a);
				if (r.dispose) {
					var e = r.dispose.call(r.value);
					if (r.async) return i |= 2, Promise.resolve(e).then(a, function(e) {
						return n(e), a();
					});
				} else i |= 1;
			} catch (e) {
				n(e);
			}
			if (i === 1) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
			if (t.hasError) throw t.error;
		}
		return a();
	};
})(typeof SuppressedError == "function" ? SuppressedError : function(e, t, n) {
	var r = Error(n);
	return r.name = "SuppressedError", r.error = e, r.suppressed = t, r;
}), wb = (e) => {
	if (!e || typeof e != "object") throw TypeError("options.video, when provided, must be an object.");
	if (e?.discard !== void 0 && typeof e.discard != "boolean") throw TypeError("options.video.discard, when provided, must be a boolean.");
	if (e?.forceTranscode !== void 0 && typeof e.forceTranscode != "boolean") throw TypeError("options.video.forceTranscode, when provided, must be a boolean.");
	if (e?.codec !== void 0 && !bv.includes(e.codec)) throw TypeError(`options.video.codec, when provided, must be one of: ${bv.join(", ")}.`);
	let t = e?.bitrate;
	if (e?.quality !== void 0 && !(e.quality instanceof R)) throw TypeError("options.video.quality, when provided, must be a Quality.");
	if (e?.quality !== void 0 && t !== void 0) throw TypeError("options.video.quality and options.video.bitrate cannot both be provided.");
	if (t !== void 0 && !(t instanceof R) && (!Number.isInteger(t) || t <= 0)) throw TypeError("options.video.bitrate, when provided, must be a positive integer or a quality.");
	if (e?.width !== void 0 && (!Number.isInteger(e.width) || e.width <= 0)) throw TypeError("options.video.width, when provided, must be a positive integer.");
	if (e?.height !== void 0 && (!Number.isInteger(e.height) || e.height <= 0)) throw TypeError("options.video.height, when provided, must be a positive integer.");
	if (e?.fit !== void 0 && ![
		"fill",
		"contain",
		"cover"
	].includes(e.fit)) throw TypeError("options.video.fit, when provided, must be one of 'fill', 'contain', or 'cover'.");
	if (e?.width !== void 0 && e.height !== void 0 && e.fit === void 0) throw TypeError("When both options.video.width and options.video.height are provided, options.video.fit must also be provided.");
	if (e?.rotate !== void 0 && ![
		0,
		90,
		180,
		270
	].includes(e.rotate)) throw TypeError("options.video.rotate, when provided, must be 0, 90, 180 or 270.");
	if (e?.flip !== void 0 && typeof e.flip != "boolean") throw TypeError("options.video.flip, when provided, must be a boolean.");
	if (e?.allowTransformationMetadata !== void 0 && typeof e.allowTransformationMetadata != "boolean") throw TypeError("options.video.allowTransformationMetadata, when provided, must be a boolean.");
	if (e?.allowRotationMetadata !== void 0 && typeof e.allowRotationMetadata != "boolean") throw TypeError("options.video.allowRotationMetadata, when provided, must be a boolean.");
	if (e?.crop !== void 0 && Ef(e.crop, "options.video."), e?.frameRate !== void 0 && (!Number.isFinite(e.frameRate) || e.frameRate <= 0)) throw TypeError("options.video.frameRate, when provided, must be a finite positive number.");
	if (e?.alpha !== void 0 && !["discard", "keep"].includes(e.alpha)) throw TypeError("options.video.alpha, when provided, must be either 'discard' or 'keep'.");
	if (e?.keyFrameInterval !== void 0 && (!Number.isFinite(e.keyFrameInterval) || e.keyFrameInterval < 0)) throw TypeError("options.video.keyFrameInterval, when provided, must be a non-negative number.");
	if (e?.process !== void 0 && typeof e.process != "function") throw TypeError("options.video.process, when provided, must be a function.");
	if (e?.processedWidth !== void 0 && (!Number.isInteger(e.processedWidth) || e.processedWidth <= 0)) throw TypeError("options.video.processedWidth, when provided, must be a positive integer.");
	if (e?.processedHeight !== void 0 && (!Number.isInteger(e.processedHeight) || e.processedHeight <= 0)) throw TypeError("options.video.processedHeight, when provided, must be a positive integer.");
	if (e?.hardwareAcceleration !== void 0 && ![
		"no-preference",
		"prefer-hardware",
		"prefer-software"
	].includes(e.hardwareAcceleration)) throw TypeError("options.video.hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
	if (e?.group !== void 0 && !(e.group instanceof yb || Array.isArray(e.group) && e.group.every((e) => e instanceof yb))) throw TypeError("options.video.group, when provided, must be an OutputTrackGroup or an array of OutputTrackGroups.");
	if (e?.maximumPacketCount !== void 0 && (!Number.isInteger(e.maximumPacketCount) || e.maximumPacketCount < 0)) throw TypeError("options.video.maximumPacketCount, when provided, must be a non-negative integer.");
}, Tb = (e) => {
	if (!e || typeof e != "object") throw TypeError("options.audio, when provided, must be an object.");
	if (e?.discard !== void 0 && typeof e.discard != "boolean") throw TypeError("options.audio.discard, when provided, must be a boolean.");
	if (e?.forceTranscode !== void 0 && typeof e.forceTranscode != "boolean") throw TypeError("options.audio.forceTranscode, when provided, must be a boolean.");
	if (e?.codec !== void 0 && !Cv.includes(e.codec)) throw TypeError(`options.audio.codec, when provided, must be one of: ${Cv.join(", ")}.`);
	let t = e?.bitrate;
	if (e?.quality !== void 0 && !(e.quality instanceof R)) throw TypeError("options.audio.quality, when provided, must be a Quality.");
	if (e?.quality !== void 0 && t !== void 0) throw TypeError("options.audio.quality and options.audio.bitrate cannot both be provided.");
	if (t !== void 0 && !(t instanceof R) && (!Number.isInteger(t) || t <= 0)) throw TypeError("options.audio.bitrate, when provided, must be a positive integer or a quality.");
	if (e?.numberOfChannels !== void 0 && (!Number.isInteger(e.numberOfChannels) || e.numberOfChannels <= 0)) throw TypeError("options.audio.numberOfChannels, when provided, must be a positive integer.");
	if (e?.sampleRate !== void 0 && (!Number.isInteger(e.sampleRate) || e.sampleRate <= 0)) throw TypeError("options.audio.sampleRate, when provided, must be a positive integer.");
	if (e?.sampleFormat !== void 0 && ![
		"u8",
		"s16",
		"s32",
		"f32"
	].includes(e.sampleFormat)) throw TypeError("options.audio.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
	if (e?.process !== void 0 && typeof e.process != "function") throw TypeError("options.audio.process, when provided, must be a function.");
	if (e?.processedNumberOfChannels !== void 0 && (!Number.isInteger(e.processedNumberOfChannels) || e.processedNumberOfChannels <= 0)) throw TypeError("options.audio.processedNumberOfChannels, when provided, must be a positive integer.");
	if (e?.processedSampleRate !== void 0 && (!Number.isInteger(e.processedSampleRate) || e.processedSampleRate <= 0)) throw TypeError("options.audio.processedSampleRate, when provided, must be a positive integer.");
	if (e?.group !== void 0 && !(e.group instanceof yb || Array.isArray(e.group) && e.group.every((e) => e instanceof yb))) throw TypeError("options.audio.group, when provided, must be an OutputTrackGroup or an array of OutputTrackGroups.");
	if (e?.maximumPacketCount !== void 0 && (!Number.isInteger(e.maximumPacketCount) || e.maximumPacketCount < 0)) throw TypeError("options.audio.maximumPacketCount, when provided, must be a non-negative integer.");
}, Eb = 2, e8 = 48e3, t8 = 256, n8 = class e {
	get state() {
		return this._state;
	}
	static async init(t) {
		let n = new e(t);
		return await n._init(), n;
	}
	constructor(e) {
		if (this._state = "idle", this._timestampOffset = 0, this._timestampOffsetAdjusted = !1, this._copyTimestampPossible = /* @__PURE__ */ new Map(), this._copyStartPackets = /* @__PURE__ */ new Map(), this._trackDurations = /* @__PURE__ */ new Map(), this._nextOutputTrackId = 0, this._outputTrackIds = [], this._outputOwnTrackGroups = [], this._trackPumps = [], this._composable = !1, this._executed = !1, this._executionUntil = 1e400, this._pauseRequested = !1, this._synchronizer = new a8(this), this._totalDuration = null, this._maxTimestamps = /* @__PURE__ */ new Map(), this.onProgress = void 0, this._computeProgress = !1, this._lastProgress = 0, this._lastProcessedTime = 0, this.isValid = !1, this.utilizedTracks = [], this.discardedTracks = [], !e || typeof e != "object") throw TypeError("options must be an object.");
		if (!(e.input instanceof Eh)) throw TypeError("options.input must be an Input.");
		if (!(e.output instanceof xb)) throw TypeError("options.output must be an Output.");
		if (e.tracks !== void 0 && e.tracks !== "all" && e.tracks !== "primary") throw TypeError("options.tracks, when provided, must be either 'all' or 'primary'.");
		if (e.composable !== void 0 && typeof e.composable != "boolean") throw TypeError("options.composable, when provided, must be a boolean.");
		if (e.copy !== void 0 && e.copy !== !1) {
			if (!e.copy || typeof e.copy != "object") throw TypeError("options.copy, when provided, must be an object or false.");
			if (e.copy.mode !== void 0 && !["forced", "preferred"].includes(e.copy.mode)) throw TypeError("options.copy.mode, when provided, must be 'forced' or 'preferred'.");
			if (e.copy.shiftTolerance !== void 0 && (!nn(e.copy.shiftTolerance) || e.copy.shiftTolerance < 0)) throw TypeError("options.copy.shiftTolerance, when provided, must be a non-negative number.");
			if (e.copy.boundaryPolicy !== void 0 && !["expand", "shrink"].includes(e.copy.boundaryPolicy)) throw TypeError("options.copy.boundaryPolicy, when provided, must be 'expand' or 'shrink'.");
			if (e.copy.boundaryTolerance !== void 0 && (!nn(e.copy.boundaryTolerance) || e.copy.boundaryTolerance < 0)) throw TypeError("options.copy.boundaryTolerance, when provided, must be a non-negative number.");
		}
		let t = e.composable ?? !1;
		if (t) {
			if (e.tags !== void 0) throw TypeError("options.tags cannot be set by a composable conversion; set metadata directly on the output instead.");
			if (e.output.state !== "pending") throw TypeError("options.output must not have been started yet.");
		} else if (e.output.tracks.length > 0 || Object.keys(e.output._metadataTags).length > 0 || e.output.state !== "pending") throw TypeError("options.output must be fresh: no tracks or metadata tags added and not started.");
		if (e.video !== void 0 && typeof e.video != "function") {
			if (Array.isArray(e.video)) for (let t of e.video) wb(t);
			else wb(e.video);
		}
		if (e.audio !== void 0 && typeof e.audio != "function") {
			if (Array.isArray(e.audio)) for (let t of e.audio) Tb(t);
			else Tb(e.audio);
		}
		if (e.trim !== void 0 && (!e.trim || typeof e.trim != "object")) throw TypeError("options.trim, when provided, must be an object.");
		if (e.trim?.start !== void 0 && !Number.isFinite(e.trim.start)) throw TypeError("options.trim.start, when provided, must be a finite number.");
		if (e.trim?.end !== void 0 && !nn(e.trim.end)) throw TypeError("options.trim.end, when provided, must be a number.");
		if (e.trim?.start !== void 0 && e.trim.end !== void 0 && e.trim.start >= e.trim.end) throw TypeError("options.trim.start must be less than options.trim.end.");
		if (e.tags !== void 0 && (typeof e.tags != "object" || !e.tags) && typeof e.tags != "function") throw TypeError("options.tags, when provided, must be an object or a function.");
		if (typeof e.tags == "object" && Cn(e.tags), e.showWarnings !== void 0 && typeof e.showWarnings != "boolean") throw TypeError("options.showWarnings, when provided, must be a boolean.");
		this._options = e, this._copyMode = e.copy === !1 ? !1 : e.copy?.mode ?? "preferred", this._copyTimestampShiftTolerance = e.copy === !1 ? 0 : e.copy?.shiftTolerance ?? 0, this._copyBoundaryPolicy = e.copy === !1 ? "expand" : e.copy?.boundaryPolicy ?? "expand", this._copyBoundaryTolerance = e.copy === !1 ? 1e400 : e.copy?.boundaryTolerance ?? 1e400, this._composable = t, this.input = e.input, this.output = e.output;
	}
	async _init() {
		let e = await this.input.getFormat(), t, n = this._options.tracks;
		n === void 0 && (n = e.name.includes("(HLS)") ? "primary" : "all"), n === "all" ? t = await this.input.getTracks() : n === "primary" ? t = [await this.input.getPrimaryVideoTrack(), await this.input.getPrimaryAudioTrack()].filter((e) => e !== null) : (A(n), D(!1));
		let r = this.output.format.getSupportedTrackCounts(), i = [], a = [];
		for (let e of t) {
			let t;
			if (e.isVideoTrack()) {
				if (this._options.video) {
					if (typeof this._options.video == "function") {
						let n = await this._options.video(e, e.number) ?? {};
						if (Array.isArray(n)) for (let e of n) wb(e);
						else wb(n);
						t = Array.isArray(n) ? n : [n];
					} else t = Array.isArray(this._options.video) ? this._options.video : [this._options.video];
				} else t = [{}];
			} else if (e.isAudioTrack()) {
				if (this._options.audio) {
					if (typeof this._options.audio == "function") {
						let n = await this._options.audio(e, e.number) ?? {};
						if (Array.isArray(n)) for (let e of n) Tb(e);
						else Tb(n);
						t = Array.isArray(n) ? n : [n];
					} else t = Array.isArray(this._options.audio) ? this._options.audio : [this._options.audio];
				} else t = [{}];
			} else D(!1);
			let n = t.filter((e) => e.discard);
			for (let t of n) this.discardedTracks.push({
				track: e,
				reason: "discarded_by_user",
				trackOptions: t
			});
			if (t.length === n.length) {
				t.length === 0 && this.discardedTracks.push({
					track: e,
					reason: "discarded_by_user",
					trackOptions: {}
				});
				continue;
			}
			let r = t.filter((e) => !e.discard);
			i.push(e), a.push(r);
		}
		this._startTimestamp = this._options.trim?.start === void 0 ? Math.max(await this.input.getFirstTimestamp(i), 0) : this._options.trim.start, this._endTimestamp = Math.max(this._options.trim?.end ?? 1e400, this._startTimestamp), this._timestampOffset = -this._startTimestamp;
		for (let e = 0; e < i.length; e++) {
			let t = i[e], n = a[e];
			for (let e of n) {
				if (this.output.tracks.length === r.total.max) {
					this.discardedTracks.push({
						track: t,
						reason: "max_track_count_reached",
						trackOptions: e
					});
					continue;
				}
				if (this.output.tracks.reduce((e, n) => e + +(n.type === t.type), 0) === r[t.type].max) {
					this.discardedTracks.push({
						track: t,
						reason: "max_track_count_of_type_reached",
						trackOptions: e
					});
					continue;
				}
				let n = this._nextOutputTrackId++;
				t.isVideoTrack() ? await this._processVideoTrack(t, e, n) : t.isAudioTrack() ? await this._processAudioTrack(t, e, n) : D(!1);
			}
		}
		for (let e = 0; e < this.utilizedTracks.length - 1; e++) for (let t = e + 1; t < this.utilizedTracks.length; t++) {
			let n = this.utilizedTracks[e], r = this.utilizedTracks[t], i = this._outputOwnTrackGroups[e], a = this._outputOwnTrackGroups[t];
			D(i !== void 0), D(a !== void 0), i && a && n.canBePairedWith(r) && i.pairWith(a);
		}
		if (!this._composable) {
			let t = { ...await this.input.getMetadataTags() }, n;
			if (delete t.creationTime, this._options.tags) {
				let e = typeof this._options.tags == "function" ? await this._options.tags(t) : this._options.tags;
				Cn(e), n = e;
			} else n = t;
			let r = e.mimeType === this.output.format.mimeType;
			t.raw === n.raw && !r && delete n.raw, this.output.setMetadataTags(n);
		}
		if (this.isValid = this._composable ? !0 : this.output.hasEnoughTracks() && this.output.tracks.length > 0, this._options.showWarnings ?? !0) {
			let e = [], t = this.discardedTracks.filter((e) => e.reason !== "discarded_by_user");
			t.length > 0 && e.push("Some tracks had to be discarded from the conversion:", t), this.isValid || (e.length > 0 && e.push("\n\n"), e.push(this._getInvalidityExplanation().join(""))), e.length > 0 && N._warn(...e);
		}
	}
	_getInvalidityExplanation() {
		let e = [];
		if (this.discardedTracks.length === 0) e.push("Due to missing tracks, this conversion cannot be executed.");
		else {
			let t = this.discardedTracks.every((e) => e.reason === "discarded_by_user" || e.reason === "no_encodable_target_codec") && this.discardedTracks.some((e) => e.reason === "no_encodable_target_codec");
			if (e.push("Due to discarded tracks, this conversion cannot be executed."), t) {
				let t = [], n = [];
				for (let e of this.discardedTracks) {
					if (e.reason === "discarded_by_user") continue;
					let r;
					r = e.track.type === "video" ? this.output.format.getSupportedVideoCodecs() : e.track.type === "audio" ? this.output.format.getSupportedAudioCodecs() : this.output.format.getSupportedSubtitleCodecs();
					let i = e.trackOptions.codec;
					i && !r.includes(i) ? n.push(i) : t.push(...r.filter((e) => !i || e === i));
				}
				let r = [...new Set(t)], i = [...new Set(n)];
				i.length > 0 && e.push(`
Tracks were discarded because the output format cannot contain the requested codecs ${i.map((e) => `'${e}'`).join(", ")}.`), r.length === 1 ? e.push(`
Tracks were discarded because your environment is not able to encode '${r[0]}' with the provided parameters.`) : r.length > 1 && e.push(`
Tracks were discarded because your environment is not able to encode any of the codecs ${r.map((e) => `'${e}'`).join(", ")} with the provided parameters.`), r.includes("mp3") && e.push("\nThe @mediabunny/mp3-encoder extension package provides support for encoding MP3."), r.includes("aac") && e.push("\nThe @mediabunny/aac-encoder extension package provides support for encoding AAC."), (r.includes("ac3") || r.includes("eac3")) && e.push("\nThe @mediabunny/ac3 extension package provides support for encoding and decoding AC-3/E-AC-3."), r.includes("flac") && e.push("\nThe @mediabunny/flac-encoder extension package provides support for encoding FLAC."), r.includes("dts") && e.push("\nThe @mediabunny/dts extension package provides support for encoding and decoding DTS."), r.includes("truehd") && e.push("\nThe @mediabunny/truehd extension package provides support for encoding and decoding TrueHD."), r.length > 0 && typeof VideoEncoder > "u" && e.push("\nIn server-side environments, the @mediabunny/server extension package provides support for encoding and decoding all common codecs.");
			} else e.push("\nCheck the discardedTracks field for more info.");
		}
		return e;
	}
	async execute(e = {}) {
		if (!e || typeof e != "object") throw TypeError("options must be an object.");
		if (e.until !== void 0 && (typeof e.until != "number" || Number.isNaN(e.until))) throw TypeError("options.until, when provided, must be a number.");
		if (e.pauseSignal !== void 0 && !(e.pauseSignal instanceof AbortSignal)) throw TypeError("options.pauseSignal, when provided, must be an AbortSignal.");
		if (!this.isValid) throw Error("Cannot execute this conversion because its output configuration is invalid. Make sure to always check the isValid field before executing a conversion.\n" + this._getInvalidityExplanation().join(""));
		if (this._state === "executing") throw Error("Cannot call execute() while a previous call to execute() is still running.");
		if (this._state === "canceled") throw new r8();
		if (this._state === "done") return;
		if (this._composable && this.output.state === "pending") throw Error("A composable conversion requires the output to be started. Call start() on the output before executing the conversion.");
		this._state = "executing", this._executionUntil = e.until ?? 1e400, this._pauseRequested = e.pauseSignal?.aborted ?? !1;
		let t = () => {
			this._state === "executing" && (this._pauseRequested = !0, this._synchronizer.resolveAll());
		};
		e.pauseSignal?.addEventListener("abort", t);
		for (let e of this._trackPumps) e.done || (e.resolvers = k());
		try {
			if (this._executed) for (let e of this._trackPumps) e.wake?.();
			else {
				this._executed = !0;
				for (let e of this._outputTrackIds) this._synchronizer.declareTrack(e);
				if (this.onProgress) {
					let e = [...new Set(this.utilizedTracks)].map((e) => this._getTrackDuration(e)), t = Math.max(0, ...await Promise.all(e));
					this._computeProgress = !0, this._totalDuration = Math.min(t - this._startTimestamp, this._endTimestamp - this._startTimestamp);
					for (let e of this._outputTrackIds) this._maxTimestamps.set(e, 0);
					this.onProgress?.(0, 0);
				}
				this._composable || await this.output.start();
				for (let e of this._trackPumps) e.start();
			}
			await Promise.all(this._trackPumps.map((e) => e.resolvers.promise));
		} catch (e) {
			if (this._state !== "canceled") throw this.cancel().catch(() => {}), e;
		} finally {
			e.pauseSignal?.removeEventListener("abort", t);
		}
		if (this._state === "canceled") throw new r8();
		if (!this._trackPumps.every((e) => e.done)) this._state = "idle";
		else {
			if (!this._composable) {
				try {
					await this.output.finalize();
				} catch (e) {
					throw this._state = "canceled", e;
				}
				if (this._state === "canceled") throw new r8();
			}
			this._state = "done", this._computeProgress && this.onProgress?.(1, this._lastProcessedTime);
		}
	}
	async cancel() {
		if (this._state !== "done") {
			if (this._state === "canceled") N._warn("Conversion already canceled.");
			else {
				this._state = "canceled";
				for (let e of this._trackPumps) e.wake?.();
				this._synchronizer.resolveAll(), this._composable || await this.output.cancel();
			}
		}
	}
	async _processVideoTrack(e, t, n) {
		let r = await e.getCodec();
		if (!r) {
			this.discardedTracks.push({
				track: e,
				reason: "unknown_source_codec",
				trackOptions: t
			});
			return;
		}
		if (this.output.format.requiresMaximumPacketCount && t.maximumPacketCount === void 0 && this._endTimestamp === 1e400 && await e.isLive()) {
			this.discardedTracks.push({
				track: e,
				reason: "unknown_maximum_packet_count",
				trackOptions: t
			});
			return;
		}
		let i, { rotation: a, flip: o } = h(await e.getRotation(), await e.getFlip(), t.rotate ?? 0, t.flip ?? !1), s = a, c = o, l = t.rotate || t.flip ? null : await e.getTransformationMatrix(), u = this.output.format.supportsVideoTransformationMetadata && (t.allowTransformationMetadata ?? t.allowRotationMetadata ?? !0), d = await e.getSquarePixelWidth(), f = await e.getSquarePixelHeight(), [p, m] = a % 180 == 0 ? [d, f] : [f, d], g = t.crop;
		g &&= Tf(g, p, m);
		let [_, v] = g ? [g.width, g.height] : [p, m], y = _, b = v, x = y / b;
		t.width !== void 0 && t.height === void 0 ? (y = hn(t.width), b = hn(Math.round(y / x))) : t.width === void 0 && t.height !== void 0 ? (b = hn(t.height), y = hn(Math.round(b * x))) : t.width !== void 0 && t.height !== void 0 && (y = hn(t.width), b = hn(t.height));
		let S = this.output.format.getSupportedVideoCodecs(), C = t.alpha ?? "discard", w = !this._copyMode || !!t.forceTranscode || !!t.frameRate || t.keyFrameInterval !== void 0 || t.process !== void 0 || t.quality !== void 0 || t.bitrate !== void 0 || !S.includes(r) || t.codec && t.codec !== r || y !== _ || b !== v || a !== 0 && !u || o && !u || !!g, T = null;
		if (!w) {
			let t = new eh(e), n = await t.getKeyPacket(this._startTimestamp, { verifyKeyPackets: !0 }) ?? await t.getFirstKeyPacket({ verifyKeyPackets: !0 });
			if (n && n.timestamp < this._startTimestamp && n.timestamp + n.duration <= this._startTimestamp && this._copyBoundaryPolicy === "shrink" && (n = await t.getNextKeyPacket(n, { verifyKeyPackets: !0 })), T = n, n) {
				let e = this._copyBoundaryPolicy === "shrink" ? Math.max(n.timestamp, this._startTimestamp) : n.timestamp;
				if ((this._copyBoundaryPolicy === "shrink" ? e - this._startTimestamp : Math.max(this._startTimestamp - e, 0)) > this._copyBoundaryTolerance) w = !0;
				else if (!this.output.format.supportsTimestampedMediaData) {
					if (this._timestampOffsetAdjusted) e + this._timestampOffset !== 0 && (w = !0);
					else {
						let t = j(this._startTimestamp - e, -this._copyTimestampShiftTolerance, this._copyTimestampShiftTolerance);
						e + t === this._startTimestamp ? (this._timestampOffset = -this._startTimestamp + t, this._timestampOffsetAdjusted = !0) : w = !0;
					}
				} else if (this.output.format.negativeTimestampSupport !== "full" && e < this._startTimestamp) {
					let t = Math.min(this._startTimestamp - e, this._copyTimestampShiftTolerance);
					e + t >= this._startTimestamp || this.output.format.negativeTimestampSupport === "prefer-non-negative" && this._copyMode === "forced" ? this._timestampOffset = Math.max(this._timestampOffset, -this._startTimestamp + t) : w = !0;
				}
			}
		}
		if (w && this._copyMode === "forced") {
			this.discardedTracks.push({
				track: e,
				reason: "cannot_copy",
				trackOptions: t
			});
			return;
		}
		if (w) {
			if (!await e.canDecode()) {
				this.discardedTracks.push({
					track: e,
					reason: "undecodable_source_codec",
					trackOptions: t
				});
				return;
			}
			t.codec && (S = S.filter((e) => e === t.codec));
			let r = um(t.quality, t.bitrate) ?? new R("high"), p = await fm(S, {
				width: t.process && t.processedWidth ? t.processedWidth : y,
				height: t.process && t.processedHeight ? t.processedHeight : b,
				quality: r
			});
			if (!p) {
				this.discardedTracks.push({
					track: e,
					reason: "no_encodable_target_codec",
					trackOptions: t
				});
				return;
			}
			let m = {
				codec: p,
				quality: r,
				keyFrameInterval: t.keyFrameInterval,
				sizeChangeBehavior: t.fit ?? "passThrough",
				alpha: C,
				hardwareAcceleration: t.hardwareAcceleration,
				transform: {}
			};
			D(m.transform);
			let h = y !== _ || b !== v || a !== 0 && (!u || t.process !== void 0) || o && (!u || t.process !== void 0) || !!g || d !== await e.getCodedWidth() || f !== await e.getCodedHeight();
			if (!h) {
				let n = {
					stack: [],
					error: void 0,
					hasError: !1
				};
				try {
					let r = new xb({
						format: new pb(),
						target: new eb()
					}), i = new cv(m);
					r.addVideoTrack(i), await r.start();
					let a = Sb(n, await new lh(e, { hardwareAcceleration: t.hardwareAcceleration }).getSample(await e.getFirstTimestamp()), !1);
					if (a) try {
						await i.add(a), a.close(), await r.finalize();
					} catch (e) {
						N._warn("An error occurred when probing encoder support. Falling back to rerender path.", e), r.cancel(), h = !0, m.transform.force = !0;
					}
					else await r.cancel();
				} catch (e) {
					n.error = e, n.hasError = !0;
				} finally {
					Cb(n);
				}
			}
			t.frameRate && (m.transform.frameRate = t.frameRate), t.process && (m.transform.process = t.process), h && (s = 0, c = !1, l = null, m.transform.width = y, m.transform.height = b, m.transform.fit = t.fit ?? "fill", m.transform.rotate = t.rotate, m.transform.flip = t.flip, m.transform.crop = g, m.transform.alpha = C);
			let x = null;
			m.onEncodedSample = (e) => {
				x = e.timestamp;
			};
			let w = new cv(m);
			i = w, this._registerTrackPump(async (r) => {
				let i = new lh(e, { hardwareAcceleration: t.hardwareAcceleration });
				for await (let e of i.samples(this._startTimestamp, this._endTimestamp)) {
					let t = {
						stack: [],
						error: void 0,
						hasError: !1
					};
					try {
						let i = Sb(t, e, !1);
						if (this._state === "canceled") break;
						let a = Math.max(this._startTimestamp, i.timestamp), o = Math.min(this._endTimestamp, i.timestamp + i.duration);
						if (a > o || a === o && i.duration > 0) continue;
						i.setTimestamp(a + this._timestampOffset), i.setDuration(o - a), this._updateProgress(n, i.timestamp + i.duration), await w.add(i), i.close(), x !== null && (this._synchronizer.shouldWait(n, x) && await this._synchronizer.wait(x), await this._checkpoint(r, x));
					} catch (e) {
						t.error = e, t.hasError = !0;
					} finally {
						Cb(t);
					}
				}
				w.close(), this._closeTrack(n);
			});
		} else {
			let t = new nv(r);
			i = t, this._registerTrackPump(async (r) => {
				let i = new eh(e), a = { decoderConfig: await e.getDecoderConfig() ?? void 0 }, o = new s2(), s = !1, c = !1;
				if (T) for await (let e of i.packets(T, void 0, { verifyKeyPackets: !0 })) {
					if (this._state === "canceled") break;
					if (e.timestamp >= this._endTimestamp) {
						if (this._copyBoundaryPolicy === "shrink") break;
						{
							let t = e, n = !1;
							for (let e = 0; e < 6; e++) {
								let e = await i.getNextPacket(t, { metadataOnly: !0 });
								if (!e) break;
								if (e.timestamp < this._endTimestamp) {
									n = !0;
									break;
								}
								t = e;
							}
							if (!n) break;
						}
					}
					if (e.timestamp < T.timestamp) continue;
					let l = e.timestamp, u = e.timestamp + e.duration;
					if (this._copyBoundaryPolicy === "shrink" && (l = Math.max(l, this._startTimestamp), u = Math.min(u, this._endTimestamp), u = Math.max(u, l)), l += this._timestampOffset, u += this._timestampOffset, e.type === "key" && (s = !1), s) continue;
					let d = e.type;
					if (d === "key" && !o.check(l, "key") && (d = "delta"), !o.digest(l, d)) {
						s = e.type === "key", c ||= (N._warn("Some video packets had to be dropped in order to produce correct output timestamps."), !0);
						continue;
					}
					let f = e.clone({
						timestamp: l,
						duration: u - l,
						sideData: C === "discard" ? {} : e.sideData,
						type: d
					});
					this._updateProgress(n, f.timestamp + f.duration), await t.add(f, a), this._synchronizer.shouldWait(n, f.timestamp) && await this._synchronizer.wait(f.timestamp), await this._checkpoint(r, f.timestamp);
				}
				t.close(), this._closeTrack(n);
			});
		}
		let E = null;
		!t.group && !this._composable && (E = new yb());
		let ee = await e.getLanguageCode(), te = await e.getName(), ne = await e.getDisposition(), re = w ? null : await e.getBitrate(), ie = w ? null : await e.getAverageBitrate(), ae = C === "keep" && await e.canBeTransparent(), oe = t.maximumPacketCount;
		if (this.output.format.requiresMaximumPacketCount && oe === void 0) {
			let n = w ? this._startTimestamp : T?.timestamp ?? this._startTimestamp;
			oe = await this._estimateMaximumPacketCount(e, n, t.frameRate ?? null);
		}
		this.output.addVideoTrack(i, {
			frameRate: t.frameRate,
			languageCode: ct(ee) ? ee : void 0,
			name: te ?? void 0,
			disposition: ne,
			rotation: s,
			flip: c,
			transformationMatrix: l ?? void 0,
			canBeTransparent: ae,
			group: E ?? t.group,
			bitrate: re ?? void 0,
			averageBitrate: ie ?? void 0,
			maximumPacketCount: oe
		}), this.utilizedTracks.push(e), this._outputTrackIds.push(n), this._outputOwnTrackGroups.push(E);
	}
	async _processAudioTrack(e, t, n) {
		let r = await e.getCodec();
		if (!r) {
			this.discardedTracks.push({
				track: e,
				reason: "unknown_source_codec",
				trackOptions: t
			});
			return;
		}
		if (this.output.format.requiresMaximumPacketCount && t.maximumPacketCount === void 0 && this._endTimestamp === 1e400 && await e.isLive()) {
			this.discardedTracks.push({
				track: e,
				reason: "unknown_maximum_packet_count",
				trackOptions: t
			});
			return;
		}
		let i, a = await e.getNumberOfChannels(), o = await e.getSampleRate(), s = t.numberOfChannels ?? a, c = t.sampleRate ?? o, l = null, u = this.output.format.getSupportedAudioCodecs(), d = !this._copyMode || !!t.forceTranscode || !!t.quality || !!t.bitrate || s !== a || c !== o || !u.includes(r) || !!t.codec && t.codec !== r || t.process !== void 0 || t.sampleFormat !== void 0, f = null;
		if (!d) {
			let t = new eh(e), n = await t.getKeyPacket(this._startTimestamp, { verifyKeyPackets: !0 }) ?? await t.getFirstKeyPacket({ verifyKeyPackets: !0 });
			n && (this._copyBoundaryPolicy === "shrink" && n.timestamp < this._startTimestamp || this._copyBoundaryPolicy === "expand" && n.timestamp + n.duration <= this._startTimestamp && await e.hasOnlyKeyPackets()) && (n = await t.getNextKeyPacket(n, { verifyKeyPackets: !0 }));
			let r = await e.getPreRollDuration();
			if (D(r !== null), n && this._copyBoundaryPolicy === "expand" && r > 0 && (n = await t.getKeyPacket(n.timestamp - r, { verifyKeyPackets: !0 }) ?? await t.getFirstKeyPacket({ verifyKeyPackets: !0 })), f = n, n) {
				if ((this._copyBoundaryPolicy === "shrink" ? Math.max(n.timestamp - this._startTimestamp, 0) : Math.max(this._startTimestamp - n.timestamp, 0)) > this._copyBoundaryTolerance) d = !0;
				else if (!this.output.format.supportsTimestampedMediaData) {
					if (this._timestampOffsetAdjusted) n.timestamp + this._timestampOffset !== 0 && (d = !0);
					else {
						let e = j(this._startTimestamp - n.timestamp, -this._copyTimestampShiftTolerance, this._copyTimestampShiftTolerance);
						n.timestamp + e === this._startTimestamp ? (this._timestampOffset = -this._startTimestamp + e, this._timestampOffsetAdjusted = !0) : d = !0;
					}
				} else if (this.output.format.negativeTimestampSupport !== "full" && n.timestamp < this._startTimestamp) {
					let e = Math.min(this._startTimestamp - n.timestamp, this._copyTimestampShiftTolerance);
					n.timestamp + e >= this._startTimestamp || this.output.format.negativeTimestampSupport === "prefer-non-negative" && this._copyMode === "forced" ? this._timestampOffset = Math.max(this._timestampOffset, -this._startTimestamp + e) : d = !0;
				}
			}
		}
		if (d && this._copyMode === "forced") {
			this.discardedTracks.push({
				track: e,
				reason: "cannot_copy",
				trackOptions: t
			});
			return;
		}
		if (d) {
			if (!await e.canDecode()) {
				this.discardedTracks.push({
					track: e,
					reason: "undecodable_source_codec",
					trackOptions: t
				});
				return;
			}
			t.codec && (u = u.filter((e) => e === t.codec));
			let r = um(t.quality, t.bitrate) ?? new R("high"), d = await dm(u, {
				numberOfChannels: t.process && t.processedNumberOfChannels ? t.processedNumberOfChannels : s,
				sampleRate: t.process && t.processedSampleRate ? t.processedSampleRate : c,
				quality: r
			});
			if (!d.some((e) => Sv.includes(e)) && u.some((e) => Sv.includes(e)) && (s !== Eb || c !== e8)) {
				let e = (await dm(u, {
					numberOfChannels: Eb,
					sampleRate: e8,
					quality: r
				})).find((e) => Sv.includes(e));
				e ? (l = e, s = Eb, c = e8) : l = d[0] ?? null;
			} else l = d[0] ?? null;
			if (l === null) {
				this.discardedTracks.push({
					track: e,
					reason: "no_encodable_target_codec",
					trackOptions: t
				});
				return;
			}
			let f = {
				codec: l,
				quality: r,
				transform: {
					sampleFormat: t.sampleFormat,
					process: t.process
				}
			};
			D(f.transform), s !== a && (f.transform.numberOfChannels = s), c !== o && (f.transform.sampleRate = c);
			let p = null;
			f.onEncodedSample = (e) => {
				p = e.timestamp;
			};
			let m = new vv(f);
			i = m, this._registerTrackPump(async (t) => {
				let r = null, i = new fh(e);
				for await (let e of i.samples(this._startTimestamp, this._endTimestamp)) {
					let i = {
						stack: [],
						error: void 0,
						hasError: !1
					};
					try {
						let a = Sb(i, e, !1);
						if (this._state === "canceled") break;
						let o = 0, s = a.numberOfFrames, c;
						if (a.timestamp < this._startTimestamp && (o = Math.round((this._startTimestamp - a.timestamp) * a.sampleRate)), a.timestamp + a.duration > this._endTimestamp && (s = Math.round((this._endTimestamp - a.timestamp) * a.sampleRate)), o >= s) {
							a.close();
							continue;
						}
						if (o > 0 || s < a.numberOfFrames) {
							let e = a.trim(o, s);
							if (a.close(), c = e, e.numberOfFrames === 0) {
								e.close();
								continue;
							}
						} else c = a;
						let l = Sb(i, c, !1);
						if (l.setTimestamp(l.timestamp + this._timestampOffset), r === null && (r = this.output.format.supportsTimestampedMediaData ? 0 : Math.round(l.timestamp * l.sampleRate)), r > 0) {
							let e = dp(a.format) * l.numberOfChannels, i = new Uint8Array(e * Math.min(r, l.sampleRate));
							(a.format === "u8" || a.format === "u8-planar") && i.fill(128);
							for (let o = 0; o < r; o += l.sampleRate) {
								let s = {
									stack: [],
									error: void 0,
									hasError: !1
								};
								try {
									let c = Math.min(r - o, l.sampleRate), u = Sb(s, new up({
										data: i.subarray(0, e * c),
										_doNotCopy: !0,
										format: a.format,
										numberOfChannels: l.numberOfChannels,
										sampleRate: l.sampleRate,
										timestamp: o / l.sampleRate
									}), !1);
									await this._registerAudioSample(t, u, m, n, () => p);
								} catch (e) {
									s.error = e, s.hasError = !0;
								} finally {
									Cb(s);
								}
							}
							r = 0;
						}
						await this._registerAudioSample(t, l, m, n, () => p);
					} catch (e) {
						i.error = e, i.hasError = !0;
					} finally {
						Cb(i);
					}
				}
				m.close(), this._closeTrack(n);
			});
		} else {
			let t = new uv(r);
			i = t, this._registerTrackPump(async (r) => {
				let i = new eh(e), a = { decoderConfig: await e.getDecoderConfig() ?? void 0 }, o = new s2(), s = !1, c = !1;
				if (f) for await (let e of i.packets(f)) {
					if (this._state === "canceled" || e.timestamp >= this._endTimestamp || this._copyBoundaryPolicy === "shrink" && e.timestamp + e.duration > this._endTimestamp) break;
					if (e.timestamp < f.timestamp) continue;
					let i = e.timestamp + this._timestampOffset;
					if (e.type === "key" && (s = !1), s) continue;
					if (!o.digest(i, e.type)) {
						s = e.type === "key", c ||= (N._warn("Some audio packets had to be dropped in order to produce correct output timestamps."), !0);
						continue;
					}
					let l = e.clone({
						timestamp: i,
						duration: e.duration
					});
					this._updateProgress(n, l.timestamp + l.duration), await t.add(l, a), this._synchronizer.shouldWait(n, l.timestamp) && await this._synchronizer.wait(l.timestamp), await this._checkpoint(r, l.timestamp);
				}
				t.close(), this._closeTrack(n);
			});
		}
		let p = null;
		!t.group && !this._composable && (p = new yb());
		let m = await e.getLanguageCode(), h = await e.getName(), g = await e.getDisposition(), _ = d ? null : await e.getBitrate(), v = d ? null : await e.getAverageBitrate(), y = t.maximumPacketCount;
		if (this.output.format.requiresMaximumPacketCount && y === void 0) {
			let t = null;
			d && (D(l), t = c / gy(l, c));
			let n = d ? this._startTimestamp : f?.timestamp ?? this._startTimestamp;
			y = await this._estimateMaximumPacketCount(e, n, t);
		}
		this.output.addAudioTrack(i, {
			languageCode: ct(m) ? m : void 0,
			name: h ?? void 0,
			disposition: g,
			group: p ?? t.group,
			bitrate: _ ?? void 0,
			averageBitrate: v ?? void 0,
			maximumPacketCount: y
		}), this.utilizedTracks.push(e), this._outputTrackIds.push(n), this._outputOwnTrackGroups.push(p);
	}
	async _estimateMaximumPacketCount(e, t, n) {
		if (n === null) {
			let t = await e.computePacketStats(t8);
			if (t.averagePacketRate === 1e400) return t.packetCount;
			n = t.averagePacketRate;
		}
		let r = Math.min(await this._getTrackDuration(e), this._endTimestamp), i = Math.max(r - t, 0);
		return Math.ceil(1.5 * n * i) + 64;
	}
	_getTrackDuration(e) {
		let t = this._trackDurations.get(e);
		return t || (t = (async () => await e.isLive() ? 1e400 : await e.getDurationFromMetadata() ?? await e.computeDuration())(), this._trackDurations.set(e, t)), t;
	}
	async _registerAudioSample(e, t, n, r, i) {
		this._updateProgress(r, t.timestamp + t.duration), await n.add(t), t.close();
		let a = i();
		a !== null && (this._synchronizer.shouldWait(r, a) && await this._synchronizer.wait(a), await this._checkpoint(e, a));
	}
	_registerTrackPump(e) {
		let t = {
			done: !1,
			resolvers: k(),
			wake: null,
			start: () => {
				e(t).then(() => {
					t.done = !0, t.resolvers.resolve();
				}, (e) => {
					t.resolvers.reject(e);
				});
			}
		};
		this._trackPumps.push(t);
	}
	async _checkpoint(e, t) {
		for (; this._state !== "canceled" && (t >= this._executionUntil || this._pauseRequested);) {
			e.resolvers.resolve();
			let { promise: t, resolve: n } = k();
			e.wake = n, await t;
		}
	}
	_closeTrack(e) {
		this._synchronizer.closeTrack(e), this._maxTimestamps.delete(e), this._reportProgress();
	}
	_updateProgress(e, t) {
		this._computeProgress && (this._maxTimestamps.set(e, Math.max(t, this._maxTimestamps.get(e))), this._reportProgress());
	}
	_reportProgress() {
		if (!this._computeProgress || this._maxTimestamps.size === 0) return;
		D(this._totalDuration !== null);
		let e = Math.min(...this._maxTimestamps.values()), t = this._totalDuration > 0 ? j(e / this._totalDuration, 0, 1) : 0;
		this._lastProcessedTime = e, t !== this._lastProgress && (this._lastProgress = t, this.onProgress?.(t, e));
	}
}, r8 = class extends Error {
	constructor(e = "Conversion has been canceled.") {
		super(e), this.name = "ConversionCanceledError";
	}
}, i8 = 1, a8 = class {
	constructor(e) {
		this.maxTimestamps = /* @__PURE__ */ new Map(), this.resolvers = [], this.conversion = e;
	}
	declareTrack(e) {
		this.maxTimestamps.set(e, -1e400);
	}
	shouldWait(e, t) {
		let n = this.maxTimestamps.get(e);
		D(n !== void 0), this.maxTimestamps.set(e, Math.max(t, n));
		let r = this.computeMinAndMaybeResolve();
		return this.conversion._state === "canceled" || this.conversion._pauseRequested || t >= this.conversion._executionUntil ? !1 : t - r > i8;
	}
	wait(e) {
		let { promise: t, resolve: n } = k();
		return this.resolvers.push({
			timestamp: e,
			resolve: n
		}), t;
	}
	closeTrack(e) {
		this.maxTimestamps.delete(e), this.computeMinAndMaybeResolve();
	}
	resolveAll() {
		for (let e of this.resolvers) e.resolve();
		this.resolvers.length = 0;
	}
	computeMinAndMaybeResolve() {
		let e = 1e400;
		for (let [, t] of this.maxTimestamps) e = Math.min(e, t);
		for (let t = 0; t < this.resolvers.length; t++) {
			let n = this.resolvers[t];
			n.timestamp - e < i8 && (n.resolve(), this.resolvers.splice(t, 1), t--);
		}
		return e;
	}
}, o8 = Symbol.for("mediabunny loaded");
globalThis[o8] && N._error("[WARNING]\nMediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly."), globalThis[o8] = !0;
var s8 = null;
function c8(e) {
	return Math.ceil(e / 2) * 2;
}
function l8(e) {
	switch (e) {
		case "high": return sm;
		case "medium": return om;
		case "low": return am;
	}
}
function u8(e, t) {
	if (e.size >= t.size) return {
		file: t,
		wasCompressed: !1
	};
	let n = t.name.replace(/\.[^.]+$/, "");
	return {
		file: new File([e], `${n}_compressed.mp4`, { type: "video/mp4" }),
		wasCompressed: !0
	};
}
async function d8() {
	await (s8 ||= import("./mediabunny-aac-encoder-DIGsiFIg.js").then(({ registerAacEncoder: e }) => {
		e();
	}));
}
var f8 = class {
	isUploadAborted;
	abortController = null;
	abortRequested = !1;
	onProgress;
	constructor(e = w) {
		this.isUploadAborted = e;
	}
	abort() {
		this.abortRequested = !0, this.resetProgress(), this.abortController?.abort();
	}
	async cleanup() {
		this.abortController = null;
	}
	setProgressCallback(e) {
		this.onProgress = e;
	}
	resetProgress() {
		this.onProgress?.(0);
	}
	updateProgress(e) {
		this.onProgress?.(Math.round(e));
	}
	getAbortedResult(e) {
		return this.isUploadAborted() ? (this.resetProgress(), {
			file: e,
			wasCompressed: !1,
			wasSkipped: !0,
			aborted: !0
		}) : null;
	}
	async canTranscodeVideo(e, t, n) {
		return await e.canDecode() ? cm("avc", {
			...t,
			quality: n
		}) : !1;
	}
	async buildAudioOptions(e, t, n) {
		if (!e.codec || !await sf(e.codec)) return e.codec, {};
		let r = {
			numberOfChannels: t.audioChannels ?? e.numberOfChannels,
			sampleRate: t.audioSampleRate ?? e.sampleRate,
			bitrate: n
		};
		return await lm("aac", r) || await d8(), await lm("aac", r) ? {
			codec: "aac",
			forceTranscode: !0,
			...r
		} : (e.codec, {});
	}
	async buildVideoOptions(e, t, n) {
		let r = await e.getDisplayWidth(), i = await e.getDisplayHeight(), a = {
			codec: "avc",
			forceTranscode: !0,
			quality: n
		};
		r > i ? a.width = Math.min(r, t.maxSize) : a.height = Math.min(i, t.maxSize);
		let o = r, s = i;
		return a.width === void 0 ? a.height !== void 0 && (s = c8(a.height), o = c8(Math.round(r / i * s))) : (o = c8(a.width), s = c8(Math.round(o / (r / i)))), {
			options: a,
			dimensions: {
				width: o,
				height: s
			}
		};
	}
	async outputPreservesAudio(e, t) {
		let n = new Eh({
			source: new bu(e),
			formats: nf
		});
		try {
			return (await n.getAudioTracks()).length >= t;
		} finally {
			n.dispose();
		}
	}
	async compress(e, t) {
		let n = null;
		try {
			this.abortRequested = !1, this.abortController = new AbortController(), n = new Eh({
				source: new bu(e),
				formats: nf
			});
			let r = await n.getVideoTracks(), i = await n.getAudioTracks(), a = l8(t.qualityPreset), o = r.length > 0 ? await this.buildVideoOptions(r[0], t, a) : null;
			if (!o || !await this.canTranscodeVideo(r[0], o.dimensions, a)) return {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0
			};
			let s = new E6(), c = new xb({
				target: s,
				format: new ub({ fastStart: "in-memory" })
			}), l = await n8.init({
				input: n,
				output: c,
				video: async (e) => e === r[0] ? o.options : (await this.buildVideoOptions(e, t, a)).options,
				audio: (e) => this.buildAudioOptions(e, t, a),
				showWarnings: !1
			});
			if (this.abortRequested || this.isUploadAborted()) return await l.cancel(), {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0,
				aborted: !0
			};
			if (!l.isValid || l.discardedTracks.some(({ track: e }) => e.isVideoTrack() || e.isAudioTrack())) return l.discardedTracks, {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0
			};
			l.onProgress = (e) => this.updateProgress(e * 100), this.abortController.signal.addEventListener("abort", () => void l.cancel(), { once: !0 }), await l.execute();
			let u = this.abortRequested ? (this.resetProgress(), {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0,
				aborted: !0
			}) : this.getAbortedResult(e);
			if (u) return u;
			if (!s.buffer) throw Error("MediaBunny did not produce an output buffer.");
			let d = u8(new Blob([s.buffer], { type: "video/mp4" }), e);
			return d.wasCompressed ? i.length > 0 && !await this.outputPreservesAudio(d.file, i.length) ? {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0
			} : (this.updateProgress(100), d) : d;
		} catch {
			return (this.abortRequested ? (this.resetProgress(), {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0,
				aborted: !0
			}) : this.getAbortedResult(e)) || {
				file: e,
				wasCompressed: !1,
				wasSkipped: !0
			};
		} finally {
			n?.dispose(), this.abortController = null;
		}
	}
};
export { f8 as MediaBunnyCompression, N as a, F as i, ym as n, t as r, mm as t };

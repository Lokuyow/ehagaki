function e(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function t(e, t = "") {
	if (!Number.isSafeInteger(e) || e < 0) {
		let n = t && `"${t}" `;
		throw Error(`${n}expected integer >= 0, got ${e}`);
	}
}
function n(t, n, r = "") {
	let i = e(t), a = t?.length, o = n !== void 0;
	if (!i || o && a !== n) {
		let e = r && `"${r}" `, s = o ? ` of length ${n}` : "", c = i ? `length=${a}` : `type=${typeof t}`;
		throw Error(e + "expected Uint8Array" + s + ", got " + c);
	}
	return t;
}
function r(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash must wrapped by utils.createHasher");
	t(e.outputLen), t(e.blockLen);
}
function i(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function a(e, t) {
	n(e, void 0, "digestInto() output");
	let r = t.outputLen;
	if (e.length < r) throw Error("\"digestInto() output\" expected to be of length >=" + r);
}
function o(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function s(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function c(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function l(e, t) {
	return e << 32 - t | e >>> t;
}
function u(e, t) {
	return e << t | e >>> 32 - t >>> 0;
}
var d = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function f(e) {
	return e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255;
}
function p(e) {
	for (let t = 0; t < e.length; t++) e[t] = f(e[t]);
	return e;
}
var ee = d ? (e) => e : p, m = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", h = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function te(e) {
	if (n(e), m) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += h[e[n]];
	return t;
}
var g = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function _(e) {
	if (e >= g._0 && e <= g._9) return e - g._0;
	if (e >= g.A && e <= g.F) return e - (g.A - 10);
	if (e >= g.a && e <= g.f) return e - (g.a - 10);
}
function ne(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (m) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = _(e.charCodeAt(i)), a = _(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function re(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function v(e, t = "") {
	return typeof e == "string" ? re(e) : n(e, void 0, t);
}
function y(...e) {
	let t = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		n(i), t += i.length;
	}
	let r = new Uint8Array(t);
	for (let t = 0, n = 0; t < e.length; t++) {
		let i = e[t];
		r.set(i, n), n += i.length;
	}
	return r;
}
function b(e, t) {
	if (t !== void 0 && {}.toString.call(t) !== "[object Object]") throw Error("options must be object or undefined");
	return Object.assign(e, t);
}
function x(e, t = {}) {
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}
function ie(e = 32) {
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	return t.getRandomValues(new Uint8Array(e));
}
var ae = (e) => ({ oid: Uint8Array.from([
	6,
	9,
	96,
	134,
	72,
	1,
	101,
	3,
	4,
	2,
	e
]) });
function oe(e, t, n) {
	return e & t ^ ~e & n;
}
function se(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var ce = class {
	blockLen;
	outputLen;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = c(this.buffer);
	}
	update(e) {
		i(this), n(e);
		let { view: t, buffer: r, blockLen: a } = this, o = e.length;
		for (let n = 0; n < o;) {
			let i = Math.min(a - this.pos, o - n);
			if (i === a) {
				let t = c(e);
				for (; a <= o - n; n += a) this.process(t, n);
			} else r.set(e.subarray(n, n + i), this.pos), this.pos += i, n += i, this.pos === a && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		i(this), a(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: o } = this, { pos: l } = this;
		t[l++] = 128, s(this.buffer.subarray(l)), this.padOffset > r - l && (this.process(n, 0), l = 0);
		for (let e = l; e < r; e++) t[e] = 0;
		n.setBigUint64(r - 8, BigInt(this.length * 8), o), this.process(n, 0);
		let u = c(e), d = this.outputLen;
		if (d % 4) throw Error("_sha2: outputLen must be aligned to 32bit");
		let f = d / 4, p = this.get();
		if (f > p.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < f; e++) u.setUint32(4 * e, p[e], o);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
	}
	clone() {
		return this._cloneInto();
	}
}, S = /* @__PURE__ */ Uint32Array.from([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]), le = /* @__PURE__ */ Uint32Array.from([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]), C = /* @__PURE__ */ new Uint32Array(64), w = class extends ce {
	constructor(e) {
		super(64, e, 8, !1);
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) C[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = C[e - 15], n = C[e - 2], r = l(t, 7) ^ l(t, 18) ^ t >>> 3, i = l(n, 17) ^ l(n, 19) ^ n >>> 10;
			C[e] = i + C[e - 7] + r + C[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: u } = this;
		for (let e = 0; e < 64; e++) {
			let t = l(o, 6) ^ l(o, 11) ^ l(o, 25), d = u + t + oe(o, s, c) + le[e] + C[e] | 0, f = (l(n, 2) ^ l(n, 13) ^ l(n, 22)) + se(n, r, i) | 0;
			u = c, c = s, s = o, o = a + d | 0, a = i, i = r, r = n, n = d + f | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, u = u + this.H | 0, this.set(n, r, i, a, o, s, c, u);
	}
	roundClean() {
		s(C);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), s(this.buffer);
	}
}, T = class extends w {
	A = S[0] | 0;
	B = S[1] | 0;
	C = S[2] | 0;
	D = S[3] | 0;
	E = S[4] | 0;
	F = S[5] | 0;
	G = S[6] | 0;
	H = S[7] | 0;
	constructor() {
		super(32);
	}
}, E = /* @__PURE__ */ x(() => new T(), /* @__PURE__ */ ae(1)), D = class {
	oHash;
	iHash;
	blockLen;
	outputLen;
	finished = !1;
	destroyed = !1;
	constructor(e, t) {
		if (r(e), n(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let i = this.blockLen, a = new Uint8Array(i);
		a.set(t.length > i ? e.create().update(t).digest() : t);
		for (let e = 0; e < a.length; e++) a[e] ^= 54;
		this.iHash.update(a), this.oHash = e.create();
		for (let e = 0; e < a.length; e++) a[e] ^= 106;
		this.oHash.update(a), s(a);
	}
	update(e) {
		return i(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		i(this), n(e, this.outputLen, "output"), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, O = (e, t, n) => new D(e, t).update(n).digest();
O.create = (e, t) => new D(e, t);
function k(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function ue(e) {
	if (!k(e)) throw Error("Uint8Array expected");
}
function A(e, t) {
	return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((e) => typeof e == "string") : t.every((e) => Number.isSafeInteger(e)) : !1;
}
function j(e) {
	if (typeof e != "function") throw Error("function expected");
	return !0;
}
function M(e, t) {
	if (typeof t != "string") throw Error(`${e}: string expected`);
	return !0;
}
function N(e) {
	if (!Number.isSafeInteger(e)) throw Error(`invalid integer: ${e}`);
}
function P(e) {
	if (!Array.isArray(e)) throw Error("array expected");
}
function F(e, t) {
	if (!A(!0, t)) throw Error(`${e}: array of strings expected`);
}
function I(e, t) {
	if (!A(!1, t)) throw Error(`${e}: array of numbers expected`);
}
function L(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
function R(e) {
	let t = typeof e == "string" ? e.split("") : e, n = t.length;
	F("alphabet", t);
	let r = new Map(t.map((e, t) => [e, t]));
	return {
		encode: (r) => (P(r), r.map((r) => {
			if (!Number.isSafeInteger(r) || r < 0 || r >= n) throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);
			return t[r];
		})),
		decode: (t) => (P(t), t.map((t) => {
			M("alphabet.decode", t);
			let n = r.get(t);
			if (n === void 0) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
			return n;
		}))
	};
}
function z(e = "") {
	return M("join", e), {
		encode: (t) => (F("join.decode", t), t.join(e)),
		decode: (t) => (M("join.decode", t), t.split(e))
	};
}
function B(e, t = "=") {
	return N(e), M("padding", t), {
		encode(n) {
			for (F("padding.encode", n); n.length * e % 8;) n.push(t);
			return n;
		},
		decode(n) {
			F("padding.decode", n);
			let r = n.length;
			if (r * e % 8) throw Error("padding: invalid, string should have whole number of bytes");
			for (; r > 0 && n[r - 1] === t; r--) if ((r - 1) * e % 8 == 0) throw Error("padding: invalid, string has too much padding");
			return n.slice(0, r);
		}
	};
}
function V(e) {
	return j(e), {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
var H = (e, t) => t === 0 ? e : H(t, e % t), U = /* @__NO_SIDE_EFFECTS__ */ (e, t) => e + (t - H(e, t)), W = /* @__PURE__ */ (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function G(e, t, n, r) {
	if (P(e), t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (/* @__PURE__ */ U(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${/* @__PURE__ */ U(t, n)}`);
	let i = 0, a = 0, o = W[t], s = W[n] - 1, c = [];
	for (let r of e) {
		if (N(r), r >= o) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) c.push((i >> a - n & s) >>> 0);
		let e = W[a];
		if (e === void 0) throw Error("invalid carry");
		i &= e - 1;
	}
	if (i = i << n - a & s, !r && a >= t) throw Error("Excess padding");
	if (!r && i > 0) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && c.push(i >>> 0), c;
}
function K(e, t = !1) {
	if (N(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (/* @__PURE__ */ U(8, e) > 32 || /* @__PURE__ */ U(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!k(n)) throw Error("radix2.encode input should be Uint8Array");
			return G(Array.from(n), 8, e, !t);
		},
		decode: (n) => (I("radix2.decode", n), Uint8Array.from(G(n, e, 8, t)))
	};
}
function q(e) {
	return j(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
L(K(4), R("0123456789ABCDEF"), z("")), L(K(5), R("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), B(5), z("")), L(K(5), R("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), z("")), L(K(5), R("0123456789ABCDEFGHIJKLMNOPQRSTUV"), B(5), z("")), L(K(5), R("0123456789ABCDEFGHIJKLMNOPQRSTUV"), z("")), L(K(5), R("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), z(""), V((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")));
var J = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", de = (e, t) => {
	M("base64", e);
	let n = t ? /^[A-Za-z0-9=_-]+$/ : /^[A-Za-z0-9=+/]+$/, r = t ? "base64url" : "base64";
	if (e.length > 0 && !n.test(e)) throw Error("invalid base64");
	return Uint8Array.fromBase64(e, {
		alphabet: r,
		lastChunkHandling: "strict"
	});
}, fe = J ? {
	encode(e) {
		return ue(e), e.toBase64();
	},
	decode(e) {
		return de(e, !1);
	}
} : L(K(6), R("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), B(6), z(""));
L(K(6), R("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), z("")), J || L(K(6), R("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), B(6), z("")), L(K(6), R("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), z(""));
var Y = L(R("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), z("")), X = [
	996825010,
	642813549,
	513874426,
	1027748829,
	705979059
];
function Z(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < X.length; e++) (t >> e & 1) == 1 && (n ^= X[e]);
	return n;
}
function Q(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = Z(i) ^ n >> 5;
	}
	i = Z(i);
	for (let t = 0; t < r; t++) i = Z(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = Z(i) ^ e;
	for (let e = 0; e < 6; e++) i = Z(i);
	return i ^= n, Y.encode(G([i % W[30]], 30, 5, !1));
}
function $(e) {
	let t = e === "bech32" ? 1 : 734539939, n = K(5), r = n.decode, i = n.encode, a = q(r);
	function o(e, n, r = 90) {
		M("bech32.encode prefix", e), k(n) && (n = Array.from(n)), I("bech32.encode", n);
		let i = e.length;
		if (i === 0) throw TypeError(`Invalid prefix length ${i}`);
		let a = i + 7 + n.length;
		if (r !== !1 && a > r) throw TypeError(`Length ${a} exceeds limit ${r}`);
		let o = e.toLowerCase(), s = Q(o, n, t);
		return `${o}1${Y.encode(n)}${s}`;
	}
	function s(e, n = 90) {
		M("bech32.decode input", e);
		let r = e.length;
		if (r < 8 || n !== !1 && r > n) throw TypeError(`invalid string length: ${r} (${e}). Expected (8..${n})`);
		let i = e.toLowerCase();
		if (e !== i && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		let a = i.lastIndexOf("1");
		if (a === 0 || a === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let o = i.slice(0, a), s = i.slice(a + 1);
		if (s.length < 6) throw Error("Data must be at least 6 characters long");
		let c = Y.decode(s).slice(0, -6), l = Q(o, c, t);
		if (!s.endsWith(l)) throw Error(`Invalid checksum in ${e}: expected "${l}"`);
		return {
			prefix: o,
			words: c
		};
	}
	let c = q(s);
	function l(e) {
		let { prefix: t, words: n } = s(e, !1);
		return {
			prefix: t,
			words: n,
			bytes: r(n)
		};
	}
	function u(e, t) {
		return o(e, i(t));
	}
	return {
		encode: o,
		decode: s,
		encodeFromBytes: u,
		decodeToBytes: l,
		decodeUnsafe: c,
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var pe = $("bech32");
$("bech32m"), typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function" || L(K(4), R("0123456789abcdef"), z(""), V((e) => {
	if (typeof e != "string" || e.length % 2 != 0) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
	return e.toLowerCase();
}));
export { u as _, n as a, te as c, y as d, c as f, ie as g, v as h, E as i, b as l, e as m, pe as n, r as o, ne as p, O as r, t as s, fe as t, s as u, ee as v, o as y };

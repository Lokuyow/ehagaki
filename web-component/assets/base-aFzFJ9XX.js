function l(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var p = (e) => e ? `"${e}" ` : "";
function m(e, t = "") {
	if (typeof e != "number") throw TypeError(p(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(p(t) + "expected integer >= 0, got " + e);
	return e;
}
function _(e, t, n = "") {
	if (l(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && m(t, "length");
	let r = l(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = p(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
function i(e) {
	if (typeof e != "function" || typeof e.create != "function") throw TypeError("expected hash wrapped by utils.createHasher");
	if (m(e.outputLen), m(e.blockLen), e.outputLen < 1 || e.blockLen < 1) throw Error("hash blockLen / outputLen must be >= 1");
}
var a = (e, t) => {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError((t === "object" ? "" : `"${t}" `) + "expected object, got type=" + typeof e);
}, o = (e, t) => {
	a(e, t);
	let n = Object.getPrototypeOf(e);
	if (n !== Object.prototype && n !== null) throw TypeError(`"${t}" expected plain object`);
	if (Object.hasOwn(e, "__proto__")) throw TypeError(`"${t}.__proto__" is not allowed`);
};
function s(e, t = !0) {
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function c(e, t) {
	_(e, void 0, "output");
	let n = t.outputLen;
	if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
}
function e(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function u(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function d(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function f(e, t) {
	return e << 32 - t | e >>> t;
}
function t(e, t) {
	return e << t | e >>> 32 - t >>> 0;
}
function ee(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
var n = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68 ? (e) => e : function(e) {
	for (let t = 0; t < e.length; t++) e[t] = ee(e[t]);
	return e;
}, h = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", g = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function r(e) {
	if (_(e), h) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += g[e[n]];
	return t;
}
function v(e) {
	return e >= 48 && e <= 57 ? e - 48 : e >= 65 && e <= 70 ? e - 55 : e >= 97 && e <= 102 ? e - 87 : void 0;
}
function te(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	if (h) try {
		return Uint8Array.fromHex(e);
	} catch (e) {
		throw e instanceof SyntaxError ? RangeError(e.message) : e;
	}
	let t = e.length, n = t / 2;
	if (t % 2) throw RangeError("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = v(e.charCodeAt(i)), a = v(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw RangeError("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function ne(e, t = "") {
	return typeof e == "string" ? function(e) {
		if (typeof e != "string") throw TypeError("string expected");
		let t = new TextEncoder().encode(e);
		try {
			return new Uint8Array(t);
		} finally {
			u(t);
		}
	}(e) : _(e, void 0, t);
}
function re(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		_(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function y(e, t, n = "opts") {
	return o(e, "defaults"), t !== void 0 && o(t, n), Object.assign(Object.create(null), e, t);
}
function b(e = 32) {
	m(e, "bytesLength");
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	if (e > 65536) throw RangeError(`"bytesLength" expected <= 65536, got ${e}`);
	return t.getRandomValues(new Uint8Array(e));
}
function x(e, t, n) {
	return e & t ^ ~e & n;
}
function S(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var C = class {
	blockLen;
	outputLen;
	canXOF = !1;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = d(this.buffer);
	}
	update(e) {
		s(this), _(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				let t = d(e);
				for (; r <= i - o; o += r) this.process(t, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		s(this), c(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, t.fill(0, a), this.padOffset > r - a && (this.process(n, 0), t.fill(0)), function(e, t, n, r) {
			let i = n / 2 ** 32 | 0, a = n >>> 0;
			e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r);
		}(n, r - 8, this.length * 8, i), this.process(n, 0), this.roundClean();
		let o = e === t ? n : d(e), l = this.outputLen, u = l / 4, f = this.get();
		if (l % 4 || u > f.length) throw Error("invalid outputLen");
		for (let e = 0; e < u; e++) o.setUint32(4 * e, f[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneIntoMeta(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
		return e.destroyed = i, e.finished = r, e.length = n, e.pos = a, a && e.buffer.set(t), e;
	}
	clone() {
		return this._cloneInto();
	}
}, w = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), T = /* @__PURE__ */ Uint32Array.from([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), E = /* @__PURE__ */ new Uint32Array(64), D = class extends C {
	A = 0;
	B = 0;
	C = 0;
	D = 0;
	E = 0;
	F = 0;
	G = 0;
	H = 0;
	constructor(e, t) {
		super(64, e, 8, !1), this.A = t[0] | 0, this.B = t[1] | 0, this.C = t[2] | 0, this.D = t[3] | 0, this.E = t[4] | 0, this.F = t[5] | 0, this.G = t[6] | 0, this.H = t[7] | 0;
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
	_cloneInto(e) {
		return (e ||= new this.constructor()).set(...this.get()), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) E[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = E[e - 15], n = E[e - 2], r = f(t, 7) ^ f(t, 18) ^ t >>> 3, i = f(n, 17) ^ f(n, 19) ^ n >>> 10;
			E[e] = i + E[e - 7] + r + E[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = f(o, 6) ^ f(o, 11) ^ f(o, 25), u = l + t + x(o, s, c) + T[e] + E[e] | 0, d = (f(n, 2) ^ f(n, 13) ^ f(n, 22)) + S(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		u(E);
	}
	destroy() {
		this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), u(this.buffer);
	}
}, O = class extends D {
	constructor() {
		super(32, w);
	}
}, k = /* @__PURE__ */ function(e, t = {}) {
	if (typeof e != "function") throw TypeError("\"hashCons\" expected function, got type=" + typeof e);
	t = y({}, t, "info");
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}(() => new O(), { oid: Uint8Array.from([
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
	1
]) }), A = class {
	oHash;
	iHash;
	blockLen;
	outputLen;
	canXOF = !1;
	finished = !1;
	destroyed = !1;
	constructor(e, t) {
		if (i(e), _(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("expected Hash instance");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let n = this.blockLen, r = new Uint8Array(n);
		r.set(t.length > n ? e.create().update(t).digest() : t);
		for (let e = 0; e < r.length; e++) r[e] ^= 54;
		this.iHash.update(r), this.oHash = e.create();
		for (let e = 0; e < r.length; e++) r[e] ^= 106;
		this.oHash.update(r), u(r);
	}
	update(e) {
		return s(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		s(this), c(e, this), this.finished = !0;
		let t = e.subarray(0, this.outputLen);
		this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o, canXOF: s } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.canXOF = s, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, ie = /* @__PURE__ */ (() => {
	let e = ((e, t, n) => new A(e, t).update(n).digest());
	return e.create = (e, t) => new A(e, t), e;
})(), j = (e) => Object.freeze(e());
function M(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function N(e) {
	if (!M(e)) throw TypeError("Uint8Array expected");
}
function P(e, t) {
	if (typeof t != "string") throw TypeError(`${e}: string expected`);
	return !0;
}
function F(e, t = "number") {
	if (typeof e != "number") throw TypeError(`${t}: expected number, got ${typeof e}`);
	if (!Number.isSafeInteger(e)) throw RangeError(`${t}: expected safe integer, got ${e}`);
}
function I(e, t) {
	if (!Array.isArray(t) || t.length !== 0 && !t.every((e) => Number.isSafeInteger(e))) throw TypeError(`${e}: array of numbers expected`);
}
function L(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
var R = /* @__PURE__ */ (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function z(e, t = e.length) {
	let n = Array(t);
	for (let r = 0; r < t; r++) n[r] = e[r];
	return n;
}
var B = /* @__PURE__ */ (() => {
	try {
		let e = new TextDecoder();
		return e.decode(Uint8Array.of(65, 48, 43, 127)) === "A0+" ? e : void 0;
	} catch {}
})(), V = 8192;
function H(e) {
	if (F(e), e <= 0 || e > 8) throw RangeError("radix2: bits should be in (0..8]");
	let t = R[e] - 1;
	return {
		encode: (n) => {
			N(n);
			let r = n.length, i = new Uint8Array(Math.ceil(r * 8 / e)), a = 0, o = 0, s = 0;
			for (let c = 0; c < r;) for (c + 2 < r ? (a = a << 24 | n[c] << 16 | n[c + 1] << 8 | n[c + 2], o += 24, c += 3) : (a = (a << 8 | n[c]) & 65535, o += 8, c++); o -= e, i[s++] = a >> o & t, !(o < e););
			return o > 0 && (i[s] = a << e - o & t), i;
		},
		decode: (t) => {
			let n = t.length, r = new Uint8Array(Math.floor(n * e / 8)), i = 0, a = 0, o = 0;
			for (let s = 0; s < n; s++) for (i = (i << e | t[s]) & 65535, a += e; a >= 8; a -= 8) r[o++] = i >> a - 8 & 255;
			if (i = i << 8 - a & 255, a >= e) throw Error("Excess padding");
			if (i > 0) throw Error(`Non-zero padding: ${i}`);
			return r;
		}
	};
}
function U(e, t) {
	let n = e.length;
	if (n > 128) throw Error("alphabet: max 128 letters");
	let r = new Uint8Array(n), i = (/* @__PURE__ */ new Int8Array(128)).fill(-1);
	for (let t = 0; t < n; t++) {
		let n = e.charCodeAt(t);
		if (e.codePointAt(t) !== n || n > 127) throw Error("alphabet: single-char ASCII letters only");
		r[t] = n, i[n] = t;
	}
	if (t !== void 0) for (let e of Object.keys(t)) {
		let n = e.charCodeAt(0), r = i[t[e].charCodeAt(0)];
		if (e.length !== 1 || n > 127 || r === void 0 || r === -1) throw Error(`alphabet: invalid alias ${e}`);
		i[n] = r;
	}
	return {
		encode: (e) => {
			let t = new Uint8Array(e.length);
			for (let n = 0; n < e.length; n++) {
				let i = e[n], a = r[i];
				if (a === void 0) throw Error(`alphabet.encode: invalid digit ${i}`);
				t[n] = a;
			}
			return function(e) {
				let t = e.length;
				if (B !== void 0 && t >= 12) return B.decode(e);
				if (t <= V) return String.fromCharCode.apply(null, e);
				let n = "";
				for (let r = 0; r < t; r += V) n += String.fromCharCode.apply(null, e.subarray(r, r + V));
				return n;
			}(t);
		},
		decode: (t) => {
			P("decode", t);
			let n = t.length, r = new Uint8Array(n);
			for (let a = 0; a < n; a++) {
				let n = t.charCodeAt(a), o = n < 128 ? i[n] : -1;
				if (o === -1) throw Error(`Unknown letter "${t[a]}". Allowed: ${e}`);
				r[a] = o;
			}
			return r;
		}
	};
}
function W(e, t = "=") {
	return F(e), P("padding", t), {
		encode(n) {
			for (; n.length * e % 8;) n += t;
			return n;
		},
		decode(n) {
			P("decode", n);
			let r = n.length;
			if (r * e % 8) throw Error("padding: invalid length");
			for (; r > 0 && n[r - 1] === t; r--) if ((r - 1) * e % 8 == 0) throw Error("padding: excess padding");
			return n.slice(0, r);
		}
	};
}
function G(e) {
	return function(e) {
		if (typeof e != "function") throw TypeError("function expected");
		return !0;
	}(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
var K = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", q = /[\t\n\f\r ]/, J = (e, t) => {
	P("base64", e);
	let n = t ? "base64url" : "base64";
	if (e.length > 0 && q.test(e)) throw Error("invalid base64");
	return Uint8Array.fromBase64(e, {
		alphabet: n,
		lastChunkHandling: "strict"
	});
}, ae = /* @__PURE__ */ j(() => L(H(6), U("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), W(6))), oe = /* @__PURE__ */ j(() => K ? {
	encode(e) {
		return N(e), e.toBase64();
	},
	decode(e) {
		return J(e, !1);
	}
} : ae), Y = /* @__PURE__ */ U("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), se = /^[\x21-\x60\x7b-\x7e]+$/;
function X(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t.charCodeAt(n);
		if (r < 33 || r > 126) throw Error(`${e}: printable ASCII expected`);
	}
}
var Z = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function Q(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < Z.length; e++) (t >> e & 1) == 1 && (n ^= Z[e]);
	return n;
}
function $(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = Q(i) ^ n >> 5;
	}
	i = Q(i);
	for (let t = 0; t < r; t++) i = Q(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = Q(i) ^ e;
	for (let e = 0; e < 6; e++) i = Q(i);
	i ^= n;
	let a = /* @__PURE__ */ new Uint8Array(6);
	for (let e = 0; e < 6; e++) a[e] = i >>> 5 * (5 - e) & 31;
	return Y.encode(a);
}
var ce = /* @__PURE__ */ j(() => function(e) {
	let t = H(5), n = (e) => {
		N(e);
		let t = e.length, n = Array(Math.ceil(t * 8 / 5)), r = 0, i = 0, a = 0;
		for (let o = 0; o < t; o++) for (r = r << 8 | e[o], i += 8; i >= 5; i -= 5) n[a++] = r >> i - 5 & 31;
		return i > 0 && (n[a] = r << 5 - i & 31), n;
	}, r = (e) => {
		I("radix2.decode", e);
		let n = e.length, r = new Uint8Array(n);
		for (let t = 0; t < n; t++) {
			let n = e[t];
			if (n < 0 || n >= 32) throw Error(`convertRadix2: invalid word=${n}`);
			r[t] = n;
		}
		return t.decode(r);
	}, i = G(r);
	function a(e, t, n = 90) {
		P("bech32.encode prefix", e), n !== !1 && F(n, "limit"), M(t) && (t = z(t)), I("bech32.encode", t);
		let r = e.length;
		if (r === 0) throw TypeError(`Invalid prefix length ${r}`);
		let i = r + 7 + t.length;
		if (n !== !1 && i > n) throw TypeError(`Length ${i} exceeds limit ${n}`);
		X("bech32.encode prefix", e);
		let a = e.toLowerCase(), o = $(a, t, 1);
		return `${a}1${Y.encode(function(e) {
			let t = e.length, n = new Uint8Array(t);
			for (let r = 0; r < t; r++) {
				let t = e[r];
				if (t < 0 || t >= 32) throw Error(`alphabet.encode: invalid digit ${t}`);
				n[r] = t;
			}
			return n;
		}(t))}${o}`;
	}
	function o(e, t = 90) {
		P("bech32.decode input", e), t !== !1 && F(t, "limit");
		let n = e.length;
		if (n < 8 || t !== !1 && n > t) throw TypeError(`invalid string length ${n}, expected (8..${t})`);
		let r = e.toLowerCase();
		if (e !== r && !se.test(e)) throw X("bech32.decode input", e), Error("mixed-case string not allowed");
		let i = r.lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("invalid separator \"1\"");
		let a = r.slice(0, i), o = r.slice(i + 1);
		if (o.length < 6) throw Error("invalid data length");
		let s = Y.decode(o), c = z(s, s.length - 6), l = $(a, c, 1);
		if (!o.endsWith(l)) throw Error(`Invalid checksum in ${e}`);
		return {
			prefix: a,
			words: c
		};
	}
	return {
		encode: a,
		decode: o,
		encodeFromBytes: function(e, t) {
			return a(e, n(t));
		},
		decodeToBytes: function(e, t = 90) {
			let { prefix: n, words: i } = o(e, t);
			return {
				prefix: n,
				words: i,
				bytes: r(i)
			};
		},
		decodeUnsafe: G(o),
		fromWords: r,
		fromWordsUnsafe: i,
		toWords: n
	};
}("bech32"));
export { t as _, _ as a, r as c, re as d, d as f, b as g, ne as h, k as i, y as l, l as m, ce as n, i as o, te as p, ie as r, m as s, oe as t, u, n as v, e as y };

var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n & 1 || t(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, c = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, l = (n, r, o) => (o = n == null ? {} : e(i(n)), c(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), u = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
function d(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var f = /^[0-9a-f]{64}$/i, p = /^[0-9a-f]{64}$/;
function m(e) {
	return typeof e == "string" && f.test(e);
}
function h(e) {
	return typeof e == "string" && p.test(e);
}
function g(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function _(e, t = "") {
	if (!Number.isSafeInteger(e) || e < 0) {
		let n = t && `"${t}" `;
		throw Error(`${n}expected integer >= 0, got ${e}`);
	}
}
function v(e, t, n = "") {
	let r = g(e), i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function ee(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash must wrapped by utils.createHasher");
	_(e.outputLen), _(e.blockLen);
}
function y(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function te(e, t) {
	v(e, void 0, "digestInto() output");
	let n = t.outputLen;
	if (e.length < n) throw Error("\"digestInto() output\" expected to be of length >=" + n);
}
function b(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function x(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function S(e, t) {
	return e << 32 - t | e >>> t;
}
var C = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", w = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function T(e) {
	if (v(e), C) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += w[e[n]];
	return t;
}
var E = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function D(e) {
	if (e >= E._0 && e <= E._9) return e - E._0;
	if (e >= E.A && e <= E.F) return e - (E.A - 10);
	if (e >= E.a && e <= E.f) return e - (E.a - 10);
}
function O(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (C) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = D(e.charCodeAt(i)), a = D(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function k(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		v(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function A(e = 32) {
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	return t.getRandomValues(new Uint8Array(e));
}
var j = (e) => ({ oid: Uint8Array.from([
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
function M(e, t, n) {
	return e & t ^ ~e & n;
}
function N(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var P = class {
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
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = x(this.buffer);
	}
	update(e) {
		y(this), v(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = x(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		y(this), te(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, b(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		n.setBigUint64(r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = x(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen must be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		(e ||= new this.constructor()).set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
	}
	clone() {
		return this._cloneInto();
	}
}, F = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), I = /* @__PURE__ */ Uint32Array.from([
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
]), L = /* @__PURE__ */ new Uint32Array(64), ne = class extends P {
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
		for (let n = 0; n < 16; n++, t += 4) L[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = L[e - 15], n = L[e - 2], r = S(t, 7) ^ S(t, 18) ^ t >>> 3, i = S(n, 17) ^ S(n, 19) ^ n >>> 10;
			L[e] = i + L[e - 7] + r + L[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = S(o, 6) ^ S(o, 11) ^ S(o, 25), u = l + t + M(o, s, c) + I[e] + L[e] | 0, d = (S(n, 2) ^ S(n, 13) ^ S(n, 22)) + N(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		b(L);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), b(this.buffer);
	}
}, re = class extends ne {
	A = F[0] | 0;
	B = F[1] | 0;
	C = F[2] | 0;
	D = F[3] | 0;
	E = F[4] | 0;
	F = F[5] | 0;
	G = F[6] | 0;
	H = F[7] | 0;
	constructor() {
		super(32);
	}
}, R = /* @__PURE__ */ function(e, t = {}) {
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}(() => new re(), /* @__PURE__ */ j(1)), ie = /* @__PURE__ */ BigInt(0), ae = /* @__PURE__ */ BigInt(1);
function oe(e, t = "") {
	if (typeof e != "boolean") {
		let n = t && `"${t}" `;
		throw Error(n + "expected boolean, got type=" + typeof e);
	}
	return e;
}
function se(e) {
	if (typeof e == "bigint") {
		if (!he(e)) throw Error("positive bigint expected, got " + e);
	} else _(e);
	return e;
}
function ce(e) {
	let t = se(e).toString(16);
	return t.length & 1 ? "0" + t : t;
}
function le(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? ie : BigInt("0x" + e);
}
function ue(e) {
	return le(T(e));
}
function de(e) {
	return le(T(function(e) {
		return Uint8Array.from(e);
	}(v(e)).reverse()));
}
function fe(e, t) {
	_(t), e = se(e);
	let n = O(e.toString(16).padStart(t * 2, "0"));
	if (n.length !== t) throw Error("number too large");
	return n;
}
function pe(e, t) {
	return fe(e, t).reverse();
}
function me(e) {
	return Uint8Array.from(e, (t, n) => {
		let r = t.charCodeAt(0);
		if (t.length !== 1 || r > 127) throw Error(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
		return r;
	});
}
var he = (e) => typeof e == "bigint" && ie <= e;
function ge(e) {
	let t = 0;
	for (; e > ie; e >>= ae, t += 1);
	return t;
}
var _e = (e) => (ae << BigInt(e)) - ae;
function et(e, t, n) {
	if (_(e, "hashLen"), _(t, "qByteLen"), typeof n != "function") throw Error("hmacFn must be a function");
	let r = (e) => new Uint8Array(e), i = Uint8Array.of(), a = Uint8Array.of(0), o = Uint8Array.of(1), s = r(e), c = r(e), l = 0, u = () => {
		s.fill(1), c.fill(0), l = 0;
	}, d = (...e) => n(c, k(s, ...e)), f = (e = i) => {
		c = d(a, e), s = d(), e.length !== 0 && (c = d(o, e), s = d());
	}, p = () => {
		if (l++ >= 1e3) throw Error("drbg: tried max amount of iterations");
		let e = 0, n = [];
		for (; e < t;) {
			s = d();
			let t = s.slice();
			n.push(t), e += s.length;
		}
		return k(...n);
	};
	return (e, t) => {
		u(), f(e);
		let n;
		for (; !(n = t(p()));) f();
		return u(), n;
	};
}
function tt(e, t = {}, n = {}) {
	if (!e || typeof e != "object") throw Error("expected valid options object");
	function r(t, n, r) {
		let i = e[t];
		if (r && i === void 0) return;
		let a = typeof i;
		if (a !== n || i === null) throw Error(`param "${t}" is invalid: expected ${n}, got ${a}`);
	}
	let i = (e, t) => Object.entries(e).forEach(([e, n]) => r(e, n, t));
	i(t, !1), i(n, !0);
}
function nt(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
var z = /* @__PURE__ */ BigInt(0), B = /* @__PURE__ */ BigInt(1), rt = /* @__PURE__ */ BigInt(2), it = /* @__PURE__ */ BigInt(3), at = /* @__PURE__ */ BigInt(4), ot = /* @__PURE__ */ BigInt(5), st = /* @__PURE__ */ BigInt(7), ct = /* @__PURE__ */ BigInt(8), lt = /* @__PURE__ */ BigInt(9), ut = /* @__PURE__ */ BigInt(16);
function V(e, t) {
	let n = e % t;
	return n >= z ? n : t + n;
}
function H(e, t, n) {
	let r = e;
	for (; t-- > z;) r *= r, r %= n;
	return r;
}
function dt(e, t) {
	if (e === z) throw Error("invert: expected non-zero number");
	if (t <= z) throw Error("invert: expected positive modulus, got " + t);
	let n = V(e, t), r = t, i = z, a = B, o = B, s = z;
	for (; n !== z;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== B) throw Error("invert: does not exist");
	return V(i, t);
}
function ft(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function pt(e, t) {
	let n = (e.ORDER + B) / at, r = e.pow(t, n);
	return ft(e, r, t), r;
}
function mt(e, t) {
	let n = (e.ORDER - ot) / ct, r = e.mul(t, rt), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, rt), i), s = e.mul(a, e.sub(o, e.ONE));
	return ft(e, s, t), s;
}
function ht(e) {
	let t = sn(e), n = gt(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + st) / ut;
	return (e, t) => {
		let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
		n = e.cmov(n, s, u), s = e.cmov(l, c, d);
		let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
		return ft(e, p, t), p;
	};
}
function gt(e) {
	if (e < it) throw Error("sqrt is not defined for small field");
	let t = e - B, n = 0;
	for (; t % rt === z;) t /= rt, n++;
	let r = rt, i = sn(e);
	for (; rn(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return pt;
	let a = i.pow(r, t), o = (t + B) / rt;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (rn(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = B << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function _t(e) {
	return e % at === it ? pt : e % ct === ot ? mt : e % ut === lt ? ht(e) : gt(e);
}
var en = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function tn(e, t, n) {
	if (n < z) throw Error("invalid exponent, negatives unsupported");
	if (n === z) return e.ONE;
	if (n === B) return t;
	let r = e.ONE, i = t;
	for (; n > z;) n & B && (r = e.mul(r, i)), i = e.sqr(i), n >>= B;
	return r;
}
function nn(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function rn(e, t) {
	let n = (e.ORDER - B) / rt, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function an(e, t) {
	t !== void 0 && _(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
var on = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = z;
	ONE = B;
	_lengths;
	_sqrt;
	_mod;
	constructor(e, t = {}) {
		if (e <= z) throw Error("invalid field: expected ORDER > 0, got " + e);
		let n;
		this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && (this.sqrt = t.sqrt), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = t.allowedLengths?.slice()), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
		let { nBitLength: r, nByteLength: i } = an(e, n);
		if (i > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
		this.ORDER = e, this.BITS = r, this.BYTES = i, this._sqrt = void 0, Object.preventExtensions(this);
	}
	create(e) {
		return V(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw Error("invalid field element: expected bigint, got " + typeof e);
		return z <= e && e < this.ORDER;
	}
	is0(e) {
		return e === z;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & B) === B;
	}
	neg(e) {
		return V(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return V(e * e, this.ORDER);
	}
	add(e, t) {
		return V(e + t, this.ORDER);
	}
	sub(e, t) {
		return V(e - t, this.ORDER);
	}
	mul(e, t) {
		return V(e * t, this.ORDER);
	}
	pow(e, t) {
		return tn(this, e, t);
	}
	div(e, t) {
		return V(e * dt(t, this.ORDER), this.ORDER);
	}
	sqrN(e) {
		return e * e;
	}
	addN(e, t) {
		return e + t;
	}
	subN(e, t) {
		return e - t;
	}
	mulN(e, t) {
		return e * t;
	}
	inv(e) {
		return dt(e, this.ORDER);
	}
	sqrt(e) {
		return this._sqrt ||= _t(this.ORDER), this._sqrt(this, e);
	}
	toBytes(e) {
		return this.isLE ? pe(e, this.BYTES) : fe(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		v(e);
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (!n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? de(e) : ue(e);
		if (o && (s = V(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return nn(this, e);
	}
	cmov(e, t, n) {
		return n ? t : e;
	}
};
function sn(e, t = {}) {
	return new on(e, t);
}
function cn(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function ln(e) {
	let t = cn(e);
	return t + Math.ceil(t / 2);
}
function un(e, t, n = !1) {
	v(e);
	let r = e.length, i = cn(t), a = ln(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = V(n ? de(e) : ue(e), t - B) + B;
	return n ? pe(o, i) : fe(o, i);
}
var dn = /* @__PURE__ */ BigInt(0), fn = /* @__PURE__ */ BigInt(1);
function pn(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function mn(e, t) {
	let n = nn(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function hn(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function gn(e, t) {
	hn(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: _e(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function _n(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += fn);
	let l = t * r, u = l + Math.abs(s) - 1, d = s === 0, f = s < 0, p = t % 2 != 0;
	return {
		nextN: c,
		offset: u,
		isZero: d,
		isNeg: f,
		isNegF: p,
		offsetF: l
	};
}
var er = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap();
function nr(e) {
	return tr.get(e) || 1;
}
function rr(e) {
	if (e !== dn) throw Error("invalid wNAF");
}
var ir = class {
	BASE;
	ZERO;
	Fn;
	bits;
	constructor(e, t) {
		this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = t;
	}
	_unsafeLadder(e, t, n = this.ZERO) {
		let r = e;
		for (; t > dn;) t & fn && (n = n.add(r)), r = r.double(), t >>= fn;
		return n;
	}
	precomputeWindow(e, t) {
		let { windows: n, windowSize: r } = gn(t, this.bits), i = [], a = e, o = a;
		for (let e = 0; e < n; e++) {
			o = a, i.push(o);
			for (let e = 1; e < r; e++) o = o.add(a), i.push(o);
			a = o.double();
		}
		return i;
	}
	wNAF(e, t, n) {
		if (!this.Fn.isValid(n)) throw Error("invalid scalar");
		let r = this.ZERO, i = this.BASE, a = gn(e, this.bits);
		for (let e = 0; e < a.windows; e++) {
			let { nextN: o, offset: s, isZero: c, isNeg: l, isNegF: u, offsetF: d } = _n(n, e, a);
			n = o, c ? i = i.add(pn(u, t[d])) : r = r.add(pn(l, t[s]));
		}
		return rr(n), {
			p: r,
			f: i
		};
	}
	wNAFUnsafe(e, t, n, r = this.ZERO) {
		let i = gn(e, this.bits);
		for (let e = 0; e < i.windows && n !== dn; e++) {
			let { nextN: a, offset: o, isZero: s, isNeg: c } = _n(n, e, i);
			if (n = a, !s) {
				let e = t[o];
				r = r.add(c ? e.negate() : e);
			}
		}
		return rr(n), r;
	}
	getPrecomputes(e, t, n) {
		let r = er.get(t);
		return r || (r = this.precomputeWindow(t, e), e !== 1 && (typeof n == "function" && (r = n(r)), er.set(t, r))), r;
	}
	cached(e, t, n) {
		let r = nr(e);
		return this.wNAF(r, this.getPrecomputes(r, e, n), t);
	}
	unsafe(e, t, n, r) {
		let i = nr(e);
		return i === 1 ? this._unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
	}
	createCache(e, t) {
		hn(t, this.bits), tr.set(e, t), er.delete(e);
	}
	hasCache(e) {
		return nr(e) !== 1;
	}
};
function ar(e, t, n, r) {
	let i = t, a = e.ZERO, o = e.ZERO;
	for (; n > dn || r > dn;) n & fn && (a = a.add(i)), r & fn && (o = o.add(i)), i = i.double(), n >>= fn, r >>= fn;
	return {
		p1: a,
		p2: o
	};
}
function or(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return function(e) {
			return tt(e, en.reduce((e, t) => (e[t] = "function", e), {
				ORDER: "bigint",
				BYTES: "number",
				BITS: "number"
			})), e;
		}(t), t;
	}
	return sn(e, { isLE: n });
}
function sr(e, t, n = {}, r) {
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(typeof n == "bigint" && n > dn)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = or(t.p, n.Fp, r), a = or(t.n, n.Fn, r), o = [
		"Gx",
		"Gy",
		"a",
		e === "weierstrass" ? "b" : "d"
	];
	for (let e of o) if (!i.isValid(t[e])) throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);
	return t = Object.freeze(Object.assign({}, t)), {
		CURVE: t,
		Fp: i,
		Fn: a
	};
}
function cr(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
var lr = class {
	oHash;
	iHash;
	blockLen;
	outputLen;
	finished = !1;
	destroyed = !1;
	constructor(e, t) {
		if (ee(e), v(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let n = this.blockLen, r = new Uint8Array(n);
		r.set(t.length > n ? e.create().update(t).digest() : t);
		for (let e = 0; e < r.length; e++) r[e] ^= 54;
		this.iHash.update(r), this.oHash = e.create();
		for (let e = 0; e < r.length; e++) r[e] ^= 106;
		this.oHash.update(r), b(r);
	}
	update(e) {
		return y(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		y(this), v(e, this.outputLen, "output"), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
}, ur = (e, t, n) => new lr(e, t).update(n).digest();
ur.create = (e, t) => new lr(e, t);
var dr = (e, t) => (e + (e >= 0 ? t : -t) / ei) / t;
function fr(e, t, n) {
	let [[r, i], [a, o]] = t, s = dr(o * e, n), c = dr(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < gr, f = u < gr;
	d && (l = -l), f && (u = -u);
	let p = _e(Math.ceil(ge(n) / 2)) + _r;
	if (l < gr || l >= p || u < gr || u >= p) throw Error("splitScalar (endomorphism): failed, k=" + e);
	return {
		k1neg: d,
		k1: l,
		k2neg: f,
		k2: u
	};
}
function pr(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function mr(e, t) {
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return oe(n.lowS, "lowS"), oe(n.prehash, "prehash"), n.format !== void 0 && pr(n.format), n;
}
var hr = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = hr;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = ce(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? ce(i.length / 2 | 128) : "";
			return ce(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = hr, r = 0;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
			let i = t[r++], a = !!(i & 128), o = 0;
			if (!a) o = i;
			else {
				let e = i & 127;
				if (!e) throw new n("tlv.decode(long): indefinite length not supported");
				if (e > 4) throw new n("tlv.decode(long): byte length is too big");
				let a = t.subarray(r, r + e);
				if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
				if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (let e of a) o = o << 8 | e;
				if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			let s = t.subarray(r, r + o);
			if (s.length !== o) throw new n("tlv.decode: wrong value length");
			return {
				v: s,
				l: t.subarray(r + o)
			};
		}
	},
	_int: {
		encode(e) {
			let { Err: t } = hr;
			if (e < gr) throw new t("integer: negative integers are not allowed");
			let n = ce(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = hr;
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return ue(e);
		}
	},
	toSig(e) {
		let { Err: t, _int: n, _tlv: r } = hr, i = v(e, void 0, "signature"), { v: a, l: o } = r.decode(48, i);
		if (o.length) throw new t("invalid signature: left bytes after parsing");
		let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
		if (u.length) throw new t("invalid signature: left bytes after parsing");
		return {
			r: n.decode(s),
			s: n.decode(l)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = hr, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, gr = BigInt(0), _r = BigInt(1), ei = BigInt(2), ti = BigInt(3), ni = BigInt(4);
function ri(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function ii(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function ai(e, t = {}) {
	let { Fn: n } = e, r = t.randomBytes || A, i = Object.assign(ii(e.Fp, n), { seed: ln(n.ORDER) });
	function a(e = r(i.seed)) {
		return un(v(e, i.seed, "seed"), n.ORDER);
	}
	function o(t, r = !0) {
		return e.BASE.multiply(n.fromBytes(t)).toBytes(r);
	}
	function s(e) {
		let { secretKey: t, publicKey: r, publicKeyUncompressed: a } = i;
		if (!g(e) || "_lengths" in n && n._lengths || t === r) return;
		let o = v(e, void 0, "key").length;
		return o === r || o === a;
	}
	let c = {
		isValidSecretKey: function(e) {
			try {
				let t = n.fromBytes(e);
				return n.isValidNot0(t);
			} catch {
				return !1;
			}
		},
		isValidPublicKey: function(t, n) {
			let { publicKey: r, publicKeyUncompressed: a } = i;
			try {
				let i = t.length;
				return n === !0 && i !== r || n === !1 && i !== a ? !1 : !!e.fromBytes(t);
			} catch {
				return !1;
			}
		},
		randomSecretKey: a
	}, l = cr(a, o);
	return Object.freeze({
		getPublicKey: o,
		getSharedSecret: function(t, r, i = !0) {
			if (s(t) === !0) throw Error("first arg must be private key");
			if (s(r) === !1) throw Error("second arg must be public key");
			let a = n.fromBytes(t);
			return e.fromBytes(r).multiply(a).toBytes(i);
		},
		keygen: l,
		Point: e,
		utils: c,
		lengths: i
	});
}
var oi = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, si = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, ci = /* @__PURE__ */ BigInt(0), li = /* @__PURE__ */ BigInt(2), ui = sn(oi.p, { sqrt: function(e) {
	let t = oi.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = H(H(H(u, n, t) * u % t, n, t) * u % t, li, t) * l % t, f = H(d, i, t) * d % t, p = H(f, a, t) * f % t, m = H(p, s, t) * p % t, h = H(H(H(H(H(H(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, li, t);
	if (!ui.eql(ui.sqr(h), e)) throw Error("Cannot find square root");
	return h;
} }), di = /* @__PURE__ */ function(e, t = {}) {
	let n = sr("weierstrass", e, t), { Fp: r, Fn: i } = n, a = n.CURVE, { h: o, n: s } = a;
	tt(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object"
	});
	let { endo: c } = t;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let l = ii(r, i);
	function u() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	let d = t.toBytes || function(e, t, n) {
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return oe(n, "isCompressed"), n ? (u(), k(ri(!r.isOdd(a)), o)) : k(Uint8Array.of(4), o, r.toBytes(a));
	}, f = t.fromBytes || function(e) {
		v(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = l, i = e.length, a = e[0], o = e.subarray(1);
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = p(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			u();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!m(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	};
	function p(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function m(e, t) {
		let n = r.sqr(t), i = p(e);
		return r.eql(n, i);
	}
	if (!m(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let h = r.mul(r.pow(a.a, ti), ni), g = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(h, g))) throw Error("bad curve params: a or b");
	function _(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return t;
	}
	function ee(e) {
		if (!(e instanceof S)) throw Error("Weierstrass Point expected");
	}
	function y(e) {
		if (!c || !c.basises) throw Error("no endo");
		return fr(e, c.basises, i.ORDER);
	}
	let te = nt((e, t) => {
		let { X: n, Y: i, Z: a } = e;
		if (r.eql(a, r.ONE)) return {
			x: n,
			y: i
		};
		let o = e.is0();
		t ??= o ? r.ONE : r.inv(a);
		let s = r.mul(n, t), c = r.mul(i, t), l = r.mul(a, t);
		if (o) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (!r.eql(l, r.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), b = nt((e) => {
		if (e.is0()) {
			if (t.allowInfinityPoint && !r.is0(e.Y)) return;
			throw Error("bad point: ZERO");
		}
		let { x: n, y: i } = e.toAffine();
		if (!r.isValid(n) || !r.isValid(i)) throw Error("bad point: x or y not field elements");
		if (!m(n, i)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	function x(e, t, n, i, a) {
		return n = new S(r.mul(n.X, e), n.Y, n.Z), t = pn(i, t), n = pn(a, n), t.add(n);
	}
	class S {
		static BASE = new S(a.Gx, a.Gy, r.ONE);
		static ZERO = new S(r.ZERO, r.ONE, r.ZERO);
		static Fp = r;
		static Fn = i;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = _("x", e), this.Y = _("y", t, !0), this.Z = _("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof S) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? S.ZERO : new S(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = S.fromAffine(f(v(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return S.fromBytes(O(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return w.createCache(this, e), t || this.multiply(ti), this;
		}
		assertValidity() {
			b(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			ee(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new S(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { a: e, b: t } = a, n = r.mul(t, ti), { X: i, Y: o, Z: s } = this, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(i, i), f = r.mul(o, o), p = r.mul(s, s), m = r.mul(i, o);
			return m = r.add(m, m), u = r.mul(i, s), u = r.add(u, u), c = r.mul(e, u), l = r.mul(n, p), l = r.add(c, l), c = r.sub(f, l), l = r.add(f, l), l = r.mul(c, l), c = r.mul(m, c), u = r.mul(n, u), p = r.mul(e, p), m = r.sub(d, p), m = r.mul(e, m), m = r.add(m, u), u = r.add(d, d), d = r.add(u, d), d = r.add(d, p), d = r.mul(d, m), l = r.add(l, d), p = r.mul(o, s), p = r.add(p, p), d = r.mul(p, m), c = r.sub(c, d), u = r.mul(p, f), u = r.add(u, u), u = r.add(u, u), new S(c, l, u);
		}
		add(e) {
			ee(e);
			let { X: t, Y: n, Z: i } = this, { X: o, Y: s, Z: c } = e, l = r.ZERO, u = r.ZERO, d = r.ZERO, f = a.a, p = r.mul(a.b, ti), m = r.mul(t, o), h = r.mul(n, s), g = r.mul(i, c), _ = r.add(t, n), v = r.add(o, s);
			_ = r.mul(_, v), v = r.add(m, h), _ = r.sub(_, v), v = r.add(t, i);
			let y = r.add(o, c);
			return v = r.mul(v, y), y = r.add(m, g), v = r.sub(v, y), y = r.add(n, i), l = r.add(s, c), y = r.mul(y, l), l = r.add(h, g), y = r.sub(y, l), d = r.mul(f, v), l = r.mul(p, g), d = r.add(l, d), l = r.sub(h, d), d = r.add(h, d), u = r.mul(l, d), h = r.add(m, m), h = r.add(h, m), g = r.mul(f, g), v = r.mul(p, v), h = r.add(h, g), g = r.sub(m, g), g = r.mul(f, g), v = r.add(v, g), m = r.mul(h, v), u = r.add(u, m), m = r.mul(y, v), l = r.mul(_, l), l = r.sub(l, m), m = r.mul(_, h), d = r.mul(y, d), d = r.add(d, m), new S(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(S.ZERO);
		}
		multiply(e) {
			let { endo: n } = t;
			if (!i.isValidNot0(e)) throw Error("invalid scalar: out of range");
			let r, a, o = (e) => w.cached(this, e, (e) => mn(S, e));
			if (n) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = y(e), { p: l, f: u } = o(i), { p: d, f } = o(c);
				a = u.add(f), r = x(n.beta, l, d, t, s);
			} else {
				let { p: t, f: n } = o(e);
				r = t, a = n;
			}
			return mn(S, [r, a])[0];
		}
		multiplyUnsafe(e) {
			let { endo: n } = t, r = this;
			if (!i.isValid(e)) throw Error("invalid scalar: out of range");
			if (e === gr || r.is0()) return S.ZERO;
			if (e === _r) return r;
			if (w.hasCache(this)) return this.multiply(e);
			if (n) {
				let { k1neg: t, k1: i, k2neg: a, k2: o } = y(e), { p1: s, p2: c } = ar(S, r, i, o);
				return x(n.beta, s, c, t, a);
			}
			return w.unsafe(r, e);
		}
		toAffine(e) {
			return te(this, e);
		}
		isTorsionFree() {
			let { isTorsionFree: e } = t;
			return o === _r ? !0 : e ? e(S, this) : w.unsafe(this, s).is0();
		}
		clearCofactor() {
			let { clearCofactor: e } = t;
			return o === _r ? this : e ? e(S, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(o).is0();
		}
		toBytes(e = !0) {
			return oe(e, "isCompressed"), this.assertValidity(), d(S, this, e);
		}
		toHex(e = !0) {
			return T(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let C = i.BITS, w = new ir(S, t.endo ? Math.ceil(C / 2) : C);
	return S.BASE.precompute(8), S;
}(oi, {
	Fp: ui,
	endo: si
}), fi = /* @__PURE__ */ function(e, t, n = {}) {
	ee(t), tt(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	}), n = Object.assign({}, n);
	let r = n.randomBytes || A, i = n.hmac || ((e, n) => ur(t, e, n)), { Fp: a, Fn: o } = e, { ORDER: s, BITS: c } = o, { keygen: l, getPublicKey: u, getSharedSecret: d, utils: f, lengths: p } = ai(e, n), m = {
		prehash: !0,
		lowS: typeof n.lowS != "boolean" || n.lowS,
		format: "compact",
		extraEntropy: !1
	}, h = s * ei < a.ORDER;
	function _(e) {
		return e > s >> _r;
	}
	function y(e, t) {
		if (!o.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function te() {
		if (h) throw Error("\"recovered\" sig type is not supported for cofactor >2 curves");
	}
	function b(e, t) {
		pr(t);
		let n = p.signature;
		return v(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0);
	}
	class x {
		r;
		s;
		recovery;
		constructor(e, t, n) {
			if (this.r = y("r", e), this.s = y("s", t), n != null) {
				if (te(), ![
					0,
					1,
					2,
					3
				].includes(n)) throw Error("invalid recovery id");
				this.recovery = n;
			}
			Object.freeze(this);
		}
		static fromBytes(e, t = m.format) {
			b(e, t);
			let n;
			if (t === "der") {
				let { r: t, s: n } = hr.toSig(v(e));
				return new x(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = p.signature / 2, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new x(o.fromBytes(i), o.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(O(e), t);
		}
		assertRecovery() {
			let { recovery: e } = this;
			if (e == null) throw Error("invalid recovery id: must be present");
			return e;
		}
		addRecoveryBit(e) {
			return new x(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let { r: n, s: r } = this, i = this.assertRecovery(), c = i === 2 || i === 3 ? n + s : n;
			if (!a.isValid(c)) throw Error("invalid recovery id: sig.r+curve.n != R.x");
			let l = a.toBytes(c), u = e.fromBytes(k(ri(!(i & 1)), l)), d = o.inv(c), f = C(v(t, void 0, "msgHash")), p = o.create(-f * d), m = o.create(r * d), h = e.BASE.multiplyUnsafe(p).add(u.multiplyUnsafe(m));
			if (h.is0()) throw Error("invalid recovery: point at infinify");
			return h.assertValidity(), h;
		}
		hasHighS() {
			return _(this.s);
		}
		toBytes(e = m.format) {
			if (pr(e), e === "der") return O(hr.hexFromSig(this));
			let { r: t, s: n } = this, r = o.toBytes(t), i = o.toBytes(n);
			return e === "recovered" ? (te(), k(Uint8Array.of(this.assertRecovery()), r, i)) : k(r, i);
		}
		toHex(e) {
			return T(this.toBytes(e));
		}
	}
	let S = n.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = ue(e), n = e.length * 8 - c;
		return n > 0 ? t >> BigInt(n) : t;
	}, C = n.bits2int_modN || function(e) {
		return o.create(S(e));
	}, w = _e(c);
	function E(e) {
		return function(e, t, n, r) {
			if (!function(e, t, n) {
				return he(e) && he(t) && he(n) && t <= e && e < n;
			}(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
		}("num < 2^" + c, e, gr, w), o.toBytes(e);
	}
	function D(e, n) {
		return v(e, void 0, "message"), n ? v(t(e), void 0, "prehashed message") : e;
	}
	function j(t, n, i) {
		let { lowS: a, prehash: s, extraEntropy: c } = mr(i, m);
		t = D(t, s);
		let l = C(t), u = o.fromBytes(n);
		if (!o.isValidNot0(u)) throw Error("invalid private key");
		let d = [E(u), E(l)];
		if (c != null && c !== !1) {
			let e = c === !0 ? r(p.secretKey) : c;
			d.push(v(e, void 0, "extraEntropy"));
		}
		let f = k(...d), g = l;
		return {
			seed: f,
			k2sig: function(t) {
				let n = S(t);
				if (!o.isValidNot0(n)) return;
				let r = o.inv(n), i = e.BASE.multiply(n).toAffine(), s = o.create(i.x);
				if (s === gr) return;
				let c = o.create(r * o.create(g + s * u));
				if (c === gr) return;
				let l = (i.x === s ? 0 : 2) | Number(i.y & _r), d = c;
				return a && _(c) && (d = o.neg(c), l ^= 1), new x(s, d, h ? void 0 : l);
			}
		};
	}
	return Object.freeze({
		keygen: l,
		getPublicKey: u,
		getSharedSecret: d,
		utils: f,
		lengths: p,
		Point: e,
		sign: function(e, n, r = {}) {
			let { seed: a, k2sig: s } = j(e, n, r);
			return et(t.outputLen, o.BYTES, i)(a, s).toBytes(r.format);
		},
		verify: function(t, n, r, i = {}) {
			let { lowS: a, prehash: s, format: c } = mr(i, m);
			if (r = v(r, void 0, "publicKey"), n = D(n, s), !g(t)) {
				let e = t instanceof x ? ", use sig.toBytes()" : "";
				throw Error("verify expects Uint8Array signature" + e);
			}
			b(t, c);
			try {
				let i = x.fromBytes(t, c), s = e.fromBytes(r);
				if (a && i.hasHighS()) return !1;
				let { r: l, s: u } = i, d = C(n), f = o.inv(u), p = o.create(d * f), m = o.create(l * f), h = e.BASE.multiplyUnsafe(p).add(s.multiplyUnsafe(m));
				return !h.is0() && o.create(h.x) === l;
			} catch {
				return !1;
			}
		},
		recoverPublicKey: function(e, t, n = {}) {
			let { prehash: r } = mr(n, m);
			return t = D(t, r), x.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
		},
		Signature: x,
		hash: t
	});
}(di, R), pi = {};
function mi(e, ...t) {
	let n = pi[e];
	if (n === void 0) {
		let t = R(me(e));
		n = k(t, t), pi[e] = n;
	}
	return R(k(n, ...t));
}
var hi = (e) => e.toBytes(!0).slice(1), gi = (e) => e % li === ci;
function _i(e) {
	let { Fn: t, BASE: n } = di, r = t.fromBytes(e), i = n.multiply(r);
	return {
		scalar: gi(i.y) ? r : t.neg(r),
		bytes: hi(i)
	};
}
function ea(e) {
	let t = ui;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.create(e * e), r = t.create(n * e + BigInt(7)), i = t.sqrt(r);
	gi(i) || (i = t.neg(i));
	let a = di.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var ta = ue;
function na(...e) {
	return di.Fn.create(ta(mi("BIP0340/challenge", ...e)));
}
function ra(e) {
	return _i(e).bytes;
}
function ia(e, t, n = A(32)) {
	let { Fn: r } = di, i = v(e, void 0, "message"), { bytes: a, scalar: o } = _i(t), s = v(n, 32, "auxRand"), { bytes: c, scalar: l } = _i(mi("BIP0340/nonce", r.toBytes(o ^ ta(mi("BIP0340/aux", s))), a, i)), u = na(c, a, i), d = /* @__PURE__ */ new Uint8Array(64);
	if (d.set(c, 0), d.set(r.toBytes(r.create(l + u * o)), 32), !aa(d, i, a)) throw Error("sign: Invalid signature produced");
	return d;
}
function aa(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = di, o = v(e, 64, "signature"), s = v(t, void 0, "message"), c = v(n, 32, "publicKey");
	try {
		let e = ea(ta(c)), t = ta(o.subarray(0, 32));
		if (!r.isValidNot0(t)) return !1;
		let n = ta(o.subarray(32, 64));
		if (!i.isValidNot0(n)) return !1;
		let l = na(i.toBytes(t), hi(e), s), u = a.multiplyUnsafe(n).add(e.multiplyUnsafe(i.neg(l))), { x: d, y: f } = u.toAffine();
		return !(u.is0() || !gi(f) || d !== t);
	} catch {
		return !1;
	}
}
var oa = /* @__PURE__ */ (() => {
	let e = (e = A(48)) => un(e, oi.n);
	return {
		keygen: cr(e, ra),
		getPublicKey: ra,
		sign: ia,
		verify: aa,
		Point: di,
		utils: {
			randomSecretKey: e,
			taggedHash: mi,
			lift_x: ea,
			pointToBytes: hi
		},
		lengths: {
			secretKey: 32,
			publicKey: 32,
			publicKeyHasPrefix: !1,
			signature: 64,
			seed: 48
		}
	};
})();
function sa(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function ca(e, t) {
	return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((e) => typeof e == "string") : t.every((e) => Number.isSafeInteger(e)) : !1;
}
function la(e) {
	if (typeof e != "function") throw Error("function expected");
	return !0;
}
function ua(e, t) {
	if (typeof t != "string") throw Error(`${e}: string expected`);
	return !0;
}
function da(e) {
	if (!Number.isSafeInteger(e)) throw Error(`invalid integer: ${e}`);
}
function fa(e) {
	if (!Array.isArray(e)) throw Error("array expected");
}
function pa(e, t) {
	if (!ca(!0, t)) throw Error(`${e}: array of strings expected`);
}
function ma(e, t) {
	if (!ca(!1, t)) throw Error(`${e}: array of numbers expected`);
}
function U(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
function W(e) {
	let t = typeof e == "string" ? e.split("") : e, n = t.length;
	pa("alphabet", t);
	let r = new Map(t.map((e, t) => [e, t]));
	return {
		encode: (r) => (fa(r), r.map((r) => {
			if (!Number.isSafeInteger(r) || r < 0 || r >= n) throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);
			return t[r];
		})),
		decode: (t) => (fa(t), t.map((t) => {
			ua("alphabet.decode", t);
			let n = r.get(t);
			if (n === void 0) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
			return n;
		}))
	};
}
function G(e = "") {
	return ua("join", e), {
		encode: (t) => (pa("join.decode", t), t.join(e)),
		decode: (t) => (ua("join.decode", t), t.split(e))
	};
}
function ha(e, t = "=") {
	return da(e), ua("padding", t), {
		encode(n) {
			for (pa("padding.encode", n); n.length * e % 8;) n.push(t);
			return n;
		},
		decode(n) {
			pa("padding.decode", n);
			let r = n.length;
			if (r * e % 8) throw Error("padding: invalid, string should have whole number of bytes");
			for (; r > 0 && n[r - 1] === t; r--) if ((r - 1) * e % 8 == 0) throw Error("padding: invalid, string has too much padding");
			return n.slice(0, r);
		}
	};
}
function ga(e) {
	return la(e), {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
var _a = (e, t) => t === 0 ? e : _a(t, e % t), eo = /* @__NO_SIDE_EFFECTS__ */ (e, t) => e + (t - _a(e, t)), to = /* @__PURE__ */ (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function no(e, t, n, r) {
	if (fa(e), t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (/* @__PURE__ */ eo(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${/* @__PURE__ */ eo(t, n)}`);
	let i = 0, a = 0, o = to[t], s = to[n] - 1, c = [];
	for (let r of e) {
		if (da(r), r >= o) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) c.push((i >> a - n & s) >>> 0);
		let e = to[a];
		if (e === void 0) throw Error("invalid carry");
		i &= e - 1;
	}
	if (i = i << n - a & s, !r && a >= t) throw Error("Excess padding");
	if (!r && i > 0) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && c.push(i >>> 0), c;
}
function K(e, t = !1) {
	if (da(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (/* @__PURE__ */ eo(8, e) > 32 || /* @__PURE__ */ eo(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!sa(n)) throw Error("radix2.encode input should be Uint8Array");
			return no(Array.from(n), 8, e, !t);
		},
		decode: (n) => (ma("radix2.decode", n), Uint8Array.from(no(n, e, 8, t)))
	};
}
function ro(e) {
	return la(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
U(K(4), W("0123456789ABCDEF"), G("")), U(K(5), W("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), ha(5), G("")), U(K(5), W("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), G("")), U(K(5), W("0123456789ABCDEFGHIJKLMNOPQRSTUV"), ha(5), G("")), U(K(5), W("0123456789ABCDEFGHIJKLMNOPQRSTUV"), G("")), U(K(5), W("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), G(""), ga((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")));
var io = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", ao = (e, t) => {
	ua("base64", e);
	let n = t ? /^[A-Za-z0-9=_-]+$/ : /^[A-Za-z0-9=+/]+$/, r = t ? "base64url" : "base64";
	if (e.length > 0 && !n.test(e)) throw Error("invalid base64");
	return Uint8Array.fromBase64(e, {
		alphabet: r,
		lastChunkHandling: "strict"
	});
}, oo = io ? {
	encode(e) {
		return function(e) {
			if (!sa(e)) throw Error("Uint8Array expected");
		}(e), e.toBase64();
	},
	decode(e) {
		return ao(e, !1);
	}
} : U(K(6), W("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), ha(6), G(""));
U(K(6), W("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), G("")), io || U(K(6), W("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), ha(6), G("")), U(K(6), W("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), G(""));
var so = U(W("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), G("")), co = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function lo(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < co.length; e++) (t >> e & 1) == 1 && (n ^= co[e]);
	return n;
}
function uo(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = lo(i) ^ n >> 5;
	}
	i = lo(i);
	for (let t = 0; t < r; t++) i = lo(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = lo(i) ^ e;
	for (let e = 0; e < 6; e++) i = lo(i);
	return i ^= n, so.encode(no([i % to[30]], 30, 5, !1));
}
function fo(e) {
	let t = e === "bech32" ? 1 : 734539939, n = K(5), r = n.decode, i = n.encode, a = ro(r);
	function o(e, n, r = 90) {
		ua("bech32.encode prefix", e), sa(n) && (n = Array.from(n)), ma("bech32.encode", n);
		let i = e.length;
		if (i === 0) throw TypeError(`Invalid prefix length ${i}`);
		let a = i + 7 + n.length;
		if (r !== !1 && a > r) throw TypeError(`Length ${a} exceeds limit ${r}`);
		let o = e.toLowerCase(), s = uo(o, n, t);
		return `${o}1${so.encode(n)}${s}`;
	}
	function s(e, n = 90) {
		ua("bech32.decode input", e);
		let r = e.length;
		if (r < 8 || n !== !1 && r > n) throw TypeError(`invalid string length: ${r} (${e}). Expected (8..${n})`);
		let i = e.toLowerCase();
		if (e !== i && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		let a = i.lastIndexOf("1");
		if (a === 0 || a === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let o = i.slice(0, a), s = i.slice(a + 1);
		if (s.length < 6) throw Error("Data must be at least 6 characters long");
		let c = so.decode(s).slice(0, -6), l = uo(o, c, t);
		if (!s.endsWith(l)) throw Error(`Invalid checksum in ${e}: expected "${l}"`);
		return {
			prefix: o,
			words: c
		};
	}
	return {
		encode: o,
		decode: s,
		encodeFromBytes: function(e, t) {
			return o(e, i(t));
		},
		decodeToBytes: function(e) {
			let { prefix: t, words: n } = s(e, !1);
			return {
				prefix: t,
				words: n,
				bytes: r(n)
			};
		},
		decodeUnsafe: ro(s),
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var po = fo("bech32");
fo("bech32m"), typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function" || U(K(4), W("0123456789abcdef"), G(""), ga((e) => {
	if (typeof e != "string" || e.length % 2 != 0) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
	return e.toLowerCase();
}));
function mo(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function ho(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function q(e, t, n = "") {
	let r = e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array", i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function go(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function _o(e, t) {
	q(e, void 0, "output");
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function J(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function es(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
var ts = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function ns(e, t) {
	if (function(e, t) {
		return e.buffer === t.buffer && e.byteOffset < t.byteOffset + t.byteLength && t.byteOffset < e.byteOffset + e.byteLength;
	}(e, t) && e.byteOffset < t.byteOffset) throw Error("complex overlap of input and output is not supported");
}
function rs(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var is = (e, t) => {
	function n(n, ...r) {
		if (q(n, void 0, "key"), !ts) throw Error("Non little-endian hardware is not yet supported");
		e.nonceLength !== void 0 && q(r[0], e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
		let i = e.tagLength;
		i && r[1] !== void 0 && q(r[1], void 0, "AAD");
		let a = t(n, ...r), o = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				q(t, void 0, "output");
			}
		}, s = !1;
		return {
			encrypt(e, t) {
				if (s) throw Error("cannot encrypt() twice with same key + nonce");
				return s = !0, q(e), o(a.encrypt.length, t), a.encrypt(e, t);
			},
			decrypt(e, t) {
				if (q(e), i && e.length < i) throw Error("\"ciphertext\" expected length bigger than tagLength=" + i);
				return o(a.decrypt.length, t), a.decrypt(e, t);
			}
		};
	}
	return Object.assign(n, e), n;
};
function as(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (t.length !== e) throw Error("\"output\" expected Uint8Array of length " + e + ", got: " + t.length);
	if (n && !os(t)) throw Error("invalid output, must be aligned");
	return t;
}
function os(e) {
	return e.byteOffset % 4 == 0;
}
function ss(e) {
	return Uint8Array.from(e);
}
var cs = 16, ls = 283;
function us(e) {
	return e << 1 ^ ls & -(e >> 7);
}
function ds(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(t & 1), e = us(e);
	return n;
}
var fs = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= us(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
	}
	return es(e), t;
})(), ps = /* @__PURE__ */ fs.map((e, t) => fs.indexOf(t)), ms = (e) => e << 24 | e >>> 8, hs = (e) => e << 8 | e >>> 24;
function gs(e, t) {
	if (e.length !== 256) throw Error("Wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map((n, r) => t(e[r])), r = n.map(hs), i = r.map(hs), a = i.map(hs), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
	for (let t = 0; t < 256; t++) for (let l = 0; l < 256; l++) {
		let u = t * 256 + l;
		o[u] = n[t] ^ r[l], s[u] = i[t] ^ a[l], c[u] = e[t] << 8 | e[l];
	}
	return {
		sbox: e,
		sbox2: c,
		T0: n,
		T1: r,
		T2: i,
		T3: a,
		T01: o,
		T23: s
	};
}
var _s = /* @__PURE__ */ gs(fs, (e) => ds(e, 3) << 24 | e << 16 | e << 8 | ds(e, 2)), ec = /* @__PURE__ */ gs(ps, (e) => ds(e, 11) << 24 | ds(e, 13) << 16 | ds(e, 9) << 8 | ds(e, 14)), tc = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = us(n)) e[t] = n;
	return e;
})();
function nc(e) {
	q(e);
	let t = e.length;
	{
		let t = e;
		if (![
			16,
			24,
			32
		].includes(t.length)) throw Error("\"aes key\" expected Uint8Array of length 16/24/32, got length=" + t.length);
	}
	let { sbox2: n } = _s, r = [];
	os(e) || r.push(e = ss(e));
	let i = J(e), a = i.length, o = (e) => ac(n, e, e, e, e), s = new Uint32Array(t + 28);
	s.set(i);
	for (let e = a; e < s.length; e++) {
		let t = s[e - 1];
		e % a === 0 ? t = o(ms(t)) ^ tc[e / a - 1] : a > 6 && e % a === 4 && (t = o(t)), s[e] = s[e - a] ^ t;
	}
	return es(...r), s;
}
function rc(e) {
	let t = nc(e), n = t.slice(), r = t.length, { sbox2: i } = _s, { T0: a, T1: o, T2: s, T3: c } = ec;
	for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
	es(t);
	for (let e = 4; e < r - 4; e++) {
		let t = n[e], r = ac(i, t, t, t, t);
		n[e] = a[r & 255] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
	}
	return n;
}
function ic(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function ac(e, t, n, r, i) {
	return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function oc(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = _s, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ ic(o, s, t, n, r, i), l = e[c++] ^ ic(o, s, n, r, i, t), u = e[c++] ^ ic(o, s, r, i, t, n), d = e[c++] ^ ic(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ ac(a, t, n, r, i),
		s1: e[c++] ^ ac(a, n, r, i, t),
		s2: e[c++] ^ ac(a, r, i, t, n),
		s3: e[c++] ^ ac(a, i, t, n, r)
	};
}
function sc(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = ec, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ ic(o, s, t, i, r, n), l = e[c++] ^ ic(o, s, n, t, i, r), u = e[c++] ^ ic(o, s, r, n, t, i), d = e[c++] ^ ic(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ ac(a, t, i, r, n),
		s1: e[c++] ^ ac(a, n, t, i, r),
		s2: e[c++] ^ ac(a, r, n, t, i),
		s3: e[c++] ^ ac(a, i, r, n, t)
	};
}
function cc(e, t, n) {
	q(e);
	let r = e.length, i = r % cs;
	if (!t && i !== 0) throw Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
	os(e) || (e = ss(e));
	let a = J(e);
	if (t) {
		let e = cs - i;
		e ||= cs, r += e;
	}
	return n = as(r, n), ns(e, n), {
		b: a,
		o: J(n),
		out: n
	};
}
function lc(e, t) {
	if (!t) return e;
	let n = e.length;
	if (!n) throw Error("aes/pcks5: empty ciphertext not allowed");
	let r = e[n - 1];
	if (r <= 0 || r > 16) throw Error("aes/pcks5: wrong padding");
	let i = e.subarray(0, -r);
	for (let t = 0; t < r; t++) if (e[n - t - 1] !== r) throw Error("aes/pcks5: wrong padding");
	return i;
}
function uc(e) {
	let t = /* @__PURE__ */ new Uint8Array(16), n = J(t);
	t.set(e);
	let r = cs - e.length;
	for (let e = cs - r; e < cs; e++) t[e] = r;
	return n;
}
var dc = /* @__PURE__ */ is({
	blockSize: 16,
	nonceLength: 16
}, function(e, t, n = {}) {
	let r = !n.disablePadding;
	return {
		encrypt(n, i) {
			let a = nc(e), { b: o, o: s, out: c } = cc(n, r, i), l = t, u = [a];
			os(l) || u.push(l = ss(l));
			let d = J(l), f = d[0], p = d[1], m = d[2], h = d[3], g = 0;
			for (; g + 4 <= o.length;) f ^= o[g + 0], p ^= o[g + 1], m ^= o[g + 2], h ^= o[g + 3], {s0: f, s1: p, s2: m, s3: h} = oc(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
			if (r) {
				let e = uc(n.subarray(g * 4));
				f ^= e[0], p ^= e[1], m ^= e[2], h ^= e[3], {s0: f, s1: p, s2: m, s3: h} = oc(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
			}
			return es(...u), c;
		},
		decrypt(n, i) {
			{
				let e = n;
				if (q(e), e.length % cs !== 0) throw Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size 16");
			}
			let a = rc(e), o = t, s = [a];
			os(o) || s.push(o = ss(o));
			let c = J(o);
			i = as(n.length, i), os(n) || s.push(n = ss(n)), ns(n, i);
			let l = J(n), u = J(i), d = c[0], f = c[1], p = c[2], m = c[3];
			for (let e = 0; e + 4 <= l.length;) {
				let t = d, n = f, r = p, i = m;
				d = l[e + 0], f = l[e + 1], p = l[e + 2], m = l[e + 3];
				let { s0: o, s1: s, s2: c, s3: h } = sc(a, d, f, p, m);
				u[e++] = o ^ t, u[e++] = s ^ n, u[e++] = c ^ r, u[e++] = h ^ i;
			}
			return es(...s), lc(i, r);
		}
	};
}), fc = (e) => Uint8Array.from(e.split(""), (e) => e.charCodeAt(0)), pc = fc("expand 16-byte k"), mc = fc("expand 32-byte k"), hc = J(pc), gc = J(mc);
function Y(e, t) {
	return e << t | e >>> 32 - t;
}
function _c(e) {
	return e.byteOffset % 4 == 0;
}
var el = 64, tl = 16, nl = 2 ** 32 - 1, rl = Uint32Array.of();
function il(e, t, n, r, i, a, o, s) {
	let c = i.length, l = new Uint8Array(el), u = J(l), d = _c(i) && _c(a), f = d ? J(i) : rl, p = d ? J(a) : rl;
	for (let m = 0; m < c; o++) {
		if (e(t, n, r, u, o, s), o >= nl) throw Error("arx: counter overflow");
		let h = Math.min(el, c - m);
		if (d && h === el) {
			let e = m / 4;
			if (m % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < tl; t++) n = e + t, p[n] = f[n] ^ u[t];
			m += el;
		} else {
			for (let e = 0, t; e < h; e++) t = m + e, a[t] = i[t] ^ l[e];
			m += h;
		}
	}
}
function X(e, t) {
	return e[t++] & 255 | (e[t++] & 255) << 8;
}
var al = class {
	blockLen = 16;
	outputLen = 16;
	buffer = /* @__PURE__ */ new Uint8Array(16);
	r = /* @__PURE__ */ new Uint16Array(10);
	h = /* @__PURE__ */ new Uint16Array(10);
	pad = /* @__PURE__ */ new Uint16Array(8);
	pos = 0;
	finished = !1;
	constructor(e) {
		e = ss(q(e, 32, "key"));
		let t = X(e, 0), n = X(e, 2), r = X(e, 4), i = X(e, 6), a = X(e, 8), o = X(e, 10), s = X(e, 12), c = X(e, 14);
		this.r[0] = t & 8191, this.r[1] = (t >>> 13 | n << 3) & 8191, this.r[2] = (n >>> 10 | r << 6) & 7939, this.r[3] = (r >>> 7 | i << 9) & 8191, this.r[4] = (i >>> 4 | a << 12) & 255, this.r[5] = a >>> 1 & 8190, this.r[6] = (a >>> 14 | o << 2) & 8191, this.r[7] = (o >>> 11 | s << 5) & 8065, this.r[8] = (s >>> 8 | c << 8) & 8191, this.r[9] = c >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = X(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = X(e, t + 0), _ = X(e, t + 2), v = X(e, t + 4), ee = X(e, t + 6), y = X(e, t + 8), te = X(e, t + 10), b = X(e, t + 12), x = X(e, t + 14), S = i[0] + (g & 8191), C = i[1] + ((g >>> 13 | _ << 3) & 8191), w = i[2] + ((_ >>> 10 | v << 6) & 8191), T = i[3] + ((v >>> 7 | ee << 9) & 8191), E = i[4] + ((ee >>> 4 | y << 12) & 8191), D = i[5] + (y >>> 1 & 8191), O = i[6] + ((y >>> 14 | te << 2) & 8191), k = i[7] + ((te >>> 11 | b << 5) & 8191), A = i[8] + ((b >>> 8 | x << 8) & 8191), j = i[9] + (x >>> 5 | r), M = 0, N = M + S * o + 5 * h * C + 5 * m * w + 5 * p * T + 5 * f * E;
		M = N >>> 13, N &= 8191, N += 5 * d * D + 5 * u * O + 5 * l * k + 5 * c * A + 5 * s * j, M += N >>> 13, N &= 8191;
		let P = M + S * s + C * o + 5 * h * w + 5 * m * T + 5 * p * E;
		M = P >>> 13, P &= 8191, P += 5 * f * D + 5 * d * O + 5 * u * k + 5 * l * A + 5 * c * j, M += P >>> 13, P &= 8191;
		let F = M + S * c + C * s + w * o + 5 * h * T + 5 * m * E;
		M = F >>> 13, F &= 8191, F += 5 * p * D + 5 * f * O + 5 * d * k + 5 * u * A + 5 * l * j, M += F >>> 13, F &= 8191;
		let I = M + S * l + C * c + w * s + T * o + 5 * h * E;
		M = I >>> 13, I &= 8191, I += 5 * m * D + 5 * p * O + 5 * f * k + 5 * d * A + 5 * u * j, M += I >>> 13, I &= 8191;
		let L = M + S * u + C * l + w * c + T * s + E * o;
		M = L >>> 13, L &= 8191, L += 5 * h * D + 5 * m * O + 5 * p * k + 5 * f * A + 5 * d * j, M += L >>> 13, L &= 8191;
		let ne = M + S * d + C * u + w * l + T * c + E * s;
		M = ne >>> 13, ne &= 8191, ne += D * o + 5 * h * O + 5 * m * k + 5 * p * A + 5 * f * j, M += ne >>> 13, ne &= 8191;
		let re = M + S * f + C * d + w * u + T * l + E * c;
		M = re >>> 13, re &= 8191, re += D * s + O * o + 5 * h * k + 5 * m * A + 5 * p * j, M += re >>> 13, re &= 8191;
		let R = M + S * p + C * f + w * d + T * u + E * l;
		M = R >>> 13, R &= 8191, R += D * c + O * s + k * o + 5 * h * A + 5 * m * j, M += R >>> 13, R &= 8191;
		let ie = M + S * m + C * p + w * f + T * d + E * u;
		M = ie >>> 13, ie &= 8191, ie += D * l + O * c + k * s + A * o + 5 * h * j, M += ie >>> 13, ie &= 8191;
		let ae = M + S * h + C * m + w * p + T * f + E * d;
		M = ae >>> 13, ae &= 8191, ae += D * u + O * l + k * c + A * s + j * o, M += ae >>> 13, ae &= 8191, M = (M << 2) + M | 0, M = M + N | 0, N = M & 8191, M >>>= 13, P += M, i[0] = N, i[1] = P, i[2] = F, i[3] = I, i[4] = L, i[5] = ne, i[6] = re, i[7] = R, i[8] = ie, i[9] = ae;
	}
	finalize() {
		let { h: e, pad: t } = this, n = /* @__PURE__ */ new Uint16Array(10), r = e[1] >>> 13;
		e[1] &= 8191;
		for (let t = 2; t < 10; t++) e[t] += r, r = e[t] >>> 13, e[t] &= 8191;
		e[0] += r * 5, r = e[0] >>> 13, e[0] &= 8191, e[1] += r, r = e[1] >>> 13, e[1] &= 8191, e[2] += r, n[0] = e[0] + 5, r = n[0] >>> 13, n[0] &= 8191;
		for (let t = 1; t < 10; t++) n[t] = e[t] + r, r = n[t] >>> 13, n[t] &= 8191;
		n[9] -= 8192;
		let i = (r ^ 1) - 1;
		for (let e = 0; e < 10; e++) n[e] &= i;
		i = ~i;
		for (let t = 0; t < 10; t++) e[t] = e[t] & i | n[t];
		e[0] = (e[0] | e[1] << 13) & 65535, e[1] = (e[1] >>> 3 | e[2] << 10) & 65535, e[2] = (e[2] >>> 6 | e[3] << 7) & 65535, e[3] = (e[3] >>> 9 | e[4] << 4) & 65535, e[4] = (e[4] >>> 12 | e[5] << 1 | e[6] << 14) & 65535, e[5] = (e[6] >>> 2 | e[7] << 11) & 65535, e[6] = (e[7] >>> 5 | e[8] << 8) & 65535, e[7] = (e[8] >>> 8 | e[9] << 5) & 65535;
		let a = e[0] + t[0];
		e[0] = a & 65535;
		for (let n = 1; n < 8; n++) a = (e[n] + t[n] | 0) + (a >>> 16) | 0, e[n] = a & 65535;
		es(n);
	}
	update(e) {
		go(this), q(e), e = ss(e);
		let { buffer: t, blockLen: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(n - this.pos, r - i);
			if (a === n) for (; n <= r - i; i += n) this.process(e, i);
			else t.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		es(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		go(this), _o(e, this), this.finished = !0;
		let { buffer: t, h: n } = this, { pos: r } = this;
		if (r) {
			for (t[r++] = 1; r < 16; r++) t[r] = 0;
			this.process(t, 0, !0);
		}
		this.finalize();
		let i = 0;
		for (let t = 0; t < 8; t++) e[i++] = n[t] >>> 0, e[i++] = n[t] >>> 8;
		return e;
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
};
(function(e) {
	let t = (t, n) => e(n).update(t).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
})((e) => new al(e));
var ol = /* @__PURE__ */ function(e, t) {
	let { allowShortKeys: n, extendNonceFn: r, counterLength: i, counterRight: a, rounds: o } = function(e, t) {
		if (typeof t != "object" || !t) throw Error("options must be defined");
		return Object.assign(e, t);
	}({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, t);
	if (typeof e != "function") throw Error("core must be a function");
	return ho(i), ho(o), mo(a), mo(n), (t, s, c, l, u = 0) => {
		q(t, void 0, "key"), q(s, void 0, "nonce"), q(c, void 0, "data");
		let d = c.length;
		if (l === void 0 && (l = new Uint8Array(d)), q(l, void 0, "output"), ho(u), u < 0 || u >= nl) throw Error("arx: counter overflow");
		if (l.length < d) throw Error(`arx: output (${l.length}) is shorter than data (${d})`);
		let f = [], p = t.length, m, h;
		if (p === 32) f.push(m = ss(t)), h = gc;
		else if (p === 16 && n) (m = /* @__PURE__ */ new Uint8Array(32)).set(t), m.set(t, 16), h = hc, f.push(m);
		else throw q(t, 32, "arx key"), Error("invalid key size");
		_c(s) || f.push(s = ss(s));
		let g = J(m);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			r(h, g, J(s.subarray(0, 16)), g), s = s.subarray(16);
		}
		let _ = 16 - i;
		if (_ !== s.length) throw Error(`arx: nonce must be ${_} or 16 bytes`);
		if (_ !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, f.push(s);
		}
		let v = J(s);
		return il(e, h, g, v, c, l, u, o), es(...f), l;
	};
}(function(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, ee = n[0], y = n[1], te = n[2], b = o, x = s, S = c, C = l, w = u, T = d, E = f, D = p, O = m, k = h, A = g, j = _, M = v, N = ee, P = y, F = te;
	for (let e = 0; e < a; e += 2) b = b + w | 0, M = Y(M ^ b, 16), O = O + M | 0, w = Y(w ^ O, 12), b = b + w | 0, M = Y(M ^ b, 8), O = O + M | 0, w = Y(w ^ O, 7), x = x + T | 0, N = Y(N ^ x, 16), k = k + N | 0, T = Y(T ^ k, 12), x = x + T | 0, N = Y(N ^ x, 8), k = k + N | 0, T = Y(T ^ k, 7), S = S + E | 0, P = Y(P ^ S, 16), A = A + P | 0, E = Y(E ^ A, 12), S = S + E | 0, P = Y(P ^ S, 8), A = A + P | 0, E = Y(E ^ A, 7), C = C + D | 0, F = Y(F ^ C, 16), j = j + F | 0, D = Y(D ^ j, 12), C = C + D | 0, F = Y(F ^ C, 8), j = j + F | 0, D = Y(D ^ j, 7), b = b + T | 0, F = Y(F ^ b, 16), A = A + F | 0, T = Y(T ^ A, 12), b = b + T | 0, F = Y(F ^ b, 8), A = A + F | 0, T = Y(T ^ A, 7), x = x + E | 0, M = Y(M ^ x, 16), j = j + M | 0, E = Y(E ^ j, 12), x = x + E | 0, M = Y(M ^ x, 8), j = j + M | 0, E = Y(E ^ j, 7), S = S + D | 0, N = Y(N ^ S, 16), O = O + N | 0, D = Y(D ^ O, 12), S = S + D | 0, N = Y(N ^ S, 8), O = O + N | 0, D = Y(D ^ O, 7), C = C + w | 0, P = Y(P ^ C, 16), k = k + P | 0, w = Y(w ^ k, 12), C = C + w | 0, P = Y(P ^ C, 8), k = k + P | 0, w = Y(w ^ k, 7);
	let I = 0;
	r[I++] = o + b | 0, r[I++] = s + x | 0, r[I++] = c + S | 0, r[I++] = l + C | 0, r[I++] = u + w | 0, r[I++] = d + T | 0, r[I++] = f + E | 0, r[I++] = p + D | 0, r[I++] = m + O | 0, r[I++] = h + k | 0, r[I++] = g + A | 0, r[I++] = _ + j | 0, r[I++] = v + M | 0, r[I++] = ee + N | 0, r[I++] = y + P | 0, r[I++] = te + F | 0;
}, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), sl = /* @__PURE__ */ Uint8Array.of(0), cl = /* @__PURE__ */ Uint8Array.of();
function ll(e, t, n, r = 32) {
	ee(e), _(r, "length");
	let i = e.outputLen;
	if (r > 255 * i) throw Error("Length must be <= 255*HashLen");
	let a = Math.ceil(r / i);
	n === void 0 ? n = cl : v(n, void 0, "info");
	let o = new Uint8Array(a * i), s = ur.create(e, t), c = s._cloneInto(), l = new Uint8Array(s.outputLen);
	for (let e = 0; e < a; e++) sl[0] = e + 1, c.update(e === 0 ? cl : l).update(n).update(sl).digestInto(l), o.set(l, i * e), s._cloneInto(c);
	return s.destroy(), c.destroy(), b(l, sl), o.slice(0, r);
}
var ul = Object.defineProperty, Z = (e, t) => {
	for (var n in t) ul(e, n, {
		get: t[n],
		enumerable: !0
	});
};
Z({}, {
	binarySearch: () => hl,
	bytesToHex: () => T,
	hexToBytes: () => O,
	insertEventIntoAscendingList: () => ml,
	insertEventIntoDescendingList: () => pl,
	isHex32: () => $,
	mergeReverseSortedLists: () => gl,
	normalizeURL: () => fl,
	utf8Decoder: () => dl,
	utf8Encoder: () => Q
});
var dl = new TextDecoder("utf-8"), Q = new TextEncoder();
function fl(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function pl(e, t) {
	let [n, r] = hl(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at);
	return r || e.splice(n, 0, t), e;
}
function ml(e, t) {
	let [n, r] = hl(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at);
	return r || e.splice(n, 0, t), e;
}
function hl(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
function gl(e, t) {
	let n = Array(e.length + t.length);
	n.length = 0;
	let r = 0, i = 0, a = [];
	for (; r < e.length && i < t.length;) {
		let o;
		if (e[r]?.created_at > t[i]?.created_at ? (o = e[r], r++) : (o = t[i], i++), n.length > 0 && n[n.length - 1].created_at === o.created_at) {
			if (a.includes(o.id)) continue;
		} else a.length = 0;
		n.push(o), a.push(o.id);
	}
	for (; r < e.length;) {
		let t = e[r];
		if (r++, n.length > 0 && n[n.length - 1].created_at === t.created_at) {
			if (a.includes(t.id)) continue;
		} else a.length = 0;
		n.push(t), a.push(t.id);
	}
	for (; i < t.length;) {
		let e = t[i];
		if (i++, n.length > 0 && n[n.length - 1].created_at === e.created_at) {
			if (a.includes(e.id)) continue;
		} else a.length = 0;
		n.push(e), a.push(e.id);
	}
	return n;
}
function $(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var _l = Symbol("verified"), eu = (e) => e instanceof Object;
function tu(e) {
	if (!eu(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !$(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function nu(e) {
	return T(R(Q.encode(function(e) {
		if (!tu(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e))));
}
var ru = new class {
	generateSecretKey() {
		return oa.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return T(oa.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = T(oa.getPublicKey(t)), n.id = nu(n), n.sig = T(oa.sign(O(nu(n)), t)), n[_l] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[_l] == "boolean") return e[_l];
		try {
			let t = nu(e);
			if (t !== e.id) return e[_l] = !1, !1;
			let n = oa.verify(O(e.sig), O(t), O(e.pubkey));
			return e[_l] = n, n;
		} catch {
			return e[_l] = !1, !1;
		}
	}
}(), iu = ru.generateSecretKey, au = ru.getPublicKey, ou = ru.finalizeEvent, su = ru.verifyEvent;
Z({}, {
	AIEmbeddings: () => em,
	AppCurationSet: () => n0,
	Application: () => e0,
	AuthoredPodcasts: () => e_,
	BadgeAward: () => id,
	BadgeDefinition: () => o1,
	Bid: () => uf,
	BidConfirmation: () => df,
	BlobsAuth: () => m_,
	BlockedRelaysList: () => eg,
	BlossomServerList: () => pg,
	BookmarkList: () => hh,
	Bookmarksets: () => t1,
	Calendar: () => tv,
	CalendarEventRSVP: () => nv,
	CashuMintAnnouncement: () => pv,
	CashuWalletEvent: () => c_,
	CashuWalletHistory: () => fm,
	CashuWalletTokens: () => dm,
	ChannelCreation: () => ef,
	ChannelHideMessage: () => rf,
	ChannelMessage: () => nf,
	ChannelMetadata: () => tf,
	ChannelMuteUser: () => af,
	ChatMessage: () => ad,
	Chess: () => sf,
	ClassifiedListing: () => c0,
	ClientAuth: () => u_,
	CodeSnippet: () => rp,
	CoinjoinPool: () => rm,
	Comment: () => gf,
	CommunitiesList: () => gh,
	CommunityDefinition: () => lv,
	CommunityPostApproval: () => om,
	ConferenceEvent: () => a0,
	Contacts: () => _u,
	CreateOrUpdateProduct: () => l1,
	CreateOrUpdateStall: () => c1,
	CuratedVideoSets: () => r1,
	Curationsets: () => n1,
	Date: () => _0,
	DecoupledEncryptionKeyDistribution: () => am,
	DecoupledKeyAnnouncement: () => ug,
	DecoupledKeyClientAnnouncement: () => im,
	DirectMessageRelaysList: () => dg,
	DraftClassifiedListing: () => l0,
	DraftEvent: () => m0,
	DraftLong: () => p1,
	Emojisets: () => m1,
	EncryptedDirectMessage: () => ed,
	EventDeletion: () => td,
	FavoriteFollowSets: () => cg,
	FavoritePodcasts: () => fg,
	FavoriteRelays: () => rg,
	FedimintAnnouncement: () => mv,
	Feed: () => g0,
	FileMessage: () => dd,
	FileMetadata: () => mf,
	FileServerPreference: () => mg,
	Followsets: () => g_,
	ForumThread: () => sd,
	GenericRepost: () => fd,
	Genericlists: () => __,
	GeocacheListing: () => dv,
	GeocacheLog: () => pm,
	GeocacheLogEntry: () => fv,
	GeocacheProofOfFind: () => mm,
	GiftWrap: () => pf,
	GitPullRequest: () => ap,
	GitPullRequestUpdate: () => op,
	GoodWikiAuthorList: () => hg,
	GoodWikiRelayList: () => gg,
	GroupMetadata: () => gv,
	HTTPAuth: () => h_,
	Handlerinformation: () => av,
	Handlerrecommendation: () => iv,
	Highlights: () => dh,
	InteractiveRoom: () => i0,
	InterestsList: () => ag,
	Interestsets: () => s1,
	Issue: () => sp,
	JobFeedback: () => lm,
	JobRequest: () => sm,
	JobResult: () => cm,
	Label: () => gp,
	LegacyNsiteFile: () => sv,
	LightningPubRPC: () => l_,
	LinkSet: () => h0,
	LiveChatMessage: () => np,
	LiveEvent: () => r0,
	LongFormArticle: () => f1,
	MarketplaceUI: () => u1,
	MediaFollows: () => sg,
	MediaStarterPacks: () => iy,
	MergeRequests: () => cf,
	Metadata: () => mu,
	ModularArticleContent: () => g1,
	ModularArticleHeader: () => h1,
	MuteSets: () => i1,
	Mutelist: () => fh,
	NWCWalletInfo: () => o_,
	NWCWalletRequest: () => d_,
	NWCWalletResponse: () => f_,
	NormalVideo: () => hd,
	NostrConnect: () => p_,
	NsiteNamed: () => uv,
	NsiteRoot: () => s_,
	NutZap: () => sh,
	NutZapInfo: () => og,
	OpenTimestamps: () => ff,
	Patch: () => ip,
	PeerToPeerOrderEvents: () => hv,
	Photo: () => md,
	Pinlist: () => ph,
	PodcastEpisode: () => of,
	PodcastMetadata: () => _g,
	Poll: () => hf,
	PollResponse: () => lf,
	PrivateDirectMessage: () => ud,
	PrivateEventRelayList: () => ig,
	ProblemTracker: () => pp,
	ProductSoldAsAuction: () => d1,
	ProfileBadges: () => a1,
	ProxyAnnouncement: () => i_,
	PublicChatsList: () => _h,
	PublicMessage: () => _d,
	Reaction: () => rd,
	ReactionToWebsite: () => pd,
	RecommendRelay: () => gu,
	Redirects: () => p0,
	RelayDiscovery: () => t0,
	RelayList: () => mh,
	RelayMonitorAnnouncement: () => t_,
	RelayReview: () => rv,
	RelayReviews: () => _p,
	Relaysets: () => e1,
	ReleaseArtifactSets: () => _1,
	Reply: () => cp,
	Report: () => mp,
	Reporting: () => hp,
	RepositoryAnnouncement: () => u0,
	RepositoryState: () => d0,
	Repost: () => nd,
	ReservedCashuWalletTokens: () => um,
	RoomPresence: () => n_,
	Scroll: () => ep,
	Seal: () => ld,
	SearchRelaysList: () => tg,
	ShortTextNote: () => hu,
	ShortVideo: () => gd,
	SimpleGroupAdmins: () => _v,
	SimpleGroupCreateGroup: () => th,
	SimpleGroupCreateInvite: () => rh,
	SimpleGroupDeleteEvent: () => eh,
	SimpleGroupDeleteGroup: () => nh,
	SimpleGroupEditMetadata: () => _m,
	SimpleGroupJoinRequest: () => ih,
	SimpleGroupLeaveRequest: () => ah,
	SimpleGroupList: () => ng,
	SimpleGroupLiveKitParticipants: () => ny,
	SimpleGroupMembers: () => ey,
	SimpleGroupPutUser: () => hm,
	SimpleGroupRemoveUser: () => gm,
	SimpleGroupReply: () => cd,
	SimpleGroupRoles: () => ty,
	SimpleGroupThreadedReply: () => od,
	SlideSet: () => s0,
	SoftwareApplication: () => ov,
	StarterPacks: () => ry,
	StatusApplied: () => up,
	StatusClosed: () => dp,
	StatusDraft: () => fp,
	StatusOpen: () => lp,
	TidalLogin: () => ch,
	Time: () => ev,
	Torrent: () => tm,
	TorrentComment: () => nm,
	TransportMethodAnnouncement: () => a_,
	UserEmojiList: () => lg,
	UserGraspList: () => r_,
	UserStatuses: () => o0,
	VideoViewEvent: () => cv,
	Voice: () => _f,
	VoiceComment: () => tp,
	WebBookmarks: () => ay,
	WikiArticle: () => f0,
	Zap: () => uh,
	ZapGoal: () => oh,
	ZapRequest: () => lh,
	classifyKind: () => fu,
	isAddressableKind: () => du,
	isEphemeralKind: () => uu,
	isKind: () => pu,
	isRegularKind: () => cu,
	isReplaceableKind: () => lu
});
function cu(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function lu(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function uu(e) {
	return 2e4 <= e && e < 3e4;
}
function du(e) {
	return 3e4 <= e && e < 4e4;
}
function fu(e) {
	return cu(e) ? "regular" : lu(e) ? "replaceable" : uu(e) ? "ephemeral" : du(e) ? "parameterized" : "unknown";
}
function pu(e, t) {
	let n = t instanceof Array ? t : [t];
	return tu(e) && n.includes(e.kind) || !1;
}
var mu = 0, hu = 1, gu = 2, _u = 3, ed = 4, td = 5, nd = 6, rd = 7, id = 8, ad = 9, od = 10, sd = 11, cd = 12, ld = 13, ud = 14, dd = 15, fd = 16, pd = 17, md = 20, hd = 21, gd = 22, _d = 24, ef = 40, tf = 41, nf = 42, rf = 43, af = 44, of = 54, sf = 64, cf = 818, lf = 1018, uf = 1021, df = 1022, ff = 1040, pf = 1059, mf = 1063, hf = 1068, gf = 1111, _f = 1222, ep = 1227, tp = 1244, np = 1311, rp = 1337, ip = 1617, ap = 1618, op = 1619, sp = 1621, cp = 1622, lp = 1630, up = 1631, dp = 1632, fp = 1633, pp = 1971, mp = 1984, hp = 1984, gp = 1985, _p = 1986, em = 1987, tm = 2003, nm = 2004, rm = 2022, im = 4454, am = 4455, om = 4550, sm = 5999, cm = 6999, lm = 7e3, um = 7374, dm = 7375, fm = 7376, pm = 7516, mm = 7517, hm = 9e3, gm = 9001, _m = 9002, eh = 9005, th = 9007, nh = 9008, rh = 9009, ih = 9021, ah = 9022, oh = 9041, sh = 9321, ch = 9467, lh = 9734, uh = 9735, dh = 9802, fh = 1e4, ph = 10001, mh = 10002, hh = 10003, gh = 10004, _h = 10005, eg = 10006, tg = 10007, ng = 10009, rg = 10012, ig = 10013, ag = 10015, og = 10019, sg = 10020, cg = 10021, lg = 10030, ug = 10044, dg = 10050, fg = 10054, pg = 10063, mg = 10096, hg = 10101, gg = 10102, _g = 10154, e_ = 10164, t_ = 10166, n_ = 10312, r_ = 10317, i_ = 10377, a_ = 11111, o_ = 13194, s_ = 15128, c_ = 17375, l_ = 21e3, u_ = 22242, d_ = 23194, f_ = 23195, p_ = 24133, m_ = 24242, h_ = 27235, g_ = 3e4, __ = 30001, e1 = 30002, t1 = 30003, n1 = 30004, r1 = 30005, i1 = 30007, a1 = 30008, o1 = 30009, s1 = 30015, c1 = 30017, l1 = 30018, u1 = 30019, d1 = 30020, f1 = 30023, p1 = 30024, m1 = 30030, h1 = 30040, g1 = 30041, _1 = 30063, e0 = 30078, t0 = 30166, n0 = 30267, r0 = 30311, i0 = 30312, a0 = 30313, o0 = 30315, s0 = 30388, c0 = 30402, l0 = 30403, u0 = 30617, d0 = 30618, f0 = 30818, p0 = 30819, m0 = 31234, h0 = 31388, g0 = 31890, _0 = 31922, ev = 31923, tv = 31924, nv = 31925, rv = 31987, iv = 31989, av = 31990, ov = 32267, sv = 34128, cv = 34237, lv = 34550, uv = 35128, dv = 37515, fv = 37516, pv = 38172, mv = 38173, hv = 38383, gv = 39e3, _v = 39001, ey = 39002, ty = 39003, ny = 39004, ry = 39089, iy = 39092, ay = 39701;
Z({}, {
	getHex64: () => oy,
	getInt: () => sy,
	getSubscriptionId: () => cy,
	matchEventId: () => ly,
	matchEventKind: () => dy,
	matchEventPubkey: () => uy
});
function oy(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function sy(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function cy(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function ly(e, t) {
	return t === oy(e, "id");
}
function uy(e, t) {
	return t === oy(e, "pubkey");
}
function dy(e, t) {
	return t === sy(e, "kind");
}
Z({}, { makeAuthEvent: () => fy });
function fy(e, t) {
	return {
		kind: u_,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
new TextEncoder();
var py = {};
Z(py, {
	BECH32_REGEX: () => gy,
	Bech32MaxSize: () => hy,
	NostrTypeGuard: () => my,
	decode: () => e2,
	decodeNostrURI: () => _y,
	encodeBytes: () => o2,
	naddrEncode: () => l2,
	neventEncode: () => c2,
	noteEncode: () => i2,
	nprofileEncode: () => s2,
	npubEncode: () => r2,
	nsecEncode: () => n2
});
var my = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, hy = 5e3, gy = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function _y(e) {
	try {
		return e.startsWith("nostr:") && (e = e.substring(6)), e2(e);
	} catch {
		return {
			type: "invalid",
			data: null
		};
	}
}
function e2(e) {
	let { prefix: t, words: n } = po.decode(e, hy), r = new Uint8Array(po.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = t2(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: T(e[0][0]),
					relays: e[1] ? e[1].map((e) => dl.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = t2(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: T(e[0][0]),
					relays: e[1] ? e[1].map((e) => dl.decode(e)) : [],
					author: e[2]?.[0] ? T(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(T(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = t2(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: dl.decode(e[0][0]),
					pubkey: T(e[2][0]),
					kind: parseInt(T(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => dl.decode(e)) : []
				}
			};
		}
		case "nsec": return {
			type: t,
			data: r
		};
		case "npub":
		case "note": return {
			type: t,
			data: T(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function t2(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function n2(e) {
	return o2("nsec", e);
}
function r2(e) {
	return o2("npub", O(e));
}
function i2(e) {
	return o2("note", O(e));
}
function a2(e, t) {
	let n = po.toWords(t);
	return po.encode(e, n, hy);
}
function o2(e, t) {
	return a2(e, t);
}
function s2(e) {
	return a2("nprofile", u2({
		0: [O(e.pubkey)],
		1: (e.relays || []).map((e) => Q.encode(e))
	}));
}
function c2(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = t & 255, n)), a2("nevent", u2({
		0: [O(e.id)],
		1: (e.relays || []).map((e) => Q.encode(e)),
		2: e.author ? [O(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function l2(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), a2("naddr", u2({
		0: [Q.encode(e.identifier)],
		1: (e.relays || []).map((e) => Q.encode(e)),
		2: [O(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function u2(e) {
	let t = [];
	return Object.entries(e).reverse().forEach(([e, n]) => {
		n.forEach((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), k(...t);
}
Z({}, {
	decrypt: () => f2,
	encrypt: () => d2
});
function d2(e, t, n) {
	let r = e instanceof Uint8Array ? e : O(e), i = p2(fi.getSharedSecret(r, O("02" + t))), a = Uint8Array.from(A(16)), o = Q.encode(n), s = dc(i, a).encrypt(o);
	return `${oo.encode(new Uint8Array(s))}?iv=${oo.encode(new Uint8Array(a.buffer))}`;
}
function f2(e, t, n) {
	let r = e instanceof Uint8Array ? e : O(e), [i, a] = n.split("?iv="), o = p2(fi.getSharedSecret(r, O("02" + t))), s = oo.decode(a), c = oo.decode(i), l = dc(o, s).decrypt(c);
	return dl.decode(l);
}
function p2(e) {
	return e.slice(1, 33);
}
Z({}, {
	NIP05_REGEX: () => m2,
	isNip05: () => h2,
	isValid: () => n4,
	queryProfile: () => t4,
	searchDomain: () => e4,
	useFetchImplementation: () => _2
});
var m2 = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, h2 = (e) => m2.test(e || ""), g2;
try {
	g2 = fetch;
} catch {}
function _2(e) {
	g2 = e;
}
async function e4(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${t}`, r = await g2(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function t4(e) {
	let t = e.match(m2);
	if (!t) return null;
	let [, n = "_", r] = t;
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${n}`, t = await g2(e, { redirect: "manual" });
		if (t.status !== 200) throw Error("Wrong response code");
		let i = await t.json(), a = i.names[n];
		return a ? {
			pubkey: a,
			relays: i.relays?.[a]
		} : null;
	} catch {
		return null;
	}
}
async function n4(e, t) {
	let n = await t4(t);
	return n ? n.pubkey === e : !1;
}
Z({}, { parse: () => r4 });
function r4(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: [],
		quotes: []
	}, n, r;
	for (let i = e.tags.length - 1; i >= 0; i--) {
		let a = e.tags[i];
		if (a[0] === "e" && a[1] && $(a[1])) {
			let [e, i, o, s, c] = a, l = {
				id: i,
				relays: o ? [o] : [],
				author: c && $(c) ? c : void 0
			};
			if (s === "root") {
				t.root = l;
				continue;
			}
			if (s === "reply") {
				t.reply = l;
				continue;
			}
			if (s === "mention") {
				t.mentions.push(l);
				continue;
			}
			n ? r = l : n = l, t.mentions.push(l);
		} else {
			if (a[0] === "q" && a[1] && $(a[1])) {
				let [e, n, r] = a;
				t.quotes.push({
					id: n,
					relays: r ? [r] : []
				});
			}
			a[0] === "p" && a[1] && $(a[1]) && t.profiles.push({
				pubkey: a[1],
				relays: a[2] ? [a[2]] : []
			});
		}
	}
	return t.root ||= r || n || t.reply, t.reply ||= n || t.root, [t.reply, t.root].forEach((e) => {
		if (!e) return;
		let n = t.mentions.indexOf(e);
		if (n !== -1 && t.mentions.splice(n, 1), e.author) {
			let n = t.profiles.find((t) => t.pubkey === e.author);
			n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
				e.relays?.indexOf(t) === -1 && e.relays.push(t);
			}), n.relays = e.relays);
		}
	}), t.mentions.forEach((e) => {
		if (e.author) {
			let n = t.profiles.find((t) => t.pubkey === e.author);
			n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
				e.relays.indexOf(t) === -1 && e.relays.push(t);
			}), n.relays = e.relays);
		}
	}), t;
}
Z({}, {
	fetchRelayInformation: () => a4,
	useFetchImplementation: () => i4
});
function i4(e) {}
async function a4(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
Z({}, {
	getPow: () => o4,
	minePow: () => c4
});
function o4(e) {
	let t = 0;
	for (let n = 0; n < 64; n += 8) {
		let r = parseInt(e.substring(n, n + 8), 16);
		if (r === 0) t += 32;
		else {
			t += Math.clz32(r);
			break;
		}
	}
	return t;
}
function s4(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === 0) t += 8;
		else {
			t += Math.clz32(r) - 24;
			break;
		}
	}
	return t;
}
function c4(e, t) {
	let n = 0, r = e, i = [
		"nonce",
		n.toString(),
		t.toString()
	];
	for (r.tags.push(i);;) {
		let e = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
		e !== r.created_at && (n = 0, r.created_at = e), i[1] = (++n).toString();
		let a = R(Q.encode(JSON.stringify([
			0,
			r.pubkey,
			r.created_at,
			r.kind,
			r.tags,
			r.content
		])));
		if (s4(a) >= t) {
			r.id = T(a);
			break;
		}
	}
	return r;
}
Z({}, {
	unwrapEvent: () => i6,
	unwrapManyEvents: () => a6,
	wrapEvent: () => n6,
	wrapManyEvents: () => r6
}), Z({}, {
	createRumor: () => f3,
	createSeal: () => p3,
	createWrap: () => m3,
	unwrapEvent: () => _3,
	unwrapManyEvents: () => e6,
	wrapEvent: () => h3,
	wrapManyEvents: () => g3
}), Z({}, {
	decrypt: () => i3,
	encrypt: () => r3,
	getConversationKey: () => f4,
	v2: () => a3
});
var l4 = 1, u4 = 0xffffffff, d4 = 65536;
function f4(e, t) {
	return function(e, t, n) {
		return ee(e), n === void 0 && (n = new Uint8Array(e.outputLen)), ur(e, n, t);
	}(R, fi.getSharedSecret(e, O("02" + t)).subarray(1, 33), Q.encode("nip44-v2"));
}
function p4(e, t) {
	let n = ll(R, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function m4(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function h4(e) {
	if (!Number.isSafeInteger(e) || e < l4 || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
	let t = /* @__PURE__ */ new Uint8Array(2);
	return new DataView(t.buffer).setUint16(0, e, !1), t;
}
function g4(e) {
	if (!Number.isSafeInteger(e) || e < d4 || e > u4) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
	let t = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(t.buffer).setUint32(0, e, !1), t;
}
function _4(e) {
	let t = Q.encode(e), n = t.length;
	if (n < l4 || n > u4) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	return k(n >= d4 ? k(new Uint8Array([0, 0]), g4(n)) : h4(n), t, new Uint8Array(m4(n) - n));
}
function e3(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < d4) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < l4 || r > u4 || a.length !== r || e.length !== i + m4(r)) throw Error("invalid padding");
	return dl.decode(a);
}
function t3(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	return ur(R, e, k(n, t));
}
function n3(e) {
	if (typeof e != "string") throw Error("payload must be a valid string");
	let t = e.length, n;
	if (t < 132) throw Error("invalid payload length: " + t);
	if (e[0] === "#") throw Error("unknown encryption version");
	try {
		n = oo.decode(e);
	} catch (e) {
		throw Error("invalid base64: " + e.message);
	}
	let r = n.length;
	if (r < 99) throw Error("invalid data length: " + r);
	let i = n[0];
	if (i !== 2) throw Error("unknown encryption version " + i);
	return {
		nonce: n.subarray(1, 33),
		ciphertext: n.subarray(33, -32),
		mac: n.subarray(-32)
	};
}
function r3(e, t, n = A(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = p4(t, n), o = ol(r, i, _4(e)), s = t3(a, o, n);
	return oo.encode(k(new Uint8Array([2]), n, o, s));
}
function i3(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = n3(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = p4(t, n);
	if (!rs(t3(s, r, n), i)) throw Error("invalid MAC");
	return e3(ol(a, o, r));
}
var a3 = {
	utils: {
		getConversationKey: f4,
		calcPaddedLen: m4,
		pad: _4,
		unpad: e3
	},
	encrypt: r3,
	decrypt: i3
}, o3 = 172800, s3 = () => Math.round(Date.now() / 1e3), c3 = () => Math.round(s3() - Math.random() * o3), l3 = (e, t) => f4(e, t), u3 = (e, t, n) => r3(JSON.stringify(e), l3(t, n)), d3 = (e, t) => JSON.parse(i3(e.content, l3(t, e.pubkey)));
function f3(e, t) {
	let n = {
		created_at: s3(),
		content: "",
		tags: [],
		...e,
		pubkey: au(t)
	};
	return n.id = nu(n), n;
}
function p3(e, t, n) {
	return ou({
		kind: ld,
		content: u3(e, t, n),
		created_at: c3(),
		tags: []
	}, t);
}
function m3(e, t) {
	let n = iu();
	return ou({
		kind: pf,
		content: u3(e, n, t),
		created_at: c3(),
		tags: [["p", t]]
	}, n);
}
function h3(e, t, n) {
	return m3(p3(f3(e, t), t, n), n);
}
function g3(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = [h3(e, t, au(t))];
	return n.forEach((n) => {
		r.push(h3(e, t, n));
	}), r;
}
function _3(e, t) {
	if (e.kind !== pf) throw Error(`unexpected wrap kind ${e.kind}, expected ${pf}`);
	let n = d3(e, t);
	if (n.kind !== ld) throw Error(`unexpected seal kind ${n.kind}, expected ${ld}`);
	if (!su(n)) throw Error("seal signature is invalid");
	let r = d3(n, t);
	if (r.pubkey !== n.pubkey) throw Error(`rumor pubkey ${r.pubkey} does not match seal pubkey ${n.pubkey}`);
	return r;
}
function e6(e, t) {
	let n = [];
	return e.forEach((e) => {
		try {
			n.push(_3(e, t));
		} catch {}
	}), n.sort((e, t) => e.created_at - t.created_at), n;
}
function t6(e, t, n, r) {
	let i = {
		created_at: Math.ceil(Date.now() / 1e3),
		kind: ud,
		tags: [],
		content: t
	};
	return (Array.isArray(e) ? e : [e]).forEach(({ publicKey: e, relayUrl: t }) => {
		i.tags.push(t ? [
			"p",
			e,
			t
		] : ["p", e]);
	}), r && i.tags.push([
		"e",
		r.eventId,
		r.relayUrl || "",
		"reply"
	]), n && i.tags.push(["subject", n]), i;
}
function n6(e, t, n, r, i) {
	return h3(t6(t, n, r, i), e, t.publicKey);
}
function r6(e, t, n, r, i) {
	if (!t || t.length === 0) throw Error("At least one recipient is required.");
	return [{ publicKey: au(e) }, ...t].map((t) => n6(e, t, n, r, i));
}
var i6 = _3, a6 = e6;
Z({}, {
	finishRepostEvent: () => o6,
	getRepostedEvent: () => c6,
	getRepostedEventPointer: () => s6
});
function o6(e, t, n, r) {
	let i, a = [
		...e.tags ?? [],
		[
			"e",
			t.id,
			n
		],
		["p", t.pubkey]
	];
	return t.kind === hu ? i = nd : (i = fd, a.push(["k", String(t.kind)])), ou({
		kind: i,
		tags: a,
		content: e.content === "" || t.tags?.find((e) => e[0] === "-") ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function s6(e) {
	if (![nd, fd].includes(e.kind)) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0) return {
		id: t[1],
		relays: [t[2], n?.[2]].filter((e) => typeof e == "string"),
		author: n?.[1]
	};
}
function c6(e, { skipVerification: t } = {}) {
	let n = s6(e), r;
	if (n !== void 0 && e.content !== "") {
		try {
			r = JSON.parse(e.content);
		} catch {
			return;
		}
		if (r.id === n.id && (t || su(r))) return r;
	}
}
Z({}, {
	NOSTR_URI_REGEX: () => l6,
	parse: () => d6,
	test: () => u6
});
var l6 = RegExp(`nostr:(${gy.source})`);
function u6(e) {
	return typeof e == "string" && RegExp(`^${l6.source}$`).test(e);
}
function d6(e) {
	let t = e.match(RegExp(`^${l6.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: e2(t[1])
	};
}
Z({}, { parse: () => eb });
function f6(e) {
	if (e) return /^\d+$/.test(e) ? parseInt(e, 10) : e;
}
function p6(e, t) {
	let n = e.indexOf(":"), r = e.indexOf(":", n + 1);
	if (n === -1 || r === -1) return;
	let i = parseInt(e.slice(0, n), 10);
	if (Number.isNaN(i)) return;
	let a = e.slice(n + 1, r);
	if ($(a)) return {
		kind: i,
		pubkey: a,
		identifier: e.slice(r + 1),
		relays: t ? [t] : []
	};
}
function m6(e) {
	switch (e[0]) {
		case "E":
		case "e": return !e[1] || !$(e[1]) ? void 0 : {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && $(e[3]) ? e[3] : void 0
		};
		case "A":
		case "a": return e[1] ? p6(e[1], e[2]) : void 0;
		case "I":
		case "i": return e[1] ? {
			value: e[1],
			hint: e[2]
		} : void 0;
	}
}
function h6(e) {
	if (e[1]) {
		if (e[1].includes(":")) return p6(e[1], e[2]);
		if ($(e[1])) return {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && $(e[3]) ? e[3] : void 0
		};
	}
}
function g6(e) {
	return e.findLast((e) => e.tagName === "A" || e.tagName === "a")?.pointer || e.findLast((e) => e.tagName === "I" || e.tagName === "i")?.pointer || e.findLast((e) => e.tagName === "E" || e.tagName === "e")?.pointer;
}
function _6(e, t) {
	if (!e || !("id" in e) || !e.author) return;
	let n = t.find((t) => t.pubkey === e.author);
	n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
		e.relays.indexOf(t) === -1 && e.relays.push(t);
	}), n.relays = e.relays);
}
function eb(e) {
	let t = {
		root: void 0,
		rootKind: void 0,
		reply: void 0,
		replyKind: void 0,
		mentions: [],
		quotes: [],
		profiles: []
	}, n = [], r = [];
	for (let i of e.tags) if ((i[0] === "E" || i[0] === "A" || i[0] === "I") && i[1]) {
		let e = m6(i);
		e && n.push({
			tagName: i[0],
			pointer: e
		});
	} else if ((i[0] === "e" || i[0] === "a" || i[0] === "i") && i[1]) {
		let e = m6(i);
		e && r.push({
			tagName: i[0],
			pointer: e
		});
	} else if (i[0] === "K") t.rootKind = f6(i[1]);
	else if (i[0] === "k") t.replyKind = f6(i[1]);
	else if (i[0] === "q") {
		let e = h6(i);
		e && t.quotes.push(e);
	} else (i[0] === "P" || i[0] === "p") && i[1] && $(i[1]) && t.profiles.push({
		pubkey: i[1],
		relays: i[2] ? [i[2]] : []
	});
	return t.root = g6(n), t.reply = g6(r), _6(t.root, t.profiles), _6(t.reply, t.profiles), t.quotes.forEach((e) => _6(e, t.profiles)), t;
}
Z({}, {
	finishReactionEvent: () => tb,
	getReactedEventPointer: () => nb
});
function tb(e, t, n) {
	let r = t.tags.filter((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p"));
	return ou({
		...e,
		kind: rd,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function nb(e) {
	if (e.kind !== rd) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0 && n !== void 0) return {
		id: t[1],
		relays: [t[2], n[2]].filter((e) => e !== void 0),
		author: n[1]
	};
}
Z({}, { parse: () => ob });
var rb = /\W/m, ib = /[^\w\/] |[^\w\/]$|$|,| /m, ab = 42;
function* ob(e) {
	let t = [];
	if (typeof e != "string") {
		for (let n = 0; n < e.tags.length; n++) {
			let r = e.tags[n];
			r[0] === "emoji" && r.length >= 3 && t.push({
				type: "emoji",
				shortcode: r[1],
				url: r[2]
			});
		}
		e = e.content;
	}
	let n = e.length, r = 0, i = 0;
	e: for (; i < n;) {
		let a = e.indexOf(":", i), o = e.indexOf("#", i);
		if (a === -1 && o === -1) break;
		if (a === -1 || o >= 0 && o < a) {
			if (o === 0 || e[o - 1].match(rb)) {
				let t = e.slice(o + 1, o + ab).match(rb), a = t ? o + 1 + t.index : n;
				yield {
					type: "text",
					text: e.slice(r, o),
					start: r,
					end: o
				}, yield {
					type: "hashtag",
					value: e.slice(o + 1, a),
					start: o,
					end: a
				}, r = i = a;
				continue;
			}
			i = o + 1;
		} else {
			if (e.slice(a - 5, a) === "nostr") {
				let t = e.slice(a + 60).match(rb), o = t ? a + 60 + t.index : n;
				try {
					let t, { data: n, type: s } = e2(e.slice(a + 1, o));
					switch (s) {
						case "npub":
							t = { pubkey: n };
							break;
						case "note":
							t = { id: n };
							break;
						case "nsec":
							i = o + 1;
							continue;
						default: t = n;
					}
					r !== a - 5 && (yield {
						type: "text",
						text: e.slice(r, a - 5),
						start: r,
						end: a - 5
					}), yield {
						type: "reference",
						pointer: t,
						start: a - 5,
						end: o
					}, r = i = o;
					continue;
				} catch {
					i = a + 1;
					continue;
				}
			}
			if (e.slice(a - 5, a) === "https" || e.slice(a - 4, a) === "http") {
				let t = e.slice(a + 4).match(ib), o = t ? a + 4 + t.index : n, s = e[a - 1] === "s" ? 5 : 4;
				try {
					let t = new URL(e.slice(a - s, o));
					if (t.hostname.indexOf(".") === -1) throw Error("invalid url");
					if (r !== a - s && (yield {
						type: "text",
						text: e.slice(r, a - s),
						start: r,
						end: a - s
					}), /\.(png|jpe?g|gif|webp|heic|svg)$/i.test(t.pathname)) {
						yield {
							type: "image",
							url: t.toString(),
							start: a - s,
							end: o
						}, r = i = o;
						continue;
					}
					if (/\.(mp4|avi|webm|mkv|mov)$/i.test(t.pathname)) {
						yield {
							type: "video",
							url: t.toString(),
							start: a - s,
							end: o
						}, r = i = o;
						continue;
					}
					if (/\.(mp3|aac|ogg|opus|wav|flac)$/i.test(t.pathname)) {
						yield {
							type: "audio",
							url: t.toString(),
							start: a - s,
							end: o
						}, r = i = o;
						continue;
					}
					yield {
						type: "url",
						url: t.toString(),
						start: a - s,
						end: o
					}, r = i = o;
					continue;
				} catch {
					i = o + 1;
					continue;
				}
			}
			if (e.slice(a - 3, a) === "wss" || e.slice(a - 2, a) === "ws") {
				let t = e.slice(a + 4).match(ib), o = t ? a + 4 + t.index : n, s = e[a - 1] === "s" ? 3 : 2;
				try {
					let t = new URL(e.slice(a - s, o));
					if (t.hostname.indexOf(".") === -1) throw Error("invalid ws url");
					r !== a - s && (yield {
						type: "text",
						text: e.slice(r, a - s),
						start: r,
						end: a - s
					}), yield {
						type: "relay",
						url: t.toString(),
						start: a - s,
						end: o
					}, r = i = o;
					continue;
				} catch {
					i = o + 1;
					continue;
				}
			}
			for (let n = 0; n < t.length; n++) {
				let o = t[n];
				if (e[a + o.shortcode.length + 1] === ":" && e.slice(a + 1, a + o.shortcode.length + 1) === o.shortcode) {
					r !== a && (yield {
						type: "text",
						text: e.slice(r, a),
						start: r,
						end: a
					}), yield {
						...o,
						start: a,
						end: a + o.shortcode.length + 2
					}, r = i = a + o.shortcode.length + 2;
					continue e;
				}
			}
			i = a + 1;
		}
	}
	r !== n && (yield {
		type: "text",
		text: e.slice(r),
		start: r,
		end: n
	});
}
Z({}, {
	channelCreateEvent: () => sb,
	channelHideMessageEvent: () => ub,
	channelMessageEvent: () => lb,
	channelMetadataEvent: () => cb,
	channelMuteUserEvent: () => db
});
var sb = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return ou({
		kind: ef,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, cb = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return ou({
		kind: tf,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, lb = (e, t) => {
	let n = [[
		"e",
		e.channel_create_event_id,
		e.relay_url,
		"root"
	]];
	return e.reply_to_channel_message_event_id && n.push([
		"e",
		e.reply_to_channel_message_event_id,
		e.relay_url,
		"reply"
	]), ou({
		kind: nf,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, ub = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return ou({
		kind: rf,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, db = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return ou({
		kind: af,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
};
Z({}, {
	EMOJI_SHORTCODE_REGEX: () => fb,
	matchAll: () => mb,
	regex: () => pb,
	replaceAll: () => hb
});
var fb = /:(\w+):/, pb = () => RegExp(`\\B${fb.source}\\B`, "g");
function* mb(e) {
	let t = e.matchAll(pb());
	for (let e of t) try {
		let [t, n] = e;
		yield {
			shortcode: t,
			name: n,
			start: e.index,
			end: e.index + t.length
		};
	} catch {}
}
function hb(e, t) {
	return e.replaceAll(pb(), (e, n) => t({
		shortcode: e,
		name: n
	}));
}
Z({}, {
	useFetchImplementation: () => _b,
	validateGithub: () => e8
});
var gb;
try {
	gb = fetch;
} catch {}
function _b(e) {
	gb = e;
}
async function e8(e, t, n) {
	try {
		return await (await gb(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
Z({}, {
	makeNwcRequestEvent: () => n8,
	parseConnectionString: () => t8
});
function t8(e) {
	let { host: t, pathname: n, searchParams: r } = new URL(e), i = n || t, a = r.getAll("relay"), o = r.get("secret");
	if (!i || a.length === 0 || !o) throw Error("invalid connection string");
	return {
		pubkey: i,
		relay: a[0],
		relays: a,
		secret: o
	};
}
async function n8(e, t, n) {
	let r = d2(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return ou({
		kind: d_,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
Z({}, { normalizeIdentifier: () => r8 });
function r8(e) {
	return e = e.trim().toLowerCase(), e = e.normalize("NFKC"), Array.from(e).map((e) => /\p{Letter}/u.test(e) || /\p{Number}/u.test(e) ? e : "-").join("");
}
Z({}, {
	getSatoshisAmountFromBolt11: () => u8,
	getZapEndpoint: () => o8,
	makeZapReceipt: () => l8,
	makeZapRequest: () => s8,
	useFetchImplementation: () => a8,
	validateZapRequest: () => c8
});
var i8;
try {
	i8 = fetch;
} catch {}
function a8(e) {
	i8 = e;
}
async function o8(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (r) {
			let [e, n] = r.split("@");
			t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
		} else if (n) {
			let { words: e } = po.decode(n, 1e3), r = po.fromWords(e);
			t = dl.decode(r);
		} else return null;
		let i = await (await i8(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function s8(e) {
	let t = {
		kind: 9734,
		created_at: Math.round(Date.now() / 1e3),
		content: e.comment || "",
		tags: [
			["p", "pubkey" in e ? e.pubkey : e.event.pubkey],
			["amount", e.amount.toString()],
			["relays", ...e.relays]
		]
	};
	if ("event" in e) {
		if (t.tags.push(["e", e.event.id]), lu(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (du(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function c8(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!tu(t)) return "Zap request is not a valid Nostr event.";
	if (!su(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!$(n[1])) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !$(r[1]) ? "Zap request 'e' tag is not valid hex." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function l8({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
	let i = JSON.parse(e), a = i.tags.filter(([e]) => e === "e" || e === "p" || e === "a"), o = {
		kind: 9735,
		created_at: Math.round(r.getTime() / 1e3),
		content: "",
		tags: [
			...a,
			["P", i.pubkey],
			["bolt11", n],
			["description", e]
		]
	};
	return t && o.tags.push(["preimage", t]), o;
}
function u8(e) {
	if (e.length < 50) return 0;
	e = e.substring(0, 50);
	let t = e.lastIndexOf("1");
	if (t === -1) return 0;
	let n = e.substring(0, t);
	if (!n.startsWith("lnbc")) return 0;
	let r = n.substring(4);
	if (r.length < 1) return 0;
	let i = r[r.length - 1], a = i.charCodeAt(0) - 48, o = a >= 0 && a <= 9, s = r.length - 1;
	if (o && s++, s < 1) return 0;
	let c = parseInt(r.substring(0, s));
	switch (i) {
		case "m": return c * 1e5;
		case "u": return c * 100;
		case "n": return c / 10;
		case "p": return c / 1e4;
		default: return c * 1e8;
	}
}
Z({}, {
	Negentropy: () => ix,
	NegentropyStorageVector: () => rx,
	NegentropySync: () => sx
});
var d8 = 97, f8 = 32, p8 = 16, m8 = {
	Skip: 0,
	Fingerprint: 1,
	IdList: 2
}, h8 = class {
	_raw;
	length;
	constructor(e) {
		typeof e == "number" ? (this._raw = new Uint8Array(e), this.length = 0) : e instanceof Uint8Array ? (this._raw = new Uint8Array(e), this.length = e.length) : (this._raw = /* @__PURE__ */ new Uint8Array(512), this.length = 0);
	}
	unwrap() {
		return this._raw.subarray(0, this.length);
	}
	get capacity() {
		return this._raw.byteLength;
	}
	extend(e) {
		if (e instanceof h8 && (e = e.unwrap()), typeof e.length != "number") throw Error("bad length");
		let t = e.length + this.length;
		if (this.capacity < t) {
			let e = this._raw, n = Math.max(this.capacity * 2, t);
			this._raw = new Uint8Array(n), this._raw.set(e);
		}
		this._raw.set(e, this.length), this.length += e.length;
	}
	shift() {
		let e = this._raw[0];
		return this._raw = this._raw.subarray(1), this.length--, e;
	}
	shiftN(e = 1) {
		let t = this._raw.subarray(0, e);
		return this._raw = this._raw.subarray(e), this.length -= e, t;
	}
};
function g8(e) {
	let t = 0;
	for (;;) {
		if (e.length === 0) throw Error("parse ends prematurely");
		let n = e.shift();
		if (t = t << 7 | n & 127, !(n & 128)) break;
	}
	return t;
}
function _8(e) {
	if (e === 0) return new h8(new Uint8Array([0]));
	let t = [];
	for (; e !== 0;) t.push(e & 127), e >>>= 7;
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new h8(new Uint8Array(t));
}
function ex(e) {
	return tx(e, 1)[0];
}
function tx(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var nx = class {
	buf;
	constructor() {
		this.setToZero();
	}
	setToZero() {
		this.buf = new Uint8Array(f8);
	}
	add(e) {
		let t = 0, n = 0, r = new DataView(this.buf.buffer), i = new DataView(e.buffer);
		for (let e = 0; e < 8; e++) {
			let a = e * 4, o = r.getUint32(a, !0), s = i.getUint32(a, !0), c = o;
			c += t, (c += s) > 0xffffffff && (n = 1), r.setUint32(a, c | 0, !0), t = n, n = 0;
		}
	}
	negate() {
		let e = new DataView(this.buf.buffer);
		for (let t = 0; t < 8; t++) {
			let n = t * 4;
			e.setUint32(n, ~e.getUint32(n, !0));
		}
		let t = new Uint8Array(f8);
		t[0] = 1, this.add(t);
	}
	getFingerprint(e) {
		let t = new h8();
		return t.extend(this.buf), t.extend(_8(e)), R(t.unwrap()).subarray(0, p8);
	}
}, rx = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		let n = O(t);
		if (n.byteLength !== f8) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: n
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(ox);
		for (let e = 1; e < this.items.length; e++) if (ox(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
	}
	unseal() {
		this.sealed = !1;
	}
	size() {
		return this._checkSealed(), this.items.length;
	}
	getItem(e) {
		if (this._checkSealed(), e >= this.items.length) throw Error("out of range");
		return this.items[e];
	}
	iterate(e, t, n) {
		this._checkSealed(), this._checkBounds(e, t);
		for (let r = e; r < t && n(this.items[r], r); ++r);
	}
	findLowerBound(e, t, n) {
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => ox(e, n) < 0);
	}
	fingerprint(e, t) {
		let n = new nx();
		return n.setToZero(), this.iterate(e, t, (e) => (n.add(e.id), !0)), n.getFingerprint(t - e);
	}
	_checkSealed() {
		if (!this.sealed) throw Error("not sealed");
	}
	_checkBounds(e, t) {
		if (e > t || t > this.items.length) throw Error("bad range");
	}
	_binarySearch(e, t, n, r) {
		let i = n - t;
		for (; i > 0;) {
			let n = t, a = Math.floor(i / 2);
			n += a, r(e[n]) ? (t = ++n, i -= a + 1) : i = a;
		}
		return t;
	}
}, ix = class {
	storage;
	frameSizeLimit;
	lastTimestampIn;
	lastTimestampOut;
	constructor(e, t = 6e4) {
		if (t < 4096) throw Error("frameSizeLimit too small");
		this.storage = e, this.frameSizeLimit = t, this.lastTimestampIn = 0, this.lastTimestampOut = 0;
	}
	_bound(e, t) {
		return {
			timestamp: e,
			id: t || /* @__PURE__ */ new Uint8Array()
		};
	}
	initiate() {
		let e = new h8();
		return e.extend(new Uint8Array([d8])), this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), T(e.unwrap());
	}
	reconcile(e, t, n) {
		let r = new h8(O(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let i = new h8();
		i.extend(new Uint8Array([d8]));
		let a = ex(r);
		if (a < 96 || a > 111) throw Error("invalid negentropy protocol version byte");
		if (a !== d8) throw Error("unsupported negentropy protocol version requested: " + (a - 96));
		let o = this.storage.size(), s = this._bound(0), c = 0, l = !1;
		for (; r.length !== 0;) {
			let e = new h8(), a = () => {
				l && (l = !1, e.extend(this.encodeBound(s)), e.extend(_8(m8.Skip)));
			}, u = this.decodeBound(r), d = g8(r), f = c, p = this.storage.findLowerBound(c, o, u);
			if (d === m8.Skip) l = !0;
			else if (d === m8.Fingerprint) ax(tx(r, p8), this.storage.fingerprint(f, p)) === 0 ? l = !0 : (a(), this.splitRange(f, p, u, e));
			else if (d === m8.IdList) {
				let e = g8(r), i = {};
				for (let t = 0; t < e; t++) {
					let e = tx(r, f8);
					i[T(e)] = e;
				}
				if (l = !0, this.storage.iterate(f, p, (e) => {
					let n = e.id, r = T(n);
					return i[r] ? delete i[T(n)] : t?.(r), !0;
				}), n) for (let e of Object.values(i)) n(T(e));
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(i.length + e.length)) {
				let e = this.storage.fingerprint(p, o);
				i.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), i.extend(_8(m8.Fingerprint)), i.extend(e);
				break;
			}
			i.extend(e), c = p, s = u;
		}
		return i.length === 1 ? null : T(i.unwrap());
	}
	splitRange(e, t, n, r) {
		let i = t - e;
		if (i < 32) r.extend(this.encodeBound(n)), r.extend(_8(m8.IdList)), r.extend(_8(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = this.storage.fingerprint(s, s + i), l;
				if ((s += i) === t) l = n;
				else {
					let e, t;
					this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
				}
				r.extend(this.encodeBound(l)), r.extend(_8(m8.Fingerprint)), r.extend(c);
			}
		}
	}
	exceededFrameSizeLimit(e) {
		return e > this.frameSizeLimit - 200;
	}
	decodeTimestampIn(e) {
		let t = g8(e);
		return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
	}
	decodeBound(e) {
		let t = this.decodeTimestampIn(e), n = g8(e);
		if (n > f8) throw Error("bound key too long");
		return {
			timestamp: t,
			id: tx(e, n)
		};
	}
	encodeTimestampOut(e) {
		if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, _8(0);
		let t = e;
		return e -= this.lastTimestampOut, this.lastTimestampOut = t, _8(e + 1);
	}
	encodeBound(e) {
		let t = new h8();
		return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend(_8(e.id.length)), t.extend(e.id), t;
	}
	getMinimalBound(e, t) {
		if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
		{
			let n = 0, r = t.id, i = e.id;
			for (let e = 0; e < f8 && r[e] === i[e]; e++) n++;
			return this._bound(t.timestamp, t.id.subarray(0, n + 1));
		}
	}
};
function ax(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function ox(e, t) {
	return e.timestamp === t.timestamp ? ax(e.id, t.id) : e.timestamp - t.timestamp;
}
var sx = class {
	relay;
	storage;
	neg;
	filter;
	subscription;
	onhave;
	onneed;
	constructor(e, t, n, r = {}) {
		this.relay = e, this.storage = t, this.neg = new ix(t), this.onhave = r.onhave, this.onneed = r.onneed, this.filter = n, this.subscription = this.relay.prepareSubscription([{}], { label: r.label || "negentropy" }), this.subscription.oncustom = (e) => {
			switch (e[0]) {
				case "NEG-MSG":
					e.length < 3 && console.warn(`got invalid NEG-MSG from ${this.relay.url}: ${e}`);
					try {
						let t = this.neg.reconcile(e[2], this.onhave, this.onneed);
						t ? this.relay.send(`["NEG-MSG", "${this.subscription.id}", "${t}"]`) : (this.close(), r.onclose?.());
					} catch (e) {
						console.error("negentropy reconcile error:", e), r?.onclose?.(`reconcile error: ${e}`);
					}
					break;
				case "NEG-CLOSE": {
					let t = e[2];
					console.warn("negentropy error:", t), r.onclose?.(t);
					break;
				}
				case "NEG-ERR": r.onclose?.();
			}
		};
	}
	async start() {
		let e = this.neg.initiate();
		this.relay.send(`["NEG-OPEN","${this.subscription.id}",${JSON.stringify(this.filter)},"${e}"]`);
	}
	close() {
		this.relay.send(`["NEG-CLOSE","${this.subscription.id}"]`), this.subscription.close();
	}
};
Z({}, {
	getToken: () => lx,
	hashPayload: () => gx,
	unpackEventFromToken: () => dx,
	validateEvent: () => e5,
	validateEventKind: () => px,
	validateEventMethodTag: () => hx,
	validateEventPayloadTag: () => _x,
	validateEventTimestamp: () => fx,
	validateEventUrlTag: () => mx,
	validateToken: () => ux
});
var cx = "Nostr ";
async function lx(e, t, n, r = !1, i) {
	let a = {
		kind: h_,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", gx(i)]);
	let o = await n(a);
	return (r ? cx : "") + oo.encode(Q.encode(JSON.stringify(o)));
}
async function ux(e, t, n) {
	return await e5(await dx(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function dx(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(cx, "");
	let t = dl.decode(oo.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function fx(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function px(e) {
	return e.kind === h_;
}
function mx(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function hx(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function gx(e) {
	return T(R(Q.encode(JSON.stringify(e))));
}
function _x(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = gx(t);
	return n.length > 0 && n[1] === r;
}
async function e5(e, t, n, r) {
	if (!su(e)) throw Error("Invalid nostr event, signature invalid");
	if (!px(e)) throw Error("Invalid nostr event, kind invalid");
	if (!fx(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!mx(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!hx(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !_x(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
new TextDecoder("utf-8"), new TextEncoder();
function t5(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var n5 = /* @__PURE__ */ new Set(["ws:", "wss:"]), r5 = /* @__PURE__ */ new Set([
	"wss://relay.damus.io/",
	"wss://relay.nostr.band/",
	"wss://nrelay.c-stellar.net/",
	"wss://nrelay-jp.c-stellar.net/"
]);
function i5(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	if (!t) return null;
	try {
		if (t.includes("://")) {
			let e = new URL(t);
			if (!n5.has(e.protocol) || e.username || e.password) return null;
		}
		let e = t5(t), n = new URL(e);
		return !n5.has(n.protocol) || !n.hostname || n.username || n.password ? null : e;
	} catch {
		return null;
	}
}
function a5(e) {
	let t = i5(e);
	return t !== null && r5.has(t);
}
function o5(e) {
	let t = i5(e);
	return t && !r5.has(t) ? t : null;
}
var s5 = class {
	static EXTERNAL_INPUT_RELAY_LIMIT = 3;
	static normalizeRelayUrl(e) {
		return e.endsWith("/") ? e : e + "/";
	}
	static normalizeExternalRelayUrl(e) {
		return o5(e);
	}
	static filterDecommissionedRelayConfig(e) {
		return Array.isArray(e) ? e.filter((e) => !this.isDecommissionedRelayUrl(e)) : Object.fromEntries(Object.entries(e).filter(([e]) => !this.isDecommissionedRelayUrl(e)));
	}
	static hasRelayEntries(e) {
		return Array.isArray(e) ? e.length > 0 : Object.keys(e).length > 0;
	}
	static isDecommissionedRelayUrl(e) {
		return a5(e);
	}
	static sanitizeExternalRelayUrls(e, t = {}) {
		if (!e?.length) return [];
		let n = [], r = /* @__PURE__ */ new Set();
		for (let i of e) {
			let e = this.normalizeExternalRelayUrl(i);
			if (e && !r.has(e) && (r.add(e), n.push(e), typeof t.limit == "number" && n.length >= t.limit)) break;
		}
		return n;
	}
	static mergeRelayConfigs(...e) {
		let t = /* @__PURE__ */ new Set();
		return e.forEach((e) => {
			let n = this.filterDecommissionedRelayConfig(e);
			Array.isArray(n) ? n.forEach((e) => t.add(this.normalizeRelayUrl(e))) : typeof n == "object" && Object.keys(n).forEach((e) => {
				t.add(this.normalizeRelayUrl(e));
			});
		}), Array.from(t);
	}
	static extractReadRelays(e) {
		let t = this.filterDecommissionedRelayConfig(e);
		return Array.isArray(t) ? t.map((e) => this.normalizeRelayUrl(e)) : typeof t == "object" ? Object.keys(t).filter((e) => t[e]?.read !== !1).map((e) => this.normalizeRelayUrl(e)) : [];
	}
	static extractWriteRelays(e) {
		let t = this.filterDecommissionedRelayConfig(e);
		return Array.isArray(t) ? t.map((e) => this.normalizeRelayUrl(e)) : typeof t == "object" ? Object.keys(t).filter((e) => t[e]?.write !== !1).map((e) => this.normalizeRelayUrl(e)) : [];
	}
	static extractAllRelays(e) {
		let t = this.filterDecommissionedRelayConfig(e);
		return Array.isArray(t) ? t.map((e) => this.normalizeRelayUrl(e)) : typeof t == "object" ? Object.keys(t).map((e) => this.normalizeRelayUrl(e)) : [];
	}
};
function c5(e) {
	if (typeof e != "string" || !e.trim().includes("://")) return !1;
	try {
		let t = new URL(e.trim());
		return (t.protocol === "ws:" || t.protocol === "wss:") && !t.username && !t.password && s5.normalizeExternalRelayUrl(e) !== null;
	} catch {
		return !1;
	}
}
function l5(e, t = {}) {
	try {
		let n = py.decode(e);
		if (n.type === "nevent") {
			let e = n.data, r = Array.isArray(e.relays) ? e.relays : [];
			return t.relayValidation === "strict" && r.some((e) => !c5(e)) ? null : {
				eventId: e.id,
				relayHints: s5.sanitizeExternalRelayUrls(r.filter((e) => typeof e == "string"), { limit: s5.EXTERNAL_INPUT_RELAY_LIMIT }),
				authorPubkey: e.author ?? null
			};
		}
		return n.type === "note" ? {
			eventId: n.data,
			relayHints: [],
			authorPubkey: null
		} : null;
	} catch {
		return null;
	}
}
function u5(e) {
	return {
		id: e.id,
		pubkey: e.pubkey,
		created_at: e.created_at,
		kind: e.kind,
		tags: e.tags.map((e) => [...e]),
		content: e.content,
		sig: e.sig
	};
}
function d5(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.id == "string" && typeof t.pubkey == "string" && typeof t.kind == "number" && typeof t.content == "string" && typeof t.created_at == "number" && typeof t.sig == "string" && Array.isArray(t.tags) && t.tags.every((e) => Array.isArray(e) && e.every((e) => typeof e == "string"));
}
var f5 = /* @__PURE__ */ l((/* @__PURE__ */ o(((e, t, n) => {
	(function(e) {
		let n = "(0?\\d+|0x[a-f0-9]+)", r = {
			fourOctet: RegExp(`^${n}\\.${n}\\.${n}\\.${n}$`, "i"),
			threeOctet: RegExp(`^${n}\\.${n}\\.${n}$`, "i"),
			twoOctet: RegExp(`^${n}\\.${n}$`, "i"),
			longValue: RegExp(`^${n}$`, "i")
		}, i = /* @__PURE__ */ RegExp("^0[0-7]+$", "i"), a = /* @__PURE__ */ RegExp("^0x[a-f0-9]+$", "i"), o = "%[0-9a-z]{1,}", s = "(?:[0-9a-f]+::?)+", c = {
			zoneIndex: RegExp(o, "i"),
			native: RegExp(`^(::)?(${s})?([0-9a-f]+)?(::)?(${o})?$`, "i"),
			deprecatedTransitional: RegExp(`^(?:::)(${n}\\.${n}\\.${n}\\.${n}(${o})?)$`, "i"),
			transitional: RegExp(`^((?:${s})|(?:::)(?:${s})?)${n}\\.${n}\\.${n}\\.${n}(${o})?$`, "i")
		};
		function l(e, t) {
			if (e.indexOf("::") !== e.lastIndexOf("::")) return null;
			let n = 0, r = -1, i = (e.match(c.zoneIndex) || [])[0], a, o;
			for (i && (i = i.substring(1), e = e.replace(/%.+$/, "")); (r = e.indexOf(":", r + 1)) >= 0;) n++;
			if (e.substr(0, 2) === "::" && n--, e.substr(-2, 2) === "::" && n--, n >= t) return null;
			for (o = t - n, a = ":"; o--;) a += "0:";
			return (e = e.replace("::", a))[0] === ":" && (e = e.slice(1)), e[e.length - 1] === ":" && (e = e.slice(0, -1)), t = (function() {
				let t = e.split(":"), n = [];
				for (let e = 0; e < t.length; e++) n.push(t[e].length > 4 ? NaN : parseInt(t[e], 16));
				return n;
			})(), {
				parts: t,
				zoneId: i
			};
		}
		function u(e, t, n, r) {
			if (e.length !== t.length) throw Error("ipaddr: cannot match CIDR for objects with different lengths");
			let i = 0, a;
			for (; r > 0;) {
				if ((a = n - r) < 0 && (a = 0), e[i] >> a !== t[i] >> a) return !1;
				r -= n, i += 1;
			}
			return !0;
		}
		function d(e) {
			if (a.test(e)) return parseInt(e, 16);
			if (e[0] === "0" && !isNaN(parseInt(e[1], 10))) {
				if (i.test(e)) return parseInt(e, 8);
				throw Error(`ipaddr: cannot parse ${e} as octal`);
			}
			return parseInt(e, 10);
		}
		function f(e, t) {
			for (; e.length < t;) e = `0${e}`;
			return e;
		}
		let p = {};
		p.IPv4 = (function() {
			function e(e) {
				if (e.length !== 4) throw Error("ipaddr: ipv4 octet count should be 4");
				let t, n;
				for (t = 0; t < e.length; t++) if (n = e[t], !(0 <= n && n <= 255)) throw Error("ipaddr: ipv4 octet should fit in 8 bits");
				this.octets = e;
			}
			return e.prototype.SpecialRanges = {
				unspecified: [[new e([
					0,
					0,
					0,
					0
				]), 8]],
				broadcast: [[new e([
					255,
					255,
					255,
					255
				]), 32]],
				multicast: [[new e([
					224,
					0,
					0,
					0
				]), 4]],
				linkLocal: [[new e([
					169,
					254,
					0,
					0
				]), 16]],
				loopback: [[new e([
					127,
					0,
					0,
					0
				]), 8]],
				carrierGradeNat: [[new e([
					100,
					64,
					0,
					0
				]), 10]],
				private: [
					[new e([
						10,
						0,
						0,
						0
					]), 8],
					[new e([
						172,
						16,
						0,
						0
					]), 12],
					[new e([
						192,
						168,
						0,
						0
					]), 16]
				],
				reserved: [
					[new e([
						192,
						0,
						0,
						0
					]), 24],
					[new e([
						192,
						0,
						2,
						0
					]), 24],
					[new e([
						192,
						88,
						99,
						0
					]), 24],
					[new e([
						198,
						18,
						0,
						0
					]), 15],
					[new e([
						198,
						51,
						100,
						0
					]), 24],
					[new e([
						203,
						0,
						113,
						0
					]), 24],
					[new e([
						240,
						0,
						0,
						0
					]), 4]
				],
				as112: [[new e([
					192,
					175,
					48,
					0
				]), 24], [new e([
					192,
					31,
					196,
					0
				]), 24]],
				amt: [[new e([
					192,
					52,
					193,
					0
				]), 24]]
			}, e.prototype.kind = function() {
				return "ipv4";
			}, e.prototype.match = function(e, t) {
				let n;
				if (t === void 0 && (n = e, e = n[0], t = n[1]), e.kind() !== "ipv4") throw Error("ipaddr: cannot match ipv4 address with non-ipv4 one");
				return u(this.octets, e.octets, 8, t);
			}, e.prototype.prefixLengthFromSubnetMask = function() {
				let e = 0, t = !1, n = {
					0: 8,
					128: 7,
					192: 6,
					224: 5,
					240: 4,
					248: 3,
					252: 2,
					254: 1,
					255: 0
				}, r, i, a;
				for (r = 3; r >= 0; --r) if ((i = this.octets[r]) in n) {
					if (a = n[i], t && a !== 0) return null;
					a !== 8 && (t = !0), e += a;
				} else return null;
				return 32 - e;
			}, e.prototype.range = function() {
				return p.subnetMatch(this, this.SpecialRanges);
			}, e.prototype.toByteArray = function() {
				return this.octets.slice(0);
			}, e.prototype.toIPv4MappedAddress = function() {
				return p.IPv6.parse(`::ffff:${this.toString()}`);
			}, e.prototype.toNormalizedString = function() {
				return this.toString();
			}, e.prototype.toString = function() {
				return this.octets.join(".");
			}, e;
		})(), p.IPv4.broadcastAddressFromCIDR = function(e) {
			try {
				let t = this.parseCIDR(e), n = t[0].toByteArray(), r = this.subnetMaskFromPrefixLength(t[1]).toByteArray(), i = [], a = 0;
				for (; a < 4;) i.push(parseInt(n[a], 10) | parseInt(r[a], 10) ^ 255), a++;
				return new this(i);
			} catch (e) {
				throw Error("ipaddr: the address does not have IPv4 CIDR format", { cause: e });
			}
		}, p.IPv4.isIPv4 = function(e) {
			return this.parser(e) !== null;
		}, p.IPv4.isValid = function(e) {
			try {
				return new this(this.parser(e)), !0;
			} catch {
				return !1;
			}
		}, p.IPv4.isValidCIDR = function(e) {
			try {
				return this.parseCIDR(e), !0;
			} catch {
				return !1;
			}
		}, p.IPv4.isValidFourPartDecimal = function(e) {
			return !!(p.IPv4.isValid(e) && e.match(/^(0|[1-9]\d*)(\.(0|[1-9]\d*)){3}$/));
		}, p.IPv4.isValidCIDRFourPartDecimal = function(e) {
			let t = e.match(/^(.+)\/(\d+)$/);
			return !p.IPv4.isValidCIDR(e) || !t ? !1 : p.IPv4.isValidFourPartDecimal(t[1]);
		}, p.IPv4.networkAddressFromCIDR = function(e) {
			let t, n, r, i, a;
			try {
				for (t = this.parseCIDR(e), r = t[0].toByteArray(), a = this.subnetMaskFromPrefixLength(t[1]).toByteArray(), i = [], n = 0; n < 4;) i.push(parseInt(r[n], 10) & parseInt(a[n], 10)), n++;
				return new this(i);
			} catch (e) {
				throw Error("ipaddr: the address does not have IPv4 CIDR format", { cause: e });
			}
		}, p.IPv4.parse = function(e) {
			let t = this.parser(e);
			if (t === null) throw Error("ipaddr: string is not formatted like an IPv4 Address");
			return new this(t);
		}, p.IPv4.parseCIDR = function(e) {
			let t;
			if (t = e.match(/^(.+)\/(\d+)$/)) {
				let e = parseInt(t[2]);
				if (e >= 0 && e <= 32) {
					let n = [this.parse(t[1]), e];
					return Object.defineProperty(n, "toString", { value: function() {
						return this.join("/");
					} }), n;
				}
			}
			throw Error("ipaddr: string is not formatted like an IPv4 CIDR range");
		}, p.IPv4.parser = function(e) {
			let t, n, i;
			if (t = e.match(r.fourOctet)) return (function() {
				let e = t.slice(1, 6), r = [];
				for (let t = 0; t < e.length; t++) n = e[t], r.push(d(n));
				return r;
			})();
			if (t = e.match(r.longValue)) {
				if ((i = d(t[1])) > 0xffffffff || i < 0) throw Error("ipaddr: address outside defined range");
				return (function() {
					let e = [], t = 0;
					for (; t <= 24; t += 8) e.push(i >> t & 255);
					return e;
				})().reverse();
			}
			return (t = e.match(r.twoOctet)) ? (function() {
				let e = t.slice(1, 4), n = [];
				if ((i = d(e[1])) > 0xffffff || i < 0) throw Error("ipaddr: address outside defined range");
				return n.push(d(e[0])), n.push(i >> 16 & 255), n.push(i >> 8 & 255), n.push(i & 255), n;
			})() : (t = e.match(r.threeOctet)) ? (function() {
				let e = t.slice(1, 5), n = [];
				if ((i = d(e[2])) > 65535 || i < 0) throw Error("ipaddr: address outside defined range");
				return n.push(d(e[0])), n.push(d(e[1])), n.push(i >> 8 & 255), n.push(i & 255), n;
			})() : null;
		}, p.IPv4.subnetMaskFromPrefixLength = function(e) {
			if (e = parseInt(e), Number.isNaN(e) || e < 0 || e > 32) throw Error("ipaddr: invalid IPv4 prefix length");
			let t = [
				0,
				0,
				0,
				0
			], n = 0, r = Math.floor(e / 8);
			for (; n < r;) t[n] = 255, n++;
			return r < 4 && (t[r] = 2 ** (e % 8) - 1 << 8 - e % 8), new this(t);
		}, p.IPv6 = (function() {
			function e(e, t) {
				let n, r;
				if (e.length === 16) for (this.parts = [], n = 0; n <= 14; n += 2) this.parts.push(e[n] << 8 | e[n + 1]);
				else if (e.length === 8) this.parts = e;
				else throw Error("ipaddr: ipv6 part count should be 8 or 16");
				for (n = 0; n < this.parts.length; n++) if (r = this.parts[n], !(0 <= r && r <= 65535)) throw Error("ipaddr: ipv6 part should fit in 16 bits");
				t && (this.zoneId = t);
			}
			return e.prototype.SpecialRanges = {
				unspecified: [new e([
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 128],
				linkLocal: [new e([
					65152,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 10],
				multicast: [new e([
					65280,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 8],
				loopback: [new e([
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					1
				]), 128],
				uniqueLocal: [new e([
					64512,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 7],
				ipv4Mapped: [new e([
					0,
					0,
					0,
					0,
					0,
					65535,
					0,
					0
				]), 96],
				deprecatedSiteLocal: [new e([
					65216,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 10],
				discard: [new e([
					256,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 64],
				rfc6145: [new e([
					0,
					0,
					0,
					0,
					65535,
					0,
					0,
					0
				]), 96],
				rfc6052: [[new e([
					100,
					65435,
					0,
					0,
					0,
					0,
					0,
					0
				]), 96], [new e([
					100,
					65435,
					1,
					0,
					0,
					0,
					0,
					0
				]), 48]],
				"6to4": [new e([
					8194,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 16],
				teredo: [new e([
					8193,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 32],
				benchmarking: [new e([
					8193,
					2,
					0,
					0,
					0,
					0,
					0,
					0
				]), 48],
				amt: [new e([
					8193,
					3,
					0,
					0,
					0,
					0,
					0,
					0
				]), 32],
				as112v6: [[new e([
					8193,
					4,
					274,
					0,
					0,
					0,
					0,
					0
				]), 48], [new e([
					9760,
					79,
					32768,
					0,
					0,
					0,
					0,
					0
				]), 48]],
				deprecatedOrchid: [new e([
					8193,
					16,
					0,
					0,
					0,
					0,
					0,
					0
				]), 28],
				orchid2: [new e([
					8193,
					32,
					0,
					0,
					0,
					0,
					0,
					0
				]), 28],
				droneRemoteIdProtocolEntityTags: [new e([
					8193,
					48,
					0,
					0,
					0,
					0,
					0,
					0
				]), 28],
				segmentRouting: [new e([
					24320,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]), 16],
				reserved: [
					[new e([
						8193,
						0,
						0,
						0,
						0,
						0,
						0,
						0
					]), 23],
					[new e([
						8193,
						3512,
						0,
						0,
						0,
						0,
						0,
						0
					]), 32],
					[new e([
						16383,
						0,
						0,
						0,
						0,
						0,
						0,
						0
					]), 20]
				]
			}, e.prototype.isIPv4MappedAddress = function() {
				return this.range() === "ipv4Mapped";
			}, e.prototype.kind = function() {
				return "ipv6";
			}, e.prototype.match = function(e, t) {
				let n;
				if (t === void 0 && (n = e, e = n[0], t = n[1]), e.kind() !== "ipv6") throw Error("ipaddr: cannot match ipv6 address with non-ipv6 one");
				return u(this.parts, e.parts, 16, t);
			}, e.prototype.prefixLengthFromSubnetMask = function() {
				let e = 0, t = !1, n = {
					0: 16,
					32768: 15,
					49152: 14,
					57344: 13,
					61440: 12,
					63488: 11,
					64512: 10,
					65024: 9,
					65280: 8,
					65408: 7,
					65472: 6,
					65504: 5,
					65520: 4,
					65528: 3,
					65532: 2,
					65534: 1,
					65535: 0
				}, r, i;
				for (let a = 7; a >= 0; --a) if ((r = this.parts[a]) in n) {
					if (i = n[r], t && i !== 0) return null;
					i !== 16 && (t = !0), e += i;
				} else return null;
				return 128 - e;
			}, e.prototype.range = function() {
				return p.subnetMatch(this, this.SpecialRanges);
			}, e.prototype.toByteArray = function() {
				let e, t = [], n = this.parts;
				for (let r = 0; r < n.length; r++) e = n[r], t.push(e >> 8), t.push(e & 255);
				return t;
			}, e.prototype.toFixedLengthString = function() {
				let e = (function() {
					let e = [];
					for (let t = 0; t < this.parts.length; t++) e.push(f(this.parts[t].toString(16), 4));
					return e;
				}).call(this).join(":"), t = "";
				return this.zoneId && (t = `%${this.zoneId}`), e + t;
			}, e.prototype.toIPv4Address = function() {
				if (!this.isIPv4MappedAddress()) throw Error("ipaddr: trying to convert a generic ipv6 address to ipv4");
				let e = this.parts.slice(-2), t = e[0], n = e[1];
				return new p.IPv4([
					t >> 8,
					t & 255,
					n >> 8,
					n & 255
				]);
			}, e.prototype.toNormalizedString = function() {
				let e = (function() {
					let e = [];
					for (let t = 0; t < this.parts.length; t++) e.push(this.parts[t].toString(16));
					return e;
				}).call(this).join(":"), t = "";
				return this.zoneId && (t = `%${this.zoneId}`), e + t;
			}, e.prototype.toRFC5952String = function() {
				let e = /((^|:)(0(:|$)){2,})/g, t = "";
				this.zoneId && (t = `%${this.zoneId}`);
				let n = this.toNormalizedString(), r = n.slice(0, n.length - t.length), i = 0, a = -1, o = -1, s;
				for (; s = e.exec(r);) {
					let e = (s[0].match(/0/g) || []).length;
					e > o && (o = e, i = s.index, a = s[0].length);
				}
				return a < 0 ? r + t : `${r.substring(0, i)}::${r.substring(i + a)}${t}`;
			}, e.prototype.toString = function() {
				return this.toRFC5952String();
			}, e;
		})(), p.IPv6.broadcastAddressFromCIDR = function(e) {
			try {
				let t = this.parseCIDR(e), n = t[0].toByteArray(), r = this.subnetMaskFromPrefixLength(t[1]).toByteArray(), i = [], a = 0;
				for (; a < 16;) i.push(parseInt(n[a], 10) | parseInt(r[a], 10) ^ 255), a++;
				return new this(i);
			} catch (e) {
				throw Error("ipaddr: the address does not have IPv6 CIDR format", { cause: e });
			}
		}, p.IPv6.isIPv6 = function(e) {
			return this.parser(e) !== null;
		}, p.IPv6.isValid = function(e) {
			if (typeof e == "string" && e.indexOf(":") === -1) return !1;
			try {
				let t = this.parser(e);
				return new this(t.parts, t.zoneId), !0;
			} catch {
				return !1;
			}
		}, p.IPv6.isValidCIDR = function(e) {
			if (typeof e == "string" && e.indexOf(":") === -1) return !1;
			try {
				return this.parseCIDR(e), !0;
			} catch {
				return !1;
			}
		}, p.IPv6.networkAddressFromCIDR = function(e) {
			let t, n, r, i, a;
			try {
				for (t = this.parseCIDR(e), r = t[0].toByteArray(), a = this.subnetMaskFromPrefixLength(t[1]).toByteArray(), i = [], n = 0; n < 16;) i.push(parseInt(r[n], 10) & parseInt(a[n], 10)), n++;
				return new this(i);
			} catch (e) {
				throw Error("ipaddr: the address does not have IPv6 CIDR format", { cause: e });
			}
		}, p.IPv6.parse = function(e) {
			let t = this.parser(e);
			if (t === null) throw Error("ipaddr: string is not formatted like an IPv6 Address");
			return new this(t.parts, t.zoneId);
		}, p.IPv6.parseCIDR = function(e) {
			let t, n, r;
			if ((n = e.match(/^(.+)\/(\d+)$/)) && (t = parseInt(n[2])) >= 0 && t <= 128) return r = [this.parse(n[1]), t], Object.defineProperty(r, "toString", { value: function() {
				return this.join("/");
			} }), r;
			throw Error("ipaddr: string is not formatted like an IPv6 CIDR range");
		}, p.IPv6.parser = function(e) {
			let t, n, r, i, a, o;
			if (r = e.match(c.deprecatedTransitional)) return this.parser(`::ffff:${r[1]}`);
			if (c.native.test(e)) return l(e, 8);
			if ((r = e.match(c.transitional)) && (o = r[6] || "", t = r[1], r[1].endsWith("::") || (t = t.slice(0, -1)), t = l(t + o, 6)) && t.parts) {
				for (a = [
					parseInt(r[2]),
					parseInt(r[3]),
					parseInt(r[4]),
					parseInt(r[5])
				], n = 0; n < a.length; n++) if (i = a[n], !(0 <= i && i <= 255)) return null;
				return t.parts.push(a[0] << 8 | a[1]), t.parts.push(a[2] << 8 | a[3]), {
					parts: t.parts,
					zoneId: t.zoneId
				};
			}
			return null;
		}, p.IPv6.subnetMaskFromPrefixLength = function(e) {
			if (e = parseInt(e), Number.isNaN(e) || e < 0 || e > 128) throw Error("ipaddr: invalid IPv6 prefix length");
			let t = [
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0
			], n = 0, r = Math.floor(e / 8);
			for (; n < r;) t[n] = 255, n++;
			return r < 16 && (t[r] = 2 ** (e % 8) - 1 << 8 - e % 8), new this(t);
		}, p.fromByteArray = function(e) {
			let t = e.length;
			if (t === 4) return new p.IPv4(e);
			if (t === 16) return new p.IPv6(e);
			throw Error("ipaddr: the binary input is neither an IPv6 nor IPv4 address");
		}, p.isValid = function(e) {
			return p.IPv6.isValid(e) || p.IPv4.isValid(e);
		}, p.isValidCIDR = function(e) {
			return p.IPv6.isValidCIDR(e) || p.IPv4.isValidCIDR(e);
		}, p.parse = function(e) {
			if (p.IPv6.isValid(e)) return p.IPv6.parse(e);
			if (p.IPv4.isValid(e)) return p.IPv4.parse(e);
			throw Error("ipaddr: the address has neither IPv6 nor IPv4 format");
		}, p.parseCIDR = function(e) {
			try {
				return p.IPv6.parseCIDR(e);
			} catch {
				try {
					return p.IPv4.parseCIDR(e);
				} catch (e) {
					throw Error("ipaddr: the address has neither IPv6 nor IPv4 CIDR format", { cause: e });
				}
			}
		}, p.process = function(e) {
			let t = this.parse(e);
			return t.kind() === "ipv6" && t.isIPv4MappedAddress() ? t.toIPv4Address() : t;
		}, p.subnetMatch = function(e, t, n) {
			let r, i, a, o;
			for (i in n ??= "unicast", t) if (Object.prototype.hasOwnProperty.call(t, i)) {
				for ((a = t[i])[0] && !(a[0] instanceof Array) && (a = [a]), r = 0; r < a.length; r++) if (o = a[r], e.kind() === o[0].kind() && e.match.apply(e, o)) return i;
			}
			return n;
		}, t !== void 0 && t.exports ? t.exports = p : e.ipaddr = p;
	})(n);
})))(), 1);
function p5(e) {
	let t = e ?? globalThis.location?.origin;
	if (!t) return null;
	try {
		return new URL(t);
	} catch {
		return null;
	}
}
function m5(e) {
	let t = e.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
	if (!t || !f5.isValid(t)) return !1;
	try {
		return f5.parse(t).range() !== "unicast";
	} catch {
		return !0;
	}
}
function h5(e, t = {}) {
	if (typeof e != "string") return null;
	let n = e.trim(), r;
	if (!n) return null;
	try {
		r = new URL(n);
	} catch {
		return null;
	}
	if (n.startsWith("//") || r.username || r.password) return null;
	let i = p5(t.currentOrigin), a = function(e, t) {
		return !!t && e.origin === t.origin;
	}(r, i) && !!i && function(e) {
		let t = e.hostname.trim().toLowerCase();
		return t ? t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") ? !0 : m5(t) : !1;
	}(i);
	if (r.protocol === "http:") {
		if (!a) return null;
	} else if (r.protocol !== "https:") return null;
	return !a && !function(e) {
		let t = e.trim().toLowerCase();
		return !(!t || t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") || m5(t) || !t.includes("."));
	}(r.hostname) ? null : (r.hash = "", r.toString());
}
function g5(e, t = {}) {
	if (!e) return !1;
	let n = h5(e, t);
	if (!n) return !1;
	let r = p5(t.currentOrigin);
	if (!r) return !1;
	try {
		return new URL(n).origin === r.origin;
	} catch {
		return !1;
	}
}
function _5(e, t = {}) {
	let n = h5(e, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.has("profile") || r.searchParams.set("profile", "true"), r.toString();
}
var e7 = class extends Error {
	constructor() {
		super("invalid_composer_context"), this.name = "EmbedComposerContextValidationError";
	}
};
function t7() {
	throw new e7();
}
function n7(e) {
	return h(e);
}
function r7(e) {
	(typeof e != "string" || l5(e, { relayValidation: "strict" }) === null) && t7();
}
function i7(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) return;
	let n = e[t];
	n != null && (typeof n != "string" || n.trim().length === 0) && t7();
}
function a7(e) {
	if (e != null) {
		if (d(e) || t7(), r7(e.reference), e.relays !== void 0) {
			Array.isArray(e.relays) || t7();
			for (let t of e.relays) (typeof t != "string" || s5.sanitizeExternalRelayUrls([t], { limit: 1 }).length !== 1) && t7();
		}
		i7(e, "name"), i7(e, "about");
	}
}
function o7(e) {
	if (d(e) || t7(), e.reply !== void 0 && e.reply !== null && r7(e.reply), e.quotes !== void 0 && e.quotes !== null) {
		Array.isArray(e.quotes) || t7();
		for (let t of e.quotes) r7(t);
	}
	return e.content !== void 0 && e.content !== null && typeof e.content != "string" && t7(), a7(e.channel), e;
}
function s7(e, t) {
	if (!d(e)) return {};
	let n = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = n.get(e.eventId);
		t ? t.push(e) : n.set(e.eventId, [e]);
	}
	let r = {};
	for (let [t, i] of n) try {
		if (!Object.prototype.hasOwnProperty.call(e, t)) continue;
		let n = e[t];
		if (!d5(n)) continue;
		let a = u5(n);
		if (!tu(a) || nu(a) !== a.id || !su(a) || a.id !== t || i.some((e) => e.authorPubkey !== null && a.pubkey !== e.authorPubkey)) continue;
		r[t] = u5(a);
	} catch {}
	return r;
}
function c7(e) {
	if (!d(e)) return {};
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		if (!n7(n) || !d(r)) continue;
		let e = typeof r.displayName == "string" && r.displayName.trim() || null, i = typeof r.picture == "string" ? h5(r.picture) : null;
		(e || i) && (t[n] = {
			displayName: e,
			picture: i
		});
	}
	return t;
}
export { u as C, s as S, O as _, g5 as a, d as b, d5 as c, py as d, tu as f, T as g, R as h, _5 as i, l5 as l, oa as m, s7 as n, h5 as o, su as p, o7 as r, u5 as s, c7 as t, s5 as u, m as v, l as w, o as x, h as y };

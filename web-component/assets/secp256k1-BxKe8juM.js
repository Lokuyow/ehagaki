import { a as e, c as t, d as n, g as r, i, m as a, o, p as s, r as c, s as l } from "./base-C4OMcPUH.js";
var u = /* @__PURE__ */ BigInt(0), d = /* @__PURE__ */ BigInt(1);
function f(e, t = "") {
	if (typeof e != "boolean") {
		let n = t && `"${t}" `;
		throw Error(n + "expected boolean, got type=" + typeof e);
	}
	return e;
}
function p(e) {
	if (typeof e == "bigint") {
		if (!S(e)) throw Error("positive bigint expected, got " + e);
	} else l(e);
	return e;
}
function m(e) {
	let t = p(e).toString(16);
	return t.length & 1 ? "0" + t : t;
}
function h(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? u : BigInt("0x" + e);
}
function g(e) {
	return h(t(e));
}
function _(n) {
	return h(t(b(e(n)).reverse()));
}
function v(e, t) {
	l(t), e = p(e);
	let n = s(e.toString(16).padStart(t * 2, "0"));
	if (n.length !== t) throw Error("number too large");
	return n;
}
function y(e, t) {
	return v(e, t).reverse();
}
function b(e) {
	return Uint8Array.from(e);
}
function x(e) {
	return Uint8Array.from(e, (t, n) => {
		let r = t.charCodeAt(0);
		if (t.length !== 1 || r > 127) throw Error(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
		return r;
	});
}
var S = (e) => typeof e == "bigint" && u <= e;
function C(e, t, n) {
	return S(e) && S(t) && S(n) && t <= e && e < n;
}
function w(e, t, n, r) {
	if (!C(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function T(e) {
	let t = 0;
	for (; e > u; e >>= d, t += 1);
	return t;
}
var E = (e) => (d << BigInt(e)) - d;
function ee(e, t, r) {
	if (l(e, "hashLen"), l(t, "qByteLen"), typeof r != "function") throw Error("hmacFn must be a function");
	let i = (e) => new Uint8Array(e), a = Uint8Array.of(), o = Uint8Array.of(0), s = Uint8Array.of(1), c = i(e), u = i(e), d = 0, f = () => {
		c.fill(1), u.fill(0), d = 0;
	}, p = (...e) => r(u, n(c, ...e)), m = (e = a) => {
		u = p(o, e), c = p(), e.length !== 0 && (u = p(s, e), c = p());
	}, h = () => {
		if (d++ >= 1e3) throw Error("drbg: tried max amount of iterations");
		let e = 0, r = [];
		for (; e < t;) {
			c = p();
			let t = c.slice();
			r.push(t), e += c.length;
		}
		return n(...r);
	};
	return (e, t) => {
		f(), m(e);
		let n;
		for (; !(n = t(h()));) m();
		return f(), n;
	};
}
function te(e, t = {}, n = {}) {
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
function D(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
var O = /* @__PURE__ */ BigInt(0), k = /* @__PURE__ */ BigInt(1), A = /* @__PURE__ */ BigInt(2), j = /* @__PURE__ */ BigInt(3), M = /* @__PURE__ */ BigInt(4), N = /* @__PURE__ */ BigInt(5), ne = /* @__PURE__ */ BigInt(7), P = /* @__PURE__ */ BigInt(8), F = /* @__PURE__ */ BigInt(9), re = /* @__PURE__ */ BigInt(16);
function I(e, t) {
	let n = e % t;
	return n >= O ? n : t + n;
}
function L(e, t, n) {
	let r = e;
	for (; t-- > O;) r *= r, r %= n;
	return r;
}
function R(e, t) {
	if (e === O) throw Error("invert: expected non-zero number");
	if (t <= O) throw Error("invert: expected positive modulus, got " + t);
	let n = I(e, t), r = t, i = O, a = k, o = k, s = O;
	for (; n !== O;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== k) throw Error("invert: does not exist");
	return I(i, t);
}
function z(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function ie(e, t) {
	let n = (e.ORDER + k) / M, r = e.pow(t, n);
	return z(e, r, t), r;
}
function ae(e, t) {
	let n = (e.ORDER - N) / P, r = e.mul(t, A), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, A), i), s = e.mul(a, e.sub(o, e.ONE));
	return z(e, s, t), s;
}
function oe(e) {
	let t = B(e), n = se(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + ne) / re;
	return (e, t) => {
		let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
		n = e.cmov(n, s, u), s = e.cmov(l, c, d);
		let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
		return z(e, p, t), p;
	};
}
function se(e) {
	if (e < j) throw Error("sqrt is not defined for small field");
	let t = e - k, n = 0;
	for (; t % A === O;) t /= A, n++;
	let r = A, i = B(e);
	for (; pe(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return ie;
	let a = i.pow(r, t), o = (t + k) / A;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (pe(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = k << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function ce(e) {
	return e % M === j ? ie : e % P === N ? ae : e % re === F ? oe(e) : se(e);
}
var le = [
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
function ue(e) {
	return te(e, le.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		BYTES: "number",
		BITS: "number"
	})), e;
}
function de(e, t, n) {
	if (n < O) throw Error("invalid exponent, negatives unsupported");
	if (n === O) return e.ONE;
	if (n === k) return t;
	let r = e.ONE, i = t;
	for (; n > O;) n & k && (r = e.mul(r, i)), i = e.sqr(i), n >>= k;
	return r;
}
function fe(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function pe(e, t) {
	let n = (e.ORDER - k) / A, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function me(e, t) {
	t !== void 0 && l(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
var he = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = O;
	ONE = k;
	_lengths;
	_sqrt;
	_mod;
	constructor(e, t = {}) {
		if (e <= O) throw Error("invalid field: expected ORDER > 0, got " + e);
		let n;
		this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && (this.sqrt = t.sqrt), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = t.allowedLengths?.slice()), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
		let { nBitLength: r, nByteLength: i } = me(e, n);
		if (i > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
		this.ORDER = e, this.BITS = r, this.BYTES = i, this._sqrt = void 0, Object.preventExtensions(this);
	}
	create(e) {
		return I(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw Error("invalid field element: expected bigint, got " + typeof e);
		return O <= e && e < this.ORDER;
	}
	is0(e) {
		return e === O;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & k) === k;
	}
	neg(e) {
		return I(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return I(e * e, this.ORDER);
	}
	add(e, t) {
		return I(e + t, this.ORDER);
	}
	sub(e, t) {
		return I(e - t, this.ORDER);
	}
	mul(e, t) {
		return I(e * t, this.ORDER);
	}
	pow(e, t) {
		return de(this, e, t);
	}
	div(e, t) {
		return I(e * R(t, this.ORDER), this.ORDER);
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
		return R(e, this.ORDER);
	}
	sqrt(e) {
		return this._sqrt ||= ce(this.ORDER), this._sqrt(this, e);
	}
	toBytes(e) {
		return this.isLE ? y(e, this.BYTES) : v(e, this.BYTES);
	}
	fromBytes(t, n = !1) {
		e(t);
		let { _lengths: r, BYTES: i, isLE: a, ORDER: o, _mod: s } = this;
		if (r) {
			if (!r.includes(t.length) || t.length > i) throw Error("Field.fromBytes: expected " + r + " bytes, got " + t.length);
			let e = new Uint8Array(i);
			e.set(t, a ? 0 : e.length - t.length), t = e;
		}
		if (t.length !== i) throw Error("Field.fromBytes: expected " + i + " bytes, got " + t.length);
		let c = a ? _(t) : g(t);
		if (s && (c = I(c, o)), !n && !this.isValid(c)) throw Error("invalid field element: outside of range 0..ORDER");
		return c;
	}
	invertBatch(e) {
		return fe(this, e);
	}
	cmov(e, t, n) {
		return n ? t : e;
	}
};
function B(e, t = {}) {
	return new he(e, t);
}
function ge(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function _e(e) {
	let t = ge(e);
	return t + Math.ceil(t / 2);
}
function ve(t, n, r = !1) {
	e(t);
	let i = t.length, a = ge(n), o = _e(n);
	if (i < 16 || i < o || i > 1024) throw Error("expected " + o + "-1024 bytes of input, got " + i);
	let s = I(r ? _(t) : g(t), n - k) + k;
	return r ? y(s, a) : v(s, a);
}
var V = /* @__PURE__ */ BigInt(0), H = /* @__PURE__ */ BigInt(1);
function U(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function ye(e, t) {
	let n = fe(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function be(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function xe(e, t) {
	be(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: E(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function Se(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += H);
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
var Ce = /* @__PURE__ */ new WeakMap(), we = /* @__PURE__ */ new WeakMap();
function Te(e) {
	return we.get(e) || 1;
}
function Ee(e) {
	if (e !== V) throw Error("invalid wNAF");
}
var De = class {
	BASE;
	ZERO;
	Fn;
	bits;
	constructor(e, t) {
		this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = t;
	}
	_unsafeLadder(e, t, n = this.ZERO) {
		let r = e;
		for (; t > V;) t & H && (n = n.add(r)), r = r.double(), t >>= H;
		return n;
	}
	precomputeWindow(e, t) {
		let { windows: n, windowSize: r } = xe(t, this.bits), i = [], a = e, o = a;
		for (let e = 0; e < n; e++) {
			o = a, i.push(o);
			for (let e = 1; e < r; e++) o = o.add(a), i.push(o);
			a = o.double();
		}
		return i;
	}
	wNAF(e, t, n) {
		if (!this.Fn.isValid(n)) throw Error("invalid scalar");
		let r = this.ZERO, i = this.BASE, a = xe(e, this.bits);
		for (let e = 0; e < a.windows; e++) {
			let { nextN: o, offset: s, isZero: c, isNeg: l, isNegF: u, offsetF: d } = Se(n, e, a);
			n = o, c ? i = i.add(U(u, t[d])) : r = r.add(U(l, t[s]));
		}
		return Ee(n), {
			p: r,
			f: i
		};
	}
	wNAFUnsafe(e, t, n, r = this.ZERO) {
		let i = xe(e, this.bits);
		for (let e = 0; e < i.windows && n !== V; e++) {
			let { nextN: a, offset: o, isZero: s, isNeg: c } = Se(n, e, i);
			if (n = a, !s) {
				let e = t[o];
				r = r.add(c ? e.negate() : e);
			}
		}
		return Ee(n), r;
	}
	getPrecomputes(e, t, n) {
		let r = Ce.get(t);
		return r || (r = this.precomputeWindow(t, e), e !== 1 && (typeof n == "function" && (r = n(r)), Ce.set(t, r))), r;
	}
	cached(e, t, n) {
		let r = Te(e);
		return this.wNAF(r, this.getPrecomputes(r, e, n), t);
	}
	unsafe(e, t, n, r) {
		let i = Te(e);
		return i === 1 ? this._unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
	}
	createCache(e, t) {
		be(t, this.bits), we.set(e, t), Ce.delete(e);
	}
	hasCache(e) {
		return Te(e) !== 1;
	}
};
function Oe(e, t, n, r) {
	let i = t, a = e.ZERO, o = e.ZERO;
	for (; n > V || r > V;) n & H && (a = a.add(i)), r & H && (o = o.add(i)), i = i.double(), n >>= H, r >>= H;
	return {
		p1: a,
		p2: o
	};
}
function ke(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return ue(t), t;
	}
	return B(e, { isLE: n });
}
function Ae(e, t, n = {}, r) {
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(typeof n == "bigint" && n > V)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = ke(t.p, n.Fp, r), a = ke(t.n, n.Fn, r), o = [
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
function je(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
var Me = (e, t) => (e + (e >= 0 ? t : -t) / Ie) / t;
function Ne(e, t, n) {
	let [[r, i], [a, o]] = t, s = Me(o * e, n), c = Me(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < G, f = u < G;
	d && (l = -l), f && (u = -u);
	let p = E(Math.ceil(T(n) / 2)) + K;
	if (l < G || l >= p || u < G || u >= p) throw Error("splitScalar (endomorphism): failed, k=" + e);
	return {
		k1neg: d,
		k1: l,
		k2neg: f,
		k2: u
	};
}
function Pe(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function Fe(e, t) {
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return f(n.lowS, "lowS"), f(n.prehash, "prehash"), n.format !== void 0 && Pe(n.format), n;
}
var W = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = W;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = m(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? m(i.length / 2 | 128) : "";
			return m(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = W, r = 0;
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
			let { Err: t } = W;
			if (e < G) throw new t("integer: negative integers are not allowed");
			let n = m(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = W;
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return g(e);
		}
	},
	toSig(t) {
		let { Err: n, _int: r, _tlv: i } = W, a = e(t, void 0, "signature"), { v: o, l: s } = i.decode(48, a);
		if (s.length) throw new n("invalid signature: left bytes after parsing");
		let { v: c, l } = i.decode(2, o), { v: u, l: d } = i.decode(2, l);
		if (d.length) throw new n("invalid signature: left bytes after parsing");
		return {
			r: r.decode(c),
			s: r.decode(u)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = W, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, G = BigInt(0), K = BigInt(1), Ie = BigInt(2), q = BigInt(3), Le = BigInt(4);
function Re(r, i = {}) {
	let a = Ae("weierstrass", r, i), { Fp: o, Fn: c } = a, l = a.CURVE, { h: u, n: d } = l;
	te(i, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object"
	});
	let { endo: p } = i;
	if (p && (!o.is0(l.a) || typeof p.beta != "bigint" || !Array.isArray(p.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let m = Be(o, c);
	function h() {
		if (!o.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	function g(e, t, r) {
		let { x: i, y: a } = t.toAffine(), s = o.toBytes(i);
		if (f(r, "isCompressed"), r) {
			h();
			let e = !o.isOdd(a);
			return n(ze(e), s);
		}
		return n(Uint8Array.of(4), s, o.toBytes(a));
	}
	function _(t) {
		e(t, void 0, "Point");
		let { publicKey: n, publicKeyUncompressed: r } = m, i = t.length, a = t[0], s = t.subarray(1);
		if (i === n && (a === 2 || a === 3)) {
			let e = o.fromBytes(s);
			if (!o.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = b(e), n;
			try {
				n = o.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			h();
			let r = o.isOdd(n);
			return (a & 1) == 1 !== r && (n = o.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === r && a === 4) {
			let e = o.BYTES, t = o.fromBytes(s.subarray(0, e)), n = o.fromBytes(s.subarray(e, e * 2));
			if (!x(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${n} or uncompressed=${r}`);
	}
	let v = i.toBytes || g, y = i.fromBytes || _;
	function b(e) {
		let t = o.sqr(e), n = o.mul(t, e);
		return o.add(o.add(n, o.mul(e, l.a)), l.b);
	}
	function x(e, t) {
		let n = o.sqr(t), r = b(e);
		return o.eql(n, r);
	}
	if (!x(l.Gx, l.Gy)) throw Error("bad curve params: generator point");
	let S = o.mul(o.pow(l.a, q), Le), C = o.mul(o.sqr(l.b), BigInt(27));
	if (o.is0(o.add(S, C))) throw Error("bad curve params: a or b");
	function w(e, t, n = !1) {
		if (!o.isValid(t) || n && o.is0(t)) throw Error(`bad point coordinate ${e}`);
		return t;
	}
	function T(e) {
		if (!(e instanceof A)) throw Error("Weierstrass Point expected");
	}
	function E(e) {
		if (!p || !p.basises) throw Error("no endo");
		return Ne(e, p.basises, c.ORDER);
	}
	let ee = D((e, t) => {
		let { X: n, Y: r, Z: i } = e;
		if (o.eql(i, o.ONE)) return {
			x: n,
			y: r
		};
		let a = e.is0();
		t ??= a ? o.ONE : o.inv(i);
		let s = o.mul(n, t), c = o.mul(r, t), l = o.mul(i, t);
		if (a) return {
			x: o.ZERO,
			y: o.ZERO
		};
		if (!o.eql(l, o.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), O = D((e) => {
		if (e.is0()) {
			if (i.allowInfinityPoint && !o.is0(e.Y)) return;
			throw Error("bad point: ZERO");
		}
		let { x: t, y: n } = e.toAffine();
		if (!o.isValid(t) || !o.isValid(n)) throw Error("bad point: x or y not field elements");
		if (!x(t, n)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	function k(e, t, n, r, i) {
		return n = new A(o.mul(n.X, e), n.Y, n.Z), t = U(r, t), n = U(i, n), t.add(n);
	}
	class A {
		static BASE = new A(l.Gx, l.Gy, o.ONE);
		static ZERO = new A(o.ZERO, o.ONE, o.ZERO);
		static Fp = o;
		static Fn = c;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = w("x", e), this.Y = w("y", t, !0), this.Z = w("z", n), Object.freeze(this);
		}
		static CURVE() {
			return l;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !o.isValid(t) || !o.isValid(n)) throw Error("invalid affine point");
			if (e instanceof A) throw Error("projective point not allowed");
			return o.is0(t) && o.is0(n) ? A.ZERO : new A(t, n, o.ONE);
		}
		static fromBytes(t) {
			let n = A.fromAffine(y(e(t, void 0, "point")));
			return n.assertValidity(), n;
		}
		static fromHex(e) {
			return A.fromBytes(s(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return M.createCache(this, e), t || this.multiply(q), this;
		}
		assertValidity() {
			O(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!o.isOdd) throw Error("Field doesn't support isOdd");
			return !o.isOdd(e);
		}
		equals(e) {
			T(e);
			let { X: t, Y: n, Z: r } = this, { X: i, Y: a, Z: s } = e, c = o.eql(o.mul(t, s), o.mul(i, r)), l = o.eql(o.mul(n, s), o.mul(a, r));
			return c && l;
		}
		negate() {
			return new A(this.X, o.neg(this.Y), this.Z);
		}
		double() {
			let { a: e, b: t } = l, n = o.mul(t, q), { X: r, Y: i, Z: a } = this, s = o.ZERO, c = o.ZERO, u = o.ZERO, d = o.mul(r, r), f = o.mul(i, i), p = o.mul(a, a), m = o.mul(r, i);
			return m = o.add(m, m), u = o.mul(r, a), u = o.add(u, u), s = o.mul(e, u), c = o.mul(n, p), c = o.add(s, c), s = o.sub(f, c), c = o.add(f, c), c = o.mul(s, c), s = o.mul(m, s), u = o.mul(n, u), p = o.mul(e, p), m = o.sub(d, p), m = o.mul(e, m), m = o.add(m, u), u = o.add(d, d), d = o.add(u, d), d = o.add(d, p), d = o.mul(d, m), c = o.add(c, d), p = o.mul(i, a), p = o.add(p, p), d = o.mul(p, m), s = o.sub(s, d), u = o.mul(p, f), u = o.add(u, u), u = o.add(u, u), new A(s, c, u);
		}
		add(e) {
			T(e);
			let { X: t, Y: n, Z: r } = this, { X: i, Y: a, Z: s } = e, c = o.ZERO, u = o.ZERO, d = o.ZERO, f = l.a, p = o.mul(l.b, q), m = o.mul(t, i), h = o.mul(n, a), g = o.mul(r, s), _ = o.add(t, n), v = o.add(i, a);
			_ = o.mul(_, v), v = o.add(m, h), _ = o.sub(_, v), v = o.add(t, r);
			let y = o.add(i, s);
			return v = o.mul(v, y), y = o.add(m, g), v = o.sub(v, y), y = o.add(n, r), c = o.add(a, s), y = o.mul(y, c), c = o.add(h, g), y = o.sub(y, c), d = o.mul(f, v), c = o.mul(p, g), d = o.add(c, d), c = o.sub(h, d), d = o.add(h, d), u = o.mul(c, d), h = o.add(m, m), h = o.add(h, m), g = o.mul(f, g), v = o.mul(p, v), h = o.add(h, g), g = o.sub(m, g), g = o.mul(f, g), v = o.add(v, g), m = o.mul(h, v), u = o.add(u, m), m = o.mul(y, v), c = o.mul(_, c), c = o.sub(c, m), m = o.mul(_, h), d = o.mul(y, d), d = o.add(d, m), new A(c, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(A.ZERO);
		}
		multiply(e) {
			let { endo: t } = i;
			if (!c.isValidNot0(e)) throw Error("invalid scalar: out of range");
			let n, r, a = (e) => M.cached(this, e, (e) => ye(A, e));
			if (t) {
				let { k1neg: i, k1: o, k2neg: s, k2: c } = E(e), { p: l, f: u } = a(o), { p: d, f } = a(c);
				r = u.add(f), n = k(t.beta, l, d, i, s);
			} else {
				let { p: t, f: i } = a(e);
				n = t, r = i;
			}
			return ye(A, [n, r])[0];
		}
		multiplyUnsafe(e) {
			let { endo: t } = i, n = this;
			if (!c.isValid(e)) throw Error("invalid scalar: out of range");
			if (e === G || n.is0()) return A.ZERO;
			if (e === K) return n;
			if (M.hasCache(this)) return this.multiply(e);
			if (t) {
				let { k1neg: r, k1: i, k2neg: a, k2: o } = E(e), { p1: s, p2: c } = Oe(A, n, i, o);
				return k(t.beta, s, c, r, a);
			}
			return M.unsafe(n, e);
		}
		toAffine(e) {
			return ee(this, e);
		}
		isTorsionFree() {
			let { isTorsionFree: e } = i;
			return u === K ? !0 : e ? e(A, this) : M.unsafe(this, d).is0();
		}
		clearCofactor() {
			let { clearCofactor: e } = i;
			return u === K ? this : e ? e(A, this) : this.multiplyUnsafe(u);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(u).is0();
		}
		toBytes(e = !0) {
			return f(e, "isCompressed"), this.assertValidity(), v(A, this, e);
		}
		toHex(e = !0) {
			return t(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let j = c.BITS, M = new De(A, i.endo ? Math.ceil(j / 2) : j);
	return A.BASE.precompute(8), A;
}
function ze(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function Be(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function Ve(t, n = {}) {
	let { Fn: i } = t, o = n.randomBytes || r, s = Object.assign(Be(t.Fp, i), { seed: _e(i.ORDER) });
	function c(e) {
		try {
			let t = i.fromBytes(e);
			return i.isValidNot0(t);
		} catch {
			return !1;
		}
	}
	function l(e, n) {
		let { publicKey: r, publicKeyUncompressed: i } = s;
		try {
			let a = e.length;
			return n === !0 && a !== r || n === !1 && a !== i ? !1 : !!t.fromBytes(e);
		} catch {
			return !1;
		}
	}
	function u(t = o(s.seed)) {
		return ve(e(t, s.seed, "seed"), i.ORDER);
	}
	function d(e, n = !0) {
		return t.BASE.multiply(i.fromBytes(e)).toBytes(n);
	}
	function f(t) {
		let { secretKey: n, publicKey: r, publicKeyUncompressed: o } = s;
		if (!a(t) || "_lengths" in i && i._lengths || n === r) return;
		let c = e(t, void 0, "key").length;
		return c === r || c === o;
	}
	function p(e, n, r = !0) {
		if (f(e) === !0) throw Error("first arg must be private key");
		if (f(n) === !1) throw Error("second arg must be public key");
		let a = i.fromBytes(e);
		return t.fromBytes(n).multiply(a).toBytes(r);
	}
	let m = {
		isValidSecretKey: c,
		isValidPublicKey: l,
		randomSecretKey: u
	}, h = je(u, d);
	return Object.freeze({
		getPublicKey: d,
		getSharedSecret: p,
		keygen: h,
		Point: t,
		utils: m,
		lengths: s
	});
}
function He(i, l, u = {}) {
	o(l), te(u, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	}), u = Object.assign({}, u);
	let d = u.randomBytes || r, f = u.hmac || ((e, t) => c(l, e, t)), { Fp: p, Fn: m } = i, { ORDER: h, BITS: _ } = m, { keygen: v, getPublicKey: y, getSharedSecret: b, utils: x, lengths: S } = Ve(i, u), C = {
		prehash: !0,
		lowS: typeof u.lowS != "boolean" || u.lowS,
		format: "compact",
		extraEntropy: !1
	}, T = h * Ie < p.ORDER;
	function D(e) {
		return e > h >> K;
	}
	function O(e, t) {
		if (!m.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function k() {
		if (T) throw Error("\"recovered\" sig type is not supported for cofactor >2 curves");
	}
	function A(t, n) {
		Pe(n);
		let r = S.signature, i = n === "compact" ? r : n === "recovered" ? r + 1 : void 0;
		return e(t, i);
	}
	class j {
		r;
		s;
		recovery;
		constructor(e, t, n) {
			if (this.r = O("r", e), this.s = O("s", t), n != null) {
				if (k(), ![
					0,
					1,
					2,
					3
				].includes(n)) throw Error("invalid recovery id");
				this.recovery = n;
			}
			Object.freeze(this);
		}
		static fromBytes(t, n = C.format) {
			A(t, n);
			let r;
			if (n === "der") {
				let { r: n, s: r } = W.toSig(e(t));
				return new j(n, r);
			}
			n === "recovered" && (r = t[0], n = "compact", t = t.subarray(1));
			let i = S.signature / 2, a = t.subarray(0, i), o = t.subarray(i, i * 2);
			return new j(m.fromBytes(a), m.fromBytes(o), r);
		}
		static fromHex(e, t) {
			return this.fromBytes(s(e), t);
		}
		assertRecovery() {
			let { recovery: e } = this;
			if (e == null) throw Error("invalid recovery id: must be present");
			return e;
		}
		addRecoveryBit(e) {
			return new j(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let { r, s: a } = this, o = this.assertRecovery(), s = o === 2 || o === 3 ? r + h : r;
			if (!p.isValid(s)) throw Error("invalid recovery id: sig.r+curve.n != R.x");
			let c = p.toBytes(s), l = i.fromBytes(n(ze(!(o & 1)), c)), u = m.inv(s), d = N(e(t, void 0, "msgHash")), f = m.create(-d * u), g = m.create(a * u), _ = i.BASE.multiplyUnsafe(f).add(l.multiplyUnsafe(g));
			if (_.is0()) throw Error("invalid recovery: point at infinify");
			return _.assertValidity(), _;
		}
		hasHighS() {
			return D(this.s);
		}
		toBytes(e = C.format) {
			if (Pe(e), e === "der") return s(W.hexFromSig(this));
			let { r: t, s: r } = this, i = m.toBytes(t), a = m.toBytes(r);
			return e === "recovered" ? (k(), n(Uint8Array.of(this.assertRecovery()), i, a)) : n(i, a);
		}
		toHex(e) {
			return t(this.toBytes(e));
		}
	}
	let M = u.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = g(e), n = e.length * 8 - _;
		return n > 0 ? t >> BigInt(n) : t;
	}, N = u.bits2int_modN || function(e) {
		return m.create(M(e));
	}, ne = E(_);
	function P(e) {
		return w("num < 2^" + _, e, G, ne), m.toBytes(e);
	}
	function F(t, n) {
		return e(t, void 0, "message"), n ? e(l(t), void 0, "prehashed message") : t;
	}
	function re(t, r, a) {
		let { lowS: o, prehash: s, extraEntropy: c } = Fe(a, C);
		t = F(t, s);
		let l = N(t), u = m.fromBytes(r);
		if (!m.isValidNot0(u)) throw Error("invalid private key");
		let f = [P(u), P(l)];
		if (c != null && c !== !1) {
			let t = c === !0 ? d(S.secretKey) : c;
			f.push(e(t, void 0, "extraEntropy"));
		}
		let p = n(...f), h = l;
		function g(e) {
			let t = M(e);
			if (!m.isValidNot0(t)) return;
			let n = m.inv(t), r = i.BASE.multiply(t).toAffine(), a = m.create(r.x);
			if (a === G) return;
			let s = m.create(n * m.create(h + a * u));
			if (s === G) return;
			let c = (r.x === a ? 0 : 2) | Number(r.y & K), l = s;
			return o && D(s) && (l = m.neg(s), c ^= 1), new j(a, l, T ? void 0 : c);
		}
		return {
			seed: p,
			k2sig: g
		};
	}
	function I(e, t, n = {}) {
		let { seed: r, k2sig: i } = re(e, t, n);
		return ee(l.outputLen, m.BYTES, f)(r, i).toBytes(n.format);
	}
	function L(t, n, r, o = {}) {
		let { lowS: s, prehash: c, format: l } = Fe(o, C);
		if (r = e(r, void 0, "publicKey"), n = F(n, c), !a(t)) {
			let e = t instanceof j ? ", use sig.toBytes()" : "";
			throw Error("verify expects Uint8Array signature" + e);
		}
		A(t, l);
		try {
			let e = j.fromBytes(t, l), a = i.fromBytes(r);
			if (s && e.hasHighS()) return !1;
			let { r: o, s: c } = e, u = N(n), d = m.inv(c), f = m.create(u * d), p = m.create(o * d), h = i.BASE.multiplyUnsafe(f).add(a.multiplyUnsafe(p));
			return !h.is0() && m.create(h.x) === o;
		} catch {
			return !1;
		}
	}
	function R(e, t, n = {}) {
		let { prehash: r } = Fe(n, C);
		return t = F(t, r), j.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
	}
	return Object.freeze({
		keygen: v,
		getPublicKey: y,
		getSharedSecret: b,
		utils: x,
		lengths: S,
		Point: i,
		sign: I,
		verify: L,
		recoverPublicKey: R,
		Signature: j,
		hash: l
	});
}
var J = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Ue = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, We = /* @__PURE__ */ BigInt(0), Ge = /* @__PURE__ */ BigInt(2);
function Ke(e) {
	let t = J.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = L(L(L(u, n, t) * u % t, n, t) * u % t, Ge, t) * l % t, f = L(d, i, t) * d % t, p = L(f, a, t) * f % t, m = L(p, s, t) * p % t, h = L(L(L(L(L(L(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, Ge, t);
	if (!Y.eql(Y.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var Y = B(J.p, { sqrt: Ke }), X = /* @__PURE__ */ Re(J, {
	Fp: Y,
	endo: Ue
}), qe = /* @__PURE__ */ He(X, i), Je = {};
function Z(e, ...t) {
	let r = Je[e];
	if (r === void 0) {
		let t = i(x(e));
		r = n(t, t), Je[e] = r;
	}
	return i(n(r, ...t));
}
var Q = (e) => e.toBytes(!0).slice(1), Ye = (e) => e % Ge === We;
function Xe(e) {
	let { Fn: t, BASE: n } = X, r = t.fromBytes(e), i = n.multiply(r);
	return {
		scalar: Ye(i.y) ? r : t.neg(r),
		bytes: Q(i)
	};
}
function Ze(e) {
	let t = Y;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.create(e * e), r = t.create(n * e + BigInt(7)), i = t.sqrt(r);
	Ye(i) || (i = t.neg(i));
	let a = X.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var $ = g;
function Qe(...e) {
	return X.Fn.create($(Z("BIP0340/challenge", ...e)));
}
function $e(e) {
	return Xe(e).bytes;
}
function et(t, n, i = r(32)) {
	let { Fn: a } = X, o = e(t, void 0, "message"), { bytes: s, scalar: c } = Xe(n), l = e(i, 32, "auxRand"), { bytes: u, scalar: d } = Xe(Z("BIP0340/nonce", a.toBytes(c ^ $(Z("BIP0340/aux", l))), s, o)), f = Qe(u, s, o), p = /* @__PURE__ */ new Uint8Array(64);
	if (p.set(u, 0), p.set(a.toBytes(a.create(d + f * c)), 32), !tt(p, o, s)) throw Error("sign: Invalid signature produced");
	return p;
}
function tt(t, n, r) {
	let { Fp: i, Fn: a, BASE: o } = X, s = e(t, 64, "signature"), c = e(n, void 0, "message"), l = e(r, 32, "publicKey");
	try {
		let e = Ze($(l)), t = $(s.subarray(0, 32));
		if (!i.isValidNot0(t)) return !1;
		let n = $(s.subarray(32, 64));
		if (!a.isValidNot0(n)) return !1;
		let r = Qe(a.toBytes(t), Q(e), c), u = o.multiplyUnsafe(n).add(e.multiplyUnsafe(a.neg(r))), { x: d, y: f } = u.toAffine();
		return !(u.is0() || !Ye(f) || d !== t);
	} catch {
		return !1;
	}
}
var nt = /* @__PURE__ */ (() => {
	let e = (e = r(48)) => ve(e, J.n);
	return {
		keygen: je(e, $e),
		getPublicKey: $e,
		sign: et,
		verify: tt,
		Point: X,
		utils: {
			randomSecretKey: e,
			taggedHash: Z,
			lift_x: Ze,
			pointToBytes: Q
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
export { qe as n, nt as t };

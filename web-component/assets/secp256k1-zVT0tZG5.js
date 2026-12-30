import { a, c as oi, d as li, g as la, i, m as e, o, p as s, r as c, s as l } from "./base-aFzFJ9XX.js";
function u(e, t, n = () => {}) {
	if (!Array.isArray(e)) throw TypeError(`"${t}" expected array, got type=${typeof e}`);
	for (let r = 0; r < e.length; r++) n(e[r], `${t}[${r}]`);
	return e;
}
var d = (e, t, n) => a(e, t, n), f = l;
function p(e, t = "") {
	if (typeof e != "string") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected string, got type=" + typeof e);
	}
	return e;
}
function m(e, t = "object") {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
	return e;
}
function h(e, t) {
	if (typeof e != "function") throw TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);
	return e;
}
var g = oi, _ = (...e) => li(...e), ee = (e) => s(e), v = e, te = (e) => la(e), y = /* @__PURE__ */ BigInt(0), b = /* @__PURE__ */ BigInt(1), ne = (e) => e ? `"${e}" ` : "";
function x(e, t = "") {
	if (typeof e != "boolean") throw TypeError(ne(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function S(e) {
	if (typeof e == "bigint") {
		if (!j(e)) throw RangeError("positive bigint expected, got " + e);
	} else f(e);
	return e;
}
function C(e, t = "") {
	if (typeof e != "number") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected number, got type=" + typeof e);
	}
	if (!Number.isSafeInteger(e)) {
		let n = t && `"${t}" `;
		throw RangeError(n + "expected safe integer, got " + e);
	}
}
function w(e) {
	let t = S(e).toString(16);
	return t.length & 1 ? "0" + t : t;
}
function T(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	return e === "" ? y : BigInt("0x" + e);
}
function E(e) {
	return T(oi(e));
}
function D(e) {
	return T(oi(A(a(e)).reverse()));
}
function O(e, t) {
	if (l(t), t === 0) throw Error("zero output length is invalid");
	e = S(e);
	let n = t * 2, r = e.toString(16);
	if (r.length > n) throw RangeError("number is too large");
	return s(r.padStart(n, "0"));
}
function k(e, t) {
	return O(e, t).reverse();
}
function A(e) {
	return Uint8Array.from(d(e));
}
function j(e) {
	return typeof e == "bigint" && y <= e;
}
function M(e, t, n) {
	return j(e) && j(t) && j(n) && t <= e && e < n;
}
function re(e, t, n, r) {
	if (!M(t, n, r)) throw RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function N(e) {
	if (e < y) throw Error("expected non-negative bigint, got " + e);
	return e === y ? 0 : e.toString(2).length;
}
var ie = (e) => (C(e, "n"), (b << BigInt(e)) - b);
function P(e, t = {}, n = {}, r = "object") {
	m(e, r), m(t, "fields"), m(n, "optFields");
	let i = (t, n) => Object.entries(t).forEach(([t, i]) => function(t, n, i) {
		let a = r === "object" ? `param "${String(t)}"` : `"${r}.${String(t)}"`, o = e[t];
		if (!Object.hasOwn(e, t) && (i ? o !== void 0 : n !== "function")) throw TypeError(`${a} is invalid: expected own property`);
		if (i && o === void 0) return;
		let s = typeof o;
		if (s !== n || o === null) throw TypeError(`${a} is invalid: expected ${n}, got ${s}`);
	}(t, i, n));
	i(t, !1), i(n, !0);
}
var F = /* @__PURE__ */ BigInt(0), I = /* @__PURE__ */ BigInt(1), L = /* @__PURE__ */ BigInt(2), R = /* @__PURE__ */ BigInt(3), z = /* @__PURE__ */ BigInt(4), B = /* @__PURE__ */ BigInt(5), ae = /* @__PURE__ */ BigInt(7), oe = /* @__PURE__ */ BigInt(8), se = /* @__PURE__ */ BigInt(9), ce = /* @__PURE__ */ BigInt(15), le = /* @__PURE__ */ BigInt(16), ue = /* @__PURE__ */ BigInt("0x10000000000000000");
function V(e, t) {
	if (t <= F) throw Error("mod: expected positive modulus, got " + t);
	let n = e % t;
	return n >= F ? n : t + n;
}
function de(e, t, n) {
	if (n <= I) throw Error("pow: expected modulus > 1, got " + n);
	if (typeof t != "bigint") throw TypeError("invalid exponent: expected bigint, got " + typeof t);
	if (t < F) throw Error("invalid exponent, negatives unsupported");
	if (t === F) return I;
	if (t === I) return e;
	let r = e % n;
	if (r < F && (r += n), t < ue) {
		let e = I;
		for (; t > F;) t & I && (e = e * r % n), r = r * r % n, t >>= I;
		return e;
	}
	let i = [];
	for (; t > F;) i.push(Number(t & ce)), t >>= z;
	let a = Array(16);
	a[0] = I, a[1] = r;
	for (let e = 2; e < 16; e++) a[e] = a[e - 1] * r % n;
	let o = a[i[i.length - 1]];
	for (let e = i.length - 2; e >= 0; e--) {
		o = o * o % n, o = o * o % n, o = o * o % n, o = o * o % n;
		let t = i[e];
		t !== 0 && (o = o * a[t] % n);
	}
	return o;
}
function H(e, t, n) {
	if (n <= I) throw Error("pow2: expected modulus > 1, got " + n);
	if (t < F) throw Error("pow2: expected non-negative exponent, got " + t);
	let r = e;
	for (; t-- > F;) r *= r, r %= n;
	return r;
}
function et(e, t) {
	if (e === F) throw Error("invert: expected non-zero number");
	if (t <= I) throw Error("invert: expected modulus > 1, got " + t);
	let n = V(e, t), r = t, i = F, a = I;
	for (; n !== F;) {
		let e = r / n, t = r - n * e, o = i - a * e;
		r = n, n = t, i = a, a = o;
	}
	if (r !== I) throw Error("invert: does not exist");
	return V(i, t);
}
function tt(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function nt(e, t) {
	if ((e & I) === F) throw Error(t + ": expected odd modulus, got " + e);
}
function rt(e, t) {
	let n = (e.ORDER + I) / z, r = e.pow(t, n);
	return tt(e, r, t), r;
}
function it(e, t) {
	let n = (e.ORDER - B) / oe, r = e.mul(t, L), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, L), i), s = e.mul(a, e.sub(o, e.ONE));
	return tt(e, s, t), s;
}
function at(e) {
	if (e < R) throw Error("sqrt is not defined for small field");
	nt(e, "tonelliShanks");
	let t = e - I, n = 0;
	for (; t % L === F;) t /= L, n++;
	let r = L, i = W(e);
	for (; ct(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return rt;
	let a = i.pow(r, t), o = (t + I) / L;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (ct(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) throw Error("Cannot find square root: probably non-prime P");
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = I << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
var ot = [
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
function U(e) {
	if (m(e, "field"), typeof e.ORDER != "bigint") throw TypeError("param \"ORDER\" is invalid: expected bigint, got " + typeof e.ORDER);
	C(e.BYTES, "BYTES"), C(e.BITS, "BITS");
	for (let t of ot) h(e[t], "field." + t);
	if (e.BYTES < 1 || e.BITS < 1) throw Error("invalid field: expected BYTES/BITS > 0");
	if (e.ORDER <= I) throw Error("invalid field: expected ORDER > 1, got " + e.ORDER);
	return e;
}
function st(e, t, n = !1) {
	U(e), u(t, "nums"), x(n, "passZero");
	let r = e, i = Array(t.length).fill(n ? r.ZERO : void 0), a = t.reduce((e, t, n) => r.is0(t) ? e : (i[n] = e, r.mul(e, t)), r.ONE), o = r.inv(a);
	return t.reduceRight((e, t, n) => r.is0(t) ? e : (i[n] = r.mul(e, i[n]), r.mul(e, t)), o), i;
}
function ct(e, t) {
	U(e), nt(e.ORDER, "FpLegendre");
	let n = (e.ORDER - I) / L, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
var lt = /* @__PURE__ */ new WeakMap(), ut = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = F;
	ONE = I;
	_lengths;
	_mod;
	constructor(e, t = {}) {
		if (e <= I) throw Error("invalid field: expected ORDER > 1, got " + e);
		let n;
		this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && Object.defineProperty(this, "sqrt", {
			value: t.sqrt,
			enumerable: !0
		}), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = Object.freeze(t.allowedLengths.slice())), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
		let { nBitLength: r, nByteLength: i } = function(e, t) {
			if (t !== void 0 && f(t), e <= F) throw Error("invalid n length: expected positive n, got " + e);
			if (t !== void 0 && t < 1) throw Error("invalid n length: expected positive bit length, got " + t);
			let n = N(e);
			if (t !== void 0 && t < n) throw Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${n})`);
			let r = t === void 0 ? n : t;
			return {
				nBitLength: r,
				nByteLength: Math.ceil(r / 8)
			};
		}(e, n);
		if (i > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
		this.ORDER = e, this.BITS = r, this.BYTES = i, Object.freeze(this);
	}
	create(e) {
		return V(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw TypeError("invalid field element: expected bigint, got " + typeof e);
		return F <= e && e < this.ORDER;
	}
	is0(e) {
		return e === F;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & I) === I;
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
		return de(e, t, this.ORDER);
	}
	div(e, t) {
		return V(e * et(t, this.ORDER), this.ORDER);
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
		return et(e, this.ORDER);
	}
	sqrt(e) {
		var t;
		let n = lt.get(this);
		return n || lt.set(this, n = (t = this.ORDER, nt(t, "Fp.sqrt"), t % z === R ? rt : t % oe === B ? it : t % le === se ? function(e) {
			let t = W(e), n = at(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + ae) / le;
			return ((e, t) => {
				let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
				n = e.cmov(n, s, u), s = e.cmov(l, c, d);
				let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
				return tt(e, p, t), p;
			});
		}(t) : at(t))), n(this, e);
	}
	toBytes(e) {
		return this.isLE ? k(e, this.BYTES) : O(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		d(e);
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (e.length < 1 || !n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? D(e) : E(e);
		if (o && (s = V(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return st(this, e, !0);
	}
	cmov(e, t, n) {
		return x(n, "condition"), n ? t : e;
	}
};
function W(e, t = {}) {
	return Object.freeze(ut.prototype), new ut(e, t);
}
function dt(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	if (e <= I) throw Error("field order must be greater than 1");
	let t = N(e - I);
	return Math.ceil(t / 8);
}
function en(e) {
	let t = dt(e);
	return t + Math.ceil(t / 2);
}
function tn(e, t, n = !1) {
	d(e);
	let r = e.length, i = dt(t), a = Math.max(en(t), 16);
	if (r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = V(n ? D(e) : E(e), t - I) + I;
	return n ? k(o, i) : O(o, i);
}
var nn = /* @__PURE__ */ BigInt(0), G = /* @__PURE__ */ BigInt(1), rn = /* @__PURE__ */ BigInt(4), an = 16, on = 128, sn = 5, cn = 2 ** 31;
function K(e) {
	if (typeof e != "function") throw TypeError("\"Point\" expected constructor, got type=" + typeof e);
	h(e.fromAffine, "Point.fromAffine"), h(e.fromBytes, "Point.fromBytes"), h(e.fromHex, "Point.fromHex"), m(e.BASE, "Point.BASE"), m(e.ZERO, "Point.ZERO"), U(e.Fp), U(e.Fn);
}
function ln(e, t, n = 1) {
	if (!Number.isSafeInteger(e) || e < n || e > t) throw Error("invalid window size, expected [" + n + ".." + t + "], got W=" + e);
}
function un(e, t) {
	if (e !== void 0) {
		h(e, "randomBytes");
		try {
			let n = e(t);
			if (!v(n) || n.length !== t) return;
		} catch {
			return;
		}
		return e;
	}
}
function dn(e, t) {
	u(e, "points"), e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
var er = /* @__PURE__ */ new WeakMap();
function tr(e) {
	return er.get(e) || 1;
}
var nr = class {
	Point;
	BASE;
	ZERO;
	randomBytes;
	wnafPrecomputes = /* @__PURE__ */ new WeakMap();
	baseCanBeBlinded;
	bits;
	constructor(e, t) {
		K(e), this.randomBytes = un(t, an), this.Point = e, this.BASE = e.BASE, this.ZERO = e.ZERO, this.bits = e.Fn.BITS;
	}
	buildWnafTable(e, t, n) {
		let r = Math.ceil(n / t) + 1, i = 2 ** (t - 1), a = [], o = e;
		for (let e = 0; e < r; e++) {
			let e = o;
			for (let t = 0; t < i; t++) a.push(e), e = e.add(o);
			o = a[a.length - 1].double();
		}
		return {
			W: t,
			bits: n,
			windows: r,
			comp: a
		};
	}
	wnafCachedCT(e, t) {
		let { W: n, windows: r, comp: i } = e, a = 2 ** (n - 1), o = function(e, t, n) {
			let r = 2 ** t, i = r / 2, a = BigInt(r - 1), o = BigInt(t), s = [];
			for (let t = 0; t < n; t++) {
				let t = Number(e & a);
				e >>= o, t > i && (t -= r, e += G), s.push(t);
			}
			if (e !== nn) throw Error("invalid wnaf");
			return s;
		}(t, n, r), s = this.ZERO, c = this.BASE;
		for (let e = 0; e < r; e++) {
			let t = o[e], n = e * a, r = Math.abs(t) - 1, l = i[n];
			for (let e = 1; e < a; e++) l = e === r ? i[n + e] : l;
			let u = l.negate();
			t === 0 ? c = c.add(i[n]) : s = s.add(t < 0 ? u : l);
		}
		return {
			p: s,
			f: c
		};
	}
	getWnafPrecomputes(e, t, n, r) {
		let i = this.wnafPrecomputes.get(t), a = i?.find((t) => t.W === e && t.bits === n);
		return a || (a = this.buildWnafTable(t, e, n), typeof r == "function" && (a = {
			...a,
			comp: r(a.comp)
		}), i || (i = [], this.wnafPrecomputes.set(t, i)), i.push(a)), a;
	}
	assertPoint(e) {
		if (!(e instanceof this.Point)) throw TypeError("\"point\" expected Point instance, got type=" + typeof e);
	}
	validateMulInput(e, t) {
		if (this.assertPoint(e), !M(t, G, this.Point.Fn.ORDER)) throw Error("invalid scalar");
	}
	runCT(e, t, n, r) {
		let i = tr(e);
		return i === 1 ? this.fixedWindowCT(e, t, n) : this.wnafCachedCT(this.getWnafPrecomputes(i, e, n, r), t);
	}
	mulCT(e, t, n) {
		return this.validateMulInput(e, t), this.runCT(e, t, this.bits, n);
	}
	mulCTBlinded(e, t, n) {
		if (this.validateMulInput(e, t), this.randomBytes === void 0) throw Error("randomBytes is required for scalar blinding");
		let r = this.Point.Fn.BITS + on, i = this.randomBytes(an);
		if (!v(i) || i.length !== an) throw Error("randomBytes returned invalid byte array");
		i[0] = i[0] & 63 | 128;
		let a = t + E(i) * this.Point.Fn.ORDER;
		return this.runCT(e, a, r, n);
	}
	fixedWindowCT(e, t, n) {
		let r = sn, i = ie(r), a = Array(32);
		a[0] = this.ZERO;
		for (let t = 1; t < 32; t++) a[t] = a[t - 1].add(e);
		let o = Math.ceil(n / r), s = this.ZERO;
		for (let e = o - 1; e >= 0; e--) {
			if (e !== o - 1) for (let e = 0; e < r; e++) s = s.double();
			let n = Number(t >> BigInt(e * r) & i), c = a[0];
			for (let e = 1; e < 32; e++) c = e === n ? a[e] : c;
			s = s.add(c);
		}
		return {
			p: s,
			f: s
		};
	}
	shouldBlind(e, t) {
		return this.randomBytes === void 0 ? !1 : t === G || e === this.BASE && (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
	}
	mulSecret(e, t, n, r) {
		return this.shouldBlind(e, n) ? this.mulCTBlinded(e, t, r) : this.mulCT(e, t, r);
	}
	mulUnsafe(e, t, n) {
		if (this.assertPoint(e), !j(t)) throw Error("invalid scalar");
		let r = tr(e);
		if (r === 1 || t >= this.Point.Fn.ORDER) return rr(this.Point, [e], [t], !0);
		let i = this.getWnafPrecomputes(r, e, this.bits, n);
		return this.wnafCachedCT(i, t).p;
	}
	setWindowSize(e, t) {
		this.assertPoint(e), ln(t, this.bits), function(e, t) {
			let n = e * (4 * t + 128);
			if (n > cn) throw Error("invalid window size: table would need ~" + Math.ceil(n / 2 ** 20) + " MiB, max " + cn / 2 ** 20 + " MiB");
		}((Math.ceil((this.bits + on) / t) + 1) * 2 ** (t - 1), this.Point.Fp.BYTES), er.set(e, t), this.wnafPrecomputes.delete(e);
	}
	hasWindowSize(e) {
		return tr(e) !== 1;
	}
};
function rr(e, t, n, r = !1) {
	if (K(e), dn(t, e), x(r, "allowOversized"), function(e, t, n) {
		if (!Array.isArray(e)) throw Error("array of scalars expected");
		e.forEach((e, r) => {
			if (!(n === void 0 ? t.isValid(e) : j(e) && e < n)) throw Error("invalid scalar at index " + r);
		});
	}(n, e.Fn, r ? e.Fn.ORDER ** rn : void 0), t.length !== n.length) throw Error("arrays of points and scalars must have equal length");
	let i = t.map((e) => function(e, t) {
		let n = e.double(), r = [e];
		for (let e = 1; e < t; e++) r.push(r[e - 1].add(n));
		return r;
	}(e, 4)), a = n.map((e) => function(e, t) {
		let n = BigInt(15), r = [];
		for (; e > nn;) {
			let t = 0;
			e & G && ((t = Number(e & n)) >= 8 && (t -= 16), e -= BigInt(t)), r.push(t), e >>= G;
		}
		return r;
	}(e, 4));
	return function(e, t, n) {
		let r = 0;
		for (let e of n) r = Math.max(r, e.length);
		let i = e;
		for (let e = r - 1; e >= 0; e--) {
			e !== r - 1 && (i = i.double());
			for (let r = 0; r < n.length; r++) {
				let a = n[r][e];
				if (a) {
					let e = t[r][Math.abs(a) - 1 >> 1];
					i = i.add(a < 0 ? e.negate() : e);
				}
			}
		}
		return i;
	}(e.ZERO, i, a);
}
function ir(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return U(t), t;
	}
	return W(e, { isLE: n });
}
function ar(e, t, n = {}, r) {
	if (e !== "weierstrass" && e !== "edwards") throw Error("expected curve type \"weierstrass\" or \"edwards\"");
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	P(n);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(j(n) && n !== nn)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = ir(t.p, n.Fp, r), a = ir(t.n, n.Fn, r), o = [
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
function or(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
var sr = /* @__PURE__ */ BigInt(0), q = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = q;
			if (C(e, "tag"), e < 0 || e > 255) throw new n("tlv.encode: wrong tag");
			if (p(t, "data"), t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = w(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? w(i.length / 2 | 128) : "";
			return w(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = q;
			t = d(t, void 0, "DER data");
			let r = 0;
			if (e < 0 || e > 255) throw new n("tlv.decode: wrong tag");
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
			let { Err: t } = q;
			if (S(e), e < sr) throw new t("integer: negative integers are not allowed");
			let n = w(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = q;
			if (e.length < 1) throw new t("invalid signature integer: empty");
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e.length > 1 && e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return E(e);
		}
	},
	toSig(e, t) {
		let { Err: n, _int: r, _tlv: i } = q;
		if (t !== void 0 && (C(t, "maxScalarBytes"), t < 1)) throw new n("invalid signature: maxScalarBytes must be positive");
		let a = d(e, void 0, "signature"), { v: o, l: s } = i.decode(48, a);
		if (s.length) throw new n("invalid signature: left bytes after parsing");
		let { v: c, l } = i.decode(2, o), { v: u, l: f } = i.decode(2, l);
		if (f.length) throw new n("invalid signature: left bytes after parsing");
		if (t !== void 0 && (c.length > t || u.length > t)) throw new n("invalid signature: integer too large");
		return {
			r: r.decode(c),
			s: r.decode(u)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = q;
		P(e, {
			r: "bigint",
			s: "bigint"
		}, {}, "sig");
		let r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, cr = (Object.freeze(q._tlv), Object.freeze(q._int), Object.freeze(q)), lr = (e, t) => (e + (e >= 0 ? t : -t) / ei) / t;
function ur(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function dr(e, t) {
	P(e);
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return x(n.lowS, "lowS"), x(n.prehash, "prehash"), n.format !== void 0 && ur(n.format), n;
}
var J = /* @__PURE__ */ BigInt(0), Y = /* @__PURE__ */ BigInt(1), ei = /* @__PURE__ */ BigInt(2), ti = /* @__PURE__ */ BigInt(3), ni = /* @__PURE__ */ BigInt(4);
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
	K(e);
	let { Fn: n } = e, r = t.randomBytes === void 0 ? te : t.randomBytes, i = Object.assign(ii(e.Fp, n), { seed: Math.max(en(n.ORDER), 16) });
	function a(e) {
		return e = e === void 0 ? r(i.seed) : e, tn(d(e, i.seed, "seed"), n.ORDER);
	}
	function o(t, r = !0) {
		return e.BASE.multiply(n.fromBytes(t)).toBytes(r);
	}
	function s(e) {
		let { secretKey: t, publicKey: r, publicKeyUncompressed: a } = i, o = n._lengths;
		if (!v(e)) return;
		let s = d(e, void 0, "key").length, c = s === r || s === a, l = s === t || !!o?.includes(s);
		if (!(c && l)) return c;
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
				return n === !0 && i !== r || n === !1 && i !== a ? !1 : !e.fromBytes(t).is0();
			} catch {
				return !1;
			}
		},
		randomSecretKey: a
	}, l = or(a, o);
	return Object.freeze(c), Object.freeze(i), Object.freeze({
		getPublicKey: o,
		getSharedSecret: function(t, r, i = !0) {
			if (s(t) === !0) throw Error("first arg must be private key");
			if (s(r) === !1) throw Error("second arg must be public key");
			let a = n.fromBytes(t), o = e.fromBytes(r);
			if (o.is0()) throw Error("invalid public key: point at infinity");
			return o.multiply(a).toBytes(i);
		},
		keygen: l,
		Point: e,
		utils: c,
		lengths: i
	});
}
var X = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, t = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, si = /* @__PURE__ */ BigInt(0), ci = /* @__PURE__ */ BigInt(2), Z = /* @__PURE__ */ W(X.p, { sqrt: function(e) {
	let t = X.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = H(H(H(u, n, t) * u % t, n, t) * u % t, ci, t) * l % t, f = H(d, i, t) * d % t, p = H(f, a, t) * f % t, m = H(p, s, t) * p % t, h = H(H(H(H(H(H(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, ci, t);
	if (!Z.eql(Z.sqr(h), e)) throw Error("Cannot find square root");
	return h;
} }), Q = /* @__PURE__ */ function(e, t = {}) {
	let n = ar("weierstrass", e, t), r = n.Fp, i = n.Fn, a = n.CURVE, { h: o, n: s } = a;
	P(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		randomBytes: "function"
	});
	let { endo: c, allowInfinityPoint: l, clearCofactor: u, isTorsionFree: f, fromBytes: p, toBytes: m } = t, h = t.randomBytes === void 0 ? te : t.randomBytes;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let v = c ? {
		beta: c.beta,
		basises: c.basises.map((e) => [...e])
	} : void 0, y = ii(r, i);
	function b() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	let ne = m === void 0 ? function(e, t, n) {
		if (t.is0()) {
			if (!l) throw Error("bad point: ZERO");
			return Uint8Array.of(0);
		}
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return x(n, "isCompressed"), n ? (b(), _(ri(!r.isOdd(a)), o)) : _(Uint8Array.of(4), o, r.toBytes(a));
	} : m, S = p === void 0 ? function(e) {
		d(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = y, i = e.length, a = e[0], o = e.subarray(1);
		if (l && i === 1 && a === 0) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = T(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			b();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!E(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	} : p, C = r.mul(a.b, ti), w = r.is0(a.a) ? (e) => r.ZERO : (e) => r.mul(a.a, e);
	function T(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function E(e, t) {
		let n = r.sqr(t), i = T(e);
		return r.eql(n, i);
	}
	if (!E(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let D = r.mul(r.pow(a.a, ti), ni), O = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(D, O))) throw Error("bad curve params: a or b");
	function k(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return typeof t == "object" && t ? r.create(t) : t;
	}
	function A(e) {
		if (!(e instanceof F)) throw Error("Weierstrass Point expected");
	}
	function j(e, t, n, a) {
		if (!i.isValid(a)) throw RangeError("invalid scalar: out of range");
		if (v) {
			let { k1neg: o, k1: s, k2neg: c, k2: l } = function(e) {
				if (!v || !v.basises) throw Error("no endo");
				return function(e, t, n) {
					re("scalar", e, J, n);
					let [[r, i], [a, o]] = t, s = lr(o * e, n), c = lr(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < J, f = u < J;
					d && (l = -l), f && (u = -u);
					let p = ie(Math.ceil(N(n) / 2)) + Y;
					if (l < J || l >= p || u < J || u >= p) throw Error("splitScalar (endomorphism): failed for k");
					return {
						k1neg: d,
						k1: l,
						k2neg: f,
						k2: u
					};
				}(e, v.basises, i.ORDER);
			}(a), u = new F(r.mul(n.X, v.beta), n.Y, n.Z);
			e.push(o ? n.negate() : n, c ? u.negate() : u), t.push(s, l);
		} else e.push(n), t.push(a);
	}
	let M = /* @__PURE__ */ new WeakSet();
	class F {
		static BASE = new F(a.Gx, a.Gy, r.ONE);
		static ZERO = new F(r.ZERO, r.ONE, r.ZERO);
		static Fp = r;
		static Fn = i;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = k("x", e), this.Y = k("y", t, !0), this.Z = k("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof F) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? F.ZERO : new F(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = F.fromAffine(S(d(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return F.fromBytes(ee(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 6, t = !0) {
			return L.setWindowSize(this, e), t || this.multiply(ti), this;
		}
		assertValidity() {
			let e = this;
			if (e.is0()) {
				if (l && r.is0(e.X) && r.eql(e.Y, r.ONE) && r.is0(e.Z)) return;
				throw Error("bad point: ZERO");
			}
			if (M.has(e)) return;
			let { x: t, y: n } = e.toAffine();
			if (!r.isValid(t) || !r.isValid(n)) throw Error("bad point: x or y not field elements");
			if (!E(t, n)) throw Error("bad point: equation left != right");
			if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
			M.add(e);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			A(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new F(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { X: e, Y: t, Z: n } = this, i = r.ZERO, a = r.ZERO, o = r.ZERO, s = r.mul(e, e), c = r.mul(t, t), l = r.mul(n, n), u = r.mul(e, t);
			return u = r.add(u, u), o = r.mul(e, n), o = r.add(o, o), i = w(o), a = r.mul(C, l), a = r.add(i, a), i = r.sub(c, a), a = r.add(c, a), a = r.mul(i, a), i = r.mul(u, i), o = r.mul(C, o), l = w(l), u = r.sub(s, l), u = w(u), u = r.add(u, o), o = r.add(s, s), s = r.add(o, s), s = r.add(s, l), s = r.mul(s, u), a = r.add(a, s), l = r.mul(t, n), l = r.add(l, l), s = r.mul(l, u), i = r.sub(i, s), o = r.mul(l, c), o = r.add(o, o), o = r.add(o, o), new F(i, a, o);
		}
		add(e) {
			A(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(t, a), f = r.mul(n, o), p = r.mul(i, s), m = r.add(t, n), h = r.add(a, o);
			m = r.mul(m, h), h = r.add(d, f), m = r.sub(m, h), h = r.add(t, i);
			let g = r.add(a, s);
			return h = r.mul(h, g), g = r.add(d, p), h = r.sub(h, g), g = r.add(n, i), c = r.add(o, s), g = r.mul(g, c), c = r.add(f, p), g = r.sub(g, c), u = w(h), c = r.mul(C, p), u = r.add(c, u), c = r.sub(f, u), u = r.add(f, u), l = r.mul(c, u), f = r.add(d, d), f = r.add(f, d), p = w(p), h = r.mul(C, h), f = r.add(f, p), p = r.sub(d, p), p = w(p), h = r.add(h, p), d = r.mul(f, h), l = r.add(l, d), d = r.mul(g, h), c = r.mul(m, c), c = r.sub(c, d), d = r.mul(m, f), u = r.mul(g, u), u = r.add(u, d), new F(c, l, u);
		}
		subtract(e) {
			return A(e), this.add(e.negate());
		}
		is0() {
			return this.equals(F.ZERO);
		}
		multiply(e) {
			if (!i.isValidNot0(e)) throw RangeError("invalid scalar: out of range");
			let { p: t, f: n } = L.mulSecret(this, e, o, I);
			return I([t, n])[0];
		}
		multiplyUnsafe(e) {
			let t = this;
			if (!i.isValid(e)) throw RangeError("invalid scalar: out of range");
			if (e === J || t.is0()) return F.ZERO;
			if (e === Y) return t;
			if (L.hasWindowSize(this)) return L.mulUnsafe(t, e, I);
			let n = [], r = [];
			return j(n, r, t, e), rr(F, n, r);
		}
		mulAddUnsafe(e, t, n) {
			A(t);
			let r = [], i = [];
			return j(r, i, this, e), j(r, i, t, n), rr(F, r, i);
		}
		toAffine(e) {
			let t = this, n = e;
			if (n != null && !r.isValid(n)) throw RangeError("\"invertedZ\" expected valid field element");
			let { X: i, Y: a, Z: o } = t;
			if (r.eql(o, r.ONE)) return {
				x: i,
				y: a
			};
			let s = t.is0();
			n ??= s ? r.ONE : r.inv(o);
			let c = r.mul(i, n), l = r.mul(a, n), u = r.mul(o, n);
			if (s) return {
				x: r.ZERO,
				y: r.ZERO
			};
			if (!r.eql(u, r.ONE)) throw Error("invZ was invalid");
			return {
				x: c,
				y: l
			};
		}
		isTorsionFree() {
			return o === Y ? !0 : f ? f(F, this) : L.mulUnsafe(this, s).is0();
		}
		clearCofactor() {
			return o === Y ? this : u ? u(F, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return o === Y ? this.is0() : this.clearCofactor().is0();
		}
		toBytes(e = !0) {
			return x(e, "isCompressed"), this.assertValidity(), ne(F, this, e);
		}
		toHex(e = !0) {
			return g(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let I = (e) => function(e, t) {
		K(e), dn(t, e);
		let n = st(e.Fp, t.map((e) => e.Z));
		return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
	}(F, e), L = new nr(F, h);
	return L.bits >= 6 && F.BASE.precompute(6), Object.freeze(F.prototype), Object.freeze(F), F;
}(X, {
	Fp: Z,
	endo: t
}), n = /* @__PURE__ */ function(e, t, n = {}) {
	K(e);
	let r = t;
	o(r), P(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	let i = Object.assign({}, n), a = i.randomBytes === void 0 ? te : i.randomBytes, s = i.hmac === void 0 ? (e, t) => c(r, e, t) : i.hmac, { Fp: u, Fn: f } = e, { ORDER: p, BITS: m } = f, h = en(p), y = un(a, h), { keygen: b, getPublicKey: ne, getSharedSecret: x, utils: S, lengths: C } = ai(e, i), w = {
		prehash: !0,
		lowS: typeof i.lowS != "boolean" || i.lowS,
		format: "compact",
		extraEntropy: !1
	}, T = p * ei + Y < u.ORDER;
	function D(e) {
		return e > p >> Y;
	}
	function O(e, t) {
		if (!f.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function k(e, t, n) {
		return function() {
			if (!u.isOdd) throw Error("Field doesn't support isOdd");
		}(), (e === n ? 0 : 2) | Number(u.isOdd(t));
	}
	function A() {
		if (T) throw Error("\"recovered\" sig type is not supported for cofactor >2 curves");
	}
	function j(e, t) {
		ur(t);
		let n = C.signature;
		return d(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0);
	}
	class M {
		r;
		s;
		recovery;
		constructor(e, t, n) {
			if (this.r = O("r", e), this.s = O("s", t), n != null) {
				if (A(), ![
					0,
					1,
					2,
					3
				].includes(n)) throw Error("invalid recovery id");
				this.recovery = n;
			}
			Object.freeze(this);
		}
		static fromBytes(e, t = w.format) {
			j(e, t);
			let n;
			if (t === "der") {
				if (e.length > 2 * f.BYTES + 16) throw new cr.Err("invalid signature: DER signature too long");
				let { r: t, s: n } = cr.toSig(d(e), f.BYTES + 1);
				return new M(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = C.signature / 2, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new M(f.fromBytes(i), f.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(ee(e), t);
		}
		assertRecovery() {
			let { recovery: e } = this;
			if (e == null) throw Error("invalid recovery id: must be present");
			return e;
		}
		addRecoveryBit(e) {
			return new M(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let { r: n, s: r } = this, i = this.assertRecovery(), a = i === 2 || i === 3 ? n + p : n;
			if (!u.isValid(a)) throw Error("invalid recovery id: sig.r+curve.n != R.x");
			let o = u.toBytes(a), s = e.fromBytes(_(ri(!(i & 1)), o)), c = f.inv(a), l = R(d(t, void 0, "msgHash")), m = f.create(-l * c), h = f.create(r * c), g = e.BASE.mulAddUnsafe(m, s, h);
			if (g.is0()) throw Error("invalid recovery: point at infinify");
			return g.assertValidity(), g;
		}
		hasHighS() {
			return D(this.s);
		}
		toBytes(e = w.format) {
			if (ur(e), e === "der") return ee(cr.hexFromSig(this));
			let { r: t, s: n } = this, r = f.toBytes(t), i = f.toBytes(n);
			return e === "recovered" ? (A(), _(Uint8Array.of(this.assertRecovery()), r, i)) : _(r, i);
		}
		toHex(e) {
			return g(this.toBytes(e));
		}
	}
	Object.freeze(M.prototype), Object.freeze(M);
	let N = i.bits2int === void 0 ? function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = E(e), n = e.length * 8 - m;
		return n > 0 ? t >> BigInt(n) : t;
	} : i.bits2int, R = i.bits2int_modN === void 0 ? function(e) {
		return f.create(N(e));
	} : i.bits2int_modN, z = ie(m);
	function B(e) {
		return re("num < 2^" + m, e, J, z), f.toBytes(e);
	}
	function ae(e, t) {
		return d(e, void 0, "message"), t ? d(r(e), void 0, "prehashed message") : e;
	}
	return Object.freeze({
		keygen: b,
		getPublicKey: ne,
		getSharedSecret: x,
		utils: S,
		lengths: C,
		Point: e,
		sign: function(t, n, i = {}) {
			let { seed: o, k2sig: c } = function(t, n, r) {
				let { lowS: i, prehash: o, extraEntropy: s } = dr(r, w);
				t = ae(t, o);
				let c = R(t), l = f.fromBytes(n);
				if (!f.isValidNot0(l)) throw Error("invalid private key");
				let u = [B(l), B(c)];
				if (s != null && s !== !1) {
					let e = s === !0 ? a(C.secretKey) : s;
					u.push(d(e, void 0, "extraEntropy"));
				}
				let m = _(...u), g = c;
				return {
					seed: m,
					k2sig: function(t) {
						let n = N(t);
						if (!f.isValidNot0(n)) return;
						let r = e.BASE.multiply(n).toAffine(), a = f.create(r.x), o;
						if (a === J) return;
						if (y !== void 0) {
							let e = E(tn(y(h), p)), t = f.inv(f.mul(e, n)), r = f.mul(e, g), i = f.mul(e, l);
							o = f.create(t * f.create(r + i * a));
						} else {
							let e = function(e, t) {
								if (t <= I) throw Error("invertCt: expected prime modulus > 1, got " + t);
								let n = V(e, t);
								if (n === F) throw Error("invertCt: expected non-zero number");
								let r = de(n, t - L, t);
								if (V(n * r, t) !== I) throw Error("invertCt: does not exist");
								return r;
							}(n, p);
							o = f.create(e * f.create(g + a * l));
						}
						if (o === J) return;
						let s = k(r.x, r.y, a), c = o;
						return i && D(o) && (c = f.neg(o), s ^= 1), new M(a, c, T ? void 0 : s);
					}
				};
			}(t, n, i);
			return function(e, t, n) {
				if (l(e, "hashLen"), l(t, "qByteLen"), typeof n != "function") throw TypeError("hmacFn must be a function");
				let r = (e) => new Uint8Array(e), i = Uint8Array.of(), a = Uint8Array.of(0), o = Uint8Array.of(1), s = r(e), c = r(e), u = 0, d = () => {
					s.fill(1), c.fill(0), u = 0;
				}, f = (...e) => n(c, _(s, ...e)), p = (e = i) => {
					c = f(a, e), s = f(), e.length !== 0 && (c = f(o, e), s = f());
				}, m = () => {
					if (u++ >= 1e3) throw Error("drbg: tried max amount of iterations");
					let e = 0, n = [];
					for (; e < t;) {
						s = f();
						let t = s.slice();
						n.push(t), e += s.length;
					}
					return _(...n);
				};
				return (e, t) => {
					d(), p(e);
					let n;
					for (; (n = t(m())) === void 0;) p();
					return d(), n;
				};
			}(r.outputLen, f.BYTES, s)(o, c).toBytes(i.format);
		},
		verify: function(t, n, r, i = {}) {
			let { lowS: a, prehash: o, format: s } = dr(i, w);
			if (r = d(r, void 0, "publicKey"), n = ae(n, o), !v(t)) {
				let e = t instanceof M ? ", use sig.toBytes()" : "";
				throw Error("verify expects Uint8Array signature" + e);
			}
			j(t, s);
			try {
				let i = M.fromBytes(t, s), o = e.fromBytes(r);
				if (o.is0() || a && i.hasHighS()) return !1;
				let { r: c, s: l } = i, u = R(n), d = f.inv(l), p = f.create(u * d), m = f.create(c * d), h = e.BASE.mulAddUnsafe(p, o, m);
				if (h.is0()) return !1;
				let g = h.toAffine();
				return !(f.create(g.x) !== c || s === "recovered" && i.recovery !== k(g.x, g.y, c));
			} catch {
				return !1;
			}
		},
		recoverPublicKey: function(e, t, n = {}) {
			let { prehash: r } = dr(n, w);
			return t = ae(t, r), M.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
		},
		Signature: M,
		hash: r
	});
}(Q, i), ui = Object.create(null);
function di(e, ...t) {
	let n = ui[e];
	if (n === void 0) {
		let t = i(function(e) {
			if (typeof e != "string") throw TypeError("ascii string expected, got " + typeof e);
			return Uint8Array.from(e, (t, n) => {
				let r = t.charCodeAt(0);
				if (t.length !== 1 || r > 127) throw RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
				return r;
			});
		}(e));
		n = _(t, t), ui[e] = n;
	}
	return i(_(n, ...t));
}
var ea = (e) => e.toBytes(!0).slice(1), ta = ({ x: e }) => Z.toBytes(e), na = (e) => !Z.isOdd(e);
function ra(e) {
	let { Fn: t, BASE: n } = Q, r = t.fromBytes(d(e, 32, "secretKey")), i = n.multiply(r).toAffine();
	return {
		scalar: na(i.y) ? r : t.neg(r),
		bytes: ta(i)
	};
}
function ia(e) {
	let t = Z;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.sqr(e), r = t.add(t.mulN(n, e), BigInt(7)), i = t.sqrt(r);
	na(i) || (i = t.neg(i));
	let a = Q.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var $ = E;
function aa(...e) {
	return Q.Fn.create($(di("BIP0340/challenge", ...e)));
}
function oa(e) {
	return ra(e).bytes;
}
function sa(e, t, n = la(32)) {
	let { Fn: r, BASE: i } = Q, a = A(d(e, void 0, "message")), { bytes: o, scalar: s } = ra(t), c = d(n, 32, "auxRand"), l = di("BIP0340/nonce", r.toBytes(s ^ $(di("BIP0340/aux", c))), o, a), u = r.create($(l));
	if (u === si) throw Error("sign failed: k is zero");
	let f = i.multiply(u).toAffine(), p = na(f.y) ? u : r.neg(u), m = ta(f), h = aa(m, o, a), g = /* @__PURE__ */ new Uint8Array(64);
	if (g.set(m, 0), g.set(r.toBytes(r.create(p + h * s)), 32), !ca(g, a, o)) throw Error("sign: Invalid signature produced");
	return g;
}
function ca(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = Q, o = d(e, 64, "signature"), s = d(t, void 0, "message"), c = d(n, 32, "publicKey");
	try {
		let e = ia($(c)), t = o.subarray(0, 32), n = $(t);
		if (!r.isValidNot0(n)) return !1;
		let l = $(o.subarray(32, 64));
		if (!i.isValidNot0(l)) return !1;
		let u = aa(t, ea(e), s), d = a.mulAddUnsafe(l, e, i.neg(u)), { x: f, y: p } = d.toAffine();
		return !(d.is0() || !na(p) || !r.eql(f, n));
	} catch {
		return !1;
	}
}
var r = /* @__PURE__ */ (() => {
	let e = (e) => (e = e === void 0 ? la(48) : e, tn(d(e, 48, "seed"), X.n));
	return Object.freeze({
		keygen: or(e, oa),
		getPublicKey: oa,
		sign: sa,
		verify: ca,
		Point: Q,
		utils: Object.freeze({
			randomSecretKey: e,
			taggedHash: di,
			lift_x: ia,
			pointToBytes: ea
		}),
		lengths: Object.freeze({
			secretKey: 32,
			publicKey: 32,
			publicKeyHasPrefix: !1,
			signature: 64,
			seed: 48
		})
	});
})();
export { n, r as t };

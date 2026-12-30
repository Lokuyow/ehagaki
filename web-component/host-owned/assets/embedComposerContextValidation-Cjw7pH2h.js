var o = Object.create, s = Object.defineProperty, l = Object.getOwnPropertyDescriptor, u = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) s(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || s(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, c = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of u(t)) !a.call(e, i) && i !== n && (r = l(t, i), s(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, n = (e, t, n) => (n = e == null ? {} : o(i(e)), c(t || !e || !e.__esModule || !a.call(e, "default") ? s(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), r = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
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
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var _ = (e) => e ? `"${e}" ` : "";
function v(e, t = "") {
	if (typeof e != "number") throw TypeError(_(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(_(t) + "expected integer >= 0, got " + e);
	return e;
}
function y(e, t, n = "") {
	if (g(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && v(t, "length");
	let r = g(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = _(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
function b(e) {
	if (typeof e != "function" || typeof e.create != "function") throw TypeError("expected hash wrapped by utils.createHasher");
	if (v(e.outputLen), v(e.blockLen), e.outputLen < 1 || e.blockLen < 1) throw Error("hash blockLen / outputLen must be >= 1");
}
var x = (e, t) => {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError((t === "object" ? "" : `"${t}" `) + "expected object, got type=" + typeof e);
}, S = (e, t) => {
	x(e, t);
	let n = Object.getPrototypeOf(e);
	if (n !== Object.prototype && n !== null) throw TypeError(`"${t}" expected plain object`);
	if (Object.hasOwn(e, "__proto__")) throw TypeError(`"${t}.__proto__" is not allowed`);
};
function C(e, t = !0) {
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function w(e, t) {
	y(e, void 0, "output");
	let n = t.outputLen;
	if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
}
function T(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function E(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function D(e, t) {
	return e << 32 - t | e >>> t;
}
var O = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", k = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function A(e) {
	if (y(e), O) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += k[e[n]];
	return t;
}
function j(e) {
	return e >= 48 && e <= 57 ? e - 48 : e >= 65 && e <= 70 ? e - 55 : e >= 97 && e <= 102 ? e - 87 : void 0;
}
function M(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	if (O) try {
		return Uint8Array.fromHex(e);
	} catch (e) {
		throw e instanceof SyntaxError ? RangeError(e.message) : e;
	}
	let t = e.length, n = t / 2;
	if (t % 2) throw RangeError("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = j(e.charCodeAt(i)), a = j(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw RangeError("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function N(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		y(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function P(e, t, n = "opts") {
	return S(e, "defaults"), t !== void 0 && S(t, n), Object.assign(Object.create(null), e, t);
}
function F(e = 32) {
	v(e, "bytesLength");
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	if (e > 65536) throw RangeError(`"bytesLength" expected <= 65536, got ${e}`);
	return t.getRandomValues(new Uint8Array(e));
}
function I(e, t, n) {
	return e & t ^ ~e & n;
}
function L(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var ee = class {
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
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = E(this.buffer);
	}
	update(e) {
		C(this), y(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				let t = E(e);
				for (; r <= i - o; o += r) this.process(t, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		C(this), w(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, t.fill(0, a), this.padOffset > r - a && (this.process(n, 0), t.fill(0)), function(e, t, n, r) {
			let i = n / 2 ** 32 | 0, a = n >>> 0;
			e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r);
		}(n, r - 8, this.length * 8, i), this.process(n, 0), this.roundClean();
		let o = e === t ? n : E(e), s = this.outputLen, c = s / 4, l = this.get();
		if (s % 4 || c > l.length) throw Error("invalid outputLen");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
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
}, te = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), ne = /* @__PURE__ */ Uint32Array.from([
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
]), re = /* @__PURE__ */ new Uint32Array(64), ie = class extends ee {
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
		for (let n = 0; n < 16; n++, t += 4) re[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = re[e - 15], n = re[e - 2], r = D(t, 7) ^ D(t, 18) ^ t >>> 3, i = D(n, 17) ^ D(n, 19) ^ n >>> 10;
			re[e] = i + re[e - 7] + r + re[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = D(o, 6) ^ D(o, 11) ^ D(o, 25), u = l + t + I(o, s, c) + ne[e] + re[e] | 0, d = (D(n, 2) ^ D(n, 13) ^ D(n, 22)) + L(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		T(re);
	}
	destroy() {
		this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), T(this.buffer);
	}
}, ae = class extends ie {
	constructor() {
		super(32, te);
	}
}, R = /* @__PURE__ */ function(e, t = {}) {
	if (typeof e != "function") throw TypeError("\"hashCons\" expected function, got type=" + typeof e);
	t = P({}, t, "info");
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}(() => new ae(), { oid: Uint8Array.from([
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
]) });
function oe(e, t, n = () => {}) {
	if (!Array.isArray(e)) throw TypeError(`"${t}" expected array, got type=${typeof e}`);
	for (let r = 0; r < e.length; r++) n(e[r], `${t}[${r}]`);
	return e;
}
var z = (e, t, n) => y(e, t, n), se = v;
function ce(e, t = "") {
	if (typeof e != "string") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected string, got type=" + typeof e);
	}
	return e;
}
function le(e, t = "object") {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
	return e;
}
function ue(e, t) {
	if (typeof e != "function") throw TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);
	return e;
}
var de = A, B = (...e) => N(...e), fe = (e) => M(e), pe = g, me = (e) => F(e), he = /* @__PURE__ */ BigInt(0), ge = /* @__PURE__ */ BigInt(1), _e = (e) => e ? `"${e}" ` : "";
function et(e, t = "") {
	if (typeof e != "boolean") throw TypeError(_e(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function tt(e) {
	if (typeof e == "bigint") {
		if (!ut(e)) throw RangeError("positive bigint expected, got " + e);
	} else se(e);
	return e;
}
function nt(e, t = "") {
	if (typeof e != "number") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected number, got type=" + typeof e);
	}
	if (!Number.isSafeInteger(e)) {
		let n = t && `"${t}" `;
		throw RangeError(n + "expected safe integer, got " + e);
	}
}
function rt(e) {
	let t = tt(e).toString(16);
	return t.length & 1 ? "0" + t : t;
}
function it(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	return e === "" ? he : BigInt("0x" + e);
}
function at(e) {
	return it(A(e));
}
function ot(e) {
	return it(A(lt(y(e)).reverse()));
}
function st(e, t) {
	if (v(t), t === 0) throw Error("zero output length is invalid");
	e = tt(e);
	let n = t * 2, r = e.toString(16);
	if (r.length > n) throw RangeError("number is too large");
	return M(r.padStart(n, "0"));
}
function ct(e, t) {
	return st(e, t).reverse();
}
function lt(e) {
	return Uint8Array.from(z(e));
}
function ut(e) {
	return typeof e == "bigint" && he <= e;
}
function dt(e, t, n) {
	return ut(e) && ut(t) && ut(n) && t <= e && e < n;
}
function ft(e, t, n, r) {
	if (!dt(t, n, r)) throw RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function pt(e) {
	if (e < he) throw Error("expected non-negative bigint, got " + e);
	return e === he ? 0 : e.toString(2).length;
}
var mt = (e) => (nt(e, "n"), (ge << BigInt(e)) - ge);
function ht(e, t = {}, n = {}, r = "object") {
	le(e, r), le(t, "fields"), le(n, "optFields");
	let i = (t, n) => Object.entries(t).forEach(([t, i]) => function(t, n, i) {
		let a = r === "object" ? `param "${String(t)}"` : `"${r}.${String(t)}"`, o = e[t];
		if (!Object.hasOwn(e, t) && (i ? o !== void 0 : n !== "function")) throw TypeError(`${a} is invalid: expected own property`);
		if (i && o === void 0) return;
		let s = typeof o;
		if (s !== n || o === null) throw TypeError(`${a} is invalid: expected ${n}, got ${s}`);
	}(t, i, n));
	i(t, !1), i(n, !0);
}
var V = /* @__PURE__ */ BigInt(0), H = /* @__PURE__ */ BigInt(1), gt = /* @__PURE__ */ BigInt(2), _t = /* @__PURE__ */ BigInt(3), en = /* @__PURE__ */ BigInt(4), tn = /* @__PURE__ */ BigInt(5), nn = /* @__PURE__ */ BigInt(7), rn = /* @__PURE__ */ BigInt(8), an = /* @__PURE__ */ BigInt(9), on = /* @__PURE__ */ BigInt(15), sn = /* @__PURE__ */ BigInt(16), cn = /* @__PURE__ */ BigInt("0x10000000000000000");
function U(e, t) {
	if (t <= V) throw Error("mod: expected positive modulus, got " + t);
	let n = e % t;
	return n >= V ? n : t + n;
}
function ln(e, t, n) {
	if (n <= H) throw Error("pow: expected modulus > 1, got " + n);
	if (typeof t != "bigint") throw TypeError("invalid exponent: expected bigint, got " + typeof t);
	if (t < V) throw Error("invalid exponent, negatives unsupported");
	if (t === V) return H;
	if (t === H) return e;
	let r = e % n;
	if (r < V && (r += n), t < cn) {
		let e = H;
		for (; t > V;) t & H && (e = e * r % n), r = r * r % n, t >>= H;
		return e;
	}
	let i = [];
	for (; t > V;) i.push(Number(t & on)), t >>= en;
	let a = Array(16);
	a[0] = H, a[1] = r;
	for (let e = 2; e < 16; e++) a[e] = a[e - 1] * r % n;
	let o = a[i[i.length - 1]];
	for (let e = i.length - 2; e >= 0; e--) {
		o = o * o % n, o = o * o % n, o = o * o % n, o = o * o % n;
		let t = i[e];
		t !== 0 && (o = o * a[t] % n);
	}
	return o;
}
function W(e, t, n) {
	if (n <= H) throw Error("pow2: expected modulus > 1, got " + n);
	if (t < V) throw Error("pow2: expected non-negative exponent, got " + t);
	let r = e;
	for (; t-- > V;) r *= r, r %= n;
	return r;
}
function un(e, t) {
	if (e === V) throw Error("invert: expected non-zero number");
	if (t <= H) throw Error("invert: expected modulus > 1, got " + t);
	let n = U(e, t), r = t, i = V, a = H;
	for (; n !== V;) {
		let e = r / n, t = r - n * e, o = i - a * e;
		r = n, n = t, i = a, a = o;
	}
	if (r !== H) throw Error("invert: does not exist");
	return U(i, t);
}
function dn(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function fn(e, t) {
	if ((e & H) === V) throw Error(t + ": expected odd modulus, got " + e);
}
function pn(e, t) {
	let n = (e.ORDER + H) / en, r = e.pow(t, n);
	return dn(e, r, t), r;
}
function mn(e, t) {
	let n = (e.ORDER - tn) / rn, r = e.mul(t, gt), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, gt), i), s = e.mul(a, e.sub(o, e.ONE));
	return dn(e, s, t), s;
}
function hn(e) {
	if (e < _t) throw Error("sqrt is not defined for small field");
	fn(e, "tonelliShanks");
	let t = e - H, n = 0;
	for (; t % gt === V;) t /= gt, n++;
	let r = gt, i = ir(e);
	for (; tr(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return pn;
	let a = i.pow(r, t), o = (t + H) / gt;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (tr(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) throw Error("Cannot find square root: probably non-prime P");
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = H << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
var gn = [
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
function _n(e) {
	if (le(e, "field"), typeof e.ORDER != "bigint") throw TypeError("param \"ORDER\" is invalid: expected bigint, got " + typeof e.ORDER);
	nt(e.BYTES, "BYTES"), nt(e.BITS, "BITS");
	for (let t of gn) ue(e[t], "field." + t);
	if (e.BYTES < 1 || e.BITS < 1) throw Error("invalid field: expected BYTES/BITS > 0");
	if (e.ORDER <= H) throw Error("invalid field: expected ORDER > 1, got " + e.ORDER);
	return e;
}
function er(e, t, n = !1) {
	_n(e), oe(t, "nums"), et(n, "passZero");
	let r = e, i = Array(t.length).fill(n ? r.ZERO : void 0), a = t.reduce((e, t, n) => r.is0(t) ? e : (i[n] = e, r.mul(e, t)), r.ONE), o = r.inv(a);
	return t.reduceRight((e, t, n) => r.is0(t) ? e : (i[n] = r.mul(e, i[n]), r.mul(e, t)), o), i;
}
function tr(e, t) {
	_n(e), fn(e.ORDER, "FpLegendre");
	let n = (e.ORDER - H) / gt, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
var nr = /* @__PURE__ */ new WeakMap(), rr = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = V;
	ONE = H;
	_lengths;
	_mod;
	constructor(e, t = {}) {
		if (e <= H) throw Error("invalid field: expected ORDER > 1, got " + e);
		let n;
		this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && Object.defineProperty(this, "sqrt", {
			value: t.sqrt,
			enumerable: !0
		}), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = Object.freeze(t.allowedLengths.slice())), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
		let { nBitLength: r, nByteLength: i } = function(e, t) {
			if (t !== void 0 && se(t), e <= V) throw Error("invalid n length: expected positive n, got " + e);
			if (t !== void 0 && t < 1) throw Error("invalid n length: expected positive bit length, got " + t);
			let n = pt(e);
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
		return U(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw TypeError("invalid field element: expected bigint, got " + typeof e);
		return V <= e && e < this.ORDER;
	}
	is0(e) {
		return e === V;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & H) === H;
	}
	neg(e) {
		return U(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return U(e * e, this.ORDER);
	}
	add(e, t) {
		return U(e + t, this.ORDER);
	}
	sub(e, t) {
		return U(e - t, this.ORDER);
	}
	mul(e, t) {
		return U(e * t, this.ORDER);
	}
	pow(e, t) {
		return ln(e, t, this.ORDER);
	}
	div(e, t) {
		return U(e * un(t, this.ORDER), this.ORDER);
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
		return un(e, this.ORDER);
	}
	sqrt(e) {
		var t;
		let n = nr.get(this);
		return n || nr.set(this, n = (t = this.ORDER, fn(t, "Fp.sqrt"), t % en === _t ? pn : t % rn === tn ? mn : t % sn === an ? function(e) {
			let t = ir(e), n = hn(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + nn) / sn;
			return ((e, t) => {
				let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
				n = e.cmov(n, s, u), s = e.cmov(l, c, d);
				let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
				return dn(e, p, t), p;
			});
		}(t) : hn(t))), n(this, e);
	}
	toBytes(e) {
		return this.isLE ? ct(e, this.BYTES) : st(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		z(e);
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (e.length < 1 || !n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? ot(e) : at(e);
		if (o && (s = U(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return er(this, e, !0);
	}
	cmov(e, t, n) {
		return et(n, "condition"), n ? t : e;
	}
};
function ir(e, t = {}) {
	return Object.freeze(rr.prototype), new rr(e, t);
}
function ar(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	if (e <= H) throw Error("field order must be greater than 1");
	let t = pt(e - H);
	return Math.ceil(t / 8);
}
function or(e) {
	let t = ar(e);
	return t + Math.ceil(t / 2);
}
function sr(e, t, n = !1) {
	z(e);
	let r = e.length, i = ar(t), a = Math.max(or(t), 16);
	if (r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = U(n ? ot(e) : at(e), t - H) + H;
	return n ? ct(o, i) : st(o, i);
}
var cr = /* @__PURE__ */ BigInt(0), lr = /* @__PURE__ */ BigInt(1), ur = /* @__PURE__ */ BigInt(4), dr = 16, fr = 128, pr = 5, mr = 2 ** 31;
function hr(e) {
	if (typeof e != "function") throw TypeError("\"Point\" expected constructor, got type=" + typeof e);
	ue(e.fromAffine, "Point.fromAffine"), ue(e.fromBytes, "Point.fromBytes"), ue(e.fromHex, "Point.fromHex"), le(e.BASE, "Point.BASE"), le(e.ZERO, "Point.ZERO"), _n(e.Fp), _n(e.Fn);
}
function gr(e, t, n = 1) {
	if (!Number.isSafeInteger(e) || e < n || e > t) throw Error("invalid window size, expected [" + n + ".." + t + "], got W=" + e);
}
function _r(e, t) {
	if (e !== void 0) {
		ue(e, "randomBytes");
		try {
			let n = e(t);
			if (!pe(n) || n.length !== t) return;
		} catch {
			return;
		}
		return e;
	}
}
function ei(e, t) {
	oe(e, "points"), e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
var ti = /* @__PURE__ */ new WeakMap();
function ni(e) {
	return ti.get(e) || 1;
}
var ri = class {
	Point;
	BASE;
	ZERO;
	randomBytes;
	wnafPrecomputes = /* @__PURE__ */ new WeakMap();
	baseCanBeBlinded;
	bits;
	constructor(e, t) {
		hr(e), this.randomBytes = _r(t, dr), this.Point = e, this.BASE = e.BASE, this.ZERO = e.ZERO, this.bits = e.Fn.BITS;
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
				e >>= o, t > i && (t -= r, e += lr), s.push(t);
			}
			if (e !== cr) throw Error("invalid wnaf");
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
		if (this.assertPoint(e), !dt(t, lr, this.Point.Fn.ORDER)) throw Error("invalid scalar");
	}
	runCT(e, t, n, r) {
		let i = ni(e);
		return i === 1 ? this.fixedWindowCT(e, t, n) : this.wnafCachedCT(this.getWnafPrecomputes(i, e, n, r), t);
	}
	mulCT(e, t, n) {
		return this.validateMulInput(e, t), this.runCT(e, t, this.bits, n);
	}
	mulCTBlinded(e, t, n) {
		if (this.validateMulInput(e, t), this.randomBytes === void 0) throw Error("randomBytes is required for scalar blinding");
		let r = this.Point.Fn.BITS + fr, i = this.randomBytes(dr);
		if (!pe(i) || i.length !== dr) throw Error("randomBytes returned invalid byte array");
		i[0] = i[0] & 63 | 128;
		let a = t + at(i) * this.Point.Fn.ORDER;
		return this.runCT(e, a, r, n);
	}
	fixedWindowCT(e, t, n) {
		let r = pr, i = mt(r), a = Array(32);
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
		return this.randomBytes === void 0 ? !1 : t === lr || e === this.BASE && (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
	}
	mulSecret(e, t, n, r) {
		return this.shouldBlind(e, n) ? this.mulCTBlinded(e, t, r) : this.mulCT(e, t, r);
	}
	mulUnsafe(e, t, n) {
		if (this.assertPoint(e), !ut(t)) throw Error("invalid scalar");
		let r = ni(e);
		if (r === 1 || t >= this.Point.Fn.ORDER) return ii(this.Point, [e], [t], !0);
		let i = this.getWnafPrecomputes(r, e, this.bits, n);
		return this.wnafCachedCT(i, t).p;
	}
	setWindowSize(e, t) {
		this.assertPoint(e), gr(t, this.bits), function(e, t) {
			let n = e * (4 * t + 128);
			if (n > mr) throw Error("invalid window size: table would need ~" + Math.ceil(n / 2 ** 20) + " MiB, max " + mr / 2 ** 20 + " MiB");
		}((Math.ceil((this.bits + fr) / t) + 1) * 2 ** (t - 1), this.Point.Fp.BYTES), ti.set(e, t), this.wnafPrecomputes.delete(e);
	}
	hasWindowSize(e) {
		return ni(e) !== 1;
	}
};
function ii(e, t, n, r = !1) {
	if (hr(e), ei(t, e), et(r, "allowOversized"), function(e, t, n) {
		if (!Array.isArray(e)) throw Error("array of scalars expected");
		e.forEach((e, r) => {
			if (!(n === void 0 ? t.isValid(e) : ut(e) && e < n)) throw Error("invalid scalar at index " + r);
		});
	}(n, e.Fn, r ? e.Fn.ORDER ** ur : void 0), t.length !== n.length) throw Error("arrays of points and scalars must have equal length");
	let i = t.map((e) => function(e, t) {
		let n = e.double(), r = [e];
		for (let e = 1; e < t; e++) r.push(r[e - 1].add(n));
		return r;
	}(e, 4)), a = n.map((e) => function(e, t) {
		let n = BigInt(15), r = [];
		for (; e > cr;) {
			let t = 0;
			e & lr && ((t = Number(e & n)) >= 8 && (t -= 16), e -= BigInt(t)), r.push(t), e >>= lr;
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
function ai(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return _n(t), t;
	}
	return ir(e, { isLE: n });
}
function oi(e, t, n = {}, r) {
	if (e !== "weierstrass" && e !== "edwards") throw Error("expected curve type \"weierstrass\" or \"edwards\"");
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	ht(n);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(ut(n) && n !== cr)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = ai(t.p, n.Fp, r), a = ai(t.n, n.Fn, r), o = [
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
function si(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
var ci = class {
	oHash;
	iHash;
	blockLen;
	outputLen;
	canXOF = !1;
	finished = !1;
	destroyed = !1;
	constructor(e, t) {
		if (b(e), y(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("expected Hash instance");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let n = this.blockLen, r = new Uint8Array(n);
		r.set(t.length > n ? e.create().update(t).digest() : t);
		for (let e = 0; e < r.length; e++) r[e] ^= 54;
		this.iHash.update(r), this.oHash = e.create();
		for (let e = 0; e < r.length; e++) r[e] ^= 106;
		this.oHash.update(r), T(r);
	}
	update(e) {
		return C(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		C(this), w(e, this), this.finished = !0;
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
}, li = /* @__PURE__ */ (() => {
	let e = ((e, t, n) => new ci(e, t).update(n).digest());
	return e.create = (e, t) => new ci(e, t), e;
})(), ui = /* @__PURE__ */ BigInt(0), di = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = di;
			if (nt(e, "tag"), e < 0 || e > 255) throw new n("tlv.encode: wrong tag");
			if (ce(t, "data"), t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = rt(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? rt(i.length / 2 | 128) : "";
			return rt(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = di;
			t = z(t, void 0, "DER data");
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
			let { Err: t } = di;
			if (tt(e), e < ui) throw new t("integer: negative integers are not allowed");
			let n = rt(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = di;
			if (e.length < 1) throw new t("invalid signature integer: empty");
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e.length > 1 && e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return at(e);
		}
	},
	toSig(e, t) {
		let { Err: n, _int: r, _tlv: i } = di;
		if (t !== void 0 && (nt(t, "maxScalarBytes"), t < 1)) throw new n("invalid signature: maxScalarBytes must be positive");
		let a = z(e, void 0, "signature"), { v: o, l: s } = i.decode(48, a);
		if (s.length) throw new n("invalid signature: left bytes after parsing");
		let { v: c, l } = i.decode(2, o), { v: u, l: d } = i.decode(2, l);
		if (d.length) throw new n("invalid signature: left bytes after parsing");
		if (t !== void 0 && (c.length > t || u.length > t)) throw new n("invalid signature: integer too large");
		return {
			r: r.decode(c),
			s: r.decode(u)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = di;
		ht(e, {
			r: "bigint",
			s: "bigint"
		}, {}, "sig");
		let r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, fi = (Object.freeze(di._tlv), Object.freeze(di._int), Object.freeze(di)), pi = (e, t) => (e + (e >= 0 ? t : -t) / ea) / t;
function mi(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function hi(e, t) {
	ht(e);
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return et(n.lowS, "lowS"), et(n.prehash, "prehash"), n.format !== void 0 && mi(n.format), n;
}
var gi = /* @__PURE__ */ BigInt(0), _i = /* @__PURE__ */ BigInt(1), ea = /* @__PURE__ */ BigInt(2), ta = /* @__PURE__ */ BigInt(3), na = /* @__PURE__ */ BigInt(4);
function ra(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function ia(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function aa(e, t = {}) {
	hr(e);
	let { Fn: n } = e, r = t.randomBytes === void 0 ? me : t.randomBytes, i = Object.assign(ia(e.Fp, n), { seed: Math.max(or(n.ORDER), 16) });
	function a(e) {
		return e = e === void 0 ? r(i.seed) : e, sr(z(e, i.seed, "seed"), n.ORDER);
	}
	function o(t, r = !0) {
		return e.BASE.multiply(n.fromBytes(t)).toBytes(r);
	}
	function s(e) {
		let { secretKey: t, publicKey: r, publicKeyUncompressed: a } = i, o = n._lengths;
		if (!pe(e)) return;
		let s = z(e, void 0, "key").length, c = s === r || s === a, l = s === t || !!o?.includes(s);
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
	}, l = si(a, o);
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
var oa = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, sa = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, ca = /* @__PURE__ */ BigInt(0), la = /* @__PURE__ */ BigInt(2), ua = /* @__PURE__ */ ir(oa.p, { sqrt: function(e) {
	let t = oa.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = W(W(W(u, n, t) * u % t, n, t) * u % t, la, t) * l % t, f = W(d, i, t) * d % t, p = W(f, a, t) * f % t, m = W(p, s, t) * p % t, h = W(W(W(W(W(W(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, la, t);
	if (!ua.eql(ua.sqr(h), e)) throw Error("Cannot find square root");
	return h;
} }), da = /* @__PURE__ */ function(e, t = {}) {
	let n = oi("weierstrass", e, t), r = n.Fp, i = n.Fn, a = n.CURVE, { h: o, n: s } = a;
	ht(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		randomBytes: "function"
	});
	let { endo: c, allowInfinityPoint: l, clearCofactor: u, isTorsionFree: d, fromBytes: f, toBytes: p } = t, m = t.randomBytes === void 0 ? me : t.randomBytes;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let h = c ? {
		beta: c.beta,
		basises: c.basises.map((e) => [...e])
	} : void 0, g = ia(r, i);
	function _() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	let v = p === void 0 ? function(e, t, n) {
		if (t.is0()) {
			if (!l) throw Error("bad point: ZERO");
			return Uint8Array.of(0);
		}
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return et(n, "isCompressed"), n ? (_(), B(ra(!r.isOdd(a)), o)) : B(Uint8Array.of(4), o, r.toBytes(a));
	} : p, y = f === void 0 ? function(e) {
		z(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = g, i = e.length, a = e[0], o = e.subarray(1);
		if (l && i === 1 && a === 0) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = S(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			_();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!C(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	} : f, b = r.mul(a.b, ta), x = r.is0(a.a) ? (e) => r.ZERO : (e) => r.mul(a.a, e);
	function S(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function C(e, t) {
		let n = r.sqr(t), i = S(e);
		return r.eql(n, i);
	}
	if (!C(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let w = r.mul(r.pow(a.a, ta), na), T = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(w, T))) throw Error("bad curve params: a or b");
	function E(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return typeof t == "object" && t ? r.create(t) : t;
	}
	function D(e) {
		if (!(e instanceof A)) throw Error("Weierstrass Point expected");
	}
	function O(e, t, n, a) {
		if (!i.isValid(a)) throw RangeError("invalid scalar: out of range");
		if (h) {
			let { k1neg: o, k1: s, k2neg: c, k2: l } = function(e) {
				if (!h || !h.basises) throw Error("no endo");
				return function(e, t, n) {
					ft("scalar", e, gi, n);
					let [[r, i], [a, o]] = t, s = pi(o * e, n), c = pi(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < gi, f = u < gi;
					d && (l = -l), f && (u = -u);
					let p = mt(Math.ceil(pt(n) / 2)) + _i;
					if (l < gi || l >= p || u < gi || u >= p) throw Error("splitScalar (endomorphism): failed for k");
					return {
						k1neg: d,
						k1: l,
						k2neg: f,
						k2: u
					};
				}(e, h.basises, i.ORDER);
			}(a), u = new A(r.mul(n.X, h.beta), n.Y, n.Z);
			e.push(o ? n.negate() : n, c ? u.negate() : u), t.push(s, l);
		} else e.push(n), t.push(a);
	}
	let k = /* @__PURE__ */ new WeakSet();
	class A {
		static BASE = new A(a.Gx, a.Gy, r.ONE);
		static ZERO = new A(r.ZERO, r.ONE, r.ZERO);
		static Fp = r;
		static Fn = i;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = E("x", e), this.Y = E("y", t, !0), this.Z = E("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof A) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? A.ZERO : new A(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = A.fromAffine(y(z(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return A.fromBytes(fe(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 6, t = !0) {
			return M.setWindowSize(this, e), t || this.multiply(ta), this;
		}
		assertValidity() {
			let e = this;
			if (e.is0()) {
				if (l && r.is0(e.X) && r.eql(e.Y, r.ONE) && r.is0(e.Z)) return;
				throw Error("bad point: ZERO");
			}
			if (k.has(e)) return;
			let { x: t, y: n } = e.toAffine();
			if (!r.isValid(t) || !r.isValid(n)) throw Error("bad point: x or y not field elements");
			if (!C(t, n)) throw Error("bad point: equation left != right");
			if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
			k.add(e);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			D(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new A(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { X: e, Y: t, Z: n } = this, i = r.ZERO, a = r.ZERO, o = r.ZERO, s = r.mul(e, e), c = r.mul(t, t), l = r.mul(n, n), u = r.mul(e, t);
			return u = r.add(u, u), o = r.mul(e, n), o = r.add(o, o), i = x(o), a = r.mul(b, l), a = r.add(i, a), i = r.sub(c, a), a = r.add(c, a), a = r.mul(i, a), i = r.mul(u, i), o = r.mul(b, o), l = x(l), u = r.sub(s, l), u = x(u), u = r.add(u, o), o = r.add(s, s), s = r.add(o, s), s = r.add(s, l), s = r.mul(s, u), a = r.add(a, s), l = r.mul(t, n), l = r.add(l, l), s = r.mul(l, u), i = r.sub(i, s), o = r.mul(l, c), o = r.add(o, o), o = r.add(o, o), new A(i, a, o);
		}
		add(e) {
			D(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(t, a), f = r.mul(n, o), p = r.mul(i, s), m = r.add(t, n), h = r.add(a, o);
			m = r.mul(m, h), h = r.add(d, f), m = r.sub(m, h), h = r.add(t, i);
			let g = r.add(a, s);
			return h = r.mul(h, g), g = r.add(d, p), h = r.sub(h, g), g = r.add(n, i), c = r.add(o, s), g = r.mul(g, c), c = r.add(f, p), g = r.sub(g, c), u = x(h), c = r.mul(b, p), u = r.add(c, u), c = r.sub(f, u), u = r.add(f, u), l = r.mul(c, u), f = r.add(d, d), f = r.add(f, d), p = x(p), h = r.mul(b, h), f = r.add(f, p), p = r.sub(d, p), p = x(p), h = r.add(h, p), d = r.mul(f, h), l = r.add(l, d), d = r.mul(g, h), c = r.mul(m, c), c = r.sub(c, d), d = r.mul(m, f), u = r.mul(g, u), u = r.add(u, d), new A(c, l, u);
		}
		subtract(e) {
			return D(e), this.add(e.negate());
		}
		is0() {
			return this.equals(A.ZERO);
		}
		multiply(e) {
			if (!i.isValidNot0(e)) throw RangeError("invalid scalar: out of range");
			let { p: t, f: n } = M.mulSecret(this, e, o, j);
			return j([t, n])[0];
		}
		multiplyUnsafe(e) {
			let t = this;
			if (!i.isValid(e)) throw RangeError("invalid scalar: out of range");
			if (e === gi || t.is0()) return A.ZERO;
			if (e === _i) return t;
			if (M.hasWindowSize(this)) return M.mulUnsafe(t, e, j);
			let n = [], r = [];
			return O(n, r, t, e), ii(A, n, r);
		}
		mulAddUnsafe(e, t, n) {
			D(t);
			let r = [], i = [];
			return O(r, i, this, e), O(r, i, t, n), ii(A, r, i);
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
			return o === _i ? !0 : d ? d(A, this) : M.mulUnsafe(this, s).is0();
		}
		clearCofactor() {
			return o === _i ? this : u ? u(A, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return o === _i ? this.is0() : this.clearCofactor().is0();
		}
		toBytes(e = !0) {
			return et(e, "isCompressed"), this.assertValidity(), v(A, this, e);
		}
		toHex(e = !0) {
			return de(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let j = (e) => function(e, t) {
		hr(e), ei(t, e);
		let n = er(e.Fp, t.map((e) => e.Z));
		return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
	}(A, e), M = new ri(A, m);
	return M.bits >= 6 && A.BASE.precompute(6), Object.freeze(A.prototype), Object.freeze(A), A;
}(oa, {
	Fp: ua,
	endo: sa
}), fa = /* @__PURE__ */ function(e, t, n = {}) {
	hr(e);
	let r = t;
	b(r), ht(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	let i = Object.assign({}, n), a = i.randomBytes === void 0 ? me : i.randomBytes, o = i.hmac === void 0 ? (e, t) => li(r, e, t) : i.hmac, { Fp: s, Fn: c } = e, { ORDER: l, BITS: u } = c, d = or(l), f = _r(a, d), { keygen: p, getPublicKey: m, getSharedSecret: h, utils: g, lengths: _ } = aa(e, i), y = {
		prehash: !0,
		lowS: typeof i.lowS != "boolean" || i.lowS,
		format: "compact",
		extraEntropy: !1
	}, x = l * ea + _i < s.ORDER;
	function S(e) {
		return e > l >> _i;
	}
	function C(e, t) {
		if (!c.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function w(e, t, n) {
		return function() {
			if (!s.isOdd) throw Error("Field doesn't support isOdd");
		}(), (e === n ? 0 : 2) | Number(s.isOdd(t));
	}
	function T() {
		if (x) throw Error("\"recovered\" sig type is not supported for cofactor >2 curves");
	}
	function E(e, t) {
		mi(t);
		let n = _.signature;
		return z(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0);
	}
	class D {
		r;
		s;
		recovery;
		constructor(e, t, n) {
			if (this.r = C("r", e), this.s = C("s", t), n != null) {
				if (T(), ![
					0,
					1,
					2,
					3
				].includes(n)) throw Error("invalid recovery id");
				this.recovery = n;
			}
			Object.freeze(this);
		}
		static fromBytes(e, t = y.format) {
			E(e, t);
			let n;
			if (t === "der") {
				if (e.length > 2 * c.BYTES + 16) throw new fi.Err("invalid signature: DER signature too long");
				let { r: t, s: n } = fi.toSig(z(e), c.BYTES + 1);
				return new D(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = _.signature / 2, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new D(c.fromBytes(i), c.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(fe(e), t);
		}
		assertRecovery() {
			let { recovery: e } = this;
			if (e == null) throw Error("invalid recovery id: must be present");
			return e;
		}
		addRecoveryBit(e) {
			return new D(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let { r: n, s: r } = this, i = this.assertRecovery(), a = i === 2 || i === 3 ? n + l : n;
			if (!s.isValid(a)) throw Error("invalid recovery id: sig.r+curve.n != R.x");
			let o = s.toBytes(a), u = e.fromBytes(B(ra(!(i & 1)), o)), d = c.inv(a), f = k(z(t, void 0, "msgHash")), p = c.create(-f * d), m = c.create(r * d), h = e.BASE.mulAddUnsafe(p, u, m);
			if (h.is0()) throw Error("invalid recovery: point at infinify");
			return h.assertValidity(), h;
		}
		hasHighS() {
			return S(this.s);
		}
		toBytes(e = y.format) {
			if (mi(e), e === "der") return fe(fi.hexFromSig(this));
			let { r: t, s: n } = this, r = c.toBytes(t), i = c.toBytes(n);
			return e === "recovered" ? (T(), B(Uint8Array.of(this.assertRecovery()), r, i)) : B(r, i);
		}
		toHex(e) {
			return de(this.toBytes(e));
		}
	}
	Object.freeze(D.prototype), Object.freeze(D);
	let O = i.bits2int === void 0 ? function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = at(e), n = e.length * 8 - u;
		return n > 0 ? t >> BigInt(n) : t;
	} : i.bits2int, k = i.bits2int_modN === void 0 ? function(e) {
		return c.create(O(e));
	} : i.bits2int_modN, A = mt(u);
	function j(e) {
		return ft("num < 2^" + u, e, gi, A), c.toBytes(e);
	}
	function M(e, t) {
		return z(e, void 0, "message"), t ? z(r(e), void 0, "prehashed message") : e;
	}
	return Object.freeze({
		keygen: p,
		getPublicKey: m,
		getSharedSecret: h,
		utils: g,
		lengths: _,
		Point: e,
		sign: function(t, n, i = {}) {
			let { seed: s, k2sig: u } = function(t, n, r) {
				let { lowS: i, prehash: o, extraEntropy: s } = hi(r, y);
				t = M(t, o);
				let u = k(t), p = c.fromBytes(n);
				if (!c.isValidNot0(p)) throw Error("invalid private key");
				let m = [j(p), j(u)];
				if (s != null && s !== !1) {
					let e = s === !0 ? a(_.secretKey) : s;
					m.push(z(e, void 0, "extraEntropy"));
				}
				let h = B(...m), g = u;
				return {
					seed: h,
					k2sig: function(t) {
						let n = O(t);
						if (!c.isValidNot0(n)) return;
						let r = e.BASE.multiply(n).toAffine(), a = c.create(r.x), o;
						if (a === gi) return;
						if (f !== void 0) {
							let e = at(sr(f(d), l)), t = c.inv(c.mul(e, n)), r = c.mul(e, g), i = c.mul(e, p);
							o = c.create(t * c.create(r + i * a));
						} else {
							let e = function(e, t) {
								if (t <= H) throw Error("invertCt: expected prime modulus > 1, got " + t);
								let n = U(e, t);
								if (n === V) throw Error("invertCt: expected non-zero number");
								let r = ln(n, t - gt, t);
								if (U(n * r, t) !== H) throw Error("invertCt: does not exist");
								return r;
							}(n, l);
							o = c.create(e * c.create(g + a * p));
						}
						if (o === gi) return;
						let s = w(r.x, r.y, a), u = o;
						return i && S(o) && (u = c.neg(o), s ^= 1), new D(a, u, x ? void 0 : s);
					}
				};
			}(t, n, i);
			return function(e, t, n) {
				if (v(e, "hashLen"), v(t, "qByteLen"), typeof n != "function") throw TypeError("hmacFn must be a function");
				let r = (e) => new Uint8Array(e), i = Uint8Array.of(), a = Uint8Array.of(0), o = Uint8Array.of(1), s = r(e), c = r(e), l = 0, u = () => {
					s.fill(1), c.fill(0), l = 0;
				}, d = (...e) => n(c, B(s, ...e)), f = (e = i) => {
					c = d(a, e), s = d(), e.length !== 0 && (c = d(o, e), s = d());
				}, p = () => {
					if (l++ >= 1e3) throw Error("drbg: tried max amount of iterations");
					let e = 0, n = [];
					for (; e < t;) {
						s = d();
						let t = s.slice();
						n.push(t), e += s.length;
					}
					return B(...n);
				};
				return (e, t) => {
					u(), f(e);
					let n;
					for (; (n = t(p())) === void 0;) f();
					return u(), n;
				};
			}(r.outputLen, c.BYTES, o)(s, u).toBytes(i.format);
		},
		verify: function(t, n, r, i = {}) {
			let { lowS: a, prehash: o, format: s } = hi(i, y);
			if (r = z(r, void 0, "publicKey"), n = M(n, o), !pe(t)) {
				let e = t instanceof D ? ", use sig.toBytes()" : "";
				throw Error("verify expects Uint8Array signature" + e);
			}
			E(t, s);
			try {
				let i = D.fromBytes(t, s), o = e.fromBytes(r);
				if (o.is0() || a && i.hasHighS()) return !1;
				let { r: l, s: u } = i, d = k(n), f = c.inv(u), p = c.create(d * f), m = c.create(l * f), h = e.BASE.mulAddUnsafe(p, o, m);
				if (h.is0()) return !1;
				let g = h.toAffine();
				return !(c.create(g.x) !== l || s === "recovered" && i.recovery !== w(g.x, g.y, l));
			} catch {
				return !1;
			}
		},
		recoverPublicKey: function(e, t, n = {}) {
			let { prehash: r } = hi(n, y);
			return t = M(t, r), D.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
		},
		Signature: D,
		hash: r
	});
}(da, R), pa = Object.create(null);
function ma(e, ...t) {
	let n = pa[e];
	if (n === void 0) {
		let t = R(function(e) {
			if (typeof e != "string") throw TypeError("ascii string expected, got " + typeof e);
			return Uint8Array.from(e, (t, n) => {
				let r = t.charCodeAt(0);
				if (t.length !== 1 || r > 127) throw RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
				return r;
			});
		}(e));
		n = B(t, t), pa[e] = n;
	}
	return R(B(n, ...t));
}
var ha = (e) => e.toBytes(!0).slice(1), ga = ({ x: e }) => ua.toBytes(e), _a = (e) => !ua.isOdd(e);
function eo(e) {
	let { Fn: t, BASE: n } = da, r = t.fromBytes(z(e, 32, "secretKey")), i = n.multiply(r).toAffine();
	return {
		scalar: _a(i.y) ? r : t.neg(r),
		bytes: ga(i)
	};
}
function to(e) {
	let t = ua;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.sqr(e), r = t.add(t.mulN(n, e), BigInt(7)), i = t.sqrt(r);
	_a(i) || (i = t.neg(i));
	let a = da.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var no = at;
function ro(...e) {
	return da.Fn.create(no(ma("BIP0340/challenge", ...e)));
}
function io(e) {
	return eo(e).bytes;
}
function ao(e, t, n = F(32)) {
	let { Fn: r, BASE: i } = da, a = lt(z(e, void 0, "message")), { bytes: o, scalar: s } = eo(t), c = z(n, 32, "auxRand"), l = ma("BIP0340/nonce", r.toBytes(s ^ no(ma("BIP0340/aux", c))), o, a), u = r.create(no(l));
	if (u === ca) throw Error("sign failed: k is zero");
	let d = i.multiply(u).toAffine(), f = _a(d.y) ? u : r.neg(u), p = ga(d), m = ro(p, o, a), h = /* @__PURE__ */ new Uint8Array(64);
	if (h.set(p, 0), h.set(r.toBytes(r.create(f + m * s)), 32), !oo(h, a, o)) throw Error("sign: Invalid signature produced");
	return h;
}
function oo(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = da, o = z(e, 64, "signature"), s = z(t, void 0, "message"), c = z(n, 32, "publicKey");
	try {
		let e = to(no(c)), t = o.subarray(0, 32), n = no(t);
		if (!r.isValidNot0(n)) return !1;
		let l = no(o.subarray(32, 64));
		if (!i.isValidNot0(l)) return !1;
		let u = ro(t, ha(e), s), d = a.mulAddUnsafe(l, e, i.neg(u)), { x: f, y: p } = d.toAffine();
		return !(d.is0() || !_a(p) || !r.eql(f, n));
	} catch {
		return !1;
	}
}
var so = /* @__PURE__ */ (() => {
	let e = (e) => (e = e === void 0 ? F(48) : e, sr(z(e, 48, "seed"), oa.n));
	return Object.freeze({
		keygen: si(e, io),
		getPublicKey: io,
		sign: ao,
		verify: oo,
		Point: da,
		utils: Object.freeze({
			randomSecretKey: e,
			taggedHash: ma,
			lift_x: to,
			pointToBytes: ha
		}),
		lengths: Object.freeze({
			secretKey: 32,
			publicKey: 32,
			publicKeyHasPrefix: !1,
			signature: 64,
			seed: 48
		})
	});
})(), co = (e) => Object.freeze(e());
function lo(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function uo(e) {
	if (!lo(e)) throw TypeError("Uint8Array expected");
}
function fo(e, t) {
	if (typeof t != "string") throw TypeError(`${e}: string expected`);
	return !0;
}
function po(e, t = "number") {
	if (typeof e != "number") throw TypeError(`${t}: expected number, got ${typeof e}`);
	if (!Number.isSafeInteger(e)) throw RangeError(`${t}: expected safe integer, got ${e}`);
}
function mo(e, t) {
	if (!Array.isArray(t) || t.length !== 0 && !t.every((e) => Number.isSafeInteger(e))) throw TypeError(`${e}: array of numbers expected`);
}
function ho(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
var go = /* @__PURE__ */ (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function _o(e, t = e.length) {
	let n = Array(t);
	for (let r = 0; r < t; r++) n[r] = e[r];
	return n;
}
var es = /* @__PURE__ */ (() => {
	try {
		let e = new TextDecoder();
		return e.decode(Uint8Array.of(65, 48, 43, 127)) === "A0+" ? e : void 0;
	} catch {}
})(), ts = 8192;
function ns(e) {
	if (po(e), e <= 0 || e > 8) throw RangeError("radix2: bits should be in (0..8]");
	let t = go[e] - 1;
	return {
		encode: (n) => {
			uo(n);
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
function rs(e, t) {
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
				if (es !== void 0 && t >= 12) return es.decode(e);
				if (t <= ts) return String.fromCharCode.apply(null, e);
				let n = "";
				for (let r = 0; r < t; r += ts) n += String.fromCharCode.apply(null, e.subarray(r, r + ts));
				return n;
			}(t);
		},
		decode: (t) => {
			fo("decode", t);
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
function is(e, t = "=") {
	return po(e), fo("padding", t), {
		encode(n) {
			for (; n.length * e % 8;) n += t;
			return n;
		},
		decode(n) {
			fo("decode", n);
			let r = n.length;
			if (r * e % 8) throw Error("padding: invalid length");
			for (; r > 0 && n[r - 1] === t; r--) if ((r - 1) * e % 8 == 0) throw Error("padding: excess padding");
			return n.slice(0, r);
		}
	};
}
function as(e) {
	return function(e) {
		if (typeof e != "function") throw TypeError("function expected");
		return !0;
	}(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
var os = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", ss = /[\t\n\f\r ]/, cs = (e, t) => {
	fo("base64", e);
	let n = t ? "base64url" : "base64";
	if (e.length > 0 && ss.test(e)) throw Error("invalid base64");
	return Uint8Array.fromBase64(e, {
		alphabet: n,
		lastChunkHandling: "strict"
	});
}, ls = /* @__PURE__ */ co(() => ho(ns(6), rs("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), is(6))), us = /* @__PURE__ */ co(() => os ? {
	encode(e) {
		return uo(e), e.toBase64();
	},
	decode(e) {
		return cs(e, !1);
	}
} : ls), ds = /* @__PURE__ */ rs("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), fs = /^[\x21-\x60\x7b-\x7e]+$/;
function ps(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t.charCodeAt(n);
		if (r < 33 || r > 126) throw Error(`${e}: printable ASCII expected`);
	}
}
var ms = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function hs(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < ms.length; e++) (t >> e & 1) == 1 && (n ^= ms[e]);
	return n;
}
function gs(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = hs(i) ^ n >> 5;
	}
	i = hs(i);
	for (let t = 0; t < r; t++) i = hs(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = hs(i) ^ e;
	for (let e = 0; e < 6; e++) i = hs(i);
	i ^= n;
	let a = /* @__PURE__ */ new Uint8Array(6);
	for (let e = 0; e < 6; e++) a[e] = i >>> 5 * (5 - e) & 31;
	return ds.encode(a);
}
var _s = /* @__PURE__ */ co(() => function(e) {
	let t = ns(5), n = (e) => {
		uo(e);
		let t = e.length, n = Array(Math.ceil(t * 8 / 5)), r = 0, i = 0, a = 0;
		for (let o = 0; o < t; o++) for (r = r << 8 | e[o], i += 8; i >= 5; i -= 5) n[a++] = r >> i - 5 & 31;
		return i > 0 && (n[a] = r << 5 - i & 31), n;
	}, r = (e) => {
		mo("radix2.decode", e);
		let n = e.length, r = new Uint8Array(n);
		for (let t = 0; t < n; t++) {
			let n = e[t];
			if (n < 0 || n >= 32) throw Error(`convertRadix2: invalid word=${n}`);
			r[t] = n;
		}
		return t.decode(r);
	}, i = as(r);
	function a(e, t, n = 90) {
		fo("bech32.encode prefix", e), n !== !1 && po(n, "limit"), lo(t) && (t = _o(t)), mo("bech32.encode", t);
		let r = e.length;
		if (r === 0) throw TypeError(`Invalid prefix length ${r}`);
		let i = r + 7 + t.length;
		if (n !== !1 && i > n) throw TypeError(`Length ${i} exceeds limit ${n}`);
		ps("bech32.encode prefix", e);
		let a = e.toLowerCase(), o = gs(a, t, 1);
		return `${a}1${ds.encode(function(e) {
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
		fo("bech32.decode input", e), t !== !1 && po(t, "limit");
		let n = e.length;
		if (n < 8 || t !== !1 && n > t) throw TypeError(`invalid string length ${n}, expected (8..${t})`);
		let r = e.toLowerCase();
		if (e !== r && !fs.test(e)) throw ps("bech32.decode input", e), Error("mixed-case string not allowed");
		let i = r.lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("invalid separator \"1\"");
		let a = r.slice(0, i), o = r.slice(i + 1);
		if (o.length < 6) throw Error("invalid data length");
		let s = ds.decode(o), c = _o(s, s.length - 6), l = gs(a, c, 1);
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
		decodeUnsafe: as(o),
		fromWords: r,
		fromWordsUnsafe: i,
		toWords: n
	};
}("bech32"));
function ec(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var tc = (e) => e ? `"${e}" ` : "";
function nc(e, t = "") {
	if (typeof e != "boolean") throw TypeError(tc(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function rc(e, t = "") {
	if (typeof e != "number") throw TypeError(tc(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(tc(t) + "expected integer >= 0, got " + e);
	return e;
}
function G(e, t, n = "") {
	if (ec(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && rc(t, "length");
	let r = ec(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = tc(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
var ic = (e, t) => {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
};
function K(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function ac(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
var q = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function oc(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
var J = q ? (e) => e : function(e) {
	for (let t = 0; t < e.length; t++) e[t] = oc(e[t]);
	return e;
};
function sc(e, t) {
	if (function(e, t) {
		return !e.byteLength || !t.byteLength ? !1 : e.buffer === t.buffer && e.byteOffset < t.byteOffset + t.byteLength && t.byteOffset < e.byteOffset + e.byteLength;
	}(e, t) && e.byteOffset < t.byteOffset) throw Error("complex overlap of input and output is not supported");
}
var cc = (e, t) => {
	function n(n, ...r) {
		G(n, void 0, "key"), e.nonceLength !== void 0 && G(r[0], e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
		let i = e.tagLength, a = e.nonceLength === void 0 ? 0 : 1;
		if (!e.withAAD) {
			for (let e = a; e < r.length; e++) if (ec(r[e])) throw Error("AAD not supported");
		}
		e.withAAD && r[a] !== void 0 && G(r[a], void 0, "AAD");
		let o = t(n, ...r), s = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				G(t, void 0, "output");
			}
		}, c = !1;
		return {
			encrypt(e, t) {
				if (c) throw Error("cannot encrypt() twice with same key + nonce");
				return c = !0, G(e, void 0, "data"), s(o.encrypt.length, t), o.encrypt(e, t);
			},
			decrypt(e, t) {
				if (G(e, void 0, "data"), i && e.length < i) throw Error("\"ciphertext\" expected length >= tagLength=" + i);
				return s(o.decrypt.length, t), o.decrypt(e, t);
			}
		};
	}
	return Object.assign(n, e), n;
};
function lc(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (G(t, e, "output"), n && !uc(t)) throw Error("invalid output, must be aligned");
	return t;
}
function uc(e) {
	return e.byteOffset % 4 == 0;
}
function dc(e) {
	return Uint8Array.from(G(e));
}
var fc = 16, pc = 283;
function mc(e) {
	return e << 1 ^ pc & -(e >> 7);
}
function hc(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(t & 1), e = mc(e);
	return n;
}
var gc = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= mc(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
	}
	return ac(e), t;
})(), _c = /* @__PURE__ */ gc.map((e, t) => gc.indexOf(t)), el = (e) => e << 24 | e >>> 8, tl = (e) => e << 8 | e >>> 24;
function nl(e, t) {
	if (e.length !== 256) throw Error("wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map((n, r) => t(e[r])), r = n.map(tl), i = r.map(tl), a = i.map(tl), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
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
var rl = /* @__PURE__ */ nl(gc, (e) => hc(e, 3) << 24 | e << 16 | e << 8 | hc(e, 2)), il = /* @__PURE__ */ nl(_c, (e) => hc(e, 11) << 24 | hc(e, 13) << 16 | hc(e, 9) << 8 | hc(e, 14)), al = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = mc(n)) e[t] = n;
	return e;
})();
function ol(e) {
	G(e);
	let t = e.length;
	{
		let t = e;
		if (![
			16,
			24,
			32
		].includes(t.length)) throw Error("\"aes key\" expected Uint8Array of length 16/24/32, got length=" + t.length);
	}
	let { sbox2: n } = rl, r = [];
	q && uc(e) || r.push(e = dc(e));
	let i = J(K(e)), a = i.length, o = (e) => Y(n, e, e, e, e), s = new Uint32Array(t + 28);
	s.set(i);
	for (let e = a; e < s.length; e++) {
		let t = s[e - 1];
		e % a === 0 ? t = o(el(t)) ^ al[e / a - 1] : a > 6 && e % a === 4 && (t = o(t)), s[e] = s[e - a] ^ t;
	}
	return ac(...r), s;
}
function sl(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function Y(e, t, n, r, i) {
	return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function cl(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = rl, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ sl(o, s, t, n, r, i), l = e[c++] ^ sl(o, s, n, r, i, t), u = e[c++] ^ sl(o, s, r, i, t, n), d = e[c++] ^ sl(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ Y(a, t, n, r, i),
		s1: e[c++] ^ Y(a, n, r, i, t),
		s2: e[c++] ^ Y(a, r, i, t, n),
		s3: e[c++] ^ Y(a, i, t, n, r)
	};
}
function ll(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = il, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ sl(o, s, t, i, r, n), l = e[c++] ^ sl(o, s, n, t, i, r), u = e[c++] ^ sl(o, s, r, n, t, i), d = e[c++] ^ sl(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ Y(a, t, i, r, n),
		s1: e[c++] ^ Y(a, n, t, i, r),
		s2: e[c++] ^ Y(a, r, n, t, i),
		s3: e[c++] ^ Y(a, i, r, n, t)
	};
}
var ul = /* @__PURE__ */ cc({
	blockSize: 16,
	nonceLength: 16
}, function(e, t, n = {}) {
	let r = !n.disablePadding;
	return {
		encrypt(n, i) {
			let a = function(e, t, n) {
				G(e);
				let r = e.length, i = r % fc;
				if (!t && i !== 0) throw Error("plaintext must be multiple of 16");
				if (t) {
					let e = fc - i;
					e ||= fc, r += e;
				}
				return n !== void 0 && (lc(r, n), sc(e, n)), r;
			}(n, r, i), o = ol(e), { b: s, o: c, out: l } = function(e, t, n) {
				n === void 0 && (n = new Uint8Array(t)), q && uc(e) || (e = dc(e));
				let r = K(n);
				return {
					b: e,
					o: r,
					out: n
				};
			}(n, a, i), u = K(s);
			J(u);
			let d = t, f = [o];
			q && uc(d) || f.push(d = dc(d));
			let p = K(d);
			J(p);
			let m = p[0], h = p[1], g = p[2], _ = p[3], v = 0;
			for (; v + 4 <= u.length;) m ^= u[v + 0], h ^= u[v + 1], g ^= u[v + 2], _ ^= u[v + 3], {s0: m, s1: h, s2: g, s3: _} = cl(o, m, h, g, _), c[v++] = m, c[v++] = h, c[v++] = g, c[v++] = _;
			if (r) {
				let e = function(e) {
					let t = /* @__PURE__ */ new Uint8Array(16), n = K(t);
					t.set(e);
					let r = fc - e.length;
					for (let e = fc - r; e < fc; e++) t[e] = r;
					return n;
				}(n.subarray(v * 4));
				J(e), m ^= e[0], h ^= e[1], g ^= e[2], _ ^= e[3], {s0: m, s1: h, s2: g, s3: _} = cl(o, m, h, g, _), c[v++] = m, c[v++] = h, c[v++] = g, c[v++] = _, ac(e);
			}
			return J(c), ac(...f), s !== n && ac(s), l;
		},
		decrypt(n, i) {
			{
				let e = n, t = i;
				if (G(e), e.length % fc !== 0) throw Error("ciphertext must be multiple of 16");
				t !== void 0 && (lc(e.length, t), sc(e, t));
			}
			let a = function(e) {
				let t = ol(e), n = t.slice(), r = t.length, { sbox2: i } = rl, { T0: a, T1: o, T2: s, T3: c } = il;
				for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
				ac(t);
				for (let e = 4; e < r - 4; e++) {
					let t = n[e], r = Y(i, t, t, t, t);
					n[e] = a[r & 255] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
				}
				return n;
			}(e);
			i === void 0 && (i = new Uint8Array(n.length));
			let o = t, s = [a];
			q && uc(o) || s.push(o = dc(o));
			let c = K(o);
			J(c), q && uc(n) || s.push(n = dc(n));
			let l = K(n), u = K(i);
			J(l);
			let d = c[0], f = c[1], p = c[2], m = c[3];
			for (let e = 0; e + 4 <= l.length;) {
				let t = d, n = f, r = p, i = m;
				d = l[e + 0], f = l[e + 1], p = l[e + 2], m = l[e + 3];
				let { s0: o, s1: s, s2: c, s3: h } = ll(a, d, f, p, m);
				u[e++] = o ^ t, u[e++] = s ^ n, u[e++] = c ^ r, u[e++] = h ^ i;
			}
			return J(u), ac(...s), function(e, t) {
				if (!t) return e;
				let n = e.length;
				if (n === 0) throw Error("pkcs7: empty ciphertext not allowed");
				let r = e[n - 1], i = 1;
				i &= r - 1 >>> 31 ^ 1, i &= 16 - r >>> 31 ^ 1;
				for (let t = 0; t < 16; t++) {
					let a = t - r >>> 31, o = +((e[n - 1 - t] ^ r) === 0);
					i &= o | a ^ 1;
				}
				if (!i) throw Error("aes: bad decrypt");
				return e.subarray(0, n - r);
			}(i, r);
		}
	};
}), dl = (e) => Uint8Array.from(e.split(""), (e) => e.charCodeAt(0)), fl = /* @__PURE__ */ J(K(dl("expand 16-byte k"))), pl = /* @__PURE__ */ J(K(dl("expand 32-byte k")));
function X(e, t) {
	return e << t | e >>> 32 - t;
}
var ml = 2 ** 32 - 1, hl = /* @__PURE__ */ Uint32Array.of();
function gl(e, t, n, r, i, a, o, s) {
	let c = i.length, l = /* @__PURE__ */ new Uint8Array(64), u = K(l), d = q && uc(i) && uc(a), f = d ? K(i) : hl, p = d ? K(a) : hl;
	if (q) for (let m = 0; m < c; o++) {
		if (e(t, n, r, u, o, s), o >= ml) throw Error("arx: counter overflow");
		let h = Math.min(64, c - m);
		if (d && h === 64) {
			let e = m / 4;
			if (m % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < 16; t++) n = e + t, p[n] = f[n] ^ u[t];
			m += 64;
		} else {
			for (let e = 0, t; e < h; e++) t = m + e, a[t] = i[t] ^ l[e];
			m += h;
		}
	}
	else for (let d = 0; d < c; o++) {
		if (e(t, n, r, u, o, s), J(u), o >= ml) throw Error("arx: counter overflow");
		let f = Math.min(64, c - d);
		for (let e = 0, t; e < f; e++) t = d + e, a[t] = i[t] ^ l[e];
		d += f;
	}
}
var _l = /* @__PURE__ */ function(e, t) {
	let { allowShortKeys: n, extendNonceFn: r, counterLength: i, counterRight: a, rounds: o } = function(e, t) {
		return ic(e, "defaults"), ic(t, "opts"), Object.assign(e, t);
	}({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, t);
	if (typeof e != "function") throw Error("core must be a function");
	return rc(i), rc(o), nc(a), nc(n), (t, s, c, l, u = 0) => {
		G(t, void 0, "key"), G(s, void 0, "nonce"), G(c, void 0, "data");
		let d = c.length, f = l !== void 0;
		if (l = lc(d, l, !1), f && sc(c, l), rc(u), u < 0 || u >= ml) throw Error("arx: counter overflow");
		let p = [], m = t.length, h, g;
		if (m === 32) p.push(h = dc(t)), g = pl;
		else if (m === 16 && n) (h = /* @__PURE__ */ new Uint8Array(32)).set(t), h.set(t, 16), g = fl, p.push(h);
		else throw G(t, 32, "arx key"), Error("invalid key size");
		q && uc(s) || p.push(s = dc(s));
		let _ = K(h);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			let e = s.subarray(0, 16);
			if (q) r(g, _, K(e), _);
			else {
				let t = J(Uint32Array.from(g));
				r(t, _, K(e), _), ac(t), J(_);
			}
			s = s.subarray(16);
		} else q || J(_);
		let v = 16 - i;
		if (v !== s.length) throw Error(`arx: nonce must be ${v} or 16 bytes`);
		if (v !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, p.push(s);
		}
		let y = J(K(s));
		try {
			return gl(e, g, _, y, c, l, u, o), l;
		} finally {
			ac(...p);
		}
	};
}(function(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = n[0], y = n[1], b = n[2], x = o, S = s, C = c, w = l, T = u, E = d, D = f, O = p, k = m, A = h, j = g, M = _, N = i, P = v, F = y, I = b;
	for (let e = 0; e < a; e += 2) x = x + T | 0, N = X(N ^ x, 16), k = k + N | 0, T = X(T ^ k, 12), x = x + T | 0, N = X(N ^ x, 8), k = k + N | 0, T = X(T ^ k, 7), S = S + E | 0, P = X(P ^ S, 16), A = A + P | 0, E = X(E ^ A, 12), S = S + E | 0, P = X(P ^ S, 8), A = A + P | 0, E = X(E ^ A, 7), C = C + D | 0, F = X(F ^ C, 16), j = j + F | 0, D = X(D ^ j, 12), C = C + D | 0, F = X(F ^ C, 8), j = j + F | 0, D = X(D ^ j, 7), w = w + O | 0, I = X(I ^ w, 16), M = M + I | 0, O = X(O ^ M, 12), w = w + O | 0, I = X(I ^ w, 8), M = M + I | 0, O = X(O ^ M, 7), x = x + E | 0, I = X(I ^ x, 16), j = j + I | 0, E = X(E ^ j, 12), x = x + E | 0, I = X(I ^ x, 8), j = j + I | 0, E = X(E ^ j, 7), S = S + D | 0, N = X(N ^ S, 16), M = M + N | 0, D = X(D ^ M, 12), S = S + D | 0, N = X(N ^ S, 8), M = M + N | 0, D = X(D ^ M, 7), C = C + O | 0, P = X(P ^ C, 16), k = k + P | 0, O = X(O ^ k, 12), C = C + O | 0, P = X(P ^ C, 8), k = k + P | 0, O = X(O ^ k, 7), w = w + T | 0, F = X(F ^ w, 16), A = A + F | 0, T = X(T ^ A, 12), w = w + T | 0, F = X(F ^ w, 8), A = A + F | 0, T = X(T ^ A, 7);
	let L = 0;
	r[L++] = o + x | 0, r[L++] = s + S | 0, r[L++] = c + C | 0, r[L++] = l + w | 0, r[L++] = u + T | 0, r[L++] = d + E | 0, r[L++] = f + D | 0, r[L++] = p + O | 0, r[L++] = m + k | 0, r[L++] = h + A | 0, r[L++] = g + j | 0, r[L++] = _ + M | 0, r[L++] = i + N | 0, r[L++] = v + P | 0, r[L++] = y + F | 0, r[L++] = b + I | 0;
}, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), eu = /* @__PURE__ */ Uint8Array.of(0), tu = /* @__PURE__ */ Uint8Array.of();
function nu(e, t, n, r = 32, i) {
	b(e), v(r, "length"), y(t, void 0, "prk");
	let a = e.outputLen;
	if (t.length < a) throw Error("\"prk\" must be at least HashLen octets");
	if (r > 255 * a) throw Error("Length must be <= 255*HashLen");
	let o = Math.ceil(r / a);
	if (n === void 0 ? n = tu : y(n, void 0, "info"), !o) return i && T(t), /* @__PURE__ */ new Uint8Array();
	let s = i && o === 1 ? t : new Uint8Array(o * a), { iHash: c, oHash: l } = li.create(e, t), u = i ? t : new Uint8Array(a), d = o > 1 ? i?.iHash || e.create() : void 0;
	for (let e = 0; e < o - 1; e++) {
		eu[0] = e + 1;
		let t = c._cloneInto(d);
		e && t.update(u), t.update(n).update(eu).digestInto(u), l._cloneInto(d).update(u).digestInto(u), s.set(u, a * e);
	}
	if (eu[0] = o, o > 1 && c.update(u), c.update(n).update(eu).digestInto(u), l.update(u).digestInto(u), s.set(u, a * (o - 1)), c.destroy(), l.destroy(), d?.destroy(), u !== s && T(u), T(eu), r === s.length) return s;
	let f = s.slice(0, r);
	return T(s), f;
}
var ru = Object.defineProperty, Z = (e, t) => {
	for (var n in t) ru(e, n, {
		get: t[n],
		enumerable: !0
	});
};
Z({}, {
	binarySearch: () => lu,
	bytesToHex: () => A,
	hexToBytes: () => M,
	insertEventIntoAscendingList: () => su,
	insertEventIntoDescendingList: () => ou,
	isHex32: () => $,
	mergeReverseSortedLists: () => du,
	mergeSortedLists: () => uu,
	normalizeURL: () => au,
	utf8Decoder: () => iu,
	utf8Encoder: () => Q
});
var iu = new TextDecoder("utf-8"), Q = new TextEncoder();
function au(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function ou(e, t) {
	let [n, r] = lu(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at);
	return !r && !cu(e, n, t) && e.splice(n, 0, t), e;
}
function su(e, t) {
	let [n, r] = lu(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at);
	return !r && !cu(e, n, t) && e.splice(n, 0, t), e;
}
function cu(e, t, n) {
	for (let r = t; r < e.length && e[r].created_at === n.created_at; r++) if (e[r].id === n.id) return !0;
	return !1;
}
function lu(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
function uu(e, t) {
	let n = Array(e.length + t.length);
	n.length = 0;
	let r = 0, i = 0, a = [];
	for (; r < e.length && i < t.length;) {
		let o;
		if (e[r].created_at < t[i].created_at ? (o = e[r], r++) : (o = t[i], i++), n.length > 0 && n[n.length - 1].created_at === o.created_at) {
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
function du(e, t) {
	let n = Array(e.length + t.length);
	n.length = 0;
	let r = 0, i = 0, a = [];
	for (; r < e.length && i < t.length;) {
		let o;
		if (e[r].created_at > t[i].created_at ? (o = e[r], r++) : (o = t[i], i++), n.length > 0 && n[n.length - 1].created_at === o.created_at) {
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
var fu = Symbol("verified"), pu = (e) => e instanceof Object;
function mu(e) {
	if (!pu(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !$(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function hu(e) {
	return A(R(Q.encode(function(e) {
		if (!mu(e)) throw Error("can't serialize event with wrong or missing properties");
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
var gu = new class {
	generateSecretKey() {
		return so.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return A(so.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		return e.pubkey = A(so.getPublicKey(t)), e.id = hu(e), e.sig = A(so.sign(M(hu(e)), t)), e[fu] = !0, e;
	}
	verifyEvent(e) {
		if (typeof e[fu] == "boolean") return e[fu];
		try {
			let t = hu(e);
			if (t !== e.id) return e[fu] = !1, !1;
			let n = so.verify(M(e.sig), M(t), M(e.pubkey));
			return e[fu] = n, n;
		} catch {
			return e[fu] = !1, !1;
		}
	}
}(), _u = gu.generateSecretKey, ed = gu.getPublicKey, td = gu.finalizeEvent, nd = gu.verifyEvent;
Z({}, {
	AIEmbeddings: () => pm,
	AppCurationSet: () => h0,
	Application: () => p0,
	AuthoredPodcasts: () => p_,
	BadgeAward: () => _d,
	BadgeDefinition: () => t0,
	Bid: () => ap,
	BidConfirmation: () => op,
	BlobsAuth: () => l1,
	BlockedRelaysList: () => pg,
	BlossomServerList: () => c_,
	BookmarkList: () => ug,
	Bookmarksets: () => m1,
	Calendar: () => mv,
	CalendarEventRSVP: () => hv,
	CashuMintAnnouncement: () => cy,
	CashuWalletEvent: () => r1,
	CashuWalletHistory: () => sh,
	CashuWalletTokens: () => oh,
	ChannelCreation: () => mf,
	ChannelHideMessage: () => _f,
	ChannelMessage: () => gf,
	ChannelMetadata: () => hf,
	ChannelMuteUser: () => ep,
	ChatMessage: () => ef,
	Chess: () => np,
	ClassifiedListing: () => rv,
	ClientAuth: () => a1,
	CodeSnippet: () => gp,
	CoinjoinPool: () => gm,
	Comment: () => dp,
	CommunitiesList: () => dg,
	CommunityDefinition: () => iy,
	CommunityPostApproval: () => th,
	ConferenceEvent: () => ev,
	Contacts: () => fd,
	CreateOrUpdateProduct: () => i0,
	CreateOrUpdateStall: () => r0,
	CuratedVideoSets: () => g1,
	Curationsets: () => h1,
	Date: () => fv,
	DecoupledEncryptionKeyDistribution: () => eh,
	DecoupledKeyAnnouncement: () => a_,
	DecoupledKeyClientAnnouncement: () => _m,
	DirectMessageRelaysList: () => o_,
	DraftClassifiedListing: () => iv,
	DraftEvent: () => lv,
	DraftLong: () => c0,
	Emojisets: () => l0,
	EncryptedDirectMessage: () => pd,
	EventDeletion: () => md,
	FavoriteFollowSets: () => r_,
	FavoritePodcasts: () => s_,
	FavoriteRelays: () => gg,
	FedimintAnnouncement: () => ly,
	Feed: () => dv,
	FileMessage: () => sf,
	FileMetadata: () => lp,
	FileServerPreference: () => l_,
	Followsets: () => d1,
	ForumThread: () => nf,
	GenericRepost: () => cf,
	Genericlists: () => f1,
	GeocacheListing: () => oy,
	GeocacheLog: () => ch,
	GeocacheLogEntry: () => sy,
	GeocacheProofOfFind: () => lh,
	GiftWrap: () => cp,
	GitPullRequest: () => em,
	GitPullRequestUpdate: () => tm,
	GoodWikiAuthorList: () => u_,
	GoodWikiRelayList: () => d_,
	GroupMetadata: () => dy,
	HTTPAuth: () => u1,
	Handlerinformation: () => ey,
	Handlerrecommendation: () => _v,
	Highlights: () => og,
	InteractiveRoom: () => _0,
	InterestsList: () => e_,
	Interestsets: () => n0,
	Issue: () => nm,
	JobFeedback: () => ih,
	JobRequest: () => nh,
	JobResult: () => rh,
	Label: () => dm,
	LegacyNsiteFile: () => ny,
	LightningPubRPC: () => i1,
	LinkSet: () => uv,
	LiveChatMessage: () => hp,
	LiveEvent: () => g0,
	LongFormArticle: () => s0,
	MarketplaceUI: () => a0,
	MediaFollows: () => n_,
	MediaStarterPacks: () => _y,
	MergeRequests: () => rp,
	Metadata: () => ld,
	ModularArticleContent: () => d0,
	ModularArticleHeader: () => u0,
	MuteSets: () => _1,
	Mutelist: () => sg,
	NWCWalletInfo: () => t1,
	NWCWalletRequest: () => o1,
	NWCWalletResponse: () => s1,
	NormalVideo: () => df,
	NostrConnect: () => c1,
	NsiteNamed: () => ay,
	NsiteRoot: () => n1,
	NutZap: () => ng,
	NutZapInfo: () => t_,
	OpenTimestamps: () => sp,
	Patch: () => _p,
	PeerToPeerOrderEvents: () => uy,
	Photo: () => uf,
	Pinlist: () => cg,
	PodcastEpisode: () => tp,
	PodcastMetadata: () => f_,
	Poll: () => up,
	PollResponse: () => ip,
	PrivateDirectMessage: () => of,
	PrivateEventRelayList: () => _g,
	ProblemTracker: () => cm,
	ProductSoldAsAuction: () => o0,
	ProfileBadges: () => e0,
	ProxyAnnouncement: () => __,
	PublicChatsList: () => fg,
	PublicMessage: () => pf,
	Reaction: () => gd,
	ReactionToWebsite: () => lf,
	RecommendRelay: () => dd,
	Redirects: () => cv,
	RelayDiscovery: () => m0,
	RelayList: () => lg,
	RelayMonitorAnnouncement: () => m_,
	RelayReview: () => gv,
	RelayReviews: () => fm,
	Relaysets: () => p1,
	ReleaseArtifactSets: () => f0,
	Reply: () => rm,
	Report: () => lm,
	Reporting: () => um,
	RepositoryAnnouncement: () => av,
	RepositoryState: () => ov,
	Repost: () => hd,
	ReservedCashuWalletTokens: () => ah,
	RoomPresence: () => h_,
	Scroll: () => pp,
	Seal: () => af,
	SearchRelaysList: () => mg,
	ShortTextNote: () => ud,
	ShortVideo: () => ff,
	SimpleGroupAdmins: () => fy,
	SimpleGroupCreateGroup: () => mh,
	SimpleGroupCreateInvite: () => gh,
	SimpleGroupDeleteEvent: () => ph,
	SimpleGroupDeleteGroup: () => hh,
	SimpleGroupEditMetadata: () => fh,
	SimpleGroupJoinRequest: () => _h,
	SimpleGroupLeaveRequest: () => eg,
	SimpleGroupList: () => hg,
	SimpleGroupLiveKitParticipants: () => hy,
	SimpleGroupMembers: () => py,
	SimpleGroupPutUser: () => uh,
	SimpleGroupRemoveUser: () => dh,
	SimpleGroupReply: () => rf,
	SimpleGroupRoles: () => my,
	SimpleGroupThreadedReply: () => tf,
	SlideSet: () => nv,
	SoftwareApplication: () => ty,
	StarterPacks: () => gy,
	StatusApplied: () => am,
	StatusClosed: () => om,
	StatusDraft: () => sm,
	StatusOpen: () => im,
	TidalLogin: () => rg,
	Time: () => pv,
	Torrent: () => mm,
	TorrentComment: () => hm,
	TransportMethodAnnouncement: () => e1,
	UserEmojiList: () => i_,
	UserGraspList: () => g_,
	UserStatuses: () => tv,
	VideoViewEvent: () => ry,
	Voice: () => fp,
	VoiceComment: () => mp,
	WebBookmarks: () => e2,
	WikiArticle: () => sv,
	Zap: () => ag,
	ZapGoal: () => tg,
	ZapRequest: () => ig,
	classifyKind: () => sd,
	isAddressableKind: () => od,
	isEphemeralKind: () => ad,
	isKind: () => cd,
	isRegularKind: () => rd,
	isReplaceableKind: () => id
});
function rd(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function id(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function ad(e) {
	return 2e4 <= e && e < 3e4;
}
function od(e) {
	return 3e4 <= e && e < 4e4;
}
function sd(e) {
	return rd(e) ? "regular" : id(e) ? "replaceable" : ad(e) ? "ephemeral" : od(e) ? "parameterized" : "unknown";
}
function cd(e, t) {
	let n = t instanceof Array ? t : [t];
	return mu(e) && n.includes(e.kind) || !1;
}
var ld = 0, ud = 1, dd = 2, fd = 3, pd = 4, md = 5, hd = 6, gd = 7, _d = 8, ef = 9, tf = 10, nf = 11, rf = 12, af = 13, of = 14, sf = 15, cf = 16, lf = 17, uf = 20, df = 21, ff = 22, pf = 24, mf = 40, hf = 41, gf = 42, _f = 43, ep = 44, tp = 54, np = 64, rp = 818, ip = 1018, ap = 1021, op = 1022, sp = 1040, cp = 1059, lp = 1063, up = 1068, dp = 1111, fp = 1222, pp = 1227, mp = 1244, hp = 1311, gp = 1337, _p = 1617, em = 1618, tm = 1619, nm = 1621, rm = 1622, im = 1630, am = 1631, om = 1632, sm = 1633, cm = 1971, lm = 1984, um = 1984, dm = 1985, fm = 1986, pm = 1987, mm = 2003, hm = 2004, gm = 2022, _m = 4454, eh = 4455, th = 4550, nh = 5999, rh = 6999, ih = 7e3, ah = 7374, oh = 7375, sh = 7376, ch = 7516, lh = 7517, uh = 9e3, dh = 9001, fh = 9002, ph = 9005, mh = 9007, hh = 9008, gh = 9009, _h = 9021, eg = 9022, tg = 9041, ng = 9321, rg = 9467, ig = 9734, ag = 9735, og = 9802, sg = 1e4, cg = 10001, lg = 10002, ug = 10003, dg = 10004, fg = 10005, pg = 10006, mg = 10007, hg = 10009, gg = 10012, _g = 10013, e_ = 10015, t_ = 10019, n_ = 10020, r_ = 10021, i_ = 10030, a_ = 10044, o_ = 10050, s_ = 10054, c_ = 10063, l_ = 10096, u_ = 10101, d_ = 10102, f_ = 10154, p_ = 10164, m_ = 10166, h_ = 10312, g_ = 10317, __ = 10377, e1 = 11111, t1 = 13194, n1 = 15128, r1 = 17375, i1 = 21e3, a1 = 22242, o1 = 23194, s1 = 23195, c1 = 24133, l1 = 24242, u1 = 27235, d1 = 3e4, f1 = 30001, p1 = 30002, m1 = 30003, h1 = 30004, g1 = 30005, _1 = 30007, e0 = 30008, t0 = 30009, n0 = 30015, r0 = 30017, i0 = 30018, a0 = 30019, o0 = 30020, s0 = 30023, c0 = 30024, l0 = 30030, u0 = 30040, d0 = 30041, f0 = 30063, p0 = 30078, m0 = 30166, h0 = 30267, g0 = 30311, _0 = 30312, ev = 30313, tv = 30315, nv = 30388, rv = 30402, iv = 30403, av = 30617, ov = 30618, sv = 30818, cv = 30819, lv = 31234, uv = 31388, dv = 31890, fv = 31922, pv = 31923, mv = 31924, hv = 31925, gv = 31987, _v = 31989, ey = 31990, ty = 32267, ny = 34128, ry = 34237, iy = 34550, ay = 35128, oy = 37515, sy = 37516, cy = 38172, ly = 38173, uy = 38383, dy = 39e3, fy = 39001, py = 39002, my = 39003, hy = 39004, gy = 39089, _y = 39092, e2 = 39701;
function t2(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function n2(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function r2(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function i2(e, t) {
	return t === t2(e, "id");
}
function a2(e, t) {
	return t === t2(e, "pubkey");
}
function o2(e, t) {
	return t === n2(e, "kind");
}
function s2(e, t) {
	return {
		kind: a1,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
Z({}, {
	getHex64: () => t2,
	getInt: () => n2,
	getSubscriptionId: () => r2,
	matchEventId: () => i2,
	matchEventKind: () => o2,
	matchEventPubkey: () => a2
}), Z({}, { makeAuthEvent: () => s2 }), new TextEncoder();
var c2 = {};
Z(c2, {
	BECH32_REGEX: () => d2,
	Bech32MaxSize: () => u2,
	NostrTypeGuard: () => l2,
	decode: () => p2,
	decodeNostrURI: () => f2,
	encodeBytes: () => t4,
	naddrEncode: () => i4,
	neventEncode: () => r4,
	noteEncode: () => _2,
	nprofileEncode: () => n4,
	npubEncode: () => g2,
	nsecEncode: () => h2
});
var l2 = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, u2 = 5e3, d2 = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function f2(e) {
	try {
		return e.startsWith("nostr:") && (e = e.substring(6)), p2(e);
	} catch {
		return {
			type: "invalid",
			data: null
		};
	}
}
function p2(e) {
	let { prefix: t, words: n } = _s.decode(e, u2), r = new Uint8Array(_s.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = m2(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: A(e[0][0]),
					relays: e[1] ? e[1].map((e) => iu.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = m2(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: A(e[0][0]),
					relays: e[1] ? e[1].map((e) => iu.decode(e)) : [],
					author: e[2]?.[0] ? A(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(A(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = m2(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: iu.decode(e[0][0]),
					pubkey: A(e[2][0]),
					kind: parseInt(A(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => iu.decode(e)) : []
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
			data: A(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function m2(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function h2(e) {
	return t4("nsec", e);
}
function g2(e) {
	return t4("npub", M(e));
}
function _2(e) {
	return t4("note", M(e));
}
function e4(e, t) {
	let n = _s.toWords(t);
	return _s.encode(e, n, u2);
}
function t4(e, t) {
	return e4(e, t);
}
function n4(e) {
	return e4("nprofile", a4({
		0: [M(e.pubkey)],
		1: (e.relays || []).map((e) => Q.encode(e))
	}));
}
function r4(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = t & 255, n)), e4("nevent", a4({
		0: [M(e.id)],
		1: (e.relays || []).map((e) => Q.encode(e)),
		2: e.author ? [M(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function i4(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), e4("naddr", a4({
		0: [Q.encode(e.identifier)],
		1: (e.relays || []).map((e) => Q.encode(e)),
		2: [M(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function a4(e) {
	let t = [];
	return Object.entries(e).forEach(([e, n]) => {
		n.forEach((n) => {
			if (n.length > 255) throw Error(`TLV ${e} value is too long (${n.length} bytes, max 255)`);
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), N(...t);
}
function o4(e, t, n) {
	let r = e instanceof Uint8Array ? e : M(e), i = c4(fa.getSharedSecret(r, M("02" + t))), a = Uint8Array.from(F(16)), o = Q.encode(n), s = ul(i, a).encrypt(o);
	return `${us.encode(new Uint8Array(s))}?iv=${us.encode(new Uint8Array(a.buffer))}`;
}
function s4(e, t, n) {
	let r = e instanceof Uint8Array ? e : M(e), [i, a] = n.split("?iv="), o = c4(fa.getSharedSecret(r, M("02" + t))), s = us.decode(a), c = us.decode(i), l = ul(o, s).decrypt(c);
	return iu.decode(l);
}
function c4(e) {
	return e.slice(1, 33);
}
Z({}, {
	decrypt: () => s4,
	encrypt: () => o4
}), Z({}, {
	NIP05_REGEX: () => l4,
	isNip05: () => u4,
	isValid: () => h4,
	queryProfile: () => m4,
	searchDomain: () => p4,
	useFetchImplementation: () => f4
});
var l4 = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, u4 = (e) => l4.test(e || ""), d4;
try {
	d4 = fetch;
} catch {}
function f4(e) {
	d4 = e;
}
async function p4(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${encodeURIComponent(t)}`, r = await d4(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function m4(e) {
	let t = e.match(l4);
	if (!t) return null;
	let [, n = "_", r] = t, i = n.toLowerCase();
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${encodeURIComponent(i)}`, t = await d4(e, { redirect: "manual" });
		if (t.status !== 200) throw Error("Wrong response code");
		let n = await t.json(), a = n.names[i];
		return a ? {
			pubkey: a,
			relays: n.relays?.[a]
		} : null;
	} catch {
		return null;
	}
}
async function h4(e, t) {
	let n = await m4(t);
	return n ? n.pubkey === e : !1;
}
function g4(e) {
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
function _4(e) {}
async function e3(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
function t3(e) {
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
function n3(e) {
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
function r3(e, t, n = {}) {
	let r = 0, i = [
		"nonce",
		r.toString(),
		t.toString()
	];
	for (e.tags.push(i);;) {
		if (!n.keepCreatedAt) {
			let t = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
			t !== e.created_at && (r = 0, e.created_at = t);
		}
		i[1] = (++r).toString();
		let a = R(Q.encode(JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		])));
		if (n3(a) >= t) {
			e.id = A(a);
			break;
		}
	}
	return e;
}
Z({}, { parse: () => g4 }), Z({}, {
	fetchRelayInformation: () => e3,
	useFetchImplementation: () => _4
}), Z({}, {
	getPow: () => t3,
	minePow: () => r3
}), Z({}, {
	unwrapEvent: () => p6,
	unwrapManyEvents: () => m6,
	wrapEvent: () => d6,
	wrapManyEvents: () => f6
}), Z({}, {
	createRumor: () => i6,
	createSeal: () => a6,
	createWrap: () => o6,
	unwrapEvent: () => l6,
	unwrapManyEvents: () => u6,
	wrapEvent: () => s6,
	wrapManyEvents: () => c6
}), Z({}, {
	decrypt: () => m3,
	encrypt: () => p3,
	getConversationKey: () => s3,
	v2: () => h3
});
var i3 = 1, a3 = 0xffffffff, o3 = 65536;
function s3(e, t) {
	return function(e, t, n) {
		return b(e), n === void 0 && (n = new Uint8Array(e.outputLen)), li(e, n, t);
	}(R, fa.getSharedSecret(e, M("02" + t)).subarray(1, 33), Q.encode("nip44-v2"));
}
function c3(e, t) {
	let n = nu(R, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function l3(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function u3(e) {
	let t = Q.encode(e), n = t.length;
	if (n < i3 || n > a3) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	return N(n >= o3 ? N(new Uint8Array([0, 0]), function(e) {
		if (!Number.isSafeInteger(e) || e < o3 || e > a3) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !1), t;
	}(n)) : function(e) {
		if (!Number.isSafeInteger(e) || e < i3 || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
		let t = /* @__PURE__ */ new Uint8Array(2);
		return new DataView(t.buffer).setUint16(0, e, !1), t;
	}(n), t, new Uint8Array(l3(n) - n));
}
function d3(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < o3) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < i3 || r > a3 || a.length !== r || e.length !== i + l3(r)) throw Error("invalid padding");
	return iu.decode(a);
}
function f3(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	return li(R, e, N(n, t));
}
function p3(e, t, n = F(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = c3(t, n), o = _l(r, i, u3(e)), s = f3(a, o, n);
	return us.encode(N(new Uint8Array([2]), n, o, s));
}
function m3(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length, n;
		if (t < 132) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		try {
			n = us.decode(e);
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
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = c3(t, n);
	if (!function(e, t) {
		if (e = G(e), t = G(t), e.length !== t.length) return !1;
		let n = 0;
		for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
		return n === 0;
	}(f3(s, r, n), i)) throw Error("invalid MAC");
	return d3(_l(a, o, r));
}
var h3 = {
	utils: {
		getConversationKey: s3,
		calcPaddedLen: l3,
		pad: u3,
		unpad: d3
	},
	encrypt: p3,
	decrypt: m3
}, g3 = 172800, _3 = () => Math.round(Date.now() / 1e3), e6 = () => Math.round(_3() - Math.random() * g3), t6 = (e, t) => s3(e, t), n6 = (e, t, n) => p3(JSON.stringify(e), t6(t, n)), r6 = (e, t) => JSON.parse(m3(e.content, t6(t, e.pubkey)));
function i6(e, t) {
	let n = {
		created_at: _3(),
		content: "",
		tags: [],
		...e,
		pubkey: ed(t)
	};
	return n.id = hu(n), n;
}
function a6(e, t, n) {
	return td({
		kind: af,
		content: n6(e, t, n),
		created_at: e6(),
		tags: []
	}, t);
}
function o6(e, t) {
	let n = _u();
	return td({
		kind: cp,
		content: n6(e, n, t),
		created_at: e6(),
		tags: [["p", t]]
	}, n);
}
function s6(e, t, n) {
	return o6(a6(i6(e, t), t, n), n);
}
function c6(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = ed(t), i = i6(e, t), a = [o6(a6(i, t, r), r)];
	return n.forEach((e) => {
		a.push(o6(a6(i, t, e), e));
	}), a;
}
function l6(e, t) {
	if (e.kind !== cp) throw Error(`unexpected wrap kind ${e.kind}, expected ${cp}`);
	let n = r6(e, t);
	if (n.kind !== af) throw Error(`unexpected seal kind ${n.kind}, expected ${af}`);
	if (!nd(n)) throw Error("seal signature is invalid");
	let r = r6(n, t);
	if (r.pubkey !== n.pubkey) throw Error(`rumor pubkey ${r.pubkey} does not match seal pubkey ${n.pubkey}`);
	return r;
}
function u6(e, t) {
	let n = [];
	return e.forEach((e) => {
		try {
			n.push(l6(e, t));
		} catch {}
	}), n.sort((e, t) => e.created_at - t.created_at), n;
}
function d6(e, t, n, r, i, a) {
	return s6(function(e, t, n, r, i) {
		let a = {
			created_at: i ?? Math.ceil(Date.now() / 1e3),
			kind: of,
			tags: [],
			content: t
		};
		return (Array.isArray(e) ? e : [e]).forEach(({ publicKey: e, relayUrl: t }) => {
			a.tags.push(t ? [
				"p",
				e,
				t
			] : ["p", e]);
		}), r && a.tags.push([
			"e",
			r.eventId,
			r.relayUrl || "",
			"reply"
		]), n && a.tags.push(["subject", n]), a;
	}(t, n, r, i, a), e, t.publicKey);
}
function f6(e, t, n, r, i, a) {
	if (!t || t.length === 0) throw Error("At least one recipient is required.");
	let o = ed(e), s = a ?? Math.ceil(Date.now() / 1e3);
	return [{ publicKey: o }, ...t].map((t) => d6(e, t, n, r, i, s));
}
var p6 = l6, m6 = u6;
function h6(e, t, n, r) {
	let i, a = [
		...e.tags ?? [],
		[
			"e",
			t.id,
			n
		],
		["p", t.pubkey]
	];
	return t.kind === ud ? i = hd : (i = cf, a.push(["k", String(t.kind)])), td({
		kind: i,
		tags: a,
		content: e.content === "" || t.tags?.find((e) => e[0] === "-") ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function g6(e) {
	if (![hd, cf].includes(e.kind)) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0) return {
		id: t[1],
		relays: [t[2], n?.[2]].filter((e, t, n) => !!e && n.indexOf(e) === t),
		author: n?.[1]
	};
}
function _6(e, { skipVerification: t } = {}) {
	let n = g6(e), r;
	if (n !== void 0 && e.content !== "") {
		try {
			r = JSON.parse(e.content);
		} catch {
			return;
		}
		if (r.id === n.id && (t || nd(r))) return r;
	}
}
Z({}, {
	finishRepostEvent: () => h6,
	getRepostedEvent: () => _6,
	getRepostedEventPointer: () => g6
}), Z({}, {
	NOSTR_URI_REGEX: () => eb,
	parse: () => nb,
	test: () => tb
});
var eb = RegExp(`nostr:(${d2.source})`);
function tb(e) {
	return typeof e == "string" && RegExp(`^${eb.source}$`).test(e);
}
function nb(e) {
	let t = e.match(RegExp(`^${eb.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: p2(t[1])
	};
}
function rb(e) {
	if (e) return /^\d+$/.test(e) ? parseInt(e, 10) : e;
}
function ib(e, t) {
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
function ab(e) {
	switch (e[0]) {
		case "E":
		case "e": return !e[1] || !$(e[1]) ? void 0 : {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && $(e[3]) ? e[3] : void 0
		};
		case "A":
		case "a": return e[1] ? ib(e[1], e[2]) : void 0;
		case "I":
		case "i": return e[1] ? {
			value: e[1],
			hint: e[2]
		} : void 0;
	}
}
function ob(e) {
	if (e[1]) {
		if (e[1].includes(":")) return ib(e[1], e[2]);
		if ($(e[1])) return {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && $(e[3]) ? e[3] : void 0
		};
	}
}
function sb(e) {
	return e.findLast((e) => e.tagName === "A" || e.tagName === "a")?.pointer || e.findLast((e) => e.tagName === "I" || e.tagName === "i")?.pointer || e.findLast((e) => e.tagName === "E" || e.tagName === "e")?.pointer;
}
function cb(e, t) {
	if (!e || !("id" in e) || !e.author) return;
	let n = t.find((t) => t.pubkey === e.author);
	n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
		e.relays.indexOf(t) === -1 && e.relays.push(t);
	}), n.relays = e.relays);
}
function lb(e) {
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
		let e = ab(i);
		e && n.push({
			tagName: i[0],
			pointer: e
		});
	} else if ((i[0] === "e" || i[0] === "a" || i[0] === "i") && i[1]) {
		let e = ab(i);
		e && r.push({
			tagName: i[0],
			pointer: e
		});
	} else if (i[0] === "K") t.rootKind = rb(i[1]);
	else if (i[0] === "k") t.replyKind = rb(i[1]);
	else if (i[0] === "q") {
		let e = ob(i);
		e && t.quotes.push(e);
	} else (i[0] === "P" || i[0] === "p") && i[1] && $(i[1]) && t.profiles.push({
		pubkey: i[1],
		relays: i[2] ? [i[2]] : []
	});
	return t.root = sb(n), t.reply = sb(r), cb(t.root, t.profiles), cb(t.reply, t.profiles), t.quotes.forEach((e) => cb(e, t.profiles)), t;
}
function ub(e, t, n) {
	let r = t.tags.filter((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p"));
	return td({
		...e,
		kind: gd,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function db(e) {
	if (e.kind !== gd) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0) return {
		id: t[1],
		relays: [t[2], n?.[2]].filter((e, t, n) => !!e && n.indexOf(e) === t),
		author: n?.[1] ?? (t[3] || void 0)
	};
}
Z({}, { parse: () => lb }), Z({}, {
	finishReactionEvent: () => ub,
	getReactedEventPointer: () => db
}), Z({}, { parse: () => hb });
var fb = /\W/m, pb = 42;
function mb(e, t) {
	let n = e.slice(t).search(/\s/), r = n === -1 ? e.length : t + n, i = r;
	for (; i > t && (e[i - 1] === "." || e[i - 1] === ",");) i--;
	if (i > t && /[^\w\/]/.test(e[i - 1])) for (i--; i > t && (e[i - 1] === "." || e[i - 1] === ",");) i--;
	let a = e.slice(i, r).indexOf(")");
	if (a !== -1) {
		let n = e.slice(t, i);
		if (n.split("(").length > n.split(")").length) return i + a + 1;
	}
	return i;
}
function* hb(e) {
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
			if (o === 0 || e[o - 1].match(fb)) {
				let t = e.slice(o + 1, o + 1 + pb).match(fb), a = t ? o + 1 + t.index : n, s = a - o - 1;
				if (s > 0 && s < pb) {
					r !== o && (yield {
						type: "text",
						text: e.slice(r, o),
						start: r,
						end: o
					}), yield {
						type: "hashtag",
						value: e.slice(o + 1, a),
						start: o,
						end: a
					}, r = i = a;
					continue;
				}
			}
			i = o + 1;
		} else {
			if (e.slice(a - 5, a) === "nostr") {
				let t = e.slice(a + 60).match(fb), o = t ? a + 60 + t.index : n;
				try {
					let t, { data: n, type: s } = p2(e.slice(a + 1, o));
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
				let t = mb(e, a + 4), n = e[a - 1] === "s" ? 5 : 4;
				try {
					let o = new URL(e.slice(a - n, t));
					if (o.hostname.indexOf(".") === -1) throw Error("invalid url");
					if (r !== a - n && (yield {
						type: "text",
						text: e.slice(r, a - n),
						start: r,
						end: a - n
					}), /\.(png|jpe?g|gif|webp|heic|svg)$/i.test(o.pathname)) {
						yield {
							type: "image",
							url: o.toString(),
							start: a - n,
							end: t
						}, r = i = t;
						continue;
					}
					if (/\.(mp4|avi|webm|mkv|mov)$/i.test(o.pathname)) {
						yield {
							type: "video",
							url: o.toString(),
							start: a - n,
							end: t
						}, r = i = t;
						continue;
					}
					if (/\.(mp3|aac|ogg|opus|wav|flac)$/i.test(o.pathname)) {
						yield {
							type: "audio",
							url: o.toString(),
							start: a - n,
							end: t
						}, r = i = t;
						continue;
					}
					yield {
						type: "url",
						url: o.toString(),
						start: a - n,
						end: t
					}, r = i = t;
					continue;
				} catch {
					i = t + 1;
					continue;
				}
			}
			if (e.slice(a - 3, a) === "wss" || /(?:^|\W)ws$/.test(e.slice(Math.max(0, a - 3), a))) {
				let t = mb(e, a + 4), n = e.slice(a - 3, a) === "wss" ? 3 : 2;
				try {
					let o = new URL(e.slice(a - n, t));
					if (o.hostname.indexOf(".") === -1) throw Error("invalid ws url");
					r !== a - n && (yield {
						type: "text",
						text: e.slice(r, a - n),
						start: r,
						end: a - n
					}), yield {
						type: "relay",
						url: o.toString(),
						start: a - n,
						end: t
					}, r = i = t;
					continue;
				} catch {
					i = t + 1;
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
	channelCreateEvent: () => gb,
	channelHideMessageEvent: () => t8,
	channelMessageEvent: () => e8,
	channelMetadataEvent: () => _b,
	channelMuteUserEvent: () => n8
});
var gb = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return td({
		kind: mf,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, _b = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return td({
		kind: hf,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, e8 = (e, t) => {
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
	]), td({
		kind: gf,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, t8 = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return td({
		kind: _f,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, n8 = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return td({
		kind: ep,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
};
Z({}, {
	EMOJI_SHORTCODE_REGEX: () => r8,
	matchAll: () => a8,
	regex: () => i8,
	replaceAll: () => o8
});
var r8 = /:([\w-]+):/, i8 = () => RegExp(`\\B${r8.source}\\B`, "g");
function* a8(e) {
	let t = e.matchAll(i8());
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
function o8(e, t) {
	return e.replaceAll(i8(), (e, n) => t({
		shortcode: e,
		name: n
	}));
}
Z({}, {
	useFetchImplementation: () => c8,
	validateGithub: () => l8
});
var s8;
try {
	s8 = fetch;
} catch {}
function c8(e) {
	s8 = e;
}
async function l8(e, t, n) {
	if (!l2.isNPub(e) || !/^[\w-]+$/.test(t) || !/^[\da-f]+$/i.test(n)) return !1;
	try {
		return (await (await s8(`https://gist.github.com/${t}/${n}/raw`)).text()).includes(e);
	} catch {
		return !1;
	}
}
function u8(e) {
	let { host: t, pathname: n, searchParams: r } = new URL(e), i = n || t, a = r.getAll("relay"), o = r.get("secret");
	if (!i || a.length === 0 || !o) throw Error("invalid connection string");
	return {
		pubkey: i,
		relay: a[0],
		relays: a,
		secret: o
	};
}
async function d8(e, t, n) {
	let r = o4(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return td({
		kind: o1,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
function f8(e) {
	return e.normalize("NFKC").toLowerCase().replace(/\s+/g, "-").replace(/(?!-)[\p{P}\p{S}][\p{M}‍]*/gu, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
Z({}, {
	makeNwcRequestEvent: () => d8,
	parseConnectionString: () => u8
}), Z({}, { normalizeIdentifier: () => f8 }), Z({}, {
	getSatoshisAmountFromBolt11: () => tx,
	getZapEndpoint: () => h8,
	makeZapReceipt: () => ex,
	makeZapRequest: () => g8,
	useFetchImplementation: () => m8,
	validateZapRequest: () => _8
});
var p8;
try {
	p8 = fetch;
} catch {}
function m8(e) {
	p8 = e;
}
async function h8(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (r) {
			let [e, n] = r.split("@");
			t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
		} else if (n) {
			let { words: e } = _s.decode(n, 1e3), r = _s.fromWords(e);
			t = iu.decode(r);
		} else return null;
		let i = await (await p8(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function g8(e) {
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
		if (t.tags.push(["e", e.event.id]), id(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (od(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function _8(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!mu(t)) return "Zap request is not a valid Nostr event.";
	if (!nd(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!$(n[1])) return "Zap request 'p' tag is not valid hex.";
	if (t.tags.filter(([e]) => e === "p").length > 1) return "Zap request has more than one 'p' tag.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !$(r[1]) ? "Zap request 'e' tag is not valid hex." : t.tags.filter(([e]) => e === "e").length > 1 ? "Zap request has more than one 'e' tag." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function ex({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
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
function tx(e) {
	if (e.length < 50) return 0;
	e = e.substring(0, 50).toLowerCase();
	let t = e.lastIndexOf("1");
	if (t === -1) return 0;
	let n = e.substring(0, t), r = [
		"lnbcrt",
		"lntbs",
		"lnbc",
		"lntb",
		"lnsb"
	].find((e) => n.startsWith(e));
	if (!r) return 0;
	let i = n.substring(r.length);
	if (i.length < 1) return 0;
	let a = i[i.length - 1], o = a.charCodeAt(0) - 48, s = o >= 0 && o <= 9, c = i.length - 1;
	if (s && c++, c < 1) return 0;
	let l = parseInt(i.substring(0, c));
	if (isNaN(l)) return 0;
	switch (a) {
		case "m": return l * 1e5;
		case "u": return l * 100;
		case "n": return l / 10;
		case "p": return l / 1e4;
		default: return l * 1e8;
	}
}
Z({}, {
	Negentropy: () => fx,
	NegentropyStorageVector: () => dx,
	NegentropySync: () => hx
});
var nx = 97, rx = 32, ix = 16, ax = {
	Skip: 0,
	Fingerprint: 1,
	IdList: 2
}, ox = class {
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
		if (e instanceof ox && (e = e.unwrap()), typeof e.length != "number") throw Error("bad length");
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
function sx(e) {
	let t = 0;
	for (;;) {
		if (e.length === 0) throw Error("parse ends prematurely");
		let n = e.shift();
		if (t = t << 7 | n & 127, !(n & 128)) break;
	}
	return t;
}
function cx(e) {
	if (e === 0) return new ox(new Uint8Array([0]));
	let t = [];
	for (; e !== 0;) t.push(e & 127), e >>>= 7;
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new ox(new Uint8Array(t));
}
function lx(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var ux = class {
	buf;
	constructor() {
		this.setToZero();
	}
	setToZero() {
		this.buf = new Uint8Array(rx);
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
		let t = new Uint8Array(rx);
		t[0] = 1, this.add(t);
	}
	getFingerprint(e) {
		let t = new ox();
		return t.extend(this.buf), t.extend(cx(e)), R(t.unwrap()).subarray(0, ix);
	}
}, dx = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		let n = M(t);
		if (n.byteLength !== rx) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: n
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(mx);
		for (let e = 1; e < this.items.length; e++) if (mx(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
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
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => mx(e, n) < 0);
	}
	fingerprint(e, t) {
		let n = new ux();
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
}, fx = class {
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
		let e = new ox();
		return e.extend(new Uint8Array([nx])), this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), A(e.unwrap());
	}
	reconcile(e, t, n) {
		let r = new ox(M(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let i = new ox();
		i.extend(new Uint8Array([nx]));
		let a = function(e) {
			return lx(e, 1)[0];
		}(r);
		if (a < 96 || a > 111) throw Error("invalid negentropy protocol version byte");
		if (a !== nx) throw Error("unsupported negentropy protocol version requested: " + (a - 96));
		let o = this.storage.size(), s = this._bound(0), c = 0, l = !1;
		for (; r.length !== 0;) {
			let e = new ox(), a = () => {
				l && (l = !1, e.extend(this.encodeBound(s)), e.extend(cx(ax.Skip)));
			}, u = this.decodeBound(r), d = sx(r), f = c, p = this.storage.findLowerBound(c, o, u);
			if (d === ax.Skip) l = !0;
			else if (d === ax.Fingerprint) px(lx(r, ix), this.storage.fingerprint(f, p)) === 0 ? l = !0 : (a(), this.splitRange(f, p, u, e));
			else if (d === ax.IdList) {
				let e = sx(r), i = {};
				for (let t = 0; t < e; t++) {
					let e = lx(r, rx);
					i[A(e)] = e;
				}
				if (l = !0, this.storage.iterate(f, p, (e) => {
					let n = e.id, r = A(n);
					return i[r] ? delete i[A(n)] : t?.(r), !0;
				}), n) for (let e of Object.values(i)) n(A(e));
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(i.length + e.length)) {
				let e = this.storage.fingerprint(p, o);
				i.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), i.extend(cx(ax.Fingerprint)), i.extend(e);
				break;
			}
			i.extend(e), c = p, s = u;
		}
		return i.length === 1 ? null : A(i.unwrap());
	}
	splitRange(e, t, n, r) {
		let i = t - e;
		if (i < 32) r.extend(this.encodeBound(n)), r.extend(cx(ax.IdList)), r.extend(cx(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = this.storage.fingerprint(s, s + i), l;
				if ((s += i) === t) l = n;
				else {
					let e, t;
					this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
				}
				r.extend(this.encodeBound(l)), r.extend(cx(ax.Fingerprint)), r.extend(c);
			}
		}
	}
	exceededFrameSizeLimit(e) {
		return e > this.frameSizeLimit - 200;
	}
	decodeTimestampIn(e) {
		let t = sx(e);
		return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
	}
	decodeBound(e) {
		let t = this.decodeTimestampIn(e), n = sx(e);
		if (n > rx) throw Error("bound key too long");
		return {
			timestamp: t,
			id: lx(e, n)
		};
	}
	encodeTimestampOut(e) {
		if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, cx(0);
		let t = e;
		return e -= this.lastTimestampOut, this.lastTimestampOut = t, cx(e + 1);
	}
	encodeBound(e) {
		let t = new ox();
		return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend(cx(e.id.length)), t.extend(e.id), t;
	}
	getMinimalBound(e, t) {
		if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
		{
			let n = 0, r = t.id, i = e.id;
			for (let e = 0; e < rx && r[e] === i[e]; e++) n++;
			return this._bound(t.timestamp, t.id.subarray(0, n + 1));
		}
	}
};
function px(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function mx(e, t) {
	return e.timestamp === t.timestamp ? px(e.id, t.id) : e.timestamp - t.timestamp;
}
var hx = class {
	relay;
	storage;
	neg;
	filter;
	subscription;
	onhave;
	onneed;
	constructor(e, t, n, r = {}) {
		this.relay = e, this.storage = t, this.neg = new fx(t), this.onhave = r.onhave, this.onneed = r.onneed, this.filter = n, this.subscription = this.relay.prepareSubscription([{}], { label: r.label || "negentropy" }), this.subscription.oncustom = (e) => {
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
				case "NEG-ERR": r.onclose?.(e[2]);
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
	getToken: () => _x,
	hashPayload: () => o5,
	unpackEventFromToken: () => t5,
	validateEvent: () => c5,
	validateEventKind: () => r5,
	validateEventMethodTag: () => a5,
	validateEventPayloadTag: () => s5,
	validateEventTimestamp: () => n5,
	validateEventUrlTag: () => i5,
	validateToken: () => e5
});
var gx = "Nostr ";
async function _x(e, t, n, r = !1, i) {
	let a = {
		kind: u1,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", o5(i)]);
	let o = await n(a);
	return (r ? gx : "") + us.encode(Q.encode(JSON.stringify(o)));
}
async function e5(e, t, n) {
	return await c5(await t5(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function t5(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(gx, "");
	let t = iu.decode(us.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function n5(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function r5(e) {
	return e.kind === u1;
}
function i5(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function a5(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function o5(e) {
	return A(R(Q.encode(JSON.stringify(e))));
}
function s5(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = o5(t);
	return n.length > 0 && n[1] === r;
}
async function c5(e, t, n, r) {
	if (!nd(e)) throw Error("Invalid nostr event, signature invalid");
	if (!r5(e)) throw Error("Invalid nostr event, kind invalid");
	if (!n5(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!i5(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!a5(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !s5(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
new TextDecoder("utf-8"), new TextEncoder();
function l5(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var u5 = /* @__PURE__ */ new Set(["ws:", "wss:"]), d5 = /* @__PURE__ */ new Set([
	"wss://relay.nostr.band/",
	"wss://nrelay.c-stellar.net/",
	"wss://nrelay-jp.c-stellar.net/"
]);
function f5(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	if (!t) return null;
	try {
		if (t.includes("://")) {
			let e = new URL(t);
			if (!u5.has(e.protocol) || e.username || e.password) return null;
		}
		let e = l5(t), n = new URL(e);
		return !u5.has(n.protocol) || !n.hostname || n.username || n.password ? null : e;
	} catch {
		return null;
	}
}
var p5 = class {
	static EXTERNAL_INPUT_RELAY_LIMIT = 3;
	static normalizeRelayUrl(e) {
		return e.endsWith("/") ? e : e + "/";
	}
	static normalizeExternalRelayUrl(e) {
		return function(e) {
			let t = f5(e);
			return t && !d5.has(t) ? t : null;
		}(e);
	}
	static filterDecommissionedRelayConfig(e) {
		return Array.isArray(e) ? e.filter((e) => !this.isDecommissionedRelayUrl(e)) : Object.fromEntries(Object.entries(e).filter(([e]) => !this.isDecommissionedRelayUrl(e)));
	}
	static hasRelayEntries(e) {
		return Array.isArray(e) ? e.length > 0 : Object.keys(e).length > 0;
	}
	static isDecommissionedRelayUrl(e) {
		return function(e) {
			let t = f5(e);
			return t !== null && d5.has(t);
		}(e);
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
function m5(e) {
	if (typeof e != "string" || !e.trim().includes("://")) return !1;
	try {
		let t = new URL(e.trim());
		return (t.protocol === "ws:" || t.protocol === "wss:") && !t.username && !t.password && p5.normalizeExternalRelayUrl(e) !== null;
	} catch {
		return !1;
	}
}
function h5(e, t = {}) {
	try {
		let n = c2.decode(e);
		if (n.type === "nevent") {
			let e = n.data, r = Array.isArray(e.relays) ? e.relays : [];
			return t.relayValidation === "strict" && r.some((e) => !m5(e)) ? null : {
				eventId: e.id,
				relayHints: p5.sanitizeExternalRelayUrls(r.filter((e) => typeof e == "string"), { limit: p5.EXTERNAL_INPUT_RELAY_LIMIT }),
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
function g5(e) {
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
function _5(e) {
	return !e || typeof e != "object" ? !1 : typeof e.id == "string" && typeof e.pubkey == "string" && typeof e.kind == "number" && typeof e.content == "string" && typeof e.created_at == "number" && typeof e.sig == "string" && Array.isArray(e.tags) && e.tags.every((e) => Array.isArray(e) && e.every((e) => typeof e == "string"));
}
var e7 = /* @__PURE__ */ n((/* @__PURE__ */ e(((e, t, n) => {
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
function t7(e) {
	let t = e ?? globalThis.location?.origin;
	if (!t) return null;
	try {
		return new URL(t);
	} catch {
		return null;
	}
}
function n7(e) {
	let t = e.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
	if (!t || !e7.isValid(t)) return !1;
	try {
		return e7.parse(t).range() !== "unicast";
	} catch {
		return !0;
	}
}
function r7(e, t = {}) {
	if (typeof e != "string") return null;
	let n = e.trim(), r;
	if (!n) return null;
	try {
		r = new URL(n);
	} catch {
		return null;
	}
	if (n.startsWith("//") || r.username || r.password) return null;
	let i = t7(t.currentOrigin), a = function(e, t) {
		return !!t && e.origin === t.origin;
	}(r, i) && !!i && function(e) {
		let t = e.hostname.trim().toLowerCase();
		return t ? t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") ? !0 : n7(t) : !1;
	}(i);
	if (r.protocol === "http:") {
		if (!a) return null;
	} else if (r.protocol !== "https:") return null;
	return !a && !function(e) {
		let t = e.trim().toLowerCase();
		return !(!t || t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") || n7(t) || !t.includes("."));
	}(r.hostname) ? null : (r.hash = "", r.toString());
}
function i7(e, t = {}) {
	if (!e) return !1;
	let n = r7(e, t);
	if (!n) return !1;
	let r = t7(t.currentOrigin);
	if (!r) return !1;
	try {
		return new URL(n).origin === r.origin;
	} catch {
		return !1;
	}
}
function a7(e, t = {}) {
	let n = r7(e, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.has("profile") || r.searchParams.set("profile", "true"), r.toString();
}
var o7 = class extends Error {
	constructor() {
		super("invalid_composer_context"), this.name = "EmbedComposerContextValidationError";
	}
};
function s7() {
	throw new o7();
}
function c7(e) {
	return h(e);
}
function l7(e) {
	(typeof e != "string" || h5(e, { relayValidation: "strict" }) === null) && s7();
}
function u7(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) return;
	let n = e[t];
	n != null && (typeof n != "string" || n.trim().length === 0) && s7();
}
function d7(e) {
	if (d(e) || s7(), e.reply !== void 0 && e.reply !== null && l7(e.reply), e.quotes !== void 0 && e.quotes !== null) {
		Array.isArray(e.quotes) || s7();
		for (let t of e.quotes) l7(t);
	}
	return e.content !== void 0 && e.content !== null && typeof e.content != "string" && s7(), function(e) {
		if (e != null) {
			if (d(e) || s7(), l7(e.reference), e.relays !== void 0) {
				Array.isArray(e.relays) || s7();
				for (let t of e.relays) (typeof t != "string" || p5.sanitizeExternalRelayUrls([t], { limit: 1 }).length !== 1) && s7();
			}
			u7(e, "name"), u7(e, "about");
		}
	}(e.channel), e;
}
function f7(e, t) {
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
		if (!_5(n)) continue;
		let a = g5(n);
		if (!mu(a) || hu(a) !== a.id || !nd(a) || a.id !== t || i.some((e) => e.authorPubkey !== null && a.pubkey !== e.authorPubkey)) continue;
		r[t] = g5(a);
	} catch {}
	return r;
}
function p7(e) {
	if (!d(e)) return {};
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		if (!c7(n) || !d(r)) continue;
		let e = typeof r.displayName == "string" && r.displayName.trim() || null, i = typeof r.picture == "string" ? r7(r.picture) : null;
		(e || i) && (t[n] = {
			displayName: e,
			picture: i
		});
	}
	return t;
}
export { r as C, t as S, M as _, i7 as a, d as b, _5 as c, c2 as d, mu as f, A as g, R as h, a7 as i, h5 as l, so as m, f7 as n, r7 as o, nd as p, d7 as r, g5 as s, p7 as t, p5 as u, m as v, n as w, e as x, h as y };

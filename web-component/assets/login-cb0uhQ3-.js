var o = Object.create, s = Object.defineProperty, c = Object.getOwnPropertyDescriptor, ub = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, t = (e, t) => () => {
	try {
		return t || e((t = { exports: {} }).exports, t), t.exports;
	} catch (e) {
		throw t = 0, e;
	}
}, n = (e, t) => {
	for (var n in t) s(e, n, {
		get: t[n],
		enumerable: !0
	});
}, l = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of ub(t)) !a.call(e, i) && i !== n && s(e, i, {
		get: () => t[i],
		enumerable: !(r = c(t, i)) || r.enumerable
	});
	return e;
}, u = (e, t, n) => (n = e == null ? {} : o(i(e)), l(t || !e || !e.__esModule ? s(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
function d(e) {
	return typeof e == "string" && p.test(e);
}
function f(e) {
	return typeof e == "string" && m.test(e);
}
var p, m, h = e(() => {
	p = /^[0-9a-f]{64}$/i, m = /^[0-9a-f]{64}$/;
});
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
function y(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash must wrapped by utils.createHasher");
	_(e.outputLen), _(e.blockLen);
}
function b(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function x(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function S(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function C(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function w(e, t) {
	return e << 32 - t | e >>> t;
}
function T(e, t) {
	return e << t | e >>> 32 - t >>> 0;
}
function E(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
function ee(e) {
	for (let t = 0; t < e.length; t++) e[t] = E(e[t]);
	return e;
}
function D(e) {
	if (v(e), te) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += ne[e[n]];
	return t;
}
function O(e) {
	if (e >= re._0 && e <= re._9) return e - re._0;
	if (e >= re.A && e <= re.F) return e - (re.A - 10);
	if (e >= re.a && e <= re.f) return e - (re.a - 10);
}
function k(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (te) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = O(e.charCodeAt(i)), a = O(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function A(e, t = "") {
	return typeof e == "string" ? function(e) {
		if (typeof e != "string") throw Error("string expected");
		return new Uint8Array(new TextEncoder().encode(e));
	}(e) : v(e, void 0, t);
}
function j(...e) {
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
function M(e, t) {
	if (t !== void 0 && {}.toString.call(t) !== "[object Object]") throw Error("options must be object or undefined");
	return Object.assign(e, t);
}
function N(e, t = {}) {
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}
function P(e = 32) {
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	return t.getRandomValues(new Uint8Array(e));
}
var F, I, te, ne, re, ie, L = e(() => {
	F = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, I = F ? (e) => e : ee, te = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", ne = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), re = {
		_0: 48,
		_9: 57,
		A: 65,
		F: 70,
		a: 97,
		f: 102
	}, ie = (e) => ({ oid: Uint8Array.from([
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
});
function ae(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function oe(e, t) {
	return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((e) => typeof e == "string") : t.every((e) => Number.isSafeInteger(e)) : !1;
}
function se(e, t) {
	if (typeof t != "string") throw Error(`${e}: string expected`);
	return !0;
}
function ce(e) {
	if (!Number.isSafeInteger(e)) throw Error(`invalid integer: ${e}`);
}
function le(e) {
	if (!Array.isArray(e)) throw Error("array expected");
}
function ue(e, t) {
	if (!oe(!0, t)) throw Error(`${e}: array of strings expected`);
}
function de(e, t) {
	if (!oe(!1, t)) throw Error(`${e}: array of numbers expected`);
}
function fe(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
function pe(e) {
	let t = typeof e == "string" ? e.split("") : e, n = t.length;
	ue("alphabet", t);
	let r = new Map(t.map((e, t) => [e, t]));
	return {
		encode: (r) => (le(r), r.map((r) => {
			if (!Number.isSafeInteger(r) || r < 0 || r >= n) throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);
			return t[r];
		})),
		decode: (t) => (le(t), t.map((t) => {
			se("alphabet.decode", t);
			let n = r.get(t);
			if (n === void 0) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
			return n;
		}))
	};
}
function me(e = "") {
	return se("join", e), {
		encode: (t) => (ue("join.decode", t), t.join(e)),
		decode: (t) => (se("join.decode", t), t.split(e))
	};
}
function he(e, t = "=") {
	return ce(e), se("padding", t), {
		encode(n) {
			for (ue("padding.encode", n); n.length * e % 8;) n.push(t);
			return n;
		},
		decode(n) {
			ue("padding.decode", n);
			let r = n.length;
			if (r * e % 8) throw Error("padding: invalid, string should have whole number of bytes");
			for (; r > 0 && n[r - 1] === t; r--) if ((r - 1) * e % 8 == 0) throw Error("padding: invalid, string has too much padding");
			return n.slice(0, r);
		}
	};
}
function ge(e, t, n, r) {
	if (le(e), t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (Se(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${Se(t, n)}`);
	let i = 0, a = 0, o = Ce[t], s = Ce[n] - 1, c = [];
	for (let r of e) {
		if (ce(r), r >= o) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) c.push((i >> a - n & s) >>> 0);
		let e = Ce[a];
		if (e === void 0) throw Error("invalid carry");
		i &= e - 1;
	}
	if (i = i << n - a & s, !r && a >= t) throw Error("Excess padding");
	if (!r && i > 0) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && c.push(i >>> 0), c;
}
function _e(e, t = !1) {
	if (ce(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (Se(8, e) > 32 || Se(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!ae(n)) throw Error("radix2.encode input should be Uint8Array");
			return ge(Array.from(n), 8, e, !t);
		},
		decode: (n) => (de("radix2.decode", n), Uint8Array.from(ge(n, e, 8, t)))
	};
}
function ve(e) {
	return function(e) {
		if (typeof e != "function") throw Error("function expected");
		return !0;
	}(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
function ye(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < tt.length; e++) (t >> e & 1) == 1 && (n ^= tt[e]);
	return n;
}
function be(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = ye(i) ^ n >> 5;
	}
	i = ye(i);
	for (let t = 0; t < r; t++) i = ye(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = ye(i) ^ e;
	for (let e = 0; e < 6; e++) i = ye(i);
	return i ^= n, et.encode(ge([i % Ce[30]], 30, 5, !1));
}
var xe, Se, Ce, we, Te, Ee, et, tt, nt, rt = e(() => {
	xe = (e, t) => t === 0 ? e : xe(t, e % t), Se = (e, t) => e + (t - xe(e, t)), Ce = (() => {
		let e = [];
		for (let t = 0; t < 40; t++) e.push(2 ** t);
		return e;
	})(), we = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", Te = (e, t) => {
		se("base64", e);
		let n = t ? /^[A-Za-z0-9=_-]+$/ : /^[A-Za-z0-9=+/]+$/, r = t ? "base64url" : "base64";
		if (e.length > 0 && !n.test(e)) throw Error("invalid base64");
		return Uint8Array.fromBase64(e, {
			alphabet: r,
			lastChunkHandling: "strict"
		});
	}, Ee = we ? {
		encode(e) {
			return function(e) {
				if (!ae(e)) throw Error("Uint8Array expected");
			}(e), e.toBase64();
		},
		decode(e) {
			return Te(e, !1);
		}
	} : fe(_e(6), pe("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), he(6), me("")), et = fe(pe("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), me("")), tt = [
		996825010,
		642813549,
		513874426,
		0x3d4233dd,
		705979059
	], nt = function(e) {
		let t = _e(5), n = t.decode, r = t.encode, i = ve(n);
		function a(e, t, n = 90) {
			se("bech32.encode prefix", e), ae(t) && (t = Array.from(t)), de("bech32.encode", t);
			let r = e.length;
			if (r === 0) throw TypeError(`Invalid prefix length ${r}`);
			let i = r + 7 + t.length;
			if (n !== !1 && i > n) throw TypeError(`Length ${i} exceeds limit ${n}`);
			let a = e.toLowerCase(), o = be(a, t, 1);
			return `${a}1${et.encode(t)}${o}`;
		}
		function o(e, t = 90) {
			se("bech32.decode input", e);
			let n = e.length;
			if (n < 8 || t !== !1 && n > t) throw TypeError(`invalid string length: ${n} (${e}). Expected (8..${t})`);
			let r = e.toLowerCase();
			if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
			let i = r.lastIndexOf("1");
			if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
			let a = r.slice(0, i), o = r.slice(i + 1);
			if (o.length < 6) throw Error("Data must be at least 6 characters long");
			let s = et.decode(o).slice(0, -6), c = be(a, s, 1);
			if (!o.endsWith(c)) throw Error(`Invalid checksum in ${e}: expected "${c}"`);
			return {
				prefix: a,
				words: s
			};
		}
		return {
			encode: a,
			decode: o,
			encodeFromBytes: function(e, t) {
				return a(e, r(t));
			},
			decodeToBytes: function(e) {
				let { prefix: t, words: r } = o(e, !1);
				return {
					prefix: t,
					words: r,
					bytes: n(r)
				};
			},
			decodeUnsafe: ve(o),
			fromWords: n,
			fromWordsUnsafe: i,
			toWords: r
		};
	}("bech32");
});
function it(e) {
	let { prefix: t, words: n } = nt.decode(e, ut), r = new Uint8Array(nt.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = at(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: D(e[0][0]),
					relays: e[1] ? e[1].map((e) => lt.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = at(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: D(e[0][0]),
					relays: e[1] ? e[1].map((e) => lt.decode(e)) : [],
					author: e[2]?.[0] ? D(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(D(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = at(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: lt.decode(e[0][0]),
					pubkey: D(e[2][0]),
					kind: parseInt(D(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => lt.decode(e)) : []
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
			data: D(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function at(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function ot(e) {
	return ct("nsec", e);
}
function st(e) {
	return ct("npub", k(e));
}
function ct(e, t) {
	return function(e, t) {
		let n = nt.toWords(t);
		return nt.encode(e, n, ut);
	}(e, t);
}
var lt, ut, dt = e(() => {
	L(), rt(), lt = new TextDecoder("utf-8"), new TextEncoder(), ut = 5e3;
});
function ft(e, t, n) {
	return e & t ^ ~e & n;
}
function pt(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var mt, ht, gt = e(() => {
	L(), mt = class {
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
			this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = C(this.buffer);
		}
		update(e) {
			b(this), v(e);
			let { view: t, buffer: n, blockLen: r } = this, i = e.length;
			for (let a = 0; a < i;) {
				let o = Math.min(r - this.pos, i - a);
				if (o === r) {
					let t = C(e);
					for (; r <= i - a; a += r) this.process(t, a);
				} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			}
			return this.length += e.length, this.roundClean(), this;
		}
		digestInto(e) {
			b(this), function(e, t) {
				v(e, void 0, "digestInto() output");
				let n = t.outputLen;
				if (e.length < n) throw Error("\"digestInto() output\" expected to be of length >=" + n);
			}(e, this), this.finished = !0;
			let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
			t[a++] = 128, S(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
			for (let e = a; e < r; e++) t[e] = 0;
			n.setBigUint64(r - 8, BigInt(this.length * 8), i), this.process(n, 0);
			let o = C(e), s = this.outputLen;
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
	}, ht = Uint32Array.from([
		0x6a09e667,
		0xbb67ae85,
		0x3c6ef372,
		0xa54ff53a,
		0x510e527f,
		0x9b05688c,
		528734635,
		0x5be0cd19
	]);
}), _t, vt, yt, bt, xt, St = e(() => {
	gt(), L(), _t = Uint32Array.from([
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
	]), vt = /* @__PURE__ */ new Uint32Array(64), yt = class extends mt {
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
			for (let n = 0; n < 16; n++, t += 4) vt[n] = e.getUint32(t, !1);
			for (let e = 16; e < 64; e++) {
				let t = vt[e - 15], n = vt[e - 2], r = w(t, 7) ^ w(t, 18) ^ t >>> 3, i = w(n, 17) ^ w(n, 19) ^ n >>> 10;
				vt[e] = i + vt[e - 7] + r + vt[e - 16] | 0;
			}
			let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
			for (let e = 0; e < 64; e++) {
				let t = w(o, 6) ^ w(o, 11) ^ w(o, 25), u = l + t + ft(o, s, c) + _t[e] + vt[e] | 0, d = (w(n, 2) ^ w(n, 13) ^ w(n, 22)) + pt(n, r, i) | 0;
				l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
			}
			n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
		}
		roundClean() {
			S(vt);
		}
		destroy() {
			this.set(0, 0, 0, 0, 0, 0, 0, 0), S(this.buffer);
		}
	}, bt = class extends yt {
		A = ht[0] | 0;
		B = ht[1] | 0;
		C = ht[2] | 0;
		D = ht[3] | 0;
		E = ht[4] | 0;
		F = ht[5] | 0;
		G = ht[6] | 0;
		H = ht[7] | 0;
		constructor() {
			super(32);
		}
	}, xt = N(() => new bt(), ie(1));
});
function Ct(e, t = "") {
	if (typeof e != "boolean") {
		let n = t && `"${t}" `;
		throw Error(n + "expected boolean, got type=" + typeof e);
	}
	return e;
}
function wt(e) {
	if (typeof e == "bigint") {
		if (!ln(e)) throw Error("positive bigint expected, got " + e);
	} else _(e);
	return e;
}
function Tt(e) {
	let t = wt(e).toString(16);
	return t.length & 1 ? "0" + t : t;
}
function Et(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? sn : BigInt("0x" + e);
}
function en(e) {
	return Et(D(e));
}
function tn(e) {
	return Et(D(function(e) {
		return Uint8Array.from(e);
	}(v(e)).reverse()));
}
function nn(e, t) {
	_(t), e = wt(e);
	let n = k(e.toString(16).padStart(t * 2, "0"));
	if (n.length !== t) throw Error("number too large");
	return n;
}
function rn(e, t) {
	return nn(e, t).reverse();
}
function an(e, t = {}, n = {}) {
	if (!e || typeof e != "object") throw Error("expected valid options object");
	let r = (t, n) => Object.entries(t).forEach(([t, r]) => function(t, n, r) {
		let i = e[t];
		if (r && i === void 0) return;
		let a = typeof i;
		if (a !== n || i === null) throw Error(`param "${t}" is invalid: expected ${n}, got ${a}`);
	}(t, r, n));
	r(t, !1), r(n, !0);
}
function on(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
var sn, cn, ln, un, dn = e(() => {
	L(), L(), sn = BigInt(0), cn = BigInt(1), ln = (e) => typeof e == "bigint" && sn <= e, un = (e) => (cn << BigInt(e)) - cn;
});
function fn(e, t) {
	let n = e % t;
	return n >= Tn ? n : t + n;
}
function pn(e, t, n) {
	let r = e;
	for (; t-- > Tn;) r *= r, r %= n;
	return r;
}
function mn(e, t) {
	if (e === Tn) throw Error("invert: expected non-zero number");
	if (t <= Tn) throw Error("invert: expected positive modulus, got " + t);
	let n = fn(e, t), r = t, i = Tn, a = En, o = En, s = Tn;
	for (; n !== Tn;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== En) throw Error("invert: does not exist");
	return fn(i, t);
}
function hn(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function gn(e, t) {
	let n = (e.ORDER + En) / nr, r = e.pow(t, n);
	return hn(e, r, t), r;
}
function _n(e, t) {
	let n = (e.ORDER - rr) / ar, r = e.mul(t, er), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, er), i), s = e.mul(a, e.sub(o, e.ONE));
	return hn(e, s, t), s;
}
function vn(e) {
	if (e < tr) throw Error("sqrt is not defined for small field");
	let t = e - En, n = 0;
	for (; t % er === Tn;) t /= er, n++;
	let r = er, i = xn(e);
	for (; bn(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return gn;
	let a = i.pow(r, t), o = (t + En) / er;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (bn(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = En << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function yn(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function bn(e, t) {
	let n = (e.ORDER - En) / er, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function xn(e, t = {}) {
	return new lr(e, t);
}
function Sn(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function Cn(e) {
	let t = Sn(e);
	return t + Math.ceil(t / 2);
}
function wn(e, t, n = !1) {
	v(e);
	let r = e.length, i = Sn(t), a = Cn(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = fn(n ? tn(e) : en(e), t - En) + En;
	return n ? rn(o, i) : nn(o, i);
}
var Tn, En, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur = e(() => {
	dn(), Tn = BigInt(0), En = BigInt(1), er = BigInt(2), tr = BigInt(3), nr = BigInt(4), rr = BigInt(5), ir = BigInt(7), ar = BigInt(8), or = BigInt(9), sr = BigInt(16), cr = [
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
	], lr = class {
		ORDER;
		BITS;
		BYTES;
		isLE;
		ZERO = Tn;
		ONE = En;
		_lengths;
		_sqrt;
		_mod;
		constructor(e, t = {}) {
			if (e <= Tn) throw Error("invalid field: expected ORDER > 0, got " + e);
			let n;
			this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && (this.sqrt = t.sqrt), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = t.allowedLengths?.slice()), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
			let { nBitLength: r, nByteLength: i } = function(e, t) {
				t !== void 0 && _(t);
				let n = t === void 0 ? e.toString(2).length : t;
				return {
					nBitLength: n,
					nByteLength: Math.ceil(n / 8)
				};
			}(e, n);
			if (i > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
			this.ORDER = e, this.BITS = r, this.BYTES = i, this._sqrt = void 0, Object.preventExtensions(this);
		}
		create(e) {
			return fn(e, this.ORDER);
		}
		isValid(e) {
			if (typeof e != "bigint") throw Error("invalid field element: expected bigint, got " + typeof e);
			return Tn <= e && e < this.ORDER;
		}
		is0(e) {
			return e === Tn;
		}
		isValidNot0(e) {
			return !this.is0(e) && this.isValid(e);
		}
		isOdd(e) {
			return (e & En) === En;
		}
		neg(e) {
			return fn(-e, this.ORDER);
		}
		eql(e, t) {
			return e === t;
		}
		sqr(e) {
			return fn(e * e, this.ORDER);
		}
		add(e, t) {
			return fn(e + t, this.ORDER);
		}
		sub(e, t) {
			return fn(e - t, this.ORDER);
		}
		mul(e, t) {
			return fn(e * t, this.ORDER);
		}
		pow(e, t) {
			return function(e, t, n) {
				if (n < Tn) throw Error("invalid exponent, negatives unsupported");
				if (n === Tn) return e.ONE;
				if (n === En) return t;
				let r = e.ONE, i = t;
				for (; n > Tn;) n & En && (r = e.mul(r, i)), i = e.sqr(i), n >>= En;
				return r;
			}(this, e, t);
		}
		div(e, t) {
			return fn(e * mn(t, this.ORDER), this.ORDER);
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
			return mn(e, this.ORDER);
		}
		sqrt(e) {
			var t;
			return this._sqrt ||= (t = this.ORDER) % nr === tr ? gn : t % ar === rr ? _n : t % sr === or ? function(e) {
				let t = xn(e), n = vn(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + ir) / sr;
				return (e, t) => {
					let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
					n = e.cmov(n, s, u), s = e.cmov(l, c, d);
					let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
					return hn(e, p, t), p;
				};
			}(t) : vn(t), this._sqrt(this, e);
		}
		toBytes(e) {
			return this.isLE ? rn(e, this.BYTES) : nn(e, this.BYTES);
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
			let s = i ? tn(e) : en(e);
			if (o && (s = fn(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
			return s;
		}
		invertBatch(e) {
			return yn(this, e);
		}
		cmov(e, t, n) {
			return n ? t : e;
		}
	};
});
function dr(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function fr(e, t) {
	let n = yn(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function pr(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function mr(e, t) {
	pr(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: un(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function hr(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += Sr);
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
function gr(e) {
	return wr.get(e) || 1;
}
function _r(e) {
	if (e !== xr) throw Error("invalid wNAF");
}
function vr(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return function(e) {
			return an(e, cr.reduce((e, t) => (e[t] = "function", e), {
				ORDER: "bigint",
				BYTES: "number",
				BITS: "number"
			})), e;
		}(t), t;
	}
	return xn(e, { isLE: n });
}
function yr(e, t, n = {}, r) {
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(typeof n == "bigint" && n > xr)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = vr(t.p, n.Fp, r), a = vr(t.n, n.Fn, r), o = [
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
function br(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
var xr, Sr, Cr, wr, Tr, Er = e(() => {
	dn(), ur(), xr = BigInt(0), Sr = BigInt(1), Cr = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap(), Tr = class {
		BASE;
		ZERO;
		Fn;
		bits;
		constructor(e, t) {
			this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = t;
		}
		_unsafeLadder(e, t, n = this.ZERO) {
			let r = e;
			for (; t > xr;) t & Sr && (n = n.add(r)), r = r.double(), t >>= Sr;
			return n;
		}
		precomputeWindow(e, t) {
			let { windows: n, windowSize: r } = mr(t, this.bits), i = [], a = e, o = a;
			for (let e = 0; e < n; e++) {
				o = a, i.push(o);
				for (let e = 1; e < r; e++) o = o.add(a), i.push(o);
				a = o.double();
			}
			return i;
		}
		wNAF(e, t, n) {
			if (!this.Fn.isValid(n)) throw Error("invalid scalar");
			let r = this.ZERO, i = this.BASE, a = mr(e, this.bits);
			for (let e = 0; e < a.windows; e++) {
				let { nextN: o, offset: s, isZero: c, isNeg: l, isNegF: u, offsetF: d } = hr(n, e, a);
				n = o, c ? i = i.add(dr(u, t[d])) : r = r.add(dr(l, t[s]));
			}
			return _r(n), {
				p: r,
				f: i
			};
		}
		wNAFUnsafe(e, t, n, r = this.ZERO) {
			let i = mr(e, this.bits);
			for (let e = 0; e < i.windows && n !== xr; e++) {
				let { nextN: a, offset: o, isZero: s, isNeg: c } = hr(n, e, i);
				if (n = a, !s) {
					let e = t[o];
					r = r.add(c ? e.negate() : e);
				}
			}
			return _r(n), r;
		}
		getPrecomputes(e, t, n) {
			let r = Cr.get(t);
			return r || (r = this.precomputeWindow(t, e), e !== 1 && (typeof n == "function" && (r = n(r)), Cr.set(t, r))), r;
		}
		cached(e, t, n) {
			let r = gr(e);
			return this.wNAF(r, this.getPrecomputes(r, e, n), t);
		}
		unsafe(e, t, n, r) {
			let i = gr(e);
			return i === 1 ? this._unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
		}
		createCache(e, t) {
			pr(t, this.bits), wr.set(e, t), Cr.delete(e);
		}
		hasCache(e) {
			return gr(e) !== 1;
		}
	};
}), ei, ti, ni = e(() => {
	L(), ei = class {
		oHash;
		iHash;
		blockLen;
		outputLen;
		finished = !1;
		destroyed = !1;
		constructor(e, t) {
			if (y(e), v(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
			this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
			let n = this.blockLen, r = new Uint8Array(n);
			r.set(t.length > n ? e.create().update(t).digest() : t);
			for (let e = 0; e < r.length; e++) r[e] ^= 54;
			this.iHash.update(r), this.oHash = e.create();
			for (let e = 0; e < r.length; e++) r[e] ^= 106;
			this.oHash.update(r), S(r);
		}
		update(e) {
			return b(this), this.iHash.update(e), this;
		}
		digestInto(e) {
			b(this), v(e, this.outputLen, "output"), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
	}, ti = (e, t, n) => new ei(e, t).update(n).digest(), ti.create = (e, t) => new ei(e, t);
});
function ri(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function ii(e, t) {
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return Ct(n.lowS, "lowS"), Ct(n.prehash, "prehash"), n.format !== void 0 && ri(n.format), n;
}
function ai(e, t = {}) {
	let n = yr("weierstrass", e, t), { Fp: r, Fn: i } = n, a = n.CURVE, { h: o, n: s } = a;
	an(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object"
	});
	let { endo: c } = t;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let l = si(r, i);
	function u() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	let d = t.toBytes || function(e, t, n) {
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return Ct(n, "isCompressed"), n ? (u(), j(oi(!r.isOdd(a)), o)) : j(Uint8Array.of(4), o, r.toBytes(a));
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
	let h = r.mul(r.pow(a.a, gi), _i), g = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(h, g))) throw Error("bad curve params: a or b");
	function _(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return t;
	}
	function y(e) {
		if (!(e instanceof w)) throw Error("Weierstrass Point expected");
	}
	function b(e) {
		if (!c || !c.basises) throw Error("no endo");
		return function(e, t, n) {
			let [[r, i], [a, o]] = t, s = ui(o * e, n), c = ui(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < pi, f = u < pi;
			d && (l = -l), f && (u = -u);
			let p = un(Math.ceil(function(e) {
				let t = 0;
				for (; e > sn; e >>= cn, t += 1);
				return t;
			}(n) / 2)) + mi;
			if (l < pi || l >= p || u < pi || u >= p) throw Error("splitScalar (endomorphism): failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}(e, c.basises, i.ORDER);
	}
	let x = on((e, t) => {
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
	}), S = on((e) => {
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
	function C(e, t, n, i, a) {
		return n = new w(r.mul(n.X, e), n.Y, n.Z), t = dr(i, t), n = dr(a, n), t.add(n);
	}
	class w {
		static BASE = new w(a.Gx, a.Gy, r.ONE);
		static ZERO = new w(r.ZERO, r.ONE, r.ZERO);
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
			if (e instanceof w) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? w.ZERO : new w(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = w.fromAffine(f(v(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return w.fromBytes(k(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return E.createCache(this, e), t || this.multiply(gi), this;
		}
		assertValidity() {
			S(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			y(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new w(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { a: e, b: t } = a, n = r.mul(t, gi), { X: i, Y: o, Z: s } = this, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(i, i), f = r.mul(o, o), p = r.mul(s, s), m = r.mul(i, o);
			return m = r.add(m, m), u = r.mul(i, s), u = r.add(u, u), c = r.mul(e, u), l = r.mul(n, p), l = r.add(c, l), c = r.sub(f, l), l = r.add(f, l), l = r.mul(c, l), c = r.mul(m, c), u = r.mul(n, u), p = r.mul(e, p), m = r.sub(d, p), m = r.mul(e, m), m = r.add(m, u), u = r.add(d, d), d = r.add(u, d), d = r.add(d, p), d = r.mul(d, m), l = r.add(l, d), p = r.mul(o, s), p = r.add(p, p), d = r.mul(p, m), c = r.sub(c, d), u = r.mul(p, f), u = r.add(u, u), u = r.add(u, u), new w(c, l, u);
		}
		add(e) {
			y(e);
			let { X: t, Y: n, Z: i } = this, { X: o, Y: s, Z: c } = e, l = r.ZERO, u = r.ZERO, d = r.ZERO, f = a.a, p = r.mul(a.b, gi), m = r.mul(t, o), h = r.mul(n, s), g = r.mul(i, c), _ = r.add(t, n), v = r.add(o, s);
			_ = r.mul(_, v), v = r.add(m, h), _ = r.sub(_, v), v = r.add(t, i);
			let b = r.add(o, c);
			return v = r.mul(v, b), b = r.add(m, g), v = r.sub(v, b), b = r.add(n, i), l = r.add(s, c), b = r.mul(b, l), l = r.add(h, g), b = r.sub(b, l), d = r.mul(f, v), l = r.mul(p, g), d = r.add(l, d), l = r.sub(h, d), d = r.add(h, d), u = r.mul(l, d), h = r.add(m, m), h = r.add(h, m), g = r.mul(f, g), v = r.mul(p, v), h = r.add(h, g), g = r.sub(m, g), g = r.mul(f, g), v = r.add(v, g), m = r.mul(h, v), u = r.add(u, m), m = r.mul(b, v), l = r.mul(_, l), l = r.sub(l, m), m = r.mul(_, h), d = r.mul(b, d), d = r.add(d, m), new w(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(w.ZERO);
		}
		multiply(e) {
			let { endo: n } = t;
			if (!i.isValidNot0(e)) throw Error("invalid scalar: out of range");
			let r, a, o = (e) => E.cached(this, e, (e) => fr(w, e));
			if (n) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = b(e), { p: l, f: u } = o(i), { p: d, f } = o(c);
				a = u.add(f), r = C(n.beta, l, d, t, s);
			} else {
				let { p: t, f: n } = o(e);
				r = t, a = n;
			}
			return fr(w, [r, a])[0];
		}
		multiplyUnsafe(e) {
			let { endo: n } = t, r = this;
			if (!i.isValid(e)) throw Error("invalid scalar: out of range");
			if (e === pi || r.is0()) return w.ZERO;
			if (e === mi) return r;
			if (E.hasCache(this)) return this.multiply(e);
			if (n) {
				let { k1neg: t, k1: i, k2neg: a, k2: o } = b(e), { p1: s, p2: c } = function(e, t, n, r) {
					let i = t, a = e.ZERO, o = e.ZERO;
					for (; n > xr || r > xr;) n & Sr && (a = a.add(i)), r & Sr && (o = o.add(i)), i = i.double(), n >>= Sr, r >>= Sr;
					return {
						p1: a,
						p2: o
					};
				}(w, r, i, o);
				return C(n.beta, s, c, t, a);
			}
			return E.unsafe(r, e);
		}
		toAffine(e) {
			return x(this, e);
		}
		isTorsionFree() {
			let { isTorsionFree: e } = t;
			return o === mi ? !0 : e ? e(w, this) : E.unsafe(this, s).is0();
		}
		clearCofactor() {
			let { clearCofactor: e } = t;
			return o === mi ? this : e ? e(w, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(o).is0();
		}
		toBytes(e = !0) {
			return Ct(e, "isCompressed"), this.assertValidity(), d(w, this, e);
		}
		toHex(e = !0) {
			return D(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let T = i.BITS, E = new Tr(w, t.endo ? Math.ceil(T / 2) : T);
	return w.BASE.precompute(8), w;
}
function oi(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function si(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function ci(e, t = {}) {
	let { Fn: n } = e, r = t.randomBytes || P, i = Object.assign(si(e.Fp, n), { seed: Cn(n.ORDER) });
	function a(e = r(i.seed)) {
		return wn(v(e, i.seed, "seed"), n.ORDER);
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
	}, l = br(a, o);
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
function li(e, t, n = {}) {
	y(t), an(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	}), n = Object.assign({}, n);
	let r = n.randomBytes || P, i = n.hmac || ((e, n) => ti(t, e, n)), { Fp: a, Fn: o } = e, { ORDER: s, BITS: c } = o, { keygen: l, getPublicKey: u, getSharedSecret: d, utils: f, lengths: p } = ci(e, n), m = {
		prehash: !0,
		lowS: typeof n.lowS != "boolean" || n.lowS,
		format: "compact",
		extraEntropy: !1
	}, h = s * hi < a.ORDER;
	function b(e) {
		return e > s >> mi;
	}
	function x(e, t) {
		if (!o.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function S() {
		if (h) throw Error("\"recovered\" sig type is not supported for cofactor >2 curves");
	}
	function C(e, t) {
		ri(t);
		let n = p.signature;
		return v(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0);
	}
	class w {
		r;
		s;
		recovery;
		constructor(e, t, n) {
			if (this.r = x("r", e), this.s = x("s", t), n != null) {
				if (S(), ![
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
			C(e, t);
			let n;
			if (t === "der") {
				let { r: t, s: n } = fi.toSig(v(e));
				return new w(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = p.signature / 2, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new w(o.fromBytes(i), o.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(k(e), t);
		}
		assertRecovery() {
			let { recovery: e } = this;
			if (e == null) throw Error("invalid recovery id: must be present");
			return e;
		}
		addRecoveryBit(e) {
			return new w(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let { r: n, s: r } = this, i = this.assertRecovery(), c = i === 2 || i === 3 ? n + s : n;
			if (!a.isValid(c)) throw Error("invalid recovery id: sig.r+curve.n != R.x");
			let l = a.toBytes(c), u = e.fromBytes(j(oi(!(i & 1)), l)), d = o.inv(c), f = E(v(t, void 0, "msgHash")), p = o.create(-f * d), m = o.create(r * d), h = e.BASE.multiplyUnsafe(p).add(u.multiplyUnsafe(m));
			if (h.is0()) throw Error("invalid recovery: point at infinify");
			return h.assertValidity(), h;
		}
		hasHighS() {
			return b(this.s);
		}
		toBytes(e = m.format) {
			if (ri(e), e === "der") return k(fi.hexFromSig(this));
			let { r: t, s: n } = this, r = o.toBytes(t), i = o.toBytes(n);
			return e === "recovered" ? (S(), j(Uint8Array.of(this.assertRecovery()), r, i)) : j(r, i);
		}
		toHex(e) {
			return D(this.toBytes(e));
		}
	}
	let T = n.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = en(e), n = e.length * 8 - c;
		return n > 0 ? t >> BigInt(n) : t;
	}, E = n.bits2int_modN || function(e) {
		return o.create(T(e));
	}, ee = un(c);
	function O(e) {
		return function(e, t, n, r) {
			if (!(ln(t) && ln(n) && ln(r) && n <= t && t < r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
		}("num < 2^" + c, e, pi, ee), o.toBytes(e);
	}
	function A(e, n) {
		return v(e, void 0, "message"), n ? v(t(e), void 0, "prehashed message") : e;
	}
	return Object.freeze({
		keygen: l,
		getPublicKey: u,
		getSharedSecret: d,
		utils: f,
		lengths: p,
		Point: e,
		sign: function(n, a, s = {}) {
			let { seed: c, k2sig: l } = function(t, n, i) {
				let { lowS: a, prehash: s, extraEntropy: c } = ii(i, m);
				t = A(t, s);
				let l = E(t), u = o.fromBytes(n);
				if (!o.isValidNot0(u)) throw Error("invalid private key");
				let d = [O(u), O(l)];
				if (c != null && c !== !1) {
					let e = c === !0 ? r(p.secretKey) : c;
					d.push(v(e, void 0, "extraEntropy"));
				}
				let f = j(...d), g = l;
				return {
					seed: f,
					k2sig: function(t) {
						let n = T(t);
						if (!o.isValidNot0(n)) return;
						let r = o.inv(n), i = e.BASE.multiply(n).toAffine(), s = o.create(i.x);
						if (s === pi) return;
						let c = o.create(r * o.create(g + s * u));
						if (c === pi) return;
						let l = (i.x === s ? 0 : 2) | Number(i.y & mi), d = c;
						return a && b(c) && (d = o.neg(c), l ^= 1), new w(s, d, h ? void 0 : l);
					}
				};
			}(n, a, s);
			return function(e, t, n) {
				if (_(e, "hashLen"), _(t, "qByteLen"), typeof n != "function") throw Error("hmacFn must be a function");
				let r = (e) => new Uint8Array(e), i = Uint8Array.of(), a = Uint8Array.of(0), o = Uint8Array.of(1), s = r(e), c = r(e), l = 0, u = () => {
					s.fill(1), c.fill(0), l = 0;
				}, d = (...e) => n(c, j(s, ...e)), f = (e = i) => {
					c = d(a, e), s = d(), e.length !== 0 && (c = d(o, e), s = d());
				}, p = () => {
					if (l++ >= 1e3) throw Error("drbg: tried max amount of iterations");
					let e = 0, n = [];
					for (; e < t;) {
						s = d();
						let t = s.slice();
						n.push(t), e += s.length;
					}
					return j(...n);
				};
				return (e, t) => {
					u(), f(e);
					let n;
					for (; !(n = t(p()));) f();
					return u(), n;
				};
			}(t.outputLen, o.BYTES, i)(c, l).toBytes(s.format);
		},
		verify: function(t, n, r, i = {}) {
			let { lowS: a, prehash: s, format: c } = ii(i, m);
			if (r = v(r, void 0, "publicKey"), n = A(n, s), !g(t)) {
				let e = t instanceof w ? ", use sig.toBytes()" : "";
				throw Error("verify expects Uint8Array signature" + e);
			}
			C(t, c);
			try {
				let i = w.fromBytes(t, c), s = e.fromBytes(r);
				if (a && i.hasHighS()) return !1;
				let { r: l, s: u } = i, d = E(n), f = o.inv(u), p = o.create(d * f), m = o.create(l * f), h = e.BASE.multiplyUnsafe(p).add(s.multiplyUnsafe(m));
				return !h.is0() && o.create(h.x) === l;
			} catch {
				return !1;
			}
		},
		recoverPublicKey: function(e, t, n = {}) {
			let { prehash: r } = ii(n, m);
			return t = A(t, r), w.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
		},
		Signature: w,
		hash: t
	});
}
var ui, di, fi, pi, mi, hi, gi, _i, vi = e(() => {
	ni(), L(), dn(), Er(), ur(), ui = (e, t) => (e + (e >= 0 ? t : -t) / hi) / t, di = class extends Error {
		constructor(e = "") {
			super(e);
		}
	}, fi = {
		Err: di,
		_tlv: {
			encode: (e, t) => {
				let { Err: n } = fi;
				if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
				if (t.length & 1) throw new n("tlv.encode: unpadded data");
				let r = t.length / 2, i = Tt(r);
				if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
				let a = r > 127 ? Tt(i.length / 2 | 128) : "";
				return Tt(e) + a + i + t;
			},
			decode(e, t) {
				let { Err: n } = fi, r = 0;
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
				let { Err: t } = fi;
				if (e < pi) throw new t("integer: negative integers are not allowed");
				let n = Tt(e);
				if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
				return n;
			},
			decode(e) {
				let { Err: t } = fi;
				if (e[0] & 128) throw new t("invalid signature integer: negative");
				if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
				return en(e);
			}
		},
		toSig(e) {
			let { Err: t, _int: n, _tlv: r } = fi, i = v(e, void 0, "signature"), { v: a, l: o } = r.decode(48, i);
			if (o.length) throw new t("invalid signature: left bytes after parsing");
			let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
			if (u.length) throw new t("invalid signature: left bytes after parsing");
			return {
				r: n.decode(s),
				s: n.decode(l)
			};
		},
		hexFromSig(e) {
			let { _tlv: t, _int: n } = fi, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
			return t.encode(48, r);
		}
	}, pi = BigInt(0), mi = BigInt(1), hi = BigInt(2), gi = BigInt(3), _i = BigInt(4);
});
function yi(e) {
	let t = ea.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = pn(pn(pn(u, n, t) * u % t, n, t) * u % t, ra, t) * l % t, f = pn(d, i, t) * d % t, p = pn(f, a, t) * f % t, m = pn(p, s, t) * p % t, h = pn(pn(pn(pn(pn(pn(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, ra, t);
	if (!ia.eql(ia.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
function bi(e, ...t) {
	let n = sa[e];
	if (n === void 0) {
		let t = xt(function(e) {
			return Uint8Array.from(e, (t, n) => {
				let r = t.charCodeAt(0);
				if (t.length !== 1 || r > 127) throw Error(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
				return r;
			});
		}(e));
		n = j(t, t), sa[e] = n;
	}
	return xt(j(n, ...t));
}
function xi(e) {
	let { Fn: t, BASE: n } = aa, r = t.fromBytes(e), i = n.multiply(r);
	return {
		scalar: la(i.y) ? r : t.neg(r),
		bytes: ca(i)
	};
}
function Si(e) {
	let t = ia;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.create(e * e), r = t.create(n * e + BigInt(7)), i = t.sqrt(r);
	la(i) || (i = t.neg(i));
	let a = aa.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
function Ci(...e) {
	return aa.Fn.create(ua(bi("BIP0340/challenge", ...e)));
}
function wi(e) {
	return xi(e).bytes;
}
function Ti(e, t, n = P(32)) {
	let { Fn: r } = aa, i = v(e, void 0, "message"), { bytes: a, scalar: o } = xi(t), s = v(n, 32, "auxRand"), { bytes: c, scalar: l } = xi(bi("BIP0340/nonce", r.toBytes(o ^ ua(bi("BIP0340/aux", s))), a, i)), u = Ci(c, a, i), d = /* @__PURE__ */ new Uint8Array(64);
	if (d.set(c, 0), d.set(r.toBytes(r.create(l + u * o)), 32), !Ei(d, i, a)) throw Error("sign: Invalid signature produced");
	return d;
}
function Ei(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = aa, o = v(e, 64, "signature"), s = v(t, void 0, "message"), c = v(n, 32, "publicKey");
	try {
		let e = Si(ua(c)), t = ua(o.subarray(0, 32));
		if (!r.isValidNot0(t)) return !1;
		let n = ua(o.subarray(32, 64));
		if (!i.isValidNot0(n)) return !1;
		let l = Ci(i.toBytes(t), ca(e), s), u = a.multiplyUnsafe(n).add(e.multiplyUnsafe(i.neg(l))), { x: d, y: f } = u.toAffine();
		return !(u.is0() || !la(f) || d !== t);
	} catch {
		return !1;
	}
}
var ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, da, fa = e(() => {
	St(), L(), Er(), ur(), vi(), dn(), ea = {
		p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
		n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
		h: BigInt(1),
		a: BigInt(0),
		b: BigInt(7),
		Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
		Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
	}, ta = {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
	}, na = BigInt(0), ra = BigInt(2), ia = xn(ea.p, { sqrt: yi }), aa = ai(ea, {
		Fp: ia,
		endo: ta
	}), oa = li(aa, xt), sa = {}, ca = (e) => e.toBytes(!0).slice(1), la = (e) => e % ra === na, ua = en, da = (() => {
		let e = (e = P(48)) => wn(e, ea.n);
		return {
			keygen: br(e, wi),
			getPublicKey: wi,
			sign: Ti,
			verify: Ei,
			Point: aa,
			utils: {
				randomSecretKey: e,
				taggedHash: bi,
				lift_x: Si,
				pointToBytes: ca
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
});
function pa(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function ma(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function ha(e, t, n = "") {
	let r = e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array", i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function ga(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function _a(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function va(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function ya(e, t) {
	if (e.buffer === t.buffer && e.byteOffset < t.byteOffset + t.byteLength && t.byteOffset < e.byteOffset + e.byteLength && e.byteOffset < t.byteOffset) throw Error("complex overlap of input and output is not supported");
}
function ba(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
function xa(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (t.length !== e) throw Error("\"output\" expected Uint8Array of length " + e + ", got: " + t.length);
	if (n && !Sa(t)) throw Error("invalid output, must be aligned");
	return t;
}
function Sa(e) {
	return e.byteOffset % 4 == 0;
}
function Ca(e) {
	return Uint8Array.from(e);
}
var wa, Ta, Ea = e(() => {
	wa = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, Ta = (e, t) => {
		function n(n, ...r) {
			if (ha(n, void 0, "key"), !wa) throw Error("Non little-endian hardware is not yet supported");
			e.nonceLength !== void 0 && ha(r[0], e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
			let i = e.tagLength;
			i && r[1] !== void 0 && ha(r[1], void 0, "AAD");
			let a = t(n, ...r), o = (e, t) => {
				if (t !== void 0) {
					if (e !== 2) throw Error("cipher output not supported");
					ha(t, void 0, "output");
				}
			}, s = !1;
			return {
				encrypt(e, t) {
					if (s) throw Error("cannot encrypt() twice with same key + nonce");
					return s = !0, ha(e), o(a.encrypt.length, t), a.encrypt(e, t);
				},
				decrypt(e, t) {
					if (ha(e), i && e.length < i) throw Error("\"ciphertext\" expected length bigger than tagLength=" + i);
					return o(a.decrypt.length, t), a.decrypt(e, t);
				}
			};
		}
		return Object.assign(n, e), n;
	};
});
function eo(e) {
	if (![
		16,
		24,
		32
	].includes(e.length)) throw Error("\"aes key\" expected Uint8Array of length 16/24/32, got length=" + e.length);
}
function to(e) {
	return e << 1 ^ mo & -(e >> 7);
}
function no(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(t & 1), e = to(e);
	return n;
}
function ro(e, t) {
	if (e.length !== 256) throw Error("Wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map((n, r) => t(e[r])), r = n.map(vo), i = r.map(vo), a = i.map(vo), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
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
function io(e) {
	ha(e);
	let t = e.length;
	eo(e);
	let { sbox2: n } = yo, r = [];
	Sa(e) || r.push(e = Ca(e));
	let i = _a(e), a = i.length, o = (e) => oo(n, e, e, e, e), s = new Uint32Array(t + 28);
	s.set(i);
	for (let e = a; e < s.length; e++) {
		let t = s[e - 1];
		e % a === 0 ? t = o(_o(t)) ^ xo[e / a - 1] : a > 6 && e % a === 4 && (t = o(t)), s[e] = s[e - a] ^ t;
	}
	return va(...r), s;
}
function ao(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function oo(e, t, n, r, i) {
	return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function so(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = yo, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ ao(o, s, t, n, r, i), l = e[c++] ^ ao(o, s, n, r, i, t), u = e[c++] ^ ao(o, s, r, i, t, n), d = e[c++] ^ ao(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ oo(a, t, n, r, i),
		s1: e[c++] ^ oo(a, n, r, i, t),
		s2: e[c++] ^ oo(a, r, i, t, n),
		s3: e[c++] ^ oo(a, i, t, n, r)
	};
}
function co(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = bo, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ ao(o, s, t, i, r, n), l = e[c++] ^ ao(o, s, n, t, i, r), u = e[c++] ^ ao(o, s, r, n, t, i), d = e[c++] ^ ao(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ oo(a, t, i, r, n),
		s1: e[c++] ^ oo(a, n, t, i, r),
		s2: e[c++] ^ oo(a, r, n, t, i),
		s3: e[c++] ^ oo(a, i, r, n, t)
	};
}
function lo(e, t) {
	if (ha(t, 16, "block"), !(e instanceof Uint32Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint32Array")) throw Error("_encryptBlock accepts result of expandKeyLE");
	let n = _a(t), { s0: r, s1: i, s2: a, s3: o } = so(e, n[0], n[1], n[2], n[3]);
	return n[0] = r, n[1] = i, n[2] = a, n[3] = o, t;
}
function uo(e) {
	let t = 0;
	for (let n = po - 1; n >= 0; n--) {
		let r = (e[n] & 128) >>> 7;
		e[n] = e[n] << 1 | t, t = r;
	}
	return t && (e[po - 1] ^= 135), e;
}
function fo(e, t) {
	if (e.length !== t.length) throw Error("xorBlock: blocks must have same length");
	for (let n = 0; n < e.length; n++) e[n] = e[n] ^ t[n];
	return e;
}
var po, mo, ho, go, _o, vo, yo, bo, xo, So, Co, wo, To = e(() => {
	Ea(), po = 16, mo = 283, ho = (() => {
		let e = /* @__PURE__ */ new Uint8Array(256);
		for (let t = 0, n = 1; t < 256; t++, n ^= to(n)) e[t] = n;
		let t = /* @__PURE__ */ new Uint8Array(256);
		t[0] = 99;
		for (let n = 0; n < 255; n++) {
			let r = e[255 - n];
			r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
		}
		return va(e), t;
	})(), go = ho.map((e, t) => ho.indexOf(t)), _o = (e) => e << 24 | e >>> 8, vo = (e) => e << 8 | e >>> 24, yo = ro(ho, (e) => no(e, 3) << 24 | e << 16 | e << 8 | no(e, 2)), bo = ro(go, (e) => no(e, 11) << 24 | no(e, 13) << 16 | no(e, 9) << 8 | no(e, 14)), xo = (() => {
		let e = /* @__PURE__ */ new Uint8Array(16);
		for (let t = 0, n = 1; t < 16; t++, n = to(n)) e[t] = n;
		return e;
	})(), So = Ta({
		blockSize: 16,
		nonceLength: 16
	}, function(e, t, n = {}) {
		let r = !n.disablePadding;
		return {
			encrypt(n, i) {
				let a = io(e), { b: o, o: s, out: c } = function(e, t, n) {
					ha(e);
					let r = e.length, i = r % po;
					if (!t && i !== 0) throw Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
					Sa(e) || (e = Ca(e));
					let a = _a(e);
					if (t) {
						let e = po - i;
						e ||= po, r += e;
					}
					return n = xa(r, n), ya(e, n), {
						b: a,
						o: _a(n),
						out: n
					};
				}(n, r, i), l = t, u = [a];
				Sa(l) || u.push(l = Ca(l));
				let d = _a(l), f = d[0], p = d[1], m = d[2], h = d[3], g = 0;
				for (; g + 4 <= o.length;) f ^= o[g + 0], p ^= o[g + 1], m ^= o[g + 2], h ^= o[g + 3], {s0: f, s1: p, s2: m, s3: h} = so(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
				if (r) {
					let e = function(e) {
						let t = /* @__PURE__ */ new Uint8Array(16), n = _a(t);
						t.set(e);
						let r = po - e.length;
						for (let e = po - r; e < po; e++) t[e] = r;
						return n;
					}(n.subarray(g * 4));
					f ^= e[0], p ^= e[1], m ^= e[2], h ^= e[3], {s0: f, s1: p, s2: m, s3: h} = so(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
				}
				return va(...u), c;
			},
			decrypt(n, i) {
				{
					let e = n;
					if (ha(e), e.length % po !== 0) throw Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + po);
				}
				let a = function(e) {
					let t = io(e), n = t.slice(), r = t.length, { sbox2: i } = yo, { T0: a, T1: o, T2: s, T3: c } = bo;
					for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
					va(t);
					for (let e = 4; e < r - 4; e++) {
						let t = n[e], r = oo(i, t, t, t, t);
						n[e] = a[r & 255] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
					}
					return n;
				}(e), o = t, s = [a];
				Sa(o) || s.push(o = Ca(o));
				let c = _a(o);
				i = xa(n.length, i), Sa(n) || s.push(n = Ca(n)), ya(n, i);
				let l = _a(n), u = _a(i), d = c[0], f = c[1], p = c[2], m = c[3];
				for (let e = 0; e + 4 <= l.length;) {
					let t = d, n = f, r = p, i = m;
					d = l[e + 0], f = l[e + 1], p = l[e + 2], m = l[e + 3];
					let { s0: o, s1: s, s2: c, s3: h } = co(a, d, f, p, m);
					u[e++] = o ^ t, u[e++] = s ^ n, u[e++] = c ^ r, u[e++] = h ^ i;
				}
				return va(...s), function(e, t) {
					if (!t) return e;
					let n = e.length;
					if (!n) throw Error("aes/pcks5: empty ciphertext not allowed");
					let r = e[n - 1];
					if (r <= 0 || r > 16) throw Error("aes/pcks5: wrong padding");
					let i = e.subarray(0, -r);
					for (let t = 0; t < r; t++) if (e[n - t - 1] !== r) throw Error("aes/pcks5: wrong padding");
					return i;
				}(i, r);
			}
		};
	}), Co = class {
		buffer;
		destroyed;
		k1;
		k2;
		xk;
		constructor(e) {
			ha(e), eo(e), this.xk = io(e), this.buffer = /* @__PURE__ */ new Uint8Array(), this.destroyed = !1;
			let t = new Uint8Array(po);
			lo(this.xk, t), this.k1 = uo(t), this.k2 = uo(new Uint8Array(this.k1));
		}
		update(e) {
			let { destroyed: t, buffer: n } = this;
			if (t) throw Error("CMAC instance was destroyed");
			ha(e);
			let r = new Uint8Array(n.length + e.length);
			return r.set(n), r.set(e, n.length), this.buffer = r, this;
		}
		digest() {
			if (this.destroyed) throw Error("CMAC instance was destroyed");
			let { buffer: e } = this, t = e.length, n = Math.ceil(t / po), r;
			n === 0 ? (n = 1, r = !1) : r = t % po === 0;
			let i = (n - 1) * po, a = e.subarray(i), o;
			if (r) o = fo(new Uint8Array(a), this.k1);
			else {
				let e = new Uint8Array(po);
				e.set(a), e[a.length] = 128, o = fo(e, this.k2);
			}
			let s = new Uint8Array(po);
			for (let t = 0; t < n - 1; t++) fo(s, e.subarray(t * po, (t + 1) * po)), lo(this.xk, s);
			return fo(s, o), lo(this.xk, s), va(o), s;
		}
		destroy() {
			let { buffer: e, destroyed: t, xk: n, k1: r, k2: i } = this;
			t || (this.destroyed = !0, va(e, n, r, i));
		}
	}, wo = (e, t) => new Co(e).update(t).digest(), wo.create = (e) => new Co(e);
});
function R(e, t) {
	return e << t | e >>> 32 - t;
}
function Eo(e) {
	return e.byteOffset % 4 == 0;
}
function es(e, t) {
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
	return ma(i), ma(o), pa(a), pa(n), (t, s, c, l, u = 0) => {
		ha(t, void 0, "key"), ha(s, void 0, "nonce"), ha(c, void 0, "data");
		let d = c.length;
		if (l === void 0 && (l = new Uint8Array(d)), ha(l, void 0, "output"), ma(u), u < 0 || u >= cs) throw Error("arx: counter overflow");
		if (l.length < d) throw Error(`arx: output (${l.length}) is shorter than data (${d})`);
		let f = [], p = t.length, m, h;
		if (p === 32) f.push(m = Ca(t)), h = as;
		else if (p === 16 && n) (m = /* @__PURE__ */ new Uint8Array(32)).set(t), m.set(t, 16), h = is, f.push(m);
		else throw ha(t, 32, "arx key"), /* @__PURE__ */ Error("invalid key size");
		Eo(s) || f.push(s = Ca(s));
		let g = _a(m);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			r(h, g, _a(s.subarray(0, 16)), g), s = s.subarray(16);
		}
		let _ = 16 - i;
		if (_ !== s.length) throw Error(`arx: nonce must be ${_} or 16 bytes`);
		if (_ !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, f.push(s);
		}
		let v = _a(s);
		return function(e, t, n, r, i, a, o, s) {
			let c = i.length, l = new Uint8Array(os), u = _a(l), d = Eo(i) && Eo(a), f = d ? _a(i) : ls, p = d ? _a(a) : ls;
			for (let m = 0; m < c; o++) {
				if (e(t, n, r, u, o, s), o >= cs) throw Error("arx: counter overflow");
				let h = Math.min(os, c - m);
				if (d && h === os) {
					let e = m / 4;
					if (m % 4 != 0) throw Error("arx: invalid block position");
					for (let t = 0, n; t < ss; t++) n = e + t, p[n] = f[n] ^ u[t];
					m += os;
				} else {
					for (let e = 0, t; e < h; e++) t = m + e, a[t] = i[t] ^ l[e];
					m += h;
				}
			}
		}(e, h, g, v, c, l, u, o), va(...f), l;
	};
}
var ts, ns, rs, is, as, os, ss, cs, ls, us = e(() => {
	Ea(), ts = (e) => Uint8Array.from(e.split(""), (e) => e.charCodeAt(0)), ns = ts("expand 16-byte k"), rs = ts("expand 32-byte k"), is = _a(ns), as = _a(rs), os = 64, ss = 16, cs = 2 ** 32 - 1, ls = Uint32Array.of();
});
function ds(e, t) {
	return e[t++] & 255 | (e[t++] & 255) << 8;
}
var fs, ps, ms = e(() => {
	Ea(), fs = class {
		blockLen = 16;
		outputLen = 16;
		buffer = /* @__PURE__ */ new Uint8Array(16);
		r = /* @__PURE__ */ new Uint16Array(10);
		h = /* @__PURE__ */ new Uint16Array(10);
		pad = /* @__PURE__ */ new Uint16Array(8);
		pos = 0;
		finished = !1;
		constructor(e) {
			e = Ca(ha(e, 32, "key"));
			let t = ds(e, 0), n = ds(e, 2), r = ds(e, 4), i = ds(e, 6), a = ds(e, 8), o = ds(e, 10), s = ds(e, 12), c = ds(e, 14);
			this.r[0] = t & 8191, this.r[1] = (t >>> 13 | n << 3) & 8191, this.r[2] = (n >>> 10 | r << 6) & 7939, this.r[3] = (r >>> 7 | i << 9) & 8191, this.r[4] = (i >>> 4 | a << 12) & 255, this.r[5] = a >>> 1 & 8190, this.r[6] = (a >>> 14 | o << 2) & 8191, this.r[7] = (o >>> 11 | s << 5) & 8065, this.r[8] = (s >>> 8 | c << 8) & 8191, this.r[9] = c >>> 5 & 127;
			for (let t = 0; t < 8; t++) this.pad[t] = ds(e, 16 + 2 * t);
		}
		process(e, t, n = !1) {
			let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = ds(e, t + 0), _ = ds(e, t + 2), v = ds(e, t + 4), y = ds(e, t + 6), b = ds(e, t + 8), x = ds(e, t + 10), S = ds(e, t + 12), C = ds(e, t + 14), w = i[0] + (g & 8191), T = i[1] + ((g >>> 13 | _ << 3) & 8191), E = i[2] + ((_ >>> 10 | v << 6) & 8191), ee = i[3] + ((v >>> 7 | y << 9) & 8191), D = i[4] + ((y >>> 4 | b << 12) & 8191), O = i[5] + (b >>> 1 & 8191), k = i[6] + ((b >>> 14 | x << 2) & 8191), A = i[7] + ((x >>> 11 | S << 5) & 8191), j = i[8] + ((S >>> 8 | C << 8) & 8191), M = i[9] + (C >>> 5 | r), N = 0, P = N + w * o + 5 * h * T + 5 * m * E + 5 * p * ee + 5 * f * D;
			N = P >>> 13, P &= 8191, P += 5 * d * O + 5 * u * k + 5 * l * A + 5 * c * j + 5 * s * M, N += P >>> 13, P &= 8191;
			let F = N + w * s + T * o + 5 * h * E + 5 * m * ee + 5 * p * D;
			N = F >>> 13, F &= 8191, F += 5 * f * O + 5 * d * k + 5 * u * A + 5 * l * j + 5 * c * M, N += F >>> 13, F &= 8191;
			let I = N + w * c + T * s + E * o + 5 * h * ee + 5 * m * D;
			N = I >>> 13, I &= 8191, I += 5 * p * O + 5 * f * k + 5 * d * A + 5 * u * j + 5 * l * M, N += I >>> 13, I &= 8191;
			let te = N + w * l + T * c + E * s + ee * o + 5 * h * D;
			N = te >>> 13, te &= 8191, te += 5 * m * O + 5 * p * k + 5 * f * A + 5 * d * j + 5 * u * M, N += te >>> 13, te &= 8191;
			let ne = N + w * u + T * l + E * c + ee * s + D * o;
			N = ne >>> 13, ne &= 8191, ne += 5 * h * O + 5 * m * k + 5 * p * A + 5 * f * j + 5 * d * M, N += ne >>> 13, ne &= 8191;
			let re = N + w * d + T * u + E * l + ee * c + D * s;
			N = re >>> 13, re &= 8191, re += O * o + 5 * h * k + 5 * m * A + 5 * p * j + 5 * f * M, N += re >>> 13, re &= 8191;
			let ie = N + w * f + T * d + E * u + ee * l + D * c;
			N = ie >>> 13, ie &= 8191, ie += O * s + k * o + 5 * h * A + 5 * m * j + 5 * p * M, N += ie >>> 13, ie &= 8191;
			let L = N + w * p + T * f + E * d + ee * u + D * l;
			N = L >>> 13, L &= 8191, L += O * c + k * s + A * o + 5 * h * j + 5 * m * M, N += L >>> 13, L &= 8191;
			let ae = N + w * m + T * p + E * f + ee * d + D * u;
			N = ae >>> 13, ae &= 8191, ae += O * l + k * c + A * s + j * o + 5 * h * M, N += ae >>> 13, ae &= 8191;
			let oe = N + w * h + T * m + E * p + ee * f + D * d;
			N = oe >>> 13, oe &= 8191, oe += O * u + k * l + A * c + j * s + M * o, N += oe >>> 13, oe &= 8191, N = (N << 2) + N | 0, N = N + P | 0, P = N & 8191, N >>>= 13, F += N, i[0] = P, i[1] = F, i[2] = I, i[3] = te, i[4] = ne, i[5] = re, i[6] = ie, i[7] = L, i[8] = ae, i[9] = oe;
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
			va(n);
		}
		update(e) {
			ga(this), ha(e), e = Ca(e);
			let { buffer: t, blockLen: n } = this, r = e.length;
			for (let i = 0; i < r;) {
				let a = Math.min(n - this.pos, r - i);
				if (a === n) for (; n <= r - i; i += n) this.process(e, i);
				else t.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
			}
			return this;
		}
		destroy() {
			va(this.h, this.r, this.buffer, this.pad);
		}
		digestInto(e) {
			ga(this), function(e, t) {
				ha(e, void 0, "output");
				let n = t.outputLen;
				if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
			}(e, this), this.finished = !0;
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
	}, ps = function(e) {
		let t = (t, n) => e(n).update(t).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
		return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
	}((e) => new fs(e));
});
function hs(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = n[0], y = n[1], b = n[2], x = o, S = s, C = c, w = l, T = u, E = d, ee = f, D = p, O = m, k = h, A = g, j = _, M = i, N = v, P = y, F = b;
	for (let e = 0; e < a; e += 2) x = x + T | 0, M = R(M ^ x, 16), O = O + M | 0, T = R(T ^ O, 12), x = x + T | 0, M = R(M ^ x, 8), O = O + M | 0, T = R(T ^ O, 7), S = S + E | 0, N = R(N ^ S, 16), k = k + N | 0, E = R(E ^ k, 12), S = S + E | 0, N = R(N ^ S, 8), k = k + N | 0, E = R(E ^ k, 7), C = C + ee | 0, P = R(P ^ C, 16), A = A + P | 0, ee = R(ee ^ A, 12), C = C + ee | 0, P = R(P ^ C, 8), A = A + P | 0, ee = R(ee ^ A, 7), w = w + D | 0, F = R(F ^ w, 16), j = j + F | 0, D = R(D ^ j, 12), w = w + D | 0, F = R(F ^ w, 8), j = j + F | 0, D = R(D ^ j, 7), x = x + E | 0, F = R(F ^ x, 16), A = A + F | 0, E = R(E ^ A, 12), x = x + E | 0, F = R(F ^ x, 8), A = A + F | 0, E = R(E ^ A, 7), S = S + ee | 0, M = R(M ^ S, 16), j = j + M | 0, ee = R(ee ^ j, 12), S = S + ee | 0, M = R(M ^ S, 8), j = j + M | 0, ee = R(ee ^ j, 7), C = C + D | 0, N = R(N ^ C, 16), O = O + N | 0, D = R(D ^ O, 12), C = C + D | 0, N = R(N ^ C, 8), O = O + N | 0, D = R(D ^ O, 7), w = w + T | 0, P = R(P ^ w, 16), k = k + P | 0, T = R(T ^ k, 12), w = w + T | 0, P = R(P ^ w, 8), k = k + P | 0, T = R(T ^ k, 7);
	let I = 0;
	r[I++] = o + x | 0, r[I++] = s + S | 0, r[I++] = c + C | 0, r[I++] = l + w | 0, r[I++] = u + T | 0, r[I++] = d + E | 0, r[I++] = f + ee | 0, r[I++] = p + D | 0, r[I++] = m + O | 0, r[I++] = h + k | 0, r[I++] = g + A | 0, r[I++] = _ + j | 0, r[I++] = i + M | 0, r[I++] = v + N | 0, r[I++] = y + P | 0, r[I++] = b + F | 0;
}
function gs(e, t, n, r) {
	let i = e[0], a = e[1], o = e[2], s = e[3], c = t[0], l = t[1], u = t[2], d = t[3], f = t[4], p = t[5], m = t[6], h = t[7], g = n[0], _ = n[1], v = n[2], y = n[3];
	for (let e = 0; e < 20; e += 2) i = i + c | 0, g = R(g ^ i, 16), f = f + g | 0, c = R(c ^ f, 12), i = i + c | 0, g = R(g ^ i, 8), f = f + g | 0, c = R(c ^ f, 7), a = a + l | 0, _ = R(_ ^ a, 16), p = p + _ | 0, l = R(l ^ p, 12), a = a + l | 0, _ = R(_ ^ a, 8), p = p + _ | 0, l = R(l ^ p, 7), o = o + u | 0, v = R(v ^ o, 16), m = m + v | 0, u = R(u ^ m, 12), o = o + u | 0, v = R(v ^ o, 8), m = m + v | 0, u = R(u ^ m, 7), s = s + d | 0, y = R(y ^ s, 16), h = h + y | 0, d = R(d ^ h, 12), s = s + d | 0, y = R(y ^ s, 8), h = h + y | 0, d = R(d ^ h, 7), i = i + l | 0, y = R(y ^ i, 16), m = m + y | 0, l = R(l ^ m, 12), i = i + l | 0, y = R(y ^ i, 8), m = m + y | 0, l = R(l ^ m, 7), a = a + u | 0, g = R(g ^ a, 16), h = h + g | 0, u = R(u ^ h, 12), a = a + u | 0, g = R(g ^ a, 8), h = h + g | 0, u = R(u ^ h, 7), o = o + d | 0, _ = R(_ ^ o, 16), f = f + _ | 0, d = R(d ^ f, 12), o = o + d | 0, _ = R(_ ^ o, 8), f = f + _ | 0, d = R(d ^ f, 7), s = s + c | 0, v = R(v ^ s, 16), p = p + v | 0, c = R(c ^ p, 12), s = s + c | 0, v = R(v ^ s, 8), p = p + v | 0, c = R(c ^ p, 7);
	let b = 0;
	r[b++] = i, r[b++] = a, r[b++] = o, r[b++] = s, r[b++] = g, r[b++] = _, r[b++] = v, r[b++] = y;
}
function _s(e, t, n, r, i) {
	i !== void 0 && ha(i, void 0, "AAD");
	let a = e(t, n, Ss), o = function(e, t, n) {
		pa(n);
		let r = /* @__PURE__ */ new Uint8Array(16), i = new DataView(r.buffer, r.byteOffset, r.byteLength);
		return i.setBigUint64(0, BigInt(t), n), i.setBigUint64(8, BigInt(e), n), r;
	}(r.length, i ? i.length : 0, !0), s = ps.create(a);
	i && xs(s, i), xs(s, r), s.update(o);
	let c = s.digest();
	return va(a, o), c;
}
var vs, ys, bs, xs, Ss, Cs, ws, Ts = e(() => {
	us(), ms(), Ea(), vs = es(hs, {
		counterRight: !1,
		counterLength: 4,
		allowShortKeys: !1
	}), ys = es(hs, {
		counterRight: !1,
		counterLength: 8,
		extendNonceFn: gs,
		allowShortKeys: !1
	}), bs = /* @__PURE__ */ new Uint8Array(16), xs = (e, t) => {
		e.update(t);
		let n = t.length % 16;
		n && e.update(bs.subarray(n));
	}, Ss = /* @__PURE__ */ new Uint8Array(32), Cs = (e) => (t, n, r) => ({
		encrypt(i, a) {
			let o = i.length;
			(a = xa(o + 16, a, !1)).set(i);
			let s = a.subarray(0, -16);
			e(t, n, s, s, 1);
			let c = _s(e, t, n, s, r);
			return a.set(c, o), va(c), a;
		},
		decrypt(i, a) {
			a = xa(i.length - 16, a, !1);
			let o = i.subarray(0, -16), s = i.subarray(-16), c = _s(e, t, n, o, r);
			if (!ba(s, c)) throw Error("invalid tag");
			return a.set(i.subarray(0, -16)), e(t, n, a, a, 1), va(c), a;
		}
	}), Ta({
		blockSize: 64,
		nonceLength: 12,
		tagLength: 16
	}, Cs(vs)), ws = Ta({
		blockSize: 64,
		nonceLength: 24,
		tagLength: 16
	}, Cs(ys));
});
function Es(e, t, n) {
	return y(e), n === void 0 && (n = new Uint8Array(e.outputLen)), ti(e, n, t);
}
function ec(e, t, n, r = 32) {
	y(e), _(r, "length");
	let i = e.outputLen;
	if (r > 255 * i) throw Error("Length must be <= 255*HashLen");
	let a = Math.ceil(r / i);
	n === void 0 ? n = nc : v(n, void 0, "info");
	let o = new Uint8Array(a * i), s = ti.create(e, t), c = s._cloneInto(), l = new Uint8Array(s.outputLen);
	for (let e = 0; e < a; e++) tc[0] = e + 1, c.update(e === 0 ? nc : l).update(n).update(tc).digestInto(l), o.set(l, i * e), s._cloneInto(c);
	return s.destroy(), c.destroy(), S(l, tc), o.slice(0, r);
}
var tc, nc, rc = e(() => {
	ni(), L(), tc = Uint8Array.of(0), nc = Uint8Array.of();
});
function ic(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function ac(e, t) {
	let [n, r] = sc(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at);
	return r || e.splice(n, 0, t), e;
}
function oc(e, t) {
	let [n, r] = sc(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at);
	return r || e.splice(n, 0, t), e;
}
function sc(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
function cc(e, t) {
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
function lc(e, t) {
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
function uc(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
function dc(e) {
	if (!df(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !uc(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function fc(e) {
	return D(xt(lf.encode(function(e) {
		if (!dc(e)) throw Error("can't serialize event with wrong or missing properties");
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
function pc(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function mc(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function hc(e) {
	return 2e4 <= e && e < 3e4;
}
function gc(e) {
	return 3e4 <= e && e < 4e4;
}
function _c(e) {
	return pc(e) ? "regular" : mc(e) ? "replaceable" : hc(e) ? "ephemeral" : gc(e) ? "parameterized" : "unknown";
}
function vc(e, t) {
	let n = t instanceof Array ? t : [t];
	return dc(e) && n.includes(e.kind) || !1;
}
function yc(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function bc(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function xc(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function Sc(e, t) {
	return t === yc(e, "id");
}
function Cc(e, t) {
	return t === yc(e, "pubkey");
}
function wc(e, t) {
	return t === bc(e, "kind");
}
function Tc(e, t) {
	return {
		kind: a_,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
function Ec(e) {
	try {
		return e.startsWith("nostr:") && (e = e.substring(6)), el(e);
	} catch {
		return {
			type: "invalid",
			data: null
		};
	}
}
function el(e) {
	let { prefix: t, words: n } = nt.decode(e, C0), r = new Uint8Array(nt.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = tl(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: D(e[0][0]),
					relays: e[1] ? e[1].map((e) => cf.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = tl(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: D(e[0][0]),
					relays: e[1] ? e[1].map((e) => cf.decode(e)) : [],
					author: e[2]?.[0] ? D(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(D(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = tl(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: cf.decode(e[0][0]),
					pubkey: D(e[2][0]),
					kind: parseInt(D(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => cf.decode(e)) : []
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
			data: D(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function tl(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function nl(e) {
	return ol("nsec", e);
}
function rl(e) {
	return ol("npub", k(e));
}
function il(e) {
	return ol("note", k(e));
}
function al(e, t) {
	let n = nt.toWords(t);
	return nt.encode(e, n, C0);
}
function ol(e, t) {
	return al(e, t);
}
function sl(e) {
	return al("nprofile", ul({
		0: [k(e.pubkey)],
		1: (e.relays || []).map((e) => lf.encode(e))
	}));
}
function cl(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = t & 255, n)), al("nevent", ul({
		0: [k(e.id)],
		1: (e.relays || []).map((e) => lf.encode(e)),
		2: e.author ? [k(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function ll(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), al("naddr", ul({
		0: [lf.encode(e.identifier)],
		1: (e.relays || []).map((e) => lf.encode(e)),
		2: [k(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function ul(e) {
	let t = [];
	return Object.entries(e).reverse().forEach(([e, n]) => {
		n.forEach((n) => {
			if (n.length > 255) throw Error(`TLV ${e} value is too long (${n.length} bytes, max 255)`);
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), j(...t);
}
function dl(e, t, n) {
	let r = e instanceof Uint8Array ? e : k(e), i = pl(oa.getSharedSecret(r, k("02" + t))), a = Uint8Array.from(P(16)), o = lf.encode(n), s = So(i, a).encrypt(o);
	return `${Ee.encode(new Uint8Array(s))}?iv=${Ee.encode(new Uint8Array(a.buffer))}`;
}
function fl(e, t, n) {
	let r = e instanceof Uint8Array ? e : k(e), [i, a] = n.split("?iv="), o = pl(oa.getSharedSecret(r, k("02" + t))), s = Ee.decode(a), c = Ee.decode(i), l = So(o, s).decrypt(c);
	return cf.decode(l);
}
function pl(e) {
	return e.slice(1, 33);
}
function ml(e) {
	nv = e;
}
async function hl(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${t}`, r = await nv(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function gl(e) {
	let t = e.match(ev);
	if (!t) return null;
	let [, n = "_", r] = t;
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${n}`, t = await nv(e, { redirect: "manual" });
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
async function _l(e, t) {
	let n = await gl(t);
	return n ? n.pubkey === e : !1;
}
function vl(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: [],
		quotes: []
	}, n, r;
	for (let i = e.tags.length - 1; i >= 0; i--) {
		let a = e.tags[i];
		if (a[0] === "e" && a[1] && uc(a[1])) {
			let [e, i, o, s, c] = a, l = {
				id: i,
				relays: o ? [o] : [],
				author: c && uc(c) ? c : void 0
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
			if (a[0] === "q" && a[1] && uc(a[1])) {
				let [e, n, r] = a;
				t.quotes.push({
					id: n,
					relays: r ? [r] : []
				});
			}
			a[0] === "p" && a[1] && uc(a[1]) && t.profiles.push({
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
function yl(e) {
	av = e;
}
async function bl(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
function xl(e) {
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
function Sl(e) {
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
function Cl(e, t, n = {}) {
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
		let a = xt(lf.encode(JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		])));
		if (Sl(a) >= t) {
			e.id = D(a);
			break;
		}
	}
	return e;
}
function wl(e, t) {
	let n = oa.getSharedSecret(e, k("02" + t)).subarray(1, 33);
	return Es(xt, n, lf.encode("nip44-v2"));
}
function Tl(e, t) {
	let n = ec(xt, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function El(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function eu(e) {
	let t = lf.encode(e), n = t.length;
	if (n < uv || n > dv) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	return j(n >= fv ? j(new Uint8Array([0, 0]), function(e) {
		if (!Number.isSafeInteger(e) || e < fv || e > dv) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !1), t;
	}(n)) : function(e) {
		if (!Number.isSafeInteger(e) || e < uv || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
		let t = /* @__PURE__ */ new Uint8Array(2);
		return new DataView(t.buffer).setUint16(0, e, !1), t;
	}(n), t, new Uint8Array(El(n) - n));
}
function tu(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < fv) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < uv || r > dv || a.length !== r || e.length !== i + El(r)) throw Error("invalid padding");
	return cf.decode(a);
}
function nu(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = j(n, t);
	return ti(xt, e, r);
}
function ru(e, t, n = P(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = Tl(t, n), o = eu(e), s = vs(r, i, o), c = nu(a, s, n);
	return Ee.encode(j(new Uint8Array([2]), n, s, c));
}
function iu(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length, n;
		if (t < 132) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		try {
			n = Ee.decode(e);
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
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = Tl(t, n);
	if (!ba(nu(s, r, n), i)) throw Error("invalid MAC");
	return tu(vs(a, o, r));
}
function au(e, t) {
	let n = {
		created_at: hv(),
		content: "",
		tags: [],
		...e,
		pubkey: hf(t)
	};
	return n.id = fc(n), n;
}
function ou(e, t, n) {
	return gf({
		kind: ap,
		content: vv(e, t, n),
		created_at: gv(),
		tags: []
	}, t);
}
function su(e, t) {
	let n = mf();
	return gf({
		kind: Ep,
		content: vv(e, n, t),
		created_at: gv(),
		tags: [["p", t]]
	}, n);
}
function cu(e, t, n) {
	return su(ou(au(e, t), t, n), n);
}
function lu(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = hf(t), i = au(e, t), a = [su(ou(i, t, r), r)];
	return n.forEach((e) => {
		a.push(su(ou(i, t, e), e));
	}), a;
}
function uu(e, t) {
	if (e.kind !== Ep) throw Error(`unexpected wrap kind ${e.kind}, expected ${Ep}`);
	let n = yv(e, t);
	if (n.kind !== ap) throw Error(`unexpected seal kind ${n.kind}, expected ${ap}`);
	if (!_f(n)) throw Error("seal signature is invalid");
	let r = yv(n, t);
	if (r.pubkey !== n.pubkey) throw Error(`rumor pubkey ${r.pubkey} does not match seal pubkey ${n.pubkey}`);
	return r;
}
function du(e, t) {
	let n = [];
	return e.forEach((e) => {
		try {
			n.push(uu(e, t));
		} catch {}
	}), n.sort((e, t) => e.created_at - t.created_at), n;
}
function fu(e, t, n, r, i, a) {
	return cu(function(e, t, n, r, i) {
		let a = {
			created_at: i ?? Math.ceil(Date.now() / 1e3),
			kind: op,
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
function pu(e, t, n, r, i, a) {
	if (!t || t.length === 0) throw Error("At least one recipient is required.");
	let o = hf(e), s = a ?? Math.ceil(Date.now() / 1e3);
	return [{ publicKey: o }, ...t].map((t) => fu(e, t, n, r, i, s));
}
function mu(e, t, n, r) {
	let i, a = [
		...e.tags ?? [],
		[
			"e",
			t.id,
			n
		],
		["p", t.pubkey]
	];
	return t.kind === bf ? i = Tf : (i = cp, a.push(["k", String(t.kind)])), gf({
		kind: i,
		tags: a,
		content: e.content === "" || t.tags?.find((e) => e[0] === "-") ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function hu(e) {
	if (![Tf, cp].includes(e.kind)) return;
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
function gu(e, { skipVerification: t } = {}) {
	let n = hu(e), r;
	if (n !== void 0 && e.content !== "") {
		try {
			r = JSON.parse(e.content);
		} catch {
			return;
		}
		if (r.id === n.id && (t || _f(r))) return r;
	}
}
function _u(e) {
	return typeof e == "string" && RegExp(`^${wv.source}$`).test(e);
}
function vu(e) {
	let t = e.match(RegExp(`^${wv.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: el(t[1])
	};
}
function yu(e) {
	if (e) return /^\d+$/.test(e) ? parseInt(e, 10) : e;
}
function bu(e, t) {
	let n = e.indexOf(":"), r = e.indexOf(":", n + 1);
	if (n === -1 || r === -1) return;
	let i = parseInt(e.slice(0, n), 10);
	if (Number.isNaN(i)) return;
	let a = e.slice(n + 1, r);
	if (uc(a)) return {
		kind: i,
		pubkey: a,
		identifier: e.slice(r + 1),
		relays: t ? [t] : []
	};
}
function xu(e) {
	switch (e[0]) {
		case "E":
		case "e": return !e[1] || !uc(e[1]) ? void 0 : {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && uc(e[3]) ? e[3] : void 0
		};
		case "A":
		case "a": return e[1] ? bu(e[1], e[2]) : void 0;
		case "I":
		case "i": return e[1] ? {
			value: e[1],
			hint: e[2]
		} : void 0;
	}
}
function Su(e) {
	if (e[1]) {
		if (e[1].includes(":")) return bu(e[1], e[2]);
		if (uc(e[1])) return {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && uc(e[3]) ? e[3] : void 0
		};
	}
}
function Cu(e) {
	return e.findLast((e) => e.tagName === "A" || e.tagName === "a")?.pointer || e.findLast((e) => e.tagName === "I" || e.tagName === "i")?.pointer || e.findLast((e) => e.tagName === "E" || e.tagName === "e")?.pointer;
}
function wu(e, t) {
	if (!e || !("id" in e) || !e.author) return;
	let n = t.find((t) => t.pubkey === e.author);
	!n || !n.relays || (e.relays ||= [], n.relays.forEach((t) => {
		e.relays.indexOf(t) === -1 && e.relays.push(t);
	}), n.relays = e.relays);
}
function Tu(e) {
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
		let e = xu(i);
		e && n.push({
			tagName: i[0],
			pointer: e
		});
	} else if ((i[0] === "e" || i[0] === "a" || i[0] === "i") && i[1]) {
		let e = xu(i);
		e && r.push({
			tagName: i[0],
			pointer: e
		});
	} else if (i[0] === "K") t.rootKind = yu(i[1]);
	else if (i[0] === "k") t.replyKind = yu(i[1]);
	else if (i[0] === "q") {
		let e = Su(i);
		e && t.quotes.push(e);
	} else (i[0] === "P" || i[0] === "p") && i[1] && uc(i[1]) && t.profiles.push({
		pubkey: i[1],
		relays: i[2] ? [i[2]] : []
	});
	return t.root = Cu(n), t.reply = Cu(r), wu(t.root, t.profiles), wu(t.reply, t.profiles), t.quotes.forEach((e) => wu(e, t.profiles)), t;
}
function Eu(e, t, n) {
	let r = t.tags.filter((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p"));
	return gf({
		...e,
		kind: Ef,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function ed(e) {
	if (e.kind !== Ef) return;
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
function td(e, t) {
	let n = e.slice(t).search(/\s/), r = n === -1 ? e.length : t + n;
	return r - e.slice(t, r).match(/[.,]*[^\w\/]?[.,]*$/)[0].length;
}
function* nd(e) {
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
			if (o === 0 || e[o - 1].match(ty)) {
				let t = e.slice(o + 1, o + ny).match(ty), a = t ? o + 1 + t.index : n;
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
				let t = e.slice(a + 60).match(ty), o = t ? a + 60 + t.index : n;
				try {
					let t, { data: n, type: s } = el(e.slice(a + 1, o));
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
				let t = td(e, a + 4), n = e[a - 1] === "s" ? 5 : 4;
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
			if (e.slice(a - 3, a) === "wss" || e.slice(a - 2, a) === "ws") {
				let t = td(e, a + 4), n = e[a - 1] === "s" ? 3 : 2;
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
function* rd(e) {
	let t = e.matchAll(dy());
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
function id(e, t) {
	return e.replaceAll(dy(), (e, n) => t({
		shortcode: e,
		name: n
	}));
}
function ad(e) {
	py = e;
}
async function od(e, t, n) {
	try {
		return await (await py(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
function sd(e) {
	let { host: t, pathname: n, searchParams: r } = new URL(e), i = n || t, a = r.getAll("relay"), o = r.get("secret");
	if (!i || a.length === 0 || !o) throw Error("invalid connection string");
	return {
		pubkey: i,
		relay: a[0],
		relays: a,
		secret: o
	};
}
async function cd(e, t, n) {
	let r = dl(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	})), i = {
		kind: o_,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	};
	return gf(i, t);
}
function ld(e) {
	return e = e.trim().toLowerCase(), e = e.normalize("NFKC"), Array.from(e).map((e) => (/* @__PURE__ */ RegExp("\\p{Letter}", "u")).test(e) || (/* @__PURE__ */ RegExp("\\p{Number}", "u")).test(e) ? e : "-").join("");
}
function ud(e) {
	_y = e;
}
async function dd(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (r) {
			let [e, n] = r.split("@");
			t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
		} else if (n) {
			let { words: e } = nt.decode(n, 1e3), r = nt.fromWords(e);
			t = cf.decode(r);
		} else return null;
		let i = await (await _y(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function fd(e) {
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
		if (t.tags.push(["e", e.event.id]), mc(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (gc(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function pd(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!dc(t)) return "Zap request is not a valid Nostr event.";
	if (!_f(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!uc(n[1])) return "Zap request 'p' tag is not valid hex.";
	if (t.tags.filter(([e]) => e === "p").length > 1) return "Zap request has more than one 'p' tag.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !uc(r[1]) ? "Zap request 'e' tag is not valid hex." : t.tags.filter(([e]) => e === "e").length > 1 ? "Zap request has more than one 'e' tag." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function md({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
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
function hd(e) {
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
function gd(e) {
	let t = 0;
	for (;;) {
		if (e.length === 0) throw Error("parse ends prematurely");
		let n = e.shift();
		if (t = t << 7 | n & 127, !(n & 128)) break;
	}
	return t;
}
function _d(e) {
	if (e === 0) return new Cy(new Uint8Array([0]));
	let t = [];
	for (; e !== 0;) t.push(e & 127), e >>>= 7;
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new Cy(new Uint8Array(t));
}
function vd(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
function yd(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function bd(e, t) {
	return e.timestamp === t.timestamp ? yd(e.id, t.id) : e.timestamp - t.timestamp;
}
async function xd(e, t, n, r = !1, i) {
	let a = {
		kind: u_,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", tf(i)]);
	let o = await n(a);
	return (r ? n2 : "") + Ee.encode(lf.encode(JSON.stringify(o)));
}
async function Sd(e, t, n) {
	return await rf(await Cd(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function Cd(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(n2, "");
	let t = cf.decode(Ee.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function wd(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function Td(e) {
	return e.kind === u_;
}
function Ed(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function ef(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function tf(e) {
	return D(xt(lf.encode(JSON.stringify(e))));
}
function nf(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = tf(t);
	return n.length > 0 && n[1] === r;
}
async function rf(e, t, n, r) {
	if (!_f(e)) throw Error("Invalid nostr event, signature invalid");
	if (!Td(e)) throw Error("Invalid nostr event, kind invalid");
	if (!wd(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!Ed(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!ef(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !nf(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
var af, of, sf, cf, lf, uf, df, ff, pf, mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef, ep, tp, np, rp, ip, ap, op, sp, cp, lp, up, dp, fp, pp, mp, hp, gp, _p, vp, yp, bp, xp, Sp, Cp, wp, Tp, Ep, em, tm, nm, rm, im, am, om, sm, cm, lm, um, dm, fm, pm, mm, hm, gm, _m, vm, ym, bm, xm, Sm, Cm, wm, Tm, Em, eh, th, nh, rh, ih, ah, oh, sh, ch, lh, uh, dh, fh, ph, mh, hh, gh, _h, vh, yh, bh, xh, Sh, Ch, wh, Th, Eh, eg, tg, ng, rg, ig, ag, og, sg, cg, lg, ug, dg, fg, pg, mg, hg, gg, _g, vg, yg, bg, xg, Sg, Cg, wg, Tg, Eg, e_, t_, n_, r_, i_, a_, o_, s_, c_, l_, u_, d_, f_, p_, m_, h_, g_, __, v_, y_, b_, x_, S_, C_, w_, T_, E_, e1, t1, n1, r1, i1, a1, o1, s1, c1, l1, u1, d1, f1, p1, m1, h1, g1, _1, v1, y1, b1, x1, S1, C1, w1, T1, E1, e0, t0, n0, r0, i0, a0, o0, s0, c0, l0, u0, d0, f0, p0, m0, h0, g0, _0, v0, y0, b0, x0, S0, C0, w0, T0, E0, ev, tv, nv, rv, iv, av, ov, sv, cv, lv, uv, dv, fv, pv, mv, hv, gv, _v, vv, yv, bv, xv, Sv, Cv, wv, Tv, Ev, ey, ty, ny, ry, iy, ay, oy, sy, cy, ly, uy, dy, fy, py, my, hy, gy, _y, vy, yy, by, xy, Sy, Cy, wy, Ty, Ey, e2, t2, n2, r2 = e(() => {
	fa(), L(), L(), St(), L(), rt(), L(), fa(), To(), rt(), L(), St(), Ts(), Ea(), fa(), rc(), ni(), St(), L(), rt(), rt(), L(), St(), St(), L(), rt(), af = Object.defineProperty, of = (e, t) => {
		for (var n in t) af(e, n, {
			get: t[n],
			enumerable: !0
		});
	}, sf = {}, of(sf, {
		binarySearch: () => sc,
		bytesToHex: () => D,
		hexToBytes: () => k,
		insertEventIntoAscendingList: () => oc,
		insertEventIntoDescendingList: () => ac,
		isHex32: () => uc,
		mergeReverseSortedLists: () => lc,
		mergeSortedLists: () => cc,
		normalizeURL: () => ic,
		utf8Decoder: () => cf,
		utf8Encoder: () => lf
	}), cf = new TextDecoder("utf-8"), lf = new TextEncoder(), uf = Symbol("verified"), df = (e) => e instanceof Object, ff = class {
		generateSecretKey() {
			return da.utils.randomSecretKey();
		}
		getPublicKey(e) {
			return D(da.getPublicKey(e));
		}
		finalizeEvent(e, t) {
			return e.pubkey = D(da.getPublicKey(t)), e.id = fc(e), e.sig = D(da.sign(k(fc(e)), t)), e[uf] = !0, e;
		}
		verifyEvent(e) {
			if (typeof e[uf] == "boolean") return e[uf];
			try {
				let t = fc(e);
				if (t !== e.id) return e[uf] = !1, !1;
				let n = da.verify(k(e.sig), k(t), k(e.pubkey));
				return e[uf] = n, n;
			} catch {
				return e[uf] = !1, !1;
			}
		}
	}, pf = new ff(), mf = pf.generateSecretKey, hf = pf.getPublicKey, gf = pf.finalizeEvent, _f = pf.verifyEvent, vf = {}, of(vf, {
		AIEmbeddings: () => Sm,
		AppCurationSet: () => o1,
		Application: () => i1,
		AuthoredPodcasts: () => Sg,
		BadgeAward: () => ep,
		BadgeDefinition: () => y_,
		Bid: () => Cp,
		BidConfirmation: () => wp,
		BlobsAuth: () => l_,
		BlockedRelaysList: () => ig,
		BlossomServerList: () => _g,
		BookmarkList: () => tg,
		Bookmarksets: () => m_,
		Calendar: () => C1,
		CalendarEventRSVP: () => w1,
		CashuMintAnnouncement: () => c0,
		CashuWalletEvent: () => r_,
		CashuWalletHistory: () => sh,
		CashuWalletTokens: () => oh,
		ChannelCreation: () => mp,
		ChannelHideMessage: () => _p,
		ChannelMessage: () => gp,
		ChannelMetadata: () => hp,
		ChannelMuteUser: () => vp,
		ChatMessage: () => tp,
		Chess: () => bp,
		ClassifiedListing: () => f1,
		ClientAuth: () => a_,
		CodeSnippet: () => sm,
		CoinjoinPool: () => Tm,
		Comment: () => nm,
		CommunitiesList: () => ng,
		CommunityDefinition: () => i0,
		CommunityPostApproval: () => th,
		ConferenceEvent: () => l1,
		Contacts: () => Sf,
		CreateOrUpdateProduct: () => S_,
		CreateOrUpdateStall: () => x_,
		CuratedVideoSets: () => g_,
		Curationsets: () => h_,
		Date: () => x1,
		DecoupledEncryptionKeyDistribution: () => eh,
		DecoupledKeyAnnouncement: () => mg,
		DecoupledKeyClientAnnouncement: () => Em,
		DirectMessageRelaysList: () => hg,
		DraftClassifiedListing: () => p1,
		DraftEvent: () => v1,
		DraftLong: () => E_,
		Emojisets: () => e1,
		EncryptedDirectMessage: () => Cf,
		EventDeletion: () => wf,
		FavoriteFollowSets: () => fg,
		FavoritePodcasts: () => gg,
		FavoriteRelays: () => sg,
		FedimintAnnouncement: () => l0,
		Feed: () => b1,
		FileMessage: () => sp,
		FileMetadata: () => em,
		FileServerPreference: () => vg,
		Followsets: () => d_,
		ForumThread: () => rp,
		GenericRepost: () => cp,
		Genericlists: () => f_,
		GeocacheListing: () => o0,
		GeocacheLog: () => ch,
		GeocacheLogEntry: () => s0,
		GeocacheProofOfFind: () => lh,
		GiftWrap: () => Ep,
		GitPullRequest: () => lm,
		GitPullRequestUpdate: () => um,
		GoodWikiAuthorList: () => yg,
		GoodWikiRelayList: () => bg,
		GroupMetadata: () => d0,
		HTTPAuth: () => u_,
		Handlerinformation: () => e0,
		Handlerrecommendation: () => E1,
		Highlights: () => wh,
		InteractiveRoom: () => c1,
		InterestsList: () => lg,
		Interestsets: () => b_,
		Issue: () => dm,
		JobFeedback: () => ih,
		JobRequest: () => nh,
		JobResult: () => rh,
		Label: () => bm,
		LegacyNsiteFile: () => n0,
		LightningPubRPC: () => i_,
		LinkSet: () => y1,
		LiveChatMessage: () => om,
		LiveEvent: () => s1,
		LongFormArticle: () => T_,
		MarketplaceUI: () => C_,
		MediaFollows: () => dg,
		MediaStarterPacks: () => _0,
		MergeRequests: () => xp,
		Metadata: () => yf,
		ModularArticleContent: () => n1,
		ModularArticleHeader: () => t1,
		MuteSets: () => __,
		Mutelist: () => Th,
		NWCWalletInfo: () => t_,
		NWCWalletRequest: () => o_,
		NWCWalletResponse: () => s_,
		NormalVideo: () => dp,
		NostrConnect: () => c_,
		NsiteNamed: () => a0,
		NsiteRoot: () => n_,
		NutZap: () => bh,
		NutZapInfo: () => ug,
		OpenTimestamps: () => Tp,
		Patch: () => cm,
		PeerToPeerOrderEvents: () => u0,
		Photo: () => up,
		Pinlist: () => Eh,
		PodcastEpisode: () => yp,
		PodcastMetadata: () => xg,
		Poll: () => tm,
		PollResponse: () => Sp,
		PrivateDirectMessage: () => op,
		PrivateEventRelayList: () => cg,
		ProblemTracker: () => _m,
		ProductSoldAsAuction: () => w_,
		ProfileBadges: () => v_,
		ProxyAnnouncement: () => Eg,
		PublicChatsList: () => rg,
		PublicMessage: () => pp,
		Reaction: () => Ef,
		ReactionToWebsite: () => lp,
		RecommendRelay: () => xf,
		Redirects: () => _1,
		RelayDiscovery: () => a1,
		RelayList: () => eg,
		RelayMonitorAnnouncement: () => Cg,
		RelayReview: () => T1,
		RelayReviews: () => xm,
		Relaysets: () => p_,
		ReleaseArtifactSets: () => r1,
		Reply: () => fm,
		Report: () => vm,
		Reporting: () => ym,
		RepositoryAnnouncement: () => m1,
		RepositoryState: () => h1,
		Repost: () => Tf,
		ReservedCashuWalletTokens: () => ah,
		RoomPresence: () => wg,
		Scroll: () => im,
		Seal: () => ap,
		SearchRelaysList: () => ag,
		ShortTextNote: () => bf,
		ShortVideo: () => fp,
		SimpleGroupAdmins: () => f0,
		SimpleGroupCreateGroup: () => mh,
		SimpleGroupCreateInvite: () => gh,
		SimpleGroupDeleteEvent: () => ph,
		SimpleGroupDeleteGroup: () => hh,
		SimpleGroupEditMetadata: () => fh,
		SimpleGroupJoinRequest: () => _h,
		SimpleGroupLeaveRequest: () => vh,
		SimpleGroupList: () => og,
		SimpleGroupLiveKitParticipants: () => h0,
		SimpleGroupMembers: () => p0,
		SimpleGroupPutUser: () => uh,
		SimpleGroupRemoveUser: () => dh,
		SimpleGroupReply: () => ip,
		SimpleGroupRoles: () => m0,
		SimpleGroupThreadedReply: () => np,
		SlideSet: () => d1,
		SoftwareApplication: () => t0,
		StarterPacks: () => g0,
		StatusApplied: () => mm,
		StatusClosed: () => hm,
		StatusDraft: () => gm,
		StatusOpen: () => pm,
		TidalLogin: () => xh,
		Time: () => S1,
		Torrent: () => Cm,
		TorrentComment: () => wm,
		TransportMethodAnnouncement: () => e_,
		UserEmojiList: () => pg,
		UserGraspList: () => Tg,
		UserStatuses: () => u1,
		VideoViewEvent: () => r0,
		Voice: () => rm,
		VoiceComment: () => am,
		WebBookmarks: () => v0,
		WikiArticle: () => g1,
		Zap: () => Ch,
		ZapGoal: () => yh,
		ZapRequest: () => Sh,
		classifyKind: () => _c,
		isAddressableKind: () => gc,
		isEphemeralKind: () => hc,
		isKind: () => vc,
		isRegularKind: () => pc,
		isReplaceableKind: () => mc
	}), yf = 0, bf = 1, xf = 2, Sf = 3, Cf = 4, wf = 5, Tf = 6, Ef = 7, ep = 8, tp = 9, np = 10, rp = 11, ip = 12, ap = 13, op = 14, sp = 15, cp = 16, lp = 17, up = 20, dp = 21, fp = 22, pp = 24, mp = 40, hp = 41, gp = 42, _p = 43, vp = 44, yp = 54, bp = 64, xp = 818, Sp = 1018, Cp = 1021, wp = 1022, Tp = 1040, Ep = 1059, em = 1063, tm = 1068, nm = 1111, rm = 1222, im = 1227, am = 1244, om = 1311, sm = 1337, cm = 1617, lm = 1618, um = 1619, dm = 1621, fm = 1622, pm = 1630, mm = 1631, hm = 1632, gm = 1633, _m = 1971, ym = vm = 1984, bm = 1985, xm = 1986, Sm = 1987, Cm = 2003, wm = 2004, Tm = 2022, Em = 4454, eh = 4455, th = 4550, nh = 5999, rh = 6999, ih = 7e3, ah = 7374, oh = 7375, sh = 7376, ch = 7516, lh = 7517, uh = 9e3, dh = 9001, fh = 9002, ph = 9005, mh = 9007, hh = 9008, gh = 9009, _h = 9021, vh = 9022, yh = 9041, bh = 9321, xh = 9467, Sh = 9734, Ch = 9735, wh = 9802, Th = 1e4, Eh = 10001, eg = 10002, tg = 10003, ng = 10004, rg = 10005, ig = 10006, ag = 10007, og = 10009, sg = 10012, cg = 10013, lg = 10015, ug = 10019, dg = 10020, fg = 10021, pg = 10030, mg = 10044, hg = 10050, gg = 10054, _g = 10063, vg = 10096, yg = 10101, bg = 10102, xg = 10154, Sg = 10164, Cg = 10166, wg = 10312, Tg = 10317, Eg = 10377, e_ = 11111, t_ = 13194, n_ = 15128, r_ = 17375, i_ = 21e3, a_ = 22242, o_ = 23194, s_ = 23195, c_ = 24133, l_ = 24242, u_ = 27235, d_ = 3e4, f_ = 30001, p_ = 30002, m_ = 30003, h_ = 30004, g_ = 30005, __ = 30007, v_ = 30008, y_ = 30009, b_ = 30015, x_ = 30017, S_ = 30018, C_ = 30019, w_ = 30020, T_ = 30023, E_ = 30024, e1 = 30030, t1 = 30040, n1 = 30041, r1 = 30063, i1 = 30078, a1 = 30166, o1 = 30267, s1 = 30311, c1 = 30312, l1 = 30313, u1 = 30315, d1 = 30388, f1 = 30402, p1 = 30403, m1 = 30617, h1 = 30618, g1 = 30818, _1 = 30819, v1 = 31234, y1 = 31388, b1 = 31890, x1 = 31922, S1 = 31923, C1 = 31924, w1 = 31925, T1 = 31987, E1 = 31989, e0 = 31990, t0 = 32267, n0 = 34128, r0 = 34237, i0 = 34550, a0 = 35128, o0 = 37515, s0 = 37516, c0 = 38172, l0 = 38173, u0 = 38383, d0 = 39e3, f0 = 39001, p0 = 39002, m0 = 39003, h0 = 39004, g0 = 39089, _0 = 39092, v0 = 39701, y0 = {}, of(y0, {
		getHex64: () => yc,
		getInt: () => bc,
		getSubscriptionId: () => xc,
		matchEventId: () => Sc,
		matchEventKind: () => wc,
		matchEventPubkey: () => Cc
	}), b0 = {}, of(b0, { makeAuthEvent: () => Tc }), new TextEncoder(), x0 = {}, of(x0, {
		BECH32_REGEX: () => w0,
		Bech32MaxSize: () => C0,
		NostrTypeGuard: () => S0,
		decode: () => el,
		decodeNostrURI: () => Ec,
		encodeBytes: () => ol,
		naddrEncode: () => ll,
		neventEncode: () => cl,
		noteEncode: () => il,
		nprofileEncode: () => sl,
		npubEncode: () => rl,
		nsecEncode: () => nl
	}), S0 = {
		isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
		isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
		isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
		isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
		isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
		isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
		isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
	}, C0 = 5e3, w0 = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/, T0 = {}, of(T0, {
		decrypt: () => fl,
		encrypt: () => dl
	}), E0 = {}, of(E0, {
		NIP05_REGEX: () => ev,
		isNip05: () => tv,
		isValid: () => _l,
		queryProfile: () => gl,
		searchDomain: () => hl,
		useFetchImplementation: () => ml
	}), ev = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, tv = (e) => ev.test(e || "");
	try {
		nv = fetch;
	} catch {}
	rv = {}, of(rv, { parse: () => vl }), iv = {}, of(iv, {
		fetchRelayInformation: () => bl,
		useFetchImplementation: () => yl
	}), ov = {}, of(ov, {
		getPow: () => xl,
		minePow: () => Cl
	}), sv = {}, of(sv, {
		unwrapEvent: () => bv,
		unwrapManyEvents: () => xv,
		wrapEvent: () => fu,
		wrapManyEvents: () => pu
	}), cv = {}, of(cv, {
		createRumor: () => au,
		createSeal: () => ou,
		createWrap: () => su,
		unwrapEvent: () => uu,
		unwrapManyEvents: () => du,
		wrapEvent: () => cu,
		wrapManyEvents: () => lu
	}), lv = {}, of(lv, {
		decrypt: () => iu,
		encrypt: () => ru,
		getConversationKey: () => wl,
		v2: () => pv
	}), uv = 1, dv = 0xffffffff, fv = 65536, pv = {
		utils: {
			getConversationKey: wl,
			calcPaddedLen: El,
			pad: eu,
			unpad: tu
		},
		encrypt: ru,
		decrypt: iu
	}, mv = 172800, hv = () => Math.round(Date.now() / 1e3), gv = () => Math.round(hv() - Math.random() * mv), _v = (e, t) => wl(e, t), vv = (e, t, n) => ru(JSON.stringify(e), _v(t, n)), yv = (e, t) => JSON.parse(iu(e.content, _v(t, e.pubkey))), bv = uu, xv = du, Sv = {}, of(Sv, {
		finishRepostEvent: () => mu,
		getRepostedEvent: () => gu,
		getRepostedEventPointer: () => hu
	}), Cv = {}, of(Cv, {
		NOSTR_URI_REGEX: () => wv,
		parse: () => vu,
		test: () => _u
	}), wv = RegExp(`nostr:(${w0.source})`), Tv = {}, of(Tv, { parse: () => Tu }), Ev = {}, of(Ev, {
		finishReactionEvent: () => Eu,
		getReactedEventPointer: () => ed
	}), ey = {}, of(ey, { parse: () => nd }), ty = /\W/m, ny = 42, ry = {}, of(ry, {
		channelCreateEvent: () => iy,
		channelHideMessageEvent: () => sy,
		channelMessageEvent: () => oy,
		channelMetadataEvent: () => ay,
		channelMuteUserEvent: () => cy
	}), iy = (e, t) => {
		let n;
		if (typeof e.content == "object") n = JSON.stringify(e.content);
		else if (typeof e.content == "string") n = e.content;
		else return;
		return gf({
			kind: mp,
			tags: [...e.tags ?? []],
			content: n,
			created_at: e.created_at
		}, t);
	}, ay = (e, t) => {
		let n;
		if (typeof e.content == "object") n = JSON.stringify(e.content);
		else if (typeof e.content == "string") n = e.content;
		else return;
		return gf({
			kind: hp,
			tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
			content: n,
			created_at: e.created_at
		}, t);
	}, oy = (e, t) => {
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
		]), gf({
			kind: gp,
			tags: [...n, ...e.tags ?? []],
			content: e.content,
			created_at: e.created_at
		}, t);
	}, sy = (e, t) => {
		let n;
		if (typeof e.content == "object") n = JSON.stringify(e.content);
		else if (typeof e.content == "string") n = e.content;
		else return;
		return gf({
			kind: _p,
			tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
			content: n,
			created_at: e.created_at
		}, t);
	}, cy = (e, t) => {
		let n;
		if (typeof e.content == "object") n = JSON.stringify(e.content);
		else if (typeof e.content == "string") n = e.content;
		else return;
		return gf({
			kind: vp,
			tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
			content: n,
			created_at: e.created_at
		}, t);
	}, ly = {}, of(ly, {
		EMOJI_SHORTCODE_REGEX: () => uy,
		matchAll: () => rd,
		regex: () => dy,
		replaceAll: () => id
	}), uy = /:(\w+):/, dy = () => RegExp(`\\B${uy.source}\\B`, "g"), fy = {}, of(fy, {
		useFetchImplementation: () => ad,
		validateGithub: () => od
	});
	try {
		py = fetch;
	} catch {}
	my = {}, of(my, {
		makeNwcRequestEvent: () => cd,
		parseConnectionString: () => sd
	}), hy = {}, of(hy, { normalizeIdentifier: () => ld }), gy = {}, of(gy, {
		getSatoshisAmountFromBolt11: () => hd,
		getZapEndpoint: () => dd,
		makeZapReceipt: () => md,
		makeZapRequest: () => fd,
		useFetchImplementation: () => ud,
		validateZapRequest: () => pd
	});
	try {
		_y = fetch;
	} catch {}
	vy = {}, of(vy, {
		Negentropy: () => Ey,
		NegentropyStorageVector: () => Ty,
		NegentropySync: () => e2
	}), yy = 97, by = 32, xy = 16, Sy = {
		Skip: 0,
		Fingerprint: 1,
		IdList: 2
	}, Cy = class {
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
			if (e instanceof Cy && (e = e.unwrap()), typeof e.length != "number") throw Error("bad length");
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
	}, wy = class {
		buf;
		constructor() {
			this.setToZero();
		}
		setToZero() {
			this.buf = new Uint8Array(by);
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
			let t = new Uint8Array(by);
			t[0] = 1, this.add(t);
		}
		getFingerprint(e) {
			let t = new Cy();
			return t.extend(this.buf), t.extend(_d(e)), xt(t.unwrap()).subarray(0, xy);
		}
	}, Ty = class {
		items;
		sealed;
		constructor() {
			this.items = [], this.sealed = !1;
		}
		insert(e, t) {
			if (this.sealed) throw Error("already sealed");
			let n = k(t);
			if (n.byteLength !== by) throw Error("bad id size for added item");
			this.items.push({
				timestamp: e,
				id: n
			});
		}
		seal() {
			if (this.sealed) throw Error("already sealed");
			this.sealed = !0, this.items.sort(bd);
			for (let e = 1; e < this.items.length; e++) if (bd(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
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
			return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => bd(e, n) < 0);
		}
		fingerprint(e, t) {
			let n = new wy();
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
	}, Ey = class {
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
			let e = new Cy();
			return e.extend(new Uint8Array([yy])), this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), D(e.unwrap());
		}
		reconcile(e, t, n) {
			let r = new Cy(k(e));
			this.lastTimestampIn = this.lastTimestampOut = 0;
			let i = new Cy();
			i.extend(new Uint8Array([yy]));
			let a = function(e) {
				return vd(e, 1)[0];
			}(r);
			if (a < 96 || a > 111) throw Error("invalid negentropy protocol version byte");
			if (a !== yy) throw Error("unsupported negentropy protocol version requested: " + (a - 96));
			let o = this.storage.size(), s = this._bound(0), c = 0, l = !1;
			for (; r.length !== 0;) {
				let e = new Cy(), a = () => {
					l && (l = !1, e.extend(this.encodeBound(s)), e.extend(_d(Sy.Skip)));
				}, u = this.decodeBound(r), d = gd(r), f = c, p = this.storage.findLowerBound(c, o, u);
				if (d === Sy.Skip) l = !0;
				else if (d === Sy.Fingerprint) yd(vd(r, xy), this.storage.fingerprint(f, p)) === 0 ? l = !0 : (a(), this.splitRange(f, p, u, e));
				else if (d === Sy.IdList) {
					let e = gd(r), i = {};
					for (let t = 0; t < e; t++) {
						let e = vd(r, by);
						i[D(e)] = e;
					}
					if (l = !0, this.storage.iterate(f, p, (e) => {
						let n = e.id, r = D(n);
						return i[r] ? delete i[D(n)] : t?.(r), !0;
					}), n) for (let e of Object.values(i)) n(D(e));
				} else throw Error("unexpected mode");
				if (this.exceededFrameSizeLimit(i.length + e.length)) {
					let e = this.storage.fingerprint(p, o);
					i.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), i.extend(_d(Sy.Fingerprint)), i.extend(e);
					break;
				}
				i.extend(e), c = p, s = u;
			}
			return i.length === 1 ? null : D(i.unwrap());
		}
		splitRange(e, t, n, r) {
			let i = t - e;
			if (i < 32) r.extend(this.encodeBound(n)), r.extend(_d(Sy.IdList)), r.extend(_d(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
			else {
				let a = Math.floor(i / 16), o = i % 16, s = e;
				for (let e = 0; e < 16; e++) {
					let i = a + +(e < o), c = this.storage.fingerprint(s, s + i), l;
					if ((s += i) === t) l = n;
					else {
						let e, t;
						this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
					}
					r.extend(this.encodeBound(l)), r.extend(_d(Sy.Fingerprint)), r.extend(c);
				}
			}
		}
		exceededFrameSizeLimit(e) {
			return e > this.frameSizeLimit - 200;
		}
		decodeTimestampIn(e) {
			let t = gd(e);
			return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
		}
		decodeBound(e) {
			let t = this.decodeTimestampIn(e), n = gd(e);
			if (n > by) throw Error("bound key too long");
			return {
				timestamp: t,
				id: vd(e, n)
			};
		}
		encodeTimestampOut(e) {
			if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, _d(0);
			let t = e;
			return e -= this.lastTimestampOut, this.lastTimestampOut = t, _d(e + 1);
		}
		encodeBound(e) {
			let t = new Cy();
			return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend(_d(e.id.length)), t.extend(e.id), t;
		}
		getMinimalBound(e, t) {
			if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
			{
				let n = 0, r = t.id, i = e.id;
				for (let e = 0; e < by && r[e] === i[e]; e++) n++;
				return this._bound(t.timestamp, t.id.subarray(0, n + 1));
			}
		}
	}, e2 = class {
		relay;
		storage;
		neg;
		filter;
		subscription;
		onhave;
		onneed;
		constructor(e, t, n, r = {}) {
			this.relay = e, this.storage = t, this.neg = new Ey(t), this.onhave = r.onhave, this.onneed = r.onneed, this.filter = n, this.subscription = this.relay.prepareSubscription([{}], { label: r.label || "negentropy" }), this.subscription.oncustom = (e) => {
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
	}, t2 = {}, of(t2, {
		getToken: () => xd,
		hashPayload: () => tf,
		unpackEventFromToken: () => Cd,
		validateEvent: () => rf,
		validateEventKind: () => Td,
		validateEventMethodTag: () => ef,
		validateEventPayloadTag: () => nf,
		validateEventTimestamp: () => wd,
		validateEventUrlTag: () => Ed,
		validateToken: () => Sd
	}), n2 = "Nostr ";
});
function i2(e) {
	return c2.test(e);
}
function a2(e) {
	return hf(e);
}
function o2(e) {
	return {
		npub: x0.npubEncode(e),
		nprofile: x0.nprofileEncode({
			pubkey: e,
			relays: []
		})
	};
}
function s2(e) {
	try {
		let { type: t, data: n } = x0.decode(e), r;
		if (t !== "nsec") return {
			hex: "",
			npub: "",
			nprofile: ""
		};
		try {
			r = a2(n);
		} finally {
			n.fill(0);
		}
		let { npub: i, nprofile: a } = o2(r);
		return {
			hex: r,
			npub: i,
			nprofile: a
		};
	} catch {
		return {
			hex: "",
			npub: "",
			nprofile: ""
		};
	}
}
var c2, l2 = e(() => {
	r2(), c2 = /^nsec1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{58}$/;
});
function u2(e) {
	if (!i2(e)) return null;
	try {
		let t = it(e);
		return t.type === "nsec" ? t.data : null;
	} catch {
		return null;
	}
}
var d2 = e(() => {
	dt(), l2();
});
function f2(e, t, n, r) {
	let { c: i, dkLen: a, DK: o, PRF: s, PRFSalt: c } = function(e, t, n, r) {
		y(e);
		let { c: i, dkLen: a, asyncTick: o } = M({
			dkLen: 32,
			asyncTick: 10
		}, r);
		if (_(i, "c"), _(a, "dkLen"), _(o, "asyncTick"), i < 1) throw Error("iterations (c) must be >= 1");
		let s = A(t, "password"), c = A(n, "salt"), l = new Uint8Array(a), u = ti.create(e, s);
		return {
			c: i,
			dkLen: a,
			asyncTick: o,
			DK: l,
			PRF: u,
			PRFSalt: u._cloneInto().update(c)
		};
	}(e, t, n, r), l, u = /* @__PURE__ */ new Uint8Array(4), d = C(u), f = new Uint8Array(s.outputLen);
	for (let e = 1, t = 0; t < a; e++, t += s.outputLen) {
		let n = o.subarray(t, t + s.outputLen);
		d.setInt32(0, e, !1), (l = c._cloneInto(l)).update(u).digestInto(f), n.set(f.subarray(0, n.length));
		for (let e = 1; e < i; e++) {
			s._cloneInto(l).update(f).digestInto(f);
			for (let e = 0; e < n.length; e++) n[e] ^= f[e];
		}
	}
	return function(e, t, n, r, i) {
		return e.destroy(), t.destroy(), r && r.destroy(), S(i), n;
	}(s, c, o, l, f);
}
var p2 = e(() => {
	ni(), L();
});
function m2(e, t, n, r, i, a) {
	let o = e[t++] ^ n[r++], s = e[t++] ^ n[r++], c = e[t++] ^ n[r++], l = e[t++] ^ n[r++], u = e[t++] ^ n[r++], d = e[t++] ^ n[r++], f = e[t++] ^ n[r++], p = e[t++] ^ n[r++], m = e[t++] ^ n[r++], h = e[t++] ^ n[r++], g = e[t++] ^ n[r++], _ = e[t++] ^ n[r++], v = e[t++] ^ n[r++], y = e[t++] ^ n[r++], b = e[t++] ^ n[r++], x = e[t++] ^ n[r++], S = o, C = s, w = c, E = l, ee = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = v, F = y, I = b, te = x;
	for (let e = 0; e < 8; e += 2) ee ^= T(S + P | 0, 7), A ^= T(ee + S | 0, 9), P ^= T(A + ee | 0, 13), S ^= T(P + A | 0, 18), j ^= T(D + C | 0, 7), F ^= T(j + D | 0, 9), C ^= T(F + j | 0, 13), D ^= T(C + F | 0, 18), I ^= T(M + O | 0, 7), w ^= T(I + M | 0, 9), O ^= T(w + I | 0, 13), M ^= T(O + w | 0, 18), E ^= T(te + N | 0, 7), k ^= T(E + te | 0, 9), N ^= T(k + E | 0, 13), te ^= T(N + k | 0, 18), C ^= T(S + E | 0, 7), w ^= T(C + S | 0, 9), E ^= T(w + C | 0, 13), S ^= T(E + w | 0, 18), O ^= T(D + ee | 0, 7), k ^= T(O + D | 0, 9), ee ^= T(k + O | 0, 13), D ^= T(ee + k | 0, 18), N ^= T(M + j | 0, 7), A ^= T(N + M | 0, 9), j ^= T(A + N | 0, 13), M ^= T(j + A | 0, 18), P ^= T(te + I | 0, 7), F ^= T(P + te | 0, 9), I ^= T(F + P | 0, 13), te ^= T(I + F | 0, 18);
	i[a++] = o + S | 0, i[a++] = s + C | 0, i[a++] = c + w | 0, i[a++] = l + E | 0, i[a++] = u + ee | 0, i[a++] = d + D | 0, i[a++] = f + O | 0, i[a++] = p + k | 0, i[a++] = m + A | 0, i[a++] = h + j | 0, i[a++] = g + M | 0, i[a++] = _ + N | 0, i[a++] = v + P | 0, i[a++] = y + F | 0, i[a++] = b + I | 0, i[a++] = x + te | 0;
}
function h2(e, t, n, r, i) {
	let a = r + 0, o = r + 16 * i;
	for (let r = 0; r < 16; r++) n[o + r] = e[t + (2 * i - 1) * 16 + r];
	for (let r = 0; r < i; r++, a += 16, t += 16) m2(n, o, e, t, n, a), r > 0 && (o += 16), m2(n, a, e, t += 16, n, o);
}
function g2(e, t, n) {
	let { N: r, r: i, p: a, dkLen: o, blockSize32: s, V: c, B32: l, B: u, tmp: d, blockMixCb: f } = function(e, t, n) {
		let { N: r, r: i, p: a, dkLen: o, asyncTick: s, maxmem: c, onProgress: l } = M({
			dkLen: 32,
			asyncTick: 10,
			maxmem: 0x40000400
		}, n);
		if (_(r, "N"), _(i, "r"), _(a, "p"), _(o, "dkLen"), _(s, "asyncTick"), _(c, "maxmem"), l !== void 0 && typeof l != "function") throw Error("progressCb must be a function");
		let u = 128 * i, d = u / 4, f = 2 ** 32;
		if (r <= 1 || r & r - 1 || r > f) throw Error("\"N\" expected a power of 2, and 2^1 <= N <= 2^32");
		if (a < 1 || a > (f - 1) * 32 / u) throw Error("\"p\" expected integer 1..((2^32 - 1) * 32) / (128 * r)");
		if (o < 1 || o > (f - 1) * 32) throw Error("\"dkLen\" expected integer 1..(2^32 - 1) * 32");
		if (u * (r + a) > c) throw Error("\"maxmem\" limit was hit, expected 128*r*(N+p) <= \"maxmem\"=" + c);
		let p = f2(xt, e, t, {
			c: 1,
			dkLen: u * a
		}), m = x(p), h = x(new Uint8Array(u * r)), g = x(new Uint8Array(u)), v = () => {};
		if (l) {
			let e = 2 * r * a, t = Math.max(Math.floor(e / 1e4), 1), n = 0;
			v = () => {
				n++, l && (!(n % t) || n === e) && l(n / e);
			};
		}
		return {
			N: r,
			r: i,
			p: a,
			dkLen: o,
			blockSize32: d,
			V: h,
			B32: m,
			B: p,
			tmp: g,
			blockMixCb: v,
			asyncTick: s
		};
	}(e, t, n);
	I(l);
	for (let e = 0; e < a; e++) {
		let t = s * e;
		for (let e = 0; e < s; e++) c[e] = l[t + e];
		for (let e = 0, t = 0; e < r - 1; e++) h2(c, t, c, t += s, i), f();
		h2(c, (r - 1) * s, l, t, i), f();
		for (let e = 0; e < r; e++) {
			let e = (l[t + s - 16] & r - 1) >>> 0;
			for (let n = 0; n < s; n++) d[n] = l[t + n] ^ c[e * s + n];
			h2(d, 0, l, t, i), f();
		}
	}
	return I(l), function(e, t, n, r, i) {
		let a = f2(xt, e, n, {
			c: 1,
			dkLen: t
		});
		return S(n, r, i), a;
	}(e, o, u, c, d);
}
var _2 = e(() => {
	p2(), St(), L();
}), v2 = {};
n(v2, {
	decrypt: () => b2,
	encrypt: () => y2
});
function y2(e, t, n = 16, r = 2) {
	let i = P(16), a = 2 ** n, o = g2(t.normalize("NFKC"), i, {
		N: a,
		r: 8,
		p: 1,
		dkLen: 32
	}), s = P(24), c = Uint8Array.from([r]), l = ws(o, s, c).encrypt(e);
	return function(e, t) {
		return function(e, t) {
			let n = nt.toWords(t);
			return nt.encode(e, n, x2);
		}(e, t);
	}("ncryptsec", j(Uint8Array.from([2]), Uint8Array.from([n]), i, s, c, l));
}
function b2(e, t) {
	let { prefix: n, words: r } = nt.decode(e, x2);
	if (n !== "ncryptsec") throw Error(`invalid prefix ${n}, expected 'ncryptsec'`);
	let i = new Uint8Array(nt.fromWords(r)), a = i[0];
	if (a !== 2) throw Error(`invalid version ${a}, expected 0x02`);
	let o = 2 ** i[1], s = i.slice(2, 18), c = i.slice(18, 42), l = i[42], u = Uint8Array.from([l]), d = i.slice(43), f = g2(t.normalize("NFKC"), s, {
		N: o,
		r: 8,
		p: 1,
		dkLen: 32
	});
	return ws(f, c, u).decrypt(d);
}
var x2, S2 = e(() => {
	rt(), _2(), Ts(), L(), rt(), x2 = 5e3;
});
function C2(e) {
	return [...e.normalize("NFKC")].length >= 8;
}
function w2(e) {
	if (e === void 0) return 18;
	if (!Number.isInteger(e) || e < 0 || e > 255) throw TypeError("maxLogN must be a whole number from 0 to 255");
	return e;
}
function T2(e) {
	return typeof e == "string" && e.trim().toLowerCase().startsWith(n4);
}
function E2(e) {
	let t = e.trim(), n = t.toLowerCase();
	if (/[^!-~]/.test(t) || t !== n && t !== t.toUpperCase() || n.length !== s4 || !n.startsWith(n4)) return null;
	let r = [];
	for (let e of n.slice(n4.length)) {
		let t = r4.indexOf(e);
		if (t < 0) return null;
		r.push(t);
	}
	if (!function(e, t) {
		return function(e) {
			let t = 1;
			for (let n of e) {
				let e = t >> 25;
				t = (t & 33554431) << 5 ^ n, l4.forEach((n, r) => {
					e >> r & 1 && (t ^= n);
				});
			}
			return t;
		}([
			...[...e].map((e) => e.charCodeAt(0) >> 5),
			0,
			...[...e].map((e) => e.charCodeAt(0) & 31),
			...t
		]) === 1;
	}(n4.slice(0, -1), r)) return null;
	let i = [], a = 0, o = 0;
	for (let e of r.slice(0, a4)) a = a << 5 | e, (o += 5) >= 8 && (o -= 8, i.push(a >> o & 255)), a &= (1 << o) - 1;
	return i.length !== i4 || i[0] !== 2 || a !== 0 || i[1] < 1 ? null : {
		logN: i[1],
		keySecurityByte: i[c4]
	};
}
async function e4(e, t, n, r) {
	let i = w2(r), a = E2(t);
	if (!a) throw new t4("invalid-ncryptsec");
	if (a.logN > i) throw new t4("cost-too-high");
	try {
		return await e.decrypt(t.trim(), n, { maxLogN: i });
	} catch (e) {
		throw e instanceof t4 ? e : new t4("codec-failed");
	}
}
var t4, n4, r4, i4, a4, o4, s4, c4, l4, u4 = e(() => {
	t4 = class extends Error {
		code;
		constructor(e) {
			super(e), this.code = e, this.name = "Nip49Error";
		}
	}, n4 = "ncryptsec1", r4 = "qpzry9x8gf2tvdw0s3jn54khce6mua7l", i4 = 91, a4 = Math.ceil(i4 * 8 / 5), o4 = 6, s4 = n4.length + a4 + o4, c4 = 42, l4 = [
		996825010,
		642813549,
		513874426,
		0x3d4233dd,
		705979059
	];
});
function d4(e) {
	if (typeof e != "string" || e.trim() === "") return "needs a non-empty prefix";
	let t = m4.find((t) => e.includes(t));
	return t ? `cannot take a prefix that holds "${t}"` : null;
}
function f4(e, t) {
	if (!e || d4(e.prefix) !== null || typeof e.secretKey != "function" || typeof e.passkeyUnlock != "function" || typeof e.nip46Session != "function") throw TypeError(`${t} needs storageKeys from createLoginStorageKeys`);
}
function p4(e, t) {
	return e.prefix === t.prefix;
}
var m4, h4 = e(() => {
	m4 = ["secret-key", "nip46-"];
}), g4, _4 = e(() => {
	l2(), u4(), h4(), g4 = class {
		localStorage;
		storageKeys;
		logger;
		secretKeyStore;
		constructor(e, t, n, r) {
			this.localStorage = e, this.storageKeys = t, this.logger = n, this.secretKeyStore = r, f4(t, "KeyStorage");
		}
		saveToStorage(e, t) {
			if (!e?.trim()) return {
				success: !1,
				error: {
					type: "validation",
					message: "Key cannot be empty"
				}
			};
			let n = e.trim();
			if (T2(n)) return {
				success: !1,
				error: {
					type: "validation",
					message: "An ncryptsec is saved with saveEncryptedToStorage"
				}
			};
			try {
				return this.localStorage.setItem(this.storageKeys.secretKey(t), n), this.secretKeyStore.set(n), { success: !0 };
			} catch (e) {
				let t = {
					type: "storage",
					message: "Failed to save the secret key",
					originalError: e
				};
				return this.logger.error("secret key save failed:", e), {
					success: !1,
					error: t
				};
			}
		}
		saveEncryptedToStorage(e, t) {
			let n = e?.trim() ?? "";
			if (!t || !E2(n)) return {
				success: !1,
				error: {
					type: "validation",
					message: "Not an ncryptsec for an account"
				}
			};
			try {
				let e = this.storageKeys.secretKey(t);
				return this.localStorage.setItem(e, n), this.localStorage.getItem(e) === n ? { success: !0 } : {
					success: !1,
					error: {
						type: "storage",
						message: "ncryptsec was not kept"
					}
				};
			} catch (e) {
				return this.logger.error("ncryptsec save failed", e), {
					success: !1,
					error: {
						type: "storage",
						message: "ncryptsec save failed",
						originalError: e
					}
				};
			}
		}
		loadFromStorage(e) {
			if (!e) {
				let e = this.secretKeyStore.value;
				if (e) return e;
			}
			try {
				let t = this.localStorage.getItem(this.storageKeys.secretKey(e));
				if (!t || T2(t)) return null;
				let n = e && s2(t).hex;
				return n && n !== e || this.secretKeyStore.set(t), t;
			} catch (e) {
				return this.logger.error("secret key read failed:", e), null;
			}
		}
		readStoredKey(e) {
			try {
				let t = this.localStorage.getItem(this.storageKeys.secretKey(e));
				return t ? T2(t) ? {
					status: "encrypted",
					ncryptsec: t
				} : {
					status: "found",
					secretKey: t
				} : { status: "missing" };
			} catch {
				return { status: "error" };
			}
		}
		writeStoredKeyForMigration(e, t) {
			try {
				return this.localStorage.setItem(this.storageKeys.secretKey(e), t), this.localStorage.getItem(this.storageKeys.secretKey(e)) === t ? { status: "saved" } : { status: "error" };
			} catch {
				return { status: "error" };
			}
		}
		removeStoredKeyForMigration(e) {
			try {
				let t = this.storageKeys.secretKey(e);
				return this.localStorage.removeItem(t), this.localStorage.getItem(t) === null ? { status: "removed" } : { status: "error" };
			} catch {
				return { status: "error" };
			}
		}
		setCurrentSecretKey(e) {
			this.secretKeyStore.set(e);
		}
		getFromStore() {
			return this.secretKeyStore.value;
		}
		hasStoredKey(e) {
			try {
				return !!this.localStorage.getItem(this.storageKeys.secretKey(e));
			} catch (e) {
				return this.logger.error("secret key storage access failed:", e), !1;
			}
		}
		removeFromStorage(e) {
			try {
				this.localStorage.removeItem(this.storageKeys.secretKey(e));
			} catch (e) {
				this.logger.error("secret key removal failed:", e);
			}
		}
	};
});
function v4(e) {
	return new b4("relay_connection_failed", function(e) {
		return `${x4}: ${e}`;
	}(e));
}
var y4, b4, x4, S4, C4, w4 = e(() => {
	y4 = {
		invalidBunkerUrl: "Invalid bunker URL",
		bunkerUrlNoRelays: "No relays specified in bunker URL",
		userPubkeyUnresolved: "Failed to resolve user public key after connect",
		signerClosed: "NIP-46 signer connection was closed",
		bunkerNoResponse: "Bunker did not respond. The relay is connected but the remote signer may be offline or the secret may have expired.",
		publicKeyTimeout: "Timed out waiting for get_public_key response",
		signEventFallbackTimeout: "Timed out waiting for sign_event pubkey fallback response",
		userPubkeyInvalid: "Remote signer returned an invalid user public key",
		userPubkeyMismatch: "Remote signer returned an unexpected user public key",
		authChallenge: "Remote signer requested authentication, which is not supported here",
		clientKeyInvalid: "Invalid NIP-46 client key",
		clientKeyProtectionUnavailable: "NIP-46 client key protection is not set up in this browser",
		nostrConnectRelayRequired: "At least one public wss relay is required for nostrconnect",
		nostrConnectTimeout: "Nostr Connect timed out before the remote signer connected",
		nostrConnectCancelled: "Nostr Connect connection was cancelled",
		handshakePoolUnavailable: "Nostr Connect handshake pool is unavailable",
		finalRelayListMissing: "Remote signer did not return final relay list",
		finalRelayListInvalid: "Remote signer returned an invalid final relay list",
		finalRelayNoUsable: "Remote signer did not return any usable connection relay",
		finalLocalRelayUnreachable: "Could not connect to the local relay specified by the remote signer",
		finalRelayVerificationFailed: "Communication could not be verified on the relay selected by the remote signer"
	}, b4 = class extends Error {
		code;
		constructor(e, t, n) {
			super(t, n), this.code = e, this.name = "Nip46Error";
		}
	}, x4 = "Relay connection failed", S4 = "no reachable relays", C4 = {
		standalone: "The browser is attempting the local ws:// relay",
		iframe: "This page is running inside an iframe"
	};
});
function T4() {
	if (typeof DOMException < "u") return new DOMException("The operation was aborted.", "AbortError");
	let e = /* @__PURE__ */ Error("The operation was aborted.");
	return e.name = "AbortError", e;
}
var E4 = e(() => {}), e3 = {};
n(e3, {
	getToken: () => n3,
	hashPayload: () => l3,
	unpackEventFromToken: () => i3,
	validateEvent: () => d3,
	validateEventKind: () => o3,
	validateEventMethodTag: () => c3,
	validateEventPayloadTag: () => u3,
	validateEventTimestamp: () => a3,
	validateEventUrlTag: () => s3,
	validateToken: () => r3
});
function t3(e) {
	return D(xt(p3.encode(function(e) {
		if (!function(e) {
			if (!h3(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let t = 0; t < 64; t++) {
					let n = e.charCodeAt(t);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let t = 0; t < e.tags.length; t++) {
				let n = e.tags[t];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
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
async function n3(e, t, n, r = !1, i) {
	let a = {
		kind: y3,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", l3(i)]);
	let o = await n(a);
	return (r ? b3 : "") + Ee.encode(p3.encode(JSON.stringify(o)));
}
async function r3(e, t, n) {
	return await d3(await i3(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function i3(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(b3, "");
	let t = f3.decode(Ee.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function a3(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function o3(e) {
	return e.kind === y3;
}
function s3(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function c3(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function l3(e) {
	return D(xt(p3.encode(JSON.stringify(e))));
}
function u3(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = l3(t);
	return n.length > 0 && n[1] === r;
}
async function d3(e, t, n, r) {
	if (!v3(e)) throw Error("Invalid nostr event, signature invalid");
	if (!o3(e)) throw Error("Invalid nostr event, kind invalid");
	if (!a3(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!s3(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!c3(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !u3(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
var f3, p3, m3, h3, g3, _3, v3, y3, b3, x3 = e(() => {
	St(), L(), rt(), fa(), L(), St(), f3 = new TextDecoder("utf-8"), p3 = new TextEncoder(), m3 = Symbol("verified"), h3 = (e) => e instanceof Object, g3 = class {
		generateSecretKey() {
			return da.utils.randomSecretKey();
		}
		getPublicKey(e) {
			return D(da.getPublicKey(e));
		}
		finalizeEvent(e, t) {
			return e.pubkey = D(da.getPublicKey(t)), e.id = t3(e), e.sig = D(da.sign(k(t3(e)), t)), e[m3] = !0, e;
		}
		verifyEvent(e) {
			if (typeof e[m3] == "boolean") return e[m3];
			try {
				let t = t3(e);
				if (t !== e.id) return e[m3] = !1, !1;
				let n = da.verify(k(e.sig), k(t), k(e.pubkey));
				return e[m3] = n, n;
			} catch {
				return e[m3] = !1, !1;
			}
		}
	}, (_3 = new g3()).generateSecretKey, _3.getPublicKey, _3.finalizeEvent, v3 = _3.verifyEvent, y3 = 27235, b3 = "Nostr ";
});
async function S3(e, t, n) {
	let r = null;
	try {
		let i = await C3(e, t), a;
		if (!i.ok) return i;
		r = i.secretKey;
		try {
			a = a2(r);
		} catch {
			return {
				ok: !1,
				error: "invalid_nsec"
			};
		}
		return a === e.pubkey ? await n(r) : {
			ok: !1,
			error: "identity_mismatch"
		};
	} catch (e) {
		return {
			ok: !1,
			error: e instanceof t4 ? e.code : "codec-failed"
		};
	} finally {
		r?.fill(0);
	}
}
async function C3({ pubkey: e, saved: t, nip49Codec: n, passkeyUnlock: r }, { currentPassword: i = "", nsec: a = "" }) {
	switch (t.mode) {
		case "encrypted": return n ? {
			ok: !0,
			secretKey: await e4(n, t.ncryptsec, i)
		} : {
			ok: !1,
			error: "nip49_unsupported"
		};
		case "passkey": return r ? r.unlock(t.record, e) : {
			ok: !1,
			error: "passkey_unsupported"
		};
		case "plain": return w3(t.secretKey);
		case "none": return a.trim() ? w3(a.trim()) : {
			ok: !1,
			error: "nsec_required"
		};
		case "unavailable": return {
			ok: !1,
			error: "storage"
		};
	}
}
function w3(e) {
	let t = u2(e);
	return t ? {
		ok: !0,
		secretKey: t
	} : {
		ok: !1,
		error: "invalid_nsec"
	};
}
function T3(e) {
	let t = e.mode === "encrypted" ? E2(e.ncryptsec)?.keySecurityByte : void 0;
	return t === 0 || t === 1 || t === 2 ? t : 0;
}
var E3 = e(() => {
	d2(), l2(), u4();
});
function e6(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function t6(e) {
	if (!/^[A-Za-z0-9_-]*$/.test(e)) return null;
	try {
		let t = atob(e.replace(/-/g, "+").replace(/_/g, "/")), n = new Uint8Array(t.length);
		for (let e = 0; e < t.length; e += 1) n[e] = t.charCodeAt(e);
		return n;
	} catch {
		return null;
	}
}
function n6(e) {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return t?.version !== 1 || ![
			t.credentialId,
			t.prfSalt,
			t.iv,
			t.ciphertext
		].every((e) => typeof e == "string" && e.length > 0 && t6(e)) || t6(t.prfSalt).length !== 32 || t6(t.iv).length !== 12 ? null : {
			version: 1,
			credentialId: t.credentialId,
			prfSalt: t.prfSalt,
			iv: t.iv,
			ciphertext: t.ciphertext
		};
	} catch {
		return null;
	}
}
function r6(e) {
	let t = e?.getClientExtensionResults?.()?.prf, n = t?.results?.first;
	return n ? new Uint8Array(ArrayBuffer.isView(n) ? n.buffer.slice(n.byteOffset, n.byteOffset + n.byteLength) : n.slice(0)) : t?.enabled === !1 ? "disabled" : null;
}
function i6(e) {
	return e instanceof Uint8Array && e.length === 32;
}
function a6(e, t) {
	return {
		ok: !1,
		error: function(e) {
			let t = e?.name;
			return t === "NotAllowedError" || t === "AbortError" ? "passkey_cancelled" : t === "NotSupportedError" || t === "SecurityError" ? "passkey_unsupported" : "passkey_failed";
		}(t),
		detail: `${e}:${function(e) {
			let t = e?.name;
			return typeof t == "string" && /^[A-Za-z]{1,40}$/.test(t) ? t : "Error";
		}(t)}`
	};
}
var o6 = e(() => {});
function s6(e, t, n) {
	f4(t, "readStoredPasskeyUnlockRecord");
	try {
		let r = e.getItem(t.passkeyUnlock(n));
		return r === null ? { status: "missing" } : {
			status: "found",
			raw: r,
			record: n6(r)
		};
	} catch {
		return { status: "error" };
	}
}
function c6(e, t, n) {
	f4(t, "readPasskeyUnlockRecord");
	let r = s6(e, t, n);
	return r.status === "found" ? r.record : null;
}
function l6(e, t, n, r) {
	f4(t, "removePasskeyUnlockRecord");
	let i = t.passkeyUnlock(n);
	try {
		let a = c6(e, t, n);
		return e.removeItem(i), e.getItem(i) === null && (a && r?.forget(a), !0);
	} catch {
		return !1;
	}
}
function u6(e, t, n, r) {
	switch (f4(t, "readSavedSecretKey"), r.status) {
		case "found": return {
			mode: "plain",
			secretKey: r.secretKey
		};
		case "encrypted": return {
			mode: "encrypted",
			ncryptsec: r.ncryptsec
		};
		case "error": return { mode: "unavailable" };
		case "missing": {
			let r = s6(e, t, n);
			return r.status === "error" ? { mode: "unavailable" } : r.status === "found" && r.record ? {
				mode: "passkey",
				record: r.record
			} : { mode: "none" };
		}
	}
}
var d6 = e(() => {
	o6(), h4();
});
function f6(e) {
	return D(xt(p6.encode(function(e) {
		if (!function(e) {
			if (!h6(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let t = 0; t < 64; t++) {
					let n = e.charCodeAt(t);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let t = 0; t < e.tags.length; t++) {
				let n = e.tags[t];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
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
var p6, m6, h6, g6, _6, v6, y6, b6, x6, S6 = e(() => {
	fa(), L(), St(), new TextDecoder("utf-8"), p6 = new TextEncoder(), m6 = Symbol("verified"), h6 = (e) => e instanceof Object, g6 = class {
		generateSecretKey() {
			return da.utils.randomSecretKey();
		}
		getPublicKey(e) {
			return D(da.getPublicKey(e));
		}
		finalizeEvent(e, t) {
			return e.pubkey = D(da.getPublicKey(t)), e.id = f6(e), e.sig = D(da.sign(k(f6(e)), t)), e[m6] = !0, e;
		}
		verifyEvent(e) {
			if (typeof e[m6] == "boolean") return e[m6];
			try {
				let t = f6(e);
				if (t !== e.id) return e[m6] = !1, !1;
				let n = da.verify(k(e.sig), k(t), k(e.pubkey));
				return e[m6] = n, n;
			} catch {
				return e[m6] = !1, !1;
			}
		}
	}, _6 = new g6(), v6 = _6.generateSecretKey, y6 = _6.getPublicKey, b6 = _6.finalizeEvent, x6 = _6.verifyEvent;
});
function C6(e) {
	return !e || typeof e != "object" ? !1 : e.version === rb && typeof e.iv == "string" && typeof e.ciphertext == "string";
}
function w6(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function T6(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = atob(t.padEnd(Math.ceil(t.length / 4) * 4, "=")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e += 1) r[e] = n.charCodeAt(e);
	return r;
}
function E6(e) {
	return Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
}
function eb(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB request failed"));
	});
}
function tb(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB transaction failed")), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB transaction aborted"));
	});
}
function nb(e, t) {
	if (typeof e != "string" || e.trim().length === 0) throw TypeError(`NIP-46 client key protection needs a ${t}`);
	return e;
}
var rb, ib, ab, ob, sb, cb = e(() => {
	w4(), ib = rb = 1, ab = "keys", ob = "nip46-client-key-wrap", sb = /^[0-9a-f]{64}$/;
}), lb, r = e(() => {
	lb = Object.freeze([
		"wss://nostr.oxtr.dev/",
		"wss://theforest.nostr1.com/",
		"wss://relay.primal.net/",
		"wss://ephemeral.snowflare.cc/"
	]);
});
function db(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var fb = e(() => {
	L(), new TextDecoder("utf-8"), new TextEncoder();
});
function pb(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	if (!t) return null;
	try {
		if (t.includes("://")) {
			let e = new URL(t);
			if (!hb.has(e.protocol) || e.username || e.password) return null;
		}
		let e = db(t), n = new URL(e);
		return !hb.has(n.protocol) || !n.hostname || n.username || n.password ? null : e;
	} catch {
		return null;
	}
}
function mb(e) {
	let t = pb(e);
	return t && !_b.has(t) ? t : null;
}
var hb, gb, _b, vb = e(() => {
	fb(), hb = /* @__PURE__ */ new Set(["ws:", "wss:"]), gb = [
		"wss://relay.nostr.band/",
		"wss://nrelay.c-stellar.net/",
		"wss://nrelay-jp.c-stellar.net/"
	], _b = new Set(gb);
});
function yb(e) {
	return /^0x[a-f0-9]+$/i.test(e) ? parseInt(e, 16) : e[0] === "0" && /\d/.test(e[1] ?? "") ? /^0[0-7]+$/.test(e) ? parseInt(e, 8) : null : parseInt(e, 10);
}
function bb(e) {
	let t = e.trim().toLowerCase();
	if (!t) return !1;
	if (t === "localhost" || t.endsWith(".localhost")) return !0;
	let n = t.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
	if (!n) return !1;
	if (!n.includes(":")) return function(e) {
		for (let t of Sb) {
			let n = e.match(t);
			if (!n) continue;
			let r = n.slice(1).map(yb);
			if (r.some((e) => e === null || Number.isNaN(e))) return null;
			let i = r[r.length - 1];
			return i > Cb[r.length - 1] || r.slice(0, -1).some((e) => e > 255) ? null : r.length === 1 ? Math.floor(i / 16777216) : r[0];
		}
		return null;
	}(n) === 127;
	let r = function(e) {
		if (!/^[0-9a-f:.]+$/.test(e)) return null;
		try {
			return new URL(`ws://[${e}]/`).hostname.slice(1, -1);
		} catch {
			return null;
		}
	}(n);
	return r === "::1" || r !== null && /^::ffff:7f[0-9a-f]{2}:[0-9a-f]{1,4}$/.test(r);
}
var xb, Sb, Cb, wb = e(() => {
	xb = "(\\d+|0x[a-f0-9]+)", Sb = [
		4,
		3,
		2,
		1
	].map((e) => RegExp(`^${Array.from({ length: e }, () => xb).join("\\.")}$`, "i")), Cb = [
		0xffffffff,
		0xffffff,
		65535,
		255
	];
});
function Tb() {
	if (!function() {
		let e = globalThis.window;
		if (!e) return !1;
		try {
			return e.self !== e.top;
		} catch {
			return !0;
		}
	}()) return null;
	let e = function() {
		let e = function() {
			let e = globalThis.document;
			return e?.permissionsPolicy ?? e?.featurePolicy ?? null;
		}();
		if (!e?.allowedFeatures || !e.allowsFeature) return [];
		let t = new Set(e.allowedFeatures());
		return o8.filter((e) => t.has(e)).filter((t) => !e.allowsFeature?.(t));
	}();
	return e.length > 0 ? `${C4.iframe} and the browser reports that ${e.join(", ")} is not delegated to that frame. Add allow="${a8}" to the parent iframe and reload.` : `${C4.iframe}. On Chrome-based browsers, local ws://127.0.0.1 relays may require the parent iframe to delegate local/loopback network access. Add allow="${a8}" to the parent iframe and reload.`;
}
function Eb(e) {
	return bb(e);
}
function e8(e) {
	try {
		let t = new URL(e);
		return t.protocol === "ws:" && Eb(t.hostname);
	} catch {
		return !1;
	}
}
function t8(e) {
	let t = mb(e);
	if (!t) return null;
	try {
		let e = new URL(t);
		return e.protocol === "wss:" || e.protocol === "ws:" && (e.hostname === "~" || Eb(e.hostname)) ? t : null;
	} catch {
		return null;
	}
}
function n8(e) {
	let t = mb(e);
	if (!t) return null;
	try {
		let e = new URL(t);
		return e.protocol === "wss:" || e.protocol === "ws:" && Eb(e.hostname) ? t : null;
	} catch {
		return null;
	}
}
function r8(e) {
	switch (e) {
		case "signer-negotiated":
		case "signer-confirmed-unchanged":
		case "client-initial-fallback":
		case "client-initial-unconfirmed": return e;
	}
}
function i8(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = t8(r);
		!e || t.has(e) || (t.add(e), n.push(e));
	}
	return n;
}
var a8, o8, s8 = e(() => {
	w4(), vb(), wb(), a8 = "local-network-access; local-network; loopback-network", o8 = [
		"loopback-network",
		"local-network",
		"local-network-access"
	];
});
function c8(e) {
	let t = (_8.get(e) ?? 0) + 1;
	return _8.set(e, t), t;
}
function l8(e, t) {
	return _8.get(e) === t;
}
function u8(e, t, n, r) {
	v8.set(e, {
		protection: t,
		clientSecretKeyHex: n,
		sealed: r
	});
}
function d8(e, t) {
	let { clientSecretKeyHex: n, ...r } = e;
	return JSON.stringify({
		...r,
		sealedClientSecretKey: t
	});
}
function f8(e, t, n, r, i) {
	return p8(e, t, n, r, i, !0);
}
async function p8(e, t, n, r, i = globalThis.console, a) {
	let o = t.nip46Session(n), s = e.getItem(o);
	if (!s) return null;
	let c = function(e) {
		try {
			let t = JSON.parse(e);
			if (!t || typeof t.remoteSignerPubkey != "string" || !Array.isArray(t.relays) || typeof t.userPubkey != "string") return null;
			let n = r8(t.relayResolution), r = {
				remoteSignerPubkey: t.remoteSignerPubkey,
				relays: i8(t.relays.filter((e) => typeof e == "string")),
				userPubkey: t.userPubkey,
				...n ? { relayResolution: n } : {}
			};
			return typeof t.clientSecretKeyHex == "string" ? {
				...r,
				clientSecretKeyHex: t.clientSecretKeyHex
			} : C6(t.sealedClientSecretKey) ? {
				...r,
				sealedClientSecretKey: {
					version: t.sealedClientSecretKey.version,
					iv: t.sealedClientSecretKey.iv,
					ciphertext: t.sealedClientSecretKey.ciphertext
				}
			} : null;
		} catch {
			return null;
		}
	}(s);
	if (!c) return null;
	if (c.clientSecretKeyHex !== void 0) {
		let t = {
			...c,
			clientSecretKeyHex: c.clientSecretKeyHex
		};
		return r && a && await m8(e, o, s, t, r), t;
	}
	if (!r) return null;
	let { sealedClientSecretKey: l, ...u } = c;
	try {
		let e = _8.get(o), t = await r.unseal(l);
		return l8(o, e) && u8(o, r, t, l), {
			...u,
			clientSecretKeyHex: t
		};
	} catch {
		return i.warn("nip46_session_client_key_unavailable", {
			stage: "unseal",
			reason: "unsealable"
		}), null;
	}
}
async function m8(e, t, n, r, i) {
	let a = _8.get(t);
	try {
		let o = await i.seal(r.clientSecretKeyHex);
		if (!l8(t, a) || e.getItem(t) !== n) return;
		e.setItem(t, d8(r, o)), u8(t, i, r.clientSecretKeyHex, o);
	} catch {}
}
function h8(e, t, n, r, i, a = globalThis.console) {
	let o = t.nip46Session(n), s = c8(o);
	if (!i) return v8.delete(o), e.setItem(o, JSON.stringify(r)), Promise.resolve();
	let c = function(e, t, n) {
		let r = v8.get(e);
		return r?.protection === t && r.clientSecretKeyHex === n ? r.sealed : null;
	}(o, i, r.clientSecretKeyHex), l = () => {
		a.warn("nip46_session_write_failed", {
			stage: "write",
			reason: "storage"
		});
	};
	if (c) {
		try {
			e.setItem(o, d8(r, c));
		} catch {
			l();
		}
		return Promise.resolve();
	}
	let u = {
		...r,
		relays: [...r.relays]
	};
	return i.seal(u.clientSecretKeyHex).then((t) => {
		l8(o, s) && (e.setItem(o, d8(u, t)), u8(o, i, u.clientSecretKeyHex, t));
	}, () => {
		l8(o, s) && (a.warn("nip46_session_client_key_unprotected", {
			stage: "seal",
			reason: "unavailable"
		}), e.setItem(o, JSON.stringify(u)));
	}).catch(l);
}
function g8(e, t, n) {
	let r = t.nip46Session(n);
	c8(r), v8.delete(r), e.removeItem(r);
}
var _8, v8, y8 = e(() => {
	cb(), s8(), _8 = /* @__PURE__ */ new Map(), v8 = /* @__PURE__ */ new Map();
});
function b8(e) {
	if (e === void 0) return S8;
	if (!Array.isArray(e) || e.length === 0) throw TypeError("Nip46Service: permissions must be a non-empty array of strings");
	for (let t of e) if (typeof t != "string" || !/^[^\s,]+$/.test(t)) throw TypeError("Nip46Service: each permission must be a non-empty string without commas or spaces");
	return Object.freeze([...new Set(e)]);
}
function x8(e) {
	let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
	return t ? t.includes("no permission") || t.includes("permission denied") || t.includes("forbidden") || t.includes("not allowed") : !1;
}
var S8, C8 = e(() => {
	S8 = Object.freeze(["get_public_key"]);
});
function w8(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function T8(e) {
	return D(xt(mx.encode(function(e) {
		if (!function(e) {
			if (!gx(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let t = 0; t < 64; t++) {
					let n = e.charCodeAt(t);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let t = 0; t < e.tags.length; t++) {
				let n = e.tags[t];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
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
function E8(e, t) {
	let n = oa.getSharedSecret(e, k("02" + t)).subarray(1, 33);
	return Es(xt, n, mx.encode("nip44-v2"));
}
function ex(e, t) {
	let n = ec(xt, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function tx(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function nx(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = j(n, t);
	return ti(xt, e, r);
}
function rx(e, t, n = P(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = ex(t, n), o = function(e) {
		let t = mx.encode(e), n = t.length;
		if (n < Sx || n > Cx) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
		return j(n >= wx ? j(new Uint8Array([0, 0]), function(e) {
			if (!Number.isSafeInteger(e) || e < wx || e > Cx) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
			let t = /* @__PURE__ */ new Uint8Array(4);
			return new DataView(t.buffer).setUint32(0, e, !1), t;
		}(n)) : function(e) {
			if (!Number.isSafeInteger(e) || e < Sx || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
			let t = /* @__PURE__ */ new Uint8Array(2);
			return new DataView(t.buffer).setUint16(0, e, !1), t;
		}(n), t, new Uint8Array(tx(n) - n));
	}(e), s = vs(r, i, o), c = nx(a, s, n);
	return Ee.encode(j(new Uint8Array([2]), n, s, c));
}
function ix(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length, n;
		if (t < 132) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		try {
			n = Ee.decode(e);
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
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = ex(t, n);
	if (!ba(nx(s, r, n), i)) throw Error("invalid MAC");
	return function(e) {
		let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
		if (n === 0) {
			if ((r = t.getUint32(2)) < wx) throw Error("invalid padding");
			i = 6;
		} else r = n, i = 2;
		let a = e.subarray(i, i + r);
		if (r < Sx || r > Cx || a.length !== r || e.length !== i + tx(r)) throw Error("invalid padding");
		return px.decode(a);
	}(vs(a, o, r));
}
function ax(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function ox(e, t) {
	for (let n = 0; n < e.length; n++) if (ax(e[n], t)) return !0;
	return !1;
}
function sx(e, t) {
	return {
		kind: Ex,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
function cx(e) {
	if (e.length !== a5 || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(i5);
	for (let n = 0; n < i5; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function lx(e, t) {
	if (e.length === 0 && (e = new Uint8Array(i5)), e.length !== i5) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== i5) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < i5; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
async function ux(e) {
	let t = e.match(u5);
	if (t) try {
		let e = t[1], n = new URLSearchParams(t[2]);
		return {
			pubkey: e,
			relays: n.getAll("relay"),
			secret: n.get("secret")
		};
	} catch {}
	return dx(e);
}
async function dx(e) {
	let t = e.match(Tx);
	if (!t) return null;
	let [n, r = "_", i] = t;
	try {
		let e = `https://${i}/.well-known/nostr.json?name=${r}`, t = await (await l5(e, { redirect: "error" })).json(), n = t.names[r];
		return {
			pubkey: n,
			relays: t.nip46[n] || [],
			secret: null
		};
	} catch {
		return null;
	}
}
function fx(e) {
	return Array.isArray(e?.errors) ? e.errors.length ? e.errors.map((e) => String(e?.message || e)).join("; ") : "no relay was tried" : String(e?.message || e);
}
var px, mx, hx, gx, _x, vx, yx, bx, xx, Sx, Cx, wx, Tx, Ex, e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u5, d5, f5, p5, m5 = e(() => {
	fa(), L(), St(), Ts(), Ea(), fa(), rc(), ni(), St(), L(), rt(), px = new TextDecoder("utf-8"), mx = new TextEncoder(), hx = Symbol("verified"), gx = (e) => e instanceof Object, _x = class {
		generateSecretKey() {
			return da.utils.randomSecretKey();
		}
		getPublicKey(e) {
			return D(da.getPublicKey(e));
		}
		finalizeEvent(e, t) {
			return e.pubkey = D(da.getPublicKey(t)), e.id = T8(e), e.sig = D(da.sign(k(T8(e)), t)), e[hx] = !0, e;
		}
		verifyEvent(e) {
			if (typeof e[hx] == "boolean") return e[hx];
			try {
				let t = T8(e);
				if (t !== e.id) return e[hx] = !1, !1;
				let n = da.verify(k(e.sig), k(t), k(e.pubkey));
				return e[hx] = n, n;
			} catch {
				return e[hx] = !1, !1;
			}
		}
	}, (vx = new _x()).generateSecretKey, yx = vx.getPublicKey, bx = vx.finalizeEvent, xx = vx.verifyEvent, Sx = 1, Cx = 0xffffffff, wx = 65536, Tx = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, Ex = 22242, e5 = 24133, t5 = class extends Error {
		constructor(e, t) {
			super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
		}
	}, n5 = class {
		url;
		_connected = !1;
		onclose = null;
		onnotice = (e) => console.debug(`NOTICE from ${this.url}: ${e}`);
		onauth;
		baseEoseTimeout = 4400;
		publishTimeout = 4400;
		pingFrequency = 29e3;
		pingTimeout = 2e4;
		resubscribeBackoff = [
			1e4,
			1e4,
			1e4,
			2e4,
			2e4,
			3e4,
			6e4
		];
		openSubs = /* @__PURE__ */ new Map();
		enablePing;
		enableReconnect;
		idleTimeout = 0;
		idleSince = Date.now();
		ongoingOperations = 0;
		reconnectTimeoutHandle;
		pingIntervalHandle;
		reconnectAttempts = 0;
		skipReconnection = !1;
		idleTimeoutHandle;
		connectionPromise;
		openCountRequests = /* @__PURE__ */ new Map();
		openEventPublishes = /* @__PURE__ */ new Map();
		ws;
		challenge;
		authPromise;
		serial = 0;
		verifyEvent;
		_WebSocket;
		constructor(e, t) {
			this.url = w8(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
		}
		static async connect(e, t) {
			let n = new n5(e, t);
			return await n.connect(t), n;
		}
		closeAllSubscriptions(e) {
			for (let [t, n] of this.openSubs) n.close(e);
			this.openSubs.clear();
			for (let [t, n] of this.openEventPublishes) n.reject(Error(e));
			this.openEventPublishes.clear();
			for (let [t, n] of this.openCountRequests) n.reject(Error(e));
			this.openCountRequests.clear();
		}
		get connected() {
			return this._connected;
		}
		clearIdleTimeout() {
			this.idleTimeoutHandle &&= (clearTimeout(this.idleTimeoutHandle), void 0);
		}
		scheduleIdleClose() {
			this.clearIdleTimeout(), this.idleTimeout > 0 && (this.idleTimeoutHandle = setTimeout(() => {
				this.ongoingOperations === 0 && this.idleSince && this.close();
			}, this.idleTimeout));
		}
		async reconnect() {
			let e = this.resubscribeBackoff[Math.min(this.reconnectAttempts, this.resubscribeBackoff.length - 1)];
			this.reconnectAttempts++, this.reconnectTimeoutHandle = setTimeout(async () => {
				try {
					await this.connect();
				} catch {}
			}, e);
		}
		handleHardClose(e) {
			this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.enableReconnect && !this.skipReconnection ? this.reconnect() : (this.onclose?.(), this.closeAllSubscriptions(e));
		}
		async connect(e) {
			let t;
			return this.connectionPromise ||= (this.challenge = void 0, this.authPromise = void 0, this.skipReconnection = !1, new Promise((n, r) => {
				e?.timeout && (t = setTimeout(() => {
					r("connection timed out"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection timed out");
				}, e.timeout)), e?.abort && (e.abort.onabort = r);
				try {
					this.ws = new this._WebSocket(this.url);
				} catch (e) {
					clearTimeout(t), r(e);
					return;
				}
				this.ws.onopen = () => {
					this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), clearTimeout(t), this._connected = !0;
					let e = this.reconnectAttempts > 0;
					this.reconnectAttempts = 0;
					for (let t of this.openSubs.values()) {
						t.eosed = !1;
						let n = e ? t.lastEmitted : void 0, r;
						if (n !== void 0) {
							r = t.filters.map((e) => e.since), t.filters = t.filters.map((e) => ({ ...e }));
							let e = Math.min(Math.floor(Date.now() / 1e3), n);
							for (let n of t.filters) n.since = e;
						}
						if (t.fire(), r) for (let e = 0; e < t.filters.length; e++) {
							let n = r[e];
							n === void 0 ? delete t.filters[e].since : t.filters[e].since = n;
						}
					}
					this.enablePing && (this.pingIntervalHandle = setInterval(() => this.pingpong(), this.pingFrequency)), n();
				}, this.ws.onerror = () => {
					clearTimeout(t), r("connection failed"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection failed");
				}, this.ws.onclose = (e) => {
					clearTimeout(t), r(e.message || "websocket closed"), this.handleHardClose("relay connection closed");
				}, this.ws.onmessage = this._onmessage.bind(this);
			})), this.connectionPromise;
		}
		waitForPingPong() {
			return new Promise((e) => {
				this.ws.once("pong", () => e(!0)), this.ws.ping();
			});
		}
		waitForDummyReq() {
			return new Promise((e, t) => {
				if (!this.connectionPromise) return t(/* @__PURE__ */ Error(`no connection to ${this.url}, can't ping`));
				try {
					let t = this.subscribe([{
						ids: ["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],
						limit: 1
					}], {
						label: "<forced-ping>",
						oneose: () => {
							e(!0), t.close();
						},
						onclose() {
							e(!0);
						},
						eoseTimeout: this.pingTimeout + 1e3
					});
				} catch (e) {
					t(e);
				}
			});
		}
		async pingpong() {
			this.ws?.readyState === 1 && (await Promise.any([this.ws && this.ws.ping && this.ws.once ? this.waitForPingPong() : this.waitForDummyReq(), new Promise((e) => setTimeout(() => e(!1), this.pingTimeout))]) || this.ws?.readyState === this._WebSocket.OPEN && this.ws?.close());
		}
		async send(e) {
			if (!this.connectionPromise) throw new t5(e, this.url);
			this.connectionPromise.then(() => {
				this.ws?.send(e);
			});
		}
		async auth(e) {
			let t = this.challenge;
			if (!t) throw Error("can't perform auth, no challenge was received");
			if (this.authPromise) return this.authPromise;
			let n = new Promise(async (n, r) => {
				try {
					let i = await e(sx(this.url, t)), a = setTimeout(() => {
						let e = this.openEventPublishes.get(i.id);
						e && (e.reject(/* @__PURE__ */ Error("auth timed out")), this.openEventPublishes.delete(i.id));
					}, this.publishTimeout);
					this.openEventPublishes.set(i.id, {
						resolve: n,
						reject: r,
						timeout: a
					});
					try {
						await this.send("[\"AUTH\"," + JSON.stringify(i) + "]");
					} catch (e) {
						throw clearTimeout(a), this.openEventPublishes.delete(i.id), e;
					}
				} catch (e) {
					r(e);
				}
			});
			return n.catch(() => {
				this.authPromise === n && (this.authPromise = void 0);
			}), this.authPromise = n, n;
		}
		async publish(e) {
			this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++;
			let t = new Promise((t, n) => {
				let r = setTimeout(() => {
					let t = this.openEventPublishes.get(e.id);
					t && (t.reject(/* @__PURE__ */ Error("publish timed out")), this.openEventPublishes.delete(e.id));
				}, this.publishTimeout);
				this.openEventPublishes.set(e.id, {
					resolve: t,
					reject: n,
					timeout: r
				});
			});
			try {
				await this.send("[\"EVENT\"," + JSON.stringify(e) + "]");
			} catch (t) {
				let n = this.openEventPublishes.get(e.id);
				n && (n.reject(t), this.openEventPublishes.delete(e.id));
			}
			return this.ongoingOperations--, this.ongoingOperations === 0 && (this.idleSince = Date.now(), this.scheduleIdleClose()), t;
		}
		async count(e, t) {
			return (await this.countWithHLL(e, t)).count;
		}
		async countWithHLL(e, t) {
			this.serial++;
			let n = t?.id || "count:" + this.serial, r = new Promise((e, t) => {
				this.openCountRequests.set(n, {
					resolve: e,
					reject: t
				});
			});
			try {
				await this.send("[\"COUNT\",\"" + n + "\"," + JSON.stringify(e).substring(1));
			} catch (e) {
				let t = this.openCountRequests.get(n);
				t && (t.reject(e), this.openCountRequests.delete(n));
			}
			return r;
		}
		subscribe(e, t) {
			t.label !== "<forced-ping>" && (this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++);
			let n = this.prepareSubscription(e, t);
			return n.fire(), t.abort && (t.abort.onabort = () => n.close(String(t.abort.reason || "<aborted>"))), n;
		}
		prepareSubscription(e, t) {
			this.serial++;
			let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new r5(this, n, e, t);
			return this.openSubs.set(n, r), r;
		}
		close() {
			this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
		}
		_onmessage(e) {
			let t = e.data;
			if (!t) return;
			let n = function(e) {
				let t = e.slice(0, 22).indexOf("\"EVENT\"");
				if (t === -1) return null;
				let n = e.slice(t + 7 + 1).indexOf("\"");
				if (n === -1) return null;
				let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
				if (i === -1) return null;
				let a = r + 1 + i;
				return e.slice(r + 1, a);
			}(t);
			if (n) {
				let e = this.openSubs.get(n);
				if (!e) return;
				let r = function(e, t) {
					let n = e.indexOf(`"${t}":`) + 5, r = e.slice(n).indexOf("\"") + n + 1;
					return e.slice(r, r + 64);
				}(t, "id"), i = e.alreadyHaveEvent?.(r);
				if (e.receivedEvent?.(this, r), i) return;
			}
			try {
				let e = JSON.parse(t);
				switch (e[0]) {
					case "EVENT": {
						let t = this.openSubs.get(e[1]), n = e[2];
						ox(t.filters, n) && this.verifyEvent(n, this.url) ? ((!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at), t.onevent(n)) : t.oninvalidevent?.(n);
						return;
					}
					case "COUNT": {
						let t = e[1], n = e[2], r = this.openCountRequests.get(t);
						r && (r.resolve(n), this.openCountRequests.delete(t));
						return;
					}
					case "EOSE": {
						let t = this.openSubs.get(e[1]);
						if (!t) return;
						t.receivedEose();
						return;
					}
					case "OK": {
						let t = e[1], n = e[2], r = e[3], i = this.openEventPublishes.get(t);
						i && (clearTimeout(i.timeout), n ? i.resolve(r) : i.reject(Error(r)), this.openEventPublishes.delete(t));
						return;
					}
					case "CLOSED": {
						let t = e[1], n = this.openSubs.get(t);
						if (!n) {
							let n = this.openCountRequests.get(t);
							n && (n.reject(Error(e[2])), this.openCountRequests.delete(t));
							return;
						}
						n.closed = !0, n.close(e[2]);
						return;
					}
					case "NOTICE":
						this.onnotice(e[1]);
						return;
					case "AUTH":
						this.challenge = e[1], this.onauth && this.auth(this.onauth).catch((e) => {
							e instanceof t5 || console.warn("automatic auth failed:", e);
						});
						return;
					default: this.openSubs.get(e[1])?.oncustom?.(e);
				}
			} catch (e) {
				try {
					let [n, r, i] = JSON.parse(t);
					console.warn(`[nostr] relay ${this.url} error processing message:`, e, i);
				} catch {
					console.warn(`[nostr] relay ${this.url} error processing message:`, e);
				}
			}
		}
	}, r5 = class {
		relay;
		id;
		lastEmitted;
		closed = !1;
		eosed = !1;
		filters;
		alreadyHaveEvent;
		receivedEvent;
		onevent;
		oninvalidevent;
		oneose;
		onclose;
		oncustom;
		eoseTimeout;
		eoseTimeoutHandle;
		constructor(e, t, n, r) {
			if (n.length === 0) throw Error("subscription can't be created with zero filters");
			this.relay = e, this.filters = n, this.id = t, this.alreadyHaveEvent = r.alreadyHaveEvent, this.receivedEvent = r.receivedEvent, this.eoseTimeout = r.eoseTimeout || e.baseEoseTimeout, this.oneose = r.oneose, this.onclose = r.onclose, this.oninvalidevent = r.oninvalidevent, this.onevent = r.onevent || ((e) => {
				console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`, e);
			});
		}
		fire() {
			this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)).catch(() => {
				clearTimeout(this.eoseTimeoutHandle), this.close("relay connection closed");
			}), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
		}
		receivedEose() {
			this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
		}
		close(e = "closed by caller") {
			!this.closed && this.relay.connected && (this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]").catch((e) => {
				e instanceof t5 || console.warn("sending CLOSE failed:", e);
			}), this.closed = !0), this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
		}
	}, i5 = 256, a5 = i5 * 2, new TextEncoder(), o5 = class {
		relays = /* @__PURE__ */ new Map();
		seenOn = /* @__PURE__ */ new Map();
		trackRelays = !1;
		verifyEvent;
		enablePing;
		enableReconnect;
		idleTimeout = 2e4;
		automaticallyAuth;
		onRelayConnectionFailure;
		onRelayConnectionSuccess;
		allowConnectingToRelay;
		maxWaitForConnection;
		_WebSocket;
		constructor(e) {
			this.verifyEvent = e.verifyEvent, this._WebSocket = e.websocketImplementation, this.enablePing = e.enablePing, this.enableReconnect = e.enableReconnect || !1, e.idleTimeout && (this.idleTimeout = e.idleTimeout), this.automaticallyAuth = e.automaticallyAuth, this.onRelayConnectionFailure = e.onRelayConnectionFailure, this.onRelayConnectionSuccess = e.onRelayConnectionSuccess, this.allowConnectingToRelay = e.allowConnectingToRelay, this.maxWaitForConnection = e.maxWaitForConnection || 3e3;
		}
		async ensureRelay(e, t) {
			e = w8(e);
			let n = this.relays.get(e);
			if (n || (n = new n5(e, {
				verifyEvent: this.verifyEvent,
				websocketImplementation: this._WebSocket,
				enablePing: this.enablePing,
				enableReconnect: this.enableReconnect,
				idleTimeout: this.idleTimeout
			}), n.onclose = () => {
				this.relays.delete(e);
			}, this.relays.set(e, n)), this.automaticallyAuth) {
				let t = this.automaticallyAuth(e);
				t && (n.onauth = t);
			}
			try {
				await n.connect({
					timeout: t?.connectionTimeout,
					abort: t?.abort
				});
			} catch (t) {
				throw this.relays.delete(e), t;
			}
			return n;
		}
		close(e) {
			e.map(w8).forEach((e) => {
				this.relays.get(e)?.close(), this.relays.delete(e);
			});
		}
		subscribe(e, t, n) {
			let r = [], i = [];
			for (let n = 0; n < e.length; n++) {
				let a = w8(e[n]);
				r.find((e) => e.url === a) || i.indexOf(a) === -1 && (i.push(a), r.push({
					url: a,
					filter: t
				}));
			}
			return this.subscribeMap(r, n);
		}
		subscribeMany(e, t, n) {
			return this.subscribe(e, t, n);
		}
		subscribeMap(e, t) {
			let n = /* @__PURE__ */ new Map();
			for (let t of e) {
				let { url: e, filter: r } = t;
				n.has(e) || n.set(e, []), n.get(e).push(r);
			}
			let r = Array.from(n.entries()).map(([e, t]) => ({
				url: e,
				filters: t
			}));
			this.trackRelays && (t.receivedEvent = (e, t) => {
				let n = this.seenOn.get(t);
				n || (n = /* @__PURE__ */ new Set(), this.seenOn.set(t, n)), n.add(e);
			});
			let i = /* @__PURE__ */ new Set(), a = [], o = [], s = (e) => {
				o[e] || (o[e] = !0, o.filter((e) => e).length === r.length && (t.oneose?.(), s = () => {}));
			}, c = [], l = (e, n, i) => {
				c[e] || (s(e), c[e] = {
					url: n,
					reason: i
				}, c.filter((e) => e).length === r.length && (t.onclose?.(c), l = () => {}));
			}, u = (e) => t.alreadyHaveEvent?.(e) ? !0 : i.has(e), d = function(e) {
				i.add(e.id), t.onevent?.call(this, e);
			}, f = Promise.all(r.map(async ({ url: e, filters: n }, r) => {
				if (this.allowConnectingToRelay?.(e, ["read", n]) === !1) {
					l(r, e, "connection skipped by allowConnectingToRelay");
					return;
				}
				let i;
				try {
					i = await this.ensureRelay(e, {
						connectionTimeout: this.maxWaitForConnection < (t.maxWait || 0) ? Math.max(t.maxWait * .8, t.maxWait - 1e3) : this.maxWaitForConnection,
						abort: t.abort
					});
				} catch (t) {
					this.onRelayConnectionFailure?.(e), l(r, e, t?.message || String(t));
					return;
				}
				this.onRelayConnectionSuccess?.(e);
				let o = i.subscribe(n, {
					...t,
					oneose: () => s(r),
					onclose: (a) => {
						a.startsWith("auth-required: ") && t.onauth ? i.auth(t.onauth).then(() => {
							i.subscribe(n, {
								...t,
								oneose: () => s(r),
								onclose: (t) => {
									l(r, e, t);
								},
								onevent: t.onevent && d,
								alreadyHaveEvent: u,
								eoseTimeout: t.maxWait,
								abort: t.abort
							});
						}).catch((t) => {
							l(r, e, `auth was required and attempted, but failed with: ${t}`);
						}) : l(r, e, a);
					},
					onevent: t.onevent && d,
					alreadyHaveEvent: u,
					eoseTimeout: t.maxWait,
					abort: t.abort
				});
				a.push(o);
			}));
			return { async close(e) {
				await f, a.forEach((t) => {
					t.close(e);
				});
			} };
		}
		subscribeEose(e, t, n) {
			let r;
			return r = this.subscribe(e, t, {
				...n,
				oneose() {
					let t = "closed automatically on eose";
					r ? r.close(t) : n.onclose?.(e.map((e) => ({
						url: e,
						reason: t
					})));
				}
			});
		}
		subscribeManyEose(e, t, n) {
			return this.subscribeEose(e, t, n);
		}
		async querySync(e, t, n) {
			return new Promise(async (r) => {
				let i = [];
				this.subscribeEose(e, t, {
					...n,
					onevent(e) {
						i.push(e);
					},
					onclose(e) {
						r(i);
					}
				});
			});
		}
		async get(e, t, n) {
			t.limit = 1;
			let r = await this.querySync(e, t, n);
			return r.sort((e, t) => t.created_at - e.created_at), r[0] || null;
		}
		async countMany(e, t, n, r) {
			let i = function(e, t) {
				switch (t) {
					case "reactions": return {
						"#e": [e],
						kinds: [7]
					};
					case "reposts": return {
						"#e": [e],
						kinds: [6]
					};
					case "quotes": return {
						"#q": [e],
						kinds: [1, 1111]
					};
					case "replies": return {
						"#e": [e],
						kinds: [1]
					};
					case "comments": return {
						"#E": [e],
						kinds: [1111]
					};
					case "followers": return {
						"#p": [e],
						kinds: [3]
					};
				}
			}(t, n), a = [];
			for (let t = 0; t < e.length; t++) {
				let n = w8(e[t]);
				a.indexOf(n) === -1 && a.push(n);
			}
			let o = await Promise.all(a.map(async (e) => {
				if (this.allowConnectingToRelay?.(e, ["read", [i]]) === !1) return null;
				let t;
				try {
					t = await this.ensureRelay(e, {
						connectionTimeout: this.maxWaitForConnection < (r?.maxWait || 0) ? Math.max(r.maxWait * .8, r.maxWait - 1e3) : this.maxWaitForConnection,
						abort: r?.abort
					});
				} catch {
					return this.onRelayConnectionFailure?.(e), null;
				}
				return this.onRelayConnectionSuccess?.(e), t.countWithHLL([i], { id: r?.id }).catch(() => null);
			})), s = 0, c;
			for (let e of o) {
				if (!e || (e.count > s && (s = e.count), !e.hll || e.hll.length !== 512)) continue;
				let t = cx(e.hll);
				t && (c = lx(c || /* @__PURE__ */ new Uint8Array(), t));
			}
			return c ? {
				count: s,
				hll: function(e) {
					if (e.length !== i5) throw Error(`invalid number of registers ${e.length}`);
					let t = "";
					for (let n = 0; n < i5; n++) t += e[n].toString(16).padStart(2, "0");
					return t;
				}(c)
			} : { count: s };
		}
		publish(e, t, n) {
			return e.map(w8).map(async (e, r, i) => {
				if (i.indexOf(e) !== r) return Promise.reject("duplicate url");
				if (this.allowConnectingToRelay?.(e, ["write", t]) === !1) return Promise.reject("connection skipped by allowConnectingToRelay");
				let a;
				try {
					a = await this.ensureRelay(e, {
						connectionTimeout: this.maxWaitForConnection < (n?.maxWait || 0) ? Math.max(n.maxWait * .8, n.maxWait - 1e3) : this.maxWaitForConnection,
						abort: n?.abort
					});
				} catch (t) {
					return this.onRelayConnectionFailure?.(e), Promise.reject("connection failure: " + String(t));
				}
				return a.publish(t).catch(async (e) => {
					if (e instanceof Error && e.message.startsWith("auth-required: ") && n?.onauth) return await a.auth(n.onauth), a.publish(t);
					throw e;
				}).then((e) => {
					if (this.trackRelays) {
						let e = this.seenOn.get(t.id);
						e || (e = /* @__PURE__ */ new Set(), this.seenOn.set(t.id, e)), e.add(a);
					}
					return e;
				});
			});
		}
		listConnectionStatus() {
			let e = /* @__PURE__ */ new Map();
			return this.relays.forEach((t, n) => e.set(n, t.connected)), e;
		}
		destroy() {
			this.relays.forEach((e) => e.close()), this.relays = /* @__PURE__ */ new Map();
		}
		pruneIdleRelays(e = 1e4) {
			let t = [];
			for (let [n, r] of this.relays) r.idleSince && Date.now() - r.idleSince >= e && (this.relays.delete(n), t.push(n), r.close());
			return t;
		}
	};
	try {
		s5 = WebSocket;
	} catch {}
	c5 = class extends o5 {
		constructor(e) {
			super({
				verifyEvent: xx,
				websocketImplementation: s5,
				maxWaitForConnection: 3e3,
				...e
			});
		}
	};
	try {
		l5 = fetch;
	} catch {}
	u5 = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/, d5 = 3e4, f5 = 3e5, p5 = class {
		params;
		pool;
		subCloser;
		isOpen;
		serial;
		idPrefix;
		subGeneration;
		listeners;
		waitingForAuth;
		secretKey;
		conversationKey;
		bp;
		cachedPubKey;
		constructor(e, t) {
			this.params = t, this.pool = t.pool || new c5(), this.secretKey = e, this.isOpen = !1, this.idPrefix = Math.random().toString(36).substring(7), this.serial = 0, this.subGeneration = 0, this.listeners = {}, this.waitingForAuth = {};
		}
		static fromBunker(e, t, n = {}) {
			if (t.relays.length === 0) throw Error("no relays specified for this bunker");
			let r = new p5(e, n);
			return r.conversationKey = E8(e, t.pubkey), r.bp = t, r.setupSubscription(), r;
		}
		static async fromURI(e, t, n = {}, r = 3e5) {
			let i = new URL(t), a = i.searchParams.get("secret");
			if (!a) throw Error("nostrconnect:// URI has no secret");
			let o = new p5(e, n), s = yx(e);
			return new Promise((t, c) => {
				let l = !1, u = o.pool.subscribe(i.searchParams.getAll("relay"), {
					kinds: [e5],
					"#p": [s],
					limit: 0
				}, {
					onevent: async (r) => {
						try {
							let s = E8(e, r.pubkey), c = ix(r.content, s);
							JSON.parse(c).result === a && (u.close(), o.bp = {
								pubkey: r.pubkey,
								relays: i.searchParams.getAll("relay"),
								secret: a
							}, o.conversationKey = E8(e, r.pubkey), o.setupSubscription(), l = !0, n.skipSwitchRelays || await Promise.race([new Promise((e) => setTimeout(e, 1e3)), o.switchRelays()]), t(o));
						} catch (e) {
							console.warn("failed to process potential connection event", e);
						}
					},
					onclose: () => {
						l || c(/* @__PURE__ */ Error("subscription closed before connection was established."));
					},
					maxWait: typeof r == "number" ? r : void 0,
					abort: typeof r == "number" ? void 0 : r
				});
			});
		}
		setupSubscription() {
			let e = this.listeners, t = this.waitingForAuth, n = this.conversationKey, r = ++this.subGeneration;
			this.subCloser = this.pool.subscribe(this.bp.relays, {
				kinds: [e5],
				authors: [this.bp.pubkey],
				"#p": [yx(this.secretKey)],
				limit: 0
			}, {
				onevent: async (r) => {
					let i;
					try {
						i = JSON.parse(ix(r.content, n));
					} catch {
						return;
					}
					let { id: a, result: o, error: s } = i;
					if (a) {
						if (o === "auth_url" && t[a]) {
							delete t[a], this.params.onauth ? (this.armTimeout(a, this.params.authTimeout ?? f5), this.params.onauth(s ?? "")) : this.rejectListener(a, /* @__PURE__ */ Error(`nostr-tools/nip46: remote signer ${this.bp.pubkey} requires auth to answer "${e[a]?.method}" but there was no onauth() callback configured`));
							return;
						}
						s == null ? o == null ? this.rejectListener(a, /* @__PURE__ */ Error("nostr-tools/nip46: remote signer response has neither result nor error")) : this.resolveListener(a, o) : this.rejectListener(a, Error(s));
					}
				},
				onclose: () => {
					this.subGeneration === r && (this.subCloser = void 0), this.rejectAll(/* @__PURE__ */ Error("nostr-tools/nip46: subscription to the remote signer was closed"), r);
				}
			}), this.isOpen = !0;
		}
		armTimeout(e, t) {
			let n = this.listeners[e];
			if (!n || (n.timeout && clearTimeout(n.timeout), !Number.isFinite(t) || t <= 0)) return;
			let r = setTimeout(() => {
				this.rejectListener(e, /* @__PURE__ */ Error(`nostr-tools/nip46: timeout after ${t}ms waiting for "${n.method}"`));
			}, t);
			r?.unref?.(), n.timeout = r;
		}
		finishRequest(e, t) {
			let n = this.listeners[e];
			n && (delete this.listeners[e], delete this.waitingForAuth[e], n.timeout && clearTimeout(n.timeout), t instanceof Error ? n.reject(t) : n.resolve(t));
		}
		resolveListener(e, t) {
			this.finishRequest(e, t);
		}
		rejectListener(e, t) {
			this.finishRequest(e, t instanceof Error ? t : Error(String(t)));
		}
		rejectAll(e, t) {
			for (let n of Object.keys(this.listeners)) t !== void 0 && this.listeners[n].generation !== t || this.rejectListener(n, e);
		}
		async switchRelays() {
			try {
				let e = await this.sendRequest("switch_relays", []), t = JSON.parse(e);
				if (!t || JSON.stringify(t.sort()) === JSON.stringify(this.bp.relays)) return !1;
				this.bp.relays = t;
				let n = this.subCloser;
				return setTimeout(() => {
					n.close();
				}, 5e3), this.subCloser = void 0, this.setupSubscription(), !0;
			} catch {
				return !1;
			}
		}
		async close() {
			this.isOpen = !1, this.rejectAll(/* @__PURE__ */ Error("nostr-tools/nip46: signer was closed")), this.subCloser?.close(), this.subCloser = void 0;
		}
		async sendRequest(e, t) {
			if (!this.isOpen) throw Error("this signer is not open anymore, create a new one");
			this.subCloser || this.setupSubscription(), this.serial++;
			let n = `${this.idPrefix}-${this.serial}`, r = rx(JSON.stringify({
				id: n,
				method: e,
				params: t
			}), this.conversationKey), i = bx({
				kind: e5,
				tags: [["p", this.bp.pubkey]],
				content: r,
				created_at: Math.floor(Date.now() / 1e3)
			}, this.secretKey);
			return new Promise((t, r) => {
				this.listeners[n] = {
					method: e,
					generation: this.subGeneration,
					timeout: void 0,
					resolve: t,
					reject: r
				}, this.waitingForAuth[n] = !0, this.armTimeout(n, this.params.timeout ?? d5), Promise.any(this.pool.publish(this.bp.relays, i)).catch((t) => {
					this.rejectListener(n, /* @__PURE__ */ Error(`nostr-tools/nip46: failed to send "${e}" to any relay: ${fx(t)}`));
				});
			});
		}
		async ping() {
			let e = await this.sendRequest("ping", []);
			if (e !== "pong") throw Error(`result is not pong: ${e}`);
		}
		async connect(e) {
			let t = [this.bp.pubkey, this.bp.secret || ""];
			e && (t.push(""), t.push(JSON.stringify(e))), await this.sendRequest("connect", t);
		}
		async logout() {
			let e = await this.sendRequest("logout", []);
			if (e !== "ack") throw Error(`result is not ack: ${e}`);
			await this.close();
		}
		async getPublicKey() {
			return this.cachedPubKey ||= await this.sendRequest("get_public_key", []), this.cachedPubKey;
		}
		async signEvent(e) {
			let t = await this.sendRequest("sign_event", [JSON.stringify(e)]), n = JSON.parse(t);
			if (xx(n)) return n;
			throw Error(`event returned from bunker is improperly signed: ${JSON.stringify(n)}`);
		}
		async nip04Encrypt(e, t) {
			return await this.sendRequest("nip04_encrypt", [e, t]);
		}
		async nip04Decrypt(e, t) {
			return await this.sendRequest("nip04_decrypt", [e, t]);
		}
		async nip44Encrypt(e, t) {
			return await this.sendRequest("nip44_encrypt", [e, t]);
		}
		async nip44Decrypt(e, t) {
			return await this.sendRequest("nip44_decrypt", [e, t]);
		}
	};
});
function h5(e, t, n) {
	return new Promise((r, i) => {
		let a = setTimeout(() => {
			i(new b4("timeout", n));
		}, t);
		e.then((e) => {
			clearTimeout(a), r(e);
		}, (e) => {
			clearTimeout(a), i(e);
		});
	});
}
function g5(e, t, n, r) {
	e.debug("[NIP-46] phase timing", {
		phase: t,
		outcome: r,
		durationMs: Date.now() - n
	});
}
var _5 = e(() => {
	w4();
});
function v5(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function y5(e) {
	return D(xt(E5.encode(function(e) {
		if (!function(e) {
			if (!t7(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let t = 0; t < 64; t++) {
					let n = e.charCodeAt(t);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let t = 0; t < e.tags.length; t++) {
				let n = e.tags[t];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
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
function b5(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function x5(e, t) {
	for (let n = 0; n < e.length; n++) if (b5(e[n], t)) return !0;
	return !1;
}
function S5(e, t) {
	return {
		kind: a7,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
function C5(e) {
	if (e.length !== u7 || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(l7);
	for (let n = 0; n < l7; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function w5(e, t) {
	if (e.length === 0 && (e = new Uint8Array(l7)), e.length !== l7) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== l7) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < l7; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
function T5(e) {
	f7 = e;
}
var E5, e7, t7, n7, r7, i7, a7, o7, s7, c7, l7, u7, d7, f7, p7, m7 = e(() => {
	fa(), L(), St(), new TextDecoder("utf-8"), E5 = new TextEncoder(), e7 = Symbol("verified"), t7 = (e) => e instanceof Object, n7 = class {
		generateSecretKey() {
			return da.utils.randomSecretKey();
		}
		getPublicKey(e) {
			return D(da.getPublicKey(e));
		}
		finalizeEvent(e, t) {
			return e.pubkey = D(da.getPublicKey(t)), e.id = y5(e), e.sig = D(da.sign(k(y5(e)), t)), e[e7] = !0, e;
		}
		verifyEvent(e) {
			if (typeof e[e7] == "boolean") return e[e7];
			try {
				let t = y5(e);
				if (t !== e.id) return e[e7] = !1, !1;
				let n = da.verify(k(e.sig), k(t), k(e.pubkey));
				return e[e7] = n, n;
			} catch {
				return e[e7] = !1, !1;
			}
		}
	}, (r7 = new n7()).generateSecretKey, r7.getPublicKey, r7.finalizeEvent, i7 = r7.verifyEvent, a7 = 22242, o7 = class extends Error {
		constructor(e, t) {
			super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
		}
	}, s7 = class {
		url;
		_connected = !1;
		onclose = null;
		onnotice = (e) => console.debug(`NOTICE from ${this.url}: ${e}`);
		onauth;
		baseEoseTimeout = 4400;
		publishTimeout = 4400;
		pingFrequency = 29e3;
		pingTimeout = 2e4;
		resubscribeBackoff = [
			1e4,
			1e4,
			1e4,
			2e4,
			2e4,
			3e4,
			6e4
		];
		openSubs = /* @__PURE__ */ new Map();
		enablePing;
		enableReconnect;
		idleTimeout = 0;
		idleSince = Date.now();
		ongoingOperations = 0;
		reconnectTimeoutHandle;
		pingIntervalHandle;
		reconnectAttempts = 0;
		skipReconnection = !1;
		idleTimeoutHandle;
		connectionPromise;
		openCountRequests = /* @__PURE__ */ new Map();
		openEventPublishes = /* @__PURE__ */ new Map();
		ws;
		challenge;
		authPromise;
		serial = 0;
		verifyEvent;
		_WebSocket;
		constructor(e, t) {
			this.url = v5(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
		}
		static async connect(e, t) {
			let n = new s7(e, t);
			return await n.connect(t), n;
		}
		closeAllSubscriptions(e) {
			for (let [t, n] of this.openSubs) n.close(e);
			this.openSubs.clear();
			for (let [t, n] of this.openEventPublishes) n.reject(Error(e));
			this.openEventPublishes.clear();
			for (let [t, n] of this.openCountRequests) n.reject(Error(e));
			this.openCountRequests.clear();
		}
		get connected() {
			return this._connected;
		}
		clearIdleTimeout() {
			this.idleTimeoutHandle &&= (clearTimeout(this.idleTimeoutHandle), void 0);
		}
		scheduleIdleClose() {
			this.clearIdleTimeout(), this.idleTimeout > 0 && (this.idleTimeoutHandle = setTimeout(() => {
				this.ongoingOperations === 0 && this.idleSince && this.close();
			}, this.idleTimeout));
		}
		async reconnect() {
			let e = this.resubscribeBackoff[Math.min(this.reconnectAttempts, this.resubscribeBackoff.length - 1)];
			this.reconnectAttempts++, this.reconnectTimeoutHandle = setTimeout(async () => {
				try {
					await this.connect();
				} catch {}
			}, e);
		}
		handleHardClose(e) {
			this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.enableReconnect && !this.skipReconnection ? this.reconnect() : (this.onclose?.(), this.closeAllSubscriptions(e));
		}
		async connect(e) {
			let t;
			return this.connectionPromise ||= (this.challenge = void 0, this.authPromise = void 0, this.skipReconnection = !1, new Promise((n, r) => {
				e?.timeout && (t = setTimeout(() => {
					r("connection timed out"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection timed out");
				}, e.timeout)), e?.abort && (e.abort.onabort = r);
				try {
					this.ws = new this._WebSocket(this.url);
				} catch (e) {
					clearTimeout(t), r(e);
					return;
				}
				this.ws.onopen = () => {
					this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), clearTimeout(t), this._connected = !0;
					let e = this.reconnectAttempts > 0;
					this.reconnectAttempts = 0;
					for (let t of this.openSubs.values()) {
						t.eosed = !1;
						let n = e ? t.lastEmitted : void 0, r;
						if (n !== void 0) {
							r = t.filters.map((e) => e.since), t.filters = t.filters.map((e) => ({ ...e }));
							let e = Math.min(Math.floor(Date.now() / 1e3), n);
							for (let n of t.filters) n.since = e;
						}
						if (t.fire(), r) for (let e = 0; e < t.filters.length; e++) {
							let n = r[e];
							n === void 0 ? delete t.filters[e].since : t.filters[e].since = n;
						}
					}
					this.enablePing && (this.pingIntervalHandle = setInterval(() => this.pingpong(), this.pingFrequency)), n();
				}, this.ws.onerror = () => {
					clearTimeout(t), r("connection failed"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection failed");
				}, this.ws.onclose = (e) => {
					clearTimeout(t), r(e.message || "websocket closed"), this.handleHardClose("relay connection closed");
				}, this.ws.onmessage = this._onmessage.bind(this);
			})), this.connectionPromise;
		}
		waitForPingPong() {
			return new Promise((e) => {
				this.ws.once("pong", () => e(!0)), this.ws.ping();
			});
		}
		waitForDummyReq() {
			return new Promise((e, t) => {
				if (!this.connectionPromise) return t(/* @__PURE__ */ Error(`no connection to ${this.url}, can't ping`));
				try {
					let t = this.subscribe([{
						ids: ["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],
						limit: 1
					}], {
						label: "<forced-ping>",
						oneose: () => {
							e(!0), t.close();
						},
						onclose() {
							e(!0);
						},
						eoseTimeout: this.pingTimeout + 1e3
					});
				} catch (e) {
					t(e);
				}
			});
		}
		async pingpong() {
			this.ws?.readyState === 1 && (await Promise.any([this.ws && this.ws.ping && this.ws.once ? this.waitForPingPong() : this.waitForDummyReq(), new Promise((e) => setTimeout(() => e(!1), this.pingTimeout))]) || this.ws?.readyState === this._WebSocket.OPEN && this.ws?.close());
		}
		async send(e) {
			if (!this.connectionPromise) throw new o7(e, this.url);
			this.connectionPromise.then(() => {
				this.ws?.send(e);
			});
		}
		async auth(e) {
			let t = this.challenge;
			if (!t) throw Error("can't perform auth, no challenge was received");
			if (this.authPromise) return this.authPromise;
			let n = new Promise(async (n, r) => {
				try {
					let i = await e(S5(this.url, t)), a = setTimeout(() => {
						let e = this.openEventPublishes.get(i.id);
						e && (e.reject(/* @__PURE__ */ Error("auth timed out")), this.openEventPublishes.delete(i.id));
					}, this.publishTimeout);
					this.openEventPublishes.set(i.id, {
						resolve: n,
						reject: r,
						timeout: a
					});
					try {
						await this.send("[\"AUTH\"," + JSON.stringify(i) + "]");
					} catch (e) {
						throw clearTimeout(a), this.openEventPublishes.delete(i.id), e;
					}
				} catch (e) {
					r(e);
				}
			});
			return n.catch(() => {
				this.authPromise === n && (this.authPromise = void 0);
			}), this.authPromise = n, n;
		}
		async publish(e) {
			this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++;
			let t = new Promise((t, n) => {
				let r = setTimeout(() => {
					let t = this.openEventPublishes.get(e.id);
					t && (t.reject(/* @__PURE__ */ Error("publish timed out")), this.openEventPublishes.delete(e.id));
				}, this.publishTimeout);
				this.openEventPublishes.set(e.id, {
					resolve: t,
					reject: n,
					timeout: r
				});
			});
			try {
				await this.send("[\"EVENT\"," + JSON.stringify(e) + "]");
			} catch (t) {
				let n = this.openEventPublishes.get(e.id);
				n && (n.reject(t), this.openEventPublishes.delete(e.id));
			}
			return this.ongoingOperations--, this.ongoingOperations === 0 && (this.idleSince = Date.now(), this.scheduleIdleClose()), t;
		}
		async count(e, t) {
			return (await this.countWithHLL(e, t)).count;
		}
		async countWithHLL(e, t) {
			this.serial++;
			let n = t?.id || "count:" + this.serial, r = new Promise((e, t) => {
				this.openCountRequests.set(n, {
					resolve: e,
					reject: t
				});
			});
			try {
				await this.send("[\"COUNT\",\"" + n + "\"," + JSON.stringify(e).substring(1));
			} catch (e) {
				let t = this.openCountRequests.get(n);
				t && (t.reject(e), this.openCountRequests.delete(n));
			}
			return r;
		}
		subscribe(e, t) {
			t.label !== "<forced-ping>" && (this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++);
			let n = this.prepareSubscription(e, t);
			return n.fire(), t.abort && (t.abort.onabort = () => n.close(String(t.abort.reason || "<aborted>"))), n;
		}
		prepareSubscription(e, t) {
			this.serial++;
			let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new c7(this, n, e, t);
			return this.openSubs.set(n, r), r;
		}
		close() {
			this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
		}
		_onmessage(e) {
			let t = e.data;
			if (!t) return;
			let n = function(e) {
				let t = e.slice(0, 22).indexOf("\"EVENT\"");
				if (t === -1) return null;
				let n = e.slice(t + 7 + 1).indexOf("\"");
				if (n === -1) return null;
				let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
				if (i === -1) return null;
				let a = r + 1 + i;
				return e.slice(r + 1, a);
			}(t);
			if (n) {
				let e = this.openSubs.get(n);
				if (!e) return;
				let r = function(e, t) {
					let n = e.indexOf(`"${t}":`) + 5, r = e.slice(n).indexOf("\"") + n + 1;
					return e.slice(r, r + 64);
				}(t, "id"), i = e.alreadyHaveEvent?.(r);
				if (e.receivedEvent?.(this, r), i) return;
			}
			try {
				let e = JSON.parse(t);
				switch (e[0]) {
					case "EVENT": {
						let t = this.openSubs.get(e[1]), n = e[2];
						x5(t.filters, n) && this.verifyEvent(n, this.url) ? ((!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at), t.onevent(n)) : t.oninvalidevent?.(n);
						return;
					}
					case "COUNT": {
						let t = e[1], n = e[2], r = this.openCountRequests.get(t);
						r && (r.resolve(n), this.openCountRequests.delete(t));
						return;
					}
					case "EOSE": {
						let t = this.openSubs.get(e[1]);
						if (!t) return;
						t.receivedEose();
						return;
					}
					case "OK": {
						let t = e[1], n = e[2], r = e[3], i = this.openEventPublishes.get(t);
						i && (clearTimeout(i.timeout), n ? i.resolve(r) : i.reject(Error(r)), this.openEventPublishes.delete(t));
						return;
					}
					case "CLOSED": {
						let t = e[1], n = this.openSubs.get(t);
						if (!n) {
							let n = this.openCountRequests.get(t);
							n && (n.reject(Error(e[2])), this.openCountRequests.delete(t));
							return;
						}
						n.closed = !0, n.close(e[2]);
						return;
					}
					case "NOTICE":
						this.onnotice(e[1]);
						return;
					case "AUTH":
						this.challenge = e[1], this.onauth && this.auth(this.onauth).catch((e) => {
							e instanceof o7 || console.warn("automatic auth failed:", e);
						});
						return;
					default: this.openSubs.get(e[1])?.oncustom?.(e);
				}
			} catch (e) {
				try {
					let [n, r, i] = JSON.parse(t);
					console.warn(`[nostr] relay ${this.url} error processing message:`, e, i);
				} catch {
					console.warn(`[nostr] relay ${this.url} error processing message:`, e);
				}
			}
		}
	}, c7 = class {
		relay;
		id;
		lastEmitted;
		closed = !1;
		eosed = !1;
		filters;
		alreadyHaveEvent;
		receivedEvent;
		onevent;
		oninvalidevent;
		oneose;
		onclose;
		oncustom;
		eoseTimeout;
		eoseTimeoutHandle;
		constructor(e, t, n, r) {
			if (n.length === 0) throw Error("subscription can't be created with zero filters");
			this.relay = e, this.filters = n, this.id = t, this.alreadyHaveEvent = r.alreadyHaveEvent, this.receivedEvent = r.receivedEvent, this.eoseTimeout = r.eoseTimeout || e.baseEoseTimeout, this.oneose = r.oneose, this.onclose = r.onclose, this.oninvalidevent = r.oninvalidevent, this.onevent = r.onevent || ((e) => {
				console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`, e);
			});
		}
		fire() {
			this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)).catch(() => {
				clearTimeout(this.eoseTimeoutHandle), this.close("relay connection closed");
			}), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
		}
		receivedEose() {
			this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
		}
		close(e = "closed by caller") {
			!this.closed && this.relay.connected && (this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]").catch((e) => {
				e instanceof o7 || console.warn("sending CLOSE failed:", e);
			}), this.closed = !0), this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
		}
	}, l7 = 256, u7 = l7 * 2, new TextEncoder(), d7 = class {
		relays = /* @__PURE__ */ new Map();
		seenOn = /* @__PURE__ */ new Map();
		trackRelays = !1;
		verifyEvent;
		enablePing;
		enableReconnect;
		idleTimeout = 2e4;
		automaticallyAuth;
		onRelayConnectionFailure;
		onRelayConnectionSuccess;
		allowConnectingToRelay;
		maxWaitForConnection;
		_WebSocket;
		constructor(e) {
			this.verifyEvent = e.verifyEvent, this._WebSocket = e.websocketImplementation, this.enablePing = e.enablePing, this.enableReconnect = e.enableReconnect || !1, e.idleTimeout && (this.idleTimeout = e.idleTimeout), this.automaticallyAuth = e.automaticallyAuth, this.onRelayConnectionFailure = e.onRelayConnectionFailure, this.onRelayConnectionSuccess = e.onRelayConnectionSuccess, this.allowConnectingToRelay = e.allowConnectingToRelay, this.maxWaitForConnection = e.maxWaitForConnection || 3e3;
		}
		async ensureRelay(e, t) {
			e = v5(e);
			let n = this.relays.get(e);
			if (n || (n = new s7(e, {
				verifyEvent: this.verifyEvent,
				websocketImplementation: this._WebSocket,
				enablePing: this.enablePing,
				enableReconnect: this.enableReconnect,
				idleTimeout: this.idleTimeout
			}), n.onclose = () => {
				this.relays.delete(e);
			}, this.relays.set(e, n)), this.automaticallyAuth) {
				let t = this.automaticallyAuth(e);
				t && (n.onauth = t);
			}
			try {
				await n.connect({
					timeout: t?.connectionTimeout,
					abort: t?.abort
				});
			} catch (t) {
				throw this.relays.delete(e), t;
			}
			return n;
		}
		close(e) {
			e.map(v5).forEach((e) => {
				this.relays.get(e)?.close(), this.relays.delete(e);
			});
		}
		subscribe(e, t, n) {
			let r = [], i = [];
			for (let n = 0; n < e.length; n++) {
				let a = v5(e[n]);
				r.find((e) => e.url === a) || i.indexOf(a) === -1 && (i.push(a), r.push({
					url: a,
					filter: t
				}));
			}
			return this.subscribeMap(r, n);
		}
		subscribeMany(e, t, n) {
			return this.subscribe(e, t, n);
		}
		subscribeMap(e, t) {
			let n = /* @__PURE__ */ new Map();
			for (let t of e) {
				let { url: e, filter: r } = t;
				n.has(e) || n.set(e, []), n.get(e).push(r);
			}
			let r = Array.from(n.entries()).map(([e, t]) => ({
				url: e,
				filters: t
			}));
			this.trackRelays && (t.receivedEvent = (e, t) => {
				let n = this.seenOn.get(t);
				n || (n = /* @__PURE__ */ new Set(), this.seenOn.set(t, n)), n.add(e);
			});
			let i = /* @__PURE__ */ new Set(), a = [], o = [], s = (e) => {
				o[e] || (o[e] = !0, o.filter((e) => e).length === r.length && (t.oneose?.(), s = () => {}));
			}, c = [], l = (e, n, i) => {
				c[e] || (s(e), c[e] = {
					url: n,
					reason: i
				}, c.filter((e) => e).length === r.length && (t.onclose?.(c), l = () => {}));
			}, u = (e) => t.alreadyHaveEvent?.(e) ? !0 : i.has(e), d = function(e) {
				i.add(e.id), t.onevent?.call(this, e);
			}, f = Promise.all(r.map(async ({ url: e, filters: n }, r) => {
				if (this.allowConnectingToRelay?.(e, ["read", n]) === !1) {
					l(r, e, "connection skipped by allowConnectingToRelay");
					return;
				}
				let i;
				try {
					i = await this.ensureRelay(e, {
						connectionTimeout: this.maxWaitForConnection < (t.maxWait || 0) ? Math.max(t.maxWait * .8, t.maxWait - 1e3) : this.maxWaitForConnection,
						abort: t.abort
					});
				} catch (t) {
					this.onRelayConnectionFailure?.(e), l(r, e, t?.message || String(t));
					return;
				}
				this.onRelayConnectionSuccess?.(e);
				let o = i.subscribe(n, {
					...t,
					oneose: () => s(r),
					onclose: (a) => {
						a.startsWith("auth-required: ") && t.onauth ? i.auth(t.onauth).then(() => {
							i.subscribe(n, {
								...t,
								oneose: () => s(r),
								onclose: (t) => {
									l(r, e, t);
								},
								onevent: t.onevent && d,
								alreadyHaveEvent: u,
								eoseTimeout: t.maxWait,
								abort: t.abort
							});
						}).catch((t) => {
							l(r, e, `auth was required and attempted, but failed with: ${t}`);
						}) : l(r, e, a);
					},
					onevent: t.onevent && d,
					alreadyHaveEvent: u,
					eoseTimeout: t.maxWait,
					abort: t.abort
				});
				a.push(o);
			}));
			return { async close(e) {
				await f, a.forEach((t) => {
					t.close(e);
				});
			} };
		}
		subscribeEose(e, t, n) {
			let r;
			return r = this.subscribe(e, t, {
				...n,
				oneose() {
					let t = "closed automatically on eose";
					r ? r.close(t) : n.onclose?.(e.map((e) => ({
						url: e,
						reason: t
					})));
				}
			});
		}
		subscribeManyEose(e, t, n) {
			return this.subscribeEose(e, t, n);
		}
		async querySync(e, t, n) {
			return new Promise(async (r) => {
				let i = [];
				this.subscribeEose(e, t, {
					...n,
					onevent(e) {
						i.push(e);
					},
					onclose(e) {
						r(i);
					}
				});
			});
		}
		async get(e, t, n) {
			t.limit = 1;
			let r = await this.querySync(e, t, n);
			return r.sort((e, t) => t.created_at - e.created_at), r[0] || null;
		}
		async countMany(e, t, n, r) {
			let i = function(e, t) {
				switch (t) {
					case "reactions": return {
						"#e": [e],
						kinds: [7]
					};
					case "reposts": return {
						"#e": [e],
						kinds: [6]
					};
					case "quotes": return {
						"#q": [e],
						kinds: [1, 1111]
					};
					case "replies": return {
						"#e": [e],
						kinds: [1]
					};
					case "comments": return {
						"#E": [e],
						kinds: [1111]
					};
					case "followers": return {
						"#p": [e],
						kinds: [3]
					};
				}
			}(t, n), a = [];
			for (let t = 0; t < e.length; t++) {
				let n = v5(e[t]);
				a.indexOf(n) === -1 && a.push(n);
			}
			let o = await Promise.all(a.map(async (e) => {
				if (this.allowConnectingToRelay?.(e, ["read", [i]]) === !1) return null;
				let t;
				try {
					t = await this.ensureRelay(e, {
						connectionTimeout: this.maxWaitForConnection < (r?.maxWait || 0) ? Math.max(r.maxWait * .8, r.maxWait - 1e3) : this.maxWaitForConnection,
						abort: r?.abort
					});
				} catch {
					return this.onRelayConnectionFailure?.(e), null;
				}
				return this.onRelayConnectionSuccess?.(e), t.countWithHLL([i], { id: r?.id }).catch(() => null);
			})), s = 0, c;
			for (let e of o) {
				if (!e || (e.count > s && (s = e.count), !e.hll || e.hll.length !== 512)) continue;
				let t = C5(e.hll);
				t && (c = w5(c || /* @__PURE__ */ new Uint8Array(), t));
			}
			return c ? {
				count: s,
				hll: function(e) {
					if (e.length !== l7) throw Error(`invalid number of registers ${e.length}`);
					let t = "";
					for (let n = 0; n < l7; n++) t += e[n].toString(16).padStart(2, "0");
					return t;
				}(c)
			} : { count: s };
		}
		publish(e, t, n) {
			return e.map(v5).map(async (e, r, i) => {
				if (i.indexOf(e) !== r) return Promise.reject("duplicate url");
				if (this.allowConnectingToRelay?.(e, ["write", t]) === !1) return Promise.reject("connection skipped by allowConnectingToRelay");
				let a;
				try {
					a = await this.ensureRelay(e, {
						connectionTimeout: this.maxWaitForConnection < (n?.maxWait || 0) ? Math.max(n.maxWait * .8, n.maxWait - 1e3) : this.maxWaitForConnection,
						abort: n?.abort
					});
				} catch (t) {
					return this.onRelayConnectionFailure?.(e), Promise.reject("connection failure: " + String(t));
				}
				return a.publish(t).catch(async (e) => {
					if (e instanceof Error && e.message.startsWith("auth-required: ") && n?.onauth) return await a.auth(n.onauth), a.publish(t);
					throw e;
				}).then((e) => {
					if (this.trackRelays) {
						let e = this.seenOn.get(t.id);
						e || (e = /* @__PURE__ */ new Set(), this.seenOn.set(t.id, e)), e.add(a);
					}
					return e;
				});
			});
		}
		listConnectionStatus() {
			let e = /* @__PURE__ */ new Map();
			return this.relays.forEach((t, n) => e.set(n, t.connected)), e;
		}
		destroy() {
			this.relays.forEach((e) => e.close()), this.relays = /* @__PURE__ */ new Map();
		}
		pruneIdleRelays(e = 1e4) {
			let t = [];
			for (let [n, r] of this.relays) r.idleSince && Date.now() - r.idleSince >= e && (this.relays.delete(n), t.push(n), r.close());
			return t;
		}
	};
	try {
		f7 = WebSocket;
	} catch {}
	p7 = class extends d7 {
		constructor(e) {
			super({
				verifyEvent: i7,
				websocketImplementation: f7,
				maxWaitForConnection: 3e3,
				...e
			});
		}
	};
}), h7, g7, _7, v7, y7, b7, x7, S7 = e(() => {
	h7 = [
		500,
		1e3,
		2e3,
		5e3,
		1e4
	], g7 = 3e4, _7 = 5e3, v7 = 900, y7 = 1e3, b7 = {
		isWaiting: () => !0,
		onReconnect() {},
		onGivenUp() {}
	}, x7 = class {
		createPool;
		logger;
		onDestroy;
		pool;
		subscriptions = /* @__PURE__ */ new Set();
		replaced = /* @__PURE__ */ new Map();
		retryTimer = null;
		attempts = 0;
		owner = b7;
		destroyed = !1;
		constructor(e, t, n = () => {}) {
			this.createPool = e, this.logger = t, this.onDestroy = n, this.pool = e();
		}
		handOver(e) {
			this.owner = e;
		}
		ensureRelay(...e) {
			return this.pool.ensureRelay(...e);
		}
		publish(...e) {
			return this.pool.publish(...e);
		}
		subscribe(...[e, t, n]) {
			let r = {
				relays: e,
				filter: t,
				params: n,
				seen: /* @__PURE__ */ new Set(),
				openedAt: 0,
				lost: null,
				closed: !1
			};
			return this.subscriptions.add(r), this.open(r, t, n), { close: (e) => {
				r.closed || (r.closed = !0, this.subscriptions.delete(r), r.closer?.close(e));
			} };
		}
		open(e, t, n) {
			let { pool: r } = this;
			e.lost = null, e.openedAt = Date.now(), e.closer = r.subscribe(e.relays, t, {
				...n,
				onevent: (t) => {
					if (!(e.closed || e.seen.has(t.id))) return e.seen.add(t.id), e.seen.size > y7 && e.seen.delete(e.seen.values().next().value), e.params.onevent?.(t);
				},
				onclose: (t) => {
					if (r === this.pool) return this.handleClose(e, t);
				}
			});
		}
		handleClose(e, t) {
			if (e.closed || this.destroyed || !this.owner.isWaiting()) return this.tellClosed(e, t);
			if (e.lost = t, Date.now() - e.openedAt >= g7 && (this.attempts = 0), this.retryTimer !== null) return;
			let n = h7[this.attempts];
			if (n === void 0) {
				this.logger.warn("[NIP-46] relay connections lost", { attempts: this.attempts }), this.attempts = 0, this.owner.onGivenUp();
				for (let e of [...this.subscriptions]) e.lost && this.tellClosed(e, e.lost);
			} else this.attempts += 1, this.retryTimer = setTimeout(() => {
				this.retryTimer = null, this.reconnect();
			}, n);
		}
		tellClosed(e, t) {
			return e.closed = !0, this.subscriptions.delete(e), e.params.onclose?.(t);
		}
		renew() {
			this.destroyed || this.subscriptions.size === 0 && this.owner.isWaiting() || (this.attempts = 0, this.reconnect());
		}
		reconnect() {
			if (this.destroyed) return;
			this.clearRetry();
			let e = this.owner.isWaiting(), t = this.pool;
			if (this.pool = this.createPool(), this.logger.debug("[NIP-46] relay connections renewed", {
				waiting: e,
				subscriptions: this.subscriptions.size
			}), !e) {
				for (let e of [...this.subscriptions]) this.tellClosed(e, []);
				t.destroy();
			} else {
				this.replaced.set(t, setTimeout(() => {
					this.replaced.delete(t), t.destroy();
				}, _7));
				for (let e of this.subscriptions) {
					let { limit: t, ...n } = e.filter;
					this.open(e, {
						...n,
						since: Math.floor(Date.now() / 1e3) - v7
					}, {
						...e.params,
						maxWait: void 0
					});
				}
				this.owner.onReconnect();
			}
		}
		clearRetry() {
			this.retryTimer !== null && clearTimeout(this.retryTimer), this.retryTimer = null;
		}
		destroy() {
			if (!this.destroyed) {
				this.destroyed = !0, this.onDestroy(), this.clearRetry();
				for (let [e, t] of this.replaced) clearTimeout(t), e.destroy();
				this.replaced.clear(), this.pool.destroy();
				for (let e of [...this.subscriptions]) e.lost && this.tellClosed(e, e.lost);
			}
		}
	};
});
async function C7({ logger: e, pools: t }, n, r = t9, i = 0) {
	let a = [...new Set(i8(n))];
	if (a.length === 0) throw v4(S4);
	let o = Date.now(), s = new x7(() => function(e) {
		let t = globalThis.WebSocket, n;
		T5(function(e) {
			return class extends WebSocket {
				constructor(t, n) {
					super(t, n), this.addEventListener("open", () => {
						e.debug("[NIP-46 WS] open", { direction: "transport" });
					}), this.addEventListener("message", () => {
						e.debug("[NIP-46 WS] receive", { direction: "inbound" });
					}), this.addEventListener("close", (t) => {
						e.debug("[NIP-46 WS] close", {
							direction: "transport",
							closeCode: t.code
						});
					}), this.addEventListener("error", () => {
						e.debug("[NIP-46 WS] error", { direction: "transport" });
					});
				}
				send(t) {
					let n = t;
					if (typeof t == "string") try {
						let r = JSON.parse(t);
						if (Array.isArray(r) && r[0] === "REQ") {
							let t = !1;
							for (let e = 2; e < r.length; e++) r[e] && typeof r[e] == "object" && r[e].limit === 0 && (delete r[e].limit, r[e].since = Math.floor(Date.now() / 1e3) - E7, t = !0);
							t && (n = JSON.stringify(r), e.debug("[NIP-46 WS] patched REQ: limit:0 → since"));
						}
					} catch {}
					e.debug("[NIP-46 WS] send", { direction: "outbound" }), super.send(n);
				}
			};
		}(e));
		try {
			n = new p7();
		} finally {
			T5(t);
		}
		return n.maxWaitForConnection = T7, n;
	}(e), e, () => {
		t.delete(s);
	});
	t.add(s);
	let c = [], l = [], u = null, d = null, f = !1, p = a.length, m = /* @__PURE__ */ new Set(), h = new Promise((e, t) => {
		u = e, d = t;
	}), g = () => {
		f || (f = !0, u?.(), u = null, d = null);
	}, _ = () => {
		if (f || p > 0 || c.length > 0) return;
		f = !0;
		let e = function(e) {
			for (let t of e) if (e8(t)) {
				let e = Tb(), t = "127.0.0.1/localhost points to the browser device itself, so confirm the local relay app is running and listening on that device.";
				return e ? `${e} ${t}` : `${C4.standalone}, but the connection is being refused. ${t}`;
			}
			return null;
		}(n), t = l.length > 0 ? l.join("; ") : S4;
		d?.(v4(e ? `${t}. ${e}` : t)), u = null, d = null;
	}, v = a.map(async (t, n) => {
		try {
			e.debug(r.connecting, {
				attempt: n + 1,
				total: a.length
			}), await s.ensureRelay(t, { connectionTimeout: T7 }), e.debug(r.connected, {
				connected: c.length + 1,
				total: a.length
			}), m.add(t), c.push(t), g();
		} catch (n) {
			let i = n instanceof Error ? n.message : String(n);
			e.warn(r.failed, {
				reason: "relay-unreachable",
				failed: l.length + 1,
				total: a.length
			}), l.push(`${t}: ${i}`);
		} finally {
			--p, _();
		}
	});
	Promise.allSettled(v);
	try {
		await h;
	} catch (t) {
		throw g5(e, "relay-connect", o, "failure"), s.destroy(), t;
	}
	i > 0 && p > 0 && await new Promise((e) => {
		let t = !1, n = setTimeout(() => {
			t || (t = !0, e());
		}, i);
		Promise.allSettled(v).then(() => {
			t || (t = !0, clearTimeout(n), e());
		});
	});
	let y = a.filter((e) => m.has(e));
	return l.length > 0 && e.warn(r.partial, {
		connected: y.length,
		failed: l.length
	}), g5(e, "relay-connect", o, "success"), {
		pool: s,
		connectedRelays: y
	};
}
async function w7(e, t, n) {
	let r = Date.now(), i, a = await Promise.race([t.sendRequest("switch_relays", []).then((e) => e === "" ? { type: "timeout" } : {
		type: "response",
		value: e
	}).catch((e) => e instanceof Error && e.message.includes("neither result nor error") ? { type: "timeout" } : {
		type: "error",
		error: e
	}), new Promise((e) => {
		i = setTimeout(() => {
			e({ type: "timeout" });
		}, r9);
	})]);
	if (clearTimeout(i), g5(e, "switch_relays", r, a.type === "response" ? "success" : a.type === "timeout" ? "timeout" : "failure"), a.type === "timeout") return {
		kind: "client-initial-unconfirmed",
		finalRelays: [...n],
		sessionRelayResolution: "client-initial-unconfirmed"
	};
	if (a.type === "error") {
		if (function(e) {
			let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
			return t ? t.includes("unsupported") || t.includes("unknown method") || t.includes("not implemented") || t.includes("method not found") || t.includes("no such method") || t.includes("invalid method") || t.includes("no permission") || t.includes("not supported") || t.includes("not allowed") || /^no \S+ method$/.test(t) : !1;
		}(a.error)) return e.warn("[NIP-46] switch_relays not supported by signer", {
			method: "switch_relays",
			outcome: "method-unsupported",
			reason: "method-unsupported"
		}), {
			kind: "method-unsupported",
			finalRelays: [...n],
			sessionRelayResolution: "client-initial-fallback"
		};
		throw a.error;
	}
	if (a.value.trim() === "null") return {
		kind: "signer-confirmed-unchanged",
		finalRelays: [...n],
		sessionRelayResolution: "signer-confirmed-unchanged"
	};
	let o = function(e, t) {
		let n;
		try {
			n = JSON.parse(t);
		} catch {
			throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "invalid JSON"), new b4("final_relay_list_invalid", a9);
		}
		if (!Array.isArray(n)) throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "response was not an array"), new b4("final_relay_list_missing", i9);
		let r = [], i = 0, a = /* @__PURE__ */ new Set();
		for (let t of n) {
			if (typeof t != "string") throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "relay entry was not a string"), new b4("final_relay_list_invalid", a9);
			let n = n8(t);
			n ? a.has(n) || (a.add(n), r.length < e9 && r.push(n)) : i += 1;
		}
		return {
			supportedRelays: r,
			parsedCount: n.length,
			unsupportedCount: i
		};
	}(e, a.value);
	if (e.debug("[NIP-46] switch_relays response classified", {
		method: "switch_relays",
		parsed: o.parsedCount,
		supported: o.supportedRelays.length,
		unsupported: o.unsupportedCount
	}), o.supportedRelays.length === 0) throw new b4("final_relay_no_usable", o9);
	return {
		kind: "signer-negotiated",
		finalRelays: o.supportedRelays,
		sessionRelayResolution: "signer-negotiated"
	};
}
var T7, E7, e9, t9, n9, r9, i9, a9, o9, s9 = e(() => {
	w4(), m7(), S7(), _5(), s8(), T7 = 5e3, E7 = 60, e9 = 10, t9 = {
		connecting: "[NIP-46] connecting to relay:",
		connected: "[NIP-46] relay connected:",
		failed: "[NIP-46] relay connection failed:",
		partial: "[NIP-46] continuing with first reachable relays only:"
	}, n9 = {
		connecting: "[NIP-46] connecting to negotiated final relay:",
		connected: "[NIP-46] negotiated final relay connected:",
		failed: "[NIP-46] negotiated final relay connection failed:",
		partial: "[NIP-46] continuing with first reachable negotiated final relays only:"
	}, globalThis.console, r9 = 5e3, i9 = y4.finalRelayListMissing, a9 = y4.finalRelayListInvalid, o9 = y4.finalRelayNoUsable;
});
function c9({ onApprovalNeeded: e, logger: t, signal: n }, r, i) {
	let a = function(e) {
		if (typeof e != "string" || e.length > l9) return null;
		try {
			let { protocol: t, username: n, password: r, href: i } = new URL(e);
			return t === "https:" && !n && !r ? i : null;
		} catch {
			return null;
		}
	}(r);
	if (!a || n?.aborted) return t.debug("[NIP-46] approval page not offered", { reason: "auth-challenge" }), null;
	let o = new AbortController(), s = () => {
		clearTimeout(l), n?.removeEventListener("abort", c), o.abort();
	}, c = () => {
		o.signal.aborted || (s(), i());
	}, l = setTimeout(c, 3e5);
	n?.addEventListener("abort", c), t.debug("[NIP-46] waiting for an approval on a web page");
	try {
		e({
			url: a,
			signal: o.signal,
			cancel: c
		});
	} catch {
		t.error("[NIP-46] onApprovalNeeded failed", { reason: "unexpected" }), c();
	}
	return s;
}
var l9, u9 = e(() => {
	l9 = 4096;
}), d9, f9 = e(() => {
	r2(), d9 = class {
		clientSecretKey;
		remoteSignerPubkey;
		conversationKey = null;
		requests = /* @__PURE__ */ new Map();
		challenged = /* @__PURE__ */ new Set();
		onSend = null;
		constructor(e, t) {
			this.clientSecretKey = e, this.remoteSignerPubkey = t;
		}
		read(e) {
			try {
				return this.conversationKey ??= lv.getConversationKey(this.clientSecretKey, this.remoteSignerPubkey), JSON.parse(lv.decrypt(e, this.conversationKey));
			} catch {
				return null;
			}
		}
		wrap(e) {
			return {
				subscribe: (t, n, r) => e.subscribe(t, n, {
					...r,
					onevent: (e) => {
						let t = this.read(e.content);
						if (t?.result === "auth_url") {
							if (this.challenged.has(t.id)) return;
							this.challenged.add(t.id), typeof t.id == "string" && this.requests.get(t.id)?.(t.error);
						}
						return r.onevent?.(e);
					}
				}),
				publish: (t, n, ...r) => {
					if (this.onSend) {
						let e = this.read(n.content)?.id;
						typeof e == "string" && this.onSend(e);
					}
					return e.publish(t, n, ...r);
				}
			};
		}
		track(e, t) {
			let n = null;
			this.onSend = (e) => {
				n = e, this.requests.set(e, t);
			};
			try {
				return {
					answer: e(),
					stop: () => {
						n !== null && this.requests.delete(n);
					}
				};
			} finally {
				this.onSend = null;
			}
		}
	};
}), p9, m9 = e(() => {
	E4(), w4(), u9(), p9 = class {
		bunkerSigner;
		fallbackPubkey;
		logger;
		requestWatch;
		approvals;
		pendingRequests = /* @__PURE__ */ new Set();
		retired = !1;
		drainPromise = null;
		resolveDrained = null;
		limitTimer;
		successor = null;
		constructor(e, t = null, n = globalThis.console, r, i) {
			this.bunkerSigner = e, this.fallbackPubkey = t, this.logger = n, this.requestWatch = r, this.approvals = i;
		}
		get hasPendingRequests() {
			return this.pendingRequests.size > 0;
		}
		retire() {
			return this.retired = !0, this.hasPendingRequests ? (this.drainPromise ??= new Promise((e) => {
				this.resolveDrained = e;
			}), this.drainPromise) : Promise.resolve();
		}
		handOver(e) {
			return this.successor = e, this.retire();
		}
		cancelPendingRequests() {
			this.retired = !0, this.failPendingRequests();
		}
		failPendingRequests(e = this.pendingRequests) {
			for (let t of e) t(new b4("signer_closed", y4.signerClosed));
		}
		limitPendingRequests(e) {
			let t = [...this.pendingRequests];
			clearTimeout(this.limitTimer), this.limitTimer = setTimeout(() => this.failPendingRequests(t), e);
		}
		async runRequest(e, t) {
			if (this.successor) return this.successor.runRequest(e, t);
			if (t?.aborted) throw T4();
			if (this.retired) throw new b4("signer_closed", y4.signerClosed);
			let n, r = new Promise((e, t) => {
				n = t;
			});
			this.pendingRequests.add(n);
			let i = () => n(T4());
			t?.addEventListener("abort", i, { once: !0 });
			let a = () => e(this.bunkerSigner), o = null, s = (e) => {
				if (o || t?.aborted) return;
				let r = () => n(new b4("auth_challenge", y4.authChallenge));
				if (o = this.approvals ? c9(this.approvals, e, r) : null) return;
				this.logger.debug("[NIP-46] request waits for an approval on a web page");
				let i = setTimeout(r, 6e4);
				o = () => clearTimeout(i);
			}, c;
			try {
				return c = this.requestWatch?.track(a, s), await Promise.race([c ? c.answer : a(), r]);
			} finally {
				t?.removeEventListener("abort", i), c?.stop(), o?.(), this.pendingRequests.delete(n), this.hasPendingRequests || (clearTimeout(this.limitTimer), this.resolveDrained?.(), this.resolveDrained = null);
			}
		}
		withSignal(e) {
			return {
				getPublicKey: () => this.runRequest((e) => e.getPublicKey(), e),
				signEvent: (t) => this.runSignEvent(t, e),
				nip44: this.createCipher(e)
			};
		}
		async signEvent(e) {
			return await this.runSignEvent(e);
		}
		async runSignEvent(e, t) {
			let n = typeof e.pubkey == "string" && e.pubkey.length > 0 ? e.pubkey : this.fallbackPubkey, r = {
				kind: e.kind,
				content: e.content,
				tags: e.tags ?? [],
				created_at: e.created_at ?? Math.floor(Date.now() / 1e3),
				...n ? { pubkey: n } : {}
			}, i = Date.now();
			this.logger.debug("[NIP-46] sign_event start", {
				method: "sign_event",
				stage: "start",
				kind: r.kind
			});
			try {
				let e = await this.runRequest((e) => e.signEvent(r), t), n = Date.now() - i;
				return this.logger.debug("[NIP-46] sign_event resolved", {
					method: "sign_event",
					stage: "success",
					kind: r.kind,
					durationMs: n
				}), e;
			} catch (e) {
				let n = Date.now() - i;
				throw this.logFailure("sign_event", {
					kind: r.kind,
					durationMs: n
				}, t), e;
			}
		}
		async getPublicKey() {
			return await this.runRequest((e) => e.getPublicKey());
		}
		nip44 = this.createCipher();
		createCipher(e) {
			return {
				encrypt: (t, n) => this.runCipher("nip44_encrypt", (e) => e.nip44Encrypt(t, n), e),
				decrypt: (t, n) => this.runCipher("nip44_decrypt", (e) => e.nip44Decrypt(t, n), e)
			};
		}
		logFailure(e, t, n) {
			let r = n?.aborted === !0;
			this.logger[r ? "debug" : "error"](`[NIP-46] ${e} failed`, {
				method: e,
				stage: "failure",
				...t,
				reason: r ? "cancelled" : "unexpected"
			});
		}
		async runCipher(e, t, n) {
			let r = Date.now();
			this.logger.debug(`[NIP-46] ${e} start`, {
				method: e,
				stage: "start"
			});
			try {
				let i = await this.runRequest(t, n);
				return this.logger.debug(`[NIP-46] ${e} resolved`, {
					method: e,
					stage: "success",
					durationMs: Date.now() - r
				}), i;
			} catch (t) {
				throw this.logFailure(e, { durationMs: Date.now() - r }, n), t;
			}
		}
	};
});
async function h9(e, t, n, r, i) {
	let { approvals: a } = t, o = sS.get(e);
	if (!a || !o) return await h5(Promise.race([i((e) => e(), () => !1), t.promise]), n, r);
	let s, c = new Promise((e, t) => {
		s = t;
	}), l = () => s(new b4("auth_challenge", rS)), u = setTimeout(() => s(new b4("timeout", r)), n), d = null, f = (e) => {
		d || (clearTimeout(u), (d = c9(a, e, l)) || l());
	}, p = [];
	try {
		return await Promise.race([i((e) => {
			let { answer: t, stop: n } = o.track(e, f);
			return p.push(n), t;
		}, () => d !== null), c]);
	} finally {
		clearTimeout(u);
		for (let e of p) e();
		d?.();
	}
}
function g9(e) {
	return f(e);
}
async function _9(e, t, n, r = tS, i = (e) => e(() => t.sendRequest("get_public_key", []))) {
	let a = Date.now(), o;
	try {
		o = await h9(t, n, r, nS, i);
	} catch (t) {
		throw g5(e, "get_public_key", a, t instanceof Error && t.message === nS ? "timeout" : "failure"), t;
	}
	if (g5(e, "get_public_key", a, "success"), !g9(o)) throw new b4("identity_invalid", iS);
	return o;
}
async function v9(e, t, n) {
	let r, i = null, a = async (e) => await e(() => t.sendRequest("get_public_key", []));
	try {
		return await _9(e, t, n, 4e4, (t, n) => new Promise((o, s) => {
			a(t).then(o, s), r = setInterval(() => {
				n() || (e.debug("[NIP-46] get_public_key not answered yet; asking again"), a(t).then(o, (e) => {
					i = e;
				}));
			}, 6e3);
		}));
	} catch (e) {
		throw i !== null && e instanceof b4 && e.code === "timeout" ? i : e;
	} finally {
		clearInterval(r);
	}
}
function y9(e) {
	let t = e instanceof Error ? e.message : typeof e == "string" ? e : "";
	return t !== nS && t !== rS && t !== iS;
}
async function b9(e, t, n, r, i) {
	let a = [
		[
			n,
			"",
			i,
			JSON.stringify(r)
		],
		[
			n,
			"",
			i
		],
		[n, ""]
	], o = null;
	for (let n of a) try {
		await h9(e, t, tS, "Timed out waiting for reconnect connect response", (t) => t(() => e.sendRequest("connect", n)));
		return;
	} catch (e) {
		o = e;
	}
	throw o;
}
async function x9(e, t, n, r, i, a) {
	try {
		return await _9(e, t, n);
	} catch (e) {
		if (!y9(e)) throw e;
	}
	return e.debug("[NIP-46] get_public_key rejected; retrying after connect"), await b9(t, n, r, i, a), await _9(e, t, n);
}
function S9(e, t, n, r) {
	return new p9(e, t, n, sS.get(e), r);
}
function C9(e, t, n, r) {
	let i = function(e) {
		let t = !1, n = null, r = new Promise((e, t) => {
			n = t;
		});
		return r.catch(() => {}), {
			promise: r,
			reject: () => {
				t || (t = !0, n?.(new b4("auth_challenge", rS)));
			},
			approvals: e
		};
	}(r), a = new d9(e, t.pubkey), o = p5.fromBunker(e, t, {
		pool: a.wrap(n),
		onauth: i.reject,
		...oS
	});
	return sS.set(o, a), {
		signer: o,
		authChallenge: i
	};
}
async function w9(e) {
	if (e) try {
		await e.close();
	} catch {}
}
async function T9(e, t, n, r = eS) {
	return await _9(e, t, n, r);
}
function E9(e) {
	return e instanceof Error && e.message === nS;
}
var eS, tS, nS, rS, iS, aS, oS, sS, cS = e(() => {
	h(), w4(), m5(), u9(), _5(), f9(), m9(), tS = eS = 5e3, nS = y4.publicKeyTimeout, rS = y4.authChallenge, iS = y4.userPubkeyInvalid, aS = y4.userPubkeyMismatch, oS = {
		timeout: 0,
		authTimeout: 0
	}, sS = /* @__PURE__ */ new WeakMap();
});
function lS() {
	return new b4("cancelled", y4.nostrConnectCancelled);
}
var uS, dS, fS = e(() => {
	w4(), r2(), m5(), fb(), S6(), cS(), _5(), s9(), s8(), uS = class {
		resolve;
		reject;
		promise = new Promise((e, t) => {
			this.resolve = e, this.reject = t;
		});
		constructor() {
			this.promise.catch(() => {});
		}
	}, dS = class {
		options;
		clientSecretKey = v6();
		clientPubkey = y6(this.clientSecretKey);
		sharedSecret = D(v6());
		logger;
		connectionUri;
		ready = new uS();
		handshakeStarted = new uS();
		completion = new uS();
		settled = !1;
		accepted = !1;
		closed = !1;
		connectedRelays = [];
		pool = null;
		negotiatedPool = null;
		handshakeSubscription = null;
		handshakeTimer = null;
		signers = /* @__PURE__ */ new Set();
		stopRetryDelay = null;
		ended = new AbortController();
		constructor(e) {
			this.options = e, this.logger = e.logger, this.connectionUri = this.createUri(e.relays);
		}
		start() {
			this.offer();
			let e = () => this.connectionUri;
			return {
				get connectionUri() {
					return e();
				},
				ready: this.ready.promise,
				handshakeStarted: this.handshakeStarted.promise,
				completion: this.completion.promise,
				cancel: async () => {
					this.settled || await this.fail(lS());
				}
			};
		}
		createUri(e) {
			return function(e) {
				let t = new URLSearchParams();
				return e.relays.forEach((e) => {
					t.append("relay", e);
				}), t.append("secret", e.secret), e.perms && e.perms.length > 0 && t.append("perms", e.perms.join(",")), e.name && t.append("name", e.name), e.url && t.append("url", e.url), e.image && t.append("image", e.image), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
			}({
				clientPubkey: this.clientPubkey,
				relays: e,
				secret: this.sharedSecret,
				perms: [...this.options.permissions],
				...this.options.clientMetadata
			});
		}
		async fail(e) {
			this.settled = !0, await this.close(), this.ready.reject(e), this.handshakeStarted.reject(e), this.completion.reject(e);
		}
		async failWithTimeout() {
			this.settled || this.accepted || await this.fail(new b4("nostrconnect_timeout", y4.nostrConnectTimeout));
		}
		async close() {
			if (!this.closed) {
				this.closed = !0, this.stopHandshakeTimer(), this.handshakeSubscription?.close(), this.handshakeSubscription = null, this.negotiatedPool?.destroy(), this.negotiatedPool = null, this.stopRetryDelay?.(), this.ended.abort();
				for (let e of [...this.signers]) await this.closeSigner(e);
				this.pool?.destroy(), this.pool = null;
			}
		}
		stopHandshakeTimer() {
			this.handshakeTimer !== null && clearTimeout(this.handshakeTimer), this.handshakeTimer = null;
		}
		ensureActive() {
			if (this.settled) throw lS();
		}
		async offer() {
			try {
				let { pool: e, connectedRelays: t } = await C7(this.options.transport, this.options.relays, t9, 1500);
				if (this.settled) {
					e.destroy();
					return;
				}
				this.pool = e, this.connectedRelays = [...t], this.connectionUri = this.createUri(this.connectedRelays);
				let n = Date.now();
				this.handshakeSubscription = e.subscribe(this.connectedRelays, {
					kinds: [vf.NostrConnect],
					"#p": [this.clientPubkey],
					limit: 0
				}, {
					oneose: () => {
						this.logger.debug("[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response");
					},
					onevent: (e) => this.onAnswer(e, n),
					onclose: async () => {
						this.logger.debug("[NIP-46] handshake subscription closed", { stage: "closed" }), await this.failWithTimeout();
					},
					maxWait: this.options.timeoutMs
				}), !this.settled && !this.accepted && (this.handshakeTimer = setTimeout(() => {
					this.failWithTimeout();
				}, this.options.timeoutMs)), this.ready.resolve();
			} catch (e) {
				this.settled || await this.fail(e);
			}
		}
		isHandshakeAnswer(e) {
			try {
				return JSON.parse(lv.decrypt(e.content, lv.getConversationKey(this.clientSecretKey, e.pubkey)))?.result === this.sharedSecret;
			} catch {
				return !1;
			}
		}
		async onAnswer(e, t) {
			if (this.logger.debug("[NIP-46] handshake response received", { stage: "response-received" }), this.settled || this.accepted) {
				this.logger.debug("[NIP-46] EVENT ignored: already settled");
				return;
			}
			if (!this.isHandshakeAnswer(e)) {
				this.logger.debug("[NIP-46] handshake response rejected", {
					stage: "response-rejected",
					reason: "unexpected"
				});
				return;
			}
			this.accepted = !0, this.stopHandshakeTimer(), this.handshakeStarted.resolve();
			let n = Date.now();
			try {
				this.logger.debug("[NIP-46] handshake accepted", { stage: "accepted" }), g5(this.logger, "handshake-wait", t, "success"), this.handshakeSubscription?.close(), this.handshakeSubscription = null;
				let r = await this.verify(e.pubkey);
				if (this.ensureActive(), this.options.claim && !this.options.claim(r.userPubkey)) throw lS();
				await this.handOver(e.pubkey, r), g5(this.logger, "post-handshake", n, "success"), this.logger.debug("[NIP-46] auth completed after identity verification"), this.completion.resolve(r.userPubkey);
			} catch (e) {
				if (this.settled) {
					await this.close();
					return;
				}
				g5(this.logger, "post-handshake", n, "failure"), this.logger.debug("[NIP-46] Nostr Connect candidate verification failed"), await this.fail(e);
			}
		}
		async handOver(e, { pool: t, signer: n, userPubkey: r, relays: i, relayResolution: a }) {
			this.settled = !0;
			let o = D(this.clientSecretKey);
			await this.options.adopt({
				pool: t,
				clientSecretKeyHex: o,
				userPubkey: r,
				bunkerSigner: n,
				signerAdapter: S9(n, r, this.logger, this.options.approvals)
			}, {
				clientSecretKeyHex: o,
				remoteSignerPubkey: e,
				relays: i,
				userPubkey: r,
				relayResolution: a
			}), this.signers.delete(n);
		}
		async verify(e) {
			let { pool: t, connectedRelays: n } = this;
			if (!t) throw new b4("handshake_pool_unavailable", y4.handshakePoolUnavailable);
			let r = await this.askUntilAnswered(e, n, t, { retrying: "[NIP-46] get_public_key readiness timed out; retrying on initial ready relay" }), { kind: i, finalRelays: a, sessionRelayResolution: o } = await w7(this.logger, r.signer, n);
			this.ensureActive();
			let s = [...a];
			if (i === "signer-negotiated") {
				let n = await this.verifyNegotiatedRelays(e, r.userPubkey, s);
				return await this.closeSigner(r.signer), t.destroy(), this.ensureActive(), {
					...n,
					relays: s,
					relayResolution: o
				};
			}
			return i === "client-initial-unconfirmed" ? (this.logger.debug("[NIP-46] switch_relays timed out; verifying signer on initial ready relay"), await this.closeSigner(r.signer), this.ensureActive(), {
				pool: t,
				signer: await this.verifyAgain(e, r.userPubkey, s, t),
				userPubkey: r.userPubkey,
				relays: s,
				relayResolution: o
			}) : {
				...r,
				pool: t,
				relays: s,
				relayResolution: o
			};
		}
		openSigner(e, t, n) {
			let r = function(e, t, n, r, i, a) {
				return C9(e, {
					pubkey: t,
					relays: n,
					secret: r
				}, i, a);
			}(this.clientSecretKey, e, t, this.sharedSecret, n, this.options.approvals && {
				...this.options.approvals,
				signal: this.ended.signal
			});
			return this.signers.add(r.signer), r;
		}
		async closeSigner(e) {
			this.signers.delete(e) && await w9(e);
		}
		async askUntilAnswered(e, t, n, { retrying: r, onFailure: i }) {
			let a = Date.now() + 4e4;
			for (;;) {
				this.ensureActive();
				let { signer: o, authChallenge: s } = this.openSigner(e, t, n);
				try {
					let e = await T9(this.logger, o, s, 5e3);
					return this.ensureActive(), {
						signer: o,
						userPubkey: e
					};
				} catch (e) {
					this.settled || i?.(), await this.closeSigner(o), this.ensureActive();
					let t = Date.now() + 1e3 + 5e3 > a;
					if (!E9(e) || t) throw e;
					this.logger.debug(r), await this.waitToRetry();
				}
			}
		}
		waitToRetry() {
			return new Promise((e, t) => {
				let n = setTimeout(() => {
					this.stopRetryDelay = null, e();
				}, 1e3);
				this.stopRetryDelay = () => {
					this.stopRetryDelay = null, clearTimeout(n), t(lS());
				};
			});
		}
		async verifyNegotiatedRelays(e, t, n) {
			let r;
			try {
				({pool: r} = await C7(this.options.transport, n, n9));
			} catch (e) {
				throw this.ensureActive(), n.some((e) => e8(e)) ? new b4("final_local_relay_unreachable", y4.finalLocalRelayUnreachable) : e;
			}
			if (this.settled) throw r.destroy(), lS();
			this.negotiatedPool = r;
			let i = () => {
				this.logger.warn("[NIP-46] negotiated final relay verification failed", { reason: "relay-negotiation-invalid" });
			};
			try {
				let { signer: a, userPubkey: o } = await this.askUntilAnswered(e, n, r, {
					retrying: "[NIP-46] negotiated final relay readiness timed out; retrying",
					onFailure: i
				});
				if (o === t) return this.pool = r, this.negotiatedPool = null, {
					pool: r,
					signer: a,
					userPubkey: o
				};
				this.logger.warn("[NIP-46] negotiated final relay identity mismatch", { reason: "identity-mismatch" }), i(), await this.closeSigner(a);
			} catch (e) {
				if (e instanceof b4 && e.code === "auth_challenge") throw this.ensureActive(), r.destroy(), e;
			}
			throw this.ensureActive(), r.destroy(), new b4("final_relay_verification_failed", y4.finalRelayVerificationFailed);
		}
		async verifyAgain(e, t, n, r) {
			let { signer: i, authChallenge: a } = this.openSigner(e, n, r), o = await T9(this.logger, i, a);
			if (this.ensureActive(), o !== t) throw new b4("final_relay_verification_failed", y4.finalRelayVerificationFailed);
			return i;
		}
	};
}), pS = {};
n(pS, { Nip46Runtime: () => gS });
var mS, hS, gS, _S = e(() => {
	w4(), m5(), fb(), S6(), _5(), C8(), s8(), s9(), cS(), fS(), y8(), mS = class {
		pool = null;
		signer = null;
		release() {
			this.pool = null, this.signer = null;
		}
		async close() {
			let { signer: e } = this;
			this.signer = null, await w9(e), this.pool?.destroy(), this.pool = null;
		}
	}, hS = 12e4, gS = class {
		clientMetadata;
		clientKeyProtection;
		storageKeys;
		logger;
		approvals;
		permissions;
		perms;
		bunkerSigner = null;
		signerAdapter = null;
		userPubkey = null;
		clientSecretKeyHex = null;
		pool = null;
		transport;
		currentSession = null;
		persistenceBinding = null;
		operationPromise = null;
		retiredRuntimeClosers = /* @__PURE__ */ new Set();
		identityMismatchHandler = null;
		sessionEpoch = 0;
		relaysAsked = !1;
		saving = Promise.resolve();
		changesStarted = 0;
		lastChange = 0;
		constructor(e) {
			this.clientMetadata = e.clientMetadata, this.clientKeyProtection = e.clientKeyProtection, this.storageKeys = e.storageKeys, this.logger = e.logger ?? globalThis.console, this.approvals = e.onApprovalNeeded && {
				onApprovalNeeded: e.onApprovalNeeded,
				logger: this.logger
			}, this.transport = {
				logger: this.logger,
				pools: /* @__PURE__ */ new Set()
			}, this.permissions = b8(e.permissions), this.perms = this.permissions.join(",");
		}
		renewConnection() {
			for (let e of this.transport.pools) e.renew();
		}
		adoptRuntime(e, t) {
			this.pool = e.pool, this.clientSecretKeyHex = e.clientSecretKeyHex, this.userPubkey = e.userPubkey, this.bunkerSigner = e.bunkerSigner, this.signerAdapter = e.signerAdapter;
			let { signerAdapter: n } = e;
			e.pool.handOver({
				isWaiting: () => n.hasPendingRequests,
				onReconnect: () => n.limitPendingRequests(hS),
				onGivenUp: () => n.failPendingRequests()
			}), this.sessionEpoch += 1, this.setCurrentSession(t);
		}
		setCurrentSession(e) {
			this.currentSession = e ? {
				clientSecretKeyHex: e.clientSecretKeyHex,
				remoteSignerPubkey: e.remoteSignerPubkey,
				relays: [...e.relays],
				userPubkey: e.userPubkey,
				relayResolution: r8(e.relayResolution)
			} : null;
		}
		updateCurrentSessionFromRuntime() {
			this.bunkerSigner && this.userPubkey && this.clientSecretKeyHex && this.setCurrentSession({
				clientSecretKeyHex: this.clientSecretKeyHex,
				remoteSignerPubkey: this.currentSession?.remoteSignerPubkey ?? this.bunkerSigner.bp.pubkey,
				relays: this.currentSession?.relays ? [...this.currentSession.relays] : [...this.bunkerSigner.bp.relays],
				userPubkey: this.userPubkey,
				relayResolution: this.currentSession?.relayResolution
			});
		}
		writeSessionSnapshot(e, t, n) {
			return h8(e, this.storageKeys, t, n, this.clientKeyProtection, this.logger);
		}
		updateSavedSession(e) {
			let t = this.persistenceBinding;
			if (!(!t || t.pubkeyHex !== void 0 && t.pubkeyHex !== e.userPubkey)) try {
				this.writeSessionSnapshot(t.storage, t.pubkeyHex, e);
			} catch {
				this.logger.warn("[NIP-46] session update failed", { reason: "unexpected" });
			}
		}
		async closeRuntimeResources() {
			let e = this.snapshotRuntime();
			this.detachRuntimeIfCurrent(e), await Promise.all([this.closeRuntimeSnapshot(e), ...Array.from(this.retiredRuntimeClosers, (e) => e())]);
		}
		replaceRuntime(e, t, n, r) {
			this.lastChange = Math.max(this.lastChange, n), this.operationPromise = null, this.relaysAsked = !1;
			let i = this.persistenceBinding?.pubkeyHex;
			(r || i !== void 0 && i !== t.userPubkey) && (this.persistenceBinding = null);
			let a = this.closeRuntimeResources();
			return this.adoptRuntime(e, t), a;
		}
		snapshotRuntime() {
			return {
				pool: this.pool,
				bunkerSigner: this.bunkerSigner,
				signerAdapter: this.signerAdapter,
				userPubkey: this.userPubkey,
				clientSecretKeyHex: this.clientSecretKeyHex
			};
		}
		isCurrentRuntime(e) {
			return this.pool === e.pool && this.bunkerSigner === e.bunkerSigner && this.signerAdapter === e.signerAdapter && this.userPubkey === e.userPubkey && this.clientSecretKeyHex === e.clientSecretKeyHex;
		}
		isCurrentSessionSnapshot(e) {
			let t = this.currentSession;
			return t !== null && t.clientSecretKeyHex === e.clientSecretKeyHex && t.remoteSignerPubkey === e.remoteSignerPubkey && t.userPubkey === e.userPubkey && t.relayResolution === e.relayResolution && t.relays.length === e.relays.length && t.relays.every((t, n) => t === e.relays[n]);
		}
		isCurrentPersistenceBinding(e) {
			let t = this.persistenceBinding;
			return !e || !t ? e === t : t.storage === e.storage && t.pubkeyHex === e.pubkeyHex;
		}
		detachRuntimeIfCurrent(e) {
			return this.isCurrentRuntime(e) ? (this.bunkerSigner = null, this.signerAdapter = null, this.userPubkey = null, this.clientSecretKeyHex = null, this.pool = null, e) : null;
		}
		async closeRuntimeSnapshot(e) {
			if (e.signerAdapter?.cancelPendingRequests(), e.bunkerSigner) try {
				await e.bunkerSigner.close();
			} catch {}
			e.pool?.destroy();
		}
		async retireRuntimeSnapshot(e, t) {
			let { signerAdapter: n } = e, r = t ? n?.handOver(t) : n?.retire();
			if (!n?.hasPendingRequests) {
				await this.closeRuntimeSnapshot(e);
				return;
			}
			let i = null, a, o = () => i ||= (clearTimeout(a), this.retiredRuntimeClosers.delete(o), this.closeRuntimeSnapshot(e));
			this.retiredRuntimeClosers.add(o), a = setTimeout(() => {
				o().catch(() => {
					this.logger.warn("[NIP-46] retired runtime cleanup failed");
				});
			}, t ? 6e5 : 3e4), r?.then(o).catch(() => {
				this.logger.warn("[NIP-46] retired runtime cleanup failed");
			});
		}
		isCurrentSession(e, t = e.userPubkey) {
			return this.currentSession !== null && t === e.userPubkey && this.currentSession.userPubkey === e.userPubkey && this.currentSession.remoteSignerPubkey === e.remoteSignerPubkey && this.currentSession.clientSecretKeyHex === e.clientSecretKeyHex;
		}
		getRuntimeSignerForSession(e) {
			return !this.currentSession || this.currentSession.userPubkey !== e || this.userPubkey !== e || !this.bunkerSigner || !this.signerAdapter ? null : this.signerAdapter;
		}
		async verifySavedSession(e, t) {
			let { clientSecretKeyHex: n, remoteSignerPubkey: r, userPubkey: i } = e, a = k(n), o = i8(e.relays), { pool: s } = await C7(this.transport, o);
			t.pool = s;
			let { signer: c, authChallenge: l } = C9(a, {
				pubkey: r,
				relays: o,
				secret: null
			}, s);
			if (t.signer = c, await x9(this.logger, c, l, r, this.clientMetadata, this.perms) !== i) throw new b4("identity_mismatch", aS);
			return {
				pool: s,
				clientSecretKeyHex: n,
				userPubkey: i,
				bunkerSigner: c,
				signerAdapter: S9(c, i, this.logger, this.approvals),
				relays: o
			};
		}
		async rebuildConnection() {
			if (!this.currentSession) return !1;
			let e = {
				...this.currentSession,
				relays: [...this.currentSession.relays]
			}, t = this.snapshotRuntime(), n = this.persistenceBinding ? { ...this.persistenceBinding } : null, r = this.sessionEpoch, i = new mS(), a = Date.now(), o = async () => {
				if (await i.close(), r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t)) return !1;
				let n = this.detachRuntimeIfCurrent(t);
				return n && await this.closeRuntimeSnapshot(n), !1;
			};
			try {
				let s = await this.verifySavedSession(e, i), c = {
					...e,
					relays: s.relays
				};
				return r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t) || !this.isCurrentPersistenceBinding(n) ? await o() : (this.updateSavedSession(c), this.adoptRuntime(s, c), i.release(), this.askForRelays(), await this.retireRuntimeSnapshot(t), g5(this.logger, "rebuild", a, "success"), this.logger.debug("[NIP-46] rebuildConnection: pool + BunkerSigner rebuilt"), !0);
			} catch (t) {
				return g5(this.logger, "rebuild", a, "failure"), await o(), this.logger.warn("[NIP-46] rebuildConnection candidate verification failed"), t instanceof Error && t.message === aS && r === this.sessionEpoch && this.isCurrentSessionSnapshot(e) && this.notifyIdentityMismatch(e.userPubkey), !1;
			}
		}
		askForRelays() {
			this.relaysAsked || (this.relaysAsked = !0, this.moveToSignerRelays().catch(() => {
				this.logger.debug("[NIP-46] the relays stay as they are");
			}));
		}
		async moveToSignerRelays() {
			let e = this.snapshotRuntime(), t = this.currentSession, n = this.sessionEpoch;
			if (!e.bunkerSigner || !t) return;
			let { kind: r, finalRelays: i, sessionRelayResolution: a } = await w7(this.logger, e.bunkerSigner, t.relays), o = i.length === t.relays.length && i.every((e) => t.relays.includes(e));
			if (r !== "signer-negotiated" || o || n !== this.sessionEpoch) return;
			let { pool: s } = await C7(this.transport, i, n9), c = null, l = !1;
			try {
				if (n !== this.sessionEpoch) return;
				let r = C9(k(t.clientSecretKeyHex), {
					pubkey: t.remoteSignerPubkey,
					relays: i,
					secret: null
				}, s);
				c = r.signer;
				let o = await _9(this.logger, c, r.authChallenge);
				if (await this.saving, o !== t.userPubkey || n !== this.sessionEpoch || this.operationPromise) return;
				let u = S9(c, o, this.logger, this.approvals), d = {
					...t,
					relays: i,
					relayResolution: a
				};
				this.updateSavedSession(d), this.adoptRuntime({
					pool: s,
					clientSecretKeyHex: t.clientSecretKeyHex,
					userPubkey: o,
					bunkerSigner: c,
					signerAdapter: u
				}, d), l = !0, this.logger.debug("[NIP-46] moved to the relays of the remote signer"), await this.retireRuntimeSnapshot(e, u);
			} finally {
				l || (await w9(c), s.destroy());
			}
		}
		notifyIdentityMismatch(e) {
			let t = this.identityMismatchHandler;
			t && (this.logger.warn("[NIP-46] saved session identity mismatch", { reason: "identity-mismatch" }), (async () => {
				try {
					await t(e);
				} catch {
					this.logger.error("[NIP-46] identity mismatch handler failed", { reason: "unexpected" });
				}
			})());
		}
		setIdentityMismatchHandler(e) {
			this.identityMismatchHandler = e;
		}
		async runOperation(e) {
			let t = (async () => await e())();
			this.operationPromise = t;
			try {
				return await t;
			} finally {
				this.operationPromise === t && (this.operationPromise = null);
			}
		}
		bindSessionPersistence(e, t) {
			this.persistenceBinding = {
				storage: e,
				pubkeyHex: t
			};
		}
		hasRecoverableSession() {
			return this.currentSession !== null;
		}
		hasSessionFor(e) {
			return this.currentSession?.userPubkey === e || this.userPubkey === e;
		}
		async connect(e, t = 3e4, { claim: n, signal: r } = {}) {
			this.logger.debug("[NIP-46] bunker connect parsing", { stage: "start" });
			let i = e.startsWith("bunker://") ? await ux(e) : null;
			if (!i) throw new b4("invalid_bunker_url", y4.invalidBunkerUrl);
			if (this.logger.debug("[NIP-46] bunker connect input parsed", {
				stage: "parsed",
				relays: i.relays.length
			}), i.relays.length === 0) throw new b4("bunker_url_no_relays", y4.bunkerUrlNoRelays);
			let a = ++this.changesStarted, o = Date.now(), s = new mS();
			try {
				let e = i8(i.relays), { pool: c } = await C7(this.transport, e);
				s.pool = c;
				let l = {
					...i,
					relays: e
				}, u = v6(), d = D(u), { signer: f, authChallenge: p } = C9(u, l, c, this.approvals && {
					...this.approvals,
					signal: r
				});
				s.signer = f;
				let m = l.secret || "", h = m.includes(" ") ? m.replace(/ /g, "+") : m, g = (h === m ? [m] : [m, h]).flatMap((e) => [
					[
						l.pubkey,
						e,
						this.perms,
						JSON.stringify(this.clientMetadata)
					],
					[
						l.pubkey,
						e,
						this.perms
					],
					[l.pubkey, e]
				]), _ = null, v = null;
				for (let e of g) {
					let n = !1;
					try {
						await h9(f, p, t, y4.bunkerNoResponse, (t) => t(() => f.sendRequest("connect", e))), n = !0;
						try {
							v = await v9(this.logger, f, p), _ = null;
						} catch (e) {
							if (x8(e) && (this.permissions.includes("sign_event:1") || this.permissions.includes("sign_event"))) {
								let e = await h9(f, p, t, y4.signEventFallbackTimeout, (e) => e(() => f.signEvent({
									kind: 1,
									content: "",
									tags: [],
									created_at: Math.floor(Date.now() / 1e3)
								})));
								if (!g9(e.pubkey)) throw new b4("identity_invalid", iS);
								v = e.pubkey, _ = null;
							} else _ = e;
						}
						break;
					} catch (e) {
						if (_ = e, n || e instanceof b4 && (e.code === "timeout" || e.code === "auth_challenge")) break;
					}
				}
				if (_ || !v) throw _ ?? new b4("user_pubkey_unresolved", y4.userPubkeyUnresolved);
				let y = S9(f, v, this.logger, this.approvals);
				if (n && !n(v)) throw new b4("cancelled", y4.nostrConnectCancelled);
				let b = this.replaceRuntime({
					pool: c,
					clientSecretKeyHex: d,
					userPubkey: v,
					bunkerSigner: f,
					signerAdapter: y
				}, {
					clientSecretKeyHex: d,
					remoteSignerPubkey: l.pubkey,
					relays: [...e],
					userPubkey: v
				}, a, !0);
				return s.release(), this.askForRelays(), await b, g5(this.logger, "bunker-connect", o, "success"), v;
			} catch (e) {
				throw g5(this.logger, "bunker-connect", o, "failure"), await s.close(), e;
			}
		}
		async startNostrConnect(e, t = 3e5, { claim: n } = {}) {
			let r = i8(e);
			if (r.length === 0) throw new b4("nostrconnect_relay_required", y4.nostrConnectRelayRequired);
			let i = ++this.changesStarted;
			return function(e) {
				return new dS(e).start();
			}({
				relays: r,
				timeoutMs: t,
				transport: this.transport,
				logger: this.logger,
				clientMetadata: this.clientMetadata,
				permissions: this.permissions,
				approvals: this.approvals,
				claim: n,
				adopt: (e, t) => {
					let n = this.replaceRuntime(e, t, i, !0);
					return this.relaysAsked = !0, n;
				}
			});
		}
		async reconnect(e) {
			let t = ++this.changesStarted, n = {
				...e,
				relays: [...e.relays]
			}, r = new mS(), i = Date.now();
			try {
				let e = await this.verifySavedSession(n, r), a = {
					...n,
					relays: e.relays
				};
				if (this.lastChange > t) throw new b4("cancelled", y4.nostrConnectCancelled);
				let o = this.replaceRuntime(e, a, t, !1);
				return r.release(), this.askForRelays(), await o, g5(this.logger, "reconnect", i, "success"), this.logger.debug("[NIP-46] reconnect: session restored after live identity verification"), n.userPubkey;
			} catch (e) {
				throw g5(this.logger, "reconnect", i, "failure"), await r.close(), e;
			}
		}
		async restoreSessionInBackground(e, t, { claim: n } = {}) {
			let r = i8(e.relays);
			if (r.length === 0) throw v4("no reachable relays");
			if (n && !n(e.userPubkey)) throw new b4("cancelled", y4.nostrConnectCancelled);
			this.lastChange = ++this.changesStarted, this.operationPromise = null, this.sessionEpoch += 1;
			let i = this.closeRuntimeResources();
			return this.setCurrentSession({
				...e,
				relays: r
			}), this.relaysAsked = !1, this.persistenceBinding = t ? { ...t } : null, this.runOperation(() => this.rebuildConnection()).catch(() => {
				this.logger.warn("[NIP-46] background session restore failed", { reason: "unexpected" });
			}), await i, e.userPubkey;
		}
		async disconnect() {
			this.lastChange = ++this.changesStarted, this.operationPromise = null, this.sessionEpoch += 1, this.setCurrentSession(null), this.persistenceBinding = null, await this.closeRuntimeResources();
		}
		async sendLogout(e) {
			let t = null, n = null;
			try {
				let r = i8(e.relays);
				({pool: t} = await C7(this.transport, r)), n = C9(k(e.clientSecretKeyHex), {
					pubkey: e.remoteSignerPubkey,
					relays: r,
					secret: null
				}, t).signer, await h5(n.sendRequest("logout", []), 5e3, "Timed out waiting for logout response"), this.logger.debug("[NIP-46] logout answered");
			} catch {
				this.logger.debug("[NIP-46] logout not answered");
			} finally {
				await w9(n), t?.destroy();
			}
		}
		isConnected() {
			return this.bunkerSigner !== null && this.userPubkey !== null;
		}
		async ensureConnection() {
			return this.operationPromise ? await this.operationPromise : await this.runOperation(() => this.rebuildConnection());
		}
		async getSignerForSession(e) {
			let t = this.currentSession;
			if (!t || t.userPubkey !== e) return null;
			let n = {
				clientSecretKeyHex: t.clientSecretKeyHex,
				remoteSignerPubkey: t.remoteSignerPubkey,
				userPubkey: t.userPubkey
			}, r = this.operationPromise, i = null, a;
			if (r) try {
				i = await r;
			} catch {
				i = !1, this.logger.warn("[NIP-46] signer request: pending operation failed", { reason: "unexpected" });
			}
			if (!this.isCurrentSession(n, e)) return null;
			if (!r || i === !0) {
				let t = this.getRuntimeSignerForSession(e);
				if (t) return t;
			}
			this.logger.debug("[NIP-46] signer request: starting limited reconnect");
			try {
				a = await this.ensureConnection();
			} catch {
				return this.logger.error("[NIP-46] signer request: reconnect threw unexpectedly", { reason: "unexpected" }), null;
			}
			if (!a) return this.logger.warn("[NIP-46] signer request: limited reconnect failed"), null;
			if (!this.isCurrentSession(n, e)) return null;
			let o = this.getRuntimeSignerForSession(e);
			return o && this.logger.debug("[NIP-46] signer request: limited reconnect succeeded"), o;
		}
		getSigner() {
			return this.signerAdapter;
		}
		getUserPubkey() {
			return this.userPubkey;
		}
		saveSession(e, t) {
			if (this.currentSession || this.updateCurrentSessionFromRuntime(), this.currentSession && t !== void 0 && t !== this.currentSession.userPubkey) return this.logger.warn("[NIP-46] session of another account not saved", { reason: "identity-mismatch" }), Promise.resolve();
			if (this.bindSessionPersistence(e, t), !this.currentSession) return Promise.resolve();
			let n = this.writeSessionSnapshot(e, t, this.currentSession);
			return this.clientKeyProtection ? (this.saving = new Promise((e) => {
				let t = setTimeout(e, 3e3);
				n.then(() => {
					clearTimeout(t), e();
				});
			}), this.saving) : n;
		}
	};
});
function vS(e) {
	return Array.from(e.replace(CS, " ").replace(/\s+/g, " ").trim());
}
function yS(e) {
	return e && /^ja\b/i.test(e) ? "ja" : "en";
}
function bS(e, t) {
	return e.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e);
}
function xS(e, t, n) {
	let r = e[`${t}Title`], i = t === "nsec" && ES[n()];
	return i ? `${r} · ${e[i]}` : r;
}
function SS(e, t, n) {
	let [r, i] = (n && tC[n]) ?? [eC, "errorUnknown"];
	return bS(e[Object.hasOwn(r, t) ? r[t] : i], {
		min: 8,
		max: 50
	});
}
var CS, wS, TS, ES, eC, tC, nC = e(() => {
	CS = /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]+/gu, wS = {
		title: "Log in",
		savedKeyNotice: "Logging in another way or with another account removes the secret key from this device. Make sure you have a copy",
		close: "Close",
		back: "Back",
		cancel: "Cancel",
		copied: "Copied",
		copyByHand: "Could not copy. Select and copy it here",
		restoring: "Checking your last login…",
		accountTitle: "Account",
		copyNpub: "Copy npub",
		useAnotherAccount: "Log in with another account",
		addAccount: "Add an account",
		savedAccounts: "Accounts on this device",
		otherAccounts: "Other accounts on this device",
		unsavedKeyNotice: "Switching to another account logs you out",
		logout: "Log out",
		logoutKeyNotice: "This removes the secret key from this device. Make sure you have a copy",
		exportKey: "Export the secret key",
		exportTitle: "Export the secret key",
		exportFormat: "Export as",
		exportAsNcryptsec: "Encrypted with a password (ncryptsec)",
		exportAsNsec: "The secret key itself (nsec)",
		exportNotSaved: "The secret key is not saved on this device, so it cannot be exported",
		exportCurrentPassword: "Current password",
		exportOtherPassword: "Encrypt with another password",
		exportNewPassword: "Password for the export ({min} characters or more)",
		exportSubmit: "Export",
		exportDone: "Exported",
		showExported: "Show the ncryptsec",
		copyExported: "Copy the ncryptsec",
		exportClose: "Close",
		changeStorage: "Change how the key is saved",
		changeStorageTitle: "Saving the secret key",
		storageOtherPassword: "Change the password",
		storageCurrentKey: "Secret key (nsec)",
		storageNewPassword: "New password ({min} characters or more)",
		storageSubmit: "Change",
		storageChanged: "Changed",
		replaceKeyTitle: "The saved key will be removed",
		replaceKeyNotice: "Make sure you have a copy of the secret key",
		replaceKey: "Remove the key and log in",
		createAccount: "Create a new account",
		newKeyNotice: "This is your new secret key (nsec). Keep a copy, as it cannot be brought back",
		showNewKey: "Show the secret key",
		copyNewKey: "Copy the secret key",
		newKeyNoted: "I have a copy of the secret key",
		next: "Next",
		discardKeyTitle: "Discard the new secret key?",
		discardKeyNotice: "It cannot be brought back",
		discardKey: "Discard the key",
		nip07Title: "Browser extension",
		nip07Missing: "No supported extension found",
		nip07Waiting: "Approve the request in your extension…",
		nip46Title: "Remote signer",
		nosskeyTitle: "Nosskey",
		nosskeyWaiting: "Approve the request in Nosskey…",
		nsecTitle: "Secret key",
		nsecMethod: "Secret key (nsec / ncryptsec)",
		npubTitle: "View only (npub)",
		keyPasskey: "protected with a passkey",
		keyEncrypted: "encrypted with a password",
		keyPlain: "not encrypted",
		keyNotSaved: "not saved",
		nostrConnectWay: "Use a QR code",
		nostrConnectQr: "QR code for connecting a signer app",
		nostrConnectPreparing: "Connecting to relays…",
		nostrConnectScan: "Scan the QR code with your signer app",
		nostrConnectOpen: "Open the signer app here",
		nostrConnectCopy: "Copy the URI",
		nostrConnectRetry: "Connect again",
		bunkerWay: "Enter bunker://",
		bunkerLabel: "Bunker URL from your signer app",
		bunkerWaiting: "If your signer app asks, approve the request",
		bunkerConnect: "Connect",
		bunkerConnecting: "Connecting…",
		nosskeyApprovalTitle: "Nosskey request",
		nosskeyDismiss: "Dismiss the Nosskey request",
		nosskeyTimedOut: "The request timed out. Close this and try again",
		nosskeyQueued: "More requests are waiting",
		npubLabel: "Public key (npub)",
		npubSubmit: "Log in to view",
		showSecret: "Show the secret key",
		showPassword: "Show the password",
		storageLabel: "Saving on this device",
		storagePasskey: "Protect with a passkey",
		storagePasskeyHint: "The key cannot be recovered without the passkey",
		storageEncrypted: "Encrypt with a password",
		storageEncryptedHint: "The key cannot be recovered without the password",
		storageNcryptsec: "Save it encrypted, as it is",
		ncryptsecPassword: "Password of the ncryptsec",
		storageNone: "Do not save",
		storageNoneHint: "You enter it again each time the page reloads",
		storagePlain: "No encryption",
		storagePlainHint: "Programs on this site and people using this device can read the key",
		password: "Password",
		passwordNew: "Password ({min} characters or more)",
		passwordConfirm: "Password (again)",
		submit: "Log in",
		working: "Working…",
		unlockTitle: "Unlock",
		unlock: "Unlock",
		unlockWithPasskey: "Unlock with passkey",
		useAnotherMethod: "Log in another way",
		publishTitle: "Your account is ready",
		publishNotice: "You can publish a name and your list of relays. What is published cannot be removed completely",
		accountName: "Name (leave empty to publish only the relays)",
		publishSubmit: "Publish",
		publishing: "Publishing…",
		publishSkip: "Start without publishing",
		approvalTitle: "Your signer app needs your approval",
		approvalNotice: "Before you open it, check that it is the site of the signer app you use",
		approvalOpen: "Open the approval page",
		approvalWaiting: "This goes on by itself once you approve",
		errorUnknown: "Could not log in. Try again",
		errorNip07: "Could not log in with the extension. Check its account and permission settings",
		errorSwitchNip07: "Another account is chosen in the extension. Switch to this one there, then choose it again",
		errorSwitchNosskey: "Another account is chosen in Nosskey. Switch to this one on nosskey.app, then choose it again",
		errorSwitchMissing: "Nothing is saved for this account any more. Log in again",
		errorNsecRequired: "Enter your secret key",
		errorNsecInvalid: "This is not a valid secret key. Check the 63 characters starting with nsec1, or the text starting with ncryptsec1",
		errorNcryptsecInvalid: "This is not a valid ncryptsec. Check that it is not cut short",
		errorNcryptsecCost: "This ncryptsec takes too much computing to open here. Get the nsec from the app that made it and enter that",
		errorPasswordRequired: "Enter your password",
		errorPasswordTooShort: "Use a password of {min} characters or more",
		errorPasswordMismatch: "The passwords do not match",
		errorPasswordWrong: "Wrong password",
		errorStoredKey: "Could not read the saved key. Log in another way",
		errorEncryption: "Encryption failed. Try again",
		errorPasskeyUnsupported: "This browser cannot use passkeys",
		errorPasskeyCancelled: "The passkey request was cancelled",
		errorPasskeyPrf: "This passkey cannot protect a key. Choose another passkey or another way to save",
		errorPasskeyFailed: "The passkey request failed. Try again",
		errorExportOtherKey: "This is not the secret key of this account",
		errorExportFailed: "Could not export the key. Try again",
		errorStorageNsec: "Enter the secret key: 63 characters that start with nsec1",
		errorStorageFailed: "Could not change it. Try again",
		errorChangedElsewhere: "This was changed in another tab",
		errorBunkerRequired: "Enter a bunker URL",
		errorBunkerInvalid: "This is not a valid bunker URL. Check that it starts with bunker:// and names a relay",
		errorRelayConnection: "Could not connect to a relay. Check your connection and try again",
		errorSigner: "Could not connect to the remote signer. Check your signer app and try again",
		errorSignerNoAnswer: "The remote signer did not answer. Make a new connection in your signer app and try again",
		errorSignerWebApproval: "It was not approved on the remote signer's web page. Try again and open the approval page",
		errorSignerRelay: "Could not communicate on the relay the remote signer chose. Check the relay settings in your signer app",
		errorSignerUsedUrl: "Could not connect to the remote signer. A connection that was used before may not work again. Make a new one in your signer app and try again",
		errorNosskeyUnavailable: "Needs a browser with passkeys and a secure connection (https)",
		errorNosskeyLoad: "Could not load Nosskey. Check your connection and try again",
		errorNosskeyNoKey: "Could not get an account. Create a passkey on nosskey.app or allow storage access",
		errorNosskeyDeclined: "The request was declined in Nosskey",
		errorNosskeyRateLimited: "Nosskey failed several times. Wait about a minute and try again",
		errorNosskeyTimeout: "The Nosskey request timed out. Try again",
		errorNosskeyFailed: "The Nosskey request failed. Check your account and passkey on nosskey.app",
		errorNpubRequired: "Enter a public key",
		errorNpubInvalid: "This is not a valid public key. Enter the 63 characters starting with npub1. A key in hex cannot be used, since a secret key looks the same",
		errorNpubIsSecretKey: "That is a secret key, so it was removed from here. Enter a public key, which starts with npub1",
		errorAccountCanSign: "This account is already logged in on this device in a way that can sign. Log it out first to make it view only",
		errorSavedKeyExists: "This device keeps the secret key of another account. A view-only login does not remove it, so log that account out first",
		errorNameIsKey: "That looked like a secret key, so it was removed. Anyone can see the name you enter here",
		errorNameTooLong: "Use a name of {max} characters or fewer",
		errorPublishFailed: "Could not publish. You are logged in all the same. Try again, or start without publishing",
		errorStorage: "Could not save on this device. Check your browser's settings and free space"
	}, TS = {
		title: "ログイン",
		savedKeyNotice: "ほかの方法やアカウントでログインすると、この端末から秘密鍵が消えます。控えがあるか確認してください",
		close: "閉じる",
		back: "戻る",
		cancel: "キャンセル",
		copied: "コピーしました",
		copyByHand: "コピーできませんでした。ここから選んでコピーしてください",
		restoring: "前回のログインを確認しています…",
		accountTitle: "アカウント",
		copyNpub: "npub をコピー",
		useAnotherAccount: "別のアカウントでログイン",
		addAccount: "アカウントを追加",
		savedAccounts: "この端末のアカウント",
		otherAccounts: "この端末のほかのアカウント",
		unsavedKeyNotice: "別のアカウントに切り替えるとログアウトになります",
		logout: "ログアウト",
		logoutKeyNotice: "この端末から秘密鍵が消えます。控えがあるか確認してください",
		exportKey: "秘密鍵を書き出す",
		exportTitle: "秘密鍵を書き出す",
		exportFormat: "書き出す形",
		exportAsNcryptsec: "パスワードで暗号化した形（ncryptsec）",
		exportAsNsec: "元の秘密鍵（nsec）",
		exportNotSaved: "この端末に秘密鍵が保存されていないので、書き出せません",
		exportCurrentPassword: "今のパスワード",
		exportOtherPassword: "別のパスワードで暗号化する",
		exportNewPassword: "書き出しに使うパスワード（{min} 文字以上）",
		exportSubmit: "書き出す",
		exportDone: "書き出しました",
		showExported: "ncryptsec を表示",
		copyExported: "ncryptsec をコピー",
		exportClose: "閉じる",
		changeStorage: "秘密鍵の保存方法を変える",
		changeStorageTitle: "秘密鍵の保存方法",
		storageOtherPassword: "パスワードを変える",
		storageCurrentKey: "秘密鍵（nsec）",
		storageNewPassword: "新しいパスワード（{min} 文字以上）",
		storageSubmit: "変更する",
		storageChanged: "変更しました",
		replaceKeyTitle: "保存した秘密鍵が消えます",
		replaceKeyNotice: "秘密鍵の控えがあるか確認してください",
		replaceKey: "秘密鍵を消してログイン",
		createAccount: "アカウントを新しく作る",
		newKeyNotice: "秘密鍵（nsec）を作りました。なくすと元に戻せないので、控えてください",
		showNewKey: "秘密鍵を表示",
		copyNewKey: "秘密鍵をコピー",
		newKeyNoted: "秘密鍵を控えました",
		next: "次へ",
		discardKeyTitle: "作った秘密鍵を捨てますか",
		discardKeyNotice: "元には戻せません",
		discardKey: "秘密鍵を捨てる",
		nip07Title: "ブラウザー拡張機能",
		nip07Missing: "対応する拡張機能が見つかりません",
		nip07Waiting: "拡張機能の確認画面で許可してください…",
		nip46Title: "リモートサイナー",
		nosskeyTitle: "Nosskey",
		nosskeyWaiting: "Nosskey の画面で許可してください…",
		nsecTitle: "秘密鍵",
		nsecMethod: "秘密鍵（nsec / ncryptsec）",
		npubTitle: "見るだけ（npub）",
		keyPasskey: "パスキーで保護",
		keyEncrypted: "パスワードで暗号化",
		keyPlain: "暗号化なし",
		keyNotSaved: "保存なし",
		nostrConnectWay: "QR コードでつなぐ",
		nostrConnectQr: "署名アプリとつなぐための QR コード",
		nostrConnectPreparing: "リレーに接続しています…",
		nostrConnectScan: "署名アプリで QR コードを読み取ってください",
		nostrConnectOpen: "この端末の署名アプリを開く",
		nostrConnectCopy: "URI をコピー",
		nostrConnectRetry: "もう一度つなぐ",
		bunkerWay: "bunker:// を入力",
		bunkerLabel: "署名アプリの bunker URL",
		bunkerWaiting: "署名アプリに確認が出ていたら、許可してください",
		bunkerConnect: "接続",
		bunkerConnecting: "接続しています…",
		nosskeyApprovalTitle: "Nosskey の確認",
		nosskeyDismiss: "Nosskey の確認をやめる",
		nosskeyTimedOut: "時間切れになりました。この画面を閉じてから、もう一度試してください",
		nosskeyQueued: "ほかにも確認待ちがあります",
		npubLabel: "公開鍵（npub）",
		npubSubmit: "見るだけでログイン",
		showSecret: "入力した秘密鍵を表示",
		showPassword: "入力したパスワードを表示",
		storageLabel: "この端末への保存",
		storagePasskey: "パスキーで保護",
		storagePasskeyHint: "パスキーを失うと取り戻せません",
		storageEncrypted: "パスワードで暗号化",
		storageEncryptedHint: "パスワードを忘れると取り戻せません",
		storageNcryptsec: "暗号化したまま保存",
		ncryptsecPassword: "ncryptsec のパスワード",
		storageNone: "保存しない",
		storageNoneHint: "読み込み直すたびに入力します",
		storagePlain: "暗号化しない",
		storagePlainHint: "このサイトのプログラムや端末を使う人が、秘密鍵を読み取れます",
		password: "パスワード",
		passwordNew: "パスワード（{min} 文字以上）",
		passwordConfirm: "パスワード（確認）",
		submit: "ログイン",
		working: "処理しています…",
		unlockTitle: "ロック解除",
		unlock: "解除",
		unlockWithPasskey: "パスキーで解除",
		useAnotherMethod: "別の方法でログイン",
		publishTitle: "アカウントができました",
		publishNotice: "名前とリレーの一覧を公開できます。公開すると、完全には消せません",
		accountName: "名前（空ならリレーの一覧だけを公開）",
		publishSubmit: "公開する",
		publishing: "公開しています…",
		publishSkip: "公開せずに始める",
		approvalTitle: "署名アプリの許可が必要です",
		approvalNotice: "使っている署名アプリのサイトか、確かめてから開いてください",
		approvalOpen: "許可のページを開く",
		approvalWaiting: "許可すると、自動で続きます",
		errorUnknown: "ログインできませんでした。もう一度試してください",
		errorNip07: "拡張機能でログインできませんでした。拡張機能でアカウントと許可の設定を確認してください",
		errorSwitchNip07: "拡張機能で別のアカウントが選ばれています。拡張機能でこのアカウントに切り替えてから、もう一度選んでください",
		errorSwitchNosskey: "Nosskey で別のアカウントが選ばれています。nosskey.app でこのアカウントに切り替えてから、もう一度選んでください",
		errorSwitchMissing: "このアカウントの情報が見つかりません。もう一度ログインしてください",
		errorNsecRequired: "秘密鍵を入力してください",
		errorNsecInvalid: "秘密鍵の形が正しくありません。nsec1 から始まる 63 文字か、ncryptsec1 から始まる文字を確認してください",
		errorNcryptsecInvalid: "ncryptsec の形が正しくありません。途中で切れていないか確認してください",
		errorNcryptsecCost: "この ncryptsec は、開くのに要る計算が多すぎて、ここでは使えません。作ったアプリで nsec を出して入力してください",
		errorPasswordRequired: "パスワードを入力してください",
		errorPasswordTooShort: "パスワードは {min} 文字以上にしてください",
		errorPasswordMismatch: "確認のパスワードが一致しません",
		errorPasswordWrong: "パスワードが違います",
		errorStoredKey: "保存した秘密鍵を読み取れませんでした。別の方法でログインしてください",
		errorEncryption: "暗号化の処理に失敗しました。もう一度試してください",
		errorPasskeyUnsupported: "このブラウザーではパスキーを使えません",
		errorPasskeyCancelled: "パスキーの確認が取り消されました",
		errorPasskeyPrf: "このパスキーでは秘密鍵を保護できません。別のパスキーか、別の保存方法を選んでください",
		errorPasskeyFailed: "パスキーの処理に失敗しました。もう一度試してください",
		errorExportOtherKey: "このアカウントの秘密鍵ではありません",
		errorExportFailed: "書き出せませんでした。もう一度試してください",
		errorStorageNsec: "nsec1 から始まる 63 文字の秘密鍵を入力してください",
		errorStorageFailed: "変更できませんでした。もう一度試してください",
		errorChangedElsewhere: "別のタブで変更されました",
		errorBunkerRequired: "bunker URL を入力してください",
		errorBunkerInvalid: "bunker URL の形が正しくありません。リレーを含む bunker:// の URL か確認してください",
		errorRelayConnection: "リレーに接続できませんでした。通信の状態を確認して、もう一度試してください",
		errorSigner: "リモートサイナーと接続できませんでした。署名アプリを確認して、もう一度試してください",
		errorSignerNoAnswer: "リモートサイナーから応答がありません。署名アプリで新しい接続を作って、もう一度試してください",
		errorSignerWebApproval: "リモートサイナーの Web ページで許可されませんでした。もう一度試して、許可のページを開いてください",
		errorSignerRelay: "リモートサイナーが選んだリレーで通信できませんでした。署名アプリのリレーの設定を確認してください",
		errorSignerUsedUrl: "リモートサイナーと接続できませんでした。一度使った接続は、使えないことがあります。署名アプリで新しい接続を作って、もう一度試してください",
		errorNosskeyUnavailable: "パスキーに対応したブラウザーと、安全な接続（https）が必要です",
		errorNosskeyLoad: "Nosskey を読み込めませんでした。通信の状態を確認して、もう一度試してください",
		errorNosskeyNoKey: "アカウントを取得できませんでした。nosskey.app でパスキーを作るか、ストレージへのアクセスを許可してください",
		errorNosskeyDeclined: "Nosskey で拒否されました",
		errorNosskeyRateLimited: "Nosskey の失敗が続きました。1 分ほど待ってから試してください",
		errorNosskeyTimeout: "Nosskey の確認が時間切れになりました。もう一度試してください",
		errorNosskeyFailed: "Nosskey の処理に失敗しました。nosskey.app でアカウントとパスキーを確認してください",
		errorNpubRequired: "公開鍵を入力してください",
		errorNpubInvalid: "公開鍵の形が正しくありません。npub1 から始まる 63 文字を入れてください。16 進数の鍵は、秘密鍵と見分けられないので使えません",
		errorNpubIsSecretKey: "それは秘密鍵です。入力は消しました。ここには公開鍵（npub1 から始まる文字）を入れてください",
		errorAccountCanSign: "このアカウントは、署名できる方法でこの端末にログイン済みです。見るだけに変えるには、先にログアウトしてください",
		errorSavedKeyExists: "この端末には、別のアカウントの秘密鍵が保存されています。見るだけのログインでは消さないので、先にログアウトしてください",
		errorNameIsKey: "秘密鍵のような文字だったので、入力を消しました。ここに入れた名前は、だれでも見られます",
		errorNameTooLong: "名前は {max} 文字までにしてください",
		errorPublishFailed: "公開できませんでした。ログインはできています。もう一度試すか、公開せずに始めてください",
		errorStorage: "この端末に保存できませんでした。ブラウザーの設定と空き容量を確認してください"
	}, ES = {
		passkey: "keyPasskey",
		encrypted: "keyEncrypted",
		plain: "keyPlain",
		none: "keyNotSaved"
	}, eC = {
		nip07_not_available: "nip07Missing",
		nip07_no_pubkey: "errorNip07",
		nip07_invalid_pubkey: "errorNip07",
		nip07_auth_error: "errorNip07",
		nsec_required: "errorNsecRequired",
		invalid_nsec: "errorNsecInvalid",
		invalid_ncryptsec: "errorNcryptsecInvalid",
		ncryptsec_too_costly: "errorNcryptsecCost",
		password_required: "errorPasswordRequired",
		password_too_short: "errorPasswordTooShort",
		password_mismatch: "errorPasswordMismatch",
		"wrong-password": "errorPasswordWrong",
		"invalid-ncryptsec": "errorStoredKey",
		"cost-too-high": "errorStoredKey",
		"codec-failed": "errorEncryption",
		identity_mismatch: "errorStoredKey",
		nothing_to_unlock: "errorStoredKey",
		passkey_unsupported: "errorPasskeyUnsupported",
		passkey_cancelled: "errorPasskeyCancelled",
		passkey_prf_unavailable: "errorPasskeyPrf",
		passkey_failed: "errorPasskeyFailed",
		npub_required: "errorNpubRequired",
		invalid_npub: "errorNpubInvalid",
		npub_is_secret_key: "errorNpubIsSecretKey",
		account_can_sign: "errorAccountCanSign",
		saved_key_exists: "errorSavedKeyExists",
		name_is_key: "errorNameIsKey",
		name_too_long: "errorNameTooLong",
		publish_failed: "errorPublishFailed",
		storage: "errorStorage",
		changed_elsewhere: "errorChangedElsewhere"
	}, tC = {
		nip46: [{
			bunker_required: "errorBunkerRequired",
			invalid_bunker_url: "errorBunkerInvalid",
			bunker_url_no_relays: "errorBunkerInvalid",
			user_pubkey_unresolved: "errorSignerNoAnswer",
			nostrconnect_relay_required: "errorRelayConnection",
			nostrconnect_timeout: "errorSignerNoAnswer",
			cancelled: "errorSigner",
			handshake_pool_unavailable: "errorRelayConnection",
			relay_connection_failed: "errorRelayConnection",
			final_relay_list_missing: "errorSignerRelay",
			final_relay_list_invalid: "errorSignerRelay",
			final_relay_no_usable: "errorSignerRelay",
			final_local_relay_unreachable: "errorSignerRelay",
			final_relay_verification_failed: "errorSignerRelay",
			identity_invalid: "errorSigner",
			identity_mismatch: "errorSigner",
			auth_challenge: "errorSignerWebApproval",
			client_key_invalid: "errorSigner",
			client_key_protection_unavailable: "errorSigner",
			signer_closed: "errorSigner",
			timeout: "errorSignerNoAnswer",
			storage: "errorStorage"
		}, "errorSigner"],
		nosskey: [{
			unavailable: "errorNosskeyUnavailable",
			ready_timeout: "errorNosskeyLoad",
			connection: "errorNosskeyLoad",
			timeout: "errorNosskeyTimeout",
			no_key: "errorNosskeyNoKey",
			declined: "errorNosskeyDeclined",
			rate_limited: "errorNosskeyRateLimited",
			identity_mismatch: "errorNosskeyFailed",
			invalid_result: "errorNosskeyFailed",
			cancelled: "errorNosskeyFailed",
			account_conflict: "errorNosskeyFailed",
			storage: "errorStorage",
			signing_failed: "errorNosskeyFailed",
			cipher_failed: "errorNosskeyFailed",
			passkey_failed: "errorNosskeyFailed",
			passkey_prf_unavailable: "errorNosskeyFailed",
			passkey_connection_security: "errorNosskeyUnavailable"
		}, "errorUnknown"]
	};
}), rC = {};
n(rC, {
	CONSENT_REQUIRED_METHODS: () => hC,
	KEY_RECOVERY_TIMEOUT_MS: () => SC,
	NOSSKEY_ERROR_CODES: () => gC,
	NosskeyIframeClient: () => yC,
	NosskeyIframeError: () => bC,
	NosskeyIframeHost: () => TC,
	STORAGE_READY_TIMEOUT_MS: () => xC,
	isConnectMethod: () => iC,
	isDecryptMethod: () => oC,
	isEncryptMethod: () => aC,
	isNosskeyReady: () => dC,
	isNosskeyRequest: () => lC,
	isNosskeyResponse: () => uC,
	isNosskeyVisibility: () => fC
});
function iC(e) {
	return e === "getPublicKey" || e === "getRelays";
}
function aC(e) {
	return e === "nip44_encrypt" || e === "nip04_encrypt";
}
function oC(e) {
	return e === "nip44_decrypt" || e === "nip04_decrypt";
}
function sC(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function cC(e) {
	if (!sC(e)) return null;
	let { kind: t, content: n, tags: r, created_at: i } = e;
	if (typeof t != "number" || !Number.isInteger(t) || t < 0 || t > _C || typeof n != "string") return null;
	let a = r === void 0 ? void 0 : function(e) {
		if (!Array.isArray(e)) return null;
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (!Array.isArray(r)) return null;
			let i = [];
			for (let e = 0; e < r.length; e++) {
				let t = r[e];
				if (typeof t != "string") return null;
				i.push(t);
			}
			t.push(i);
		}
		return t;
	}(r);
	if (a === null || i !== void 0 && (typeof i != "number" || !Number.isSafeInteger(i) || i < 0)) return null;
	let o = {
		kind: t,
		content: n
	};
	return a !== void 0 && (o.tags = a), i !== void 0 && (o.created_at = i), o;
}
function lC(e) {
	var t;
	return !(!sC(e) || e.type !== "nosskey:request" || typeof e.id != "string" || e.id.length === 0 || (t = e.method) !== "getPublicKey" && t !== "signEvent" && t !== "getRelays" && t !== "nip44_encrypt" && t !== "nip44_decrypt" && t !== "nip04_encrypt" && t !== "nip04_decrypt" || e.params !== void 0 && !sC(e.params));
}
function uC(e) {
	var t;
	if (!sC(e) || e.type !== "nosskey:response" || typeof e.id != "string" || e.id.length === 0) return !1;
	let n = "result" in e, r = "error" in e && e.error !== void 0;
	return r && (!sC(e.error) || !(typeof (t = e.error.code) == "string" && gC.includes(t)) || typeof e.error.message != "string") ? !1 : n || r;
}
function dC(e) {
	return sC(e) && e.type === "nosskey:ready";
}
function fC(e) {
	return !sC(e) || e.type !== "nosskey:visibility" ? !1 : typeof e.visible == "boolean";
}
async function pC(e, t) {
	let n;
	try {
		return await Promise.race([e, new Promise((e) => {
			n = setTimeout(() => e(!1), t);
		})]);
	} finally {
		n !== void 0 && clearTimeout(n);
	}
}
function mC(e, t) {
	return {
		code: e,
		message: t
	};
}
var hC, gC, _C, vC, yC, bC, xC, SC, CC, wC, TC, EC, ew = e(() => {
	hC = [
		"getPublicKey",
		"getRelays",
		"signEvent",
		"nip44_encrypt",
		"nip44_decrypt",
		"nip04_encrypt",
		"nip04_decrypt"
	], gC = [
		"NOT_AUTHORIZED",
		"NO_KEY",
		"USER_REJECTED",
		"RATE_LIMITED",
		"UNKNOWN_METHOD",
		"INVALID_REQUEST",
		"INTERNAL"
	], _C = 65535, vC = "publickey-credentials-get; publickey-credentials-create", yC = class {
		#e;
		#t;
		#n = /* @__PURE__ */ new Map();
		#r;
		#i = null;
		#a = null;
		#o;
		#s = !1;
		#c = !1;
		constructor(e) {
			this.#e = function(e) {
				let t = e.window ?? globalThis.window;
				if (!t) throw Error("NosskeyIframeClient requires a Window (provide options.window).");
				let n = e.document ?? t.document;
				if (!n) throw Error("NosskeyIframeClient requires a Document (provide options.document).");
				let r = e.container ?? n.body;
				if (!r) throw Error("NosskeyIframeClient could not determine a container element.");
				let i = t.location?.href ?? "http://localhost/", a = function(e, t, n, r) {
					if (n === void 0 && r === void 0) return e;
					try {
						let i = new URL(e, t);
						return i.searchParams.set("embedded", "1"), n !== void 0 && i.searchParams.set("theme", n), r !== void 0 && i.searchParams.set("lang", r), i.toString();
					} catch {
						return e;
					}
				}(e.iframeUrl, i, e.theme, e.lang);
				return {
					iframeUrl: a,
					iframeOrigin: new URL(a, i).origin,
					container: r,
					timeout: e.timeout ?? 6e4,
					window: t,
					document: n
				};
			}(e);
			let t = this.#e.document.createElement("iframe");
			t.src = this.#e.iframeUrl, t.setAttribute("allow", vC), t.style.display = "none", t.setAttribute("aria-hidden", "true"), t.setAttribute("title", "Nosskey signing iframe"), this.#e.container.appendChild(t), this.#t = t, this.#o = new Promise((e, t) => {
				this.#i = e, this.#a = t;
			}), this.#o.catch(() => {}), this.#r = (e) => this.#u(e), this.#e.window.addEventListener("message", this.#r);
		}
		get iframe() {
			return this.#t;
		}
		ready() {
			return this.#o;
		}
		async getPublicKey() {
			let e = await this.#l({ method: "getPublicKey" });
			if (typeof e != "string") throw Error("getPublicKey: expected string result from iframe.");
			return e;
		}
		async getRelays() {
			let e = await this.#l({ method: "getRelays" });
			if (!e || typeof e != "object") throw Error("getRelays: expected object result from iframe.");
			return e;
		}
		async signEvent(e) {
			let t = await this.#l({
				method: "signEvent",
				params: { event: e }
			});
			if (!t || typeof t != "object") throw Error("signEvent: expected NostrEvent result from iframe.");
			return t;
		}
		nip44 = {
			encrypt: async (e, t) => {
				let n = await this.#l({
					method: "nip44_encrypt",
					params: {
						pubkey: e,
						plaintext: t
					}
				});
				if (typeof n != "string") throw Error("nip44.encrypt: expected string result from iframe.");
				return n;
			},
			decrypt: async (e, t) => {
				let n = await this.#l({
					method: "nip44_decrypt",
					params: {
						pubkey: e,
						ciphertext: t
					}
				});
				if (typeof n != "string") throw Error("nip44.decrypt: expected string result from iframe.");
				return n;
			}
		};
		nip04 = {
			encrypt: async (e, t) => {
				let n = await this.#l({
					method: "nip04_encrypt",
					params: {
						pubkey: e,
						plaintext: t
					}
				});
				if (typeof n != "string") throw Error("nip04.encrypt: expected string result from iframe.");
				return n;
			},
			decrypt: async (e, t) => {
				let n = await this.#l({
					method: "nip04_decrypt",
					params: {
						pubkey: e,
						ciphertext: t
					}
				});
				if (typeof n != "string") throw Error("nip04.decrypt: expected string result from iframe.");
				return n;
			}
		};
		destroy() {
			if (!this.#c) {
				this.#c = !0, this.#e.window.removeEventListener("message", this.#r);
				for (let [, e] of this.#n) clearTimeout(e.timer), e.reject(/* @__PURE__ */ Error("NosskeyIframeClient destroyed."));
				this.#n.clear(), !this.#s && this.#a && this.#a(/* @__PURE__ */ Error("NosskeyIframeClient destroyed before ready.")), this.#t.parentNode && this.#t.parentNode.removeChild(this.#t);
			}
		}
		#l(e) {
			if (this.#c) return Promise.reject(/* @__PURE__ */ Error("NosskeyIframeClient has been destroyed."));
			let t = function(e) {
				let t = e.crypto ?? globalThis.crypto;
				return t?.randomUUID ? t.randomUUID() : `nosskey-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
			}(this.#e.window), n = {
				type: "nosskey:request",
				id: t,
				method: e.method,
				...e.params ? { params: e.params } : {}
			};
			return new Promise((e, r) => {
				let i = setTimeout(() => {
					this.#n.delete(t), r(/* @__PURE__ */ Error(`Nosskey iframe request timed out after ${this.#e.timeout}ms.`));
				}, this.#e.timeout);
				this.#n.set(t, {
					resolve: e,
					reject: r,
					timer: i
				});
				let a = this.#t.contentWindow;
				a ? a.postMessage(n, this.#e.iframeOrigin) : (clearTimeout(i), this.#n.delete(t), r(/* @__PURE__ */ Error("Nosskey iframe is not ready to receive messages.")));
			});
		}
		#u(e) {
			if (e.source === this.#t.contentWindow && !(e.origin && e.origin !== this.#e.iframeOrigin)) {
				if (dC(e.data)) {
					this.#s || (this.#s = !0, this.#i?.());
					return;
				}
				if (fC(e.data)) {
					this.#d(e.data.visible);
					return;
				}
				uC(e.data) && this.#f(e.data);
			}
		}
		#d(e) {
			this.#t.style.display = e ? "block" : "none", e ? this.#t.removeAttribute("aria-hidden") : this.#t.setAttribute("aria-hidden", "true");
		}
		#f(e) {
			let t = this.#n.get(e.id);
			if (t) {
				if (this.#n.delete(e.id), clearTimeout(t.timer), e.error) {
					let n = new bC(e.error.code, e.error.message);
					t.reject(n);
				} else t.resolve(e.result);
			}
		}
	}, bC = class extends Error {
		code;
		constructor(e, t) {
			super(t), this.name = "NosskeyIframeError", this.code = e;
		}
	}, xC = 5e3, SC = 6e4, CC = 5, wC = 6e4, TC = class {
		#e;
		#t = !1;
		#n = 0;
		#r = null;
		#i = 0;
		#a = /* @__PURE__ */ new Map();
		#o = null;
		constructor(e) {
			this.#e = function(e) {
				let t = e.window ?? globalThis.window;
				if (!t) throw Error("NosskeyIframeHost requires a Window (provide options.window).");
				if (e.allowedOrigins !== "*" && !Array.isArray(e.allowedOrigins)) throw Error("NosskeyIframeHost requires options.allowedOrigins: pass an explicit list of parent origins, or '*' to deliberately opt in to open embedding.");
				return {
					manager: e.manager,
					allowedOrigins: e.allowedOrigins,
					requireUserConsent: e.requireUserConsent ?? !0,
					onConsent: e.onConsent,
					onGetRelays: e.onGetRelays,
					onKeyUnavailable: e.onKeyUnavailable,
					storageReady: e.storageReady,
					rateLimit: function(e) {
						if (e === !1) return null;
						let t = e ?? {}, n = t.maxConsecutiveRejections ?? CC, r = t.blockMs ?? wC;
						if (!Number.isInteger(n) || n < 1) throw Error("NosskeyIframeHost rateLimit.maxConsecutiveRejections must be a positive integer.");
						if (!Number.isFinite(r) || r < 0) throw Error("NosskeyIframeHost rateLimit.blockMs must be a non-negative finite number.");
						return {
							maxConsecutiveRejections: n,
							blockMs: r
						};
					}(e.rateLimit),
					window: t
				};
			}(e);
		}
		start() {
			if (this.#t) return;
			this.#t = !0;
			let e = ++this.#n;
			this.#e.allowedOrigins === "*" && console.warn("[nosskey-iframe] allowedOrigins is \"*\"; restrict this in production to avoid accepting requests from arbitrary origins."), this.#r = (e) => this.#c(e), this.#e.window.addEventListener("message", this.#r), this.#s(e);
		}
		async #s(e) {
			let t = this.#e.storageReady;
			if (t) {
				let e;
				try {
					await Promise.race([t, new Promise((t) => {
						e = setTimeout(t, xC);
					})]);
				} catch (e) {
					console.warn("[nosskey-iframe] storageReady rejected; announcing ready anyway", e);
				} finally {
					e !== void 0 && clearTimeout(e);
				}
			}
			if (!this.#t || e !== this.#n) return;
			let n = { type: "nosskey:ready" }, r = this.#e.window.parent;
			r && r !== this.#e.window && r.postMessage(n, "*");
		}
		stop() {
			this.#t && (this.#t = !1, this.#o?.remove(), this.#o = null, this.#r &&= (this.#e.window.removeEventListener("message", this.#r), null));
		}
		async #c(e) {
			if (!function(e, t) {
				return e === "*" || e.includes(t);
			}(this.#e.allowedOrigins, e.origin) || !lC(e.data)) return;
			let t = e.data, n = (t) => {
				let n = e.source;
				n && n.postMessage(t, { targetOrigin: e.origin });
			};
			try {
				let r = await this.#l(t, e.origin);
				n({
					type: "nosskey:response",
					id: t.id,
					result: r
				});
			} catch (e) {
				e instanceof EC ? n({
					type: "nosskey:response",
					id: t.id,
					error: mC(e.code, e.message)
				}) : n({
					type: "nosskey:response",
					id: t.id,
					error: mC("INTERNAL", e instanceof Error ? e.message : String(e))
				});
			}
		}
		async #l(e, t) {
			let { manager: n } = this.#e;
			switch (e.method) {
				case "getPublicKey": return this.#f({
					origin: t,
					method: "getPublicKey"
				}, () => n.getPublicKey());
				case "getRelays": {
					let { onGetRelays: e } = this.#e;
					return e && n.hasKeyInfo() ? this.#f({
						origin: t,
						method: "getRelays"
					}, () => e()) : {};
				}
				case "signEvent": {
					let r = cC(e.params?.event);
					if (!r) throw new EC("INVALID_REQUEST", "signEvent requires params.event with kind, content and optional tags / created_at.");
					return this.#f({
						origin: t,
						method: "signEvent",
						event: r
					}, () => n.signEvent(r));
				}
				case "nip44_encrypt": {
					let { pubkey: r, plaintext: i } = this.#u(e, "nip44_encrypt");
					return this.#f({
						origin: t,
						method: "nip44_encrypt",
						pubkey: r,
						plaintext: i
					}, () => n.nip44Encrypt(r, i));
				}
				case "nip44_decrypt": {
					let { pubkey: r, ciphertext: i } = this.#d(e, "nip44_decrypt");
					return this.#f({
						origin: t,
						method: "nip44_decrypt",
						pubkey: r
					}, () => n.nip44Decrypt(r, i));
				}
				case "nip04_encrypt": {
					let { pubkey: r, plaintext: i } = this.#u(e, "nip04_encrypt");
					return this.#f({
						origin: t,
						method: "nip04_encrypt",
						pubkey: r,
						plaintext: i
					}, () => n.nip04Encrypt(r, i));
				}
				case "nip04_decrypt": {
					let { pubkey: r, ciphertext: i } = this.#d(e, "nip04_decrypt");
					return this.#f({
						origin: t,
						method: "nip04_decrypt",
						pubkey: r
					}, () => n.nip04Decrypt(r, i));
				}
				default: throw new EC("UNKNOWN_METHOD", `Unknown method: ${String(e.method)}`);
			}
		}
		#u(e, t) {
			let n = e.params?.pubkey, r = e.params?.plaintext;
			if (typeof n != "string" || typeof r != "string") throw new EC("INVALID_REQUEST", `${t} requires params.pubkey and params.plaintext (strings).`);
			return {
				pubkey: n,
				plaintext: r
			};
		}
		#d(e, t) {
			let n = e.params?.pubkey, r = e.params?.ciphertext;
			if (typeof n != "string" || typeof r != "string") throw new EC("INVALID_REQUEST", `${t} requires params.pubkey and params.ciphertext (strings).`);
			return {
				pubkey: n,
				ciphertext: r
			};
		}
		async #f(e, t) {
			let { manager: n, requireUserConsent: r, onConsent: i, onKeyUnavailable: a } = this.#e;
			if (this.#i === 0) try {
				n.reloadCurrentKeyInfo?.();
			} catch (e) {
				console.warn("[nosskey] failed to re-read the stored account", e);
			}
			let o = !n.hasKeyInfo();
			if (o && !a) throw new EC("NO_KEY", "No key is configured in the iframe.");
			if (r && !i) throw new EC("INTERNAL", "onConsent must be provided when requireUserConsent is true.");
			(r || o) && this.#m(e.origin), this.#g(!0), this.#i++;
			try {
				if (o && a) {
					let t = await pC(a(), SC);
					if (t || this.#h(e.origin, !1), !t || !n.hasKeyInfo()) throw new EC("NO_KEY", "No key is configured in the iframe.");
				}
				if (r && i) {
					let t = await i(e);
					if (this.#h(e.origin, t), !t) throw new EC("USER_REJECTED", `User rejected the ${e.method} request.`);
				}
				return iC(e.method) || this.#p(), await t();
			} finally {
				this.#i--, this.#g(!1);
			}
		}
		#p() {
			let e = this.#e.window, t = e.document;
			if (t && !t.hasFocus?.()) {
				try {
					e.focus();
				} catch {}
				if (!t.hasFocus?.()) try {
					if (!this.#o || !this.#o.isConnected) {
						let e = t.createElement("div");
						e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none", t.body?.appendChild(e), this.#o = e;
					}
					this.#o.focus({ preventScroll: !0 });
				} catch {}
			}
		}
		#m(e) {
			if (!this.#e.rateLimit) return;
			let t = this.#a.get(e);
			if (t && t.blockedUntil !== 0) {
				if (Date.now() < t.blockedUntil) throw new EC("RATE_LIMITED", "Too many consecutive rejected requests from this origin; try again later.");
				t.blockedUntil = 0, t.consecutiveRejections = 0;
			}
		}
		#h(e, t) {
			let n = this.#e.rateLimit;
			if (!n) return;
			if (t) {
				this.#a.delete(e);
				return;
			}
			let r = this.#a.get(e) ?? {
				consecutiveRejections: 0,
				blockedUntil: 0
			};
			r.consecutiveRejections += 1, r.consecutiveRejections >= n.maxConsecutiveRejections && (r.blockedUntil = Date.now() + n.blockMs, r.consecutiveRejections = 0), this.#a.set(e, r);
		}
		#g(e) {
			let t = this.#e.window.parent;
			if (!t || t === this.#e.window) return;
			let n = {
				type: "nosskey:visibility",
				visible: e
			};
			t.postMessage(n, "*");
		}
	}, EC = class extends Error {
		constructor(e, t) {
			super(t), this.code = e, this.name = "HostError";
		}
		code;
	};
});
function tw(e) {
	return rw.test(e);
}
function nw(e) {
	return iw.test(e);
}
var rw, iw, aw = e(() => {
	rw = /(?:nsec|ncryptsec)1/i, iw = /[0-9a-f]{64}/i;
});
function ow(e) {
	return typeof e?.then == "function";
}
function sw() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function cw(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0 || !(Symbol.iterator in e)) return Array.from(e);
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
function lw(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function uw(e) {
	SA = e;
}
function dw(e) {
	if (e === null) throw lw(), yA;
	return CA = e;
}
function fw() {
	return dw(rE(CA));
}
function z(e) {
	if (SA) {
		if (rE(CA) !== null) throw lw(), yA;
		CA = e;
	}
}
function pw(e = 1) {
	if (SA) {
		for (var t = e, n = CA; t--;) n = rE(n);
		CA = n;
	}
}
function mw(e = !0) {
	for (var t = 0, n = CA;;) {
		if (n.nodeType === 8) {
			var r = n.data;
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = rE(n);
		e && n.remove(), n = i;
	}
}
function hw(e) {
	if (!e || e.nodeType !== 8) throw lw(), yA;
	return e.data;
}
function gw(e) {
	return e === this.v;
}
function _w(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function vw(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function yw() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function bw(e) {
	wA = e;
}
function xw(e, t = !1, n) {
	wA = {
		p: wA,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: tM,
		l: null
	};
}
function Sw(e) {
	var t = wA, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) mE(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, wA = t.p, Cw(e);
}
function Cw(e = {}) {
	return fk(e, lA, { value: !0 }), e;
}
function ww() {
	return !0;
}
function Tw() {
	var e = TA;
	TA = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function Ew(e) {
	if (TA.length === 0 && !sj) {
		var t = TA;
		queueMicrotask(() => {
			t === TA && Tw();
		});
	}
	TA.push(e);
}
function eT() {
	for (; TA.length > 0;) Tw();
}
function tT(e, t) {
	e.f = e.f & EA | t;
}
function nT(e) {
	e.f & 512 || e.deps === null ? tT(e, xk) : tT(e, Ck);
}
function rT(e, t, n) {
	e.f & 2048 ? t.add(e) : e.f & 4096 && n.add(e), tT(e, xk);
}
function iT() {
	ej || (ej = !0, document.addEventListener("reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[gA]?.();
		});
	}, { capture: !0 }));
}
function aT(e) {
	var t = Ej, n = tM;
	aD(null), oD(null);
	try {
		return e();
	} finally {
		aD(t), oD(n);
	}
}
function oT(e, t, n, r = n) {
	e.addEventListener(t, () => aT(n));
	let i = e[gA];
	i ? e[gA] = () => {
		i(), r(!0);
	} : e[gA] = () => r(!0), iT();
}
function sT() {
	var e = tM, t = Ej, n = wA, r = rj;
	return function(i = !0) {
		oD(e), aD(t), bw(n), i && !(e.f & 16384) && (r?.activate(), r?.apply());
	};
}
function cT(e = !0) {
	oD(null), aD(null), bw(null), e && rj?.deactivate();
}
function lT() {
	var e = tM, t = e.b, n = rj, r = !!t?.is_rendered();
	return t?.update_pending_count(1, n), n.increment(r, e), () => {
		t?.update_pending_count(-1, n), n.decrement(r, e);
	};
}
function uT(e) {
	var t = 2 | Sk;
	return tM !== null && (tM.f |= nA), {
		ctx: wA,
		deps: null,
		effects: null,
		equals: gw,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: bA,
		wv: 0,
		parent: tM,
		ac: null
	};
}
function B(e) {
	let t = uT(e);
	return sD(t), t;
}
function dT(e) {
	let t = uT(e);
	return t.equals = _w, t;
}
function fT(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) wE(t[n]);
	}
}
function pT(e) {
	var t, n = tM, r = e.parent;
	if (!Tj && r !== null && e.v !== bA && r.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), e.v;
	oD(r);
	try {
		fT(e), t = fD(e);
	} finally {
		oD(n);
	}
	return t;
}
function mT(e) {
	var t = pT(e);
	!e.equals(t) && (e.wv = lD(), (!rj?.is_fork || e.deps === null) && (rj === null ? e.v = t : (rj.capture(e, t, !0), ij?.capture(e, t, !0)), e.deps === null)) ? tT(e, xk) : Tj || (aj === null ? nT(e) : (fE() || rj?.is_fork) && aj.set(e, t));
}
function hT(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && gD(t);
}
function gT(e) {
	var t = sj, n = ij;
	ij = null, sj = !0;
	try {
		var r;
		for (e && (gT(), r = e());;) {
			if (eT(), rj === null) return r;
			rj.flush();
		}
	} finally {
		sj = t, ij = n;
	}
}
function _T() {
	try {
		yw();
	} catch (e) {
		lE(e, oj);
	}
}
function vT(e) {
	var t = e.length;
	if (t !== 0) {
		for (var n = 0; n < t;) {
			var r = e[n++];
			if (!(r.f & 24576) && uD(r) && (mj = /* @__PURE__ */ new Set(), gD(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && TE(r), mj?.size > 0)) {
				gj.clear();
				for (let e of mj) {
					if (e.f & 24576) continue;
					let t = [e], n = e.parent;
					for (; n !== null;) mj.has(n) && (mj.delete(n), t.push(n)), n = n.parent;
					for (let e = t.length - 1; e >= 0; e--) {
						let n = t[e];
						!(n.f & 24576) && gD(n);
					}
				}
				mj.clear();
			}
		}
		mj = null;
	}
}
function yT(e) {
	rj.schedule(e);
}
function bT(e, t) {
	if (!(e.f & 32 && e.f & 1024)) {
		e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), tT(e, xk);
		for (var n = e.first; n !== null;) bT(n, t), n = n.next;
	}
}
function xT(e) {
	tT(e, xk);
	for (var t = e.first; t !== null;) xT(t), t = t.next;
}
function ST(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: gw,
		rv: 0,
		wv: 0
	};
}
function V(e, t) {
	let n = ST(e, t);
	return sD(n), n;
}
function CT(e, t = !1, n = !0) {
	let r = ST(e);
	return t || (r.equals = _w), r;
}
function H(e, t, n = !1) {
	return Ej !== null && (!eM || Ej.f & 131072) && ww() && Ej.f & 4325394 && (nM === null || !nM.has(e)) && function() {
		throw Error("https://svelte.dev/e/state_unsafe_mutation");
	}(), wT(e, n ? eE(t) : t, uj);
}
function wT(e, t, n = null) {
	if (!e.equals(t)) {
		Tj ? gj.set(e, t) : gj.has(e) || gj.set(e, e.v);
		var r = pj.ensure();
		r.capture(e, t), e.f & 2 && (e.f & 2048 && pT(e), aj === null && nT(e)), e.wv = lD(), vj = null, yj = 0, ET(e, Sk, n), vj = null, ww() && tM !== null && tM.f & 1024 && !(tM.f & 96) && (aM === null ? function(e) {
			aM = e;
		}([e]) : aM.push(e)), !r.is_fork && hj.size > 0 && !_j && function() {
			_j = !1;
			for (let e of hj) {
				e.f & 1024 && tT(e, Ck);
				let t;
				try {
					t = uD(e);
				} catch {
					t = !0;
				}
				t && gD(e);
			}
			hj.clear();
		}();
	}
	return t;
}
function TT(e) {
	H(e, e.v + 1);
}
function ET(e, t, n) {
	var r = e.reactions;
	if (r !== null) {
		var i = ww(), a = r.length;
		if ((yj += a) > 1e5 && vj === null && (vj = /* @__PURE__ */ new Set()), vj !== null) {
			if (vj.has(e)) return;
			vj.add(e);
		}
		for (var o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== tM) {
				var l = (c & Sk) === 0;
				if (l && tT(s, t), c & 131072) hj.add(s);
				else if (c & 2) {
					var u = s;
					aj?.delete(u), ET(u, Ck, n);
				} else if (l) {
					var d = s;
					c & 16 && mj !== null && mj.add(d), n === null ? yT(d) : n.push(d);
				}
			}
		}
	}
}
function eE(e) {
	if (typeof e != "object" || !e || cA in e || lA in e) return e;
	let t = _k(e);
	if (t !== hk && t !== gk) return e;
	var n = /* @__PURE__ */ new Map(), r = ck(e), i = V(0), a = null, o = cM, s = (e) => {
		if (cM === o) return e();
		var t = Ej, n = cM;
		aD(null), cD(o);
		var r = e();
		return aD(t), cD(n), r;
	};
	return r && n.set("length", V(e.length, a)), new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function() {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}();
			var i = n.get(t);
			return i === void 0 ? s(() => {
				var e = V(r.value, a);
				return n.set(t, e), e;
			}) : H(i, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			var r = n.get(t);
			if (r === void 0) {
				if (t in e) {
					let e = s(() => V(bA, a));
					n.set(t, e), TT(i);
				}
			} else H(r, bA), TT(i);
			return !0;
		},
		get(t, r, i) {
			if (r === cA) return e;
			var o = n.get(r), c = r in t;
			if (o === void 0 && (!c || pk(t, r)?.writable) && (o = s(() => V(eE(c ? t[r] : bA), a)), n.set(r, o)), o !== void 0) {
				var l = q(o);
				return l === bA ? void 0 : l;
			}
			return Reflect.get(t, r, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i !== void 0) {
				var a = q(i);
				if (a === bA) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, t) {
			if (t === cA) return !0;
			var r = n.get(t), i = r !== void 0 && r.v !== bA || Reflect.has(e, t);
			return (r !== void 0 || tM !== null && (!i || pk(e, t)?.writable)) && (r === void 0 && (r = s(() => V(i ? eE(e[t]) : bA, a)), n.set(t, r)), q(r) === bA) ? !1 : i;
		},
		set(e, t, o, c) {
			var l = n.get(t), u = t in e;
			if (r && t === "length") for (var d = o; d < l.v; d += 1) {
				var f = n.get(d + "");
				f === void 0 ? d in e && (f = s(() => V(bA, a)), n.set(d + "", f)) : H(f, bA);
			}
			if (l === void 0) (!u || pk(e, t)?.writable) && (l = s(() => V(void 0, a)), H(l, eE(o)), n.set(t, l));
			else {
				u = l.v !== bA;
				var p = s(() => eE(o));
				H(l, p);
			}
			var m = Reflect.getOwnPropertyDescriptor(e, t);
			if (m?.set && m.set.call(c, o), !u) {
				if (r && typeof t == "string") {
					var h = n.get("length"), g = Number(t);
					Number.isInteger(g) && g >= h.v && H(h, g + 1);
				}
				TT(i);
			}
			return !0;
		},
		ownKeys(e) {
			q(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || t.v !== bA;
			});
			for (var [r, a] of n) a.v !== bA && !(r in e) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			throw Error("https://svelte.dev/e/state_prototype_fixed");
		}
	});
}
function tE(e = "") {
	return document.createTextNode(e);
}
function nE(e) {
	return Sj.call(e);
}
function rE(e) {
	return Cj.call(e);
}
function U(e, t) {
	if (!SA) return nE(e);
	var n = nE(CA);
	if (n === null) n = CA.appendChild(tE());
	else if (t && n.nodeType !== 3) {
		var r = tE();
		return n?.before(r), dw(r), r;
	}
	return t && sE(n), dw(n), n;
}
function iE(e, t = !1) {
	if (!SA) {
		var n = nE(e);
		return n instanceof Comment && n.data === "" ? rE(n) : n;
	}
	if (t) {
		if (CA?.nodeType !== 3) {
			var r = tE();
			return CA?.before(r), dw(r), r;
		}
		sE(CA);
	}
	return CA;
}
function W(e, t = !1) {
	if (!SA) return nE(e);
	var n = U(e, t);
	return z(e), n;
}
function G(e, t = 1, n = !1) {
	let r = SA ? CA : e;
	for (var i; t--;) i = r, r = rE(r);
	if (!SA) return r;
	if (n) {
		if (r?.nodeType !== 3) {
			var a = tE();
			return r === null ? i?.after(a) : r.before(a), dw(a), a;
		}
		sE(r);
	}
	return dw(r), r;
}
function aE() {
	return !1;
}
function oE(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function sE(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && t.nodeType === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function cE(e) {
	var t = tM;
	if (t === null) return Ej.f |= sA, e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	lE(e, t);
}
function lE(e, t) {
	if (e === yA) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
function uE(e) {
	tM === null && (Ej === null && function(e) {
		throw Error("https://svelte.dev/e/effect_orphan");
	}(e), function() {
		throw Error("https://svelte.dev/e/effect_in_unowned_derived");
	}()), Tj && function(e) {
		throw Error("https://svelte.dev/e/effect_in_teardown");
	}(e);
}
function dE(e, t) {
	var n = tM;
	n !== null && n.f & 8192 && (e |= wk);
	var r = {
		ctx: wA,
		deps: null,
		nodes: null,
		f: e | Sk | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null
	};
	rj?.register_created_effect(r);
	var i = r;
	if (e & 4) lj === null ? pj.ensure().schedule(r) : lj.push(r);
	else if (t !== null) {
		try {
			gD(r);
		} catch (e) {
			throw wE(r), e;
		}
		i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= tA));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), Ej !== null && Ej.f & 2 && !(e & 64))) {
		var a = Ej;
		(a.effects ??= []).push(i);
	}
	return r;
}
function fE() {
	return Ej !== null && !eM;
}
function pE(e) {
	let t = dE(8, null);
	return tT(t, xk), t.teardown = e, t;
}
function mE(e) {
	return dE(4 | rA, e);
}
function hE(e) {
	return uE("$effect.pre"), dE(8 | rA, e);
}
function gE(e) {
	return dE(4, e);
}
function _E(e, t = 0) {
	return dE(8 | t, e);
}
function K(e, t = [], n = [], r = []) {
	(function(e, t, n, r) {
		let i = ww() ? uT : dT;
		var a = e.filter((e) => !e.settled), o = t.map(i);
		if (n.length === 0 && a.length === 0) {
			r(o);
			return;
		}
		var s = tM, c = sT(), l = a.length === 1 ? a[0].promise : a.length > 1 ? Promise.all(a.map((e) => e.promise)) : null;
		function u(e) {
			if (!(s.f & 16384)) {
				c();
				try {
					r([...o, ...e]);
				} catch (e) {
					lE(e, s);
				}
				cT();
			}
		}
		var d = lT();
		if (n.length === 0) {
			l.then(() => u([])).finally(d);
			return;
		}
		function f() {
			Promise.all(n.map((e) => function(e, t, n) {
				let r = tM;
				r === null && function() {
					throw Error("https://svelte.dev/e/async_derived_orphan");
				}();
				var i = void 0, a = ST(bA), o = !Ej, s = /* @__PURE__ */ new Set();
				return function(e) {
					return dE(oA | nA, e);
				}(() => {
					var t = tM, n = sw();
					i = n.promise;
					try {
						Promise.resolve(e()).then(n.resolve, (e) => {
							e !== _A && n.reject(e);
						}).finally(cT);
					} catch (e) {
						n.reject(e), cT();
					}
					var c = rj;
					if (o) {
						if (t.f & 32768) var l = lT();
						if (r.b?.is_rendered()) c.async_deriveds.get(t)?.reject(tj);
						else for (let e of s.values()) e.reject(tj);
						s.add(n), c.async_deriveds.set(t, n);
					}
					let u = (e, t = void 0) => {
						l?.(), s.delete(n), t !== tj && (c.activate(), t ? (a.f |= sA, wT(a, t)) : (a.f & 8388608 && (a.f ^= sA), wT(a, e)), c.deactivate());
					};
					n.promise.then(u, (e) => u(null, e || "unknown"));
				}), pE(() => {
					for (let e of s) e.reject(tj);
				}), new Promise((e) => {
					function t(n) {
						function r() {
							n === i ? e(a) : t(i);
						}
						n.then(r, r);
					}
					t(i);
				});
			}(e))).then(u).catch((e) => lE(e, s)).finally(d);
		}
		l ? l.then(() => {
			s.f & 16384 ? d() : (c(), f(), cT());
		}) : f();
	})(r, t, n, (t) => {
		dE(8, () => {
			e(...t.map(q));
		});
	});
}
function vE(e, t = 0) {
	return dE(16 | t, e);
}
function yE(e, t = 0) {
	return dE(bk | t, e);
}
function bE(e) {
	return dE(32 | nA, e);
}
function xE(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Tj, r = Ej;
		iD(!0), aD(null);
		try {
			t.call(null);
		} catch (t) {
			lE(t, e.parent);
		} finally {
			iD(n), aD(r);
		}
	}
}
function SE(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		let e = n.ac;
		e !== null && aT(() => {
			e.abort(_A);
		});
		var r = n.next;
		n.f & 64 ? n.parent = null : wE(n, t), n = r;
	}
}
function CE(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		!(t.f & 32) && wE(t), t = n;
	}
}
function wE(e, t = !0) {
	var n = !1;
	(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : rE(e);
			e.remove(), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= eA, SE(e, t && !n), hD(e, 0);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	xE(e), e.f ^= eA, e.f |= Tk;
	var i = e.parent;
	i !== null && i.first !== null && TE(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function TE(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function EE(e, t, n = !0) {
	var r = [];
	e.f |= 256, eD(e, r, !0);
	var i = () => {
		n && wE(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = () => --a || i();
		for (var s of r) s.out(o);
	} else i();
}
function eD(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= wk;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				eD(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function tD(e) {
	e.f &= -257, nD(e, !0);
}
function nD(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= wk, !(e.f & 1024) && (tT(e, Sk), pj.ensure().schedule(e));
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			nD(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function rD(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : rE(n);
		t.append(n), n = i;
	}
}
function iD(e) {
	Tj = e;
}
function aD(e) {
	Ej = e;
}
function oD(e) {
	tM = e;
}
function sD(e) {
	Ej !== null && (Ej.f & 2097152 || Ej.f & 2) && (nM ??= /* @__PURE__ */ new Set()).add(e);
}
function cD(e) {
	cM = e;
}
function lD() {
	return ++oM;
}
function uD(e) {
	var t = e.f;
	if (t & 2048) return !0;
	if (t & 4096) {
		for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
			var a = n[i];
			if (uD(a) && mT(a), a.wv > e.wv) return !0;
		}
		t & 512 && aj === null && tT(e, xk);
	}
	return !1;
}
function dD(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(nM !== null && nM.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? dD(a, t, !1) : t === a && (n ? tT(a, Sk) : a.f & 1024 && tT(a, Ck), yT(a));
	}
}
function fD(e) {
	var t = rM, n = iM, r = aM, i = Ej, a = nM, o = wA, s = eM, c = cM, l = e.f;
	rM = null, iM = 0, aM = null, Ej = l & 96 ? null : e, nM = null, bw(e.ctx), eM = !1, cM = ++sM, e.ac !== null && (aT(() => {
		e.ac.abort(_A);
	}), e.ac = null);
	try {
		e.f |= aA;
		var u = (0, e.fn)();
		e.f |= Ek;
		var d = pD(e);
		if (ww() && aM !== null && !eM && d !== null && !(e.f & 6146)) for (var f = 0; f < aM.length; f++) dD(aM[f], e);
		if (i !== null && i !== e) {
			if (sM++, i.deps !== null) for (let e = 0; e < n; e += 1) i.deps[e].rv = sM;
			if (t !== null) for (let e of t) e.rv = sM;
			aM !== null && (r === null ? r = aM : r.push(...aM));
		}
		return e.f & 8388608 && (e.f ^= sA), u;
	} catch (t) {
		return pD(e), cE(t);
	} finally {
		e.f ^= aA, rM = t, iM = n, aM = r, Ej = i, nM = a, bw(o), eM = s, cM = c;
	}
}
function pD(e) {
	var t = e.deps, n = rj?.is_fork;
	if (rM !== null) {
		var r;
		if (n || hD(e, iM), t !== null && iM > 0) for (t.length = iM + rM.length, r = 0; r < rM.length; r++) t[iM + r] = rM[r];
		else e.deps = t = rM;
		if (fE() && e.f & 512) for (r = iM; r < t.length; r++) (t[r].reactions ??= []).push(e);
	} else !n && t !== null && iM < t.length && (hD(e, iM), t.length = iM);
	return t;
}
function mD(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = lk.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (rM === null || !uk.call(rM, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512), a.v !== bA && nT(a), a.ac !== null && aT(() => {
			a.ac.abort(_A), a.ac = null, tT(a, Sk);
		}), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && aT(() => {
				t.ac.abort(_A), t.ac = null;
			}), t.fn !== null && (t.teardown = yk), hD(t, 0), SE(t));
		}(a), hD(a, 0);
	}
}
function hD(e, t) {
	var n = e.deps;
	if (n !== null) for (var r = t; r < n.length; r++) mD(e, n[r]);
}
function gD(e) {
	var t = e.f;
	if (!(t & 16384)) {
		tT(e, xk);
		var n = tM;
		tM = e;
		try {
			t & 16777232 ? CE(e) : SE(e), xE(e);
			var r = fD(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = oM;
		} finally {
			tM = n;
		}
	}
}
async function _D() {
	await Promise.resolve(), gT();
}
function q(e) {
	var t = !!(e.f & 2);
	if (wj?.add(e), Ej !== null && !eM && !(tM !== null && tM.f & 16384) && (nM === null || !nM.has(e))) {
		var n = Ej.deps;
		if (Ej.f & 2097152) e.rv < sM && (e.rv = sM, rM === null && n !== null && n[iM] === e ? iM++ : rM === null ? rM = [e] : rM.push(e));
		else {
			Ej.deps ??= [], uk.call(Ej.deps, e) || Ej.deps.push(e);
			var r = e.reactions;
			r === null ? e.reactions = [Ej] : uk.call(r, Ej) || r.push(Ej);
		}
	}
	if (Tj && gj.has(e)) return gj.get(e);
	if (t) {
		var i = e;
		if (Tj) {
			var a = i.v;
			return (!(i.f & 1024) && i.reactions !== null || yD(i)) && (a = pT(i)), gj.set(i, a), a;
		}
		var o = !(i.f & 512) && !eM && Ej !== null && !!(Ej.f & 512), s = (i.f & Ek) === 0;
		uD(i) && (o && (i.f |= 512), mT(i)), o && !s && (hT(i), vD(i));
	}
	if (aj?.has(e)) return aj.get(e);
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function vD(e) {
	if (e.f |= 512, e.deps !== null) for (let n of e.deps) {
		var t = n.reactions;
		t === null ? n.reactions = [e] : uk.call(t, e) || t.push(e), n.f & 2 && !(n.f & 512) && (hT(n), vD(n));
	}
}
function yD(e) {
	if (e.v === bA) return !0;
	if (e.deps === null) return !1;
	for (let t of e.deps) if (gj.has(t) || t.f & 2 && yD(t)) return !0;
	return !1;
}
function bD(e) {
	var t = eM;
	try {
		return eM = !0, e();
	} finally {
		eM = t;
	}
}
function xD(e) {
	return lM.includes(e);
}
function SD(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || TD.call(t, e), !e.cancelBubble) return aT(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (i.__removed = !1, Ew(() => {
		i.__removed || t.addEventListener(e, i, r);
	})) : t.addEventListener(e, i, r), i;
}
function CD(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = SD(e, t, n, a);
	(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && pE(() => {
		o.__removed = !0, t.removeEventListener(e, o, a);
	});
}
function J(e, t, n) {
	(t[uM] ??= {})[e] = n;
}
function wD(e) {
	for (var t = 0; t < e.length; t++) dM.add(e[t]);
	for (var n of fM) n(e);
}
function TD(e) {
	var t = this, n = t.ownerDocument, r = e.type, i = e.composedPath?.() || [], a = i[0] || e.target;
	pM = e, mM || (mM = !0, setTimeout(() => {
		mM = !1, pM = null;
	}));
	var o = 0, s = pM === e && e[uM];
	if (s) {
		var c = i.indexOf(s);
		if (c !== -1 && (t === document || t === window)) {
			e[uM] = t;
			return;
		}
		var l = i.indexOf(t);
		if (l === -1) return;
		c <= l && (o = c);
	}
	if ((a = i[o] || e.target) !== t) {
		fk(e, "currentTarget", {
			configurable: !0,
			get() {
				return a || n;
			}
		});
		var u = Ej, d = tM;
		aD(null), oD(null);
		try {
			for (var f, p = []; a !== null && a !== t;) {
				try {
					var m = a[uM]?.[r];
					m == null || a.disabled && e.target !== a || m.call(a, e);
				} catch (e) {
					f ? p.push(e) : f = e;
				}
				if (e.cancelBubble) break;
				o++, a = o < i.length ? i[o] : null;
			}
			if (f) {
				for (let e of p) queueMicrotask(() => {
					throw e;
				});
				throw f;
			}
		} finally {
			e[uM] = t, delete e.currentTarget, aD(u), oD(d);
		}
	}
}
function ED(e) {
	var t, n = oE("template");
	return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), hM?.createHTML(t) ?? t), n.content;
}
function eO(e, t) {
	var n = tM;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
function Y(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (SA) return eO(CA, null), CA;
		i === void 0 && (i = ED(a ? e : "<!>" + e), n || (i = nE(i)));
		var t = r || xj ? document.importNode(i, !0) : i.cloneNode(!0);
		return n ? eO(nE(t), t.lastChild) : eO(t, t), t;
	};
}
function tO(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (SA) return eO(CA, null), CA;
		if (!o) {
			var e = nE(ED(a));
			if (i) for (o = document.createDocumentFragment(); nE(e);) o.appendChild(nE(e));
			else o = nE(e);
		}
		var t = o.cloneNode(!0);
		return i ? eO(nE(t), t.lastChild) : eO(t, t), t;
	};
}
function nO(e, t) {
	return tO(e, t, "svg");
}
function rO() {
	if (SA) return eO(CA, null), CA;
	var e = document.createDocumentFragment(), t = document.createComment(""), n = tE();
	return e.append(t, n), eO(t, n), e;
}
function X(e, t) {
	if (SA) {
		var n = tM;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = CA), fw();
	} else e !== null && e.before(t);
}
function Z(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[hA] ??= e.nodeValue) && (e[hA] = n, e.nodeValue = `${n}`);
}
function iO(e, t) {
	return aO(e, t);
}
function aO(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s }) {
	(function() {
		if (bj === void 0) {
			bj = window, xj = /Firefox/.test(navigator.userAgent);
			var e = Element.prototype, t = Node.prototype, n = Text.prototype;
			Sj = pk(t, "firstChild").get, Cj = pk(t, "nextSibling").get, vk(e) && (e[pA] = void 0, e[fA] = null, e[mA] = void 0, e.__e = void 0), vk(n) && (n[hA] = void 0);
		}
	})();
	var c = void 0, l = function(e) {
		pj.ensure();
		let t = dE(64 | nA, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? EE(t, () => {
				wE(t), n(void 0);
			}) : (wE(t), n(void 0));
		});
	}(() => {
		var o = n ?? t.appendChild(tE());
		(function(e, t, n, r) {
			new _M(e, t, n, r);
		})(o, { pending: () => {} }, (t) => {
			xw({});
			var n = wA;
			if (a && (n.c = a), i && (r.$$events = i), SA && eO(t, null), c = e(t, r) || Cw(), SA && (tM.nodes.end = CA, CA === null || CA.nodeType !== 8 || CA.data !== "]")) throw lw(), yA;
			Sw();
		}, s);
		var l = /* @__PURE__ */ new Set(), u = (e) => {
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				if (!l.has(r)) {
					l.add(r);
					var i = xD(r);
					for (let e of [t, document]) {
						var a = vM.get(e);
						a === void 0 && (a = /* @__PURE__ */ new Map(), vM.set(e, a));
						var o = a.get(r);
						o === void 0 ? (e.addEventListener(r, TD, { passive: i }), a.set(r, 1)) : a.set(r, o + 1);
					}
				}
			}
		};
		return u(dk(dM)), fM.add(u), () => {
			for (var e of l) for (let n of [t, document]) {
				var r = vM.get(n), i = r.get(e);
				--i == 0 ? (n.removeEventListener(e, TD), r.delete(e), r.size === 0 && vM.delete(n)) : r.set(e, i);
			}
			fM.delete(u), o !== n && o.parentNode?.removeChild(o);
		};
	});
	return yM.set(c, l), c;
}
function oO(e, t) {
	let n = yM.get(e);
	return n ? (yM.delete(e), n(t)) : Promise.resolve();
}
function Q(e, t, n = !1) {
	var r;
	SA && (r = CA, fw());
	var i = new bM(e);
	function a(e, t) {
		if (SA) {
			var n = hw(r);
			if (e !== parseInt(n.substring(1))) {
				var a = mw();
				dw(a), i.anchor = a, uw(!1), i.ensure(e, t), uw(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	vE(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? tA : 0);
}
function sO(e, t) {
	return t;
}
function cO(e, t, n = !0) {
	var r;
	if (e.pending.size > 0) {
		r = /* @__PURE__ */ new Set();
		for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
	}
	for (var i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= iA, rD(a, document.createDocumentFragment())) : wE(t[i], n);
	}
}
function lO(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = SA ? dw(nE(c)) : c.appendChild(tE());
	}
	SA && fw();
	var l = null, u = dT(() => {
		var e = n();
		return ck(e) ? e : e == null ? [] : dk(e);
	}), d = /* @__PURE__ */ new Map(), f = !0;
	function p(e) {
		if (!(h.effect.f & 16384)) {
			h.pending.delete(e);
			var n = q(u);
			h.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = uO(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), !((g = s.get(h).e).f & 33554432) && (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (tD(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 33554432) {
						if (g.f ^= iA, g === c) fO(g, null, n);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), pO(e, u, g), pO(e, g, v), fO(g, v, n), u = g, f = [], p = [], c = uO(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], S = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) fO(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								pO(e, x.prev, S.next), pO(e, u, x), pO(e, S, y), c = y, u = S, --_, f = [], p = [];
							} else l.delete(g), fO(g, c, n), pO(e, g.prev, g.next), pO(e, g, u === null ? e.effect.first : u.next), pO(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = uO(c.next);
						if (c === null) continue;
					}
					!(g.f & 33554432) && f.push(g), u = g, c = uO(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (cO(e, dk(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var C = [];
					if (l !== void 0) for (g of l) !(g.f & 8192) && C.push(g);
					for (; c !== null;) !(c.f & 8192) && c !== e.fallback && C.push(c), c = uO(c.next);
					var w = C.length;
					if (w > 0) {
						var T = r & 4 && o === 0 ? n : null;
						if (a) {
							for (_ = 0; _ < w; _ += 1) C[_].nodes?.a?.measure();
							for (_ = 0; _ < w; _ += 1) C[_].nodes?.a?.fix();
						}
						(function(e, t, n) {
							for (var r = [], i = t.length, a, o = t.length, s = 0; s < i; s++) {
								let n = t[s];
								EE(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											cO(e, dk(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else --o;
								}, !1);
							}
							if (o === 0) {
								var c = r.length === 0 && n !== null && e.pending.size === 0;
								if (c) {
									var l = n, u = l.parentNode;
									(function(e) {
										e.textContent = "";
									})(u), u.append(l), e.items.clear();
								}
								cO(e, t, !c);
							} else a = {
								pending: new Set(t),
								done: /* @__PURE__ */ new Set()
							}, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
						})(e, C, T);
					}
				}
				a && Ew(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(h, n, o, t, r), l !== null && (n.length === 0 ? l.f & 33554432 ? (l.f ^= iA, fO(l, null, o)) : tD(l) : EE(l, () => {
				l = null;
			}));
		}
	}
	function m(e) {
		h.pending.delete(e);
	}
	var h = {
		effect: vE(() => {
			var e = q(u), c = e.length;
			let h = !1;
			SA && hw(o) === "[!" != (c === 0) && (o = mw(), dw(o), uw(!1), h = !0);
			for (var g = /* @__PURE__ */ new Set(), _ = rj, v = aE(), y = 0; y < c; y += 1) {
				SA && CA.nodeType === 8 && CA.data === "]" && (o = CA, h = !0, uw(!1));
				var b = e[y], x = r(b, y), S = f ? null : s.get(x);
				S ? (S.v && wT(S.v, b), S.i && wT(S.i, y), v && _.unskip_effect(S.e)) : (S = dO(s, f ? o : wM ??= tE(), b, x, y, i, t, n), f || (S.e.f |= iA), s.set(x, S)), g.add(x);
			}
			if (c === 0 && a && !l && (f ? l = bE(() => a(o)) : (l = bE(() => a(wM ??= tE())), l.f |= iA)), c > g.size && function(e, t, n) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}("", "", ""), SA && c > 0 && dw(mw()), !f) {
				if (d.set(_, g), v) {
					for (let [e, t] of s) g.has(e) || _.skip_effect(t.e);
					_.oncommit(p), _.ondiscard(m);
				} else p(_);
			}
			h && uw(!0), q(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	f = !1, SA && (o = CA);
}
function uO(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function dO(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ST(n) : CT(n, !1, !1) : null, l = o & 2 ? ST(i) : null;
	return {
		v: c,
		i: l,
		e: bE(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function fO(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = rE(r);
		if (a.before(r), r === i) return;
		r = o;
	}
}
function pO(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mO(e, t, ...n) {
	var r = new bM(e);
	vE(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, tA);
}
function hO(e, t) {
	gE(() => {
		e = tM?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = oE("style");
			e.id = t.hash, e.textContent = t.code, r.appendChild(e);
		}
	});
}
function gO(e, t) {
	var n = void 0, r;
	yE(() => {
		n !== (n = t()) && (r &&= (wE(r), null), n && (r = bE(() => {
			gE(() => n(e));
		})));
	});
}
function _O(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = _O(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function vO(e) {
	return typeof e == "object" ? function() {
		for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = _O(e)) && (r && (r += " "), r += t);
		return r;
	}(e) : e ?? "";
}
function yO(e, t, n, r, i, a) {
	var o = e[pA];
	if (SA || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) {
				for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
				else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
					var s = o + a;
					(o === 0 || TM.includes(r[o - 1])) && (s === r.length || TM.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
				}
			}
			return r === "" ? null : r;
		}(n, r, a);
		SA && s === e.getAttribute("class") || (s == null ? e.removeAttribute("class") : t ? e.className = s : e.setAttribute("class", s)), e[pA] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && e.classList.toggle(c, l);
	}
	return a;
}
function bO(e) {
	if (SA) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, e.hasAttribute("value")) {
					var n = e.value;
					$(e, "value", null), e.value = n;
				}
				if (e.hasAttribute("checked")) {
					var r = e.checked;
					$(e, "checked", null), e.checked = r;
				}
			}
		};
		e[gA] = n, Ew(n), iT();
	}
}
function xO(e, t) {
	var n = CO(e);
	n.value === (n.value = t ?? void 0) || e.value === t && (t !== 0 || e.nodeName !== nN) || (e.value = t ?? "");
}
function SO(e, t) {
	var n = CO(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function $(e, t, n, r) {
	var i = CO(e);
	SA && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === tN) || i[t] !== (i[t] = n) && (t === "loading" && (e[dA] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && function(e) {
		var t = e.getAttribute("is") || e.nodeName, n = rN.get(t);
		if (n) return n;
		rN.set(t, n = /* @__PURE__ */ new Set());
		for (var r, i = e, a = Element.prototype; a !== i;) {
			for (var o in r = mk(i)) r[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
			i = _k(i);
		}
		return n;
	}(e).has(t) ? e[t] = n : e.setAttribute(t, n));
}
function CO(e) {
	return e[fA] ??= {
		[EM]: e.nodeName.includes("-"),
		[eN]: e.namespaceURI === xA
	};
}
function wO(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	oT(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = EO(e) ? ek(a) : a, n(a), rj !== null && r.add(rj), await _D(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (SA && e.defaultValue !== e.value || bD(t) == null && e.value) && (n(EO(e) ? ek(e.value) : e.value), rj !== null && r.add(rj)), _E(() => {
		var n = t();
		if (e === document.activeElement) {
			var i = rj;
			if (r.has(i)) return;
		}
		EO(e) && n === ek(e.value) || e.type === "date" && !n && !e.value || n !== e.value && (e.value = n ?? "");
	});
}
function TO(e, t, n = t) {
	oT(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (SA && e.defaultChecked !== e.checked || bD(t) == null) && n(e.checked), _E(() => {
		e.checked = !!t();
	});
}
function EO(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function ek(e) {
	return e === "" ? null : +e;
}
function tk(e, t) {
	return e === t || e?.[cA] === t;
}
function nk(e = Cw(), t, n, r) {
	var i = wA.r, a = tM;
	return gE(() => {
		var o, s;
		return _E(() => {
			o = s, s = r?.() || [], bD(() => {
				tk(n(...s), e) || (t(e, ...s), o && tk(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && tk(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
function rk(e, t, n, r) {
	var i = !!(n & 8), a = !!(n & 16), o = r, s = !0, c = void 0, l = () => a ? (c ??= uT(r), q(c)) : (s && (s = !1, o = a ? bD(r) : r), o);
	let u;
	if (i) {
		var d = cA in e || uA in e;
		u = pk(e, t)?.set ?? (d && t in e ? (n) => e[t] = n : void 0);
	}
	var f, p = !1;
	i ? [f, p] = function(e) {
		var t = iN;
		try {
			return iN = !1, [e(), iN];
		} finally {
			iN = t;
		}
	}(() => e[t]) : f = e[t], f === void 0 && r !== void 0 && (f = l(), u && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}(t), u(f)));
	var m = () => {
		var n = e[t];
		return n === void 0 ? l() : (s = !0, n);
	};
	if (!(n & 4)) return m;
	if (u) {
		var h = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || h || p) && u(t ? m() : e), e) : m();
		});
	}
	var g = !1, _ = (n & 1 ? uT : dT)(() => (g = !1, m()));
	i && q(_);
	var v = tM;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? q(_) : i ? eE(e) : e;
			return H(_, n), g = !0, o !== void 0 && (o = n), e;
		}
		return Tj && g || v.f & 16384 ? _.v : q(_);
	});
}
function ik(e) {
	wA === null && vw("onMount"), function(e) {
		uE("$effect");
		var t = tM.f;
		if (!Ej && t & 32 && wA !== null && !wA.i) {
			var n = wA;
			(n.e ??= []).push(e);
		} else return mE(e);
	}(() => {
		let t = bD(e);
		if (typeof t == "function") return t;
	});
}
function ak(e) {
	wA === null && vw("onDestroy"), ik(() => () => bD(e));
}
function ok(e, t) {
	hO(e, sN);
	var n = oN(), r = W(n);
	K(() => $(r, "d", aN[t.name])), X(e, n);
}
function sk(e, t = document.body) {
	let n = document.createElement("div");
	n.dataset.keytten = "", n.dataset.theme = e.theme, n.style.setProperty("all", "initial");
	for (let e of [
		"keydown",
		"keypress",
		"keyup"
	]) n.addEventListener(e, (e) => e.stopPropagation());
	let r = n.attachShadow({ mode: "open" }), i = document.createElement("style");
	return i.textContent = e.css, r.append(i), t?.append(n), {
		host: n,
		root: r
	};
}
var ck, lk, uk, dk, fk, pk, mk, hk, gk, _k, vk, yk, bk, xk, Sk, Ck, wk, Tk, Ek, eA, tA, nA, rA, iA, aA, oA, sA, cA, lA, uA, dA, fA, pA, mA, hA, gA, _A, vA, yA, bA, xA, SA, CA, wA, TA, EA, ej, tj, nj, rj, ij, aj, oj, sj, cj, lj, uj, dj, fj, pj, mj, hj, gj, _j, vj, yj, bj, xj, Sj, Cj, wj, Tj, Ej, eM, tM, nM, rM, iM, aM, oM, sM, cM, lM, uM, dM, fM, pM, mM, hM, gM, _M, vM, yM, bM, xM, SM, CM, wM, TM, EM, eN, tN, nN, rN, iN, aN, oN, sN, cN = e(() => {
	ck = Array.isArray, lk = Array.prototype.indexOf, uk = Array.prototype.includes, dk = Array.from, fk = Object.defineProperty, pk = Object.getOwnPropertyDescriptor, mk = Object.getOwnPropertyDescriptors, hk = Object.prototype, gk = Array.prototype, _k = Object.getPrototypeOf, vk = Object.isExtensible, yk = () => {}, bk = 1 << 24, xk = 1024, Sk = 2048, Ck = 4096, wk = 8192, Tk = 16384, Ek = 32768, eA = 1 << 25, tA = 65536, nA = 1 << 19, rA = 1 << 20, iA = 1 << 25, aA = 1 << 21, oA = 1 << 22, sA = 1 << 23, cA = Symbol("$state"), lA = Symbol("component"), uA = Symbol("legacy props"), dA = Symbol(""), fA = Symbol("attributes"), pA = Symbol("class"), mA = Symbol("style"), hA = Symbol("text"), gA = Symbol("form reset"), _A = new class extends Error {
		name = "StaleReactionError";
		message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
	}(), vA = !!globalThis.document?.contentType && globalThis.document.contentType.includes("xml"), yA = {}, bA = Symbol("uninitialized"), xA = "http://www.w3.org/1999/xhtml", SA = !1, wA = null, TA = [], EA = ~(Sk | Ck | xk), ej = !1, tj = Symbol("obsolete"), oj = aj = ij = rj = nj = null, cj = sj = !1, uj = lj = null, dj = 0, fj = 1, pj = class e {
		id = fj++;
		#e = !1;
		linked = !0;
		#t = null;
		#n = null;
		async_deriveds = /* @__PURE__ */ new Map();
		current = /* @__PURE__ */ new Map();
		previous = /* @__PURE__ */ new Map();
		#r = /* @__PURE__ */ new Set();
		#i = /* @__PURE__ */ new Set();
		#a = 0;
		#o = /* @__PURE__ */ new Map();
		#s = null;
		#c = [];
		#l = [];
		#u = /* @__PURE__ */ new Set();
		#d = /* @__PURE__ */ new Set();
		#f = /* @__PURE__ */ new Map();
		#p = /* @__PURE__ */ new Set();
		is_fork = !1;
		#m = !1;
		constructor() {
			nj === null ? nj = this : (nj.#n = this, this.#t = nj), nj = this;
		}
		#h() {
			if (this.is_fork) return !0;
			for (let n of this.#o.keys()) {
				for (var e = n, t = !1; e.parent !== null;) {
					if (this.#f.has(e)) {
						t = !0;
						break;
					}
					e = e.parent;
				}
				if (!t) return !0;
			}
			return !1;
		}
		skip_effect(e) {
			this.#f.has(e) || this.#f.set(e, {
				d: [],
				m: []
			}), this.#p.delete(e);
		}
		unskip_effect(e, t = (e) => this.schedule(e)) {
			var n = this.#f.get(e);
			if (n) {
				this.#f.delete(e);
				for (var r of n.d) tT(r, Sk), t(r);
				for (r of n.m) tT(r, Ck), t(r);
			}
			this.#p.add(e);
		}
		#g() {
			var e = [];
			for (let i of this.#c) if (!(i.f & 16384 || !(i.f & 6144))) {
				for (var t = i, n = !1; t.parent !== null;) {
					t = t.parent;
					var r = t.f;
					if (r & 96) {
						if (!(r & 1024)) {
							n = !0;
							break;
						}
						t.f ^= xk;
					}
				}
				n || e.push(t);
			}
			return this.#c = [], e;
		}
		#_() {
			this.#e = !0;
			for (let e of this.#u) this.#d.delete(e), tT(e, Sk), this.schedule(e);
			for (let e of this.#d) tT(e, Ck), this.schedule(e);
			this.apply();
			for (var t = lj = [], n = [], r = uj = []; this.#c.length > 0;) {
				dj++ > 1e3 && (this.#S(), _T());
				for (let e of this.#g()) try {
					this.#v(e, t, n);
				} catch (t) {
					throw xT(e), this.#h() || this.discard(), t;
				}
			}
			if (rj = null, r.length > 0) {
				var i = e.ensure();
				for (let e of r) i.schedule(e);
			}
			if (uj = lj = null, this.#h()) {
				this.#x(n), this.#x(t);
				for (let [e, t] of this.#f) bT(e, t);
				r.length > 0 && rj.#_();
				return;
			}
			let a = this.#y();
			if (a) this.#x(n), this.#x(t), a.#b(this);
			else {
				this.#u.clear(), this.#d.clear();
				for (let e of this.#r) e(this);
				this.#r.clear(), ij = this, vT(n), vT(t), ij = null, this.#s?.resolve();
				var o = rj;
				if (this.#a === 0 && (this.#c.length === 0 || o !== null) && this.#S(), this.#c.length > 0) {
					if (o !== null) {
						for (let e of this.#c) o.#c.push(e);
						this.#c = [];
					} else o = this;
				}
				o !== null && (gj.clear(), o.#_());
			}
		}
		#v(e, t, n) {
			e.f ^= xk;
			for (var r = e.first; r !== null;) {
				var i = r.f, a = !!(i & 96);
				if (!(a && i & 1024 || i & 8192 || this.#f.has(r)) && r.fn !== null) {
					a ? r.f ^= xk : i & 4 ? t.push(r) : uD(r) && (i & 16 && this.#d.add(r), gD(r));
					var o = r.first;
					if (o !== null) {
						r = o;
						continue;
					}
				}
				for (; r !== null;) {
					var s = r.next;
					if (s !== null) {
						r = s;
						break;
					}
					r = r.parent;
				}
			}
		}
		#y() {
			for (var e = this.#t; e !== null;) {
				if (!e.is_fork) {
					for (let [t, [, n]] of this.current) if (e.current.has(t) && !n) return e;
				}
				e = e.#t;
			}
			return null;
		}
		#b(e) {
			for (let [t, n] of e.current) !this.previous.has(t) && e.previous.has(t) && this.previous.set(t, e.previous.get(t)), this.current.set(t, n);
			for (let [t, n] of e.async_deriveds) {
				let e = this.async_deriveds.get(t);
				e && n.promise.then(e.resolve).catch(e.reject);
			}
			e.async_deriveds.clear(), this.transfer_effects(e.#u, e.#d);
			let t = (e) => {
				var n = e.reactions;
				if (n !== null && !(e.f & 2 && !(e.f & 6144))) for (let e of n) {
					var r = e.f;
					if (r & 2) t(e);
					else {
						var i = e;
						r & 4194320 && !this.async_deriveds.has(i) && (this.#d.delete(i), tT(i, Sk), this.schedule(i));
					}
				}
			};
			for (let e of this.current.keys()) t(e);
			this.oncommit(() => e.discard()), e.#S(), rj = this, this.#_();
		}
		#x(e) {
			for (var t = 0; t < e.length; t += 1) rT(e[t], this.#u, this.#d);
		}
		capture(e, t, n = !1) {
			e.v !== bA && !this.previous.has(e) && this.previous.set(e, e.v), !(e.f & 8388608) && (this.current.set(e, [t, n]), aj?.set(e, t)), this.is_fork || (e.v = t);
		}
		activate() {
			rj = this;
		}
		deactivate() {
			aj = rj = null;
		}
		flush() {
			try {
				cj = !0, rj = this, this.#_();
			} finally {
				dj = 0, uj = lj = oj = null, cj = !1, aj = rj = null, gj.clear();
			}
		}
		discard() {
			for (let e of this.#i) e(this);
			this.#i.clear();
			for (let e of this.async_deriveds.values()) e.reject(tj);
			this.#S(), this.#s?.resolve();
		}
		register_created_effect(e) {
			this.#l.push(e);
		}
		increment(e, t) {
			if (this.#a += 1, e) {
				let e = this.#o.get(t) ?? 0;
				this.#o.set(t, e + 1);
			}
		}
		decrement(e, t) {
			if (--this.#a, e) {
				let e = this.#o.get(t) ?? 0;
				e === 1 ? this.#o.delete(t) : this.#o.set(t, e - 1);
			}
			this.#m || (this.#m = !0, Ew(() => {
				this.#m = !1, this.linked && this.flush();
			}));
		}
		transfer_effects(e, t) {
			for (let t of e) this.#u.add(t);
			for (let e of t) this.#d.add(e);
			e.clear(), t.clear();
		}
		oncommit(e) {
			this.#r.add(e);
		}
		ondiscard(e) {
			this.#i.add(e);
		}
		settled() {
			return (this.#s ??= sw()).promise;
		}
		static ensure() {
			if (rj === null) {
				let t = rj = new e();
				!cj && !sj && Ew(() => {
					t.#e || t.flush();
				});
			}
			return rj;
		}
		apply() {
			aj = null;
		}
		schedule(e) {
			oj = e, e.b?.is_pending && e.f & 16777228 && !(e.f & 32768) ? e.b.defer_effect(e) : this.#c.push(e);
		}
		#S() {
			if (this.linked) {
				var e = this.#t, t = this.#n;
				e === null || (e.#n = t), t === null ? nj = e : t.#t = e, this.linked = !1;
			}
		}
	}, mj = null, hj = /* @__PURE__ */ new Set(), gj = /* @__PURE__ */ new Map(), _j = !1, vj = null, yj = 0, wj = null, Tj = !1, Ej = null, eM = !1, rM = nM = tM = null, iM = 0, aM = null, oM = 1, cM = sM = 0, lM = ["touchstart", "touchmove"], uM = Symbol("events"), dM = /* @__PURE__ */ new Set(), fM = /* @__PURE__ */ new Set(), pM = null, mM = !1, hM = globalThis?.window?.trustedTypes && globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e }), gM = tA | nA, _M = class {
		parent;
		is_pending = !1;
		transform_error;
		#e;
		#t = SA ? CA : null;
		#n;
		#r;
		#i;
		#a = null;
		#o = null;
		#s = null;
		#c = null;
		#l = 0;
		#u = 0;
		#d = !1;
		#f = /* @__PURE__ */ new Set();
		#p = /* @__PURE__ */ new Set();
		#m = null;
		#h = function(e) {
			let t = 0, n = ST(0), r;
			return () => {
				fE() && (q(n), _E(() => (t === 0 && (r = bD(() => e(() => TT(n)))), t += 1, () => {
					Ew(() => {
						--t === 0 && (r?.(), r = void 0, TT(n));
					});
				})));
			};
		}(() => (this.#m = ST(this.#l), () => {
			this.#m = null;
		}));
		constructor(e, t, n, r) {
			this.#e = e, this.#n = t, this.#r = (e) => {
				var t = tM;
				t.b = this, t.f |= 128, n(e);
			}, this.parent = tM.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = vE(() => {
				if (SA) {
					let e = hw(this.#t);
					fw();
					let t = e === "[!";
					if (e.startsWith("[?")) {
						let t = JSON.parse(e.slice(2));
						this.#_(t);
					} else t ? this.#b() : this.#g();
				} else this.#x();
			}, gM), SA && (this.#e = CA);
		}
		#g() {
			try {
				this.#a = bE(() => this.#r(this.#e));
			} catch (e) {
				this.error(e);
			}
		}
		#_(e) {
			let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#v(e);
			Ew(r), t && (this.#s = bE(() => {
				t(this.#e, () => e, () => n);
			}));
		}
		#v(e) {
			var t = !1, n = !1;
			let r = () => {
				if (!this.#y()) {
					if (t) {
						console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
						return;
					}
					t = !0, n && function() {
						throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
					}(), this.#s !== null && EE(this.#s, () => {
						this.#s = null;
					}), this.#C(() => {
						this.#x();
					});
				}
			};
			return {
				reset: r,
				invoke_onerror: () => {
					if (!this.#y()) try {
						n = !0, this.#n.onerror?.(e, r), n = !1;
					} catch (e) {
						lE(e, this.#i && this.#i.parent);
					}
				}
			};
		}
		#y() {
			return (this.#i.f & (Tk | eA)) !== 0;
		}
		#b() {
			let e = this.#n.pending;
			e && (this.is_pending = !0, this.#o = bE(() => e(this.#e)), Ew(() => {
				if (!this.#y()) {
					var e = this.#c = document.createDocumentFragment(), t = tE(), n = !1;
					if (e.append(t), this.#a = this.#C(() => {
						try {
							return bE(() => this.#r(t));
						} catch (e) {
							try {
								this.error(e), n = !0;
							} catch (e) {
								lE(e, this.#i.parent);
							}
							return null;
						}
					}), this.#a === null) {
						this.#c = null, n && this.#S(rj);
						return;
					}
					this.#u === 0 && (this.#e.before(e), this.#c = null, EE(this.#o, () => {
						this.#o = null;
					}), this.#S(rj));
				}
			}));
		}
		#x() {
			try {
				if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = bE(() => {
					this.#r(this.#e);
				}), this.#u > 0) {
					var e = this.#c = document.createDocumentFragment();
					rD(this.#a, e);
					let t = this.#n.pending;
					this.#o = bE(() => t(this.#e));
				} else this.#S(rj);
			} catch (e) {
				this.error(e);
			}
		}
		#S(e) {
			this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
		}
		defer_effect(e) {
			rT(e, this.#f, this.#p);
		}
		is_rendered() {
			return !this.is_pending && (!this.parent || this.parent.is_rendered());
		}
		has_pending_snippet() {
			return !!this.#n.pending;
		}
		#C(e) {
			var t = tM, n = Ej, r = wA;
			oD(this.#i), aD(this.#i), bw(this.#i.ctx);
			try {
				return pj.ensure(), e();
			} finally {
				oD(t), aD(n), bw(r);
			}
		}
		#w(e, t) {
			this.has_pending_snippet() ? (this.#u += e, this.#u === 0 && (this.#S(t), this.#o && EE(this.#o, () => {
				this.#o = null;
			}), this.#c &&= (this.#e.before(this.#c), null))) : this.parent && this.parent.#w(e, t);
		}
		update_pending_count(e, t) {
			this.#w(e, t), this.#l += e, !(!this.#m || this.#d) && (this.#d = !0, Ew(() => {
				this.#d = !1, this.#m && wT(this.#m, this.#l);
			}));
		}
		get_effect_pending() {
			return this.#h(), q(this.#m);
		}
		error(e) {
			if (e === yA || !this.#n.onerror && !this.#n.failed) throw e;
			rj?.is_fork ? (this.#a && rj.skip_effect(this.#a), this.#o && rj.skip_effect(this.#o), this.#s && rj.skip_effect(this.#s), rj.oncommit(() => {
				this.#y() || this.#T(e);
			})) : this.#T(e);
		}
		#T(e) {
			this.#a &&= (wE(this.#a), null), this.#o &&= (wE(this.#o), null), this.#s &&= (wE(this.#s), null), SA && (dw(this.#t), pw(), dw(mw()));
			let t = this.#n.failed, n = (e) => {
				if (this.#y()) return;
				let { reset: n, invoke_onerror: r } = this.#v(e);
				r(), t && !this.#y() && (this.#s = this.#C(() => {
					try {
						return bE(() => {
							var r = tM;
							r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
						});
					} catch (e) {
						return lE(e, this.#i.parent), null;
					}
				}));
			};
			Ew(() => {
				if (!this.#y()) {
					var t;
					try {
						t = this.transform_error(e);
					} catch (e) {
						lE(e, this.#i && this.#i.parent);
						return;
					}
					typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => lE(e, this.#i && this.#i.parent)) : n(t);
				}
			});
		}
	}, vM = /* @__PURE__ */ new Map(), yM = /* @__PURE__ */ new WeakMap(), bM = class {
		anchor;
		#e = /* @__PURE__ */ new Map();
		#t = /* @__PURE__ */ new Map();
		#n = /* @__PURE__ */ new Map();
		#r = /* @__PURE__ */ new Set();
		#i = !0;
		constructor(e, t = !0) {
			this.anchor = e, this.#i = t;
		}
		#a = (e) => {
			if (this.#e.has(e)) {
				var t = this.#e.get(e), n = this.#t.get(t);
				if (n) tD(n), this.#r.delete(t);
				else {
					var r = this.#n.get(t);
					r && (tD(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect);
				}
				for (let [t, n] of this.#e) {
					if (this.#e.delete(t), t === e) break;
					let r = this.#n.get(n);
					r && (wE(r.effect), this.#n.delete(n));
				}
				for (let [e, r] of this.#t) {
					if (e === t || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var t = document.createDocumentFragment();
							rD(r, t), t.append(tE()), this.#n.set(e, {
								effect: r,
								fragment: t
							});
						} else wE(r);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !n ? (this.#r.add(e), EE(r, i, !1)) : i();
				}
			}
		};
		#o = (e) => {
			this.#e.delete(e);
			let t = Array.from(this.#e.values());
			for (let [e, n] of this.#n) t.includes(e) || (wE(n.effect), this.#n.delete(e));
		};
		ensure(e, t) {
			var n = rj, r = aE();
			if (t && !this.#t.has(e) && !this.#n.has(e)) {
				if (r) {
					var i = document.createDocumentFragment(), a = tE();
					i.append(a), this.#n.set(e, {
						effect: bE(() => t(a)),
						fragment: i
					});
				} else this.#t.set(e, bE(() => t(this.anchor)));
			}
			if (this.#e.set(n, e), r) {
				for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
				for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
				n.oncommit(this.#a), n.ondiscard(this.#o);
			} else SA && (this.anchor = CA), this.#a(n);
		}
	}, xM = 0, SM = 1, CM = 2, TM = [..." 	\n\r\f\xA0\v﻿"], EM = Symbol("is custom element"), eN = Symbol("is html"), tN = vA ? "link" : "LINK", nN = vA ? "progress" : "PROGRESS", rN = /* @__PURE__ */ new Map(), iN = !1, typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5"), aN = {
		extension: "M352-120H120v-232q48 0 84-30.5t36-77.5q0-47-36-77.5T120-568v-232h240q0-42 29-71t71-29q42 0 71 29t29 71h240v240q42 0 71 29t29 71q0 42-29 71t-71 29v240H568q0-50-31.5-85T460-240q-45 0-76.5 35T352-120Zm-152-80h85q24-66 77-93t98-27q45 0 98 27t77 93h85v-240h80q8 0 14-6t6-14q0-8-6-14t-14-6h-80v-240H480v-80q0-8-6-14t-14-6q-8 0-14 6t-6 14v80H200v88q54 20 87 67t33 105q0 57-33 104t-87 68v88Zm260-260Z",
		key: "M420-680q0-33 23.5-56.5T500-760q33 0 56.5 23.5T580-680q0 33-23.5 56.5T500-600q-33 0-56.5-23.5T420-680ZM500 0 320-180l60-80-60-80 60-85v-47q-54-32-87-86.5T260-680q0-100 70-170t170-70q100 0 170 70t70 170q0 67-33 121.5T620-472v352L500 0ZM340-680q0 56 34 98.5t86 56.5v125l-41 58 61 82-55 71 75 75 40-40v-371q52-14 86-56.5t34-98.5q0-66-47-113t-113-47q-66 0-113 47t-47 113Z",
		remote: "M480-480Zm0 400q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 10-.5 20t-1.5 20q-9-2-18.5-3t-19.5-1q-11 0-21 1t-21 3q1-10 1.5-19.5t.5-20.5v-189l-240-90-240 90v189q0 121 68 220t172 132q21-7 41-17t39-23v94q-19 10-39 17.5T480-80Zm160 0v-200h40v-40q0-33 23.5-56.5T760-400q33 0 56.5 23.5T840-320v40h40v200H640Zm80-200h80v-40q0-17-11.5-28.5T760-360q-17 0-28.5 11.5T720-320v40Z",
		passkey: "M481-781q113 0 206 48.5T850-588l-32 24q-63-88-147.5-132.5T481-741q-104 0-188 45T146-562l-32-23q71-97 163.5-146.5T481-781Zm0 94q137 0 233 91t96 222q0 49-35.5 83T688-257q-52 0-88-34t-36-83q0-32-24-55t-59-23q-35 0-59 23t-24 55q0 95 57 160.5T623-115l-10 39q-122-31-188.5-108.5T358-374q0-49 36-83.5t87-34.5q51 0 87 34.5t36 83.5q0 32 24.5 55t59.5 23q34 0 58-23t24-55q0-114-84-194t-204-80q-120 0-204 80t-84 193q0 35 7.5 75t24.5 88l-36 14q-18-46-27-90t-9-86q0-131 95-222t232-91Zm0-192q65 0 127 16t133 52l-16 37q-69-35-126.5-50T481-839q-66 0-122 16t-117 51l-18-35q66-37 128-54.5T481-879Zm0 289q100 0 163.5 66T708-354h-40q0-88-52-142t-135-54q-77 0-131 51.5T296-374q0 77 27 134.5T420-109l-28 28q-75-78-105.5-143.5T256-374q0-90 65.5-153T481-590Zm45 367q-32-30-49-73.5T460-394h40q0 45 14 82t40 61q26 23 58.5 35.5T680-203q17 0 33-3.5t31-9.5l7 39q-17 8-35 11t-36 3q-44 0-83.5-15.5T526-223Z",
		eye: "M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z",
		eyeOff: "m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z",
		back: "m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z",
		user: "M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z",
		copy: "M240-200v-720h360l240 240v480H240Zm320-440v-200H320v560h440v-360H560ZM80-40v-640h80v560h440v80H80Zm240-800v200-200 560-560Z",
		switch: "M560-520q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35ZM320-330q45-53 108-81.5T560-440q69 0 132 28.5T800-330v-470H320v470Zm-80 90v-640h640v640H240ZM80-80v-640h80v560h560v80H80Zm480-520q-17 0-28.5-11.5T520-640q0-17 11.5-28.5T560-680q17 0 28.5 11.5T600-640q0 17-11.5 28.5T560-600ZM428-320h264q-29-20-63-30t-69-10q-35 0-69 10t-63 30Zm132-245Z",
		logout: "M120-120v-720h360v80H200v560h280v80H120Zm520-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z",
		export: "M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM160-160v-200h80v120h480v-120h80v200H160Z",
		lock: "M160-80v-560h120v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h120v560H160Zm80-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z",
		add: "M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z",
		close: "m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
	}, oN = nO("<svg viewBox=\"0 -960 960 960\" aria-hidden=\"true\" focusable=\"false\" class=\"svelte-1rr9r5q\"><path></path></svg>"), sN = {
		hash: "svelte-1rr9r5q",
		code: "svg.svelte-1rr9r5q {display:block;width:24px;height:24px;fill:currentColor;}"
	};
});
function lN(e, t) {
	xw(t, !0), hO(e, dN);
	function n(e) {
		t.open && !e.open ? e.showModal() : !t.open && e.open && e.close();
	}
	var r = uN(), i = U(r);
	mO(U(i), () => t.children), z(i), z(r), gO(r, () => n), K(() => $(r, "lang", t.locale)), J("click", r, function(e) {
		e.target === e.currentTarget && t.onBackdropClick?.();
	}), CD("cancel", r, function(e) {
		e.cancelable && (e.preventDefault(), t.onCancel());
	}), CD("close", r, function({ currentTarget: e }) {
		!t.open || e.open || (t.onCancel(), t.open && e.isConnected && n(e));
	}), X(e, r), Sw();
}
var uN, dN, fN = e(() => {
	cN(), uN = Y("<dialog aria-labelledby=\"title\" class=\"svelte-133ihm9\"><div class=\"panel svelte-133ihm9\"><!></div></dialog>"), dN = {
		hash: "svelte-133ihm9",
		code: "dialog.svelte-133ihm9 {box-sizing:border-box;width:min(380px, calc(100vw - 24px));max-width:none;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);margin:auto;padding:0;overflow:auto;overscroll-behavior:contain;color:var(--text);font:16px/1.5 var(--font);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);}dialog.svelte-133ihm9::backdrop {background:rgb(0 0 0 / 55%);}.panel.svelte-133ihm9 {display:grid;\n        /* No wider than the dialog, whatever is in it. */grid-template-columns:minmax(0, 1fr);gap:16px;padding:12px 20px 20px;}dialog.svelte-133ihm9 header {display:flex;align-items:center;gap:4px;}dialog.svelte-133ihm9 h1 {flex:1;min-width:0;margin:0;font-size:1.125rem;line-height:1.3;}dialog.svelte-133ihm9 p {margin:0;}dialog.svelte-133ihm9 .icon-button {flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;color:var(--text-soft);background:none;border:0;border-radius:var(--radius);cursor:pointer;}dialog.svelte-133ihm9 header .icon-button:last-child {margin-inline-end:-12px;}dialog.svelte-133ihm9 header .icon-button:first-child {margin-inline-start:-12px;}\n\n    /* Shared by the forms. */dialog.svelte-133ihm9 .form {position:relative;display:grid;gap:14px;}dialog.svelte-133ihm9 .field {display:grid;gap:4px;font-size:0.875rem;font-weight:600;}dialog.svelte-133ihm9 .field input {box-sizing:border-box;width:100%;min-height:44px;padding:8px 10px;color:var(--text);\n        /* iOS zooms into a field with smaller text. */font-size:16px;font-family:inherit;background:var(--surface);border:1px solid var(--text-soft);border-radius:var(--radius);}dialog.svelte-133ihm9 .field input[aria-invalid=\"true\"] {border-color:var(--danger);}\n\n    /* A `fieldset` of radio buttons, and each of them. */dialog.svelte-133ihm9 .choices {display:grid;min-width:0;margin:0;padding:0;border:0;}dialog.svelte-133ihm9 .choices legend {padding:0 0 4px;font-size:0.875rem;font-weight:600;}dialog.svelte-133ihm9 .choice {display:flex;align-items:flex-start;gap:8px;padding:6px 0;cursor:pointer;}dialog.svelte-133ihm9 .choice input {flex:none;width:18px;height:18px;margin:3px 0 0;accent-color:var(--accent);}dialog.svelte-133ihm9 .choice small {display:block;color:var(--text-soft);font-size:0.8125rem;}dialog.svelte-133ihm9 .error {margin:0;color:var(--danger);font-size:0.875rem;}\n\n    /* Kept in the page while empty, so a screen reader announces the next message. */dialog.svelte-133ihm9 .error:empty {position:absolute;}\n\n    /* What to choose from: a list of wide buttons, each with an icon. */dialog.svelte-133ihm9 .options {display:grid;gap:8px;margin:0;padding:0;list-style:none;}dialog.svelte-133ihm9 .options button {display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:8px 12px;color:var(--text);font:inherit;text-align:start;background:none;border:1px solid var(--line);border-radius:var(--radius);cursor:pointer;}dialog.svelte-133ihm9 .options button:disabled {color:var(--text-soft);cursor:default;}dialog.svelte-133ihm9 .primary {box-sizing:border-box;min-height:44px;padding:8px 16px;font:inherit;font-weight:600;border:1px solid var(--accent-line);border-radius:var(--radius);cursor:pointer;display:grid;place-items:center;color:var(--on-accent);text-align:center;text-decoration:none;background:var(--accent);}\n\n    /* The ways out of a screen, below its one main button. */dialog.svelte-133ihm9 .links {display:flex;flex-wrap:wrap;justify-content:center;gap:0 20px;margin-block:-8px -12px;}dialog.svelte-133ihm9 .link {min-height:44px;padding:4px;color:var(--accent-text);font:inherit;font-size:0.875rem;background:none;border:0;border-radius:var(--radius);cursor:pointer;}dialog.svelte-133ihm9 :is(.primary, .link):disabled {opacity:0.65;cursor:default;}\n\n    @media (hover: hover) {\n        /* Not in one `:is()`: a form could not override the icon button, which would weigh as much as the list. */dialog.svelte-133ihm9 .icon-button:hover,\n        dialog.svelte-133ihm9 .options button:not(:disabled):hover {background:var(--surface-raised);}dialog.svelte-133ihm9 .link:hover:not(:disabled) {text-decoration:underline;}\n    }dialog.svelte-133ihm9 :focus-visible {outline:2px solid var(--accent-text);outline-offset:2px;}\n\n    @media (prefers-reduced-motion: reduce) {dialog.svelte-133ihm9 * {transition:none !important;}\n    }"
	}, wD(["click"]);
}), pN = {};
n(pN, { mountApproval: () => hN });
function mN(e, t) {
	xw(t, !0), hO(e, _N);
	let n = V(null), r = B(() => q(n)?.visible ?? !1), i = B(() => q(n)?.notice === "timeout" ? t.messages.nosskeyTimedOut : (q(n)?.pending ?? 0) > 1 ? t.messages.nosskeyQueued : "");
	return lN(e, {
		get open() {
			return q(r);
		},
		get locale() {
			return t.locale;
		},
		get onCancel() {
			return t.onDismiss;
		},
		children: (e, r) => {
			var a = gN(), o = iE(a), s = U(o), c = W(s, !0), l = G(s, 2);
			ok(U(l), { name: "close" }), z(l), z(o);
			var u = G(o, 2);
			gO(u, () => t.attachFrame);
			var d = W(G(u, 2), !0);
			K(() => {
				Z(c, t.messages.nosskeyApprovalTitle), $(l, "aria-label", t.messages.nosskeyDismiss), yO(u, 1, vO(["frame", { dark: q(n)?.theme === "neutral-dark" }]), "svelte-i6c786"), Z(d, q(i));
			}), J("click", l, function(...e) {
				t.onDismiss?.apply(this, e);
			}), X(e, a);
		},
		$$slots: { default: !0 }
	}), Sw({ update: function(e) {
		H(n, e);
	} });
}
function hN(e, t) {
	let { host: n, root: r } = sk(e), i = iO(mN, {
		target: r,
		props: t
	});
	return gT(), {
		update: i.update,
		destroy() {
			oO(i), n.remove();
		}
	};
}
var gN, _N, vN = e(() => {
	cN(), fN(), gN = Y("<header><h1 id=\"title\"> </h1> <button class=\"icon-button\" type=\"button\"><!></button></header> <div></div> <p class=\"note svelte-i6c786\" role=\"status\"> </p>", 1), _N = {
		hash: "svelte-i6c786",
		code: ".frame.svelte-i6c786 iframe {width:100%;height:min(520px, calc(100vh - 140px));height:min(520px, calc(100dvh - 140px));background:#fff;border:0;border-radius:var(--radius);}.frame.dark.svelte-i6c786 iframe {background:#141414;}.note.svelte-i6c786 {font-size:0.875rem;}.note.svelte-i6c786:empty {position:absolute;}"
	}, wD(["click"]);
});
function yN() {
	let e = document.activeElement;
	for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
	return () => {
		e instanceof HTMLElement && e.isConnected && e.focus();
	};
}
var bN = e(() => {}), xN = {};
n(xN, { mountSignerApproval: () => CN });
function SN(e, t) {
	xw(t, !0), hO(e, TN);
	let n = V(!1), r = V(!1), i = B(() => new URL(t.url).host);
	function a() {
		window.open(t.url, "_blank", "noopener,noreferrer"), H(r, !0);
	}
	ik(() => {
		let e = setTimeout(() => {
			H(n, !0);
		}, 700);
		return () => clearTimeout(e);
	}), lN(e, {
		open: !0,
		get locale() {
			return t.locale;
		},
		get onCancel() {
			return t.onCancel;
		},
		children: (e, o) => {
			var s = wN(), c = iE(s), l = U(c);
			{
				let e = l;
				{
					let t = document.body;
					e.autofocus = !0, Ew(() => {
						document.activeElement === t && e.focus();
					});
				}
			}
			var u = W(l, !0), d = G(l, 2);
			ok(U(d), { name: "close" }), z(d), z(c);
			var f = G(c, 2), p = W(f, !0), m = G(f, 2), h = U(m), g = W(h, !0);
			z(m);
			var _ = G(m, 2), v = W(_, !0), y = G(_, 2), b = W(y, !0), x = G(y, 2), S = U(x), C = W(S, !0);
			z(x), K(() => {
				Z(u, t.messages.approvalTitle), $(d, "aria-label", t.messages.close), Z(p, t.messages.approvalNotice), Z(g, q(i)), h.dir = h.dir, _.disabled = !q(n), Z(v, t.messages.approvalOpen), Z(b, q(r) ? t.messages.approvalWaiting : ""), Z(C, t.messages.cancel);
			}), J("click", d, function(...e) {
				t.onCancel?.apply(this, e);
			}), J("click", _, a), J("click", S, function(...e) {
				t.onCancel?.apply(this, e);
			}), X(e, s);
		},
		$$slots: { default: !0 }
	}), Sw();
}
function CN(e, t) {
	let n = yN(), { host: r, root: i } = sk(e), a = iO(SN, {
		target: i,
		props: t
	});
	return gT(), { destroy() {
		oO(a), r.remove(), n();
	} };
}
var wN, TN, EN = e(() => {
	cN(), bN(), fN(), wN = Y("<header class=\"svelte-67pzry\"><h1 id=\"title\" tabindex=\"-1\" class=\"svelte-67pzry\"> </h1> <button class=\"icon-button\" type=\"button\"><!></button></header> <p> </p> <p class=\"host svelte-67pzry\" data-host=\"\"><bdi dir=\"ltr\"> </bdi></p> <button class=\"primary\" type=\"button\" data-approve=\"\"> </button> <p class=\"soft svelte-67pzry\" role=\"status\"> </p> <div class=\"links\"><button class=\"link\" type=\"button\" data-cancel=\"\"> </button></div>", 1), TN = {
		hash: "svelte-67pzry",
		code: "\n    /* Nothing to press; `header` puts this before the rule of the dialog. */header.svelte-67pzry h1:where(.svelte-67pzry):focus {outline:none;}\n\n    /* Never cut short: the end of a host says whose it is. */.host.svelte-67pzry {padding:10px 12px;font-weight:600;text-align:center;overflow-wrap:anywhere;background:var(--surface-raised);border-radius:var(--radius);}.soft.svelte-67pzry {color:var(--text-soft);font-size:0.875rem;text-align:center;}.soft.svelte-67pzry:empty {position:absolute;}"
	}, wD(["click"]);
});
function eP(e, t) {
	hO(e, rP);
	let n = V(void 0);
	var r = rO(), i = iE(r), a = (e) => {
		var r = nP();
		K(() => $(r, "src", t.picture)), CD("error", r, () => {
			H(n, t.picture, !0);
		}), function(e) {
			if (!SA) return;
			e.removeAttribute("onload"), e.removeAttribute("onerror");
			let t = e.__e;
			t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
				e.isConnected && e.dispatchEvent(t);
			}));
		}(r), X(e, r);
	}, o = (e) => {
		ok(e, { name: "user" });
	};
	Q(i, (e) => {
		t.picture && t.picture !== q(n) ? e(a) : e(o, -1);
	}), X(e, r);
}
function tP(e) {
	return `${e.slice(0, 12)}…${e.slice(-6)}`;
}
var nP, rP, iP = e(() => {
	cN(), nP = Y("<img alt=\"\" referrerpolicy=\"no-referrer\" class=\"svelte-8xmymh\"/>"), rP = {
		hash: "svelte-8xmymh",
		code: "img.svelte-8xmymh {display:block;width:100%;height:100%;object-fit:cover;}"
	};
});
function aP(e) {
	e.focus();
}
function oP(e, t) {
	xw(t, !0), hO(e, SP);
	let n = (e, n = yk, a) => {
		let o = () => (a?.()).name, s = B(() => tP(st(n().pubkey)));
		var c = yP(), d = iE(c), f = U(d);
		eP(U(f), { get picture() {
			return (a?.()).picture;
		} }), z(f);
		var p = G(f, 2), m = U(p), h = W(U(m), !0);
		z(m);
		var g = G(m, 2), _ = (e) => {
			var t = vP(), n = W(t, !0);
			K(() => Z(n, q(s))), X(e, t);
		};
		Q(g, (e) => {
			o() && e(_);
		});
		var v = G(g, 2), y = W(v, !0);
		z(p), z(d);
		var b = G(d, 2);
		ok(U(b), { name: "logout" }), z(b), gO(b, () => t.focused === n().pubkey && aP), K((e) => {
			$(d, "data-account", n().pubkey), d.disabled = r() || q(i) !== null, $(d, "aria-busy", q(i) === n().pubkey), Z(h, o() ?? q(s)), yO(v, 1, vO(["soft", { kind: q(i) !== n().pubkey }]), "svelte-1tnysre"), Z(y, e), $(b, "data-remove", n().pubkey), b.disabled = r() || q(i) !== null, $(b, "aria-label", `${t.messages.logout}: ${o() ?? q(s)}`);
		}, [() => l(n())]), J("click", d, () => u(n())), J("click", b, () => t.onRemove(n())), X(e, c);
	}, r = rk(t, "disabled", 3, !1), i = V(null), a = V(0), o = V(null), s = null;
	ak(() => {
		s && t.core.session.value.pubkey !== s && t.core.cancelLogin();
	});
	let c = /* @__PURE__ */ new Map();
	function l({ method: e, pubkey: n }) {
		return q(a), q(i) === n ? e === "nip07" ? t.messages.nip07Waiting : e === "nosskey" ? t.messages.nosskeyWaiting : t.messages.working : xS(t.messages, e, () => t.savedKeyMode(n));
	}
	async function u(e) {
		if (s) return;
		H(o, null), H(i, s = e.pubkey, !0);
		let n = "unknown";
		try {
			let r = await t.core.switchAccount(e.pubkey);
			if (H(i, s = null, !0), r.status === "restored") return t.onSwitched(e.pubkey);
			if (r.status === "locked") return t.onLocked({
				pubkey: r.pubkey,
				unlock: r.unlock
			});
			if (r.status !== "failed") return;
			n = r.error;
		} catch {
			H(i, s = null, !0);
		}
		H(o, {
			account: e,
			code: n
		});
	}
	var d = xP();
	CD("storage", bj, () => {
		H(a, q(a) + 1);
	});
	var f = iE(d);
	lO(f, 21, () => t.accounts, (e) => e.pubkey, (e, r) => {
		var i = bP();
		(function(e, t, n, r, i) {
			SA && fw();
			var a = ww(), o = bA, s = a ? ST(o) : CT(o, !1, !1), c = a ? ST(o) : CT(o, !1, !1), l = new bM(e);
			vE(() => {
				var a = rj, o = t(), u = !1;
				let d = SA && ow(o) === (e.data === "[!");
				if (d && (dw(mw()), uw(!1)), ow(o)) {
					var f = sT(), p = !1;
					let e = (e) => {
						if (!u) {
							p = !0, f(!1), rj === a && a.deactivate(), pj.ensure();
							try {
								e();
							} finally {
								cT(!1), sj || gT();
							}
						}
					};
					o.then((t) => {
						e(() => {
							wT(s, t), l.ensure(SM, r && ((e) => r(e, s)));
						});
					}, (t) => {
						e(() => {
							throw wT(c, t), l.ensure(CM, i), c.v;
						});
					}), SA ? l.ensure(xM, n) : Ew(() => {
						p || e(() => {
							l.ensure(xM, n);
						});
					});
				} else wT(s, o), l.ensure(SM, r && ((e) => r(e, s)));
				return d && uw(!0), () => {
					u = !0;
				};
			});
		})(U(i), () => {
			var e = q(r).pubkey, n = c.get(e);
			return n || (n = t.loadProfile(e), c.set(e, n)), n;
		}, (e) => {
			n(e, () => q(r), () => ({}));
		}, (e, t) => {
			n(e, () => q(r), () => q(t));
		}), z(i), X(e, i);
	}), z(f);
	var p = W(G(f, 2), !0);
	K((e) => {
		$(f, "aria-label", t.label), Z(p, e);
	}, [() => q(o) ? function(e, t, n) {
		return t === "identity_mismatch" && n === "nip07" ? e.errorSwitchNip07 : t === "identity_mismatch" && n === "nosskey" ? e.errorSwitchNosskey : t === "account_not_found" || t === "nip46_session_missing" ? e.errorSwitchMissing : SS(e, t, n);
	}(t.messages, q(o).code, q(o).account.method) : ""]), X(e, d), Sw();
}
function sP() {
	return new Promise((e) => {
		let t = setTimeout(e, 100);
		requestAnimationFrame(() => setTimeout(() => {
			clearTimeout(t), e();
		}));
	});
}
function cP(e) {
	return e.isTrusted && !!e.inputType && e.inputType !== "insertReplacementText";
}
function lP(e, t) {
	return CP.test(e) || cP(t);
}
function uP(e, t) {
	return !wP.test(e) || cP(t);
}
function dP(e, t, n) {
	let r = e.currentTarget;
	r.value !== t && !n(r.value, e) && (r.value = t);
}
function fP(e, t) {
	hO(e, eF);
	var n = EP(), r = U(n);
	mO(r, () => t.children);
	var i = G(r, 2), a = U(i);
	{
		let e = B(() => t.shown ? "eyeOff" : "eye");
		ok(a, { get name() {
			return q(e);
		} });
	}
	z(i), z(n), K(() => {
		$(i, "aria-label", t.label), $(i, "aria-pressed", t.shown);
	}), J("click", i, function(...e) {
		t.onToggle?.apply(this, e);
	}), X(e, n);
}
async function pP(e) {
	try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {
		return !1;
	}
}
function mP(e, t) {
	xw(t, !0), hO(e, aF);
	let n = rk(t, "takesFocus", 3, !0), r = V(!1), i = V(!1), a = V(!1);
	var o = iF(), s = U(o), c = U(s), l = (e) => {
		var n = tF(), r = W(n, !0);
		K(() => Z(r, t.value)), X(e, n);
	}, u = (e) => {
		var n = rF();
		lO(n, 21, () => ({ length: t.value.length }), sO, (e, t) => {
			X(e, nF());
		}), z(n), X(e, n);
	};
	Q(c, (e) => {
		q(r) ? e(l) : e(u, -1);
	}), z(s);
	var d = G(s, 2), f = U(d), p = U(f), m = U(p);
	{
		let e = B(() => q(r) ? "eyeOff" : "eye");
		ok(m, { get name() {
			return q(e);
		} });
	}
	var h = W(G(m, 2), !0);
	z(p), gO(p, () => n() && aP), z(f);
	var g = G(f, 2), _ = U(g), v = U(_);
	ok(v, { name: "copy" });
	var y = W(G(v, 2), !0);
	z(_), z(g), z(d);
	var b = W(G(d, 2), !0);
	z(o), K(() => {
		$(p, "aria-pressed", q(r)), Z(h, t.showLabel), Z(y, t.copyLabel), Z(b, q(i) ? t.messages.copied : q(a) ? t.messages.copyByHand : "");
	}), J("click", p, () => {
		H(r, !q(r));
	}), J("click", _, async function() {
		H(i, await pP(t.value), !0), H(a, !q(i)), q(a) && H(r, !0);
	}), X(e, o), Sw();
}
function hP(e, t) {
	xw(t, !0), hO(e, cF);
	let n = B(() => t.pubkey && st(t.pubkey)), r = B(() => ({
		logout: {
			notice: t.messages.logoutKeyNotice,
			action: t.messages.logout
		},
		replace: {
			notice: t.messages.replaceKeyNotice,
			action: t.messages.replaceKey
		},
		discard: {
			notice: t.messages.discardKeyNotice,
			action: t.messages.discardKey
		}
	})[t.reason]);
	var i = sF(), a = iE(i), o = (e) => {
		var t = oF(), r = W(t, !0);
		K((e) => {
			$(t, "title", q(n)), Z(r, e);
		}, [() => tP(q(n))]), X(e, t);
	};
	Q(a, (e) => {
		q(n) && e(o);
	});
	var s = G(a, 2), c = W(s, !0), l = G(s, 2), u = W(l, !0), d = G(l, 2), f = U(d), p = W(f, !0);
	gO(f, () => aP), z(d), K(() => {
		Z(c, q(r).notice), $(l, "data-logout", t.reason === "logout" ? "" : void 0), $(l, "data-replace", t.reason === "replace" ? "" : void 0), $(l, "data-discard", t.reason === "discard" ? "" : void 0), Z(u, q(r).action), Z(p, t.messages.cancel);
	}), J("click", l, function(...e) {
		t.onConfirm?.apply(this, e);
	}), J("click", f, function(...e) {
		t.onBack?.apply(this, e);
	}), X(e, i), Sw();
}
function gP(e, t) {
	xw(t, !0), hO(e, fF);
	let n = V(""), r = V(null), i = V(!1), a = !1;
	ak(() => {
		a = !0;
	});
	let o = B(() => st(t.locked.pubkey)), s = B(() => t.locked.unlock === "password"), c = (e) => dP(e, q(n), uP);
	var l = dF(), u = U(l), d = W(u, !0), f = G(u, 2), p = (e) => {
		var a = lF(), s = iE(a);
		bO(s);
		var l = G(s, 2), u = U(l), d = W(u, !0), f = G(u, 2);
		bO(f), gO(f, () => aP), z(l), K(() => {
			xO(s, q(o)), Z(d, t.messages.password), $(f, "aria-invalid", q(r) !== null), $(f, "aria-describedby", q(r) ? "error" : void 0), f.readOnly = q(i);
		}), CD("input", f, c, !0), J("change", f, c), wO(f, () => q(n), (e) => H(n, e)), X(e, a);
	};
	Q(f, (e) => {
		q(s) && e(p);
	});
	var m = G(f, 2), h = W(m, !0), g = G(m, 2), _ = W(g, !0), v = G(g, 2), y = (e) => {
		var n = uF(), r = U(n), a = W(r, !0), o = G(r, 2), s = W(o, !0);
		z(n), K(() => {
			r.disabled = q(i), Z(a, t.links.label), o.disabled = q(i), Z(s, t.messages.logout);
		}), J("click", r, function(...e) {
			t.links.onUseAnother?.apply(this, e);
		}), J("click", o, function(...e) {
			t.links.onLogout?.apply(this, e);
		}), X(e, n);
	};
	Q(v, (e) => {
		t.links && e(y);
	}), z(l), K((e, n) => {
		$(u, "title", q(o)), Z(d, e), Z(h, n), g.disabled = q(i), $(g, "aria-busy", q(i)), Z(_, q(i) ? t.messages.working : q(s) ? t.messages.unlock : t.messages.unlockWithPasskey);
	}, [() => tP(q(o)), () => q(r) ? SS(t.messages, q(r)) : ""]), CD("submit", l, async function(e) {
		if (e.preventDefault(), !q(i) && (H(r, q(s) && !q(n) ? "password_required" : null, !0), !q(r))) {
			H(i, !0);
			try {
				if (q(s) && await sP(), a) return;
				let e = q(s) ? await t.core.unlockWithPassword(q(n)) : await t.core.unlockWithPasskey();
				e.ok ? (H(n, ""), t.onFinish(e)) : e.error !== "cancelled" && H(r, e.error, !0);
			} catch {
				H(r, "unknown");
			} finally {
				H(i, !1);
			}
		}
	}), X(e, l), Sw();
}
function _P(e) {
	hO(e, mF);
	var t = pF(), n = W(t);
	K(() => Z(n, "keytten 0.6.0")), X(e, t);
}
var vP, yP, bP, xP, SP, CP, wP, TP, EP, eF, tF, nF, rF, iF, aF, oF, sF, cF, lF, uF, dF, fF, pF, mF, hF = e(() => {
	nC(), cN(), iP(), dt(), vP = Y("<span class=\"soft svelte-1tnysre\"> </span>"), yP = Y("<button class=\"account-button svelte-1tnysre\" type=\"button\"><span class=\"picture svelte-1tnysre\"><!></span> <span class=\"names svelte-1tnysre\"><span class=\"name svelte-1tnysre\"><bdi> </bdi></span> <!> <span> </span></span></button> <button class=\"icon-button svelte-1tnysre\" type=\"button\"><!></button>", 1), bP = Y("<li class=\"svelte-1tnysre\"><!></li>"), xP = Y("<ul class=\"accounts svelte-1tnysre\"></ul> <p class=\"error\" role=\"alert\"> </p>", 1), SP = {
		hash: "svelte-1tnysre",
		code: ".accounts.svelte-1tnysre {display:grid;gap:8px;margin:0;padding:0;list-style:none;}\n\n    /* Both buttons fill the row, so that no part of it does nothing. */li.svelte-1tnysre {--inner: calc(var(--radius) - 1px);display:flex;min-width:0;border:1px solid var(--line);border-radius:var(--radius);}.account-button.svelte-1tnysre {flex:1;display:flex;align-items:center;gap:12px;min-width:0;min-height:48px;padding:8px 12px;color:var(--text);font:inherit;text-align:start;background:none;border:0;border-start-start-radius:var(--inner);border-end-start-radius:var(--inner);cursor:pointer;}\n\n    /* `.accounts` too, to win over the shared button styles. */.accounts.svelte-1tnysre li:where(.svelte-1tnysre) .icon-button:where(.svelte-1tnysre) {height:auto;border-inline-start:1px solid var(--line);border-radius:0;border-start-end-radius:var(--inner);border-end-end-radius:var(--inner);}\n\n    /* Inside the row, off its border and the other button. */.accounts.svelte-1tnysre li:where(.svelte-1tnysre) button:where(.svelte-1tnysre):focus-visible {outline-offset:-3px;}button.svelte-1tnysre:disabled {color:var(--text-soft);cursor:default;}.picture.svelte-1tnysre {flex:none;display:grid;place-items:center;width:36px;height:36px;overflow:hidden;color:var(--text-soft);background:var(--surface-raised);border-radius:var(--keytten-button-radius, 50%);}.names.svelte-1tnysre {flex:1;display:grid;min-width:0;}.names.svelte-1tnysre > :where(.svelte-1tnysre) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n\n    /* Wrapped where it is too long, rather than cut short. */.names.svelte-1tnysre > .kind:where(.svelte-1tnysre) {white-space:normal;}.soft.svelte-1tnysre {color:var(--text-soft);font-size:0.8125rem;}\n\n    @media (hover: hover) {.account-button.svelte-1tnysre:not(:disabled):hover {background:var(--surface-raised);}\n    }"
	}, wD(["click"]), CP = /^\s*(nsec|ncryptsec)1/i, wP = /^\s*(nostr:)?(nsec|ncryptsec)1/i, TP = class {
		replaced = "";
		noteCurrent(e, t, n) {
			let r = e.currentTarget;
			cP(e) ? this.replaced = "" : t && r.value !== t && (r.value && r.value === n ? r.value = t : this.replaced = t);
		}
		afterNext(e, t) {
			let { value: n } = e.currentTarget, r = this.replaced !== "" && n === t && !cP(e) ? this.replaced : t;
			return this.replaced = "", r;
		}
		reset() {
			this.replaced = "";
		}
	}, EP = Y("<div class=\"secret svelte-1qb4rxc\"><!> <button class=\"icon-button svelte-1qb4rxc\" type=\"button\"><!></button></div>"), eF = {
		hash: "svelte-1qb4rxc",
		code: ".secret.svelte-1qb4rxc {position:relative;}\n\n    /* `.form` too, to win over the shared field and button styles. */.form .secret.svelte-1qb4rxc input {padding-inline-end:48px;}\n\n    /* Edge adds its own button to show a password. */.form .secret.svelte-1qb4rxc input::-ms-reveal {display:none;}.form .secret.svelte-1qb4rxc button:where(.svelte-1qb4rxc) {position:absolute;inset-block:0;inset-inline-end:0;\n        /* Keeps the focus ring inside the field, off its border. */outline-offset:-5px;}\n\n    @media (hover: hover) {\n        /* A background would cover the field's border. */.form .secret.svelte-1qb4rxc button:where(.svelte-1qb4rxc):hover {color:var(--text);background:none;}\n    }"
	}, wD(["click"]), tF = Y("<code translate=\"no\" class=\"svelte-1yttzyr\"> </code>"), nF = Y("<span class=\"svelte-1yttzyr\">0</span>"), rF = Y("<span class=\"mask svelte-1yttzyr\" aria-hidden=\"true\"></span>"), iF = Y("<div class=\"text svelte-1yttzyr\"><div class=\"key svelte-1yttzyr\"><!></div> <ul class=\"options\"><li><button type=\"button\" data-show-key=\"\"><!> <span> </span></button></li> <li><button type=\"button\" data-copy-key=\"\"><!> <span> </span></button></li></ul> <p class=\"note svelte-1yttzyr\" role=\"status\"> </p></div>"), aF = {
		hash: "svelte-1yttzyr",
		code: "\n    /* As far apart as the rest of the panel. */.text.svelte-1yttzyr {display:grid;grid-template-columns:minmax(0, 1fr);gap:16px;}.key.svelte-1yttzyr {display:grid;padding:8px 12px;font:0.9375rem/1.5 ui-monospace, monospace;overflow-wrap:anywhere;background:var(--surface-raised);border:1px solid var(--line);border-radius:var(--radius);}code.svelte-1yttzyr {font:inherit;user-select:all;-webkit-user-select:all;}.mask.svelte-1yttzyr {visibility:hidden;user-select:none;-webkit-user-select:none;}.mask.svelte-1yttzyr span:where(.svelte-1yttzyr) {position:relative;}\n\n    /* Outside the text, so a font of another width for the dot changes no line. */.mask.svelte-1yttzyr span:where(.svelte-1yttzyr)::after {position:absolute;inset:0;display:grid;place-items:center;visibility:visible;content:\"•\";}.note.svelte-1yttzyr {color:var(--text-soft);font-size:0.875rem;}\n\n    /* Kept in the page while empty, so a screen reader announces the next message. */.note.svelte-1yttzyr:empty {position:absolute;}"
	}, wD(["click"]), oF = Y("<p class=\"account svelte-3eu7pz\"> </p>"), sF = Y("<!> <p> </p> <button class=\"primary danger svelte-3eu7pz\" type=\"button\"> </button> <div class=\"links\"><button class=\"link\" type=\"button\"> </button></div>", 1), cF = {
		hash: "svelte-3eu7pz",
		code: ".account.svelte-3eu7pz {color:var(--text-soft);overflow-wrap:anywhere;}.primary.danger.svelte-3eu7pz {color:var(--surface);background:var(--danger);border-color:transparent;}"
	}, wD(["click"]), lF = Y("<input class=\"username svelte-qgxpxp\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/> <label class=\"field\"><span> </span> <input name=\"password\" type=\"password\" autocomplete=\"current-password\"/></label>", 1), uF = Y("<div class=\"links\"><button class=\"link\" type=\"button\"> </button> <button class=\"link\" type=\"button\" data-logout=\"\"> </button></div>"), dF = Y("<form class=\"form\" novalidate=\"\"><p class=\"account svelte-qgxpxp\"> </p> <!> <p class=\"error\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\"> </button> <!></form>"), fF = {
		hash: "svelte-qgxpxp",
		code: ".account.svelte-qgxpxp {color:var(--text-soft);overflow-wrap:anywhere;}.username.svelte-qgxpxp {position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;}"
	}, wD(["change", "click"]), pF = Y("<p class=\"svelte-sagwdb\"> </p>"), mF = {
		hash: "svelte-sagwdb",
		code: "\n    /* The last line of a screen, close to the edge: it is there for bug reports, not for the user's task. */p.svelte-sagwdb {margin-block:-4px -12px;color:var(--text-soft);font-size:0.75rem;line-height:1rem;text-align:center;}"
	};
}), gF = t((e, t) => {
	t.exports = function() {
		return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
	};
}), _F = t((e) => {
	var t, n = [
		0,
		26,
		44,
		70,
		100,
		134,
		172,
		196,
		242,
		292,
		346,
		404,
		466,
		532,
		581,
		655,
		733,
		815,
		901,
		991,
		1085,
		1156,
		1258,
		1364,
		1474,
		1588,
		1706,
		1828,
		1921,
		2051,
		2185,
		2323,
		2465,
		2611,
		2761,
		2876,
		3034,
		3196,
		3362,
		3532,
		3706
	];
	e.getSymbolSize = function(e) {
		if (!e) throw Error("\"version\" cannot be null or undefined");
		if (e < 1 || e > 40) throw Error("\"version\" should be in range from 1 to 40");
		return e * 4 + 17;
	}, e.getSymbolTotalCodewords = function(e) {
		return n[e];
	}, e.getBCHDigit = function(e) {
		let t = 0;
		for (; e !== 0;) t++, e >>>= 1;
		return t;
	}, e.setToSJISFunction = function(e) {
		if (typeof e != "function") throw Error("\"toSJISFunc\" is not a valid function.");
		t = e;
	}, e.isKanjiModeEnabled = function() {
		return typeof t < "u";
	}, e.toSJIS = function(e) {
		return t(e);
	};
}), vF = t((e) => {
	function t(t) {
		if (typeof t != "string") throw Error("Param is not a string");
		switch (t.toLowerCase()) {
			case "l":
			case "low": return e.L;
			case "m":
			case "medium": return e.M;
			case "q":
			case "quartile": return e.Q;
			case "h":
			case "high": return e.H;
			default: throw Error("Unknown EC Level: " + t);
		}
	}
	e.L = { bit: 1 }, e.M = { bit: 0 }, e.Q = { bit: 3 }, e.H = { bit: 2 }, e.isValid = function(e) {
		return e && typeof e.bit < "u" && e.bit >= 0 && e.bit < 4;
	}, e.from = function(n, r) {
		if (e.isValid(n)) return n;
		try {
			return t(n);
		} catch {
			return r;
		}
	};
}), yF = t((e, t) => {
	function n() {
		this.buffer = [], this.length = 0;
	}
	n.prototype = {
		get: function(e) {
			let t = Math.floor(e / 8);
			return (this.buffer[t] >>> 7 - e % 8 & 1) == 1;
		},
		put: function(e, t) {
			for (let n = 0; n < t; n++) this.putBit((e >>> t - n - 1 & 1) == 1);
		},
		getLengthInBits: function() {
			return this.length;
		},
		putBit: function(e) {
			let t = Math.floor(this.length / 8);
			this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
		}
	}, t.exports = n;
}), bF = t((e, t) => {
	function n(e) {
		if (!e || e < 1) throw Error("BitMatrix size must be defined and greater than 0");
		this.size = e, this.data = new Uint8Array(e * e), this.reservedBit = new Uint8Array(e * e);
	}
	n.prototype.set = function(e, t, n, r) {
		let i = e * this.size + t;
		this.data[i] = n, r && (this.reservedBit[i] = !0);
	}, n.prototype.get = function(e, t) {
		return this.data[e * this.size + t];
	}, n.prototype.xor = function(e, t, n) {
		this.data[e * this.size + t] ^= n;
	}, n.prototype.isReserved = function(e, t) {
		return this.reservedBit[e * this.size + t];
	}, t.exports = n;
}), xF = t((e) => {
	var t = _F().getSymbolSize;
	e.getRowColCoords = function(e) {
		if (e === 1) return [];
		let n = Math.floor(e / 7) + 2, r = t(e), i = r === 145 ? 26 : Math.ceil((r - 13) / (2 * n - 2)) * 2, a = [r - 7];
		for (let e = 1; e < n - 1; e++) a[e] = a[e - 1] - i;
		return a.push(6), a.reverse();
	}, e.getPositions = function(t) {
		let n = [], r = e.getRowColCoords(t), i = r.length;
		for (let e = 0; e < i; e++) for (let t = 0; t < i; t++) e === 0 && t === 0 || e === 0 && t === i - 1 || e === i - 1 && t === 0 || n.push([r[e], r[t]]);
		return n;
	};
}), SF = t((e) => {
	var t = _F().getSymbolSize, n = 7;
	e.getPositions = function(e) {
		let r = t(e);
		return [
			[0, 0],
			[r - n, 0],
			[0, r - n]
		];
	};
}), CF = t((e) => {
	e.Patterns = {
		PATTERN000: 0,
		PATTERN001: 1,
		PATTERN010: 2,
		PATTERN011: 3,
		PATTERN100: 4,
		PATTERN101: 5,
		PATTERN110: 6,
		PATTERN111: 7
	};
	var t = {
		N1: 3,
		N2: 3,
		N3: 40,
		N4: 10
	};
	function n(t, n, r) {
		switch (t) {
			case e.Patterns.PATTERN000: return (n + r) % 2 == 0;
			case e.Patterns.PATTERN001: return n % 2 == 0;
			case e.Patterns.PATTERN010: return r % 3 == 0;
			case e.Patterns.PATTERN011: return (n + r) % 3 == 0;
			case e.Patterns.PATTERN100: return (Math.floor(n / 2) + Math.floor(r / 3)) % 2 == 0;
			case e.Patterns.PATTERN101: return n * r % 2 + n * r % 3 == 0;
			case e.Patterns.PATTERN110: return (n * r % 2 + n * r % 3) % 2 == 0;
			case e.Patterns.PATTERN111: return (n * r % 3 + (n + r) % 2) % 2 == 0;
			default: throw Error("bad maskPattern:" + t);
		}
	}
	e.isValid = function(e) {
		return e != null && e !== "" && !isNaN(e) && e >= 0 && e <= 7;
	}, e.from = function(t) {
		return e.isValid(t) ? parseInt(t, 10) : void 0;
	}, e.getPenaltyN1 = function(e) {
		let n = e.size, r = 0, i = 0, a = 0, o = null, s = null;
		for (let c = 0; c < n; c++) {
			i = a = 0, o = s = null;
			for (let l = 0; l < n; l++) {
				let n = e.get(c, l);
				n === o ? i++ : (i >= 5 && (r += t.N1 + (i - 5)), o = n, i = 1), (n = e.get(l, c)) === s ? a++ : (a >= 5 && (r += t.N1 + (a - 5)), s = n, a = 1);
			}
			i >= 5 && (r += t.N1 + (i - 5)), a >= 5 && (r += t.N1 + (a - 5));
		}
		return r;
	}, e.getPenaltyN2 = function(e) {
		let n = e.size, r = 0;
		for (let t = 0; t < n - 1; t++) for (let i = 0; i < n - 1; i++) {
			let n = e.get(t, i) + e.get(t, i + 1) + e.get(t + 1, i) + e.get(t + 1, i + 1);
			(n === 4 || n === 0) && r++;
		}
		return r * t.N2;
	}, e.getPenaltyN3 = function(e) {
		let n = e.size, r = 0, i = 0, a = 0;
		for (let t = 0; t < n; t++) {
			i = a = 0;
			for (let o = 0; o < n; o++) i = i << 1 & 2047 | e.get(t, o), o >= 10 && (i === 1488 || i === 93) && r++, a = a << 1 & 2047 | e.get(o, t), o >= 10 && (a === 1488 || a === 93) && r++;
		}
		return r * t.N3;
	}, e.getPenaltyN4 = function(e) {
		let n = 0, r = e.data.length;
		for (let t = 0; t < r; t++) n += e.data[t];
		return Math.abs(Math.ceil(n * 100 / r / 5) - 10) * t.N4;
	}, e.applyMask = function(e, t) {
		let r = t.size;
		for (let i = 0; i < r; i++) for (let a = 0; a < r; a++) t.isReserved(a, i) || t.xor(a, i, n(e, a, i));
	}, e.getBestMask = function(t, n) {
		let r = Object.keys(e.Patterns).length, i = 0, a = 1 / 0;
		for (let o = 0; o < r; o++) {
			n(o), e.applyMask(o, t);
			let r = e.getPenaltyN1(t) + e.getPenaltyN2(t) + e.getPenaltyN3(t) + e.getPenaltyN4(t);
			e.applyMask(o, t), r < a && (a = r, i = o);
		}
		return i;
	};
}), wF = t((e) => {
	var t = vF(), n = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		1,
		2,
		2,
		4,
		1,
		2,
		4,
		4,
		2,
		4,
		4,
		4,
		2,
		4,
		6,
		5,
		2,
		4,
		6,
		6,
		2,
		5,
		8,
		8,
		4,
		5,
		8,
		8,
		4,
		5,
		8,
		11,
		4,
		8,
		10,
		11,
		4,
		9,
		12,
		16,
		4,
		9,
		16,
		16,
		6,
		10,
		12,
		18,
		6,
		10,
		17,
		16,
		6,
		11,
		16,
		19,
		6,
		13,
		18,
		21,
		7,
		14,
		21,
		25,
		8,
		16,
		20,
		25,
		8,
		17,
		23,
		25,
		9,
		17,
		23,
		34,
		9,
		18,
		25,
		30,
		10,
		20,
		27,
		32,
		12,
		21,
		29,
		35,
		12,
		23,
		34,
		37,
		12,
		25,
		34,
		40,
		13,
		26,
		35,
		42,
		14,
		28,
		38,
		45,
		15,
		29,
		40,
		48,
		16,
		31,
		43,
		51,
		17,
		33,
		45,
		54,
		18,
		35,
		48,
		57,
		19,
		37,
		51,
		60,
		19,
		38,
		53,
		63,
		20,
		40,
		56,
		66,
		21,
		43,
		59,
		70,
		22,
		45,
		62,
		74,
		24,
		47,
		65,
		77,
		25,
		49,
		68,
		81
	], r = [
		7,
		10,
		13,
		17,
		10,
		16,
		22,
		28,
		15,
		26,
		36,
		44,
		20,
		36,
		52,
		64,
		26,
		48,
		72,
		88,
		36,
		64,
		96,
		112,
		40,
		72,
		108,
		130,
		48,
		88,
		132,
		156,
		60,
		110,
		160,
		192,
		72,
		130,
		192,
		224,
		80,
		150,
		224,
		264,
		96,
		176,
		260,
		308,
		104,
		198,
		288,
		352,
		120,
		216,
		320,
		384,
		132,
		240,
		360,
		432,
		144,
		280,
		408,
		480,
		168,
		308,
		448,
		532,
		180,
		338,
		504,
		588,
		196,
		364,
		546,
		650,
		224,
		416,
		600,
		700,
		224,
		442,
		644,
		750,
		252,
		476,
		690,
		816,
		270,
		504,
		750,
		900,
		300,
		560,
		810,
		960,
		312,
		588,
		870,
		1050,
		336,
		644,
		952,
		1110,
		360,
		700,
		1020,
		1200,
		390,
		728,
		1050,
		1260,
		420,
		784,
		1140,
		1350,
		450,
		812,
		1200,
		1440,
		480,
		868,
		1290,
		1530,
		510,
		924,
		1350,
		1620,
		540,
		980,
		1440,
		1710,
		570,
		1036,
		1530,
		1800,
		570,
		1064,
		1590,
		1890,
		600,
		1120,
		1680,
		1980,
		630,
		1204,
		1770,
		2100,
		660,
		1260,
		1860,
		2220,
		720,
		1316,
		1950,
		2310,
		750,
		1372,
		2040,
		2430
	];
	e.getBlocksCount = function(e, r) {
		switch (r) {
			case t.L: return n[(e - 1) * 4 + 0];
			case t.M: return n[(e - 1) * 4 + 1];
			case t.Q: return n[(e - 1) * 4 + 2];
			case t.H: return n[(e - 1) * 4 + 3];
		}
	}, e.getTotalCodewordsCount = function(e, n) {
		switch (n) {
			case t.L: return r[(e - 1) * 4 + 0];
			case t.M: return r[(e - 1) * 4 + 1];
			case t.Q: return r[(e - 1) * 4 + 2];
			case t.H: return r[(e - 1) * 4 + 3];
		}
	};
}), TF = t((e) => {
	var t = /* @__PURE__ */ new Uint8Array(512), n = /* @__PURE__ */ new Uint8Array(256);
	{
		let e = 1;
		for (let r = 0; r < 255; r++) t[r] = e, n[e] = r, (e <<= 1) & 256 && (e ^= 285);
		for (let e = 255; e < 512; e++) t[e] = t[e - 255];
	}
	e.log = function(e) {
		if (e < 1) throw Error("log(" + e + ")");
		return n[e];
	}, e.exp = function(e) {
		return t[e];
	}, e.mul = function(e, r) {
		return e === 0 || r === 0 ? 0 : t[n[e] + n[r]];
	};
}), EF = t((e) => {
	var t = TF();
	e.mul = function(e, n) {
		let r = new Uint8Array(e.length + n.length - 1);
		for (let i = 0; i < e.length; i++) for (let a = 0; a < n.length; a++) r[i + a] ^= t.mul(e[i], n[a]);
		return r;
	}, e.mod = function(e, n) {
		let r = new Uint8Array(e);
		for (; r.length - n.length >= 0;) {
			let e = r[0];
			for (let i = 0; i < n.length; i++) r[i] ^= t.mul(n[i], e);
			let i = 0;
			for (; i < r.length && r[i] === 0;) i++;
			r = r.slice(i);
		}
		return r;
	}, e.generateECPolynomial = function(n) {
		let r = new Uint8Array([1]);
		for (let i = 0; i < n; i++) r = e.mul(r, new Uint8Array([1, t.exp(i)]));
		return r;
	};
}), eI = t((e, t) => {
	var n = EF();
	function r(e) {
		this.genPoly = void 0, this.degree = e, this.degree && this.initialize(this.degree);
	}
	r.prototype.initialize = function(e) {
		this.degree = e, this.genPoly = n.generateECPolynomial(this.degree);
	}, r.prototype.encode = function(e) {
		if (!this.genPoly) throw Error("Encoder not initialized");
		let t = new Uint8Array(e.length + this.degree);
		t.set(e);
		let r = n.mod(t, this.genPoly), i = this.degree - r.length;
		if (i > 0) {
			let e = new Uint8Array(this.degree);
			return e.set(r, i), e;
		}
		return r;
	}, t.exports = r;
}), tI = t((e) => {
	e.isValid = function(e) {
		return !isNaN(e) && e >= 1 && e <= 40;
	};
}), nI = t((e) => {
	var t = "[0-9]+", n = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
	n = n.replace(/u/g, "\\u");
	var r = "(?:(?![A-Z0-9 $%*+\\-./:]|" + n + ")(?:.|[\r\n]))+";
	e.KANJI = new RegExp(n, "g"), e.BYTE_KANJI = /* @__PURE__ */ RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), e.BYTE = new RegExp(r, "g"), e.NUMERIC = RegExp(t, "g"), e.ALPHANUMERIC = /* @__PURE__ */ RegExp("[A-Z $%*+\\-./:]+", "g");
	var i = RegExp("^" + n + "$"), a = RegExp("^" + t + "$"), o = /* @__PURE__ */ RegExp("^[A-Z0-9 $%*+\\-./:]+$");
	e.testKanji = function(e) {
		return i.test(e);
	}, e.testNumeric = function(e) {
		return a.test(e);
	}, e.testAlphanumeric = function(e) {
		return o.test(e);
	};
}), rI = t((e) => {
	var t = tI(), n = nI();
	function r(t) {
		if (typeof t != "string") throw Error("Param is not a string");
		switch (t.toLowerCase()) {
			case "numeric": return e.NUMERIC;
			case "alphanumeric": return e.ALPHANUMERIC;
			case "kanji": return e.KANJI;
			case "byte": return e.BYTE;
			default: throw Error("Unknown mode: " + t);
		}
	}
	e.NUMERIC = {
		id: "Numeric",
		bit: 1,
		ccBits: [
			10,
			12,
			14
		]
	}, e.ALPHANUMERIC = {
		id: "Alphanumeric",
		bit: 2,
		ccBits: [
			9,
			11,
			13
		]
	}, e.BYTE = {
		id: "Byte",
		bit: 4,
		ccBits: [
			8,
			16,
			16
		]
	}, e.KANJI = {
		id: "Kanji",
		bit: 8,
		ccBits: [
			8,
			10,
			12
		]
	}, e.MIXED = { bit: -1 }, e.getCharCountIndicator = function(e, n) {
		if (!e.ccBits) throw Error("Invalid mode: " + e);
		if (!t.isValid(n)) throw Error("Invalid version: " + n);
		return n >= 1 && n < 10 ? e.ccBits[0] : n < 27 ? e.ccBits[1] : e.ccBits[2];
	}, e.getBestModeForData = function(t) {
		return n.testNumeric(t) ? e.NUMERIC : n.testAlphanumeric(t) ? e.ALPHANUMERIC : n.testKanji(t) ? e.KANJI : e.BYTE;
	}, e.toString = function(e) {
		if (e && e.id) return e.id;
		throw Error("Invalid mode");
	}, e.isValid = function(e) {
		return e && e.bit && e.ccBits;
	}, e.from = function(t, n) {
		if (e.isValid(t)) return t;
		try {
			return r(t);
		} catch {
			return n;
		}
	};
}), iI = t((e) => {
	var t = _F(), n = wF(), r = vF(), i = rI(), a = tI(), o = 7973, s = t.getBCHDigit(o);
	function c(e, t) {
		return i.getCharCountIndicator(e, t) + 4;
	}
	function l(e, t) {
		let n = 0;
		return e.forEach(function(e) {
			let r = c(e.mode, t);
			n += r + e.getBitsLength();
		}), n;
	}
	e.from = function(e, t) {
		return a.isValid(e) ? parseInt(e, 10) : t;
	}, e.getCapacity = function(e, r, o) {
		if (!a.isValid(e)) throw Error("Invalid QR Code version");
		typeof o > "u" && (o = i.BYTE);
		let s = (t.getSymbolTotalCodewords(e) - n.getTotalCodewordsCount(e, r)) * 8;
		if (o === i.MIXED) return s;
		let l = s - c(o, e);
		switch (o) {
			case i.NUMERIC: return Math.floor(l / 10 * 3);
			case i.ALPHANUMERIC: return Math.floor(l / 11 * 2);
			case i.KANJI: return Math.floor(l / 13);
			case i.BYTE:
			default: return Math.floor(l / 8);
		}
	}, e.getBestVersionForData = function(t, n) {
		let a, o = r.from(n, r.M);
		if (Array.isArray(t)) {
			if (t.length > 1) return function(t, n) {
				for (let r = 1; r <= 40; r++) if (l(t, r) <= e.getCapacity(r, n, i.MIXED)) return r;
			}(t, o);
			if (t.length === 0) return 1;
			a = t[0];
		} else a = t;
		return function(t, n, r) {
			for (let i = 1; i <= 40; i++) if (n <= e.getCapacity(i, r, t)) return i;
		}(a.mode, a.getLength(), o);
	}, e.getEncodedBits = function(e) {
		if (!a.isValid(e) || e < 7) throw Error("Invalid QR Code version");
		let n = e << 12;
		for (; t.getBCHDigit(n) - s >= 0;) n ^= o << t.getBCHDigit(n) - s;
		return e << 12 | n;
	};
}), aI = t((e) => {
	var t = _F(), n = 1335, r = 21522, i = t.getBCHDigit(n);
	e.getEncodedBits = function(e, a) {
		let o = e.bit << 3 | a, s = o << 10;
		for (; t.getBCHDigit(s) - i >= 0;) s ^= n << t.getBCHDigit(s) - i;
		return (o << 10 | s) ^ r;
	};
}), oI = t((e, t) => {
	var n = rI();
	function r(e) {
		this.mode = n.NUMERIC, this.data = e.toString();
	}
	r.getBitsLength = function(e) {
		return 10 * Math.floor(e / 3) + (e % 3 ? e % 3 * 3 + 1 : 0);
	}, r.prototype.getLength = function() {
		return this.data.length;
	}, r.prototype.getBitsLength = function() {
		return r.getBitsLength(this.data.length);
	}, r.prototype.write = function(e) {
		let t, n, r;
		for (t = 0; t + 3 <= this.data.length; t += 3) n = this.data.substr(t, 3), r = parseInt(n, 10), e.put(r, 10);
		let i = this.data.length - t;
		i > 0 && (n = this.data.substr(t), r = parseInt(n, 10), e.put(r, i * 3 + 1));
	}, t.exports = r;
}), sI = t((e, t) => {
	var n = rI(), r = /* @__PURE__ */ "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".split("");
	function i(e) {
		this.mode = n.ALPHANUMERIC, this.data = e;
	}
	i.getBitsLength = function(e) {
		return 11 * Math.floor(e / 2) + e % 2 * 6;
	}, i.prototype.getLength = function() {
		return this.data.length;
	}, i.prototype.getBitsLength = function() {
		return i.getBitsLength(this.data.length);
	}, i.prototype.write = function(e) {
		let t = 0;
		for (; t + 2 <= this.data.length; t += 2) {
			let n = r.indexOf(this.data[t]) * 45;
			n += r.indexOf(this.data[t + 1]), e.put(n, 11);
		}
		this.data.length % 2 && e.put(r.indexOf(this.data[t]), 6);
	}, t.exports = i;
}), cI = t((e, t) => {
	var n = rI();
	function r(e) {
		this.mode = n.BYTE, this.data = typeof e == "string" ? new TextEncoder().encode(e) : new Uint8Array(e);
	}
	r.getBitsLength = function(e) {
		return e * 8;
	}, r.prototype.getLength = function() {
		return this.data.length;
	}, r.prototype.getBitsLength = function() {
		return r.getBitsLength(this.data.length);
	}, r.prototype.write = function(e) {
		for (let t = 0, n = this.data.length; t < n; t++) e.put(this.data[t], 8);
	}, t.exports = r;
}), lI = t((e, t) => {
	var n = rI(), r = _F();
	function i(e) {
		this.mode = n.KANJI, this.data = e;
	}
	i.getBitsLength = function(e) {
		return e * 13;
	}, i.prototype.getLength = function() {
		return this.data.length;
	}, i.prototype.getBitsLength = function() {
		return i.getBitsLength(this.data.length);
	}, i.prototype.write = function(e) {
		let t = 0;
		for (; t < this.data.length; t++) {
			let n = r.toSJIS(this.data[t]);
			if (n >= 33088 && n <= 40956) n -= 33088;
			else if (n >= 57408 && n <= 60351) n -= 49472;
			else throw Error("Invalid SJIS character: " + this.data[t] + "\nMake sure your charset is UTF-8");
			n = (n >>> 8 & 255) * 192 + (n & 255), e.put(n, 13);
		}
	}, t.exports = i;
}), uI = t((e, t) => {
	var n = {
		single_source_shortest_paths: function(e, t, r) {
			var i = {}, a = {};
			a[t] = 0;
			var o = n.PriorityQueue.make();
			o.push(t, 0);
			for (var s, c, l, u, d, f, p, m; !o.empty();) for (l in s = o.pop(), c = s.value, u = s.cost, d = e[c] || {}) d.hasOwnProperty(l) && (f = d[l], p = u + f, m = a[l], (typeof a[l] > "u" || m > p) && (a[l] = p, o.push(l, p), i[l] = c));
			if (typeof r < "u" && typeof a[r] > "u") {
				var h = [
					"Could not find a path from ",
					t,
					" to ",
					r,
					"."
				].join("");
				throw Error(h);
			}
			return i;
		},
		extract_shortest_path_from_predecessor_list: function(e, t) {
			for (var n = [], r = t; r;) n.push(r), e[r], r = e[r];
			return n.reverse(), n;
		},
		find_path: function(e, t, r) {
			var i = n.single_source_shortest_paths(e, t, r);
			return n.extract_shortest_path_from_predecessor_list(i, r);
		},
		PriorityQueue: {
			make: function(e) {
				var t = n.PriorityQueue, r = {}, i;
				for (i in e ||= {}, t) t.hasOwnProperty(i) && (r[i] = t[i]);
				return r.queue = [], r.sorter = e.sorter || t.default_sorter, r;
			},
			default_sorter: function(e, t) {
				return e.cost - t.cost;
			},
			push: function(e, t) {
				var n = {
					value: e,
					cost: t
				};
				this.queue.push(n), this.queue.sort(this.sorter);
			},
			pop: function() {
				return this.queue.shift();
			},
			empty: function() {
				return this.queue.length === 0;
			}
		}
	};
	typeof t < "u" && (t.exports = n);
}), dI = t((e) => {
	var t = rI(), n = oI(), r = sI(), i = cI(), a = lI(), o = nI(), s = _F(), c = uI();
	function l(e) {
		return unescape(encodeURIComponent(e)).length;
	}
	function u(e, t, n) {
		let r = [], i;
		for (; (i = e.exec(n)) !== null;) r.push({
			data: i[0],
			index: i.index,
			mode: t,
			length: i[0].length
		});
		return r;
	}
	function d(e) {
		let n = u(o.NUMERIC, t.NUMERIC, e), r = u(o.ALPHANUMERIC, t.ALPHANUMERIC, e), i, a;
		return s.isKanjiModeEnabled() ? (i = u(o.BYTE, t.BYTE, e), a = u(o.KANJI, t.KANJI, e)) : (i = u(o.BYTE_KANJI, t.BYTE, e), a = []), n.concat(r, i, a).sort(function(e, t) {
			return e.index - t.index;
		}).map(function(e) {
			return {
				data: e.data,
				mode: e.mode,
				length: e.length
			};
		});
	}
	function f(e, o) {
		switch (o) {
			case t.NUMERIC: return n.getBitsLength(e);
			case t.ALPHANUMERIC: return r.getBitsLength(e);
			case t.KANJI: return a.getBitsLength(e);
			case t.BYTE: return i.getBitsLength(e);
		}
	}
	function p(e, o) {
		let c, l = t.getBestModeForData(e);
		if ((c = t.from(o, l)) !== t.BYTE && c.bit < l.bit) throw Error("\"" + e + "\" cannot be encoded with mode " + t.toString(c) + ".\n Suggested mode is: " + t.toString(l));
		switch (c === t.KANJI && !s.isKanjiModeEnabled() && (c = t.BYTE), c) {
			case t.NUMERIC: return new n(e);
			case t.ALPHANUMERIC: return new r(e);
			case t.KANJI: return new a(e);
			case t.BYTE: return new i(e);
		}
	}
	e.fromArray = function(e) {
		return e.reduce(function(e, t) {
			return typeof t == "string" ? e.push(p(t, null)) : t.data && e.push(p(t.data, t.mode)), e;
		}, []);
	}, e.fromString = function(n, r) {
		let i = function(e, n) {
			let r = {}, i = { start: {} }, a = ["start"];
			for (let o = 0; o < e.length; o++) {
				let s = e[o], c = [];
				for (let e = 0; e < s.length; e++) {
					let l = s[e], u = "" + o + e;
					c.push(u), r[u] = {
						node: l,
						lastCount: 0
					}, i[u] = {};
					for (let e = 0; e < a.length; e++) {
						let o = a[e];
						r[o] && r[o].node.mode === l.mode ? (i[o][u] = f(r[o].lastCount + l.length, l.mode) - f(r[o].lastCount, l.mode), r[o].lastCount += l.length) : (r[o] && (r[o].lastCount = l.length), i[o][u] = f(l.length, l.mode) + 4 + t.getCharCountIndicator(l.mode, n));
					}
				}
				a = c;
			}
			for (let e = 0; e < a.length; e++) i[a[e]].end = 0;
			return {
				map: i,
				table: r
			};
		}(function(e) {
			let n = [];
			for (let r = 0; r < e.length; r++) {
				let i = e[r];
				switch (i.mode) {
					case t.NUMERIC:
						n.push([
							i,
							{
								data: i.data,
								mode: t.ALPHANUMERIC,
								length: i.length
							},
							{
								data: i.data,
								mode: t.BYTE,
								length: i.length
							}
						]);
						break;
					case t.ALPHANUMERIC:
						n.push([i, {
							data: i.data,
							mode: t.BYTE,
							length: i.length
						}]);
						break;
					case t.KANJI:
						n.push([i, {
							data: i.data,
							mode: t.BYTE,
							length: l(i.data)
						}]);
						break;
					case t.BYTE: n.push([{
						data: i.data,
						mode: t.BYTE,
						length: l(i.data)
					}]);
				}
			}
			return n;
		}(d(n, s.isKanjiModeEnabled())), r), a = c.find_path(i.map, "start", "end"), o = [];
		for (let e = 1; e < a.length - 1; e++) o.push(i.table[a[e]].node);
		return e.fromArray(o.reduce(function(e, t) {
			let n = e.length - 1 >= 0 ? e[e.length - 1] : null;
			return n && n.mode === t.mode ? e[e.length - 1].data += t.data : e.push(t), e;
		}, []));
	}, e.rawSplit = function(t) {
		return e.fromArray(d(t, s.isKanjiModeEnabled()));
	};
}), fI = t((e) => {
	var t = _F(), n = vF(), r = yF(), i = bF(), a = xF(), o = SF(), s = CF(), c = wF(), l = eI(), u = iI(), d = aI(), f = rI(), p = dI();
	function m(e, t, n) {
		let r = e.size, i = d.getEncodedBits(t, n), a, o;
		for (a = 0; a < 15; a++) o = (i >> a & 1) == 1, a < 6 ? e.set(a, 8, o, !0) : a < 8 ? e.set(a + 1, 8, o, !0) : e.set(r - 15 + a, 8, o, !0), a < 8 ? e.set(8, r - a - 1, o, !0) : a < 9 ? e.set(8, 15 - a - 1 + 1, o, !0) : e.set(8, 15 - a - 1, o, !0);
		e.set(r - 8, 8, 1, !0);
	}
	e.create = function(e, d) {
		if (typeof e > "u" || e === "") throw Error("No input text");
		let h = n.M, g, _;
		return typeof d < "u" && (h = n.from(d.errorCorrectionLevel, n.M), g = u.from(d.version), _ = s.from(d.maskPattern), d.toSJISFunc && t.setToSJISFunction(d.toSJISFunc)), function(e, n, d, h) {
			let g;
			if (Array.isArray(e)) g = p.fromArray(e);
			else if (typeof e == "string") {
				let t = n;
				if (!t) {
					let n = p.rawSplit(e);
					t = u.getBestVersionForData(n, d);
				}
				g = p.fromString(e, t || 40);
			} else throw Error("Invalid data");
			let _ = u.getBestVersionForData(g, d);
			if (!_) throw Error("The amount of data is too big to be stored in a QR Code");
			if (!n) n = _;
			else if (n < _) throw Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + _ + ".\n");
			let v = function(e, n, i) {
				let a = new r();
				i.forEach(function(t) {
					a.put(t.mode.bit, 4), a.put(t.getLength(), f.getCharCountIndicator(t.mode, e)), t.write(a);
				});
				let o = (t.getSymbolTotalCodewords(e) - c.getTotalCodewordsCount(e, n)) * 8;
				for (a.getLengthInBits() + 4 <= o && a.put(0, 4); a.getLengthInBits() % 8 != 0;) a.putBit(0);
				let s = (o - a.getLengthInBits()) / 8;
				for (let e = 0; e < s; e++) a.put(e % 2 ? 17 : 236, 8);
				return function(e, n, r) {
					let i = t.getSymbolTotalCodewords(n), a = i - c.getTotalCodewordsCount(n, r), o = c.getBlocksCount(n, r), s = o - i % o, u = Math.floor(i / o), d = Math.floor(a / o), f = d + 1, p = u - d, m = new l(p), h = 0, g = Array(o), _ = Array(o), v = 0, y = new Uint8Array(e.buffer);
					for (let e = 0; e < o; e++) {
						let t = e < s ? d : f;
						g[e] = y.slice(h, h + t), _[e] = m.encode(g[e]), h += t, v = Math.max(v, t);
					}
					let b = new Uint8Array(i), x = 0, S, C;
					for (S = 0; S < v; S++) for (C = 0; C < o; C++) S < g[C].length && (b[x++] = g[C][S]);
					for (S = 0; S < p; S++) for (C = 0; C < o; C++) b[x++] = _[C][S];
					return b;
				}(a, e, n);
			}(n, d, g), y = new i(t.getSymbolSize(n));
			return function(e, t) {
				let n = e.size, r = o.getPositions(t);
				for (let t = 0; t < r.length; t++) {
					let i = r[t][0], a = r[t][1];
					for (let t = -1; t <= 7; t++) if (!(i + t <= -1 || n <= i + t)) for (let r = -1; r <= 7; r++) a + r <= -1 || n <= a + r || (t >= 0 && t <= 6 && (r === 0 || r === 6) || r >= 0 && r <= 6 && (t === 0 || t === 6) || t >= 2 && t <= 4 && r >= 2 && r <= 4 ? e.set(i + t, a + r, !0, !0) : e.set(i + t, a + r, !1, !0));
				}
			}(y, n), function(e) {
				let t = e.size;
				for (let n = 8; n < t - 8; n++) {
					let t = n % 2 == 0;
					e.set(n, 6, t, !0), e.set(6, n, t, !0);
				}
			}(y), function(e, t) {
				let n = a.getPositions(t);
				for (let t = 0; t < n.length; t++) {
					let r = n[t][0], i = n[t][1];
					for (let t = -2; t <= 2; t++) for (let n = -2; n <= 2; n++) t === -2 || t === 2 || n === -2 || n === 2 || t === 0 && n === 0 ? e.set(r + t, i + n, !0, !0) : e.set(r + t, i + n, !1, !0);
				}
			}(y, n), m(y, d, 0), n >= 7 && function(e, t) {
				let n = e.size, r = u.getEncodedBits(t), i, a, o;
				for (let t = 0; t < 18; t++) i = Math.floor(t / 3), a = t % 3 + n - 8 - 3, o = (r >> t & 1) == 1, e.set(i, a, o, !0), e.set(a, i, o, !0);
			}(y, n), function(e, t) {
				let n = e.size, r = -1, i = n - 1, a = 7, o = 0;
				for (let s = n - 1; s > 0; s -= 2) for (s === 6 && s--;;) {
					for (let n = 0; n < 2; n++) if (!e.isReserved(i, s - n)) {
						let r = !1;
						o < t.length && (r = (t[o] >>> a & 1) == 1), e.set(i, s - n, r), --a === -1 && (o++, a = 7);
					}
					if ((i += r) < 0 || n <= i) {
						i -= r, r = -r;
						break;
					}
				}
			}(y, v), isNaN(h) && (h = s.getBestMask(y, m.bind(null, y, d))), s.applyMask(h, y), m(y, d, h), {
				modules: y,
				version: n,
				errorCorrectionLevel: d,
				maskPattern: h,
				segments: g
			};
		}(e, g, h, _);
	};
}), pI = t((e) => {
	function t(e) {
		if (typeof e == "number" && (e = e.toString()), typeof e != "string") throw Error("Color should be defined as hex string");
		let t = e.slice().replace("#", "").split("");
		if (t.length < 3 || t.length === 5 || t.length > 8) throw Error("Invalid hex color: " + e);
		(t.length === 3 || t.length === 4) && (t = Array.prototype.concat.apply([], t.map(function(e) {
			return [e, e];
		}))), t.length === 6 && t.push("F", "F");
		let n = parseInt(t.join(""), 16);
		return {
			r: n >> 24 & 255,
			g: n >> 16 & 255,
			b: n >> 8 & 255,
			a: n & 255,
			hex: "#" + t.slice(0, 6).join("")
		};
	}
	e.getOptions = function(e) {
		(e ||= {}).color || (e.color = {});
		let n = typeof e.margin > "u" || e.margin === null || e.margin < 0 ? 4 : e.margin, r = e.width && e.width >= 21 ? e.width : void 0, i = e.scale || 4;
		return {
			width: r,
			scale: r ? 4 : i,
			margin: n,
			color: {
				dark: t(e.color.dark || "#000000ff"),
				light: t(e.color.light || "#ffffffff")
			},
			type: e.type,
			rendererOpts: e.rendererOpts || {}
		};
	}, e.getScale = function(e, t) {
		return t.width && t.width >= e + t.margin * 2 ? t.width / (e + t.margin * 2) : t.scale;
	}, e.getImageWidth = function(t, n) {
		let r = e.getScale(t, n);
		return Math.floor((t + n.margin * 2) * r);
	}, e.qrToImageData = function(t, n, r) {
		let i = n.modules.size, a = n.modules.data, o = e.getScale(i, r), s = Math.floor((i + r.margin * 2) * o), c = r.margin * o, l = [r.color.light, r.color.dark];
		for (let e = 0; e < s; e++) for (let n = 0; n < s; n++) {
			let u = (e * s + n) * 4, d = r.color.light;
			if (e >= c && n >= c && e < s - c && n < s - c) {
				let t = Math.floor((e - c) / o), r = Math.floor((n - c) / o);
				d = l[+!!a[t * i + r]];
			}
			t[u++] = d.r, t[u++] = d.g, t[u++] = d.b, t[u] = d.a;
		}
	};
}), mI = t((e) => {
	var t = pI();
	e.render = function(e, n, r) {
		let i = r, a = n;
		typeof i < "u" || n && n.getContext || (i = n, n = void 0), n || (a = function() {
			try {
				return document.createElement("canvas");
			} catch {
				throw Error("You need to specify a canvas element");
			}
		}()), i = t.getOptions(i);
		let o = t.getImageWidth(e.modules.size, i), s = a.getContext("2d"), c = s.createImageData(o, o);
		return t.qrToImageData(c.data, e, i), function(e, t, n) {
			e.clearRect(0, 0, t.width, t.height), t.style ||= {}, t.height = n, t.width = n, t.style.height = n + "px", t.style.width = n + "px";
		}(s, a, o), s.putImageData(c, 0, 0), a;
	}, e.renderToDataURL = function(t, n, r) {
		let i = r;
		typeof i < "u" || n && n.getContext || (i = n, n = void 0), i ||= {};
		let a = e.render(t, n, i), o = i.type || "image/png", s = i.rendererOpts || {};
		return a.toDataURL(o, s.quality);
	};
}), hI = t((e) => {
	var t = pI();
	function n(e, t) {
		let n = e.a / 255, r = t + "=\"" + e.hex + "\"";
		return n < 1 ? r + " " + t + "-opacity=\"" + n.toFixed(2).slice(1) + "\"" : r;
	}
	function r(e, t, n) {
		let r = e + t;
		return typeof n < "u" && (r += " " + n), r;
	}
	e.render = function(e, i, a) {
		let o = t.getOptions(i), s = e.modules.size, c = e.modules.data, l = s + o.margin * 2, u = o.color.light.a ? "<path " + n(o.color.light, "fill") + " d=\"M0 0h" + l + "v" + l + "H0z\"/>" : "", d = "<path " + n(o.color.dark, "stroke") + " d=\"" + function(e, t, n) {
			let i = "", a = 0, o = !1, s = 0;
			for (let c = 0; c < e.length; c++) {
				let l = Math.floor(c % t), u = Math.floor(c / t);
				!l && !o && (o = !0), e[c] ? (s++, c > 0 && l > 0 && e[c - 1] || (i += o ? r("M", l + n, .5 + u + n) : r("m", a, 0), a = 0, o = !1), l + 1 < t && e[c + 1] || (i += r("h", s), s = 0)) : a++;
			}
			return i;
		}(c, s, o.margin) + "\"/>", f = "viewBox=\"0 0 " + l + " " + l + "\"", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" " + (o.width ? "width=\"" + o.width + "\" height=\"" + o.width + "\" " : "") + f + " shape-rendering=\"crispEdges\">" + u + d + "</svg>\n";
		return typeof a == "function" && a(null, p), p;
	};
}), gI = t((e) => {
	var t = gF(), n = fI(), r = mI(), i = hI();
	function a(e, r, i, a, o) {
		let s = [].slice.call(arguments, 1), c = s.length, l = typeof s[c - 1] == "function";
		if (!l && !t()) throw Error("Callback required as last argument");
		if (l) {
			if (c < 2) throw Error("Too few arguments provided");
			c === 2 ? (o = i, i = r, r = a = void 0) : c === 3 && (r.getContext && typeof o > "u" ? (o = a, a = void 0) : (o = a, a = i, i = r, r = void 0));
		} else {
			if (c < 1) throw Error("Too few arguments provided");
			return c === 1 ? (i = r, r = a = void 0) : c === 2 && !r.getContext && (a = i, i = r, r = void 0), new Promise(function(t, o) {
				try {
					t(e(n.create(i, a), r, a));
				} catch (e) {
					o(e);
				}
			});
		}
		try {
			let t = n.create(i, a);
			o(null, e(t, r, a));
		} catch (e) {
			o(e);
		}
	}
	e.create = n.create, e.toCanvas = a.bind(null, r.render), e.toDataURL = a.bind(null, r.renderToDataURL), e.toString = a.bind(null, function(e, t, n) {
		return i.render(e, n);
	});
}), _I = {};
n(_I, { mountDialog: () => xI });
function vI(e, t) {
	xw(t, !0);
	let n = rk(t, "held", 3, !1), r = V(""), i = V(""), a = V(""), o = V(""), s = V(!1), c = V(!1), l = V(null), u = V(null), d = V(!1), f = {
		"invalid-ncryptsec": "invalid_ncryptsec",
		"cost-too-high": "ncryptsec_too_costly"
	}, p = !1;
	ak(() => {
		p = !0;
	});
	let m = !1;
	hE(() => {
		n() && (m = !0);
	});
	let h = B(() => t.newKey === void 0 && T2(q(r)));
	hE(() => {
		q(h) || H(i, ""), H(c, !1);
	});
	let g = B(() => [
		...t.passkeySupported ? [{
			mode: "passkey",
			label: t.messages.storagePasskey,
			hint: t.messages.storagePasskeyHint
		}] : [],
		q(h) ? {
			mode: "encrypted",
			label: t.messages.storageNcryptsec,
			hint: ""
		} : {
			mode: "encrypted",
			label: t.messages.storageEncrypted,
			hint: t.messages.storageEncryptedHint
		},
		{
			mode: "none",
			label: t.messages.storageNone,
			hint: t.messages.storageNoneHint
		},
		...t.allowPlainStorage && !q(h) ? [{
			mode: "plain",
			label: t.messages.storagePlain,
			hint: t.messages.storagePlainHint
		}] : []
	]), _ = B(() => q(g).some(({ mode: e }) => e === q(l)) ? q(l) : t.passkeySupported && !q(h) ? "passkey" : "encrypted"), v = B(() => q(_) === "encrypted" && !q(h)), y = B(() => [
		"nsec_required",
		"invalid_nsec",
		"invalid_ncryptsec",
		"ncryptsec_too_costly"
	].includes(q(u) ?? "")), b = (e) => dP(e, q(r), lP), x = (e) => dP(e, q(i), uP);
	function S() {
		H(l, q(l) ?? q(_), !0);
	}
	function C(e) {
		S(), dP(e, q(a), uP);
	}
	function w(e) {
		S(), dP(e, q(o), uP);
	}
	let T = () => {
		H(c, !q(c));
	};
	var E = dL(), ee = U(E), D = (e) => {
		var n = rL();
		fP(U(n), {
			get label() {
				return t.messages.showSecret;
			},
			get shown() {
				return q(s);
			},
			onToggle: () => {
				H(s, !q(s));
			},
			children: (e, t) => {
				var n = nL();
				bO(n), gO(n, () => aP), K(() => {
					$(n, "type", q(s) ? "text" : "password"), $(n, "aria-invalid", q(y)), $(n, "aria-describedby", q(u) ? "error" : void 0), n.readOnly = q(d);
				}), CD("input", n, b, !0), J("change", n, b), wO(n, () => q(r), (e) => H(r, e)), X(e, n);
			},
			$$slots: { default: !0 }
		}), z(n), X(e, n);
	};
	Q(ee, (e) => {
		t.newKey === void 0 && e(D);
	});
	var O = G(ee, 2), k = (e) => {
		var n = aL(), r = U(n), a = W(r, !0);
		fP(G(r, 2), {
			get label() {
				return t.messages.showPassword;
			},
			get shown() {
				return q(c);
			},
			onToggle: T,
			children: (e, t) => {
				var n = iL();
				bO(n), K(() => {
					$(n, "type", q(c) ? "text" : "password"), $(n, "aria-describedby", q(u) ? "error" : void 0), n.readOnly = q(d);
				}), CD("input", n, x, !0), J("change", n, x), wO(n, () => q(i), (e) => H(i, e)), X(e, n);
			},
			$$slots: { default: !0 }
		}), z(n), K(() => Z(a, t.messages.ncryptsecPassword)), X(e, n);
	};
	Q(O, (e) => {
		q(h) && e(k);
	});
	var A = G(O, 2), j = U(A), M = W(j, !0);
	lO(G(j, 2), 17, () => q(g), (e) => e.mode, (e, n) => {
		var r = sL(), i = U(r);
		bO(i), gO(i, () => t.newKey !== void 0 && q(_) === q(n).mode && aP);
		var a = G(i, 2), o = U(a), s = G(o), c = (e) => {
			var t = oL(), r = W(t, !0);
			K(() => Z(r, q(n).hint)), X(e, t);
		};
		Q(s, (e) => {
			q(_) === q(n).mode && q(n).hint && e(c);
		}), z(a), z(r), K(() => {
			xO(i, q(n).mode), SO(i, q(_) === q(n).mode), Z(o, `${q(n).label ?? ""} `);
		}), J("change", i, () => {
			H(l, q(n).mode, !0);
		}), X(e, r);
	}), z(A);
	var N = G(A, 2), P = (e) => {
		var n = uL(), r = iE(n), i = U(r), s = W(i, !0);
		fP(G(i, 2), {
			get label() {
				return t.messages.showPassword;
			},
			get shown() {
				return q(c);
			},
			onToggle: T,
			children: (e, t) => {
				var n = cL();
				bO(n), K(() => {
					$(n, "type", q(c) ? "text" : "password"), n.readOnly = q(d);
				}), CD("focus", n, S), CD("input", n, C, !0), J("change", n, C), wO(n, () => q(a), (e) => H(a, e)), X(e, n);
			},
			$$slots: { default: !0 }
		}), z(r);
		var l = G(r, 2), u = U(l), f = W(u, !0);
		fP(G(u, 2), {
			get label() {
				return t.messages.showPassword;
			},
			get shown() {
				return q(c);
			},
			onToggle: T,
			children: (e, t) => {
				var n = lL();
				bO(n), K(() => {
					$(n, "type", q(c) ? "text" : "password"), n.readOnly = q(d);
				}), CD("focus", n, S), CD("input", n, w, !0), J("change", n, w), wO(n, () => q(o), (e) => H(o, e)), X(e, n);
			},
			$$slots: { default: !0 }
		}), z(l), K((e) => {
			Z(s, e), Z(f, t.messages.passwordConfirm);
		}, [() => bS(t.messages.passwordNew, { min: 8 })]), X(e, n);
	};
	Q(N, (e) => {
		q(v) && e(P);
	});
	var F = G(N, 2), I = W(F, !0), te = G(F, 2), ne = W(te, !0);
	z(E), K((e) => {
		A.disabled = q(d), Z(M, t.messages.storageLabel), Z(I, e), te.disabled = q(d), $(te, "aria-busy", q(d)), Z(ne, q(d) ? t.messages.working : t.messages.submit);
	}, [() => q(u) ? SS(t.messages, q(u)) : ""]), CD("submit", E, async function(e) {
		if (e.preventDefault(), !q(d) && (H(u, function() {
			let e = t.newKey ?? q(r).trim();
			return e ? q(h) ? E2(e) ? q(i) ? null : "password_required" : "invalid_ncryptsec" : q(v) ? q(a).trim() ? C2(q(a)) ? q(a) === q(o) ? null : "password_mismatch" : "password_too_short" : "password_required" : null : "nsec_required";
		}(), !0), !q(u))) {
			H(d, !0), m = !1;
			try {
				if ((q(v) || q(h)) && await sP(), p || n() || m) return;
				let e = q(h) ? await t.core.loginWithNcryptsec(q(r), q(i), q(_)) : await t.core.loginWithNsec(t.newKey ?? q(r), q(_), q(v) ? q(a) : "");
				e.ok ? (H(r, H(i, H(a, H(o, ""), !0), !0), !0), t.onFinish(e)) : e.error !== "cancelled" && H(u, f[e.error] ?? e.error, !0);
			} catch {
				H(u, "unknown");
			} finally {
				H(d, !1);
			}
		}
	}), X(e, E), Sw();
}
async function yI(e) {
	let { default: t } = await Promise.resolve().then(() => u(gI(), 1)), { size: n, data: r } = t.create(e, { errorCorrectionLevel: "M" }).modules, i = "";
	for (let e = 0; e < n; e++) for (let t = 0; t < n; t++) {
		if (!r[e * n + t]) continue;
		let a = t;
		for (; t + 1 < n && r[e * n + t + 1];) t++;
		i += `M${a} ${e}h${t - a + 1}v1H${a}z`;
	}
	return {
		size: n,
		d: i
	};
}
function bI(e, t) {
	xw(t, !0), hO(e, iR);
	let n = V("restoring"), r = V(null), i = V(!1), a = V(!1), o = V(!1), s = V(null), c = V(null), l = V([]), u = V(!1), d = V(null), f = V(null), p = V(null), m = null, h = V(null), g = V(null), _ = B(() => t.multipleAccounts && q(l).some(({ pubkey: e }) => e === t.core.session.value.pubkey)), v = B(() => t.multipleAccounts && !q(_) ? q(l) : []), y = B(() => !q(p) && !q(g) && (q(n) === "methods" ? t.onBackToAccount !== null && q(u) && !q(d) : [
		"nsec",
		"nip46",
		"npub",
		"create",
		"save"
	].includes(q(n)))), b = B(() => q(_) ? t.messages.addAccount : t.messages.title), x = B(() => q(g) ? t.messages.discardKeyTitle : q(p) ? t.messages.replaceKeyTitle : q(d) ? t.messages.logout : {
		restoring: t.messages.title,
		methods: q(b),
		nsec: t.messages.nsecTitle,
		nip46: t.messages.nip46Title,
		npub: t.messages.npubTitle,
		unlock: t.messages.unlockTitle,
		create: t.messages.createAccount,
		save: t.messages.createAccount,
		publish: t.messages.publishTitle
	}[q(n)]);
	function S() {
		t.onFinish({
			ok: !1,
			error: "cancelled"
		});
	}
	function C() {
		q(g) ? H(g, null) : q(h) ? (H(g, "close"), t.core.cancelLogin()) : S();
	}
	function w() {
		H(c, null), H(h, function() {
			let e = mf();
			try {
				return x0.nsecEncode(e);
			} finally {
				e.fill(0);
			}
		}(), !0), H(n, "create");
	}
	function T() {
		let e = q(g) === "close";
		H(g, H(h, null), !0), e ? S() : M();
	}
	function E(e) {
		if (e.ok && t.onCreated(e.pubkey), !e.ok || !t.publish) return t.onFinish(e);
		H(h, null), H(n, "publish");
	}
	function ee() {
		q(n) === "methods" ? t.onBackToAccount?.() : q(n) === "create" ? H(g, "back") : (M(), q(h) && H(n, "create"));
	}
	function D({ pubkey: e, method: n }) {
		H(f, null), n === "nsec" ? H(d, e, !0) : t.onRemove(e);
	}
	async function O() {
		if (H(f, q(d), !0), q(n) === "unlock" && q(r)) {
			let { status: e } = await t.core.switchAccount(q(r).pubkey);
			e !== "locked" && H(n, "methods");
		}
		H(d, null);
	}
	function k(e) {
		H(c, null), H(r, e), H(n, "unlock");
	}
	function A(e) {
		H(p, null), m?.(e), m = null;
	}
	function j() {
		A(!1), M();
	}
	function M() {
		H(c, null), t.core.cancelLogin(), H(n, "methods");
	}
	async function N(e) {
		if (H(c, null), e === "nsec" || e === "nip46" || e === "npub") H(n, e, !0);
		else {
			H(s, e, !0);
			try {
				let n = await (e === "nosskey" ? t.core.loginWithNosskey() : t.core.loginWithNip07());
				n.ok ? t.onFinish(n) : n.error !== "cancelled" && H(c, {
					code: n.error,
					method: e
				}, !0);
			} catch {
				H(c, { code: "unknown" }, !0);
			} finally {
				H(s, null);
			}
		}
	}
	ik(() => {
		let e = !0, s = new AbortController(), c = t.core.accounts.subscribe((e) => {
			H(l, e), q(n) === "unlock" && !q(d) && !e.some(({ pubkey: e }) => e === q(r)?.pubkey) && M();
		}), f = t.core.session.subscribe(({ isAuthenticated: e }) => {
			H(u, e, !0);
		});
		return t.setKeyQuestion((e) => new Promise((t) => {
			H(p, e, !0), m = t;
		})), H(i, t.nip07?.isAvailable() ?? !1, !0), t.nip07 && !q(i) && t.nip07.waitForExtension(void 0, { signal: s.signal }).then((t) => {
			e && H(i, t, !0);
		}), Promise.all([t.ready.catch(() => null), t.passkeySupported]).then(([i, s]) => {
			e && (H(a, s, !0), H(r, i), H(o, !t.multipleAccounts && t.hasSavedKey(), !0), H(n, i ? "unlock" : "methods", !0));
		}), () => {
			e = !1, s.abort(), c(), f(), t.setKeyQuestion(null), m?.(!1);
		};
	}), lN(e, {
		open: !0,
		get locale() {
			return t.locale;
		},
		onCancel: C,
		onBackdropClick: function() {
			q(n) !== "methods" || q(s) || q(p) || q(d) || S();
		},
		children: (e, l) => {
			var u = rR(), m = iE(u), b = U(m), P = (e) => {
				var n = wL();
				ok(U(n), { name: "back" }), z(n), K(() => $(n, "aria-label", t.messages.back)), J("click", n, ee), X(e, n);
			};
			Q(b, (e) => {
				q(y) && e(P);
			});
			var F = G(b, 2), I = W(F, !0), te = G(F, 2), ne = (e) => {
				var n = wL();
				ok(U(n), { name: "close" }), z(n), K(() => $(n, "aria-label", t.messages.close)), J("click", n, C), X(e, n);
			};
			Q(te, (e) => {
				q(g) || e(ne);
			}), z(m);
			var re = G(m, 2), ie = (e) => {
				hP(e, {
					get messages() {
						return t.messages;
					},
					reason: "discard",
					onConfirm: T,
					onBack: () => {
						H(g, null);
					}
				});
			}, L = (e) => {
				hP(e, {
					get messages() {
						return t.messages;
					},
					get pubkey() {
						return q(p);
					},
					reason: "replace",
					onConfirm: () => A(!0),
					onBack: j
				});
			};
			Q(re, (e) => {
				q(g) ? e(ie) : q(p) && e(L, 1);
			});
			var ae = G(re, 2), oe = U(ae), se = (e) => {
				let r = B(() => q(d));
				hP(e, {
					get messages() {
						return t.messages;
					},
					get pubkey() {
						return q(r);
					},
					reason: "logout",
					onConfirm: () => function(e) {
						t.onRemove(e), H(d, null), q(n) === "unlock" && S();
					}(q(r)),
					onBack: O
				});
			}, ce = (e) => {
				var n = TL(), r = W(n, !0);
				K(() => Z(r, t.messages.restoring)), X(e, n);
			}, le = (e) => {
				var n = nR(), r = iE(n), a = (e) => {
					var n = EL(), r = W(n, !0);
					K(() => Z(r, t.messages.savedKeyNotice)), X(e, n);
				};
				Q(r, (e) => {
					q(o) && e(a);
				});
				var l = G(r, 2), u = (e) => {
					var n = eR(), r = iE(n);
					{
						let e = B(() => q(s) !== null);
						oP(r, {
							get core() {
								return t.core;
							},
							get messages() {
								return t.messages;
							},
							get label() {
								return t.messages.savedAccounts;
							},
							get accounts() {
								return q(v);
							},
							get savedKeyMode() {
								return t.savedKeyMode;
							},
							get loadProfile() {
								return t.loadProfile;
							},
							get focused() {
								return q(f);
							},
							get disabled() {
								return q(e);
							},
							onLocked: k,
							onSwitched: (e) => t.onFinish({
								ok: !0,
								pubkey: e
							}),
							onRemove: D
						});
					}
					var i = W(G(r, 2), !0);
					K(() => Z(i, t.messages.addAccount)), X(e, n);
				};
				Q(l, (e) => {
					q(v).length > 0 && e(u);
				});
				var d = G(l, 2);
				(function(e, t) {
					xw(t, !0), hO(e, eL);
					let n = B(() => t.methods.map((e) => {
						switch (e) {
							case "nip07": return {
								method: e,
								icon: "extension",
								title: t.messages.nip07Title,
								note: t.running === "nip07" ? t.messages.nip07Waiting : t.nip07Available ? "" : t.messages.nip07Missing,
								available: t.nip07Available
							};
							case "nosskey": return {
								method: e,
								icon: "passkey",
								title: t.messages.nosskeyTitle,
								note: t.running === "nosskey" ? t.messages.nosskeyWaiting : t.nosskeySupported ? "" : t.messages.errorNosskeyUnavailable,
								available: t.nosskeySupported
							};
							case "nip46": return {
								method: e,
								icon: "remote",
								title: t.messages.nip46Title,
								note: "",
								available: !0
							};
							case "nsec": return {
								method: e,
								icon: "key",
								title: t.messages.nsecMethod,
								note: "",
								available: !0
							};
							case "npub": return {
								method: e,
								icon: "eye",
								title: t.messages.npubTitle,
								note: "",
								available: !0
							};
						}
					}));
					var r = EI();
					lO(r, 21, () => q(n), (e) => e.method, (e, n) => {
						var r = TI(), i = U(r), a = U(i);
						ok(a, { get name() {
							return q(n).icon;
						} });
						var o = G(a, 2), s = U(o), c = G(s), l = (e) => {
							var t = wI(), r = W(t, !0);
							K(() => Z(r, q(n).note)), X(e, t);
						};
						Q(c, (e) => {
							q(n).note && e(l);
						}), z(o), z(i), z(r), K(() => {
							$(i, "data-method", q(n).method), i.disabled = !q(n).available || t.running !== null, $(i, "aria-busy", t.running === q(n).method), Z(s, `${q(n).title ?? ""} `);
						}), J("click", i, () => t.onSelect(q(n).method)), X(e, r);
					}), z(r), X(e, r), Sw();
				})(d, {
					get methods() {
						return t.methods;
					},
					get messages() {
						return t.messages;
					},
					get nip07Available() {
						return q(i);
					},
					get nosskeySupported() {
						return t.nosskeySupported;
					},
					get running() {
						return q(s);
					},
					onSelect: N
				});
				var p = G(d, 2), m = W(p, !0), h = G(p, 2), g = (e) => {
					var n = tR(), r = U(n), i = W(r, !0);
					z(n), K(() => {
						r.disabled = q(s) !== null, Z(i, t.messages.createAccount);
					}), J("click", r, w), X(e, n);
				}, _ = B(() => t.methods.includes("nsec"));
				Q(h, (e) => {
					q(_) && e(g);
				}), _P(G(h, 2), {}), K((e) => Z(m, e), [() => q(c) ? SS(t.messages, q(c).code, q(c).method) : ""]), X(e, n);
			}, ue = (e) => {
				(function(e, t) {
					xw(t, !0), hO(e, CI);
					let n = V(!1);
					var r = SI(), i = iE(r), a = W(i, !0), o = G(i, 2);
					mP(U(o), {
						get messages() {
							return t.messages;
						},
						get value() {
							return t.nsec;
						},
						get showLabel() {
							return t.messages.showNewKey;
						},
						get copyLabel() {
							return t.messages.copyNewKey;
						}
					}), z(o);
					var s = G(o, 2), c = U(s);
					bO(c);
					var l = W(G(c, 2), !0);
					z(s);
					var u = G(s, 2), d = W(u, !0);
					K(() => {
						Z(a, t.messages.newKeyNotice), Z(l, t.messages.newKeyNoted), u.disabled = !q(n), Z(d, t.messages.next);
					}), TO(c, () => q(n), (e) => H(n, e)), J("click", u, function(...e) {
						t.onNext?.apply(this, e);
					}), X(e, r), Sw();
				})(e, {
					get messages() {
						return t.messages;
					},
					get nsec() {
						return q(h);
					},
					onNext: () => {
						H(n, "save");
					}
				});
			}, de = (e) => {
				{
					let n = B(() => q(g) !== null);
					vI(e, {
						get core() {
							return t.core;
						},
						get messages() {
							return t.messages;
						},
						get passkeySupported() {
							return q(a);
						},
						get allowPlainStorage() {
							return t.allowPlainStorage;
						},
						get newKey() {
							return q(h);
						},
						get held() {
							return q(n);
						},
						onFinish: E
					});
				}
			}, fe = (e) => {
				(function(e, t) {
					xw(t, !0), hO(e, pL);
					let n = V(!1), r = V(!1), i = V(null);
					ik(() => {
						let e = setTimeout(() => {
							H(n, !0);
						}, 700);
						return () => clearTimeout(e);
					});
					function a(e) {
						H(i, tw(e.value) || nw(e.value) ? "name_is_key" : null, !0), q(i) && (e.value = "");
					}
					var o = fL(), s = U(o), c = W(s, !0);
					gO(s, () => aP);
					var l = G(s, 2), u = U(l), d = W(u, !0), f = G(u, 2);
					z(l);
					var p = G(l, 2), m = W(p, !0), h = G(p, 2), g = W(h, !0), _ = G(h, 2), v = U(_), y = W(v, !0);
					z(_), z(o), K((e) => {
						Z(c, t.messages.publishNotice), Z(d, t.messages.accountName), f.readOnly = q(r), $(f, "aria-describedby", q(i) ? "error" : void 0), Z(m, e), h.disabled = q(r) || !q(n), $(h, "aria-busy", q(r)), Z(g, q(r) ? t.messages.publishing : t.messages.publishSubmit), v.disabled = q(r), Z(y, t.messages.publishSkip);
					}, [() => q(i) ? SS(t.messages, q(i)) : ""]), CD("submit", o, async function(e) {
						if (e.preventDefault(), q(r) || !q(n)) return;
						let o = e.currentTarget.elements.namedItem("name");
						if (a(o), q(i)) return;
						let s = o.value;
						if (function(e) {
							return vS(e).length > 50;
						}(s) && H(i, "name_too_long"), !q(i)) {
							H(r, !0);
							try {
								await t.publish(s), t.onDone();
							} catch {
								H(i, "publish_failed");
							} finally {
								H(r, !1);
							}
						}
					}), J("input", f, ({ currentTarget: e }) => a(e)), J("click", v, function(...e) {
						t.onDone?.apply(this, e);
					}), X(e, o), Sw();
				})(e, {
					get messages() {
						return t.messages;
					},
					get publish() {
						return t.publish;
					},
					onDone: S
				});
			}, pe = (e) => {
				vI(e, {
					get core() {
						return t.core;
					},
					get messages() {
						return t.messages;
					},
					get passkeySupported() {
						return q(a);
					},
					get allowPlainStorage() {
						return t.allowPlainStorage;
					},
					get onFinish() {
						return t.onFinish;
					}
				});
			}, me = (e) => {
				(function(e, t) {
					xw(t, !0);
					let n = V("code"), r = V(void 0);
					async function i(e) {
						t.core.cancelLogin(), H(n, e, !0), await _D(), q(r)?.focus();
					}
					var a = rO(), o = iE(a), s = (e) => {
						nk(function(e, t) {
							xw(t, !0), hO(e, CL);
							let n = V(null), r = V(null), i = V(null), a = V(!1), o = V(!1), s = !1, c;
							ik(() => (l(), () => {
								s = !0, t.core.cancelNostrConnect();
							}));
							async function l() {
								H(n, H(r, H(i, null)), !0), H(a, H(o, !1), !0);
								let e;
								try {
									let i = await t.core.startNostrConnect([...t.relays]);
									if (s) return;
									"ok" in i ? e = i : (H(n, i.uri, !0), yI(i.uri).then((e) => {
										q(n) === i.uri && H(r, e);
									}, () => {}), e = await i.completion);
								} catch {
									e = {
										ok: !1,
										error: "unknown"
									};
								}
								s || (H(n, H(r, null), !0), e.ok ? t.onFinish(e) : H(i, e.error, !0));
							}
							async function u() {
								q(n) && (H(a, await pP(q(n)), !0), H(o, !q(a)));
							}
							var d = { focus: function() {
								c.focus();
							} }, f = SL(), p = iE(f), m = (e) => {
								var n = gL(), r = iE(n), a = W(r, !0), o = G(r, 2), s = W(o, !0);
								K((e) => {
									Z(a, e), Z(s, t.messages.nostrConnectRetry);
								}, [() => SS(t.messages, q(i), "nip46")]), J("click", o, l), X(e, n);
							}, h = (e) => {
								var i = bL(), a = iE(i), s = W(a, !0), c = G(a, 2), l = U(c), u = (e) => {
									var n = _L(), i = W(n);
									K(() => {
										$(n, "viewBox", `-4 -4 ${q(r).size + 8} ${q(r).size + 8}`), $(n, "aria-label", t.messages.nostrConnectQr), $(i, "d", q(r).d);
									}), X(e, n);
								};
								Q(l, (e) => {
									q(r) && e(u);
								}), z(c);
								var d = G(c, 2), f = (e) => {
									var r = yL(), i = iE(r), a = W(i, !0), s = G(i, 2), c = (e) => {
										var r = vL(), i = U(r), a = W(i, !0), o = G(i, 2);
										bO(o), z(r), K(() => {
											Z(a, t.messages.copyByHand), xO(o, q(n));
										}), CD("focus", o, (e) => e.currentTarget.select()), X(e, r);
									};
									Q(s, (e) => {
										q(o) && e(c);
									}), K(() => {
										$(i, "href", q(n)), Z(a, t.messages.nostrConnectOpen);
									}), X(e, r);
								};
								Q(d, (e) => {
									q(n) && e(f);
								}), K(() => Z(s, q(n) ? t.messages.nostrConnectScan : t.messages.nostrConnectPreparing)), X(e, i);
							};
							Q(p, (e) => {
								q(i) ? e(m) : e(h, -1);
							});
							var g = G(p, 2), _ = U(g), v = (e) => {
								var n = xL(), r = W(n, !0);
								K(() => Z(r, q(a) ? t.messages.copied : t.messages.nostrConnectCopy)), J("click", n, u), X(e, n);
							};
							Q(_, (e) => {
								q(n) && e(v);
							});
							var y = G(_, 2), b = W(y, !0);
							return nk(y, (e) => c = e, () => c), z(g), K(() => Z(b, t.messages.bunkerWay)), J("click", y, function(...e) {
								t.onUseBunker?.apply(this, e);
							}), X(e, f), Sw(d);
						}(e, {
							get core() {
								return t.core;
							},
							get messages() {
								return t.messages;
							},
							get relays() {
								return t.relays;
							},
							onUseBunker: () => i("bunker"),
							get onFinish() {
								return t.onFinish;
							}
						}), (e) => H(r, e, !0), () => q(r));
					}, c = (e) => {
						(function(e, t) {
							xw(t, !0), hO(e, hL);
							let n = V(""), r = V(null), i = V(!1), a = V(!1);
							var o = mL(), s = U(o), c = U(s), l = W(c, !0), u = G(c, 2);
							bO(u), gO(u, () => aP), z(s);
							var d = G(s, 2), f = W(d, !0), p = G(d, 2), m = W(p, !0), h = G(p, 2), g = W(h, !0), _ = G(h, 2), v = U(_), y = W(v, !0);
							z(_), z(o), K((e) => {
								Z(l, t.messages.bunkerLabel), $(u, "aria-invalid", q(r) !== null), $(u, "aria-describedby", q(r) ? "error" : void 0), u.readOnly = q(a), Z(f, q(a) ? t.messages.bunkerWaiting : ""), Z(m, e), h.disabled = q(a), $(h, "aria-busy", q(a)), Z(g, q(a) ? t.messages.bunkerConnecting : t.messages.bunkerConnect), Z(y, t.messages.nostrConnectWay);
							}, [() => q(r) ? function(e, t, n) {
								return n && (t === "nip46_connection_failed" || t === "timeout") ? e.errorSignerUsedUrl : SS(e, t, "nip46");
							}(t.messages, q(r), q(i)) : ""]), CD("submit", o, async function(e) {
								if (e.preventDefault(), !q(a) && (H(r, q(n).trim() ? null : "bunker_required", !0), !q(r))) {
									H(a, !0), H(i, function(e) {
										return /[?&]secret=[^&#]/.test(e);
									}(q(n)), !0);
									try {
										let e = await t.core.loginWithBunker(q(n));
										e.ok ? t.onFinish(e) : e.error !== "cancelled" && H(r, e.error, !0);
									} catch {
										H(r, "unknown");
									} finally {
										H(a, !1);
									}
								}
							}), wO(u, () => q(n), (e) => H(n, e)), J("click", v, function(...e) {
								t.onUseCode?.apply(this, e);
							}), X(e, o), Sw();
						})(e, {
							get core() {
								return t.core;
							},
							get messages() {
								return t.messages;
							},
							onUseCode: () => i("code"),
							get onFinish() {
								return t.onFinish;
							}
						});
					};
					Q(o, (e) => {
						q(n) === "code" ? e(s) : e(c, -1);
					}), X(e, a), Sw();
				})(e, {
					get core() {
						return t.core;
					},
					get messages() {
						return t.messages;
					},
					get relays() {
						return t.nostrConnectRelays;
					},
					get onFinish() {
						return t.onFinish;
					}
				});
			}, he = (e) => {
				(function(e, t) {
					xw(t, !0);
					let n = V(null);
					function r(e) {
						H(n, tw(e.value) ? "npub_is_secret_key" : nw(e.value) ? "invalid_npub" : null, !0), q(n) && (e.value = "");
					}
					var i = tL(), a = U(i), o = U(a), s = W(o, !0), c = G(o, 2);
					gO(c, () => aP), z(a);
					var l = G(a, 2), u = W(l, !0), d = W(G(l, 2), !0);
					z(i), K((e) => {
						Z(s, t.messages.npubLabel), $(c, "aria-invalid", q(n) !== null), $(c, "aria-describedby", q(n) ? "error" : void 0), Z(u, e), Z(d, t.messages.npubSubmit);
					}, [() => q(n) ? SS(t.messages, q(n)) : ""]), CD("submit", i, async function(e) {
						e.preventDefault();
						let i = e.currentTarget.elements.namedItem("npub");
						if (r(i), q(n)) return;
						let a = i.value;
						if (H(n, a.trim() ? null : "npub_required", !0), !q(n)) try {
							let e = await t.core.loginWithNpub(a);
							e.ok ? t.onFinish(e) : e.error !== "cancelled" && H(n, e.error, !0);
						} catch {
							H(n, "unknown");
						}
					}), J("input", c, ({ currentTarget: e }) => r(e)), X(e, i), Sw();
				})(e, {
					get core() {
						return t.core;
					},
					get messages() {
						return t.messages;
					},
					get onFinish() {
						return t.onFinish;
					}
				});
			}, ge = (e) => {
				let n = B(() => q(r));
				{
					let i = B(() => ({
						label: q(_) || q(v).length > 1 ? t.messages.useAnotherAccount : t.messages.useAnotherMethod,
						onUseAnother: M,
						onLogout: () => {
							t.core.cancelLogin(), H(d, q(n).pubkey, !0);
						}
					}));
					gP(e, {
						get core() {
							return t.core;
						},
						get messages() {
							return t.messages;
						},
						get locked() {
							return q(r);
						},
						get links() {
							return q(i);
						},
						get onFinish() {
							return t.onFinish;
						}
					});
				}
			};
			Q(oe, (e) => {
				q(d) ? e(se) : q(n) === "restoring" ? e(ce, 1) : q(n) === "methods" ? e(le, 2) : q(n) === "create" && q(h) ? e(ue, 3) : q(n) === "save" && q(h) ? e(de, 4) : q(n) === "publish" && t.publish ? e(fe, 5) : q(n) === "nsec" ? e(pe, 6) : q(n) === "nip46" ? e(me, 7) : q(n) === "npub" ? e(he, 8) : q(r) && e(ge, 9);
			}), z(ae), K(() => {
				Z(I, q(x)), $(ae, "hidden", q(p) !== null || q(g) !== null);
			}), X(e, u);
		},
		$$slots: { default: !0 }
	}), Sw();
}
function xI(e, t) {
	let n = yN(), { host: r, root: i } = sk(e), a = iO(bI, {
		target: i,
		props: t
	});
	return gT(), { destroy() {
		oO(a), r.remove(), n();
	} };
}
var SI, CI, wI, TI, EI, eL, tL, nL, rL, iL, aL, oL, sL, cL, lL, uL, dL, fL, pL, mL, hL, gL, _L, vL, yL, bL, xL, SL, CL, wL, TL, EL, eR, tR, nR, rR, iR, aR = e(() => {
	cN(), bN(), l2(), nC(), hF(), fN(), aw(), u4(), SI = Y("<p> </p> <div data-new-key=\"\"><!></div> <label class=\"noted svelte-1xz40f2\"><input type=\"checkbox\" name=\"noted\" class=\"svelte-1xz40f2\"/> <span> </span></label> <button class=\"primary\" type=\"button\" data-next=\"\"> </button>", 1), CI = {
		hash: "svelte-1xz40f2",
		code: ".noted.svelte-1xz40f2 {display:flex;align-items:flex-start;gap:8px;cursor:pointer;}.noted.svelte-1xz40f2 input:where(.svelte-1xz40f2) {flex:none;width:18px;height:18px;margin:3px 0 0;accent-color:var(--accent);}"
	}, wD(["click"]), wI = Y("<small class=\"svelte-3vx2pu\"> </small>"), TI = Y("<li><button type=\"button\"><!> <span class=\"text svelte-3vx2pu\"> <!></span></button></li>"), EI = Y("<ul class=\"options\"></ul>"), eL = {
		hash: "svelte-3vx2pu",
		code: ".text.svelte-3vx2pu {flex:1;min-width:0;overflow-wrap:anywhere;}small.svelte-3vx2pu {display:block;color:var(--text-soft);font-size:0.8125rem;}"
	}, wD(["click"]), tL = Y("<form class=\"form\" novalidate=\"\" autocomplete=\"off\"><label class=\"field\"><span> </span> <input name=\"npub\" type=\"text\" placeholder=\"npub1…\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\"/></label> <p class=\"error\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\"> </button></form>"), wD(["input"]), nL = Y("<input name=\"nsec\" placeholder=\"nsec1… / ncryptsec1…\" autocomplete=\"off\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\" aria-labelledby=\"title\"/>"), rL = Y("<div class=\"field\"><!></div>"), iL = Y("<input id=\"ncryptsec-password\" name=\"password\" autocomplete=\"current-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), aL = Y("<div class=\"field\"><label for=\"ncryptsec-password\"> </label> <!></div>"), oL = Y("<small> </small>"), sL = Y("<label class=\"choice\"><input type=\"radio\" name=\"storage\"/> <span> <!></span></label>"), cL = Y("<input id=\"new-password\" name=\"new-password\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), lL = Y("<input id=\"confirm-password\" name=\"confirm-password\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), uL = Y("<div class=\"field\"><label for=\"new-password\"> </label> <!></div> <div class=\"field\"><label for=\"confirm-password\"> </label> <!></div>", 1), dL = Y("<form class=\"form\" novalidate=\"\"><!> <!> <fieldset class=\"choices\"><legend> </legend> <!></fieldset> <!> <p class=\"error\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\"> </button></form>"), wD(["change"]), fL = Y("<form class=\"form\" novalidate=\"\" autocomplete=\"off\"><p tabindex=\"-1\" data-publish-notice=\"\" class=\"svelte-dgxfuh\"> </p> <label class=\"field\"><span> </span> <input name=\"name\" type=\"text\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\"/></label> <p class=\"error svelte-dgxfuh\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\" data-publish=\"\"> </button> <div class=\"links\"><button class=\"link\" type=\"button\" data-skip-publish=\"\"> </button></div></form>"), pL = {
		hash: "svelte-dgxfuh",
		code: "p.svelte-dgxfuh:focus {outline:none;}"
	}, wD(["input", "click"]), mL = Y("<form class=\"form\" novalidate=\"\"><label class=\"field\"><span> </span> <input name=\"bunker\" type=\"text\" inputmode=\"url\" placeholder=\"bunker://\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\"/></label> <p class=\"hint svelte-19ft1ck\" role=\"status\"> </p> <p class=\"error\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\"> </button> <div class=\"links\"><button class=\"link\" type=\"button\" data-way=\"code\"> </button></div></form>"), hL = {
		hash: "svelte-19ft1ck",
		code: ".hint.svelte-19ft1ck {color:var(--text-soft);font-size:0.875rem;}.hint.svelte-19ft1ck:empty {position:absolute;}"
	}, wD(["click"]), gL = Y("<p class=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"button\"> </button>", 1), _L = nO("<svg role=\"img\" shape-rendering=\"crispEdges\" class=\"svelte-30nvsn\"><path class=\"svelte-30nvsn\"></path></svg>"), vL = Y("<label class=\"field\"><span> </span> <input name=\"nostrconnect\" type=\"text\" readonly=\"\"/></label>"), yL = Y("<a class=\"primary\"> </a> <!>", 1), bL = Y("<p role=\"status\"> </p> <div class=\"code svelte-30nvsn\"><!></div> <!>", 1), xL = Y("<button class=\"link\" type=\"button\" data-copy=\"\"> </button>"), SL = Y("<!> <div class=\"links\"><!> <button class=\"link\" type=\"button\" data-way=\"bunker\"> </button></div>", 1), CL = {
		hash: "svelte-30nvsn",
		code: ".code.svelte-30nvsn {justify-self:center;width:min(240px, 100%);aspect-ratio:1;background:#fff;border-radius:var(--radius);overflow:hidden;}svg.svelte-30nvsn {display:block;width:100%;height:100%;}path.svelte-30nvsn {fill:#111;}"
	}, wD(["click"]), wL = Y("<button class=\"icon-button\" type=\"button\"><!></button>"), TL = Y("<p role=\"status\"> </p>"), EL = Y("<p class=\"notice svelte-1sbatis\"> </p>"), eR = Y("<!> <h2 class=\"svelte-1sbatis\"> </h2>", 1), tR = Y("<div class=\"links\"><button class=\"link\" type=\"button\" data-create=\"\"> </button></div>"), nR = Y("<!> <!> <!> <p class=\"error\" role=\"alert\"> </p> <!> <!>", 1), rR = Y("<header><!> <h1 id=\"title\"> </h1> <!></header> <!> <div class=\"view svelte-1sbatis\"><!></div>", 1), iR = {
		hash: "svelte-1sbatis",
		code: "\n    /* Its contents are laid out by the dialog's own grid. */.view.svelte-1sbatis:not([hidden]) {display:contents;}h2.svelte-1sbatis {margin:0 0 -8px;font-size:0.875rem;}.notice.svelte-1sbatis {padding:8px 12px;font-size:0.875rem;background:var(--surface-raised);border-inline-start:3px solid var(--danger);}"
	}, wD(["click"]);
}), oR = {};
n(oR, {
	chooseRelays: () => cR,
	publishAccount: () => uR
});
function sR(e) {
	let t = [...e];
	return e.map(() => t.splice(Math.floor(Math.random() * t.length), 1)[0]);
}
function cR(e, t) {
	if (e) {
		let t = [...e];
		return e.map(() => () => t.shift());
	}
	let [n, r] = [sR(dR), sR(fR)], i = () => n.shift() ?? r.shift(), a = () => r.shift() ?? n.shift();
	return t ? [
		a,
		a,
		i,
		i
	] : [
		i,
		i,
		i,
		i
	];
}
function lR(e, t) {
	return new Promise((n) => {
		if (t.aborted) return n(null);
		let r;
		try {
			r = new WebSocket(e);
		} catch {
			return n(null);
		}
		let i = /* @__PURE__ */ new Map(), a = !1, o = () => {
			a = !0, clearTimeout(s), t.removeEventListener("abort", o), r.onopen = r.onmessage = r.onerror = r.onclose = null, r.close();
			for (let e of i.values()) e(!1);
			n(null);
		}, s = setTimeout(o, pR);
		t.addEventListener("abort", o), r.onerror = r.onclose = o, r.onmessage = ({ data: e }) => {
			if (!(typeof e != "string" || e.length > gR)) try {
				let t = JSON.parse(e);
				Array.isArray(t) && t[0] === "OK" && i.get(t[1])?.(t[2] === !0);
			} catch {}
		}, r.onopen = () => {
			clearTimeout(s), n({
				url: e,
				close: o,
				send: (e) => new Promise((t) => {
					if (a) return t(!1);
					let n = (n) => {
						clearTimeout(o), i.delete(e.id), t(n);
					}, o = setTimeout(n, mR, !1);
					i.set(e.id, n), r.send(JSON.stringify(["EVENT", e]));
				})
			});
		};
	});
}
async function uR({ name: e, relays: t, collectors: n, sign: r, signal: i }) {
	let a = Math.floor(Date.now() / 1e3), o = Date.now() + hR, s = e ? await r({
		kind: 0,
		content: JSON.stringify({ name: e }),
		tags: [],
		created_at: a
	}) : null, c = t.map((e) => ({
		next: e,
		relay: null
	})), l = n.map((e) => lR(e, i));
	async function u(e) {
		for (; !e.relay && !i.aborted && Date.now() < o;) {
			let t = e.next();
			if (t === void 0) return;
			let n = await lR(t, i);
			n && (!s || await n.send(s)) ? e.relay = n : n?.close();
		}
	}
	try {
		for (;;) {
			await Promise.all(c.map(u));
			let e = c.filter(({ relay: e }) => e !== null);
			if (e.length === 0) throw Error("no relay took the account");
			let t = await r({
				kind: 10002,
				content: "",
				tags: e.map(({ relay: e }) => ["r", e.url]),
				created_at: a++
			});
			if (await Promise.all(e.map(async (e) => {
				await e.relay.send(t) || (e.relay.close(), e.relay = null);
			})), !e.some(({ relay: e }) => e === null)) return await Promise.all(l.map(async (e) => {
				let n = await e;
				n && await Promise.all([s, t].map((e) => e && n.send(e)));
			})), s;
		}
	} finally {
		for (let { relay: e } of c) e?.close();
		for (let e of l) e.then((e) => e?.close());
	}
}
var dR, fR, pR, mR, hR, gR, _R = e(() => {
	dR = [
		"wss://nos.lol/",
		"wss://relay.damus.io/",
		"wss://relay.primal.net/",
		"wss://nostr.mom/",
		"wss://offchain.pub/"
	], fR = [
		"wss://yabu.me/",
		"wss://relay.nostr.wirednet.jp/",
		"wss://x.kojira.io/"
	], mR = pR = 4e3, gR = hR = 1e4;
});
function vR(e) {
	hO(e, xR), X(e, bR());
}
function yR(e, t) {
	let n = !0, r = setTimeout(a, SR);
	function i() {
		n = !1, clearTimeout(r);
	}
	function a() {
		n && (i(), t());
	}
	return e.then(a, a), i;
}
var bR, xR, SR, CR = e(() => {
	cN(), bR = Y("<span class=\"skeleton svelte-xetv0s\" aria-hidden=\"true\"></span>"), xR = {
		hash: "svelte-xetv0s",
		code: ".skeleton.svelte-xetv0s {display:inline-block;width:100%;height:100%;vertical-align:middle;background:var(--line);border-radius:inherit;\n        animation:\n            svelte-xetv0s-appear 200ms ease-out 200ms backwards,\n            svelte-xetv0s-pulse 1200ms ease-in-out 400ms infinite alternate;}\n\n    @keyframes svelte-xetv0s-appear {\n        from {\n            opacity: 0;\n        }\n    }\n\n    @keyframes svelte-xetv0s-pulse {\n        to {\n            opacity: 0.4;\n        }\n    }\n\n    @media (prefers-reduced-motion: reduce) {.skeleton.svelte-xetv0s {\n            animation: svelte-xetv0s-appear 1ms 200ms backwards;}\n    }"
	}, SR = 8e3;
});
async function wR(e, t) {
	let { saved: n, nip49Codec: r } = e, { password: i = "" } = t;
	return n.mode === "unavailable" ? {
		ok: !1,
		error: "storage"
	} : r ? (n.mode !== "encrypted" || i) && !C2(i) ? {
		ok: !1,
		error: "password_too_short"
	} : S3(e, t, async (e) => n.mode === "encrypted" && !i ? {
		ok: !0,
		ncryptsec: n.ncryptsec
	} : {
		ok: !0,
		ncryptsec: await r.encrypt(e, i, {
			logN: 16,
			keySecurityByte: T3(n)
		})
	}) : {
		ok: !1,
		error: "nip49_unsupported"
	};
}
async function TR(e, { currentPassword: t }) {
	return e.saved.mode === "none" ? {
		ok: !1,
		error: "nsec_not_saved"
	} : S3(e, { currentPassword: t }, async (e) => ({
		ok: !0,
		nsec: ot(e)
	}));
}
var ER = e(() => {
	dt(), u4(), E3();
}), ez = {};
n(ez, {
	createKeyExport: () => nz,
	mountAccount: () => rz
});
function tz(e, t) {
	xw(t, !0), hO(e, _B);
	let n = (e, t) => {
		let n = () => (t?.()).name;
		var r = oB(), i = U(r), a = U(i), o = (e) => {
			vR(e, {});
		}, s = (e) => {
			eP(e, { get picture() {
				return (t?.()).picture;
			} });
		};
		Q(a, (e) => {
			q(p) ? e(o) : e(s, -1);
		}), z(i);
		var c = G(i, 2), l = U(c), u = (e) => {
			var t = iB();
			vR(U(t), {}), z(t), X(e, t);
		}, d = (e) => {
			var t = aB(), r = W(U(t), !0);
			z(t), K(() => Z(r, n())), X(e, t);
		};
		Q(l, (e) => {
			q(p) ? e(u) : n() && e(d, 1);
		});
		var f = G(l, 2), h = W(f, !0), g = W(G(f, 2), !0);
		z(c), z(r), K((e) => {
			yO(f, 1, vO(n() || q(p) ? "soft" : "name"), "svelte-1e8xw0u"), $(f, "title", q(v)), Z(h, e), Z(g, q(m));
		}, [() => tP(q(v))]), X(e, r);
	}, r = V([]), i = V(null), a = V(null), o = V(!1), s = V(!1), c = V(!1), l = V(!1), u = V(null), d = V(t.known), f = V(!0), p = B(() => q(f) && !q(d).name && !q(d).picture), m = V(eE(S())), h = V(eE(C())), g = V(!1), _ = V(!1), v = B(() => st(t.pubkey)), y = B(() => t.multipleAccounts ? q(r).filter((e) => e.pubkey !== t.pubkey) : []), b = B(() => t.multipleAccounts && q(r).some((e) => e.pubkey === t.pubkey && !e.kept)), x = B(() => q(i) ? t.messages.logout : q(a) ? t.messages.unlockTitle : q(o) ? t.messages.exportTitle : q(s) ? t.messages.changeStorageTitle : t.messages.accountTitle);
	ik(() => t.core.accounts.subscribe((e) => {
		H(r, e), q(a) && !e.some((e) => e.pubkey === q(a)?.pubkey) && k();
	})), ik(() => {
		t.returned && H(u, "switch");
	}), ik(() => (t.profile.then((e) => {
		(e.name || e.picture) && T(t.pubkey, e);
	}), yR(t.profile, () => {
		H(f, !1);
	}))), ik(() => {
		t.passkeySupported.then((e) => {
			H(l, e, !0);
		});
	}), ak(() => {
		q(a) && t.core.session.value.pubkey === t.pubkey && t.core.cancelLogin();
	});
	function S() {
		return xS(t.messages, t.method, () => t.savedKeyMode(t.pubkey));
	}
	function C() {
		return t.keyExport !== null && t.keyExport.mode !== "none";
	}
	function w() {
		H(m, S(), !0), H(h, C(), !0);
	}
	function T(e, n) {
		e === t.pubkey && H(d, n);
	}
	async function E() {
		H(g, await pP(q(v)), !0), H(_, !q(g));
	}
	function ee(e) {
		H(u, null), e.method === "nsec" ? H(i, e.pubkey, !0) : D(e.pubkey);
	}
	function D(e) {
		H(i, null), H(u, "switch"), t.onRemove(e);
	}
	function O() {
		H(u, q(i), !0), H(i, null);
	}
	function k() {
		t.core.cancelLogin(), H(u, "switch"), H(a, null);
	}
	function A(e) {
		w(), H(c, e, !0), H(u, "storage"), H(s, !1);
	}
	function j() {
		q(a) ? k() : q(o) ? M() : A(!1);
	}
	function M() {
		w(), H(u, q(h) ? "export" : "switch", !0), H(o, !1);
	}
	var N = { showProfile: T };
	CD("storage", bj, w);
	{
		let r = B(() => q(a) || q(o) || q(s) ? void 0 : t.onClose);
		lN(e, {
			open: !0,
			get locale() {
				return t.locale;
			},
			get onCancel() {
				return t.onClose;
			},
			get onBackdropClick() {
				return q(r);
			},
			children: (e, r) => {
				var f = gB(), p = iE(f), m = U(p), S = (e) => {
					var n = sB();
					ok(U(n), { name: "back" }), z(n), K(() => $(n, "aria-label", t.messages.back)), J("click", n, j), X(e, n);
				};
				Q(m, (e) => {
					(q(a) || q(o) || q(s)) && e(S);
				});
				var C = G(m, 2), w = W(C, !0), T = G(C, 2);
				ok(U(T), { name: "close" }), z(T), z(p);
				var k = G(p, 2), N = (e) => {
					let n = B(() => q(i));
					hP(e, {
						get messages() {
							return t.messages;
						},
						get pubkey() {
							return q(n);
						},
						reason: "logout",
						onConfirm: () => D(q(n)),
						onBack: O
					});
				}, P = (e) => {
					gP(e, {
						get core() {
							return t.core;
						},
						get messages() {
							return t.messages;
						},
						get locked() {
							return q(a);
						},
						onFinish: () => {}
					});
				}, F = (e) => {
					(function(e, t) {
						xw(t, !0), hO(e, rB);
						let n = V(eE(y())), r = V("nsec"), i = V(""), a = V(!1), o = V(""), s = V(""), c = V(!1), l = V(null), u = V(!1), d = V(null), f = new TP(), p = !1;
						ak(() => {
							p = !0, b(), H(d, null);
						});
						let m = B(() => st(t.pubkey)), h = B(() => q(n) !== "unavailable"), g = B(() => q(h) ? q(r) : "ncryptsec"), _ = B(() => q(n) === "encrypted"), v = B(() => q(g) === "ncryptsec" && (!q(_) || q(a)));
						function y() {
							return t.keyExport.mode;
						}
						function b() {
							H(i, H(o, H(s, ""), !0), !0), H(a, H(c, !1), !0), f.reset();
						}
						let x = (e) => dP(e, q(o), uP), S = (e) => dP(e, q(s), uP), C = (e) => dP(e, q(i), uP), w = () => {
							H(c, !q(c));
						};
						function T(e) {
							C(e), f.noteCurrent(e, q(i), q(o));
						}
						function E(e) {
							H(i, f.afterNext(e, q(i)), !0), x(e);
						}
						async function ee(e) {
							if (e.preventDefault(), !q(u)) {
								if (y() !== q(n)) {
									b(), H(l, null), H(n, y(), !0);
									return;
								}
								if (H(l, q(_) && !q(i) ? "password_required" : q(v) ? q(o).trim() ? C2(q(o)) ? q(o) === q(s) ? null : "password_mismatch" : "password_too_short" : "password_required" : null, !0), !q(l)) {
									H(u, !0);
									try {
										if (q(n) !== "passkey" && await sP(), p) return;
										let e = q(_) ? { currentPassword: q(i) } : {}, r = q(g) === "nsec" ? await t.keyExport.runNsec(e) : await t.keyExport.run({
											...e,
											...q(v) ? { password: q(o) } : {}
										});
										if (p) return;
										r.ok ? (b(), H(d, "nsec" in r ? {
											kind: "nsec",
											key: r.nsec
										} : {
											kind: "ncryptsec",
											key: r.ncryptsec
										})) : r.error === "nsec_not_saved" ? (b(), H(n, "none")) : r.error !== "cancelled" && H(l, r.error, !0);
									} catch {
										H(l, "unknown");
									} finally {
										H(u, !1);
									}
								}
							}
						}
						var D = rO(), O = iE(D), k = (e) => {
							var n = vz(), r = iE(n), i = W(r, !0);
							gO(r, () => aP);
							var a = G(r, 2), o = (e) => {
								var n = gz();
								mP(U(n), {
									get messages() {
										return t.messages;
									},
									get value() {
										return q(d).key;
									},
									get showLabel() {
										return t.messages.showNewKey;
									},
									get copyLabel() {
										return t.messages.copyNewKey;
									},
									takesFocus: !1
								}), z(n), X(e, n);
							}, s = (e) => {
								var n = _z();
								mP(U(n), {
									get messages() {
										return t.messages;
									},
									get value() {
										return q(d).key;
									},
									get showLabel() {
										return t.messages.showExported;
									},
									get copyLabel() {
										return t.messages.copyExported;
									},
									takesFocus: !1
								}), z(n), X(e, n);
							};
							Q(a, (e) => {
								q(d).kind === "nsec" ? e(o) : e(s, -1);
							});
							var c = G(a, 2), l = W(c, !0);
							K(() => {
								Z(i, t.messages.exportDone), Z(l, t.messages.exportClose);
							}), J("click", c, function(...e) {
								t.onDone?.apply(this, e);
							}), X(e, n);
						}, A = (e) => {
							var n = yz(), r = iE(n), i = W(r, !0), a = G(r, 2), o = W(a, !0);
							gO(a, () => aP), K(() => {
								Z(i, t.messages.exportNotSaved), Z(o, t.messages.exportClose);
							}), J("click", a, function(...e) {
								t.onDone?.apply(this, e);
							}), X(e, n);
						}, j = (e) => {
							var n = nB(), d = U(n), f = (e) => {
								var n = xz(), i = U(n), a = W(i, !0);
								lO(G(i, 2), 17, () => [["nsec", t.messages.exportAsNsec], ["ncryptsec", t.messages.exportAsNcryptsec]], ([e, t]) => e, (e, t) => {
									var n = B(() => cw(q(t), 2));
									let i = () => q(n)[0];
									var a = bz(), o = U(a);
									bO(o), gO(o, () => i() === "nsec" && aP);
									var s = W(G(o, 2), !0);
									z(a), K(() => {
										xO(o, i()), SO(o, q(r) === i()), Z(s, q(n)[1]);
									}), J("change", o, () => function(e) {
										b(), H(l, null), H(r, e, !0);
									}(i())), X(e, a);
								}), z(n), K(() => {
									n.disabled = q(u), Z(a, t.messages.exportFormat);
								}), X(e, n);
							};
							Q(d, (e) => {
								q(h) && e(f);
							});
							var p = G(d, 2), y = (e) => {
								var t = Sz();
								bO(t), K(() => xO(t, q(m))), X(e, t);
							};
							Q(p, (e) => {
								(q(_) || q(v)) && e(y);
							});
							var D = G(p, 2), O = (e) => {
								var n = Tz(), r = iE(n), d = U(r), f = W(d, !0);
								fP(G(d, 2), {
									get label() {
										return t.messages.showPassword;
									},
									get shown() {
										return q(c);
									},
									onToggle: w,
									children: (e, t) => {
										var n = Cz();
										bO(n), K(() => {
											$(n, "type", q(c) ? "text" : "password"), $(n, "aria-describedby", q(l) ? "error" : void 0), n.readOnly = q(u);
										}), CD("input", n, T, !0), J("change", n, C), wO(n, () => q(i), (e) => H(i, e)), X(e, n);
									},
									$$slots: { default: !0 }
								}), z(r);
								var p = G(r, 2), m = (e) => {
									var n = wz(), r = U(n);
									bO(r);
									var i = W(G(r, 2), !0);
									z(n), K(() => {
										r.disabled = q(u), Z(i, t.messages.exportOtherPassword);
									}), J("change", r, () => {
										H(o, H(s, ""), !0), H(l, null);
									}), TO(r, () => q(a), (e) => H(a, e)), X(e, n);
								};
								Q(p, (e) => {
									q(g) === "ncryptsec" && e(m);
								}), K(() => Z(f, t.messages.exportCurrentPassword)), X(e, n);
							};
							Q(D, (e) => {
								q(_) && e(O);
							});
							var k = G(D, 2), A = (e) => {
								var n = tB(), r = iE(n), i = U(r), a = W(i, !0);
								fP(G(i, 2), {
									get label() {
										return t.messages.showPassword;
									},
									get shown() {
										return q(c);
									},
									onToggle: w,
									children: (e, t) => {
										var n = Ez();
										bO(n), K(() => {
											$(n, "type", q(c) ? "text" : "password"), $(n, "aria-describedby", q(l) ? "error" : void 0), n.readOnly = q(u);
										}), CD("input", n, E, !0), J("change", n, x), wO(n, () => q(o), (e) => H(o, e)), X(e, n);
									},
									$$slots: { default: !0 }
								}), z(r);
								var d = G(r, 2), f = U(d), p = W(f, !0);
								fP(G(f, 2), {
									get label() {
										return t.messages.showPassword;
									},
									get shown() {
										return q(c);
									},
									onToggle: w,
									children: (e, t) => {
										var n = eB();
										bO(n), K(() => {
											$(n, "type", q(c) ? "text" : "password"), n.readOnly = q(u);
										}), CD("input", n, S, !0), J("change", n, S), wO(n, () => q(s), (e) => H(s, e)), X(e, n);
									},
									$$slots: { default: !0 }
								}), z(d), K((e) => {
									Z(a, e), Z(p, t.messages.passwordConfirm);
								}, [() => bS(t.messages.exportNewPassword, { min: 8 })]), X(e, n);
							};
							Q(k, (e) => {
								q(v) && e(A);
							});
							var j = G(k, 2), M = W(j, !0), N = G(j, 2), P = W(N, !0);
							z(n), K((e) => {
								Z(M, e), N.disabled = q(u), $(N, "aria-busy", q(u)), Z(P, q(u) ? t.messages.working : t.messages.exportSubmit);
							}, [() => q(l) ? function(e, t) {
								return t === "identity_mismatch" ? e.errorExportOtherKey : t === "storage" || !Object.hasOwn(eC, t) ? e.errorExportFailed : SS(e, t);
							}(t.messages, q(l)) : ""]), CD("submit", n, ee), X(e, n);
						};
						Q(O, (e) => {
							q(d) ? e(k) : q(n) === "none" ? e(A, 1) : e(j, -1);
						}), X(e, D), Sw();
					})(e, {
						get messages() {
							return t.messages;
						},
						get pubkey() {
							return t.pubkey;
						},
						get keyExport() {
							return t.keyExport;
						},
						onDone: M
					});
				}, I = (e) => {
					(function(e, t) {
						xw(t, !0), hO(e, hz);
						let n = V(eE(b())), r = V(""), i = V(""), a = V(""), o = V(""), s = V(!1), c = V(!1), l = V(null), u = V(!1), d = new TP(), f = !1;
						ak(() => {
							f = !0, S(), q(u) && t.core.session.value.pubkey === t.pubkey && t.core.cancelLogin();
						});
						let p = B(() => st(t.pubkey)), m = B(() => [
							...t.passkeySupported && q(n) !== "passkey" ? [{
								mode: "passkey",
								label: t.messages.storagePasskey,
								hint: t.messages.storagePasskeyHint
							}] : [],
							{
								mode: "encrypted",
								label: q(n) === "encrypted" ? t.messages.storageOtherPassword : t.messages.storageEncrypted,
								hint: t.messages.storageEncryptedHint
							},
							...q(n) === "none" ? [] : [{
								mode: "none",
								label: t.messages.storageNone,
								hint: t.messages.logoutKeyNotice
							}],
							...t.allowPlainStorage && q(n) !== "plain" ? [{
								mode: "plain",
								label: t.messages.storagePlain,
								hint: t.messages.storagePlainHint
							}] : []
						]), h = V(eE(y())), g = B(() => q(n) === "encrypted"), _ = B(() => q(n) === "none"), v = B(() => q(h) === "encrypted");
						function y() {
							return q(m)[0].mode;
						}
						function b() {
							return t.savedKeyMode(t.pubkey);
						}
						function x() {
							let e = b();
							return e !== q(n) && (S(), H(n, e, !0), q(m).some((e) => e.mode === q(h)) || H(h, y(), !0), !0);
						}
						function S() {
							H(r, H(i, H(a, H(o, ""), !0), !0), !0), H(s, H(c, !1), !0), d.reset();
						}
						let C = (e) => dP(e, q(r), lP), w = (e) => dP(e, q(i), uP), T = (e) => dP(e, q(a), uP), E = (e) => dP(e, q(o), uP), ee = () => {
							H(c, !q(c));
						};
						function D(e) {
							w(e), d.noteCurrent(e, q(i), q(a));
						}
						function O(e) {
							H(i, d.afterNext(e, q(i)), !0), T(e);
						}
						var k = mz(), A = U(k), j = U(A), M = W(j, !0);
						lO(G(j, 2), 17, () => q(m), (e) => e.mode, (e, t) => {
							var n = az(), r = U(n);
							bO(r), gO(r, () => q(h) === q(t).mode && aP);
							var i = G(r, 2), s = U(i), c = G(s), u = (e) => {
								var n = iz(), r = W(n, !0);
								K(() => Z(r, q(t).hint)), X(e, n);
							};
							Q(c, (e) => {
								q(h) === q(t).mode && e(u);
							}), z(i), z(n), K(() => {
								xO(r, q(t).mode), SO(r, q(h) === q(t).mode), Z(s, `${q(t).label ?? ""} `);
							}), J("change", r, () => function(e) {
								H(h, e, !0), H(l, null), e !== "encrypted" && H(a, H(o, ""), !0);
							}(q(t).mode)), X(e, n);
						}), z(A);
						var N = G(A, 2), P = (e) => {
							var n = sz(), i = U(n), a = W(i, !0);
							fP(G(i, 2), {
								get label() {
									return t.messages.showSecret;
								},
								get shown() {
									return q(s);
								},
								onToggle: () => {
									H(s, !q(s));
								},
								children: (e, t) => {
									var n = oz();
									bO(n), K(() => {
										$(n, "type", q(s) ? "text" : "password"), $(n, "aria-describedby", q(l) ? "error" : void 0), n.readOnly = q(u);
									}), CD("input", n, C, !0), J("change", n, C), wO(n, () => q(r), (e) => H(r, e)), X(e, n);
								},
								$$slots: { default: !0 }
							}), z(n), K(() => Z(a, t.messages.storageCurrentKey)), X(e, n);
						};
						Q(N, (e) => {
							q(_) && e(P);
						});
						var F = G(N, 2), I = (e) => {
							var t = cz();
							bO(t), K(() => xO(t, q(p))), X(e, t);
						};
						Q(F, (e) => {
							(q(g) || q(v)) && e(I);
						});
						var te = G(F, 2), ne = (e) => {
							var n = uz(), r = U(n), a = W(r, !0);
							fP(G(r, 2), {
								get label() {
									return t.messages.showPassword;
								},
								get shown() {
									return q(c);
								},
								onToggle: ee,
								children: (e, t) => {
									var n = lz();
									bO(n), K(() => {
										$(n, "type", q(c) ? "text" : "password"), $(n, "aria-describedby", q(l) ? "error" : void 0), n.readOnly = q(u);
									}), CD("input", n, D, !0), J("change", n, w), wO(n, () => q(i), (e) => H(i, e)), X(e, n);
								},
								$$slots: { default: !0 }
							}), z(n), K(() => Z(a, t.messages.exportCurrentPassword)), X(e, n);
						};
						Q(te, (e) => {
							q(g) && e(ne);
						});
						var re = G(te, 2), ie = (e) => {
							var n = pz(), r = iE(n), i = U(r), s = W(i, !0);
							fP(G(i, 2), {
								get label() {
									return t.messages.showPassword;
								},
								get shown() {
									return q(c);
								},
								onToggle: ee,
								children: (e, t) => {
									var n = dz();
									bO(n), K(() => {
										$(n, "type", q(c) ? "text" : "password"), $(n, "aria-describedby", q(l) ? "error" : void 0), n.readOnly = q(u);
									}), CD("input", n, O, !0), J("change", n, T), wO(n, () => q(a), (e) => H(a, e)), X(e, n);
								},
								$$slots: { default: !0 }
							}), z(r);
							var d = G(r, 2), f = U(d), p = W(f, !0);
							fP(G(f, 2), {
								get label() {
									return t.messages.showPassword;
								},
								get shown() {
									return q(c);
								},
								onToggle: ee,
								children: (e, t) => {
									var n = fz();
									bO(n), K(() => {
										$(n, "type", q(c) ? "text" : "password"), n.readOnly = q(u);
									}), CD("input", n, E, !0), J("change", n, E), wO(n, () => q(o), (e) => H(o, e)), X(e, n);
								},
								$$slots: { default: !0 }
							}), z(d), K((e) => {
								Z(s, e), Z(p, t.messages.passwordConfirm);
							}, [() => bS(t.messages.storageNewPassword, { min: 8 })]), X(e, n);
						};
						Q(re, (e) => {
							q(v) && e(ie);
						});
						var L = G(re, 2), ae = W(L, !0), oe = G(L, 2), se = W(oe, !0);
						z(k), K((e) => {
							A.disabled = q(u), Z(M, t.messages.storageLabel), Z(ae, e), oe.disabled = q(u), $(oe, "aria-busy", q(u)), Z(se, q(u) ? t.messages.working : t.messages.storageSubmit);
						}, [() => q(l) ? function(e, t) {
							return t === "identity_mismatch" ? e.errorExportOtherKey : t === "invalid_nsec" ? e.errorStorageNsec : Object.hasOwn(eC, t) ? SS(e, t) : e.errorStorageFailed;
						}(t.messages, q(l)) : ""]), CD("submit", k, async function(e) {
							if (e.preventDefault(), !q(u) && (H(l, x() ? "changed_elsewhere" : q(_) && !q(r).trim() ? "nsec_required" : q(g) && !q(i) ? "password_required" : q(v) ? q(a).trim() ? C2(q(a)) ? q(a) === q(o) ? null : "password_mismatch" : "password_too_short" : "password_required" : null, !0), !q(l))) {
								H(u, !0);
								try {
									if ((q(g) || q(v) && q(n) !== "passkey") && await sP(), f) return;
									let e = await t.core.changeSecretKeyStorage(q(h), {
										...q(_) ? { nsec: q(r) } : {},
										...q(g) ? { currentPassword: q(i) } : {},
										...q(v) ? { password: q(a) } : {}
									});
									if (f) return;
									e.ok ? (S(), t.onDone()) : e.error !== "cancelled" && (H(l, e.error, !0), x());
								} catch {
									H(l, "unknown");
								} finally {
									H(u, !1);
								}
							}
						}), X(e, k), Sw();
					})(e, {
						get core() {
							return t.core;
						},
						get messages() {
							return t.messages;
						},
						get pubkey() {
							return t.pubkey;
						},
						get passkeySupported() {
							return q(l);
						},
						get allowPlainStorage() {
							return t.allowPlainStorage;
						},
						get savedKeyMode() {
							return t.savedKeyMode;
						},
						onDone: () => A(!0)
					});
				}, te = (e) => {
					var r = hB(), i = iE(r);
					n(i, () => q(d));
					var l = G(i, 2), f = (e) => {
						var n = cB(), r = W(n, !0);
						K(() => Z(r, t.messages.storageChanged)), X(e, n);
					};
					Q(l, (e) => {
						q(c) && e(f);
					});
					var p = G(l, 2), m = (e) => {
						var n = lB(), r = W(n, !0);
						K(() => Z(r, t.messages.unsavedKeyNotice)), X(e, n);
					};
					Q(p, (e) => {
						q(b) && e(m);
					});
					var x = G(p, 2), S = (e) => {
						var n = uB(), r = U(n), i = W(r, !0), a = G(r, 2);
						bO(a), z(n), K(() => {
							Z(i, t.messages.copyByHand), xO(a, q(v));
						}), CD("focus", a, (e) => e.currentTarget.select()), X(e, n);
					};
					Q(x, (e) => {
						q(_) && e(S);
					});
					var C = G(x, 2), w = U(C), T = U(w), D = U(T);
					ok(D, { name: "copy" });
					var O = W(G(D, 2), !0);
					z(T), z(w);
					var k = G(w, 2), A = (e) => {
						var n = dB(), r = U(n), i = U(r);
						ok(i, { name: "export" });
						var a = W(G(i, 2), !0);
						z(r), gO(r, () => q(u) === "export" && aP), z(n), K(() => Z(a, t.messages.exportKey)), J("click", r, () => {
							H(c, !1), H(o, !0);
						}), X(e, n);
					};
					Q(k, (e) => {
						q(h) && e(A);
					});
					var j = G(k, 2), M = (e) => {
						var n = fB(), r = U(n), i = U(r);
						ok(i, { name: "lock" });
						var a = W(G(i, 2), !0);
						z(r), gO(r, () => q(u) === "storage" && aP), z(n), K(() => Z(a, t.messages.changeStorage)), J("click", r, () => {
							H(c, !1), H(s, !0);
						}), X(e, n);
					};
					Q(j, (e) => {
						t.method === "nsec" && e(M);
					});
					var N = G(j, 2), P = U(N), F = U(P);
					ok(F, { name: "logout" });
					var I = W(G(F, 2), !0);
					z(P), gO(P, () => q(u) === t.pubkey && aP), z(N), z(C);
					var te = G(C, 2), ne = (e) => {
						var n = pB(), r = iE(n), i = W(r, !0);
						oP(G(r, 2), {
							get core() {
								return t.core;
							},
							get messages() {
								return t.messages;
							},
							get label() {
								return t.messages.otherAccounts;
							},
							get accounts() {
								return q(y);
							},
							get savedKeyMode() {
								return t.savedKeyMode;
							},
							get loadProfile() {
								return t.loadProfile;
							},
							get focused() {
								return q(u);
							},
							onLocked: (e) => {
								H(a, e);
							},
							onSwitched: () => {},
							onRemove: ee
						}), K(() => Z(i, t.messages.otherAccounts)), X(e, n);
					};
					Q(te, (e) => {
						q(y).length > 0 && e(ne);
					});
					var re = G(te, 2), ie = U(re), L = U(ie), ae = U(L);
					{
						let e = B(() => t.multipleAccounts ? "add" : "switch");
						ok(ae, { get name() {
							return q(e);
						} });
					}
					var oe = W(G(ae, 2), !0);
					z(L), gO(L, () => q(u) === "switch" && aP), z(ie), z(re);
					var se = G(re, 2), ce = (e) => {
						var n = mB(), r = W(n, !0);
						K(() => Z(r, t.messages.errorUnknown)), X(e, n);
					};
					Q(se, (e) => {
						t.returned === "failed" && e(ce);
					}), _P(G(se, 2), {}), K(() => {
						Z(O, q(g) ? t.messages.copied : t.messages.copyNpub), Z(I, t.messages.logout), Z(oe, t.multipleAccounts ? t.messages.addAccount : t.messages.useAnotherAccount);
					}), J("click", T, E), J("click", P, () => ee({
						pubkey: t.pubkey,
						method: t.method
					})), J("click", L, function(...e) {
						t.onUseAnotherAccount?.apply(this, e);
					}), X(e, r);
				};
				Q(k, (e) => {
					q(i) ? e(N) : q(a) ? e(P, 1) : q(o) && t.keyExport ? e(F, 2) : q(s) ? e(I, 3) : e(te, -1);
				}), K(() => {
					Z(w, q(x)), $(T, "aria-label", t.messages.close);
				}), J("click", T, function(...e) {
					t.onClose?.apply(this, e);
				}), X(e, f);
			},
			$$slots: { default: !0 }
		});
	}
	return Sw(N);
}
function nz(e) {
	let { pubkey: t, storage: n, storageKeys: r, nip49Codec: i, passkeyUnlock: a, logger: o, isSignedIn: s } = e, c = new g4(n, r, o, {
		value: null,
		set() {}
	}), l = () => u6(n, r, t, c.readStoredKey(t)), u = () => ({
		pubkey: t,
		saved: l(),
		nip49Codec: i,
		passkeyUnlock: a
	}), d = {
		ok: !1,
		error: "cancelled"
	};
	async function f(e) {
		if (!s()) return d;
		let t = await e();
		return s() ? t : d;
	}
	return {
		get mode() {
			return l().mode;
		},
		run: (e) => f(async () => {
			let t = u();
			return t.saved.mode === "none" ? {
				ok: !1,
				error: "nsec_not_saved"
			} : wR(t, e);
		}),
		runNsec: (e) => f(() => TR(u(), e))
	};
}
function rz(e, t) {
	let n = yN(), { host: r, root: i } = sk(e), a = iO(tz, {
		target: i,
		props: t
	});
	return gT(), {
		showProfile: a.showProfile,
		destroy() {
			oO(a), r.remove(), n();
		}
	};
}
var iz, az, oz, sz, cz, lz, uz, dz, fz, pz, mz, hz, gz, _z, vz, yz, bz, xz, Sz, Cz, wz, Tz, Ez, eB, tB, nB, rB, iB, aB, oB, sB, cB, lB, uB, dB, fB, pB, mB, hB, gB, _B, vB = e(() => {
	cN(), dt(), nC(), hF(), u4(), fN(), iP(), CR(), bN(), _4(), ER(), d6(), iz = Y("<small> </small>"), az = Y("<label class=\"choice\"><input type=\"radio\" name=\"storage\"/> <span> <!></span></label>"), oz = Y("<input id=\"current-key\" name=\"nsec\" placeholder=\"nsec1…\" autocomplete=\"off\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), sz = Y("<div class=\"field\"><label for=\"current-key\"> </label> <!></div>"), cz = Y("<input class=\"username svelte-fae07c\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), lz = Y("<input id=\"current-password\" name=\"password\" autocomplete=\"current-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), uz = Y("<div class=\"field\"><label for=\"current-password\"> </label> <!></div>"), dz = Y("<input id=\"new-password\" name=\"new-password\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), fz = Y("<input id=\"confirm-password\" name=\"confirm-password\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), pz = Y("<div class=\"field\"><label for=\"new-password\"> </label> <!></div> <div class=\"field\"><label for=\"confirm-password\"> </label> <!></div>", 1), mz = Y("<form class=\"form\" novalidate=\"\"><fieldset class=\"choices\"><legend> </legend> <!></fieldset> <!> <!> <!> <!> <p class=\"error\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\"> </button></form>"), hz = {
		hash: "svelte-fae07c",
		code: ".username.svelte-fae07c {position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;}"
	}, wD(["change"]), gz = Y("<div data-exported-key=\"nsec\"><!></div>"), _z = Y("<div data-exported-key=\"ncryptsec\"><!></div>"), vz = Y("<p tabindex=\"-1\" class=\"svelte-cwsack\"> </p> <!> <button class=\"primary\" type=\"button\" data-export-done=\"\"> </button>", 1), yz = Y("<p role=\"alert\" class=\"svelte-cwsack\"> </p> <button class=\"primary\" type=\"button\" data-export-done=\"\"> </button>", 1), bz = Y("<label class=\"choice\"><input type=\"radio\" name=\"kind\"/> <span> </span></label>"), xz = Y("<fieldset class=\"choices\"><legend> </legend> <!></fieldset>"), Sz = Y("<input class=\"username svelte-cwsack\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), Cz = Y("<input id=\"current-password\" name=\"password\" autocomplete=\"current-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), wz = Y("<label class=\"choice\"><input type=\"checkbox\" name=\"other-password\"/> <span> </span></label>"), Tz = Y("<div class=\"field\"><label for=\"current-password\"> </label> <!></div> <!>", 1), Ez = Y("<input id=\"new-password\" name=\"new-password\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), eB = Y("<input id=\"confirm-password\" name=\"confirm-password\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\"/>"), tB = Y("<div class=\"field\"><label for=\"new-password\"> </label> <!></div> <div class=\"field\"><label for=\"confirm-password\"> </label> <!></div>", 1), nB = Y("<form class=\"form\" novalidate=\"\"><!> <!> <!> <!> <p class=\"error svelte-cwsack\" id=\"error\" role=\"alert\"> </p> <button class=\"primary\" type=\"submit\"> </button></form>"), rB = {
		hash: "svelte-cwsack",
		code: "p.svelte-cwsack:focus {outline:none;}.username.svelte-cwsack {position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;}"
	}, wD(["click", "change"]), iB = Y("<p class=\"name bar svelte-1e8xw0u\"><!></p>"), aB = Y("<p class=\"name svelte-1e8xw0u\"><bdi> </bdi></p>"), oB = Y("<div class=\"account svelte-1e8xw0u\"><span class=\"picture svelte-1e8xw0u\"><!></span> <div class=\"names svelte-1e8xw0u\"><!> <p> </p> <p class=\"soft kind svelte-1e8xw0u\"> </p></div></div>"), sB = Y("<button class=\"icon-button\" type=\"button\"><!></button>"), cB = Y("<p class=\"soft svelte-1e8xw0u\" role=\"status\"> </p>"), lB = Y("<p class=\"soft svelte-1e8xw0u\"> </p>"), uB = Y("<label class=\"field\"><span> </span> <input name=\"npub\" type=\"text\" readonly=\"\"/></label>"), dB = Y("<li><button type=\"button\" data-export=\"\"><!> <span> </span></button></li>"), fB = Y("<li><button type=\"button\" data-change-storage=\"\"><!> <span> </span></button></li>"), pB = Y("<h2 class=\"svelte-1e8xw0u\"> </h2> <!>", 1), mB = Y("<p class=\"error\" role=\"alert\"> </p>"), hB = Y("<!> <!> <!> <!> <ul class=\"options\"><li><button type=\"button\" data-copy=\"\"><!> <span role=\"status\"> </span></button></li> <!> <!> <li><button type=\"button\" data-logout=\"\"><!> <span> </span></button></li></ul> <!> <ul class=\"options\"><li><button type=\"button\" data-switch=\"\"><!> <span> </span></button></li></ul> <!> <!>", 1), gB = Y("<header><!> <h1 id=\"title\"> </h1> <button class=\"icon-button\" type=\"button\"><!></button></header> <!>", 1), _B = {
		hash: "svelte-1e8xw0u",
		code: ".account.svelte-1e8xw0u {display:flex;align-items:center;gap:12px;\n        /* The three lines with a name, so that nothing below moves when it comes or does not. */min-height:4.125rem;}.picture.svelte-1e8xw0u {flex:none;display:grid;place-items:center;width:56px;height:56px;overflow:hidden;color:var(--text-soft);background:var(--surface-raised);border-radius:var(--keytten-button-radius, 50%);}.names.svelte-1e8xw0u {flex:1;min-width:0;}.names.svelte-1e8xw0u p:where(.svelte-1e8xw0u) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n\n    /* Wrapped where it is too long, rather than cut short. */.names.svelte-1e8xw0u .kind:where(.svelte-1e8xw0u) {white-space:normal;}h2.svelte-1e8xw0u {margin:0 0 -8px;font-size:0.875rem;}.name.svelte-1e8xw0u {font-weight:600;}\n\n    /* As high as the line of the name, with a lower shape in it. */.bar.svelte-1e8xw0u {box-sizing:border-box;display:grid;width:min(10em, 100%);height:1.5em;padding-block:0.3em;border-radius:var(--radius);}.soft.svelte-1e8xw0u {color:var(--text-soft);font-size:0.875rem;}"
	}, wD(["click"]);
}), yB = {};
n(yB, { mountAccountButton: () => xB });
function bB(e, t) {
	xw(t, !0), hO(e, TB);
	let n = V(null), r = V({}), i = V(!1), a = B(() => q(i) && !q(n)?.locked && !q(r).name && !q(r).picture), o = B(() => q(n) && (q(r).name ?? tP(st(q(n).pubkey)))), s = () => {};
	ak(() => s());
	function c(e, t) {
		q(n)?.pubkey === e && (s(), H(i, !0), s = yR(t, () => {
			H(i, !1);
		}), t.then((t) => {
			l(e, t);
		}));
	}
	function l(e, t) {
		q(n)?.pubkey === e && (t.name || t.picture) && H(r, t);
	}
	var u = {
		show: function(e) {
			let a = e?.pubkey !== q(n)?.pubkey;
			H(n, e), a && (H(r, {}), s(), H(i, !1), e && c(e.pubkey, t.loadProfile(e.pubkey)));
		},
		follow: c,
		showProfile: l
	}, d = rO(), f = iE(d), p = (e) => {
		var i = wB(), s = U(i), c = U(s), l = (e) => {
			ok(e, { name: "key" });
		}, u = (e) => {
			vR(e, {});
		}, d = (e) => {
			eP(e, { get picture() {
				return q(r).picture;
			} });
		};
		Q(c, (e) => {
			q(n).locked ? e(l) : q(a) ? e(u, 1) : e(d, -1);
		}), z(s);
		var f = G(s, 2), p = (e) => {
			var t = CB(), n = U(t), r = (e) => {
				var t = SB();
				vR(U(t), {}), z(t), X(e, t);
			};
			Q(n, (e) => {
				q(a) && e(r);
			});
			var i = G(n, 1, !0);
			z(t), K(() => {
				yO(t, 1, vO(["name", { loading: q(a) }]), "svelte-1cl2b9i"), Z(i, q(o));
			}), X(e, t);
		};
		Q(f, (e) => {
			t.showName && e(p);
		}), z(i), K(() => {
			yO(i, 1, vO({ named: t.showName }), "svelte-1cl2b9i"), $(i, "lang", t.locale), $(i, "data-position", t.position), $(i, "aria-label", `${q(n).locked ? t.messages.unlockTitle : t.messages.accountTitle}: ${q(o)}`);
		}), J("click", i, function(...e) {
			t.onOpen?.apply(this, e);
		}), X(e, i);
	};
	return Q(f, (e) => {
		q(n) && e(p);
	}), X(e, d), Sw(u);
}
function xB(e, t, n) {
	let { host: r, root: i } = sk(e, t === null ? document.body : null), a = iO(bB, {
		target: i,
		props: n
	});
	gT();
	let o = t === null ? null : function(e, t) {
		let n = !1, r = 0;
		function i() {
			let n = e.parentElement;
			if (typeof t == "string" && e.isConnected && n?.matches(t)) return;
			let r = typeof t == "string" ? document.querySelector(t) : t;
			r !== n && (r ? r.append(e) : e.remove());
		}
		let a = new MutationObserver(() => {
			r ||= requestAnimationFrame(() => {
				r = 0, i();
			});
		});
		return {
			start() {
				n || (n = !0, i(), typeof t == "string" ? a.observe(document, {
					childList: !0,
					subtree: !0
				}) : a.observe(t, { childList: !0 }));
			},
			stop() {
				n = !1, a.disconnect(), cancelAnimationFrame(r), r = 0;
			}
		};
	}(r, t);
	return o && (r.style.display = "none", r.style.verticalAlign = "middle", n.showName && (r.style.minWidth = "0", r.style.maxWidth = "100%")), {
		show(e) {
			a.show(e), o && (r.style.display = e ? "inline-block" : "none", e ? o.start() : o.stop());
		},
		follow: a.follow,
		showProfile: a.showProfile,
		destroy() {
			o?.stop(), oO(a), r.remove();
		}
	};
}
var SB, CB, wB, TB, EB = e(() => {
	cN(), dt(), iP(), CR(), SB = Y("<span class=\"bar svelte-1cl2b9i\"><!></span>"), CB = Y("<bdi><!> </bdi>"), wB = Y("<button type=\"button\" aria-haspopup=\"dialog\"><span class=\"picture svelte-1cl2b9i\"><!></span> <!></button>"), TB = {
		hash: "svelte-1cl2b9i",
		code: "button.svelte-1cl2b9i {box-sizing:border-box;display:flex;align-items:center;width:var(--keytten-button-size, 44px);height:var(--keytten-button-size, 44px);padding:0;overflow:hidden;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:var(--keytten-button-radius, 50%);cursor:pointer;}.picture.svelte-1cl2b9i {display:grid;flex:none;place-items:center;width:100%;height:100%;}\n\n    /* Whole in a small button too. */.picture.svelte-1cl2b9i svg {max-width:70%;max-height:70%;}.named.svelte-1cl2b9i {gap:8px;width:auto;max-width:100%;padding-inline-end:12px;font:0.875rem/1.5 var(--font);\n        /* A percentage would make an ellipse of a wide button. */border-radius:var(--keytten-button-radius, 999px);}.named.svelte-1cl2b9i .picture:where(.svelte-1cl2b9i) {width:auto;aspect-ratio:1;overflow:hidden;border-radius:inherit;}.name.svelte-1cl2b9i {min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n\n    /* The bar covers the npub, which keeps its room for when nothing is found. */.loading.svelte-1cl2b9i {position:relative;color:transparent;}.bar.svelte-1cl2b9i {position:absolute;inset:0.25em 0;display:grid;border-radius:var(--radius);}button[data-position].svelte-1cl2b9i {--offset: var(--keytten-button-offset, 16px);--offset-x: var(--keytten-button-offset-x, var(--offset));--offset-y: var(--keytten-button-offset-y, var(--offset));position:fixed;\n        /* Above the page. The dialogs are higher still, in the top layer. */z-index:2147483647;box-shadow:0 1px 4px rgb(0 0 0 / 25%);}\n\n    /* Clear of the notch and the home bar. */button[data-position^=\"top\"].svelte-1cl2b9i {top:calc(var(--offset-y) + env(safe-area-inset-top, 0px));}button[data-position^=\"bottom\"].svelte-1cl2b9i {bottom:calc(var(--offset-y) + env(safe-area-inset-bottom, 0px));}button[data-position$=\"left\"].svelte-1cl2b9i {left:calc(var(--offset-x) + env(safe-area-inset-left, 0px));}button[data-position$=\"right\"].svelte-1cl2b9i {right:calc(var(--offset-x) + env(safe-area-inset-right, 0px));}button.svelte-1cl2b9i:focus-visible {outline:2px solid var(--accent-text);outline-offset:2px;}\n\n    @media (hover: hover) {button.svelte-1cl2b9i:hover {background:var(--surface-raised);}\n    }\n\n    @media print {button[data-position].svelte-1cl2b9i {display:none;}\n    }"
	}, wD(["click"]);
});
h(), dt(), d2(), l2(), _4();
var eV = {
	type: "none",
	isAuthenticated: !1,
	pubkey: ""
}, tV = class {
	accountRecord;
	state;
	accounts;
	record;
	canReturn;
	logger;
	session = eV;
	isKept = !1;
	listeners = /* @__PURE__ */ new Set();
	accountListeners = /* @__PURE__ */ new Map();
	nosskeySessionGeneration = 0;
	constructor({ record: e, canReturn: t, logger: n }) {
		this.record = e, this.accountRecord = "list" in e ? e : null, this.canReturn = t, this.logger = n;
		let r = this;
		this.state = {
			get value() {
				return r.session;
			},
			subscribe: (e) => (this.listeners.add(e), e(this.session), () => {
				this.listeners.delete(e);
			})
		}, this.accounts = {
			get value() {
				return r.readAccounts();
			},
			subscribe: (e) => {
				let t = this.readAccounts();
				return this.accountListeners.set(e, JSON.stringify(t)), e(t), () => {
					this.accountListeners.delete(e);
				};
			}
		};
	}
	get current() {
		return this.session;
	}
	get currentLogin() {
		return this.session.isAuthenticated ? {
			method: this.session.type,
			pubkey: this.session.pubkey
		} : null;
	}
	get isCurrentKept() {
		return this.isKept;
	}
	signIn(e, t, n) {
		this.write({
			method: e,
			pubkey: t
		}, n), this.set(e === "nosskey" ? {
			type: e,
			isAuthenticated: !0,
			pubkey: t,
			nosskeySessionGeneration: ++this.nosskeySessionGeneration
		} : {
			type: e,
			isAuthenticated: !0,
			pubkey: t
		});
	}
	setCurrentKept(e) {
		let t = this.currentLogin;
		!t || e === this.isKept || (this.write(t, e) || (this.isKept = !0), this.notifyAccounts());
	}
	write(e, t) {
		this.isKept = t;
		try {
			return this.accountRecord ? this.accountRecord.write(e, { listed: t }) : this.record.write(e), !0;
		} catch (e) {
			return this.logger.error("session record write failed", e), !1;
		}
	}
	signOut(e = !1) {
		try {
			e && this.accountRecord ? this.accountRecord.clear({ thisTabOnly: e }) : this.record.clear();
		} catch (e) {
			this.logger.error("session record removal failed", e);
		}
		this.set(eV);
	}
	readRecord() {
		try {
			return this.record.read();
		} catch {
			return null;
		}
	}
	readList() {
		try {
			if (this.accountRecord) return this.accountRecord.list();
		} catch {
			return null;
		}
		let e = this.readRecord();
		return e ? [e] : [];
	}
	takeOffList(e) {
		try {
			this.accountRecord?.remove(e);
		} catch (e) {
			this.logger.error("account removal failed", e);
		}
	}
	mayKeep({ method: e, pubkey: t }) {
		let n = (n) => n?.method === e && n.pubkey === t, r = this.currentLogin ?? this.readRecord(), i = this.accountRecord ? this.readList() : [];
		return n(r) || !i || i.some(n);
	}
	changeElsewhere({ method: e, pubkey: t }) {
		let n = this.accountRecord ? this.readList() : null;
		if (!n) return null;
		let r = n.find((e) => e.pubkey === t);
		return r ? r.method === e ? null : "replaced" : "removed";
	}
	readAccounts() {
		let e = (this.readList() ?? []).filter(this.canReturn).map(({ method: e, pubkey: t }) => ({
			method: e,
			pubkey: t,
			kept: !0
		})), t = this.currentLogin;
		return !t || e.some(({ pubkey: e }) => e === t.pubkey) ? e : [...e, {
			...t,
			kept: !1
		}];
	}
	notifyAccounts() {
		if (this.accountListeners.size === 0) return;
		let e = this.readAccounts(), t = JSON.stringify(e);
		for (let [n, r] of [...this.accountListeners]) r === t || !this.accountListeners.has(n) || (this.accountListeners.set(n, t), n(e));
	}
	set(e) {
		this.session = e;
		for (let e of this.listeners) e(this.session);
		this.notifyAccounts();
	}
};
h();
function nV(e, t) {
	return t.type === "nosskey" && t.nosskeySessionGeneration !== void 0 ? e.isAuthenticated && e.pubkey === t.pubkey && e.type === t.type && e.nosskeySessionGeneration === t.nosskeySessionGeneration : e === t;
}
function rV(e, t) {
	return e.isAuthenticated && e.pubkey === t.pubkey && e.type === t.type && (t.nosskeySessionGeneration === void 0 || e.nosskeySessionGeneration === t.nosskeySessionGeneration);
}
var iV = class extends Error {
	constructor(e) {
		super("Authentication required", e), this.name = "Error";
	}
}, aV = class extends iV {
	code = "read_only";
}, oV = class extends iV {
	code = "identity_mismatch";
};
function sV(e, t) {
	let n = e.value;
	if (!n.isAuthenticated || n.pubkey !== t) throw new iV();
	if (n.type === "npub") throw new aV();
}
function cV(e) {
	return d(e) ? e.toLowerCase() : null;
}
var lV = class {
	options;
	taken = null;
	sessionWithoutConnection = null;
	returning = null;
	constructor(e) {
		this.options = e;
	}
	get isTaken() {
		return this.taken !== null;
	}
	createClaim(e) {
		let t = {
			done: !1,
			claim: (n) => e() ? (this.take(n), t.done = !0, !0) : !1
		};
		return t;
	}
	take(e) {
		this.taken = { pubkey: e };
	}
	release() {
		this.taken = null;
	}
	async save() {
		let { nip46: e, storage: t, logger: n } = this.options, r = this.taken;
		if (!r) return;
		let i = { before: this.readSaved(r.pubkey) };
		r.save = i;
		try {
			let n = e.saveSession(t, r.pubkey), a = this.readSaved(r.pubkey);
			a && i.before !== void 0 && a !== i.before && (i.written = a), await n;
		} catch (e) {
			n.error("nip46 session save failed", e);
		}
	}
	takeBack() {
		let { nip46: e, storage: t, store: n, forgetSaved: r, logger: i } = this.options;
		if (!this.taken) return;
		let { pubkey: a, save: o } = this.taken;
		this.taken = null;
		let s = this.readSaved(a), c = o?.written !== void 0 && s === o.written ? o.before : s;
		if (c == null && !o?.before && n.current.type === "nip46" && n.current.pubkey === a || (this.closeForSession(), !o)) return;
		let l = n.mayKeep({
			method: "nip46",
			pubkey: a
		});
		if (!(l && c === void 0) && (r(a), l && c)) try {
			t.setItem(e.storageKeys.nip46Session(a), c);
		} catch (e) {
			i.error("nip46 session could not be put back", e);
		}
	}
	dropLate(e, t) {
		let { current: n } = this.options.store;
		this.taken || (n.type !== "nip46" || n.pubkey !== e && n === t) && this.closeForSession();
	}
	async getSigner(e) {
		return this.sessionWithoutConnection === this.options.store.current && (this.returning ??= this.bringBack(e).finally(() => {
			this.returning = null;
		})), await this.returning, this.options.nip46.getSignerForSession(e);
	}
	async bringBack(e) {
		let { nip46: t, storage: n, store: r, logger: i } = this.options, a = r.current, o = () => r.current === a && this.taken === null;
		if (a.type === "nip46" && a.pubkey === e && o()) try {
			let r = await t.loadSavedSession(n, e);
			if (!o() || r?.userPubkey !== e) return;
			this.sessionWithoutConnection = null, await t.restoreSessionInBackground(r, {
				storage: n,
				pubkeyHex: e
			}, { claim: o });
		} catch (e) {
			o() && i.error("nip46 connection could not be brought back", e), r.current === a && (this.sessionWithoutConnection = a);
		}
	}
	closeForSession() {
		let { nip46: e, store: t } = this.options;
		e.disconnect(), this.sessionWithoutConnection = t.current.type === "nip46" ? t.current : null;
	}
	readSaved(e) {
		let { nip46: t, storage: n } = this.options;
		try {
			return n.getItem(t.storageKeys.nip46Session(e));
		} catch {}
	}
};
w4(), u4();
var uV = class extends Error {
	code;
	constructor(e) {
		super(`nosskey.${e}`), this.code = e;
	}
};
E4(), h();
var dV = class extends Error {
	code;
	constructor(e) {
		super(`nip44_${e}`), this.code = e, this.name = "Nip44Error";
	}
}, fV = 132;
function pV(e) {
	return typeof e == "string" && e.length >= fV && e.length % 4 == 0 && /^A[g-v][A-Za-z0-9+/]+={0,2}$/.test(e);
}
function mV(e) {
	if (typeof e != "object" || !e) return null;
	let { encrypt: t, decrypt: n } = e;
	return typeof t != "function" || typeof n != "function" ? null : {
		encrypt: t.bind(e),
		decrypt: n.bind(e)
	};
}
var hV = {
	nip07: "nostr_sign_event_not_supported",
	nip46: "nip46_signer_not_available",
	parentClient: "parent_client_signer_not_available",
	nosskey: "nosskey_signer_not_available",
	nsec: "key_not_found",
	npub: "key_not_found",
	none: "key_not_found"
};
function gV(e, t, n, r) {
	if (!e) return {
		ok: !1,
		error: r
	};
	let { signEvent: i, getPublicKey: a } = e;
	if (typeof i != "function") return {
		ok: !1,
		error: "nostr_sign_event_not_supported"
	};
	let o = mV(e.nip44);
	return {
		ok: !0,
		source: t,
		signer: {
			getPublicKey: typeof a == "function" ? a.bind(e) : async () => n,
			signEvent: i.bind(e),
			...o ? { nip44: o } : {}
		}
	};
}
function _V(e) {
	return typeof e?.then == "function";
}
r2();
var vV = class extends Error {
	code;
	constructor(e) {
		super("Invalid signed event result"), this.code = e, this.name = "SignedEventError";
	}
};
function yV(e, t) {
	if (!Array.isArray(e)) throw new vV(t);
	return e.map((e) => {
		if (!Array.isArray(e) || !e.every((e) => typeof e == "string")) throw new vV(t);
		return [...e];
	});
}
function bV(e, t) {
	return e.length === t.length && e.every((e, n) => e.length === t[n]?.length && e.every((e, r) => e === t[n][r]));
}
function xV(e) {
	if (!e || typeof e != "object" || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number") throw new vV("invalid_event");
	return {
		kind: e.kind,
		content: e.content,
		created_at: e.created_at,
		tags: yV(e.tags, "invalid_event")
	};
}
function SV(e, t, n) {
	if (!t || typeof t != "object" || typeof n != "string" || !n) throw new vV("invalid_result");
	let r = xV(e), i = yV(t.tags, "invalid_result"), a = {
		id: t.id,
		pubkey: t.pubkey,
		created_at: t.created_at,
		kind: t.kind,
		tags: i,
		content: t.content,
		sig: t.sig
	};
	try {
		if (!dc(a) || a.id !== fc(a) || !_f(a) || a.kind !== r.kind || a.content !== r.content || a.created_at !== r.created_at || !bV(i, r.tags)) throw new vV("invalid_result");
	} catch {
		throw new vV("invalid_result");
	}
	if (a.pubkey !== n) throw new vV("identity_mismatch");
	return a;
}
function CV(e) {
	if (e?.aborted) throw T4();
}
function wV(e, t) {
	return CV(t), t ? new Promise((n, r) => {
		let i = !1, a = () => t.removeEventListener("abort", o), o = () => {
			i || (i = !0, a(), r(T4()));
		}, s = (e) => {
			if (!i) {
				if (t.aborted) {
					o();
					return;
				}
				i = !0, a(), e();
			}
		};
		t.addEventListener("abort", o, { once: !0 }), t.aborted ? o() : Promise.resolve(e).then((e) => s(() => n(e)), (e) => s(() => r(e)));
	}) : Promise.resolve(e);
}
var TV = class {
	context;
	operation;
	constructor(e, t) {
		this.context = e, this.operation = t;
	}
	assertOperationActive() {
		CV(this.operation?.signal), this.operation?.expectedPubkey !== void 0 && this.assertCurrentSession(this.operation.expectedPubkey);
	}
	assertCurrentSession(e) {
		sV(this.context.authState, e);
	}
	assertSameLogin(e) {
		if (this.assertOperationActive(), this.assertCurrentSession(e.pubkey), !rV(this.context.authState.value, e)) throw new iV();
	}
	captureSessionPubkey() {
		return function(e) {
			let t = e.value.pubkey;
			if (!t) throw new iV();
			return sV(e, t), t;
		}(this.context.authState);
	}
	async getEventSigner(e) {
		this.assertOperationActive();
		let t = e ?? this.captureSessionPubkey();
		this.assertCurrentSession(t);
		let n = { ...this.context.authState.value }, { signer: r, source: i } = await wV(this.getSessionEventSigner(t), this.operation?.signal);
		return this.assertSameLogin(n), this.createSessionBoundSigner(r, n, i);
	}
	async getSessionEventSigner(e) {
		let { authState: t } = this.context, n = t.value;
		if (!n.isAuthenticated || n.pubkey !== e) throw new iV();
		let r = await function(e) {
			let { auth: t, pubkey: n, providers: r } = e, i = e.isActive ?? (() => !0);
			if (!t.isAuthenticated || t.pubkey !== n) return {
				ok: !1,
				error: hV[t.type]
			};
			switch (t.type) {
				case "nip07": return gV(r.nip07?.(), "nip07", n, "nostr_sign_event_not_supported");
				case "nip46": {
					let t = (t) => {
						let r = e.getCurrentAuth();
						return !r.isAuthenticated || r.type !== "nip46" || r.pubkey !== n ? {
							ok: !1,
							error: "nip46_signer_not_available"
						} : gV(e.signal ? t?.withSignal?.(e.signal) ?? t : t, "nip46", n, "nip46_signer_not_available");
					}, i = r.nip46?.(n);
					return _V(i) ? Promise.resolve(i).then(t) : t(i);
				}
				case "parentClient": return gV(r.parentClient?.(), "parentClient", n, "parent_client_signer_not_available");
				case "nosskey": {
					let a = () => {
						let r = e.getCurrentAuth();
						return r.isAuthenticated && r.type === "nosskey" && r.pubkey === n && (t.nosskeySessionGeneration === void 0 || r.nosskeySessionGeneration === t.nosskeySessionGeneration);
					};
					return gV(r.nosskey?.(t, () => a() && i()), "nosskey", n, "nosskey_signer_not_available");
				}
				case "nsec": {
					let e = r.getSecretKey?.(n);
					if (!e) return {
						ok: !1,
						error: "key_not_found"
					};
					if (!r.createSecretKeySigner) return {
						ok: !1,
						error: "nostr_sign_event_not_supported"
					};
					let t = r.createSecretKeySigner(e);
					return gV({
						signEvent: t.signEvent?.bind(t),
						nip44: t.nip44
					}, "secretKey", n, "nostr_sign_event_not_supported");
				}
				case "npub":
				case "none": return {
					ok: !1,
					error: "key_not_found"
				};
				default: return t.type, {
					ok: !1,
					error: "key_not_found"
				};
			}
		}({
			auth: n,
			pubkey: e,
			getCurrentAuth: () => t.value,
			isActive: () => !this.operation?.signal?.aborted,
			signal: this.operation?.signal,
			providers: this.context.signerProviders
		});
		if (n.type === "nip46" && this.assertOperationActive(), !r.ok) throw new iV();
		return r;
	}
	createSessionBoundSigner(e, t, n) {
		let r = t.pubkey, i = async () => {
			let n = await this.askSigner(t, () => e.getPublicKey());
			if (n !== r) throw new oV();
			return n;
		};
		return {
			getPublicKey: i,
			signEvent: async (n) => {
				this.assertSameLogin(t);
				let i = {
					expectedTemplate: xV(n),
					signerTemplate: function(e) {
						let t = xV(e);
						return {
							...e,
							...t
						};
					}(n)
				}, a = await wV(e.signEvent(i.signerTemplate), this.operation?.signal);
				this.assertSameLogin(t);
				let o = SV(i.expectedTemplate, a, r);
				return this.assertSameLogin(t), o;
			},
			...e.nip44 ? { nip44: this.createSessionBoundCipher(e.nip44, t, n === "nip07" ? i : null) } : {}
		};
	}
	async askSigner(e, t) {
		this.assertSameLogin(e);
		let n = await wV(t(), this.operation?.signal);
		return this.assertSameLogin(e), n;
	}
	createSessionBoundCipher(e, t, n) {
		return {
			encrypt: async (r, i) => {
				if (!f(r)) throw new dV("invalid_pubkey");
				if (typeof i != "string" || !i) throw new dV("invalid_plaintext");
				await n?.();
				let a = await this.askSigner(t, () => e.encrypt(r, i));
				if (!pV(a)) throw new dV("invalid_result");
				return a;
			},
			decrypt: async (r, i) => {
				if (!f(r)) throw new dV("invalid_pubkey");
				if (!pV(i)) throw new dV("invalid_payload");
				await n?.();
				let a = await this.askSigner(t, () => e.decrypt(r, i));
				if (typeof a != "string" || !a) throw new dV("invalid_result");
				return a;
			}
		};
	}
	async buildAuthHeader(e, t = "POST", n) {
		this.assertOperationActive();
		let r = this.captureSessionPubkey(), i = await this.getEventSigner(r);
		this.assertCurrentSession(r);
		let { getToken: a } = await Promise.resolve().then(() => (x3(), e3));
		this.assertOperationActive(), this.assertCurrentSession(r);
		let o = await a(e, t, async (e) => await i.signEvent(e), !0, ...n ? [n] : []);
		return this.assertOperationActive(), this.assertCurrentSession(r), o;
	}
};
E3(), d6(), dt(), h();
var EV = /(?:nsec|ncryptsec)1/i;
h();
var eH = [
	"nsec",
	"nip07",
	"nip46",
	"nosskey",
	"npub"
];
function tH(e) {
	if (typeof e != "object" || !e) return null;
	let { method: t, pubkey: n } = e;
	return typeof t != "string" || !eH.includes(t) || !f(n) ? null : {
		method: t,
		pubkey: n
	};
}
dt(), u4(), d6();
var nH = class {
	options;
	constructor(e) {
		this.options = e;
	}
	read(e) {
		let { storage: t, storageKeys: n, keyStorage: r } = this.options;
		return u6(t, n, e, r.readStoredKey(e));
	}
	has(e) {
		return this.read(e).mode !== "none";
	}
	forget(e) {
		let { storage: t, storageKeys: n, keyStorage: r, passkeyUnlock: i } = this.options;
		r.removeFromStorage(e), this.logUnlessGone(l6(t, n, e, i));
	}
	async save(e, t, n, r) {
		switch (t) {
			case "encrypted": return this.saveEncrypted(e, n, r);
			case "passkey": return this.saveWithPasskey(e, r);
			case "plain": return this.savePlain(e);
			case "none": return this.removeSaved(e.pubkey);
		}
	}
	async saveEncrypted(e, t, n) {
		let { keyStorage: r, nip49Codec: i } = this.options, { pubkey: a } = e;
		if (!i) return "nip49_unsupported";
		let o = e.ncryptsec;
		if (o === void 0) {
			if (!C2(t)) return "password_too_short";
			try {
				o = await i.encrypt(e.secretKey, t, {
					logN: 16,
					keySecurityByte: e.keySecurityByte ?? 0
				});
			} catch (e) {
				return n() ? e instanceof t4 ? e.code : "codec-failed" : "cancelled";
			}
		}
		if (!n()) return "cancelled";
		let s = o;
		return this.replaceKey(a, {
			status: "encrypted",
			ncryptsec: s
		}, () => r.saveEncryptedToStorage(s, a).success);
	}
	savePlain({ nsec: e, pubkey: t }) {
		let { keyStorage: n } = this.options;
		return this.replaceKey(t, {
			status: "found",
			secretKey: e
		}, () => n.saveToStorage(e, t).success);
	}
	replaceKey(e, t, n) {
		let r = this.readBefore(e);
		if (!r) return "storage";
		let i = n() && this.isKeptAs(e, t);
		return i && this.removeRecord(e, r) ? (this.forgetPasskey(r), null) : (this.putBack(e, r, {
			key: !0,
			record: i
		}), "storage");
	}
	async saveWithPasskey({ secretKey: e, pubkey: t }, n) {
		let { storage: r, storageKeys: i, passkeyUnlock: a } = this.options;
		if (!a) return "passkey_unsupported";
		let o = st(t), s = await a.register({
			pubkeyHex: t,
			userName: o,
			displayName: o,
			secretKey: e
		});
		if (!s.ok) return n() ? s.error : "cancelled";
		let c = n(), l = c ? this.readBefore(t) : null;
		if (!l) return a.forget(s.record), c ? "storage" : "cancelled";
		let u = function(e, t, n, r) {
			f4(t, "writePasskeyUnlockRecord");
			let i = t.passkeyUnlock(n), a = function(e) {
				return JSON.stringify(e);
			}(r);
			try {
				return e.setItem(i, a), e.getItem(i) === a;
			} catch {
				return !1;
			}
		}(r, i, t, s.record);
		return u && this.removeKey(t, l) ? (this.forgetPasskey(l, s.record), null) : (this.putBack(t, l, {
			key: u,
			record: !0
		}, s.record), "storage");
	}
	removeSaved(e) {
		let t = this.readBefore(e);
		if (!t) return "storage";
		let n = this.removeRecord(e, t);
		return n && this.removeKey(e, t) ? (this.forgetPasskey(t), null) : (this.putBack(e, t, {
			key: n,
			record: !0
		}), this.read(e).mode === "none" ? null : "storage");
	}
	removeUnread(e) {
		this.forget(e);
		let t = this.read(e).mode;
		return t === "none" || t === "unavailable" ? null : "storage";
	}
	readBefore(e) {
		let { storage: t, storageKeys: n, keyStorage: r } = this.options, i = r.readStoredKey(e), a = s6(t, n, e);
		return i.status === "error" || a.status === "error" ? null : {
			key: i,
			record: a,
			inMemory: r.getFromStore()
		};
	}
	putBack(e, { key: t, record: n, inMemory: r }, i, a) {
		let { keyStorage: o, passkeyUnlock: s, logger: c } = this.options, l = n.status === "found" ? n.record : null, u = !i.key || t.status !== "missing" && this.putKeyBack(e, t), d = !i.record || l !== null && this.putRecordBack(e, n);
		(t.status !== "missing" && u || l !== null && d || t.status === "missing" && !l) && (d ||= this.putRecordBack(e, n), u ||= t.status === "missing" && this.clearKey(e)), a && d && a.credentialId !== l?.credentialId && s?.forget(a), d || c.error("passkey record could not be put back"), u || c.error("saved secret key could not be put back"), o.setCurrentSecretKey(r);
	}
	putKeyBack(e, t) {
		let { keyStorage: n } = this.options;
		return this.isKeptAs(e, t) ? !0 : (t.status === "found" ? n.saveToStorage(t.secretKey, e) : t.status === "encrypted" && n.saveEncryptedToStorage(t.ncryptsec, e), this.isKeptAs(e, t));
	}
	putRecordBack(e, t) {
		let { storage: n, storageKeys: r } = this.options, i = () => {
			let i = s6(n, r, e);
			return i.status === "found" ? t.status === "found" && i.raw === t.raw : i.status === t.status;
		};
		if (i()) return !0;
		try {
			let i = r.passkeyUnlock(e);
			t.status === "found" ? n.setItem(i, t.raw) : n.removeItem(i);
		} catch {}
		return i();
	}
	clearKey(e) {
		let { storage: t, storageKeys: n, keyStorage: r } = this.options, i = () => this.isKeptAs(e, { status: "missing" });
		if (i() || (r.removeFromStorage(e), i())) return !0;
		try {
			let r = n.secretKey(e);
			t.getItem(r) !== null && t.setItem(r, "");
		} catch {}
		return i();
	}
	isKeptAs(e, t) {
		let n = this.options.keyStorage.readStoredKey(e);
		return n.status === "found" && t.status === "found" ? n.secretKey === t.secretKey : n.status === "encrypted" && t.status === "encrypted" ? n.ncryptsec === t.ncryptsec : n.status === "missing" && t.status === "missing";
	}
	removeKey(e, t) {
		return t.key.status === "missing" || (this.options.keyStorage.removeFromStorage(e), this.isKeptAs(e, { status: "missing" }));
	}
	removeRecord(e, t) {
		if (t.record.status === "missing") return !0;
		let { storage: n, storageKeys: r } = this.options;
		return this.logUnlessGone(l6(n, r, e));
	}
	logUnlessGone(e) {
		return e || this.options.logger.error("passkey record removal failed"), e;
	}
	forgetPasskey({ record: e }, t) {
		e.status !== "found" || !e.record || e.record.credentialId === t?.credentialId || this.options.passkeyUnlock?.forget(e.record);
	}
};
dt(), Ts(), Ea(), fa(), rc(), ni(), St(), L(), rt();
var rH = new TextDecoder("utf-8"), iH = new TextEncoder(), aH = 1, oH = 0xffffffff, sH = 65536;
function cH(e, t) {
	let n = ec(xt, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function lH(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function uH(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = j(n, t);
	return ti(xt, e, r);
}
function dH(e, t, n = P(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = cH(t, n), o = function(e) {
		let t = iH.encode(e), n = t.length;
		if (n < aH || n > oH) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
		return j(n >= sH ? j(new Uint8Array([0, 0]), function(e) {
			if (!Number.isSafeInteger(e) || e < sH || e > oH) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
			let t = /* @__PURE__ */ new Uint8Array(4);
			return new DataView(t.buffer).setUint32(0, e, !1), t;
		}(n)) : function(e) {
			if (!Number.isSafeInteger(e) || e < aH || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
			let t = /* @__PURE__ */ new Uint8Array(2);
			return new DataView(t.buffer).setUint16(0, e, !1), t;
		}(n), t, new Uint8Array(lH(n) - n));
	}(e), s = vs(r, i, o), c = uH(a, s, n);
	return Ee.encode(j(new Uint8Array([2]), n, s, c));
}
function fH(e) {
	let t = it(e);
	if (t.type !== "nsec") throw Error("not an nsec");
	let n = t.data;
	function r(e, t) {
		let r = function(e, t) {
			let n = oa.getSharedSecret(e, k("02" + t)).subarray(1, 33);
			return Es(xt, n, iH.encode("nip44-v2"));
		}(n, e);
		try {
			return t(r);
		} finally {
			r.fill(0);
		}
	}
	return {
		getPublicKey: async () => y6(n),
		signEvent: async (e) => b6(e, n),
		nip44: {
			encrypt: async (e, t) => r(e, (e) => dH(t, e)),
			decrypt: async (e, t) => r(e, (e) => function(e, t) {
				let { nonce: n, ciphertext: r, mac: i } = function(e) {
					if (typeof e != "string") throw Error("payload must be a valid string");
					let t = e.length, n;
					if (t < 132) throw Error("invalid payload length: " + t);
					if (e[0] === "#") throw Error("unknown encryption version");
					try {
						n = Ee.decode(e);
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
				}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = cH(t, n);
				if (!ba(uH(s, r, n), i)) throw Error("invalid MAC");
				return function(e) {
					let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
					if (n === 0) {
						if ((r = t.getUint32(2)) < sH) throw Error("invalid padding");
						i = 6;
					} else r = n, i = 2;
					let a = e.subarray(i, i + r);
					if (r < aH || r > oH || a.length !== r || e.length !== i + lH(r)) throw Error("invalid padding");
					return rH.decode(a);
				}(vs(a, o, r));
			}(t, e))
		}
	};
}
S6(), l2(), h4();
function pH(e, t) {
	return {
		read() {
			try {
				let n = JSON.parse(e.getItem(t) ?? "null");
				return n?.version === 1 ? tH(n) : null;
			} catch {
				return null;
			}
		},
		write({ method: n, pubkey: r }) {
			e.setItem(t, JSON.stringify({
				version: 1,
				method: n,
				pubkey: r
			}));
		},
		clear() {
			e.removeItem(t);
		}
	};
}
function mH(e, t) {
	return {
		error: e instanceof uV || e instanceof b4 ? e.code : t,
		cause: e
	};
}
var hH = {
	ok: !1,
	error: "cancelled"
}, gH = "";
h(), l2();
function _H(e) {
	if (typeof e != "object" || !e) return !1;
	try {
		let { getPublicKey: t, signEvent: n } = e;
		return typeof t == "function" && typeof n == "function";
	} catch {
		return !1;
	}
}
function vH(e) {
	try {
		let { nostr: t } = e;
		return _H(t) ? t : null;
	} catch {
		return null;
	}
}
function yH(e, t, { signal: n } = {}) {
	let r = t > 0 ? t : 1e400, i = Date.now();
	return new Promise((t) => {
		let a;
		function o(e) {
			clearTimeout(a), n?.removeEventListener("abort", s), t(e);
		}
		function s() {
			o();
		}
		function c() {
			let t = n?.aborted ? null : vH(e), s = Date.now() - i;
			t || n?.aborted || s >= r ? o(t ?? void 0) : a = setTimeout(c, Math.min(s < 1e3 ? 10 : s < 5e3 ? 100 : 1e3, r - s));
		}
		n?.addEventListener("abort", s, { once: !0 }), c();
	});
}
var bH = 6e4, xH = class {
	windowObj;
	logger;
	capturedNostr;
	waitNostrFn;
	constructor(e = globalThis, t = globalThis.console, n) {
		this.windowObj = e, this.logger = t, this.capturedNostr = this.getValidNostr(), this.waitNostrFn = n || ((e, t) => yH(this.windowObj, e, t));
	}
	getValidNostr() {
		return vH(this.windowObj);
	}
	isAvailable() {
		return this.capturedNostr !== null;
	}
	async waitForExtension(e = 3e3, t = {}) {
		if (this.isAvailable()) return !0;
		let n;
		try {
			n = t.signal ? await this.waitNostrFn(e, t) : await this.waitNostrFn(e);
		} catch {
			return !1;
		}
		return _H(n) ? (this.capturedNostr = n, !0) : !1;
	}
	async authenticate(e = {}) {
		e.timeoutMs !== void 0 && SH(e.timeoutMs);
		let t = this.capturedNostr;
		if (!t) return {
			success: !1,
			error: "nip07_not_available"
		};
		try {
			let n = await CH(t, e.timeoutMs);
			if (!n.ok) return {
				success: !1,
				error: n.error
			};
			let r = n.pubkeyHex, { npub: i, nprofile: a } = o2(r);
			return {
				success: !0,
				pubkeyHex: r,
				pubkeyData: {
					hex: r,
					npub: i,
					nprofile: a
				}
			};
		} catch (t) {
			return (typeof e.timeoutMs != "number" || e.timeoutMs <= 0) && this.logger.error("NIP-07 authentication failed:", t), {
				success: !1,
				error: "nip07_auth_error"
			};
		}
	}
	async getPublicKey(e = {}) {
		let t = e.timeoutMs ?? bH;
		SH(t);
		let n = this.capturedNostr;
		if (!n) throw Error("nip07_not_available");
		let r = await CH(n, t);
		if (!r.ok) throw Error(r.error);
		return r.pubkeyHex;
	}
	async signEvent(e) {
		let t = this.capturedNostr;
		if (!t) throw Error("NIP-07 extension is not available");
		return await t.signEvent(e);
	}
	get nip44() {
		return mV(this.capturedNostr?.nip44) ?? void 0;
	}
};
function SH(e) {
	if (!Number.isFinite(e) || e < 0) throw TypeError("timeoutMs must be 0 or a positive number of milliseconds");
}
async function CH(e, t) {
	let n;
	try {
		let r = Promise.resolve().then(() => e.getPublicKey()), i = typeof t == "number" && t > 0 ? await Promise.race([r, new Promise((e, r) => {
			n = setTimeout(() => {
				r(/* @__PURE__ */ Error("nip07_identity_read_timeout"));
			}, t);
		})]) : await r;
		return i ? d(i) ? {
			ok: !0,
			pubkeyHex: i.toLowerCase()
		} : {
			ok: !1,
			error: "nip07_invalid_pubkey"
		} : {
			ok: !1,
			error: "nip07_no_pubkey"
		};
	} finally {
		n !== void 0 && clearTimeout(n);
	}
}
cb(), r(), s8(), w4(), y8(), h4(), C8();
var wH = class {
	options;
	runtime = null;
	runtimePromise = null;
	disconnectEpoch = 0;
	pendingPersistenceBinding = null;
	identityMismatchHandler = void 0;
	constructor(e) {
		f4(e?.storageKeys, "Nip46Service"), this.options = {
			...e,
			permissions: b8(e.permissions)
		};
	}
	async getOrCreateRuntime() {
		return this.runtime ? this.runtime : (this.runtimePromise ||= Promise.resolve().then(() => (_S(), pS)).then(({ Nip46Runtime: e }) => {
			let t = new e(this.options);
			return this.identityMismatchHandler !== void 0 && t.setIdentityMismatchHandler(this.identityMismatchHandler), this.pendingPersistenceBinding && t.bindSessionPersistence(this.pendingPersistenceBinding.storage, this.pendingPersistenceBinding.pubkeyHex), this.runtime = t, t;
		}).catch((e) => {
			throw this.runtimePromise = null, e;
		}), await this.runtimePromise);
	}
	async loadRuntimeForOperation() {
		if (this.runtime) return this.runtime;
		let e = this.disconnectEpoch, t = await this.getOrCreateRuntime();
		if (e !== this.disconnectEpoch) throw new b4("cancelled", y4.nostrConnectCancelled);
		return t;
	}
	setIdentityMismatchHandler(e) {
		this.identityMismatchHandler = e, this.runtime?.setIdentityMismatchHandler(e);
	}
	bindSessionPersistence(e, t) {
		this.pendingPersistenceBinding = {
			storage: e,
			pubkeyHex: t
		}, this.runtime?.bindSessionPersistence(e, t);
	}
	hasRecoverableSession() {
		return this.runtime?.hasRecoverableSession() ?? !1;
	}
	hasSessionFor(e) {
		return this.runtime?.hasSessionFor(e) ?? !1;
	}
	async connect(e, t = 3e4, n) {
		return await (await this.loadRuntimeForOperation()).connect(e, t, n);
	}
	async startNostrConnect(e, t = 3e5, n) {
		return await (await this.loadRuntimeForOperation()).startNostrConnect(e, t, n);
	}
	async reconnect(e) {
		return await (await this.loadRuntimeForOperation()).reconnect(e);
	}
	async restoreSessionInBackground(e, t, n) {
		return await (await this.loadRuntimeForOperation()).restoreSessionInBackground(e, t, n);
	}
	async disconnect() {
		this.disconnectEpoch += 1, this.pendingPersistenceBinding = null, this.runtime && await this.runtime.disconnect();
	}
	isConnected() {
		return this.runtime?.isConnected() ?? !1;
	}
	async ensureConnection() {
		return this.runtime ? await this.runtime.ensureConnection() : !1;
	}
	renewConnection() {
		this.runtime?.renewConnection();
	}
	async getSignerForSession(e) {
		return this.runtime ? await this.runtime.getSignerForSession(e) : null;
	}
	getSigner() {
		return this.runtime?.getSigner() ?? null;
	}
	getUserPubkey() {
		return this.runtime?.getUserPubkey() ?? null;
	}
	saveSession(e, t) {
		return this.runtime ? this.runtime.saveSession(e, t) : (this.bindSessionPersistence(e, t), Promise.resolve());
	}
	get clientKeyProtection() {
		return this.options.clientKeyProtection;
	}
	loadSavedSession(e, t) {
		return f8(e, this.options.storageKeys, t, this.options.clientKeyProtection, this.options.logger);
	}
	clearSavedSession(e, t) {
		g8(e, this.options.storageKeys, t);
	}
	logoutSavedSession(e, t) {
		let { storageKeys: n, clientKeyProtection: r, logger: i } = this.options;
		(function(e, t, n, r, i) {
			return p8(e, t, n, r, i, !1);
		})(e, n, t, r, i).then(async (e) => {
			e?.userPubkey === t && await (await this.getOrCreateRuntime()).sendLogout(e);
		}).catch(() => {
			i?.debug("[NIP-46] logout not sent");
		}), this.clearSavedSession(e, t);
	}
	get storageKeys() {
		return this.options.storageKeys;
	}
	static loadSession(e, t, n, r, i) {
		return f4(t, "Nip46Service.loadSession"), f8(e, t, n, r, i);
	}
	static clearSession(e, t, n) {
		f4(t, "Nip46Service.clearSession"), g8(e, t, n);
	}
};
u4(), o6(), nC(), w4(), h4(), h(), wb();
var TH = "https://nosskey.app/#/iframe", EH = 15e3, eU = "Nosskey iframe request timed out";
function tU(e = {}) {
	let { isAvailable: t = () => !0, onVisibilityChange: n, onNoticeChange: r, onStateChange: i, theme: a = "neutral-light", logger: o = globalThis.console } = e, s = e.createClient ?? function(e, t, n) {
		return async (r, i) => {
			let a = t ?? function() {
				let e = globalThis;
				return {
					isSecureContext: e.isSecureContext === !0,
					publicKeyCredential: e.PublicKeyCredential,
					credentials: e.navigator?.credentials
				};
			}();
			if (!e() || !a.isSecureContext || a.publicKeyCredential === void 0 || !a.credentials) throw new uV("unavailable");
			let { NosskeyIframeClient: o } = await Promise.resolve().then(() => (ew(), rC));
			return new o({
				container: r,
				theme: i,
				iframeUrl: n
			});
		};
	}(t, e.environment, function(e) {
		let t;
		try {
			t = new URL(e);
		} catch {
			throw TypeError("createNosskeyService: iframeUrl must be an absolute URL");
		}
		let n = t.protocol === "http:" && bb(t.hostname);
		if (t.protocol !== "https:" && !n) throw TypeError("createNosskeyService: iframeUrl must use https: (or http: on localhost)");
		if (t.username || t.password) throw TypeError("createNosskeyService: iframeUrl must not contain a user name or password");
		return e;
	}(e.iframeUrl || TH)), c = {
		visible: !1,
		pending: 0,
		notice: null,
		theme: typeof a == "function" ? "neutral-light" : a
	};
	function l(e) {
		Object.keys(e).some((t) => e[t] !== c[t]) && (c = {
			...c,
			...e
		}, i?.({ ...c }));
	}
	let u, d, p, m, h = Promise.resolve(), g, _ = 0, v = /* @__PURE__ */ new Set();
	function y(e) {
		l({ visible: e }), n?.(e);
	}
	function b(e) {
		l({ notice: e }), r?.(e);
	}
	function x() {
		_++, m?.disconnect(), m = void 0;
		let e = p;
		p = void 0, d = void 0, y(!1), g?.(), e?.destroy();
	}
	async function S(e) {
		let t = u;
		if (!t) throw new uV("unavailable");
		let n = typeof a == "function" ? a() : a;
		l({ theme: n });
		let r = await s(t, n);
		if (u !== t || e !== _) throw r.destroy(), new uV("cancelled");
		p = r;
		let i = () => {
			p === r && (y(r.iframe.style.display !== "none"), c.visible || g?.());
		}, o = new MutationObserver(i);
		m = o, o.observe(r.iframe, {
			attributes: !0,
			attributeFilter: ["style"]
		}), i();
		let d;
		try {
			return await Promise.race([r.ready(), new Promise((e, t) => {
				d = setTimeout(() => t(new uV("ready_timeout")), EH);
			})]), r;
		} catch (e) {
			throw o.disconnect(), p === r && (p = void 0, m = void 0, y(!1), r.destroy()), e;
		} finally {
			clearTimeout(d);
		}
	}
	function C(e, t) {
		let n = function(e, t, n) {
			if (t instanceof uV) return t;
			let r = {
				NO_KEY: "no_key",
				USER_REJECTED: "declined",
				RATE_LIMITED: "rate_limited"
			};
			if (t instanceof Error && "code" in t) {
				let i = t.code;
				if (typeof i == "string" && Object.hasOwn(r, i)) return new uV(r[i]);
				switch (i) {
					case "NOT_AUTHORIZED":
					case "INVALID_REQUEST":
					case "UNKNOWN_METHOD":
						e.warn("nosskey_iframe_request_failed", { code: i });
						break;
					case "INTERNAL": {
						let r = "connection";
						return n && n !== "getPublicKey" && (r = n === "signEvent" ? "signing_failed" : "cipher_failed", t.message === "WebAuthn is not supported on sites with TLS certificate errors." ? r = "passkey_connection_security" : t.message === "PRF secret not available" ? r = "passkey_prf_unavailable" : (t.message === "Authentication failed" || t.message.startsWith("The operation either timed out or was not allowed.")) && (r = "passkey_failed")), e.warn("nosskey_iframe_request_failed", {
							code: i,
							reason: r
						}), new uV(r);
					}
				}
				return new uV("connection");
			}
			return t instanceof Error && t.message.startsWith(eU) ? new uV("timeout") : new uV("connection");
		}(o, e, t);
		return n.code !== "cancelled" && b(n.code), n;
	}
	function w(e, t, n) {
		l({ pending: c.pending + 1 });
		let r = _, i = () => r === _ && t(), a = () => {
			if (!i()) throw new uV("cancelled");
		}, o = h.then(async () => {
			a(), b(null);
			let e = await function() {
				if (!d) {
					let e = S(_).catch((t) => {
						throw d === e && (d = void 0), t;
					});
					d = e;
				}
				return d;
			}();
			a();
			let t = await n(e);
			return a(), t;
		}).catch((t) => {
			throw i() ? C(t, e) : new uV("cancelled");
		}).finally(() => {
			l({ pending: c.pending - 1 });
		}), s = () => {
			if (p?.iframe.style.display !== "none" && p) return new Promise((e) => {
				g = () => {
					g = void 0, e();
				};
			});
		};
		return h = o.then(s, s), o;
	}
	function T(e) {
		if (!e.nip44) throw new uV("cipher_failed");
		return e.nip44;
	}
	return {
		get state() {
			return c;
		},
		attach: function(e) {
			u = e;
			for (let e of v) e();
			return v.clear(), () => {
				u === e && (u = void 0, x());
			};
		},
		waitForAttach: function(e = 5e3) {
			return u ? Promise.resolve() : new Promise((t, n) => {
				let r = () => {
					clearTimeout(i), v.delete(r), t();
				}, i = setTimeout(() => {
					v.delete(r), n(new uV("unavailable"));
				}, e);
				v.add(r);
			});
		},
		dismissApproval: x,
		readPublicKey: function(e, t) {
			return w("getPublicKey", e, async (e) => {
				let n = await e.getPublicKey();
				if (!f(n)) throw new uV("invalid_result");
				if (t && n !== t) throw new uV("identity_mismatch");
				return n;
			});
		},
		signer: function(e, t) {
			return {
				getPublicKey: async () => e,
				signEvent: (n) => w("signEvent", t, async (t) => {
					let r = {
						kind: n.kind,
						created_at: n.created_at,
						content: n.content,
						tags: n.tags.map((e) => [...e])
					}, i = await t.signEvent(r), a;
					try {
						if (!f(i?.pubkey)) throw new uV("invalid_result");
						a = SV(r, i, i.pubkey);
					} catch {
						throw new uV("invalid_result");
					}
					if (a.pubkey !== e) throw new uV("identity_mismatch");
					return a;
				}),
				nip44: {
					encrypt: (e, n) => w("nip44Encrypt", t, (t) => T(t).encrypt(e, n)),
					decrypt: (e, n) => w("nip44Decrypt", t, (t) => T(t).decrypt(e, n))
				}
			};
		},
		report: C,
		clearNotice: () => {
			b(null);
		}
	};
}
S6(), vb(), _4(), d6(), aw();
var nU = [
	"bottom-right",
	"bottom-left",
	"top-right",
	"top-left"
], rU = class extends Error {
	code;
	constructor(e, t = e, n) {
		super(t, n), this.code = e, this.name = "KeyttenError";
	}
};
function iU() {
	return new rU("destroyed", "keytten was destroyed");
}
function aU(e, t) {
	let n = e instanceof dV ? `nip44_${e.code}` : e instanceof b4 || e instanceof uV || e instanceof vV || e instanceof aV || e instanceof oV ? e.code : e instanceof iV ? "signer_unavailable" : null;
	return n ? new rU(n === "identity_mismatch" ? n : t ?? n, e.message, { cause: e }) : e;
}
var oU = "keytten:";
function sU(e = oU) {
	return {
		storageKeys: function(e) {
			let t = d4(e);
			if (t) throw TypeError(`createLoginStorageKeys ${t}`);
			let n = `${e}secret-key-`, r = `${e}secret-key`, i = `${e}secret-key-passkey-`, a = `${e}nip46-session-`, o = `${e}nip46-session`;
			return Object.freeze({
				prefix: e,
				secretKeyPrefix: n,
				secretKeyLegacy: r,
				passkeyUnlockPrefix: i,
				nip46SessionPrefix: a,
				nip46SessionLegacy: o,
				nip46ConnectRelays: `${e}nip46-connect-relays`,
				secretKey: (e) => e ? n + e : r,
				passkeyUnlock: (e) => i + e,
				nip46Session: (e) => e ? a + e : o
			});
		}(e),
		session: `${e}session`,
		accounts: `${e}accounts`,
		profiles: `${e}profiles`,
		tabAccount: `${e}tab-account`,
		passkeyHkdfInfo: `${e}passkey-unlock:v1`,
		nip46ClientKeyProtection: {
			databaseName: `${e}device-keys`,
			additionalData: `${e}nip46-client-key:v1`
		}
	};
}
function cU({ messages: e, locale: t, look: n, logger: r }) {
	let i = !1, a = null, o = null, s = tU({
		logger: r,
		theme: () => n.isDark() ? "neutral-dark" : "neutral-light",
		onStateChange: (e) => a?.update(e)
	});
	function c() {
		return o ??= Promise.resolve().then(() => (vN(), pN)).then(({ mountApproval: r }) => {
			if (i) throw Error("keytten was destroyed");
			a = r(n, {
				messages: e,
				locale: t,
				attachFrame: s.attach,
				onDismiss: s.dismissApproval
			});
		}).catch((e) => {
			throw o = null, e;
		});
	}
	return {
		port: {
			async readPublicKey(e, t) {
				return await c(), s.readPublicKey(e, t);
			},
			signer(e, t) {
				let n = s.signer(e, t);
				return {
					getPublicKey: n.getPublicKey,
					async signEvent(e) {
						return await c(), n.signEvent(e);
					},
					nip44: {
						async encrypt(e, t) {
							return await c(), n.nip44.encrypt(e, t);
						},
						async decrypt(e, t) {
							return await c(), n.nip44.decrypt(e, t);
						}
					}
				};
			},
			dismissApproval: s.dismissApproval
		},
		destroy() {
			i = !0, a?.destroy(), a = null;
		}
	};
}
function lU(e) {
	return {
		name: typeof e?.name == "string" && e.name.trim() || void 0,
		picture: function(e) {
			if (typeof e == "string") try {
				let { protocol: t, href: n } = new URL(e);
				return t === "https:" || t === "blob:" || /^data:image\//i.test(n) ? n : void 0;
			} catch {}
		}(e?.picture)
	};
}
async function uU(e, t, n) {
	try {
		return lU(await e(t));
	} catch (e) {
		return n.error("getProfile failed", e), {};
	}
}
var dU = [
	"wss://directory.yabu.me/",
	"wss://purplepag.es/",
	"wss://indexer.coracle.social/",
	"wss://user.kindpag.es/",
	"wss://profiles.nostr1.com/"
], fU = 36e5, pU = 6e4, mU = 8e3, hU = 1e5, gU = 100, _U = 2e3;
function vU(e) {
	try {
		let t = JSON.parse(e);
		if (typeof t != "object" || !t) return null;
		let { name: n, display_name: r, picture: i } = t, a = lU({
			name: n,
			picture: i
		}), o = lU({ name: r }).name ?? a.name;
		return {
			name: o && Array.from(o).slice(0, gU).join(""),
			picture: a.picture?.startsWith("https:") && a.picture.length <= _U ? a.picture : void 0
		};
	} catch {
		return null;
	}
}
function yU(e, t) {
	return typeof e == "object" && e?.kind === 0 && e.pubkey === t && Number.isSafeInteger(e.created_at) && x6(e) ? e : null;
}
function bU(e) {
	return [...new Set(e.map(pb).filter((e) => {
		if (e === null) return !1;
		let { protocol: t, hostname: n } = new URL(e);
		return t === "wss:" || Eb(n);
	}))];
}
var xU = [
	"auto",
	"light",
	"dark"
], SU = [
	0,
	0,
	0
], CU = [
	255,
	255,
	255
], wU = 4.5, TU = 3, EU = 1.5, eW = {
	accent: "#1f7a55",
	onAccent: "#ffffff",
	accentText: "#1f7a55",
	danger: "#b3261e",
	raised: .0314,
	text: .8235,
	soft: .6039,
	line: .1725
}, tW = {
	accent: "#5cc998",
	onAccent: "#0e2219",
	accentText: "#7ad9ae",
	danger: "#ffb4ab",
	raised: .0538,
	text: .9193,
	soft: .6502,
	line: .2108
};
function nW(e) {
	let t = e.length === 4 ? e.replace(/[0-9a-f]/gi, "$&$&") : e;
	return [
		1,
		3,
		5
	].map((e) => parseInt(t.slice(e, e + 2), 16));
}
function rW(e) {
	return `#${e.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function iW(e) {
	let [t, n, r] = e.map((e) => {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	});
	return .2126 * t + .7152 * n + .0722 * r;
}
function aW(e, t) {
	let [n, r] = [iW(e), iW(t)].sort((e, t) => e - t);
	return (r + .05) / (n + .05);
}
function oW(e, t, n) {
	return e.map((e, r) => Math.round(e + (t[r] - e) * n));
}
function sW(e) {
	return aW(CU, e) > aW(SU, e) ? CU : SU;
}
function cW(e, t, n) {
	for (let r = 0; r < 50; r += 1) {
		let i = oW(e, t, r / 50);
		if (n.every((e) => aW(i, e) >= wU)) return i;
	}
	return t;
}
function lW(e) {
	return sW(nW(e)) === CU;
}
var uW = "#ffffff", dW = "#202020", fW = "input::placeholder { color: var(--text-soft); opacity: 1; }";
function pW(e, t) {
	if (t === void 0 || typeof t == "string" && /^#(?:[0-9a-f]{3}){1,2}$/i.test(t)) return t;
	throw TypeError(`${e} must be a color like #7a3fb5`);
}
function mW(e, t) {
	if (typeof t != "object" || !t || Array.isArray(t)) throw TypeError(`${e} must be an object with background and accent`);
	return {
		background: pW(`${e}.background`, t.background),
		accent: pW(`${e}.accent`, t.accent)
	};
}
function hW(e, t) {
	return [...Object.entries(function(e, t) {
		let n = nW(e), r = sW(n), i = r === CU ? tW : eW, a = oW(n, r, i.raised), o = aW(r, a) >= wU ? a : oW(n, r === CU ? SU : CU, i.raised), s = [n, o], c = (e) => cW(oW(n, r, e), r, s), l = cW(nW(t ?? i.accentText), r, s), u = nW(i.accent), d = t === void 0 ? aW(u, n) < TU ? l : u : nW(t), f = d === u ? nW(i.onAccent) : aW(CU, d) >= wU ? CU : cW(oW(d, SU, .85), SU, [d]);
		return {
			accent: rW(d),
			"on-accent": rW(f),
			"accent-text": rW(l),
			"accent-line": aW(d, n) < EU ? rW(l) : "transparent",
			surface: rW(n),
			"surface-raised": rW(o),
			text: rW(c(i.text)),
			"text-soft": rW(c(i.soft)),
			line: rW(oW(n, r, i.line)),
			danger: rW(cW(nW(i.danger), r, s))
		};
	}(e, t)).map(([e, t]) => `--${e}: var(--keytten-${e}, ${t});`), `color-scheme: ${lW(e) ? "dark" : "light"};`].join("\n    ");
}
function gW(e, t = {}) {
	let n = mW("colors", t), r = t.dark === void 0 ? {} : mW("colors.dark", t.dark), i = n.background ?? uW, a = r.background ?? n.background ?? dW, o = [...Object.values(n), ...Object.values(r)].some((e) => e !== void 0), s = hW(a, r.accent ?? n.accent);
	return {
		theme: e,
		css: `
:host > * {
    ${hW(i, n.accent)}
    --radius: var(--keytten-radius, 4px);
    --font: var(--keytten-font, system-ui, sans-serif);
}
:host([data-theme="dark"]) > * {
    ${s}
}
@media (prefers-color-scheme: dark) {
    :host([data-theme="auto"]) > * {
        ${s}
    }
}
${o ? fW : ""}`,
		isDark() {
			return lW(e === "dark" || e === "auto" && matchMedia("(prefers-color-scheme: dark)").matches ? a : i);
		}
	};
}
var _W = Symbol.for("keytten.keptExtension");
function vW(e) {
	return typeof e == "object" && !!e && _W in e;
}
function yW(e) {
	return vW(e) ? e[_W]() : e;
}
var bW = [
	"nip07",
	"nosskey",
	"nip46",
	"nsec"
], xW = [...bW, "npub"], SW = [
	2e3,
	1e4,
	6e4
], CW = 500;
function wW({ isAuthenticated: e, pubkey: t, type: n }) {
	return {
		isAuthenticated: e,
		pubkey: t,
		method: e ? n : null,
		canSign: e && n !== "npub"
	};
}
function TW(e) {
	let t = e.appName?.trim();
	if (!t) throw TypeError("createKeytten needs an appName");
	let n = [...new Set(e.methods ?? bW)], r = n.find((e) => !xW.includes(e));
	if (r !== void 0) throw TypeError(`createKeytten does not know the method "${r}"`);
	if (e.getProfile !== void 0 && typeof e.getProfile != "function") throw TypeError("createKeytten needs a function in getProfile");
	if (e.onAccountCreated !== void 0 && typeof e.onAccountCreated != "function") throw TypeError("createKeytten needs a function in onAccountCreated");
	if (!xU.includes(e.theme ?? "auto")) throw TypeError(`theme must be one of ${xU.join(", ")}`);
	let i = function(e) {
		if (!e) return null;
		let { position: t, target: n, showName: r = !1 } = typeof e == "object" ? e : { position: e === !0 ? void 0 : e };
		if (t !== void 0 && !nU.includes(t)) throw TypeError(`accountButton must be true, false or one of ${nU.join(", ")}`);
		if (typeof r != "boolean") throw TypeError("accountButton.showName must be true or false");
		if (n === void 0) return {
			position: t ?? "bottom-right",
			target: null,
			showName: r
		};
		if (t !== void 0) throw TypeError("accountButton takes a position or a target, not both");
		if (typeof n == "string" ? !function(e) {
			try {
				return document.createDocumentFragment().querySelector(e), !0;
			} catch {
				return !1;
			}
		}(n) : n?.nodeType !== 1) throw TypeError("accountButton.target must be a CSS selector or an element");
		return {
			position: null,
			target: n,
			showName: r
		};
	}(e.accountButton), { publishNewAccount: a = e.onAccountCreated === void 0 } = e;
	if (typeof a != "boolean" && !Array.isArray(a)) throw TypeError("publishNewAccount must be true, false or a list of relays");
	let o = typeof a == "boolean" ? null : bU(a);
	if (o?.length === 0) throw TypeError("createKeytten needs at least one usable relay (wss://) in publishNewAccount");
	if (n.length === 0) throw TypeError("createKeytten needs at least one method");
	if (e.relays !== void 0) throw TypeError("the option relays is now signerRelays");
	let s = i8([...e.signerRelays ?? lb]);
	if (s.length === 0) throw TypeError("createKeytten needs at least one usable relay (wss://) in signerRelays");
	let { getProfile: c, profileRelays: l = dU } = e;
	if (l !== !1 && !Array.isArray(l)) throw TypeError("profileRelays must be a list of relays, or false");
	let u = l ? bU(l) : [];
	if (l && u.length === 0) throw TypeError("createKeytten needs at least one usable relay (wss://) in profileRelays, or false");
	let d = gW(e.theme ?? "auto", e.colors), p = e.logger ?? globalThis.console, m = sU(e.storagePrefix), h = e.locale ?? yS(navigator.language), g = h === "ja" ? TS : wS, _ = e.multipleAccounts ?? !0, v = n.includes("nosskey") ? cU({
		messages: g,
		locale: h,
		look: d,
		logger: p
	}) : null, y = n.includes("nip46") ? function(e) {
		let { messages: t, locale: n, look: r, logger: i } = e, a = [], o = null, s = null;
		function c() {
			s?.destroy(), s = null;
		}
		function l({ url: e }) {
			for (let t of a.filter((t) => t.url === e)) t.cancel();
		}
		async function u() {
			let [e] = a;
			if (!o && e) {
				o = e;
				try {
					let { mountSignerApproval: i } = await Promise.resolve().then(() => (EN(), xN));
					if (o !== e) return;
					c(), s = i(r, {
						messages: t,
						locale: n,
						url: e.url,
						onCancel: () => l(e)
					});
				} catch (t) {
					if (i.error("the approval screen could not be shown", t), o !== e) return;
					l(e);
				}
			}
		}
		return {
			ask(e) {
				e.signal.aborted || (a.push(e), e.signal.addEventListener("abort", () => function(e) {
					a = a.filter((t) => t !== e), o === e && (o = null, a.length === 0 && c(), u());
				}(e), { once: !0 }), u());
			},
			destroy() {
				for (let e of [...a]) e.cancel();
			}
		};
	}({
		messages: g,
		locale: h,
		look: d,
		logger: p
	}) : null, b = y ? new wH({
		clientMetadata: {
			name: t,
			url: location.origin
		},
		permissions: ["get_public_key", ...e.permissions ?? []],
		onApprovalNeeded: y.ask,
		clientKeyProtection: function(e) {
			let t = nb(e?.databaseName, "databaseName"), n = nb(e?.additionalData, "additionalData"), r = globalThis.indexedDB, i = globalThis.crypto;
			if (r && i?.subtle) return function(e) {
				let t = nb(e.databaseName, "databaseName"), n = new TextEncoder().encode(nb(e.additionalData, "additionalData")), r = null, i = null, a = async () => {
					let n = e.indexedDB.open(t, ib);
					n.onupgradeneeded = () => {
						n.result.objectStoreNames.contains(ab) || n.result.createObjectStore(ab);
					};
					let r = await eb(n);
					return r.onversionchange = () => r.close(), r;
				}, o = async () => {
					let e = await a();
					try {
						let t = await eb(e.transaction(ab, "readonly").objectStore(ab).get(ob));
						return t instanceof CryptoKey ? t : null;
					} finally {
						e.close();
					}
				}, s = async () => {
					let t = await e.crypto.subtle.generateKey({
						name: "AES-GCM",
						length: 256
					}, !1, ["encrypt", "decrypt"]), n = await a();
					try {
						let e = n.transaction(ab, "readwrite"), r = e.objectStore(ab), i = tb(e), a = t, o = r.get(ob);
						return o.onsuccess = () => {
							o.result instanceof CryptoKey ? a = o.result : r.put(t, ob);
						}, await i, a;
					} finally {
						n.close();
					}
				}, c = () => r ??= o().then((e) => (e || (r = null), e), (e) => {
					throw r = null, e;
				});
				return {
					async seal(t) {
						if (!sb.test(t)) throw new b4("client_key_invalid", y4.clientKeyInvalid);
						let a = await (i ??= c().then((e) => e ?? s()).then((e) => (r = Promise.resolve(e), e)).catch((e) => {
							throw i = null, e;
						})), o = e.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), l = function(e) {
							let t = new Uint8Array(e.length / 2);
							for (let n = 0; n < t.length; n += 1) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
							return t;
						}(t);
						try {
							let t = await e.crypto.subtle.encrypt({
								name: "AES-GCM",
								iv: o,
								additionalData: n
							}, a, l);
							return {
								version: rb,
								iv: w6(o),
								ciphertext: w6(new Uint8Array(t))
							};
						} finally {
							l.fill(0);
						}
					},
					async unseal(t) {
						let r = await c();
						if (!r) throw new b4("client_key_protection_unavailable", y4.clientKeyProtectionUnavailable);
						let i = new Uint8Array(await e.crypto.subtle.decrypt({
							name: "AES-GCM",
							iv: T6(t.iv),
							additionalData: n
						}, r, T6(t.ciphertext)));
						try {
							if (i.length !== 32) throw new b4("client_key_invalid", y4.clientKeyInvalid);
							return E6(i);
						} finally {
							i.fill(0);
						}
					}
				};
			}({
				indexedDB: r,
				crypto: i,
				databaseName: t,
				additionalData: n
			});
		}(m.nip46ClientKeyProtection),
		storageKeys: m.storageKeys,
		logger: p
	}) : null, x = e.windowNostr ? function(e, t) {
		let n = e, r = () => {
			try {
				return n.nostr;
			} catch {}
		}, i = yW(r());
		Object.defineProperty(t, _W, {
			configurable: !0,
			value: () => i
		});
		try {
			Object.defineProperty(n, "nostr", {
				configurable: !0,
				enumerable: !0,
				get: () => t,
				set: (e) => {
					vW(e) || (i = e);
				}
			});
		} catch {}
		return {
			extensionHost: { get nostr() {
				return yW(r());
			} },
			uninstall() {
				if (r() === t) {
					if (i === void 0) {
						delete n.nostr;
						return;
					}
					Object.defineProperty(n, "nostr", {
						configurable: !0,
						enumerable: !0,
						writable: !0,
						value: i
					});
				}
			}
		};
	}(window, {
		async getPublicKey() {
			return await dt(), at();
		},
		async signEvent(e) {
			return await dt(), ct(e);
		}
	}) : null, S = n.includes("nip07") ? new xH(x?.extensionHost ?? window, p) : null, C = function() {
		let e = () => Promise.resolve().then(() => (S2(), v2)).catch(() => {
			throw new t4("codec-failed");
		});
		return {
			async encrypt(t, n, r) {
				let { encrypt: i } = await e();
				try {
					return i(t, n, r.logN, r.keySecurityByte);
				} catch {
					throw new t4("codec-failed");
				}
			},
			async decrypt(t, n, r = {}) {
				let i = w2(r.maxLogN), a = E2(t);
				if (!a) throw new t4("invalid-ncryptsec");
				if (a.logN > i) throw new t4("cost-too-high");
				let { decrypt: o } = await e();
				try {
					return o(t.trim(), n);
				} catch (e) {
					throw e instanceof RangeError ? new t4("codec-failed") : new t4("wrong-password");
				}
			}
		};
	}(), w = function(e) {
		if (typeof e.hkdfInfo != "string" || e.hkdfInfo.trim().length === 0) throw TypeError("Passkey unlock needs an hkdfInfo");
		let t = new TextEncoder().encode(e.hkdfInfo), n = () => e.isSecureContext && !!e.credentials && !!e.publicKeyCredential;
		async function r(n) {
			let r = await e.crypto.subtle.importKey("raw", n, "HKDF", !1, ["deriveKey"]);
			return e.crypto.subtle.deriveKey({
				name: "HKDF",
				hash: "SHA-256",
				salt: /* @__PURE__ */ new Uint8Array(),
				info: t
			}, r, {
				name: "AES-GCM",
				length: 256
			}, !1, ["encrypt", "decrypt"]);
		}
		async function i(t, n) {
			return r6(await e.credentials.get({ publicKey: {
				challenge: e.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)),
				rpId: e.rpId,
				allowCredentials: [{
					type: "public-key",
					id: t
				}],
				userVerification: "required",
				timeout: 12e4,
				extensions: { prf: { eval: { first: n } } }
			} }));
		}
		function a(t) {
			try {
				e.publicKeyCredential?.signalUnknownCredential?.({
					rpId: e.rpId,
					credentialId: t.credentialId
				})?.catch(() => {});
			} catch {}
		}
		return {
			async isSupported() {
				if (!n()) return !1;
				try {
					return (await e.publicKeyCredential?.getClientCapabilities?.())?.["extension:prf"] !== !1;
				} catch {
					return !0;
				}
			},
			async register({ pubkeyHex: t, userName: o, displayName: s, secretKey: c }) {
				if (!n()) return {
					ok: !1,
					error: "passkey_unsupported"
				};
				if (c.length !== 32) return {
					ok: !1,
					error: "passkey_failed"
				};
				let l = e.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)), u, d;
				try {
					let t = await e.credentials.create({ publicKey: {
						rp: {
							id: e.rpId,
							name: e.rpName
						},
						user: {
							id: e.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)),
							name: o,
							displayName: s
						},
						challenge: e.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)),
						pubKeyCredParams: [{
							type: "public-key",
							alg: -7
						}, {
							type: "public-key",
							alg: -257
						}],
						authenticatorSelection: {
							residentKey: "preferred",
							userVerification: "required"
						},
						timeout: 12e4,
						extensions: { prf: { eval: { first: l } } }
					} });
					if (!t) return {
						ok: !1,
						error: "passkey_failed",
						detail: "create:no-credential"
					};
					u = new Uint8Array(t.rawId), d = r6(t);
				} catch (e) {
					return a6("create", e);
				}
				let f = {
					version: 1,
					credentialId: e6(u),
					prfSalt: e6(l)
				};
				if (d === "disabled") return a({
					...f,
					iv: "",
					ciphertext: ""
				}), {
					ok: !1,
					error: "passkey_prf_unavailable",
					detail: "create:prf-disabled"
				};
				let p = d;
				if (!i6(p)) {
					try {
						p = await i(u, l);
					} catch (e) {
						return a({
							...f,
							iv: "",
							ciphertext: ""
						}), a6("get", e);
					}
					if (!i6(p)) return a({
						...f,
						iv: "",
						ciphertext: ""
					}), {
						ok: !1,
						error: "passkey_prf_unavailable",
						detail: `get:${p === "disabled" ? "prf-disabled" : "prf-missing"}`
					};
				}
				try {
					let n = await r(p), i = e.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), a = await e.crypto.subtle.encrypt({
						name: "AES-GCM",
						iv: i,
						additionalData: new TextEncoder().encode(t)
					}, n, c);
					return {
						ok: !0,
						record: {
							...f,
							iv: e6(i),
							ciphertext: e6(new Uint8Array(a))
						}
					};
				} catch {
					return a({
						...f,
						iv: "",
						ciphertext: ""
					}), {
						ok: !1,
						error: "passkey_failed",
						detail: "wrap:encrypt"
					};
				} finally {
					p.fill(0);
				}
			},
			async unlock(t, a) {
				if (!n()) return {
					ok: !1,
					error: "passkey_unsupported"
				};
				let o = t6(t.credentialId), s = t6(t.prfSalt), c = t6(t.iv), l = t6(t.ciphertext), u;
				if (!o || !s || !c || !l) return {
					ok: !1,
					error: "passkey_failed",
					detail: "record:invalid"
				};
				try {
					u = await i(o, s);
				} catch (e) {
					return a6("get", e);
				}
				if (!u || u === "disabled") return {
					ok: !1,
					error: "passkey_prf_unavailable",
					detail: `get:${u ? "prf-disabled" : "prf-missing"}`
				};
				try {
					let t = await r(u), n = await e.crypto.subtle.decrypt({
						name: "AES-GCM",
						iv: c,
						additionalData: new TextEncoder().encode(a)
					}, t, l), i = new Uint8Array(n);
					return i.length === 32 ? {
						ok: !0,
						secretKey: i
					} : (i.fill(0), {
						ok: !1,
						error: "passkey_failed"
					});
				} catch {
					return i6(u) ? {
						ok: !1,
						error: "passkey_failed",
						detail: "unwrap:prf-changed"
					} : {
						ok: !1,
						error: "passkey_prf_unavailable",
						detail: "get:prf-length"
					};
				} finally {
					u.fill(0);
				}
			},
			forget: a
		};
	}({
		credentials: navigator.credentials,
		crypto,
		publicKeyCredential: typeof PublicKeyCredential > "u" ? void 0 : PublicKeyCredential,
		isSecureContext,
		rpId: location.hostname,
		rpName: t,
		hkdfInfo: m.passkeyHkdfInfo
	}), T = null, E = function(e) {
		let { storage: t, storageKeys: n, record: r, nip46: i, nosskey: a } = e;
		if ("list" in r && e.forgetPreviousAccount) throw TypeError("createLoginSession cannot forget the previous account with a record that keeps a list of accounts");
		if (f4(n, "createLoginSession"), i && f4(i.storageKeys, "createLoginSession's Nip46Service"), i && !p4(i.storageKeys, n)) throw TypeError("createLoginSession and its Nip46Service need storageKeys with the same prefix");
		let o = e.nsec?.keyStorage;
		if (o && (f4(o.storageKeys, "createLoginSession's keyStorage"), !p4(o.storageKeys, n))) throw TypeError("createLoginSession and its keyStorage need storageKeys with the same prefix");
		let s = e.logger ?? globalThis.console, c = e.nsec, l = e.nip07?.service, u = e.nip07?.waitMs ?? 3e3, d = null, p = c ? c.keyStorage ?? new g4(t, n, s, {
			get value() {
				return d;
			},
			set: (e) => {
				d = e;
			}
		}) : null, m = c?.passkeyUnlock, h = p && new nH({
			storage: t,
			storageKeys: n,
			keyStorage: p,
			nip49Codec: c?.nip49Codec,
			passkeyUnlock: m,
			logger: s
		}), g = new tV({
			record: r,
			canReturn: E,
			logger: s
		}), _ = i && new lV({
			nip46: i,
			storage: t,
			store: g,
			forgetSaved: (e) => k("nip46", e),
			logger: s
		}), v = null, y = null, b = null, x = 0, S = new AbortController(), C = null, w = null, T = null;
		function E({ method: n, pubkey: r }) {
			switch (n) {
				case "nsec": return h?.has(r) ?? !1;
				case "nip46": try {
					return !!i && t.getItem(i.storageKeys.nip46Session(r)) !== null;
				} catch {
					return !1;
				}
				case "nip07": return !!l;
				case "nosskey": return !!a;
				case "npub": return !!e.npub;
			}
		}
		let ee = {
			...l ? { nip07: () => l.isAvailable() ? function(e) {
				let { getPublicKey: t, signEvent: n, nip44: r } = e;
				return {
					...typeof t == "function" ? { getPublicKey: async () => {
						let n;
						try {
							n = await t.call(e);
						} catch (e) {
							throw new iV({ cause: e });
						}
						let r = cV(n);
						if (!r) throw new iV({ cause: /* @__PURE__ */ Error("nip07_invalid_pubkey") });
						return r;
					} } : {},
					...typeof n == "function" ? { signEvent: n.bind(e) } : {},
					...r ? { nip44: r } : {}
				};
			}(l) : null } : {},
			..._ ? { nip46: (e) => _.getSigner(e) } : {},
			...a ? { nosskey: (e, t) => e.type !== "nosskey" || !e.isAuthenticated ? null : a.signer(e.pubkey, () => nV(g.current, e) && t()) } : {},
			...p ? {
				getSecretKey: (e) => function(e, t) {
					if (!t) return null;
					let n = (e) => !!e && s2(e).hex === t, r = e.getFromStore();
					if (n(r)) return r;
					let i = e.loadFromStorage(t);
					return n(i) ? i : null;
				}(p, e),
				createSecretKeySigner: c?.createSigner ?? fH
			} : {}
		}, D = {
			authState: g.state,
			signerProviders: ee
		};
		i?.setIdentityMismatchHandler((e) => {
			g.current.type === "nip46" && g.current.pubkey === e && me(!1);
		});
		function O() {
			x++, S.abort(), S = new AbortController(), _?.takeBack();
			let e = C;
			return C = null, e?.cancel(), T !== null && (T = null, a?.dismissApproval()), x;
		}
		function k(e, r, a = !1) {
			try {
				e === "nsec" && h ? h.forget(r) : e === "nsec" ? l6(t, n, r) || s.error("passkey record removal failed") : e === "nip46" && a && i?.logoutSavedSession ? i.logoutSavedSession(t, r) : e === "nip46" && i?.clearSavedSession(t, r);
			} catch (e) {
				s.error("saved credential removal failed", e);
			}
		}
		function A() {
			return g.currentLogin ?? (v ? {
				method: "nsec",
				pubkey: v.pubkey
			} : g.readRecord());
		}
		function j(e, t) {
			let n = [
				...g.currentLogin ? [g.currentLogin] : [],
				...v ? [{
					method: "nsec",
					pubkey: v.pubkey
				}] : [],
				...g.readList() ?? []
			].filter((n) => n.pubkey === t && n.method !== e).map(({ method: e }) => e);
			return [...new Set(n)];
		}
		async function M(t, n) {
			let { confirmKeyRemoval: r } = e;
			if (!r || !h?.has(n) || !j(t, n).includes("nsec")) return !0;
			try {
				return await r(n) === !0;
			} catch (e) {
				return s.error("the removal of a saved key could not be confirmed", e), !1;
			}
		}
		function N(t, n) {
			let r = A();
			r && (r.method === "nip46" && t !== "nip46" && i?.disconnect(), r.method === "nosskey" && a?.dismissApproval(), r.pubkey !== n && e.forgetPreviousAccount && k(r.method, r.pubkey));
			for (let e of j(t, n)) k(e, n);
			p?.setCurrentSecretKey(null), v = null, y = null;
		}
		function P(e, t) {
			return N(e, t), g.signIn(e, t, !0), {
				ok: !0,
				pubkey: t
			};
		}
		function F(e, t, n) {
			return N("nsec", t), p.setCurrentSecretKey(e), g.signIn("nsec", t, n ?? h.has(t)), {
				ok: !0,
				pubkey: t
			};
		}
		async function I(e, t, n, r) {
			try {
				let i = t === "none" && h.read(e.pubkey).mode === "unavailable" ? h.removeUnread(e.pubkey) : await h.save(e, t, n, r);
				if (i) return {
					ok: !1,
					error: i
				};
			} finally {
				e.secretKey.fill(0);
			}
			return r() ? F(e.nsec, e.pubkey, t !== "none" && void 0) : hH;
		}
		async function te(e, t) {
			let n = _;
			n.take(e);
			let r = await M("nip46", e);
			return t === x ? r ? (await n.save(), t === x ? (n.release(), P("nip46", e)) : hH) : (n.takeBack(), hH) : hH;
		}
		async function ne() {
			let e = C;
			!e && w !== x || (C = null, w = null, x++, _?.takeBack(), await e?.cancel());
		}
		function re(e) {
			return !h || h.has(e);
		}
		async function ie(t, n, r) {
			if (!l) return {
				status: "failed",
				error: "nip07_unsupported"
			};
			if (!l.isAvailable() && !await l.waitForExtension(u, { signal: S.signal })) return n() ? {
				status: "failed",
				error: "nip07_not_available"
			} : { status: "cancelled" };
			if (!n()) return { status: "cancelled" };
			let i = await l.authenticate({ timeoutMs: e.nip07?.restoreTimeoutMs ?? 3e3 });
			if (!n()) return { status: "cancelled" };
			if (!i.success) return {
				status: "failed",
				error: i.error ?? "nip07_auth_error"
			};
			let a = cV(i.pubkeyHex);
			return a ? a === t ? (P("nip07", t), {
				status: "restored",
				pubkey: t
			}) : (r || g.signOut(), {
				status: "failed",
				error: "identity_mismatch"
			}) : {
				status: "failed",
				error: "nip07_invalid_pubkey"
			};
		}
		async function L(e, n, r, a) {
			if (!i || !_) return {
				status: "failed",
				error: "nip46_unsupported"
			};
			let o = g.current, s = _.createClaim(() => n === x), c;
			try {
				c = await i.loadSavedSession(t, e);
			} catch (e) {
				return r() ? {
					status: "failed",
					...mH(e, "storage")
				} : { status: "cancelled" };
			}
			if (!r()) return { status: "cancelled" };
			if (!c || c.userPubkey !== e) return a || g.signOut(), {
				status: "failed",
				error: "nip46_session_missing"
			};
			try {
				await i.restoreSessionInBackground(c, {
					storage: t,
					pubkeyHex: e
				}, { claim: s.claim });
			} catch (e) {
				return r() ? (_.takeBack(), {
					status: "failed",
					...mH(e, "nip46_restore_failed")
				}) : { status: "cancelled" };
			}
			return r() ? (_.release(), N("nip46", e), i.bindSessionPersistence(t, e), g.signIn("nip46", e, !0), {
				status: "restored",
				pubkey: e
			}) : (s.done || _.dropLate(e, o), { status: "cancelled" });
		}
		async function ae(e, t, n, r) {
			if (!a) return {
				status: "failed",
				error: "nosskey_unsupported"
			};
			if (r) {
				T = t;
				try {
					let t = await a.readPublicKey(n, e);
					if (n() && t !== e) return {
						status: "failed",
						error: "identity_mismatch"
					};
				} catch (e) {
					return n() ? {
						status: "failed",
						...mH(e, "nosskey_failed")
					} : { status: "cancelled" };
				} finally {
					T === t && (T = null);
				}
				if (!n()) return { status: "cancelled" };
			}
			return P("nosskey", e), {
				status: "restored",
				pubkey: e
			};
		}
		function oe(e, t) {
			if (!h) return {
				status: "failed",
				error: "nsec_unsupported"
			};
			let n = h.read(e);
			switch (n.mode) {
				case "unavailable": return {
					status: "failed",
					error: "storage"
				};
				case "plain": return !i2(n.secretKey) || s2(n.secretKey).hex !== e ? (t || g.signOut(), {
					status: "failed",
					error: "identity_mismatch"
				}) : (F(n.secretKey, e), {
					status: "restored",
					pubkey: e
				});
				case "encrypted": return se({
					pubkey: e,
					unlock: "password",
					ncryptsec: n.ncryptsec
				}, t);
				case "passkey": return se({
					pubkey: e,
					unlock: "passkey",
					record: n.record
				}, t);
				case "none": return t ? {
					status: "failed",
					error: "account_not_found"
				} : (g.signOut(), { status: "signed-out" });
			}
		}
		function se(e, t) {
			return t ? y = e : v = e, {
				status: "locked",
				pubkey: e.pubkey,
				unlock: e.unlock
			};
		}
		function ce({ method: t, pubkey: n }, r, i) {
			let a = () => r === x;
			switch (t) {
				case "nip07": return ie(n, a, i);
				case "nip46": return L(n, r, a, i);
				case "nosskey": return ae(n, r, a, i);
				case "nsec": return oe(n, i);
				case "npub": return e.npub ? (P("npub", n), {
					status: "restored",
					pubkey: n
				}) : { status: "signed-out" };
			}
		}
		async function le(e, t, n) {
			let r = {
				attemptId: t,
				account: e
			};
			b = r;
			try {
				return await ce(e, t, n);
			} finally {
				b === r && (b = null);
			}
		}
		function ue() {
			return y ?? v;
		}
		function de(e, t, n) {
			if (!n()) return e.fill(0), hH;
			let r = ot(e);
			return e.fill(0), s2(r).hex === t ? g.changeElsewhere({
				method: "nsec",
				pubkey: t
			}) ? (he(), {
				ok: !1,
				error: "nothing_to_unlock"
			}) : F(r, t) : {
				ok: !1,
				error: "identity_mismatch"
			};
		}
		function fe(e, t = !1) {
			e === "nip46" && !_?.isTaken && i?.disconnect(), e === "nosskey" && T === null && a?.dismissApproval(), p?.setCurrentSecretKey(null), v = null, g.signOut(t);
		}
		function pe() {
			me(!0);
		}
		function me(e) {
			O(), y = null;
			let t = g.readRecord(), n = g.currentLogin, r = n?.pubkey || v?.pubkey || t?.pubkey, i = n?.method ?? (v ? "nsec" : t?.method), a = g.accountRecord !== null && (n !== null && !g.isCurrentKept || !!r && !!i && g.changeElsewhere({
				method: i,
				pubkey: r
			}) === "replaced");
			r && i && !a && (k(i, r, e), g.takeOffList(r)), fe(i, a);
		}
		function he() {
			y && g.changeElsewhere({
				method: "nsec",
				pubkey: y.pubkey
			}) && (y = null), b?.attemptId === x && g.changeElsewhere(b.account) && O();
			let e = g.currentLogin ? g.isCurrentKept ? g.currentLogin : null : v && {
				method: "nsec",
				pubkey: v.pubkey
			};
			e && g.changeElsewhere(e) && (y = null, fe(e.method, !0)), g.notifyAccounts();
		}
		let ge = g.accountRecord?.watch?.(he);
		return {
			session: g.state,
			accounts: g.accounts,
			authContext: D,
			loginWithNsec: async function(e, t, n = "") {
				if (!h) return {
					ok: !1,
					error: "nsec_unsupported"
				};
				let r = O(), i = () => r === x, a = e.trim(), o = u2(a), s;
				if (!o) return {
					ok: !1,
					error: "invalid_nsec"
				};
				try {
					s = a2(o);
				} catch {
					return o.fill(0), {
						ok: !1,
						error: "invalid_nsec"
					};
				}
				return I({
					nsec: a,
					secretKey: o,
					pubkey: s
				}, t, n, i);
			},
			loginWithNcryptsec: async function(e, t, n = "encrypted") {
				if (!h) return {
					ok: !1,
					error: "nsec_unsupported"
				};
				let r = c?.nip49Codec;
				if (!r) return {
					ok: !1,
					error: "nip49_unsupported"
				};
				let i = O(), a = () => i === x, o = e.trim(), s;
				try {
					s = await e4(r, o, t);
				} catch (e) {
					return a() ? {
						ok: !1,
						error: e instanceof t4 ? e.code : "codec-failed"
					} : hH;
				}
				let l = null;
				try {
					a() && (l = a2(s));
				} catch {
					return {
						ok: !1,
						error: "invalid-ncryptsec"
					};
				} finally {
					l === null && s.fill(0);
				}
				return l === null ? hH : I({
					nsec: ot(s),
					secretKey: s,
					pubkey: l,
					ncryptsec: o
				}, n, t, a);
			},
			loginWithNip07: async function() {
				if (!l) return {
					ok: !1,
					error: "nip07_unsupported"
				};
				let e = O();
				if (!l.isAvailable() && !await l.waitForExtension(u, { signal: S.signal })) return e === x ? {
					ok: !1,
					error: "nip07_not_available"
				} : hH;
				if (e !== x) return hH;
				let t = await l.authenticate();
				if (e !== x) return hH;
				if (!t.success) return {
					ok: !1,
					error: t.error ?? "nip07_auth_error"
				};
				let n = cV(t.pubkeyHex);
				return n ? !await M("nip07", n) || e !== x ? hH : P("nip07", n) : {
					ok: !1,
					error: "nip07_invalid_pubkey"
				};
			},
			loginWithBunker: async function(e) {
				if (!i || !_) return {
					ok: !1,
					error: "nip46_unsupported"
				};
				let t = O(), n = g.current, r = _.createClaim(() => t === x), a;
				try {
					a = await i.connect(e.trim(), void 0, {
						claim: r.claim,
						signal: S.signal
					});
				} catch (e) {
					return t === x ? {
						ok: !1,
						...mH(e, "nip46_connection_failed")
					} : hH;
				}
				return t === x ? te(a, t) : (r.done || _.dropLate(a, n), hH);
			},
			startNostrConnect: async function(e) {
				if (!i || !_) return {
					ok: !1,
					error: "nip46_unsupported"
				};
				let t = O();
				w = t;
				let n = g.current, r = _.createClaim(() => t === x), a;
				try {
					a = await i.startNostrConnect(e, void 0, { claim: r.claim });
				} catch (e) {
					return t === x ? {
						ok: !1,
						...mH(e, "nip46_connection_failed")
					} : hH;
				}
				if (t !== x) return await a.cancel(), hH;
				let o = a;
				C = o;
				let s = () => {
					C === o && (C = null);
				}, c = o.completion.then((e) => (s(), t === x ? te(e, t) : (r.done || _.dropLate(e, n), hH)), (e) => (s(), t === x ? {
					ok: !1,
					...mH(e, "nip46_connection_failed")
				} : hH));
				try {
					await o.ready;
				} catch (e) {
					return s(), t === x ? (await o.cancel(), {
						ok: !1,
						...mH(e, "nip46_connection_failed")
					}) : hH;
				}
				return t === x ? {
					uri: o.connectionUri,
					completion: c,
					cancel: async () => {
						let e = t === x && _.isTaken;
						(C === o || e) && await ne();
					}
				} : hH;
			},
			cancelNostrConnect: ne,
			loginWithNosskey: async function() {
				if (!a) return {
					ok: !1,
					error: "nosskey_unsupported"
				};
				let e = O(), t;
				T = e;
				try {
					t = await a.readPublicKey(() => e === x);
				} catch (t) {
					return e === x ? {
						ok: !1,
						...mH(t, "nosskey_failed")
					} : hH;
				} finally {
					T === e && (T = null);
				}
				return e !== x || !await M("nosskey", t) || e !== x ? hH : P("nosskey", t);
			},
			loginWithNpub: async function(t) {
				if (!e.npub) return {
					ok: !1,
					error: "npub_unsupported"
				};
				O();
				let n = function(e) {
					if (EV.test(e)) return { error: "npub_is_secret_key" };
					try {
						let t = it(e.trim().replace(/^nostr:/i, "")), n = t.type === "npub" ? t.data : t.type === "nprofile" ? t.data.pubkey : null;
						if (f(n)) return { pubkey: n };
					} catch {}
					return { error: "invalid_npub" };
				}(t);
				if ("error" in n) return {
					ok: !1,
					error: n.error
				};
				let { pubkey: r } = n, i = g.currentLogin?.pubkey === r;
				if (j("npub", r).some((e) => i || (e === "nsec" ? re(r) : E({
					method: e,
					pubkey: r
				})))) return {
					ok: !1,
					error: "account_can_sign"
				};
				let a = A();
				return e.forgetPreviousAccount && a?.method === "nsec" && a.pubkey !== r && re(a.pubkey) ? {
					ok: !1,
					error: "saved_key_exists"
				} : P("npub", r);
			},
			restore: async function() {
				let e = O();
				v = null, y = null;
				let t = g.readRecord();
				return t ? le(t, e, !1) : { status: "signed-out" };
			},
			switchAccount: async function(e) {
				let t = g.readAccounts().find((t) => t.pubkey === e);
				if (!t) return {
					status: "failed",
					error: "account_not_found"
				};
				let n = O();
				return y = null, g.currentLogin?.pubkey === e ? {
					status: "restored",
					pubkey: e
				} : v?.pubkey === e ? {
					status: "locked",
					pubkey: e,
					unlock: v.unlock
				} : le(t, n, !0);
			},
			removeAccount: function(e) {
				if ((g.currentLogin?.pubkey ?? v?.pubkey ?? g.readRecord()?.pubkey) === e) {
					pe();
					return;
				}
				let t = g.readAccounts().find((t) => t.pubkey === e);
				t && (O(), y = null, k(t.method, e, !0), g.takeOffList(e), g.notifyAccounts());
			},
			unlockWithPassword: async function(e) {
				let t = ue();
				if (t?.unlock !== "password") return {
					ok: !1,
					error: "nothing_to_unlock"
				};
				let n = c?.nip49Codec;
				if (!n) return {
					ok: !1,
					error: "nip49_unsupported"
				};
				let r = O(), i = () => r === x && ue() === t, a;
				try {
					a = await e4(n, t.ncryptsec, e);
				} catch (e) {
					return i() ? {
						ok: !1,
						error: e instanceof t4 ? e.code : "codec-failed"
					} : hH;
				}
				return de(a, t.pubkey, i);
			},
			unlockWithPasskey: async function() {
				let e = ue();
				if (e?.unlock !== "passkey") return {
					ok: !1,
					error: "nothing_to_unlock"
				};
				if (!m) return {
					ok: !1,
					error: "passkey_unsupported"
				};
				let t = O(), n = () => t === x && ue() === e, r = await m.unlock(e.record, e.pubkey);
				return r.ok ? de(r.secretKey, e.pubkey, n) : n() ? {
					ok: !1,
					error: r.error
				} : hH;
			},
			changeSecretKeyStorage: async function(e, { password: t = "", currentPassword: n, nsec: r } = {}) {
				if (!h || !p) return {
					ok: !1,
					error: "nsec_unsupported"
				};
				let i = g.current;
				if (i.type !== "nsec" || !i.isAuthenticated) return {
					ok: !1,
					error: "no_secret_key"
				};
				let { pubkey: a } = i, o = h.read(a);
				if (o.mode === "none" && e === "none") return { ok: !0 };
				if (e === "encrypted" && !C2(t)) return {
					ok: !1,
					error: "password_too_short"
				};
				let s = O(), l = () => s === x && nV(g.current, i), u = "changed_elsewhere", d = () => {
					if (!l()) return !1;
					let e = h.read(a);
					return e.mode === "unavailable" && (u = "storage"), function(e, t) {
						return e.mode === "plain" && t.mode === "plain" ? e.secretKey === t.secretKey : e.mode === "encrypted" && t.mode === "encrypted" ? e.ncryptsec === t.ncryptsec : e.mode === "passkey" && t.mode === "passkey" ? e.record.ciphertext === t.record.ciphertext : e.mode === t.mode;
					}(e, o) && g.changeElsewhere({
						method: "nsec",
						pubkey: a
					}) !== "replaced";
				}, f = () => l() ? {
					ok: !1,
					error: u
				} : hH, _ = await S3({
					pubkey: a,
					saved: o,
					nip49Codec: c?.nip49Codec,
					passkeyUnlock: m
				}, {
					currentPassword: n,
					nsec: r
				}, async (n) => {
					if (!d()) return f();
					let r = {
						nsec: ot(n),
						secretKey: n,
						pubkey: a,
						keySecurityByte: T3(o)
					}, i = await h.save(r, e, t, d);
					return i ? i === "cancelled" ? f() : {
						ok: !1,
						error: i
					} : l() ? (p.setCurrentSecretKey(r.nsec), g.setCurrentKept(e !== "none"), { ok: !0 }) : hH;
				});
				return _.ok ? _ : l() ? {
					ok: !1,
					error: _.error
				} : hH;
			},
			cancelLogin: function() {
				O(), y = null;
			},
			logout: pe,
			renewConnection: function() {
				i?.renewConnection();
			},
			createAuthService: function(e) {
				return new TV(D, {
					signal: e,
					expectedPubkey: g.current.pubkey
				});
			},
			readSaved: () => g.readRecord(),
			stopWatching: () => {
				ge?.();
			}
		};
	}({
		storage: localStorage,
		storageKeys: m.storageKeys,
		logger: p,
		...n.includes("nsec") ? { nsec: {
			nip49Codec: C,
			passkeyUnlock: w
		} } : {},
		...S ? { nip07: { service: S } } : {},
		...b ? { nip46: b } : {},
		...v ? { nosskey: v.port } : {},
		npub: n.includes("npub"),
		..._ ? {
			record: function(e) {
				let { storage: t, sessionKey: n, accountsKey: r, tab: i, events: a } = e;
				if (n === r) throw TypeError("createStorageLoginAccountRecord needs two different keys");
				let o = pH(t, n);
				function s() {
					try {
						return i?.storage.getItem(i.key) ?? null;
					} catch {
						return null;
					}
				}
				function c(e) {
					if (!i) return !1;
					try {
						return i.storage.setItem(i.key, e), !0;
					} catch {
						return !1;
					}
				}
				function l() {
					let e = function() {
						let e = t.getItem(r);
						try {
							let t = JSON.parse(e ?? "null");
							if (t?.version !== 1 || !Array.isArray(t.accounts)) return [];
							let n = /* @__PURE__ */ new Map();
							for (let e of t.accounts) {
								let t = tH(e);
								t && !n.has(t.pubkey) && n.set(t.pubkey, t);
							}
							return [...n.values()];
						} catch {
							return [];
						}
					}(), n = o.read();
					return n ? u(e, n) : e;
				}
				function u(e, t) {
					return e.some(({ pubkey: e }) => e === t.pubkey) ? e.map((e) => e.pubkey === t.pubkey ? t : e) : [...e, t];
				}
				function d(e) {
					e.length === 0 ? t.removeItem(r) : t.setItem(r, JSON.stringify({
						version: 1,
						accounts: e.map(({ method: e, pubkey: t }) => ({
							method: e,
							pubkey: t
						}))
					}));
				}
				return {
					list: l,
					read() {
						try {
							let e = s();
							if (e !== null) return f(e) ? l().find(({ pubkey: t }) => t === e) ?? null : null;
							let t = o.read();
							return t && c(t.pubkey), t;
						} catch {
							return null;
						}
					},
					write({ method: e, pubkey: t }, { listed: n = !0 } = {}) {
						let r = {
							method: e,
							pubkey: t
						}, i = c(t);
						if (n) {
							try {
								d(u(l(), r));
							} finally {
								o.write(r);
							}
							return;
						}
						let a = l().filter((e) => e.pubkey !== t);
						o.read()?.pubkey === t && o.clear(), d(a), i || o.clear();
					},
					clear({ thisTabOnly: e = !1 } = {}) {
						let t = s();
						if (c(gH), e) return;
						let n = o.read();
						!n || t !== null && t !== n.pubkey || (d(l()), o.clear());
					},
					remove(e) {
						let t = l(), n = o.read(), r = s();
						(r === e || r === null && n?.pubkey === e) && c(gH), n?.pubkey === e && o.clear(), d(t.filter((t) => t.pubkey !== e));
					},
					watch(e) {
						let i = (i) => {
							let { storageArea: a, key: o } = i;
							a === t && (o === null || o === r || o === n) && e();
						};
						return a?.addEventListener("storage", i), () => {
							a?.removeEventListener("storage", i);
						};
					}
				};
			}({
				storage: localStorage,
				sessionKey: m.session,
				accountsKey: m.accounts,
				tab: {
					storage: sessionStorage,
					key: m.tabAccount
				},
				events: window
			}),
			confirmKeyRemoval: (e) => T?.(e) ?? !0
		} : {
			record: pH(localStorage, m.session),
			forgetPreviousAccount: !0
		}
	}), ee = function(e, t, n) {
		let r = new g4(e, t, n, {
			value: null,
			set() {}
		});
		return (n) => function(e, t, n, r) {
			return u6(e, t, n, r).mode;
		}(e, t, n, r.readStoredKey(n));
	}(localStorage, m.storageKeys, p), D = !1, O = null, k = null, A = !1, j = null, M = null, N = null, P = null, F = null, I = null, te = !1, ne = 0, re, ie = c || u.length === 0 ? null : function(e) {
		let { relays: t, storage: n, storageKey: r, accounts: i, current: a, onFound: o } = e, s = /* @__PURE__ */ new Map(), c = null;
		function l() {
			let e = /* @__PURE__ */ new Map();
			try {
				for (let [t, i] of Object.entries(JSON.parse(n.getItem(r) ?? "{}"))) {
					let { name: n, picture: r, createdAt: a, checkedAt: o } = i;
					typeof a != "number" || typeof o != "number" || e.set(t, {
						profile: lU({
							name: n,
							picture: r
						}),
						createdAt: a,
						checkedAt: o
					});
				}
			} catch {}
			return e;
		}
		function u(e) {
			try {
				if (e.size === 0) return n.removeItem(r);
				n.setItem(r, JSON.stringify(Object.fromEntries([...e].map(([e, { profile: t, createdAt: n, checkedAt: r }]) => [e, {
					...t,
					createdAt: n,
					checkedAt: r
				}]))));
			} catch {}
		}
		function d(e, t) {
			if (s.set(e, t), t.createdAt === 0 || !i().some((t) => t.pubkey === e && t.kept)) return;
			let n = l();
			n.set(e, t), u(n);
		}
		function f({ createdAt: e, checkedAt: t }, n) {
			let r = Date.now() - t;
			return r >= 0 && r < (e === 0 ? 6e4 : n);
		}
		function p() {
			let e = c;
			c = null, e?.abort.abort();
		}
		return {
			async load(e, n = fU) {
				let r = function(e) {
					let [t, n] = [s.get(e), l().get(e)];
					return t && n ? t.checkedAt >= n.checkedAt ? t : n : t ?? n;
				}(e);
				return e === a() ? (r && f(r, n) || function(e, n) {
					if (c?.pubkey === e) return;
					p();
					let r = n ?? {
						profile: {},
						createdAt: 0,
						checkedAt: 0
					}, i, a = new AbortController(), s = {
						pubkey: e,
						abort: a,
						first: new Promise((e) => {
							i = e;
						})
					};
					c = s;
					let l = setTimeout(() => a.abort(), mU), u = !1;
					Promise.all(t.map(async (t) => {
						let n = await function(e, t, n) {
							return new Promise((r) => {
								let i, a = (e, t = null) => {
									n.removeEventListener("abort", o), i && (i.onopen = i.onmessage = i.onerror = i.onclose = null, i.close()), r({
										answered: e,
										event: t
									});
								}, o = () => a(!1);
								if (n.aborted) return o();
								n.addEventListener("abort", o);
								try {
									i = new WebSocket(e);
								} catch {
									return o();
								}
								i.onopen = () => {
									i.send(JSON.stringify([
										"REQ",
										"profile",
										{
											kinds: [0],
											authors: [t],
											limit: 1
										}
									]));
								}, i.onerror = i.onclose = o, i.onmessage = ({ data: e }) => {
									if (typeof e != "string" || e.length > hU) return o();
									try {
										let n = JSON.parse(e);
										if (!Array.isArray(n) || n[1] !== "profile") return;
										if (n[0] === "EOSE") a(!0);
										else if (n[0] === "CLOSED") o();
										else if (n[0] === "EVENT") {
											let e = yU(n[2], t);
											a(e !== null, e);
										}
									} catch {
										o();
									}
								};
							});
						}(t, e, a.signal);
						if (c !== s) return;
						u ||= n.answered;
						let { event: l } = n;
						if (!l || l.created_at <= r.createdAt) return;
						let f = vU(l.content);
						f && (r = {
							profile: f,
							createdAt: l.created_at,
							checkedAt: Date.now()
						}, d(e, r), i(f), o(e, f));
					})).then(() => {
						clearTimeout(l), c === s && (c = null, u && d(e, {
							...r,
							checkedAt: Date.now()
						})), i(r.profile);
					});
				}(e, r), r && r.createdAt > 0 ? r.profile : c?.pubkey === e ? c.first : {}) : r?.profile ?? {};
			},
			add({ pubkey: e, content: t, created_at: n }) {
				let r = vU(t);
				!r || e !== a() || (p(), d(e, {
					profile: r,
					createdAt: n,
					checkedAt: Date.now()
				}), o(e, r));
			},
			update() {
				c && c.pubkey !== a() && p();
				let e = i();
				for (let t of s.keys()) e.some((e) => e.pubkey === t) || s.delete(t);
				let t = l(), n = new Map([...t].filter(([t]) => e.some((e) => e.pubkey === t && e.kept)));
				n.size < t.size && u(n);
			},
			stop: p
		};
	}({
		relays: u,
		storage: localStorage,
		storageKey: m.profiles,
		accounts: () => E.accounts.value,
		current: () => E.session.value.isAuthenticated ? E.session.value.pubkey : null,
		onFound: function(e, t) {
			Ce(e, t), I?.showProfile(e, t), N?.screen?.showProfile(e, t);
		}
	});
	if (!ie) try {
		localStorage.removeItem(m.profiles);
	} catch {}
	let L = null, ae = {
		get value() {
			let e = E.session.value;
			return L?.from !== e && (L = {
				from: e,
				session: wW(e)
			}), L.session;
		},
		subscribe: (e) => E.session.subscribe(() => e(ae.value))
	}, oe = /* @__PURE__ */ new Map(), se = {
		get value() {
			return ce();
		},
		subscribe(e) {
			let t = ce();
			return oe.set(e, JSON.stringify(t)), e(t), () => {
				oe.delete(e);
			};
		}
	};
	function ce() {
		let e = E.session.value;
		return E.accounts.value.map(({ pubkey: t, method: n, kept: r }) => ({
			pubkey: t,
			method: n,
			current: e.isAuthenticated && e.pubkey === t,
			kept: r
		}));
	}
	function le() {
		if (oe.size === 0) return;
		let e = ce(), t = JSON.stringify(e);
		for (let [n, r] of [...oe]) r === t || !oe.has(n) || (oe.set(n, t), n(e));
	}
	let ue = E.accounts.subscribe(() => {
		ie?.update(), le();
	}), de = E.session.subscribe(() => {
		O = null, (N?.hide || P) && xe(), P && j?.isAdding && tt(), he(), F?.pubkey !== we()?.pubkey && (F = null), Te(), ie?.update();
		let { isAuthenticated: e, pubkey: t } = E.session.value, n = (n) => e && t === n;
		M && !n(M.pubkey) && M.abort.abort(), j?.created && !n(j.created) && tt(), I && e && ie && I.follow(t, ie.load(t)), le();
	});
	function fe() {
		return k ??= pe().finally(() => {
			A = !0;
		});
	}
	async function pe() {
		let { isAuthenticated: e, pubkey: t } = E.session.value;
		if (e) return {
			status: "restored",
			pubkey: t
		};
		let n = await E.restore();
		return n.status === "locked" && (O = {
			pubkey: n.pubkey,
			unlock: n.unlock
		}, Te()), n;
	}
	function me() {
		return ge(null);
	}
	function he() {
		let e = P;
		P = null, e?.destroy();
	}
	function ge(t, r = null) {
		if (D) return Promise.reject(iU());
		if (j) return j.promise;
		r ? N = null : xe(!0);
		let i = null, o, c, l = new Promise((e, t) => {
			o = e, c = t;
		}), u = w.isSupported().catch(() => !1), f = {
			promise: l,
			isAdding: r !== null,
			created: null,
			finish(t) {
				if (j !== f) return;
				j = null;
				let { isAuthenticated: n, pubkey: a } = E.session.value, s = n && a === f.created;
				s && (t = {
					ok: !0,
					pubkey: a
				}), !t.ok && A && E.cancelLogin(), r?.returned ? (N = r, P ??= i) : (he(), i?.destroy()), o(t), s && function(t) {
					try {
						e.onAccountCreated?.(t);
					} catch (e) {
						p.error("onAccountCreated failed", e);
					}
				}(a);
			}
		};
		j = f;
		let m = E.session.value.isAuthenticated, v = fe().then((e) => (!m && e.status === "restored" && E.session.value.isAuthenticated && f.finish({
			ok: !0,
			pubkey: E.session.value.pubkey
		}), t ?? O));
		return Promise.resolve().then(() => (aR(), _I)).then(async ({ mountDialog: t }) => {
			P && await Promise.race([Promise.all([v.catch(() => null), u]), new Promise((e) => {
				setTimeout(e, CW);
			})]), j === f && (he(), i = t(d, {
				methods: n,
				messages: g,
				locale: h,
				allowPlainStorage: e.allowPlainStorage ?? !1,
				ready: v,
				core: E,
				multipleAccounts: _,
				hasSavedKey: nt,
				savedKeyMode: ee,
				loadProfile: Se,
				nip07: S,
				nosskeySupported: isSecureContext && typeof PublicKeyCredential < "u" && !!navigator.credentials,
				nostrConnectRelays: s,
				passkeySupported: u,
				setKeyQuestion: (e) => {
					T = e;
				},
				onRemove: et,
				onCreated(e) {
					f.created = e;
				},
				publish: a === !1 ? null : async (e) => {
					if (!f.created) throw Error("no account was made here");
					await _e(f.created, e);
				},
				onBackToAccount: r && (() => {
					r.returned = "back", f.finish({
						ok: !1,
						error: "cancelled"
					});
				}),
				onFinish: f.finish
			}));
		}).catch((e) => {
			if (j === f) {
				if (r) {
					p.error("the login dialog could not be shown", e), r.returned = "failed", f.finish({
						ok: !1,
						error: "cancelled"
					});
					return;
				}
				j = null, he(), c(e);
			}
		}), l;
	}
	async function _e(e, t) {
		if (tw(t) || nw(t)) throw Error("the name is a key");
		let n = function(e) {
			return vS(e).slice(0, 50).join("").trim();
		}(t), { chooseRelays: r, publishAccount: i } = await Promise.resolve().then(() => (_R(), oR)), a = await E.createAuthService().getEventSigner(e);
		if (D) throw iU();
		let s = {
			pubkey: e,
			abort: new AbortController()
		};
		M?.abort.abort(), M = s;
		try {
			let e = await i({
				name: n,
				relays: r(o, yS(navigator.language) === "ja"),
				collectors: u,
				sign: (e) => a.signEvent(e),
				signal: s.abort.signal
			});
			e && ie?.add(e);
		} finally {
			M === s && (M = null);
		}
	}
	function ve() {
		if (D) return Promise.reject(iU());
		if (N) return N.promise;
		let e = {
			closed: !1,
			hide: null,
			screen: null,
			returned: null,
			promise: Promise.resolve().then(() => ye(e)).finally(() => {
				N === e && (N = null);
			})
		};
		return N = e, e.promise;
	}
	async function ye(e) {
		if (!e.closed) for (await fe(); !e.closed;) {
			if (j || !E.session.value.isAuthenticated) {
				await me();
				return;
			}
			if (!await be(e) || e.closed || (e.returned = null, await ge(null, e), !e.returned)) return;
		}
	}
	async function be(t) {
		let { mountAccount: n, createKeyExport: r } = await Promise.resolve().then(() => (vB(), ez)).catch((e) => {
			throw he(), e;
		}), i = E.session.value;
		if (t.closed || !i.isAuthenticated) return !1;
		let a = Se(i.pubkey, pU);
		return a.then((e) => {
			I?.showProfile(i.pubkey, e);
		}), new Promise((o) => {
			he();
			let s = n(d, {
				messages: g,
				locale: h,
				core: E,
				multipleAccounts: _,
				method: i.type,
				pubkey: i.pubkey,
				known: F?.pubkey === i.pubkey ? F.profile : {},
				profile: a,
				loadProfile: Se,
				savedKeyMode: ee,
				keyExport: i.type === "nsec" ? r({
					pubkey: i.pubkey,
					storage: localStorage,
					storageKeys: m.storageKeys,
					nip49Codec: C,
					passkeyUnlock: w,
					logger: p,
					isSignedIn: () => !D && E.session.value === i
				}) : null,
				passkeySupported: w.isSupported().catch(() => !1),
				allowPlainStorage: e.allowPlainStorage ?? !1,
				onRemove: et,
				returned: t.returned,
				onUseAnotherAccount: () => c(!0, !0),
				onClose: tt
			});
			t.screen = s, t.hide = (e) => c(!1, e);
			function c(e, n) {
				t.hide && (t.hide = t.screen = null, n ? P = s : s.destroy(), o(e));
			}
		});
	}
	function xe(e = !1) {
		let t = N;
		t && (N = null, t.closed = !0, t.hide?.(e));
	}
	async function Se(e, t) {
		let n = await (c ? uU(c, e, p) : ie?.load(e, t)) ?? {};
		return (n.name || n.picture) && Ce(e, n), n;
	}
	function Ce(e, t) {
		we()?.pubkey === e && (F = {
			pubkey: e,
			profile: t
		});
	}
	function we() {
		let { isAuthenticated: e, pubkey: t } = E.session.value;
		return D ? null : e ? {
			pubkey: t,
			locked: !1
		} : O && {
			pubkey: O.pubkey,
			locked: !0
		};
	}
	function Te() {
		let e = we();
		I?.show(e), i && e && !te && (te = !0, Ee(i).catch((e) => {
			p.error("the account button could not be shown", e);
		}));
	}
	async function Ee({ position: e, target: t, showName: n }) {
		let { mountAccountButton: r } = await Promise.resolve().then(() => (EB(), yB)).catch((e) => {
			throw function() {
				te = !1, clearTimeout(re);
				let e = SW[ne++];
				e !== void 0 && !D && (re = setTimeout(Te, e));
			}(), e;
		});
		t === null && !document.body && await new Promise((e) => {
			document.addEventListener("DOMContentLoaded", e, { once: !0 });
		}), !D && (I = r(d, t, {
			messages: g,
			locale: h,
			position: e,
			showName: n,
			loadProfile: Se,
			onOpen: () => {
				ve().catch((e) => {
					p.error("the account could not be shown", e);
				});
			}
		}), I.show(we()));
	}
	function et(e) {
		O?.pubkey === e && (O = null), E.removeAccount(e), Te();
	}
	function tt() {
		xe(), j?.finish({
			ok: !1,
			error: "cancelled"
		}), he();
	}
	function nt() {
		let e = O?.pubkey ?? E.session.value.pubkey, { secretKey: t, passkeyUnlock: n } = m.storageKeys;
		try {
			return e !== "" && [t(e), n(e)].some((e) => localStorage.getItem(e) !== null);
		} catch {
			return !0;
		}
	}
	async function rt() {
		if (await fe(), D) throw iU();
		if (!E.session.value.isAuthenticated) throw new rU("not_logged_in");
	}
	async function at() {
		return await rt(), E.session.value.pubkey;
	}
	async function st(e) {
		await rt();
		let t = E.session.value;
		if (t.type === "npub") throw new rU("read_only");
		try {
			return await e(await E.createAuthService().getEventSigner());
		} catch (e) {
			let n = E.session.value;
			throw aU(e, n.isAuthenticated ? rV(n, t) ? null : "session_changed" : "not_logged_in");
		}
	}
	function ct(e) {
		return st((t) => t.signEvent(e));
	}
	function lt({ nip44: e }) {
		if (!e) throw new dV("unsupported");
		return e;
	}
	let ut = {
		encrypt: (e, t) => st(async (n) => lt(n).encrypt(e, t)),
		decrypt: (e, t) => st(async (n) => lt(n).decrypt(e, t))
	};
	async function dt() {
		await fe(), E.session.value.isAuthenticated || await me();
	}
	let ft = () => {
		document.visibilityState === "visible" && E.renewConnection();
	};
	return b && document.addEventListener("visibilitychange", ft), i && fe().catch((e) => {
		p.error("the last login could not be restored", e);
	}), {
		session: ae,
		accounts: se,
		restore: fe,
		open: me,
		openAccount: ve,
		switchAccount: async function(e) {
			if (D) throw iU();
			if (await fe(), D) return {
				ok: !1,
				error: "cancelled"
			};
			tt();
			let t = await E.switchAccount(e);
			switch (t.status) {
				case "restored": return {
					ok: !0,
					pubkey: e
				};
				case "locked": return !D && !j ? ge({
					pubkey: e,
					unlock: t.unlock
				}) : (E.cancelLogin(), {
					ok: !1,
					error: "cancelled"
				});
				case "failed": return {
					ok: !1,
					error: t.error,
					cause: t.cause
				};
				default: return {
					ok: !1,
					error: "cancelled"
				};
			}
		},
		removeAccount: et,
		close: tt,
		getPublicKey: at,
		signEvent: ct,
		nip44: ut,
		logout: function() {
			O = null, E.logout();
		},
		destroy() {
			D || (tt(), D = !0, M?.abort.abort(), E.cancelLogin(), de(), ue(), E.stopWatching(), document.removeEventListener("visibilitychange", ft), clearTimeout(re), ie?.stop(), I?.destroy(), x?.uninstall(), v?.destroy(), y?.destroy(), b?.disconnect());
		},
		core: E
	};
}
export { TW as createKeytten };

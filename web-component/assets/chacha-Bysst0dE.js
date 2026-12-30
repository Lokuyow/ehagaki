function e(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var t = (e) => e ? `"${e}" ` : "";
function n(e, n = "") {
	if (typeof e != "boolean") throw TypeError(t(n) + "expected boolean, got type=" + typeof e);
	return e;
}
function r(e, n = "") {
	if (typeof e != "number") throw TypeError(t(n) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(t(n) + "expected integer >= 0, got " + e);
	return e;
}
function i(n, i, a = "") {
	if (e(n) && (i === void 0 || n.length === i)) return n;
	i !== void 0 && r(i, "length");
	let o = e(n), s = i === void 0 ? "" : ` of length ${i}`, c = o ? `length=${n.length}` : `type=${typeof n}`, l = t(a) + "expected Uint8Array" + s + ", got " + c;
	throw o ? RangeError(l) : TypeError(l);
}
var a = (e, t) => {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
};
function o(e, t = !0) {
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function s(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function c(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
var l = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function u(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
var d = l ? (e) => e : function(e) {
	for (let t = 0; t < e.length; t++) e[t] = u(e[t]);
	return e;
};
function f(e, t) {
	if (function(e, t) {
		return !e.byteLength || !t.byteLength ? !1 : e.buffer === t.buffer && e.byteOffset < t.byteOffset + t.byteLength && t.byteOffset < e.byteOffset + e.byteLength;
	}(e, t) && e.byteOffset < t.byteOffset) throw Error("complex overlap of input and output is not supported");
}
function p(e, t) {
	if (e = i(e), t = i(t), e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var m = (t, n) => {
	function r(r, ...a) {
		i(r, void 0, "key"), t.nonceLength !== void 0 && i(a[0], t.varSizeNonce ? void 0 : t.nonceLength, "nonce");
		let o = t.tagLength, s = t.nonceLength === void 0 ? 0 : 1;
		if (!t.withAAD) {
			for (let t = s; t < a.length; t++) if (e(a[t])) throw Error("AAD not supported");
		}
		t.withAAD && a[s] !== void 0 && i(a[s], void 0, "AAD");
		let c = n(r, ...a), l = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				i(t, void 0, "output");
			}
		}, u = !1;
		return {
			encrypt(e, t) {
				if (u) throw Error("cannot encrypt() twice with same key + nonce");
				return u = !0, i(e, void 0, "data"), l(c.encrypt.length, t), c.encrypt(e, t);
			},
			decrypt(e, t) {
				if (i(e, void 0, "data"), o && e.length < o) throw Error("\"ciphertext\" expected length >= tagLength=" + o);
				return l(c.decrypt.length, t), c.decrypt(e, t);
			}
		};
	}
	return Object.assign(r, t), r;
};
function h(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (i(t, e, "output"), n && !g(t)) throw Error("invalid output, must be aligned");
	return t;
}
function g(e) {
	return e.byteOffset % 4 == 0;
}
function _(e) {
	return Uint8Array.from(i(e));
}
var v = (e) => Uint8Array.from(e.split(""), (e) => e.charCodeAt(0)), y = /* @__PURE__ */ d(s(v("expand 16-byte k"))), b = /* @__PURE__ */ d(s(v("expand 32-byte k")));
function x(e, t) {
	return e << t | e >>> 32 - t;
}
var S = 2 ** 32 - 1, C = /* @__PURE__ */ Uint32Array.of();
function w(e, t, n, r, i, a, o, c) {
	let u = i.length, f = /* @__PURE__ */ new Uint8Array(64), p = s(f), m = l && g(i) && g(a), h = m ? s(i) : C, _ = m ? s(a) : C;
	if (l) for (let s = 0; s < u; o++) {
		if (e(t, n, r, p, o, c), o >= S) throw Error("arx: counter overflow");
		let l = Math.min(64, u - s);
		if (m && l === 64) {
			let e = s / 4;
			if (s % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < 16; t++) n = e + t, _[n] = h[n] ^ p[t];
			s += 64;
		} else {
			for (let e = 0, t; e < l; e++) t = s + e, a[t] = i[t] ^ f[e];
			s += l;
		}
	}
	else for (let s = 0; s < u; o++) {
		if (e(t, n, r, p, o, c), d(p), o >= S) throw Error("arx: counter overflow");
		let l = Math.min(64, u - s);
		for (let e = 0, t; e < l; e++) t = s + e, a[t] = i[t] ^ f[e];
		s += l;
	}
}
function T(e, t) {
	let { allowShortKeys: o, extendNonceFn: u, counterLength: p, counterRight: m, rounds: v } = function(e, t) {
		return a(e, "defaults"), a(t, "opts"), Object.assign(e, t);
	}({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, t);
	if (typeof e != "function") throw Error("core must be a function");
	return r(p), r(v), n(m), n(o), (t, n, a, x, C = 0) => {
		i(t, void 0, "key"), i(n, void 0, "nonce"), i(a, void 0, "data");
		let T = a.length, E = x !== void 0;
		if (x = h(T, x, !1), E && f(a, x), r(C), C < 0 || C >= S) throw Error("arx: counter overflow");
		let D = [], O = t.length, k, A;
		if (O === 32) D.push(k = _(t)), A = b;
		else if (O === 16 && o) (k = /* @__PURE__ */ new Uint8Array(32)).set(t), k.set(t, 16), A = y, D.push(k);
		else throw i(t, 32, "arx key"), Error("invalid key size");
		l && g(n) || D.push(n = _(n));
		let j = s(k);
		if (u) {
			if (n.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			let e = n.subarray(0, 16);
			if (l) u(A, j, s(e), j);
			else {
				let t = d(Uint32Array.from(A));
				u(t, j, s(e), j), c(t), d(j);
			}
			n = n.subarray(16);
		} else l || d(j);
		let M = 16 - p;
		if (M !== n.length) throw Error(`arx: nonce must be ${M} or 16 bytes`);
		if (M !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(n, m ? 0 : 12 - n.length), n = e, D.push(n);
		}
		let N = d(s(n));
		try {
			return w(e, A, j, N, a, x, C, v), x;
		} finally {
			c(...D);
		}
	};
}
function E(e, t) {
	return e[t++] & 255 | (e[t++] & 255) << 8;
}
var D = class {
	blockLen = 16;
	outputLen = 16;
	buffer = /* @__PURE__ */ new Uint8Array(16);
	r = /* @__PURE__ */ new Uint16Array(10);
	h = /* @__PURE__ */ new Uint16Array(10);
	pad = /* @__PURE__ */ new Uint16Array(8);
	pos = 0;
	finished = !1;
	destroyed = !1;
	constructor(e) {
		e = _(i(e, 32, "key"));
		let t = E(e, 0), n = E(e, 2), r = E(e, 4), a = E(e, 6), o = E(e, 8), s = E(e, 10), c = E(e, 12), l = E(e, 14);
		this.r[0] = t & 8191, this.r[1] = (t >>> 13 | n << 3) & 8191, this.r[2] = (n >>> 10 | r << 6) & 7939, this.r[3] = (r >>> 7 | a << 9) & 8191, this.r[4] = (a >>> 4 | o << 12) & 255, this.r[5] = o >>> 1 & 8190, this.r[6] = (o >>> 14 | s << 2) & 8191, this.r[7] = (s >>> 11 | c << 5) & 8065, this.r[8] = (c >>> 8 | l << 8) & 8191, this.r[9] = l >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = E(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = E(e, t + 0), _ = E(e, t + 2), v = E(e, t + 4), y = E(e, t + 6), b = E(e, t + 8), x = E(e, t + 10), S = E(e, t + 12), C = E(e, t + 14), w = i[0] + (g & 8191), T = i[1] + ((g >>> 13 | _ << 3) & 8191), D = i[2] + ((_ >>> 10 | v << 6) & 8191), O = i[3] + ((v >>> 7 | y << 9) & 8191), k = i[4] + ((y >>> 4 | b << 12) & 8191), A = i[5] + (b >>> 1 & 8191), j = i[6] + ((b >>> 14 | x << 2) & 8191), M = i[7] + ((x >>> 11 | S << 5) & 8191), N = i[8] + ((S >>> 8 | C << 8) & 8191), P = i[9] + (C >>> 5 | r), F = 0, I = F + w * o + 5 * h * T + 5 * m * D + 5 * p * O + 5 * f * k;
		F = I >>> 13, I &= 8191, I += 5 * d * A + 5 * u * j + 5 * l * M + 5 * c * N + 5 * s * P, F += I >>> 13, I &= 8191;
		let L = F + w * s + T * o + 5 * h * D + 5 * m * O + 5 * p * k;
		F = L >>> 13, L &= 8191, L += 5 * f * A + 5 * d * j + 5 * u * M + 5 * l * N + 5 * c * P, F += L >>> 13, L &= 8191;
		let R = F + w * c + T * s + D * o + 5 * h * O + 5 * m * k;
		F = R >>> 13, R &= 8191, R += 5 * p * A + 5 * f * j + 5 * d * M + 5 * u * N + 5 * l * P, F += R >>> 13, R &= 8191;
		let z = F + w * l + T * c + D * s + O * o + 5 * h * k;
		F = z >>> 13, z &= 8191, z += 5 * m * A + 5 * p * j + 5 * f * M + 5 * d * N + 5 * u * P, F += z >>> 13, z &= 8191;
		let B = F + w * u + T * l + D * c + O * s + k * o;
		F = B >>> 13, B &= 8191, B += 5 * h * A + 5 * m * j + 5 * p * M + 5 * f * N + 5 * d * P, F += B >>> 13, B &= 8191;
		let V = F + w * d + T * u + D * l + O * c + k * s;
		F = V >>> 13, V &= 8191, V += A * o + 5 * h * j + 5 * m * M + 5 * p * N + 5 * f * P, F += V >>> 13, V &= 8191;
		let H = F + w * f + T * d + D * u + O * l + k * c;
		F = H >>> 13, H &= 8191, H += A * s + j * o + 5 * h * M + 5 * m * N + 5 * p * P, F += H >>> 13, H &= 8191;
		let U = F + w * p + T * f + D * d + O * u + k * l;
		F = U >>> 13, U &= 8191, U += A * c + j * s + M * o + 5 * h * N + 5 * m * P, F += U >>> 13, U &= 8191;
		let W = F + w * m + T * p + D * f + O * d + k * u;
		F = W >>> 13, W &= 8191, W += A * l + j * c + M * s + N * o + 5 * h * P, F += W >>> 13, W &= 8191;
		let G = F + w * h + T * m + D * p + O * f + k * d;
		F = G >>> 13, G &= 8191, G += A * u + j * l + M * c + N * s + P * o, F += G >>> 13, G &= 8191, F = (F << 2) + F | 0, F = F + I | 0, I = F & 8191, F >>>= 13, L += F, i[0] = I, i[1] = L, i[2] = R, i[3] = z, i[4] = B, i[5] = V, i[6] = H, i[7] = U, i[8] = W, i[9] = G;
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
		c(n);
	}
	update(e) {
		o(this), i(e), e = _(e);
		let { buffer: t, blockLen: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(n - this.pos, r - i);
			if (a === n) for (; n <= r - i; i += n) this.process(e, i);
			else t.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		this.destroyed = !0, c(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		o(this), function(e, t) {
			i(e, void 0, "output");
			let n = t.outputLen;
			if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
		}(e, this), this.finished = !0;
		let { buffer: t, h: n } = this, { pos: r } = this;
		if (r) {
			for (t[r++] = 1; r < 16; r++) t[r] = 0;
			this.process(t, 0, !0);
		}
		this.finalize();
		let a = 0;
		for (let t = 0; t < 8; t++) e[a++] = n[t] >>> 0, e[a++] = n[t] >>> 8;
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
}, O = /* @__PURE__ */ function(e, t, n) {
	let r = t, i = (() => []), a = (e, t) => r(t, ...i(e)).update(e).digest(), o = r(new Uint8Array(e), ...i(/* @__PURE__ */ new Uint8Array()));
	return a.outputLen = o.outputLen, a.blockLen = o.blockLen, a.create = (e, ...t) => r(e, ...t), a;
}(32, (e) => new D(e));
function k(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = n[0], y = n[1], b = n[2], S = o, C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = i, F = v, I = y, L = b;
	for (let e = 0; e < a; e += 2) S = S + E | 0, P = x(P ^ S, 16), A = A + P | 0, E = x(E ^ A, 12), S = S + E | 0, P = x(P ^ S, 8), A = A + P | 0, E = x(E ^ A, 7), C = C + D | 0, F = x(F ^ C, 16), j = j + F | 0, D = x(D ^ j, 12), C = C + D | 0, F = x(F ^ C, 8), j = j + F | 0, D = x(D ^ j, 7), w = w + O | 0, I = x(I ^ w, 16), M = M + I | 0, O = x(O ^ M, 12), w = w + O | 0, I = x(I ^ w, 8), M = M + I | 0, O = x(O ^ M, 7), T = T + k | 0, L = x(L ^ T, 16), N = N + L | 0, k = x(k ^ N, 12), T = T + k | 0, L = x(L ^ T, 8), N = N + L | 0, k = x(k ^ N, 7), S = S + D | 0, L = x(L ^ S, 16), M = M + L | 0, D = x(D ^ M, 12), S = S + D | 0, L = x(L ^ S, 8), M = M + L | 0, D = x(D ^ M, 7), C = C + O | 0, P = x(P ^ C, 16), N = N + P | 0, O = x(O ^ N, 12), C = C + O | 0, P = x(P ^ C, 8), N = N + P | 0, O = x(O ^ N, 7), w = w + k | 0, F = x(F ^ w, 16), A = A + F | 0, k = x(k ^ A, 12), w = w + k | 0, F = x(F ^ w, 8), A = A + F | 0, k = x(k ^ A, 7), T = T + E | 0, I = x(I ^ T, 16), j = j + I | 0, E = x(E ^ j, 12), T = T + E | 0, I = x(I ^ T, 8), j = j + I | 0, E = x(E ^ j, 7);
	let R = 0;
	r[R++] = o + S | 0, r[R++] = s + C | 0, r[R++] = c + w | 0, r[R++] = l + T | 0, r[R++] = u + E | 0, r[R++] = d + D | 0, r[R++] = f + O | 0, r[R++] = p + k | 0, r[R++] = m + A | 0, r[R++] = h + j | 0, r[R++] = g + M | 0, r[R++] = _ + N | 0, r[R++] = i + P | 0, r[R++] = v + F | 0, r[R++] = y + I | 0, r[R++] = b + L | 0;
}
var A = /* @__PURE__ */ T(k, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), j = /* @__PURE__ */ T(k, {
	counterRight: !1,
	counterLength: 8,
	extendNonceFn: function(e, t, n, r) {
		let i = l ? e : d(e.slice(0, 4)), a = l ? t : d(t.slice(0, 8)), o = l ? n : d(n.slice(0, 4)), s = /* @__PURE__ */ new Uint32Array(16);
		k(i, a, o.subarray(1), s, o[0]);
		let u = 0;
		r[u++] = s[0] - i[0] | 0, r[u++] = s[1] - i[1] | 0, r[u++] = s[2] - i[2] | 0, r[u++] = s[3] - i[3] | 0, r[u++] = s[12] - o[0] | 0, r[u++] = s[13] - o[1] | 0, r[u++] = s[14] - o[2] | 0, r[u++] = s[15] - o[3] | 0, d(r), l || c(i, a, o), c(s);
	},
	allowShortKeys: !1
}), M = /* @__PURE__ */ new Uint8Array(16), N = (e, t) => {
	e.update(t);
	let n = t.length % 16;
	n && e.update(M.subarray(n));
}, P = /* @__PURE__ */ new Uint8Array(32);
function F(e, t, a, o, s) {
	s !== void 0 && i(s, void 0, "AAD");
	let l = e(t, a, P), u = function(e, t, i) {
		r(e), r(t), n(i);
		let a = /* @__PURE__ */ new Uint8Array(16), o = new DataView(a.buffer, a.byteOffset, a.byteLength);
		return o.setBigUint64(0, BigInt(t), i), o.setBigUint64(8, BigInt(e), i), a;
	}(o.length, s ? s.length : 0, !0), d = O.create(l);
	s && N(d, s), N(d, o), d.update(u);
	let f = d.digest();
	return c(l, u), f;
}
var I = /* @__PURE__ */ m({
	blockSize: 64,
	nonceLength: 24,
	tagLength: 16,
	withAAD: !0
}, /* @__PURE__ */ ((e) => (t, n, r) => ({
	encrypt(i, a) {
		let o = i.length;
		(a = h(o + 16, a, !1)).set(i);
		let s = a.subarray(0, -16);
		e(t, n, s, s, 1);
		let l = F(e, t, n, s, r);
		return a.set(l, o), c(l), a;
	},
	decrypt(i, a) {
		a = h(i.length - 16, a, !1);
		let o = i.subarray(0, -16), s = i.subarray(-16), l = F(e, t, n, o, r);
		if (!p(s, l)) throw c(l), Error("invalid tag");
		return a.set(i.subarray(0, -16)), e(t, n, a, a, 1), c(l), a;
	}
}))(j));
export { f as a, h as c, d, s as f, c as i, g as l, I as n, _ as o, m as p, i as r, p as s, A as t, l as u };

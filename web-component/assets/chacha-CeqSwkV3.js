function e(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function t(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function n(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function r(t, n, r = "") {
	let i = e(t), a = t?.length, o = n !== void 0;
	if (!i || o && a !== n) {
		let e = r && `"${r}" `, s = o ? ` of length ${n}` : "", c = i ? `length=${a}` : `type=${typeof t}`;
		throw Error(e + "expected Uint8Array" + s + ", got " + c);
	}
	return t;
}
function i(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function a(e, t) {
	r(e, void 0, "output");
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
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
var l = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function u(e, t) {
	return e.buffer === t.buffer && e.byteOffset < t.byteOffset + t.byteLength && t.byteOffset < e.byteOffset + e.byteLength;
}
function d(e, t) {
	if (u(e, t) && e.byteOffset < t.byteOffset) throw Error("complex overlap of input and output is not supported");
}
function f(e, t) {
	if (typeof t != "object" || !t) throw Error("options must be defined");
	return Object.assign(e, t);
}
function p(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var m = (e, t) => {
	function n(n, ...i) {
		if (r(n, void 0, "key"), !l) throw Error("Non little-endian hardware is not yet supported");
		if (e.nonceLength !== void 0) {
			let t = i[0];
			r(t, e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
		}
		let a = e.tagLength;
		a && i[1] !== void 0 && r(i[1], void 0, "AAD");
		let o = t(n, ...i), s = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				r(t, void 0, "output");
			}
		}, c = !1;
		return {
			encrypt(e, t) {
				if (c) throw Error("cannot encrypt() twice with same key + nonce");
				return c = !0, r(e), s(o.encrypt.length, t), o.encrypt(e, t);
			},
			decrypt(e, t) {
				if (r(e), a && e.length < a) throw Error("\"ciphertext\" expected length bigger than tagLength=" + a);
				return s(o.decrypt.length, t), o.decrypt(e, t);
			}
		};
	}
	return Object.assign(n, e), n;
};
function h(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (t.length !== e) throw Error("\"output\" expected Uint8Array of length " + e + ", got: " + t.length);
	if (n && !_(t)) throw Error("invalid output, must be aligned");
	return t;
}
function g(e, n, r) {
	t(r);
	let i = /* @__PURE__ */ new Uint8Array(16), a = c(i);
	return a.setBigUint64(0, BigInt(n), r), a.setBigUint64(8, BigInt(e), r), i;
}
function _(e) {
	return e.byteOffset % 4 == 0;
}
function v(e) {
	return Uint8Array.from(e);
}
var y = (e) => Uint8Array.from(e.split(""), (e) => e.charCodeAt(0)), b = y("expand 16-byte k"), x = y("expand 32-byte k"), S = o(b), C = o(x);
function w(e, t) {
	return e << t | e >>> 32 - t;
}
function T(e) {
	return e.byteOffset % 4 == 0;
}
var E = 64, D = 16, O = 2 ** 32 - 1, k = Uint32Array.of();
function A(e, t, n, r, i, a, s, c) {
	let l = i.length, u = new Uint8Array(E), d = o(u), f = T(i) && T(a), p = f ? o(i) : k, m = f ? o(a) : k;
	for (let o = 0; o < l; s++) {
		if (e(t, n, r, d, s, c), s >= O) throw Error("arx: counter overflow");
		let h = Math.min(E, l - o);
		if (f && h === E) {
			let e = o / 4;
			if (o % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < D; t++) n = e + t, m[n] = p[n] ^ d[t];
			o += E;
		} else {
			for (let e = 0, t; e < h; e++) t = o + e, a[t] = i[t] ^ u[e];
			o += h;
		}
	}
}
function j(e, i) {
	let { allowShortKeys: a, extendNonceFn: c, counterLength: l, counterRight: u, rounds: d } = f({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, i);
	if (typeof e != "function") throw Error("core must be a function");
	return n(l), n(d), t(u), t(a), (t, i, f, p, m = 0) => {
		r(t, void 0, "key"), r(i, void 0, "nonce"), r(f, void 0, "data");
		let h = f.length;
		if (p === void 0 && (p = new Uint8Array(h)), r(p, void 0, "output"), n(m), m < 0 || m >= O) throw Error("arx: counter overflow");
		if (p.length < h) throw Error(`arx: output (${p.length}) is shorter than data (${h})`);
		let g = [], _ = t.length, y, b;
		if (_ === 32) g.push(y = v(t)), b = C;
		else if (_ === 16 && a) y = /* @__PURE__ */ new Uint8Array(32), y.set(t), y.set(t, 16), b = S, g.push(y);
		else throw r(t, 32, "arx key"), Error("invalid key size");
		T(i) || g.push(i = v(i));
		let x = o(y);
		if (c) {
			if (i.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			c(b, x, o(i.subarray(0, 16)), x), i = i.subarray(16);
		}
		let w = 16 - l;
		if (w !== i.length) throw Error(`arx: nonce must be ${w} or 16 bytes`);
		if (w !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(i, u ? 0 : 12 - i.length), i = e, g.push(i);
		}
		let E = o(i);
		return A(e, b, x, E, f, p, m, d), s(...g), p;
	};
}
function M(e, t) {
	return e[t++] & 255 | (e[t++] & 255) << 8;
}
var N = class {
	blockLen = 16;
	outputLen = 16;
	buffer = /* @__PURE__ */ new Uint8Array(16);
	r = /* @__PURE__ */ new Uint16Array(10);
	h = /* @__PURE__ */ new Uint16Array(10);
	pad = /* @__PURE__ */ new Uint16Array(8);
	pos = 0;
	finished = !1;
	constructor(e) {
		e = v(r(e, 32, "key"));
		let t = M(e, 0), n = M(e, 2), i = M(e, 4), a = M(e, 6), o = M(e, 8), s = M(e, 10), c = M(e, 12), l = M(e, 14);
		this.r[0] = t & 8191, this.r[1] = (t >>> 13 | n << 3) & 8191, this.r[2] = (n >>> 10 | i << 6) & 7939, this.r[3] = (i >>> 7 | a << 9) & 8191, this.r[4] = (a >>> 4 | o << 12) & 255, this.r[5] = o >>> 1 & 8190, this.r[6] = (o >>> 14 | s << 2) & 8191, this.r[7] = (s >>> 11 | c << 5) & 8065, this.r[8] = (c >>> 8 | l << 8) & 8191, this.r[9] = l >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = M(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = M(e, t + 0), _ = M(e, t + 2), v = M(e, t + 4), y = M(e, t + 6), b = M(e, t + 8), x = M(e, t + 10), S = M(e, t + 12), C = M(e, t + 14), w = i[0] + (g & 8191), T = i[1] + ((g >>> 13 | _ << 3) & 8191), E = i[2] + ((_ >>> 10 | v << 6) & 8191), D = i[3] + ((v >>> 7 | y << 9) & 8191), O = i[4] + ((y >>> 4 | b << 12) & 8191), k = i[5] + (b >>> 1 & 8191), A = i[6] + ((b >>> 14 | x << 2) & 8191), j = i[7] + ((x >>> 11 | S << 5) & 8191), N = i[8] + ((S >>> 8 | C << 8) & 8191), P = i[9] + (C >>> 5 | r), F = 0, I = F + w * o + 5 * h * T + 5 * m * E + 5 * p * D + 5 * f * O;
		F = I >>> 13, I &= 8191, I += 5 * d * k + 5 * u * A + 5 * l * j + 5 * c * N + 5 * s * P, F += I >>> 13, I &= 8191;
		let L = F + w * s + T * o + 5 * h * E + 5 * m * D + 5 * p * O;
		F = L >>> 13, L &= 8191, L += 5 * f * k + 5 * d * A + 5 * u * j + 5 * l * N + 5 * c * P, F += L >>> 13, L &= 8191;
		let R = F + w * c + T * s + E * o + 5 * h * D + 5 * m * O;
		F = R >>> 13, R &= 8191, R += 5 * p * k + 5 * f * A + 5 * d * j + 5 * u * N + 5 * l * P, F += R >>> 13, R &= 8191;
		let z = F + w * l + T * c + E * s + D * o + 5 * h * O;
		F = z >>> 13, z &= 8191, z += 5 * m * k + 5 * p * A + 5 * f * j + 5 * d * N + 5 * u * P, F += z >>> 13, z &= 8191;
		let B = F + w * u + T * l + E * c + D * s + O * o;
		F = B >>> 13, B &= 8191, B += 5 * h * k + 5 * m * A + 5 * p * j + 5 * f * N + 5 * d * P, F += B >>> 13, B &= 8191;
		let V = F + w * d + T * u + E * l + D * c + O * s;
		F = V >>> 13, V &= 8191, V += k * o + 5 * h * A + 5 * m * j + 5 * p * N + 5 * f * P, F += V >>> 13, V &= 8191;
		let H = F + w * f + T * d + E * u + D * l + O * c;
		F = H >>> 13, H &= 8191, H += k * s + A * o + 5 * h * j + 5 * m * N + 5 * p * P, F += H >>> 13, H &= 8191;
		let U = F + w * p + T * f + E * d + D * u + O * l;
		F = U >>> 13, U &= 8191, U += k * c + A * s + j * o + 5 * h * N + 5 * m * P, F += U >>> 13, U &= 8191;
		let W = F + w * m + T * p + E * f + D * d + O * u;
		F = W >>> 13, W &= 8191, W += k * l + A * c + j * s + N * o + 5 * h * P, F += W >>> 13, W &= 8191;
		let G = F + w * h + T * m + E * p + D * f + O * d;
		F = G >>> 13, G &= 8191, G += k * u + A * l + j * c + N * s + P * o, F += G >>> 13, G &= 8191, F = (F << 2) + F | 0, F = F + I | 0, I = F & 8191, F >>>= 13, L += F, i[0] = I, i[1] = L, i[2] = R, i[3] = z, i[4] = B, i[5] = V, i[6] = H, i[7] = U, i[8] = W, i[9] = G;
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
		s(n);
	}
	update(e) {
		i(this), r(e), e = v(e);
		let { buffer: t, blockLen: n } = this, a = e.length;
		for (let r = 0; r < a;) {
			let i = Math.min(n - this.pos, a - r);
			if (i === n) for (; n <= a - r; r += n) this.process(e, r);
			else t.set(e.subarray(r, r + i), this.pos), this.pos += i, r += i, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		s(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		i(this), a(e, this), this.finished = !0;
		let { buffer: t, h: n } = this, { pos: r } = this;
		if (r) {
			for (t[r++] = 1; r < 16; r++) t[r] = 0;
			this.process(t, 0, !0);
		}
		this.finalize();
		let o = 0;
		for (let t = 0; t < 8; t++) e[o++] = n[t] >>> 0, e[o++] = n[t] >>> 8;
		return e;
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
};
function P(e) {
	let t = (t, n) => e(n).update(t).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}
var F = P((e) => new N(e));
function I(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, y = n[0], b = n[1], x = n[2], S = o, C = s, T = c, E = l, D = u, O = d, k = f, A = p, j = m, M = h, N = g, P = _, F = v, I = y, L = b, R = x;
	for (let e = 0; e < a; e += 2) S = S + D | 0, F = w(F ^ S, 16), j = j + F | 0, D = w(D ^ j, 12), S = S + D | 0, F = w(F ^ S, 8), j = j + F | 0, D = w(D ^ j, 7), C = C + O | 0, I = w(I ^ C, 16), M = M + I | 0, O = w(O ^ M, 12), C = C + O | 0, I = w(I ^ C, 8), M = M + I | 0, O = w(O ^ M, 7), T = T + k | 0, L = w(L ^ T, 16), N = N + L | 0, k = w(k ^ N, 12), T = T + k | 0, L = w(L ^ T, 8), N = N + L | 0, k = w(k ^ N, 7), E = E + A | 0, R = w(R ^ E, 16), P = P + R | 0, A = w(A ^ P, 12), E = E + A | 0, R = w(R ^ E, 8), P = P + R | 0, A = w(A ^ P, 7), S = S + O | 0, R = w(R ^ S, 16), N = N + R | 0, O = w(O ^ N, 12), S = S + O | 0, R = w(R ^ S, 8), N = N + R | 0, O = w(O ^ N, 7), C = C + k | 0, F = w(F ^ C, 16), P = P + F | 0, k = w(k ^ P, 12), C = C + k | 0, F = w(F ^ C, 8), P = P + F | 0, k = w(k ^ P, 7), T = T + A | 0, I = w(I ^ T, 16), j = j + I | 0, A = w(A ^ j, 12), T = T + A | 0, I = w(I ^ T, 8), j = j + I | 0, A = w(A ^ j, 7), E = E + D | 0, L = w(L ^ E, 16), M = M + L | 0, D = w(D ^ M, 12), E = E + D | 0, L = w(L ^ E, 8), M = M + L | 0, D = w(D ^ M, 7);
	let z = 0;
	r[z++] = o + S | 0, r[z++] = s + C | 0, r[z++] = c + T | 0, r[z++] = l + E | 0, r[z++] = u + D | 0, r[z++] = d + O | 0, r[z++] = f + k | 0, r[z++] = p + A | 0, r[z++] = m + j | 0, r[z++] = h + M | 0, r[z++] = g + N | 0, r[z++] = _ + P | 0, r[z++] = v + F | 0, r[z++] = y + I | 0, r[z++] = b + L | 0, r[z++] = x + R | 0;
}
function L(e, t, n, r) {
	let i = e[0], a = e[1], o = e[2], s = e[3], c = t[0], l = t[1], u = t[2], d = t[3], f = t[4], p = t[5], m = t[6], h = t[7], g = n[0], _ = n[1], v = n[2], y = n[3];
	for (let e = 0; e < 20; e += 2) i = i + c | 0, g = w(g ^ i, 16), f = f + g | 0, c = w(c ^ f, 12), i = i + c | 0, g = w(g ^ i, 8), f = f + g | 0, c = w(c ^ f, 7), a = a + l | 0, _ = w(_ ^ a, 16), p = p + _ | 0, l = w(l ^ p, 12), a = a + l | 0, _ = w(_ ^ a, 8), p = p + _ | 0, l = w(l ^ p, 7), o = o + u | 0, v = w(v ^ o, 16), m = m + v | 0, u = w(u ^ m, 12), o = o + u | 0, v = w(v ^ o, 8), m = m + v | 0, u = w(u ^ m, 7), s = s + d | 0, y = w(y ^ s, 16), h = h + y | 0, d = w(d ^ h, 12), s = s + d | 0, y = w(y ^ s, 8), h = h + y | 0, d = w(d ^ h, 7), i = i + l | 0, y = w(y ^ i, 16), m = m + y | 0, l = w(l ^ m, 12), i = i + l | 0, y = w(y ^ i, 8), m = m + y | 0, l = w(l ^ m, 7), a = a + u | 0, g = w(g ^ a, 16), h = h + g | 0, u = w(u ^ h, 12), a = a + u | 0, g = w(g ^ a, 8), h = h + g | 0, u = w(u ^ h, 7), o = o + d | 0, _ = w(_ ^ o, 16), f = f + _ | 0, d = w(d ^ f, 12), o = o + d | 0, _ = w(_ ^ o, 8), f = f + _ | 0, d = w(d ^ f, 7), s = s + c | 0, v = w(v ^ s, 16), p = p + v | 0, c = w(c ^ p, 12), s = s + c | 0, v = w(v ^ s, 8), p = p + v | 0, c = w(c ^ p, 7);
	let b = 0;
	r[b++] = i, r[b++] = a, r[b++] = o, r[b++] = s, r[b++] = g, r[b++] = _, r[b++] = v, r[b++] = y;
}
var R = /* @__PURE__ */ j(I, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), z = /* @__PURE__ */ j(I, {
	counterRight: !1,
	counterLength: 8,
	extendNonceFn: L,
	allowShortKeys: !1
}), B = /* @__PURE__ */ new Uint8Array(16), V = (e, t) => {
	e.update(t);
	let n = t.length % 16;
	n && e.update(B.subarray(n));
}, H = /* @__PURE__ */ new Uint8Array(32);
function U(e, t, n, i, a) {
	a !== void 0 && r(a, void 0, "AAD");
	let o = e(t, n, H), c = g(i.length, a ? a.length : 0, !0), l = F.create(o);
	a && V(l, a), V(l, i), l.update(c);
	let u = l.digest();
	return s(o, c), u;
}
var W = /* @__PURE__ */ m({
	blockSize: 64,
	nonceLength: 24,
	tagLength: 16
}, ((e) => (t, n, r) => ({
	encrypt(i, a) {
		let o = i.length;
		a = h(o + 16, a, !1), a.set(i);
		let c = a.subarray(0, -16);
		e(t, n, c, c, 1);
		let l = U(e, t, n, c, r);
		return a.set(l, o), s(l), a;
	},
	decrypt(i, a) {
		a = h(i.length - 16, a, !1);
		let o = i.subarray(0, -16), c = i.subarray(-16), l = U(e, t, n, o, r);
		if (!p(c, l)) throw Error("invalid tag");
		return a.set(i.subarray(0, -16)), e(t, n, a, a, 1), s(l), a;
	}
}))(z));
export { d as a, h as c, m as d, s as i, _ as l, W as n, v as o, r, p as s, R as t, o as u };

function e(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function t(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function n(e, t, n = "") {
	let r = e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array", i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function r(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function i(e, t) {
	n(e, void 0, "output");
	let r = t.outputLen;
	if (e.length < r) throw Error("digestInto() expects output buffer of length at least " + r);
}
function a(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function o(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
var s = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function c(e, t) {
	if (function(e, t) {
		return e.buffer === t.buffer && e.byteOffset < t.byteOffset + t.byteLength && t.byteOffset < e.byteOffset + e.byteLength;
	}(e, t) && e.byteOffset < t.byteOffset) throw Error("complex overlap of input and output is not supported");
}
function l(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var u = (e, t) => {
	function r(r, ...i) {
		if (n(r, void 0, "key"), !s) throw Error("Non little-endian hardware is not yet supported");
		e.nonceLength !== void 0 && n(i[0], e.varSizeNonce ? void 0 : e.nonceLength, "nonce");
		let a = e.tagLength;
		a && i[1] !== void 0 && n(i[1], void 0, "AAD");
		let o = t(r, ...i), c = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				n(t, void 0, "output");
			}
		}, l = !1;
		return {
			encrypt(e, t) {
				if (l) throw Error("cannot encrypt() twice with same key + nonce");
				return l = !0, n(e), c(o.encrypt.length, t), o.encrypt(e, t);
			},
			decrypt(e, t) {
				if (n(e), a && e.length < a) throw Error("\"ciphertext\" expected length bigger than tagLength=" + a);
				return c(o.decrypt.length, t), o.decrypt(e, t);
			}
		};
	}
	return Object.assign(r, e), r;
};
function d(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (t.length !== e) throw Error("\"output\" expected Uint8Array of length " + e + ", got: " + t.length);
	if (n && !f(t)) throw Error("invalid output, must be aligned");
	return t;
}
function f(e) {
	return e.byteOffset % 4 == 0;
}
function p(e) {
	return Uint8Array.from(e);
}
var m = (e) => Uint8Array.from(e.split(""), (e) => e.charCodeAt(0)), h = m("expand 16-byte k"), g = m("expand 32-byte k"), _ = a(h), v = a(g);
function y(e, t) {
	return e << t | e >>> 32 - t;
}
function b(e) {
	return e.byteOffset % 4 == 0;
}
var x = 64, S = 16, C = 2 ** 32 - 1, w = Uint32Array.of();
function T(e, t, n, r, i, o, s, c) {
	let l = i.length, u = new Uint8Array(x), d = a(u), f = b(i) && b(o), p = f ? a(i) : w, m = f ? a(o) : w;
	for (let a = 0; a < l; s++) {
		if (e(t, n, r, d, s, c), s >= C) throw Error("arx: counter overflow");
		let h = Math.min(x, l - a);
		if (f && h === x) {
			let e = a / 4;
			if (a % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < S; t++) n = e + t, m[n] = p[n] ^ d[t];
			a += x;
		} else {
			for (let e = 0, t; e < h; e++) t = a + e, o[t] = i[t] ^ u[e];
			a += h;
		}
	}
}
function E(r, i) {
	let { allowShortKeys: s, extendNonceFn: c, counterLength: l, counterRight: u, rounds: d } = function(e, t) {
		if (typeof t != "object" || !t) throw Error("options must be defined");
		return Object.assign(e, t);
	}({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, i);
	if (typeof r != "function") throw Error("core must be a function");
	return t(l), t(d), e(u), e(s), (e, i, f, m, h = 0) => {
		n(e, void 0, "key"), n(i, void 0, "nonce"), n(f, void 0, "data");
		let g = f.length;
		if (m === void 0 && (m = new Uint8Array(g)), n(m, void 0, "output"), t(h), h < 0 || h >= C) throw Error("arx: counter overflow");
		if (m.length < g) throw Error(`arx: output (${m.length}) is shorter than data (${g})`);
		let y = [], x = e.length, S, w;
		if (x === 32) y.push(S = p(e)), w = v;
		else if (x === 16 && s) (S = /* @__PURE__ */ new Uint8Array(32)).set(e), S.set(e, 16), w = _, y.push(S);
		else throw n(e, 32, "arx key"), Error("invalid key size");
		b(i) || y.push(i = p(i));
		let E = a(S);
		if (c) {
			if (i.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			c(w, E, a(i.subarray(0, 16)), E), i = i.subarray(16);
		}
		let D = 16 - l;
		if (D !== i.length) throw Error(`arx: nonce must be ${D} or 16 bytes`);
		if (D !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(i, u ? 0 : 12 - i.length), i = e, y.push(i);
		}
		let O = a(i);
		return T(r, w, E, O, f, m, h, d), o(...y), m;
	};
}
function D(e, t) {
	return e[t++] & 255 | (e[t++] & 255) << 8;
}
var O = class {
	blockLen = 16;
	outputLen = 16;
	buffer = /* @__PURE__ */ new Uint8Array(16);
	r = /* @__PURE__ */ new Uint16Array(10);
	h = /* @__PURE__ */ new Uint16Array(10);
	pad = /* @__PURE__ */ new Uint16Array(8);
	pos = 0;
	finished = !1;
	constructor(e) {
		e = p(n(e, 32, "key"));
		let t = D(e, 0), r = D(e, 2), i = D(e, 4), a = D(e, 6), o = D(e, 8), s = D(e, 10), c = D(e, 12), l = D(e, 14);
		this.r[0] = t & 8191, this.r[1] = (t >>> 13 | r << 3) & 8191, this.r[2] = (r >>> 10 | i << 6) & 7939, this.r[3] = (i >>> 7 | a << 9) & 8191, this.r[4] = (a >>> 4 | o << 12) & 255, this.r[5] = o >>> 1 & 8190, this.r[6] = (o >>> 14 | s << 2) & 8191, this.r[7] = (s >>> 11 | c << 5) & 8065, this.r[8] = (c >>> 8 | l << 8) & 8191, this.r[9] = l >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = D(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = D(e, t + 0), _ = D(e, t + 2), v = D(e, t + 4), y = D(e, t + 6), b = D(e, t + 8), x = D(e, t + 10), S = D(e, t + 12), C = D(e, t + 14), w = i[0] + (g & 8191), T = i[1] + ((g >>> 13 | _ << 3) & 8191), E = i[2] + ((_ >>> 10 | v << 6) & 8191), O = i[3] + ((v >>> 7 | y << 9) & 8191), k = i[4] + ((y >>> 4 | b << 12) & 8191), A = i[5] + (b >>> 1 & 8191), j = i[6] + ((b >>> 14 | x << 2) & 8191), M = i[7] + ((x >>> 11 | S << 5) & 8191), N = i[8] + ((S >>> 8 | C << 8) & 8191), P = i[9] + (C >>> 5 | r), F = 0, I = F + w * o + 5 * h * T + 5 * m * E + 5 * p * O + 5 * f * k;
		F = I >>> 13, I &= 8191, I += 5 * d * A + 5 * u * j + 5 * l * M + 5 * c * N + 5 * s * P, F += I >>> 13, I &= 8191;
		let L = F + w * s + T * o + 5 * h * E + 5 * m * O + 5 * p * k;
		F = L >>> 13, L &= 8191, L += 5 * f * A + 5 * d * j + 5 * u * M + 5 * l * N + 5 * c * P, F += L >>> 13, L &= 8191;
		let R = F + w * c + T * s + E * o + 5 * h * O + 5 * m * k;
		F = R >>> 13, R &= 8191, R += 5 * p * A + 5 * f * j + 5 * d * M + 5 * u * N + 5 * l * P, F += R >>> 13, R &= 8191;
		let z = F + w * l + T * c + E * s + O * o + 5 * h * k;
		F = z >>> 13, z &= 8191, z += 5 * m * A + 5 * p * j + 5 * f * M + 5 * d * N + 5 * u * P, F += z >>> 13, z &= 8191;
		let B = F + w * u + T * l + E * c + O * s + k * o;
		F = B >>> 13, B &= 8191, B += 5 * h * A + 5 * m * j + 5 * p * M + 5 * f * N + 5 * d * P, F += B >>> 13, B &= 8191;
		let V = F + w * d + T * u + E * l + O * c + k * s;
		F = V >>> 13, V &= 8191, V += A * o + 5 * h * j + 5 * m * M + 5 * p * N + 5 * f * P, F += V >>> 13, V &= 8191;
		let H = F + w * f + T * d + E * u + O * l + k * c;
		F = H >>> 13, H &= 8191, H += A * s + j * o + 5 * h * M + 5 * m * N + 5 * p * P, F += H >>> 13, H &= 8191;
		let U = F + w * p + T * f + E * d + O * u + k * l;
		F = U >>> 13, U &= 8191, U += A * c + j * s + M * o + 5 * h * N + 5 * m * P, F += U >>> 13, U &= 8191;
		let W = F + w * m + T * p + E * f + O * d + k * u;
		F = W >>> 13, W &= 8191, W += A * l + j * c + M * s + N * o + 5 * h * P, F += W >>> 13, W &= 8191;
		let G = F + w * h + T * m + E * p + O * f + k * d;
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
		o(n);
	}
	update(e) {
		r(this), n(e), e = p(e);
		let { buffer: t, blockLen: i } = this, a = e.length;
		for (let n = 0; n < a;) {
			let r = Math.min(i - this.pos, a - n);
			if (r === i) for (; i <= a - n; n += i) this.process(e, n);
			else t.set(e.subarray(n, n + r), this.pos), this.pos += r, n += r, this.pos === i && (this.process(t, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		o(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		r(this), i(e, this), this.finished = !0;
		let { buffer: t, h: n } = this, { pos: a } = this;
		if (a) {
			for (t[a++] = 1; a < 16; a++) t[a] = 0;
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
}, k = function(e) {
	let t = (t, n) => e(n).update(t).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}((e) => new O(e));
function A(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, b = n[0], x = n[1], S = n[2], C = o, w = s, T = c, E = l, D = u, O = d, k = f, A = p, j = m, M = h, N = g, P = _, F = v, I = b, L = x, R = S;
	for (let e = 0; e < a; e += 2) C = C + D | 0, F = y(F ^ C, 16), j = j + F | 0, D = y(D ^ j, 12), C = C + D | 0, F = y(F ^ C, 8), j = j + F | 0, D = y(D ^ j, 7), w = w + O | 0, I = y(I ^ w, 16), M = M + I | 0, O = y(O ^ M, 12), w = w + O | 0, I = y(I ^ w, 8), M = M + I | 0, O = y(O ^ M, 7), T = T + k | 0, L = y(L ^ T, 16), N = N + L | 0, k = y(k ^ N, 12), T = T + k | 0, L = y(L ^ T, 8), N = N + L | 0, k = y(k ^ N, 7), E = E + A | 0, R = y(R ^ E, 16), P = P + R | 0, A = y(A ^ P, 12), E = E + A | 0, R = y(R ^ E, 8), P = P + R | 0, A = y(A ^ P, 7), C = C + O | 0, R = y(R ^ C, 16), N = N + R | 0, O = y(O ^ N, 12), C = C + O | 0, R = y(R ^ C, 8), N = N + R | 0, O = y(O ^ N, 7), w = w + k | 0, F = y(F ^ w, 16), P = P + F | 0, k = y(k ^ P, 12), w = w + k | 0, F = y(F ^ w, 8), P = P + F | 0, k = y(k ^ P, 7), T = T + A | 0, I = y(I ^ T, 16), j = j + I | 0, A = y(A ^ j, 12), T = T + A | 0, I = y(I ^ T, 8), j = j + I | 0, A = y(A ^ j, 7), E = E + D | 0, L = y(L ^ E, 16), M = M + L | 0, D = y(D ^ M, 12), E = E + D | 0, L = y(L ^ E, 8), M = M + L | 0, D = y(D ^ M, 7);
	let z = 0;
	r[z++] = o + C | 0, r[z++] = s + w | 0, r[z++] = c + T | 0, r[z++] = l + E | 0, r[z++] = u + D | 0, r[z++] = d + O | 0, r[z++] = f + k | 0, r[z++] = p + A | 0, r[z++] = m + j | 0, r[z++] = h + M | 0, r[z++] = g + N | 0, r[z++] = _ + P | 0, r[z++] = v + F | 0, r[z++] = b + I | 0, r[z++] = x + L | 0, r[z++] = S + R | 0;
}
var j = /* @__PURE__ */ E(A, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), M = /* @__PURE__ */ E(A, {
	counterRight: !1,
	counterLength: 8,
	extendNonceFn: function(e, t, n, r) {
		let i = e[0], a = e[1], o = e[2], s = e[3], c = t[0], l = t[1], u = t[2], d = t[3], f = t[4], p = t[5], m = t[6], h = t[7], g = n[0], _ = n[1], v = n[2], b = n[3];
		for (let e = 0; e < 20; e += 2) i = i + c | 0, g = y(g ^ i, 16), f = f + g | 0, c = y(c ^ f, 12), i = i + c | 0, g = y(g ^ i, 8), f = f + g | 0, c = y(c ^ f, 7), a = a + l | 0, _ = y(_ ^ a, 16), p = p + _ | 0, l = y(l ^ p, 12), a = a + l | 0, _ = y(_ ^ a, 8), p = p + _ | 0, l = y(l ^ p, 7), o = o + u | 0, v = y(v ^ o, 16), m = m + v | 0, u = y(u ^ m, 12), o = o + u | 0, v = y(v ^ o, 8), m = m + v | 0, u = y(u ^ m, 7), s = s + d | 0, b = y(b ^ s, 16), h = h + b | 0, d = y(d ^ h, 12), s = s + d | 0, b = y(b ^ s, 8), h = h + b | 0, d = y(d ^ h, 7), i = i + l | 0, b = y(b ^ i, 16), m = m + b | 0, l = y(l ^ m, 12), i = i + l | 0, b = y(b ^ i, 8), m = m + b | 0, l = y(l ^ m, 7), a = a + u | 0, g = y(g ^ a, 16), h = h + g | 0, u = y(u ^ h, 12), a = a + u | 0, g = y(g ^ a, 8), h = h + g | 0, u = y(u ^ h, 7), o = o + d | 0, _ = y(_ ^ o, 16), f = f + _ | 0, d = y(d ^ f, 12), o = o + d | 0, _ = y(_ ^ o, 8), f = f + _ | 0, d = y(d ^ f, 7), s = s + c | 0, v = y(v ^ s, 16), p = p + v | 0, c = y(c ^ p, 12), s = s + c | 0, v = y(v ^ s, 8), p = p + v | 0, c = y(c ^ p, 7);
		let x = 0;
		r[x++] = i, r[x++] = a, r[x++] = o, r[x++] = s, r[x++] = g, r[x++] = _, r[x++] = v, r[x++] = b;
	},
	allowShortKeys: !1
}), N = /* @__PURE__ */ new Uint8Array(16), P = (e, t) => {
	e.update(t);
	let n = t.length % 16;
	n && e.update(N.subarray(n));
}, F = /* @__PURE__ */ new Uint8Array(32);
function I(t, r, i, a, s) {
	s !== void 0 && n(s, void 0, "AAD");
	let c = t(r, i, F), l = function(t, n, r) {
		e(r);
		let i = /* @__PURE__ */ new Uint8Array(16), a = new DataView(i.buffer, i.byteOffset, i.byteLength);
		return a.setBigUint64(0, BigInt(n), r), a.setBigUint64(8, BigInt(t), r), i;
	}(a.length, s ? s.length : 0, !0), u = k.create(c);
	s && P(u, s), P(u, a), u.update(l);
	let d = u.digest();
	return o(c, l), d;
}
var L = /* @__PURE__ */ u({
	blockSize: 64,
	nonceLength: 24,
	tagLength: 16
}, ((e) => (t, n, r) => ({
	encrypt(i, a) {
		let s = i.length;
		(a = d(s + 16, a, !1)).set(i);
		let c = a.subarray(0, -16);
		e(t, n, c, c, 1);
		let l = I(e, t, n, c, r);
		return a.set(l, s), o(l), a;
	},
	decrypt(i, a) {
		a = d(i.length - 16, a, !1);
		let s = i.subarray(0, -16), c = i.subarray(-16), u = I(e, t, n, s, r);
		if (!l(c, u)) throw Error("invalid tag");
		return a.set(i.subarray(0, -16)), e(t, n, a, a, 1), o(u), a;
	}
}))(M));
export { c as a, d as c, u as d, o as i, f as l, L as n, p as o, n as r, l as s, j as t, a as u };

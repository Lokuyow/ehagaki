import { _ as e, d as t, f as n, g as r, h as i, i as a, l as o, n as s, o as c, r as l, s as u, u as d, v as f, y as p } from "./base-C4OMcPUH.js";
import { n as m } from "./chacha-CeqSwkV3.js";
function h(e, t, n, r) {
	c(e);
	let { c: a, dkLen: s, asyncTick: d } = o({
		dkLen: 32,
		asyncTick: 10
	}, r);
	if (u(a, "c"), u(s, "dkLen"), u(d, "asyncTick"), a < 1) throw Error("iterations (c) must be >= 1");
	let f = i(t, "password"), p = i(n, "salt"), m = new Uint8Array(s), h = l.create(e, f);
	return {
		c: a,
		dkLen: s,
		asyncTick: d,
		DK: m,
		PRF: h,
		PRFSalt: h._cloneInto().update(p)
	};
}
function g(e, t, n, r, i) {
	return e.destroy(), t.destroy(), r && r.destroy(), d(i), n;
}
function _(e, t, r, i) {
	let { c: a, dkLen: o, DK: s, PRF: c, PRFSalt: l } = h(e, t, r, i), u, d = /* @__PURE__ */ new Uint8Array(4), f = n(d), p = new Uint8Array(c.outputLen);
	for (let e = 1, t = 0; t < o; e++, t += c.outputLen) {
		let n = s.subarray(t, t + c.outputLen);
		f.setInt32(0, e, !1), (u = l._cloneInto(u)).update(d).digestInto(p), n.set(p.subarray(0, n.length));
		for (let e = 1; e < a; e++) {
			c._cloneInto(u).update(p).digestInto(p);
			for (let e = 0; e < n.length; e++) n[e] ^= p[e];
		}
	}
	return g(c, l, s, u, p);
}
function v(t, n, r, i, a, o) {
	let s = t[n++] ^ r[i++], c = t[n++] ^ r[i++], l = t[n++] ^ r[i++], u = t[n++] ^ r[i++], d = t[n++] ^ r[i++], f = t[n++] ^ r[i++], p = t[n++] ^ r[i++], m = t[n++] ^ r[i++], h = t[n++] ^ r[i++], g = t[n++] ^ r[i++], _ = t[n++] ^ r[i++], v = t[n++] ^ r[i++], y = t[n++] ^ r[i++], b = t[n++] ^ r[i++], x = t[n++] ^ r[i++], S = t[n++] ^ r[i++], C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = v, F = y, I = b, L = x, R = S;
	for (let t = 0; t < 8; t += 2) D ^= e(C + F | 0, 7), j ^= e(D + C | 0, 9), F ^= e(j + D | 0, 13), C ^= e(F + j | 0, 18), M ^= e(O + w | 0, 7), I ^= e(M + O | 0, 9), w ^= e(I + M | 0, 13), O ^= e(w + I | 0, 18), L ^= e(N + k | 0, 7), T ^= e(L + N | 0, 9), k ^= e(T + L | 0, 13), N ^= e(k + T | 0, 18), E ^= e(R + P | 0, 7), A ^= e(E + R | 0, 9), P ^= e(A + E | 0, 13), R ^= e(P + A | 0, 18), w ^= e(C + E | 0, 7), T ^= e(w + C | 0, 9), E ^= e(T + w | 0, 13), C ^= e(E + T | 0, 18), k ^= e(O + D | 0, 7), A ^= e(k + O | 0, 9), D ^= e(A + k | 0, 13), O ^= e(D + A | 0, 18), P ^= e(N + M | 0, 7), j ^= e(P + N | 0, 9), M ^= e(j + P | 0, 13), N ^= e(M + j | 0, 18), F ^= e(R + L | 0, 7), I ^= e(F + R | 0, 9), L ^= e(I + F | 0, 13), R ^= e(L + I | 0, 18);
	a[o++] = s + C | 0, a[o++] = c + w | 0, a[o++] = l + T | 0, a[o++] = u + E | 0, a[o++] = d + D | 0, a[o++] = f + O | 0, a[o++] = p + k | 0, a[o++] = m + A | 0, a[o++] = h + j | 0, a[o++] = g + M | 0, a[o++] = _ + N | 0, a[o++] = v + P | 0, a[o++] = y + F | 0, a[o++] = b + I | 0, a[o++] = x + L | 0, a[o++] = S + R | 0;
}
function y(e, t, n, r, i) {
	let a = r + 0, o = r + 16 * i;
	for (let r = 0; r < 16; r++) n[o + r] = e[t + (2 * i - 1) * 16 + r];
	for (let r = 0; r < i; r++, a += 16, t += 16) v(n, o, e, t, n, a), r > 0 && (o += 16), v(n, a, e, t += 16, n, o);
}
function b(e, t, n) {
	let { N: r, r: i, p: s, dkLen: c, asyncTick: l, maxmem: d, onProgress: f } = o({
		dkLen: 32,
		asyncTick: 10,
		maxmem: 1024 ** 3 + 1024
	}, n);
	if (u(r, "N"), u(i, "r"), u(s, "p"), u(c, "dkLen"), u(l, "asyncTick"), u(d, "maxmem"), f !== void 0 && typeof f != "function") throw Error("progressCb must be a function");
	let m = 128 * i, h = m / 4, g = 2 ** 32;
	if (r <= 1 || r & r - 1 || r > g) throw Error("\"N\" expected a power of 2, and 2^1 <= N <= 2^32");
	if (s < 1 || s > (g - 1) * 32 / m) throw Error("\"p\" expected integer 1..((2^32 - 1) * 32) / (128 * r)");
	if (c < 1 || c > (g - 1) * 32) throw Error("\"dkLen\" expected integer 1..(2^32 - 1) * 32");
	if (m * (r + s) > d) throw Error("\"maxmem\" limit was hit, expected 128*r*(N+p) <= \"maxmem\"=" + d);
	let v = _(a, e, t, {
		c: 1,
		dkLen: m * s
	}), y = p(v), b = p(new Uint8Array(m * r)), x = p(new Uint8Array(m)), S = () => {};
	if (f) {
		let e = 2 * r * s, t = Math.max(Math.floor(e / 1e4), 1), n = 0;
		S = () => {
			n++, f && (!(n % t) || n === e) && f(n / e);
		};
	}
	return {
		N: r,
		r: i,
		p: s,
		dkLen: c,
		blockSize32: h,
		V: b,
		B32: y,
		B: v,
		tmp: x,
		blockMixCb: S,
		asyncTick: l
	};
}
function x(e, t, n, r, i) {
	let o = _(a, e, n, {
		c: 1,
		dkLen: t
	});
	return d(n, r, i), o;
}
function S(e, t, n) {
	let { N: r, r: i, p: a, dkLen: o, blockSize32: s, V: c, B32: l, B: u, tmp: d, blockMixCb: p } = b(e, t, n);
	f(l);
	for (let e = 0; e < a; e++) {
		let t = s * e;
		for (let e = 0; e < s; e++) c[e] = l[t + e];
		for (let e = 0, t = 0; e < r - 1; e++) y(c, t, c, t += s, i), p();
		y(c, (r - 1) * s, l, t, i), p();
		for (let e = 0; e < r; e++) {
			let e = (l[t + s - 16] & r - 1) >>> 0;
			for (let n = 0; n < s; n++) d[n] = l[t + n] ^ c[e * s + n];
			y(d, 0, l, t, i), p();
		}
	}
	return f(l), x(e, o, u, c, d);
}
var C = 5e3;
function w(e, t) {
	let n = s.toWords(t);
	return s.encode(e, n, C);
}
function T(e, t) {
	return w(e, t);
}
function E(e, n, i = 16, a = 2) {
	let o = r(16), s = 2 ** i, c = S(n.normalize("NFKC"), o, {
		N: s,
		r: 8,
		p: 1,
		dkLen: 32
	}), l = r(24), u = Uint8Array.from([a]), d = m(c, l, u).encrypt(e);
	return T("ncryptsec", t(Uint8Array.from([2]), Uint8Array.from([i]), o, l, u, d));
}
function D(e, t) {
	let { prefix: n, words: r } = s.decode(e, C);
	if (n !== "ncryptsec") throw Error(`invalid prefix ${n}, expected 'ncryptsec'`);
	let i = new Uint8Array(s.fromWords(r)), a = i[0];
	if (a !== 2) throw Error(`invalid version ${a}, expected 0x02`);
	let o = 2 ** i[1], c = i.slice(2, 18), l = i.slice(18, 42), u = i[42], d = Uint8Array.from([u]), f = i.slice(43), p = S(t.normalize("NFKC"), c, {
		N: o,
		r: 8,
		p: 1,
		dkLen: 32
	});
	return m(p, l, d).decrypt(f);
}
export { D as decrypt, E as encrypt };

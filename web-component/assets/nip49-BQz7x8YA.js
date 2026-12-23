import { _ as e, d as t, f as n, g as r, h as i, i as a, l as o, n as s, o as c, r as l, s as u, u as d, v as f, y as p } from "./base-Bu2yXOfA.js";
import { n as m } from "./chacha-CMRhDXwr.js";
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
function g(e, t, r, i) {
	let { c: a, dkLen: o, DK: s, PRF: c, PRFSalt: l } = h(e, t, r, i), u, f = /* @__PURE__ */ new Uint8Array(4), p = n(f), m = new Uint8Array(c.outputLen);
	for (let e = 1, t = 0; t < o; e++, t += c.outputLen) {
		let n = s.subarray(t, t + c.outputLen);
		p.setInt32(0, e, !1), (u = l._cloneInto(u)).update(f).digestInto(m), n.set(m.subarray(0, n.length));
		for (let e = 1; e < a; e++) {
			c._cloneInto(u).update(m).digestInto(m);
			for (let e = 0; e < n.length; e++) n[e] ^= m[e];
		}
	}
	return function(e, t, n, r, i) {
		return e.destroy(), t.destroy(), r && r.destroy(), d(i), n;
	}(c, l, s, u, m);
}
function _(t, n, r, i, a, o) {
	let s = t[n++] ^ r[i++], c = t[n++] ^ r[i++], l = t[n++] ^ r[i++], u = t[n++] ^ r[i++], d = t[n++] ^ r[i++], f = t[n++] ^ r[i++], p = t[n++] ^ r[i++], m = t[n++] ^ r[i++], h = t[n++] ^ r[i++], g = t[n++] ^ r[i++], _ = t[n++] ^ r[i++], v = t[n++] ^ r[i++], y = t[n++] ^ r[i++], b = t[n++] ^ r[i++], x = t[n++] ^ r[i++], S = t[n++] ^ r[i++], C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = v, F = y, I = b, L = x, R = S;
	for (let t = 0; t < 8; t += 2) D ^= e(C + F | 0, 7), j ^= e(D + C | 0, 9), F ^= e(j + D | 0, 13), C ^= e(F + j | 0, 18), M ^= e(O + w | 0, 7), I ^= e(M + O | 0, 9), w ^= e(I + M | 0, 13), O ^= e(w + I | 0, 18), L ^= e(N + k | 0, 7), T ^= e(L + N | 0, 9), k ^= e(T + L | 0, 13), N ^= e(k + T | 0, 18), E ^= e(R + P | 0, 7), A ^= e(E + R | 0, 9), P ^= e(A + E | 0, 13), R ^= e(P + A | 0, 18), w ^= e(C + E | 0, 7), T ^= e(w + C | 0, 9), E ^= e(T + w | 0, 13), C ^= e(E + T | 0, 18), k ^= e(O + D | 0, 7), A ^= e(k + O | 0, 9), D ^= e(A + k | 0, 13), O ^= e(D + A | 0, 18), P ^= e(N + M | 0, 7), j ^= e(P + N | 0, 9), M ^= e(j + P | 0, 13), N ^= e(M + j | 0, 18), F ^= e(R + L | 0, 7), I ^= e(F + R | 0, 9), L ^= e(I + F | 0, 13), R ^= e(L + I | 0, 18);
	a[o++] = s + C | 0, a[o++] = c + w | 0, a[o++] = l + T | 0, a[o++] = u + E | 0, a[o++] = d + D | 0, a[o++] = f + O | 0, a[o++] = p + k | 0, a[o++] = m + A | 0, a[o++] = h + j | 0, a[o++] = g + M | 0, a[o++] = _ + N | 0, a[o++] = v + P | 0, a[o++] = y + F | 0, a[o++] = b + I | 0, a[o++] = x + L | 0, a[o++] = S + R | 0;
}
function v(e, t, n, r, i) {
	let a = r + 0, o = r + 16 * i;
	for (let r = 0; r < 16; r++) n[o + r] = e[t + (2 * i - 1) * 16 + r];
	for (let r = 0; r < i; r++, a += 16, t += 16) _(n, o, e, t, n, a), r > 0 && (o += 16), _(n, a, e, t += 16, n, o);
}
function y(e, t, n) {
	let { N: r, r: i, p: s, dkLen: c, asyncTick: l, maxmem: d, onProgress: f } = o({
		dkLen: 32,
		asyncTick: 10,
		maxmem: 1024 ** 3 + 1024
	}, n);
	if (u(r, "N"), u(i, "r"), u(s, "p"), u(c, "dkLen"), u(l, "asyncTick"), u(d, "maxmem"), f !== void 0 && typeof f != "function") throw Error("progressCb must be a function");
	let m = 128 * i, h = m / 4, _ = 2 ** 32;
	if (r <= 1 || r & r - 1 || r > _) throw Error("\"N\" expected a power of 2, and 2^1 <= N <= 2^32");
	if (s < 1 || s > (_ - 1) * 32 / m) throw Error("\"p\" expected integer 1..((2^32 - 1) * 32) / (128 * r)");
	if (c < 1 || c > (_ - 1) * 32) throw Error("\"dkLen\" expected integer 1..(2^32 - 1) * 32");
	if (m * (r + s) > d) throw Error("\"maxmem\" limit was hit, expected 128*r*(N+p) <= \"maxmem\"=" + d);
	let v = g(a, e, t, {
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
function b(e, t, n) {
	let { N: r, r: i, p: o, dkLen: s, blockSize32: c, V: l, B32: u, B: p, tmp: m, blockMixCb: h } = y(e, t, n);
	f(u);
	for (let e = 0; e < o; e++) {
		let t = c * e;
		for (let e = 0; e < c; e++) l[e] = u[t + e];
		for (let e = 0, t = 0; e < r - 1; e++) v(l, t, l, t += c, i), h();
		v(l, (r - 1) * c, u, t, i), h();
		for (let e = 0; e < r; e++) {
			let e = (u[t + c - 16] & r - 1) >>> 0;
			for (let n = 0; n < c; n++) m[n] = u[t + n] ^ l[e * c + n];
			v(m, 0, u, t, i), h();
		}
	}
	return f(u), function(e, t, n, r, i) {
		let o = g(a, e, n, {
			c: 1,
			dkLen: t
		});
		return d(n, r, i), o;
	}(e, s, p, l, m);
}
var x = 5e3;
function S(e, n, i = 16, a = 2) {
	let o = r(16), c = 2 ** i, l = b(n.normalize("NFKC"), o, {
		N: c,
		r: 8,
		p: 1,
		dkLen: 32
	}), u = r(24), d = Uint8Array.from([a]), f = m(l, u, d).encrypt(e);
	return function(e, t) {
		return function(e, t) {
			let n = s.toWords(t);
			return s.encode(e, n, x);
		}(e, t);
	}("ncryptsec", t(Uint8Array.from([2]), Uint8Array.from([i]), o, u, d, f));
}
function C(e, t) {
	let { prefix: n, words: r } = s.decode(e, x);
	if (n !== "ncryptsec") throw Error(`invalid prefix ${n}, expected 'ncryptsec'`);
	let i = new Uint8Array(s.fromWords(r)), a = i[0];
	if (a !== 2) throw Error(`invalid version ${a}, expected 0x02`);
	let o = 2 ** i[1], c = i.slice(2, 18), l = i.slice(18, 42), u = i[42], d = Uint8Array.from([u]), f = i.slice(43), p = b(t.normalize("NFKC"), c, {
		N: o,
		r: 8,
		p: 1,
		dkLen: 32
	});
	return m(p, l, d).decrypt(f);
}
export { C as decrypt, S as encrypt };

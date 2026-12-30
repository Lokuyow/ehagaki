import { _ as e, d as t, f as n, g as r, h as i, i as a, l as o, n as s, o as c, r as l, s as d, u, v, y } from "./base-aFzFJ9XX.js";
import { n as m } from "./chacha-Bysst0dE.js";
function h(e, t, r, i) {
	let a = /* @__PURE__ */ new Uint8Array(4), o = n(a), s = e._cloneInto().update(r), c = t._cloneInto(), l = e._cloneInto, d = t._cloneInto;
	return {
		u1: (e, n) => {
			o.setInt32(0, e, !1), s._cloneInto(c).update(a).digestInto(i), t._cloneInto(c).update(i).digestInto(i), n.set(i.subarray(0, n.length));
		},
		rounds: (n, r) => {
			for (let a = 1; a < n; a++) {
				l.call(e, c).update(i).digestInto(i), d.call(t, c).update(i).digestInto(i);
				for (let e = 0; e < r.length; e++) r[e] ^= i[e];
			}
		},
		output: (n) => (e.destroy(), t.destroy(), s.destroy(), c.destroy(), u(i), n)
	};
}
function g(e, t, n, r) {
	let { c: a, dkLen: s, DK: v, outputLen: y, eng: m } = function(e, t, n, r) {
		c(e);
		let { c: a, dkLen: s, asyncTick: v } = o({
			dkLen: 32,
			asyncTick: 10
		}, r);
		if (d(a, "c"), d(s, "dkLen"), d(v, "asyncTick"), a < 1) throw Error("\"c\" (iterations) must be >= 1");
		if (s < 1) throw Error("\"dkLen\" must be >= 1");
		if (s > (2 ** 32 - 1) * e.outputLen) throw Error("derived key too long");
		let y = i(t, "password");
		try {
			let t = i(n, "salt");
			try {
				let n = new Uint8Array(s), { iHash: r, oHash: i, outputLen: o } = l.create(e, y);
				return {
					c: a,
					dkLen: s,
					asyncTick: v,
					DK: n,
					outputLen: o,
					eng: h(r, i, t, new Uint8Array(o))
				};
			} finally {
				typeof n == "string" && u(t);
			}
		} finally {
			typeof t == "string" && u(y);
		}
	}(e, t, n, r);
	for (let e = 1, t = 0; t < s; e++, t += y) {
		let n = v.subarray(t, t + y);
		m.u1(e, n), m.rounds(a, n);
	}
	return m.output(v);
}
function _(t, n, r, i, a, o) {
	let s = t[n++] ^ r[i++], c = t[n++] ^ r[i++], l = t[n++] ^ r[i++], d = t[n++] ^ r[i++], u = t[n++] ^ r[i++], v = t[n++] ^ r[i++], y = t[n++] ^ r[i++], m = t[n++] ^ r[i++], h = t[n++] ^ r[i++], g = t[n++] ^ r[i++], _ = t[n++] ^ r[i++], f = t[n++] ^ r[i++], p = t[n++] ^ r[i++], b = t[n++] ^ r[i++], x = t[n++] ^ r[i++], S = t[n++] ^ r[i++], C = s, w = c, T = l, E = d, D = u, O = v, k = y, A = m, j = h, M = g, N = _, P = f, F = p, I = b, L = x, R = S;
	for (let t = 0; t < 8; t += 2) D ^= e(C + F | 0, 7), j ^= e(D + C | 0, 9), F ^= e(j + D | 0, 13), C ^= e(F + j | 0, 18), M ^= e(O + w | 0, 7), I ^= e(M + O | 0, 9), w ^= e(I + M | 0, 13), O ^= e(w + I | 0, 18), L ^= e(N + k | 0, 7), T ^= e(L + N | 0, 9), k ^= e(T + L | 0, 13), N ^= e(k + T | 0, 18), E ^= e(R + P | 0, 7), A ^= e(E + R | 0, 9), P ^= e(A + E | 0, 13), R ^= e(P + A | 0, 18), w ^= e(C + E | 0, 7), T ^= e(w + C | 0, 9), E ^= e(T + w | 0, 13), C ^= e(E + T | 0, 18), k ^= e(O + D | 0, 7), A ^= e(k + O | 0, 9), D ^= e(A + k | 0, 13), O ^= e(D + A | 0, 18), P ^= e(N + M | 0, 7), j ^= e(P + N | 0, 9), M ^= e(j + P | 0, 13), N ^= e(M + j | 0, 18), F ^= e(R + L | 0, 7), I ^= e(F + R | 0, 9), L ^= e(I + F | 0, 13), R ^= e(L + I | 0, 18);
	a[o++] = s + C | 0, a[o++] = c + w | 0, a[o++] = l + T | 0, a[o++] = d + E | 0, a[o++] = u + D | 0, a[o++] = v + O | 0, a[o++] = y + k | 0, a[o++] = m + A | 0, a[o++] = h + j | 0, a[o++] = g + M | 0, a[o++] = _ + N | 0, a[o++] = f + P | 0, a[o++] = p + F | 0, a[o++] = b + I | 0, a[o++] = x + L | 0, a[o++] = S + R | 0;
}
function f(e, t, n, r, i) {
	let a = r + 0, o = r + 16 * i;
	for (let r = 0; r < 16; r++) n[o + r] = e[t + (2 * i - 1) * 16 + r];
	for (let r = 0; r < i; r++, a += 16, t += 16) _(n, o, e, t, n, a), r > 0 && (o += 16), _(n, a, e, t += 16, n, o);
}
var p = 1024 * (2 ** 20 + 1 + 1);
function b(e, t, n) {
	let { N: r, r: i, p: s, dkLen: c, blockSize32: l, V: m, B32: h, B: _, tmp: b, blockMixCb: x } = function(e, t, n) {
		let { N: r, r: i, p: s, dkLen: c, asyncTick: l, maxmem: v, onProgress: m } = o({
			dkLen: 32,
			asyncTick: 10,
			maxmem: p
		}, n);
		if (d(r, "N"), d(i, "r"), d(s, "p"), d(c, "dkLen"), d(l, "asyncTick"), d(v, "maxmem"), m !== void 0 && typeof m != "function") throw Error("\"onProgress\" must be a function");
		if (i < 1) throw Error("\"r\" expected integer >= 1");
		let h = 128 * i, _ = h / 4, f = 2 ** 32;
		if (r <= 1 || r & r - 1 || r > f) throw Error("\"N\" expected a power of 2, and 2^1 <= N <= 2^32");
		if (s < 1 || s > (f - 1) * 32 / h) throw Error("\"p\" expected integer 1..((2^32 - 1) * 32) / (128 * r)");
		if (c < 1 || c > (f - 1) * 32) throw Error("\"dkLen\" expected integer 1..(2^32 - 1) * 32");
		let b = h * (r + s + 1);
		if (b > v) throw Error("\"maxmem\" limit was hit: memUsed(128*r*(N+p+1))=" + b + ", maxmem=" + v);
		let x = g(a, e, t, {
			c: 1,
			dkLen: h * s
		}), S = y(x), C = y(new Uint8Array(h * r)), w = y(new Uint8Array(h)), T = () => {};
		if (m) {
			let e = 2 * r * s, t = Math.max(Math.floor(e / 1e4), 1), n = 0;
			T = () => {
				if (n++, m && (!(n % t) || n === e)) try {
					m(n / e);
				} catch (e) {
					throw u(x, C, w), e;
				}
			};
		}
		return {
			N: r,
			r: i,
			p: s,
			dkLen: c,
			blockSize32: _,
			V: C,
			B32: S,
			B: x,
			tmp: w,
			blockMixCb: T,
			asyncTick: l
		};
	}(e, t, n);
	v(h);
	for (let e = 0; e < s; e++) {
		let t = l * e;
		for (let e = 0; e < l; e++) m[e] = h[t + e];
		for (let e = 0, t = 0; e < r - 1; e++) f(m, t, m, t += l, i), x();
		f(m, (r - 1) * l, h, t, i), x();
		for (let e = 0; e < r; e++) {
			let e = (h[t + l - 16] & r - 1) >>> 0;
			for (let n = 0; n < l; n++) b[n] = h[t + n] ^ m[e * l + n];
			f(b, 0, h, t, i), x();
		}
	}
	return v(h), function(e, t, n, r, i) {
		let o = g(a, e, n, {
			c: 1,
			dkLen: t
		});
		return u(n, r, i), o;
	}(e, c, _, m, b);
}
var x = 5e3;
function S(e, n, i = 16, a = 2) {
	let o = r(16), c = 2 ** i, l = b(n.normalize("NFKC"), o, {
		N: c,
		r: 8,
		p: 1,
		dkLen: 32
	}), d = r(24), u = Uint8Array.from([a]), v = m(l, d, u).encrypt(e);
	return function(e, t) {
		return function(e, t) {
			let n = s.toWords(t);
			return s.encode(e, n, x);
		}(e, t);
	}("ncryptsec", t(Uint8Array.from([2]), Uint8Array.from([i]), o, d, u, v));
}
function C(e, t) {
	let { prefix: n, words: r } = s.decode(e, x);
	if (n !== "ncryptsec") throw Error(`invalid prefix ${n}, expected 'ncryptsec'`);
	let i = new Uint8Array(s.fromWords(r)), a = i[0];
	if (a !== 2) throw Error(`invalid version ${a}, expected 0x02`);
	let o = 2 ** i[1], c = i.slice(2, 18), l = i.slice(18, 42), d = i[42], u = Uint8Array.from([d]), v = i.slice(43), y = b(t.normalize("NFKC"), c, {
		N: o,
		r: 8,
		p: 1,
		dkLen: 32
	});
	return m(y, l, u).decrypt(v);
}
export { C as decrypt, S as encrypt };

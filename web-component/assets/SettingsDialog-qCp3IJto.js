import { $c as e, Bc as t, Bi as n, Eo as r, Fi as i, Gc as a, Go as o, Hc as s, Hi as c, Ho as l, Jc as u, Kc as d, Li as f, Qc as p, Ri as m, Ro as h, So as g, To as _, Uc as v, Uo as y, Va as b, Vc as x, Vi as S, Vo as C, Wc as w, Wo as T, Xc as E, Yc as D, Yi as O, Yr as k, Za as A, Zc as j, Zo as M, Zr as ee, _a as N, _n as P, a as te, bn as ne, c as re, ca as ie, cr as ae, ct as oe, da as se, dn as ce, eo as le, es as ue, fa as de, fi as fe, fn as pe, ga as me, gn as he, ha as ge, hn as _e, il as ve, kc as ye, l as be, la as xe, lo as Se, mn as Ce, no as we, ns as Te, o as Ee, on as et, pn as tt, ra as nt, sr as rt, to as it, ua as at, vn as ot, vo as st, xc as ct, yn as lt, zi as ut, zo as dt, zt as ft } from "./App-B3jIg9zH.js";
import { $ as pt, At as mt, B as ht, C as gt, D as _t, F as vt, I as yt, It as bt, J as F, K as I, M as xt, Mt as St, Nt as L, Q as Ct, R as wt, S as Tt, T as Et, U as R, V as z, X as en, Z as tn, _t as nn, a as rn, at as an, b as on, dt as sn, et as cn, f as ln, g as un, gt as B, ht as V, i as dn, it as H, kt as fn, lt as U, m as pn, mt as mn, n as hn, o as gn, ot as _n, pt as W, q as vn, r as yn, s as bn, t as xn, ut as Sn, w as Cn, wt as G, x as wn, xt as K, y as Tn, yt as q, z as En } from "./index-client-B10c4WQM.js";
import { t as er } from "./PanelPageHeader-BJugcFEO.js";
import { t as tr } from "./InfoPopoverButton-CfnBmI0T.js";
import { n as nr } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { t as rr } from "./menu-separator-DBpEqA2z.js";
import { n as ir } from "./relayConfigUtils-BsaTexZJ.js";
import { a as ar } from "./esm-BEXCbRCR.js";
import { n as or, t as sr } from "./SecretField-BsD_Ii9K.js";
import { n as cr, r as lr, t as ur } from "./secretKeyInput-D3ANPxP5.js";
var dr = l({
	component: "switch",
	parts: ["root", "thumb"]
}), fr = new M("Switch.Root"), pr = class e {
	static create(t) {
		return fr.set(new e(t));
	}
	opts;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = o(e.ref), this.onkeydown = this.onkeydown.bind(this), this.onclick = this.onclick.bind(this);
	}
	#e() {
		this.opts.checked.current = !this.opts.checked.current;
	}
	onkeydown(e) {
		e.key !== "Enter" && e.key !== " " || this.opts.disabled.current || (e.preventDefault(), this.#e());
	}
	onclick(e) {
		this.opts.disabled.current || this.#e();
	}
	#t = G(() => ({
		"data-disabled": h(this.opts.disabled.current),
		"data-state": T(this.opts.checked.current),
		"data-required": h(this.opts.required.current)
	}));
	get sharedProps() {
		return H(this.#t);
	}
	set sharedProps(e) {
		q(this.#t, e);
	}
	#n = G(() => ({ checked: this.opts.checked.current }));
	get snippetProps() {
		return H(this.#n);
	}
	set snippetProps(e) {
		q(this.#n, e);
	}
	#r = G(() => ({
		...this.sharedProps,
		id: this.opts.id.current,
		role: "switch",
		disabled: C(this.opts.disabled.current),
		"aria-checked": y(this.opts.checked.current, !1),
		"aria-required": dt(this.opts.required.current),
		[dr.root]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return H(this.#r);
	}
	set props(e) {
		q(this.#r, e);
	}
}, mr = class e {
	static create() {
		return new e(fr.get());
	}
	root;
	#e = G(() => this.root.opts.name.current !== void 0);
	get shouldRender() {
		return H(this.#e);
	}
	set shouldRender(e) {
		q(this.#e, e);
	}
	constructor(e) {
		this.root = e;
	}
	#t = G(() => ({
		type: "checkbox",
		name: this.root.opts.name.current,
		value: this.root.opts.value.current,
		checked: this.root.opts.checked.current,
		disabled: this.root.opts.disabled.current,
		required: this.root.opts.required.current
	}));
	get props() {
		return H(this.#t);
	}
	set props(e) {
		q(this.#t, e);
	}
}, hr = class e {
	static create(t) {
		return new e(t, fr.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = o(e.ref);
	}
	#e = G(() => ({ checked: this.root.opts.checked.current }));
	get snippetProps() {
		return H(this.#e);
	}
	set snippetProps(e) {
		q(this.#e, e);
	}
	#t = G(() => ({
		...this.root.sharedProps,
		id: this.opts.id.current,
		[dr.thumb]: "",
		...this.attachment
	}));
	get props() {
		return H(this.#t);
	}
	set props(e) {
		q(this.#t, e);
	}
};
function gr(e, t) {
	mt(t, !0);
	let n = mr.create();
	var r = vn(), i = mn(r), a = (e) => {
		st(e, rn(() => n.props));
	};
	z(i, (e) => {
		n.shouldRender && e(a);
	}), I(e, r), fn();
}
var _r = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id",
	"disabled",
	"required",
	"checked",
	"value",
	"name",
	"type",
	"onCheckedChange"
]), vr = F("<button><!></button>"), yr = F("<!> <!>", 1);
function br(e, t) {
	let n = en();
	mt(t, !0);
	let i = yn(t, "ref", 15, null), a = yn(t, "id", 19, () => _(n)), o = yn(t, "disabled", 3, !1), s = yn(t, "required", 3, !1), c = yn(t, "checked", 15, !1), l = yn(t, "value", 3, "on"), u = yn(t, "name", 3, void 0), d = yn(t, "type", 3, "button"), f = yn(t, "onCheckedChange", 3, r), p = dn(t, _r), m = pr.create({
		checked: Te(() => c(), (e) => {
			c(e), f()?.(e);
		}),
		disabled: Te(() => o() ?? !1),
		required: Te(() => s()),
		value: Te(() => l()),
		name: Te(() => u()),
		id: Te(() => a()),
		ref: Te(() => i(), (e) => i(e))
	}), h = G(() => ue(p, m.props, { type: d() }));
	var g = yr(), v = mn(g), y = (e) => {
		var n = vn(), r = mn(n);
		{
			let e = G(() => ({
				props: H(h),
				...m.snippetProps
			}));
			yt(r, () => t.child, () => H(e));
		}
		I(e, n);
	}, b = (e) => {
		var n = vr();
		Tn(n, () => ({ ...H(h) }));
		var r = W(n);
		yt(r, () => t.children ?? bt, () => m.snippetProps), L(n), I(e, n);
	};
	z(v, (e) => {
		t.child ? e(y) : e(b, -1);
	}), gr(B(v, 2), {}), I(e, g), fn();
}
var xr = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id"
]), Sr = F("<span><!></span>");
function Cr(e, t) {
	let n = en();
	mt(t, !0);
	let r = yn(t, "ref", 15, null), i = yn(t, "id", 19, () => _(n)), a = dn(t, xr), o = hr.create({
		id: Te(() => i()),
		ref: Te(() => r(), (e) => r(e))
	}), s = G(() => ue(a, o.props));
	var c = vn(), l = mn(c), u = (e) => {
		var n = vn(), r = mn(n);
		{
			let e = G(() => ({
				props: H(s),
				...o.snippetProps
			}));
			yt(r, () => t.child, () => H(e));
		}
		I(e, n);
	}, d = (e) => {
		var n = Sr();
		Tn(n, () => ({ ...H(s) }));
		var r = W(n);
		yt(r, () => t.children ?? bt, () => o.snippetProps), L(n), I(e, n);
	};
	z(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), I(e, c), fn();
}
var wr = {
	203: (e, t) => {
		function n(e) {
			if (!Number.isSafeInteger(e)) throw Error(`Wrong integer: ${e}`);
		}
		function r(...e) {
			let t = (e, t) => (n) => e(t(n));
			return {
				encode: Array.from(e).reverse().reduce(((e, n) => e ? t(e, n.encode) : n.encode), void 0),
				decode: e.reduce(((e, n) => e ? t(e, n.decode) : n.decode), void 0)
			};
		}
		function i(e) {
			return {
				encode: (t) => {
					if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("alphabet.encode input should be an array of numbers");
					return t.map(((t) => {
						if (n(t), t < 0 || t >= e.length) throw Error(`Digit index outside alphabet: ${t} (alphabet: ${e.length})`);
						return e[t];
					}));
				},
				decode: (t) => {
					if (!Array.isArray(t) || t.length && typeof t[0] != "string") throw Error("alphabet.decode input should be array of strings");
					return t.map(((t) => {
						if (typeof t != "string") throw Error(`alphabet.decode: not string element=${t}`);
						let n = e.indexOf(t);
						if (n === -1) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
						return n;
					}));
				}
			};
		}
		function a(e = "") {
			if (typeof e != "string") throw Error("join separator should be string");
			return {
				encode: (t) => {
					if (!Array.isArray(t) || t.length && typeof t[0] != "string") throw Error("join.encode input should be array of strings");
					for (let e of t) if (typeof e != "string") throw Error(`join.encode: non-string input=${e}`);
					return t.join(e);
				},
				decode: (t) => {
					if (typeof t != "string") throw Error("join.decode input should be string");
					return t.split(e);
				}
			};
		}
		function o(e, t = "=") {
			if (n(e), typeof t != "string") throw Error("padding chr should be string");
			return {
				encode(n) {
					if (!Array.isArray(n) || n.length && typeof n[0] != "string") throw Error("padding.encode input should be array of strings");
					for (let e of n) if (typeof e != "string") throw Error(`padding.encode: non-string input=${e}`);
					for (; n.length * e % 8;) n.push(t);
					return n;
				},
				decode(n) {
					if (!Array.isArray(n) || n.length && typeof n[0] != "string") throw Error("padding.encode input should be array of strings");
					for (let e of n) if (typeof e != "string") throw Error(`padding.decode: non-string input=${e}`);
					let r = n.length;
					if (r * e % 8) throw Error("Invalid padding: string should have whole number of bytes");
					for (; r > 0 && n[r - 1] === t; r--) if (!((r - 1) * e % 8)) throw Error("Invalid padding: string has too much padding");
					return n.slice(0, r);
				}
			};
		}
		function s(e) {
			if (typeof e != "function") throw Error("normalize fn should be function");
			return {
				encode: (e) => e,
				decode: (t) => e(t)
			};
		}
		function c(e, t, r) {
			if (t < 2) throw Error(`convertRadix: wrong from=${t}, base cannot be less than 2`);
			if (r < 2) throw Error(`convertRadix: wrong to=${r}, base cannot be less than 2`);
			if (!Array.isArray(e)) throw Error("convertRadix: data should be array");
			if (!e.length) return [];
			let i = 0, a = [], o = Array.from(e);
			for (o.forEach(((e) => {
				if (n(e), e < 0 || e >= t) throw Error(`Wrong integer: ${e}`);
			}));;) {
				let e = 0, n = !0;
				for (let a = i; a < o.length; a++) {
					let s = o[a], c = t * e + s;
					if (!Number.isSafeInteger(c) || t * e / t !== e || c - s != t * e || (e = c % r, o[a] = Math.floor(c / r), !Number.isSafeInteger(o[a]) || o[a] * r + e !== c)) throw Error("convertRadix: carry overflow");
					n && (o[a] ? n = !1 : i = a);
				}
				if (a.push(e), n) break;
			}
			for (let t = 0; t < e.length - 1 && e[t] === 0; t++) a.push(0);
			return a.reverse();
		}
		Object.defineProperty(t, "__esModule", { value: !0 }), t.bytes = t.stringToBytes = t.str = t.bytesToString = t.hex = t.utf8 = t.bech32m = t.bech32 = t.base58check = t.base58xmr = t.base58xrp = t.base58flickr = t.base58 = t.base64url = t.base64 = t.base32crockford = t.base32hex = t.base32 = t.base16 = t.utils = t.assertNumber = void 0, t.assertNumber = n;
		let l = (e, t) => t ? l(t, e % t) : e, u = (e, t) => e + (t - l(e, t));
		function d(e, t, r, i) {
			if (!Array.isArray(e)) throw Error("convertRadix2: data should be array");
			if (t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
			if (r <= 0 || r > 32) throw Error(`convertRadix2: wrong to=${r}`);
			if (u(t, r) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${r} carryBits=${u(t, r)}`);
			let a = 0, o = 0, s = 2 ** r - 1, c = [];
			for (let i of e) {
				if (n(i), i >= 2 ** t) throw Error(`convertRadix2: invalid data word=${i} from=${t}`);
				if (a = a << t | i, o + t > 32) throw Error(`convertRadix2: carry overflow pos=${o} from=${t}`);
				for (o += t; o >= r; o -= r) c.push((a >> o - r & s) >>> 0);
				a &= 2 ** o - 1;
			}
			if (a = a << r - o & s, !i && o >= t) throw Error("Excess padding");
			if (!i && a) throw Error(`Non-zero padding: ${a}`);
			return i && o > 0 && c.push(a >>> 0), c;
		}
		function f(e) {
			return n(e), {
				encode: (t) => {
					if (!(t instanceof Uint8Array)) throw Error("radix.encode input should be Uint8Array");
					return c(Array.from(t), 256, e);
				},
				decode: (t) => {
					if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("radix.decode input should be array of strings");
					return Uint8Array.from(c(t, e, 256));
				}
			};
		}
		function p(e, t = !1) {
			if (n(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
			if (u(8, e) > 32 || u(e, 8) > 32) throw Error("radix2: carry overflow");
			return {
				encode: (n) => {
					if (!(n instanceof Uint8Array)) throw Error("radix2.encode input should be Uint8Array");
					return d(Array.from(n), 8, e, !t);
				},
				decode: (n) => {
					if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("radix2.decode input should be array of strings");
					return Uint8Array.from(d(n, e, 8, t));
				}
			};
		}
		function m(e) {
			if (typeof e != "function") throw Error("unsafeWrapper fn should be function");
			return function(...t) {
				try {
					return e.apply(null, t);
				} catch {}
			};
		}
		function h(e, t) {
			if (n(e), typeof t != "function") throw Error("checksum fn should be function");
			return {
				encode(n) {
					if (!(n instanceof Uint8Array)) throw Error("checksum.encode: input should be Uint8Array");
					let r = t(n).slice(0, e), i = new Uint8Array(n.length + e);
					return i.set(n), i.set(r, n.length), i;
				},
				decode(n) {
					if (!(n instanceof Uint8Array)) throw Error("checksum.decode: input should be Uint8Array");
					let r = n.slice(0, -e), i = t(r).slice(0, e), a = n.slice(-e);
					for (let t = 0; t < e; t++) if (i[t] !== a[t]) throw Error("Invalid checksum");
					return r;
				}
			};
		}
		t.utils = {
			alphabet: i,
			chain: r,
			checksum: h,
			radix: f,
			radix2: p,
			join: a,
			padding: o
		}, t.base16 = r(p(4), i("0123456789ABCDEF"), a("")), t.base32 = r(p(5), i("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), o(5), a("")), t.base32hex = r(p(5), i("0123456789ABCDEFGHIJKLMNOPQRSTUV"), o(5), a("")), t.base32crockford = r(p(5), i("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), a(""), s(((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")))), t.base64 = r(p(6), i("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), o(6), a("")), t.base64url = r(p(6), i("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), o(6), a(""));
		let g = (e) => r(f(58), i(e), a(""));
		t.base58 = g("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"), t.base58flickr = g("123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"), t.base58xrp = g("rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz");
		let _ = [
			0,
			2,
			3,
			5,
			6,
			7,
			9,
			10,
			11
		];
		t.base58xmr = {
			encode(e) {
				let n = "";
				for (let r = 0; r < e.length; r += 8) {
					let i = e.subarray(r, r + 8);
					n += t.base58.encode(i).padStart(_[i.length], "1");
				}
				return n;
			},
			decode(e) {
				let n = [];
				for (let r = 0; r < e.length; r += 11) {
					let i = e.slice(r, r + 11), a = _.indexOf(i.length), o = t.base58.decode(i);
					for (let e = 0; e < o.length - a; e++) if (o[e] !== 0) throw Error("base58xmr: wrong padding");
					n = n.concat(Array.from(o.slice(o.length - a)));
				}
				return Uint8Array.from(n);
			}
		}, t.base58check = (e) => r(h(4, ((t) => e(e(t)))), t.base58);
		let v = r(i("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), a("")), y = [
			996825010,
			642813549,
			513874426,
			0x3d4233dd,
			705979059
		];
		function b(e) {
			let t = e >> 25, n = (33554431 & e) << 5;
			for (let e = 0; e < y.length; e++) (t >> e & 1) == 1 && (n ^= y[e]);
			return n;
		}
		function x(e, t, n = 1) {
			let r = e.length, i = 1;
			for (let t = 0; t < r; t++) {
				let n = e.charCodeAt(t);
				if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
				i = b(i) ^ n >> 5;
			}
			i = b(i);
			for (let t = 0; t < r; t++) i = b(i) ^ 31 & e.charCodeAt(t);
			for (let e of t) i = b(i) ^ e;
			for (let e = 0; e < 6; e++) i = b(i);
			return i ^= n, v.encode(d([i % 2 ** 30], 30, 5, !1));
		}
		function S(e) {
			let t = e === "bech32" ? 1 : 734539939, n = p(5), r = n.decode, i = n.encode, a = m(r);
			function o(e, n = 90) {
				if (typeof e != "string") throw Error("bech32.decode input should be string, not " + typeof e);
				if (e.length < 8 || !1 !== n && e.length > n) throw TypeError(`Wrong string length: ${e.length} (${e}). Expected (8..${n})`);
				let r = e.toLowerCase();
				if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
				let i = (e = r).lastIndexOf("1");
				if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
				let a = e.slice(0, i), o = e.slice(i + 1);
				if (o.length < 6) throw Error("Data must be at least 6 characters long");
				let s = v.decode(o).slice(0, -6), c = x(a, s, t);
				if (!o.endsWith(c)) throw Error(`Invalid checksum in ${e}: expected "${c}"`);
				return {
					prefix: a,
					words: s
				};
			}
			return {
				encode: function(e, n, r = 90) {
					if (typeof e != "string") throw Error("bech32.encode prefix should be string, not " + typeof e);
					if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("bech32.encode words should be array of numbers, not " + typeof n);
					let i = e.length + 7 + n.length;
					if (!1 !== r && i > r) throw TypeError(`Length ${i} exceeds limit ${r}`);
					return `${e = e.toLowerCase()}1${v.encode(n)}${x(e, n, t)}`;
				},
				decode: o,
				decodeToBytes: function(e) {
					let { prefix: t, words: n } = o(e, !1);
					return {
						prefix: t,
						words: n,
						bytes: r(n)
					};
				},
				decodeUnsafe: m(o),
				fromWords: r,
				fromWordsUnsafe: a,
				toWords: i
			};
		}
		t.bech32 = S("bech32"), t.bech32m = S("bech32m"), t.utf8 = {
			encode: (e) => new TextDecoder().decode(e),
			decode: (e) => new TextEncoder().encode(e)
		}, t.hex = r(p(4), i("0123456789abcdef"), a(""), s(((e) => {
			if (typeof e != "string" || e.length % 2) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
			return e.toLowerCase();
		})));
		let C = {
			utf8: t.utf8,
			hex: t.hex,
			base16: t.base16,
			base32: t.base32,
			base64: t.base64,
			base64url: t.base64url,
			base58: t.base58,
			base58xmr: t.base58xmr
		}, w = `Invalid encoding type. Available types: ${Object.keys(C).join(", ")}`;
		t.bytesToString = (e, t) => {
			if (typeof e != "string" || !C.hasOwnProperty(e)) throw TypeError(w);
			if (!(t instanceof Uint8Array)) throw TypeError("bytesToString() expects Uint8Array");
			return C[e].encode(t);
		}, t.str = t.bytesToString, t.stringToBytes = (e, t) => {
			if (!C.hasOwnProperty(e)) throw TypeError(w);
			if (typeof t != "string") throw TypeError("stringToBytes() expects string");
			return C[e].decode(t);
		}, t.bytes = t.stringToBytes;
	},
	806: (e, t, n) => {
		n.d(t, { A: () => s });
		var r = n(601), i = n.n(r), a = n(314), o = n.n(a)()(i());
		o.push([
			e.id,
			".zap-sender.with-comment {\n  border-radius: 6px 6px 0 0;\n}\n\n/* Color Classes Generator */\n[class*=\"zap-amount-\"] .zap-sender {\n  border-radius: 6px;\n}\n\n[class*=\"zap-amount-\"] .zap-sender.with-comment {\n  border-radius: 6px 6px 0 0;\n}\n\n[class*=\"zap-amount-\"] .zap-details {\n  padding-top: 8px;\n  padding-bottom: 8px;\n}\n\n/* Amount-based Styles */\n.zap-amount-100 .zap-sender {\n  background-color: var(--zap-100);\n}\n\n.zap-amount-200 .zap-sender {\n  background-color: var(--zap-200);\n}\n\n.zap-amount-500 .zap-sender {\n  background-color: var(--zap-500);\n}\n\n.zap-amount-1k .zap-sender {\n  background-color: var(--zap-1k);\n}\n\n.zap-amount-2k .zap-sender {\n  background-color: var(--zap-2k);\n}\n\n.zap-amount-5k .zap-sender {\n  background-color: var(--zap-5k);\n}\n\n.zap-amount-10k .zap-sender {\n  background-color: var(--zap-10k);\n}\n\n/* Details Background Colors */\n.zap-amount-100 .zap-details {\n  background-color: var(--zap-100-light);\n}\n\n.zap-amount-200 .zap-details {\n  background-color: var(--zap-200-light);\n}\n\n.zap-amount-500 .zap-details {\n  background-color: var(--zap-500-light);\n}\n\n.zap-amount-1k .zap-details {\n  background-color: var(--zap-1k-light);\n}\n\n.zap-amount-2k .zap-details {\n  background-color: var(--zap-2k-light);\n}\n\n.zap-amount-5k .zap-details {\n  background-color: var(--zap-5k-light);\n}\n\n.zap-amount-10k .zap-details {\n  background-color: var(--zap-10k-light);\n}\n\n/* Dark Text Colors */\n.zap-amount-100,\n.zap-amount-2k,\n.zap-amount-5k,\n.zap-amount-10k {\n  .zap-amount {\n    color: var(--text-light);\n  }\n\n  .sender-name {\n    color: var(--text-light-secondary);\n  }\n\n  .sender-pubkey {\n    color: var(--text-light-tertiary);\n  }\n\n  .zap-comment {\n    color: var(--text-light);\n  }\n}\n\n/* Light Text Colors */\n.zap-amount-200,\n.zap-amount-500,\n.zap-amount-1k {\n  .zap-amount {\n    color: var(--text-dark);\n  }\n\n  .sender-name {\n    color: var(--text-dark-secondary);\n  }\n\n  .sender-pubkey {\n    color: var(--text-dark-tertiary);\n  }\n\n  .zap-comment {\n    color: var(--text-dark);\n  }\n}",
			""
		]);
		let s = o;
	},
	540: (e, t, n) => {
		n.r(t), n.d(t, { default: () => l });
		var r = n(601), i = n.n(r), a = n(314), o = n.n(a), s = n(806), c = o()(i());
		c.i(s.A), c.push([
			e.id,
			"/* styles.css */\n\n:host {\n  --main-font: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen,\n    Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif;\n  --main-text: Black;\n  --pubkey-text: #888;\n  --custom-title-text: #555;\n  --stats-item-text: #333;\n  --name-text: #444;\n  --dialog-bg: #ffffff;\n  --zap-stats-bg: #edf2f7;\n  --hover-bg: #edf2f7;\n  --border: #ddd;\n  --skeleton: #fdfdfd;\n  --skeleton2: #e2e5ec;\n  --zap-stats-skeleton-bg: #bbc5cf;\n  --new-mark: #22c55e;\n\n  /* Zap Amount Colors */\n  --zap-100: #1565c0;\n  --zap-200: #00b8d4;\n  --zap-500: #00bfa5;\n  --zap-1k: #ffb300;\n  --zap-2k: #e65100;\n  --zap-5k: #c2185b;\n  --zap-10k: #d00000;\n\n  /* Light Variants */\n  --zap-100-light: #1e88e5;\n  --zap-200-light: #00e5ff;\n  --zap-500-light: #1de9b6;\n  --zap-1k-light: #ffca28;\n  --zap-2k-light: #f57c00;\n  --zap-5k-light: #e91e63;\n  --zap-10k-light: #e62117;\n\n  /* Text Colors */\n  --text-light: #ffffff;\n  --text-light-secondary: rgba(255, 255, 255, 0.9);\n  --text-light-tertiary: rgba(255, 255, 255, 0.5);\n  --text-dark: #000000;\n  --text-dark-secondary: rgba(0, 0, 0, 0.7);\n  --text-dark-tertiary: rgba(0, 0, 0, 0.5);\n}\n\n* {\n  box-sizing: border-box;\n}\n\nbutton {\n  color: var(--main-text);\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n\n.dialog {\n  font-family: var(--main-font);\n  color: var(--main-text);\n  font-size: medium;\n  font-weight: normal;\n  max-height: 700px;\n  height: 100dvh;\n  width: 360px;\n  margin: auto;\n  padding: 0;\n  border: none;\n  border-radius: 10px;\n  background: var(--dialog-bg);\n  display: flex;\n  flex-direction: column;\n}\n\n.close-dialog-button {\n  color: var(--custom-title-text);\n  font-size: 16px;\n  font-weight: 500;\n  position: absolute;\n  right: 0;\n  width: 2.625rem;\n  height: 2.625rem;\n  border: none;\n  border-radius: 50%;\n  background: none;\n  cursor: pointer;\n  padding: 10px;\n  text-align: center;\n}\n\n.close-dialog-button:hover {\n  background-color: var(--hover-bg);\n}\n\n.dialog-title {\n  height: 42px;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n\n  & a {\n    font-size: 0.9rem;\n    font-weight: normal;\n    color: var(--pubkey-text);\n    text-decoration: none;\n    cursor: pointer;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    display: inline-block;\n  }\n\n  & a:hover {\n    text-decoration: underline;\n  }\n}\n\n.dialog-title.custom-title a {\n  color: var(--custom-title-text);\n  font-weight: 600;\n  font-size: 1rem;\n}\n\n.zap-stats {\n  min-height: 80px;\n  padding: 6px 14px;\n  background: var(--zap-stats-bg);\n  border-radius: 6px;\n  display: grid;\n  grid-template-columns: 90px 1fr 40px;\n  grid-template-rows: repeat(3, 1fr);\n  gap: 4px;\n  margin: 0 8px;\n\n  .stats-item {\n    height: 23px;\n    color: var(--stats-item-text);\n    font-size: 0.9rem;\n\n    .number {\n      font-size: 1.1rem;\n      font-weight: 500;\n    }\n\n    .number.skeleton {\n      width: 100%;\n      background: linear-gradient(90deg,\n          var(--skeleton) 0%,\n          var(--zap-stats-skeleton-bg) 50%,\n          var(--skeleton) 100%);\n      background-size: 200% 100%;\n    }\n  }\n}\n\n.stats-item:nth-child(3n + 1) {\n  justify-content: flex-start;\n}\n\n.stats-item:nth-child(3n + 2),\n.stats-item:nth-child(3n + 3) {\n  justify-content: flex-end;\n}\n\n.text-muted {\n  margin-right: 16px;\n  opacity: 0.4;\n}\n\n.dialog-zap-list {\n  list-style-type: none;\n  margin: 10px 0;\n  padding: 0 6px;\n  flex: 1;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scroll-behavior: smooth;\n\n  /* スクロールバーのスタイリング */\n  &::-webkit-scrollbar {\n    width: 6px;\n    height: 6px;\n  }\n\n  &::-webkit-scrollbar-track {\n    background: transparent;\n    border-radius: 3px;\n  }\n\n  &::-webkit-scrollbar-thumb {\n    background: rgba(0, 0, 0, 0.1);\n    border-radius: 3px;\n    transition: background 0.2s;\n  }\n\n  &::-webkit-scrollbar-thumb:hover {\n    background: rgba(0, 0, 0, 0.2);\n  }\n\n  /* Firefox用のスクロールバースタイル */\n  scrollbar-width: thin;\n  scrollbar-color: rgba(0, 0, 0, 0.1) transparent;\n}\n\n.zap-list-item {\n  display: flex;\n  flex-direction: column;\n  border-top: 1px solid var(--border);\n  padding: 4px 0;\n}\n\n.zap-content {\n  display: flex;\n  flex-direction: column;\n}\n\n.reference-container {\n  display: flex;\n  flex-direction: column;\n}\n\n.zap-sender {\n  gap: 12px;\n  height: 46px;\n  justify-content: space-between;\n  padding: 6px;\n}\n\n.sender-icon {\n  flex-shrink: 0;\n\n  & img {\n    width: 100%;\n    height: 100%;\n    border-radius: 4px;\n    object-fit: cover;\n    object-position: center;\n  }\n}\n\n.sender-icon.is-new::before {\n  content: \"\";\n  position: absolute;\n  top: -4px;\n  left: -4px;\n  width: 8px;\n  height: 8px;\n  background-color: var(--new-mark);\n  border: 1px solid #fff;\n  border-radius: 50%;\n  z-index: 1;\n  animation: pulse 2500ms cubic-bezier(0.4, 0, 0.6, 1) infinite;\n}\n\n@keyframes pulse {\n  50% {\n    opacity: 0.3;\n  }\n}\n\n.sender-info {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: flex-start;\n  overflow: hidden;\n  min-width: 0;\n}\n\n.sender-name {\n  font-size: 0.9375rem;\n  font-weight: bold;\n  color: var(--name-text);\n}\n\n.sender-pubkey {\n  font-size: 0.625rem;\n  color: var(--pubkey-text);\n  margin-top: -1px;\n}\n\n.zap-amount {\n  font-size: 0.8rem;\n  white-space: nowrap;\n  flex-shrink: 0;\n\n  .number {\n    font-size: 1.4rem;\n    font-weight: 500;\n    text-align: right;\n  }\n}\n\n.zap-details {\n  padding: 2px 8px;\n  border-radius: 0 0 6px 6px;\n  margin: 0;\n}\n\n.zap-comment {\n  font-size: 0.9375rem;\n  margin: 0;\n  white-space: pre-wrap;\n  overflow-wrap: break-word;\n  max-width: 100%;\n}\n\n.no-zaps-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100%;\n  width: 100%;\n}\n\n.no-zaps-message {\n  text-align: center;\n  color: var(--pubkey-text);\n  font-size: 1.8rem;\n  font-weight: 700;\n}\n\n.zap-reference {\n  padding: 2px 0 2px 12px;\n  margin: 0;\n  font-size: 0.875rem;\n  color: var(--pubkey-text);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.reference-arrow {\n  flex-shrink: 0;\n\n  img {\n    height: 16px;\n    width: auto;\n  }\n}\n\n.reference-text {\n  font-size: 0.75rem;\n  margin: 0 2px;\n  flex-grow: 1;\n}\n\n.reference-link {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 1.5rem;\n  width: 2.6rem;\n  text-decoration: none;\n  border-left: 1px solid var(--border);\n  flex-shrink: 0;\n\n  & img {\n    height: 20px;\n    width: auto;\n  }\n}\n\n.zap-placeholder-name {\n  height: 30px;\n  width: 140px;\n}\n\n.zap-placeholder-name.skeleton {\n  width: 120px;\n  height: 19px;\n  margin: 2px 0;\n}\n\n.skeleton {\n  color: transparent;\n  border-radius: 2px;\n  background: linear-gradient(90deg,\n      var(--skeleton) 0%,\n      var(--skeleton2) 50%,\n      var(--skeleton) 100%);\n  background-size: 200% 100%;\n  animation: loading-animation 3.5s infinite;\n  opacity: 0.7;\n}\n\n@keyframes loading-animation {\n  0% {\n    background-position: 200% 0;\n  }\n\n  100% {\n    background-position: -200% 0;\n  }\n}\n\n/* 共通のテキストオーバーフロー処理 */\n.dialog-title,\n.sender-name,\n.sender-pubkey,\n.reference-text {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* 共通のフレックスボックス設定 */\n.zap-sender,\n.stats-item,\n.zap-details,\n.reference-link,\n.zap-reference {\n  display: flex;\n  align-items: center;\n}\n\n/* 共通のアイコンサイズ */\n.zap-placeholder-icon,\n.sender-icon {\n  width: 32px;\n  height: 32px;\n  border-radius: 4px;\n  position: relative;\n}\n\n.load-more-trigger {\n  height: 40px;\n  margin: 10px 0;\n  padding: 0;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.loading-spinner {\n  width: 24px;\n  height: 24px;\n  border: 3px solid var(--zap-stats-bg);\n  border-top: 3px solid var(--pubkey-text);\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n\n@keyframes spin {\n  0% {\n    transform: rotate(0deg);\n  }\n\n  100% {\n    transform: rotate(360deg);\n  }\n}",
			""
		]);
		let l = c;
	},
	314: (e) => {
		e.exports = function(e) {
			var t = [];
			return t.toString = function() {
				return this.map((function(t) {
					var n = "", r = t[5] !== void 0;
					return t[4] && (n += `@supports (${t[4]}) {`), t[2] && (n += `@media ${t[2]} {`), r && (n += `@layer${t[5].length > 0 ? ` ${t[5]}` : ""} {`), n += e(t), r && (n += "}"), t[2] && (n += "}"), t[4] && (n += "}"), n;
				})).join("");
			}, t.i = function(e, n, r, i, a) {
				typeof e == "string" && (e = [[
					null,
					e,
					void 0
				]]);
				var o = {};
				if (r) for (var s = 0; s < this.length; s++) {
					var c = this[s][0];
					c != null && (o[c] = !0);
				}
				for (var l = 0; l < e.length; l++) {
					var u = [].concat(e[l]);
					r && o[u[0]] || (a !== void 0 && (u[5] === void 0 || (u[1] = `@layer${u[5].length > 0 ? ` ${u[5]}` : ""} {${u[1]}}`), u[5] = a), n && (u[2] && (u[1] = `@media ${u[2]} {${u[1]}}`), u[2] = n), i && (u[4] ? (u[1] = `@supports (${u[4]}) {${u[1]}}`, u[4] = i) : u[4] = `${i}`), t.push(u));
				}
			}, t;
		};
	},
	601: (e) => {
		e.exports = function(e) {
			return e[1];
		};
	},
	705: (e, t, n) => {
		let { bech32: r, hex: i, utf8: a } = n(203), o = {
			bech32: "bc",
			pubKeyHash: 0,
			scriptHash: 5,
			validWitnessVersions: [0]
		}, s = {
			bech32: "tb",
			pubKeyHash: 111,
			scriptHash: 196,
			validWitnessVersions: [0]
		}, c = {
			bech32: "tbs",
			pubKeyHash: 111,
			scriptHash: 196,
			validWitnessVersions: [0]
		}, l = {
			bech32: "bcrt",
			pubKeyHash: 111,
			scriptHash: 196,
			validWitnessVersions: [0]
		}, u = {
			bech32: "sb",
			pubKeyHash: 63,
			scriptHash: 123,
			validWitnessVersions: [0]
		}, d = [
			"option_data_loss_protect",
			"initial_routing_sync",
			"option_upfront_shutdown_script",
			"gossip_queries",
			"var_onion_optin",
			"gossip_queries_ex",
			"option_static_remotekey",
			"payment_secret",
			"basic_mpp",
			"option_support_large_channel"
		], f = {
			m: BigInt(1e3),
			u: BigInt(1e6),
			n: BigInt(1e9),
			p: BigInt(1e12)
		}, p = BigInt("2100000000000000000"), m = BigInt(1e11), h = {
			payment_hash: 1,
			payment_secret: 16,
			description: 13,
			payee: 19,
			description_hash: 23,
			expiry: 6,
			min_final_cltv_expiry: 24,
			fallback_address: 9,
			route_hint: 3,
			feature_bits: 5,
			metadata: 27
		}, g = {};
		for (let e = 0, t = Object.keys(h); e < t.length; e++) {
			let n = t[e], r = h[t[e]].toString();
			g[r] = n;
		}
		let _ = {
			1: (e) => i.encode(r.fromWordsUnsafe(e)),
			16: (e) => i.encode(r.fromWordsUnsafe(e)),
			13: (e) => a.encode(r.fromWordsUnsafe(e)),
			19: (e) => i.encode(r.fromWordsUnsafe(e)),
			23: (e) => i.encode(r.fromWordsUnsafe(e)),
			27: (e) => i.encode(r.fromWordsUnsafe(e)),
			6: y,
			24: y,
			3: function(e) {
				let t = [], n, a, o, s, c, l = r.fromWordsUnsafe(e);
				for (; l.length > 0;) n = i.encode(l.slice(0, 33)), a = i.encode(l.slice(33, 41)), o = parseInt(i.encode(l.slice(41, 45)), 16), s = parseInt(i.encode(l.slice(45, 49)), 16), c = parseInt(i.encode(l.slice(49, 51)), 16), l = l.slice(51), t.push({
					pubkey: n,
					short_channel_id: a,
					fee_base_msat: o,
					fee_proportional_millionths: s,
					cltv_expiry_delta: c
				});
				return t;
			},
			5: function(e) {
				let t = e.slice().reverse().map(((e) => [
					!!(1 & e),
					!!(2 & e),
					!!(4 & e),
					!!(8 & e),
					!!(16 & e)
				])).reduce(((e, t) => e.concat(t)), []);
				for (; t.length < 2 * d.length;) t.push(!1);
				let n = {};
				d.forEach(((e, r) => {
					let i;
					i = t[2 * r] ? "required" : t[2 * r + 1] ? "supported" : "unsupported", n[e] = i;
				}));
				let r = t.slice(2 * d.length);
				return n.extra_bits = {
					start_bit: 2 * d.length,
					bits: r,
					has_required: r.reduce(((e, t, n) => n % 2 == 0 ? e || t : e || !1), !1)
				}, n;
			}
		};
		function v(e) {
			return (t) => ({
				tagCode: parseInt(e),
				words: r.encode("unknown", t, 2 ** 53 - 1)
			});
		}
		function y(e) {
			return e.reverse().reduce(((e, t, n) => e + t * 32 ** n), 0);
		}
		function b(e, t) {
			let n, r;
			if (e.slice(-1).match(/^[munp]$/)) n = e.slice(-1), r = e.slice(0, -1);
			else {
				if (e.slice(-1).match(/^[^munp0-9]$/)) throw Error("Not a valid multiplier for the amount");
				r = e;
			}
			if (!r.match(/^\d+$/)) throw Error("Not a valid human readable amount");
			let i = BigInt(r), a = n ? i * m / f[n] : i * m;
			if (n === "p" && i % BigInt(10) !== BigInt(0) || a > p) throw Error("Amount is outside of valid range");
			return t ? a.toString() : a;
		}
		e.exports = {
			decode: function(e, t) {
				if (typeof e != "string") throw Error("Lightning Payment Request must be string");
				if (e.slice(0, 2).toLowerCase() !== "ln") throw Error("Not a proper lightning payment request");
				let n = [], a = r.decode(e, 2 ** 53 - 1);
				e = e.toLowerCase();
				let d = a.prefix, f = a.words, p = e.slice(d.length + 1), m = f.slice(-104);
				f = f.slice(0, -104);
				let x = d.match(/^ln(\S+?)(\d*)([a-zA-Z]?)$/);
				if (x && !x[2] && (x = d.match(/^ln(\S+)$/)), !x) throw Error("Not a proper lightning payment request");
				n.push({
					name: "lightning_network",
					letters: "ln"
				});
				let S = x[1], C;
				if (t) {
					if (t.bech32 === void 0 || t.pubKeyHash === void 0 || t.scriptHash === void 0 || !Array.isArray(t.validWitnessVersions)) throw Error("Invalid network");
					C = t;
				} else switch (S) {
					case o.bech32:
						C = o;
						break;
					case s.bech32:
						C = s;
						break;
					case c.bech32:
						C = c;
						break;
					case l.bech32:
						C = l;
						break;
					case u.bech32: C = u;
				}
				if (!C || C.bech32 !== S) throw Error("Unknown coin bech32 prefix");
				n.push({
					name: "coin_network",
					letters: S,
					value: C
				});
				let w = x[2], T;
				w ? (T = b(w + x[3], !0), n.push({
					name: "amount",
					letters: x[2] + x[3],
					value: T
				})) : T = null, n.push({
					name: "separator",
					letters: "1"
				});
				let E = y(f.slice(0, 7)), D, O, k, A;
				for (f = f.slice(7), n.push({
					name: "timestamp",
					letters: p.slice(0, 7),
					value: E
				}), p = p.slice(7); f.length > 0;) {
					let e = f[0].toString();
					D = g[e] || "unknown_tag", O = _[e] || v(e), f = f.slice(1), k = y(f.slice(0, 2)), f = f.slice(2), A = f.slice(0, k), f = f.slice(k), n.push({
						name: D,
						tag: p[0],
						letters: p.slice(0, 3 + k),
						value: O(A)
					}), p = p.slice(3 + k);
				}
				n.push({
					name: "signature",
					letters: p.slice(0, 104),
					value: i.encode(r.fromWordsUnsafe(m))
				}), p = p.slice(104), n.push({
					name: "checksum",
					letters: p
				});
				let j = {
					paymentRequest: e,
					sections: n,
					get expiry() {
						let e = n.find(((e) => e.name === "expiry"));
						if (e) return M("timestamp") + e.value;
					},
					get route_hints() {
						return n.filter(((e) => e.name === "route_hint")).map(((e) => e.value));
					}
				};
				for (let e in h) e !== "route_hint" && Object.defineProperty(j, e, { get: () => M(e) });
				return j;
				function M(e) {
					let t = n.find(((t) => t.name === e));
					return t ? t.value : void 0;
				}
			},
			hrpToMillisat: b
		};
	},
	0: (e, t, n) => {
		var r = n(540);
		r && r.__esModule && (r = r.default), e.exports = typeof r == "string" ? r : r.toString();
	}
}, Tr = {};
function Er(e) {
	var t = Tr[e];
	if (t !== void 0) return t.exports;
	var n = Tr[e] = {
		id: e,
		exports: {}
	};
	return wr[e](n, n.exports, Er), n.exports;
}
Er.n = (e) => {
	var t = e && e.__esModule ? () => e.default : () => e;
	return Er.d(t, { a: t }), t;
}, Er.d = (e, t) => {
	for (var n in t) Er.o(t, n) && !Er.o(e, n) && Object.defineProperty(e, n, {
		enumerable: !0,
		get: t[n]
	});
}, Er.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), Er.r = (e) => {
	typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
};
var ei = {};
Er.d(ei, {
	vQ: () => Y,
	ZM: () => _v,
	yk: () => X,
	h0: () => y2,
	n_: () => e4,
	Xz: () => t4,
	Uv: () => d2,
	fU: () => v2,
	Dw: () => x2
});
var ti = {};
Er.r(ti), Er.d(ti, {
	OG: () => la,
	My: () => ea,
	Ph: () => ra,
	lX: () => ia,
	Id: () => ca,
	fg: () => fa,
	qj: () => sa,
	aT: () => na,
	lq: () => aa,
	z: () => oa,
	Q5: () => ma
});
var ni = {};
Er.r(ni), Er.d(ni, {
	Relay: () => cg,
	SimplePool: () => ug,
	finalizeEvent: () => df,
	fj: () => bh,
	generateSecretKey: () => lf,
	getEventHash: () => sf,
	getFilterLimit: () => yh,
	getPublicKey: () => uf,
	kinds: () => pf,
	matchFilter: () => gh,
	matchFilters: () => _h,
	mergeFilters: () => vh,
	nip04: () => t_,
	nip05: () => a_,
	nip10: () => p_,
	nip11: () => h_,
	nip13: () => v_,
	nip18: () => S_,
	nip19: () => dg,
	nip21: () => E_,
	nip25: () => r1,
	nip27: () => o1,
	nip28: () => u1,
	nip30: () => g1,
	nip39: () => S1,
	nip42: () => eg,
	nip44: () => T1,
	nip47: () => l0,
	nip57: () => p0,
	nip59: () => y0,
	nip98: () => av,
	parseReferences: () => e_,
	serializeEvent: () => of,
	sortEvents: () => Sd,
	utils: () => Cd,
	validateEvent: () => xd,
	verifiedSymbol: () => yd,
	verifyEvent: () => ff
});
var ri = Er(705);
function ii(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
function ai(e, ...t) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function oi(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
	ii(e.outputLen), ii(e.blockLen);
}
function si(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ci(e, t) {
	ai(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
var li = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0, ui = (e) => e instanceof Uint8Array, di = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), fi = (e, t) => e << 32 - t | e >>> t;
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
function pi(e) {
	if (typeof e == "string" && (e = function(e) {
		if (typeof e != "string") throw Error("utf8ToBytes expected string, got " + typeof e);
		return new Uint8Array(new TextEncoder().encode(e));
	}(e)), !ui(e)) throw Error("expected Uint8Array, got " + typeof e);
	return e;
}
var mi = class {
	clone() {
		return this._cloneInto();
	}
};
function hi(e = 32) {
	if (li && typeof li.getRandomValues == "function") return li.getRandomValues(new Uint8Array(e));
	throw Error("crypto.getRandomValues must be defined");
}
var gi = class extends mi {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = di(this.buffer);
	}
	update(e) {
		si(this);
		let { view: t, buffer: n, blockLen: r } = this, i = (e = pi(e)).length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o !== r) n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			else {
				let t = di(e);
				for (; r <= i - a; a += r) this.process(t, a);
			}
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		si(this), ci(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		(function(e, t, n, r) {
			if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
			let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
			e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
		})(n, r - 8, BigInt(8 * this.length), i), this.process(n, 0);
		let o = di(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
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
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, _i = (e, t, n) => e & t ^ e & n ^ t & n, vi = new Uint32Array([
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
]), yi = new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), bi = /* @__PURE__ */ new Uint32Array(64), xi = class extends gi {
	constructor() {
		super(64, 32, 8, !1), this.A = 0 | yi[0], this.B = 0 | yi[1], this.C = 0 | yi[2], this.D = 0 | yi[3], this.E = 0 | yi[4], this.F = 0 | yi[5], this.G = 0 | yi[6], this.H = 0 | yi[7];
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
		this.A = 0 | e, this.B = 0 | t, this.C = 0 | n, this.D = 0 | r, this.E = 0 | i, this.F = 0 | a, this.G = 0 | o, this.H = 0 | s;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) bi[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = bi[e - 15], n = bi[e - 2], r = fi(t, 7) ^ fi(t, 18) ^ t >>> 3, i = fi(n, 17) ^ fi(n, 19) ^ n >>> 10;
			bi[e] = i + bi[e - 7] + r + bi[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = l + (fi(o, 6) ^ fi(o, 11) ^ fi(o, 25)) + ((u = o) & s ^ ~u & c) + vi[e] + bi[e] | 0, d = (fi(n, 2) ^ fi(n, 13) ^ fi(n, 22)) + _i(n, r, i) | 0;
			l = c, c = s, s = o, o = a + t | 0, a = i, i = r, r = n, n = t + d | 0;
		}
		var u;
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		bi.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, Si = function(e) {
	let t = (t) => e().update(pi(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}((() => new xi())), Ci = BigInt(1), wi = BigInt(2), Ti = (e) => e instanceof Uint8Array, Ei = Array.from({ length: 256 }, ((e, t) => t.toString(16).padStart(2, "0")));
function ea(e) {
	if (!Ti(e)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += Ei[e[n]];
	return t;
}
function ta(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return BigInt(e === "" ? "0" : `0x${e}`);
}
function na(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	let t = e.length;
	if (t % 2) throw Error("padded hex string expected, got unpadded hex of length " + t);
	let n = new Uint8Array(t / 2);
	for (let t = 0; t < n.length; t++) {
		let r = 2 * t, i = e.slice(r, r + 2), a = Number.parseInt(i, 16);
		if (Number.isNaN(a) || a < 0) throw Error("Invalid byte sequence");
		n[t] = a;
	}
	return n;
}
function ra(e) {
	return ta(ea(e));
}
function ia(e) {
	if (!Ti(e)) throw Error("Uint8Array expected");
	return ta(ea(Uint8Array.from(e).reverse()));
}
function aa(e, t) {
	return na(e.toString(16).padStart(2 * t, "0"));
}
function oa(e, t) {
	return aa(e, t).reverse();
}
function sa(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = na(t);
	} catch (n) {
		throw Error(`${e} must be valid hex string, got "${t}". Cause: ${n}`);
	}
	else {
		if (!Ti(t)) throw Error(`${e} must be hex string or Uint8Array`);
		r = Uint8Array.from(t);
	}
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(`${e} expected ${n} bytes, got ${i}`);
	return r;
}
function ca(...e) {
	let t = new Uint8Array(e.reduce(((e, t) => e + t.length), 0)), n = 0;
	return e.forEach(((e) => {
		if (!Ti(e)) throw Error("Uint8Array expected");
		t.set(e, n), n += e.length;
	})), t;
}
var la = (e) => (wi << BigInt(e - 1)) - Ci, ua = (e) => new Uint8Array(e), da = (e) => Uint8Array.from(e);
function fa(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = ua(e), i = ua(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = ua()) => {
		i = s(da([0]), e), r = s(), e.length !== 0 && (i = s(da([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return ca(...n);
	};
	return (e, t) => {
		let n;
		for (o(), c(e); !(n = t(l()));) c();
		return o(), n;
	};
}
var pa = {
	bigint: (e) => typeof e == "bigint",
	function: (e) => typeof e == "function",
	boolean: (e) => typeof e == "boolean",
	string: (e) => typeof e == "string",
	stringOrUint8Array: (e) => typeof e == "string" || e instanceof Uint8Array,
	isSafeInteger: (e) => Number.isSafeInteger(e),
	array: (e) => Array.isArray(e),
	field: (e, t) => t.Fp.isValid(e),
	hash: (e) => typeof e == "function" && Number.isSafeInteger(e.outputLen)
};
function ma(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = pa[n];
		if (typeof i != "function") throw Error(`Invalid validator "${n}", expected function`);
		let a = e[t];
		if (!(r && a === void 0 || i(a, e))) throw Error(`Invalid param ${String(t)}=${a} (${typeof a}), expected ${n}`);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
var ha = BigInt(0), ga = BigInt(1), _a = BigInt(2), va = BigInt(3), ya = BigInt(4), ba = BigInt(5), xa = BigInt(8);
function Sa(e, t) {
	let n = e % t;
	return n >= ha ? n : t + n;
}
function Ca(e, t, n) {
	if (n <= ha || t < ha) throw Error("Expected power/modulo > 0");
	if (n === ga) return ha;
	let r = ga;
	for (; t > ha;) t & ga && (r = r * e % n), e = e * e % n, t >>= ga;
	return r;
}
function wa(e, t, n) {
	let r = e;
	for (; t-- > ha;) r *= r, r %= n;
	return r;
}
function Ta(e, t) {
	if (e === ha || t <= ha) throw Error(`invert: expected positive integers, got n=${e} mod=${t}`);
	let n = Sa(e, t), r = t, i = ha, a = ga, o = ga, s = ha;
	for (; n !== ha;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== ga) throw Error("invert: does not exist");
	return Sa(i, t);
}
function Ea(e) {
	if (e % ya === va) {
		let t = (e + ga) / ya;
		return function(e, n) {
			let r = e.pow(n, t);
			if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
			return r;
		};
	}
	if (e % xa === ba) {
		let t = (e - ba) / xa;
		return function(e, n) {
			let r = e.mul(n, _a), i = e.pow(r, t), a = e.mul(n, i), o = e.mul(e.mul(a, _a), i), s = e.mul(a, e.sub(o, e.ONE));
			if (!e.eql(e.sqr(s), n)) throw Error("Cannot find square root");
			return s;
		};
	}
	return function(e) {
		let t = (e - ga) / _a, n, r, i;
		for (n = e - ga, r = 0; n % _a === ha; n /= _a, r++);
		for (i = _a; i < e && Ca(i, t, e) !== e - ga; i++);
		if (r === 1) {
			let t = (e + ga) / ya;
			return function(e, n) {
				let r = e.pow(n, t);
				if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
				return r;
			};
		}
		let a = (n + ga) / _a;
		return function(e, o) {
			if (e.pow(o, t) === e.neg(e.ONE)) throw Error("Cannot find square root");
			let s = r, c = e.pow(e.mul(e.ONE, i), n), l = e.pow(o, a), u = e.pow(o, n);
			for (; !e.eql(u, e.ONE);) {
				if (e.eql(u, e.ZERO)) return e.ZERO;
				let t = 1;
				for (let n = e.sqr(u); t < s && !e.eql(n, e.ONE); t++) n = e.sqr(n);
				let n = e.pow(c, ga << BigInt(s - t - 1));
				c = e.sqr(n), l = e.mul(l, n), u = e.mul(u, c), s = t;
			}
			return l;
		};
	}(e);
}
var eo = [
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
function to(e, t) {
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function no(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function ro(e) {
	let t = no(e);
	return t + Math.ceil(t / 2);
}
var io = class extends mi {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, oi(e);
		let n = pi(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), i.fill(0);
	}
	update(e) {
		return si(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		si(this), ai(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, ao = (e, t, n) => new io(e, t).update(n).digest();
ao.create = (e, t) => new io(e, t);
var oo = BigInt(0), so = BigInt(1);
function co(e) {
	return ma(e.Fp, eo.reduce(((e, t) => (e[t] = "function", e)), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	})), ma(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...to(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
var { Ph: lo, aT: uo } = ti, fo = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_parseInt(e) {
		let { Err: t } = fo;
		if (e.length < 2 || e[0] !== 2) throw new t("Invalid signature integer tag");
		let n = e[1], r = e.subarray(2, n + 2);
		if (!n || r.length !== n) throw new t("Invalid signature integer: wrong length");
		if (128 & r[0]) throw new t("Invalid signature integer: negative");
		if (r[0] === 0 && !(128 & r[1])) throw new t("Invalid signature integer: unnecessary leading zero");
		return {
			d: lo(r),
			l: e.subarray(n + 2)
		};
	},
	toSig(e) {
		let { Err: t } = fo, n = typeof e == "string" ? uo(e) : e;
		if (!(n instanceof Uint8Array)) throw Error("ui8a expected");
		let r = n.length;
		if (r < 2 || n[0] != 48) throw new t("Invalid signature tag");
		if (n[1] !== r - 2) throw new t("Invalid signature: incorrect length");
		let { d: i, l: a } = fo._parseInt(n.subarray(2)), { d: o, l: s } = fo._parseInt(a);
		if (s.length) throw new t("Invalid signature: left bytes after parsing");
		return {
			r: i,
			s: o
		};
	},
	hexFromSig(e) {
		let t = (e) => 8 & Number.parseInt(e[0], 16) ? "00" + e : e, n = (e) => {
			let t = e.toString(16);
			return 1 & t.length ? `0${t}` : t;
		}, r = t(n(e.s)), i = t(n(e.r)), a = r.length / 2, o = i.length / 2, s = n(a), c = n(o);
		return `30${n(o + a + 4)}02${c}${i}02${s}${r}`;
	}
}, po = BigInt(0), mo = BigInt(1), ho = BigInt(3);
function go(e) {
	let t = function(e) {
		let t = co(e);
		ma(t, {
			a: "field",
			b: "field"
		}, {
			allowedPrivateKeyLengths: "array",
			wrapPrivateKey: "boolean",
			isTorsionFree: "function",
			clearCofactor: "function",
			allowInfinityPoint: "boolean",
			fromBytes: "function",
			toBytes: "function"
		});
		let { endo: n, Fp: r, a: i } = t;
		if (n) {
			if (!r.eql(i, r.ZERO)) throw Error("Endomorphism can only be defined for Koblitz curves that have a=0");
			if (typeof n != "object" || typeof n.beta != "bigint" || typeof n.splitScalar != "function") throw Error("Expected endomorphism with beta: bigint and splitScalar: function");
		}
		return Object.freeze({ ...t });
	}(e), { Fp: n } = t, r = t.toBytes || ((e, t, r) => {
		let i = t.toAffine();
		return ca(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
	}), i = t.fromBytes || ((e) => {
		let t = e.subarray(1);
		return {
			x: n.fromBytes(t.subarray(0, n.BYTES)),
			y: n.fromBytes(t.subarray(n.BYTES, 2 * n.BYTES))
		};
	});
	function a(e) {
		let { a: r, b: i } = t, a = n.sqr(e), o = n.mul(a, e);
		return n.add(n.add(o, n.mul(e, r)), i);
	}
	if (!n.eql(n.sqr(t.Gy), a(t.Gx))) throw Error("bad generator point: equation left != right");
	function o(e) {
		return typeof e == "bigint" && po < e && e < t.n;
	}
	function s(e) {
		if (!o(e)) throw Error("Expected valid bigint: 0 < bigint < curve.n");
	}
	function c(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t, o;
		if (n && typeof e != "bigint") {
			if (e instanceof Uint8Array && (e = ea(e)), typeof e != "string" || !n.includes(e.length)) throw Error("Invalid key");
			e = e.padStart(2 * r, "0");
		}
		try {
			o = typeof e == "bigint" ? e : ra(sa("private key", e, r));
		} catch {
			throw Error(`private key must be ${r} bytes, hex or bigint, not ${typeof e}`);
		}
		return i && (o = Sa(o, a)), s(o), o;
	}
	let l = /* @__PURE__ */ new Map();
	function u(e) {
		if (!(e instanceof d)) throw Error("ProjectivePoint expected");
	}
	class d {
		constructor(e, t, r) {
			if (this.px = e, this.py = t, this.pz = r, e == null || !n.isValid(e)) throw Error("x required");
			if (t == null || !n.isValid(t)) throw Error("y required");
			if (r == null || !n.isValid(r)) throw Error("z required");
		}
		static fromAffine(e) {
			let { x: t, y: r } = e || {};
			if (!e || !n.isValid(t) || !n.isValid(r)) throw Error("invalid affine point");
			if (e instanceof d) throw Error("projective point not allowed");
			let i = (e) => n.eql(e, n.ZERO);
			return i(t) && i(r) ? d.ZERO : new d(t, r, n.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		static normalizeZ(e) {
			let t = n.invertBatch(e.map(((e) => e.pz)));
			return e.map(((e, n) => e.toAffine(t[n]))).map(d.fromAffine);
		}
		static fromHex(e) {
			let t = d.fromAffine(i(sa("pointHex", e)));
			return t.assertValidity(), t;
		}
		static fromPrivateKey(e) {
			return d.BASE.multiply(c(e));
		}
		_setWindowSize(e) {
			this._WINDOW_SIZE = e, l.delete(this);
		}
		assertValidity() {
			if (this.is0()) {
				if (t.allowInfinityPoint && !n.is0(this.py)) return;
				throw Error("bad point: ZERO");
			}
			let { x: e, y: r } = this.toAffine();
			if (!n.isValid(e) || !n.isValid(r)) throw Error("bad point: x or y not FE");
			let i = n.sqr(r), o = a(e);
			if (!n.eql(i, o)) throw Error("bad point: equation left != right");
			if (!this.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (n.isOdd) return !n.isOdd(e);
			throw Error("Field doesn't support isOdd");
		}
		equals(e) {
			u(e);
			let { px: t, py: r, pz: i } = this, { px: a, py: o, pz: s } = e, c = n.eql(n.mul(t, s), n.mul(a, i)), l = n.eql(n.mul(r, s), n.mul(o, i));
			return c && l;
		}
		negate() {
			return new d(this.px, n.neg(this.py), this.pz);
		}
		double() {
			let { a: e, b: r } = t, i = n.mul(r, ho), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, f = n.mul(a, a), p = n.mul(o, o), m = n.mul(s, s), h = n.mul(a, o);
			return h = n.add(h, h), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, m), l = n.add(c, l), c = n.sub(p, l), l = n.add(p, l), l = n.mul(c, l), c = n.mul(h, c), u = n.mul(i, u), m = n.mul(e, m), h = n.sub(f, m), h = n.mul(e, h), h = n.add(h, u), u = n.add(f, f), f = n.add(u, f), f = n.add(f, m), f = n.mul(f, h), l = n.add(l, f), m = n.mul(o, s), m = n.add(m, m), f = n.mul(m, h), c = n.sub(c, f), u = n.mul(m, p), u = n.add(u, u), u = n.add(u, u), new d(c, l, u);
		}
		add(e) {
			u(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, f = n.ZERO, p = n.ZERO, m = t.a, h = n.mul(t.b, ho), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
			y = n.mul(y, b), b = n.add(g, _), y = n.sub(y, b), b = n.add(r, a);
			let x = n.add(o, c);
			return b = n.mul(b, x), x = n.add(g, v), b = n.sub(b, x), x = n.add(i, a), l = n.add(s, c), x = n.mul(x, l), l = n.add(_, v), x = n.sub(x, l), p = n.mul(m, b), l = n.mul(h, v), p = n.add(l, p), l = n.sub(_, p), p = n.add(_, p), f = n.mul(l, p), _ = n.add(g, g), _ = n.add(_, g), v = n.mul(m, v), b = n.mul(h, b), _ = n.add(_, v), v = n.sub(g, v), v = n.mul(m, v), b = n.add(b, v), g = n.mul(_, b), f = n.add(f, g), g = n.mul(x, b), l = n.mul(y, l), l = n.sub(l, g), g = n.mul(y, _), p = n.mul(x, p), p = n.add(p, g), new d(l, f, p);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(d.ZERO);
		}
		wNAF(e) {
			return p.wNAFCached(this, l, e, ((e) => {
				let t = n.invertBatch(e.map(((e) => e.pz)));
				return e.map(((e, n) => e.toAffine(t[n]))).map(d.fromAffine);
			}));
		}
		multiplyUnsafe(e) {
			let r = d.ZERO;
			if (e === po) return r;
			if (s(e), e === mo) return this;
			let { endo: i } = t;
			if (!i) return p.unsafeLadder(this, e);
			let { k1neg: a, k1: o, k2neg: c, k2: l } = i.splitScalar(e), u = r, f = r, m = this;
			for (; o > po || l > po;) o & mo && (u = u.add(m)), l & mo && (f = f.add(m)), m = m.double(), o >>= mo, l >>= mo;
			return a && (u = u.negate()), c && (f = f.negate()), f = new d(n.mul(f.px, i.beta), f.py, f.pz), u.add(f);
		}
		multiply(e) {
			s(e);
			let r, i, a = e, { endo: o } = t;
			if (o) {
				let { k1neg: e, k1: t, k2neg: s, k2: c } = o.splitScalar(a), { p: l, f: u } = this.wNAF(t), { p: f, f: m } = this.wNAF(c);
				l = p.constTimeNegate(e, l), f = p.constTimeNegate(s, f), f = new d(n.mul(f.px, o.beta), f.py, f.pz), r = l.add(f), i = u.add(m);
			} else {
				let { p: e, f: t } = this.wNAF(a);
				r = e, i = t;
			}
			return d.normalizeZ([r, i])[0];
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = d.BASE, i = (e, t) => t !== po && t !== mo && e.equals(r) ? e.multiply(t) : e.multiplyUnsafe(t), a = i(this, t).add(i(e, n));
			return a.is0() ? void 0 : a;
		}
		toAffine(e) {
			let { px: t, py: r, pz: i } = this, a = this.is0();
			e ??= a ? n.ONE : n.inv(i);
			let o = n.mul(t, e), s = n.mul(r, e), c = n.mul(i, e);
			if (a) return {
				x: n.ZERO,
				y: n.ZERO
			};
			if (!n.eql(c, n.ONE)) throw Error("invZ was invalid");
			return {
				x: o,
				y: s
			};
		}
		isTorsionFree() {
			let { h: e, isTorsionFree: n } = t;
			if (e === mo) return !0;
			if (n) return n(d, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === mo ? this : n ? n(d, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return this.assertValidity(), r(d, this, e);
		}
		toHex(e = !0) {
			return ea(this.toRawBytes(e));
		}
	}
	d.BASE = new d(t.Gx, t.Gy, n.ONE), d.ZERO = new d(n.ZERO, n.ONE, n.ZERO);
	let f = t.nBitLength, p = function(e, t) {
		let n = (e, t) => {
			let n = t.negate();
			return e ? n : t;
		}, r = (e) => ({
			windows: Math.ceil(t / e) + 1,
			windowSize: 2 ** (e - 1)
		});
		return {
			constTimeNegate: n,
			unsafeLadder(t, n) {
				let r = e.ZERO, i = t;
				for (; n > oo;) n & so && (r = r.add(i)), i = i.double(), n >>= so;
				return r;
			},
			precomputeWindow(e, t) {
				let { windows: n, windowSize: i } = r(t), a = [], o = e, s = o;
				for (let e = 0; e < n; e++) {
					s = o, a.push(s);
					for (let e = 1; e < i; e++) s = s.add(o), a.push(s);
					o = s.double();
				}
				return a;
			},
			wNAF(t, i, a) {
				let { windows: o, windowSize: s } = r(t), c = e.ZERO, l = e.BASE, u = BigInt(2 ** t - 1), d = 2 ** t, f = BigInt(t);
				for (let e = 0; e < o; e++) {
					let t = e * s, r = Number(a & u);
					a >>= f, r > s && (r -= d, a += so);
					let o = t, p = t + Math.abs(r) - 1, m = e % 2 != 0, h = r < 0;
					r === 0 ? l = l.add(n(m, i[o])) : c = c.add(n(h, i[p]));
				}
				return {
					p: c,
					f: l
				};
			},
			wNAFCached(e, t, n, r) {
				let i = e._WINDOW_SIZE || 1, a = t.get(e);
				return a || (a = this.precomputeWindow(e, i), i !== 1 && t.set(e, r(a))), this.wNAF(i, a, n);
			}
		};
	}(d, t.endo ? Math.ceil(f / 2) : f);
	return {
		CURVE: t,
		ProjectivePoint: d,
		normPrivateKeyToScalar: c,
		weierstrassEquation: a,
		isWithinCurveOrder: o
	};
}
function _o(e) {
	let t = function(e) {
		let t = co(e);
		return ma(t, {
			hash: "hash",
			hmac: "function",
			randomBytes: "function"
		}, {
			bits2int: "function",
			bits2int_modN: "function",
			lowS: "boolean"
		}), Object.freeze({
			lowS: !0,
			...t
		});
	}(e), { Fp: n, n: r } = t, i = n.BYTES + 1, a = 2 * n.BYTES + 1;
	function o(e) {
		return Sa(e, r);
	}
	function s(e) {
		return Ta(e, r);
	}
	let { ProjectivePoint: c, normPrivateKeyToScalar: l, weierstrassEquation: u, isWithinCurveOrder: d } = go({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = ca;
			return r ? o(Uint8Array.from([t.hasEvenY() ? 2 : 3]), a) : o(Uint8Array.from([4]), a, n.toBytes(i.y));
		},
		fromBytes(e) {
			let t = e.length, r = e[0], o = e.subarray(1);
			if (t !== i || r !== 2 && r !== 3) {
				if (t === a && r === 4) return {
					x: n.fromBytes(o.subarray(0, n.BYTES)),
					y: n.fromBytes(o.subarray(n.BYTES, 2 * n.BYTES))
				};
				throw Error(`Point of length ${t} was invalid. Expected ${i} compressed bytes or ${a} uncompressed bytes`);
			}
			{
				let e = ra(o);
				if (!(po < (s = e) && s < n.ORDER)) throw Error("Point is not on curve");
				let t = u(e), i = n.sqrt(t);
				return !(1 & ~r) != ((i & mo) === mo) && (i = n.neg(i)), {
					x: e,
					y: i
				};
			}
			var s;
		}
	}), f = (e) => ea(aa(e, t.nByteLength));
	function p(e) {
		return e > r >> mo;
	}
	let m = (e, t, n) => ra(e.slice(t, n));
	class h {
		constructor(e, t, n) {
			this.r = e, this.s = t, this.recovery = n, this.assertValidity();
		}
		static fromCompact(e) {
			let n = t.nByteLength;
			return e = sa("compactSignature", e, 2 * n), new h(m(e, 0, n), m(e, n, 2 * n));
		}
		static fromDER(e) {
			let { r: t, s: n } = fo.toSig(sa("DER", e));
			return new h(t, n);
		}
		assertValidity() {
			if (!d(this.r)) throw Error("r must be 0 < r < CURVE.n");
			if (!d(this.s)) throw Error("s must be 0 < s < CURVE.n");
		}
		addRecoveryBit(e) {
			return new h(this.r, this.s, e);
		}
		recoverPublicKey(e) {
			let { r, s: i, recovery: a } = this, l = y(sa("msgHash", e));
			if (a == null || ![
				0,
				1,
				2,
				3
			].includes(a)) throw Error("recovery id invalid");
			let u = a === 2 || a === 3 ? r + t.n : r;
			if (u >= n.ORDER) throw Error("recovery id 2 or 3 invalid");
			let d = 1 & a ? "03" : "02", p = c.fromHex(d + f(u)), m = s(u), h = o(-l * m), g = o(i * m), _ = c.BASE.multiplyAndAddUnsafe(p, h, g);
			if (!_) throw Error("point at infinify");
			return _.assertValidity(), _;
		}
		hasHighS() {
			return p(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new h(this.r, o(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return na(this.toDERHex());
		}
		toDERHex() {
			return fo.hexFromSig({
				r: this.r,
				s: this.s
			});
		}
		toCompactRawBytes() {
			return na(this.toCompactHex());
		}
		toCompactHex() {
			return f(this.r) + f(this.s);
		}
	}
	let g = {
		isValidPrivateKey(e) {
			try {
				return l(e), !0;
			} catch {
				return !1;
			}
		},
		normPrivateKeyToScalar: l,
		randomPrivateKey: () => {
			let e = ro(t.n);
			return function(e, t, n = !1) {
				let r = e.length, i = no(t), a = ro(t);
				if (r < 16 || r < a || r > 1024) throw Error(`expected ${a}-1024 bytes of input, got ${r}`);
				let o = Sa(n ? ra(e) : ia(e), t - ga) + ga;
				return n ? oa(o, i) : aa(o, i);
			}(t.randomBytes(e), t.n);
		},
		precompute: (e = 8, t = c.BASE) => (t._setWindowSize(e), t.multiply(BigInt(3)), t)
	};
	function _(e) {
		let t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
		return t ? r === i || r === a : n ? r === 2 * i || r === 2 * a : e instanceof c;
	}
	let v = t.bits2int || function(e) {
		let n = ra(e), r = 8 * e.length - t.nBitLength;
		return r > 0 ? n >> BigInt(r) : n;
	}, y = t.bits2int_modN || function(e) {
		return o(v(e));
	}, b = la(t.nBitLength);
	function x(e) {
		if (typeof e != "bigint") throw Error("bigint expected");
		if (!(po <= e && e < b)) throw Error(`bigint expected < 2^${t.nBitLength}`);
		return aa(e, t.nByteLength);
	}
	function S(e, r, i = C) {
		if (["recovered", "canonical"].some(((e) => e in i))) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: u } = t, { lowS: f, prehash: m, extraEntropy: g } = i;
		f ??= !0, e = sa("msgHash", e), m && (e = sa("prehashed msgHash", a(e)));
		let _ = y(e), b = l(r), S = [x(b), x(_)];
		if (g != null) {
			let e = !0 === g ? u(n.BYTES) : g;
			S.push(sa("extraEntropy", e));
		}
		let w = ca(...S), T = _;
		return {
			seed: w,
			k2sig: function(e) {
				let t = v(e);
				if (!d(t)) return;
				let n = s(t), r = c.BASE.multiply(t).toAffine(), i = o(r.x);
				if (i === po) return;
				let a = o(n * o(T + i * b));
				if (a === po) return;
				let l = (r.x === i ? 0 : 2) | Number(r.y & mo), u = a;
				return f && p(a) && (u = p(a) ? o(-a) : a, l ^= 1), new h(i, u, l);
			}
		};
	}
	let C = {
		lowS: t.lowS,
		prehash: !1
	}, w = {
		lowS: t.lowS,
		prehash: !1
	};
	return c.BASE._setWindowSize(8), {
		CURVE: t,
		getPublicKey: function(e, t = !0) {
			return c.fromPrivateKey(e).toRawBytes(t);
		},
		getSharedSecret: function(e, t, n = !0) {
			if (_(e)) throw Error("first arg must be private key");
			if (!_(t)) throw Error("second arg must be public key");
			return c.fromHex(t).multiply(l(e)).toRawBytes(n);
		},
		sign: function(e, n, r = C) {
			let { seed: i, k2sig: a } = S(e, n, r), o = t;
			return fa(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
		},
		verify: function(e, n, r, i = w) {
			let a = e;
			if (n = sa("msgHash", n), r = sa("publicKey", r), "strict" in i) throw Error("options.strict was renamed to lowS");
			let { lowS: l, prehash: u } = i, d, f;
			try {
				if (typeof a == "string" || a instanceof Uint8Array) try {
					d = h.fromDER(a);
				} catch (e) {
					if (!(e instanceof fo.Err)) throw e;
					d = h.fromCompact(a);
				}
				else {
					if (typeof a != "object" || typeof a.r != "bigint" || typeof a.s != "bigint") throw Error("PARSE");
					{
						let { r: e, s: t } = a;
						d = new h(e, t);
					}
				}
				f = c.fromHex(r);
			} catch (e) {
				if (e.message === "PARSE") throw Error("signature must be Signature instance, Uint8Array or hex string");
				return !1;
			}
			if (l && d.hasHighS()) return !1;
			u && (n = t.hash(n));
			let { r: p, s: m } = d, g = y(n), _ = s(m), v = o(g * _), b = o(p * _), x = c.BASE.multiplyAndAddUnsafe(f, v, b)?.toAffine();
			return !!x && o(x.x) === p;
		},
		ProjectivePoint: c,
		Signature: h,
		utils: g
	};
}
function vo(e) {
	return {
		hash: e,
		hmac: (t, ...n) => ao(e, t, function(...e) {
			let t = new Uint8Array(e.reduce(((e, t) => e + t.length), 0)), n = 0;
			return e.forEach(((e) => {
				if (!ui(e)) throw Error("Uint8Array expected");
				t.set(e, n), n += e.length;
			})), t;
		}(...n)),
		randomBytes: hi
	};
}
var yo = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), bo = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), xo = BigInt(1), So = BigInt(2), Co = (e, t) => (e + t / So) / t;
function wo(e) {
	let t = yo, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = wa(wa(wa(u, n, t) * u % t, n, t) * u % t, So, t) * l % t, f = wa(d, i, t) * d % t, p = wa(f, a, t) * f % t, m = wa(p, s, t) * p % t, h = wa(wa(wa(wa(wa(wa(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, So, t);
	if (!To.eql(To.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var To = function(e, t, n = !1, r = {}) {
	if (e <= ha) throw Error(`Expected Field ORDER > 0, got ${e}`);
	let { nBitLength: i, nByteLength: a } = to(e, t);
	if (a > 2048) throw Error("Field lengths over 2048 bytes are not supported");
	let o = Ea(e), s = Object.freeze({
		ORDER: e,
		BITS: i,
		BYTES: a,
		MASK: la(i),
		ZERO: ha,
		ONE: ga,
		create: (t) => Sa(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("Invalid field element: expected bigint, got " + typeof t);
			return ha <= t && t < e;
		},
		is0: (e) => e === ha,
		isOdd: (e) => (e & ga) === ga,
		neg: (t) => Sa(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => Sa(t * t, e),
		add: (t, n) => Sa(t + n, e),
		sub: (t, n) => Sa(t - n, e),
		mul: (t, n) => Sa(t * n, e),
		pow: (e, t) => function(e, t, n) {
			if (n < ha) throw Error("Expected power > 0");
			if (n === ha) return e.ONE;
			if (n === ga) return t;
			let r = e.ONE, i = t;
			for (; n > ha;) n & ga && (r = e.mul(r, i)), i = e.sqr(i), n >>= ga;
			return r;
		}(s, e, t),
		div: (t, n) => Sa(t * Ta(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => Ta(t, e),
		sqrt: r.sqrt || ((e) => o(s, e)),
		invertBatch: (e) => function(e, t) {
			let n = Array(t.length), r = t.reduce(((t, r, i) => e.is0(r) ? t : (n[i] = t, e.mul(t, r))), e.ONE), i = e.inv(r);
			return t.reduceRight(((t, r, i) => e.is0(r) ? t : (n[i] = e.mul(t, n[i]), e.mul(t, r))), i), n;
		}(s, e),
		cmov: (e, t, n) => n ? t : e,
		toBytes: (e) => n ? oa(e, a) : aa(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error(`Fp.fromBytes: expected ${a}, got ${e.length}`);
			return n ? ia(e) : ra(e);
		}
	});
	return Object.freeze(s);
}(yo, void 0, void 0, { sqrt: wo }), Eo = function(e, t) {
	let n = (t) => _o({
		...e,
		...vo(t)
	});
	return Object.freeze({
		...n(t),
		create: n
	});
}({
	a: BigInt(0),
	b: BigInt(7),
	Fp: To,
	n: bo,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: !0,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (e) => {
			let t = bo, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -xo * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = Co(a * e, t), c = Co(-r * e, t), l = Sa(e - s * n - c * i, t), u = Sa(-s * r - c * a, t), d = l > o, f = u > o;
			if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}
	}
}, Si), es = BigInt(0), ts = (e) => typeof e == "bigint" && es < e && e < yo, ns = {};
function rs(e, ...t) {
	let n = ns[e];
	if (n === void 0) {
		let t = Si(Uint8Array.from(e, ((e) => e.charCodeAt(0))));
		n = ca(t, t), ns[e] = n;
	}
	return Si(ca(n, ...t));
}
var is = (e) => e.toRawBytes(!0).slice(1), as = (e) => aa(e, 32), os = (e) => Sa(e, yo), ss = (e) => Sa(e, bo), cs = Eo.ProjectivePoint;
function ls(e) {
	let t = Eo.utils.normPrivateKeyToScalar(e), n = cs.fromPrivateKey(t);
	return {
		scalar: n.hasEvenY() ? t : ss(-t),
		bytes: is(n)
	};
}
function us(e) {
	if (!ts(e)) throw Error("bad x: need 0 < x < p");
	let t = wo(os(os(e * e) * e + BigInt(7)));
	t % So !== es && (t = os(-t));
	let n = new cs(e, t, xo);
	return n.assertValidity(), n;
}
function ds(...e) {
	return ss(ra(rs("BIP0340/challenge", ...e)));
}
function fs(e, t, n) {
	let r = sa("signature", e, 64), i = sa("message", t), a = sa("publicKey", n, 32);
	try {
		let e = us(ra(a)), t = ra(r.subarray(0, 32));
		if (!ts(t)) return !1;
		let n = ra(r.subarray(32, 64));
		if (!(typeof (l = n) == "bigint" && es < l && l < bo)) return !1;
		let u = ds(as(t), is(e), i), d = (o = e, s = n, c = ss(-u), cs.BASE.multiplyAndAddUnsafe(o, s, c));
		return !(!d || !d.hasEvenY() || d.toAffine().x !== t);
	} catch {
		return !1;
	}
	var o, s, c, l;
}
var ps = {
	getPublicKey: function(e) {
		return ls(e).bytes;
	},
	sign: function(e, t, n = hi(32)) {
		let r = sa("message", e), { bytes: i, scalar: a } = ls(t), o = ss(ra(rs("BIP0340/nonce", as(a ^ ra(rs("BIP0340/aux", sa("auxRand", n, 32)))), i, r)));
		if (o === es) throw Error("sign failed: k is zero");
		let { bytes: s, scalar: c } = ls(o), l = ds(s, i, r), u = /* @__PURE__ */ new Uint8Array(64);
		if (u.set(s, 0), u.set(as(ss(c + l * a)), 32), !fs(u, r, i)) throw Error("sign: Invalid signature produced");
		return u;
	},
	verify: fs,
	utils: {
		randomPrivateKey: Eo.utils.randomPrivateKey,
		lift_x: us,
		pointToBytes: is,
		numberToBytesBE: aa,
		bytesToNumberBE: ra,
		taggedHash: rs,
		mod: Sa
	}
}, ms = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0, hs = (e) => e instanceof Uint8Array, gs = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), _s = (e, t) => e << 32 - t | e >>> t;
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
var vs = Array.from({ length: 256 }, ((e, t) => t.toString(16).padStart(2, "0")));
function ys(e) {
	if (!hs(e)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += vs[e[n]];
	return t;
}
function bs(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	let t = e.length;
	if (t % 2) throw Error("padded hex string expected, got unpadded hex of length " + t);
	let n = new Uint8Array(t / 2);
	for (let t = 0; t < n.length; t++) {
		let r = 2 * t, i = e.slice(r, r + 2), a = Number.parseInt(i, 16);
		if (Number.isNaN(a) || a < 0) throw Error("Invalid byte sequence");
		n[t] = a;
	}
	return n;
}
function xs(e) {
	if (typeof e == "string" && (e = function(e) {
		if (typeof e != "string") throw Error("utf8ToBytes expected string, got " + typeof e);
		return new Uint8Array(new TextEncoder().encode(e));
	}(e)), !hs(e)) throw Error("expected Uint8Array, got " + typeof e);
	return e;
}
function Ss(...e) {
	let t = new Uint8Array(e.reduce(((e, t) => e + t.length), 0)), n = 0;
	return e.forEach(((e) => {
		if (!hs(e)) throw Error("Uint8Array expected");
		t.set(e, n), n += e.length;
	})), t;
}
var Cs = class {
	clone() {
		return this._cloneInto();
	}
};
function ws(e) {
	let t = (t) => e().update(xs(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function Ts(e = 32) {
	if (ms && typeof ms.getRandomValues == "function") return ms.getRandomValues(new Uint8Array(e));
	throw Error("crypto.getRandomValues must be defined");
}
function Es(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
function ec(e, ...t) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
var tc = {
	number: Es,
	bool: function(e) {
		if (typeof e != "boolean") throw Error(`Expected boolean, not ${e}`);
	},
	bytes: ec,
	hash: function(e) {
		if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
		Es(e.outputLen), Es(e.blockLen);
	},
	exists: function(e, t = !0) {
		if (e.destroyed) throw Error("Hash instance has been destroyed");
		if (t && e.finished) throw Error("Hash#digest() has already been called");
	},
	output: function(e, t) {
		ec(e);
		let n = t.outputLen;
		if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
	}
}, nc = class extends Cs {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = gs(this.buffer);
	}
	update(e) {
		tc.exists(this);
		let { view: t, buffer: n, blockLen: r } = this, i = (e = xs(e)).length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o !== r) n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			else {
				let t = gs(e);
				for (; r <= i - a; a += r) this.process(t, a);
			}
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		tc.exists(this), tc.output(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		(function(e, t, n, r) {
			if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
			let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
			e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
		})(n, r - 8, BigInt(8 * this.length), i), this.process(n, 0);
		let o = gs(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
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
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, rc = (e, t, n) => e & t ^ e & n ^ t & n, ic = new Uint32Array([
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
]), ac = new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), oc = /* @__PURE__ */ new Uint32Array(64), sc = class extends nc {
	constructor() {
		super(64, 32, 8, !1), this.A = 0 | ac[0], this.B = 0 | ac[1], this.C = 0 | ac[2], this.D = 0 | ac[3], this.E = 0 | ac[4], this.F = 0 | ac[5], this.G = 0 | ac[6], this.H = 0 | ac[7];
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
		this.A = 0 | e, this.B = 0 | t, this.C = 0 | n, this.D = 0 | r, this.E = 0 | i, this.F = 0 | a, this.G = 0 | o, this.H = 0 | s;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) oc[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = oc[e - 15], n = oc[e - 2], r = _s(t, 7) ^ _s(t, 18) ^ t >>> 3, i = _s(n, 17) ^ _s(n, 19) ^ n >>> 10;
			oc[e] = i + oc[e - 7] + r + oc[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = l + (_s(o, 6) ^ _s(o, 11) ^ _s(o, 25)) + ((u = o) & s ^ ~u & c) + ic[e] + oc[e] | 0, d = (_s(n, 2) ^ _s(n, 13) ^ _s(n, 22)) + rc(n, r, i) | 0;
			l = c, c = s, s = o, o = a + t | 0, a = i, i = r, r = n, n = t + d | 0;
		}
		var u;
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		oc.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, cc = class extends sc {
	constructor() {
		super(), this.A = -0x3efa6128, this.B = 914150663, this.C = 812702999, this.D = -0x8f1a6c7, this.E = -4191439, this.F = 0x68581511, this.G = 0x64f98fa7, this.H = -0x4105b05c, this.outputLen = 28;
	}
}, lc = ws((() => new sc()));
ws((() => new cc()));
function uc(e) {
	if (!Number.isSafeInteger(e)) throw Error(`Wrong integer: ${e}`);
}
function dc(...e) {
	let t = (e, t) => (n) => e(t(n));
	return {
		encode: Array.from(e).reverse().reduce(((e, n) => e ? t(e, n.encode) : n.encode), void 0),
		decode: e.reduce(((e, n) => e ? t(e, n.decode) : n.decode), void 0)
	};
}
function fc(e) {
	return {
		encode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("alphabet.encode input should be an array of numbers");
			return t.map(((t) => {
				if (uc(t), t < 0 || t >= e.length) throw Error(`Digit index outside alphabet: ${t} (alphabet: ${e.length})`);
				return e[t];
			}));
		},
		decode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "string") throw Error("alphabet.decode input should be array of strings");
			return t.map(((t) => {
				if (typeof t != "string") throw Error(`alphabet.decode: not string element=${t}`);
				let n = e.indexOf(t);
				if (n === -1) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
				return n;
			}));
		}
	};
}
function pc(e = "") {
	if (typeof e != "string") throw Error("join separator should be string");
	return {
		encode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "string") throw Error("join.encode input should be array of strings");
			for (let e of t) if (typeof e != "string") throw Error(`join.encode: non-string input=${e}`);
			return t.join(e);
		},
		decode: (t) => {
			if (typeof t != "string") throw Error("join.decode input should be string");
			return t.split(e);
		}
	};
}
function mc(e, t = "=") {
	if (uc(e), typeof t != "string") throw Error("padding chr should be string");
	return {
		encode(n) {
			if (!Array.isArray(n) || n.length && typeof n[0] != "string") throw Error("padding.encode input should be array of strings");
			for (let e of n) if (typeof e != "string") throw Error(`padding.encode: non-string input=${e}`);
			for (; n.length * e % 8;) n.push(t);
			return n;
		},
		decode(n) {
			if (!Array.isArray(n) || n.length && typeof n[0] != "string") throw Error("padding.encode input should be array of strings");
			for (let e of n) if (typeof e != "string") throw Error(`padding.decode: non-string input=${e}`);
			let r = n.length;
			if (r * e % 8) throw Error("Invalid padding: string should have whole number of bytes");
			for (; r > 0 && n[r - 1] === t; r--) if (!((r - 1) * e % 8)) throw Error("Invalid padding: string has too much padding");
			return n.slice(0, r);
		}
	};
}
function hc(e) {
	if (typeof e != "function") throw Error("normalize fn should be function");
	return {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
function gc(e, t, n) {
	if (t < 2) throw Error(`convertRadix: wrong from=${t}, base cannot be less than 2`);
	if (n < 2) throw Error(`convertRadix: wrong to=${n}, base cannot be less than 2`);
	if (!Array.isArray(e)) throw Error("convertRadix: data should be array");
	if (!e.length) return [];
	let r = 0, i = [], a = Array.from(e);
	for (a.forEach(((e) => {
		if (uc(e), e < 0 || e >= t) throw Error(`Wrong integer: ${e}`);
	}));;) {
		let e = 0, o = !0;
		for (let i = r; i < a.length; i++) {
			let s = a[i], c = t * e + s;
			if (!Number.isSafeInteger(c) || t * e / t !== e || c - s != t * e || (e = c % n, a[i] = Math.floor(c / n), !Number.isSafeInteger(a[i]) || a[i] * n + e !== c)) throw Error("convertRadix: carry overflow");
			o && (a[i] ? o = !1 : r = i);
		}
		if (i.push(e), o) break;
	}
	for (let t = 0; t < e.length - 1 && e[t] === 0; t++) i.push(0);
	return i.reverse();
}
var _c = (e, t) => t ? _c(t, e % t) : e, vc = (e, t) => e + (t - _c(e, t));
function yc(e, t, n, r) {
	if (!Array.isArray(e)) throw Error("convertRadix2: data should be array");
	if (t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (vc(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${vc(t, n)}`);
	let i = 0, a = 0, o = 2 ** n - 1, s = [];
	for (let r of e) {
		if (uc(r), r >= 2 ** t) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) s.push((i >> a - n & o) >>> 0);
		i &= 2 ** a - 1;
	}
	if (i = i << n - a & o, !r && a >= t) throw Error("Excess padding");
	if (!r && i) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && s.push(i >>> 0), s;
}
function bc(e) {
	return uc(e), {
		encode: (t) => {
			if (!(t instanceof Uint8Array)) throw Error("radix.encode input should be Uint8Array");
			return gc(Array.from(t), 256, e);
		},
		decode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("radix.decode input should be array of strings");
			return Uint8Array.from(gc(t, e, 256));
		}
	};
}
function xc(e, t = !1) {
	if (uc(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (vc(8, e) > 32 || vc(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!(n instanceof Uint8Array)) throw Error("radix2.encode input should be Uint8Array");
			return yc(Array.from(n), 8, e, !t);
		},
		decode: (n) => {
			if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("radix2.decode input should be array of strings");
			return Uint8Array.from(yc(n, e, 8, t));
		}
	};
}
function Sc(e) {
	if (typeof e != "function") throw Error("unsafeWrapper fn should be function");
	return function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
dc(xc(4), fc("0123456789ABCDEF"), pc("")), dc(xc(5), fc("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), mc(5), pc(""));
var Cc = (dc(xc(5), fc("0123456789ABCDEFGHIJKLMNOPQRSTUV"), mc(5), pc("")), dc(xc(5), fc("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), pc(""), hc(((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")))), dc(xc(6), fc("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), mc(6), pc("")));
dc(xc(6), fc("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), mc(6), pc(""));
var wc = (e) => dc(bc(58), fc(e), pc(""));
wc("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"), wc("123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"), wc("rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz");
var Tc = dc(fc("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), pc("")), Ec = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function el(e) {
	let t = e >> 25, n = (33554431 & e) << 5;
	for (let e = 0; e < Ec.length; e++) (t >> e & 1) == 1 && (n ^= Ec[e]);
	return n;
}
function tl(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = el(i) ^ n >> 5;
	}
	i = el(i);
	for (let t = 0; t < r; t++) i = el(i) ^ 31 & e.charCodeAt(t);
	for (let e of t) i = el(i) ^ e;
	for (let e = 0; e < 6; e++) i = el(i);
	return i ^= n, Tc.encode(yc([i % 2 ** 30], 30, 5, !1));
}
function nl(e) {
	let t = e === "bech32" ? 1 : 734539939, n = xc(5), r = n.decode, i = n.encode, a = Sc(r);
	function o(e, n = 90) {
		if (typeof e != "string") throw Error("bech32.decode input should be string, not " + typeof e);
		if (e.length < 8 || !1 !== n && e.length > n) throw TypeError(`Wrong string length: ${e.length} (${e}). Expected (8..${n})`);
		let r = e.toLowerCase();
		if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		let i = (e = r).lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let a = e.slice(0, i), o = e.slice(i + 1);
		if (o.length < 6) throw Error("Data must be at least 6 characters long");
		let s = Tc.decode(o).slice(0, -6), c = tl(a, s, t);
		if (!o.endsWith(c)) throw Error(`Invalid checksum in ${e}: expected "${c}"`);
		return {
			prefix: a,
			words: s
		};
	}
	return {
		encode: function(e, n, r = 90) {
			if (typeof e != "string") throw Error("bech32.encode prefix should be string, not " + typeof e);
			if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("bech32.encode words should be array of numbers, not " + typeof n);
			let i = e.length + 7 + n.length;
			if (!1 !== r && i > r) throw TypeError(`Length ${i} exceeds limit ${r}`);
			return `${e = e.toLowerCase()}1${Tc.encode(n)}${tl(e, n, t)}`;
		},
		decode: o,
		decodeToBytes: function(e) {
			let { prefix: t, words: n } = o(e, !1);
			return {
				prefix: t,
				words: n,
				bytes: r(n)
			};
		},
		decodeUnsafe: Sc(o),
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var rl = nl("bech32");
nl("bech32m"), dc(xc(4), fc("0123456789abcdef"), pc(""), hc(((e) => {
	if (typeof e != "string" || e.length % 2) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
	return e.toLowerCase();
})));
function il(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`positive integer expected, not ${e}`);
}
function al(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function ol(e) {
	return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
}
function sl(e, ...t) {
	if (!ol(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Uint8Array expected of length ${t}, not of length=${e.length}`);
}
function cl(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ll(e, t) {
	sl(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
var ul = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength), dl = (e) => new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)), fl = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength);
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
function pl(e) {
	if (typeof e == "string") e = function(e) {
		if (typeof e != "string") throw Error("string expected, got " + typeof e);
		return new Uint8Array(new TextEncoder().encode(e));
	}(e);
	else {
		if (!ol(e)) throw Error("Uint8Array expected, got " + typeof e);
		e = e.slice();
	}
	return e;
}
function ml(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var hl = (e, t) => (Object.assign(t, e), t);
function gl(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
var _l = 16, vl = /* @__PURE__ */ new Uint8Array(16), yl = dl(vl), bl = (e) => (e >>> 0 & 255) << 24 | (e >>> 8 & 255) << 16 | (e >>> 16 & 255) << 8 | e >>> 24 & 255, xl = class {
	constructor(e, t) {
		this.blockLen = _l, this.outputLen = _l, this.s0 = 0, this.s1 = 0, this.s2 = 0, this.s3 = 0, this.finished = !1, sl(e = pl(e), 16);
		let n = fl(e), r = n.getUint32(0, !1), i = n.getUint32(4, !1), a = n.getUint32(8, !1), o = n.getUint32(12, !1), s = [];
		for (let e = 0; e < 128; e++) s.push({
			s0: bl(r),
			s1: bl(i),
			s2: bl(a),
			s3: bl(o)
		}), {s0: r, s1: i, s2: a, s3: o} = {
			s3: (u = a) << 31 | (d = o) >>> 1,
			s2: (l = i) << 31 | u >>> 1,
			s1: (c = r) << 31 | l >>> 1,
			s0: c >>> 1 ^ 225 << 24 & -(1 & d)
		};
		var c, l, u, d;
		let f = ((e) => e > 65536 ? 8 : e > 1024 ? 4 : 2)(t || 1024);
		if (![
			1,
			2,
			4,
			8
		].includes(f)) throw Error(`ghash: wrong window size=${f}, should be 2, 4 or 8`);
		this.W = f;
		let p = 128 / f, m = this.windowSize = 2 ** f, h = [];
		for (let e = 0; e < p; e++) for (let t = 0; t < m; t++) {
			let n = 0, r = 0, i = 0, a = 0;
			for (let o = 0; o < f; o++) {
				if (!(t >>> f - o - 1 & 1)) continue;
				let { s0: c, s1: l, s2: u, s3: d } = s[f * e + o];
				n ^= c, r ^= l, i ^= u, a ^= d;
			}
			h.push({
				s0: n,
				s1: r,
				s2: i,
				s3: a
			});
		}
		this.t = h;
	}
	_updateBlock(e, t, n, r) {
		e ^= this.s0, t ^= this.s1, n ^= this.s2, r ^= this.s3;
		let { W: i, t: a, windowSize: o } = this, s = 0, c = 0, l = 0, u = 0, d = (1 << i) - 1, f = 0;
		for (let p of [
			e,
			t,
			n,
			r
		]) for (let e = 0; e < 4; e++) {
			let t = p >>> 8 * e & 255;
			for (let e = 8 / i - 1; e >= 0; e--) {
				let n = t >>> i * e & d, { s0: r, s1: p, s2: m, s3: h } = a[f * o + n];
				s ^= r, c ^= p, l ^= m, u ^= h, f += 1;
			}
		}
		this.s0 = s, this.s1 = c, this.s2 = l, this.s3 = u;
	}
	update(e) {
		e = pl(e), cl(this);
		let t = dl(e), n = Math.floor(e.length / _l), r = e.length % _l;
		for (let e = 0; e < n; e++) this._updateBlock(t[4 * e + 0], t[4 * e + 1], t[4 * e + 2], t[4 * e + 3]);
		return r && (vl.set(e.subarray(n * _l)), this._updateBlock(yl[0], yl[1], yl[2], yl[3]), yl.fill(0)), this;
	}
	destroy() {
		let { t: e } = this;
		for (let t of e) t.s0 = 0, t.s1 = 0, t.s2 = 0, t.s3 = 0;
	}
	digestInto(e) {
		cl(this), ll(e, this), this.finished = !0;
		let { s0: t, s1: n, s2: r, s3: i } = this, a = dl(e);
		return a[0] = t, a[1] = n, a[2] = r, a[3] = i, e;
	}
	digest() {
		let e = new Uint8Array(_l);
		return this.digestInto(e), this.destroy(), e;
	}
}, Sl = class extends xl {
	constructor(e, t) {
		let n = function(e) {
			e.reverse();
			let t = 1 & e[15], n = 0;
			for (let t = 0; t < e.length; t++) {
				let r = e[t];
				e[t] = r >>> 1 | n, n = (1 & r) << 7;
			}
			return e[0] ^= 225 & -t, e;
		}((e = pl(e)).slice());
		super(n, t), n.fill(0);
	}
	update(e) {
		e = pl(e), cl(this);
		let t = dl(e), n = e.length % _l, r = Math.floor(e.length / _l);
		for (let e = 0; e < r; e++) this._updateBlock(bl(t[4 * e + 3]), bl(t[4 * e + 2]), bl(t[4 * e + 1]), bl(t[4 * e + 0]));
		return n && (vl.set(e.subarray(r * _l)), this._updateBlock(bl(yl[3]), bl(yl[2]), bl(yl[1]), bl(yl[0])), yl.fill(0)), this;
	}
	digestInto(e) {
		cl(this), ll(e, this), this.finished = !0;
		let { s0: t, s1: n, s2: r, s3: i } = this, a = dl(e);
		return a[0] = t, a[1] = n, a[2] = r, a[3] = i, e.reverse();
	}
};
function Cl(e) {
	let t = (t, n) => e(n, t.length).update(pl(t)).digest(), n = e(/* @__PURE__ */ new Uint8Array(16), 0);
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t, n) => e(t, n), t;
}
var wl = Cl(((e, t) => new xl(e, t))), Tl = Cl(((e, t) => new Sl(e, t))), El = 16, eu = new Uint8Array(El);
function tu(e) {
	return e << 1 ^ 283 & -(e >> 7);
}
function nu(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(1 & t), e = tu(e);
	return n;
}
var ru = (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= tu(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = 255 & (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99);
	}
	return t;
})(), iu = ru.map(((e, t) => ru.indexOf(t))), au = (e) => e << 8 | e >>> 24;
function ou(e, t) {
	if (e.length !== 256) throw Error("Wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map(((n, r) => t(e[r]))), r = n.map(au), i = r.map(au), a = i.map(au), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
	for (let t = 0; t < 256; t++) for (let l = 0; l < 256; l++) {
		let u = 256 * t + l;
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
var su = ou(ru, ((e) => nu(e, 3) << 24 | e << 16 | e << 8 | nu(e, 2))), cu = ou(iu, ((e) => nu(e, 11) << 24 | nu(e, 13) << 16 | nu(e, 9) << 8 | nu(e, 14))), lu = (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = tu(n)) e[t] = n;
	return e;
})();
function uu(e) {
	sl(e);
	let t = e.length;
	if (![
		16,
		24,
		32
	].includes(t)) throw Error(`aes: wrong key size: should be 16, 24 or 32, got: ${t}`);
	let { sbox2: n } = su, r = dl(e), i = r.length, a = (e) => pu(n, e, e, e, e), o = new Uint32Array(t + 28);
	o.set(r);
	for (let e = i; e < o.length; e++) {
		let t = o[e - 1];
		e % i == 0 ? t = a((s = t) << 24 | s >>> 8) ^ lu[e / i - 1] : i > 6 && e % i == 4 && (t = a(t)), o[e] = o[e - i] ^ t;
	}
	var s;
	return o;
}
function du(e) {
	let t = uu(e), n = t.slice(), r = t.length, { sbox2: i } = su, { T0: a, T1: o, T2: s, T3: c } = cu;
	for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
	t.fill(0);
	for (let e = 4; e < r - 4; e++) {
		let t = n[e], r = pu(i, t, t, t, t);
		n[e] = a[255 & r] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
	}
	return n;
}
function fu(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function pu(e, t, n, r, i) {
	return e[255 & t | 65280 & n] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function mu(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = su, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ fu(o, s, t, n, r, i), l = e[c++] ^ fu(o, s, n, r, i, t), u = e[c++] ^ fu(o, s, r, i, t, n), d = e[c++] ^ fu(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ pu(a, t, n, r, i),
		s1: e[c++] ^ pu(a, n, r, i, t),
		s2: e[c++] ^ pu(a, r, i, t, n),
		s3: e[c++] ^ pu(a, i, t, n, r)
	};
}
function hu(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = cu, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ fu(o, s, t, i, r, n), l = e[c++] ^ fu(o, s, n, t, i, r), u = e[c++] ^ fu(o, s, r, n, t, i), d = e[c++] ^ fu(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ pu(a, t, i, r, n),
		s1: e[c++] ^ pu(a, n, t, i, r),
		s2: e[c++] ^ pu(a, r, n, t, i),
		s3: e[c++] ^ pu(a, i, r, n, t)
	};
}
function gu(e, t) {
	if (!t) return new Uint8Array(e);
	if (sl(t), t.length < e) throw Error(`aes: wrong destination length, expected at least ${e}, got: ${t.length}`);
	return t;
}
function _u(e, t, n, r) {
	sl(t, El), sl(n);
	let i = n.length;
	r = gu(i, r);
	let a = t, o = dl(a), { s0: s, s1: c, s2: l, s3: u } = mu(e, o[0], o[1], o[2], o[3]), d = dl(n), f = dl(r);
	for (let t = 0; t + 4 <= d.length; t += 4) {
		f[t + 0] = d[t + 0] ^ s, f[t + 1] = d[t + 1] ^ c, f[t + 2] = d[t + 2] ^ l, f[t + 3] = d[t + 3] ^ u;
		let n = 1;
		for (let e = a.length - 1; e >= 0; e--) n = n + (255 & a[e]) | 0, a[e] = 255 & n, n >>>= 8;
		({s0: s, s1: c, s2: l, s3: u} = mu(e, o[0], o[1], o[2], o[3]));
	}
	let p = El * Math.floor(d.length / 4);
	if (p < i) {
		let e = ul(new Uint32Array([
			s,
			c,
			l,
			u
		]));
		for (let t = p, a = 0; t < i; t++, a++) r[t] = n[t] ^ e[a];
	}
	return r;
}
function vu(e, t, n, r, i) {
	sl(n, El), sl(r), i = gu(r.length, i);
	let a = n, o = dl(a), s = fl(a), c = dl(r), l = dl(i), u = t ? 0 : 12, d = r.length, f = s.getUint32(u, t), { s0: p, s1: m, s2: h, s3: g } = mu(e, o[0], o[1], o[2], o[3]);
	for (let n = 0; n + 4 <= c.length; n += 4) l[n + 0] = c[n + 0] ^ p, l[n + 1] = c[n + 1] ^ m, l[n + 2] = c[n + 2] ^ h, l[n + 3] = c[n + 3] ^ g, f = f + 1 >>> 0, s.setUint32(u, f, t), {s0: p, s1: m, s2: h, s3: g} = mu(e, o[0], o[1], o[2], o[3]);
	let _ = El * Math.floor(c.length / 4);
	if (_ < d) {
		let e = ul(new Uint32Array([
			p,
			m,
			h,
			g
		]));
		for (let t = _, n = 0; t < d; t++, n++) i[t] = r[t] ^ e[n];
	}
	return i;
}
hl({
	blockSize: 16,
	nonceLength: 16
}, (function(e, t) {
	function n(n, r) {
		let i = uu(e), a = t.slice(), o = _u(i, a, n, r);
		return i.fill(0), a.fill(0), o;
	}
	return sl(e), sl(t, El), {
		encrypt: (e, t) => n(e, t),
		decrypt: (e, t) => n(e, t)
	};
}));
function yu(e) {
	if (sl(e), e.length % El != 0) throw Error("aes/(cbc-ecb).decrypt ciphertext should consist of blocks with size 16");
}
function bu(e, t, n) {
	let r = e.length, i = r % El;
	if (!t && i !== 0) throw Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
	let a = dl(e);
	if (t) {
		let e = El - i;
		e ||= El, r += e;
	}
	let o = gu(r, n);
	return {
		b: a,
		o: dl(o),
		out: o
	};
}
function xu(e, t) {
	if (!t) return e;
	let n = e.length;
	if (!n) throw Error("aes/pcks5: empty ciphertext not allowed");
	let r = e[n - 1];
	if (r <= 0 || r > 16) throw Error(`aes/pcks5: wrong padding byte: ${r}`);
	let i = e.subarray(0, -r);
	for (let t = 0; t < r; t++) if (e[n - t - 1] !== r) throw Error("aes/pcks5: wrong padding");
	return i;
}
function Su(e) {
	let t = /* @__PURE__ */ new Uint8Array(16), n = dl(t);
	t.set(e);
	let r = El - e.length;
	for (let e = El - r; e < El; e++) t[e] = r;
	return n;
}
hl({ blockSize: 16 }, (function(e, t = {}) {
	sl(e);
	let n = !t.disablePadding;
	return {
		encrypt: (t, r) => {
			sl(t);
			let { b: i, o: a, out: o } = bu(t, n, r), s = uu(e), c = 0;
			for (; c + 4 <= i.length;) {
				let { s0: e, s1: t, s2: n, s3: r } = mu(s, i[c + 0], i[c + 1], i[c + 2], i[c + 3]);
				a[c++] = e, a[c++] = t, a[c++] = n, a[c++] = r;
			}
			if (n) {
				let e = Su(t.subarray(4 * c)), { s0: n, s1: r, s2: i, s3: o } = mu(s, e[0], e[1], e[2], e[3]);
				a[c++] = n, a[c++] = r, a[c++] = i, a[c++] = o;
			}
			return s.fill(0), o;
		},
		decrypt: (t, r) => {
			yu(t);
			let i = du(e), a = gu(t.length, r), o = dl(t), s = dl(a);
			for (let e = 0; e + 4 <= o.length;) {
				let { s0: t, s1: n, s2: r, s3: a } = hu(i, o[e + 0], o[e + 1], o[e + 2], o[e + 3]);
				s[e++] = t, s[e++] = n, s[e++] = r, s[e++] = a;
			}
			return i.fill(0), xu(a, n);
		}
	};
}));
var Cu = hl({
	blockSize: 16,
	nonceLength: 16
}, (function(e, t, n = {}) {
	sl(e), sl(t, 16);
	let r = !n.disablePadding;
	return {
		encrypt: (n, i) => {
			let a = uu(e), { b: o, o: s, out: c } = bu(n, r, i), l = dl(t), u = l[0], d = l[1], f = l[2], p = l[3], m = 0;
			for (; m + 4 <= o.length;) u ^= o[m + 0], d ^= o[m + 1], f ^= o[m + 2], p ^= o[m + 3], {s0: u, s1: d, s2: f, s3: p} = mu(a, u, d, f, p), s[m++] = u, s[m++] = d, s[m++] = f, s[m++] = p;
			if (r) {
				let e = Su(n.subarray(4 * m));
				u ^= e[0], d ^= e[1], f ^= e[2], p ^= e[3], {s0: u, s1: d, s2: f, s3: p} = mu(a, u, d, f, p), s[m++] = u, s[m++] = d, s[m++] = f, s[m++] = p;
			}
			return a.fill(0), c;
		},
		decrypt: (n, i) => {
			yu(n);
			let a = du(e), o = dl(t), s = gu(n.length, i), c = dl(n), l = dl(s), u = o[0], d = o[1], f = o[2], p = o[3];
			for (let e = 0; e + 4 <= c.length;) {
				let t = u, n = d, r = f, i = p;
				u = c[e + 0], d = c[e + 1], f = c[e + 2], p = c[e + 3];
				let { s0: o, s1: s, s2: m, s3: h } = hu(a, u, d, f, p);
				l[e++] = o ^ t, l[e++] = s ^ n, l[e++] = m ^ r, l[e++] = h ^ i;
			}
			return a.fill(0), xu(s, r);
		}
	};
}));
hl({
	blockSize: 16,
	nonceLength: 16
}, (function(e, t) {
	function n(n, r, i) {
		let a = uu(e), o = n.length;
		i = gu(o, i);
		let s = dl(n), c = dl(i), l = r ? c : s, u = dl(t), d = u[0], f = u[1], p = u[2], m = u[3];
		for (let e = 0; e + 4 <= s.length;) {
			let { s0: t, s1: n, s2: r, s3: i } = mu(a, d, f, p, m);
			c[e + 0] = s[e + 0] ^ t, c[e + 1] = s[e + 1] ^ n, c[e + 2] = s[e + 2] ^ r, c[e + 3] = s[e + 3] ^ i, d = l[e++], f = l[e++], p = l[e++], m = l[e++];
		}
		let h = El * Math.floor(s.length / 4);
		if (h < o) {
			({s0: d, s1: f, s2: p, s3: m} = mu(a, d, f, p, m));
			let e = ul(new Uint32Array([
				d,
				f,
				p,
				m
			]));
			for (let t = h, r = 0; t < o; t++, r++) i[t] = n[t] ^ e[r];
			e.fill(0);
		}
		return a.fill(0), i;
	}
	return sl(e), sl(t, 16), {
		encrypt: (e, t) => n(e, !0, t),
		decrypt: (e, t) => n(e, !1, t)
	};
}));
function wu(e, t, n, r, i) {
	let a = e.create(n, r.length + (i?.length || 0));
	i && a.update(i), a.update(r);
	let o = /* @__PURE__ */ new Uint8Array(16), s = fl(o);
	return i && gl(s, 0, BigInt(8 * i.length), t), gl(s, 8, BigInt(8 * r.length), t), a.update(o), a.digest();
}
hl({
	blockSize: 16,
	nonceLength: 12,
	tagLength: 16
}, (function(e, t, n) {
	if (sl(t), t.length === 0) throw Error("aes/gcm: empty nonce");
	function r(e, t, r) {
		let i = wu(wl, !1, e, r, n);
		for (let e = 0; e < t.length; e++) i[e] ^= t[e];
		return i;
	}
	function i() {
		let n = uu(e), r = eu.slice(), i = eu.slice();
		if (vu(n, !1, i, i, r), t.length === 12) i.set(t);
		else {
			let e = eu.slice();
			gl(fl(e), 8, BigInt(8 * t.length), !1), wl.create(r).update(t).update(e).digestInto(i);
		}
		return {
			xk: n,
			authKey: r,
			counter: i,
			tagMask: vu(n, !1, i, eu)
		};
	}
	return {
		encrypt: (e) => {
			sl(e);
			let { xk: t, authKey: n, counter: a, tagMask: o } = i(), s = new Uint8Array(e.length + 16);
			vu(t, !1, a, e, s);
			let c = r(n, o, s.subarray(0, s.length - 16));
			return s.set(c, e.length), t.fill(0), s;
		},
		decrypt: (e) => {
			if (sl(e), e.length < 16) throw Error("aes/gcm: ciphertext less than tagLen (16)");
			let { xk: t, authKey: n, counter: a, tagMask: o } = i(), s = e.subarray(0, -16), c = e.subarray(-16);
			if (!ml(r(n, o, s), c)) throw Error("aes/gcm: invalid ghash tag");
			let l = vu(t, !1, a, s);
			return n.fill(0), o.fill(0), t.fill(0), l;
		}
	};
}));
var Tu = (e, t, n) => (r) => {
	if (!Number.isSafeInteger(r) || t > r || r > n) throw Error(`${e}: invalid value=${r}, must be [${t}..${n}]`);
};
hl({
	blockSize: 16,
	nonceLength: 12,
	tagLength: 16
}, (function(e, t, n) {
	let r = Tu("AAD", 0, 2 ** 36), i = Tu("plaintext", 0, 2 ** 36), a = Tu("nonce", 12, 12), o = Tu("ciphertext", 16, 2 ** 36 + 16);
	function s() {
		let n = e.length;
		if (n !== 16 && n !== 24 && n !== 32) throw Error(`key length must be 16, 24 or 32 bytes, got: ${n} bytes`);
		let r = uu(e), i = new Uint8Array(n), a = /* @__PURE__ */ new Uint8Array(16), o = dl(t), s = 0, c = o[0], l = o[1], u = o[2], d = 0;
		for (let e of [a, i].map(dl)) {
			let t = dl(e);
			for (let e = 0; e < t.length; e += 2) {
				let { s0: n, s1: i } = mu(r, s, c, l, u);
				t[e + 0] = n, t[e + 1] = i, s = ++d;
			}
		}
		return r.fill(0), {
			authKey: a,
			encKey: uu(i)
		};
	}
	function c(e, r, i) {
		let a = wu(Tl, !0, r, i, n);
		for (let e = 0; e < 12; e++) a[e] ^= t[e];
		a[15] &= 127;
		let o = dl(a), s = o[0], c = o[1], l = o[2], u = o[3];
		return {s0: s, s1: c, s2: l, s3: u} = mu(e, s, c, l, u), o[0] = s, o[1] = c, o[2] = l, o[3] = u, a;
	}
	function l(e, t, n) {
		let r = t.slice();
		return r[15] |= 128, vu(e, !0, r, n);
	}
	return sl(t), a(t.length), n && (sl(n), r(n.length)), {
		encrypt: (e) => {
			sl(e), i(e.length);
			let { encKey: t, authKey: n } = s(), r = c(t, n, e), a = new Uint8Array(e.length + 16);
			return a.set(r, e.length), a.set(l(t, r, e)), t.fill(0), n.fill(0), a;
		},
		decrypt: (e) => {
			sl(e), o(e.length);
			let t = e.subarray(-16), { encKey: n, authKey: r } = s(), i = l(n, t, e.subarray(0, -16)), a = c(n, r, i);
			if (n.fill(0), r.fill(0), !ml(t, a)) throw Error("invalid polyval tag");
			return i;
		}
	};
}));
var Eu = (e, t) => 255 & e[t++] | (255 & e[t++]) << 8, ed = class {
	constructor(e) {
		this.blockLen = 16, this.outputLen = 16, this.buffer = /* @__PURE__ */ new Uint8Array(16), this.r = /* @__PURE__ */ new Uint16Array(10), this.h = /* @__PURE__ */ new Uint16Array(10), this.pad = /* @__PURE__ */ new Uint16Array(8), this.pos = 0, this.finished = !1, sl(e = pl(e), 32);
		let t = Eu(e, 0), n = Eu(e, 2), r = Eu(e, 4), i = Eu(e, 6), a = Eu(e, 8), o = Eu(e, 10), s = Eu(e, 12), c = Eu(e, 14);
		this.r[0] = 8191 & t, this.r[1] = 8191 & (t >>> 13 | n << 3), this.r[2] = 7939 & (n >>> 10 | r << 6), this.r[3] = 8191 & (r >>> 7 | i << 9), this.r[4] = 255 & (i >>> 4 | a << 12), this.r[5] = a >>> 1 & 8190, this.r[6] = 8191 & (a >>> 14 | o << 2), this.r[7] = 8065 & (o >>> 11 | s << 5), this.r[8] = 8191 & (s >>> 8 | c << 8), this.r[9] = c >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = Eu(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = Eu(e, t + 0), _ = Eu(e, t + 2), v = Eu(e, t + 4), y = Eu(e, t + 6), b = Eu(e, t + 8), x = Eu(e, t + 10), S = Eu(e, t + 12), C = Eu(e, t + 14), w = i[0] + (8191 & g), T = i[1] + (8191 & (g >>> 13 | _ << 3)), E = i[2] + (8191 & (_ >>> 10 | v << 6)), D = i[3] + (8191 & (v >>> 7 | y << 9)), O = i[4] + (8191 & (y >>> 4 | b << 12)), k = i[5] + (b >>> 1 & 8191), A = i[6] + (8191 & (b >>> 14 | x << 2)), j = i[7] + (8191 & (x >>> 11 | S << 5)), M = i[8] + (8191 & (S >>> 8 | C << 8)), ee = i[9] + (C >>> 5 | r), N = 0, P = N + w * o + 5 * h * T + 5 * m * E + 5 * p * D + 5 * f * O;
		N = P >>> 13, P &= 8191, P += 5 * d * k + 5 * u * A + 5 * l * j + 5 * c * M + 5 * s * ee, N += P >>> 13, P &= 8191;
		let te = N + w * s + T * o + 5 * h * E + 5 * m * D + 5 * p * O;
		N = te >>> 13, te &= 8191, te += 5 * f * k + 5 * d * A + 5 * u * j + 5 * l * M + 5 * c * ee, N += te >>> 13, te &= 8191;
		let ne = N + w * c + T * s + E * o + 5 * h * D + 5 * m * O;
		N = ne >>> 13, ne &= 8191, ne += 5 * p * k + 5 * f * A + 5 * d * j + 5 * u * M + 5 * l * ee, N += ne >>> 13, ne &= 8191;
		let re = N + w * l + T * c + E * s + D * o + 5 * h * O;
		N = re >>> 13, re &= 8191, re += 5 * m * k + 5 * p * A + 5 * f * j + 5 * d * M + 5 * u * ee, N += re >>> 13, re &= 8191;
		let ie = N + w * u + T * l + E * c + D * s + O * o;
		N = ie >>> 13, ie &= 8191, ie += 5 * h * k + 5 * m * A + 5 * p * j + 5 * f * M + 5 * d * ee, N += ie >>> 13, ie &= 8191;
		let ae = N + w * d + T * u + E * l + D * c + O * s;
		N = ae >>> 13, ae &= 8191, ae += k * o + 5 * h * A + 5 * m * j + 5 * p * M + 5 * f * ee, N += ae >>> 13, ae &= 8191;
		let oe = N + w * f + T * d + E * u + D * l + O * c;
		N = oe >>> 13, oe &= 8191, oe += k * s + A * o + 5 * h * j + 5 * m * M + 5 * p * ee, N += oe >>> 13, oe &= 8191;
		let se = N + w * p + T * f + E * d + D * u + O * l;
		N = se >>> 13, se &= 8191, se += k * c + A * s + j * o + 5 * h * M + 5 * m * ee, N += se >>> 13, se &= 8191;
		let ce = N + w * m + T * p + E * f + D * d + O * u;
		N = ce >>> 13, ce &= 8191, ce += k * l + A * c + j * s + M * o + 5 * h * ee, N += ce >>> 13, ce &= 8191;
		let le = N + w * h + T * m + E * p + D * f + O * d;
		N = le >>> 13, le &= 8191, le += k * u + A * l + j * c + M * s + ee * o, N += le >>> 13, le &= 8191, N = (N << 2) + N | 0, N = N + P | 0, P = 8191 & N, N >>>= 13, te += N, i[0] = P, i[1] = te, i[2] = ne, i[3] = re, i[4] = ie, i[5] = ae, i[6] = oe, i[7] = se, i[8] = ce, i[9] = le;
	}
	finalize() {
		let { h: e, pad: t } = this, n = /* @__PURE__ */ new Uint16Array(10), r = e[1] >>> 13;
		e[1] &= 8191;
		for (let t = 2; t < 10; t++) e[t] += r, r = e[t] >>> 13, e[t] &= 8191;
		e[0] += 5 * r, r = e[0] >>> 13, e[0] &= 8191, e[1] += r, r = e[1] >>> 13, e[1] &= 8191, e[2] += r, n[0] = e[0] + 5, r = n[0] >>> 13, n[0] &= 8191;
		for (let t = 1; t < 10; t++) n[t] = e[t] + r, r = n[t] >>> 13, n[t] &= 8191;
		n[9] -= 8192;
		let i = (1 ^ r) - 1;
		for (let e = 0; e < 10; e++) n[e] &= i;
		i = ~i;
		for (let t = 0; t < 10; t++) e[t] = e[t] & i | n[t];
		e[0] = 65535 & (e[0] | e[1] << 13), e[1] = 65535 & (e[1] >>> 3 | e[2] << 10), e[2] = 65535 & (e[2] >>> 6 | e[3] << 7), e[3] = 65535 & (e[3] >>> 9 | e[4] << 4), e[4] = 65535 & (e[4] >>> 12 | e[5] << 1 | e[6] << 14), e[5] = 65535 & (e[6] >>> 2 | e[7] << 11), e[6] = 65535 & (e[7] >>> 5 | e[8] << 8), e[7] = 65535 & (e[8] >>> 8 | e[9] << 5);
		let a = e[0] + t[0];
		e[0] = 65535 & a;
		for (let n = 1; n < 8; n++) a = (e[n] + t[n] | 0) + (a >>> 16) | 0, e[n] = 65535 & a;
	}
	update(e) {
		cl(this);
		let { buffer: t, blockLen: n } = this, r = (e = pl(e)).length;
		for (let i = 0; i < r;) {
			let a = Math.min(n - this.pos, r - i);
			if (a !== n) t.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
			else for (; n <= r - i; i += n) this.process(e, i);
		}
		return this;
	}
	destroy() {
		this.h.fill(0), this.r.fill(0), this.buffer.fill(0), this.pad.fill(0);
	}
	digestInto(e) {
		cl(this), ll(e, this), this.finished = !0;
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
};
(function(e) {
	let t = (t, n) => e(n).update(pl(t)).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
})(((e) => new ed(e)));
var td = (e) => Uint8Array.from(e.split("").map(((e) => e.charCodeAt(0)))), nd = td("expand 16-byte k"), rd = td("expand 32-byte k"), id = dl(nd), ad = dl(rd);
ad.slice();
function J(e, t) {
	return e << t | e >>> 32 - t;
}
function od(e) {
	return e.byteOffset % 4 == 0;
}
var sd = 2 ** 32 - 1, cd = /* @__PURE__ */ new Uint32Array();
function ld(e, t) {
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
	return il(i), il(o), al(a), al(n), (t, s, c, l, u = 0) => {
		sl(t), sl(s), sl(c);
		let d = c.length;
		if (l ||= new Uint8Array(d), sl(l), il(u), u < 0 || u >= sd) throw Error("arx: counter overflow");
		if (l.length < d) throw Error(`arx: output (${l.length}) is shorter than data (${d})`);
		let f = [], p, m, h = t.length;
		if (h === 32) p = t.slice(), f.push(p), m = ad;
		else {
			if (h !== 16 || !n) throw Error(`arx: invalid 32-byte key, got length=${h}`);
			(p = /* @__PURE__ */ new Uint8Array(32)).set(t), p.set(t, 16), m = id, f.push(p);
		}
		od(s) || (s = s.slice(), f.push(s));
		let g = dl(p);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			r(m, g, dl(s.subarray(0, 16)), g), s = s.subarray(16);
		}
		let _ = 16 - i;
		if (_ !== s.length) throw Error(`arx: nonce must be ${_} or 16 bytes`);
		if (_ !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, f.push(s);
		}
		let v = dl(s);
		for (function(e, t, n, r, i, a, o, s) {
			let c = i.length, l = /* @__PURE__ */ new Uint8Array(64), u = dl(l), d = od(i) && od(a), f = d ? dl(i) : cd, p = d ? dl(a) : cd;
			for (let m = 0; m < c; o++) {
				if (e(t, n, r, u, o, s), o >= sd) throw Error("arx: counter overflow");
				let h = Math.min(64, c - m);
				if (d && h === 64) {
					let e = m / 4;
					if (m % 4 != 0) throw Error("arx: invalid block position");
					for (let t, n = 0; n < 16; n++) t = e + n, p[t] = f[t] ^ u[n];
					m += 64;
				} else {
					for (let e, t = 0; t < h; t++) e = m + t, a[e] = i[e] ^ l[t];
					m += h;
				}
			}
		}(e, m, g, v, c, l, u, o); f.length > 0;) f.pop().fill(0);
		return l;
	};
}
function ud(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, y = n[0], b = n[1], x = n[2], S = o, C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, ee = _, N = v, P = y, te = b, ne = x;
	for (let e = 0; e < a; e += 2) S = S + E | 0, N = J(N ^ S, 16), A = A + N | 0, E = J(E ^ A, 12), S = S + E | 0, N = J(N ^ S, 8), A = A + N | 0, E = J(E ^ A, 7), C = C + D | 0, P = J(P ^ C, 16), j = j + P | 0, D = J(D ^ j, 12), C = C + D | 0, P = J(P ^ C, 8), j = j + P | 0, D = J(D ^ j, 7), w = w + O | 0, te = J(te ^ w, 16), M = M + te | 0, O = J(O ^ M, 12), w = w + O | 0, te = J(te ^ w, 8), M = M + te | 0, O = J(O ^ M, 7), T = T + k | 0, ne = J(ne ^ T, 16), ee = ee + ne | 0, k = J(k ^ ee, 12), T = T + k | 0, ne = J(ne ^ T, 8), ee = ee + ne | 0, k = J(k ^ ee, 7), S = S + D | 0, ne = J(ne ^ S, 16), M = M + ne | 0, D = J(D ^ M, 12), S = S + D | 0, ne = J(ne ^ S, 8), M = M + ne | 0, D = J(D ^ M, 7), C = C + O | 0, N = J(N ^ C, 16), ee = ee + N | 0, O = J(O ^ ee, 12), C = C + O | 0, N = J(N ^ C, 8), ee = ee + N | 0, O = J(O ^ ee, 7), w = w + k | 0, P = J(P ^ w, 16), A = A + P | 0, k = J(k ^ A, 12), w = w + k | 0, P = J(P ^ w, 8), A = A + P | 0, k = J(k ^ A, 7), T = T + E | 0, te = J(te ^ T, 16), j = j + te | 0, E = J(E ^ j, 12), T = T + E | 0, te = J(te ^ T, 8), j = j + te | 0, E = J(E ^ j, 7);
	let re = 0;
	r[re++] = o + S | 0, r[re++] = s + C | 0, r[re++] = c + w | 0, r[re++] = l + T | 0, r[re++] = u + E | 0, r[re++] = d + D | 0, r[re++] = f + O | 0, r[re++] = p + k | 0, r[re++] = m + A | 0, r[re++] = h + j | 0, r[re++] = g + M | 0, r[re++] = _ + ee | 0, r[re++] = v + N | 0, r[re++] = y + P | 0, r[re++] = b + te | 0, r[re++] = x + ne | 0;
}
var dd = ld(ud, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
});
ld(ud, {
	counterRight: !1,
	counterLength: 8,
	extendNonceFn: function(e, t, n, r) {
		let i = e[0], a = e[1], o = e[2], s = e[3], c = t[0], l = t[1], u = t[2], d = t[3], f = t[4], p = t[5], m = t[6], h = t[7], g = n[0], _ = n[1], v = n[2], y = n[3];
		for (let e = 0; e < 20; e += 2) i = i + c | 0, g = J(g ^ i, 16), f = f + g | 0, c = J(c ^ f, 12), i = i + c | 0, g = J(g ^ i, 8), f = f + g | 0, c = J(c ^ f, 7), a = a + l | 0, _ = J(_ ^ a, 16), p = p + _ | 0, l = J(l ^ p, 12), a = a + l | 0, _ = J(_ ^ a, 8), p = p + _ | 0, l = J(l ^ p, 7), o = o + u | 0, v = J(v ^ o, 16), m = m + v | 0, u = J(u ^ m, 12), o = o + u | 0, v = J(v ^ o, 8), m = m + v | 0, u = J(u ^ m, 7), s = s + d | 0, y = J(y ^ s, 16), h = h + y | 0, d = J(d ^ h, 12), s = s + d | 0, y = J(y ^ s, 8), h = h + y | 0, d = J(d ^ h, 7), i = i + l | 0, y = J(y ^ i, 16), m = m + y | 0, l = J(l ^ m, 12), i = i + l | 0, y = J(y ^ i, 8), m = m + y | 0, l = J(l ^ m, 7), a = a + u | 0, g = J(g ^ a, 16), h = h + g | 0, u = J(u ^ h, 12), a = a + u | 0, g = J(g ^ a, 8), h = h + g | 0, u = J(u ^ h, 7), o = o + d | 0, _ = J(_ ^ o, 16), f = f + _ | 0, d = J(d ^ f, 12), o = o + d | 0, _ = J(_ ^ o, 8), f = f + _ | 0, d = J(d ^ f, 7), s = s + c | 0, v = J(v ^ s, 16), p = p + v | 0, c = J(c ^ p, 12), s = s + c | 0, v = J(v ^ s, 8), p = p + v | 0, c = J(c ^ p, 7);
		let b = 0;
		r[b++] = i, r[b++] = a, r[b++] = o, r[b++] = s, r[b++] = g, r[b++] = _, r[b++] = v, r[b++] = y;
	},
	allowShortKeys: !1
});
var fd = class extends Cs {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, tc.hash(e);
		let n = xs(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), i.fill(0);
	}
	update(e) {
		return tc.exists(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		tc.exists(this), tc.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, pd = (e, t, n) => new fd(e, t).update(n).digest();
pd.create = (e, t) => new fd(e, t);
var md = new Uint8Array([0]), hd = /* @__PURE__ */ new Uint8Array();
function gd(e, t, n, r = 32) {
	if (tc.hash(e), tc.number(r), r > 255 * e.outputLen) throw Error("Length should be <= 255*HashLen");
	let i = Math.ceil(r / e.outputLen);
	n === void 0 && (n = hd);
	let a = new Uint8Array(i * e.outputLen), o = pd.create(e, t), s = o._cloneInto(), c = new Uint8Array(o.outputLen);
	for (let t = 0; t < i; t++) md[0] = t + 1, s.update(t === 0 ? hd : c).update(n).update(md).digestInto(c), a.set(c, e.outputLen * t), o._cloneInto(s);
	return o.destroy(), s.destroy(), c.fill(0), md.fill(0), a.slice(0, r);
}
var _d = Object.defineProperty, vd = (e, t) => {
	for (var n in t) _d(e, n, {
		get: t[n],
		enumerable: !0
	});
}, yd = Symbol("verified"), bd = (e) => e instanceof Object;
function xd(e) {
	if (!bd(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !e.pubkey.match(/^[a-f0-9]{64}$/) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] == "object") return !1;
	}
	return !0;
}
function Sd(e) {
	return e.sort(((e, t) => e.created_at === t.created_at ? e.id.localeCompare(t.id) : t.created_at - e.created_at));
}
var Cd = {};
vd(Cd, {
	Queue: () => af,
	QueueNode: () => rf,
	binarySearch: () => nf,
	insertEventIntoAscendingList: () => tf,
	insertEventIntoDescendingList: () => ef,
	normalizeURL: () => Ed,
	utf8Decoder: () => wd,
	utf8Encoder: () => Td
});
var wd = new TextDecoder("utf-8"), Td = new TextEncoder();
function Ed(e) {
	e.indexOf("://") === -1 && (e = "wss://" + e);
	let t = new URL(e);
	return t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
}
function ef(e, t) {
	let [n, r] = nf(e, ((e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at));
	return r || e.splice(n, 0, t), e;
}
function tf(e, t) {
	let [n, r] = nf(e, ((e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at));
	return r || e.splice(n, 0, t), e;
}
function nf(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
var rf = class {
	value;
	next = null;
	prev = null;
	constructor(e) {
		this.value = e;
	}
}, af = class {
	first;
	last;
	constructor() {
		this.first = null, this.last = null;
	}
	enqueue(e) {
		let t = new rf(e);
		return this.last ? this.last === this.first ? (this.last = t, this.last.prev = this.first, this.first.next = t) : (t.prev = this.last, this.last.next = t, this.last = t) : (this.first = t, this.last = t), !0;
	}
	dequeue() {
		if (!this.first) return null;
		if (this.first === this.last) {
			let e = this.first;
			return this.first = null, this.last = null, e.value;
		}
		let e = this.first;
		return this.first = e.next, e.value;
	}
};
function of(e) {
	if (!xd(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function sf(e) {
	return ys(lc(Td.encode(of(e))));
}
var cf = new class {
	generateSecretKey() {
		return ps.utils.randomPrivateKey();
	}
	getPublicKey(e) {
		return ys(ps.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = ys(ps.getPublicKey(t)), n.id = sf(n), n.sig = ys(ps.sign(sf(n), t)), n[yd] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[yd] == "boolean") return e[yd];
		let t = sf(e);
		if (t !== e.id) return e[yd] = !1, !1;
		try {
			let n = ps.verify(e.sig, t, e.pubkey);
			return e[yd] = n, n;
		} catch {
			return e[yd] = !1, !1;
		}
	}
}(), lf = cf.generateSecretKey, uf = cf.getPublicKey, df = cf.finalizeEvent, ff = cf.verifyEvent, pf = {};
function mf(e) {
	return 1e3 <= e && e < 1e4 || [
		1,
		2,
		4,
		5,
		6,
		7,
		8,
		16,
		40,
		41,
		42,
		43,
		44
	].includes(e);
}
function hf(e) {
	return [0, 3].includes(e) || 1e4 <= e && e < 2e4;
}
function gf(e) {
	return 2e4 <= e && e < 3e4;
}
function _f(e) {
	return 3e4 <= e && e < 4e4;
}
function vf(e) {
	return mf(e) ? "regular" : hf(e) ? "replaceable" : gf(e) ? "ephemeral" : _f(e) ? "parameterized" : "unknown";
}
function yf(e, t) {
	let n = t instanceof Array ? t : [t];
	return xd(e) && n.includes(e.kind) || !1;
}
vd(pf, {
	Application: () => ih,
	BadgeAward: () => tp,
	BadgeDefinition: () => wm,
	BlockedRelaysList: () => am,
	BookmarkList: () => nm,
	Bookmarksets: () => xm,
	Calendar: () => dh,
	CalendarEventRSVP: () => fh,
	ChannelCreation: () => ap,
	ChannelHideMessage: () => cp,
	ChannelMessage: () => sp,
	ChannelMetadata: () => op,
	ChannelMuteUser: () => lp,
	ClassifiedListing: () => sh,
	ClientAuth: () => pm,
	CommunitiesList: () => rm,
	CommunityDefinition: () => hh,
	CommunityPostApproval: () => vp,
	Contacts: () => Cf,
	CreateOrUpdateProduct: () => eh,
	CreateOrUpdateStall: () => Em,
	Curationsets: () => Sm,
	Date: () => lh,
	DirectMessageRelaysList: () => lm,
	DraftClassifiedListing: () => ch,
	DraftLong: () => nh,
	Emojisets: () => rh,
	EncryptedDirectMessage: () => wf,
	EventDeletion: () => Tf,
	FileMetadata: () => fp,
	FileServerPreference: () => um,
	Followsets: () => vm,
	GenericRepost: () => ip,
	Genericlists: () => ym,
	GiftWrap: () => dp,
	HTTPAuth: () => _m,
	Handlerinformation: () => mh,
	Handlerrecommendation: () => ph,
	Highlights: () => Tp,
	InterestsList: () => sm,
	Interestsets: () => Tm,
	JobFeedback: () => xp,
	JobRequest: () => yp,
	JobResult: () => bp,
	Label: () => _p,
	LightningPubRPC: () => fm,
	LiveChatMessage: () => pp,
	LiveEvent: () => ah,
	LongFormArticle: () => th,
	Metadata: () => bf,
	Mutelist: () => Ep,
	NWCWalletInfo: () => dm,
	NWCWalletRequest: () => mm,
	NWCWalletResponse: () => hm,
	NostrConnect: () => gm,
	OpenTimestamps: () => up,
	Pinlist: () => em,
	PrivateDirectMessage: () => rp,
	ProblemTracker: () => mp,
	ProfileBadges: () => Cm,
	PublicChatsList: () => im,
	Reaction: () => ep,
	RecommendRelay: () => Sf,
	RelayList: () => tm,
	Relaysets: () => bm,
	Report: () => hp,
	Reporting: () => gp,
	Repost: () => Ef,
	Seal: () => np,
	SearchRelaysList: () => om,
	ShortTextNote: () => xf,
	Time: () => uh,
	UserEmojiList: () => cm,
	UserStatuses: () => oh,
	Zap: () => wp,
	ZapGoal: () => Sp,
	ZapRequest: () => Cp,
	classifyKind: () => vf,
	isEphemeralKind: () => gf,
	isKind: () => yf,
	isParameterizedReplaceableKind: () => _f,
	isRegularKind: () => mf,
	isReplaceableKind: () => hf
});
var bf = 0, xf = 1, Sf = 2, Cf = 3, wf = 4, Tf = 5, Ef = 6, ep = 7, tp = 8, np = 13, rp = 14, ip = 16, ap = 40, op = 41, sp = 42, cp = 43, lp = 44, up = 1040, dp = 1059, fp = 1063, pp = 1311, mp = 1971, hp = 1984, gp = 1984, _p = 1985, vp = 4550, yp = 5999, bp = 6999, xp = 7e3, Sp = 9041, Cp = 9734, wp = 9735, Tp = 9802, Ep = 1e4, em = 10001, tm = 10002, nm = 10003, rm = 10004, im = 10005, am = 10006, om = 10007, sm = 10015, cm = 10030, lm = 10050, um = 10096, dm = 13194, fm = 21e3, pm = 22242, mm = 23194, hm = 23195, gm = 24133, _m = 27235, vm = 3e4, ym = 30001, bm = 30002, xm = 30003, Sm = 30004, Cm = 30008, wm = 30009, Tm = 30015, Em = 30017, eh = 30018, th = 30023, nh = 30024, rh = 30030, ih = 30078, ah = 30311, oh = 30315, sh = 30402, ch = 30403, lh = 31922, uh = 31923, dh = 31924, fh = 31925, ph = 31989, mh = 31990, hh = 34550;
function gh(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find((([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1))) return !1;
	}
	return !(e.since && t.created_at < e.since) && !(e.until && t.created_at > e.until);
}
function _h(e, t) {
	for (let n = 0; n < e.length; n++) if (gh(e[n], t)) return !0;
	return !1;
}
function vh(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Object.entries(r).forEach((([e, n]) => {
			if (e === "kinds" || e === "ids" || e === "authors" || e[0] === "#") {
				t[e] = t[e] || [];
				for (let r = 0; r < n.length; r++) {
					let i = n[r];
					t[e].includes(i) || t[e].push(i);
				}
			}
		})), r.limit && (!t.limit || r.limit > t.limit) && (t.limit = r.limit), r.until && (!t.until || r.until > t.until) && (t.until = r.until), r.since && (!t.since || r.since < t.since) && (t.since = r.since);
	}
	return t;
}
function yh(e) {
	if (e.ids && !e.ids.length || e.kinds && !e.kinds.length || e.authors && !e.authors.length) return 0;
	for (let [t, n] of Object.entries(e)) if (t[0] === "#" && Array.isArray(n) && !n.length) return 0;
	return Math.min(Math.max(0, e.limit ?? 1 / 0), e.ids?.length ?? 1 / 0, e.authors?.length && e.kinds?.every(((e) => hf(e))) ? e.authors.length * e.kinds.length : 1 / 0, e.authors?.length && e.kinds?.every(((e) => _f(e))) && e["#d"]?.length ? e.authors.length * e.kinds.length * e["#d"].length : 1 / 0);
}
var bh = {};
function xh(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function Sh(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function Ch(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function wh(e, t) {
	return t === xh(e, "id");
}
function Th(e, t) {
	return t === xh(e, "pubkey");
}
function Eh(e, t) {
	return t === Sh(e, "kind");
}
vd(bh, {
	getHex64: () => xh,
	getInt: () => Sh,
	getSubscriptionId: () => Ch,
	matchEventId: () => wh,
	matchEventKind: () => Eh,
	matchEventPubkey: () => Th
});
var eg = {};
function tg(e, t) {
	return {
		kind: pm,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
async function ng() {
	return new Promise(((e) => {
		let t = new MessageChannel(), n = () => {
			t.port1.removeEventListener("message", n), e();
		};
		t.port1.addEventListener("message", n), t.port2.postMessage(0), t.port1.start();
	}));
}
vd(eg, { makeAuthEvent: () => tg });
var rg, ig = (e) => (e[yd] = !0, !0), ag = class {
	url;
	_connected = !1;
	onclose = null;
	onnotice = (e) => {};
	_onauth = null;
	baseEoseTimeout = 4400;
	connectionTimeout = 4400;
	publishTimeout = 4400;
	openSubs = /* @__PURE__ */ new Map();
	connectionTimeoutHandle;
	connectionPromise;
	openCountRequests = /* @__PURE__ */ new Map();
	openEventPublishes = /* @__PURE__ */ new Map();
	ws;
	incomingMessageQueue = new af();
	queueRunning = !1;
	challenge;
	serial = 0;
	verifyEvent;
	_WebSocket;
	constructor(e, t) {
		this.url = Ed(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket;
	}
	static async connect(e, t) {
		let n = new ag(e, t);
		return await n.connect(), n;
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
	async connect() {
		return this.connectionPromise ||= (this.challenge = void 0, new Promise(((e, t) => {
			this.connectionTimeoutHandle = setTimeout((() => {
				t("connection timed out"), this.connectionPromise = void 0, this.onclose?.(), this.closeAllSubscriptions("relay connection timed out");
			}), this.connectionTimeout);
			try {
				this.ws = new this._WebSocket(this.url);
			} catch (e) {
				t(e);
				return;
			}
			this.ws.onopen = () => {
				clearTimeout(this.connectionTimeoutHandle), this._connected = !0, e();
			}, this.ws.onerror = (e) => {
				t(e.message || "websocket error"), this._connected && (this._connected = !1, this.connectionPromise = void 0, this.onclose?.(), this.closeAllSubscriptions("relay connection errored"));
			}, this.ws.onclose = async () => {
				this._connected && (this._connected = !1, this.connectionPromise = void 0, this.onclose?.(), this.closeAllSubscriptions("relay connection closed"));
			}, this.ws.onmessage = this._onmessage.bind(this);
		}))), this.connectionPromise;
	}
	async runQueue() {
		for (this.queueRunning = !0; !1 !== this.handleNext();) await ng();
		this.queueRunning = !1;
	}
	handleNext() {
		let e = this.incomingMessageQueue.dequeue();
		if (!e) return !1;
		let t = Ch(e);
		if (t) {
			let n = this.openSubs.get(t);
			if (!n) return;
			let r = xh(e, "id"), i = n.alreadyHaveEvent?.(r);
			if (n.receivedEvent?.(this, r), i) return;
		}
		try {
			let t = JSON.parse(e);
			switch (t[0]) {
				case "EVENT": {
					let e = this.openSubs.get(t[1]), n = t[2];
					this.verifyEvent(n) && _h(e.filters, n) && e.onevent(n);
					return;
				}
				case "COUNT": {
					let e = t[1], n = t[2], r = this.openCountRequests.get(e);
					r && (r.resolve(n.count), this.openCountRequests.delete(e));
					return;
				}
				case "EOSE": {
					let e = this.openSubs.get(t[1]);
					if (!e) return;
					e.receivedEose();
					return;
				}
				case "OK": {
					let e = t[1], n = t[2], r = t[3], i = this.openEventPublishes.get(e);
					i && (n ? i.resolve(r) : i.reject(Error(r)), this.openEventPublishes.delete(e));
					return;
				}
				case "CLOSED": {
					let e = t[1], n = this.openSubs.get(e);
					if (!n) return;
					n.closed = !0, n.close(t[2]);
					return;
				}
				case "NOTICE":
					this.onnotice(t[1]);
					return;
				case "AUTH": this.challenge = t[1], this._onauth?.(t[1]);
			}
		} catch {}
	}
	async send(e) {
		if (!this.connectionPromise) throw Error("sending on closed connection");
		this.connectionPromise.then((() => {
			this.ws?.send(e);
		}));
	}
	async auth(e) {
		if (!this.challenge) throw Error("can't perform auth, no challenge was received");
		let t = await e(tg(this.url, this.challenge)), n = new Promise(((e, n) => {
			this.openEventPublishes.set(t.id, {
				resolve: e,
				reject: n
			});
		}));
		return this.send("[\"AUTH\"," + JSON.stringify(t) + "]"), n;
	}
	async publish(e) {
		let t = new Promise(((t, n) => {
			this.openEventPublishes.set(e.id, {
				resolve: t,
				reject: n
			});
		}));
		return this.send("[\"EVENT\"," + JSON.stringify(e) + "]"), setTimeout((() => {
			let t = this.openEventPublishes.get(e.id);
			t && (t.reject(/* @__PURE__ */ Error("publish timed out")), this.openEventPublishes.delete(e.id));
		}), this.publishTimeout), t;
	}
	async count(e, t) {
		this.serial++;
		let n = t?.id || "count:" + this.serial, r = new Promise(((e, t) => {
			this.openCountRequests.set(n, {
				resolve: e,
				reject: t
			});
		}));
		return this.send("[\"COUNT\",\"" + n + "\"," + JSON.stringify(e).substring(1)), r;
	}
	subscribe(e, t) {
		let n = this.prepareSubscription(e, t);
		return n.fire(), n;
	}
	prepareSubscription(e, t) {
		this.serial++;
		let n = t.id || "sub:" + this.serial, r = new og(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.ws?.close();
	}
	_onmessage(e) {
		this.incomingMessageQueue.enqueue(e.data), this.queueRunning || this.runQueue();
	}
}, og = class {
	relay;
	id;
	closed = !1;
	eosed = !1;
	filters;
	alreadyHaveEvent;
	receivedEvent;
	onevent;
	oneose;
	onclose;
	eoseTimeout;
	eoseTimeoutHandle;
	constructor(e, t, n, r) {
		this.relay = e, this.filters = n, this.id = t, this.alreadyHaveEvent = r.alreadyHaveEvent, this.receivedEvent = r.receivedEvent, this.eoseTimeout = r.eoseTimeout || e.baseEoseTimeout, this.oneose = r.oneose, this.onclose = r.onclose, this.onevent = r.onevent || ((e) => {});
	}
	fire() {
		this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
	}
	receivedEose() {
		this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
	}
	close(e = "closed by caller") {
		!this.closed && this.relay.connected && (this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]"), this.closed = !0), this.relay.openSubs.delete(this.id), this.onclose?.(e);
	}
};
try {
	rg = WebSocket;
} catch {}
var sg, cg = class extends ag {
	constructor(e) {
		super(e, {
			verifyEvent: ff,
			websocketImplementation: rg
		});
	}
	static async connect(e) {
		let t = new cg(e);
		return await t.connect(), t;
	}
}, lg = class {
	relays = /* @__PURE__ */ new Map();
	seenOn = /* @__PURE__ */ new Map();
	trackRelays = !1;
	verifyEvent;
	trustedRelayURLs = /* @__PURE__ */ new Set();
	_WebSocket;
	constructor(e) {
		this.verifyEvent = e.verifyEvent, this._WebSocket = e.websocketImplementation;
	}
	async ensureRelay(e, t) {
		e = Ed(e);
		let n = this.relays.get(e);
		return n || (n = new ag(e, {
			verifyEvent: this.trustedRelayURLs.has(e) ? ig : this.verifyEvent,
			websocketImplementation: this._WebSocket
		}), t?.connectionTimeout && (n.connectionTimeout = t.connectionTimeout), this.relays.set(e, n)), await n.connect(), n;
	}
	close(e) {
		e.map(Ed).forEach(((e) => {
			this.relays.get(e)?.close();
		}));
	}
	subscribeMany(e, t, n) {
		return this.subscribeManyMap(Object.fromEntries(e.map(((e) => [e, t]))), n);
	}
	subscribeManyMap(e, t) {
		this.trackRelays && (t.receivedEvent = (e, t) => {
			let n = this.seenOn.get(t);
			n || (n = /* @__PURE__ */ new Set(), this.seenOn.set(t, n)), n.add(e);
		});
		let n = /* @__PURE__ */ new Set(), r = [], i = Object.keys(e).length, a = [], o = (e) => {
			a[e] = !0, a.filter(((e) => e)).length === i && (t.oneose?.(), o = () => {});
		}, s = [], c = (e, n) => {
			o(e), s[e] = n, s.filter(((e) => e)).length === i && (t.onclose?.(s), c = () => {});
		}, l = (e) => {
			if (t.alreadyHaveEvent?.(e)) return !0;
			let r = n.has(e);
			return n.add(e), r;
		}, u = Promise.all(Object.entries(e).map((async (e, n, i) => {
			if (i.indexOf(e) !== n) return void c(n, "duplicate url");
			let a, [s, u] = e;
			s = Ed(s);
			try {
				a = await this.ensureRelay(s, { connectionTimeout: t.maxWait ? Math.max(.8 * t.maxWait, t.maxWait - 1e3) : void 0 });
			} catch (e) {
				c(n, e?.message || String(e));
				return;
			}
			let d = a.subscribe(u, {
				...t,
				oneose: () => o(n),
				onclose: (e) => c(n, e),
				alreadyHaveEvent: l,
				eoseTimeout: t.maxWait
			});
			r.push(d);
		})));
		return { async close() {
			await u, r.forEach(((e) => {
				e.close();
			}));
		} };
	}
	subscribeManyEose(e, t, n) {
		let r = this.subscribeMany(e, t, {
			...n,
			oneose() {
				r.close();
			}
		});
		return r;
	}
	async querySync(e, t, n) {
		return new Promise((async (r) => {
			let i = [];
			this.subscribeManyEose(e, [t], {
				...n,
				onevent(e) {
					i.push(e);
				},
				onclose(e) {
					r(i);
				}
			});
		}));
	}
	async get(e, t, n) {
		t.limit = 1;
		let r = await this.querySync(e, t, n);
		return r.sort(((e, t) => t.created_at - e.created_at)), r[0] || null;
	}
	publish(e, t) {
		return e.map(Ed).map((async (e, n, r) => {
			if (r.indexOf(e) !== n) return Promise.reject("duplicate url");
			let i = await this.ensureRelay(e);
			return i.publish(t).then(((e) => {
				if (this.trackRelays) {
					let e = this.seenOn.get(t.id);
					e || (e = /* @__PURE__ */ new Set(), this.seenOn.set(t.id, e)), e.add(i);
				}
				return e;
			}));
		}));
	}
	listConnectionStatus() {
		let e = /* @__PURE__ */ new Map();
		return this.relays.forEach(((t, n) => e.set(n, t.connected))), e;
	}
	destroy() {
		this.relays.forEach(((e) => e.close())), this.relays = /* @__PURE__ */ new Map();
	}
};
try {
	sg = WebSocket;
} catch {}
var ug = class extends lg {
	constructor() {
		super({
			verifyEvent: ff,
			websocketImplementation: sg
		});
	}
}, dg = {};
vd(dg, {
	BECH32_REGEX: () => mg,
	Bech32MaxSize: () => pg,
	NostrTypeGuard: () => fg,
	decode: () => hg,
	encodeBytes: () => xg,
	naddrEncode: () => wg,
	neventEncode: () => Cg,
	noteEncode: () => yg,
	nprofileEncode: () => Sg,
	npubEncode: () => vg,
	nsecEncode: () => _g
});
var fg = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, pg = 5e3, mg = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function hg(e) {
	let { prefix: t, words: n } = rl.decode(e, pg), r = new Uint8Array(rl.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = gg(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: ys(e[0][0]),
					relays: e[1] ? e[1].map(((e) => wd.decode(e))) : []
				}
			};
		}
		case "nevent": {
			let e = gg(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: ys(e[0][0]),
					relays: e[1] ? e[1].map(((e) => wd.decode(e))) : [],
					author: e[2]?.[0] ? ys(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(ys(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = gg(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: wd.decode(e[0][0]),
					pubkey: ys(e[2][0]),
					kind: parseInt(ys(e[3][0]), 16),
					relays: e[1] ? e[1].map(((e) => wd.decode(e))) : []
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
			data: ys(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function gg(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function _g(e) {
	return xg("nsec", e);
}
function vg(e) {
	return xg("npub", bs(e));
}
function yg(e) {
	return xg("note", bs(e));
}
function bg(e, t) {
	let n = rl.toWords(t);
	return rl.encode(e, n, pg);
}
function xg(e, t) {
	return bg(e, t);
}
function Sg(e) {
	return bg("nprofile", Tg({
		0: [bs(e.pubkey)],
		1: (e.relays || []).map(((e) => Td.encode(e)))
	}));
}
function Cg(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = 255 & t, n)), bg("nevent", Tg({
		0: [bs(e.id)],
		1: (e.relays || []).map(((e) => Td.encode(e))),
		2: e.author ? [bs(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function wg(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), bg("naddr", Tg({
		0: [Td.encode(e.identifier)],
		1: (e.relays || []).map(((e) => Td.encode(e))),
		2: [bs(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function Tg(e) {
	let t = [];
	return Object.entries(e).reverse().forEach((([e, n]) => {
		n.forEach(((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		}));
	})), Ss(...t);
}
var Eg = /\bnostr:((note|npub|naddr|nevent|nprofile)1\w+)\b|#\[(\d+)\]/g;
function e_(e) {
	let t = [];
	for (let n of e.content.matchAll(Eg)) if (n[2]) try {
		let { type: e, data: r } = hg(n[1]);
		switch (e) {
			case "npub":
				t.push({
					text: n[0],
					profile: {
						pubkey: r,
						relays: []
					}
				});
				break;
			case "nprofile":
				t.push({
					text: n[0],
					profile: r
				});
				break;
			case "note":
				t.push({
					text: n[0],
					event: {
						id: r,
						relays: []
					}
				});
				break;
			case "nevent":
				t.push({
					text: n[0],
					event: r
				});
				break;
			case "naddr": t.push({
				text: n[0],
				address: r
			});
		}
	} catch {}
	else if (n[3]) {
		let r = parseInt(n[3], 10), i = e.tags[r];
		if (!i) continue;
		switch (i[0]) {
			case "p":
				t.push({
					text: n[0],
					profile: {
						pubkey: i[1],
						relays: i[2] ? [i[2]] : []
					}
				});
				break;
			case "e":
				t.push({
					text: n[0],
					event: {
						id: i[1],
						relays: i[2] ? [i[2]] : []
					}
				});
				break;
			case "a": try {
				let [e, r, a] = i[1].split(":");
				t.push({
					text: n[0],
					address: {
						identifier: a,
						pubkey: r,
						kind: parseInt(e, 10),
						relays: i[2] ? [i[2]] : []
					}
				});
			} catch {}
		}
	}
	return t;
}
var t_ = {};
async function n_(e, t, n) {
	let r = e instanceof Uint8Array ? ys(e) : e, i = i_(Eo.getSharedSecret(r, "02" + t)), a = Uint8Array.from(Ts(16)), o = Td.encode(n), s = Cu(i, a).encrypt(o);
	return `${Cc.encode(new Uint8Array(s))}?iv=${Cc.encode(new Uint8Array(a.buffer))}`;
}
async function r_(e, t, n) {
	let r = e instanceof Uint8Array ? ys(e) : e, [i, a] = n.split("?iv="), o = i_(Eo.getSharedSecret(r, "02" + t)), s = Cc.decode(a), c = Cc.decode(i), l = Cu(o, s).decrypt(c);
	return wd.decode(l);
}
function i_(e) {
	return e.slice(1, 33);
}
vd(t_, {
	decrypt: () => r_,
	encrypt: () => n_
});
var a_ = {};
vd(a_, {
	NIP05_REGEX: () => s_,
	isNip05: () => c_,
	isValid: () => f_,
	queryProfile: () => d_,
	searchDomain: () => u_,
	useFetchImplementation: () => l_
});
var o_, s_ = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, c_ = (e) => s_.test(e || "");
try {
	o_ = fetch;
} catch {}
function l_(e) {
	o_ = e;
}
async function u_(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${t}`, r = await o_(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function d_(e) {
	let t = e.match(s_);
	if (!t) return null;
	let [, n = "_", r] = t;
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${n}`, t = await o_(e, { redirect: "manual" });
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
async function f_(e, t) {
	let n = await d_(t);
	return !!n && n.pubkey === e;
}
var p_ = {};
function m_(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: [],
		quotes: []
	}, n, r;
	for (let i = e.tags.length - 1; i >= 0; i--) {
		let a = e.tags[i];
		if (a[0] === "e" && a[1]) {
			let [e, i, o, s, c] = a, l = {
				id: i,
				relays: o ? [o] : [],
				author: c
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
			if (a[0] === "q" && a[1]) {
				let [e, n, r] = a;
				t.quotes.push({
					id: n,
					relays: r ? [r] : []
				});
			}
			a[0] === "p" && a[1] && t.profiles.push({
				pubkey: a[1],
				relays: a[2] ? [a[2]] : []
			});
		}
	}
	return t.root ||= r || n || t.reply, t.reply ||= n || t.root, [t.reply, t.root].forEach(((e) => {
		if (!e) return;
		let n = t.mentions.indexOf(e);
		if (n !== -1 && t.mentions.splice(n, 1), e.author) {
			let n = t.profiles.find(((t) => t.pubkey === e.author));
			n && n.relays && (e.relays ||= [], n.relays.forEach(((t) => {
				e.relays?.indexOf(t) === -1 && e.relays.push(t);
			})), n.relays = e.relays);
		}
	})), t.mentions.forEach(((e) => {
		if (e.author) {
			let n = t.profiles.find(((t) => t.pubkey === e.author));
			n && n.relays && (e.relays ||= [], n.relays.forEach(((t) => {
				e.relays.indexOf(t) === -1 && e.relays.push(t);
			})), n.relays = e.relays);
		}
	})), t;
}
vd(p_, { parse: () => m_ });
var h_ = {};
vd(h_, {
	fetchRelayInformation: () => __,
	useFetchImplementation: () => g_
});
function g_(e) {}
async function __(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
var v_ = {};
function y_(e) {
	let t = 0;
	for (let n = 0; n < 64; n += 8) {
		let r = parseInt(e.substring(n, n + 8), 16);
		if (r !== 0) {
			t += Math.clz32(r);
			break;
		}
		t += 32;
	}
	return t;
}
function b_(e, t) {
	let n = 0, r = e, i = [
		"nonce",
		n.toString(),
		t.toString()
	];
	for (r.tags.push(i);;) {
		let e = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
		if (e !== r.created_at && (n = 0, r.created_at = e), i[1] = (++n).toString(), r.id = x_(r), y_(r.id) >= t) break;
	}
	return r;
}
function x_(e) {
	return ys(lc(Td.encode(JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]))));
}
vd(v_, {
	fastEventHash: () => x_,
	getPow: () => y_,
	minePow: () => b_
});
var S_ = {};
function C_(e, t, n, r) {
	return df({
		kind: Ef,
		tags: [
			...e.tags ?? [],
			[
				"e",
				t.id,
				n
			],
			["p", t.pubkey]
		],
		content: e.content === "" ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function w_(e) {
	if (e.kind !== Ef) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	return t === void 0 ? void 0 : {
		id: t[1],
		relays: [t[2], n?.[2]].filter(((e) => typeof e == "string")),
		author: n?.[1]
	};
}
function T_(e, { skipVerification: t } = {}) {
	let n = w_(e), r;
	if (n !== void 0 && e.content !== "") {
		try {
			r = JSON.parse(e.content);
		} catch {
			return;
		}
		return r.id === n.id && (t || ff(r)) ? r : void 0;
	}
}
vd(S_, {
	finishRepostEvent: () => C_,
	getRepostedEvent: () => T_,
	getRepostedEventPointer: () => w_
});
var E_ = {};
vd(E_, {
	NOSTR_URI_REGEX: () => e1,
	parse: () => n1,
	test: () => t1
});
var e1 = RegExp(`nostr:(${mg.source})`);
function t1(e) {
	return typeof e == "string" && RegExp(`^${e1.source}$`).test(e);
}
function n1(e) {
	let t = e.match(RegExp(`^${e1.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: hg(t[1])
	};
}
var r1 = {};
function i1(e, t, n) {
	let r = t.tags.filter(((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p")));
	return df({
		...e,
		kind: ep,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function a1(e) {
	if (e.kind !== ep) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	return t !== void 0 && n !== void 0 ? {
		id: t[1],
		relays: [t[2], n[2]].filter(((e) => e !== void 0)),
		author: n[1]
	} : void 0;
}
vd(r1, {
	finishReactionEvent: () => i1,
	getReactedEventPointer: () => a1
});
var o1 = {};
vd(o1, {
	matchAll: () => c1,
	regex: () => s1,
	replaceAll: () => l1
});
var s1 = () => RegExp(`\\b${e1.source}\\b`, "g");
function* c1(e) {
	let t = e.matchAll(s1());
	for (let e of t) try {
		let [t, n] = e;
		yield {
			uri: t,
			value: n,
			decoded: hg(n),
			start: e.index,
			end: e.index + t.length
		};
	} catch {}
}
function l1(e, t) {
	return e.replaceAll(s1(), ((e, n) => t({
		uri: e,
		value: n,
		decoded: hg(n)
	})));
}
var u1 = {};
vd(u1, {
	channelCreateEvent: () => d1,
	channelHideMessageEvent: () => m1,
	channelMessageEvent: () => p1,
	channelMetadataEvent: () => f1,
	channelMuteUserEvent: () => h1
});
var d1 = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return df({
		kind: ap,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, f1 = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return df({
		kind: op,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, p1 = (e, t) => {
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
	]), df({
		kind: sp,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, m1 = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return df({
		kind: cp,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, h1 = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return df({
		kind: lp,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, g1 = {};
vd(g1, {
	EMOJI_SHORTCODE_REGEX: () => _1,
	matchAll: () => y1,
	regex: () => v1,
	replaceAll: () => b1
});
var _1 = /:(\w+):/, v1 = () => RegExp(`\\B${_1.source}\\B`, "g");
function* y1(e) {
	let t = e.matchAll(v1());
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
function b1(e, t) {
	return e.replaceAll(v1(), ((e, n) => t({
		shortcode: e,
		name: n
	})));
}
var x1, S1 = {};
vd(S1, {
	useFetchImplementation: () => C1,
	validateGithub: () => w1
});
try {
	x1 = fetch;
} catch {}
function C1(e) {
	x1 = e;
}
async function w1(e, t, n) {
	try {
		return await (await x1(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
var T1 = {};
vd(T1, {
	decrypt: () => s0,
	encrypt: () => o0,
	getConversationKey: () => t0,
	v2: () => c0
});
var E1 = 1, e0 = 65535;
function t0(e, t) {
	return function(e, t, n) {
		return tc.hash(e), n === void 0 && (n = new Uint8Array(e.outputLen)), pd(e, xs(n), xs(t));
	}(lc, Eo.getSharedSecret(e, "02" + t).subarray(1, 33), "nip44-v2");
}
function n0(e, t) {
	let n = gd(lc, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function r0(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 1 << Math.floor(Math.log2(e - 1)) + 1, n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function i0(e) {
	let t = Td.encode(e), n = t.length;
	return Ss(function(e) {
		if (!Number.isSafeInteger(e) || e < E1 || e > e0) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
		let t = /* @__PURE__ */ new Uint8Array(2);
		return new DataView(t.buffer).setUint16(0, e, !1), t;
	}(n), t, new Uint8Array(r0(n) - n));
}
function a0(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	return pd(lc, e, Ss(n, t));
}
function o0(e, t, n = Ts(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = n0(t, n), o = dd(r, i, i0(e)), s = a0(a, o, n);
	return Cc.encode(Ss(new Uint8Array([2]), n, o, s));
}
function s0(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length, n;
		if (t < 132 || t > 87472) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		try {
			n = Cc.decode(e);
		} catch (e) {
			throw Error("invalid base64: " + e.message);
		}
		let r = n.length;
		if (r < 99 || r > 65603) throw Error("invalid data length: " + r);
		let i = n[0];
		if (i !== 2) throw Error("unknown encryption version " + i);
		return {
			nonce: n.subarray(1, 33),
			ciphertext: n.subarray(33, -32),
			mac: n.subarray(-32)
		};
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = n0(t, n);
	if (!ml(a0(s, r, n), i)) throw Error("invalid MAC");
	return function(e) {
		let t = new DataView(e.buffer).getUint16(0), n = e.subarray(2, 2 + t);
		if (t < E1 || t > e0 || n.length !== t || e.length !== 2 + r0(t)) throw Error("invalid padding");
		return wd.decode(n);
	}(dd(a, o, r));
}
var c0 = {
	utils: {
		getConversationKey: t0,
		calcPaddedLen: r0
	},
	encrypt: o0,
	decrypt: s0
}, l0 = {};
function u0(e) {
	let { pathname: t, searchParams: n } = new URL(e), r = t, i = n.get("relay"), a = n.get("secret");
	if (!r || !i || !a) throw Error("invalid connection string");
	return {
		pubkey: r,
		relay: i,
		secret: a
	};
}
async function d0(e, t, n) {
	let r = await n_(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return df({
		kind: mm,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
vd(l0, {
	makeNwcRequestEvent: () => d0,
	parseConnectionString: () => u0
});
var f0, p0 = {};
vd(p0, {
	getZapEndpoint: () => h0,
	makeZapReceipt: () => v0,
	makeZapRequest: () => g0,
	useFetchImplementation: () => m0,
	validateZapRequest: () => _0
});
try {
	f0 = fetch;
} catch {}
function m0(e) {
	f0 = e;
}
async function h0(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (n) {
			let { words: e } = rl.decode(n, 1e3), r = rl.fromWords(e);
			t = wd.decode(r);
		} else {
			if (!r) return null;
			{
				let [e, n] = r.split("@");
				t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
			}
		}
		let i = await (await f0(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function g0({ profile: e, event: t, amount: n, relays: r, comment: i = "" }) {
	if (!n) throw Error("amount not given");
	if (!e) throw Error("profile not given");
	let a = {
		kind: 9734,
		created_at: Math.round(Date.now() / 1e3),
		content: i,
		tags: [
			["p", e],
			["amount", n.toString()],
			["relays", ...r]
		]
	};
	return t && a.tags.push(["e", t]), a;
}
function _0(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!xd(t)) return "Zap request is not a valid Nostr event.";
	if (!ff(t)) return "Invalid signature on zap request.";
	let n = t.tags.find((([e, t]) => e === "p" && t));
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!n[1].match(/^[a-f0-9]{64}$/)) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find((([e, t]) => e === "e" && t));
	return r && !r[1].match(/^[a-f0-9]{64}$/) ? "Zap request 'e' tag is not valid hex." : t.tags.find((([e, t]) => e === "relays" && t)) ? null : "Zap request doesn't have a 'relays' tag.";
}
function v0({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
	let i = JSON.parse(e), a = i.tags.filter((([e]) => e === "e" || e === "p" || e === "a")), o = {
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
var y0 = {};
vd(y0, {
	createRumor: () => T0,
	createSeal: () => E0,
	createWrap: () => ev,
	unwrapEvent: () => rv,
	unwrapManyEvents: () => iv,
	wrapEvent: () => tv,
	wrapManyEvents: () => nv
});
var b0 = () => Math.round(Date.now() / 1e3), x0 = () => Math.round(b0() - 172800 * Math.random()), S0 = (e, t) => t0(e, t), C0 = (e, t, n) => o0(JSON.stringify(e), S0(t, n)), w0 = (e, t) => JSON.parse(s0(e.content, S0(t, e.pubkey)));
function T0(e, t) {
	let n = {
		created_at: b0(),
		content: "",
		tags: [],
		...e,
		pubkey: uf(t)
	};
	return n.id = sf(n), n;
}
function E0(e, t, n) {
	return df({
		kind: np,
		content: C0(e, t, n),
		created_at: x0(),
		tags: []
	}, t);
}
function ev(e, t) {
	let n = lf();
	return df({
		kind: dp,
		content: C0(e, n, t),
		created_at: x0(),
		tags: [["p", t]]
	}, n);
}
function tv(e, t, n) {
	return ev(E0(T0(e, t), t, n), n);
}
function nv(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = [tv(e, t, uf(t))];
	return n.forEach(((n) => {
		r.push(tv(e, t, n));
	})), r;
}
function rv(e, t) {
	return w0(w0(e, t), t);
}
function iv(e, t) {
	let n = [];
	return e.forEach(((e) => {
		n.push(rv(e, t));
	})), n.sort(((e, t) => e.created_at - t.created_at)), n;
}
var av = {};
vd(av, {
	getToken: () => sv,
	hashPayload: () => mv,
	unpackEventFromToken: () => lv,
	validateEvent: () => gv,
	validateEventKind: () => dv,
	validateEventMethodTag: () => pv,
	validateEventPayloadTag: () => hv,
	validateEventTimestamp: () => uv,
	validateEventUrlTag: () => fv,
	validateToken: () => cv
});
var ov = "Nostr ";
async function sv(e, t, n, r = !1, i) {
	let a = {
		kind: _m,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", mv(i)]);
	let o = await n(a);
	return (r ? ov : "") + Cc.encode(Td.encode(JSON.stringify(o)));
}
async function cv(e, t, n) {
	return await gv(await lv(e).catch(((e) => {
		throw e;
	})), t, n).catch(((e) => {
		throw e;
	}));
}
async function lv(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(ov, "");
	let t = wd.decode(Cc.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function uv(e) {
	return !!e.created_at && Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at < 60;
}
function dv(e) {
	return e.kind === _m;
}
function fv(e, t) {
	let n = e.tags.find(((e) => e[0] === "u"));
	return !!n && n.length > 0 && n[1] === t;
}
function pv(e, t) {
	let n = e.tags.find(((e) => e[0] === "method"));
	return !!n && n.length > 0 && n[1].toLowerCase() === t.toLowerCase();
}
function mv(e) {
	return ys(lc(Td.encode(JSON.stringify(e))));
}
function hv(e, t) {
	let n = e.tags.find(((e) => e[0] === "payload"));
	if (!n) return !1;
	let r = mv(t);
	return n.length > 0 && n[1] === r;
}
async function gv(e, t, n, r) {
	if (!ff(e)) throw Error("Invalid nostr event, signature invalid");
	if (!dv(e)) throw Error("Invalid nostr event, kind invalid");
	if (!uv(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!fv(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!pv(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !hv(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
var Y = {
	LIBRARIES: {
		decodeBolt11: ri.decode,
		NostrTools: ni
	},
	DEFAULT_OPTIONS: {
		theme: "light",
		colorMode: !0
	},
	BATCH_SIZE: 5,
	REQ_CONFIG: {
		INITIAL_LOAD_COUNT: 15,
		ADDITIONAL_LOAD_COUNT: 20
	},
	LOAD_TIMEOUT: 1e4,
	BUFFER_INTERVAL: 500,
	BUFFER_MIN_INTERVAL: 100,
	INFINITE_SCROLL: {
		ROOT_MARGIN: "400px",
		THRESHOLD: .1,
		DEBOUNCE_TIME: 500,
		RETRY_DELAY: 500
	},
	ZAP_CONFIG: {
		DEFAULT_LIMIT: 1,
		DEFAULT_COLOR_MODE: !0,
		ERRORS: {
			DIALOG_NOT_FOUND: "Zap dialog not found",
			BUTTON_NOT_FOUND: "Fetch button not found",
			DECODE_FAILED: "Failed to decode identifier"
		}
	},
	ZAP_AMOUNT_CONFIG: {
		DEFAULT_COLOR_MODE: !0,
		THRESHOLDS: [
			{
				value: 1e4,
				className: "zap-amount-10k"
			},
			{
				value: 5e3,
				className: "zap-amount-5k"
			},
			{
				value: 2e3,
				className: "zap-amount-2k"
			},
			{
				value: 1e3,
				className: "zap-amount-1k"
			},
			{
				value: 500,
				className: "zap-amount-500"
			},
			{
				value: 200,
				className: "zap-amount-200"
			},
			{
				value: 100,
				className: "zap-amount-100"
			}
		],
		DEFAULT_CLASS: "default-color",
		DISABLED_CLASS: ""
	},
	DIALOG_CONFIG: {
		DEFAULT_TITLE: "To ",
		NO_ZAPS_MESSAGE: "No Zaps yet!<br>Send the first Zap!",
		DEFAULT_NO_ZAPS_DELAY: 1500,
		ZAP_LIST: {
			INITIAL_BATCH: 30,
			REMAINING_BATCH: 30,
			PROFILE_BATCH: 30,
			MIN_HEIGHT: "100px"
		}
	},
	REQUEST_CONFIG: {
		METADATA_TIMEOUT: 2e4,
		REQUEST_TIMEOUT: 2e3,
		CACHE_DURATION: 3e5
	},
	PROFILE_CONFIG: {
		BATCH_SIZE: 20,
		BATCH_DELAY: 100,
		RELAYS: [
			"wss://relay.nostr.band",
			"wss://purplepag.es",
			"wss://relay.damus.io",
			"wss://nostr.wine",
			"wss://directory.yabu.me"
		]
	},
	BATCH_CONFIG: {
		REFERENCE_PROCESSOR: {
			BATCH_SIZE: 20,
			BATCH_DELAY: 100
		},
		SUPPORTED_EVENT_KINDS: [
			1,
			30023,
			30030,
			30009,
			40,
			42,
			31990
		]
	},
	BATCH_PROCESSOR_CONFIG: {
		DEFAULT_BATCH_SIZE: 20,
		DEFAULT_BATCH_DELAY: 100,
		DEFAULT_MAX_CACHE_AGE: 18e5,
		DEFAULT_RELAY_URLS: [],
		TIMEOUT_DURATION: 500
	}
}, _v = class e {
	constructor(e, t, n = null) {
		this.identifier = e, this.relayUrls = t, this.isColorModeEnabled = n === null ? Y.ZAP_CONFIG.DEFAULT_COLOR_MODE : String(n).toLowerCase() === "true";
	}
	static determineColorMode(e) {
		if (!e || !e.hasAttribute("data-zap-color-mode")) return Y.ZAP_CONFIG.DEFAULT_COLOR_MODE;
		let t = e.getAttribute("data-zap-color-mode");
		return t.toLowerCase() !== "true" && t.toLowerCase() !== "false" || t.toLowerCase() === "true";
	}
	static fromButton(t) {
		if (!t) throw Error(Y.ZAP_CONFIG.ERRORS.BUTTON_NOT_FOUND);
		let n = e.determineColorMode(t);
		return new e(t.getAttribute("data-nzv-id"), t.getAttribute("data-relay-urls").split(","), n);
	}
}, vv = class {
	constructor(e = 1e3) {
		this.cache = /* @__PURE__ */ new Map(), this.maxSize = e, this.accessOrder = /* @__PURE__ */ new Map();
	}
	set(e, t) {
		if (this.cache.size >= this.maxSize && !this.cache.has(e)) {
			let e = this.accessOrder.keys().next().value;
			this.cache.delete(e), this.accessOrder.delete(e);
		}
		return this.cache.set(e, t), this.accessOrder.delete(e), this.accessOrder.set(e, Date.now()), t;
	}
	get(e) {
		if (!this.cache.has(e)) return;
		let t = this.cache.get(e);
		return this.accessOrder.set(e, Date.now()), t;
	}
	has(e) {
		return this.cache.has(e);
	}
	delete(e) {
		this.cache.delete(e);
	}
	clear() {
		this.cache.clear();
	}
}, yv = class extends vv {
	#e = /* @__PURE__ */ new Map();
	setProfile(e, t) {
		if (!e || !t) return;
		let n = this.get(e);
		n && n._eventCreatedAt && t._eventCreatedAt && !(t._eventCreatedAt > n._eventCreatedAt) || (this.set(e, t), this.#t(e, t));
	}
	#t(e, t) {
		this.#e.forEach(((n) => {
			try {
				n(e, t);
			} catch {}
		}));
	}
	subscribe(e) {
		if (typeof e != "function") return null;
		let t = Math.random().toString(36).substr(2, 9);
		return this.#e.set(t, e), () => this.#e.delete(t);
	}
	clearSubscriptions() {
		this.#e.clear();
	}
}, bv = class extends vv {
	#e = /* @__PURE__ */ new Map();
	initializeView(e) {
		this.#e.set(e, {
			isInitialFetchComplete: !1,
			lastEventTime: null,
			isLoading: !1,
			batchProcessing: !1
		});
	}
	getViewState(e) {
		return this.#e.get(e) || this.initializeView(e);
	}
	updateViewState(e, t) {
		let n = this.getViewState(e);
		return this.#e.set(e, {
			...n,
			...t
		}), this.#e.get(e);
	}
	getEvents(e) {
		return this.get(e) || [];
	}
	setEvents(e, t, n = !1) {
		let r = n ? this.getEvents(e) : [], i = new Map(t.map(((e) => [e.id, e]))), a = [...r.filter(((e) => !i.has(e.id))), ...t];
		this.set(e, a);
	}
	addEvent(e, t) {
		if (!t?.id) return !1;
		let n = this.getEvents(e);
		return !this.#t(n, t) && (n.push(t), n.sort(((e, t) => t.created_at - e.created_at)), this.setEvents(e, n, !0), !0);
	}
	#t(e, t) {
		return e.some(((e) => e.id === t.id || e.kind === t.kind && e.pubkey === t.pubkey && e.content === t.content && e.created_at === t.created_at));
	}
}, xv = class extends vv {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	async getOrFetch(e, t) {
		let n = this.get(e);
		if (n) return n;
		let r = this.#e.get(e);
		if (r) return r;
		let i = t().then(((t) => (t && this.set(e, t), this.#e.delete(e), t))).catch(((t) => (this.#e.delete(e), null)));
		return this.#e.set(e, i), i;
	}
	clearPendingFetches() {
		this.#e.clear();
	}
	setComponent(e, t) {
		this.#t.set(e, t);
	}
	getComponent(e) {
		return this.#t.get(e);
	}
	clearComponents() {
		this.#t.clear();
	}
	clear() {
		super.clear(), this.clearPendingFetches(), this.clearComponents();
	}
}, Sv = class extends vv {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	setCached(e, t, n) {
		let r = `${e}:${t}`;
		this.set(r, {
			stats: n,
			timestamp: Date.now()
		}), this.updateViewStats(e, n);
	}
	getCached(e, t) {
		let n = `${e}:${t}`;
		return this.get(n);
	}
	updateViewStats(e, t) {
		t && this.#e.set(e, {
			...t,
			lastUpdate: Date.now()
		});
	}
	getViewStats(e) {
		return this.#e.get(e);
	}
	clearViewStats(e) {
		this.#e.delete(e);
	}
	setNoZapsState(e, t) {
		this.#t.set(e, t);
	}
	hasNoZaps(e) {
		return this.#t.get(e) || !1;
	}
	clearNoZapsState(e) {
		this.#t.delete(e);
	}
	clear() {
		super.clear(), this.#e.clear(), this.#t.clear();
	}
}, Cv = class extends vv {
	hasDecoded(e) {
		return this.has(e);
	}
	setDecoded(e, t) {
		this.set(e, t);
	}
	getDecoded(e) {
		return this.get(e);
	}
}, wv = class extends vv {
	initializeLoadState(e) {
		let t = {
			isInitialFetchComplete: !1,
			lastEventTime: null,
			isLoading: !1,
			currentCount: 0
		};
		return this.set(e, t), t;
	}
	getLoadState(e) {
		return this.has(e) ? this.get(e) : this.initializeLoadState(e);
	}
	updateLoadState(e, t) {
		let n = {
			...this.getLoadState(e),
			...t
		};
		return this.set(e, n), n;
	}
	canLoadMore(e) {
		let t = this.getLoadState(e);
		return t && !t.isLoading && t.lastEventTime;
	}
	updateLoadProgress(e, t) {
		let n = this.getLoadState(e);
		return n.currentCount += t, this.updateLoadState(e, { currentCount: n.currentCount }), n.currentCount;
	}
}, Tv = class extends vv {
	setZapInfo(e, t) {
		this.set(e, t);
	}
	getZapInfo(e) {
		return this.get(e);
	}
	clearZapInfo(e) {
		this.delete(e);
	}
}, Ev = class extends yv {
	setImage(e, t) {
		e && t && this.set(e, {
			image: t,
			timestamp: Date.now()
		});
	}
	getImage(e) {
		return this.get(e)?.image;
	}
	hasImage(e) {
		return this.has(e);
	}
	clearExpired(e = 36e5) {
		let t = Date.now();
		for (let [n, r] of this.cache.entries()) t - r.timestamp > e && this.delete(n);
	}
}, ey = class extends yv {
	#e = /* @__PURE__ */ new Map();
	setNip05(e, t) {
		e && this.set(e, {
			value: t,
			timestamp: Date.now(),
			verified: !0
		});
	}
	getNip05(e) {
		return this.get(e)?.value;
	}
	setPendingVerification(e, t) {
		this.#e.set(e, t);
	}
	getPendingVerification(e) {
		return this.#e.get(e);
	}
	deletePendingVerification(e) {
		this.#e.delete(e);
	}
	clearPendingVerifications() {
		this.#e.clear();
	}
	clear() {
		super.clear(), this.clearPendingVerifications();
	}
}, X = new class e {
	static #e = null;
	#t = null;
	#n = {};
	constructor() {
		if (e.#e) return e.#e;
		this.profileCache = new yv(), this.zapEventCache = new bv(), this.referenceCache = new xv(), this.statsCache = new Sv(), this.decodedCache = new Cv(), this.loadStateCache = new wv(), this.zapInfoCache = new Tv(), this.imageCache = new Ev(), this.nip05Cache = new ey(), this.nip05PendingCache = new vv(), this.#n = [
			"zapInfo",
			"uiComponent",
			"decoded",
			"nip05",
			"nip05PendingFetches",
			"zapLoadStates",
			"imageCache",
			"isEventIdentifier"
		].reduce(((e, t) => (e[t] = new vv(), e)), {}), this.viewStats = /* @__PURE__ */ new Map(), this.viewStates = /* @__PURE__ */ new Map(), e.#e = this;
	}
	setProfile(e, t) {
		return this.profileCache.setProfile(e, t);
	}
	getProfile(e) {
		return this.profileCache.get(e);
	}
	subscribeToProfileUpdates(e) {
		return this.profileCache.subscribe(e);
	}
	initializeZapView(e) {
		return this.zapEventCache.initializeView(e);
	}
	getZapEvents(e) {
		return this.zapEventCache.getEvents(e);
	}
	setZapEvents(e, t, n) {
		return this.zapEventCache.setEvents(e, t, n);
	}
	addZapEvent(e, t) {
		return this.zapEventCache.addEvent(e, t);
	}
	getZapViewState(e) {
		return this.zapEventCache.getViewState(e);
	}
	updateZapViewState(e, t) {
		return this.zapEventCache.updateViewState(e, t);
	}
	setReference(e, t) {
		return this.referenceCache.set(e, t);
	}
	getReference(e) {
		return this.referenceCache.get(e);
	}
	getOrFetchReference(e, t) {
		return this.referenceCache.getOrFetch(e, t);
	}
	getReferenceComponent(e) {
		return this.referenceCache.getComponent(e);
	}
	setReferenceComponent(e, t) {
		return this.referenceCache.setComponent(e, t);
	}
	getCachedStats(e, t) {
		return this.statsCache.getCached(e, t);
	}
	updateStatsCache(e, t, n) {
		this.statsCache.setCached(e, t, n), this.statsCache.updateViewStats(e, n);
	}
	getViewStats(e) {
		return this.statsCache.getViewStats(e);
	}
	setNoZapsState(e, t) {
		return this.statsCache.setNoZapsState(e, t);
	}
	hasNoZaps(e) {
		return this.statsCache.hasNoZaps(e);
	}
	async processCachedData(e, t) {
		this.setRelayUrls(t.relayUrls);
		let n = this.getZapEvents(e), r = n.some(((e) => this.getReference(e.id)));
		return {
			stats: (await Promise.all([this.getCachedStats(e, t.identifier)]))[0],
			hasEnoughCachedEvents: n.length >= Y.REQ_CONFIG.INITIAL_LOAD_COUNT,
			hasReferences: r
		};
	}
	hasDecoded(e) {
		return this.decodedCache.hasDecoded(e);
	}
	setDecoded(e, t) {
		return this.decodedCache.setDecoded(e, t);
	}
	getDecoded(e) {
		return this.decodedCache.getDecoded(e);
	}
	initializeLoadState(e) {
		return this.loadStateCache.initializeLoadState(e);
	}
	getLoadState(e) {
		return this.loadStateCache.getLoadState(e);
	}
	updateLoadState(e, t) {
		return this.loadStateCache.updateLoadState(e, t);
	}
	canLoadMore(e) {
		return this.loadStateCache.canLoadMore(e);
	}
	updateLoadProgress(e, t) {
		return this.loadStateCache.updateLoadProgress(e, t);
	}
	setZapInfo(e, t) {
		return this.zapInfoCache.setZapInfo(e, t);
	}
	getZapInfo(e) {
		return this.zapInfoCache.getZapInfo(e);
	}
	clearZapInfo(e) {
		return this.zapInfoCache.clearZapInfo(e);
	}
	setImageCache(e, t) {
		return this.imageCache.setImage(e, t);
	}
	getImageCache(e) {
		return this.imageCache.getImage(e);
	}
	hasImageCache(e) {
		return this.imageCache.hasImage(e);
	}
	setNip05(e, t) {
		return this.nip05Cache.setNip05(e, t);
	}
	getNip05(e) {
		return this.nip05Cache.getNip05(e);
	}
	setNip05PendingFetch(e, t) {
		this.nip05Cache.setPendingVerification(e, t);
	}
	getNip05PendingFetch(e) {
		return this.nip05Cache.getPendingVerification(e);
	}
	deleteNip05PendingFetch(e) {
		this.nip05Cache.deletePendingVerification(e);
	}
	getOrCreateViewState(e, t = {}) {
		return this.viewStates.has(e) || this.viewStates.set(e, {
			currentStats: null,
			...t
		}), this.viewStates.get(e);
	}
	getViewState(e) {
		return this.getOrCreateViewState(e);
	}
	updateViewState(e, t) {
		let n = this.getOrCreateViewState(e);
		return this.viewStates.set(e, {
			...n,
			...t
		}), this.viewStates.get(e);
	}
	setCacheItem(e, t, n) {
		let r = this.#n[e];
		return r && t !== void 0 ? r.set(t, n) : null;
	}
	getCacheItem(e, t) {
		let n = this.#n[e];
		return n && t !== void 0 ? n.get(t) : null;
	}
	setRelayUrls(e) {
		this.#t = e;
	}
	getRelayUrls() {
		return this.#t;
	}
	clearAll() {
		this.profileCache.clear(), this.profileCache.clearSubscriptions(), this.zapEventCache.clear(), this.referenceCache.clear(), this.referenceCache.clearPendingFetches(), this.referenceCache.clearComponents(), this.statsCache.clear(), this.decodedCache.clear(), this.loadStateCache.clear(), this.zapInfoCache.clear(), this.imageCache.clear(), this.nip05Cache.clear(), this.nip05Cache.clearPendingVerifications(), Object.values(this.#n).forEach(((e) => e.clear())), this.viewStats.clear(), this.viewStates.clear();
	}
}(), ty = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAyMDYuMzMgMjA2LjMzIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogICA8ZGVmcz4KICAgICAgPHN0eWxlPgogICAgICAgICAuY2xzLTEgewogICAgICAgICAgICBmaWxsOiBub25lOwogICAgICAgICB9CgogICAgICAgICAuY2xzLTIgewogICAgICAgICAgICBmaWxsOiAjZmZmOwogICAgICAgICB9CgogICAgICAgICAuY2xzLTMgewogICAgICAgICAgICBmaWxsOiAjNjY2OwogICAgICAgICB9CiAgICAgIDwvc3R5bGU+CiAgIDwvZGVmcz4KICAgPHBhdGggY2xhc3M9ImNscy0yIgogICAgICBkPSJtMjA2LjMzIDEzNC4zOWMwIDIwLjcxIDAgMzEuMDctMy41MyA0Mi4yMi00LjQzIDEyLjE3LTE0LjAyIDIxLjc2LTI2LjE5IDI2LjE5LTExLjE1IDMuNTMtMjEuNSAzLjUzLTQyLjIyIDMuNTNoLTYyLjQ2Yy0yMC43MSAwLTMxLjA2IDAtNDIuMjEtMy41My0xMi4xNy00LjQzLTIxLjc2LTE0LjAyLTI2LjE5LTI2LjE5LTMuNTMtMTEuMTUtMy41My0yMS41LTMuNTMtNDIuMjJ2LTYyLjQ2YzAtMjAuNzEgMC0zMS4wNyAzLjUzLTQyLjIyIDQuNDMtMTIuMTcgMTQuMDItMjEuNzYgMjYuMTktMjYuMTkgMTEuMTUtMy41MiAyMS41LTMuNTIgNDIuMjEtMy41Mmg2Mi40NmMyMC43MSAwIDMxLjA3IDAgNDIuMjIgMy41MiAxMi4xNyA0LjQzIDIxLjc2IDE0LjAyIDI2LjE5IDI2LjE5IDMuNTMgMTEuMTUgMy41MyAyMS41IDMuNTMgNDIuMjJ6IiAvPgogICA8cGF0aCBjbGFzcz0iY2xzLTMiCiAgICAgIGQ9Im0xODUuOTggOTEuMXY4My4yM2MwIDMuMTMtMi41NCA1LjY3LTUuNjcgNS42N2gtNjguMDRjLTMuMTMgMC01LjY3LTIuNTQtNS42Ny01LjY3di0xNS41YzAuMzEtMTkgMi4zMi0zNy4yIDYuNTQtNDUuNDggMi41My00Ljk4IDYuNy03LjY5IDExLjQ5LTkuMTQgOS4wNS0yLjcyIDI0LjkzLTAuODYgMzEuNjctMS4xOCAwIDAgMjAuMzYgMC44MSAyMC4zNi0xMC43MiAwLTkuMjgtOS4xLTguNTUtOS4xLTguNTUtMTAuMDMgMC4yNi0xNy42Ny0wLjQyLTIyLjYyLTIuMzctOC4yOS0zLjI2LTguNTctOS4yNC04LjYtMTEuMjQtMC40MS0yMy4xLTM0LjQ3LTI1Ljg3LTY0LjQ4LTIwLjE0LTMyLjgxIDYuMjQgMC4zNiA1My4yNyAwLjM2IDExNi4wNXY4LjM4Yy0wLjA2IDMuMDgtMi41NSA1LjU3LTUuNjUgNS41N2gtMzMuNjljLTMuMTMgMC01LjY3LTIuNTQtNS42Ny01LjY3di0xNDMuOTVjMC0zLjEzIDIuNTQtNS42NyA1LjY3LTUuNjdoMzEuNjdjMy4xMyAwIDUuNjcgMi41NCA1LjY3IDUuNjcgMCA0LjY1IDUuMjMgNy4yNCA5LjAxIDQuNTMgMTEuMzktOC4xNiAyNi4wMS0xMi41MSA0Mi4zNy0xMi41MSAzNi42NSAwIDY0LjM2IDIxLjM2IDY0LjM2IDY4LjY5em0tNjAuODQtMTYuODljMC02LjctNS40My0xMi4xMy0xMi4xMy0xMi4xM3MtMTIuMTMgNS40My0xMi4xMyAxMi4xMyA1LjQzIDEyLjEzIDEyLjEzIDEyLjEzIDEyLjEzLTUuNDMgMTIuMTMtMTIuMTN6IiAvPgo8L3N2Zz4=", ny = (e) => typeof e == "string" && e.length > 0, ry = (e) => {
	try {
		return window.NostrTools.nip19.decode(e);
	} catch {
		return null;
	}
}, iy = (e, t, n) => {
	let r = {
		npub: () => ({
			kinds: [9735],
			"#p": [t]
		}),
		note: () => ({
			kinds: [9735],
			"#e": [t]
		}),
		nprofile: () => ({
			kinds: [9735],
			"#p": [t.pubkey]
		}),
		nevent: () => ({
			kinds: [9735],
			"#e": [t.id]
		}),
		naddr: () => ({
			kinds: [9735],
			"#a": [`${t.kind}:${t.pubkey}:${t.identifier}`]
		})
	}[e];
	if (!r) return null;
	let i = r();
	return i.limit = n ? Y.REQ_CONFIG.ADDITIONAL_LOAD_COUNT : Y.REQ_CONFIG.INITIAL_LOAD_COUNT, n && (i.until = n), { req: i };
};
function ay(e, t = null) {
	let n = `${e}:${t}`;
	if (X.hasDecoded(n)) return X.getDecoded(n);
	if (!ny(e)) throw Error(Y.ZAP_CONFIG.ERRORS.DECODE_FAILED);
	let r = ry(e);
	if (!r) return null;
	let i = iy(r.type, r.data, t);
	return i && X.setDecoded(n, i), i;
}
function oy(e) {
	return e?.display_name || e?.name || "nameless";
}
async function sy(e, t) {
	if (!e || !t) return null;
	try {
		return (await window.NostrTools.nip05.queryProfile(e))?.pubkey === t ? e : null;
	} catch {
		return null;
	}
}
function cy(e) {
	return new Intl.NumberFormat().format(e);
}
function ly(e) {
	if (!e || typeof e != "string") return "unknown";
	try {
		return `${window.NostrTools.nip19.decode(e).type.toLowerCase()}1${e.slice(5, 11)}...${e.slice(-4)}`;
	} catch {
		return "unknown";
	}
}
function uy(e) {
	let t = document.createElement("div");
	return t.textContent = e, t.innerHTML;
}
function dy(e) {
	try {
		return window.NostrTools.nip19.npubEncode(e);
	} catch {
		return null;
	}
}
function fy(e) {
	if (!e || typeof e != "string") return !1;
	let t = `isEventIdentifier:${e}`, n = X.getCacheItem("isEventIdentifier", t);
	if (n !== void 0) return n;
	let r = e.startsWith("note1") || e.startsWith("nevent1") || e.startsWith("naddr1");
	return X.setCacheItem("isEventIdentifier", t, r), r;
}
async function py(e) {
	let { pubkey: t, content: n } = function(e) {
		let t = e.tags.find(((e) => e[0] === "description"))?.[1];
		if (!t) return {
			pubkey: null,
			content: ""
		};
		try {
			let e = hy(t), n;
			try {
				n = JSON.parse(e);
			} catch {
				let t = e.match(/"pubkey"\s*:\s*"([^"]+)"|"content"\s*:\s*"([^"]+)"/g);
				if (!t) throw Error("Invalid JSON structure");
				n = {}, t.forEach(((e) => {
					let [t, r] = e.split(":").map(((e) => e.trim().replace(/"/g, "")));
					n[t] = r;
				}));
			}
			let r = null;
			return n.pubkey && (r = typeof n.pubkey == "string" ? n.pubkey : String(n.pubkey)), {
				pubkey: r,
				content: typeof n.content == "string" ? n.content.trim() : ""
			};
		} catch {
			return {
				pubkey: null,
				content: ""
			};
		}
	}(e);
	return {
		pubkey: t,
		content: n,
		satsText: await async function(e) {
			let t = e.tags.find(((e) => e[0].toLowerCase() === "bolt11"))?.[1];
			if (!t) return "Amount: Unknown";
			try {
				let e = window.decodeBolt11(t).sections.find(((e) => e.name === "amount"))?.value;
				return e ? `${cy(Math.floor(e / 1e3))} sats` : "Amount: Unknown";
			} catch {
				return "Amount: Unknown";
			}
		}(e)
	};
}
function my(e) {
	try {
		return window.NostrTools.nip19.decode(e);
	} catch {
		return null;
	}
}
function hy(e) {
	return e.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").replace(/\\\\/g, "\\").replace(/\\(?!(["\\\/bfnrt]|u[0-9a-fA-F]{4}))/g, "").replace(/\\+(["\\/bfnrt])/g, "\\$1").replace(/\\u(?![0-9a-fA-F]{4})/g, "");
}
var gy = class {
	constructor(e) {
		this.root = e;
	}
	displayStats(e) {
		requestAnimationFrame((() => {
			let t = this.root?.querySelector(".zap-stats");
			if (t) try {
				let n;
				n = e ? e.skeleton ? this.#e() : e.error ? this.createTimeoutStats() : this.createNormalStats(e) : this.createTimeoutStats(), t.innerHTML = n;
			} catch {
				t.innerHTML = this.createTimeoutStats();
			}
		}));
	}
	#e() {
		return "\n      <div class=\"stats-item\">Total Count</div>\n      <div class=\"stats-item\"><span class=\"number skeleton\">...</span></div>\n      <div class=\"stats-item\">times</div>\n      <div class=\"stats-item\">Total Amount</div>\n      <div class=\"stats-item\"><span class=\"number skeleton\">...</span></div>\n      <div class=\"stats-item\">sats</div>\n      <div class=\"stats-item\">Max Amount</div>\n      <div class=\"stats-item\"><span class=\"number skeleton\">...</span></div>\n      <div class=\"stats-item\">sats</div>\n    ";
	}
	createTimeoutStats() {
		return "\n      <div class=\"stats-item\">Total Count</div>\n      <div class=\"stats-item\"><span class=\"number text-muted\">nostr.band</span></div>\n      <div class=\"stats-item\">times</div>\n      <div class=\"stats-item\">Total Amount</div>\n      <div class=\"stats-item\"><span class=\"number text-muted\">Stats</span></div>\n      <div class=\"stats-item\">sats</div>\n      <div class=\"stats-item\">Max Amount</div>\n      <div class=\"stats-item\"><span class=\"number text-muted\">Unavailable</span></div>\n      <div class=\"stats-item\">sats</div>\n    ";
	}
	createNormalStats(e) {
		return `
      <div class="stats-item">Total Count</div>
      <div class="stats-item"><span class="number">${cy(e.count)}</span></div>
      <div class="stats-item">times</div>
      <div class="stats-item">Total Amount</div>
      <div class="stats-item"><span class="number">${cy(Math.floor(e.msats / 1e3))}</span></div>
      <div class="stats-item">sats</div>
      <div class="stats-item">Max Amount</div>
      <div class="stats-item"><span class="number">${cy(Math.floor(e.maxMsats / 1e3))}</span></div>
      <div class="stats-item">sats</div>
    `;
	}
}, _y = class {
	constructor(e = {}) {
		this._validateOptions(e), this._initializeProperties(e);
	}
	_validateOptions(e) {
		if (!e.pool?.ensureRelay) throw Error("Invalid pool object: ensureRelay method is required");
	}
	_initializeProperties(e) {
		this.pool = e.pool, this.batchSize = e.batchSize || Y.BATCH_PROCESSOR_CONFIG.DEFAULT_BATCH_SIZE, this.batchDelay = e.batchDelay || Y.BATCH_PROCESSOR_CONFIG.DEFAULT_BATCH_DELAY, this.relayUrls = e.relayUrls || Y.BATCH_PROCESSOR_CONFIG.DEFAULT_RELAY_URLS, this.batchQueue = /* @__PURE__ */ new Set(), this.pendingFetches = /* @__PURE__ */ new Map(), this.resolvers = /* @__PURE__ */ new Map(), this.processingItems = /* @__PURE__ */ new Set(), this.batchTimer = null, this.eventCache = /* @__PURE__ */ new Map(), this.maxCacheAge = e.maxCacheAge || Y.BATCH_PROCESSOR_CONFIG.DEFAULT_MAX_CACHE_AGE;
	}
	getOrCreateFetchPromise(e) {
		if (this.pendingFetches.has(e)) return this.pendingFetches.get(e);
		let t = new Promise(((t) => {
			this.resolvers.set(e, t);
		}));
		return this.pendingFetches.set(e, t), this.batchQueue.add(e), this._scheduleBatchProcess(), t;
	}
	_scheduleBatchProcess() {
		this.batchTimer ||= setTimeout((() => {
			this.batchTimer = null, this._processBatchQueue();
		}), this.batchDelay);
	}
	async _processBatchQueue() {
		if (this.batchQueue.size === 0) return;
		let e = this._getBatchItems();
		await this._processBatch(e), this.batchQueue.size > 0 && this._scheduleBatchProcess();
	}
	_getBatchItems() {
		let e = Array.from(this.batchQueue).slice(0, this.batchSize);
		return e.forEach(((e) => {
			this.batchQueue.delete(e), this.processingItems.add(e);
		})), e;
	}
	async _processBatch(e) {
		try {
			await this.onBatchProcess(e);
		} catch (t) {
			this._handleBatchError(e, t);
		} finally {
			this._cleanupBatchItems(e);
		}
	}
	_handleBatchError(e, t) {
		e.forEach(((e) => this.resolveItem(e, null)));
	}
	_cleanupBatchItems(e) {
		e.forEach(((e) => {
			this.processingItems.delete(e), this.pendingFetches.delete(e), this.resolvers.delete(e);
		}));
	}
	resolveItem(e, t) {
		let n = this.resolvers.get(e);
		n && (n(t), this.resolvers.delete(e));
	}
	async onBatchProcess(e) {
		throw Error("onBatchProcess must be implemented by derived class");
	}
	onBatchError(e, t) {
		e.forEach(((e) => this.resolveItem(e, null)));
	}
	_cleanup(e, t, n, r) {
		clearTimeout(e), t && t.close(), n.forEach(((e) => {
			!r.has(e) && this.resolvers.has(e) && this.resolveItem(e, null);
		}));
	}
	_getSubscriptionPool() {
		return this.pool;
	}
	async _createSubscriptionPromise(e, t, n, r) {
		if (t?.length) return new Promise(((i) => {
			let a = /* @__PURE__ */ new Set(), o = Y.BATCH_PROCESSOR_CONFIG.TIMEOUT_DURATION, s, c, l = !1, u = () => {
				l || (l = !0, s && clearTimeout(s), c && c.close(), e.forEach(((e) => {
					a.has(e) || this.resolveItem(e, null);
				})), i());
			};
			c = this.pool.subscribeMany(t, n, {
				onevent: (t) => {
					try {
						l || (r(t, a), a.size === e.length && u());
					} catch {}
				},
				oneose: () => {
					setTimeout(u, 100);
				},
				onerror: (e) => {}
			}), s = setTimeout((() => {
				l || u();
			}), o);
		}));
		e.forEach(((e) => this.resolveItem(e, null)));
	}
	setRelayUrls(e) {
		this.relayUrls = Array.isArray(e) ? e : [];
	}
	getCachedItem(e) {
		let t = this.eventCache.get(e);
		return this._isValidCache(t) ? t.event : (this.eventCache.delete(e), null);
	}
	_isValidCache(e) {
		return !!e && Date.now() - e.timestamp <= this.maxCacheAge;
	}
	setCachedItem(e, t) {
		this.eventCache.set(e, {
			event: t,
			timestamp: Date.now()
		});
	}
}, vy = class extends _y {
	constructor(e = {}) {
		super(e);
	}
	async onBatchProcess(e) {
		if (!e?.length) return;
		let t = [{ ids: e.slice(0, this.batchSize) }];
		await this._createSubscriptionPromise(e, this.relayUrls, t, ((t, n) => {
			if (e.includes(t.id)) {
				let e = this.getCachedItem(t.id);
				(!e || t.created_at > e.created_at) && (this.setCachedItem(t.id, t), this.resolveItem(t.id, t), n.add(t.id));
			}
		}));
	}
}, yy = class extends _y {
	constructor(e = {}) {
		super(e);
	}
	_parseAtagValue(e) {
		let t = e.split(":");
		return t.length === 3 ? {
			kind: parseInt(t[0]),
			pubkey: t[1],
			identifier: t[2]
		} : null;
	}
	async onBatchProcess(e) {
		if (!e?.length) return;
		let t = [], n = {
			kinds: [],
			authors: [],
			"#d": []
		};
		if (e.slice(0, this.batchSize).forEach(((e) => {
			let r = this._parseAtagValue(e);
			r ? (n.kinds.push(r.kind), n.authors.push(r.pubkey), n["#d"].push(r.identifier), t.push(e)) : this.resolveItem(e, null);
		})), t.length === 0) return;
		let r = [n];
		await this._createSubscriptionPromise(t, this.relayUrls, r, ((e, n) => {
			let r = t.find(((t) => {
				let n = this._parseAtagValue(t);
				return n && e.kind === n.kind && e.pubkey === n.pubkey && e.tags.some(((e) => e[0] === "d" && e[1] === n.identifier));
			}));
			if (r) {
				let t = this.getCachedItem(r);
				(!t || e.created_at > t.created_at) && (this.setCachedItem(r, e), this.resolveItem(r, e), n.add(r));
			}
		}));
	}
}, by = class extends _y {
	constructor(e = {}) {
		let { simplePool: t, config: n } = e;
		super({
			pool: t,
			batchSize: n.BATCH_SIZE || Y.PROFILE_CONFIG.BATCH_SIZE,
			batchDelay: n.BATCH_DELAY || Y.PROFILE_CONFIG.BATCH_DELAY,
			relayUrls: n.RELAYS || Y.PROFILE_CONFIG.RELAYS,
			maxCacheAge: Y.BATCH_PROCESSOR_CONFIG.DEFAULT_MAX_CACHE_AGE
		}), this.config = n;
	}
	async onBatchProcess(e) {
		if (!this.config.RELAYS?.length) throw Error("No relays configured for profile fetch");
		let t = e.filter(((e) => {
			let t = this.getCachedItem(e);
			return !t || (this.resolveItem(e, t), !1);
		}));
		if (t.length === 0) return;
		let n = [{
			kinds: [0],
			authors: t
		}], r = /* @__PURE__ */ new Map(), i = (e, t) => {
			let n = r.get(e.pubkey);
			(!n || e.created_at > n.created_at) && (r.set(e.pubkey, e), this.setCachedItem(e.pubkey, e)), t.add(e.pubkey);
		};
		try {
			await this._createSubscriptionPromise(t, this.config.RELAYS, n, i), t.forEach(((e) => {
				let t = r.get(e);
				this.resolveItem(e, t || null);
			}));
		} catch (t) {
			this.onBatchError(e, t);
		}
	}
}, xy = Symbol("verified");
function Sy(e) {
	if (!(e instanceof Object) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !e.pubkey.match(/^[a-f0-9]{64}$/) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] == "object") return !1;
	}
	return !0;
}
new TextDecoder("utf-8");
var Cy = new TextEncoder();
function wy(e) {
	e.indexOf("://") === -1 && (e = "wss://" + e);
	let t = new URL(e);
	return t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
}
var Ty = class {
	value;
	next = null;
	prev = null;
	constructor(e) {
		this.value = e;
	}
}, Ey = class {
	first;
	last;
	constructor() {
		this.first = null, this.last = null;
	}
	enqueue(e) {
		let t = new Ty(e);
		return this.last ? this.last === this.first ? (this.last = t, this.last.prev = this.first, this.first.next = t) : (t.prev = this.last, this.last.next = t, this.last = t) : (this.first = t, this.last = t), !0;
	}
	dequeue() {
		if (!this.first) return null;
		if (this.first === this.last) {
			let e = this.first;
			return this.first = null, this.last = null, e.value;
		}
		let e = this.first;
		return this.first = e.next, e.value;
	}
};
function e2(e) {
	return ys(lc(Cy.encode(function(e) {
		if (!Sy(e)) throw Error("can't serialize event with wrong or missing properties");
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
var t2 = new class {
	generateSecretKey() {
		return ps.utils.randomPrivateKey();
	}
	getPublicKey(e) {
		return ys(ps.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = ys(ps.getPublicKey(t)), n.id = e2(n), n.sig = ys(ps.sign(e2(n), t)), n[xy] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[xy] == "boolean") return e[xy];
		let t = e2(e);
		if (t !== e.id) return e[xy] = !1, !1;
		try {
			let n = ps.verify(e.sig, t, e.pubkey);
			return e[xy] = n, n;
		} catch {
			return e[xy] = !1, !1;
		}
	}
}(), n2 = (t2.generateSecretKey, t2.getPublicKey, t2.finalizeEvent, t2.verifyEvent);
function r2(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find((([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1))) return !1;
	}
	return !(e.since && t.created_at < e.since) && !(e.until && t.created_at > e.until);
}
async function i2() {
	return new Promise(((e) => {
		let t = new MessageChannel(), n = () => {
			t.port1.removeEventListener("message", n), e();
		};
		t.port1.addEventListener("message", n), t.port2.postMessage(0), t.port1.start();
	}));
}
var a2, o2 = (e) => (e[xy] = !0, !0), s2 = class {
	url;
	_connected = !1;
	onclose = null;
	onnotice = (e) => {};
	_onauth = null;
	baseEoseTimeout = 4400;
	connectionTimeout = 4400;
	publishTimeout = 4400;
	openSubs = /* @__PURE__ */ new Map();
	connectionTimeoutHandle;
	connectionPromise;
	openCountRequests = /* @__PURE__ */ new Map();
	openEventPublishes = /* @__PURE__ */ new Map();
	ws;
	incomingMessageQueue = new Ey();
	queueRunning = !1;
	challenge;
	serial = 0;
	verifyEvent;
	_WebSocket;
	constructor(e, t) {
		this.url = wy(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket;
	}
	static async connect(e, t) {
		let n = new s2(e, t);
		return await n.connect(), n;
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
	async connect() {
		return this.connectionPromise ||= (this.challenge = void 0, new Promise(((e, t) => {
			this.connectionTimeoutHandle = setTimeout((() => {
				t("connection timed out"), this.connectionPromise = void 0, this.onclose?.(), this.closeAllSubscriptions("relay connection timed out");
			}), this.connectionTimeout);
			try {
				this.ws = new this._WebSocket(this.url);
			} catch (e) {
				t(e);
				return;
			}
			this.ws.onopen = () => {
				clearTimeout(this.connectionTimeoutHandle), this._connected = !0, e();
			}, this.ws.onerror = (e) => {
				t(e.message || "websocket error"), this._connected && (this._connected = !1, this.connectionPromise = void 0, this.onclose?.(), this.closeAllSubscriptions("relay connection errored"));
			}, this.ws.onclose = async () => {
				this._connected && (this._connected = !1, this.connectionPromise = void 0, this.onclose?.(), this.closeAllSubscriptions("relay connection closed"));
			}, this.ws.onmessage = this._onmessage.bind(this);
		}))), this.connectionPromise;
	}
	async runQueue() {
		for (this.queueRunning = !0; !1 !== this.handleNext();) await i2();
		this.queueRunning = !1;
	}
	handleNext() {
		let e = this.incomingMessageQueue.dequeue();
		if (!e) return !1;
		let t = function(e) {
			let t = e.slice(0, 22).indexOf("\"EVENT\"");
			if (t === -1) return null;
			let n = e.slice(t + 7 + 1).indexOf("\"");
			if (n === -1) return null;
			let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
			if (i === -1) return null;
			let a = r + 1 + i;
			return e.slice(r + 1, a);
		}(e);
		if (t) {
			let n = this.openSubs.get(t);
			if (!n) return;
			let r = function(e, t) {
				let n = e.indexOf(`"${t}":`) + 5, r = e.slice(n).indexOf("\"") + n + 1;
				return e.slice(r, r + 64);
			}(e, "id"), i = n.alreadyHaveEvent?.(r);
			if (n.receivedEvent?.(this, r), i) return;
		}
		try {
			let t = JSON.parse(e);
			switch (t[0]) {
				case "EVENT": {
					let e = this.openSubs.get(t[1]), n = t[2];
					this.verifyEvent(n) && function(e, t) {
						for (let n = 0; n < e.length; n++) if (r2(e[n], t)) return !0;
						return !1;
					}(e.filters, n) && e.onevent(n);
					return;
				}
				case "COUNT": {
					let e = t[1], n = t[2], r = this.openCountRequests.get(e);
					r && (r.resolve(n.count), this.openCountRequests.delete(e));
					return;
				}
				case "EOSE": {
					let e = this.openSubs.get(t[1]);
					if (!e) return;
					e.receivedEose();
					return;
				}
				case "OK": {
					let e = t[1], n = t[2], r = t[3], i = this.openEventPublishes.get(e);
					i && (n ? i.resolve(r) : i.reject(Error(r)), this.openEventPublishes.delete(e));
					return;
				}
				case "CLOSED": {
					let e = t[1], n = this.openSubs.get(e);
					if (!n) return;
					n.closed = !0, n.close(t[2]);
					return;
				}
				case "NOTICE":
					this.onnotice(t[1]);
					return;
				case "AUTH": this.challenge = t[1], this._onauth?.(t[1]);
			}
		} catch {}
	}
	async send(e) {
		if (!this.connectionPromise) throw Error("sending on closed connection");
		this.connectionPromise.then((() => {
			this.ws?.send(e);
		}));
	}
	async auth(e) {
		if (!this.challenge) throw Error("can't perform auth, no challenge was received");
		let t = await e(function(e, t) {
			return {
				kind: 22242,
				created_at: Math.floor(Date.now() / 1e3),
				tags: [["relay", e], ["challenge", t]],
				content: ""
			};
		}(this.url, this.challenge)), n = new Promise(((e, n) => {
			this.openEventPublishes.set(t.id, {
				resolve: e,
				reject: n
			});
		}));
		return this.send("[\"AUTH\"," + JSON.stringify(t) + "]"), n;
	}
	async publish(e) {
		let t = new Promise(((t, n) => {
			this.openEventPublishes.set(e.id, {
				resolve: t,
				reject: n
			});
		}));
		return this.send("[\"EVENT\"," + JSON.stringify(e) + "]"), setTimeout((() => {
			let t = this.openEventPublishes.get(e.id);
			t && (t.reject(/* @__PURE__ */ Error("publish timed out")), this.openEventPublishes.delete(e.id));
		}), this.publishTimeout), t;
	}
	async count(e, t) {
		this.serial++;
		let n = t?.id || "count:" + this.serial, r = new Promise(((e, t) => {
			this.openCountRequests.set(n, {
				resolve: e,
				reject: t
			});
		}));
		return this.send("[\"COUNT\",\"" + n + "\"," + JSON.stringify(e).substring(1)), r;
	}
	subscribe(e, t) {
		let n = this.prepareSubscription(e, t);
		return n.fire(), n;
	}
	prepareSubscription(e, t) {
		this.serial++;
		let n = t.id || "sub:" + this.serial, r = new c2(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.ws?.close();
	}
	_onmessage(e) {
		this.incomingMessageQueue.enqueue(e.data), this.queueRunning || this.runQueue();
	}
}, c2 = class {
	relay;
	id;
	closed = !1;
	eosed = !1;
	filters;
	alreadyHaveEvent;
	receivedEvent;
	onevent;
	oneose;
	onclose;
	eoseTimeout;
	eoseTimeoutHandle;
	constructor(e, t, n, r) {
		this.relay = e, this.filters = n, this.id = t, this.alreadyHaveEvent = r.alreadyHaveEvent, this.receivedEvent = r.receivedEvent, this.eoseTimeout = r.eoseTimeout || e.baseEoseTimeout, this.oneose = r.oneose, this.onclose = r.onclose, this.onevent = r.onevent || ((e) => {});
	}
	fire() {
		this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
	}
	receivedEose() {
		this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
	}
	close(e = "closed by caller") {
		!this.closed && this.relay.connected && (this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]"), this.closed = !0), this.relay.openSubs.delete(this.id), this.onclose?.(e);
	}
}, l2 = class {
	relays = /* @__PURE__ */ new Map();
	seenOn = /* @__PURE__ */ new Map();
	trackRelays = !1;
	verifyEvent;
	trustedRelayURLs = /* @__PURE__ */ new Set();
	_WebSocket;
	constructor(e) {
		this.verifyEvent = e.verifyEvent, this._WebSocket = e.websocketImplementation;
	}
	async ensureRelay(e, t) {
		e = wy(e);
		let n = this.relays.get(e);
		return n || (n = new s2(e, {
			verifyEvent: this.trustedRelayURLs.has(e) ? o2 : this.verifyEvent,
			websocketImplementation: this._WebSocket
		}), t?.connectionTimeout && (n.connectionTimeout = t.connectionTimeout), this.relays.set(e, n)), await n.connect(), n;
	}
	close(e) {
		e.map(wy).forEach(((e) => {
			this.relays.get(e)?.close();
		}));
	}
	subscribeMany(e, t, n) {
		return this.subscribeManyMap(Object.fromEntries(e.map(((e) => [e, t]))), n);
	}
	subscribeManyMap(e, t) {
		this.trackRelays && (t.receivedEvent = (e, t) => {
			let n = this.seenOn.get(t);
			n || (n = /* @__PURE__ */ new Set(), this.seenOn.set(t, n)), n.add(e);
		});
		let n = /* @__PURE__ */ new Set(), r = [], i = Object.keys(e).length, a = [], o = (e) => {
			a[e] = !0, a.filter(((e) => e)).length === i && (t.oneose?.(), o = () => {});
		}, s = [], c = (e, n) => {
			o(e), s[e] = n, s.filter(((e) => e)).length === i && (t.onclose?.(s), c = () => {});
		}, l = (e) => {
			if (t.alreadyHaveEvent?.(e)) return !0;
			let r = n.has(e);
			return n.add(e), r;
		}, u = Promise.all(Object.entries(e).map((async (e, n, i) => {
			if (i.indexOf(e) !== n) return void c(n, "duplicate url");
			let a, [s, u] = e;
			s = wy(s);
			try {
				a = await this.ensureRelay(s, { connectionTimeout: t.maxWait ? Math.max(.8 * t.maxWait, t.maxWait - 1e3) : void 0 });
			} catch (e) {
				c(n, e?.message || String(e));
				return;
			}
			let d = a.subscribe(u, {
				...t,
				oneose: () => o(n),
				onclose: (e) => c(n, e),
				alreadyHaveEvent: l,
				eoseTimeout: t.maxWait
			});
			r.push(d);
		})));
		return { async close() {
			await u, r.forEach(((e) => {
				e.close();
			}));
		} };
	}
	subscribeManyEose(e, t, n) {
		let r = this.subscribeMany(e, t, {
			...n,
			oneose() {
				r.close();
			}
		});
		return r;
	}
	async querySync(e, t, n) {
		return new Promise((async (r) => {
			let i = [];
			this.subscribeManyEose(e, [t], {
				...n,
				onevent(e) {
					i.push(e);
				},
				onclose(e) {
					r(i);
				}
			});
		}));
	}
	async get(e, t, n) {
		t.limit = 1;
		let r = await this.querySync(e, t, n);
		return r.sort(((e, t) => t.created_at - e.created_at)), r[0] || null;
	}
	publish(e, t) {
		return e.map(wy).map((async (e, n, r) => {
			if (r.indexOf(e) !== n) return Promise.reject("duplicate url");
			let i = await this.ensureRelay(e);
			return i.publish(t).then(((e) => {
				if (this.trackRelays) {
					let e = this.seenOn.get(t.id);
					e || (e = /* @__PURE__ */ new Set(), this.seenOn.set(t.id, e)), e.add(i);
				}
				return e;
			}));
		}));
	}
	listConnectionStatus() {
		let e = /* @__PURE__ */ new Map();
		return this.relays.forEach(((t, n) => e.set(n, t.connected))), e;
	}
	destroy() {
		this.relays.forEach(((e) => e.close())), this.relays = /* @__PURE__ */ new Map();
	}
};
try {
	a2 = WebSocket;
} catch {}
var u2 = class extends l2 {
	constructor() {
		super({
			verifyEvent: n2,
			websocketImplementation: a2
		});
	}
}, d2 = new class e {
	static instance = null;
	#e;
	#t;
	#n = !0;
	#r;
	constructor() {
		return e.instance ? e.instance : (this.#i(), e.instance = this, this);
	}
	#i() {
		if (this.#e = Y.PROFILE_CONFIG, this.#t = new u2(), !this.#t?.ensureRelay) throw Error("Failed to initialize SimplePool");
		this.#r = new by({
			simplePool: this.#t,
			config: {
				...this.#e,
				RELAYS: this.#e.RELAYS || []
			}
		});
	}
	get isInitialized() {
		return this.#n;
	}
	async fetchProfiles(e) {
		if (!Array.isArray(e) || e.length === 0) return [];
		let t = Date.now(), n = Array(e.length), r = e.reduce(((e, r, i) => {
			let a = X.getProfile(r);
			return this.#a(a, t) ? n[i] = a : e.push({
				index: i,
				pubkey: r
			}), e;
		}), []);
		return r.length > 0 && await this.#s(r, n, e), n;
	}
	async processBatchProfiles(e) {
		let t = this.#o(e);
		if (t.length !== 0) try {
			await Promise.all([this.fetchProfiles(t), ...t.map(((e) => this.verifyNip05Async(e)))]);
		} catch {}
	}
	async verifyNip05Async(e) {
		let t = X.getNip05(e);
		if (t !== void 0) return t;
		let n = X.getNip05PendingFetch(e);
		if (n) return n;
		let r = this.#l(e);
		return X.setNip05PendingFetch(e, r), r;
	}
	getNip05(e) {
		return X.getNip05(e);
	}
	clearCache() {
		X.clearAll(), this.#r.clearPendingFetches();
	}
	#a(e, t) {
		return e && e._lastUpdated && t - e._lastUpdated < 18e5;
	}
	#o(e) {
		return [...new Set(e?.map(((e) => e?.pubkey))?.filter(((e) => e && typeof e == "string" && e.length === 64)))];
	}
	async #s(e, t, n) {
		if (!e.length) return;
		let r = Date.now(), i = e.filter((({ pubkey: e }) => e && typeof e == "string" && e.length === 64));
		if (i.length === 0) return;
		let a = await Promise.all(i.map((({ pubkey: e }) => this.#c(e, r))));
		i.forEach((({ index: e }, r) => {
			e >= 0 && e < t.length && (t[e] = a[r], n[e] && X.setProfile(n[e], a[r]));
		}));
	}
	async #c(e, t) {
		if (!e || typeof e != "string" || e.length !== 64) return this.#u();
		try {
			let n = {
				kinds: [0],
				authors: [e],
				limit: 1
			}, r = await this.#r.getOrCreateFetchPromise(e, n), i;
			if (!r?.content) return this.#u();
			try {
				i = JSON.parse(r.content);
			} catch {
				return this.#u();
			}
			return {
				...i,
				name: oy(i) || "nameless",
				_lastUpdated: t,
				_eventCreatedAt: r.created_at
			};
		} catch {
			return this.#u();
		}
	}
	async #l(e) {
		try {
			let [t] = await this.fetchProfiles([e]);
			if (!t?.nip05) return X.setNip05(e, null), null;
			let n = await Promise.race([sy(t.nip05, e), new Promise(((e, t) => setTimeout((() => t(/* @__PURE__ */ Error("NIP-05 timeout"))), 5e3)))]);
			if (!n) return X.setNip05(e, null), null;
			let r = uy(n.startsWith("_@") ? n.slice(1) : n);
			return X.setNip05(e, r), r;
		} catch {
			return X.setNip05(e, null), null;
		} finally {
			X.deleteNip05PendingFetch(e);
		}
	}
	#u() {
		return {
			name: "anonymous",
			display_name: "anonymous"
		};
	}
}(), f2 = class {
	async loadAndUpdate(e, t) {
		if (e) try {
			let n = t.querySelector(".sender-name"), r = t.querySelector(".zap-placeholder-name"), i = t.querySelector(".sender-icon"), a = i?.querySelector(".zap-placeholder-icon"), o = t.querySelector(".sender-pubkey"), s = X.getProfile(e), c = s ? oy(s) || "nameless" : "anonymous", l = s?.picture ? function(e) {
				if (!e || typeof e != "string") return null;
				try {
					let t = new URL(e);
					return ["http:", "https:"].includes(t.protocol) ? t.href : null;
				} catch {
					return null;
				}
			}(s.picture) : null;
			this.#e(r, n, c), this.#n(a, i, l, c), this.#r(o, e);
		} catch {
			this.#i(t);
		}
	}
	#e(e, t, n) {
		e ? e.replaceWith(Object.assign(document.createElement("span"), {
			className: "sender-name",
			textContent: n
		})) : t && (t.textContent = n);
	}
	#t(e, t = "anonymous user's icon") {
		let n = `https://robohash.org/${e}.png?set=set5&bgset=bg2&size=128x128`, r = X.getImageCache(n), i = Object.assign(document.createElement("img"), {
			alt: t,
			loading: "lazy",
			className: "profile-icon"
		});
		if (r) return i.src = n, i;
		let a = new Image();
		return a.onerror = () => {
			i.src = ty, X.setImageCache(n, ty);
		}, a.onload = () => {
			X.setImageCache(n, a);
		}, a.src = n, i.src = n, i;
	}
	#n(e, t, n, r) {
		if (e && t) {
			let i = (n) => {
				e.remove();
				let i = t.querySelector("img"), a = t.querySelector("a");
				i && i.remove(), a && a.remove();
				let o = n === "robohash" ? this.#t(t.closest("[data-pubkey]")?.dataset.pubkey, `${uy(r)}'s icon`) : Object.assign(document.createElement("img"), {
					src: n,
					alt: `${uy(r)}'s icon`,
					loading: "lazy",
					className: "profile-icon"
				}), s = t.closest("[data-pubkey]")?.dataset.pubkey;
				if (s) {
					let e = function(e, t = []) {
						try {
							return window.NostrTools.nip19.nprofileEncode({
								pubkey: e,
								relays: t
							});
						} catch {
							return null;
						}
					}(s), n = Object.assign(document.createElement("a"), {
						href: `https://njump.me/${e}`,
						target: "_blank",
						rel: "noopener noreferrer"
					});
					n.appendChild(o), t.appendChild(n);
				} else t.appendChild(o);
			};
			if (n) {
				let e = new Image();
				e.onload = () => {
					X.setImageCache(n, e), i(n);
				}, e.onerror = () => {
					i("robohash");
				}, e.src = n;
			} else i("robohash");
		}
	}
	#r(e, t) {
		if (e && !e.getAttribute("data-nip05-updated")) {
			let n = d2.getNip05(t);
			n ? (e.textContent = n, e.setAttribute("data-nip05-updated", "true")) : d2.verifyNip05Async(t).then(((t) => {
				t && (e.textContent = t, e.setAttribute("data-nip05-updated", "true"));
			}));
		}
	}
	#i(e) {
		let t = e.querySelector(".zap-placeholder-icon");
		if (t) {
			let n = t.parentElement, r = e.closest("[data-pubkey]")?.dataset.pubkey;
			t.remove(), n.appendChild(this.#t(r));
		}
	}
	async updateProfileElement(e, t) {
		if (!e || !t) return;
		let n = e.querySelector(".sender-icon img, .zap-placeholder-icon");
		if (n) {
			if (t.picture) {
				let r = document.createElement("img");
				r.alt = t.name || "Profile Picture", r.width = 32, r.height = 32, r.className = "profile-icon", r.onerror = () => {
					let n = e.getAttribute("data-pubkey");
					if (n) {
						let e = this.#t(n, t.name || "anonymous user");
						r.parentElement && r.parentElement.replaceChild(e, r);
					}
				}, r.src = t.picture, n.parentElement && n.parentElement.replaceChild(r, n);
			} else {
				let r = e.getAttribute("data-pubkey");
				if (r) {
					let e = this.#t(r, t.name || "anonymous user");
					n.parentElement && n.parentElement.replaceChild(e, n);
				}
			}
		}
		let r = e.querySelector(".sender-name, .zap-placeholder-name");
		if (r && (r.textContent = t.display_name || t.name || "anonymous", r.className = "sender-name"), t.nip05) {
			let t = e.getAttribute("data-pubkey");
			if (t) {
				let n = e.querySelector("[data-nip05-target=\"true\"]");
				n && await this.updateNip05Display(t, n);
			}
		}
	}
}, p2 = class e {
	static #e = {
		1: "content",
		30023: "title",
		30030: "title",
		30009: "name",
		40: "content",
		42: "name",
		31990: "alt"
	};
	static createUIComponents(e, t, n) {
		try {
			let r = this.viewConfigs?.get(t), i = n || r?.identifier, a = fy(i) ? null : this.#o(e);
			return {
				iconComponent: this.#t(),
				nameComponent: this.#c(e),
				pubkeyComponent: this.#l(e, i),
				referenceComponent: this.#u(a)
			};
		} catch {
			return this.#n();
		}
	}
	static #t() {
		return "<div class=\"zap-placeholder-icon skeleton\"></div>";
	}
	static #n() {
		return {
			iconComponent: "<div class=\"zap-placeholder-icon skeleton\"></div>",
			nameComponent: "<div class=\"zap-placeholder-name skeleton\"></div>",
			pubkeyComponent: "",
			referenceComponent: ""
		};
	}
	static createReferenceComponent(e) {
		return this.#u(this.#o({ reference: e }));
	}
	static addReferenceToElement(e, t) {
		if (!this.#r(e, t)) return;
		let n = e.querySelector(".zap-content");
		this.#i(n, t);
	}
	static #r(e, t) {
		return e && t && e.querySelector(".zap-content");
	}
	static #i(e, t) {
		e.querySelectorAll(".zap-reference").forEach(((e) => e.remove()));
		let n = this.createReferenceComponent({ reference: t });
		e.insertAdjacentHTML("beforeend", n);
	}
	static getDialogTemplate() {
		return "\n      <dialog class=\"dialog\">\n        <h2 class=\"dialog-title\"><a href=\"#\" target=\"_blank\"></a></h2>\n        <button class=\"close-dialog-button\">X</button>\n        <div class=\"zap-stats\"></div>\n        <ul class=\"dialog-zap-list\"></ul>\n      </dialog>\n    ";
	}
	static createZapItemHTML(e, t, n, r) {
		try {
			let i = this.createUIComponents(e, n, r);
			return this.#a(e, t, i);
		} catch {
			return "";
		}
	}
	static createNoZapsMessageHTML(e) {
		return `
      <div class="no-zaps-container">
        <div class="no-zaps-message">${e}</div>
      </div>
    `;
	}
	static #a(e, t, n) {
		let [r, i] = e.satsText.split(" "), a = (o = e.created_at, Math.floor(Date.now() / 1e3) - o < 86400);
		var o;
		return `
      <div class="zap-content">
        <div class="zap-sender${e.comment ? " with-comment" : ""}" data-pubkey="${e.pubkey}">
          <div class="sender-icon${a ? " is-new" : ""}">
            ${n.iconComponent}
          </div>
          <div class="sender-info">
            ${n.nameComponent}
            ${n.pubkeyComponent}
          </div>
          <div class="zap-amount ${t}"><span class="number">${r}</span> ${i}</div>
        </div>
        ${e.comment ? `<div class="zap-details"><span class="zap-comment">${uy(e.comment)}</span></div>` : ""}
        ${n.referenceComponent}
      </div>
    `;
	}
	static #o(e) {
		if (!e) return null;
		if (this.#s(e)) return e;
		if (e.reference && typeof e.reference == "object") {
			if (e.reference.reference && this.#s(e.reference.reference)) return e.reference.reference;
			if (this.#s(e.reference)) return e.reference;
		}
		return null;
	}
	static #s(e) {
		return e && typeof e == "object" && "id" in e && "tags" in e && Array.isArray(e.tags) && "content" in e && "kind" in e;
	}
	static #c({ senderName: e }) {
		return e ? `<span class="sender-name">${uy(e)}</span>` : "<div class=\"zap-placeholder-name skeleton\"></div>";
	}
	static #l({ pubkey: e, displayIdentifier: t, reference: n }, r) {
		let i = !fy(r), a = `class="sender-pubkey" data-pubkey="${e}"`;
		return n && i ? `<span ${a}>${t}</span>` : `<span ${a} data-nip05-target="true">${t}</span>`;
	}
	static #u(e) {
		if (!this.#s(e)) return "";
		let t = e.id, n = X.getReferenceComponent(t);
		if (n) return n;
		try {
			let n = this.#d(e), r = this.#p(e), i = this.#m(n, r);
			return X.setReferenceComponent(t, i), i;
		} catch {
			return "";
		}
	}
	static #d(e) {
		if (!e?.tags) return "";
		if (e.kind === 31990) return this.#f(e) || "";
		let t = Array.isArray(e.tags) ? e.tags.find(((e) => Array.isArray(e) && e[0] === "d")) : null;
		return t ? `https://njump.me/${function(e, t, n, r = []) {
			try {
				return window.NostrTools.nip19.naddrEncode({
					kind: e,
					pubkey: t,
					identifier: n,
					relays: r
				});
			} catch {
				return null;
			}
		}(e.kind, e.pubkey, t[1])}` : e.id ? `https://njump.me/${function(e, t, n, r = []) {
			try {
				return window.NostrTools.nip19.neventEncode({
					id: e,
					kind: t,
					pubkey: n,
					relays: r
				});
			} catch {
				return null;
			}
		}(e.id, e.kind, e.pubkey)}` : "";
	}
	static #f(e) {
		let t = e.tags.filter(((e) => e[0] === "r"));
		return (t.find(((e) => !e.includes("source"))) || t[0])?.[1];
	}
	static #p(t) {
		if (!t) return "";
		let n = e.#e[t.kind];
		if (n) {
			let e = t.tags.find(((e) => Array.isArray(e) && e[0] === n));
			if (e && e[1]) return e[1];
		}
		if (t.kind === 40) try {
			return JSON.parse(t.content).name || t.content;
		} catch {}
		return t.content || "";
	}
	static #m(e, t) {
		return `
      <div class="zap-reference">
        <div class="reference-arrow">
          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjODg4Ij4NCiAgICA8cGF0aCBkPSJtNTYwLTEyMC01Ny01NyAxNDQtMTQzSDIwMHYtNDgwaDgwdjQwMGgzNjdMNTAzLTU0NGw1Ni01NyAyNDEgMjQxLTI0MCAyNDBaIiAvPg0KPC9zdmc+" alt="Reference" width="18" height="18" />
        </div>
        <div class="reference-text">${uy(t)}</div>
        <a href="${e}" target="_blank" class="reference-link">
          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjODg4Ij4NCiAgICA8cGF0aA0KICAgICAgICBkPSJNNDQwLTI4MEgyODBxLTgzIDAtMTQxLjUtNTguNVQ4MC00ODBxMC04MyA1OC41LTE0MS41VDI4MC02ODBoMTYwdjgwSDI4MHEtNTAgMC04NSAzNXQtMzUgODVxMCA1MCAzNSA4NXQ4NSAzNWgxNjB2ODBaTTMyMC00NDB2LTgwaDMyMHY4MEgzMjBabTIwMCAxNjB2LTgwaDE2MHE1MCAwIDg1LTM1dDM1LTg1cTAtNTAtMzUtODV0LTg1LTM1SDUyMHYtODBoMTYwcTgzIDAgMTQxLjUgNTguNVQ4ODAtNDgwcTAgODMtNTguNSAxNDEuNVQ2ODAtMjgwSDUyMFoiIC8+DQo8L3N2Zz4=" alt="Quick Reference" width="16" height="16" />
        </a>
      </div>
    `;
	}
	static ZapInfo = class {
		#h;
		constructor(e) {
			this.#h = e;
		}
		static async createFromEvent(t, n = {}) {
			return await new e.ZapInfo(t).extractInfo(n);
		}
		static getAmountColorClass(e, t) {
			return (t === void 0 ? Y.ZAP_AMOUNT_CONFIG.DEFAULT_COLOR_MODE : t) ? this.#g(e) : Y.ZAP_AMOUNT_CONFIG.DISABLED_CLASS;
		}
		static #g(e) {
			let { THRESHOLDS: t, DEFAULT_CLASS: n } = Y.ZAP_AMOUNT_CONFIG;
			return t.find(((t) => e >= t.value))?.className || n;
		}
		async extractInfo(t = {}) {
			let n = this.#h.id, r = X.getZapInfo(n);
			if (r) return r.colorClass = e.ZapInfo.getAmountColorClass(r.satsAmount, t.isColorModeEnabled), r;
			try {
				let { pubkey: r, content: i, satsText: a } = await py(this.#h), o = parseInt(a.replace(/,/g, "").split(" ")[0], 10), s = typeof r == "string" ? r : null, c = this.#h.reference || null, l = {
					satsText: a,
					satsAmount: o,
					comment: i || "",
					pubkey: s || "",
					created_at: this.#h.created_at,
					displayIdentifier: s ? ly(dy(s)) : "anonymous",
					senderName: null,
					senderIcon: null,
					reference: c,
					colorClass: e.ZapInfo.getAmountColorClass(o, t?.isColorModeEnabled)
				};
				return X.setZapInfo(n, l), l;
			} catch {
				let e = {
					satsText: "Amount: Unknown",
					satsAmount: 0,
					comment: "",
					pubkey: "",
					created_at: this.#h.created_at,
					displayIdentifier: "anonymous",
					senderName: "anonymous",
					senderIcon: i,
					reference: null
				};
				return X.setZapInfo(n, e), e;
			}
			var i;
		}
		static async batchExtractInfo(t, n = !0) {
			let r = /* @__PURE__ */ new Map();
			return await Promise.all(t.map((async (t) => {
				let i = await new e.ZapInfo(t).extractInfo({ isColorModeEnabled: n });
				r.set(t.id, i);
			}))), r;
		}
	};
	static viewConfigs = /* @__PURE__ */ new Map();
}, m2 = class {
	constructor(e, t) {
		this.viewId = e, this.config = t;
	}
	async createListItem(e) {
		let t = await p2.ZapInfo.createFromEvent(e, { isColorModeEnabled: this.config?.isColorModeEnabled }), n = document.createElement("li");
		return n.className = `zap-list-item ${t.colorClass}${t.comment ? " with-comment" : ""}`, n.setAttribute("data-pubkey", t.pubkey), e?.id && n.setAttribute("data-event-id", e.id), n.innerHTML = p2.createZapItemHTML(t, t.colorClass, this.viewId), n.setAttribute("data-timestamp", e.created_at.toString()), {
			li: n,
			zapInfo: t
		};
	}
}, h2 = class {
	constructor(e, t, n, r) {
		if (!e) throw Error("shadowRoot is required");
		if (!r) throw Error("config is required");
		this.shadowRoot = e, this.profileUI = t, this.viewId = n, this.config = r, this.itemBuilder = new m2(n, this.config), this.profileUpdateUnsubscribe = null, this.#f();
	}
	destroy() {
		this.profileUpdateUnsubscribe &&= (this.profileUpdateUnsubscribe(), null);
		let e = this.#e(".dialog-zap-list");
		e && (e.innerHTML = "");
	}
	#e(e) {
		return this.shadowRoot.querySelector(e);
	}
	getElementByEventId(e) {
		return this.#e(`.zap-list-item[data-event-id="${e}"]`);
	}
	async #t(e) {
		let t = this.#e(".dialog-zap-list");
		if (t) try {
			return this.#r(t), await e(t);
		} catch {
			t.children.length === 0 && this.showNoZapsMessage();
		}
	}
	#n(e, t) {
		let n = e.querySelector(".load-more-trigger");
		n && n.remove(), Array.from(t.children).forEach(((t) => {
			let n = t.getAttribute("data-event-id"), r = parseInt(t.getAttribute("data-timestamp")), i = null, a = Array.from(e.children);
			for (let e = 0; e < a.length; e++) if (r > parseInt(a[e].getAttribute("data-timestamp"))) {
				i = a[e];
				break;
			}
			e.querySelector(`.zap-list-item[data-event-id="${n}"]`) || (i ? e.insertBefore(t, i) : e.appendChild(t));
		})), n && e.appendChild(n);
	}
	#r(e) {
		let t = e.querySelector(".no-zaps-message");
		t && t.remove();
	}
	async #i(e, t) {
		return this.#t((async (n) => {
			let { li: r, zapInfo: i } = await this.itemBuilder.createListItem(e);
			return t(n, r), await this.#h(i.pubkey, r), {
				li: r,
				zapInfo: i
			};
		}));
	}
	async renderZapListFromCache(e) {
		if (!e?.length) return X.setNoZapsState(this.viewId, !1), this.showNoZapsMessage();
		await this.#t((async (t) => {
			let { initialBatch: n, remainingBatch: r } = this.#a(e), { fragment: i, profileUpdates: a } = await this.#o(n);
			this.#n(t, i), r.length > 0 ? this.#s(r, t, a) : await this.#m(a);
		}));
	}
	#a(e) {
		let t = this.#_(e), n = Y.DIALOG_CONFIG.ZAP_LIST.INITIAL_BATCH;
		return {
			initialBatch: t.slice(0, n),
			remainingBatch: t.slice(n)
		};
	}
	async #o(e) {
		let t = document.createDocumentFragment(), n = [];
		for (let r of e) {
			let { li: e, zapInfo: i } = await this.itemBuilder.createListItem(r);
			this.#v(r.id, e), t.appendChild(e), i.pubkey && n.push({
				pubkey: i.pubkey,
				element: e
			});
		}
		return {
			fragment: t,
			profileUpdates: n
		};
	}
	#s(e, t, n) {
		if (!e.length) return;
		let r = Y.DIALOG_CONFIG.ZAP_LIST.REMAINING_BATCH, i = 0, a = async () => {
			if (i >= e.length) return void await this.#m(n);
			let o = e.slice(i, i + r);
			await this.#c(o, t, n), i += r, setTimeout((() => a()), 0);
		};
		requestIdleCallback((() => a()));
	}
	async #c(e, t, n) {
		let r = document.createDocumentFragment();
		await Promise.all(e.map((async (e) => {
			let { li: t, zapInfo: i } = await this.itemBuilder.createListItem(e);
			this.#v(e.id, t), r.appendChild(t), i.pubkey && n.push({
				pubkey: i.pubkey,
				element: t
			});
		})));
		let i = t.querySelector(".load-more-trigger");
		i && i.remove(), t.appendChild(r), i && t.appendChild(i), await new Promise(((e) => requestAnimationFrame(e)));
	}
	async prependZap(e) {
		return this.#i(e, ((e, t) => e.prepend(t)));
	}
	async appendZap(e) {
		return this.#i(e, ((t, n) => {
			let r = this.#d(t, e.created_at);
			r ? t.insertBefore(n, r) : t.appendChild(n);
		}));
	}
	async replacePlaceholderWithZap(e, t) {
		let n = this.#e(`[data-index="${t}"]`);
		if (this.#y(n)) try {
			let { zapInfo: t } = await this.itemBuilder.createListItem(e);
			this.#b(n, t, e.id), await this.#h(t.pubkey, n);
		} catch {
			n.remove();
		}
	}
	async showNoZapsMessage() {
		let e = this.#e(".dialog-zap-list");
		if (e) {
			if (X.hasNoZaps(this.viewId)) return void this.#u(e);
			await this.#l() || (this.#u(e), X.setNoZapsState(this.viewId, !0));
		}
	}
	async #l() {
		let e = this.config.noZapsDelay || Y.DIALOG_CONFIG.DEFAULT_NO_ZAPS_DELAY;
		await new Promise(((t) => setTimeout(t, e)));
		let t = X.getZapEvents(this.viewId);
		return !!t?.length && (await this.renderZapListFromCache(t), !0);
	}
	#u(e) {
		let t = this.config.noZapsMessage || Y.DIALOG_CONFIG.NO_ZAPS_MESSAGE;
		e.innerHTML = p2.createNoZapsMessageHTML(t), e.style.minHeight = Y.DIALOG_CONFIG.ZAP_LIST.MIN_HEIGHT;
	}
	async batchUpdate(e, t = {}) {
		let n = this.#e(".dialog-zap-list");
		if (n) try {
			let r = new Map(Array.from(n.querySelectorAll(".zap-list-item")).map(((e) => [e.getAttribute("data-event-id"), e]))), i = this.#_(e), a = fy(this.config.identifier), o = i.filter(((e) => {
				let t = r.get(e.id);
				return a ? !t : !t || e.reference && !t.querySelector(".zap-reference");
			}));
			if (o.length === 0 && !t.isFullUpdate) return;
			let s = document.createDocumentFragment();
			for (let e of o) {
				let { li: t, zapInfo: n } = await this.itemBuilder.createListItem(e);
				!a && e.reference && this.updateZapReference(e), s.appendChild(t), n.pubkey && await this.#h(n.pubkey, t);
			}
			this.#n(n, s);
		} catch {}
	}
	#d(e, t) {
		return Array.from(e.children).find(((e) => t > parseInt(e.getAttribute("data-timestamp") || "0")));
	}
	updateZapReference(e) {
		if (e?.id && e?.reference) try {
			let t = this.getElementByEventId(e.id);
			if (!t) return;
			p2.addReferenceToElement(t, e.reference), X.setReference(e.id, e.reference);
		} catch {}
	}
	#f() {
		this.profileUpdateUnsubscribe = X.subscribeToProfileUpdates(this.#p.bind(this));
	}
	async #p(e, t) {
		let n = this.shadowRoot.querySelectorAll(`[data-pubkey="${e}"]`);
		await Promise.allSettled(Array.from(n).map(((e) => this.profileUI.updateProfileElement(e, t))));
	}
	async #m(e) {
		let t = Y.DIALOG_CONFIG.ZAP_LIST.PROFILE_BATCH;
		for (let n = 0; n < e.length; n += t) {
			let r = e.slice(n, n + t);
			await Promise.all(r.map((({ pubkey: e, element: t }) => this.#h(e, t)))), await new Promise(((e) => requestAnimationFrame(e)));
		}
	}
	async #h(e, t) {
		e && await this.#g(e, t);
	}
	async #g(e, t) {
		if (e && t) try {
			await this.profileUI.loadAndUpdate(e, t);
		} catch {}
	}
	#_(e) {
		return [...new Map(e.map(((e) => [e.id, e]))).values()].sort(((e, t) => t.created_at - e.created_at));
	}
	#v(e, t) {
		if (fy(this.config.identifier)) return;
		let n = X.getReference(e);
		n && p2.addReferenceToElement(t, n);
	}
	#y(e) {
		return e && e.classList.contains("placeholder");
	}
	#b(e, t, n) {
		let r = this.itemBuilder.getAmountColorClass(t.satsAmount);
		e.className = `zap-list-item ${r}${t.comment ? " with-comment" : ""}`, e.setAttribute("data-pubkey", t.pubkey), e.setAttribute("data-event-id", n), e.innerHTML = p2.createZapItemHTML(t, r, this.viewId), e.removeAttribute("data-index");
	}
}, g2 = Er(0), _2 = Er.n(g2), v2 = new class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	constructor() {}
	async getZapStats(e, t) {
		let n = await this.#n(t, e);
		if (n) return n;
		let r = await this.fetchStats(e);
		return r && X.updateStatsCache(t, e, r), r;
	}
	async fetchStats(e) {
		try {
			let t = await this._fetchFromApi(e);
			return this._formatStats(t) || this.createTimeoutError();
		} catch (e) {
			return this.handleFetchError(e);
		}
	}
	createTimeoutError() {
		return {
			error: !0,
			timeout: !0
		};
	}
	handleFetchError(e) {
		return {
			error: !0,
			timeout: e.message === "STATS_TIMEOUT"
		};
	}
	async _fetchFromApi(e) {
		let t = my(e);
		if (!t) return null;
		let n = `https://api.nostr.band/v0/stats/${t.type === "npub" || t.type === "nprofile" ? "profile" : "event"}/${e}`, r = new AbortController(), i = setTimeout((() => r.abort()), Y.REQUEST_CONFIG.REQUEST_TIMEOUT);
		try {
			return await (await fetch(n, { signal: r.signal })).json();
		} catch (e) {
			throw e.name === "AbortError" ? Error("STATS_TIMEOUT") : e;
		} finally {
			clearTimeout(i);
		}
	}
	_formatStats(e) {
		if (!e?.stats) return null;
		let t = Object.values(e.stats)[0];
		return t ? {
			count: parseInt(t.zaps_received?.count || t.zaps?.count || 0, 10),
			msats: parseInt(t.zaps_received?.msats || t.zaps?.msats || 0, 10),
			maxMsats: parseInt(t.zaps_received?.max_msats || t.zaps?.max_msats || 0, 10)
		} : null;
	}
	async initializeStats(e, t, n = !1) {
		if (n && this.displayStats({ skeleton: !0 }, t), this.#t.has(t)) return this.#t.get(t);
		if (my(e)?.type === "naddr") {
			let e = this.createTimeoutError();
			return this.displayStats(e, t), this.#e.set(t, e), e;
		}
		let r = (async () => {
			try {
				let n = await this.getZapStats(e, t);
				return n && (this.displayStats(n, t), this.#e.set(t, n)), n;
			} catch {
				return null;
			} finally {
				this.#t.delete(t);
			}
		})();
		return this.#t.set(t, r), r;
	}
	async #n(e, t) {
		let n = X.getCachedStats(e, t);
		return n && Date.now() - n.timestamp < Y.REQUEST_CONFIG.CACHE_DURATION ? n.stats : null;
	}
	getCurrentStats(e) {
		return this.#e.get(e);
	}
	async handleZapEvent(e, t, n) {
		if (e?.isRealTimeEvent) try {
			let r = e.tags.find(((e) => e[0].toLowerCase() === "bolt11"))?.[1], i = this.extractAmountFromBolt11(r);
			if (i <= 0) return;
			let a = X.getViewStats(t), o = {
				count: a?.count || 0,
				msats: a?.msats || 0,
				maxMsats: a?.maxMsats || 0
			}, s = {
				count: o.count + 1,
				msats: o.msats + i,
				maxMsats: Math.max(o.maxMsats, i)
			};
			X.updateStatsCache(t, n, s), this.#e.set(t, s), await this.displayStats(s, t), e.isStatsCalculated = !0, e.amountMsats = i;
		} catch {}
	}
	extractAmountFromBolt11(e) {
		try {
			let t = window.decodeBolt11(e);
			return parseInt(t.sections.find(((e) => e.name === "amount"))?.value ?? "0", 10);
		} catch {
			return 0;
		}
	}
	async displayStats(e, t) {
		try {
			await w2(e, t);
		} catch {}
	}
}(), y2 = new class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	constructor() {
		this.#e = new u2(), this.#s(), this.#c();
	}
	#s() {
		this.#n = /* @__PURE__ */ new Map(), this.#r = /* @__PURE__ */ new Map(), this.#i = /* @__PURE__ */ new Map(), this.#t = !1;
	}
	#c() {
		let e = {
			pool: this.#e,
			batchSize: Y.BATCH_CONFIG.REFERENCE_PROCESSOR.BATCH_SIZE,
			batchDelay: Y.BATCH_CONFIG.REFERENCE_PROCESSOR.BATCH_DELAY
		};
		this.#a = new vy(e), this.#o = new yy(e);
	}
	#l(e) {
		this.#n.has(e) || this.#n.set(e, { zap: null }), this.#r.has(e) || this.#r.set(e, { isZapClosed: !1 });
	}
	#u(e, t, n, r) {
		this.#n.get(e).zap = this.#e.subscribeMany(t.relayUrls, [n.req], r);
	}
	#d(e) {
		return e && e.id && Array.isArray(e.tags);
	}
	#f(e, t) {
		return e && this.#i.delete(e), null;
	}
	async connectToRelays(e) {
		this.#t ||= ([this.#a, this.#o].forEach(((t) => t.setRelayUrls(e))), !0);
	}
	subscribeToZaps(e, t, n, r) {
		try {
			this.#p(n), this.#l(e), this.#r.get(e).isZapClosed = !1, this.#u(e, t, n, this.#m(r));
		} catch (e) {
			this.#h("Subscription error", e);
		}
	}
	#p(e) {
		if (!e?.req?.kinds || !Array.isArray(e.req.kinds)) throw Error("Invalid subscription settings");
	}
	async fetchReference(e, t, n) {
		try {
			if (!this.#d(t)) return null;
			let e = t.tags.find(((e) => Array.isArray(e) && e[0] === n));
			if (!e) return null;
			let r = n === "e" ? e[1] : `${e[1]}`, i = X.getReference(r);
			if (i) return i;
			let a = this.#i.get(r);
			if (a) return a;
			let o = n === "e" ? this.#a : this.#o;
			try {
				let e = await o.getOrCreateFetchPromise(r);
				return e && X.setReference(r, e), this.#i.delete(r), e;
			} finally {
				this.#i.delete(r);
			}
		} catch (e) {
			return this.#f(t?.id, e);
		}
	}
	#m(e) {
		let t = Math.floor(Date.now() / 1e3);
		return {
			...e,
			onevent: (n) => {
				n.isRealTimeEvent = n.created_at >= t, e.onevent(n);
			},
			oneose: e.oneose
		};
	}
	#h(e, t) {
		throw t;
	}
	get zapPool() {
		return this.#e;
	}
}(), { zapPool: b2 } = y2, x2 = new class {
	constructor() {
		this.viewConfigs = /* @__PURE__ */ new Map(), this.configStore = /* @__PURE__ */ new Map(), this.observers = /* @__PURE__ */ new Map(), this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new Map();
	}
	#e;
	#t;
	setZapListUI(e) {
		this.zapListUI = e;
	}
	setViewConfig(e, t) {
		this.viewConfigs.set(e, t), p2.viewConfigs.set(e, t), X.initializeZapView(e);
	}
	getViewConfig(e) {
		return this.viewConfigs.get(e);
	}
	async updateEventReference(e, t) {
		try {
			let n = this.getViewConfig(t);
			if (!n?.relayUrls?.length || fy(n?.identifier || "")) return !1;
			let r = await this._fetchEventReference(e, n);
			return !!r && (e.reference = r, !0);
		} catch {
			return !1;
		}
	}
	async _fetchEventReference(e, t) {
		let n = async () => {
			if (!e?.tags || !Array.isArray(e.tags)) return null;
			try {
				if (e.tags.find(((e) => Array.isArray(e) && e[0] === "a"))?.[1]) return await y2.fetchReference(t.relayUrls, e, "a");
				let n = e.tags.find(((e) => Array.isArray(e) && e[0] === "e"));
				return n?.[1] && /^[0-9a-f]{64}$/.test(n[1].toLowerCase()) ? await y2.fetchReference(t.relayUrls, e, "e") : null;
			} catch {
				return null;
			}
		};
		try {
			return await X.getOrFetchReference(e.id, n);
		} catch {
			return null;
		}
	}
	async updateEventReferenceBatch(e, t) {
		let n = this.getViewConfig(t);
		if (!n?.relayUrls?.length || fy(n?.identifier || "")) return;
		let r = e.map(((e) => this.updateEventReference(e, t)));
		await Promise.allSettled(r);
	}
	updateUIReferences(e) {
		this.zapListUI && e.forEach(((e) => {
			e.reference && this.zapListUI.updateZapReference(e);
		}));
	}
	async initializeSubscriptions(e, t) {
		try {
			if (!this._isValidFilter(e)) throw Error("Invalid filter settings");
			let n = ay(e.identifier);
			if (!n) throw Error(Y.ZAP_CONFIG.ERRORS.DECODE_FAILED);
			this._initializeLoadState(t), this._showInitialLoadingSpinner(t);
			let { batchEvents: r, lastEventTime: i } = await this._collectInitialEvents(t, e, n);
			r?.length > 0 && this._processBatchEvents(r, t).catch(console.error), await this.finalizeInitialization(t, i);
		} catch (e) {
			throw e;
		}
	}
	_showInitialLoadingSpinner(e) {
		let t = this._getListElement(e);
		if (t) {
			let e = this._createLoadTrigger();
			t.appendChild(e);
		}
	}
	async finalizeInitialization(e, t) {
		let n = X.getZapEvents(e), r = this._getListElement(e), i = X.updateLoadState(e, {
			isInitialFetchComplete: !0,
			lastEventTime: t
		});
		await Promise.all([
			i,
			n.length === 0 ? this.zapListUI?.showNoZapsMessage() : null,
			n.length >= Y.REQ_CONFIG.INITIAL_LOAD_COUNT ? this.setupInfiniteScroll(e) : null
		]), r?.querySelector(".load-more-trigger")?.remove();
	}
	_initializeLoadState(e) {
		X.updateLoadState(e, {
			isInitialFetchComplete: !1,
			lastEventTime: null,
			isLoading: !1
		});
	}
	_isValidFilter(e) {
		return e && e.relayUrls && Array.isArray(e.relayUrls) && e.relayUrls.length > 0 && e.identifier;
	}
	setupInfiniteScroll(e) {
		try {
			this._cleanupInfiniteScroll(e);
			let t = this._getListElement(e);
			if (!t) return;
			let n = this._createLoadTrigger();
			t.appendChild(n), this._observeLoadTrigger(n, e, t);
		} catch {}
	}
	_createLoadTrigger() {
		let e = document.createElement("div");
		e.className = "load-more-trigger";
		let t = document.createElement("div");
		return t.className = "loading-spinner", e.appendChild(t), e;
	}
	_observeLoadTrigger(e, t, n) {
		let r = new IntersectionObserver(((e) => this._handleIntersection(e[0], t)), {
			root: n,
			rootMargin: Y.INFINITE_SCROLL.ROOT_MARGIN,
			threshold: Y.INFINITE_SCROLL.THRESHOLD
		});
		r.observe(e), this.observers.set(t, r);
	}
	async _handleIntersection(e, t) {
		e.isIntersecting && (X.getLoadState(t).isLoading ? setTimeout((() => {
			e.isIntersecting && this._handleIntersection(e, t);
		}), Y.INFINITE_SCROLL.RETRY_DELAY) : this.loadMoreZaps(t).then(((e) => {
			e === 0 && this._cleanupInfiniteScroll(t);
		})).catch(((e) => {
			this._cleanupInfiniteScroll(t);
		})));
	}
	_cleanupInfiniteScroll(e) {
		let t = this.observers.get(e);
		t && (t.disconnect(), this._getListElement(e)?.querySelector(".load-more-trigger")?.remove(), this.observers.delete(e));
	}
	_getListElement(e) {
		return document.querySelector(`nzv-dialog[data-view-id="${e}"]`)?.shadowRoot?.querySelector(".dialog-zap-list");
	}
	async loadMoreZaps(e) {
		let t = X.getLoadState(e), n = this.getViewConfig(e);
		if (!this._canLoadMore(t, n)) return 0;
		t.isLoading = !0;
		try {
			let r = await this._executeLoadMore(e, t, n);
			if (r > 0) {
				let t = X.getZapEvents(e).slice(-r);
				await this.updateEventReferenceBatch(t, e), this.updateUIReferences(t);
			}
			return r;
		} finally {
			t.isLoading = !1;
		}
	}
	async _executeLoadMore(e, t, n) {
		let r = ay(n.identifier, t.lastEventTime);
		if (!r) return 0;
		let i = [], a = setTimeout((() => {
			i.length === 0 && this._cleanupInfiniteScroll(e);
		}), Y.LOAD_TIMEOUT);
		try {
			return await this._collectEvents(e, n, r, i, Y.REQ_CONFIG.ADDITIONAL_LOAD_COUNT, t), i.length > 0 && await this._processBatchEvents(i, e), i.length;
		} catch {
			return 0;
		} finally {
			clearTimeout(a);
		}
	}
	async _collectEvents(e, t, n, r, i, a) {
		return new Promise(((o, s) => {
			let c = setTimeout((() => s(/* @__PURE__ */ Error("Load timeout"))), Y.LOAD_TIMEOUT);
			y2.subscribeToZaps(e, t, n, {
				onevent: (e) => {
					e.created_at < a.lastEventTime && (r.push(e), a.lastEventTime = Math.min(a.lastEventTime, e.created_at), r.length >= i && (clearTimeout(c), o()));
				},
				oneose: () => {
					clearTimeout(c), o();
				}
			});
		}));
	}
	async _collectInitialEvents(e, t, n) {
		let r = [], i = null;
		return new Promise(((a) => {
			let o = this._setupBufferInterval(r, e), s = y2.subscribeToZaps(e, t, n, {
				onevent: (t) => {
					let n = this._handleInitialEvent(t, r, i, e);
					n !== null && (i = n);
				},
				oneose: () => {
					clearInterval(o), a({
						batchEvents: [...r],
						lastEventTime: i
					});
				}
			});
			this.#e.set(e, { zap: s });
		}));
	}
	_handleInitialEvent(e, t, n, r) {
		let i = Math.min(n || e.created_at, e.created_at);
		if (X.addZapEvent(r, e)) {
			if (t.push(e), this.updateEventReference(e, r).then(((t) => {
				t && this.zapListUI && e.reference && this.zapListUI.updateZapReference(e);
			})), e.isRealTimeEvent) {
				let t = this.getViewConfig(r);
				v2.handleZapEvent(e, r, t?.identifier), this.zapListUI && this.zapListUI.prependZap(e).catch(console.error);
			}
			t.length >= Y.BATCH_SIZE && this.zapListUI && this.zapListUI.batchUpdate(X.getZapEvents(r)).catch(console.error);
		}
		return i;
	}
	async _processBatchEvents(e, t) {
		if (e?.length) {
			e.sort(((e, t) => t.created_at - e.created_at)), e.forEach(((e) => X.addZapEvent(t, e)));
			try {
				await Promise.all([d2.processBatchProfiles(e)]);
			} catch {}
			await this._updateUI(e, t);
		}
	}
	async _updateUI(e, t) {
		this.zapListUI && await this.zapListUI.batchUpdate(e, { isFullUpdate: !0 });
	}
	_setupBufferInterval(e, t) {
		let n = 0, r = Y.BUFFER_MIN_INTERVAL;
		return setInterval((() => {
			let i = Date.now();
			e.length > 0 && i - n >= r && this.zapListUI && (this.zapListUI.batchUpdate(X.getZapEvents(t), { isBufferUpdate: !0 }).catch(console.error), n = i);
		}), Y.BUFFER_INTERVAL);
	}
	_canLoadMore(e, t) {
		return t && !e.isLoading && e.lastEventTime;
	}
	unsubscribe(e) {
		try {
			let t = this.#e.get(e);
			t?.zap && (t.zap(), t.zap = null), this.#t.set(e, { isZapClosed: !0 }), this._cleanupInfiniteScroll(e);
		} catch {}
	}
}(), S2 = class extends HTMLElement {
	#e;
	#t;
	constructor() {
		super(), this.attachShadow({ mode: "open" }), this.#e = {
			isInitialized: !1,
			theme: Y.DEFAULT_OPTIONS.theme
		}, this.popStateHandler = (e) => {
			e.preventDefault(), this.#s(".dialog")?.open && this.closeDialog();
		};
	}
	async connectedCallback() {
		if (this.viewId = this.getAttribute("data-view-id"), this.viewId) {
			this.#t = this.#n();
			try {
				await this.#t, this.#e.isInitialized = !0;
				let e = x2.getViewConfig(this.viewId);
				if (!e) throw Error("Config is required for initialization");
				if (await this.#r(e), this.getAttribute("data-nzv-id")) {
					let e = await v2.getCurrentStats(this.viewId);
					e && this.statsUI.displayStats(e);
				}
				this.#e.isInitialized = !0, this.dispatchEvent(new CustomEvent("dialog-initialized", { detail: { viewId: this.viewId } }));
			} catch {}
		}
	}
	async #n() {
		return new Promise(((e) => {
			let t = document.createElement("template");
			t.innerHTML = p2.getDialogTemplate(), this.shadowRoot.appendChild(t.content.cloneNode(!0)), this.#i(), queueMicrotask((() => e()));
		}));
	}
	async #r(e) {
		let t = document.createElement("style");
		t.textContent = _2(), this.shadowRoot.appendChild(t), this.statsUI = new gy(this.shadowRoot), this.profileUI = new f2(), this.zapListUI = new h2(this.shadowRoot, this.profileUI, this.viewId, e), x2.setZapListUI(this.zapListUI);
		let n = X.getZapEvents(this.viewId);
		n?.length ? await this.zapListUI.renderZapListFromCache(n) : this.zapListUI.showNoZapsMessage();
		let r = this.getAttribute("data-nzv-id");
		if (r) {
			let e = await X.getCachedStats(this.viewId, r);
			if (e?.stats) this.statsUI.displayStats(e.stats);
			else {
				let e = await v2.getCurrentStats(this.viewId);
				e && this.statsUI.displayStats(e);
			}
		}
	}
	static get observedAttributes() {
		return ["data-theme"];
	}
	#i() {
		let e = this.#s(".dialog");
		this.#s(".close-dialog-button").addEventListener("click", (() => this.closeDialog())), e.addEventListener("click", ((t) => {
			t.target === e && this.closeDialog();
		})), e.addEventListener("cancel", ((e) => {
			e.preventDefault(), this.closeDialog();
		})), document.addEventListener("keydown", ((t) => {
			if (e?.open) {
				if (t.key === "Escape") this.closeDialog();
				else if (t.key === " ") {
					t.preventDefault();
					let e = this.#s(".dialog-zap-list");
					e && (e.scrollTop += .8 * e.clientHeight);
				}
			}
		}));
	}
	attributeChangedCallback(e, t, n) {
		t !== n && e === "data-theme" && this.#a(n);
	}
	#a(e) {
		X.updateThemeState(this.viewId, { theme: e }).isInitialized && this.#o();
	}
	#o() {
		let e = X.getThemeState(this.viewId).theme === "dark" ? "dark-theme" : "light-theme";
		this.shadowRoot.host.classList.add(e);
	}
	async showDialog() {
		await this.#t;
		let e = this.#s(".dialog");
		e && !e.open && this.#e.isInitialized && (window.addEventListener("popstate", this.popStateHandler), e.showModal(), queueMicrotask((() => {
			document.activeElement && document.activeElement.blur();
		})), this.#c());
	}
	closeDialog() {
		let e = this.#s(".dialog");
		e?.open && (this.zapListUI?.destroy(), x2.unsubscribe(this.viewId), e.close(), this.remove(), window.removeEventListener("popstate", this.popStateHandler));
	}
	displayZapStats(e) {
		this.statsUI.displayStats(e);
	}
	#s(e) {
		return this.shadowRoot.querySelector(e);
	}
	#c() {
		let e = this.getAttribute("data-view-id"), t = document.querySelector(`button[data-zap-view-id="${e}"]`);
		if (!t) return;
		let n = this.#s(".dialog-title"), r = this.#s(".dialog-title a");
		if (!r || !n) return;
		let i = t.getAttribute("data-title"), a = t.getAttribute("data-nzv-id");
		r.href = a ? `https://njump.me/${a}` : "#", i?.trim() ? (r.textContent = i, n.classList.add("custom-title")) : (r.textContent = Y.DIALOG_CONFIG.DEFAULT_TITLE + ly(a), n.classList.remove("custom-title"));
	}
	getOperations() {
		if (!this.#e.isInitialized) return null;
		let e = {
			closeDialog: () => this.closeDialog(),
			showDialog: () => this.showDialog()
		};
		return this.#e.isInitialized && Object.assign(e, {
			prependZap: (e) => this.zapListUI?.prependZap(e),
			displayZapStats: (e) => this.statsUI?.displayStats(e),
			showNoZapsMessage: () => this.zapListUI?.showNoZapsMessage()
		}), e;
	}
	async waitForInitialization() {
		return this.#t;
	}
};
customElements.define("nzv-dialog", S2);
var C2 = {
	create: async (e, t) => {
		if (!e || !t) return Promise.reject(/* @__PURE__ */ Error("Invalid viewId or config"));
		x2.setViewConfig(e, t);
		let n = document.querySelector(`nzv-dialog[data-view-id="${e}"]`);
		if (n) return n;
		let r = document.createElement("nzv-dialog");
		r.setAttribute("data-view-id", e), r.setAttribute("data-config", JSON.stringify(t));
		let i = document.querySelector(`button[data-zap-view-id="${e}"]`);
		return i?.getAttribute("data-nzv-id") && r.setAttribute("data-nzv-id", i.getAttribute("data-nzv-id")), document.body.appendChild(r), await r.waitForInitialization(), r;
	},
	get: (e) => document.querySelector(`nzv-dialog[data-view-id="${e}"]`),
	execute: (e, t, ...n) => {
		let r = C2.get(e)?.getOperations();
		return r ? r[t]?.(...n) ?? null : null;
	}
}, w2 = (e, t) => C2.execute(t, "displayZapStats", e);
async function T2(e, t) {
	try {
		let n = _v.fromButton(e);
		if (!n) throw Error("Failed to create config from button");
		if (x2.setViewConfig(t, n), !await async function(e) {
			try {
				let t = x2.getViewConfig(e);
				if (!t) throw Error(`View configuration not found for viewId: ${e}`);
				return x2.setViewConfig(e, t), await C2.create(e, t);
			} catch {
				return null;
			}
		}(t)) throw Error(Y.ZAP_CONFIG.ERRORS.DIALOG_NOT_FOUND);
		await async function(e) {
			try {
				let t = C2.get(e);
				if (!t) throw Error("Dialog not found");
				await t.waitForInitialization();
				let n = t.getOperations();
				if (!n?.showDialog) throw Error("Basic dialog operations not available");
				n.showDialog();
			} catch {}
		}(t), setTimeout((async () => {
			if (await async function(e, t) {
				let n = X.getZapEvents(e);
				if (n.length > 0) {
					let e = [...new Set(n.map(((e) => e.pubkey)))];
					d2.fetchProfiles(e);
				}
				let { hasEnoughCachedEvents: r } = await X.processCachedData(e, t);
				return r && x2.setupInfiniteScroll(e), r;
			}(t, n), !e.hasAttribute("data-initialized")) {
				let r = e.getAttribute("data-nzv-id");
				await Promise.all([
					y2.connectToRelays(n.relayUrls),
					x2.initializeSubscriptions(n, t),
					r ? v2.initializeStats(r, t, !0) : Promise.resolve()
				]), e.setAttribute("data-initialized", "true");
			}
		}), 0);
	} catch {}
}
function E2() {
	Object.entries(Y.LIBRARIES).forEach((([e, t]) => {
		window[e] = t;
	})), document.querySelectorAll("button[data-nzv-id]").forEach(((e, t) => {
		if (e.hasAttribute("data-zap-view-id")) return;
		let n = `nostr-zap-view-${t}`;
		e.setAttribute("data-zap-view-id", n), e.hasAttribute("data-zap-color-mode") || e.setAttribute("data-zap-color-mode", Y.ZAP_CONFIG.DEFAULT_COLOR_MODE), e.addEventListener("click", (() => T2(e, n)));
	}));
}
function e4(e = {}) {
	Object.assign(Y, e), typeof window < "u" && E2();
}
function t4(e = {}) {
	return e4(e);
}
typeof window < "u" && document.addEventListener("DOMContentLoaded", E2), ei.vQ, ei.ZM, ei.yk, ei.h0, ei.n_;
var n4 = ei.Xz;
ei.Uv, ei.fU, ei.Dw;
var r4 = globalThis, i4 = {}, a4 = {}, o4 = r4.parcelRequire1faa;
o4 ?? (o4 = function(e) {
	if (e in i4) return i4[e].exports;
	if (e in a4) {
		var t = a4[e];
		delete a4[e];
		var n = {
			id: e,
			exports: {}
		};
		return i4[e] = n, t.call(n.exports, n, n.exports), n.exports;
	}
	var r = /* @__PURE__ */ Error("Cannot find module '" + e + "'");
	throw r.code = "MODULE_NOT_FOUND", r;
}, o4.register = function(e, t) {
	a4[e] = t;
}, r4.parcelRequire1faa = o4), (0, o4.register)("58QMB", function(e, t) {
	(function() {
		function t(e, t) {
			var n, r = Object.keys(t);
			for (n = 0; n < r.length; n++) e = e.replace(RegExp("\\{" + r[n] + "\\}", "gi"), t[r[n]]);
			return e;
		}
		function n(e) {
			var t, n, r;
			if (!e) throw Error("cannot create a random attribute name for an undefined object");
			t = "ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz", n = "";
			do
				for (n = "", r = 0; r < 12; r++) n += t[Math.floor(Math.random() * t.length)];
			while (e[n]);
			return n;
		}
		var r, i, a, o, s = function(e, t) {
			var n, r, i, a = {};
			for (e = e.split(","), t ||= 10, n = 0; n < e.length; n += 2) r = "&" + e[n + 1] + ";", i = parseInt(e[n], t), a[r] = "&#" + i + ";";
			return a["\\xa0"] = "&#160;", a;
		}("50,nbsp,51,iexcl,52,cent,53,pound,54,curren,55,yen,56,brvbar,57,sect,58,uml,59,copy,5a,ordf,5b,laquo,5c,not,5d,shy,5e,reg,5f,macr,5g,deg,5h,plusmn,5i,sup2,5j,sup3,5k,acute,5l,micro,5m,para,5n,middot,5o,cedil,5p,sup1,5q,ordm,5r,raquo,5s,frac14,5t,frac12,5u,frac34,5v,iquest,60,Agrave,61,Aacute,62,Acirc,63,Atilde,64,Auml,65,Aring,66,AElig,67,Ccedil,68,Egrave,69,Eacute,6a,Ecirc,6b,Euml,6c,Igrave,6d,Iacute,6e,Icirc,6f,Iuml,6g,ETH,6h,Ntilde,6i,Ograve,6j,Oacute,6k,Ocirc,6l,Otilde,6m,Ouml,6n,times,6o,Oslash,6p,Ugrave,6q,Uacute,6r,Ucirc,6s,Uuml,6t,Yacute,6u,THORN,6v,szlig,70,agrave,71,aacute,72,acirc,73,atilde,74,auml,75,aring,76,aelig,77,ccedil,78,egrave,79,eacute,7a,ecirc,7b,euml,7c,igrave,7d,iacute,7e,icirc,7f,iuml,7g,eth,7h,ntilde,7i,ograve,7j,oacute,7k,ocirc,7l,otilde,7m,ouml,7n,divide,7o,oslash,7p,ugrave,7q,uacute,7r,ucirc,7s,uuml,7t,yacute,7u,thorn,7v,yuml,ci,fnof,sh,Alpha,si,Beta,sj,Gamma,sk,Delta,sl,Epsilon,sm,Zeta,sn,Eta,so,Theta,sp,Iota,sq,Kappa,sr,Lambda,ss,Mu,st,Nu,su,Xi,sv,Omicron,t0,Pi,t1,Rho,t3,Sigma,t4,Tau,t5,Upsilon,t6,Phi,t7,Chi,t8,Psi,t9,Omega,th,alpha,ti,beta,tj,gamma,tk,delta,tl,epsilon,tm,zeta,tn,eta,to,theta,tp,iota,tq,kappa,tr,lambda,ts,mu,tt,nu,tu,xi,tv,omicron,u0,pi,u1,rho,u2,sigmaf,u3,sigma,u4,tau,u5,upsilon,u6,phi,u7,chi,u8,psi,u9,omega,uh,thetasym,ui,upsih,um,piv,812,bull,816,hellip,81i,prime,81j,Prime,81u,oline,824,frasl,88o,weierp,88h,image,88s,real,892,trade,89l,alefsym,8cg,larr,8ch,uarr,8ci,rarr,8cj,darr,8ck,harr,8dl,crarr,8eg,lArr,8eh,uArr,8ei,rArr,8ej,dArr,8ek,hArr,8g0,forall,8g2,part,8g3,exist,8g5,empty,8g7,nabla,8g8,isin,8g9,notin,8gb,ni,8gf,prod,8gh,sum,8gi,minus,8gn,lowast,8gq,radic,8gt,prop,8gu,infin,8h0,ang,8h7,and,8h8,or,8h9,cap,8ha,cup,8hb,int,8hk,there4,8hs,sim,8i5,cong,8i8,asymp,8j0,ne,8j1,equiv,8j4,le,8j5,ge,8k2,sub,8k3,sup,8k4,nsub,8k6,sube,8k7,supe,8kl,oplus,8kn,otimes,8l5,perp,8m5,sdot,8o8,lceil,8o9,rceil,8oa,lfloor,8ob,rfloor,8p9,lang,8pa,rang,9ea,loz,9j0,spades,9j3,clubs,9j5,hearts,9j6,diams,ai,OElig,aj,oelig,b0,Scaron,b1,scaron,bo,Yuml,m6,circ,ms,tilde,802,ensp,803,emsp,809,thinsp,80c,zwnj,80d,zwj,80e,lrm,80f,rlm,80j,ndash,80k,mdash,80o,lsquo,80p,rsquo,80q,sbquo,80s,ldquo,80t,rdquo,80u,bdquo,810,dagger,811,Dagger,81g,permil,81p,lsaquo,81q,rsaquo,85c,euro", 32);
		r = {
			strokeStyle: {
				svgAttr: "stroke",
				canvas: "#000000",
				svg: "none",
				apply: "stroke"
			},
			fillStyle: {
				svgAttr: "fill",
				canvas: "#000000",
				svg: null,
				apply: "fill"
			},
			lineCap: {
				svgAttr: "stroke-linecap",
				canvas: "butt",
				svg: "butt",
				apply: "stroke"
			},
			lineJoin: {
				svgAttr: "stroke-linejoin",
				canvas: "miter",
				svg: "miter",
				apply: "stroke"
			},
			miterLimit: {
				svgAttr: "stroke-miterlimit",
				canvas: 10,
				svg: 4,
				apply: "stroke"
			},
			lineWidth: {
				svgAttr: "stroke-width",
				canvas: 1,
				svg: 1,
				apply: "stroke"
			},
			globalAlpha: {
				svgAttr: "opacity",
				canvas: 1,
				svg: 1,
				apply: "fill stroke"
			},
			font: { canvas: "10px sans-serif" },
			shadowColor: { canvas: "#000000" },
			shadowOffsetX: { canvas: 0 },
			shadowOffsetY: { canvas: 0 },
			shadowBlur: { canvas: 0 },
			textAlign: { canvas: "start" },
			textBaseline: { canvas: "alphabetic" },
			lineDash: {
				svgAttr: "stroke-dasharray",
				canvas: [],
				svg: null,
				apply: "stroke"
			}
		}, a = function(e, t) {
			this.__root = e, this.__ctx = t;
		}, a.prototype.addColorStop = function(e, n) {
			var r, i, a = this.__ctx.__createElement("stop");
			a.setAttribute("offset", e), n.indexOf("rgba") === -1 ? a.setAttribute("stop-color", n) : (r = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d?\.?\d*)\s*\)/gi, i = r.exec(n), a.setAttribute("stop-color", t("rgb({r},{g},{b})", {
				r: i[1],
				g: i[2],
				b: i[3]
			})), a.setAttribute("stop-opacity", i[4])), this.__root.appendChild(a);
		}, o = function(e, t) {
			this.__root = e, this.__ctx = t;
		}, i = function(e) {
			var t, n = {
				width: 500,
				height: 500,
				veiwBoxWidth: 500,
				veiwBoxHeight: 500,
				enableMirroring: !1
			};
			if (arguments.length > 1 ? (t = n, t.width = arguments[0], t.height = arguments[1], t.veiwBoxWidth = arguments[2], t.veiwBoxHeight = arguments[3]) : t = e || n, !(this instanceof i)) return new i(t);
			this.width = t.width || n.width, this.height = t.height || n.height, this.veiwBoxWidth = t.veiwBoxWidth || this.width, this.veiwBoxHeight = t.veiwBoxHeight || this.height, this.enableMirroring = t.enableMirroring === void 0 ? n.enableMirroring : t.enableMirroring, this.canvas = this, this.__document = t.document || document, t.ctx ? this.__ctx = t.ctx : (this.__canvas = this.__document.createElement("canvas"), this.__ctx = this.__canvas.getContext("2d")), this.__setDefaultStyles(), this.__stack = [this.__getStyleState()], this.__groupStack = [], this.__root = this.__document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.__root.setAttribute("version", 1.1), this.__root.setAttribute("xmlns", "http://www.w3.org/2000/svg"), this.__root.setAttributeNS("http://www.w3.org/2000/xmlns/", "xmlns:xlink", "http://www.w3.org/1999/xlink"), this.__root.setAttribute("width", this.width), this.__root.setAttribute("height", this.height), this.__root.setAttribute("viewBox", "0 0 " + this.veiwBoxWidth + " " + this.veiwBoxHeight), this.__ids = {}, this.__defs = this.__document.createElementNS("http://www.w3.org/2000/svg", "defs"), this.__root.appendChild(this.__defs), this.__currentElement = this.__document.createElementNS("http://www.w3.org/2000/svg", "g"), this.__root.appendChild(this.__currentElement);
		}, i.prototype.__createElement = function(e, t, n) {
			t === void 0 && (t = {});
			var r, i, a = this.__document.createElementNS("http://www.w3.org/2000/svg", e), o = Object.keys(t);
			for (n && (a.setAttribute("fill", "none"), a.setAttribute("stroke", "none")), r = 0; r < o.length; r++) i = o[r], a.setAttribute(i, t[i]);
			return a;
		}, i.prototype.__setDefaultStyles = function() {
			var e, t, n = Object.keys(r);
			for (e = 0; e < n.length; e++) t = n[e], this[t] = r[t].canvas;
		}, i.prototype.__applyStyleState = function(e) {
			var t, n, r = Object.keys(e);
			for (t = 0; t < r.length; t++) n = r[t], this[n] = e[n];
		}, i.prototype.__getStyleState = function() {
			var e, t, n = {}, i = Object.keys(r);
			for (e = 0; e < i.length; e++) t = i[e], n[t] = this[t];
			return n;
		}, i.prototype.__applyStyleToCurrentElement = function(e) {
			var n = this.__currentElement, i = this.__currentElementsToStyle;
			i && (n.setAttribute(e, ""), n = i.element, i.children.forEach(function(t) {
				t.setAttribute(e, "");
			}));
			var s, c, l, u, d, f, p = Object.keys(r);
			for (s = 0; s < p.length; s++) if (c = r[p[s]], l = this[p[s]], c.apply) {
				if (l instanceof o) {
					if (l.__ctx) for (; l.__ctx.__defs.childNodes.length;) u = l.__ctx.__defs.childNodes[0].getAttribute("id"), this.__ids[u] = u, this.__defs.appendChild(l.__ctx.__defs.childNodes[0]);
					n.setAttribute(c.apply, t("url(#{id})", { id: l.__root.getAttribute("id") }));
				} else if (l instanceof a) n.setAttribute(c.apply, t("url(#{id})", { id: l.__root.getAttribute("id") }));
				else if (c.apply.indexOf(e) !== -1 && c.svg !== l) {
					if (c.svgAttr !== "stroke" && c.svgAttr !== "fill" || l.indexOf("rgba") === -1) {
						var m = c.svgAttr;
						if (p[s] === "globalAlpha" && (m = e + "-" + c.svgAttr, n.getAttribute(m))) continue;
						n.setAttribute(m, l);
					} else {
						d = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d?\.?\d*)\s*\)/gi, f = d.exec(l), n.setAttribute(c.svgAttr, t("rgb({r},{g},{b})", {
							r: f[1],
							g: f[2],
							b: f[3]
						}));
						var h = f[4], g = this.globalAlpha;
						g != null && (h *= g), n.setAttribute(c.svgAttr + "-opacity", h);
					}
				}
			}
		}, i.prototype.__closestGroupOrSvg = function(e) {
			return (e ||= this.__currentElement).nodeName === "g" || e.nodeName === "svg" ? e : this.__closestGroupOrSvg(e.parentNode);
		}, i.prototype.getSerializedSvg = function(e) {
			var t, n, r, i, a, o = new XMLSerializer().serializeToString(this.__root);
			if (/xmlns="http:\/\/www\.w3\.org\/2000\/svg".+xmlns="http:\/\/www\.w3\.org\/2000\/svg/gi.test(o) && (o = o.replace("xmlns=\"http://www.w3.org/2000/svg", "xmlns:xlink=\"http://www.w3.org/1999/xlink")), e) for (t = Object.keys(s), n = 0; n < t.length; n++) r = t[n], i = s[r], (a = new RegExp(r, "gi")).test(o) && (o = o.replace(a, i));
			return o;
		}, i.prototype.getSvg = function() {
			return this.__root;
		}, i.prototype.save = function() {
			var e = this.__createElement("g"), t = this.__closestGroupOrSvg();
			this.__groupStack.push(t), t.appendChild(e), this.__currentElement = e, this.__stack.push(this.__getStyleState());
		}, i.prototype.restore = function() {
			this.__currentElement = this.__groupStack.pop(), this.__currentElementsToStyle = null, this.__currentElement ||= this.__root.childNodes[1];
			var e = this.__stack.pop();
			this.__applyStyleState(e);
		}, i.prototype.__addTransform = function(e) {
			var t = this.__closestGroupOrSvg();
			if (t.childNodes.length > 0) {
				this.__currentElement.nodeName === "path" && (this.__currentElementsToStyle ||= {
					element: t,
					children: []
				}, this.__currentElementsToStyle.children.push(this.__currentElement), this.__applyCurrentDefaultPath());
				var n = this.__createElement("g");
				t.appendChild(n), this.__currentElement = n;
			}
			var r = this.__currentElement.getAttribute("transform");
			r ? r += " " : r = "", r += e, this.__currentElement.setAttribute("transform", r);
		}, i.prototype.scale = function(e, n) {
			n === void 0 && (n = e), this.__addTransform(t("scale({x},{y})", {
				x: e,
				y: n
			}));
		}, i.prototype.rotate = function(e) {
			var n = 180 * e / Math.PI;
			this.__addTransform(t("rotate({angle},{cx},{cy})", {
				angle: n,
				cx: 0,
				cy: 0
			}));
		}, i.prototype.translate = function(e, n) {
			this.__addTransform(t("translate({x},{y})", {
				x: e,
				y: n
			}));
		}, i.prototype.transform = function(e, n, r, i, a, o) {
			this.__addTransform(t("matrix({a},{b},{c},{d},{e},{f})", {
				a: e,
				b: n,
				c: r,
				d: i,
				e: a,
				f: o
			}));
		}, i.prototype.beginPath = function() {
			var e;
			this.__currentDefaultPath = "", this.__currentPosition = {}, e = this.__createElement("path", {}, !0), this.__closestGroupOrSvg().appendChild(e), this.__currentElement = e;
		}, i.prototype.__applyCurrentDefaultPath = function() {
			var e = this.__currentElement;
			e.nodeName === "path" ? e.setAttribute("d", this.__currentDefaultPath) : console.error("Attempted to apply path command to node", e.nodeName);
		}, i.prototype.__addPathCommand = function(e) {
			this.__currentDefaultPath += " ", this.__currentDefaultPath += e;
		}, i.prototype.moveTo = function(e, n) {
			this.__currentElement.nodeName !== "path" && this.beginPath(), this.__currentPosition = {
				x: e,
				y: n
			}, this.__addPathCommand(t("M {x} {y}", {
				x: e,
				y: n
			}));
		}, i.prototype.closePath = function() {
			this.__currentDefaultPath && this.__addPathCommand("Z");
		}, i.prototype.lineTo = function(e, n) {
			this.__currentPosition = {
				x: e,
				y: n
			}, this.__currentDefaultPath.indexOf("M") > -1 ? this.__addPathCommand(t("L {x} {y}", {
				x: e,
				y: n
			})) : this.__addPathCommand(t("M {x} {y}", {
				x: e,
				y: n
			}));
		}, i.prototype.bezierCurveTo = function(e, n, r, i, a, o) {
			this.__currentPosition = {
				x: a,
				y: o
			}, this.__addPathCommand(t("C {cp1x} {cp1y} {cp2x} {cp2y} {x} {y}", {
				cp1x: e,
				cp1y: n,
				cp2x: r,
				cp2y: i,
				x: a,
				y: o
			}));
		}, i.prototype.quadraticCurveTo = function(e, n, r, i) {
			this.__currentPosition = {
				x: r,
				y: i
			}, this.__addPathCommand(t("Q {cpx} {cpy} {x} {y}", {
				cpx: e,
				cpy: n,
				x: r,
				y: i
			}));
		};
		var c = function(e) {
			var t = Math.sqrt(e[0] * e[0] + e[1] * e[1]);
			return [e[0] / t, e[1] / t];
		};
		i.prototype.arcTo = function(e, t, n, r, i) {
			var a = this.__currentPosition && this.__currentPosition.x, o = this.__currentPosition && this.__currentPosition.y;
			if (a !== void 0 && o !== void 0) {
				if (i < 0) throw Error("IndexSizeError: The radius provided (" + i + ") is negative.");
				if (a === e && o === t || e === n && t === r || i === 0) return void this.lineTo(e, t);
				var s = c([a - e, o - t]), l = c([n - e, r - t]);
				if (s[0] * l[1] == s[1] * l[0]) return void this.lineTo(e, t);
				var u = s[0] * l[0] + s[1] * l[1], d = Math.acos(Math.abs(u)), f = c([s[0] + l[0], s[1] + l[1]]), p = i / Math.sin(d / 2), m = e + p * f[0], h = t + p * f[1], g = [-s[1], s[0]], _ = [l[1], -l[0]], v = function(e) {
					var t = e[0];
					return e[1] >= 0 ? Math.acos(t) : -Math.acos(t);
				}, y = v(g), b = v(_);
				this.lineTo(m + g[0] * i, h + g[1] * i), this.arc(m, h, i, y, b);
			}
		}, i.prototype.stroke = function() {
			this.__currentElement.nodeName === "path" && this.__currentElement.setAttribute("paint-order", "fill stroke markers"), this.__applyCurrentDefaultPath(), this.__applyStyleToCurrentElement("stroke");
		}, i.prototype.fill = function() {
			this.__currentElement.nodeName === "path" && this.__currentElement.setAttribute("paint-order", "stroke fill markers"), this.__applyCurrentDefaultPath(), this.__applyStyleToCurrentElement("fill");
		}, i.prototype.rect = function(e, t, n, r) {
			this.__currentElement.nodeName !== "path" && this.beginPath(), this.moveTo(e, t), this.lineTo(e + n, t), this.lineTo(e + n, t + r), this.lineTo(e, t + r), this.lineTo(e, t), this.closePath();
		}, i.prototype.fillRect = function(e, t, n, r) {
			var i = this.__createElement("rect", {
				x: e,
				y: t,
				width: n,
				height: r,
				"shape-rendering": "crispEdges"
			}, !0);
			this.__closestGroupOrSvg().appendChild(i), this.__currentElement = i, this.__applyStyleToCurrentElement("fill");
		}, i.prototype.strokeRect = function(e, t, n, r) {
			var i = this.__createElement("rect", {
				x: e,
				y: t,
				width: n,
				height: r
			}, !0);
			this.__closestGroupOrSvg().appendChild(i), this.__currentElement = i, this.__applyStyleToCurrentElement("stroke");
		}, i.prototype.__clearCanvas = function() {
			for (var e = this.__closestGroupOrSvg().getAttribute("transform"), t = this.__root.childNodes[1], n = t.childNodes, r = n.length - 1; r >= 0; r--) n[r] && t.removeChild(n[r]);
			this.__currentElement = t, this.__groupStack = [], e && this.__addTransform(e);
		}, i.prototype.clearRect = function(e, t, n, r) {
			if (e === 0 && t === 0 && n === this.width && r === this.height) return void this.__clearCanvas();
			var i, a = this.__closestGroupOrSvg();
			i = this.__createElement("rect", {
				x: e,
				y: t,
				width: n,
				height: r,
				fill: "#FFFFFF"
			}, !0), a.appendChild(i);
		}, i.prototype.createLinearGradient = function(e, t, r, i) {
			var o = this.__createElement("linearGradient", {
				id: n(this.__ids),
				x1: e + "px",
				x2: r + "px",
				y1: t + "px",
				y2: i + "px",
				gradientUnits: "userSpaceOnUse"
			}, !1);
			return this.__defs.appendChild(o), new a(o, this);
		}, i.prototype.createRadialGradient = function(e, t, r, i, o, s) {
			var c = this.__createElement("radialGradient", {
				id: n(this.__ids),
				cx: i + "px",
				cy: o + "px",
				r: s + "px",
				fx: e + "px",
				fy: t + "px",
				gradientUnits: "userSpaceOnUse"
			}, !1);
			return this.__defs.appendChild(c), new a(c, this);
		}, i.prototype.__parseFont = function() {
			var e = /^\s*(?=(?:(?:[-a-z]+\s*){0,2}(italic|oblique))?)(?=(?:(?:[-a-z]+\s*){0,2}(small-caps))?)(?=(?:(?:[-a-z]+\s*){0,2}(bold(?:er)?|lighter|[1-9]00))?)(?:(?:normal|\1|\2|\3)\s*){0,3}((?:xx?-)?(?:small|large)|medium|smaller|larger|[.\d]+(?:\%|in|[cem]m|ex|p[ctx]))(?:\s*\/\s*(normal|[.\d]+(?:\%|in|[cem]m|ex|p[ctx])))?\s*([-,\'\"\sa-z0-9]+?)\s*$/i.exec(this.font), t = {
				style: e[1] || "normal",
				size: e[4] || "10px",
				family: e[6] || "sans-serif",
				weight: e[3] || "normal",
				decoration: e[2] || "normal",
				href: null
			};
			return this.__fontUnderline === "underline" && (t.decoration = "underline"), this.__fontHref && (t.href = this.__fontHref), t;
		}, i.prototype.__wrapTextLink = function(e, t) {
			if (e.href) {
				var n = this.__createElement("a");
				return n.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e.href), n.appendChild(t), n;
			}
			return t;
		}, i.prototype.__applyText = function(e, t, n, r) {
			var i = this.__parseFont(), a = this.__closestGroupOrSvg(), o = this.__createElement("text", {
				"font-family": i.family,
				"font-size": i.size,
				"font-style": i.style,
				"font-weight": i.weight,
				"text-decoration": i.decoration,
				x: t,
				y: n,
				"text-anchor": function(e) {
					var t = {
						left: "start",
						right: "end",
						center: "middle",
						start: "start",
						end: "end"
					};
					return t[e] || t.start;
				}(this.textAlign),
				"dominant-baseline": function(e) {
					var t = {
						alphabetic: "alphabetic",
						hanging: "hanging",
						top: "text-before-edge",
						bottom: "text-after-edge",
						middle: "central"
					};
					return t[e] || t.alphabetic;
				}(this.textBaseline)
			}, !0);
			o.appendChild(this.__document.createTextNode(e)), this.__currentElement = o, this.__applyStyleToCurrentElement(r), a.appendChild(this.__wrapTextLink(i, o));
		}, i.prototype.fillText = function(e, t, n) {
			this.__applyText(e, t, n, "fill");
		}, i.prototype.strokeText = function(e, t, n) {
			this.__applyText(e, t, n, "stroke");
		}, i.prototype.measureText = function(e) {
			return this.__ctx.font = this.font, this.__ctx.measureText(e);
		}, i.prototype.arc = function(e, n, r, i, a, o) {
			if (i !== a) {
				i %= 2 * Math.PI, a %= 2 * Math.PI, i === a && (a = (a + 2 * Math.PI - .001 * (o ? -1 : 1)) % (2 * Math.PI));
				var s = e + r * Math.cos(a), c = n + r * Math.sin(a), l = e + r * Math.cos(i), u = n + r * Math.sin(i), d = +!o, f = 0, p = a - i;
				p < 0 && (p += 2 * Math.PI), f = o ? p > Math.PI ? 0 : 1 : +(p > Math.PI), this.lineTo(l, u), this.__addPathCommand(t("A {rx} {ry} {xAxisRotation} {largeArcFlag} {sweepFlag} {endX} {endY}", {
					rx: r,
					ry: r,
					xAxisRotation: 0,
					largeArcFlag: f,
					sweepFlag: d,
					endX: s,
					endY: c
				})), this.__currentPosition = {
					x: s,
					y: c
				};
			}
		}, i.prototype.clip = function() {
			var e = this.__closestGroupOrSvg(), r = this.__createElement("clipPath"), i = n(this.__ids), a = this.__createElement("g");
			this.__applyCurrentDefaultPath(), e.removeChild(this.__currentElement), r.setAttribute("id", i), r.appendChild(this.__currentElement), this.__defs.appendChild(r), e.setAttribute("clip-path", t("url(#{id})", { id: i })), e.appendChild(a), this.__currentElement = a;
		}, i.prototype.drawImage = function() {
			var e, t, n, r, a, o, s, c, l, u, d, f, p, m = Array.prototype.slice.call(arguments), h = m[0], g = 0, _ = 0;
			if (m.length === 3) e = m[1], t = m[2], a = h.width, o = h.height, n = a, r = o;
			else if (m.length === 5) e = m[1], t = m[2], n = m[3], r = m[4], a = h.width, o = h.height;
			else {
				if (m.length !== 9) throw Error("Invalid number of arguments passed to drawImage: " + arguments.length);
				g = m[1], _ = m[2], a = m[3], o = m[4], e = m[5], t = m[6], n = m[7], r = m[8];
			}
			s = this.__closestGroupOrSvg(), this.__currentElement;
			var v = "translate(" + e + ", " + t + ")";
			if (h instanceof i) {
				if ((c = h.getSvg().cloneNode(!0)).childNodes && c.childNodes.length > 1) {
					for (l = c.childNodes[0]; l.childNodes.length;) p = l.childNodes[0].getAttribute("id"), this.__ids[p] = p, this.__defs.appendChild(l.childNodes[0]);
					if (u = c.childNodes[1]) {
						var y, b = u.getAttribute("transform");
						y = b ? b + " " + v : v, u.setAttribute("transform", y), s.appendChild(u);
					}
				}
			} else h.nodeName !== "CANVAS" && h.nodeName !== "IMG" || ((d = this.__createElement("image")).setAttribute("width", n), d.setAttribute("height", r), d.setAttribute("preserveAspectRatio", "none"), d.setAttribute("opacity", this.globalAlpha), (g || _ || a !== h.width || o !== h.height) && (f = this.__document.createElement("canvas"), f.width = n, f.height = r, f.getContext("2d").drawImage(h, g, _, a, o, 0, 0, n, r), h = f), d.setAttribute("transform", v), d.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", h.nodeName === "CANVAS" ? h.toDataURL() : h.originalSrc), s.appendChild(d));
		}, i.prototype.createPattern = function(e, t) {
			var r, a = this.__document.createElementNS("http://www.w3.org/2000/svg", "pattern"), s = n(this.__ids);
			return a.setAttribute("id", s), a.setAttribute("width", e.width), a.setAttribute("height", e.height), e.nodeName === "CANVAS" || e.nodeName === "IMG" ? ((r = this.__document.createElementNS("http://www.w3.org/2000/svg", "image")).setAttribute("width", e.width), r.setAttribute("height", e.height), r.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e.nodeName === "CANVAS" ? e.toDataURL() : e.getAttribute("src")), a.appendChild(r), this.__defs.appendChild(a)) : e instanceof i && (a.appendChild(e.__root.childNodes[1]), this.__defs.appendChild(a)), new o(a, this);
		}, i.prototype.setLineDash = function(e) {
			this.lineDash = e && e.length > 0 ? e.join(",") : null;
		}, i.prototype.drawFocusRing = function() {}, i.prototype.createImageData = function() {}, i.prototype.getImageData = function() {}, i.prototype.putImageData = function() {}, i.prototype.globalCompositeOperation = function() {}, i.prototype.setTransform = function() {}, typeof window == "object" && (window.C2S = i), typeof e.exports == "object" && (e.exports = i);
	})(), (function() {
		function n(e, t, n) {
			if (this.mode = v.MODE_8BIT_BYTE, this.data = e, this.parsedData = [], t) {
				for (var r = 0, i = this.data.length; r < i; r++) {
					var a = [];
					a[0] = this.data.charCodeAt(r), this.parsedData.push(a);
				}
				this.parsedData = Array.prototype.concat.apply([], this.parsedData);
			} else this.parsedData = function(e) {
				for (var t = [], n = 0; n < e.length; n++) {
					var r = e.charCodeAt(n);
					r < 128 ? t.push(r) : r < 2048 ? t.push(192 | r >> 6, 128 | 63 & r) : r < 55296 || r >= 57344 ? t.push(224 | r >> 12, 128 | r >> 6 & 63, 128 | 63 & r) : (n++, r = 65536 + ((1023 & r) << 10 | 1023 & e.charCodeAt(n)), t.push(240 | r >> 18, 128 | r >> 12 & 63, 128 | r >> 6 & 63, 128 | 63 & r));
				}
				return t;
			}(e);
			this.parsedData = Array.prototype.concat.apply([], this.parsedData), n || this.parsedData.length == this.data.length || (this.parsedData.unshift(191), this.parsedData.unshift(187), this.parsedData.unshift(239));
		}
		function r(e, t) {
			this.typeNumber = e, this.errorCorrectLevel = t, this.modules = null, this.moduleCount = 0, this.dataCache = null, this.dataList = [];
		}
		function i(e, t) {
			if (e.length == u) throw Error(e.length + "/" + t);
			for (var n = 0; n < e.length && e[n] == 0;) n++;
			this.num = Array(e.length - n + t);
			for (var r = 0; r < e.length - n; r++) this.num[r] = e[r + n];
		}
		function a(e, t) {
			this.totalCount = e, this.dataCount = t;
		}
		function o() {
			this.buffer = [], this.length = 0;
		}
		function s() {
			var e = !1, t = navigator.userAgent;
			if (/android/i.test(t)) {
				e = !0;
				var n = t.toString().match(/android ([0-9]\.[0-9])/i);
				n && n[1] && (e = parseFloat(n[1]));
			}
			return e;
		}
		function c(e, t) {
			for (var n = t.correctLevel, r = 1, i = l(e), a = 0, o = w.length; a < o; a++) {
				var s = 0;
				switch (n) {
					case y.L:
						s = w[a][0];
						break;
					case y.M:
						s = w[a][1];
						break;
					case y.Q:
						s = w[a][2];
						break;
					case y.H: s = w[a][3];
				}
				if (i <= s) break;
				r++;
			}
			if (r > w.length) throw Error("Too long data. the CorrectLevel." + [
				"M",
				"L",
				"H",
				"Q"
			][n] + " limit length is " + s);
			return t.version != 0 && (r <= t.version ? (r = t.version, t.runVersion = r) : (console.warn("QR Code version " + t.version + " too small, run version use " + r), t.runVersion = r)), r;
		}
		function l(e) {
			return encodeURI(e).toString().replace(/\%[0-9a-fA-F]{2}/g, "a").length;
		}
		var u, d, f = typeof r4 == "object" && r4 && r4.Object === Object && r4, p = typeof self == "object" && self && self.Object === Object && self, m = f || p || Function("return this")(), h = t && !t.nodeType && t, g = h && e && !e.nodeType && e, _ = m.QRCode;
		n.prototype = {
			getLength: function(e) {
				return this.parsedData.length;
			},
			write: function(e) {
				for (var t = 0, n = this.parsedData.length; t < n; t++) e.put(this.parsedData[t], 8);
			}
		}, r.prototype = {
			addData: function(e, t, r) {
				var i = new n(e, t, r);
				this.dataList.push(i), this.dataCache = null;
			},
			isDark: function(e, t) {
				if (e < 0 || this.moduleCount <= e || t < 0 || this.moduleCount <= t) throw Error(e + "," + t);
				return this.modules[e][t][0];
			},
			getEye: function(e, t) {
				if (e < 0 || this.moduleCount <= e || t < 0 || this.moduleCount <= t) throw Error(e + "," + t);
				var n = this.modules[e][t];
				if (n[1]) {
					var r = "P" + n[1] + "_" + n[2];
					return n[2] == "A" && (r = "A" + n[1]), {
						isDark: n[0],
						type: r
					};
				}
				return null;
			},
			getModuleCount: function() {
				return this.moduleCount;
			},
			make: function() {
				this.makeImpl(!1, this.getBestMaskPattern());
			},
			makeImpl: function(e, t) {
				this.moduleCount = 4 * this.typeNumber + 17, this.modules = Array(this.moduleCount);
				for (var n = 0; n < this.moduleCount; n++) {
					this.modules[n] = Array(this.moduleCount);
					for (var i = 0; i < this.moduleCount; i++) this.modules[n][i] = [];
				}
				this.setupPositionProbePattern(0, 0, "TL"), this.setupPositionProbePattern(this.moduleCount - 7, 0, "BL"), this.setupPositionProbePattern(0, this.moduleCount - 7, "TR"), this.setupPositionAdjustPattern("A"), this.setupTimingPattern(), this.setupTypeInfo(e, t), this.typeNumber >= 7 && this.setupTypeNumber(e), this.dataCache ??= r.createData(this.typeNumber, this.errorCorrectLevel, this.dataList), this.mapData(this.dataCache, t);
			},
			setupPositionProbePattern: function(e, t, n) {
				for (var r = -1; r <= 7; r++) if (!(e + r <= -1 || this.moduleCount <= e + r)) for (var i = -1; i <= 7; i++) t + i <= -1 || this.moduleCount <= t + i || (0 <= r && r <= 6 && (i == 0 || i == 6) || 0 <= i && i <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= i && i <= 4 ? (this.modules[e + r][t + i][0] = !0, this.modules[e + r][t + i][2] = n, this.modules[e + r][t + i][1] = r == -0 || i == -0 || r == 6 || i == 6 ? "O" : "I") : this.modules[e + r][t + i][0] = !1);
			},
			getBestMaskPattern: function() {
				for (var e = 0, t = 0, n = 0; n < 8; n++) {
					this.makeImpl(!0, n);
					var r = x.getLostPoint(this);
					(n == 0 || e > r) && (e = r, t = n);
				}
				return t;
			},
			createMovieClip: function(e, t, n) {
				var r = e.createEmptyMovieClip(t, n);
				this.make();
				for (var i = 0; i < this.modules.length; i++) for (var a = +i, o = 0; o < this.modules[i].length; o++) {
					var s = +o;
					this.modules[i][o][0] && (r.beginFill(0, 100), r.moveTo(s, a), r.lineTo(s + 1, a), r.lineTo(s + 1, a + 1), r.lineTo(s, a + 1), r.endFill());
				}
				return r;
			},
			setupTimingPattern: function() {
				for (var e = 8; e < this.moduleCount - 8; e++) this.modules[e][6][0] ?? (this.modules[e][6][0] = e % 2 == 0);
				for (var t = 8; t < this.moduleCount - 8; t++) this.modules[6][t][0] ?? (this.modules[6][t][0] = t % 2 == 0);
			},
			setupPositionAdjustPattern: function(e) {
				for (var t = x.getPatternPosition(this.typeNumber), n = 0; n < t.length; n++) for (var r = 0; r < t.length; r++) {
					var i = t[n], a = t[r];
					if (this.modules[i][a][0] == null) for (var o = -2; o <= 2; o++) for (var s = -2; s <= 2; s++) o == -2 || o == 2 || s == -2 || s == 2 || o == 0 && s == 0 ? (this.modules[i + o][a + s][0] = !0, this.modules[i + o][a + s][2] = e, this.modules[i + o][a + s][1] = o == -2 || s == -2 || o == 2 || s == 2 ? "O" : "I") : this.modules[i + o][a + s][0] = !1;
				}
			},
			setupTypeNumber: function(e) {
				for (var t = x.getBCHTypeNumber(this.typeNumber), n = 0; n < 18; n++) {
					var r = !e && (t >> n & 1) == 1;
					this.modules[Math.floor(n / 3)][n % 3 + this.moduleCount - 8 - 3][0] = r;
				}
				for (var n = 0; n < 18; n++) {
					var r = !e && (t >> n & 1) == 1;
					this.modules[n % 3 + this.moduleCount - 8 - 3][Math.floor(n / 3)][0] = r;
				}
			},
			setupTypeInfo: function(e, t) {
				for (var n = this.errorCorrectLevel << 3 | t, r = x.getBCHTypeInfo(n), i = 0; i < 15; i++) {
					var a = !e && (r >> i & 1) == 1;
					i < 6 ? this.modules[i][8][0] = a : i < 8 ? this.modules[i + 1][8][0] = a : this.modules[this.moduleCount - 15 + i][8][0] = a;
				}
				for (var i = 0; i < 15; i++) {
					var a = !e && (r >> i & 1) == 1;
					i < 8 ? this.modules[8][this.moduleCount - i - 1][0] = a : i < 9 ? this.modules[8][15 - i - 1 + 1][0] = a : this.modules[8][15 - i - 1][0] = a;
				}
				this.modules[this.moduleCount - 8][8][0] = !e;
			},
			mapData: function(e, t) {
				for (var n = -1, r = this.moduleCount - 1, i = 7, a = 0, o = this.moduleCount - 1; o > 0; o -= 2) for (o == 6 && o--;;) {
					for (var s = 0; s < 2; s++) if (this.modules[r][o - s][0] == null) {
						var c = !1;
						a < e.length && (c = (e[a] >>> i & 1) == 1), x.getMask(t, r, o - s) && (c = !c), this.modules[r][o - s][0] = c, --i == -1 && (a++, i = 7);
					}
					if ((r += n) < 0 || this.moduleCount <= r) {
						r -= n, n = -n;
						break;
					}
				}
			}
		}, r.PAD0 = 236, r.PAD1 = 17, r.createData = function(e, t, n) {
			for (var i = a.getRSBlocks(e, t), s = new o(), c = 0; c < n.length; c++) {
				var l = n[c];
				s.put(l.mode, 4), s.put(l.getLength(), x.getLengthInBits(l.mode, e)), l.write(s);
			}
			for (var u = 0, c = 0; c < i.length; c++) u += i[c].dataCount;
			if (s.getLengthInBits() > 8 * u) throw Error("code length overflow. (" + s.getLengthInBits() + ">" + 8 * u + ")");
			for (s.getLengthInBits() + 4 <= 8 * u && s.put(0, 4); s.getLengthInBits() % 8 != 0;) s.putBit(!1);
			for (; !(s.getLengthInBits() >= 8 * u || (s.put(r.PAD0, 8), s.getLengthInBits() >= 8 * u));) s.put(r.PAD1, 8);
			return r.createBytes(s, i);
		}, r.createBytes = function(e, t) {
			for (var n = 0, r = 0, a = 0, o = Array(t.length), s = Array(t.length), c = 0; c < t.length; c++) {
				var l = t[c].dataCount, u = t[c].totalCount - l;
				r = Math.max(r, l), a = Math.max(a, u), o[c] = Array(l);
				for (var d = 0; d < o[c].length; d++) o[c][d] = 255 & e.buffer[d + n];
				n += l;
				var f = x.getErrorCorrectPolynomial(u), p = new i(o[c], f.getLength() - 1).mod(f);
				s[c] = Array(f.getLength() - 1);
				for (var d = 0; d < s[c].length; d++) {
					var m = d + p.getLength() - s[c].length;
					s[c][d] = m >= 0 ? p.get(m) : 0;
				}
			}
			for (var h = 0, d = 0; d < t.length; d++) h += t[d].totalCount;
			for (var g = Array(h), _ = 0, d = 0; d < r; d++) for (var c = 0; c < t.length; c++) d < o[c].length && (g[_++] = o[c][d]);
			for (var d = 0; d < a; d++) for (var c = 0; c < t.length; c++) d < s[c].length && (g[_++] = s[c][d]);
			return g;
		};
		for (var v = {
			MODE_NUMBER: 1,
			MODE_ALPHA_NUM: 2,
			MODE_8BIT_BYTE: 4,
			MODE_KANJI: 8
		}, y = {
			L: 1,
			M: 0,
			Q: 3,
			H: 2
		}, b = {
			PATTERN000: 0,
			PATTERN001: 1,
			PATTERN010: 2,
			PATTERN011: 3,
			PATTERN100: 4,
			PATTERN101: 5,
			PATTERN110: 6,
			PATTERN111: 7
		}, x = {
			PATTERN_POSITION_TABLE: [
				[],
				[6, 18],
				[6, 22],
				[6, 26],
				[6, 30],
				[6, 34],
				[
					6,
					22,
					38
				],
				[
					6,
					24,
					42
				],
				[
					6,
					26,
					46
				],
				[
					6,
					28,
					50
				],
				[
					6,
					30,
					54
				],
				[
					6,
					32,
					58
				],
				[
					6,
					34,
					62
				],
				[
					6,
					26,
					46,
					66
				],
				[
					6,
					26,
					48,
					70
				],
				[
					6,
					26,
					50,
					74
				],
				[
					6,
					30,
					54,
					78
				],
				[
					6,
					30,
					56,
					82
				],
				[
					6,
					30,
					58,
					86
				],
				[
					6,
					34,
					62,
					90
				],
				[
					6,
					28,
					50,
					72,
					94
				],
				[
					6,
					26,
					50,
					74,
					98
				],
				[
					6,
					30,
					54,
					78,
					102
				],
				[
					6,
					28,
					54,
					80,
					106
				],
				[
					6,
					32,
					58,
					84,
					110
				],
				[
					6,
					30,
					58,
					86,
					114
				],
				[
					6,
					34,
					62,
					90,
					118
				],
				[
					6,
					26,
					50,
					74,
					98,
					122
				],
				[
					6,
					30,
					54,
					78,
					102,
					126
				],
				[
					6,
					26,
					52,
					78,
					104,
					130
				],
				[
					6,
					30,
					56,
					82,
					108,
					134
				],
				[
					6,
					34,
					60,
					86,
					112,
					138
				],
				[
					6,
					30,
					58,
					86,
					114,
					142
				],
				[
					6,
					34,
					62,
					90,
					118,
					146
				],
				[
					6,
					30,
					54,
					78,
					102,
					126,
					150
				],
				[
					6,
					24,
					50,
					76,
					102,
					128,
					154
				],
				[
					6,
					28,
					54,
					80,
					106,
					132,
					158
				],
				[
					6,
					32,
					58,
					84,
					110,
					136,
					162
				],
				[
					6,
					26,
					54,
					82,
					110,
					138,
					166
				],
				[
					6,
					30,
					58,
					86,
					114,
					142,
					170
				]
			],
			G15: 1335,
			G18: 7973,
			G15_MASK: 21522,
			getBCHTypeInfo: function(e) {
				for (var t = e << 10; x.getBCHDigit(t) - x.getBCHDigit(x.G15) >= 0;) t ^= x.G15 << x.getBCHDigit(t) - x.getBCHDigit(x.G15);
				return (e << 10 | t) ^ x.G15_MASK;
			},
			getBCHTypeNumber: function(e) {
				for (var t = e << 12; x.getBCHDigit(t) - x.getBCHDigit(x.G18) >= 0;) t ^= x.G18 << x.getBCHDigit(t) - x.getBCHDigit(x.G18);
				return e << 12 | t;
			},
			getBCHDigit: function(e) {
				for (var t = 0; e != 0;) t++, e >>>= 1;
				return t;
			},
			getPatternPosition: function(e) {
				return x.PATTERN_POSITION_TABLE[e - 1];
			},
			getMask: function(e, t, n) {
				switch (e) {
					case b.PATTERN000: return (t + n) % 2 == 0;
					case b.PATTERN001: return t % 2 == 0;
					case b.PATTERN010: return n % 3 == 0;
					case b.PATTERN011: return (t + n) % 3 == 0;
					case b.PATTERN100: return (Math.floor(t / 2) + Math.floor(n / 3)) % 2 == 0;
					case b.PATTERN101: return t * n % 2 + t * n % 3 == 0;
					case b.PATTERN110: return (t * n % 2 + t * n % 3) % 2 == 0;
					case b.PATTERN111: return (t * n % 3 + (t + n) % 2) % 2 == 0;
					default: throw Error("bad maskPattern:" + e);
				}
			},
			getErrorCorrectPolynomial: function(e) {
				for (var t = new i([1], 0), n = 0; n < e; n++) t = t.multiply(new i([1, S.gexp(n)], 0));
				return t;
			},
			getLengthInBits: function(e, t) {
				if (1 <= t && t < 10) switch (e) {
					case v.MODE_NUMBER: return 10;
					case v.MODE_ALPHA_NUM: return 9;
					case v.MODE_8BIT_BYTE:
					case v.MODE_KANJI: return 8;
					default: throw Error("mode:" + e);
				}
				else if (t < 27) switch (e) {
					case v.MODE_NUMBER: return 12;
					case v.MODE_ALPHA_NUM: return 11;
					case v.MODE_8BIT_BYTE: return 16;
					case v.MODE_KANJI: return 10;
					default: throw Error("mode:" + e);
				}
				else {
					if (!(t < 41)) throw Error("type:" + t);
					switch (e) {
						case v.MODE_NUMBER: return 14;
						case v.MODE_ALPHA_NUM: return 13;
						case v.MODE_8BIT_BYTE: return 16;
						case v.MODE_KANJI: return 12;
						default: throw Error("mode:" + e);
					}
				}
			},
			getLostPoint: function(e) {
				for (var t = e.getModuleCount(), n = 0, r = 0; r < t; r++) for (var i = 0; i < t; i++) {
					for (var a = 0, o = e.isDark(r, i), s = -1; s <= 1; s++) if (!(r + s < 0 || t <= r + s)) for (var c = -1; c <= 1; c++) i + c < 0 || t <= i + c || s == 0 && c == 0 || o == e.isDark(r + s, i + c) && a++;
					a > 5 && (n += 3 + a - 5);
				}
				for (var r = 0; r < t - 1; r++) for (var i = 0; i < t - 1; i++) {
					var l = 0;
					e.isDark(r, i) && l++, e.isDark(r + 1, i) && l++, e.isDark(r, i + 1) && l++, e.isDark(r + 1, i + 1) && l++, l != 0 && l != 4 || (n += 3);
				}
				for (var r = 0; r < t; r++) for (var i = 0; i < t - 6; i++) e.isDark(r, i) && !e.isDark(r, i + 1) && e.isDark(r, i + 2) && e.isDark(r, i + 3) && e.isDark(r, i + 4) && !e.isDark(r, i + 5) && e.isDark(r, i + 6) && (n += 40);
				for (var i = 0; i < t; i++) for (var r = 0; r < t - 6; r++) e.isDark(r, i) && !e.isDark(r + 1, i) && e.isDark(r + 2, i) && e.isDark(r + 3, i) && e.isDark(r + 4, i) && !e.isDark(r + 5, i) && e.isDark(r + 6, i) && (n += 40);
				for (var u = 0, i = 0; i < t; i++) for (var r = 0; r < t; r++) e.isDark(r, i) && u++;
				return n += Math.abs(100 * u / t / t - 50) / 5 * 10;
			}
		}, S = {
			glog: function(e) {
				if (e < 1) throw Error("glog(" + e + ")");
				return S.LOG_TABLE[e];
			},
			gexp: function(e) {
				for (; e < 0;) e += 255;
				for (; e >= 256;) e -= 255;
				return S.EXP_TABLE[e];
			},
			EXP_TABLE: Array(256),
			LOG_TABLE: Array(256)
		}, C = 0; C < 8; C++) S.EXP_TABLE[C] = 1 << C;
		for (var C = 8; C < 256; C++) S.EXP_TABLE[C] = S.EXP_TABLE[C - 4] ^ S.EXP_TABLE[C - 5] ^ S.EXP_TABLE[C - 6] ^ S.EXP_TABLE[C - 8];
		for (var C = 0; C < 255; C++) S.LOG_TABLE[S.EXP_TABLE[C]] = C;
		i.prototype = {
			get: function(e) {
				return this.num[e];
			},
			getLength: function() {
				return this.num.length;
			},
			multiply: function(e) {
				for (var t = Array(this.getLength() + e.getLength() - 1), n = 0; n < this.getLength(); n++) for (var r = 0; r < e.getLength(); r++) t[n + r] ^= S.gexp(S.glog(this.get(n)) + S.glog(e.get(r)));
				return new i(t, 0);
			},
			mod: function(e) {
				if (this.getLength() - e.getLength() < 0) return this;
				for (var t = S.glog(this.get(0)) - S.glog(e.get(0)), n = Array(this.getLength()), r = 0; r < this.getLength(); r++) n[r] = this.get(r);
				for (var r = 0; r < e.getLength(); r++) n[r] ^= S.gexp(S.glog(e.get(r)) + t);
				return new i(n, 0).mod(e);
			}
		}, a.RS_BLOCK_TABLE = [
			[
				1,
				26,
				19
			],
			[
				1,
				26,
				16
			],
			[
				1,
				26,
				13
			],
			[
				1,
				26,
				9
			],
			[
				1,
				44,
				34
			],
			[
				1,
				44,
				28
			],
			[
				1,
				44,
				22
			],
			[
				1,
				44,
				16
			],
			[
				1,
				70,
				55
			],
			[
				1,
				70,
				44
			],
			[
				2,
				35,
				17
			],
			[
				2,
				35,
				13
			],
			[
				1,
				100,
				80
			],
			[
				2,
				50,
				32
			],
			[
				2,
				50,
				24
			],
			[
				4,
				25,
				9
			],
			[
				1,
				134,
				108
			],
			[
				2,
				67,
				43
			],
			[
				2,
				33,
				15,
				2,
				34,
				16
			],
			[
				2,
				33,
				11,
				2,
				34,
				12
			],
			[
				2,
				86,
				68
			],
			[
				4,
				43,
				27
			],
			[
				4,
				43,
				19
			],
			[
				4,
				43,
				15
			],
			[
				2,
				98,
				78
			],
			[
				4,
				49,
				31
			],
			[
				2,
				32,
				14,
				4,
				33,
				15
			],
			[
				4,
				39,
				13,
				1,
				40,
				14
			],
			[
				2,
				121,
				97
			],
			[
				2,
				60,
				38,
				2,
				61,
				39
			],
			[
				4,
				40,
				18,
				2,
				41,
				19
			],
			[
				4,
				40,
				14,
				2,
				41,
				15
			],
			[
				2,
				146,
				116
			],
			[
				3,
				58,
				36,
				2,
				59,
				37
			],
			[
				4,
				36,
				16,
				4,
				37,
				17
			],
			[
				4,
				36,
				12,
				4,
				37,
				13
			],
			[
				2,
				86,
				68,
				2,
				87,
				69
			],
			[
				4,
				69,
				43,
				1,
				70,
				44
			],
			[
				6,
				43,
				19,
				2,
				44,
				20
			],
			[
				6,
				43,
				15,
				2,
				44,
				16
			],
			[
				4,
				101,
				81
			],
			[
				1,
				80,
				50,
				4,
				81,
				51
			],
			[
				4,
				50,
				22,
				4,
				51,
				23
			],
			[
				3,
				36,
				12,
				8,
				37,
				13
			],
			[
				2,
				116,
				92,
				2,
				117,
				93
			],
			[
				6,
				58,
				36,
				2,
				59,
				37
			],
			[
				4,
				46,
				20,
				6,
				47,
				21
			],
			[
				7,
				42,
				14,
				4,
				43,
				15
			],
			[
				4,
				133,
				107
			],
			[
				8,
				59,
				37,
				1,
				60,
				38
			],
			[
				8,
				44,
				20,
				4,
				45,
				21
			],
			[
				12,
				33,
				11,
				4,
				34,
				12
			],
			[
				3,
				145,
				115,
				1,
				146,
				116
			],
			[
				4,
				64,
				40,
				5,
				65,
				41
			],
			[
				11,
				36,
				16,
				5,
				37,
				17
			],
			[
				11,
				36,
				12,
				5,
				37,
				13
			],
			[
				5,
				109,
				87,
				1,
				110,
				88
			],
			[
				5,
				65,
				41,
				5,
				66,
				42
			],
			[
				5,
				54,
				24,
				7,
				55,
				25
			],
			[
				11,
				36,
				12,
				7,
				37,
				13
			],
			[
				5,
				122,
				98,
				1,
				123,
				99
			],
			[
				7,
				73,
				45,
				3,
				74,
				46
			],
			[
				15,
				43,
				19,
				2,
				44,
				20
			],
			[
				3,
				45,
				15,
				13,
				46,
				16
			],
			[
				1,
				135,
				107,
				5,
				136,
				108
			],
			[
				10,
				74,
				46,
				1,
				75,
				47
			],
			[
				1,
				50,
				22,
				15,
				51,
				23
			],
			[
				2,
				42,
				14,
				17,
				43,
				15
			],
			[
				5,
				150,
				120,
				1,
				151,
				121
			],
			[
				9,
				69,
				43,
				4,
				70,
				44
			],
			[
				17,
				50,
				22,
				1,
				51,
				23
			],
			[
				2,
				42,
				14,
				19,
				43,
				15
			],
			[
				3,
				141,
				113,
				4,
				142,
				114
			],
			[
				3,
				70,
				44,
				11,
				71,
				45
			],
			[
				17,
				47,
				21,
				4,
				48,
				22
			],
			[
				9,
				39,
				13,
				16,
				40,
				14
			],
			[
				3,
				135,
				107,
				5,
				136,
				108
			],
			[
				3,
				67,
				41,
				13,
				68,
				42
			],
			[
				15,
				54,
				24,
				5,
				55,
				25
			],
			[
				15,
				43,
				15,
				10,
				44,
				16
			],
			[
				4,
				144,
				116,
				4,
				145,
				117
			],
			[
				17,
				68,
				42
			],
			[
				17,
				50,
				22,
				6,
				51,
				23
			],
			[
				19,
				46,
				16,
				6,
				47,
				17
			],
			[
				2,
				139,
				111,
				7,
				140,
				112
			],
			[
				17,
				74,
				46
			],
			[
				7,
				54,
				24,
				16,
				55,
				25
			],
			[
				34,
				37,
				13
			],
			[
				4,
				151,
				121,
				5,
				152,
				122
			],
			[
				4,
				75,
				47,
				14,
				76,
				48
			],
			[
				11,
				54,
				24,
				14,
				55,
				25
			],
			[
				16,
				45,
				15,
				14,
				46,
				16
			],
			[
				6,
				147,
				117,
				4,
				148,
				118
			],
			[
				6,
				73,
				45,
				14,
				74,
				46
			],
			[
				11,
				54,
				24,
				16,
				55,
				25
			],
			[
				30,
				46,
				16,
				2,
				47,
				17
			],
			[
				8,
				132,
				106,
				4,
				133,
				107
			],
			[
				8,
				75,
				47,
				13,
				76,
				48
			],
			[
				7,
				54,
				24,
				22,
				55,
				25
			],
			[
				22,
				45,
				15,
				13,
				46,
				16
			],
			[
				10,
				142,
				114,
				2,
				143,
				115
			],
			[
				19,
				74,
				46,
				4,
				75,
				47
			],
			[
				28,
				50,
				22,
				6,
				51,
				23
			],
			[
				33,
				46,
				16,
				4,
				47,
				17
			],
			[
				8,
				152,
				122,
				4,
				153,
				123
			],
			[
				22,
				73,
				45,
				3,
				74,
				46
			],
			[
				8,
				53,
				23,
				26,
				54,
				24
			],
			[
				12,
				45,
				15,
				28,
				46,
				16
			],
			[
				3,
				147,
				117,
				10,
				148,
				118
			],
			[
				3,
				73,
				45,
				23,
				74,
				46
			],
			[
				4,
				54,
				24,
				31,
				55,
				25
			],
			[
				11,
				45,
				15,
				31,
				46,
				16
			],
			[
				7,
				146,
				116,
				7,
				147,
				117
			],
			[
				21,
				73,
				45,
				7,
				74,
				46
			],
			[
				1,
				53,
				23,
				37,
				54,
				24
			],
			[
				19,
				45,
				15,
				26,
				46,
				16
			],
			[
				5,
				145,
				115,
				10,
				146,
				116
			],
			[
				19,
				75,
				47,
				10,
				76,
				48
			],
			[
				15,
				54,
				24,
				25,
				55,
				25
			],
			[
				23,
				45,
				15,
				25,
				46,
				16
			],
			[
				13,
				145,
				115,
				3,
				146,
				116
			],
			[
				2,
				74,
				46,
				29,
				75,
				47
			],
			[
				42,
				54,
				24,
				1,
				55,
				25
			],
			[
				23,
				45,
				15,
				28,
				46,
				16
			],
			[
				17,
				145,
				115
			],
			[
				10,
				74,
				46,
				23,
				75,
				47
			],
			[
				10,
				54,
				24,
				35,
				55,
				25
			],
			[
				19,
				45,
				15,
				35,
				46,
				16
			],
			[
				17,
				145,
				115,
				1,
				146,
				116
			],
			[
				14,
				74,
				46,
				21,
				75,
				47
			],
			[
				29,
				54,
				24,
				19,
				55,
				25
			],
			[
				11,
				45,
				15,
				46,
				46,
				16
			],
			[
				13,
				145,
				115,
				6,
				146,
				116
			],
			[
				14,
				74,
				46,
				23,
				75,
				47
			],
			[
				44,
				54,
				24,
				7,
				55,
				25
			],
			[
				59,
				46,
				16,
				1,
				47,
				17
			],
			[
				12,
				151,
				121,
				7,
				152,
				122
			],
			[
				12,
				75,
				47,
				26,
				76,
				48
			],
			[
				39,
				54,
				24,
				14,
				55,
				25
			],
			[
				22,
				45,
				15,
				41,
				46,
				16
			],
			[
				6,
				151,
				121,
				14,
				152,
				122
			],
			[
				6,
				75,
				47,
				34,
				76,
				48
			],
			[
				46,
				54,
				24,
				10,
				55,
				25
			],
			[
				2,
				45,
				15,
				64,
				46,
				16
			],
			[
				17,
				152,
				122,
				4,
				153,
				123
			],
			[
				29,
				74,
				46,
				14,
				75,
				47
			],
			[
				49,
				54,
				24,
				10,
				55,
				25
			],
			[
				24,
				45,
				15,
				46,
				46,
				16
			],
			[
				4,
				152,
				122,
				18,
				153,
				123
			],
			[
				13,
				74,
				46,
				32,
				75,
				47
			],
			[
				48,
				54,
				24,
				14,
				55,
				25
			],
			[
				42,
				45,
				15,
				32,
				46,
				16
			],
			[
				20,
				147,
				117,
				4,
				148,
				118
			],
			[
				40,
				75,
				47,
				7,
				76,
				48
			],
			[
				43,
				54,
				24,
				22,
				55,
				25
			],
			[
				10,
				45,
				15,
				67,
				46,
				16
			],
			[
				19,
				148,
				118,
				6,
				149,
				119
			],
			[
				18,
				75,
				47,
				31,
				76,
				48
			],
			[
				34,
				54,
				24,
				34,
				55,
				25
			],
			[
				20,
				45,
				15,
				61,
				46,
				16
			]
		], a.getRSBlocks = function(e, t) {
			var n = a.getRsBlockTable(e, t);
			if (n == u) throw Error("bad rs block @ typeNumber:" + e + "/errorCorrectLevel:" + t);
			for (var r = n.length / 3, i = [], o = 0; o < r; o++) for (var s = n[3 * o + 0], c = n[3 * o + 1], l = n[3 * o + 2], d = 0; d < s; d++) i.push(new a(c, l));
			return i;
		}, a.getRsBlockTable = function(e, t) {
			switch (t) {
				case y.L: return a.RS_BLOCK_TABLE[4 * (e - 1) + 0];
				case y.M: return a.RS_BLOCK_TABLE[4 * (e - 1) + 1];
				case y.Q: return a.RS_BLOCK_TABLE[4 * (e - 1) + 2];
				case y.H: return a.RS_BLOCK_TABLE[4 * (e - 1) + 3];
				default: return u;
			}
		}, o.prototype = {
			get: function(e) {
				var t = Math.floor(e / 8);
				return (this.buffer[t] >>> 7 - e % 8 & 1) == 1;
			},
			put: function(e, t) {
				for (var n = 0; n < t; n++) this.putBit((e >>> t - n - 1 & 1) == 1);
			},
			getLengthInBits: function() {
				return this.length;
			},
			putBit: function(e) {
				var t = Math.floor(this.length / 8);
				this.buffer.length <= t && this.buffer.push(0), e && (this.buffer[t] |= 128 >>> this.length % 8), this.length++;
			}
		};
		var w = [
			[
				17,
				14,
				11,
				7
			],
			[
				32,
				26,
				20,
				14
			],
			[
				53,
				42,
				32,
				24
			],
			[
				78,
				62,
				46,
				34
			],
			[
				106,
				84,
				60,
				44
			],
			[
				134,
				106,
				74,
				58
			],
			[
				154,
				122,
				86,
				64
			],
			[
				192,
				152,
				108,
				84
			],
			[
				230,
				180,
				130,
				98
			],
			[
				271,
				213,
				151,
				119
			],
			[
				321,
				251,
				177,
				137
			],
			[
				367,
				287,
				203,
				155
			],
			[
				425,
				331,
				241,
				177
			],
			[
				458,
				362,
				258,
				194
			],
			[
				520,
				412,
				292,
				220
			],
			[
				586,
				450,
				322,
				250
			],
			[
				644,
				504,
				364,
				280
			],
			[
				718,
				560,
				394,
				310
			],
			[
				792,
				624,
				442,
				338
			],
			[
				858,
				666,
				482,
				382
			],
			[
				929,
				711,
				509,
				403
			],
			[
				1003,
				779,
				565,
				439
			],
			[
				1091,
				857,
				611,
				461
			],
			[
				1171,
				911,
				661,
				511
			],
			[
				1273,
				997,
				715,
				535
			],
			[
				1367,
				1059,
				751,
				593
			],
			[
				1465,
				1125,
				805,
				625
			],
			[
				1528,
				1190,
				868,
				658
			],
			[
				1628,
				1264,
				908,
				698
			],
			[
				1732,
				1370,
				982,
				742
			],
			[
				1840,
				1452,
				1030,
				790
			],
			[
				1952,
				1538,
				1112,
				842
			],
			[
				2068,
				1628,
				1168,
				898
			],
			[
				2188,
				1722,
				1228,
				958
			],
			[
				2303,
				1809,
				1283,
				983
			],
			[
				2431,
				1911,
				1351,
				1051
			],
			[
				2563,
				1989,
				1423,
				1093
			],
			[
				2699,
				2099,
				1499,
				1139
			],
			[
				2809,
				2213,
				1579,
				1219
			],
			[
				2953,
				2331,
				1663,
				1273
			]
		], T = typeof CanvasRenderingContext2D < "u" ? function() {
			function e() {
				if (this._htOption.drawer == "svg") {
					var e = this._oContext.getSerializedSvg(!0);
					this.dataURL = e, this._el.innerHTML = e;
				} else {
					(function(e, t, n, r) {
						var i = document.createElement("canvas");
						i.width = n, i.height = r, i.getContext("2d").drawImage(e, 0, 0, n, r), e.width = n, e.height = r, t.drawImage(i, 0, 0);
					})(this._elCanvas, this._oContext, this._htOption.width + 2 * this._htOption.quietZone, this._htOption.height + this._htOption.titleHeight + 2 * this._htOption.quietZone);
					try {
						var t = this._elCanvas.toDataURL("image/png");
						this.dataURL = t;
					} catch (e) {
						console.error(e);
					}
				}
				this._htOption.onRenderingEnd && (this.dataURL || console.error("Can not get base64 data, please check: 1. Published the page and image to the server 2. The image request support CORS 3. Configured `crossOrigin:'anonymous'` option"), this._htOption.onRenderingEnd(this._htOption, this.dataURL));
			}
			function t(e, t) {
				var n = this;
				if (n._fFail = t, n._fSuccess = e, n._bSupportDataURI === null) {
					var r = document.createElement("img"), i = function() {
						n._bSupportDataURI = !1, n._fFail && n._fFail.call(n);
					};
					r.onabort = i, r.onerror = i, r.onload = function() {
						n._bSupportDataURI = !0, n._fSuccess && n._fSuccess.call(n);
					}, r.src = "data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==";
				} else !0 === n._bSupportDataURI && n._fSuccess ? n._fSuccess.call(n) : !1 === n._bSupportDataURI && n._fFail && n._fFail.call(n);
			}
			if (m._android && m._android <= 2.1) {
				var n = 1 / window.devicePixelRatio, r = CanvasRenderingContext2D.prototype.drawImage;
				CanvasRenderingContext2D.prototype.drawImage = function(e, t, i, a, o, s, c, l, u) {
					if ("nodeName" in e && /img/i.test(e.nodeName)) for (var d = arguments.length - 1; d >= 1; d--) arguments[d] = arguments[d] * n;
					else l === void 0 && (arguments[1] *= n, arguments[2] *= n, arguments[3] *= n, arguments[4] *= n);
					r.apply(this, arguments);
				};
			}
			var i = function(e, t) {
				this._bIsPainted = !1, this._android = s(), this._el = e, this._htOption = t, this._htOption.drawer == "svg" ? (this._oContext = {}, this._elCanvas = {}) : (this._elCanvas = document.createElement("canvas"), this._el.appendChild(this._elCanvas), this._oContext = this._elCanvas.getContext("2d")), this._bSupportDataURI = null, this.dataURL = null;
			};
			return i.prototype.draw = function(e) {
				function t() {
					r.quietZone > 0 && r.quietZoneColor && (l.lineWidth = 0, l.fillStyle = r.quietZoneColor, l.fillRect(0, 0, u._elCanvas.width, r.quietZone), l.fillRect(0, r.quietZone, r.quietZone, u._elCanvas.height - 2 * r.quietZone), l.fillRect(u._elCanvas.width - r.quietZone, r.quietZone, r.quietZone, u._elCanvas.height - 2 * r.quietZone), l.fillRect(0, u._elCanvas.height - r.quietZone, u._elCanvas.width, r.quietZone));
				}
				function n(e) {
					function n(e) {
						var n = Math.round(r.width / 3.5), i = Math.round(r.height / 3.5);
						n !== i && (n = i), r.logoMaxWidth ? n = Math.round(r.logoMaxWidth) : r.logoWidth && (n = Math.round(r.logoWidth)), r.logoMaxHeight ? i = Math.round(r.logoMaxHeight) : r.logoHeight && (i = Math.round(r.logoHeight));
						var a, o;
						e.naturalWidth === void 0 ? (a = e.width, o = e.height) : (a = e.naturalWidth, o = e.naturalHeight), (r.logoMaxWidth || r.logoMaxHeight) && (r.logoMaxWidth && a <= n && (n = a), r.logoMaxHeight && o <= i && (i = o), a <= n && o <= i && (n = a, i = o));
						var s = (r.realWidth - n) / 2, c = (r.calculatedQRHeight - i) / 2 + r.titleHeight + r.quietZone, u = Math.min(n / a, i / o), d = a * u, f = o * u;
						(r.logoMaxWidth || r.logoMaxHeight) && (n = d, i = f, s = (r.realWidth - n) / 2, c = (r.realHeight - i) / 2), r.logoBackgroundTransparent || (l.fillStyle = r.logoBackgroundColor, l.fillRect(s, c, n, i));
						var p = l.imageSmoothingQuality, m = l.imageSmoothingEnabled;
						l.imageSmoothingEnabled = !0, l.imageSmoothingQuality = "high", l.drawImage(e, s + (n - d) / 2, c + (i - f) / 2, d, f), l.imageSmoothingEnabled = m, l.imageSmoothingQuality = p, t(), v._bIsPainted = !0, v.makeImage();
					}
					r.onRenderingStart && r.onRenderingStart(r);
					for (var s = 0; s < i; s++) for (var c = 0; c < i; c++) {
						var u = c * a + r.quietZone, d = s * o + r.quietZone, f = e.isDark(s, c), p = e.getEye(s, c), m = r.dotScale;
						l.lineWidth = 0;
						var h, g;
						p ? (h = r[p.type] || r[p.type.substring(0, 2)] || r.colorDark, g = r.colorLight) : r.backgroundImage ? (g = "rgba(0,0,0,0)", s == 6 ? r.autoColor ? (h = r.timing_H || r.timing || r.autoColorDark, g = r.autoColorLight) : h = r.timing_H || r.timing || r.colorDark : c == 6 ? r.autoColor ? (h = r.timing_V || r.timing || r.autoColorDark, g = r.autoColorLight) : h = r.timing_V || r.timing || r.colorDark : r.autoColor ? (h = r.autoColorDark, g = r.autoColorLight) : h = r.colorDark) : (h = s == 6 ? r.timing_H || r.timing || r.colorDark : c == 6 && (r.timing_V || r.timing) || r.colorDark, g = r.colorLight), l.strokeStyle = f ? h : g, l.fillStyle = f ? h : g, p ? (m = p.type == "AO" ? r.dotScaleAO : p.type == "AI" ? r.dotScaleAI : 1, r.backgroundImage && r.autoColor ? (h = (p.type == "AO" ? r.AI : r.AO) || r.autoColorDark, g = r.autoColorLight) : h = (p.type == "AO" ? r.AI : r.AO) || h, f = p.isDark, l.fillRect(Math.ceil(u + a * (1 - m) / 2), Math.ceil(r.titleHeight + d + o * (1 - m) / 2), Math.ceil(a * m), Math.ceil(o * m))) : s == 6 ? (m = r.dotScaleTiming_H, l.fillRect(Math.ceil(u + a * (1 - m) / 2), Math.ceil(r.titleHeight + d + o * (1 - m) / 2), Math.ceil(a * m), Math.ceil(o * m))) : c == 6 ? (m = r.dotScaleTiming_V, l.fillRect(Math.ceil(u + a * (1 - m) / 2), Math.ceil(r.titleHeight + d + o * (1 - m) / 2), Math.ceil(a * m), Math.ceil(o * m))) : (r.backgroundImage, l.fillRect(Math.ceil(u + a * (1 - m) / 2), Math.ceil(r.titleHeight + d + o * (1 - m) / 2), Math.ceil(a * m), Math.ceil(o * m))), r.dotScale == 1 || p || (l.strokeStyle = r.colorLight);
					}
					if (r.title && (l.fillStyle = r.titleBackgroundColor, l.fillRect(r.quietZone, r.quietZone, r.calculatedQRWidth, r.titleHeight), l.font = r.titleFont, l.fillStyle = r.titleColor, l.textAlign = "center", l.fillText(r.title, this._elCanvas.width / 2, +r.quietZone + r.titleTop)), r.subTitle && (l.font = r.subTitleFont, l.fillStyle = r.subTitleColor, l.fillText(r.subTitle, this._elCanvas.width / 2, +r.quietZone + r.subTitleTop)), r.logo) {
						var _ = new Image(), v = this;
						_.onload = function() {
							n(_);
						}, _.onerror = function(e) {
							console.error(e);
						}, r.crossOrigin != null && (_.crossOrigin = r.crossOrigin), _.originalSrc = r.logo, _.src = r.logo;
					} else t(), this._bIsPainted = !0, this.makeImage();
				}
				var r = this._htOption, i = e.getModuleCount(), a = r.width / i, o = r.height / i;
				a <= 1 && (a = 1), o <= 1 && (o = 1), a = Math.round(a), o = Math.round(o);
				var s = a * i, c = o * i;
				r.heightWithTitle = c + r.titleHeight, r.realHeight = r.heightWithTitle + 2 * r.quietZone, r.realWidth = s + 2 * r.quietZone, r.calculatedQRWidth = s, r.calculatedQRHeight = c, this._elCanvas.width = r.realWidth, this._elCanvas.height = r.realHeight, r.drawer != "canvas" && (this._oContext = new C2S(r.width + 2 * this._htOption.quietZone, r.height + r.titleHeight + 2 * this._htOption.quietZone, r.realWidth, r.realHeight)), this.clear();
				var l = this._oContext;
				l.lineWidth = 0, l.fillStyle = r.colorLight, l.fillRect(0, 0, this._elCanvas.width, this._elCanvas.height), l.clearRect(r.quietZone, r.quietZone, r.calculatedQRWidth, r.titleHeight);
				var u = this;
				if (r.backgroundImage) {
					var d = new Image();
					d.onload = function() {
						l.globalAlpha = 1, l.globalAlpha = r.backgroundImageAlpha;
						var t = l.imageSmoothingQuality, i = l.imageSmoothingEnabled;
						l.imageSmoothingEnabled = !0, l.imageSmoothingQuality = "high", (r.title || r.subTitle) && r.titleHeight ? l.drawImage(d, r.quietZone, r.quietZone + r.titleHeight, r.width, r.height) : l.drawImage(d, 0, 0, r.realWidth, r.realHeight), l.imageSmoothingEnabled = i, l.imageSmoothingQuality = t, l.globalAlpha = 1, n.call(u, e);
					}, r.crossOrigin != null && (d.crossOrigin = r.crossOrigin), d.originalSrc = r.backgroundImage, d.src = r.backgroundImage;
				} else n.call(u, e);
			}, i.prototype.makeImage = function() {
				this._bIsPainted && t.call(this, e);
			}, i.prototype.isPainted = function() {
				return this._bIsPainted;
			}, i.prototype.clear = function() {
				this._oContext.clearRect(0, 0, this._elCanvas.width, this._elCanvas.height), this._bIsPainted = !1;
			}, i.prototype.remove = function() {
				this._oContext.clearRect(0, 0, this._elCanvas.width, this._elCanvas.height), this._bIsPainted = !1, this._el.innerHTML = "";
			}, i.prototype.round = function(e) {
				return e && Math.floor(1e3 * e) / 1e3;
			}, i;
		}() : function() {
			var e = function(e, t) {
				this._el = e, this._htOption = t;
			};
			return e.prototype.draw = function(e) {
				var t = this._htOption, n = this._el, r = e.getModuleCount(), i = t.width / r, a = t.height / r;
				i <= 1 && (i = 1), a <= 1 && (a = 1);
				var o = i * r;
				t.heightWithTitle = a * r + t.titleHeight, t.realHeight = t.heightWithTitle + 2 * t.quietZone, t.realWidth = o + 2 * t.quietZone;
				var s = [], c = "", l = Math.round(i * t.dotScale), u = Math.round(a * t.dotScale);
				l < 4 && (u = l = 4);
				var d = t.colorDark, f = t.colorLight;
				if (t.backgroundImage) {
					t.autoColor ? (t.colorDark = "rgba(0, 0, 0, .6);filter:progid:DXImageTransform.Microsoft.Gradient(GradientType=0, StartColorStr='#99000000', EndColorStr='#99000000');", t.colorLight = "rgba(255, 255, 255, .7);filter:progid:DXImageTransform.Microsoft.Gradient(GradientType=0, StartColorStr='#B2FFFFFF', EndColorStr='#B2FFFFFF');") : t.colorLight = "rgba(0,0,0,0)";
					var p = "<div style=\"display:inline-block; z-index:-10;position:absolute;\"><img src=\"" + t.backgroundImage + "\" width=\"" + (t.width + 2 * t.quietZone) + "\" height=\"" + t.realHeight + "\" style=\"opacity:" + t.backgroundImageAlpha + ";filter:alpha(opacity=" + 100 * t.backgroundImageAlpha + "); \"/></div>";
					s.push(p);
				}
				if (t.quietZone && (c = "display:inline-block; width:" + (t.width + 2 * t.quietZone) + "px; height:" + (t.width + 2 * t.quietZone) + "px;background:" + t.quietZoneColor + "; text-align:center;"), s.push("<div style=\"font-size:0;" + c + "\">"), s.push("<table  style=\"font-size:0;border:0;border-collapse:collapse; margin-top:" + t.quietZone + "px;\" border=\"0\" cellspacing=\"0\" cellspadding=\"0\" align=\"center\" valign=\"middle\">"), s.push("<tr height=\"" + t.titleHeight + "\" align=\"center\"><td style=\"border:0;border-collapse:collapse;margin:0;padding:0\" colspan=\"" + r + "\">"), t.title) {
					var m = t.titleColor, h = t.titleFont;
					s.push("<div style=\"width:100%;margin-top:" + t.titleTop + "px;color:" + m + ";font:" + h + ";background:" + t.titleBackgroundColor + "\">" + t.title + "</div>");
				}
				t.subTitle && s.push("<div style=\"width:100%;margin-top:" + (t.subTitleTop - t.titleTop) + "px;color:" + t.subTitleColor + "; font:" + t.subTitleFont + "\">" + t.subTitle + "</div>"), s.push("</td></tr>");
				for (var g = 0; g < r; g++) {
					s.push("<tr style=\"border:0; padding:0; margin:0;\" height=\"7\">");
					for (var _ = 0; _ < r; _++) {
						var v = e.isDark(g, _), y = e.getEye(g, _);
						if (y) {
							v = y.isDark;
							var b = y.type, x = t[b] || t[b.substring(0, 2)] || d;
							s.push("<td style=\"border:0;border-collapse:collapse;padding:0;margin:0;width:" + i + "px;height:" + a + "px;\"><span style=\"width:" + i + "px;height:" + a + "px;background-color:" + (v ? x : f) + ";display:inline-block\"></span></td>");
						} else {
							var S = t.colorDark;
							g == 6 ? (S = t.timing_H || t.timing || d, s.push("<td style=\"border:0;border-collapse:collapse;padding:0;margin:0;width:" + i + "px;height:" + a + "px;background-color:" + (v ? S : f) + ";\"></td>")) : _ == 6 ? (S = t.timing_V || t.timing || d, s.push("<td style=\"border:0;border-collapse:collapse;padding:0;margin:0;width:" + i + "px;height:" + a + "px;background-color:" + (v ? S : f) + ";\"></td>")) : s.push("<td style=\"border:0;border-collapse:collapse;padding:0;margin:0;width:" + i + "px;height:" + a + "px;\"><div style=\"display:inline-block;width:" + l + "px;height:" + u + "px;background-color:" + (v ? S : t.colorLight) + ";\"></div></td>");
						}
					}
					s.push("</tr>");
				}
				if (s.push("</table>"), s.push("</div>"), t.logo) {
					var C = new Image();
					t.crossOrigin != null && (C.crossOrigin = t.crossOrigin), C.src = t.logo;
					var w = t.width / 3.5, T = t.height / 3.5;
					w != T && (w = T), t.logoWidth && (w = t.logoWidth), t.logoHeight && (T = t.logoHeight);
					var E = "position:relative; z-index:1;display:table-cell;top:-" + (t.height / 2 + T / 2 + t.quietZone) + "px;text-align:center; width:" + w + "px; height:" + T + "px;line-height:" + w + "px; vertical-align: middle;";
					t.logoBackgroundTransparent || (E += "background:" + t.logoBackgroundColor), s.push("<div style=\"" + E + "\"><img  src=\"" + t.logo + "\"  style=\"max-width: " + w + "px; max-height: " + T + "px;\" /> <div style=\" display: none; width:1px;margin-left: -1px;\"></div></div>");
				}
				t.onRenderingStart && t.onRenderingStart(t), n.innerHTML = s.join("");
				var D = n.childNodes[0], O = (t.width - D.offsetWidth) / 2, k = (t.heightWithTitle - D.offsetHeight) / 2;
				O > 0 && k > 0 && (D.style.margin = k + "px " + O + "px"), this._htOption.onRenderingEnd && this._htOption.onRenderingEnd(this._htOption, null);
			}, e.prototype.clear = function() {
				this._el.innerHTML = "";
			}, e;
		}();
		d = function(e, t) {
			if (this._htOption = {
				width: 256,
				height: 256,
				typeNumber: 4,
				colorDark: "#000000",
				colorLight: "#ffffff",
				correctLevel: y.H,
				dotScale: 1,
				dotScaleTiming: 1,
				dotScaleTiming_H: u,
				dotScaleTiming_V: u,
				dotScaleA: 1,
				dotScaleAO: u,
				dotScaleAI: u,
				quietZone: 0,
				quietZoneColor: "rgba(0,0,0,0)",
				title: "",
				titleFont: "normal normal bold 16px Arial",
				titleColor: "#000000",
				titleBackgroundColor: "#ffffff",
				titleHeight: 0,
				titleTop: 30,
				subTitle: "",
				subTitleFont: "normal normal normal 14px Arial",
				subTitleColor: "#4F4F4F",
				subTitleTop: 60,
				logo: u,
				logoWidth: u,
				logoHeight: u,
				logoMaxWidth: u,
				logoMaxHeight: u,
				logoBackgroundColor: "#ffffff",
				logoBackgroundTransparent: !1,
				PO: u,
				PI: u,
				PO_TL: u,
				PI_TL: u,
				PO_TR: u,
				PI_TR: u,
				PO_BL: u,
				PI_BL: u,
				AO: u,
				AI: u,
				timing: u,
				timing_H: u,
				timing_V: u,
				backgroundImage: u,
				backgroundImageAlpha: 1,
				autoColor: !1,
				autoColorDark: "rgba(0, 0, 0, .6)",
				autoColorLight: "rgba(255, 255, 255, .7)",
				onRenderingStart: u,
				onRenderingEnd: u,
				version: 0,
				tooltip: !1,
				binary: !1,
				drawer: "canvas",
				crossOrigin: null,
				utf8WithoutBOM: !0
			}, typeof t == "string" && (t = { text: t }), t) for (var n in t) this._htOption[n] = t[n];
			this._htOption.title || this._htOption.subTitle || (this._htOption.titleHeight = 0), (this._htOption.version < 0 || this._htOption.version > 40) && (console.warn("QR Code version '" + this._htOption.version + "' is invalidate, reset to 0"), this._htOption.version = 0), (this._htOption.dotScale < 0 || this._htOption.dotScale > 1) && (console.warn(this._htOption.dotScale + " , is invalidate, dotScale must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScale = 1), (this._htOption.dotScaleTiming < 0 || this._htOption.dotScaleTiming > 1) && (console.warn(this._htOption.dotScaleTiming + " , is invalidate, dotScaleTiming must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScaleTiming = 1), this._htOption.dotScaleTiming_H ? (this._htOption.dotScaleTiming_H < 0 || this._htOption.dotScaleTiming_H > 1) && (console.warn(this._htOption.dotScaleTiming_H + " , is invalidate, dotScaleTiming_H must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScaleTiming_H = 1) : this._htOption.dotScaleTiming_H = this._htOption.dotScaleTiming, this._htOption.dotScaleTiming_V ? (this._htOption.dotScaleTiming_V < 0 || this._htOption.dotScaleTiming_V > 1) && (console.warn(this._htOption.dotScaleTiming_V + " , is invalidate, dotScaleTiming_V must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScaleTiming_V = 1) : this._htOption.dotScaleTiming_V = this._htOption.dotScaleTiming, (this._htOption.dotScaleA < 0 || this._htOption.dotScaleA > 1) && (console.warn(this._htOption.dotScaleA + " , is invalidate, dotScaleA must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScaleA = 1), this._htOption.dotScaleAO ? (this._htOption.dotScaleAO < 0 || this._htOption.dotScaleAO > 1) && (console.warn(this._htOption.dotScaleAO + " , is invalidate, dotScaleAO must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScaleAO = 1) : this._htOption.dotScaleAO = this._htOption.dotScaleA, this._htOption.dotScaleAI ? (this._htOption.dotScaleAI < 0 || this._htOption.dotScaleAI > 1) && (console.warn(this._htOption.dotScaleAI + " , is invalidate, dotScaleAI must greater than 0, less than or equal to 1, now reset to 1. "), this._htOption.dotScaleAI = 1) : this._htOption.dotScaleAI = this._htOption.dotScaleA, (this._htOption.backgroundImageAlpha < 0 || this._htOption.backgroundImageAlpha > 1) && (console.warn(this._htOption.backgroundImageAlpha + " , is invalidate, backgroundImageAlpha must between 0 and 1, now reset to 1. "), this._htOption.backgroundImageAlpha = 1), this._htOption.quietZone || (this._htOption.quietZone = 0), this._htOption.titleHeight || (this._htOption.titleHeight = 0), this._htOption.width = Math.round(this._htOption.width), this._htOption.height = Math.round(this._htOption.height), this._htOption.quietZone = Math.round(this._htOption.quietZone), this._htOption.titleHeight = Math.round(this._htOption.titleHeight), typeof e == "string" && (e = document.getElementById(e)), (!this._htOption.drawer || this._htOption.drawer != "svg" && this._htOption.drawer != "canvas") && (this._htOption.drawer = "canvas"), this._android = s(), this._el = e, this._oQRCode = null, this._htOption._element = e;
			var r = {};
			for (var n in this._htOption) r[n] = this._htOption[n];
			this._oDrawing = new T(this._el, r), this._htOption.text && this.makeCode(this._htOption.text);
		}, d.prototype.makeCode = function(e) {
			this._oQRCode = new r(c(e, this._htOption), this._htOption.correctLevel), this._oQRCode.addData(e, this._htOption.binary, this._htOption.utf8WithoutBOM), this._oQRCode.make(), this._htOption.tooltip && (this._el.title = e), this._oDrawing.draw(this._oQRCode);
		}, d.prototype.makeImage = function() {
			typeof this._oDrawing.makeImage == "function" && (!this._android || this._android >= 3) && this._oDrawing.makeImage();
		}, d.prototype.clear = function() {
			this._oDrawing.remove();
		}, d.prototype.resize = function(e, t) {
			this._oDrawing._htOption.width = e, this._oDrawing._htOption.height = t, this._oDrawing.draw(this._oQRCode);
		}, d.prototype.download = function(e) {
			var t = this._oDrawing.dataURL, n = document.createElement("a");
			if (this._htOption.drawer == "svg") {
				e += ".svg";
				var r = new Blob([t], { type: "text/plain" });
				if (navigator.msSaveBlob) navigator.msSaveBlob(r, e);
				else {
					n.download = e;
					var i = new FileReader();
					i.onload = function() {
						n.href = i.result, n.click();
					}, i.readAsDataURL(r);
				}
			} else if (e += ".png", navigator.msSaveBlob) {
				var a = function(e) {
					var t = atob(e.split(",")[1]), n = e.split(",")[0].split(":")[1].split(";")[0], r = new ArrayBuffer(t.length), i = new Uint8Array(r);
					for (C = 0; C < t.length; C++) i[C] = t.charCodeAt(C);
					return new Blob([r], { type: n });
				}(t);
				navigator.msSaveBlob(a, e);
			} else n.download = e, n.href = t, n.click();
		}, d.prototype.noConflict = function() {
			return m.QRCode === this && (m.QRCode = _), d;
		}, d.CorrectLevel = y, typeof define == "function" && (define.amd || define.cmd) ? define([], function() {
			return d;
		}) : g ? ((g.exports = d).QRCode = d, h.QRCode = d) : m.QRCode = d;
	}).call(this);
});
var s4 = o4("58QMB"), c4 = {}, l4 = BigInt(0), u4 = BigInt(1), d4 = BigInt(2), f4 = BigInt(3), p4 = BigInt(8), m4 = Object.freeze({
	a: l4,
	b: BigInt(7),
	P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: u4,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), h4 = (e, t) => (e + t / d4) / t, g4 = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	splitScalar(e) {
		let { n: t } = m4, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -u4 * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = h4(a * e, t), c = h4(-r * e, t), l = Z(e - s * n - c * i, t), u = Z(-s * r - c * a, t), d = l > o, f = u > o;
		if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalarEndo: Endomorphism failed, k=" + e);
		return {
			k1neg: d,
			k1: l,
			k2neg: f,
			k2: u
		};
	}
}, _4 = 32, v4 = 32, y4 = 32, b4 = 33, x4 = 65;
function S4(e) {
	let { a: t, b: n } = m4;
	return Z(Z(Z(e * e) * e) + t * e + n);
}
var C4 = m4.a === l4, w4 = class extends Error {
	constructor(e) {
		super(e);
	}
};
function T4(e) {
	if (!(e instanceof E4)) throw TypeError("JacobianPoint expected");
}
var E4 = class e {
	constructor(e, t, n) {
		this.x = e, this.y = t, this.z = n;
	}
	static fromAffine(t) {
		if (!(t instanceof n3)) throw TypeError("JacobianPoint#fromAffine: expected Point");
		return t.equals(n3.ZERO) ? e.ZERO : new e(t.x, t.y, u4);
	}
	static toAffineBatch(e) {
		let t = S3(e.map((e) => e.z));
		return e.map((e, n) => e.toAffine(t[n]));
	}
	static normalizeZ(t) {
		return e.toAffineBatch(t).map(e.fromAffine);
	}
	equals(e) {
		T4(e);
		let { x: t, y: n, z: r } = this, { x: i, y: a, z: o } = e, s = Z(r * r), c = Z(o * o), l = Z(t * c), u = Z(i * s), d = Z(Z(n * o) * c), f = Z(Z(a * r) * s);
		return l === u && d === f;
	}
	negate() {
		return new e(this.x, Z(-this.y), this.z);
	}
	double() {
		let { x: t, y: n, z: r } = this, i = Z(t * t), a = Z(n * n), o = Z(a * a), s = t + a, c = Z(d4 * (Z(s * s) - i - o)), l = Z(f4 * i), u = Z(Z(l * l) - d4 * c), d = Z(l * (c - u) - p4 * o), f = Z(d4 * n * r);
		return new e(u, d, f);
	}
	add(t) {
		T4(t);
		let { x: n, y: r, z: i } = this, { x: a, y: o, z: s } = t;
		if (a === l4 || o === l4) return this;
		if (n === l4 || r === l4) return t;
		let c = Z(i * i), l = Z(s * s), u = Z(n * l), d = Z(a * c), f = Z(Z(r * s) * l), p = Z(Z(o * i) * c), m = Z(d - u), h = Z(p - f);
		if (m === l4) return h === l4 ? this.double() : e.ZERO;
		let g = Z(m * m), _ = Z(m * g), v = Z(u * g), y = Z(h * h - _ - d4 * v), b = Z(h * (v - y) - f * _), x = Z(i * s * m);
		return new e(y, b, x);
	}
	subtract(e) {
		return this.add(e.negate());
	}
	multiplyUnsafe(t) {
		let n = e.ZERO;
		if (typeof t == "bigint" && t === l4) return n;
		let r = v3(t);
		if (r === u4) return this;
		if (!C4) {
			let e = n, t = this;
			for (; r > l4;) r & u4 && (e = e.add(t)), t = t.double(), r >>= u4;
			return e;
		}
		let { k1neg: i, k1: a, k2neg: o, k2: s } = g4.splitScalar(r), c = n, l = n, u = this;
		for (; a > l4 || s > l4;) a & u4 && (c = c.add(u)), s & u4 && (l = l.add(u)), u = u.double(), a >>= u4, s >>= u4;
		return i && (c = c.negate()), o && (l = l.negate()), l = new e(Z(l.x * g4.beta), l.y, l.z), c.add(l);
	}
	precomputeWindow(e) {
		let t = C4 ? 128 / e + 1 : 256 / e + 1, n = [], r = this, i = r;
		for (let a = 0; a < t; a++) {
			i = r, n.push(i);
			for (let t = 1; t < 2 ** (e - 1); t++) i = i.add(r), n.push(i);
			r = i.double();
		}
		return n;
	}
	wNAF(t, n) {
		!n && this.equals(e.BASE) && (n = n3.BASE);
		let r = n && n._WINDOW_SIZE || 1;
		if (256 % r) throw Error("Point#wNAF: Invalid precomputation window, must be power of 2");
		let i = n && t3.get(n);
		i || (i = this.precomputeWindow(r), n && r !== 1 && (i = e.normalizeZ(i), t3.set(n, i)));
		let a = e.ZERO, o = e.BASE, s = 1 + (C4 ? 128 / r : 256 / r), c = 2 ** (r - 1), l = BigInt(2 ** r - 1), u = 2 ** r, d = BigInt(r);
		for (let e = 0; e < s; e++) {
			let n = e * c, r = Number(t & l);
			t >>= d, r > c && (r -= u, t += u4);
			let s = n, f = n + Math.abs(r) - 1, p = e % 2 != 0, m = r < 0;
			r === 0 ? o = o.add(e3(p, i[s])) : a = a.add(e3(m, i[f]));
		}
		return {
			p: a,
			f: o
		};
	}
	multiply(t, n) {
		let r = v3(t), i, a;
		if (C4) {
			let { k1neg: t, k1: o, k2neg: s, k2: c } = g4.splitScalar(r), { p: l, f: u } = this.wNAF(o, n), { p: d, f } = this.wNAF(c, n);
			l = e3(t, l), d = e3(s, d), d = new e(Z(d.x * g4.beta), d.y, d.z), i = l.add(d), a = u.add(f);
		} else {
			let { p: e, f: t } = this.wNAF(r, n);
			i = e, a = t;
		}
		return e.normalizeZ([i, a])[0];
	}
	toAffine(t) {
		let { x: n, y: r, z: i } = this, a = this.equals(e.ZERO);
		t ??= a ? p4 : x3(i);
		let o = t, s = Z(o * o), c = Z(s * o), l = Z(n * s), u = Z(r * c), d = Z(i * o);
		if (a) return n3.ZERO;
		if (d !== u4) throw Error("invZ was invalid");
		return new n3(l, u);
	}
};
E4.BASE = new E4(m4.Gx, m4.Gy, u4), E4.ZERO = new E4(l4, u4, l4);
function e3(e, t) {
	let n = t.negate();
	return e ? n : t;
}
var t3 = /* @__PURE__ */ new WeakMap(), n3 = class e {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	_setWindowSize(e) {
		this._WINDOW_SIZE = e, t3.delete(this);
	}
	hasEvenY() {
		return this.y % d4 === l4;
	}
	static fromCompressedHex(t) {
		let n = t.length === 32, r = g3(n ? t : t.subarray(1));
		if (!t6(r)) throw Error("Point is not on curve");
		let i = b3(S4(r)), a = (i & u4) === u4;
		n ? a && (i = Z(-i)) : (t[0] & 1) == 1 !== a && (i = Z(-i));
		let o = new e(r, i);
		return o.assertValidity(), o;
	}
	static fromUncompressedHex(t) {
		let n = g3(t.subarray(1, 33)), r = g3(t.subarray(33, 65)), i = new e(n, r);
		return i.assertValidity(), i;
	}
	static fromHex(e) {
		let t = _3(e), n = t.length, r = t[0];
		if (n === _4 || n === b4 && (r === 2 || r === 3)) return this.fromCompressedHex(t);
		if (n === x4 && r === 4) return this.fromUncompressedHex(t);
		throw Error(`Point.fromHex: received invalid point. Expected 32-${b4} compressed bytes or ${x4} uncompressed bytes, not ${n}`);
	}
	static fromPrivateKey(t) {
		return e.BASE.multiply(r6(t));
	}
	static fromSignature(t, n, r) {
		let { r: i, s: a } = a6(n);
		if (![
			0,
			1,
			2,
			3
		].includes(r)) throw Error("Cannot recover: invalid recovery bit");
		let o = C3(_3(t)), { n: s } = m4, c = r === 2 || r === 3 ? i + s : i, l = x3(c, s), u = Z(-o * l, s), d = Z(a * l, s), f = r & 1 ? "03" : "02", p = e.fromHex(f + d3(c)), m = e.BASE.multiplyAndAddUnsafe(p, u, d);
		if (!m) throw Error("Cannot recover signature: point at infinify");
		return m.assertValidity(), m;
	}
	toRawBytes(e = !1) {
		return h3(this.toHex(e));
	}
	toHex(e = !1) {
		let t = d3(this.x);
		return e ? `${this.hasEvenY() ? "02" : "03"}${t}` : `04${t}${d3(this.y)}`;
	}
	toHexX() {
		return this.toHex(!0).slice(2);
	}
	toRawX() {
		return this.toRawBytes(!0).slice(1);
	}
	assertValidity() {
		let { x: e, y: t } = this;
		if (!t6(e) || !t6(t) || Z(Z(t * t) - S4(e)) !== l4) throw Error("Point is not on elliptic curve");
	}
	equals(e) {
		return this.x === e.x && this.y === e.y;
	}
	negate() {
		return new e(this.x, Z(-this.y));
	}
	double() {
		return E4.fromAffine(this).double().toAffine();
	}
	add(e) {
		return E4.fromAffine(this).add(E4.fromAffine(e)).toAffine();
	}
	subtract(e) {
		return this.add(e.negate());
	}
	multiply(e) {
		return E4.fromAffine(this).multiply(e, this).toAffine();
	}
	multiplyAndAddUnsafe(t, n, r) {
		let i = E4.fromAffine(this), a = n === l4 || n === u4 || this !== e.BASE ? i.multiplyUnsafe(n) : i.multiply(n), o = E4.fromAffine(t).multiplyUnsafe(r), s = a.add(o);
		return s.equals(E4.ZERO) ? void 0 : s.toAffine();
	}
};
n3.BASE = new n3(m4.Gx, m4.Gy), n3.ZERO = new n3(l4, l4);
function r3(e) {
	return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function i3(e) {
	if (e.length < 2 || e[0] !== 2) throw Error(`Invalid signature integer tag: ${l3(e)}`);
	let t = e[1], n = e.subarray(2, t + 2);
	if (!t || n.length !== t) throw Error("Invalid signature integer: wrong length");
	if (n[0] === 0 && n[1] <= 127) throw Error("Invalid signature integer: trailing length");
	return {
		data: g3(n),
		left: e.subarray(t + 2)
	};
}
function a3(e) {
	if (e.length < 2 || e[0] != 48) throw Error(`Invalid signature tag: ${l3(e)}`);
	if (e[1] !== e.length - 2) throw Error("Invalid signature: incorrect length");
	let { data: t, left: n } = i3(e.subarray(2)), { data: r, left: i } = i3(n);
	if (i.length) throw Error(`Invalid signature: left bytes after parsing: ${l3(i)}`);
	return {
		r: t,
		s: r
	};
}
var o3 = class e {
	constructor(e, t) {
		this.r = e, this.s = t, this.assertValidity();
	}
	static fromCompact(t) {
		let n = t instanceof Uint8Array, r = "Signature.fromCompact";
		if (typeof t != "string" && !n) throw TypeError(`${r}: Expected string or Uint8Array`);
		let i = n ? l3(t) : t;
		if (i.length !== 128) throw Error(`${r}: Expected 64-byte hex`);
		return new e(m3(i.slice(0, 64)), m3(i.slice(64, 128)));
	}
	static fromDER(t) {
		let n = t instanceof Uint8Array;
		if (typeof t != "string" && !n) throw TypeError("Signature.fromDER: Expected string or Uint8Array");
		let { r, s: i } = a3(n ? t : h3(t));
		return new e(r, i);
	}
	static fromHex(e) {
		return this.fromDER(e);
	}
	assertValidity() {
		let { r: e, s: t } = this;
		if (!e6(e)) throw Error("Invalid Signature: r must be 0 < r < n");
		if (!e6(t)) throw Error("Invalid Signature: s must be 0 < s < n");
	}
	hasHighS() {
		let e = m4.n >> u4;
		return this.s > e;
	}
	normalizeS() {
		return this.hasHighS() ? new e(this.r, Z(-this.s, m4.n)) : this;
	}
	toDERRawBytes() {
		return h3(this.toDERHex());
	}
	toDERHex() {
		let e = r3(p3(this.s)), t = r3(p3(this.r)), n = e.length / 2, r = t.length / 2, i = p3(n), a = p3(r);
		return `30${p3(r + n + 4)}02${a}${t}02${i}${e}`;
	}
	toRawBytes() {
		return this.toDERRawBytes();
	}
	toHex() {
		return this.toDERHex();
	}
	toCompactRawBytes() {
		return h3(this.toCompactHex());
	}
	toCompactHex() {
		return d3(this.r) + d3(this.s);
	}
};
function s3(...e) {
	if (!e.every((e) => e instanceof Uint8Array)) throw Error("Uint8Array list expected");
	if (e.length === 1) return e[0];
	let t = e.reduce((e, t) => e + t.length, 0), n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var c3 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function l3(e) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	let t = "";
	for (let n = 0; n < e.length; n++) t += c3[e[n]];
	return t;
}
var u3 = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function d3(e) {
	if (typeof e != "bigint") throw Error("Expected bigint");
	if (!(l4 <= e && e < u3)) throw Error("Expected number 0 <= n < 2^256");
	return e.toString(16).padStart(64, "0");
}
function f3(e) {
	let t = h3(d3(e));
	if (t.length !== 32) throw Error("Error: expected 32 bytes");
	return t;
}
function p3(e) {
	let t = e.toString(16);
	return t.length & 1 ? `0${t}` : t;
}
function m3(e) {
	if (typeof e != "string") throw TypeError("hexToNumber: expected string, got " + typeof e);
	return BigInt(`0x${e}`);
}
function h3(e) {
	if (typeof e != "string") throw TypeError("hexToBytes: expected string, got " + typeof e);
	if (e.length % 2) throw Error("hexToBytes: received invalid unpadded hex" + e.length);
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < t.length; n++) {
		let r = n * 2, i = e.slice(r, r + 2), a = Number.parseInt(i, 16);
		if (Number.isNaN(a) || a < 0) throw Error("Invalid byte sequence");
		t[n] = a;
	}
	return t;
}
function g3(e) {
	return m3(l3(e));
}
function _3(e) {
	return e instanceof Uint8Array ? Uint8Array.from(e) : h3(e);
}
function v3(e) {
	if (typeof e == "number" && Number.isSafeInteger(e) && e > 0) return BigInt(e);
	if (typeof e == "bigint" && e6(e)) return e;
	throw TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Z(e, t = m4.P) {
	let n = e % t;
	return n >= l4 ? n : t + n;
}
function y3(e, t) {
	let { P: n } = m4, r = e;
	for (; t-- > l4;) r *= r, r %= n;
	return r;
}
function b3(e) {
	let { P: t } = m4, n = BigInt(6), r = BigInt(11), i = BigInt(22), a = BigInt(23), o = BigInt(44), s = BigInt(88), c = e * e * e % t, l = c * c * e % t, u = y3(y3(y3(l, f4) * l % t, f4) * l % t, d4) * c % t, d = y3(u, r) * u % t, f = y3(d, i) * d % t, p = y3(f, o) * f % t, m = y3(y3(y3(y3(y3(y3(p, s) * p % t, o) * f % t, f4) * l % t, a) * d % t, n) * c % t, d4);
	if (m * m % t !== e) throw Error("Cannot find square root");
	return m;
}
function x3(e, t = m4.P) {
	if (e === l4 || t <= l4) throw Error(`invert: expected positive integers, got n=${e} mod=${t}`);
	let n = Z(e, t), r = t, i = l4, a = u4, o = u4, s = l4;
	for (; n !== l4;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== u4) throw Error("invert: does not exist");
	return Z(i, t);
}
function S3(e, t = m4.P) {
	let n = Array(e.length), r = x3(e.reduce((e, r, i) => r === l4 ? e : (n[i] = e, Z(e * r, t)), u4), t);
	return e.reduceRight((e, r, i) => r === l4 ? e : (n[i] = Z(e * n[i], t), Z(e * r, t)), r), n;
}
function C3(e, t = !1) {
	let n = function(e) {
		let t = e.length * 8 - 256, n = g3(e);
		return t > 0 ? n >> BigInt(t) : n;
	}(e);
	if (t) return n;
	let { n: r } = m4;
	return n >= r ? n - r : n;
}
var w3, T3, E3 = class {
	constructor(e, t) {
		if (this.hashLen = e, this.qByteLen = t, typeof e != "number" || e < 2) throw Error("hashLen must be a number");
		if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
		this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
	}
	hmac(...e) {
		return E6.hmacSha256(this.k, ...e);
	}
	hmacSync(...e) {
		return T3(this.k, ...e);
	}
	checkSync() {
		if (typeof T3 != "function") throw new w4("hmacSha256Sync needs to be set");
	}
	incr() {
		if (this.counter >= 1e3) throw Error("Tried 1,000 k values for sign(), all were invalid");
		this.counter += 1;
	}
	async reseed(e = /* @__PURE__ */ new Uint8Array()) {
		this.k = await this.hmac(this.v, Uint8Array.from([0]), e), this.v = await this.hmac(this.v), e.length !== 0 && (this.k = await this.hmac(this.v, Uint8Array.from([1]), e), this.v = await this.hmac(this.v));
	}
	reseedSync(e = /* @__PURE__ */ new Uint8Array()) {
		this.checkSync(), this.k = this.hmacSync(this.v, Uint8Array.from([0]), e), this.v = this.hmacSync(this.v), e.length !== 0 && (this.k = this.hmacSync(this.v, Uint8Array.from([1]), e), this.v = this.hmacSync(this.v));
	}
	async generate() {
		this.incr();
		let e = 0, t = [];
		for (; e < this.qByteLen;) {
			this.v = await this.hmac(this.v);
			let n = this.v.slice();
			t.push(n), e += this.v.length;
		}
		return s3(...t);
	}
	generateSync() {
		this.checkSync(), this.incr();
		let e = 0, t = [];
		for (; e < this.qByteLen;) {
			this.v = this.hmacSync(this.v);
			let n = this.v.slice();
			t.push(n), e += this.v.length;
		}
		return s3(...t);
	}
};
function e6(e) {
	return l4 < e && e < m4.n;
}
function t6(e) {
	return l4 < e && e < m4.P;
}
function n6(e, t, n, r = !0) {
	let { n: i } = m4, a = C3(e, !0);
	if (!e6(a)) return;
	let o = x3(a, i), s = n3.BASE.multiply(a), c = Z(s.x, i);
	if (c === l4) return;
	let l = Z(o * Z(t + n * c, i), i);
	if (l === l4) return;
	let u = new o3(c, l), d = (s.x === u.r ? 0 : 2) | Number(s.y & u4);
	return r && u.hasHighS() && (u = u.normalizeS(), d ^= 1), {
		sig: u,
		recovery: d
	};
}
function r6(e) {
	let t;
	if (typeof e == "bigint") t = e;
	else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0) t = BigInt(e);
	else if (typeof e == "string") {
		if (e.length !== 64) throw Error("Expected 32 bytes of private key");
		t = m3(e);
	} else if (e instanceof Uint8Array) {
		if (e.length !== v4) throw Error("Expected 32 bytes of private key");
		t = g3(e);
	} else throw TypeError("Expected valid private key");
	if (!e6(t)) throw Error("Expected private key: 0 < key < n");
	return t;
}
function i6(e) {
	return e instanceof n3 ? (e.assertValidity(), e) : n3.fromHex(e);
}
function a6(e) {
	if (e instanceof o3) return e.assertValidity(), e;
	try {
		return o3.fromDER(e);
	} catch {
		return o3.fromCompact(e);
	}
}
function o6(e, t = !1) {
	return n3.fromPrivateKey(e).toRawBytes(t);
}
function s6(e) {
	let t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
	return t ? r === b4 || r === x4 : n ? r === 66 || r === 130 : e instanceof n3;
}
function c6(e, t, n = !1) {
	if (s6(e)) throw TypeError("getSharedSecret: first arg must be private key");
	if (!s6(t)) throw TypeError("getSharedSecret: second arg must be public key");
	let r = i6(t);
	return r.assertValidity(), r.multiply(r6(e)).toRawBytes(n);
}
function l6(e) {
	return g3(e.length > _4 ? e.slice(0, _4) : e);
}
function u6(e) {
	return f3(e);
}
function d6(e, t, n) {
	if (e == null) throw Error(`sign: expected valid message hash, not "${e}"`);
	let r = _3(e), i = r6(t), a = [u6(i), function(e) {
		let t = l6(e), n = Z(t, m4.n);
		return u6(n < l4 ? t : n);
	}(r)];
	if (n != null) {
		n === !0 && (n = E6.randomBytes(_4));
		let e = _3(n);
		if (e.length !== _4) throw Error(`sign: Expected ${_4} bytes of extra data`);
		a.push(e);
	}
	return {
		seed: s3(...a),
		m: l6(r),
		d: i
	};
}
function f6(e, t, n = {}) {
	let { seed: r, m: i, d: a } = d6(e, t, n.extraEntropy), o = new E3(y4, v4), s;
	for (o.reseedSync(r); !(s = n6(o.generateSync(), i, a, n.canonical));) o.reseedSync();
	return function(e, t) {
		let { sig: n, recovery: r } = e, { der: i, recovered: a } = Object.assign({
			canonical: !0,
			der: !0
		}, t), o = i ? n.toDERRawBytes() : n.toCompactRawBytes();
		return a ? [o, r] : o;
	}(s, n);
}
var p6 = { strict: !0 };
function m6(e, t, n, r = p6) {
	let i;
	try {
		i = a6(e), t = _3(t);
	} catch {
		return !1;
	}
	let { r: a, s: o } = i;
	if (r.strict && i.hasHighS()) return !1;
	let s = C3(t), c;
	try {
		c = i6(n);
	} catch {
		return !1;
	}
	let { n: l } = m4, u = x3(o, l), d = Z(s * u, l), f = Z(a * u, l), p = n3.BASE.multiplyAndAddUnsafe(c, d, f);
	return p ? Z(p.x, l) === a : !1;
}
function h6(e) {
	return Z(g3(e), m4.n);
}
var g6 = class e {
	constructor(e, t) {
		this.r = e, this.s = t, this.assertValidity();
	}
	static fromHex(t) {
		let n = _3(t);
		if (n.length !== 64) throw TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
		let r = g3(n.subarray(0, 32)), i = g3(n.subarray(32, 64));
		return new e(r, i);
	}
	assertValidity() {
		let { r: e, s: t } = this;
		if (!t6(e) || !e6(t)) throw Error("Invalid signature");
	}
	toHex() {
		return d3(this.r) + d3(this.s);
	}
	toRawBytes() {
		return h3(this.toHex());
	}
}, _6 = class {
	constructor(e, t, n = E6.randomBytes()) {
		if (e == null) throw TypeError(`sign: Expected valid message, not "${e}"`);
		this.m = _3(e);
		let { x: r, scalar: i } = this.getScalar(r6(t));
		if (this.px = r, this.d = i, this.rand = _3(n), this.rand.length !== 32) throw TypeError("sign: Expected 32 bytes of aux randomness");
	}
	getScalar(e) {
		let t = n3.fromPrivateKey(e);
		return {
			point: t,
			scalar: t.hasEvenY() ? e : m4.n - e,
			x: t.toRawX()
		};
	}
	initNonce(e, t) {
		return f3(e ^ g3(t));
	}
	finalizeNonce(e) {
		let t = Z(g3(e), m4.n);
		if (t === l4) throw Error("sign: Creation of signature failed. k is zero");
		let { point: n, x: r, scalar: i } = this.getScalar(t);
		return {
			R: n,
			rx: r,
			k: i
		};
	}
	finalizeSig(e, t, n, r) {
		return new g6(e.x, Z(t + n * r, m4.n)).toRawBytes();
	}
	error() {
		throw Error("sign: Invalid signature produced");
	}
	async calc() {
		let { m: e, d: t, px: n, rand: r } = this, i = E6.taggedHash, a = this.initNonce(t, await i(w6.aux, r)), { R: o, rx: s, k: c } = this.finalizeNonce(await i(w6.nonce, a, n, e)), l = h6(await i(w6.challenge, s, n, e)), u = this.finalizeSig(o, c, l, t);
		return await b6(u, e, n) || this.error(), u;
	}
	calcSync() {
		let { m: e, d: t, px: n, rand: r } = this, i = E6.taggedHashSync, a = this.initNonce(t, i(w6.aux, r)), { R: o, rx: s, k: c } = this.finalizeNonce(i(w6.nonce, a, n, e)), l = h6(i(w6.challenge, s, n, e)), u = this.finalizeSig(o, c, l, t);
		return x6(u, e, n) || this.error(), u;
	}
};
function v6(e, t, n) {
	let r = e instanceof g6, i = r ? e : g6.fromHex(e);
	return r && i.assertValidity(), {
		...i,
		m: _3(t),
		P: i6(n)
	};
}
function y6(e, t, n, r) {
	let i = n3.BASE.multiplyAndAddUnsafe(t, r6(n), Z(-r, m4.n));
	return !(!i || !i.hasEvenY() || i.x !== e);
}
async function b6(e, t, n) {
	try {
		let { r, s: i, m: a, P: o } = v6(e, t, n);
		return y6(r, o, i, h6(await E6.taggedHash(w6.challenge, f3(r), o.toRawX(), a)));
	} catch {
		return !1;
	}
}
function x6(e, t, n) {
	try {
		let { r, s: i, m: a, P: o } = v6(e, t, n);
		return y6(r, o, i, h6(E6.taggedHashSync(w6.challenge, f3(r), o.toRawX(), a)));
	} catch (e) {
		if (e instanceof w4) throw e;
		return !1;
	}
}
var S6 = {
	Signature: g6,
	getPublicKey: function(e) {
		return n3.fromPrivateKey(e).toRawX();
	},
	sign: async function(e, t, n) {
		return new _6(e, t, n).calc();
	},
	verify: b6,
	signSync: function(e, t, n) {
		return new _6(e, t, n).calcSync();
	},
	verifySync: x6
};
n3.BASE._setWindowSize(8);
var C6 = {
	node: c4,
	web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, w6 = {
	challenge: "BIP0340/challenge",
	aux: "BIP0340/aux",
	nonce: "BIP0340/nonce"
}, T6 = {}, E6 = {
	bytesToHex: l3,
	hexToBytes: h3,
	concatBytes: s3,
	mod: Z,
	invert: x3,
	isValidPrivateKey(e) {
		try {
			return r6(e), !0;
		} catch {
			return !1;
		}
	},
	_bigintTo32Bytes: f3,
	_normalizePrivateKey: r6,
	hashToPrivateKey: (e) => {
		if ((e = _3(e)).length < 40 || e.length > 1024) throw Error("Expected valid bytes of private key as per FIPS 186");
		return f3(Z(g3(e), m4.n - u4) + u4);
	},
	randomBytes: (e = 32) => {
		if (C6.web) return C6.web.getRandomValues(new Uint8Array(e));
		if (C6.node) {
			let { randomBytes: t } = C6.node;
			return Uint8Array.from(t(e));
		}
		throw Error("The environment doesn't have randomBytes function");
	},
	randomPrivateKey: () => E6.hashToPrivateKey(E6.randomBytes(40)),
	precompute(e = 8, t = n3.BASE) {
		let n = t === n3.BASE ? t : new n3(t.x, t.y);
		return n._setWindowSize(e), n.multiply(f4), n;
	},
	sha256: async (...e) => {
		if (C6.web) {
			let t = await C6.web.subtle.digest("SHA-256", s3(...e));
			return new Uint8Array(t);
		}
		if (C6.node) {
			let { createHash: t } = C6.node, n = t("sha256");
			return e.forEach((e) => n.update(e)), Uint8Array.from(n.digest());
		}
		throw Error("The environment doesn't have sha256 function");
	},
	hmacSha256: async (e, ...t) => {
		if (C6.web) {
			let n = await C6.web.subtle.importKey("raw", e, {
				name: "HMAC",
				hash: { name: "SHA-256" }
			}, !1, ["sign"]), r = s3(...t), i = await C6.web.subtle.sign("HMAC", n, r);
			return new Uint8Array(i);
		}
		if (C6.node) {
			let { createHmac: n } = C6.node, r = n("sha256", e);
			return t.forEach((e) => r.update(e)), Uint8Array.from(r.digest());
		}
		throw Error("The environment doesn't have hmac-sha256 function");
	},
	sha256Sync: void 0,
	hmacSha256Sync: void 0,
	taggedHash: async (e, ...t) => {
		let n = T6[e];
		if (n === void 0) {
			let t = await E6.sha256(Uint8Array.from(e, (e) => e.charCodeAt(0)));
			n = s3(t, t), T6[e] = n;
		}
		return E6.sha256(n, ...t);
	},
	taggedHashSync: (e, ...t) => {
		if (typeof w3 != "function") throw new w4("sha256Sync is undefined, you need to set it");
		let n = T6[e];
		if (n === void 0) {
			let t = w3(Uint8Array.from(e, (e) => e.charCodeAt(0)));
			n = s3(t, t), T6[e] = n;
		}
		return w3(n, ...t);
	},
	_JacobianPoint: E4
};
Object.defineProperties(E6, {
	sha256Sync: {
		configurable: !1,
		get() {
			return w3;
		},
		set(e) {
			w3 ||= e;
		}
	},
	hmacSha256Sync: {
		configurable: !1,
		get() {
			return T3;
		},
		set(e) {
			T3 ||= e;
		}
	}
});
var eb = {};
Object.defineProperty(eb, "__esModule", { value: !0 }), eb.sha224 = eb.sha256 = void 0;
var tb = {};
Object.defineProperty(tb, "__esModule", { value: !0 }), tb.SHA2 = void 0;
var nb = {};
Object.defineProperty(nb, "__esModule", { value: !0 }), nb.output = nb.exists = nb.hash = nb.bytes = nb.bool = nb.number = void 0;
function rb(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
nb.number = rb;
function ib(e) {
	if (typeof e != "boolean") throw Error(`Expected boolean, not ${e}`);
}
nb.bool = ib;
function ab(e, ...t) {
	if (!(e instanceof Uint8Array)) throw TypeError("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
nb.bytes = ab;
function ob(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
	rb(e.outputLen), rb(e.blockLen);
}
nb.hash = ob;
function sb(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
nb.exists = sb;
function cb(e, t) {
	ab(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
nb.output = cb, nb.default = {
	number: rb,
	bool: ib,
	bytes: ab,
	hash: ob,
	exists: sb,
	output: cb
};
var Q = {};
Object.defineProperty(Q, "__esModule", { value: !0 }), Q.randomBytes = Q.wrapConstructorWithOpts = Q.wrapConstructor = Q.checkOpts = Q.Hash = Q.concatBytes = Q.toBytes = Q.utf8ToBytes = Q.asyncLoop = Q.nextTick = Q.hexToBytes = Q.bytesToHex = Q.isLE = Q.rotr = Q.createView = Q.u32 = Q.u8 = void 0;
var lb = {};
if (Object.defineProperty(lb, "__esModule", { value: !0 }), lb.crypto = void 0, lb.crypto = {
	node: void 0,
	web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Q.u8 = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength), Q.u32 = (e) => new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)), Q.createView = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Q.rotr = (e, t) => e << 32 - t | e >>> t, Q.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, !Q.isLE) throw Error("Non little-endian hardware is not supported");
var ub = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
Q.bytesToHex = function(e) {
	if (!(e instanceof Uint8Array)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += ub[e[n]];
	return t;
}, Q.hexToBytes = function(e) {
	if (typeof e != "string") throw TypeError("hexToBytes: expected string, got " + typeof e);
	if (e.length % 2) throw Error("hexToBytes: received invalid unpadded hex");
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < t.length; n++) {
		let r = n * 2, i = e.slice(r, r + 2), a = Number.parseInt(i, 16);
		if (Number.isNaN(a) || a < 0) throw Error("Invalid byte sequence");
		t[n] = a;
	}
	return t;
}, Q.nextTick = async () => {}, Q.asyncLoop = async function(e, t, n) {
	let r = Date.now();
	for (let i = 0; i < e; i++) {
		n(i);
		let e = Date.now() - r;
		e >= 0 && e < t || (await (0, Q.nextTick)(), r += e);
	}
};
function db(e) {
	if (typeof e != "string") throw TypeError(`utf8ToBytes expected string, got ${typeof e}`);
	return new TextEncoder().encode(e);
}
Q.utf8ToBytes = db;
function fb(e) {
	if (typeof e == "string" && (e = db(e)), !(e instanceof Uint8Array)) throw TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
	return e;
}
Q.toBytes = fb, Q.concatBytes = function(...e) {
	if (!e.every((e) => e instanceof Uint8Array)) throw Error("Uint8Array list expected");
	if (e.length === 1) return e[0];
	let t = e.reduce((e, t) => e + t.length, 0), n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}, Q.Hash = class {
	clone() {
		return this._cloneInto();
	}
};
var pb = (e) => Object.prototype.toString.call(e) === "[object Object]" && e.constructor === Object;
Q.checkOpts = function(e, t) {
	if (t !== void 0 && (typeof t != "object" || !pb(t))) throw TypeError("Options should be object or undefined");
	return Object.assign(e, t);
}, Q.wrapConstructor = function(e) {
	let t = (t) => e().update(fb(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}, Q.wrapConstructorWithOpts = function(e) {
	let t = (t, n) => e(n).update(fb(t)).digest(), n = e({});
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}, Q.randomBytes = function(e = 32) {
	if (lb.crypto.web) return lb.crypto.web.getRandomValues(new Uint8Array(e));
	if (lb.crypto.node) return new Uint8Array(lb.crypto.node.randomBytes(e).buffer);
	throw Error("The environment doesn't have randomBytes function");
};
function mb(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
tb.SHA2 = class extends Q.Hash {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = (0, Q.createView)(this.buffer);
	}
	update(e) {
		nb.default.exists(this);
		let { view: t, buffer: n, blockLen: r } = this;
		e = (0, Q.toBytes)(e);
		let i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = (0, Q.createView)(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		nb.default.exists(this), nb.default.output(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		mb(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = (0, Q.createView)(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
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
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
};
var hb = (e, t, n) => e & t ^ ~e & n, gb = (e, t, n) => e & t ^ e & n ^ t & n, _b = new Uint32Array([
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
]), vb = new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), yb = /* @__PURE__ */ new Uint32Array(64), bb = class extends tb.SHA2 {
	constructor() {
		super(64, 32, 8, !1), this.A = vb[0] | 0, this.B = vb[1] | 0, this.C = vb[2] | 0, this.D = vb[3] | 0, this.E = vb[4] | 0, this.F = vb[5] | 0, this.G = vb[6] | 0, this.H = vb[7] | 0;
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
		for (let n = 0; n < 16; n++, t += 4) yb[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = yb[e - 15], n = yb[e - 2], r = (0, Q.rotr)(t, 7) ^ (0, Q.rotr)(t, 18) ^ t >>> 3, i = (0, Q.rotr)(n, 17) ^ (0, Q.rotr)(n, 19) ^ n >>> 10;
			yb[e] = i + yb[e - 7] + r + yb[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = (0, Q.rotr)(o, 6) ^ (0, Q.rotr)(o, 11) ^ (0, Q.rotr)(o, 25), u = l + t + hb(o, s, c) + _b[e] + yb[e] | 0, d = ((0, Q.rotr)(n, 2) ^ (0, Q.rotr)(n, 13) ^ (0, Q.rotr)(n, 22)) + gb(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		yb.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, xb = class extends bb {
	constructor() {
		super(), this.A = -0x3efa6128, this.B = 914150663, this.C = 812702999, this.D = -0x8f1a6c7, this.E = -4191439, this.F = 0x68581511, this.G = 0x64f98fa7, this.H = -0x4105b05c, this.outputLen = 28;
	}
};
eb.sha256 = (0, Q.wrapConstructor)(() => new bb()), eb.sha224 = (0, Q.wrapConstructor)(() => new xb());
function Sb(e) {
	if (!Number.isSafeInteger(e)) throw Error(`Wrong integer: ${e}`);
}
function Cb(...e) {
	let t = (e, t) => (n) => e(t(n));
	return {
		encode: Array.from(e).reverse().reduce((e, n) => e ? t(e, n.encode) : n.encode, void 0),
		decode: e.reduce((e, n) => e ? t(e, n.decode) : n.decode, void 0)
	};
}
function wb(e) {
	return {
		encode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("alphabet.encode input should be an array of numbers");
			return t.map((t) => {
				if (Sb(t), t < 0 || t >= e.length) throw Error(`Digit index outside alphabet: ${t} (alphabet: ${e.length})`);
				return e[t];
			});
		},
		decode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "string") throw Error("alphabet.decode input should be array of strings");
			return t.map((t) => {
				if (typeof t != "string") throw Error(`alphabet.decode: not string element=${t}`);
				let n = e.indexOf(t);
				if (n === -1) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
				return n;
			});
		}
	};
}
function Tb(e = "") {
	if (typeof e != "string") throw Error("join separator should be string");
	return {
		encode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "string") throw Error("join.encode input should be array of strings");
			for (let e of t) if (typeof e != "string") throw Error(`join.encode: non-string input=${e}`);
			return t.join(e);
		},
		decode: (t) => {
			if (typeof t != "string") throw Error("join.decode input should be string");
			return t.split(e);
		}
	};
}
function Eb(e, t = "=") {
	if (Sb(e), typeof t != "string") throw Error("padding chr should be string");
	return {
		encode(n) {
			if (!Array.isArray(n) || n.length && typeof n[0] != "string") throw Error("padding.encode input should be array of strings");
			for (let e of n) if (typeof e != "string") throw Error(`padding.encode: non-string input=${e}`);
			for (; n.length * e % 8;) n.push(t);
			return n;
		},
		decode(n) {
			if (!Array.isArray(n) || n.length && typeof n[0] != "string") throw Error("padding.encode input should be array of strings");
			for (let e of n) if (typeof e != "string") throw Error(`padding.decode: non-string input=${e}`);
			let r = n.length;
			if (r * e % 8) throw Error("Invalid padding: string should have whole number of bytes");
			for (; r > 0 && n[r - 1] === t; r--) if (!((r - 1) * e % 8)) throw Error("Invalid padding: string has too much padding");
			return n.slice(0, r);
		}
	};
}
function e8(e) {
	if (typeof e != "function") throw Error("normalize fn should be function");
	return {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
function t8(e, t, n) {
	if (t < 2) throw Error(`convertRadix: wrong from=${t}, base cannot be less than 2`);
	if (n < 2) throw Error(`convertRadix: wrong to=${n}, base cannot be less than 2`);
	if (!Array.isArray(e)) throw Error("convertRadix: data should be array");
	if (!e.length) return [];
	let r = 0, i = [], a = Array.from(e);
	for (a.forEach((e) => {
		if (Sb(e), e < 0 || e >= t) throw Error(`Wrong integer: ${e}`);
	});;) {
		let e = 0, o = !0;
		for (let i = r; i < a.length; i++) {
			let s = a[i], c = t * e + s;
			if (!Number.isSafeInteger(c) || t * e / t !== e || c - s !== t * e || (e = c % n, a[i] = Math.floor(c / n), !Number.isSafeInteger(a[i]) || a[i] * n + e !== c)) throw Error("convertRadix: carry overflow");
			o && (a[i] ? o = !1 : r = i);
		}
		if (i.push(e), o) break;
	}
	for (let t = 0; t < e.length - 1 && e[t] === 0; t++) i.push(0);
	return i.reverse();
}
var n8 = (e, t) => t ? n8(t, e % t) : e, r8 = (e, t) => e + (t - n8(e, t));
function i8(e, t, n, r) {
	if (!Array.isArray(e)) throw Error("convertRadix2: data should be array");
	if (t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (r8(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${r8(t, n)}`);
	let i = 0, a = 0, o = 2 ** n - 1, s = [];
	for (let r of e) {
		if (Sb(r), r >= 2 ** t) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) s.push((i >> a - n & o) >>> 0);
		i &= 2 ** a - 1;
	}
	if (i = i << n - a & o, !r && a >= t) throw Error("Excess padding");
	if (!r && i) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && s.push(i >>> 0), s;
}
function a8(e) {
	return Sb(e), {
		encode: (t) => {
			if (!(t instanceof Uint8Array)) throw Error("radix.encode input should be Uint8Array");
			return t8(Array.from(t), 256, e);
		},
		decode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("radix.decode input should be array of strings");
			return Uint8Array.from(t8(t, e, 256));
		}
	};
}
function o8(e, t = !1) {
	if (Sb(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (r8(8, e) > 32 || r8(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!(n instanceof Uint8Array)) throw Error("radix2.encode input should be Uint8Array");
			return i8(Array.from(n), 8, e, !t);
		},
		decode: (n) => {
			if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("radix2.decode input should be array of strings");
			return Uint8Array.from(i8(n, e, 8, t));
		}
	};
}
function s8(e) {
	if (typeof e != "function") throw Error("unsafeWrapper fn should be function");
	return function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
function c8(e, t) {
	if (Sb(e), typeof t != "function") throw Error("checksum fn should be function");
	return {
		encode(n) {
			if (!(n instanceof Uint8Array)) throw Error("checksum.encode: input should be Uint8Array");
			let r = t(n).slice(0, e), i = new Uint8Array(n.length + e);
			return i.set(n), i.set(r, n.length), i;
		},
		decode(n) {
			if (!(n instanceof Uint8Array)) throw Error("checksum.decode: input should be Uint8Array");
			let r = n.slice(0, -e), i = t(r).slice(0, e), a = n.slice(-e);
			for (let t = 0; t < e; t++) if (i[t] !== a[t]) throw Error("Invalid checksum");
			return r;
		}
	};
}
var l8 = {
	alphabet: wb,
	chain: Cb,
	checksum: c8,
	radix: a8,
	radix2: o8,
	join: Tb,
	padding: Eb
}, u8 = Cb(o8(4), wb("0123456789ABCDEF"), Tb("")), d8 = Cb(o8(5), wb("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), Eb(5), Tb(""));
Cb(o8(5), wb("0123456789ABCDEFGHIJKLMNOPQRSTUV"), Eb(5), Tb("")), Cb(o8(5), wb("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), Tb(""), e8((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")));
var f8 = Cb(o8(6), wb("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), Eb(6), Tb("")), p8 = Cb(o8(6), wb("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), Eb(6), Tb("")), m8 = (e) => Cb(a8(58), wb(e), Tb("")), h8 = m8("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz");
m8("123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"), m8("rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz");
var g8 = [
	0,
	2,
	3,
	5,
	6,
	7,
	9,
	10,
	11
], _8 = {
	encode(e) {
		let t = "";
		for (let n = 0; n < e.length; n += 8) {
			let r = e.subarray(n, n + 8);
			t += h8.encode(r).padStart(g8[r.length], "1");
		}
		return t;
	},
	decode(e) {
		let t = [];
		for (let n = 0; n < e.length; n += 11) {
			let r = e.slice(n, n + 11), i = g8.indexOf(r.length), a = h8.decode(r);
			for (let e = 0; e < a.length - i; e++) if (a[e] !== 0) throw Error("base58xmr: wrong padding");
			t = t.concat(Array.from(a.slice(a.length - i)));
		}
		return Uint8Array.from(t);
	}
}, v8 = (e) => Cb(c8(4, (t) => e(e(t))), h8), y8 = Cb(wb("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), Tb("")), b8 = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function x8(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < b8.length; e++) (t >> e & 1) == 1 && (n ^= b8[e]);
	return n;
}
function S8(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = x8(i) ^ n >> 5;
	}
	i = x8(i);
	for (let t = 0; t < r; t++) i = x8(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = x8(i) ^ e;
	for (let e = 0; e < 6; e++) i = x8(i);
	return i ^= n, y8.encode(i8([i % 2 ** 30], 30, 5, !1));
}
function C8(e) {
	let t = e === "bech32" ? 1 : 734539939, n = o8(5), r = n.decode, i = n.encode, a = s8(r);
	function o(e, n = 90) {
		if (typeof e != "string") throw Error(`bech32.decode input should be string, not ${typeof e}`);
		if (e.length < 8 || n !== !1 && e.length > n) throw TypeError(`Wrong string length: ${e.length} (${e}). Expected (8..${n})`);
		let r = e.toLowerCase();
		if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		e = r;
		let i = e.lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let a = e.slice(0, i), o = e.slice(i + 1);
		if (o.length < 6) throw Error("Data must be at least 6 characters long");
		let s = y8.decode(o).slice(0, -6), c = S8(a, s, t);
		if (!o.endsWith(c)) throw Error(`Invalid checksum in ${e}: expected "${c}"`);
		return {
			prefix: a,
			words: s
		};
	}
	return {
		encode: function(e, n, r = 90) {
			if (typeof e != "string") throw Error(`bech32.encode prefix should be string, not ${typeof e}`);
			if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error(`bech32.encode words should be array of numbers, not ${typeof n}`);
			let i = e.length + 7 + n.length;
			if (r !== !1 && i > r) throw TypeError(`Length ${i} exceeds limit ${r}`);
			return e = e.toLowerCase(), `${e}1${y8.encode(n)}${S8(e, n, t)}`;
		},
		decode: o,
		decodeToBytes: function(e) {
			let { prefix: t, words: n } = o(e, !1);
			return {
				prefix: t,
				words: n,
				bytes: r(n)
			};
		},
		decodeUnsafe: s8(o),
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var w8 = C8("bech32");
C8("bech32m");
var T8 = {
	utf8: {
		encode: (e) => new TextDecoder().decode(e),
		decode: (e) => new TextEncoder().encode(e)
	},
	hex: Cb(o8(4), wb("0123456789abcdef"), Tb(""), e8((e) => {
		if (typeof e != "string" || e.length % 2) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
		return e.toLowerCase();
	})),
	base16: u8,
	base32: d8,
	base64: f8,
	base64url: p8,
	base58: h8,
	base58xmr: _8
};
`${Object.keys(T8).join(", ")}`;
var E8 = {};
Object.defineProperty(E8, "__esModule", { value: !0 }), E8.wordlist = void 0, E8.wordlist = "abandon\nability\nable\nabout\nabove\nabsent\nabsorb\nabstract\nabsurd\nabuse\naccess\naccident\naccount\naccuse\nachieve\nacid\nacoustic\nacquire\nacross\nact\naction\nactor\nactress\nactual\nadapt\nadd\naddict\naddress\nadjust\nadmit\nadult\nadvance\nadvice\naerobic\naffair\nafford\nafraid\nagain\nage\nagent\nagree\nahead\naim\nair\nairport\naisle\nalarm\nalbum\nalcohol\nalert\nalien\nall\nalley\nallow\nalmost\nalone\nalpha\nalready\nalso\nalter\nalways\namateur\namazing\namong\namount\namused\nanalyst\nanchor\nancient\nanger\nangle\nangry\nanimal\nankle\nannounce\nannual\nanother\nanswer\nantenna\nantique\nanxiety\nany\napart\napology\nappear\napple\napprove\napril\narch\narctic\narea\narena\nargue\narm\narmed\narmor\narmy\naround\narrange\narrest\narrive\narrow\nart\nartefact\nartist\nartwork\nask\naspect\nassault\nasset\nassist\nassume\nasthma\nathlete\natom\nattack\nattend\nattitude\nattract\nauction\naudit\naugust\naunt\nauthor\nauto\nautumn\naverage\navocado\navoid\nawake\naware\naway\nawesome\nawful\nawkward\naxis\nbaby\nbachelor\nbacon\nbadge\nbag\nbalance\nbalcony\nball\nbamboo\nbanana\nbanner\nbar\nbarely\nbargain\nbarrel\nbase\nbasic\nbasket\nbattle\nbeach\nbean\nbeauty\nbecause\nbecome\nbeef\nbefore\nbegin\nbehave\nbehind\nbelieve\nbelow\nbelt\nbench\nbenefit\nbest\nbetray\nbetter\nbetween\nbeyond\nbicycle\nbid\nbike\nbind\nbiology\nbird\nbirth\nbitter\nblack\nblade\nblame\nblanket\nblast\nbleak\nbless\nblind\nblood\nblossom\nblouse\nblue\nblur\nblush\nboard\nboat\nbody\nboil\nbomb\nbone\nbonus\nbook\nboost\nborder\nboring\nborrow\nboss\nbottom\nbounce\nbox\nboy\nbracket\nbrain\nbrand\nbrass\nbrave\nbread\nbreeze\nbrick\nbridge\nbrief\nbright\nbring\nbrisk\nbroccoli\nbroken\nbronze\nbroom\nbrother\nbrown\nbrush\nbubble\nbuddy\nbudget\nbuffalo\nbuild\nbulb\nbulk\nbullet\nbundle\nbunker\nburden\nburger\nburst\nbus\nbusiness\nbusy\nbutter\nbuyer\nbuzz\ncabbage\ncabin\ncable\ncactus\ncage\ncake\ncall\ncalm\ncamera\ncamp\ncan\ncanal\ncancel\ncandy\ncannon\ncanoe\ncanvas\ncanyon\ncapable\ncapital\ncaptain\ncar\ncarbon\ncard\ncargo\ncarpet\ncarry\ncart\ncase\ncash\ncasino\ncastle\ncasual\ncat\ncatalog\ncatch\ncategory\ncattle\ncaught\ncause\ncaution\ncave\nceiling\ncelery\ncement\ncensus\ncentury\ncereal\ncertain\nchair\nchalk\nchampion\nchange\nchaos\nchapter\ncharge\nchase\nchat\ncheap\ncheck\ncheese\nchef\ncherry\nchest\nchicken\nchief\nchild\nchimney\nchoice\nchoose\nchronic\nchuckle\nchunk\nchurn\ncigar\ncinnamon\ncircle\ncitizen\ncity\ncivil\nclaim\nclap\nclarify\nclaw\nclay\nclean\nclerk\nclever\nclick\nclient\ncliff\nclimb\nclinic\nclip\nclock\nclog\nclose\ncloth\ncloud\nclown\nclub\nclump\ncluster\nclutch\ncoach\ncoast\ncoconut\ncode\ncoffee\ncoil\ncoin\ncollect\ncolor\ncolumn\ncombine\ncome\ncomfort\ncomic\ncommon\ncompany\nconcert\nconduct\nconfirm\ncongress\nconnect\nconsider\ncontrol\nconvince\ncook\ncool\ncopper\ncopy\ncoral\ncore\ncorn\ncorrect\ncost\ncotton\ncouch\ncountry\ncouple\ncourse\ncousin\ncover\ncoyote\ncrack\ncradle\ncraft\ncram\ncrane\ncrash\ncrater\ncrawl\ncrazy\ncream\ncredit\ncreek\ncrew\ncricket\ncrime\ncrisp\ncritic\ncrop\ncross\ncrouch\ncrowd\ncrucial\ncruel\ncruise\ncrumble\ncrunch\ncrush\ncry\ncrystal\ncube\nculture\ncup\ncupboard\ncurious\ncurrent\ncurtain\ncurve\ncushion\ncustom\ncute\ncycle\ndad\ndamage\ndamp\ndance\ndanger\ndaring\ndash\ndaughter\ndawn\nday\ndeal\ndebate\ndebris\ndecade\ndecember\ndecide\ndecline\ndecorate\ndecrease\ndeer\ndefense\ndefine\ndefy\ndegree\ndelay\ndeliver\ndemand\ndemise\ndenial\ndentist\ndeny\ndepart\ndepend\ndeposit\ndepth\ndeputy\nderive\ndescribe\ndesert\ndesign\ndesk\ndespair\ndestroy\ndetail\ndetect\ndevelop\ndevice\ndevote\ndiagram\ndial\ndiamond\ndiary\ndice\ndiesel\ndiet\ndiffer\ndigital\ndignity\ndilemma\ndinner\ndinosaur\ndirect\ndirt\ndisagree\ndiscover\ndisease\ndish\ndismiss\ndisorder\ndisplay\ndistance\ndivert\ndivide\ndivorce\ndizzy\ndoctor\ndocument\ndog\ndoll\ndolphin\ndomain\ndonate\ndonkey\ndonor\ndoor\ndose\ndouble\ndove\ndraft\ndragon\ndrama\ndrastic\ndraw\ndream\ndress\ndrift\ndrill\ndrink\ndrip\ndrive\ndrop\ndrum\ndry\nduck\ndumb\ndune\nduring\ndust\ndutch\nduty\ndwarf\ndynamic\neager\neagle\nearly\nearn\nearth\neasily\neast\neasy\necho\necology\neconomy\nedge\nedit\neducate\neffort\negg\neight\neither\nelbow\nelder\nelectric\nelegant\nelement\nelephant\nelevator\nelite\nelse\nembark\nembody\nembrace\nemerge\nemotion\nemploy\nempower\nempty\nenable\nenact\nend\nendless\nendorse\nenemy\nenergy\nenforce\nengage\nengine\nenhance\nenjoy\nenlist\nenough\nenrich\nenroll\nensure\nenter\nentire\nentry\nenvelope\nepisode\nequal\nequip\nera\nerase\nerode\nerosion\nerror\nerupt\nescape\nessay\nessence\nestate\neternal\nethics\nevidence\nevil\nevoke\nevolve\nexact\nexample\nexcess\nexchange\nexcite\nexclude\nexcuse\nexecute\nexercise\nexhaust\nexhibit\nexile\nexist\nexit\nexotic\nexpand\nexpect\nexpire\nexplain\nexpose\nexpress\nextend\nextra\neye\neyebrow\nfabric\nface\nfaculty\nfade\nfaint\nfaith\nfall\nfalse\nfame\nfamily\nfamous\nfan\nfancy\nfantasy\nfarm\nfashion\nfat\nfatal\nfather\nfatigue\nfault\nfavorite\nfeature\nfebruary\nfederal\nfee\nfeed\nfeel\nfemale\nfence\nfestival\nfetch\nfever\nfew\nfiber\nfiction\nfield\nfigure\nfile\nfilm\nfilter\nfinal\nfind\nfine\nfinger\nfinish\nfire\nfirm\nfirst\nfiscal\nfish\nfit\nfitness\nfix\nflag\nflame\nflash\nflat\nflavor\nflee\nflight\nflip\nfloat\nflock\nfloor\nflower\nfluid\nflush\nfly\nfoam\nfocus\nfog\nfoil\nfold\nfollow\nfood\nfoot\nforce\nforest\nforget\nfork\nfortune\nforum\nforward\nfossil\nfoster\nfound\nfox\nfragile\nframe\nfrequent\nfresh\nfriend\nfringe\nfrog\nfront\nfrost\nfrown\nfrozen\nfruit\nfuel\nfun\nfunny\nfurnace\nfury\nfuture\ngadget\ngain\ngalaxy\ngallery\ngame\ngap\ngarage\ngarbage\ngarden\ngarlic\ngarment\ngas\ngasp\ngate\ngather\ngauge\ngaze\ngeneral\ngenius\ngenre\ngentle\ngenuine\ngesture\nghost\ngiant\ngift\ngiggle\nginger\ngiraffe\ngirl\ngive\nglad\nglance\nglare\nglass\nglide\nglimpse\nglobe\ngloom\nglory\nglove\nglow\nglue\ngoat\ngoddess\ngold\ngood\ngoose\ngorilla\ngospel\ngossip\ngovern\ngown\ngrab\ngrace\ngrain\ngrant\ngrape\ngrass\ngravity\ngreat\ngreen\ngrid\ngrief\ngrit\ngrocery\ngroup\ngrow\ngrunt\nguard\nguess\nguide\nguilt\nguitar\ngun\ngym\nhabit\nhair\nhalf\nhammer\nhamster\nhand\nhappy\nharbor\nhard\nharsh\nharvest\nhat\nhave\nhawk\nhazard\nhead\nhealth\nheart\nheavy\nhedgehog\nheight\nhello\nhelmet\nhelp\nhen\nhero\nhidden\nhigh\nhill\nhint\nhip\nhire\nhistory\nhobby\nhockey\nhold\nhole\nholiday\nhollow\nhome\nhoney\nhood\nhope\nhorn\nhorror\nhorse\nhospital\nhost\nhotel\nhour\nhover\nhub\nhuge\nhuman\nhumble\nhumor\nhundred\nhungry\nhunt\nhurdle\nhurry\nhurt\nhusband\nhybrid\nice\nicon\nidea\nidentify\nidle\nignore\nill\nillegal\nillness\nimage\nimitate\nimmense\nimmune\nimpact\nimpose\nimprove\nimpulse\ninch\ninclude\nincome\nincrease\nindex\nindicate\nindoor\nindustry\ninfant\ninflict\ninform\ninhale\ninherit\ninitial\ninject\ninjury\ninmate\ninner\ninnocent\ninput\ninquiry\ninsane\ninsect\ninside\ninspire\ninstall\nintact\ninterest\ninto\ninvest\ninvite\ninvolve\niron\nisland\nisolate\nissue\nitem\nivory\njacket\njaguar\njar\njazz\njealous\njeans\njelly\njewel\njob\njoin\njoke\njourney\njoy\njudge\njuice\njump\njungle\njunior\njunk\njust\nkangaroo\nkeen\nkeep\nketchup\nkey\nkick\nkid\nkidney\nkind\nkingdom\nkiss\nkit\nkitchen\nkite\nkitten\nkiwi\nknee\nknife\nknock\nknow\nlab\nlabel\nlabor\nladder\nlady\nlake\nlamp\nlanguage\nlaptop\nlarge\nlater\nlatin\nlaugh\nlaundry\nlava\nlaw\nlawn\nlawsuit\nlayer\nlazy\nleader\nleaf\nlearn\nleave\nlecture\nleft\nleg\nlegal\nlegend\nleisure\nlemon\nlend\nlength\nlens\nleopard\nlesson\nletter\nlevel\nliar\nliberty\nlibrary\nlicense\nlife\nlift\nlight\nlike\nlimb\nlimit\nlink\nlion\nliquid\nlist\nlittle\nlive\nlizard\nload\nloan\nlobster\nlocal\nlock\nlogic\nlonely\nlong\nloop\nlottery\nloud\nlounge\nlove\nloyal\nlucky\nluggage\nlumber\nlunar\nlunch\nluxury\nlyrics\nmachine\nmad\nmagic\nmagnet\nmaid\nmail\nmain\nmajor\nmake\nmammal\nman\nmanage\nmandate\nmango\nmansion\nmanual\nmaple\nmarble\nmarch\nmargin\nmarine\nmarket\nmarriage\nmask\nmass\nmaster\nmatch\nmaterial\nmath\nmatrix\nmatter\nmaximum\nmaze\nmeadow\nmean\nmeasure\nmeat\nmechanic\nmedal\nmedia\nmelody\nmelt\nmember\nmemory\nmention\nmenu\nmercy\nmerge\nmerit\nmerry\nmesh\nmessage\nmetal\nmethod\nmiddle\nmidnight\nmilk\nmillion\nmimic\nmind\nminimum\nminor\nminute\nmiracle\nmirror\nmisery\nmiss\nmistake\nmix\nmixed\nmixture\nmobile\nmodel\nmodify\nmom\nmoment\nmonitor\nmonkey\nmonster\nmonth\nmoon\nmoral\nmore\nmorning\nmosquito\nmother\nmotion\nmotor\nmountain\nmouse\nmove\nmovie\nmuch\nmuffin\nmule\nmultiply\nmuscle\nmuseum\nmushroom\nmusic\nmust\nmutual\nmyself\nmystery\nmyth\nnaive\nname\nnapkin\nnarrow\nnasty\nnation\nnature\nnear\nneck\nneed\nnegative\nneglect\nneither\nnephew\nnerve\nnest\nnet\nnetwork\nneutral\nnever\nnews\nnext\nnice\nnight\nnoble\nnoise\nnominee\nnoodle\nnormal\nnorth\nnose\nnotable\nnote\nnothing\nnotice\nnovel\nnow\nnuclear\nnumber\nnurse\nnut\noak\nobey\nobject\noblige\nobscure\nobserve\nobtain\nobvious\noccur\nocean\noctober\nodor\noff\noffer\noffice\noften\noil\nokay\nold\nolive\nolympic\nomit\nonce\none\nonion\nonline\nonly\nopen\nopera\nopinion\noppose\noption\norange\norbit\norchard\norder\nordinary\norgan\norient\noriginal\norphan\nostrich\nother\noutdoor\nouter\noutput\noutside\noval\noven\nover\nown\nowner\noxygen\noyster\nozone\npact\npaddle\npage\npair\npalace\npalm\npanda\npanel\npanic\npanther\npaper\nparade\nparent\npark\nparrot\nparty\npass\npatch\npath\npatient\npatrol\npattern\npause\npave\npayment\npeace\npeanut\npear\npeasant\npelican\npen\npenalty\npencil\npeople\npepper\nperfect\npermit\nperson\npet\nphone\nphoto\nphrase\nphysical\npiano\npicnic\npicture\npiece\npig\npigeon\npill\npilot\npink\npioneer\npipe\npistol\npitch\npizza\nplace\nplanet\nplastic\nplate\nplay\nplease\npledge\npluck\nplug\nplunge\npoem\npoet\npoint\npolar\npole\npolice\npond\npony\npool\npopular\nportion\nposition\npossible\npost\npotato\npottery\npoverty\npowder\npower\npractice\npraise\npredict\nprefer\nprepare\npresent\npretty\nprevent\nprice\npride\nprimary\nprint\npriority\nprison\nprivate\nprize\nproblem\nprocess\nproduce\nprofit\nprogram\nproject\npromote\nproof\nproperty\nprosper\nprotect\nproud\nprovide\npublic\npudding\npull\npulp\npulse\npumpkin\npunch\npupil\npuppy\npurchase\npurity\npurpose\npurse\npush\nput\npuzzle\npyramid\nquality\nquantum\nquarter\nquestion\nquick\nquit\nquiz\nquote\nrabbit\nraccoon\nrace\nrack\nradar\nradio\nrail\nrain\nraise\nrally\nramp\nranch\nrandom\nrange\nrapid\nrare\nrate\nrather\nraven\nraw\nrazor\nready\nreal\nreason\nrebel\nrebuild\nrecall\nreceive\nrecipe\nrecord\nrecycle\nreduce\nreflect\nreform\nrefuse\nregion\nregret\nregular\nreject\nrelax\nrelease\nrelief\nrely\nremain\nremember\nremind\nremove\nrender\nrenew\nrent\nreopen\nrepair\nrepeat\nreplace\nreport\nrequire\nrescue\nresemble\nresist\nresource\nresponse\nresult\nretire\nretreat\nreturn\nreunion\nreveal\nreview\nreward\nrhythm\nrib\nribbon\nrice\nrich\nride\nridge\nrifle\nright\nrigid\nring\nriot\nripple\nrisk\nritual\nrival\nriver\nroad\nroast\nrobot\nrobust\nrocket\nromance\nroof\nrookie\nroom\nrose\nrotate\nrough\nround\nroute\nroyal\nrubber\nrude\nrug\nrule\nrun\nrunway\nrural\nsad\nsaddle\nsadness\nsafe\nsail\nsalad\nsalmon\nsalon\nsalt\nsalute\nsame\nsample\nsand\nsatisfy\nsatoshi\nsauce\nsausage\nsave\nsay\nscale\nscan\nscare\nscatter\nscene\nscheme\nschool\nscience\nscissors\nscorpion\nscout\nscrap\nscreen\nscript\nscrub\nsea\nsearch\nseason\nseat\nsecond\nsecret\nsection\nsecurity\nseed\nseek\nsegment\nselect\nsell\nseminar\nsenior\nsense\nsentence\nseries\nservice\nsession\nsettle\nsetup\nseven\nshadow\nshaft\nshallow\nshare\nshed\nshell\nsheriff\nshield\nshift\nshine\nship\nshiver\nshock\nshoe\nshoot\nshop\nshort\nshoulder\nshove\nshrimp\nshrug\nshuffle\nshy\nsibling\nsick\nside\nsiege\nsight\nsign\nsilent\nsilk\nsilly\nsilver\nsimilar\nsimple\nsince\nsing\nsiren\nsister\nsituate\nsix\nsize\nskate\nsketch\nski\nskill\nskin\nskirt\nskull\nslab\nslam\nsleep\nslender\nslice\nslide\nslight\nslim\nslogan\nslot\nslow\nslush\nsmall\nsmart\nsmile\nsmoke\nsmooth\nsnack\nsnake\nsnap\nsniff\nsnow\nsoap\nsoccer\nsocial\nsock\nsoda\nsoft\nsolar\nsoldier\nsolid\nsolution\nsolve\nsomeone\nsong\nsoon\nsorry\nsort\nsoul\nsound\nsoup\nsource\nsouth\nspace\nspare\nspatial\nspawn\nspeak\nspecial\nspeed\nspell\nspend\nsphere\nspice\nspider\nspike\nspin\nspirit\nsplit\nspoil\nsponsor\nspoon\nsport\nspot\nspray\nspread\nspring\nspy\nsquare\nsqueeze\nsquirrel\nstable\nstadium\nstaff\nstage\nstairs\nstamp\nstand\nstart\nstate\nstay\nsteak\nsteel\nstem\nstep\nstereo\nstick\nstill\nsting\nstock\nstomach\nstone\nstool\nstory\nstove\nstrategy\nstreet\nstrike\nstrong\nstruggle\nstudent\nstuff\nstumble\nstyle\nsubject\nsubmit\nsubway\nsuccess\nsuch\nsudden\nsuffer\nsugar\nsuggest\nsuit\nsummer\nsun\nsunny\nsunset\nsuper\nsupply\nsupreme\nsure\nsurface\nsurge\nsurprise\nsurround\nsurvey\nsuspect\nsustain\nswallow\nswamp\nswap\nswarm\nswear\nsweet\nswift\nswim\nswing\nswitch\nsword\nsymbol\nsymptom\nsyrup\nsystem\ntable\ntackle\ntag\ntail\ntalent\ntalk\ntank\ntape\ntarget\ntask\ntaste\ntattoo\ntaxi\nteach\nteam\ntell\nten\ntenant\ntennis\ntent\nterm\ntest\ntext\nthank\nthat\ntheme\nthen\ntheory\nthere\nthey\nthing\nthis\nthought\nthree\nthrive\nthrow\nthumb\nthunder\nticket\ntide\ntiger\ntilt\ntimber\ntime\ntiny\ntip\ntired\ntissue\ntitle\ntoast\ntobacco\ntoday\ntoddler\ntoe\ntogether\ntoilet\ntoken\ntomato\ntomorrow\ntone\ntongue\ntonight\ntool\ntooth\ntop\ntopic\ntopple\ntorch\ntornado\ntortoise\ntoss\ntotal\ntourist\ntoward\ntower\ntown\ntoy\ntrack\ntrade\ntraffic\ntragic\ntrain\ntransfer\ntrap\ntrash\ntravel\ntray\ntreat\ntree\ntrend\ntrial\ntribe\ntrick\ntrigger\ntrim\ntrip\ntrophy\ntrouble\ntruck\ntrue\ntruly\ntrumpet\ntrust\ntruth\ntry\ntube\ntuition\ntumble\ntuna\ntunnel\nturkey\nturn\nturtle\ntwelve\ntwenty\ntwice\ntwin\ntwist\ntwo\ntype\ntypical\nugly\numbrella\nunable\nunaware\nuncle\nuncover\nunder\nundo\nunfair\nunfold\nunhappy\nuniform\nunique\nunit\nuniverse\nunknown\nunlock\nuntil\nunusual\nunveil\nupdate\nupgrade\nuphold\nupon\nupper\nupset\nurban\nurge\nusage\nuse\nused\nuseful\nuseless\nusual\nutility\nvacant\nvacuum\nvague\nvalid\nvalley\nvalve\nvan\nvanish\nvapor\nvarious\nvast\nvault\nvehicle\nvelvet\nvendor\nventure\nvenue\nverb\nverify\nversion\nvery\nvessel\nveteran\nviable\nvibrant\nvicious\nvictory\nvideo\nview\nvillage\nvintage\nviolin\nvirtual\nvirus\nvisa\nvisit\nvisual\nvital\nvivid\nvocal\nvoice\nvoid\nvolcano\nvolume\nvote\nvoyage\nwage\nwagon\nwait\nwalk\nwall\nwalnut\nwant\nwarfare\nwarm\nwarrior\nwash\nwasp\nwaste\nwater\nwave\nway\nwealth\nweapon\nwear\nweasel\nweather\nweb\nwedding\nweekend\nweird\nwelcome\nwest\nwet\nwhale\nwhat\nwheat\nwheel\nwhen\nwhere\nwhip\nwhisper\nwide\nwidth\nwife\nwild\nwill\nwin\nwindow\nwine\nwing\nwink\nwinner\nwinter\nwire\nwisdom\nwise\nwish\nwitness\nwolf\nwoman\nwonder\nwood\nwool\nword\nwork\nworld\nworry\nworth\nwrap\nwreck\nwrestle\nwrist\nwrite\nwrong\nyard\nyear\nyellow\nyou\nyoung\nyouth\nzebra\nzero\nzone\nzoo".split("\n");
var ex = {};
Object.defineProperty(ex, "__esModule", { value: !0 }), ex.mnemonicToSeedSync = ex.mnemonicToSeed = ex.validateMnemonic = ex.entropyToMnemonic = ex.mnemonicToEntropy = ex.generateMnemonic = void 0;
var tx = {};
Object.defineProperty(tx, "__esModule", { value: !0 }), tx.pbkdf2Async = tx.pbkdf2 = void 0;
var nx = {};
Object.defineProperty(nx, "__esModule", { value: !0 }), nx.hmac = void 0;
var rx = class extends Q.Hash {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, nb.default.hash(e);
		let n = (0, Q.toBytes)(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw TypeError("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), i.fill(0);
	}
	update(e) {
		return nb.default.exists(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		nb.default.exists(this), nb.default.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
};
nx.hmac = (e, t, n) => new rx(e, t).update(n).digest(), nx.hmac.create = (e, t) => new rx(e, t);
function ix(e, t, n, r) {
	nb.default.hash(e);
	let { c: i, dkLen: a, asyncTick: o } = (0, Q.checkOpts)({
		dkLen: 32,
		asyncTick: 10
	}, r);
	if (nb.default.number(i), nb.default.number(a), nb.default.number(o), i < 1) throw Error("PBKDF2: iterations (c) should be >= 1");
	let s = (0, Q.toBytes)(t), c = (0, Q.toBytes)(n), l = new Uint8Array(a), u = nx.hmac.create(e, s);
	return {
		c: i,
		dkLen: a,
		asyncTick: o,
		DK: l,
		PRF: u,
		PRFSalt: u._cloneInto().update(c)
	};
}
function ax(e, t, n, r, i) {
	return e.destroy(), t.destroy(), r && r.destroy(), i.fill(0), n;
}
tx.pbkdf2 = function(e, t, n, r) {
	let { c: i, dkLen: a, DK: o, PRF: s, PRFSalt: c } = ix(e, t, n, r), l, u = /* @__PURE__ */ new Uint8Array(4), d = (0, Q.createView)(u), f = new Uint8Array(s.outputLen);
	for (let e = 1, t = 0; t < a; e++, t += s.outputLen) {
		let n = o.subarray(t, t + s.outputLen);
		d.setInt32(0, e, !1), (l = c._cloneInto(l)).update(u).digestInto(f), n.set(f.subarray(0, n.length));
		for (let e = 1; e < i; e++) {
			s._cloneInto(l).update(f).digestInto(f);
			for (let e = 0; e < n.length; e++) n[e] ^= f[e];
		}
	}
	return ax(s, c, o, l, f);
}, tx.pbkdf2Async = async function(e, t, n, r) {
	let { c: i, dkLen: a, asyncTick: o, DK: s, PRF: c, PRFSalt: l } = ix(e, t, n, r), u, d = /* @__PURE__ */ new Uint8Array(4), f = (0, Q.createView)(d), p = new Uint8Array(c.outputLen);
	for (let e = 1, t = 0; t < a; e++, t += c.outputLen) {
		let n = s.subarray(t, t + c.outputLen);
		f.setInt32(0, e, !1), (u = l._cloneInto(u)).update(d).digestInto(p), n.set(p.subarray(0, n.length)), await (0, Q.asyncLoop)(i - 1, o, (e) => {
			c._cloneInto(u).update(p).digestInto(p);
			for (let e = 0; e < n.length; e++) n[e] ^= p[e];
		});
	}
	return ax(c, l, s, u, p);
};
var ox = {};
Object.defineProperty(ox, "__esModule", { value: !0 }), ox.sha384 = ox.sha512_256 = ox.sha512_224 = ox.sha512 = ox.SHA512 = void 0;
var $ = {};
Object.defineProperty($, "__esModule", { value: !0 }), $.add = $.toBig = $.split = $.fromBig = void 0;
var sx = BigInt(2 ** 32 - 1), cx = BigInt(32);
function lx(e, t = !1) {
	return t ? {
		h: Number(e & sx),
		l: Number(e >> cx & sx)
	} : {
		h: Number(e >> cx & sx) | 0,
		l: Number(e & sx) | 0
	};
}
$.fromBig = lx;
function ux(e, t = !1) {
	let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
	for (let i = 0; i < e.length; i++) {
		let { h: a, l: o } = lx(e[i], t);
		[n[i], r[i]] = [a, o];
	}
	return [n, r];
}
$.split = ux, $.toBig = (e, t) => BigInt(e >>> 0) << cx | BigInt(t >>> 0);
function dx(e, t, n, r) {
	let i = (t >>> 0) + (r >>> 0);
	return {
		h: e + n + (i / 2 ** 32 | 0) | 0,
		l: i | 0
	};
}
$.add = dx, $.default = {
	fromBig: lx,
	split: ux,
	toBig: $.toBig,
	shrSH: (e, t, n) => e >>> n,
	shrSL: (e, t, n) => e << 32 - n | t >>> n,
	rotrSH: (e, t, n) => e >>> n | t << 32 - n,
	rotrSL: (e, t, n) => e << 32 - n | t >>> n,
	rotrBH: (e, t, n) => e << 64 - n | t >>> n - 32,
	rotrBL: (e, t, n) => e >>> n - 32 | t << 64 - n,
	rotr32H: (e, t) => t,
	rotr32L: (e, t) => e,
	rotlSH: (e, t, n) => e << n | t >>> 32 - n,
	rotlSL: (e, t, n) => t << n | e >>> 32 - n,
	rotlBH: (e, t, n) => t << n - 32 | e >>> 64 - n,
	rotlBL: (e, t, n) => e << n - 32 | t >>> 64 - n,
	add: dx,
	add3L: (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0),
	add3H: (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0,
	add4L: (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0),
	add4H: (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0,
	add5H: (e, t, n, r, i, a) => t + n + r + i + a + (e / 2 ** 32 | 0) | 0,
	add5L: (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0)
};
var [fx, px] = $.default.split((/* @__PURE__ */ "0x428a2f98d728ae22.0x7137449123ef65cd.0xb5c0fbcfec4d3b2f.0xe9b5dba58189dbbc.0x3956c25bf348b538.0x59f111f1b605d019.0x923f82a4af194f9b.0xab1c5ed5da6d8118.0xd807aa98a3030242.0x12835b0145706fbe.0x243185be4ee4b28c.0x550c7dc3d5ffb4e2.0x72be5d74f27b896f.0x80deb1fe3b1696b1.0x9bdc06a725c71235.0xc19bf174cf692694.0xe49b69c19ef14ad2.0xefbe4786384f25e3.0x0fc19dc68b8cd5b5.0x240ca1cc77ac9c65.0x2de92c6f592b0275.0x4a7484aa6ea6e483.0x5cb0a9dcbd41fbd4.0x76f988da831153b5.0x983e5152ee66dfab.0xa831c66d2db43210.0xb00327c898fb213f.0xbf597fc7beef0ee4.0xc6e00bf33da88fc2.0xd5a79147930aa725.0x06ca6351e003826f.0x142929670a0e6e70.0x27b70a8546d22ffc.0x2e1b21385c26c926.0x4d2c6dfc5ac42aed.0x53380d139d95b3df.0x650a73548baf63de.0x766a0abb3c77b2a8.0x81c2c92e47edaee6.0x92722c851482353b.0xa2bfe8a14cf10364.0xa81a664bbc423001.0xc24b8b70d0f89791.0xc76c51a30654be30.0xd192e819d6ef5218.0xd69906245565a910.0xf40e35855771202a.0x106aa07032bbd1b8.0x19a4c116b8d2d0c8.0x1e376c085141ab53.0x2748774cdf8eeb99.0x34b0bcb5e19b48a8.0x391c0cb3c5c95a63.0x4ed8aa4ae3418acb.0x5b9cca4f7763e373.0x682e6ff3d6b2b8a3.0x748f82ee5defb2fc.0x78a5636f43172f60.0x84c87814a1f0ab72.0x8cc702081a6439ec.0x90befffa23631e28.0xa4506cebde82bde9.0xbef9a3f7b2c67915.0xc67178f2e372532b.0xca273eceea26619c.0xd186b8c721c0c207.0xeada7dd6cde0eb1e.0xf57d4f7fee6ed178.0x06f067aa72176fba.0x0a637dc5a2c898a6.0x113f9804bef90dae.0x1b710b35131c471b.0x28db77f523047d84.0x32caab7b40c72493.0x3c9ebe0a15c9bebc.0x431d67c49c100d4c.0x4cc5d4becb3e42b6.0x597f299cfc657e2a.0x5fcb6fab3ad6faec.0x6c44198c4a475817".split(".")).map((e) => BigInt(e))), mx = /* @__PURE__ */ new Uint32Array(80), hx = /* @__PURE__ */ new Uint32Array(80), gx = class extends tb.SHA2 {
	constructor() {
		super(128, 64, 16, !1), this.Ah = 0x6a09e667, this.Al = -0xc4336f8, this.Bh = -0x4498517b, this.Bl = -0x7b3558c5, this.Ch = 0x3c6ef372, this.Cl = -23791573, this.Dh = -0x5ab00ac6, this.Dl = 0x5f1d36f1, this.Eh = 0x510e527f, this.El = -0x52197d2f, this.Fh = -0x64fa9774, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 0x5be0cd19, this.Hl = 327033209;
	}
	get() {
		let { Ah: e, Al: t, Bh: n, Bl: r, Ch: i, Cl: a, Dh: o, Dl: s, Eh: c, El: l, Fh: u, Fl: d, Gh: f, Gl: p, Hh: m, Hl: h } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h
		];
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.Ah = e | 0, this.Al = t | 0, this.Bh = n | 0, this.Bl = r | 0, this.Ch = i | 0, this.Cl = a | 0, this.Dh = o | 0, this.Dl = s | 0, this.Eh = c | 0, this.El = l | 0, this.Fh = u | 0, this.Fl = d | 0, this.Gh = f | 0, this.Gl = p | 0, this.Hh = m | 0, this.Hl = h | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) mx[n] = e.getUint32(t), hx[n] = e.getUint32(t += 4);
		for (let e = 16; e < 80; e++) {
			let t = mx[e - 15] | 0, n = hx[e - 15] | 0, r = $.default.rotrSH(t, n, 1) ^ $.default.rotrSH(t, n, 8) ^ $.default.shrSH(t, n, 7), i = $.default.rotrSL(t, n, 1) ^ $.default.rotrSL(t, n, 8) ^ $.default.shrSL(t, n, 7), a = mx[e - 2] | 0, o = hx[e - 2] | 0, s = $.default.rotrSH(a, o, 19) ^ $.default.rotrBH(a, o, 61) ^ $.default.shrSH(a, o, 6), c = $.default.rotrSL(a, o, 19) ^ $.default.rotrBL(a, o, 61) ^ $.default.shrSL(a, o, 6), l = $.default.add4L(i, c, hx[e - 7], hx[e - 16]), u = $.default.add4H(l, r, s, mx[e - 7], mx[e - 16]);
			mx[e] = u | 0, hx[e] = l | 0;
		}
		let { Ah: n, Al: r, Bh: i, Bl: a, Ch: o, Cl: s, Dh: c, Dl: l, Eh: u, El: d, Fh: f, Fl: p, Gh: m, Gl: h, Hh: g, Hl: _ } = this;
		for (let e = 0; e < 80; e++) {
			let t = $.default.rotrSH(u, d, 14) ^ $.default.rotrSH(u, d, 18) ^ $.default.rotrBH(u, d, 41), v = $.default.rotrSL(u, d, 14) ^ $.default.rotrSL(u, d, 18) ^ $.default.rotrBL(u, d, 41), y = u & f ^ ~u & m, b = d & p ^ ~d & h, x = $.default.add5L(_, v, b, px[e], hx[e]), S = $.default.add5H(x, g, t, y, fx[e], mx[e]), C = x | 0, w = $.default.rotrSH(n, r, 28) ^ $.default.rotrBH(n, r, 34) ^ $.default.rotrBH(n, r, 39), T = $.default.rotrSL(n, r, 28) ^ $.default.rotrBL(n, r, 34) ^ $.default.rotrBL(n, r, 39), E = n & i ^ n & o ^ i & o, D = r & a ^ r & s ^ a & s;
			g = m | 0, _ = h | 0, m = f | 0, h = p | 0, f = u | 0, p = d | 0, {h: u, l: d} = $.default.add(c | 0, l | 0, S | 0, C | 0), c = o | 0, l = s | 0, o = i | 0, s = a | 0, i = n | 0, a = r | 0;
			let O = $.default.add3L(C, T, D);
			n = $.default.add3H(O, S, w, E), r = O | 0;
		}
		({h: n, l: r} = $.default.add(this.Ah | 0, this.Al | 0, n | 0, r | 0)), {h: i, l: a} = $.default.add(this.Bh | 0, this.Bl | 0, i | 0, a | 0), {h: o, l: s} = $.default.add(this.Ch | 0, this.Cl | 0, o | 0, s | 0), {h: c, l: l} = $.default.add(this.Dh | 0, this.Dl | 0, c | 0, l | 0), {h: u, l: d} = $.default.add(this.Eh | 0, this.El | 0, u | 0, d | 0), {h: f, l: p} = $.default.add(this.Fh | 0, this.Fl | 0, f | 0, p | 0), {h: m, l: h} = $.default.add(this.Gh | 0, this.Gl | 0, m | 0, h | 0), {h: g, l: _} = $.default.add(this.Hh | 0, this.Hl | 0, g | 0, _ | 0), this.set(n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _);
	}
	roundClean() {
		mx.fill(0), hx.fill(0);
	}
	destroy() {
		this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
};
ox.SHA512 = gx;
var _x = class extends gx {
	constructor() {
		super(), this.Ah = -0x73c2c838, this.Al = 424955298, this.Bh = 0x73e19966, this.Bl = -0x76232b2a, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 0x679dd514, this.Dl = 0x582f9fcf, this.Eh = 0xf6d2b69, this.El = 0x7bd44da8, this.Fh = 0x77e36f73, this.Fl = 79989058, this.Gh = 0x3f9d85a8, this.Gl = 0x6a1d36c8, this.Hh = 286451373, this.Hl = -0x6e296d5f, this.outputLen = 28;
	}
}, vx = class extends gx {
	constructor() {
		super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -0x60aaa05d, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 0x6f53b151, this.Dh = -0x69c788e7, this.Dl = 0x5940eabd, this.Eh = -0x69d7c11e, this.El = -0x5771001d, this.Fh = -0x41a1e1db, this.Fl = 0x53863992, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 0xeb72ddc, this.Hl = -0x7e3ad35e, this.outputLen = 32;
	}
}, yx = class extends gx {
	constructor() {
		super(), this.Ah = -876896931, this.Al = -0x3efa6128, this.Bh = 0x629a292a, this.Bl = 914150663, this.Ch = -0x6ea6fea6, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -0x8f1a6c7, this.Eh = 0x67332667, this.El = -4191439, this.Fh = -0x714bb579, this.Fl = 0x68581511, this.Gh = -619958771, this.Gl = 0x64f98fa7, this.Hh = 0x47b5481d, this.Hl = -0x4105b05c, this.outputLen = 48;
	}
};
ox.sha512 = (0, Q.wrapConstructor)(() => new gx()), ox.sha512_224 = (0, Q.wrapConstructor)(() => new _x()), ox.sha512_256 = (0, Q.wrapConstructor)(() => new vx()), ox.sha384 = (0, Q.wrapConstructor)(() => new yx());
var bx = (e) => e[0] === "あいこくしん";
function xx(e) {
	if (typeof e != "string") throw TypeError(`Invalid mnemonic type: ${typeof e}`);
	return e.normalize("NFKD");
}
function Sx(e) {
	let t = xx(e), n = t.split(" ");
	if (![
		12,
		15,
		18,
		21,
		24
	].includes(n.length)) throw Error("Invalid mnemonic");
	return {
		nfkd: t,
		words: n
	};
}
function Cx(e) {
	nb.default.bytes(e, 16, 20, 24, 28, 32);
}
ex.generateMnemonic = function(e, t = 128) {
	if (nb.default.number(t), t % 32 != 0 || t > 256) throw TypeError("Invalid entropy");
	return e5((0, Q.randomBytes)(t / 8), e);
};
var wx = (e) => {
	let t = 8 - e.length / 4;
	return new Uint8Array([(0, eb.sha256)(e)[0] >> t << t]);
};
function Tx(e) {
	if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string") throw Error("Worlist: expected array of 2048 strings");
	return e.forEach((e) => {
		if (typeof e != "string") throw Error(`Wordlist: non-string element: ${e}`);
	}), l8.chain(l8.checksum(1, wx), l8.radix2(11, !0), l8.alphabet(e));
}
function Ex(e, t) {
	let { words: n } = Sx(e), r = Tx(t).decode(n);
	return Cx(r), r;
}
ex.mnemonicToEntropy = Ex;
function e5(e, t) {
	return Cx(e), Tx(t).encode(e).join(bx(t) ? "　" : " ");
}
ex.entropyToMnemonic = e5, ex.validateMnemonic = function(e, t) {
	try {
		Ex(e, t);
	} catch {
		return !1;
	}
	return !0;
};
var t5 = (e) => xx(`mnemonic${e}`);
ex.mnemonicToSeed = function(e, t = "") {
	return (0, tx.pbkdf2Async)(ox.sha512, Sx(e).nfkd, t5(t), {
		c: 2048,
		dkLen: 64
	});
}, ex.mnemonicToSeedSync = function(e, t = "") {
	return (0, tx.pbkdf2)(ox.sha512, Sx(e).nfkd, t5(t), {
		c: 2048,
		dkLen: 64
	});
};
var n5 = {};
Object.defineProperty(n5, "__esModule", { value: !0 }), n5.ripemd160 = n5.RIPEMD160 = void 0;
var r5 = new Uint8Array([
	7,
	4,
	13,
	1,
	10,
	6,
	15,
	3,
	12,
	0,
	9,
	5,
	2,
	14,
	11,
	8
]), i5 = Uint8Array.from({ length: 16 }, (e, t) => t), a5 = i5.map((e) => (9 * e + 5) % 16), o5 = [i5], s5 = [a5];
for (let e = 0; e < 4; e++) for (let t of [o5, s5]) t.push(t[e].map((e) => r5[e]));
var c5 = [
	[
		11,
		14,
		15,
		12,
		5,
		8,
		7,
		9,
		11,
		13,
		14,
		15,
		6,
		7,
		9,
		8
	],
	[
		12,
		13,
		11,
		15,
		6,
		9,
		9,
		7,
		12,
		15,
		11,
		13,
		7,
		8,
		7,
		7
	],
	[
		13,
		15,
		14,
		11,
		7,
		7,
		6,
		8,
		13,
		14,
		13,
		12,
		5,
		5,
		6,
		9
	],
	[
		14,
		11,
		12,
		14,
		8,
		6,
		5,
		5,
		15,
		12,
		15,
		14,
		9,
		9,
		8,
		6
	],
	[
		15,
		12,
		13,
		13,
		9,
		5,
		8,
		6,
		14,
		11,
		12,
		11,
		8,
		6,
		5,
		5
	]
].map((e) => new Uint8Array(e)), l5 = o5.map((e, t) => e.map((e) => c5[t][e])), u5 = s5.map((e, t) => e.map((e) => c5[t][e])), d5 = new Uint32Array([
	0,
	0x5a827999,
	0x6ed9eba1,
	0x8f1bbcdc,
	0xa953fd4e
]), f5 = new Uint32Array([
	0x50a28be6,
	0x5c4dd124,
	0x6d703ef3,
	0x7a6d76e9,
	0
]), p5 = (e, t) => e << t | e >>> 32 - t;
function m5(e, t, n, r) {
	return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
var h5 = /* @__PURE__ */ new Uint32Array(16), g5 = class extends tb.SHA2 {
	constructor() {
		super(64, 20, 8, !0), this.h0 = 0x67452301, this.h1 = -271733879, this.h2 = -0x67452302, this.h3 = 271733878, this.h4 = -0x3c2d1e10;
	}
	get() {
		let { h0: e, h1: t, h2: n, h3: r, h4: i } = this;
		return [
			e,
			t,
			n,
			r,
			i
		];
	}
	set(e, t, n, r, i) {
		this.h0 = e | 0, this.h1 = t | 0, this.h2 = n | 0, this.h3 = r | 0, this.h4 = i | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) h5[n] = e.getUint32(t, !0);
		let n = this.h0 | 0, r = n, i = this.h1 | 0, a = i, o = this.h2 | 0, s = o, c = this.h3 | 0, l = c, u = this.h4 | 0, d = u;
		for (let e = 0; e < 5; e++) {
			let t = 4 - e, f = d5[e], p = f5[e], m = o5[e], h = s5[e], g = l5[e], _ = u5[e];
			for (let t = 0; t < 16; t++) {
				let r = p5(n + m5(e, i, o, c) + h5[m[t]] + f, g[t]) + u | 0;
				n = u, u = c, c = p5(o, 10) | 0, o = i, i = r;
			}
			for (let e = 0; e < 16; e++) {
				let n = p5(r + m5(t, a, s, l) + h5[h[e]] + p, _[e]) + d | 0;
				r = d, d = l, l = p5(s, 10) | 0, s = a, a = n;
			}
		}
		this.set(this.h1 + o + l | 0, this.h2 + c + d | 0, this.h3 + u + r | 0, this.h4 + n + a | 0, this.h0 + i + s | 0);
	}
	roundClean() {
		h5.fill(0);
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
	}
};
n5.RIPEMD160 = g5, n5.ripemd160 = (0, Q.wrapConstructor)(() => new g5()), E6.hmacSha256Sync = (e, ...t) => (0, nx.hmac)(eb.sha256, e, E6.concatBytes(...t));
var _5 = v8(eb.sha256);
function v5(e) {
	return BigInt(`0x${(0, Q.bytesToHex)(e)}`);
}
function y5(e) {
	return (0, Q.hexToBytes)(e.toString(16).padStart(64, "0"));
}
var b5 = (0, Q.utf8ToBytes)("Bitcoin seed"), x5 = {
	private: 76066276,
	public: 76067358
}, S5 = 0x80000000, C5 = (e) => (0, n5.ripemd160)((0, eb.sha256)(e)), w5 = (e) => (0, Q.createView)(e).getUint32(0, !1), T5 = (e) => {
	if (!Number.isSafeInteger(e) || e < 0 || e > 2 ** 32 - 1) throw Error(`Invalid number=${e}. Should be from 0 to 2 ** 32 - 1`);
	let t = /* @__PURE__ */ new Uint8Array(4);
	return (0, Q.createView)(t).setUint32(0, e, !1), t;
}, E5 = class e {
	constructor(e) {
		if (this.depth = 0, this.index = 0, this.chainCode = null, this.parentFingerprint = 0, !e || typeof e != "object") throw Error("HDKey.constructor must not be called directly");
		if (this.versions = e.versions || x5, this.depth = e.depth || 0, this.chainCode = e.chainCode, this.index = e.index || 0, this.parentFingerprint = e.parentFingerprint || 0, !this.depth && (this.parentFingerprint || this.index)) throw Error("HDKey: zero depth with non-zero index/parent fingerprint");
		if (e.publicKey && e.privateKey) throw Error("HDKey: publicKey and privateKey at same time.");
		if (e.privateKey) {
			if (!E6.isValidPrivateKey(e.privateKey)) throw Error("Invalid private key");
			this.privKey = typeof e.privateKey == "bigint" ? e.privateKey : v5(e.privateKey), this.privKeyBytes = y5(this.privKey), this.pubKey = o6(e.privateKey, !0);
		} else if (e.publicKey) this.pubKey = n3.fromHex(e.publicKey).toRawBytes(!0);
		else throw Error("HDKey: no public or private key provided");
		this.pubHash = C5(this.pubKey);
	}
	get fingerprint() {
		if (!this.pubHash) throw Error("No publicKey set!");
		return w5(this.pubHash);
	}
	get identifier() {
		return this.pubHash;
	}
	get pubKeyHash() {
		return this.pubHash;
	}
	get privateKey() {
		return this.privKeyBytes || null;
	}
	get publicKey() {
		return this.pubKey || null;
	}
	get privateExtendedKey() {
		let e = this.privateKey;
		if (!e) throw Error("No private key");
		return _5.encode(this.serialize(this.versions.private, (0, Q.concatBytes)(new Uint8Array([0]), e)));
	}
	get publicExtendedKey() {
		if (!this.pubKey) throw Error("No public key");
		return _5.encode(this.serialize(this.versions.public, this.pubKey));
	}
	static fromMasterSeed(t, n = x5) {
		if ((0, nb.bytes)(t), 8 * t.length < 128 || 8 * t.length > 512) throw Error(`HDKey: wrong seed length=${t.length}. Should be between 128 and 512 bits; 256 bits is advised)`);
		let r = (0, nx.hmac)(ox.sha512, b5, t);
		return new e({
			versions: n,
			chainCode: r.slice(32),
			privateKey: r.slice(0, 32)
		});
	}
	static fromExtendedKey(t, n = x5) {
		let r = _5.decode(t), i = (0, Q.createView)(r), a = i.getUint32(0, !1), o = {
			versions: n,
			depth: r[4],
			parentFingerprint: i.getUint32(5, !1),
			index: i.getUint32(9, !1),
			chainCode: r.slice(13, 45)
		}, s = r.slice(45), c = s[0] === 0;
		if (a !== n[c ? "private" : "public"]) throw Error("Version mismatch");
		return c ? new e({
			...o,
			privateKey: s.slice(1)
		}) : new e({
			...o,
			publicKey: s
		});
	}
	static fromJSON(t) {
		return e.fromExtendedKey(t.xpriv);
	}
	derive(e) {
		if (!/^[mM]'?/.test(e)) throw Error("Path must start with \"m\" or \"M\"");
		if (/^[mM]'?$/.test(e)) return this;
		let t = e.replace(/^[mM]'?\//, "").split("/"), n = this;
		for (let e of t) {
			let t = /^(\d+)('?)$/.exec(e);
			if (!t || t.length !== 3) throw Error(`Invalid child index: ${e}`);
			let r = +t[1];
			if (!Number.isSafeInteger(r) || r >= S5) throw Error("Invalid index");
			t[2] === "'" && (r += S5), n = n.deriveChild(r);
		}
		return n;
	}
	deriveChild(t) {
		if (!this.pubKey || !this.chainCode) throw Error("No publicKey or chainCode set");
		let n = T5(t);
		if (t >= S5) {
			let e = this.privateKey;
			if (!e) throw Error("Could not derive hardened child key");
			n = (0, Q.concatBytes)(new Uint8Array([0]), e, n);
		} else n = (0, Q.concatBytes)(this.pubKey, n);
		let r = (0, nx.hmac)(ox.sha512, this.chainCode, n), i = v5(r.slice(0, 32)), a = r.slice(32);
		if (!E6.isValidPrivateKey(i)) throw Error("Tweak bigger than curve order");
		let o = {
			versions: this.versions,
			chainCode: a,
			depth: this.depth + 1,
			parentFingerprint: this.fingerprint,
			index: t
		};
		try {
			if (this.privateKey) {
				let e = E6.mod(this.privKey + i, m4.n);
				if (!E6.isValidPrivateKey(e)) throw Error("The tweak was out of range or the resulted private key is invalid");
				o.privateKey = e;
			} else {
				let e = n3.fromHex(this.pubKey).add(n3.fromPrivateKey(i));
				if (e.equals(n3.ZERO)) throw Error("The tweak was equal to negative P, which made the result key invalid");
				o.publicKey = e.toRawBytes(!0);
			}
			return new e(o);
		} catch {
			return this.deriveChild(t + 1);
		}
	}
	sign(e) {
		if (!this.privateKey) throw Error("No privateKey set!");
		return (0, nb.bytes)(e, 32), f6(e, this.privKey, {
			canonical: !0,
			der: !1
		});
	}
	verify(e, t) {
		if ((0, nb.bytes)(e, 32), (0, nb.bytes)(t, 64), !this.publicKey) throw Error("No publicKey set!");
		let n;
		try {
			n = o3.fromCompact(t);
		} catch {
			return !1;
		}
		return m6(n, e, this.publicKey);
	}
	wipePrivateData() {
		return this.privKey = void 0, this.privKeyBytes &&= (this.privKeyBytes.fill(0), void 0), this;
	}
	toJSON() {
		return {
			xpriv: this.privateExtendedKey,
			xpub: this.publicExtendedKey
		};
	}
	serialize(e, t) {
		if (!this.chainCode) throw Error("No chainCode set");
		return (0, nb.bytes)(t, 33), (0, Q.concatBytes)(T5(e), new Uint8Array([this.depth]), T5(this.parentFingerprint), T5(this.index), this.chainCode, t);
	}
}, e7 = Object.defineProperty, t7 = (e, t) => {
	for (var n in t) e7(e, n, {
		get: t[n],
		enumerable: !0
	});
};
function n7(e) {
	return E6.bytesToHex(S6.getPublicKey(e));
}
t7({}, {
	insertEventIntoAscendingList: () => s7,
	insertEventIntoDescendingList: () => o7,
	normalizeURL: () => a7,
	utf8Decoder: () => r7,
	utf8Encoder: () => i7
});
var r7 = new TextDecoder("utf-8"), i7 = new TextEncoder();
function a7(e) {
	let t = new URL(e);
	return t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
}
function o7(e, t) {
	let n = 0, r = e.length - 1, i, a = n;
	if (r < 0) a = 0;
	else if (t.created_at < e[r].created_at) a = r + 1;
	else if (t.created_at >= e[n].created_at) a = n;
	else for (;;) {
		if (r <= n + 1) {
			a = r;
			break;
		}
		if (i = Math.floor(n + (r - n) / 2), e[i].created_at > t.created_at) n = i;
		else if (e[i].created_at < t.created_at) r = i;
		else {
			a = i;
			break;
		}
	}
	return e[a]?.id === t.id ? e : [
		...e.slice(0, a),
		t,
		...e.slice(a)
	];
}
function s7(e, t) {
	let n = 0, r = e.length - 1, i, a = n;
	if (r < 0) a = 0;
	else if (t.created_at > e[r].created_at) a = r + 1;
	else if (t.created_at <= e[n].created_at) a = n;
	else for (;;) {
		if (r <= n + 1) {
			a = r;
			break;
		}
		if (i = Math.floor(n + (r - n) / 2), e[i].created_at < t.created_at) n = i;
		else if (e[i].created_at > t.created_at) r = i;
		else {
			a = i;
			break;
		}
	}
	return e[a]?.id === t.id ? e : [
		...e.slice(0, a),
		t,
		...e.slice(a)
	];
}
function c7(e) {
	let t = (0, eb.sha256)(i7.encode(function(e) {
		if (!u7(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e)));
	return E6.bytesToHex(t);
}
var l7 = (e) => e instanceof Object;
function u7(e) {
	if (!l7(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !e.pubkey.match(/^[a-f0-9]{64}$/) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] == "object") return !1;
	}
	return !0;
}
function d7(e) {
	return S6.verifySync(e.sig, c7(e), e.pubkey);
}
function f7(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 && !e.ids.some((e) => t.id.startsWith(e)) || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1 && !e.authors.some((e) => t.pubkey.startsWith(e))) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at >= e.until);
}
function p7(e, t) {
	for (let n = 0; n < e.length; n++) if (f7(e[n], t)) return !0;
	return !1;
}
t7({}, {
	getHex64: () => m7,
	getInt: () => h7,
	getSubscriptionId: () => g7,
	matchEventId: () => _7,
	matchEventKind: () => y7,
	matchEventPubkey: () => v7
});
function m7(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function h7(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function g7(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function _7(e, t) {
	return t === m7(e, "id");
}
function v7(e, t) {
	return t === m7(e, "pubkey");
}
function y7(e, t) {
	return t === h7(e, "kind");
}
var b7 = () => ({
	connect: [],
	disconnect: [],
	error: [],
	notice: [],
	auth: []
});
function x7(e, t = {}) {
	let { listTimeout: n = 3e3, getTimeout: r = 3e3, countTimeout: i = 3e3 } = t;
	var a, o = {}, s = b7(), c = {}, l = {}, u;
	async function d() {
		return u ||= new Promise((t, n) => {
			try {
				a = new WebSocket(e);
			} catch (e) {
				n(e);
			}
			a.onopen = () => {
				s.connect.forEach((e) => e()), t();
			}, a.onerror = () => {
				u = void 0, s.error.forEach((e) => e()), n();
			}, a.onclose = async () => {
				u = void 0, s.disconnect.forEach((e) => e());
			};
			let r = [], i;
			a.onmessage = (e) => {
				r.push(e.data), i ||= setInterval(d, 0);
			};
			function d() {
				if (r.length === 0) {
					clearInterval(i), i = null;
					return;
				}
				var t = r.shift();
				if (!t) return;
				let n = g7(t);
				if (n) {
					let r = o[n];
					if (r && r.alreadyHaveEvent && r.alreadyHaveEvent(m7(t, "id"), e)) return;
				}
				try {
					let e = JSON.parse(t);
					switch (e[0]) {
						case "EVENT": {
							let t = e[1], n = e[2];
							u7(n) && o[t] && (o[t].skipVerification || d7(n)) && p7(o[t].filters, n) && (o[t], (c[t]?.event || []).forEach((e) => e(n)));
							return;
						}
						case "COUNT":
							let t = e[1], n = e[2];
							o[t] && (c[t]?.count || []).forEach((e) => e(n));
							return;
						case "EOSE": {
							let t = e[1];
							t in c && (c[t].eose.forEach((e) => e()), c[t].eose = []);
							return;
						}
						case "OK": {
							let t = e[1], n = e[2], r = e[3] || "";
							t in l && (n ? l[t].ok.forEach((e) => e()) : l[t].failed.forEach((e) => e(r)), l[t].ok = [], l[t].failed = []);
							return;
						}
						case "NOTICE":
							let r = e[1];
							s.notice.forEach((e) => e(r));
							return;
						case "AUTH": {
							let t = e[1];
							s.auth?.forEach((e) => e(t));
						}
					}
				} catch {}
			}
		});
	}
	function f() {
		return a?.readyState === 1;
	}
	async function p(e) {
		let t = JSON.stringify(e);
		if (!(!f() && (await new Promise((e) => setTimeout(e, 1e3)), !f()))) try {
			a.send(t);
		} catch (e) {
			console.log(e);
		}
	}
	let m = (e, { verb: t = "REQ", skipVerification: n = !1, alreadyHaveEvent: r = null, id: i = Math.random().toString().slice(2) } = {}) => {
		let a = i;
		return o[a] = {
			id: a,
			filters: e,
			skipVerification: n,
			alreadyHaveEvent: r
		}, p([
			t,
			a,
			...e
		]), {
			sub: (t, i = {}) => m(t || e, {
				skipVerification: i.skipVerification || n,
				alreadyHaveEvent: i.alreadyHaveEvent || r,
				id: a
			}),
			unsub: () => {
				delete o[a], delete c[a], p(["CLOSE", a]);
			},
			on: (e, t) => {
				c[a] = c[a] || {
					event: [],
					count: [],
					eose: []
				}, c[a][e].push(t);
			},
			off: (e, t) => {
				let n = c[a], r = n[e].indexOf(t);
				r >= 0 && n[e].splice(r, 1);
			}
		};
	};
	function h(e, t) {
		if (!e.id) throw Error(`event ${e} has no id`);
		let n = e.id;
		return p([t, e]), {
			on: (e, t) => {
				l[n] = l[n] || {
					ok: [],
					failed: []
				}, l[n][e].push(t);
			},
			off: (e, t) => {
				let r = l[n];
				if (!r) return;
				let i = r[e].indexOf(t);
				i >= 0 && r[e].splice(i, 1);
			}
		};
	}
	return {
		url: e,
		sub: m,
		on: (e, t) => {
			s[e].push(t), e === "connect" && a?.readyState === 1 && t();
		},
		off: (e, t) => {
			let n = s[e].indexOf(t);
			n !== -1 && s[e].splice(n, 1);
		},
		list: (e, t) => new Promise((r) => {
			let i = m(e, t), a = [], o = setTimeout(() => {
				i.unsub(), r(a);
			}, n);
			i.on("eose", () => {
				i.unsub(), clearTimeout(o), r(a);
			}), i.on("event", (e) => {
				a.push(e);
			});
		}),
		get: (e, t) => new Promise((n) => {
			let i = m([e], t), a = setTimeout(() => {
				i.unsub(), n(null);
			}, r);
			i.on("event", (e) => {
				i.unsub(), clearTimeout(a), n(e);
			});
		}),
		count: (e) => new Promise((t) => {
			let n = m(e, {
				...m,
				verb: "COUNT"
			}), r = setTimeout(() => {
				n.unsub(), t(null);
			}, i);
			n.on("count", (e) => {
				n.unsub(), clearTimeout(r), t(e);
			});
		}),
		publish(e) {
			return h(e, "EVENT");
		},
		auth(e) {
			return h(e, "AUTH");
		},
		connect: async function() {
			f() || await d();
		},
		close() {
			s = b7(), c = {}, l = {}, a.readyState === WebSocket.OPEN && a?.close();
		},
		get status() {
			return a?.readyState ?? 3;
		}
	};
}
var S7 = class {
	_conn;
	_seenOn = {};
	eoseSubTimeout;
	getTimeout;
	constructor(e = {}) {
		this._conn = {}, this.eoseSubTimeout = e.eoseSubTimeout || 3400, this.getTimeout = e.getTimeout || 3400;
	}
	close(e) {
		e.forEach((e) => {
			let t = this._conn[a7(e)];
			t && t.close();
		});
	}
	async ensureRelay(e) {
		let t = a7(e);
		this._conn[t] || (this._conn[t] = x7(t, {
			getTimeout: this.getTimeout * .9,
			listTimeout: this.getTimeout * .9
		}));
		let n = this._conn[t];
		return await n.connect(), n;
	}
	sub(e, t, n) {
		let r = /* @__PURE__ */ new Set(), i = { ...n || {} };
		i.alreadyHaveEvent = (e, t) => {
			if (n?.alreadyHaveEvent?.(e, t)) return !0;
			let i = this._seenOn[e] || /* @__PURE__ */ new Set();
			return i.add(t), this._seenOn[e] = i, r.has(e);
		};
		let a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = e.length, l = !1, u = setTimeout(() => {
			l = !0;
			for (let e of s.values()) e();
		}, this.eoseSubTimeout);
		e.forEach(async (e) => {
			let n;
			try {
				n = await this.ensureRelay(e);
			} catch {
				f();
				return;
			}
			if (!n) return;
			let d = n.sub(t, i);
			d.on("event", (e) => {
				r.add(e.id);
				for (let t of o.values()) t(e);
			}), d.on("eose", () => {
				l || f();
			}), a.push(d);
			function f() {
				if (--c === 0) {
					clearTimeout(u);
					for (let e of s.values()) e();
				}
			}
		});
		let d = {
			sub(e, t) {
				return a.forEach((n) => n.sub(e, t)), d;
			},
			unsub() {
				a.forEach((e) => e.unsub());
			},
			on(e, t) {
				e === "event" ? o.add(t) : e === "eose" && s.add(t);
			},
			off(e, t) {
				e === "event" ? o.delete(t) : e === "eose" && s.delete(t);
			}
		};
		return d;
	}
	get(e, t, n) {
		return new Promise((r) => {
			let i = this.sub(e, [t], n), a = setTimeout(() => {
				i.unsub(), r(null);
			}, this.getTimeout);
			i.on("event", (e) => {
				r(e), clearTimeout(a), i.unsub();
			});
		});
	}
	list(e, t, n) {
		return new Promise((r) => {
			let i = [], a = this.sub(e, t, n);
			a.on("event", (e) => {
				i.push(e);
			}), a.on("eose", () => {
				a.unsub(), r(i);
			});
		});
	}
	publish(e, t) {
		let n = e.map(async (e) => {
			try {
				return (await this.ensureRelay(e)).publish(t);
			} catch {
				return {
					on() {},
					off() {}
				};
			}
		}), r = /* @__PURE__ */ new Map();
		return {
			on(t, i) {
				e.forEach(async (e, a) => {
					let o = await n[a], s = () => i(e);
					r.set(i, s), o.on(t, s);
				});
			},
			off(t, i) {
				e.forEach(async (e, a) => {
					let o = r.get(i);
					o && (await n[a]).off(t, o);
				});
			}
		};
	}
	seenOn(e) {
		return Array.from(this._seenOn[e]?.values?.() || []);
	}
}, C7 = {};
t7(C7, {
	decode: () => T7,
	naddrEncode: () => o9,
	neventEncode: () => a9,
	noteEncode: () => n9,
	nprofileEncode: () => i9,
	npubEncode: () => t9,
	nrelayEncode: () => s9,
	nsecEncode: () => e9
});
var w7 = 5e3;
function T7(e) {
	let { prefix: t, words: n } = w8.decode(e, w7), r = new Uint8Array(w8.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = E7(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: E6.bytesToHex(e[0][0]),
					relays: e[1] ? e[1].map((e) => r7.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = E7(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			return {
				type: "nevent",
				data: {
					id: E6.bytesToHex(e[0][0]),
					relays: e[1] ? e[1].map((e) => r7.decode(e)) : [],
					author: e[2]?.[0] ? E6.bytesToHex(e[2][0]) : void 0
				}
			};
		}
		case "naddr": {
			let e = E7(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: r7.decode(e[0][0]),
					pubkey: E6.bytesToHex(e[2][0]),
					kind: parseInt(E6.bytesToHex(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => r7.decode(e)) : []
				}
			};
		}
		case "nrelay": {
			let e = E7(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nrelay");
			return {
				type: "nrelay",
				data: r7.decode(e[0][0])
			};
		}
		case "nsec":
		case "npub":
		case "note": return {
			type: t,
			data: E6.bytesToHex(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function E7(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		n = n.slice(2 + r), i.length < r || (t[e] = t[e] || [], t[e].push(i));
	}
	return t;
}
function e9(e) {
	return r9("nsec", e);
}
function t9(e) {
	return r9("npub", e);
}
function n9(e) {
	return r9("note", e);
}
function r9(e, t) {
	let n = E6.hexToBytes(t), r = w8.toWords(n);
	return w8.encode(e, r, w7);
}
function i9(e) {
	let t = c9({
		0: [E6.hexToBytes(e.pubkey)],
		1: (e.relays || []).map((e) => i7.encode(e))
	}), n = w8.toWords(t);
	return w8.encode("nprofile", n, w7);
}
function a9(e) {
	let t = c9({
		0: [E6.hexToBytes(e.id)],
		1: (e.relays || []).map((e) => i7.encode(e)),
		2: e.author ? [E6.hexToBytes(e.author)] : []
	}), n = w8.toWords(t);
	return w8.encode("nevent", n, w7);
}
function o9(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	new DataView(t).setUint32(0, e.kind, !1);
	let n = c9({
		0: [i7.encode(e.identifier)],
		1: (e.relays || []).map((e) => i7.encode(e)),
		2: [E6.hexToBytes(e.pubkey)],
		3: [new Uint8Array(t)]
	}), r = w8.toWords(n);
	return w8.encode("naddr", r, w7);
}
function s9(e) {
	let t = c9({ 0: [i7.encode(e)] }), n = w8.toWords(t);
	return w8.encode("nrelay", n, w7);
}
function c9(e) {
	let t = [];
	return Object.entries(e).forEach(([e, n]) => {
		n.forEach((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), E6.concatBytes(...t);
}
t7({}, {
	decrypt: () => u9,
	encrypt: () => l9
});
async function l9(e, t, n) {
	let r = d9(c6(e, "02" + t)), i = Uint8Array.from((0, Q.randomBytes)(16)), a = i7.encode(n), o = await crypto.subtle.importKey("raw", r, { name: "AES-CBC" }, !1, ["encrypt"]), s = await crypto.subtle.encrypt({
		name: "AES-CBC",
		iv: i
	}, o, a);
	return `${f8.encode(new Uint8Array(s))}?iv=${f8.encode(new Uint8Array(i.buffer))}`;
}
async function u9(e, t, n) {
	let [r, i] = n.split("?iv="), a = d9(c6(e, "02" + t)), o = await crypto.subtle.importKey("raw", a, { name: "AES-CBC" }, !1, ["decrypt"]), s = f8.decode(r), c = f8.decode(i), l = await crypto.subtle.decrypt({
		name: "AES-CBC",
		iv: c
	}, o, s);
	return r7.decode(l);
}
function d9(e) {
	return e.slice(1, 33);
}
t7({}, {
	queryProfile: () => h9,
	searchDomain: () => m9,
	useFetchImplementation: () => p9
});
var f9;
try {
	f9 = fetch;
} catch {}
function p9(e) {
	f9 = e;
}
async function m9(e, t = "") {
	try {
		return (await (await f9(`https://${e}/.well-known/nostr.json?name=${t}`)).json()).names;
	} catch {
		return {};
	}
}
async function h9(e) {
	let [t, n] = e.split("@"), r;
	if (n || (n = t, t = "_"), !t.match(/^[A-Za-z0-9-_.]+$/) || !n.includes(".")) return null;
	try {
		r = await (await f9(`https://${n}/.well-known/nostr.json?name=${t}`)).json();
	} catch {
		return null;
	}
	if (!r?.names?.[t]) return null;
	let i = r.names[t];
	return {
		pubkey: i,
		relays: r.relays?.[i] || []
	};
}
t7({}, {
	generateSeedWords: () => _9,
	privateKeyFromSeedWords: () => g9,
	validateWords: () => v9
});
function g9(e, t) {
	let n = E5.fromMasterSeed((0, ex.mnemonicToSeedSync)(e, t)).derive("m/44'/1237'/0'/0/0").privateKey;
	if (!n) throw Error("could not derive private key");
	return E6.bytesToHex(n);
}
function _9() {
	return (0, ex.generateMnemonic)(E8.wordlist);
}
function v9(e) {
	return (0, ex.validateMnemonic)(e, E8.wordlist);
}
t7({}, { parse: () => y9 });
function y9(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: []
	}, n = [];
	for (let r of e.tags) r[0] === "e" && r[1] && n.push(r), r[0] === "p" && r[1] && t.profiles.push({
		pubkey: r[1],
		relays: r[2] ? [r[2]] : []
	});
	for (let e = 0; e < n.length; e++) {
		let [r, i, a, o] = n[e], s = {
			id: i,
			relays: a ? [a] : []
		}, c = e === 0, l = e === n.length - 1;
		o === "root" ? t.root = s : o === "reply" ? t.reply = s : o === "mention" ? t.mentions.push(s) : c ? t.root = s : l ? t.reply = s : t.mentions.push(s);
	}
	return t;
}
t7({}, { getPow: () => b9 });
function b9(e) {
	return x9(E6.hexToBytes(e));
}
function x9(e) {
	let t, n, r;
	for (t = n = 0; n < e.length && (r = S9(e[n]), t += r, r === 8); n++);
	return t;
}
function S9(e) {
	let t = 0;
	if (e === 0) return 8;
	for (; e >>= 1;) t++;
	return 7 - t;
}
t7({}, {
	BECH32_REGEX: () => C9,
	NOSTR_URI_REGEX: () => w9,
	parse: () => E9,
	test: () => T9
});
var C9 = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/, w9 = RegExp(`nostr:(${C9.source})`);
function T9(e) {
	return typeof e == "string" && RegExp(`^${w9.source}$`).test(e);
}
function E9(e) {
	let t = e.match(RegExp(`^${w9.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: T7(t[1])
	};
}
t7({}, {
	createDelegation: () => eS,
	getDelegator: () => tS
});
function eS(e, t) {
	let n = [];
	(t.kind || -1) >= 0 && n.push(`kind=${t.kind}`), t.until && n.push(`created_at<${t.until}`), t.since && n.push(`created_at>${t.since}`);
	let r = n.join("&");
	if (r === "") throw Error("refusing to create a delegation without any conditions");
	let i = (0, eb.sha256)(i7.encode(`nostr:delegation:${t.pubkey}:${r}`)), a = E6.bytesToHex(S6.signSync(i, e));
	return {
		from: n7(e),
		to: t.pubkey,
		cond: r,
		sig: a
	};
}
function tS(e) {
	let t = e.tags.find((e) => e[0] === "delegation" && e.length >= 4);
	if (!t) return null;
	let n = t[1], r = t[2], i = t[3], a = r.split("&");
	for (let t = 0; t < a.length; t++) {
		let [n, r, i] = a[t].split(/\b/);
		if ((n !== "kind" || r !== "=" || e.kind !== parseInt(i)) && !(n === "created_at" && r === "<" && e.created_at < parseInt(i)) && !(n === "created_at" && r === ">" && e.created_at > parseInt(i))) return null;
	}
	let o = (0, eb.sha256)(i7.encode(`nostr:delegation:${e.pubkey}:${r}`));
	return S6.verifySync(i, o, n) ? n : null;
}
t7({}, {
	matchAll: () => rS,
	regex: () => nS,
	replaceAll: () => iS
});
var nS = () => RegExp(`\\b${w9.source}\\b`, "g");
function* rS(e) {
	let t = e.matchAll(nS());
	for (let e of t) {
		let [t, n] = e;
		yield {
			uri: t,
			value: n,
			decoded: T7(n),
			start: e.index,
			end: e.index + t.length
		};
	}
}
function iS(e, t) {
	return e.replaceAll(nS(), (e, n) => t({
		uri: e,
		value: n,
		decoded: T7(n)
	}));
}
t7({}, {
	useFetchImplementation: () => oS,
	validateGithub: () => sS
});
var aS;
try {
	aS = fetch;
} catch {}
function oS(e) {
	aS = e;
}
async function sS(e, t, n) {
	try {
		return await (await aS(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
t7({}, { authenticate: () => cS });
var cS = async ({ challenge: e, relay: t, sign: n }) => {
	let r = {
		kind: 22242,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", t.url], ["challenge", e]],
		content: ""
	}, i = t.auth(await n(r));
	return new Promise((e, t) => {
		i.on("ok", function t() {
			i.off("ok", t), e();
		}), i.on("failed", function e(n) {
			i.off("failed", e), t(n);
		});
	});
}, lS = {};
t7(lS, {
	getZapEndpoint: () => fS,
	makeZapReceipt: () => hS,
	makeZapRequest: () => pS,
	useFetchImplementation: () => dS,
	validateZapRequest: () => mS
});
var uS;
try {
	uS = fetch;
} catch {}
function dS(e) {
	uS = e;
}
async function fS(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (n) {
			let { words: e } = w8.decode(n, 1e3), r = w8.fromWords(e);
			t = r7.decode(r);
		} else if (r) {
			let [e, n] = r.split("@");
			t = `https://${n}/.well-known/lnurlp/${e}`;
		} else return null;
		let i = await (await uS(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function pS({ profile: e, event: t, amount: n, relays: r, comment: i = "" }) {
	if (!n) throw Error("amount not given");
	if (!e) throw Error("profile not given");
	let a = {
		kind: 9734,
		created_at: Math.round(Date.now() / 1e3),
		content: i,
		tags: [
			["p", e],
			["amount", n.toString()],
			["relays", ...r]
		]
	};
	return t && a.tags.push(["e", t]), a;
}
function mS(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!u7(t)) return "Zap request is not a valid Nostr event.";
	if (!d7(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!n[1].match(/^[a-f0-9]{64}$/)) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !r[1].match(/^[a-f0-9]{64}$/) ? "Zap request 'e' tag is not valid hex." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function hS({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
	let i = JSON.parse(e).tags.filter(([e]) => e === "e" || e === "p" || e === "a"), a = {
		kind: 9735,
		created_at: Math.round(r.getTime() / 1e3),
		content: "",
		tags: [
			...i,
			["bolt11", n],
			["description", e]
		]
	};
	return t && a.tags.push(["preimage", t]), a;
}
E6.hmacSha256Sync = (e, ...t) => (0, nx.hmac)(eb.sha256, e, E6.concatBytes(...t)), E6.sha256Sync = (...e) => (0, eb.sha256)(E6.concatBytes(...e));
var gS = (e) => C7.decode(e).data, _S = (e) => C7.decode(e).data, vS = {}, yS = async (e) => {
	if (vS[e]) return vS[e];
	let t = new S7(), n = [
		"wss://relay.ditto.pub",
		"wss://purplepag.es",
		"wss://relay.damus.io",
		"wss://nostr.wine"
	];
	try {
		return await t.get(n, {
			authors: [e],
			kinds: [0]
		});
	} catch {
		throw Error("failed to fetch user profile :(");
	} finally {
		t.close(n);
	}
}, bS = (e) => JSON.parse(e.content), xS = async (e) => {
	let t = await lS.getZapEndpoint(e);
	if (!t) throw Error("failed to retrieve zap endpoint :(");
	return t;
}, SS = async (e, t) => {
	let n = TS() && !t;
	if (n) try {
		return {
			signedEvent: await window.nostr.signEvent(e),
			signedAnonymously: !1,
			usedAnonymousFallback: !1
		};
	} catch {}
	return e.tags.some((e) => e[0] === "anon") || e.tags.push(["anon"]), {
		signedEvent: function(e, t) {
			let n = e;
			return n.pubkey = n7(t), n.id = c7(n), n.sig = function(e, t) {
				return E6.bytesToHex(S6.signSync(c7(e), t));
			}(n, t), n;
		}(e, E6.bytesToHex(E6.randomPrivateKey())),
		signedAnonymously: !0,
		usedAnonymousFallback: n
	};
}, CS = async ({ profile: e, nip19Target: t, amount: n, relays: r, comment: i, anon: a }) => {
	let o = lS.makeZapRequest({
		profile: e,
		event: t && t.startsWith("note") ? _S(t) : void 0,
		amount: n,
		relays: r,
		comment: i
	}), s = t && t.startsWith("naddr") ? _S(t) : void 0;
	if (s) {
		let e = s.relays ? s.relays.reduce((e, t) => `${t},${e}`, "") : "";
		o.tags.push([
			"a",
			`${s.kind}:${s.pubkey}:${s.identifier}`,
			e
		]);
	}
	return (!TS() || a) && o.tags.push(["anon"]), SS(o, a);
}, wS = async ({ zapEndpoint: e, amount: t, comment: n, authorId: r, nip19Target: i, normalizedRelays: a, anon: o }) => {
	let { signedEvent: s, signedAnonymously: c, usedAnonymousFallback: l } = await CS({
		profile: r,
		nip19Target: i,
		amount: t,
		relays: a,
		comment: n,
		anon: o
	}), u = `${e}?amount=${t}&nostr=${encodeURIComponent(JSON.stringify(s))}`;
	n && (u = `${u}&comment=${encodeURIComponent(n)}`);
	let { pr: d, reason: f, status: p } = await (await fetch(u)).json();
	if (d) return {
		invoice: d,
		signedAnonymously: c,
		usedAnonymousFallback: l
	};
	throw Error(p === "ERROR" ? f ?? "Unable to fetch invoice" : "Unable to fetch invoice");
}, TS = () => window !== void 0 && window.nostr !== void 0, ES = ({ relays: e, invoice: t, onSuccess: n, recipientPubkey: r }) => {
	let i = new S7(), a = Array.from(/* @__PURE__ */ new Set([...e, "wss://relay.ditto.pub"])), o = Math.round(Date.now() / 1e3), s = !1, c = null, l = null, u = () => {
		s || (s = !0, l &&= (clearInterval(l), null), c &&= (c.unsub(), null), i.close(a));
	}, d = {
		kinds: [9735],
		since: o
	};
	r && (d["#p"] = [r]);
	let f = () => {
		s || (c &&= (c.unsub(), null), c = i.sub(a, [d]), c.on("event", (e) => {
			s || e.tags.find((e) => e[0] === "bolt11" && e[1] === t) && (n(), u());
		}));
	};
	return f(), l = setInterval(f, 5e3), u;
}, eC = "nostrZap.", tC = "lightningUri", nC = () => typeof localStorage < "u", rC = (e) => {
	if (nC()) return localStorage.getItem(`${eC}${e}`);
}, iC = (e, t) => {
	nC() && localStorage.setItem(`${eC}${e}`, t);
}, aC = () => rC(tC), oC = (e) => iC(tC, e), sC = null, cC = (e) => String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), lC = (e) => {
	try {
		let { protocol: t } = new URL(e);
		return t === "https:" || t === "http:";
	} catch {
		return !1;
	}
}, uC = (e, t) => {
	if (e?.lud16 && typeof e.lud16 == "string") return e.lud16;
	try {
		return new URL(t).host;
	} catch {
		return t;
	}
}, dC = (e) => {
	if (typeof e != "string") return null;
	let t = e.trim();
	return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(t) ? t : null;
}, fC = (e) => {
	(e = e.replace(/^#/, "")).length === 3 && (e = e.split("").map((e) => e + e).join(""));
	let t = parseInt(e, 16);
	return {
		r: t >> 16 & 255,
		g: t >> 8 & 255,
		b: t & 255
	};
}, pC = ({ r: e, g: t, b: n }) => (e * 299 + t * 587 + n * 114) / 1e3, mC = (e) => pC(fC(e)) < 128 ? "#fff" : "#000", hC = (e) => {
	let t = document.createElement("dialog");
	return t.classList.add("nostr-zap-dialog"), t.innerHTML = e, t.addEventListener("click", function({ clientX: e, clientY: n }) {
		let { left: r, right: i, top: a, bottom: o } = t.getBoundingClientRect();
		(e !== 0 || n !== 0) && (e < r || e > i || n < a || n > o) && t.close();
	}), wC(), sC.appendChild(t), t;
}, gC = (e = !1) => `<p class="zap-anon-notice">Extension signing was declined or failed. This zap ${e ? "was" : "will be"} sent anonymously.</p>`, _C = () => {
	let e = hC(`
    <button class="close-button">X</button>
    ${gC(!0)}
    <button class="cta-button">OK</button>
  `);
	return e.addEventListener("close", function() {
		e.remove();
	}), e.querySelector(".close-button").addEventListener("click", function() {
		e.close();
	}), e.querySelector(".cta-button").addEventListener("click", function() {
		e.close();
	}), e;
}, vC = ({ dialogHeader: e, invoice: t, relays: n, buttonColor: r, usedAnonymousFallback: i, recipientPubkey: a }) => {
	let o = aC(), s = dC(r), c = hC(`
        <button class="close-button">X</button>
        ${e}
        ${i ? gC() : ""}
        <div class="qrcode">
          <div class="overlay">copied invoice to clipboard</div>
        </div>
        <p>click QR code to copy invoice</p>
        <select name="lightning-wallet">
          ${[
		{
			label: "Default Wallet",
			value: "lightning:"
		},
		{
			label: "Strike",
			value: "strike:lightning:"
		},
		{
			label: "Cash App",
			value: "https://cash.app/launch/lightning/"
		},
		{
			label: "Muun",
			value: "muun:"
		},
		{
			label: "Blue Wallet",
			value: "bluewallet:lightning:"
		},
		{
			label: "Wallet of Satoshi",
			value: "walletofsatoshi:lightning:"
		},
		{
			label: "Zebedee",
			value: "zebedee:lightning:"
		},
		{
			label: "Zeus LN",
			value: "zeusln:lightning:"
		},
		{
			label: "Phoenix",
			value: "phoenix://"
		},
		{
			label: "Breez",
			value: "breez:"
		},
		{
			label: "Bitcoin Beach",
			value: "bitcoinbeach://"
		},
		{
			label: "Blixt",
			value: "blixtwallet:lightning:"
		},
		{
			label: "River",
			value: "river://"
		}
	].map(({ label: e, value: t }) => `<option value="${t}" ${o === t ? "selected" : ""}>${e}</option>`).join("")}
        </select>
        <button class="cta-button"
          ${s ? `style="background-color: ${s}; color: ${mC(s)}"` : ""} 
        >Open Wallet</button>
      `), l = c.querySelector(".qrcode"), u = c.querySelector("select[name=\"lightning-wallet\"]"), d = c.querySelector(".cta-button"), f = l.querySelector(".overlay"), p = ES({
		relays: n,
		invoice: t,
		recipientPubkey: a,
		onSuccess: () => {
			c.close();
		}
	});
	return new (/*@__PURE__*/ function(e) {
		return e && e.__esModule ? e.default : e;
	}(s4))(l, {
		text: t,
		quietZone: 10
	}), l.addEventListener("click", function() {
		navigator.clipboard.writeText(t), f.classList.add("show"), setTimeout(() => f.classList.remove("show"), 2e3);
	}), d.addEventListener("click", function() {
		oC(u.value), window.location.href = `${u.value}${t}`;
	}), c.addEventListener("close", function() {
		p(), c.remove();
	}), c.querySelector(".close-button").addEventListener("click", function() {
		c.close();
	}), c;
}, yC = async ({ npub: e, nip19Target: t, relays: n, buttonColor: r, anon: i }) => {
	let a = (e) => `${e.substring(0, 12)}...${e.substring(e.length - 12)}`, o = n ? n.split(",") : [
		"wss://relay.ditto.pub",
		"wss://relay.damus.io",
		"wss://nos.lol"
	], s = gS(e), c = yS(s), l = c.then(xS), u = dC(r), d = "https://pbs.twimg.com/profile_images/1604195803748306944/LxHDoJ7P_400x400.jpg", f = async () => {
		let [n, r] = await Promise.all([c, l]), i = bS(n), { picture: o, display_name: s, name: u } = i, f = o && lC(o) ? o : d;
		return `
      <h2>${cC(s || u || "")}</h2>
        <img
          src="${cC(f)}"
          width="80"
          height="80"
          alt="nostr user avatar"
        />
      <p class="zap-destination">${cC(uC(i, r))}</p>
      <p>${cC(a(t || e))}</p>
    `;
	}, p = hC(`
      <button class="close-button">X</button>
      <div class="dialog-header-container">
        <h2 class="skeleton-placeholder"></h2>
          <img
            src="${d}"
            width="80"
            height="80"
            alt="placeholder avatar"
          />
        <p class="skeleton-placeholder"></p>
      </div>
      <div class="preset-zap-options-container">
        <button data-value="21">21 ⚡️</button>
        <button data-value="69">69 ⚡️</button>
        <button data-value="420">420 ⚡️</button>
        <button data-value="1337">1337 ⚡️</button>
        <button data-value="5000">5k ⚡️</button>
        <button data-value="10000">10k ⚡️</button>
        <button data-value="21000">21k ⚡️</button>
        <button data-value="1000000">1M ⚡️</button>
      </div>
      <form>
        <input name="amount" type="number" placeholder="amount in sats" required />
        <input name="comment" placeholder="optional comment" />
        <button class="cta-button" 
          ${u ? `style="background-color: ${u}; color: ${mC(u)}"` : ""} 
          type="submit" disabled>Zap</button>
      </form>
    `), m = p.querySelector(".preset-zap-options-container"), h = p.querySelector("form"), g = p.querySelector("input[name=\"amount\"]"), _ = p.querySelector("input[name=\"comment\"]"), v = p.querySelector("button[type=\"submit\"]"), y = p.querySelector(".dialog-header-container"), b = (t) => {
		p.close(), bC(t, e).showModal();
	};
	f().then((e) => {
		y.innerHTML = e, v.disabled = !1;
	}).catch(b);
	let x = () => {
		v.disabled = !0, v.innerHTML = "<div class=\"spinner\">Loading</div>";
	}, S = () => {
		v.disabled = !1, v.innerHTML = "Zap";
	}, C = (e) => {
		g.value = e;
	};
	return p.addEventListener("close", function() {
		S(), h.reset();
	}), p.querySelector(".close-button").addEventListener("click", function() {
		p.close();
	}), m.addEventListener("click", function(e) {
		e.target.matches("button") && (C(e.target.getAttribute("data-value")), g.focus());
	}), h.addEventListener("submit", async function(e) {
		e.preventDefault(), x();
		let n = Number(g.value) * 1e3, r = _.value;
		try {
			let { invoice: e, usedAnonymousFallback: a } = await wS({
				zapEndpoint: await l,
				amount: n,
				comment: r,
				authorId: s,
				nip19Target: t,
				normalizedRelays: o,
				anon: i
			}), c = async () => {
				let t = vC({
					dialogHeader: await f(),
					invoice: e,
					relays: o,
					buttonColor: u,
					usedAnonymousFallback: a,
					recipientPubkey: s
				}), n = t.querySelector(".cta-button");
				p.close(), t.showModal(), n.focus();
			};
			if (window.webln) try {
				if (await window.webln.enable(), await window.webln.sendPayment(e), p.close(), a) {
					let e = _C();
					e.showModal(), e.querySelector(".cta-button").focus();
				}
			} catch {
				c();
			}
			else c();
		} catch (e) {
			b(e);
		}
	}), p;
}, bC = (e, t) => {
	let n = hC(`
    <button class="close-button">X</button>
    <p class="error-message">${cC(e instanceof Error ? e.message : String(e ?? "Something went wrong"))}</p>
    <a href="https://nosta.me/${encodeURIComponent(String(t ?? ""))}" target="_blank" rel="noopener noreferrer">
      <button class="cta-button">View Nostr Profile</button>
    </a>
  `);
	return n.addEventListener("close", function() {
		n.remove();
	}), n.querySelector(".close-button").addEventListener("click", function() {
		n.close();
	}), n;
}, xC = async ({ npub: e, noteId: t, naddr: n, relays: r, cachedAmountDialog: i, buttonColor: a, anon: o }) => {
	let s = i;
	try {
		return (s ||= await yC({
			npub: e,
			nip19Target: n || t,
			relays: r,
			buttonColor: a,
			anon: o
		})).showModal(), window.matchMedia("(max-height: 932px)").matches || s.querySelector("input[name=\"amount\"]").focus(), s;
	} catch (t) {
		s && s.close(), bC(t, e).showModal();
	}
}, SC = (e) => {
	let t = null, n = null;
	e.addEventListener("click", async function() {
		let r = e.getAttribute("data-npub"), i = e.getAttribute("data-note-id"), a = e.getAttribute("data-naddr"), o = e.getAttribute("data-relays"), s = e.getAttribute("data-button-color"), c = e.getAttribute("data-anon") === "true";
		n && (n.npub !== r || n.noteId !== i || n.naddr !== a || n.relays !== o || n.buttonColor !== s || n.anon !== c) && (t = null), n = {
			npub: r,
			noteId: i,
			naddr: a,
			relays: o,
			buttonColor: s,
			anon: c
		}, t = await xC({
			npub: r,
			noteId: i,
			naddr: a,
			relays: o,
			cachedAmountDialog: t,
			buttonColor: s,
			anon: c
		});
	});
}, CC = (e) => {
	document.querySelectorAll(e || "[data-npub]").forEach(SC);
}, wC = () => {
	if (sC) return;
	let e = document.createElement("style");
	e.innerHTML = "\n      .nostr-zap-dialog {\n        width: 424px;\n        min-width: 376px;\n        margin: auto;\n        box-sizing: content-box;\n        border: none;\n        border-radius: 10px;\n        padding: 36px;\n        text-align: center;\n        font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto,\n          Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif;\n        background-color: white;\n      }\n      .nostr-zap-dialog[open],\n      .nostr-zap-dialog form {\n        display: block;\n        max-width: fit-content;\n      }\n      .nostr-zap-dialog form {\n        padding: 0;\n        width: 100%;\n      }\n      .nostr-zap-dialog img {\n        display: inline;\n        border-radius: 50%;\n      }\n      .nostr-zap-dialog h2 {\n        font-size: 1.5em;\n        font-weight: bold;\n        color: black;\n      }\n      .nostr-zap-dialog p {\n        font-size: 1em;\n        font-weight: normal;\n        color: black;\n      }\n      .nostr-zap-dialog h2,\n      .nostr-zap-dialog p,\n      .nostr-zap-dialog .skeleton-placeholder {\n        margin: 4px;\n        word-wrap: break-word;\n      }\n      .nostr-zap-dialog button {\n        background-color: inherit;\n        padding: 12px 0;\n        border-radius: 5px;\n        border: none;\n        font-size: 16px;\n        cursor: pointer;\n        border: 1px solid rgb(226, 232, 240);\n        width: 100px;\n        max-width: 100px;\n        max-height: 52px;\n        white-space: nowrap;\n        color: black;\n        box-sizing: border-box;\n      }\n      .nostr-zap-dialog button:hover {\n        background-color: #edf2f7;\n      }\n      .nostr-zap-dialog button:disabled {\n        opacity: 0.5;\n        cursor: not-allowed;\n      }\n      .nostr-zap-dialog .cta-button {\n        background-color: #7f00ff;\n        color: #fff;\n        width: 100%;\n        max-width: 100%;\n        margin-top: 16px;\n      }\n      .nostr-zap-dialog .cta-button:hover {\n        background-color: indigo;\n      }\n      .nostr-zap-dialog .close-button {\n        background-color: inherit;\n        color: black;\n        border-radius: 50%;\n        width: 42px;\n        height: 42px;\n        position: absolute;\n        top: 8px;\n        right: 8px;\n        padding: 12px;\n        border: none;\n      }\n      .nostr-zap-dialog .preset-zap-options-container {\n        display: flex;\n        flex-wrap: wrap;\n        justify-content: space-between;\n        margin: 24px 0 8px 0;\n        height: 120px;\n      }\n      .nostr-zap-dialog input {\n        padding: 12px;\n        border-radius: 5px;\n        border: none;\n        font-size: 16px;\n        width: 100%;\n        max-width: 100%;\n        background-color: #f7fafc;\n        color: #1a202c;\n        box-shadow: none;\n        box-sizing: border-box;\n        margin-bottom: 16px;\n        border: 1px solid lightgray;\n      }\n      .nostr-zap-dialog .spinner {\n        display: flex;\n        justify-content: center;\n        align-items: center;\n      }\n      .nostr-zap-dialog .spinner:after {\n        content: \" \";\n        display: block;\n        width: 12px;\n        height: 12px;\n        border-radius: 50%;\n        border: 4px solid #fff;\n        border-color: #fff transparent #fff transparent;\n        animation: nostr-zap-dialog-spinner 1.2s linear infinite;\n        margin-left: 8px;\n      }\n      .nostr-zap-dialog .error-message {\n        text-align: left;\n        color: red;\n        margin-top: 8px;\n      }\n      .nostr-zap-dialog .zap-destination {\n        font-size: 0.875em;\n        color: #4a5568;\n        margin: 4px;\n        word-break: break-word;\n      }\n      .nostr-zap-dialog .zap-anon-notice {\n        font-size: 0.875em;\n        color: #744210;\n        margin: 8px 0 0 0;\n        word-break: break-word;\n      }\n      .nostr-zap-dialog .qrcode {\n        position: relative;\n        display: inline-block;\n        margin-top: 24px;\n      }\n      .nostr-zap-dialog .qrcode .overlay {\n        position: absolute;\n        color: white;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        background-color: rgba(127, 17, 224, 0.8);\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        opacity: 0;\n      }\n      .nostr-zap-dialog .qrcode .overlay.show {\n        opacity: 1;\n      }\n      @keyframes nostr-zap-dialog-spinner {\n        0% {\n          transform: rotate(0deg);\n        }\n        100% {\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes nostr-zap-dialog-skeleton-pulse {\n        0% {\n          opacity: 0.6;\n        }\n        50% {\n          opacity: 0.8;\n        }\n        100% {\n          opacity: 0.6;\n        }\n      }\n      .nostr-zap-dialog .skeleton-placeholder {\n        animation-name: nostr-zap-dialog-skeleton-pulse;\n        animation-duration: 1.5s;\n        animation-iteration-count: infinite;\n        animation-timing-function: ease-in-out;\n        background-color: #e8e8e8;\n        border-radius: 4px;\n        margin: 4px auto;\n      }\n      .nostr-zap-dialog p.skeleton-placeholder {\n        height: 20px;\n        width: 200px;\n      }\n      .nostr-zap-dialog h2.skeleton-placeholder {\n        height: 28px;\n        width: 300px;\n      }\n      .nostr-zap-dialog select[name=\"lightning-wallet\"] {\n        appearance: none;\n        background-color: white;\n        background-image: url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"%232D3748\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><path d=\"M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z\" /></svg>');\n        background-repeat: no-repeat;\n        background-position: right 0.7rem center;\n        background-size: 16px;\n        border: 1px solid #CBD5E0;\n        padding: 0.5rem 1rem;\n        font-size: 1rem;\n        border-radius: 0.25rem;\n        width: 100%;\n        margin-top: 24px;\n        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n        cursor: pointer;\n      }\n      .nostr-zap-dialog select[name=\"lightning-wallet\"]:focus {\n        outline: none;\n        border-color: #4FD1C5;\n        box-shadow: 0 0 0 2px #4FD1C5;\n      }\n      @media only screen and (max-width: 480px) {\n        .nostr-zap-dialog {\n          padding: 18px;\n        }\n\n        .nostr-zap-dialog button {\n          width: 92px;\n          max-width: 92px;\n        }\n      }\n      @media only screen and (max-width: 413px) {\n        .nostr-zap-dialog {\n          min-width: 324px;\n        }\n        .nostr-zap-dialog button {\n          width: 78px;\n          max-width: 78px;\n        }\n      }\n  ";
	let t = document.createElement("div");
	document.body.appendChild(t), (sC = t.attachShadow({ mode: "closed" })).appendChild(e);
}, TC = () => {
	wC(), CC();
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", TC) : TC(), window.nostrZap = {
	init: xC,
	initTarget: SC,
	initTargets: CC
};
var EC = null, ew = null, tw = K(null), nw = K(!1), rw = {
	get mode() {
		return nr().runtimeKind !== "standalone" || H(nw) || et() ? null : H(tw) ? "prompt" : k() ? "ios-guide" : null;
	},
	get promptState() {
		return H(tw);
	}
};
function iw() {
	EC = null, q(tw, null), q(nw, !0);
}
async function aw() {
	let e = EC;
	if (e) {
		EC = null, ew = e, q(tw, "open");
		try {
			await e.prompt();
			let { outcome: t } = await e.userChoice;
			if (t === "accepted") {
				iw();
				return;
			}
		} catch (e) {
			console.warn("Failed to open the PWA install prompt:", e);
		}
		H(tw) === "open" && ew === e && q(tw, "unavailable");
	}
}
var ow = F("<span class=\"install-icon svg-icon svelte-vl3gph\" aria-hidden=\"true\"></span> <span class=\"btn-text\"> </span>", 1), sw = F("<span class=\"btn-text\"> </span> <span aria-hidden=\"true\"></span>", 1), cw = F("<div id=\"pwa-install-guide\" class=\"install-guide svelte-vl3gph\"><ol class=\"install-steps svelte-vl3gph\" role=\"list\"><li class=\"svelte-vl3gph\"><span class=\"step-main svelte-vl3gph\"> <span class=\"share-icon svg-icon svelte-vl3gph\" aria-hidden=\"true\"></span></span> <span class=\"step-note svelte-vl3gph\"> </span></li> <li class=\"svelte-vl3gph\"><span class=\"step-main svelte-vl3gph\"> </span> <span class=\"step-note svelte-vl3gph\"> </span></li> <li class=\"svelte-vl3gph\"><span class=\"step-main svelte-vl3gph\"> </span> <span class=\"step-note svelte-vl3gph\"> </span></li></ol> <p class=\"install-login-note svelte-vl3gph\"> </p></div>"), lw = F("<section class=\"install-section svelte-vl3gph\" aria-labelledby=\"pwa-install-title\"><div class=\"install-main svelte-vl3gph\"><img class=\"install-app-icon svelte-vl3gph\" alt=\"\"/> <div class=\"install-text svelte-vl3gph\"><h3 id=\"pwa-install-title\" class=\"install-title svelte-vl3gph\"> </h3> <p class=\"install-description svelte-vl3gph\" role=\"status\"> </p></div> <!></div> <!></section>"), uw = {
	hash: "svelte-vl3gph",
	code: ".install-section.svelte-vl3gph {display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg2);}.install-main.svelte-vl3gph {display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:12px;}.install-app-icon.svelte-vl3gph {flex:none;width:48px;height:48px;object-fit:contain;}.install-text.svelte-vl3gph {flex:1 1 200px;min-width:0;}.install-title.svelte-vl3gph {margin:0;color:var(--text);font-size:1rem;font-weight:600;line-height:1.4;}.install-description.svelte-vl3gph {margin:2px 0 0;color:var(--text-light);font-size:0.875rem;line-height:1.4;}.settings-dialog button.install-btn {flex:0 1 auto;min-height:48px;margin-inline-start:auto;}\n\n    /* 押したあとにフォーカスを失わないよう、disabled ではなく aria-disabled にしている */.settings-dialog button.install-btn[aria-disabled=\"true\"] {opacity:0.5;pointer-events:none;scale:1;}\n\n    /* スマートフォンの幅では、文を細く折り返さずにボタンを次の行いっぱいに置く */\n    @media (max-width: 480px) {.settings-dialog button.install-btn {flex-basis:100%;}\n    }.settings-dialog button.install-btn .svg-icon {width:24px;height:24px;}.install-icon.svelte-vl3gph {mask-image:var(--ehagaki-icon-696e7374616c6c5f6465736b746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.install-chevron.svelte-vl3gph {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);transition:rotate var(--motion-base) var(--ease-out);}.install-chevron.open.svelte-vl3gph {rotate:180deg;}.install-guide.svelte-vl3gph {padding:12px;border-top:1px solid var(--border);}.install-steps.svelte-vl3gph {display:flex;flex-direction:column;gap:14px;margin:0;padding:0;list-style:none;counter-reset:install-step;}.install-steps.svelte-vl3gph li:where(.svelte-vl3gph) {display:grid;grid-template-columns:28px minmax(0, 1fr);column-gap:12px;counter-increment:install-step;}.install-steps.svelte-vl3gph li:where(.svelte-vl3gph)::before {content:counter(install-step);grid-row:1 / span 2;display:grid;place-items:center;width:28px;height:28px;border-radius:var(--radius);background:var(--theme);color:white;font-weight:600;line-height:1;}.step-main.svelte-vl3gph {grid-column:2;align-self:center;color:var(--text);line-height:1.5;}.step-note.svelte-vl3gph {grid-column:2;color:var(--text-light);font-size:0.875rem;line-height:1.5;}.share-icon.svelte-vl3gph {width:22px;height:22px;vertical-align:-5px;mask-image:var(--ehagaki-icon-696f735f73686172655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.install-login-note.svelte-vl3gph {margin:14px 0 0;color:var(--text-light);font-size:0.875rem;line-height:1.5;}"
};
function dw(e, t) {
	mt(t, !0), xt(e, uw);
	let n = () => bn(D, "$_", r), [r, i] = gn(), a = pe("ehagaki_icon.svg"), o = K(null), s = K(!1);
	sn(() => {
		if (rw.mode) return;
		let e = _n(() => H(o));
		if (!e?.contains(document.activeElement)) return;
		let t = e.closest("[role=\"dialog\"]");
		an().then(() => t?.focus({ preventScroll: !0 }));
	});
	var c = vn(), l = mn(c), u = (e) => {
		var t = lw(), r = W(t), i = W(r), c = B(i, 2), l = W(c), u = V(l, !0), d = B(l, 2), f = V(d, !0);
		L(c);
		var p = B(c, 2), m = (e) => {
			{
				let t = G(() => rw.promptState !== "ready");
				b(e, {
					variant: "outline",
					shape: "rounded",
					contentLayout: "iconText",
					className: "install-btn",
					get "aria-disabled"() {
						return H(t);
					},
					get onClick() {
						return aw;
					},
					children: (e, t) => {
						var r = ow(), i = B(mn(r), 2), a = V(i, !0);
						U((e) => R(a, e), [() => n()("settingsDialog.install")]), I(e, r);
					},
					$$slots: { default: !0 }
				});
			}
		}, h = (e) => {
			b(e, {
				variant: "outline",
				shape: "rounded",
				contentLayout: "iconText",
				className: "install-btn",
				get "aria-expanded"() {
					return H(s);
				},
				"aria-controls": "pwa-install-guide",
				onClick: () => q(s, !H(s)),
				children: (e, t) => {
					var r = sw(), i = mn(r), a = V(i, !0), o = B(i, 2);
					let c;
					U((e) => {
						R(a, e), c = _t(o, 1, "install-chevron svg-icon svelte-vl3gph", null, c, { open: H(s) });
					}, [() => n()("settingsDialog.install_ios_show_steps")]), I(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		z(p, (e) => {
			rw.mode === "prompt" ? e(m) : e(h, -1);
		}), L(r);
		var g = B(r, 2), _ = (e) => {
			var t = cw(), r = W(t), i = W(r), a = W(i), o = W(a);
			St(), L(a);
			var c = B(a, 2), l = V(c, !0);
			L(i);
			var u = B(i, 2), d = W(u), f = V(d, !0), p = B(d, 2), m = V(p, !0);
			L(u);
			var h = B(u, 2), g = W(h), _ = V(g, !0), v = B(g, 2), y = V(v, !0);
			L(h), L(r);
			var b = B(r, 2), x = V(b, !0);
			L(t), U((e, n, r, i, a, c, u) => {
				wn(t, "hidden", !H(s)), R(o, `${e ?? ""} `), R(l, n), R(f, r), R(m, i), R(_, a), R(y, c), R(x, u);
			}, [
				() => n()("settingsDialog.install_ios_step_share"),
				() => n()("settingsDialog.install_ios_step_share_note"),
				() => n()("settingsDialog.install_ios_step_add"),
				() => n()("settingsDialog.install_ios_step_add_note"),
				() => n()("settingsDialog.install_ios_step_confirm"),
				() => n()("settingsDialog.install_ios_step_confirm_note"),
				() => n()("settingsDialog.install_ios_login_note")
			]), I(e, t);
		};
		z(g, (e) => {
			rw.mode === "ios-guide" && e(_);
		}), L(t), ln(t, (e) => q(o, e), () => H(o)), U((e, t) => {
			wn(i, "src", a), R(u, e), R(f, t);
		}, [() => n()("settingsDialog.install_title"), () => rw.mode === "ios-guide" ? n()("settingsDialog.install_ios_description") : rw.promptState === "unavailable" ? n()("settingsDialog.install_unavailable") : n()("settingsDialog.install_description")]), I(e, t);
	};
	z(l, (e) => {
		rw.mode && e(u);
	}), I(e, c), fn(), i();
}
var fw = F("<span class=\"update-dot svelte-1vrr3jc\"></span>"), pw = F("<span class=\"update-mark svelte-1vrr3jc\" aria-hidden=\"true\"><!></span>"), mw = F("<div><!> <span class=\"update-message svelte-1vrr3jc\" role=\"status\"> </span> <!></div>"), hw = {
	hash: "svelte-1vrr3jc",
	code: "\n    /* 案内がないときは、見出しの余白に影響させない */.update-notice.svelte-1vrr3jc:not(.visible) {position:absolute;}.update-notice.visible.svelte-1vrr3jc {display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin-block-start:6px;font-size:1rem;font-weight:normal;}.update-mark.svelte-1vrr3jc {display:grid;flex:none;place-items:center;width:16px;height:16px;}\n\n    /* フッターの設定ボタンに付く更新の印と同じ点。どこから来た印かが分かる */.update-dot.svelte-1vrr3jc {width:10px;height:10px;border-radius:50%;background:var(--theme);}.update-message.svelte-1vrr3jc {flex:1 1 auto;min-width:0;color:var(--text);font-size:0.9375rem;line-height:1.4;}.settings-dialog button.sw-update-btn {flex:none;padding-inline:16px;font-size:1rem;font-weight:500;}.settings-dialog button.sw-update-btn:disabled {opacity:0.5;}"
};
function gw(e, t) {
	mt(t, !0), xt(e, hw);
	let n = () => bn(P, "$swUpdateStatus", o), r = () => bn(he, "$swNeedRefresh", o), i = () => bn(tt, "$dbUpgradeBlocked", o), a = () => bn(D, "$_", o), [o, s] = gn(), c = G(() => j.value), l = G(() => ne.required), u = G(() => n() === "installing" && !H(l)), d = G(() => H(c) || H(u)), f = G(() => r() || H(l)), p = G(() => i() && !H(d) && !H(l)), m = G(() => H(l) || n() === "ready" && !i()), h = G(() => H(c) ? "settingsDialog.updating" : H(l) ? "staleAsset.reload_required_title" : H(u) ? "settingsDialog.sw_update_preparing" : H(p) ? "settingsDialog.sw_update_blocked" : "settingsDialog.sw_update_available");
	function g() {
		H(l) ? lt() : me(_e, (e) => j.set(e));
	}
	var _ = mw();
	let v;
	var y = W(_), x = (e) => {
		var t = pw(), n = W(t), r = (e) => {
			N(e, {
				variant: "spinner",
				showLoader: !0,
				loaderSize: 16,
				ariaHidden: !0
			});
		}, i = (e) => {
			var t = fw();
			I(e, t);
		};
		z(n, (e) => {
			H(d) ? e(r) : e(i, -1);
		}), L(t), I(e, t);
	};
	z(y, (e) => {
		H(f) && e(x);
	});
	var S = B(y, 2), C = V(S, !0), w = B(S, 2), T = (e) => {
		{
			let t = G(() => H(c) || !H(m)), n = G(() => H(l) ? a()("staleAsset.reload") : a()("settingsDialog.update_app"));
			b(e, {
				variant: "primary",
				shape: "rounded",
				className: "sw-update-btn",
				onClick: g,
				get disabled() {
					return H(t);
				},
				get ariaLabel() {
					return H(n);
				},
				children: (e, t) => {
					St();
					var n = tn();
					U((e) => R(n, e), [() => H(l) ? a()("staleAsset.reload") : a()("settingsDialog.update_app_short")]), I(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	z(w, (e) => {
		H(f) && !H(p) && e(T);
	}), L(_), U((e) => {
		v = _t(_, 1, "update-notice svelte-1vrr3jc", null, v, { visible: H(f) }), R(C, e);
	}, [() => H(f) ? a()(H(h)) : ""]), I(e, _), fn(), s();
}
var _w = F("<span class=\"refresh-spinner-slot svelte-1x7qm6n\" aria-hidden=\"true\"><!></span>"), vw = F("<div class=\"rotate-right-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></div>"), yw = F("<!> <span class=\"btn-text\"> </span>", 1), bw = F("<p role=\"status\"> </p>"), xw = F("<span class=\"host-relay-note svelte-1x7qm6n\"> </span>"), Sw = F("<span class=\"relay-check-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></span>"), Cw = F("<div class=\"relay-copy-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></div>"), ww = F("<li class=\"svelte-1x7qm6n\"><span class=\"relay-url svelte-1x7qm6n\"> </span> <span><!></span> <span><!></span> <div class=\"relay-copy-cell svelte-1x7qm6n\"><!></div></li>"), Tw = F("<div class=\"relay-list-header svelte-1x7qm6n\" aria-hidden=\"true\"><span> </span> <span> </span> <span> </span> <span class=\"relay-copy-column\" aria-hidden=\"true\"></span></div> <ul class=\"svelte-1x7qm6n\"></ul>", 1), Ew = F("<span style=\"color: #888;\"> </span>"), eT = F("<div class=\"setting-section svelte-1x7qm6n\"><div class=\"setting-row\"><div class=\"setting-label-with-icon svelte-1x7qm6n\"><span class=\"setting-menu-icon setting-menu-mask-icon relay-refresh-setting-icon svelte-1x7qm6n\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <div class=\"setting-control svelte-1x7qm6n\"><!></div></div> <!> <div class=\"setting-info svelte-1x7qm6n\"><!> <div class=\"relay-list svelte-1x7qm6n\"><!></div></div></div>"), tT = {
	hash: "svelte-1x7qm6n",
	code: ".setting-section.svelte-1x7qm6n {gap:20px;}.setting-label-with-icon.svelte-1x7qm6n {flex:1 1 auto;}.setting-control.svelte-1x7qm6n {flex-shrink:0;}.setting-control.svelte-1x7qm6n .btn-text {white-space:nowrap;}.refresh-spinner-slot.svelte-1x7qm6n {display:flex;width:24px;height:24px;align-items:center;justify-content:center;flex-shrink:0;}.refresh-spinner-slot.svelte-1x7qm6n .refresh-spinner {width:20px;color:currentColor;}.relay-refresh-setting-icon.svelte-1x7qm6n {mask-image:var(--ehagaki-icon-73796e635f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.setting-info.svelte-1x7qm6n {margin-inline-start:10px;}.host-relay-note.svelte-1x7qm6n {display:block;margin:0 10px 4px;color:var(--text-light);font-size:0.8125rem;}.rotate-right-icon.svelte-1x7qm6n {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.relay-list.svelte-1x7qm6n {margin-inline-start:10px;.relay-list-header:where(.svelte-1x7qm6n),\n        li:where(.svelte-1x7qm6n) {display:grid;grid-template-columns:minmax(0, 1fr) 48px 52px 44px;align-items:stretch;column-gap:8px;}.relay-list-header:where(.svelte-1x7qm6n) {align-items:center;margin-top:0;padding-bottom:4px;border-bottom:1px solid var(--border-hr);color:var(--text-light);font-size:0.8125rem;font-weight:600;}ul:where(.svelte-1x7qm6n) {margin:0;padding-inline-start:0;font-size:0.9375rem;list-style:none;}li:where(.svelte-1x7qm6n) {color:var(--text-light);padding:0;border-bottom:1px solid var(--border-hr);}li:where(.svelte-1x7qm6n) > :where(.svelte-1x7qm6n):not(.relay-copy-cell) {padding-block:6px;}li:where(.svelte-1x7qm6n):last-child {border-bottom:none;}.relay-url:where(.svelte-1x7qm6n),\n        .relay-capability:where(.svelte-1x7qm6n) {align-self:center;}.relay-url:where(.svelte-1x7qm6n) {min-width:0;overflow-wrap:anywhere;}.relay-copy-cell:where(.svelte-1x7qm6n) {display:flex;align-items:stretch;justify-content:flex-end;min-width:0;min-height:44px;}button.relay-copy-btn {width:44px;min-width:44px;height:100%;min-height:44px;padding:0;border:none;border-radius:0;opacity:1;backdrop-filter:none;--btn-bg: var(--dialog-bg);background-color:transparent;background-image:none;}\n\n        @media (hover: hover) and (pointer: fine) {button.relay-copy-btn:hover:not(:disabled) {background-color:var(--button-hover-bg);color:var(--button-hover-color);}button.relay-copy-btn:hover:not(:disabled) .relay-copy-icon {background-color:var(--icon-hover-color);}\n        }.relay-copy-icon:where(.svelte-1x7qm6n) {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.relay-capability:where(.svelte-1x7qm6n) {color:var(--text-light);font-weight:700;text-align:center;}.relay-capability.enabled:where(.svelte-1x7qm6n) {color:var(--theme);}.relay-check-icon:where(.svelte-1x7qm6n) {display:inline-block;width:20px;height:20px;vertical-align:middle;mask-image:var(--ehagaki-icon-636865636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}"
};
function nT(e, t) {
	mt(t, !0), xt(e, tT);
	let n = () => bn(D, "$_", r), [r, i] = gn(), a = yn(t, "hostRelayConfigActive", 3, !1);
	function o(e) {
		return e ? Array.isArray(e) ? e.map((e) => ({
			url: ir.normalizeRelayUrl(e),
			read: !0,
			write: !0
		})) : Object.entries(e).map(([e, t]) => ({
			url: ir.normalizeRelayUrl(e),
			read: t.read,
			write: t.write
		})) : [];
	}
	let s = G(() => o(t.relayConfig)), c = K(!1), l = K(!1), u = G(() => n()(a() ? "settingsDialog.refresh_profile_and_follows" : "settingsDialog.refresh_relays_profile_and_follows"));
	async function d(e, t) {
		return t.stopPropagation(), fe(e, "URL", navigator, window);
	}
	var f = eT(), p = W(f), m = W(p), h = B(W(m), 2), g = V(h, !0);
	L(m);
	var _ = B(m, 2), v = W(_);
	{
		let e = G(() => H(c) ? "true" : void 0);
		b(v, {
			variant: "default",
			shape: "rounded",
			contentLayout: "iconText",
			className: "refresh-relays-profile-btn",
			onClick: async function() {
				if (!H(c)) {
					q(c, !0), q(l, !1);
					try {
						q(l, await t.onRefreshRelaysAndProfile?.() === "unavailable");
					} finally {
						q(c, !1);
					}
				}
			},
			get disabled() {
				return H(c);
			},
			get ariaLabel() {
				return H(u);
			},
			get "aria-busy"() {
				return H(e);
			},
			children: (e, t) => {
				var r = yw(), i = mn(r), a = (e) => {
					var t = _w(), n = W(t);
					N(n, {
						variant: "spinner",
						showLoader: !0,
						loaderSize: 20,
						ariaHidden: !0,
						customClass: "refresh-spinner"
					}), L(t), I(e, t);
				}, o = (e) => {
					var t = vw();
					I(e, t);
				};
				z(i, (e) => {
					H(c) ? e(a) : e(o, -1);
				});
				var s = B(i, 2), l = V(s, !0);
				U((e) => R(l, e), [() => n()("settingsDialog.refresh")]), I(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	L(_), L(p);
	var y = B(p, 2), x = (e) => {
		var t = bw(), r = V(t, !0);
		U((e) => R(r, e), [() => n()("settingsDialog.follow_list_refresh_failed")]), I(e, t);
	};
	z(y, (e) => {
		H(l) && e(x);
	});
	var S = B(y, 2), C = W(S), w = (e) => {
		var t = xw(), r = V(t, !0);
		U((e) => R(r, e), [() => n()("settingsDialog.host_relay_config") || "ホストから一時的に指定されています"]), I(e, t);
	};
	z(C, (e) => {
		a() && e(w);
	});
	var T = B(C, 2), E = W(T), O = (e) => {
		var t = Tw(), r = mn(t), i = W(r), a = V(i, !0), o = B(i, 2), c = V(o, !0), l = B(o, 2), u = V(l, !0);
		St(2), L(r);
		var f = B(r, 2);
		wt(f, 21, () => H(s), (e) => e.url, (e, t) => {
			var r = ww(), i = W(r), a = V(i, !0), o = B(i, 2);
			let s;
			var c = W(o), l = (e) => {
				var t = Sw();
				I(e, t);
			}, u = (e) => {
				var t = tn("–");
				I(e, t);
			};
			z(c, (e) => {
				H(t).read ? e(l) : e(u, -1);
			}), L(o);
			var f = B(o, 2);
			let p;
			var m = W(f), h = (e) => {
				var t = Sw();
				I(e, t);
			}, g = (e) => {
				var t = tn("–");
				I(e, t);
			};
			z(m, (e) => {
				H(t).write ? e(h) : e(g, -1);
			}), L(f);
			var _ = B(f, 2), v = W(_);
			{
				let e = G(() => `${n()("settingsDialog.copy_relay_url") || "リレーURLをコピー"}: ${H(t).url}`), r = G(() => n()("common.copySuccess"));
				b(v, {
					shape: "square",
					variant: "default",
					className: "relay-copy-btn",
					get ariaLabel() {
						return H(e);
					},
					onClick: (e) => d(H(t).url, e),
					get floatingMessage() {
						return H(r);
					},
					children: (e, t) => {
						var n = Cw();
						I(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			L(_), L(r), U((e, n) => {
				R(a, H(t).url), s = _t(o, 1, "relay-capability svelte-1x7qm6n", null, s, { enabled: H(t).read }), wn(o, "aria-label", e), p = _t(f, 1, "relay-capability svelte-1x7qm6n", null, p, { enabled: H(t).write }), wn(f, "aria-label", n);
			}, [() => H(t).read ? n()("settingsDialog.relay_read_enabled") || "Read enabled" : n()("settingsDialog.relay_read_disabled") || "Read disabled", () => H(t).write ? n()("settingsDialog.relay_write_enabled") || "Write enabled" : n()("settingsDialog.relay_write_disabled") || "Write disabled"]), I(e, r);
		}), L(f), U((e, t, n) => {
			R(a, e), R(c, t), R(u, n);
		}, [
			() => n()("settingsDialog.relay") || "リレー",
			() => n()("settingsDialog.relay_read") || "Read",
			() => n()("settingsDialog.relay_write") || "Write"
		]), I(e, t);
	}, k = (e) => {
		var t = Ew(), r = V(t, !0);
		U((e) => R(r, e), [() => n()("settingsDialog.no_relay_info") || "リレー情報なし"]), I(e, t);
	};
	z(E, (e) => {
		H(s).length > 0 ? e(O) : e(k, -1);
	}), L(T), L(S), L(f), U(() => R(g, H(u))), I(e, f), fn(), i();
}
var rT = F("<div class=\"local-relay-url-clear-icon svg-icon svelte-zqf0o\" aria-hidden=\"true\"></div>"), iT = F("<div class=\"setting-section\"><div class=\"setting-row local-relay-row svelte-zqf0o\"><div class=\"setting-label-with-icon local-relay-label-group svelte-zqf0o\"><span class=\"setting-menu-icon setting-menu-mask-icon local-relay-setting-icon svelte-zqf0o\" aria-hidden=\"true\"></span> <label id=\"local-relay-url-label\" class=\"setting-label local-relay-label svelte-zqf0o\" for=\"local-relay-url\"> </label></div> <div class=\"setting-control local-relay-control svelte-zqf0o\"><div class=\"local-relay-url-input-shell svelte-zqf0o\"><input id=\"local-relay-url\" class=\"local-relay-url-input svelte-zqf0o\" type=\"url\" placeholder=\"ws://127.0.0.1:4869/\" aria-describedby=\"local-relay-error\"/> <!></div> <span id=\"local-relay-error\" class=\"svelte-zqf0o\"><!></span> <div class=\"actions svelte-zqf0o\"><!> <!></div></div></div></div>"), aT = {
	hash: "svelte-zqf0o",
	code: ".local-relay-row.svelte-zqf0o {align-items:flex-start;gap:12px;}.local-relay-label-group.svelte-zqf0o {flex:1 1 auto;min-width:0;align-items:flex-start;padding-block-start:10px;}.local-relay-setting-icon.svelte-zqf0o {mask-image:var(--ehagaki-icon-646576696365735f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.local-relay-label.svelte-zqf0o {flex:1 1 auto;min-width:0;margin-block:0;align-items:flex-start;}.local-relay-control.svelte-zqf0o {flex:0 1 260px;min-width:0;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:4px;margin-block:0;}.local-relay-url-input-shell.svelte-zqf0o {position:relative;display:flex;align-items:center;min-width:0;width:100%;}.local-relay-url-input.svelte-zqf0o {box-sizing:border-box;flex:1 1 auto;width:100%;min-width:0;min-height:44px;padding:8px 47px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.local-relay-url-input[aria-invalid=\"true\"].svelte-zqf0o {border-color:var(--danger);}.ehagaki-app-root button.local-relay-url-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.local-relay-url-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.local-relay-url-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.local-relay-url-clear-button:focus-visible,\n    .ehagaki-app-root button.local-relay-url-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.local-relay-url-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.local-relay-url-clear-icon.svelte-zqf0o {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}#local-relay-error.svelte-zqf0o {color:var(--danger);font-size:0.875rem;line-height:1.4;}.actions.svelte-zqf0o {display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:flex-end;}"
};
function oT(e, t) {
	mt(t, !0), xt(e, aT);
	let n = () => bn(D, "$_", r), [r, i] = gn(), a = K(nn(ye.localRelayUrl ?? "")), o = K(null), s = K(null);
	function c(e) {
		if (e.trim() && !u(e)) q(o, "invalid");
		else try {
			ye.setLocalRelayUrl(e), q(a, ye.localRelayUrl ?? "", !0), q(o, null);
		} catch {
			q(o, "storage");
		}
	}
	function l() {
		q(a, ""), q(o, null), setTimeout(() => {
			H(s)?.focus({ preventScroll: !0 });
		}, 0);
	}
	var d = iT(), f = W(d), p = W(f), m = B(W(p), 2), h = V(m, !0);
	L(p);
	var g = B(p, 2), _ = W(g), v = W(_);
	on(v), wn(v, "spellcheck", !1), ln(v, (e) => q(s, e), () => H(s));
	var y = B(v, 2), x = (e) => {
		{
			let t = G(() => n()("clearInput") || "入力内容を消去");
			b(e, {
				type: "button",
				className: "local-relay-url-clear-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return H(t);
				},
				onClick: l,
				get onmousedown() {
					return ee;
				},
				get ontouchstart() {
					return ee;
				},
				children: (e, t) => {
					var n = rT();
					I(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	z(y, (e) => {
		H(a).length > 0 && e(x);
	}), L(_);
	var S = B(_, 2), C = W(S), w = (e) => {
		var t = tn();
		U((e) => R(t, e), [() => n()(`settingsDialog.local_relay_${H(o)}_error`)]), I(e, t);
	};
	z(C, (e) => {
		H(o) && e(w);
	}), L(S);
	var T = B(S, 2), E = W(T);
	b(E, {
		variant: "default",
		shape: "rounded",
		onClick: () => c(H(a)),
		children: (e, t) => {
			St();
			var r = tn();
			U((e) => R(r, e), [() => n()("settingsDialog.local_relay_save")]), I(e, r);
		},
		$$slots: { default: !0 }
	});
	var O = B(E, 2);
	b(O, {
		variant: "default",
		shape: "rounded",
		onClick: () => c(""),
		children: (e, t) => {
			St();
			var r = tn();
			U((e) => R(r, e), [() => n()("settingsDialog.local_relay_clear")]), I(e, r);
		},
		$$slots: { default: !0 }
	}), L(T), L(g), L(f), L(d), U((e) => {
		R(h, e), wn(v, "aria-invalid", H(o) === "invalid" ? "true" : void 0), wn(S, "role", H(o) ? "alert" : void 0);
	}, [() => n()("settingsDialog.local_relay_url")]), pt("input", v, () => {
		q(o, null);
	}), un(v, () => H(a), (e) => q(a, e)), I(e, d), fn(), i();
}
Ct(["input"]);
var sT = F("<table class=\"popover-table svelte-7juqqk\"><thead class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th></tr></thead><tbody class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr></tbody></table>"), cT = F("<div class=\"radio-pair svelte-7juqqk\"></div>"), lT = F("<table class=\"popover-table svelte-7juqqk\"><thead class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th></tr></thead><tbody class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr></tbody></table>"), uT = F("<div class=\"setting-section svelte-7juqqk\"><div class=\"setting-row compression-setting-row svelte-7juqqk\"><div class=\"setting-label-wrapper svelte-7juqqk\"><div class=\"setting-label-with-icon svelte-7juqqk\"><span class=\"setting-menu-icon setting-menu-mask-icon image-quality-icon svelte-7juqqk\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <!></div> <!></div></div> <div class=\"setting-section svelte-7juqqk\"><div class=\"setting-row compression-setting-row svelte-7juqqk\"><div class=\"setting-label-wrapper svelte-7juqqk\"><div class=\"setting-label-with-icon svelte-7juqqk\"><span class=\"setting-menu-icon setting-menu-mask-icon video-quality-icon svelte-7juqqk\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <!></div> <!></div></div>", 1), dT = {
	hash: "svelte-7juqqk",
	code: ".setting-label-wrapper.svelte-7juqqk {display:flex;align-items:center;gap:4px;flex-wrap:wrap;flex:1 1 auto;min-width:0;}.setting-label-with-icon.svelte-7juqqk {flex:0 1 auto;max-width:calc(100% - 48px);}.image-quality-icon.svelte-7juqqk {mask-image:var(--ehagaki-icon-696d6167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.video-quality-icon.svelte-7juqqk {mask-image:var(--ehagaki-icon-6d6f7669655f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 430px) {.compression-setting-row.svelte-7juqqk {flex-direction:column;align-items:stretch;gap:8px;}.compression-setting-row > .setting-control.radio-group {width:100%;justify-content:flex-end;margin-block:0;}\n    }.popover-table {border-collapse:collapse;font-size:1rem;th.svelte-7juqqk,\n        td.svelte-7juqqk {padding:4px 8px;text-align:start;}th.svelte-7juqqk {font-weight:600;border-bottom:1px solid var(--border);}td.svelte-7juqqk {font-weight:normal;}}.radio-group {display:flex;gap:4px;flex-wrap:wrap;button {font-size:0.875rem;padding:10px;min-height:50px;min-width:44px;font-weight:normal;}}.radio-pair.svelte-7juqqk {display:flex;gap:4px;}"
};
function fT(e, t) {
	mt(t, !0), xt(e, dT);
	let n = () => bn(D, "$_", r), [r, i] = gn();
	var a = uT(), o = mn(a), s = W(o), c = W(s), l = W(c), u = B(W(l), 2), f = V(u, !0);
	L(l);
	var p = B(l, 2);
	{
		let e = G(() => n()("settingsDialog.image_compression_settings_description"));
		tr(p, {
			side: "top",
			get ariaLabel() {
				return H(e);
			},
			children: (e, t) => {
				var r = sT(), i = W(r), a = W(i), o = W(a), s = V(o, !0), c = B(o), l = V(c, !0), u = B(c), d = V(u, !0);
				L(a), L(i);
				var f = B(i), p = W(f), m = W(p), h = V(m, !0), g = B(m), _ = V(g), v = B(g), y = V(v);
				L(p);
				var b = B(p), x = W(b), S = V(x, !0), C = B(x), T = V(C), E = B(C), D = V(E);
				L(b);
				var O = B(b), k = W(O), A = V(k, !0), j = B(k), M = V(j), ee = B(j), N = V(ee);
				L(O), L(f), L(r), U((e, t, n, r, i, a, o, c, u) => {
					R(s, e), R(l, t), R(d, n), R(h, r), R(_, `${w.high.maxShortEdge ?? ""}px`), R(y, `${i ?? ""}%`), R(S, a), R(T, `${w.medium.maxShortEdge ?? ""}px`), R(D, `${o ?? ""}%`), R(A, c), R(M, `${w.low.maxShortEdge ?? ""}px`), R(N, `${u ?? ""}%`);
				}, [
					() => n()("settingsDialog.info_header_setting"),
					() => n()("settingsDialog.info_header_short_edge"),
					() => n()("settingsDialog.info_header_quality"),
					() => n()("settingsDialog.quality_high"),
					() => Math.round(w.high.quality * 100),
					() => n()("settingsDialog.quality_medium"),
					() => Math.round(w.medium.quality * 100),
					() => n()("settingsDialog.quality_low"),
					() => Math.round(w.low.quality * 100)
				]), I(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	L(c);
	var m = B(c, 2);
	{
		let e = G(() => n()("settingsDialog.image_quality_setting"));
		vt(m, () => A, (n, r) => {
			r(n, {
				class: "setting-control radio-group",
				name: "compression",
				orientation: "horizontal",
				get value() {
					return t.selectedCompression;
				},
				get "aria-label"() {
					return H(e);
				},
				get onValueChange() {
					return t.onCompressionChange;
				},
				children: (e, n) => {
					var r = vn(), i = mn(r);
					wt(i, 17, () => t.compressionPairs, En, (e, t) => {
						var n = cT();
						wt(n, 21, () => H(t), En, (e, t) => {
							ce(e, {
								get value() {
									return H(t).value;
								},
								variant: "default",
								shape: "rounded",
								get ariaLabel() {
									return H(t).label;
								},
								children: (e, n) => {
									St();
									var r = tn();
									U(() => R(r, H(t).label)), I(e, r);
								},
								$$slots: { default: !0 }
							});
						}), L(n), I(e, n);
					}), I(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	L(s), L(o);
	var h = B(o, 2), g = W(h), _ = W(g), v = W(_), y = B(W(v), 2), b = V(y, !0);
	L(v);
	var x = B(v, 2);
	{
		let e = G(() => n()("settingsDialog.video_compression_settings_description"));
		tr(x, {
			side: "top",
			get ariaLabel() {
				return H(e);
			},
			children: (e, t) => {
				var r = lT(), i = W(r), a = W(i), o = W(a), s = V(o, !0), c = B(o), l = V(c, !0);
				L(a), L(i);
				var u = B(i), f = W(u), p = W(f), m = V(p, !0), h = B(p), g = V(h);
				L(f);
				var _ = B(f), v = W(_), y = V(v, !0), b = B(v), x = V(b);
				L(_);
				var S = B(_), C = W(S), w = V(C, !0), T = B(C), E = V(T);
				L(S), L(u), L(r), U((e, t, n, r, i) => {
					R(s, e), R(l, t), R(m, n), R(g, `${d.high.maxSize ?? ""}px`), R(y, r), R(x, `${d.medium.maxSize ?? ""}px`), R(w, i), R(E, `${d.low.maxSize ?? ""}px`);
				}, [
					() => n()("settingsDialog.info_header_setting"),
					() => n()("settingsDialog.info_header_pixels"),
					() => n()("settingsDialog.quality_high"),
					() => n()("settingsDialog.quality_medium"),
					() => n()("settingsDialog.quality_low")
				]), I(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	L(_);
	var S = B(_, 2);
	{
		let e = G(() => n()("settingsDialog.video_quality_setting"));
		vt(S, () => A, (n, r) => {
			r(n, {
				class: "setting-control radio-group",
				name: "videoCompression",
				orientation: "horizontal",
				get value() {
					return t.selectedVideoCompression;
				},
				get "aria-label"() {
					return H(e);
				},
				get onValueChange() {
					return t.onVideoCompressionChange;
				},
				children: (e, n) => {
					var r = vn(), i = mn(r);
					wt(i, 17, () => t.videoCompressionPairs, En, (e, t) => {
						var n = cT();
						wt(n, 21, () => H(t), En, (e, t) => {
							ce(e, {
								get value() {
									return H(t).value;
								},
								variant: "default",
								shape: "rounded",
								get ariaLabel() {
									return H(t).label;
								},
								children: (e, n) => {
									St();
									var r = tn();
									U(() => R(r, H(t).label)), I(e, r);
								},
								$$slots: { default: !0 }
							});
						}), L(n), I(e, n);
					}), I(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	L(g), L(h), U((e, t) => {
		R(f, e), R(b, t);
	}, [() => n()("settingsDialog.image_quality_setting"), () => n()("settingsDialog.video_quality_setting")]), I(e, a), fn(), i();
}
var pT = F("<option> </option>"), mT = F("<div class=\"url-clear-input-icon svg-icon svelte-odrb59\" aria-hidden=\"true\"></div>"), hT = F("<span class=\"form-error svelte-odrb59\" role=\"alert\"> </span>"), gT = F("<label class=\"svelte-odrb59\"><span> </span> <select class=\"svelte-odrb59\"><option>Blossom</option><option>NIP-96 legacy</option><option>Custom HTTP</option></select></label> <div class=\"url-field svelte-odrb59\"><label for=\"upload-destination-url-input\" class=\"svelte-odrb59\"><span>URL</span></label> <div class=\"url-input-shell svelte-odrb59\"><input id=\"upload-destination-url-input\" class=\"upload-destination-url-input svelte-odrb59\" inputmode=\"url\"/> <!></div> <!></div>", 1), _T = F("<div class=\"destination-form svelte-odrb59\"><label class=\"svelte-odrb59\"><span> </span> <select class=\"svelte-odrb59\"><optgroup label=\"Blossom\"></optgroup><optgroup label=\"NIP-96\"></optgroup><option>custom</option></select></label> <!> <div class=\"checkbox-group svelte-odrb59\"><label class=\"checkbox-row svelte-odrb59\"><input type=\"checkbox\" class=\"svelte-odrb59\"/> <span> </span></label> <label class=\"checkbox-row svelte-odrb59\"><input type=\"checkbox\" class=\"svelte-odrb59\"/> <span> </span></label></div> <div class=\"form-actions svelte-odrb59\"><!> <!></div></div>"), vT = F("<span class=\"btn-text\"> </span>"), yT = F("<div class=\"blossom-test-popover svelte-odrb59\"><p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p></div>"), bT = F("<span class=\"badge default-badge svelte-odrb59\"> </span>"), xT = F("<span class=\"badge muted svelte-odrb59\"> </span>"), ST = F("<button type=\"button\" class=\"mime-toggle svelte-odrb59\"> </button>"), CT = F("<span class=\"more-icon svg-icon svelte-odrb59\" aria-hidden=\"true\"></span>"), wT = F("<!> <!> <!> <!> <!> <!>", 1), TT = F("<!> <!>", 1), ET = F("<span class=\"test-result-detail svelte-odrb59\"> </span>"), eE = F("<span> </span> <!>", 1), tE = F("<div role=\"status\" aria-live=\"polite\"><!></div>"), nE = F("<div class=\"destination-row svelte-odrb59\" role=\"listitem\"><div class=\"destination-main svelte-odrb59\"><div class=\"destination-content svelte-odrb59\"><div class=\"destination-title svelte-odrb59\"><span class=\"destination-name svelte-odrb59\"> </span> <!> <!></div> <div class=\"destination-meta svelte-odrb59\"> </div> <div class=\"destination-meta mime-meta svelte-odrb59\"><span> </span> <!></div></div> <div class=\"destination-actions svelte-odrb59\"><!> <!></div></div> <!> <!></div>"), rE = F("<div class=\"bud03-popover svelte-odrb59\"><p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p></div>"), iE = F("<p> <!></p>"), aE = F("<div class=\"test-result svelte-odrb59\" role=\"status\" aria-live=\"polite\"><p> </p> <!></div>"), oE = F("<section class=\"relay-sync-section svelte-odrb59\"><div class=\"relay-sync-toolbar svelte-odrb59\"><div class=\"section-heading svelte-odrb59\"><h3 class=\"svelte-odrb59\"> </h3></div> <div class=\"panel-actions svelte-odrb59\"><!> <!></div> <!></div> <!></section>"), sE = F("<div class=\"upload-panel svelte-odrb59\"><div class=\"list-heading svelte-odrb59\"><div class=\"section-heading svelte-odrb59\"><h3 class=\"svelte-odrb59\"> </h3> <!></div> <!></div> <!> <div class=\"destination-list svelte-odrb59\" role=\"list\"></div> <!></div>"), cE = F("<div class=\"setting-section upload-destination-section svelte-odrb59\"><div class=\"setting-row\"><div class=\"setting-label-group svelte-odrb59\"><div class=\"setting-label-with-icon\"><span class=\"setting-menu-icon setting-menu-mask-icon upload-destination-setting-icon svelte-odrb59\" aria-hidden=\"true\"></span> <span class=\"upload-destination-label-copy svelte-odrb59\"><span class=\"setting-label\"> </span> <span class=\"upload-summary svelte-odrb59\"> </span></span></div></div> <div class=\"setting-control svelte-odrb59\"><!></div></div> <!></div>"), lE = {
	hash: "svelte-odrb59",
	code: ".upload-destination-section.svelte-odrb59 {display:flex;flex-direction:column;gap:12px;}.upload-destination-setting-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-636c6f75645f75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.upload-destination-label-copy.svelte-odrb59 {display:flex;flex-direction:column;min-width:0;}.setting-label-group.svelte-odrb59 {min-width:0;}.setting-control.svelte-odrb59 {flex-shrink:0;}.upload-summary.svelte-odrb59 {overflow-wrap:anywhere;}.upload-destination-manage-btn {white-space:nowrap;}.upload-summary.svelte-odrb59,\n    .destination-meta.svelte-odrb59 {color:var(--text-light);font-size:0.875rem;}.mime-meta.svelte-odrb59 {display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere;}.mime-toggle.svelte-odrb59 {min-inline-size:0;min-block-size:0;height:auto;border:none;background:transparent;color:var(--link);cursor:pointer;font:inherit;padding:0;text-decoration:underline;}.upload-panel.svelte-odrb59 {display:flex;flex-direction:column;gap:12px;}.list-heading.svelte-odrb59 {display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;}.section-heading.svelte-odrb59 {display:flex;align-items:center;gap:2px;min-width:0;}h3.svelte-odrb59 {margin:0;font-size:0.95rem;font-weight:600;min-width:0;}.destination-list.svelte-odrb59 {min-width:0;}.destination-row.svelte-odrb59 {padding:10px 0;border-bottom:1px solid var(--border);display:flex;flex-direction:column;gap:6px;}.destination-row.svelte-odrb59:first-child {padding-top:0;}.destination-row.svelte-odrb59:last-child {border-bottom:0;padding-bottom:0;}.destination-form.svelte-odrb59 {border:1px solid var(--border);border-radius:var(--radius);padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0;}.destination-title.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-weight:600;}.destination-name.svelte-odrb59 {overflow-wrap:anywhere;min-width:0;}.destination-main.svelte-odrb59 {display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;}.destination-content.svelte-odrb59 {min-width:0;display:flex;flex:1 1 200px;flex-direction:column;gap:2px;overflow-wrap:anywhere;}.destination-menu-trigger {display:inline-flex;justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0;border-radius:var(--radius);color:var(--text);background:transparent;}.more-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.destination-menu-content {box-sizing:border-box;max-width:min(240px, var(--bits-dropdown-menu-content-available-width));max-height:var(--bits-dropdown-menu-content-available-height);overflow:auto;padding:4px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);z-index:100002;}.destination-menu-item {display:flex;align-items:center;min-height:44px;padding:8px 12px;box-sizing:border-box;border-radius:var(--radius);overflow-wrap:anywhere;cursor:pointer;}.destination-menu-item[data-highlighted]:not([data-disabled]) {background:var(--btn-hover-bg);}.destination-menu-item[data-disabled] {opacity:0.5;cursor:default;}.destination-menu-separator {height:1px;background:var(--border);margin:4px;}.relay-sync-section.svelte-odrb59 {border-top:1px solid var(--border);padding-top:12px;display:flex;flex-direction:column;gap:8px;min-width:0;}.relay-sync-toolbar.svelte-odrb59 {display:flex;align-items:center;gap:10px;min-width:0;white-space:nowrap;}.relay-sync-toolbar.svelte-odrb59 .panel-actions:where(.svelte-odrb59) {flex-wrap:nowrap;gap:4px;}.badge.svelte-odrb59 {border:1px solid var(--border);border-radius:999px;padding:2px 7px;font-size:0.75rem;font-weight:400;}.badge.default-badge.svelte-odrb59 {background-color:var(--theme);border-color:var(--theme);color:white;font-weight:500;}.badge.muted.svelte-odrb59 {opacity:0.6;}.destination-actions.svelte-odrb59,\n    .form-actions.svelte-odrb59,\n    .panel-actions.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:6px;}.form-actions.svelte-odrb59 {justify-content:flex-end;}.destination-actions.svelte-odrb59 {justify-content:flex-end;margin-inline-start:auto;}.test-result.svelte-odrb59 {overflow-wrap:anywhere;font-size:0.875rem;color:var(--text-light);}.test-result-detail.svelte-odrb59 {display:block;}.test-result.error.svelte-odrb59 {color:var(--danger);}.form-error.svelte-odrb59 {color:var(--danger);font-size:0.875rem;}.bud03-popover.svelte-odrb59 {display:flex;flex-direction:column;gap:8px;font-size:0.875rem;line-height:1.5;}.bud03-popover.svelte-odrb59 p:where(.svelte-odrb59) {margin:0;}.blossom-test-popover.svelte-odrb59 {display:flex;flex-direction:column;gap:8px;font-size:0.875rem;line-height:1.5;}.blossom-test-popover.svelte-odrb59 p:where(.svelte-odrb59) {margin:0;}label.svelte-odrb59 {display:flex;flex-direction:column;gap:4px;font-size:0.875rem;}.url-field.svelte-odrb59 {display:flex;flex-direction:column;gap:4px;font-size:0.875rem;}.url-input-shell.svelte-odrb59 {position:relative;display:flex;align-items:center;min-width:0;}.upload-destination-url-input.svelte-odrb59 {flex:1 1 auto;min-width:0;min-height:46px;padding:8px 47px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;outline:none;}.upload-destination-url-input.svelte-odrb59:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.upload-destination-url-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.upload-destination-url-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.upload-destination-url-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.upload-destination-url-clear-button:focus-visible,\n    .ehagaki-app-root button.upload-destination-url-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.upload-destination-url-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.upload-destination-url-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.url-clear-input-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.checkbox-group.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:16px;}.checkbox-row.svelte-odrb59 {flex-direction:row;align-items:center;gap:8px;min-height:32px;}.checkbox-row.svelte-odrb59 input[type=\"checkbox\"]:where(.svelte-odrb59) {width:24px;height:24px;min-height:24px;margin:0;padding:0;accent-color:var(--theme);}input.svelte-odrb59,\n    select.svelte-odrb59 {width:100%;min-height:42px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;font-size:1rem;}input.svelte-odrb59:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}select.svelte-odrb59:focus-visible {outline:2px solid currentColor;outline-offset:-1px;}"
};
function uE(e, t) {
	let r = en();
	mt(t, !0), xt(e, lE);
	let a = () => bn(D, "$_", o), [o, s] = gn(), l = (e) => {
		var t = _T(), n = W(t), r = W(n), i = V(r, !0), o = B(r, 2), s = W(o);
		wt(s, 21, () => se, En, (e, t) => {
			var n = pT(), r = V(n, !0), i = {};
			U(() => {
				R(r, H(t).name), i !== (i = H(t).id) && (n.value = (n.__value = i) ?? "");
			}), I(e, n);
		}), L(s);
		var c = B(s);
		wt(c, 21, () => ce, En, (e, t) => {
			var n = pT(), r = V(n, !0), i = {};
			U(() => {
				R(r, H(t).name), i !== (i = H(t).id) && (n.value = (n.__value = i) ?? "");
			}), I(e, n);
		}), L(c);
		var l = B(c);
		l.value = l.__value = "custom", L(o), ln(o, (e) => q(h, e), () => H(h));
		var u;
		Cn(o), L(n);
		var d = B(n, 2), f = (e) => {
			var t = gT(), n = mn(t), r = W(n), i = V(r, !0), o = B(r, 2), s = W(o);
			s.value = s.__value = "blossom";
			var c = B(s);
			c.value = c.__value = "nip96";
			var l = B(c);
			l.value = l.__value = "custom-http", L(o), Cn(o), L(n);
			var u = B(n, 2), d = B(W(u), 2), f = W(d);
			on(f), ln(f, (e) => q(E, e), () => H(E));
			var p = B(f, 2), m = (e) => {
				{
					let t = G(() => a()("clearInput") || "入力内容を消去");
					b(e, {
						type: "button",
						className: "upload-destination-url-clear-button",
						variant: "default",
						shape: "square",
						contentLayout: "icon",
						get ariaLabel() {
							return H(t);
						},
						onClick: ye,
						get onmousedown() {
							return ee;
						},
						get ontouchstart() {
							return ee;
						},
						children: (e, t) => {
							var n = mT();
							I(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			}, h = G(() => H(O).serverUrl.trim().length > 0);
			z(p, (e) => {
				H(h) && e(m);
			}), L(d);
			var g = B(d, 2), _ = (e) => {
				var t = hT(), n = V(t, !0);
				U(() => R(n, H(A))), I(e, t);
			};
			z(g, (e) => {
				H(A) && e(_);
			}), L(u), U((e) => R(i, e), [() => a()("settingsDialog.uploadDestinationProtocol") || "Protocol"]), pt("change", o, () => q(A, null)), gt(o, () => H(O).protocol, (e) => H(O).protocol = e), pt("input", f, () => q(A, null)), un(f, () => H(O).serverUrl, (e) => H(O).serverUrl = e), I(e, t);
		};
		z(d, (e) => {
			H(O).presetId === "custom" && e(f);
		});
		var p = B(d, 2), m = W(p), g = W(m);
		on(g);
		var _ = B(g, 2), v = V(_, !0);
		L(m);
		var y = B(m, 2), x = W(y);
		on(x);
		var S = B(x, 2), C = V(S, !0);
		L(y), L(p);
		var w = B(p, 2), T = W(w);
		b(T, {
			variant: "default",
			shape: "rounded",
			onClick: pe,
			children: (e, t) => {
				St();
				var n = tn();
				U((e) => R(n, e), [() => a()("postComponent.cancel") || "キャンセル"]), I(e, n);
			},
			$$slots: { default: !0 }
		});
		var D = B(T, 2);
		{
			let e = G(() => !H(O).serverUrl.trim());
			b(D, {
				variant: "primary",
				shape: "rounded",
				onClick: xe,
				get disabled() {
					return H(e);
				},
				children: (e, t) => {
					St();
					var n = tn();
					U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationSave") || "保存"]), I(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		L(w), L(t), U((e, t, n) => {
			R(i, e), u !== (u = H(O).presetId) && (o.value = (o.__value = u) ?? "", Et(o, u)), R(v, t), R(C, n);
		}, [
			() => a()("settingsDialog.uploadDestinationPreset") || "プリセット",
			() => a()("settingsDialog.uploadDestinationEnabled") || "有効",
			() => a()("settingsDialog.uploadDestinationDefault") || "使用先にする"
		]), pt("change", o, (e) => ve(e.currentTarget.value)), pn(g, () => H(O).enabled, (e) => H(O).enabled = e), pn(x, () => H(O).isDefault, (e) => H(O).isDefault = e), I(e, t);
	}, u = yn(t, "rxNostr", 3, null), d = nr().overlayTarget, p = K(void 0), h = K(void 0), _ = null, v = K(null), y = m.find((e) => e.id === "blossom-band"), x = {
		id: "",
		protocol: y.protocol,
		serverUrl: y.serverUrl,
		presetId: y.id,
		enabled: !0,
		isDefault: !0
	}, C = K(!1), w = K(!1), T = K(null), E = K(null), O = K(nn({ ...x })), k = K(null), A = K(null), j = K(nn({})), M = G(() => te.value), N = K(null), P = G(() => Ee().pubkeyHex), ne = G(() => !!(u() && H(P))), ie = new Map(m.map((e) => [e.id, e])), ae = [
		"blossom-band",
		"cdn-nostrcheck-me",
		"nostr-download",
		"blossom-primal-net",
		"files-sovbit-host"
	], oe = [
		"nostr-build",
		"nostrcheck-me",
		"share-yabu-me",
		"nostpic-com"
	], se = ae.map((e) => ie.get(e)), ce = oe.map((e) => ie.get(e));
	hn(() => {
		q(N, H(P), !0), te.load(H(N));
	}), Sn(() => {
		H(N) !== H(P) && (q(N, H(P), !0), q(k, null), q(v, null), te.load(H(N)));
	});
	function ue(e) {
		if (!e) return a()("settingsDialog.uploadDestinationUnknown") || "未確認";
		let t = [
			"B",
			"KB",
			"MB",
			"GB"
		], n = e, r = 0;
		for (; n >= 1024 && r < t.length - 1;) n /= 1024, r += 1;
		return `${n.toFixed(n >= 10 || r === 0 ? 0 : 1)} ${t[r]}`;
	}
	function de(e) {
		let t = e.capabilities.supportedMimeTypes;
		return t.length ? H(j)[e.id] || t.length <= 3 ? t.join(", ") : `${t.slice(0, 3).join(", ")} +${t.length - 3}` : a()("settingsDialog.uploadDestinationMimeUnknown");
	}
	function fe() {
		q(O, { ...x }, !0), q(A, null), q(w, !0), q(T, null), q(C, !0), an().then(() => H(h)?.focus());
	}
	function pe() {
		let e = H(T);
		q(w, !1), q(T, null), q(A, null), an().then(() => me(e));
	}
	function me(e) {
		(Array.from(H(p)?.querySelectorAll("[data-destination-id]") ?? []).find((t) => t.dataset.destinationId === e)?.querySelector("[data-destination-menu]") ?? H(p)?.querySelector(".destination-add-button"))?.focus({ preventScroll: !0 });
	}
	function he(e) {
		let t = _;
		_ = null, t && (e.preventDefault(), t === "form" && an().then(() => H(h)?.focus()));
	}
	async function ge(e, t) {
		_ = "handled", await te.move(e.id, t, H(P)), await an(), me(e.id);
	}
	function _e(e) {
		H(T) === e.id ? pe() : (q(O, {
			id: e.id,
			protocol: e.protocol,
			serverUrl: e.serverUrl,
			presetId: e.presetId ?? "custom",
			enabled: e.enabled,
			isDefault: e.isDefault
		}, !0), q(A, null), q(w, !0), q(T, e.id, !0), q(C, !0));
	}
	function ve(e) {
		if (H(O).presetId = e, q(A, null), e === "custom") {
			H(O).serverUrl = "";
			return;
		}
		let t = m.find((t) => t.id === e);
		t && (H(O).protocol = t.protocol, H(O).serverUrl = t.serverUrl);
	}
	function ye() {
		H(O).serverUrl = "", H(O).presetId = "custom", q(A, null), setTimeout(() => {
			H(E)?.focus({ preventScroll: !0 });
		}, 0);
	}
	async function xe() {
		let e = Date.now(), t = m.find((e) => e.id === H(O).presetId), r = H(M).destinations.find((e) => e.id === H(O).id), o = H(O).serverUrl || t?.serverUrl || "", s = H(O).protocol, l = c(o);
		if (s === "nip96") try {
			l = i(o).url;
		} catch {
			q(A, a()("settingsDialog.uploadDestinationInvalidNip96Url") || "有効な絶対 HTTP(S) URL を入力してください", !0);
			return;
		}
		q(A, null);
		let u = n({
			protocol: s,
			presetId: H(O).presetId,
			serverUrl: l
		}), d = s === "nip96" ? u?.resolvedUploadUrl ?? null : null, p = S({
			serverUrl: l,
			resolvedUploadUrl: d,
			fallbackName: t?.name ?? r?.name ?? "Custom NIP-96",
			protocol: s,
			presetId: H(O).presetId
		}), h = t && !r ? {
			...ut({
				preset: t,
				pubkeyHex: H(P),
				isDefault: H(O).isDefault || H(M).destinations.length === 0,
				now: e
			}),
			name: p,
			serverUrl: l,
			enabled: H(O).enabled
		} : r ?? ut({
			preset: t ?? {
				id: "custom",
				name: p,
				protocol: H(O).protocol,
				serverUrl: H(O).serverUrl,
				capabilities: f
			},
			pubkeyHex: H(P),
			isDefault: H(O).isDefault || H(M).destinations.length === 0,
			now: e
		}), g = !1;
		if (r?.protocol === "nip96" && s === "nip96") try {
			g = i(r.serverUrl).url === l;
		} catch {}
		let _ = g && r ? be(r, { pubkeyHex: H(P) }).resolvedUploadUrl : void 0, { resolvedUploadUrl: v, nip96ServerUrl: y, nip96UrlMode: b, ...x } = h, C = {
			...x,
			...r ? {} : { sortIndex: H(M).destinations.reduce((e, t) => Math.min(e, t.sortIndex ?? t.createdAt), e) - 1 },
			name: p,
			protocol: s,
			serverUrl: l,
			presetId: H(O).presetId,
			enabled: H(O).enabled,
			isDefault: H(O).isDefault,
			updatedAt: e,
			...g && r ? {
				..._ ? { resolvedUploadUrl: _ } : {},
				...r.nip96ServerUrl ? { nip96ServerUrl: r.nip96ServerUrl } : {},
				...r.nip96UrlMode ? { nip96UrlMode: r.nip96UrlMode } : {}
			} : d ? {
				resolvedUploadUrl: d,
				nip96ServerUrl: u?.nip96ServerUrl,
				nip96UrlMode: "direct"
			} : {}
		}, E = H(T);
		await te.save(C), q(w, !1), q(T, null), await an(), me(E);
	}
	async function Ce(e) {
		q(k, e.id, !0);
		let t = H(N);
		try {
			await te.test(e);
		} finally {
			H(N) === t && H(k) === e.id && q(k, null);
		}
	}
	async function Te(e) {
		_ = "handled";
		let t = H(M).destinations.findIndex((t) => t.id === e.id), n = H(M).destinations[t + 1]?.id ?? H(M).destinations[t - 1]?.id ?? null;
		H(T) === e.id && (q(w, !1), q(T, null)), await te.delete(e.id, H(P)), await an(), me(n);
	}
	async function et() {
		u() && H(P) && await te.fetchFromRelays(u(), H(P));
	}
	async function tt() {
		u() && H(P) && await te.publishToRelays(u(), H(P));
	}
	var nt = cE(), rt = W(nt), at = W(rt), ot = W(at), st = B(W(ot), 2), ct = W(st), lt = V(ct, !0), dt = B(ct, 2), ft = V(dt, !0);
	L(st), L(ot), L(at);
	var ht = B(at, 2), yt = W(ht);
	b(yt, {
		variant: "default",
		shape: "rounded",
		contentLayout: "text",
		className: "upload-destination-manage-btn",
		get "aria-expanded"() {
			return H(C);
		},
		get "aria-controls"() {
			return r;
		},
		onClick: () => q(C, !H(C)),
		children: (e, t) => {
			var n = vT(), r = V(n, !0);
			U((e) => R(r, e), [() => H(C) ? a()("settingsDialog.uploadDestinationClose") || "閉じる" : a()("settingsDialog.uploadDestinationManage") || "管理"]), I(e, n);
		},
		$$slots: { default: !0 }
	}), L(ht), L(rt);
	var bt = B(rt, 2), F = (e) => {
		var t = sE(), n = W(t), i = W(n), o = W(i), s = V(o, !0), c = B(o, 2), u = (e) => {
			{
				let t = G(() => a()("settingsDialog.uploadDestinationBlossomTestInfoLabel") || "Blossom 接続テストの説明");
				tr(e, {
					side: "top",
					sideOffset: 4,
					get ariaLabel() {
						return H(t);
					},
					children: (e, t) => {
						var n = yT(), r = W(n), i = V(r, !0), o = B(r, 2), s = V(o, !0);
						L(n), U((e, t) => {
							R(i, e), R(s, t);
						}, [() => a()("settingsDialog.uploadDestinationBlossomTestInfoNoUpload") || "Blossomの接続テストでは実際のファイルをアップロードせず、HEAD /upload でアップロード可否を確認します。", () => a()("settingsDialog.uploadDestinationBlossomTestInfoAuthorization") || "Blossom の仕様上、確認に必要な署名で upload 権限が要求される場合があります。"]), I(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		}, f = G(() => H(M).destinations.some((e) => e.protocol === "blossom"));
		z(c, (e) => {
			H(f) && e(u);
		}), L(i);
		var m = B(i, 2), h = (e) => {
			b(e, {
				variant: "default",
				shape: "rounded",
				className: "destination-add-button",
				onClick: fe,
				children: (e, t) => {
					St();
					var n = tn();
					U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationAdd")]), I(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		z(m, (e) => {
			H(w) || e(h);
		}), L(n);
		var y = B(n, 2), x = (e) => {
			l(e);
		};
		z(y, (e) => {
			H(w) && !H(T) && e(x);
		});
		var S = B(y, 2);
		wt(S, 23, () => H(M).destinations, (e) => e.id, (e, t, n) => {
			var i = nE(), o = W(i), s = W(o), c = W(s), u = W(c), f = V(u, !0), p = B(u, 2), m = (e) => {
				var t = bT(), n = V(t, !0);
				U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationInUse")]), I(e, t);
			};
			z(p, (e) => {
				H(t).isDefault && e(m);
			});
			var h = B(p, 2), y = (e) => {
				var t = xT(), n = V(t, !0);
				U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationDisabled")]), I(e, t);
			};
			z(h, (e) => {
				H(t).enabled || e(y);
			}), L(c);
			var x = B(c, 2), S = V(x), C = B(x, 2), E = W(C), D = V(E, !0), O = B(E, 2), A = (e) => {
				var n = ST(), i = V(n, !0);
				U((e, a) => {
					wn(n, "aria-expanded", e), wn(n, "aria-controls", r + "-mime-" + H(t).id), R(i, a);
				}, [() => !!H(j)[H(t).id], () => a()(H(j)[H(t).id] ? "settingsDialog.uploadDestinationMimeCollapse" : "settingsDialog.uploadDestinationMimeExpand")]), pt("click", n, () => function(e) {
					q(j, {
						...H(j),
						[e]: !H(j)[e]
					}, !0);
				}(H(t).id)), I(e, n);
			}, ee = G(() => H(t).capabilities.supportedMimeTypes.length > 3);
			z(O, (e) => {
				H(ee) && e(A);
			}), L(C), L(s);
			var N = B(s, 2), ne = W(N);
			{
				let e = G(() => H(k) === H(t).id);
				b(ne, {
					variant: "default",
					shape: "rounded",
					onClick: () => Ce(H(t)),
					get disabled() {
						return H(e);
					},
					children: (e, n) => {
						St();
						var r = tn();
						U((e) => R(r, e), [() => a()(H(k) === H(t).id ? "settingsDialog.uploadDestinationTesting" : "settingsDialog.uploadDestinationTest")]), I(e, r);
					},
					$$slots: { default: !0 }
				});
			}
			var re = B(ne, 2);
			{
				let e = G(() => H(v) === H(t).id);
				vt(re, () => we, (r, i) => {
					i(r, {
						get open() {
							return H(e);
						},
						onOpenChange: (e) => q(v, e ? H(t).id : null, !0),
						children: (e, r) => {
							var i = TT(), o = mn(i);
							{
								let e = G(() => a()("settingsDialog.uploadDestinationActions", { values: { name: H(t).name } }));
								vt(o, () => le, (t, n) => {
									n(t, {
										class: "destination-menu-trigger",
										"data-destination-menu": !0,
										get "aria-label"() {
											return H(e);
										},
										children: (e, t) => {
											var n = CT();
											I(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var s = B(o, 2);
							vt(s, () => g, (e, r) => {
								r(e, {
									get to() {
										return d;
									},
									children: (e, r) => {
										var i = vn(), o = mn(i);
										vt(o, () => it, (e, r) => {
											r(e, {
												class: "destination-menu-content",
												align: "end",
												sideOffset: 4,
												preventScroll: !1,
												onCloseAutoFocus: he,
												children: (e, r) => {
													var i = wT(), o = mn(i);
													vt(o, () => Se, (e, n) => {
														n(e, {
															class: "destination-menu-item",
															get disabled() {
																return H(t).isDefault;
															},
															onSelect: () => void te.setDefault(H(t).id, H(P)),
															children: (e, t) => {
																St();
																var n = tn();
																U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationSetDefault")]), I(e, n);
															},
															$$slots: { default: !0 }
														});
													});
													var s = B(o, 2);
													vt(s, () => Se, (e, n) => {
														n(e, {
															class: "destination-menu-item",
															onSelect: () => {
																_e(H(t)), H(w) && (_ = "form");
															},
															children: (e, t) => {
																St();
																var n = tn();
																U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationEdit")]), I(e, n);
															},
															$$slots: { default: !0 }
														});
													});
													var c = B(s, 2);
													{
														let e = G(() => H(n) === 0);
														vt(c, () => Se, (n, r) => {
															r(n, {
																class: "destination-menu-item",
																get disabled() {
																	return H(e);
																},
																onSelect: () => void ge(H(t), "up"),
																children: (e, t) => {
																	St();
																	var n = tn();
																	U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationMoveUp")]), I(e, n);
																},
																$$slots: { default: !0 }
															});
														});
													}
													var l = B(c, 2);
													{
														let e = G(() => H(n) === H(M).destinations.length - 1);
														vt(l, () => Se, (n, r) => {
															r(n, {
																class: "destination-menu-item",
																get disabled() {
																	return H(e);
																},
																onSelect: () => void ge(H(t), "down"),
																children: (e, t) => {
																	St();
																	var n = tn();
																	U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationMoveDown")]), I(e, n);
																},
																$$slots: { default: !0 }
															});
														});
													}
													var u = B(l, 2);
													vt(u, () => rr, (e, t) => {
														t(e, { class: "destination-menu-separator" });
													});
													var d = B(u, 2);
													{
														let e = G(() => H(M).destinations.length <= 1);
														vt(d, () => Se, (n, r) => {
															r(n, {
																class: "destination-menu-item",
																get disabled() {
																	return H(e);
																},
																onSelect: () => void Te(H(t)),
																children: (e, t) => {
																	St();
																	var n = tn();
																	U((e) => R(n, e), [() => a()("settingsDialog.uploadDestinationDelete")]), I(e, n);
																},
																$$slots: { default: !0 }
															});
														});
													}
													I(e, i);
												},
												$$slots: { default: !0 }
											});
										}), I(e, i);
									},
									$$slots: { default: !0 }
								});
							}), I(e, i);
						},
						$$slots: { default: !0 }
					});
				});
			}
			L(N), L(o);
			var ie = B(o, 2), ae = (e) => {
				let n = G(() => H(M).testResults[H(t).id]);
				var r = tE();
				let i;
				var o = W(r), s = (e) => {
					var t = tn();
					U((e) => R(t, e), [() => a()("settingsDialog.uploadDestinationTesting")]), I(e, t);
				}, c = (e) => {
					var t = eE(), r = mn(t), i = V(r, !0), o = B(r, 2), s = (e) => {
						var t = ET(), r = V(t, !0);
						U(() => R(r, H(n).message)), I(e, t);
					};
					z(o, (e) => {
						H(n).message && e(s);
					}), U((e) => R(i, e), [() => a()(H(n).success ? "settingsDialog.uploadDestinationTestSuccess" : "settingsDialog.uploadDestinationTestFailure")]), I(e, t);
				};
				z(o, (e) => {
					H(k) === H(t).id ? e(s) : H(n) && e(c, 1);
				}), L(r), U(() => i = _t(r, 1, "test-result svelte-odrb59", null, i, { error: H(k) !== H(t).id && !H(n)?.success })), I(e, r);
			};
			z(ie, (e) => {
				(H(k) === H(t).id || H(M).testResults[H(t).id]) && e(ae);
			});
			var oe = B(ie, 2), se = (e) => {
				l(e);
			};
			z(oe, (e) => {
				H(w) && H(T) === H(t).id && e(se);
			}), L(i), U((e, n) => {
				wn(i, "data-destination-id", H(t).id), R(f, H(t).name), R(S, `${H(t).protocol === "blossom" ? "Blossom" : H(t).protocol === "nip96" ? "NIP-96" : "Custom HTTP"}
                                    · ${e ?? ""}`), wn(E, "id", r + "-mime-" + H(t).id), R(D, n);
			}, [() => H(t).capabilities.maxUploadSize ? a()("settingsDialog.uploadDestinationMaxSize", { values: { size: ue(H(t).capabilities.maxUploadSize) } }) : ue(null), () => de(H(t))]), I(e, i);
		}), L(S);
		var C = B(S, 2), E = (e) => {
			var t = oE(), n = W(t), i = W(n), o = W(i), s = V(o, !0);
			L(i);
			var c = B(i, 2), l = W(c);
			{
				let e = G(() => !H(ne) || H(M).relayFetching || H(M).relayPublishing);
				b(l, {
					variant: "default",
					shape: "rounded",
					onClick: et,
					get disabled() {
						return H(e);
					},
					children: (e, t) => {
						St();
						var n = tn();
						U((e) => R(n, e), [() => H(M).relayFetching ? a()("settingsDialog.uploadDestinationRelayFetching") || "取得中" : a()("settingsDialog.uploadDestinationRelayFetch") || "取得"]), I(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			var u = B(l, 2);
			{
				let e = G(() => !H(ne) || H(M).relayFetching || H(M).relayPublishing || !H(M).destinations.some((e) => (e.protocol === "blossom" || e.protocol === "nip96") && e.enabled));
				b(u, {
					variant: "default",
					shape: "rounded",
					onClick: tt,
					get disabled() {
						return H(e);
					},
					children: (e, t) => {
						St();
						var n = tn();
						U((e) => R(n, e), [() => H(M).relayPublishing ? a()("settingsDialog.uploadDestinationRelayPublishing") || "送信中" : a()("settingsDialog.uploadDestinationRelayPublish") || "送信"]), I(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			L(c);
			var d = B(c, 2);
			{
				let e = G(() => a()("settingsDialog.uploadDestinationRelayInfoLabel") || "リレー同期の説明");
				tr(d, {
					side: "top",
					get ariaLabel() {
						return H(e);
					},
					children: (e, t) => {
						var n = rE(), r = W(n), i = V(r, !0), o = B(r, 2), s = V(o, !0), c = B(o, 2), l = V(c, !0), u = B(c, 2), d = V(u, !0);
						L(n), U((e, t, n, r) => {
							R(i, e), R(s, t), R(l, n), R(d, r);
						}, [
							() => a()("settingsDialog.uploadDestinationRelayDescription"),
							() => a()("settingsDialog.uploadDestinationRelayInfoScope") || "Blossom は kind 10063、NIP-96 は kind 10096 として同期します。Custom HTTP は対象外です。",
							() => a()("settingsDialog.uploadDestinationRelayInfoOrder") || "送信時は各プロトコルの有効なアップロード先を一覧の順番で保存します。",
							() => a()("settingsDialog.uploadDestinationRelayInfoFetch") || "取得に成功したプロトコルだけを取得結果で置き換えます。"
						]), I(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			L(n);
			var f = B(n, 2), p = (e) => {
				var t = aE(), n = W(t), r = V(n, !0), i = B(n, 2);
				wt(i, 16, () => ["blossom", "nip96"], En, (e, t) => {
					let n = G(() => H(M).relaySyncResults[t]);
					var r = iE(), i = W(r), o = B(i), s = (e) => {
						var t = tn();
						U((e) => R(t, `— ${e ?? ""}`), [() => a()("settingsDialog.uploadDestinationRelayReason." + H(n).reason)]), I(e, t);
					};
					z(o, (e) => {
						H(n).reason && e(s);
					}), L(r), U((e) => R(i, `${t === "blossom" ? "Blossom" : "NIP-96"}: ${e ?? ""}`), [() => a()("settingsDialog.uploadDestinationRelayOutcome." + H(n).status)]), I(e, r);
				}), L(t), U((e) => R(r, e), [() => a()("settingsDialog.uploadDestinationRelaySummary." + re(H(M).relaySyncResults))]), I(e, t);
			};
			z(f, (e) => {
				H(M).relaySyncResults && e(p);
			}), L(t), U((e) => {
				wn(t, "aria-labelledby", r + "-relay-heading"), wn(o, "id", r + "-relay-heading"), R(s, e);
			}, [() => a()("settingsDialog.uploadDestinationRelayTitle")]), I(e, t);
		};
		z(C, (e) => {
			H(w) || e(E);
		}), L(t), ln(t, (e) => q(p, e), () => H(p)), U((e, n) => {
			wn(t, "id", r), R(s, e), wn(S, "aria-label", n);
		}, [() => a()("settingsDialog.uploadDestinationServers"), () => a()("settingsDialog.uploadDestinationServers")]), I(e, t);
	};
	z(bt, (e) => {
		H(C) && e(F);
	}), L(nt), U((e, t) => {
		R(lt, e), R(ft, t);
	}, [() => a()("settingsDialog.upload_destination") || "アップロード先", () => H(M).defaultDestination?.name || a()("settingsDialog.uploadDestinationNone") || "未設定"]), I(e, nt), fn(), s();
}
Ct([
	"change",
	"input",
	"click"
]);
var dE = F("<p class=\"setting-description secret-key-storage-hint svelte-1ylomt1\"> </p>"), fE = F("<input id=\"secretKeyNsec\" name=\"secretKey\" autocomplete=\"off\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), pE = F("<div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyNsec\"> </label> <!></div>"), mE = F("<input class=\"visually-hidden-username svelte-1ylomt1\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), hE = F("<input id=\"secretKeyCurrentPassword\" autocomplete=\"current-password\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), gE = F("<div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyCurrentPassword\"> </label> <!></div>"), _E = F("<label class=\"secret-key-export-option svelte-1ylomt1\"><input type=\"checkbox\" class=\"secret-key-export-other-password svelte-1ylomt1\"/> </label>"), vE = F("<p class=\"setting-description svelte-1ylomt1\"> </p>"), yE = F("<input id=\"secretKeyNewPassword\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), bE = F("<input id=\"secretKeyNewPasswordConfirm\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), xE = F("<!> <div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyNewPassword\"> </label> <!></div> <div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyNewPasswordConfirm\"> </label> <!></div>", 1), SE = F("<p class=\"form-error secret-key-storage-error svelte-1ylomt1\" role=\"alert\"> </p>"), CE = F("<form id=\"secret-key-storage-form\" class=\"secret-key-storage-form svelte-1ylomt1\" novalidate=\"\"><!> <!> <!> <!> <!> <!> <!> <div class=\"secret-key-storage-buttons svelte-1ylomt1\"><!> <!></div></form>"), wE = F("<li><button type=\"button\"><span class=\"secret-key-action-label svelte-1ylomt1\"> </span> <span class=\"secret-key-action-chevron setting-menu-mask-icon svelte-1ylomt1\" aria-hidden=\"true\"></span></button> <!></li>"), TE = F("<span class=\"setting-description secret-key-passkey-status svelte-1ylomt1\"> </span>"), EE = F("<p class=\"secret-key-storage-changed svelte-1ylomt1\" role=\"status\" tabindex=\"-1\"> </p>"), eD = F("<div class=\"secret-key-group svelte-1ylomt1\"><span id=\"secret-key-change-heading\" class=\"secret-key-group-title svelte-1ylomt1\"> </span> <ul class=\"secret-key-action-list svelte-1ylomt1\" aria-labelledby=\"secret-key-change-heading\"></ul></div>"), tD = F("<p class=\"secret-key-export-copy-status svelte-1ylomt1\" role=\"status\"> </p>"), nD = F("<div class=\"secret-key-export-result svelte-1ylomt1\" role=\"group\" aria-labelledby=\"secret-key-exported-label\" tabindex=\"-1\"><span id=\"secret-key-exported-label\" class=\"setting-label\"> </span> <p> </p> <p class=\"setting-description svelte-1ylomt1\"> </p> <div class=\"secret-key-storage-buttons svelte-1ylomt1\"><!> <!> <!></div> <!></div>"), rD = F("<div class=\"secret-key-group svelte-1ylomt1\"><span id=\"secret-key-backup-heading\" class=\"secret-key-group-title svelte-1ylomt1\"> </span> <!> <ul class=\"secret-key-action-list svelte-1ylomt1\" aria-labelledby=\"secret-key-backup-heading\"><!></ul></div>"), iD = F("<!> <!>", 1), aD = F("<div class=\"setting-section secret-key-storage-section svelte-1ylomt1\"><div class=\"setting-row secret-key-storage-row\"><div class=\"setting-label-group svelte-1ylomt1\"><div class=\"setting-label-with-icon\"><span class=\"setting-menu-icon setting-menu-mask-icon secret-key-storage-icon svelte-1ylomt1\" aria-hidden=\"true\"></span> <span id=\"secret-key-storage-label\" class=\"setting-label\"> </span></div> <span class=\"setting-description secret-key-storage-status svelte-1ylomt1\"> </span> <!></div></div> <!>  <!></div>"), oD = {
	hash: "svelte-1ylomt1",
	code: ".secret-key-storage-section.svelte-1ylomt1 {gap:10px;}.secret-key-storage-icon.svelte-1ylomt1 {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.setting-label-group.svelte-1ylomt1 {display:flex;flex-direction:column;gap:4px;min-width:0;margin-block:auto;}.setting-description.svelte-1ylomt1 {margin:0;color:var(--text-muted);font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;}.secret-key-storage-changed.svelte-1ylomt1 {margin:0;font-size:0.875rem;}.secret-key-storage-changed.svelte-1ylomt1:focus,\n    .secret-key-export-result.svelte-1ylomt1:focus {outline:none;}.secret-key-storage-buttons.svelte-1ylomt1 {display:flex;flex-wrap:wrap;gap:8px;}.secret-key-group.svelte-1ylomt1 {display:flex;flex-direction:column;gap:6px;min-width:0;margin-top:4px;}.secret-key-group-title.svelte-1ylomt1 {color:var(--text-muted);font-size:0.8125rem;font-weight:600;line-height:1.4;}.secret-key-action-list.svelte-1ylomt1 {margin:0;padding:0;list-style:none;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;}.secret-key-action-item.svelte-1ylomt1 + .secret-key-action-item:where(.svelte-1ylomt1) {border-top:1px solid var(--border);}.secret-key-action.svelte-1ylomt1 {display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;padding:10px 12px;border:0;background:transparent;color:var(--text);font:inherit;text-align:left;cursor:pointer;}.secret-key-action.svelte-1ylomt1:hover:not(:disabled) {background:var(--btn-hover-bg);}.secret-key-action.svelte-1ylomt1:focus-visible {outline:2px solid var(--accent-color);outline-offset:-2px;}.secret-key-action.svelte-1ylomt1:disabled {cursor:default;opacity:0.6;}.secret-key-action.danger.svelte-1ylomt1 {color:var(--danger);}.secret-key-action-label.svelte-1ylomt1 {min-width:0;overflow-wrap:anywhere;}.expanded.svelte-1ylomt1 > .secret-key-action:where(.svelte-1ylomt1) {font-weight:600;}.secret-key-action-chevron.svelte-1ylomt1 {width:20px;height:20px;flex:0 0 20px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);transition:transform 0.15s ease;}.expanded.svelte-1ylomt1 .secret-key-action-chevron:where(.svelte-1ylomt1) {transform:rotate(180deg);}\n\n    @media (prefers-reduced-motion: reduce) {.secret-key-action-chevron.svelte-1ylomt1 {transition:none;}\n    }.secret-key-storage-buttons.svelte-1ylomt1 {justify-content:flex-end;}\n\n    /* Button pads only some variants (not \"danger\"), and caps \"default\" at\n       100px: give every button here room for its label. */.secret-key-storage-buttons.svelte-1ylomt1 button {flex:0 1 auto;min-width:0;max-width:100%;padding:8px 16px;overflow-wrap:anywhere;}.secret-key-storage-form.svelte-1ylomt1 {display:flex;flex-direction:column;gap:10px;min-width:0;padding:2px 12px 12px;}.secret-key-field.svelte-1ylomt1 {display:flex;flex-direction:column;gap:4px;min-width:0;}.secret-key-field.svelte-1ylomt1 input:where(.svelte-1ylomt1) {width:100%;min-width:0;min-height:44px;box-sizing:border-box;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.secret-key-export-option.svelte-1ylomt1 {display:flex;align-items:center;gap:6px;}.secret-key-export-result.svelte-1ylomt1 {display:flex;flex-direction:column;gap:8px;min-width:0;padding:10px;border:1px solid var(--border);border-radius:var(--radius);}.secret-key-exported-value.svelte-1ylomt1 {margin:0;font-family:monospace;font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;user-select:all;}.secret-key-exported-value.hidden-value.svelte-1ylomt1 {color:var(--text-muted);font-family:inherit;user-select:none;}.secret-key-export-copy-status.svelte-1ylomt1 {margin:0;font-size:0.875rem;}.visually-hidden-username.svelte-1ylomt1 {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.form-error.svelte-1ylomt1 {margin:0;color:var(--danger);font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;}"
};
function sD(e, t) {
	mt(t, !0), xt(e, oD);
	let n = () => bn(D, "$_", r), [r, i] = gn(), a = {
		encrypt: {
			labelKey: "settingsDialog.secret_key_encrypt",
			storage: "encrypted",
			needsCurrentPassword: !1,
			needsNewPassword: !0,
			hintKey: "loginDialog.storage_encrypted_hint"
		},
		"change-password": {
			labelKey: "settingsDialog.secret_key_change_password",
			storage: "encrypted",
			needsCurrentPassword: !0,
			needsNewPassword: !0,
			hintKey: "settingsDialog.secret_key_change_password_hint"
		},
		decrypt: {
			labelKey: "settingsDialog.secret_key_decrypt",
			storage: "plain",
			needsCurrentPassword: !0,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_decrypt_hint"
		},
		forget: {
			labelKey: "settingsDialog.secret_key_forget",
			storage: "none",
			needsCurrentPassword: !1,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_forget_hint"
		},
		"save-plain": {
			labelKey: "settingsDialog.secret_key_save_plain",
			storage: "plain",
			needsCurrentPassword: !1,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_save_plain_hint"
		},
		"protect-passkey": {
			labelKey: "settingsDialog.secret_key_protect_passkey",
			storage: "passkey",
			needsCurrentPassword: !1,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_protect_passkey_hint"
		},
		"passkey-only": {
			labelKey: "settingsDialog.secret_key_passkey_only",
			storage: "passkey",
			needsCurrentPassword: !0,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_passkey_only_hint"
		},
		"add-password": {
			labelKey: "settingsDialog.secret_key_add_password",
			storage: "encrypted",
			needsCurrentPassword: !1,
			needsNewPassword: !0,
			hintKey: "settingsDialog.secret_key_add_password_hint"
		},
		"passkey-decrypt": {
			labelKey: "settingsDialog.secret_key_decrypt",
			storage: "plain",
			needsCurrentPassword: !1,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_passkey_decrypt_hint"
		},
		"passkey-enable": {
			labelKey: "settingsDialog.secret_key_passkey_enable",
			needsCurrentPassword: !0,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_passkey_enable_hint"
		},
		"passkey-disable": {
			labelKey: "settingsDialog.secret_key_passkey_disable",
			needsCurrentPassword: !1,
			needsNewPassword: !1,
			hintKey: "settingsDialog.secret_key_passkey_disable_hint"
		},
		export: {
			labelKey: "settingsDialog.secret_key_export",
			needsCurrentPassword: !1,
			needsNewPassword: !0
		}
	}, o = /* @__PURE__ */ new Set(["forget", "passkey-disable"]), s = /* @__PURE__ */ new Set([
		"passkey_create_cancelled",
		"passkey_create_prf_unavailable",
		"passkey_create_failed"
	]), c = /* @__PURE__ */ new Set([
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_not_registered",
		"identity_mismatch"
	]), l = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable"
	]), u = K(0), d = G(() => (H(u), t.secretKeyStorage.getStatus(t.pubkeyHex))), f = G(() => (H(u), H(d)?.storage === "encrypted" && (t.secretKeyStorage.passkey?.has(t.pubkeyHex) ?? !1))), p = K(!1), m = G(function() {
		let e = (e) => H(p) ? [e] : [];
		switch (H(d)?.storage) {
			case "plain": return [
				"encrypt",
				...e("protect-passkey"),
				"forget"
			];
			case "none": return [
				"encrypt",
				...e("protect-passkey"),
				"save-plain"
			];
			case "passkey": return [
				"add-password",
				"passkey-decrypt",
				"forget"
			];
			case "encrypted": return H(f) ? [
				"change-password",
				"passkey-only",
				"passkey-disable",
				"decrypt",
				"forget"
			] : [
				"change-password",
				...e("passkey-enable"),
				...e("passkey-only"),
				"decrypt",
				"forget"
			];
			default: return [];
		}
	}), h = G(() => H(m).length > 0 ? [...H(m), "export"] : H(m)), g = K(!1);
	hn(() => {
		let e = !0, n = setTimeout(() => {
			q(g, !0);
		}, 1500), r = (t) => {
			e && (clearTimeout(n), H(g) || q(p, t, !0), q(g, !0));
		};
		return t.secretKeyStorage.passkey ? t.secretKeyStorage.passkey.isSupported().then(r, () => r(!1)) : (clearTimeout(n), q(g, !0)), () => {
			e = !1, clearTimeout(n);
		};
	});
	let _ = K(null), v = K(""), y = K(""), x = K(""), S = K(""), C = K(!1), w = K(!1), T = K(!1), E = "", O = K(""), k = K(null), A = K(!1), j = K(""), M = K(!1), ee = K(null), P = G(() => H(_) ? a[H(_)] : null), te = G(() => H(_) === "export"), ne = G(() => H(te) ? H(d)?.storage === "encrypted" : !!H(P)?.needsCurrentPassword), re = G(() => H(te) ? H(d)?.storage !== "encrypted" || H(A) : !!H(P)?.needsNewPassword), ie = G(() => H(te) ? `settingsDialog.secret_key_export_hint_${H(d)?.storage}` : H(P)?.hintKey), ae = G(() => H(d)?.storage === "none" && (H(te) || !!H(P)?.storage && H(P).storage !== "none")), oe = G(() => !!H(P) && (H(ne) || H(re))), se = G(() => {
		try {
			return ar.npubEncode(t.pubkeyHex);
		} catch {
			return "";
		}
	});
	function ce() {
		q(v, ""), E = "", q(y, ""), q(x, ""), q(S, ""), q(C, !1), q(w, !1), q(O, ""), q(A, !1);
	}
	function le(e) {
		let t = e.currentTarget;
		ur(e) ? E = "" : H(v) && t.value !== H(v) && (t.value && t.value === H(x) ? t.value = H(v) : E = H(v));
	}
	function ue(e) {
		let { value: t } = e.currentTarget;
		E && t === H(v) && !ur(e) && q(v, E, !0), E = "";
	}
	function de() {
		q(j, ""), q(M, !1), q(ee, null);
	}
	function pe(e) {
		H(T) || (ce(), de(), q(k, null), q(_, e, !0));
	}
	let me = nn({}), he = K(null), ge = K(null);
	async function _e(e) {
		await an(), e()?.focus();
	}
	function ve() {
		let e = H(_);
		pe(null), e && _e(() => me[e]);
	}
	function ye() {
		de(), _e(() => me.export);
	}
	async function be() {
		if (!H(j)) return;
		let e = await fe(H(j), "ncryptsec");
		q(ee, e ? "settingsDialog.secret_key_export_copied" : "settingsDialog.secret_key_export_copy_failed", !0);
	}
	function xe() {
		return H(P) ? H(ae) && !H(y).trim() ? n()("loginDialog.secret_key_required") : H(ne) && !H(v) ? n()("loginDialog.password_required") : H(re) ? H(x) ? ct(H(x)) ? H(x) === H(S) ? null : n()("loginDialog.password_mismatch") : n()("loginDialog.password_too_short", { values: { min: 8 } }) : n()("loginDialog.password_required") : null : null;
	}
	function Se(e) {
		let { code: t, detail: n } = nt(e);
		return or(Ce(t), n);
	}
	function Ce(e) {
		if (l.has(e)) return n()(`loginDialog.${e}`);
		if (H(ae)) {
			if (e === "secret_key_required" || e === "invalid_secret") return n()(`loginDialog.${e}`);
			if (e === "identity_mismatch") return n()("unlockDialog.identity_mismatch");
		}
		return H(te) && H(ne) && e === "identity_mismatch" ? n()("unlockDialog.identity_mismatch") : s.has(e) ? n()(`passkeyCreate.${e}`) : e === "passkey_unsupported" ? n()("passkeyCreate.passkey_unsupported") : e === "passkey_cancelled" ? n()("unlockDialog.passkey_cancelled") : c.has(e) ? n()("settingsDialog.secret_key_passkey_confirm_failed") : e === "password_too_short" ? n()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "secret_key_unavailable" ? n()(H(te) ? "settingsDialog.secret_key_export_unavailable" : "settingsDialog.secret_key_unavailable") : n()(H(te) ? "settingsDialog.secret_key_export_failed" : "settingsDialog.secret_key_change_failed");
	}
	async function we(e) {
		if (H(_) === "passkey-enable" || H(_) === "passkey-disable") {
			let e = t.secretKeyStorage.passkey;
			return e ? H(_) === "passkey-enable" ? e.enable(t.pubkeyHex, H(v)) : e.disable(t.pubkeyHex) : "passkey_unsupported";
		}
		return e.storage ? t.secretKeyStorage.change(t.pubkeyHex, {
			storage: e.storage,
			...Te()
		}) : "error_saving";
	}
	function Te() {
		return {
			...H(re) ? { password: H(x) } : {},
			...H(ne) ? { currentPassword: H(v) } : {},
			...H(ae) ? { secretKey: H(y).trim() } : {}
		};
	}
	async function Ee() {
		let e = await t.secretKeyStorage.exportNcryptsec(t.pubkeyHex, Te());
		if ("error" in e) return e.error;
		q(j, e.ncryptsec, !0), q(M, !1), q(ee, null);
	}
	async function et(e) {
		if (e.preventDefault(), H(T) || !H(P)) return;
		let t = xe();
		if (t) q(O, t, !0);
		else {
			q(T, !0), q(O, "");
			try {
				if (H(te)) {
					let e = await Ee();
					if (e) {
						q(O, Se(e), !0);
						return;
					}
					ce(), q(_, null), _e(() => H(ge));
					return;
				}
				let e = await we(H(P));
				if (e) {
					q(O, Se(e), !0);
					return;
				}
				q(k, H(_) === "passkey-enable" || H(_) === "passkey-disable" ? "settingsDialog.secret_key_passkey_changed" : "settingsDialog.secret_key_changed", !0), ce(), q(_, null), q(u, H(u) + 1), _e(() => H(he));
			} catch {
				q(O, n()(H(te) ? "settingsDialog.secret_key_export_failed" : "settingsDialog.secret_key_change_failed"), !0);
			} finally {
				q(T, !1);
			}
		}
	}
	var tt = vn(), rt = mn(tt), it = (e) => {
		var t = aD();
		{
			let e = (e) => {
				var t = vn(), r = mn(t), i = (e) => {
					var t = CE(), r = W(t), i = (e) => {
						var t = dE(), r = V(t, !0);
						U((e) => R(r, e), [() => n()(H(ie))]), I(e, t);
					};
					z(r, (e) => {
						H(ie) && e(i);
					});
					var a = B(r, 2), s = (e) => {
						var t = pE(), r = W(t), i = V(r, !0), a = B(r, 2);
						{
							let e = G(() => n()("unlockDialog.show_secret_key"));
							sr(a, {
								get showLabel() {
									return H(e);
								},
								get shown() {
									return H(C);
								},
								set shown(e) {
									q(C, e, !0);
								},
								children: (e, t) => {
									var n = fE();
									on(n), wn(n, "spellcheck", !1), U(() => {
										wn(n, "type", H(C) ? "text" : "password"), n.disabled = H(T);
									}), cn("input", n, (e) => lr(e, H(y)), !0), pt("change", n, (e) => lr(e, H(y))), pt("input", n, () => q(O, "")), un(n, () => H(y), (e) => q(y, e)), I(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(t), U((e) => R(i, e), [() => n()("unlockDialog.secret_key_label")]), I(e, t);
					};
					z(a, (e) => {
						H(ae) && e(s);
					});
					var c = B(a, 2), l = (e) => {
						var t = mE();
						on(t), U(() => Tt(t, H(se))), I(e, t);
					};
					z(c, (e) => {
						H(oe) && e(l);
					});
					var u = B(c, 2), f = (e) => {
						var t = gE(), r = W(t), i = V(r, !0), a = B(r, 2);
						{
							let e = G(() => n()("loginDialog.show_password"));
							sr(a, {
								get showLabel() {
									return H(e);
								},
								get shown() {
									return H(w);
								},
								set shown(e) {
									q(w, e, !0);
								},
								children: (e, t) => {
									var n = hE();
									on(n), wn(n, "spellcheck", !1), U(() => {
										wn(n, "type", H(w) ? "text" : "password"), n.disabled = H(T);
									}), cn("input", n, le, !0), pt("input", n, () => q(O, "")), un(n, () => H(v), (e) => q(v, e)), I(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(t), U((e) => R(i, e), [() => n()("settingsDialog.secret_key_current_password")]), I(e, t);
					};
					z(u, (e) => {
						H(ne) && e(f);
					});
					var p = B(u, 2), m = (e) => {
						var t = _E(), r = W(t);
						on(r);
						var i = B(r);
						L(t), U((e) => {
							r.disabled = H(T), R(i, ` ${e ?? ""}`);
						}, [() => n()("settingsDialog.secret_key_export_other_password")]), pt("change", r, () => {
							q(x, ""), q(S, ""), q(O, "");
						}), pn(r, () => H(A), (e) => q(A, e)), I(e, t);
					};
					z(p, (e) => {
						H(te) && H(d).storage === "encrypted" && e(m);
					});
					var h = B(p, 2), g = (e) => {
						var t = xE(), r = mn(t), i = (e) => {
							var t = vE(), r = V(t, !0);
							U((e) => R(r, e), [() => n()("settingsDialog.secret_key_export_password_warning")]), I(e, t);
						};
						z(r, (e) => {
							H(te) && e(i);
						});
						var a = B(r, 2), o = W(a), s = V(o, !0), c = B(o, 2);
						{
							let e = G(() => n()("loginDialog.show_password"));
							sr(c, {
								get showLabel() {
									return H(e);
								},
								get shown() {
									return H(w);
								},
								set shown(e) {
									q(w, e, !0);
								},
								children: (e, t) => {
									var n = yE();
									on(n), wn(n, "spellcheck", !1), U(() => {
										wn(n, "type", H(w) ? "text" : "password"), n.disabled = H(T);
									}), cn("input", n, (e) => {
										ue(e), cr(e, H(x));
									}, !0), pt("change", n, (e) => cr(e, H(x))), pt("input", n, () => q(O, "")), un(n, () => H(x), (e) => q(x, e)), I(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(a);
						var l = B(a, 2), u = W(l), d = V(u, !0), f = B(u, 2);
						{
							let e = G(() => n()("loginDialog.show_password"));
							sr(f, {
								get showLabel() {
									return H(e);
								},
								get shown() {
									return H(w);
								},
								set shown(e) {
									q(w, e, !0);
								},
								children: (e, t) => {
									var n = bE();
									on(n), wn(n, "spellcheck", !1), U(() => {
										wn(n, "type", H(w) ? "text" : "password"), n.disabled = H(T);
									}), cn("input", n, (e) => cr(e, H(S)), !0), pt("change", n, (e) => cr(e, H(S))), pt("input", n, () => q(O, "")), un(n, () => H(S), (e) => q(S, e)), I(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(l), U((e, t) => {
							R(s, e), R(d, t);
						}, [() => n()("settingsDialog.secret_key_new_password"), () => n()("settingsDialog.secret_key_new_password_confirm")]), I(e, t);
					};
					z(h, (e) => {
						H(re) && e(g);
					});
					var E = B(h, 2), D = (e) => {
						var t = SE(), n = V(t, !0);
						U(() => R(n, H(O))), I(e, t);
					};
					z(E, (e) => {
						H(O) && e(D);
					});
					var k = B(E, 2), j = W(k);
					b(j, {
						variant: "default",
						shape: "rounded",
						className: "secret-key-cancel",
						get disabled() {
							return H(T);
						},
						onClick: ve,
						children: (e, t) => {
							St();
							var r = tn();
							U((e) => R(r, e), [() => n()("common.cancel")]), I(e, r);
						},
						$$slots: { default: !0 }
					});
					var M = B(j, 2);
					{
						let e = G(() => H(_) && o.has(H(_)) ? "danger" : "primary"), t = G(() => H(T) ? "loading" : "");
						b(M, {
							get variant() {
								return H(e);
							},
							shape: "rounded",
							type: "submit",
							get className() {
								return `secret-key-apply ${H(t) ?? ""}`;
							},
							get disabled() {
								return H(T);
							},
							children: (e, t) => {
								var r = vn(), i = mn(r), a = (e) => {
									N(e, { showLoader: !0 });
								}, o = (e) => {
									var t = tn();
									U((e) => R(t, e), [() => n()(H(P).labelKey)]), I(e, t);
								};
								z(i, (e) => {
									H(T) ? e(a) : e(o, -1);
								}), I(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(k), L(t), cn("submit", t, et), I(e, t);
				};
				z(r, (e) => {
					H(P) && e(i);
				}), I(e, t);
			}, Se = (t, r = bt) => {
				var i = wE();
				let s;
				var c = W(i);
				let l;
				var u = W(c), d = V(u, !0);
				St(2), L(c), ln(c, (e) => me[r()] = e, () => me?.[r()]);
				var f = B(c, 2), p = (t) => {
					e(t);
				};
				z(f, (e) => {
					H(_) === r() && e(p);
				}), L(i), U((e, t) => {
					s = _t(i, 1, "secret-key-action-item svelte-1ylomt1", null, s, { expanded: H(_) === r() }), l = _t(c, 1, `secret-key-action secret-key-action-${r() ?? ""}`, "svelte-1ylomt1", l, { danger: e }), wn(c, "aria-expanded", H(_) === r()), wn(c, "aria-controls", H(_) === r() ? "secret-key-storage-form" : void 0), c.disabled = H(T), R(d, t);
				}, [() => o.has(r()), () => n()(a[r()].labelKey)]), pt("click", c, () => pe(H(_) === r() ? null : r())), I(t, i);
			};
			var r = W(t), i = W(r), s = W(i), c = B(W(s), 2), l = V(c, !0);
			L(s);
			var u = B(s, 2), p = V(u, !0), E = B(u, 2), D = (e) => {
				var t = TE(), r = V(t, !0);
				U((e) => R(r, e), [() => n()("settingsDialog.secret_key_status_passkey_also")]), I(e, t);
			};
			z(E, (e) => {
				H(f) && e(D);
			}), L(i), L(r);
			var ce = B(r, 2), de = (e) => {
				var t = EE(), r = V(t, !0);
				ln(t, (e) => q(he, e), () => H(he)), U((e) => R(r, e), [() => n()(H(k))]), I(e, t);
			};
			z(ce, (e) => {
				H(k) && e(de);
			});
			var fe = B(ce, 2), _e = (e) => {
				var t = vE(), r = V(t, !0);
				U((e) => R(r, e), [() => n()("settingsDialog.secret_key_unavailable")]), I(e, t);
			}, xe = (e) => {
				var t = iD(), r = mn(t), i = (e) => {
					var t = eD(), r = W(t), i = V(r, !0), a = B(r, 2);
					wt(a, 20, () => H(m), (e) => e, (e, t) => {
						Se(e, () => t);
					}), L(a), L(t), U((e) => R(i, e), [() => n()("settingsDialog.secret_key_change_heading")]), I(e, t);
				};
				z(r, (e) => {
					H(m).length > 0 && e(i);
				});
				var a = B(r, 2), o = (e) => {
					var t = rD(), r = W(t), i = V(r, !0), a = B(r, 2), o = (e) => {
						var t = nD(), r = W(t), i = V(r, !0), a = B(r, 2);
						let o;
						var s = V(a, !0), c = B(a, 2), l = V(c, !0), u = B(c, 2), d = W(u);
						b(d, {
							variant: "default",
							shape: "rounded",
							className: "secret-key-export-toggle",
							get "aria-pressed"() {
								return H(M);
							},
							onClick: () => q(M, !H(M)),
							children: (e, t) => {
								St();
								var r = tn();
								U((e) => R(r, e), [() => n()(H(M) ? "settingsDialog.secret_key_export_hide" : "settingsDialog.secret_key_export_show")]), I(e, r);
							},
							$$slots: { default: !0 }
						});
						var f = B(d, 2);
						b(f, {
							variant: "default",
							shape: "rounded",
							className: "secret-key-export-copy",
							onClick: () => void be(),
							children: (e, t) => {
								St();
								var r = tn();
								U((e) => R(r, e), [() => n()("settingsDialog.secret_key_export_copy")]), I(e, r);
							},
							$$slots: { default: !0 }
						});
						var p = B(f, 2);
						b(p, {
							variant: "default",
							shape: "rounded",
							className: "secret-key-export-close",
							onClick: ye,
							children: (e, t) => {
								St();
								var r = tn();
								U((e) => R(r, e), [() => n()("settingsDialog.secret_key_export_close")]), I(e, r);
							},
							$$slots: { default: !0 }
						}), L(u);
						var m = B(u, 2), h = (e) => {
							var t = tD(), r = V(t, !0);
							U((e) => R(r, e), [() => n()(H(ee))]), I(e, t);
						};
						z(m, (e) => {
							H(ee) && e(h);
						}), L(t), ln(t, (e) => q(ge, e), () => H(ge)), U((e, t, n) => {
							R(i, e), o = _t(a, 1, "secret-key-exported-value svelte-1ylomt1", null, o, { "hidden-value": !H(M) }), R(s, t), R(l, n);
						}, [
							() => n()("settingsDialog.secret_key_exported"),
							() => H(M) ? H(j) : n()("settingsDialog.secret_key_exported_hidden"),
							() => n()("settingsDialog.secret_key_export_password_warning")
						]), I(e, t);
					};
					z(a, (e) => {
						H(j) && e(o);
					});
					var s = B(a, 2), c = W(s);
					Se(c, () => "export"), L(s), L(t), U((e) => R(i, e), [() => n()("settingsDialog.secret_key_backup_heading")]), I(e, t);
				}, s = G(() => H(h).includes("export"));
				z(a, (e) => {
					H(s) && e(o);
				}), I(e, t);
			};
			z(fe, (e) => {
				H(d).available ? H(g) && e(xe, 1) : e(_e);
			}), L(t), U((e, t) => {
				R(l, e), R(p, t);
			}, [() => n()("settingsDialog.secret_key_storage"), () => n()(`settingsDialog.secret_key_status_${H(d).storage}`)]);
		}
		I(e, t);
	};
	z(rt, (e) => {
		H(d) && e(it);
	}), I(e, tt), fn(), i();
}
Ct([
	"change",
	"input",
	"click"
]);
var cD = F("<div class=\"help-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), lD = F("<div class=\"settings-header svelte-1ud3sov\"><div class=\"first-row svelte-1ud3sov\"><div class=\"site-title svelte-1ud3sov\"><span class=\"site-name svelte-1ud3sov\">eHagaki</span> <span class=\"cache-version svelte-1ud3sov\"> </span></div> <!></div> <!></div>"), uD = F("<!> <!> <!>", 1), dD = F("<div class=\"language-setting-icon setting-menu-icon setting-menu-mask-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div> <span class=\"btn-text svelte-1ud3sov\"> </span>", 1), fD = F("<span class=\"settings-category-label svelte-1ud3sov\"> </span> <span class=\"settings-category-chevron svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></span>", 1), pD = F("<!> <div class=\"top-settings svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row top-setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span id=\"theme-mode-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row top-setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div> <nav class=\"settings-category-list svelte-1ud3sov\"></nav>", 1), mD = F("<!> <!>", 1), hD = F("<span class=\"form-error svelte-1ud3sov\" role=\"alert\"> </span>"), gD = F("<div class=\"setting-section color-settings-section svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon color-settings-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <div class=\"color-settings-content svelte-1ud3sov\"><div class=\"color-settings-heading-row svelte-1ud3sov\"><div class=\"setting-label-with-icon color-settings-heading svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div> <div class=\"color-setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><label class=\"setting-label svelte-1ud3sov\" for=\"accent-color-input\"> </label> <span class=\"setting-description svelte-1ud3sov\"> </span></div> <div class=\"color-setting-controls svelte-1ud3sov\"><input type=\"color\" class=\"svelte-1ud3sov\"/> <input id=\"accent-color-input\" class=\"color-hex-input svelte-1ud3sov\" type=\"text\" inputmode=\"text\" autocomplete=\"off\"/></div></div> <!> <div class=\"color-setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><label class=\"setting-label svelte-1ud3sov\" for=\"base-color-input\"> </label> <span class=\"setting-description svelte-1ud3sov\"> </span></div> <div class=\"color-setting-controls svelte-1ud3sov\"><input type=\"color\" class=\"svelte-1ud3sov\"/> <input id=\"base-color-input\" class=\"color-hex-input svelte-1ud3sov\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" placeholder=\"#RRGGBB\"/></div></div> <!></div></div>"), _D = F("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon media-placement-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"media-free-placement-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>"), vD = F("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon client-tag-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"client-tag-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"notification-group svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon quote-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"quote-notification-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon reply-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"reply-notification-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon fail-closed-content-warning-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"fail-closed-content-warning-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>", 1), yD = F("<option class=\"svelte-1ud3sov\"> </option>"), bD = F("<label class=\"footer-shortcut-slot svelte-1ud3sov\"><span class=\"svelte-1ud3sov\"> </span> <select class=\"footer-shortcut-select svelte-1ud3sov\"><option class=\"svelte-1ud3sov\"> </option><!></select></label>"), xD = F("<div class=\"setting-section footer-shortcut-settings svelte-1ud3sov\"><div class=\"setting-label-with-icon footer-shortcuts-setting-heading svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon footer-shortcuts-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"footer-shortcut-slots svelte-1ud3sov\"></div></div> <div class=\"hide-mascot-flavor-group svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><img class=\"setting-menu-icon mascot-setting-icon svelte-1ud3sov\" alt=\"\" aria-hidden=\"true\"/> <span id=\"hide-mascot-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon flavor-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"hide-flavor-text-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div>", 1), SD = F("<div class=\"external-nostr-client-custom-url svelte-1ud3sov\"><label for=\"external-nostr-client-custom-url-input\" class=\"setting-label svelte-1ud3sov\"> </label> <span id=\"external-nostr-client-custom-url-description\" class=\"setting-description svelte-1ud3sov\"> </span> <input id=\"external-nostr-client-custom-url-input\" type=\"url\" inputmode=\"url\" aria-describedby=\"external-nostr-client-custom-url-description\" class=\"svelte-1ud3sov\"/> <!></div>"), CD = F("<!> <!> <!> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon external-nostr-client-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"external-nostr-client-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <select class=\"setting-control external-nostr-client-select svelte-1ud3sov\" id=\"external-nostr-client-select\" aria-labelledby=\"external-nostr-client-label\"></select></div> <!></div>", 1), wD = F("<div class=\"github-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), TD = F("<div class=\"setting-section settings-about svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><a class=\"settings-about-author-link svelte-1ud3sov\" href=\"https://lokuyow.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\"> </a></div></div> <div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><!></div></div> <div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><div class=\"zap-view-btn-group svelte-1ud3sov\"><button class=\"zap-btn svelte-1ud3sov\" data-npub=\"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3\" data-note-id=\"naddr1qqxnzde4xsunzwpnxymrgwpsqgswcsk8v4qck0deepdtluag3a9rh0jh2d0wh0w9g53qg8a9x2xqvqqrqsqqql8kt67m30\" data-relays=\"wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me\">Support</button> <span class=\"divider svelte-1ud3sov\"></span> <button class=\"view-btn svelte-1ud3sov\" data-title=\"Thanks for the Support!\" data-nzv-id=\"naddr1qqxnzde4xsunzwpnxymrgwpsqgswcsk8v4qck0deepdtluag3a9rh0jh2d0wh0w9g53qg8a9x2xqvqqrqsqqql8kt67m30\" data-zap-color-mode=\"true\" data-relay-urls=\"wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me\">View</button></div></div></div></div>"), ED = F("<!> <!> <div><!> <!> <!> <!> <!> <!> <!></div>", 1), eO = {
	hash: "svelte-1ud3sov",
	code: ".settings-dialog :where(button:not(.bui-switch)) {min-inline-size:44px;min-block-size:44px;}\n\n    /* SettingsDialog固有: paddingなしのdialog-content */.settings-dialog .dialog-content {padding:0;}.settings-dialog .setting-label {font-weight:normal;}.settings-header.svelte-1ud3sov {display:flex;flex-direction:column;align-items:center;justify-content:space-between;font-weight:bold;font-size:1.3rem;width:100%;padding:8px 12px;gap:2px;border-bottom:1px solid var(--border-hr);}.first-row.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;}.site-title.svelte-1ud3sov {display:flex;align-items:baseline;gap:8px;.site-name:where(.svelte-1ud3sov) {font-size:1.5rem;font-weight:bold;letter-spacing:0.5px;}.cache-version:where(.svelte-1ud3sov) {font-size:1rem;color:var(--text-light);}}.github-link-btn.circle,\n    .help-btn.circle {width:44px;height:44px;min-width:44px;min-height:44px;--btn-bg: var(--dialog-bg);}.github-link-btn.circle {.github-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6769746875622d6d61726b2e737667);width:26px;height:26px;}}.help-btn.circle {.help-icon {mask-image:var(--ehagaki-icon-68656c705f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:30px;height:30px;}}.zap-view-btn-group.svelte-1ud3sov {display:inline-flex;height:44px;min-height:44px;.zap-btn:where(.svelte-1ud3sov),\n        .view-btn:where(.svelte-1ud3sov) {min-width:70px;min-height:44px;height:44px;background:var(--btn-bg);}.zap-btn:where(.svelte-1ud3sov) {border-radius:var(--radius) 0 0 var(--radius);border-right-color:transparent;padding:0 10px 0 13px;}.divider:where(.svelte-1ud3sov) {width:1px;background-color:var(--border);}.view-btn:where(.svelte-1ud3sov) {border-radius:0 var(--radius) var(--radius) 0;border-left-color:transparent;padding:0 14px 0 12px;}}.top-settings.svelte-1ud3sov {display:flex;flex-direction:column;gap:10px;}\n\n    /* 狭い埋め込みでは、はみ出す前に操作部を次の行へ送る */.top-setting-row.svelte-1ud3sov {flex-wrap:wrap;gap:4px 8px;padding-inline-start:12px;}.top-setting-row.svelte-1ud3sov .setting-control:where(.svelte-1ud3sov) {margin-inline-start:auto;}.top-setting-row .theme-mode-group {flex-wrap:wrap;margin-inline-start:auto;}.settings-category-list.svelte-1ud3sov {display:flex;flex-direction:column;gap:0;}.settings-dialog button.settings-category-button {width:100%;justify-content:space-between;gap:12px;min-height:50px;height:50px;padding-inline:12px;border-radius:0;border:none;font-weight:normal;--btn-bg: var(--dialog-bg);background-color:transparent;background-image:none;}\n\n    @media (hover: hover) and (pointer: fine) {.settings-dialog button.settings-category-button:hover:not(:disabled) {background-color:var(--button-hover-bg);color:var(--button-hover-color);}\n                .settings-dialog\n                    button.settings-category-button:hover:not(:disabled)\n                    .settings-category-chevron\n             {color:inherit;background-color:currentColor;translate:4px 0;}\n    }.settings-category-label.svelte-1ud3sov {min-width:0;text-align:start;font-weight:normal;}.settings-category-chevron.svelte-1ud3sov {width:24px;height:24px;flex:0 0 24px;background-color:currentColor;transition:translate var(--motion-base) var(--ease-out);}.settings-category-chevron.svelte-1ud3sov {color:var(--text-muted);--svg: var(--text-muted);mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.settings-about-author-link.svelte-1ud3sov {font-size:1rem;color:var(--text-light);text-decoration:underline;}.modal-body.svelte-1ud3sov {padding:16px;display:flex;flex-direction:column;gap:30px;width:100%;overflow-y:auto;}\n    /* 一覧から中へ進んだことが分かるよう、カテゴリの中身を右から出す。余白（16px）を超えると横スクロールバーが出る */.category-page.svelte-1ud3sov > * {\n        animation: svelte-1ud3sov-settings-category-enter var(--motion-enter) var(--ease-enter);}\n    @keyframes svelte-1ud3sov-settings-category-enter {\n        from {\n            transform: translateX(16px);\n        }\n    }.footer-shortcut-slots.svelte-1ud3sov {display:flex;flex-direction:column;gap:12px;padding-inline-start:calc(24px + var(--setting-label-icon-gap));}.footer-shortcut-slot.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;gap:12px;}.footer-shortcut-select.svelte-1ud3sov {flex:0 1 260px;min-width:0;min-height:44px;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);}.setting-label-with-icon.svelte-1ud3sov {flex:1 1 auto;}.language-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-7472616e736c6174655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.media-placement-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6f70656e5f776974685f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.color-settings-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636f6c6f72735f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.external-nostr-client-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.footer-shortcuts-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f626f74746f6d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.mascot-setting-icon.svelte-1ud3sov {filter:grayscale(1);object-fit:contain;}.flavor-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636861745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.quote-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.reply-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.client-tag-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6c6162656c5f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.fail-closed-content-warning-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-7669736962696c6974795f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.setting-row-with-note.svelte-1ud3sov {align-items:flex-start;}.setting-label-group.svelte-1ud3sov,\n    .hide-mascot-flavor-group.svelte-1ud3sov,\n    .notification-group.svelte-1ud3sov {display:flex;flex-direction:column;}.setting-label-group.svelte-1ud3sov {gap:4px;min-width:0;margin-block:auto;}.external-nostr-client-select.svelte-1ud3sov {min-width:160px;min-height:44px;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.external-nostr-client-custom-url.svelte-1ud3sov {display:flex;flex-direction:column;gap:6px;margin-top:12px;}.external-nostr-client-custom-url.svelte-1ud3sov input:where(.svelte-1ud3sov) {width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.external-nostr-client-custom-url.svelte-1ud3sov input[aria-invalid=\"true\"]:where(.svelte-1ud3sov) {border-color:var(--danger);}.setting-description.svelte-1ud3sov {color:var(--text-muted);font-size:0.875rem;line-height:1.4;}.form-error.svelte-1ud3sov {color:var(--danger);font-size:0.875rem;line-height:1.4;}.setting-label-row.svelte-1ud3sov {display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}.setting-label-row.svelte-1ud3sov .setting-label-with-icon:where(.svelte-1ud3sov) {flex:0 1 auto;max-width:calc(100% - 50px);}.bui-switch {position:relative;display:inline-block;width:90px;height:44px;--btn-bg: var(--toggle-bg);background-color:var(--btn-bg);opacity:0.2;border-radius:var(--radius);border:none;padding:0;cursor:pointer;transition:opacity 0.2s;flex-shrink:0;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {opacity:0.15;background:var(--btn-bg);transition:none;}\n        }}button.bui-switch[data-state=\"checked\"] {opacity:1;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {opacity:0.9;}\n        }}.bui-switch[data-disabled] {cursor:not-allowed;opacity:0.5;}.bui-switch-thumb {position:absolute;display:block;height:38px;width:38px;left:3px;bottom:3px;background-color:var(--toggle-circle);translate:0 0;transition:translate var(--motion-base) var(--ease-spring),\n            scale var(--motion-fast) ease-out;\n        /* 外枠（--radius）との余白 3px に合わせて、角を 1 段小さくする */border-radius:2px;}.bui-switch:active:not([data-disabled]) .bui-switch-thumb {scale:0.88;}.bui-switch[data-state=\"checked\"] .bui-switch-thumb {translate:46px 0;}\n\n    @media (prefers-reduced-motion: reduce) {.bui-switch {transition:none;}.bui-switch-thumb,\n        .bui-switch:active:not([data-disabled]) .bui-switch-thumb {transition:none;scale:1;}\n    }.theme-mode-group {display:flex;gap:4px;flex-wrap:nowrap;button {min-width:74px;min-height:50px;padding:8px 10px;font-size:0.875rem;font-weight:normal;}}.color-settings-section.svelte-1ud3sov {gap:10px;}.color-settings-section.svelte-1ud3sov {display:grid;grid-template-columns:24px minmax(0, 1fr);column-gap:16px;align-items:start;}.color-settings-content.svelte-1ud3sov {display:flex;flex-direction:column;gap:10px;min-width:0;}.color-settings-heading-row.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;}.color-settings-heading.svelte-1ud3sov {min-height:24px;flex:1 1 auto;min-width:0;}.color-setting-row.svelte-1ud3sov,\n    .color-setting-controls.svelte-1ud3sov {display:flex;gap:10px;}.color-setting-row.svelte-1ud3sov {align-items:center;justify-content:space-between;}.color-setting-controls.svelte-1ud3sov {align-items:center;flex-shrink:0;}.color-setting-controls.svelte-1ud3sov input[type=\"color\"]:where(.svelte-1ud3sov) {width:44px;height:44px;padding:2px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);cursor:pointer;}.color-hex-input.svelte-1ud3sov {width:104px;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.color-hex-input[aria-invalid=\"true\"].svelte-1ud3sov {border-color:var(--danger);}.reset-theme-colors-btn.rounded {flex-shrink:0;min-height:44px;}\n\n    @media (max-width: 430px) {.color-setting-row.svelte-1ud3sov {align-items:flex-start;flex-direction:column;}.color-setting-controls.svelte-1ud3sov {align-self:flex-end;}\n    }.footer-shortcut-settings.svelte-1ud3sov {gap:10px;}"
};
function tO(n, r) {
	mt(r, !0), xt(n, eO);
	let i = () => bn(D, "$_", c), o = () => bn(E, "$locale", c), [c, l] = gn(), u = yn(r, "show", 15, !1), d = yn(r, "onRefreshRelaysAndProfile", 3, () => {}), f = yn(r, "hostRelayConfigActive", 3, !1), m = yn(r, "onOpenWelcomeDialog", 3, void 0), h = yn(r, "rxNostr", 3, null), g = yn(r, "secretKeyStorage", 3, null), _ = G(() => ve.value?.isAuthenticated && ve.value.type === "nsec" && ve.value.pubkey || null), y = [
		{
			id: "display",
			labelKey: "settingsDialog.category_display"
		},
		{
			id: "post",
			labelKey: "settingsDialog.category_post"
		},
		{
			id: "media",
			labelKey: "settingsDialog.category_media"
		},
		{
			id: "nostr",
			labelKey: "settingsDialog.category_nostr"
		},
		{
			id: "about",
			labelKey: "settingsDialog.category_about"
		}
	], S = K(null), C = G(() => y.find((e) => e.id === H(S))?.labelKey ?? ""), w = null, T = () => {};
	function k() {
		return nr().historyEnabled;
	}
	function j() {
		if (H(S) === null) return;
		T();
		let e = w !== null;
		w = null, q(S, null), e && de(-1);
	}
	function M() {
		u() && w !== null && history.state?.settingsCategoryDepth !== w && (w = null, q(S, null));
	}
	function ee() {
		T();
		let e = w !== null, t = ie();
		e && t && xe(N.getModalId()), e && (w = null, q(S, null)), u(!1), r.onClose?.(), e && !t && k() && de(-2);
	}
	let N = at(() => u(), ee, !0);
	hn(() => {
		window.addEventListener("popstate", M);
	}), xn(() => {
		window.removeEventListener("popstate", M), T(), w !== null && k() && (w = null, de(-2));
	});
	let P = G(() => a(i())), te = G(() => O(H(P), 2)), ne = K(nn(ye.externalNostrClientCustomUrl)), re = K(null), le = "#1dbf73", ue = K(nn(oe.accentColor ?? le)), fe = K(nn(oe.baseColor ?? "")), me = K(null), he = K(null), _e = G(() => !ye.showMascot || !ye.showFlavorText), be = G(() => ot.value), Se = G(() => e.value);
	hn(() => {
		ye.reload(), q(ne, ye.externalNostrClientCustomUrl, !0), oe.reload(), q(ue, oe.accentColor ?? le, !0), q(fe, oe.baseColor ?? "", !0), Ce(), !f() && ve.value?.pubkey && ve.value?.isAuthenticated && p(ve.value.pubkey);
	}), Sn(() => {
		u() ? ve.value?.pubkey && ve.value?.isAuthenticated && p(ve.value.pubkey) : (T(), w = null, q(S, null));
	}), Sn(() => {
		u() && H(S) === "about" && (async () => {
			await an(), n4(), window.nostrZap?.initTargets();
		})();
	});
	function we() {
		ye.locale = o() === "ja" ? "en" : "ja";
	}
	function Te(e, t) {
		q(e === "accent" ? ue : fe, t, !0);
		let n = x(t);
		n && (e === "accent" ? (q(ue, oe.setAccentColor(n) ?? t, !0), q(me, null)) : (q(fe, oe.setBaseColor(n) ?? t, !0), q(he, null)));
	}
	function Ee(e) {
		let t = H(e === "accent" ? ue : fe), n = e === "accent" ? oe.accentColor : oe.baseColor, r = e === "base" && !t && !n || x(t) ? null : i()("settingsDialog.invalid_hex_color");
		q(e === "accent" ? me : he, r, !0);
	}
	function et(e, t) {
		let n = x(t);
		n && (e === "accent" ? (q(ue, oe.setAccentColor(n) ?? n, !0), q(me, null)) : (q(fe, oe.setBaseColor(n) ?? n, !0), q(he, null)));
	}
	function tt() {
		oe.reset(), q(ue, le), q(fe, ""), q(me, null), q(he, null);
	}
	var nt = { requestClose: function() {
		return u() && ee(), !0;
	} };
	{
		let e = G(() => i()("settings") || "設定"), r = G(() => i()("settingsDialog.image_quality_setting"));
		ft(n, {
			onOpenChange: (e) => !e && ee(),
			get title() {
				return H(e);
			},
			get description() {
				return H(r);
			},
			contentClass: "settings-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return u();
			},
			set open(e) {
				u(e);
			},
			children: (e, n) => {
				var r = ED(), a = mn(r), o = (e) => {
					var t = lD(), n = W(t), r = W(n), i = B(W(r), 2), a = V(i, !0);
					L(r);
					var o = B(r, 2);
					b(o, {
						shape: "circle",
						variant: "default",
						className: "help-btn",
						onClick: () => {
							ee(), m()?.();
						},
						ariaLabel: "Help",
						children: (e, t) => {
							var n = cD();
							I(e, n);
						},
						$$slots: { default: !0 }
					}), L(n), gw(B(n, 2), {}), L(t), U(() => R(a, H(be) ? `v${H(be)}` : "")), I(e, t);
				};
				z(a, (e) => {
					H(S) === null && e(o);
				});
				var c = B(a, 2), l = (e) => {
					{
						let t = G(() => i()(H(C))), n = G(() => i()("settingsDialog.back"));
						er(e, {
							get title() {
								return H(t);
							},
							onBack: j,
							get backLabel() {
								return H(n);
							},
							heading: !0
						});
					}
				};
				z(c, (e) => {
					H(S) && e(l);
				});
				var u = B(c, 2);
				let p;
				var E = W(u), D = (e) => {
					var n = pD(), r = mn(n);
					dw(r, {});
					var a = B(r, 2), o = W(a), s = W(o), c = W(s), l = W(c), u = V(l, !0);
					L(c);
					var d = B(c, 2);
					vt(d, () => A, (e, n) => {
						n(e, {
							class: "setting-control theme-mode-group",
							name: "themeMode",
							orientation: "horizontal",
							get value() {
								return t.value;
							},
							"aria-labelledby": "theme-mode-label",
							onValueChange: (e) => t.set(e),
							children: (e, t) => {
								var n = uD(), r = mn(n);
								{
									let e = G(() => i()("settingsDialog.theme_system") || "システム");
									ce(r, {
										value: "system",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return H(e);
										},
										children: (e, t) => {
											St();
											var n = tn();
											U((e) => R(n, e), [() => i()("settingsDialog.theme_system") || "システム"]), I(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								var a = B(r, 2);
								{
									let e = G(() => i()("settingsDialog.theme_light") || "ライト");
									ce(a, {
										value: "light",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return H(e);
										},
										children: (e, t) => {
											St();
											var n = tn();
											U((e) => R(n, e), [() => i()("settingsDialog.theme_light") || "ライト"]), I(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								var o = B(a, 2);
								{
									let e = G(() => i()("settingsDialog.theme_dark") || "ダーク");
									ce(o, {
										value: "dark",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return H(e);
										},
										children: (e, t) => {
											St();
											var n = tn();
											U((e) => R(n, e), [() => i()("settingsDialog.theme_dark") || "ダーク"]), I(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(s), L(o);
					var f = B(o, 2), p = W(f), m = W(p), h = W(m), g = V(h, !0);
					L(m);
					var _ = B(m, 2), v = W(_);
					b(v, {
						variant: "default",
						shape: "rounded",
						contentLayout: "iconText",
						className: "lang-btn",
						onClick: we,
						children: (e, t) => {
							var n = dD(), r = B(mn(n), 2), a = V(r, !0);
							U((e) => R(a, e), [() => i()("settingsDialog.change") || "変更"]), I(e, n);
						},
						$$slots: { default: !0 }
					}), L(_), L(p), L(f), L(a);
					var x = B(a, 2);
					wt(x, 21, () => y, (e) => e.id, (e, t) => {
						b(e, {
							variant: "default",
							shape: "square",
							className: "settings-category-button",
							onClick: () => function(e) {
								q(S, e, !0), T(), k() && w === null && (T = se(() => {
									let e = ge();
									history.pushState({
										settingsCategoryDepth: e,
										dialogSubEntry: !0
									}, "", window.location.href), w = e;
								}));
							}(H(t).id),
							children: (e, n) => {
								var r = fD(), a = mn(r), o = V(a, !0);
								St(2), U((e) => R(o, e), [() => i()(H(t).labelKey)]), I(e, r);
							},
							$$slots: { default: !0 }
						});
					}), L(x), U((e, t, n) => {
						R(u, e), R(g, t), wn(x, "aria-label", n);
					}, [
						() => i()("settingsDialog.theme_mode") || "カラーテーマ",
						() => i()("settingsDialog.language_setting_label"),
						() => i()("settings") || "設定"
					]), I(e, n);
				};
				z(E, (e) => {
					H(S) === null && e(D);
				});
				var O = B(E, 2), M = (e) => {
					var t = mD(), n = mn(t);
					fT(n, {
						get compressionPairs() {
							return H(te);
						},
						get selectedCompression() {
							return ye.imageQualityLevel;
						},
						onCompressionChange: (e) => ye.imageQualityLevel = e,
						get videoCompressionPairs() {
							return H(te);
						},
						get selectedVideoCompression() {
							return ye.videoQualityLevel;
						},
						onVideoCompressionChange: (e) => ye.videoQualityLevel = e
					}), uE(B(n, 2), { get rxNostr() {
						return h();
					} }), I(e, t);
				};
				z(O, (e) => {
					H(S) === "media" && e(M);
				});
				var N = B(O, 2), P = (e) => {
					var t = vn(), n = mn(t), r = (e) => {
						var t = gD(), n = B(W(t), 2), r = W(n), a = W(r), o = W(a), s = V(o, !0);
						L(a);
						var c = B(a, 2);
						b(c, {
							variant: "default",
							shape: "rounded",
							className: "reset-theme-colors-btn",
							onClick: tt,
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => i()("settingsDialog.reset_colors")]), I(e, n);
							},
							$$slots: { default: !0 }
						}), L(r);
						var l = B(r, 2), u = W(l), d = W(u), f = V(d, !0), p = B(d, 2), m = V(p, !0);
						L(u);
						var h = B(u, 2), g = W(h);
						on(g);
						var _ = B(g, 2);
						on(_), L(h), L(l);
						var v = B(l, 2), y = (e) => {
							var t = hD(), n = V(t, !0);
							U(() => R(n, H(me))), I(e, t);
						};
						z(v, (e) => {
							H(me) && e(y);
						});
						var S = B(v, 2), C = W(S), w = W(C), T = V(w, !0), E = B(w, 2), D = V(E, !0);
						L(C);
						var O = B(C, 2), k = W(O);
						on(k);
						var A = B(k, 2);
						on(A), L(O), L(S);
						var j = B(S, 2), M = (e) => {
							var t = hD(), n = V(t, !0);
							U(() => R(n, H(he))), I(e, t);
						};
						z(j, (e) => {
							H(he) && e(M);
						}), L(n), L(t), U((e, t, n, r, i, a, o, c, l, u, d) => {
							R(s, e), R(f, t), R(m, n), wn(g, "aria-label", r), Tt(g, i), wn(_, "aria-label", a), Tt(_, H(ue)), wn(_, "aria-invalid", H(me) ? "true" : "false"), R(T, o), R(D, c), wn(k, "aria-label", l), Tt(k, u), wn(A, "aria-label", d), Tt(A, H(fe)), wn(A, "aria-invalid", H(he) ? "true" : "false");
						}, [
							() => i()("settingsDialog.color"),
							() => i()("settingsDialog.accent_color"),
							() => i()("settingsDialog.accent_color_description"),
							() => i()("settingsDialog.accent_color_picker"),
							() => x(oe.accentColor) ?? le,
							() => i()("settingsDialog.accent_color_hex"),
							() => i()("settingsDialog.base_color"),
							() => i()("settingsDialog.base_color_description"),
							() => i()("settingsDialog.base_color_picker"),
							() => x(oe.baseColor) ?? "#808080",
							() => i()("settingsDialog.base_color_hex")
						]), pt("input", g, (e) => et("accent", e.currentTarget.value)), pt("input", _, (e) => Te("accent", e.currentTarget.value)), cn("blur", _, () => Ee("accent")), pt("input", k, (e) => et("base", e.currentTarget.value)), pt("input", A, (e) => Te("base", e.currentTarget.value)), cn("blur", A, () => Ee("base")), I(e, t);
					};
					z(n, (e) => {
						oe.isAvailable && e(r);
					}), I(e, t);
				};
				z(N, (e) => {
					H(S) === "display" && e(P);
				});
				var ie = B(N, 2), de = (e) => {
					var t = _D(), n = W(t), r = W(n), a = B(W(r), 2), o = V(a, !0);
					L(r);
					var s = B(r, 2), c = W(s);
					vt(c, () => br, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "media-free-placement-label",
							get checked() {
								return ye.mediaFreePlacement;
							},
							set checked(e) {
								ye.mediaFreePlacement = e;
							},
							children: (e, t) => {
								var n = vn(), r = mn(n);
								vt(r, () => Cr, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(s), L(n), L(t), U((e) => R(o, e), [() => i()("settingsDialog.media_bottom_mode") || "メディア自由配置モード"]), I(e, t);
				};
				z(ie, (e) => {
					H(S) === "media" && e(de);
				});
				var ve = B(ie, 2), xe = (e) => {
					var t = vD(), n = mn(t), r = W(n), a = W(r), o = B(W(a), 2), s = V(o, !0);
					L(a);
					var c = B(a, 2), l = W(c);
					vt(l, () => br, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "client-tag-label",
							get checked() {
								return ye.clientTagEnabled;
							},
							set checked(e) {
								ye.clientTagEnabled = e;
							},
							children: (e, t) => {
								var n = vn(), r = mn(n);
								vt(r, () => Cr, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(c), L(r), L(n);
					var u = B(n, 2), d = W(u), f = W(d), p = W(f), m = W(p), h = W(m), g = B(W(h), 2), _ = V(g, !0);
					L(h);
					var v = B(h, 2);
					{
						let e = G(() => i()("settingsDialog.quote_notification_description"));
						tr(v, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return H(e);
							},
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => i()("settingsDialog.quote_notification_note") || "引用投稿時、引用元の投稿者への通知をデフォルトで有効にします"]), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(m), L(p);
					var y = B(p, 2), b = W(y);
					vt(b, () => br, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "quote-notification-label",
							get checked() {
								return ye.quoteNotificationEnabled;
							},
							set checked(e) {
								ye.quoteNotificationEnabled = e;
							},
							children: (e, t) => {
								var n = vn(), r = mn(n);
								vt(r, () => Cr, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(y), L(f), L(d);
					var x = B(d, 2), S = W(x), C = W(S), w = W(C), T = W(w), E = B(W(T), 2), D = V(E, !0);
					L(T);
					var O = B(T, 2);
					{
						let e = G(() => i()("settingsDialog.reply_notification_description"));
						tr(O, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return H(e);
							},
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => i()("settingsDialog.reply_notification_note") || "返信時、スレッド内のほかの参加者をデフォルトで通知対象に含めます"]), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(w), L(C);
					var k = B(C, 2), A = W(k);
					vt(A, () => br, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "reply-notification-label",
							get checked() {
								return ye.replyNotificationEnabled;
							},
							set checked(e) {
								ye.replyNotificationEnabled = e;
							},
							children: (e, t) => {
								var n = vn(), r = mn(n);
								vt(r, () => Cr, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(k), L(S), L(x), L(u);
					var j = B(u, 2), M = W(j), ee = W(M), N = W(ee), P = W(N), te = B(W(P), 2), ne = V(te, !0);
					L(P);
					var re = B(P, 2);
					{
						let e = G(() => i()("settingsDialog.fail_closed_content_warning_info_label"));
						tr(re, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return H(e);
							},
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => i()("settingsDialog.fail_closed_content_warning_info")]), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(N), L(ee);
					var ie = B(ee, 2), ae = W(ie);
					vt(ae, () => br, (e, t) => {
						t(e, {
							class: "bui-switch",
							get checked() {
								return ye.failClosedContentWarning;
							},
							onCheckedChange: (e) => ye.failClosedContentWarning = e,
							"aria-labelledby": "fail-closed-content-warning-label",
							children: (e, t) => {
								var n = vn(), r = mn(n);
								vt(r, () => Cr, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(ie), L(M), L(j), U((e, t, n, r) => {
						R(s, e), R(_, t), R(D, n), R(ne, r);
					}, [
						() => i()("settingsDialog.client_tag_label") || "投稿詳細にクライアント名をつける（Client tag）",
						() => i()("settingsDialog.quote_notification_label") || "引用元の投稿者に通知",
						() => i()("settingsDialog.reply_notification_label") || "返信先以外にも通知",
						() => i()("settingsDialog.fail_closed_content_warning_label")
					]), I(e, t);
				};
				z(ve, (e) => {
					H(S) === "post" && e(xe);
				});
				var Ce = B(ve, 2), nt = (e) => {
					var t = xD(), n = mn(t), r = W(n), a = B(W(r), 2), o = V(a, !0);
					L(r);
					var s = B(r, 2);
					wt(s, 20, () => ["left", "right"], (e) => e, (e, t) => {
						let n = G(() => t);
						var r = bD(), a = W(r), o = V(a, !0), s = B(a, 2), c = W(s), l = V(c, !0);
						c.value = c.__value = "";
						var u = B(c);
						wt(u, 17, () => ae, (e) => e.id, (e, t) => {
							var r = yD(), a = V(r, !0), o = {};
							U((e) => {
								r.disabled = H(t).id === rt.value[H(n) === "left" ? "right" : "left"], R(a, e), o !== (o = H(t).id) && (r.value = (r.__value = o) ?? "");
							}, [() => i()(H(t).labelKey)]), I(e, r);
						}), L(s);
						var d;
						Cn(s), L(r), U((e, t) => {
							wn(r, "for", `footer-shortcut-${H(n)}`), R(o, e), wn(s, "id", `footer-shortcut-${H(n)}`), R(l, t), d !== (d = rt.value[H(n)] ?? "") && (s.value = (s.__value = d) ?? "", Et(s, d));
						}, [() => i()(`settingsDialog.footer_shortcuts_${H(n)}`), () => i()("settingsDialog.footer_shortcuts_none")]), pt("change", s, (e) => function(e, t) {
							let n = t.currentTarget.value;
							rt.set({
								...rt.value,
								[e]: n || null
							});
						}(H(n), e)), I(e, r);
					}), L(s), L(n);
					var c = B(n, 2), l = W(c), u = W(l), d = W(u), f = W(d), p = W(f), m = W(p), h = B(m, 2), g = V(h, !0);
					L(p);
					var _ = B(p, 2);
					{
						let e = G(() => i()("settingsDialog.hide_mascot_description"));
						tr(_, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return H(e);
							},
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => i()("settingsDialog.hide_mascot_note") || "オンにすると左上のマスコットを隠し、フレーバーテキストもあわせて非表示にします。"]), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(f), L(d);
					var v = B(d, 2), y = W(v);
					{
						let e = G(() => !ye.showMascot);
						vt(y, () => br, (t, n) => {
							n(t, {
								class: "bui-switch",
								get checked() {
									return H(e);
								},
								onCheckedChange: (e) => ye.showMascot = !e,
								"aria-labelledby": "hide-mascot-label",
								children: (e, t) => {
									var n = vn(), r = mn(n);
									vt(r, () => Cr, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), I(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					L(v), L(u), L(l);
					var b = B(l, 2), x = W(b), S = W(x), C = W(S), w = W(C), T = B(W(w), 2), E = V(T, !0);
					L(w);
					var D = B(w, 2);
					{
						let e = G(() => i()("settingsDialog.hide_flavor_text_description"));
						tr(D, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return H(e);
							},
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => ye.showMascot ? i()("settingsDialog.hide_flavor_text_note") || "オンにすると info のフレーバーテキストだけを隠します。success / error / tips は簡素な表示で残ります。" : i()("settingsDialog.hide_flavor_text_note_included") || "マスコットを非表示にしている間は、この設定も自動でオンになります。"]), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(C), L(S);
					var O = B(S, 2), k = W(O), A = (e) => {
						var t = vn(), n = mn(t);
						vt(n, () => br, (e, t) => {
							t(e, {
								class: "bui-switch",
								get checked() {
									return H(_e);
								},
								disabled: !0,
								"aria-labelledby": "hide-flavor-text-label",
								children: (e, t) => {
									var n = vn(), r = mn(n);
									vt(r, () => Cr, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), I(e, n);
								},
								$$slots: { default: !0 }
							});
						}), I(e, t);
					}, j = (e) => {
						var t = vn(), n = mn(t);
						vt(n, () => br, (e, t) => {
							t(e, {
								class: "bui-switch",
								get checked() {
									return H(_e);
								},
								onCheckedChange: (e) => ye.showFlavorText = !e,
								"aria-labelledby": "hide-flavor-text-label",
								children: (e, t) => {
									var n = vn(), r = mn(n);
									vt(r, () => Cr, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), I(e, n);
								},
								$$slots: { default: !0 }
							});
						}), I(e, t);
					};
					z(k, (e) => {
						ye.showMascot ? e(j, -1) : e(A);
					}), L(O), L(x), L(b), L(c), U((e, t, n, r) => {
						R(o, e), wn(m, "src", t), R(g, n), R(E, r);
					}, [
						() => i()("settingsDialog.footer_shortcuts"),
						() => pe("ehagaki_icon.svg"),
						() => i()("settingsDialog.hide_mascot_label") || "きってんを非表示",
						() => i()("settingsDialog.hide_flavor_text_label") || "フレーバーテキストを非表示"
					]), I(e, t);
				};
				z(Ce, (e) => {
					H(S) === "display" && e(nt);
				});
				var it = B(Ce, 2), at = (e) => {
					var t = CD(), n = mn(t);
					nT(n, {
						get relayConfig() {
							return H(Se);
						},
						get onRefreshRelaysAndProfile() {
							return d();
						},
						get hostRelayConfigActive() {
							return f();
						}
					});
					var r = B(n, 2), a = (e) => {
						oT(e, {});
					}, o = G(() => nr().runtimeKind === "standalone");
					z(r, (e) => {
						H(o) && e(a);
					});
					var c = B(r, 2), l = (e) => {
						var t = vn(), n = mn(t);
						ht(n, () => H(_), (e) => {
							sD(e, {
								get pubkeyHex() {
									return H(_);
								},
								get secretKeyStorage() {
									return g();
								}
							});
						}), I(e, t);
					};
					z(c, (e) => {
						g() && H(_) && e(l);
					});
					var u = B(c, 2), p = W(u), m = W(p), h = W(m), y = W(h), b = B(W(y), 2), x = V(b, !0);
					L(y);
					var S = B(y, 2);
					{
						let e = G(() => i()("settingsDialog.external_nostr_client_description"));
						tr(S, {
							get ariaLabel() {
								return H(e);
							},
							children: (e, t) => {
								St();
								var n = tn();
								U((e) => R(n, e), [() => i()("settingsDialog.external_nostr_client_description")]), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(h), L(m);
					var C = B(m, 2);
					wt(C, 20, () => s, (e) => e, (e, t) => {
						var n = yD(), r = V(n, !0), a = {};
						U((e) => {
							R(r, e), a !== (a = t) && (n.value = (n.__value = a) ?? "");
						}, [() => t === "custom" ? i()("settingsDialog.external_nostr_client_custom") : t === "nostter" ? "nostter" : t === "njump" ? "njump" : t[0].toUpperCase() + t.slice(1)]), I(e, n);
					}), L(C);
					var w;
					Cn(C), L(p);
					var T = B(p, 2), E = (e) => {
						var t = SD(), n = W(t), r = V(n, !0), a = B(n, 2), o = V(a, !0), s = B(a, 2);
						on(s);
						var c = B(s, 2), l = (e) => {
							var t = hD(), n = V(t, !0);
							U(() => R(n, H(re))), I(e, t);
						};
						z(c, (e) => {
							H(re) && e(l);
						}), L(t), U((e, t) => {
							R(r, e), R(o, t), Tt(s, H(ne)), wn(s, "aria-invalid", H(re) ? "true" : "false");
						}, [() => i()("settingsDialog.external_nostr_client_custom_url"), () => i()("settingsDialog.external_nostr_client_custom_url_description")]), pt("input", s, (e) => function(e) {
							q(ne, e, !0);
							let t = v(e);
							q(re, t ? null : i()("settingsDialog.external_nostr_client_invalid_url"), !0), t && (ye.externalNostrClientCustomUrl = t);
						}(e.currentTarget.value)), I(e, t);
					};
					z(T, (e) => {
						ye.externalNostrClient === "custom" && e(E);
					}), L(u), U((e) => {
						R(x, e), w !== (w = ye.externalNostrClient) && (C.value = (C.__value = w) ?? "", Et(C, w));
					}, [() => i()("settingsDialog.external_nostr_client")]), pt("change", C, (e) => {
						ye.externalNostrClient = e.currentTarget.value, q(re, null);
					}), I(e, t);
				}, ot = (e) => {
					var t = TD(), n = W(t), r = W(n), a = V(r, !0), o = B(r, 2), s = W(o), c = V(s, !0);
					L(o), L(n);
					var l = B(n, 2), u = W(l), d = V(u, !0), f = B(u, 2), p = W(f);
					b(p, {
						shape: "circle",
						variant: "default",
						className: "github-link-btn",
						onClick: () => window.open("https://github.com/Lokuyow/ehagaki", "_blank", "noopener"),
						ariaLabel: "GitHub Repository",
						children: (e, t) => {
							var n = wD();
							I(e, n);
						},
						$$slots: { default: !0 }
					}), L(f), L(l);
					var m = B(l, 2), h = W(m), g = V(h, !0);
					St(2), L(m), L(t), U((e, t, n, r) => {
						R(a, e), R(c, t), R(d, n), R(g, r);
					}, [
						() => i()("settingsDialog.about_author_label"),
						() => i()("settingsDialog.author_name"),
						() => i()("settingsDialog.about_source_code_label"),
						() => i()("settingsDialog.about_bitcoin_tip_label")
					]), I(e, t);
				};
				z(it, (e) => {
					H(S) === "nostr" ? e(at) : H(S) === "about" && e(ot, 1);
				}), L(u), U(() => p = _t(u, 1, "modal-body svelte-1ud3sov", null, p, { "category-page": H(S) !== null })), I(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var it = fn(nt);
	return l(), it;
}
Ct(["input", "change"]);
export { tO as default };

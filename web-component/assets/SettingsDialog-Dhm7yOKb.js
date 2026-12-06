import { $ as e, B as t, C as n, Ct as r, D as i, Dt as a, F as o, Ft as s, I as c, J as l, K as u, M as d, Nt as f, Ot as p, Pt as m, Q as h, R as g, S as _, T as v, U as y, V as b, X as x, Z as S, a as C, at as w, b as T, bt as E, et as D, f as O, ft as k, g as A, gt as j, ht as M, i as N, it as P, lt as F, m as I, mt as L, n as R, o as ee, pt as z, q as te, r as B, s as ne, t as re, ut as ie, vt as V, w as ae, x as H, y as oe, z as se } from "./index-client-CqCiFHFs.js";
import { n as ce } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as le } from "./esm-D0lnBI_d.js";
import { n as ue } from "./relayConfigUtils-DCjtcA7g.js";
import { C as de, I as fe, N as pe, U as me, Y as he, Z as ge, _ as _e, b as U, h as ve, m as ye, t as be, v as xe, y as Se } from "./create-id-Cd4xXLEB.js";
import { a as Ce, c as we, i as Te, n as Ee, o as De, r as Oe, s as ke, t as Ae, u as je } from "./swStore.svelte-DzOEXXuR.js";
import { E as Me, f as Ne } from "./constants-BVQOlqEc.js";
import { r as Pe } from "./authStore.svelte-DKhDLY3m.js";
import { d as Fe, n as W, p as Ie, r as Le, u as Re } from "./settingsStore.svelte-C_-fGjOv.js";
import { t as ze } from "./localRelayUrl-BJIlpJNU.js";
import { H as Be, W as Ve, i as He, o as Ue, w as We } from "./appUtils-BX40RgB6.js";
import { u as Ge } from "./nip46Service-Yj2i6Tfj.js";
import { t as Ke } from "./Button-CTMIHhRx.js";
import { i as qe } from "./use-id-COFcH4_4.js";
import { t as Je } from "./portal-DeRSweR5.js";
import { a as Ye, i as Xe, n as Ze, r as Qe, t as $e } from "./menu-trigger-jcH2fKyH.js";
import { t as et } from "./hidden-input-CigmA5uw.js";
import { t as tt } from "./dialog-close-BcYDUwIe.js";
import { t as nt } from "./LoadingPlaceholder-DxIhzhWq.js";
import { S as rt, _ as it, b as at, m as ot, r as st, t as ct, v as lt, w as ut, x as dt } from "./resolveCurrentUploadDestination-1ztEWccw.js";
import { a as ft } from "./clipboardUtils-CSBfZyZo.js";
import { t as pt } from "./arrayUtils-CT1ivIuu.js";
import { i as mt } from "./keyboardFocusUtils-sbEpyz33.js";
import { t as ht } from "./appAssetUrl-ZSflQC3N.js";
import "./postHistoryExternalClient-COrKgQQJ.js";
import { Q as gt, V as _t, et as vt, ft as yt, i as bt, it as xt, lt as St, r as Ct, rt as wt, tt as Tt } from "./App-DLNzR2tf.js";
import { t as Et } from "./DialogWrapper-BkM7GJRd.js";
import { t as Dt } from "./InfoPopoverButton-ABQlT_jE.js";
var Ot = xe({
	component: "switch",
	parts: ["root", "thumb"]
}), kt = new pe("Switch.Root"), At = class e {
	static create(t) {
		return kt.set(new e(t));
	}
	opts;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = de(e.ref), this.onkeydown = this.onkeydown.bind(this), this.onclick = this.onclick.bind(this);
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
	#t = r(() => ({
		"data-disabled": ye(this.opts.disabled.current),
		"data-state": U(this.opts.checked.current),
		"data-required": ye(this.opts.required.current)
	}));
	get sharedProps() {
		return P(this.#t);
	}
	set sharedProps(e) {
		V(this.#t, e);
	}
	#n = r(() => ({ checked: this.opts.checked.current }));
	get snippetProps() {
		return P(this.#n);
	}
	set snippetProps(e) {
		V(this.#n, e);
	}
	#r = r(() => ({
		...this.sharedProps,
		id: this.opts.id.current,
		role: "switch",
		disabled: _e(this.opts.disabled.current),
		"aria-checked": Se(this.opts.checked.current, !1),
		"aria-required": ve(this.opts.required.current),
		[Ot.root]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return P(this.#r);
	}
	set props(e) {
		V(this.#r, e);
	}
}, jt = class e {
	static create() {
		return new e(kt.get());
	}
	root;
	#e = r(() => this.root.opts.name.current !== void 0);
	get shouldRender() {
		return P(this.#e);
	}
	set shouldRender(e) {
		V(this.#e, e);
	}
	constructor(e) {
		this.root = e;
	}
	#t = r(() => ({
		type: "checkbox",
		name: this.root.opts.name.current,
		value: this.root.opts.value.current,
		checked: this.root.opts.checked.current,
		disabled: this.root.opts.disabled.current,
		required: this.root.opts.required.current
	}));
	get props() {
		return P(this.#t);
	}
	set props(e) {
		V(this.#t, e);
	}
}, Mt = class e {
	static create(t) {
		return new e(t, kt.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = de(e.ref);
	}
	#e = r(() => ({ checked: this.root.opts.checked.current }));
	get snippetProps() {
		return P(this.#e);
	}
	set snippetProps(e) {
		V(this.#e, e);
	}
	#t = r(() => ({
		...this.root.sharedProps,
		id: this.opts.id.current,
		[Ot.thumb]: "",
		...this.attachment
	}));
	get props() {
		return P(this.#t);
	}
	set props(e) {
		V(this.#t, e);
	}
};
function Nt(e, t) {
	p(t, !0);
	let n = jt.create();
	var r = te(), i = z(r), o = (e) => {
		et(e, C(() => n.props));
	};
	b(i, (e) => {
		n.shouldRender && e(o);
	}), u(e, r), a();
}
var Pt = /* @__PURE__ */ new Set([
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
]), Ft = l("<button><!></button>"), It = l("<!> <!>", 1);
function Lt(e, t) {
	let n = x();
	p(t, !0);
	let i = B(t, "ref", 15, null), o = B(t, "id", 19, () => be(n)), l = B(t, "disabled", 3, !1), d = B(t, "required", 3, !1), f = B(t, "checked", 15, !1), h = B(t, "value", 3, "on"), g = B(t, "name", 3, void 0), _ = B(t, "type", 3, "button"), v = B(t, "onCheckedChange", 3, qe), y = N(t, Pt), S = At.create({
		checked: me(() => f(), (e) => {
			f(e), v()?.(e);
		}),
		disabled: me(() => l() ?? !1),
		required: me(() => d()),
		value: me(() => h()),
		name: me(() => g()),
		id: me(() => o()),
		ref: me(() => i(), (e) => i(e))
	}), C = r(() => fe(y, S.props, { type: _() }));
	var w = It(), T = z(w), E = (e) => {
		var n = te(), i = z(n);
		{
			let e = r(() => ({
				props: P(C),
				...S.snippetProps
			}));
			c(i, () => t.child, () => P(e));
		}
		u(e, n);
	}, D = (e) => {
		var n = Ft();
		oe(n, () => ({ ...P(C) }));
		var r = k(n);
		c(r, () => t.children ?? s, () => S.snippetProps), m(n), u(e, n);
	};
	b(T, (e) => {
		t.child ? e(E) : e(D, -1);
	}), Nt(M(T, 2), {}), u(e, w), a();
}
var Rt = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id"
]), zt = l("<span><!></span>");
function Bt(e, t) {
	let n = x();
	p(t, !0);
	let i = B(t, "ref", 15, null), o = B(t, "id", 19, () => be(n)), l = N(t, Rt), d = Mt.create({
		id: me(() => o()),
		ref: me(() => i(), (e) => i(e))
	}), f = r(() => fe(l, d.props));
	var h = te(), g = z(h), _ = (e) => {
		var n = te(), i = z(n);
		{
			let e = r(() => ({
				props: P(f),
				...d.snippetProps
			}));
			c(i, () => t.child, () => P(e));
		}
		u(e, n);
	}, v = (e) => {
		var n = zt();
		oe(n, () => ({ ...P(f) }));
		var r = k(n);
		c(r, () => t.children ?? s, () => d.snippetProps), m(n), u(e, n);
	};
	b(g, (e) => {
		t.child ? e(_) : e(v, -1);
	}), u(e, h), a();
}
var Vt = {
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
			1027748829,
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
			p: BigInt(0xe8d4a51000)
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
}, Ht = {};
function Ut(e) {
	var t = Ht[e];
	if (t !== void 0) return t.exports;
	var n = Ht[e] = {
		id: e,
		exports: {}
	};
	return Vt[e](n, n.exports, Ut), n.exports;
}
Ut.n = (e) => {
	var t = e && e.__esModule ? () => e.default : () => e;
	return Ut.d(t, { a: t }), t;
}, Ut.d = (e, t) => {
	for (var n in t) Ut.o(t, n) && !Ut.o(e, n) && Object.defineProperty(e, n, {
		enumerable: !0,
		get: t[n]
	});
}, Ut.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), Ut.r = (e) => {
	typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
};
var Wt = {};
Ut.d(Wt, {
	vQ: () => q,
	ZM: () => uu,
	yk: () => J,
	h0: () => fd,
	n_: () => bd,
	Xz: () => xd,
	Uv: () => id,
	fU: () => dd,
	Dw: () => md
});
var Gt = {};
Ut.r(Gt), Ut.d(Gt, {
	OG: () => On,
	My: () => yn,
	Ph: () => Sn,
	lX: () => Cn,
	Id: () => Dn,
	fg: () => jn,
	qj: () => En,
	aT: () => xn,
	lq: () => wn,
	z: () => Tn,
	Q5: () => Nn
});
var Kt = {};
Ut.r(Kt), Ut.d(Kt, {
	Relay: () => tc,
	SimplePool: () => rc,
	finalizeEvent: () => ro,
	fj: () => Bs,
	generateSecretKey: () => to,
	getEventHash: () => $a,
	getFilterLimit: () => zs,
	getPublicKey: () => no,
	kinds: () => ao,
	matchFilter: () => Is,
	matchFilters: () => Ls,
	mergeFilters: () => Rs,
	nip04: () => xc,
	nip05: () => Tc,
	nip10: () => Nc,
	nip11: () => Fc,
	nip13: () => Rc,
	nip18: () => Hc,
	nip19: () => ic,
	nip21: () => Kc,
	nip25: () => Xc,
	nip27: () => $c,
	nip28: () => rl,
	nip30: () => ll,
	nip39: () => hl,
	nip42: () => qs,
	nip44: () => vl,
	nip47: () => kl,
	nip57: () => Nl,
	nip59: () => zl,
	nip98: () => Ql,
	parseReferences: () => bc,
	serializeEvent: () => Qa,
	sortEvents: () => Ha,
	utils: () => Ua,
	validateEvent: () => Va,
	verifiedSymbol: () => za,
	verifyEvent: () => io
});
var qt = Ut(705);
function Jt(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
function Yt(e, ...t) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Xt(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
	Jt(e.outputLen), Jt(e.blockLen);
}
function Zt(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Qt(e, t) {
	Yt(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
var $t = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0, en = (e) => e instanceof Uint8Array, tn = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), nn = (e, t) => e << 32 - t | e >>> t;
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
function rn(e) {
	if (typeof e == "string" && (e = function(e) {
		if (typeof e != "string") throw Error("utf8ToBytes expected string, got " + typeof e);
		return new Uint8Array(new TextEncoder().encode(e));
	}(e)), !en(e)) throw Error("expected Uint8Array, got " + typeof e);
	return e;
}
var an = class {
	clone() {
		return this._cloneInto();
	}
};
function on(e) {
	let t = (t) => e().update(rn(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function sn(e = 32) {
	if ($t && typeof $t.getRandomValues == "function") return $t.getRandomValues(new Uint8Array(e));
	throw Error("crypto.getRandomValues must be defined");
}
var cn = class extends an {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = tn(this.buffer);
	}
	update(e) {
		Zt(this);
		let { view: t, buffer: n, blockLen: r } = this, i = (e = rn(e)).length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o !== r) n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			else {
				let t = tn(e);
				for (; r <= i - a; a += r) this.process(t, a);
			}
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		Zt(this), Qt(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		(function(e, t, n, r) {
			if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
			let i = BigInt(32), a = BigInt(4294967295), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
			e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
		})(n, r - 8, BigInt(8 * this.length), i), this.process(n, 0);
		let o = tn(e), s = this.outputLen;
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
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, ln = (e, t, n) => e & t ^ e & n ^ t & n, un = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]), dn = new Uint32Array([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]), fn = /* @__PURE__ */ new Uint32Array(64), pn = class extends cn {
	constructor() {
		super(64, 32, 8, !1), this.A = 0 | dn[0], this.B = 0 | dn[1], this.C = 0 | dn[2], this.D = 0 | dn[3], this.E = 0 | dn[4], this.F = 0 | dn[5], this.G = 0 | dn[6], this.H = 0 | dn[7];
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
		for (let n = 0; n < 16; n++, t += 4) fn[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = fn[e - 15], n = fn[e - 2], r = nn(t, 7) ^ nn(t, 18) ^ t >>> 3, i = nn(n, 17) ^ nn(n, 19) ^ n >>> 10;
			fn[e] = i + fn[e - 7] + r + fn[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = l + (nn(o, 6) ^ nn(o, 11) ^ nn(o, 25)) + ((u = o) & s ^ ~u & c) + un[e] + fn[e] | 0, d = (nn(n, 2) ^ nn(n, 13) ^ nn(n, 22)) + ln(n, r, i) | 0;
			l = c, c = s, s = o, o = a + t | 0, a = i, i = r, r = n, n = t + d | 0;
		}
		var u;
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		fn.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, mn = on((() => new pn())), hn = BigInt(1), gn = BigInt(2), _n = (e) => e instanceof Uint8Array, vn = Array.from({ length: 256 }, ((e, t) => t.toString(16).padStart(2, "0")));
function yn(e) {
	if (!_n(e)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += vn[e[n]];
	return t;
}
function bn(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return BigInt(e === "" ? "0" : `0x${e}`);
}
function xn(e) {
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
function Sn(e) {
	return bn(yn(e));
}
function Cn(e) {
	if (!_n(e)) throw Error("Uint8Array expected");
	return bn(yn(Uint8Array.from(e).reverse()));
}
function wn(e, t) {
	return xn(e.toString(16).padStart(2 * t, "0"));
}
function Tn(e, t) {
	return wn(e, t).reverse();
}
function En(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = xn(t);
	} catch (n) {
		throw Error(`${e} must be valid hex string, got "${t}". Cause: ${n}`);
	}
	else {
		if (!_n(t)) throw Error(`${e} must be hex string or Uint8Array`);
		r = Uint8Array.from(t);
	}
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(`${e} expected ${n} bytes, got ${i}`);
	return r;
}
function Dn(...e) {
	let t = new Uint8Array(e.reduce(((e, t) => e + t.length), 0)), n = 0;
	return e.forEach(((e) => {
		if (!_n(e)) throw Error("Uint8Array expected");
		t.set(e, n), n += e.length;
	})), t;
}
var On = (e) => (gn << BigInt(e - 1)) - hn, kn = (e) => new Uint8Array(e), An = (e) => Uint8Array.from(e);
function jn(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = kn(e), i = kn(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = kn()) => {
		i = s(An([0]), e), r = s(), e.length !== 0 && (i = s(An([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return Dn(...n);
	};
	return (e, t) => {
		let n;
		for (o(), c(e); !(n = t(l()));) c();
		return o(), n;
	};
}
var Mn = {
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
function Nn(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = Mn[n];
		if (typeof i != "function") throw Error(`Invalid validator "${n}", expected function`);
		let a = e[t];
		if (!(r && a === void 0 || i(a, e))) throw Error(`Invalid param ${String(t)}=${a} (${typeof a}), expected ${n}`);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
var Pn = BigInt(0), Fn = BigInt(1), In = BigInt(2), Ln = BigInt(3), Rn = BigInt(4), zn = BigInt(5), Bn = BigInt(8);
function Vn(e, t) {
	let n = e % t;
	return n >= Pn ? n : t + n;
}
function Hn(e, t, n) {
	if (n <= Pn || t < Pn) throw Error("Expected power/modulo > 0");
	if (n === Fn) return Pn;
	let r = Fn;
	for (; t > Pn;) t & Fn && (r = r * e % n), e = e * e % n, t >>= Fn;
	return r;
}
function Un(e, t, n) {
	let r = e;
	for (; t-- > Pn;) r *= r, r %= n;
	return r;
}
function Wn(e, t) {
	if (e === Pn || t <= Pn) throw Error(`invert: expected positive integers, got n=${e} mod=${t}`);
	let n = Vn(e, t), r = t, i = Pn, a = Fn, o = Fn, s = Pn;
	for (; n !== Pn;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== Fn) throw Error("invert: does not exist");
	return Vn(i, t);
}
function Gn(e) {
	if (e % Rn === Ln) {
		let t = (e + Fn) / Rn;
		return function(e, n) {
			let r = e.pow(n, t);
			if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
			return r;
		};
	}
	if (e % Bn === zn) {
		let t = (e - zn) / Bn;
		return function(e, n) {
			let r = e.mul(n, In), i = e.pow(r, t), a = e.mul(n, i), o = e.mul(e.mul(a, In), i), s = e.mul(a, e.sub(o, e.ONE));
			if (!e.eql(e.sqr(s), n)) throw Error("Cannot find square root");
			return s;
		};
	}
	return function(e) {
		let t = (e - Fn) / In, n, r, i;
		for (n = e - Fn, r = 0; n % In === Pn; n /= In, r++);
		for (i = In; i < e && Hn(i, t, e) !== e - Fn; i++);
		if (r === 1) {
			let t = (e + Fn) / Rn;
			return function(e, n) {
				let r = e.pow(n, t);
				if (!e.eql(e.sqr(r), n)) throw Error("Cannot find square root");
				return r;
			};
		}
		let a = (n + Fn) / In;
		return function(e, o) {
			if (e.pow(o, t) === e.neg(e.ONE)) throw Error("Cannot find square root");
			let s = r, c = e.pow(e.mul(e.ONE, i), n), l = e.pow(o, a), u = e.pow(o, n);
			for (; !e.eql(u, e.ONE);) {
				if (e.eql(u, e.ZERO)) return e.ZERO;
				let t = 1;
				for (let n = e.sqr(u); t < s && !e.eql(n, e.ONE); t++) n = e.sqr(n);
				let n = e.pow(c, Fn << BigInt(s - t - 1));
				c = e.sqr(n), l = e.mul(l, n), u = e.mul(u, c), s = t;
			}
			return l;
		};
	}(e);
}
var Kn = [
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
function qn(e, t) {
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function Jn(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function Yn(e) {
	let t = Jn(e);
	return t + Math.ceil(t / 2);
}
var Xn = class extends an {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, Xt(e);
		let n = rn(t);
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
		return Zt(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		Zt(this), Yt(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
}, Zn = (e, t, n) => new Xn(e, t).update(n).digest();
Zn.create = (e, t) => new Xn(e, t);
var Qn = BigInt(0), $n = BigInt(1);
function er(e) {
	return Nn(e.Fp, Kn.reduce(((e, t) => (e[t] = "function", e)), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	})), Nn(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...qn(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
var { Ph: tr, aT: nr } = Gt, rr = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_parseInt(e) {
		let { Err: t } = rr;
		if (e.length < 2 || e[0] !== 2) throw new t("Invalid signature integer tag");
		let n = e[1], r = e.subarray(2, n + 2);
		if (!n || r.length !== n) throw new t("Invalid signature integer: wrong length");
		if (128 & r[0]) throw new t("Invalid signature integer: negative");
		if (r[0] === 0 && !(128 & r[1])) throw new t("Invalid signature integer: unnecessary leading zero");
		return {
			d: tr(r),
			l: e.subarray(n + 2)
		};
	},
	toSig(e) {
		let { Err: t } = rr, n = typeof e == "string" ? nr(e) : e;
		if (!(n instanceof Uint8Array)) throw Error("ui8a expected");
		let r = n.length;
		if (r < 2 || n[0] != 48) throw new t("Invalid signature tag");
		if (n[1] !== r - 2) throw new t("Invalid signature: incorrect length");
		let { d: i, l: a } = rr._parseInt(n.subarray(2)), { d: o, l: s } = rr._parseInt(a);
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
}, ir = BigInt(0), ar = BigInt(1), or = BigInt(3);
function sr(e) {
	let t = function(e) {
		let t = er(e);
		Nn(t, {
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
		return Dn(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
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
		return typeof e == "bigint" && ir < e && e < t.n;
	}
	function s(e) {
		if (!o(e)) throw Error("Expected valid bigint: 0 < bigint < curve.n");
	}
	function c(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t;
		if (n && typeof e != "bigint") {
			if (e instanceof Uint8Array && (e = yn(e)), typeof e != "string" || !n.includes(e.length)) throw Error("Invalid key");
			e = e.padStart(2 * r, "0");
		}
		let o;
		try {
			o = typeof e == "bigint" ? e : Sn(En("private key", e, r));
		} catch {
			throw Error(`private key must be ${r} bytes, hex or bigint, not ${typeof e}`);
		}
		return i && (o = Vn(o, a)), s(o), o;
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
			let t = d.fromAffine(i(En("pointHex", e)));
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
			let { a: e, b: r } = t, i = n.mul(r, or), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, f = n.mul(a, a), p = n.mul(o, o), m = n.mul(s, s), h = n.mul(a, o);
			return h = n.add(h, h), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, m), l = n.add(c, l), c = n.sub(p, l), l = n.add(p, l), l = n.mul(c, l), c = n.mul(h, c), u = n.mul(i, u), m = n.mul(e, m), h = n.sub(f, m), h = n.mul(e, h), h = n.add(h, u), u = n.add(f, f), f = n.add(u, f), f = n.add(f, m), f = n.mul(f, h), l = n.add(l, f), m = n.mul(o, s), m = n.add(m, m), f = n.mul(m, h), c = n.sub(c, f), u = n.mul(m, p), u = n.add(u, u), u = n.add(u, u), new d(c, l, u);
		}
		add(e) {
			u(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, f = n.ZERO, p = n.ZERO, m = t.a, h = n.mul(t.b, or), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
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
			if (e === ir) return r;
			if (s(e), e === ar) return this;
			let { endo: i } = t;
			if (!i) return p.unsafeLadder(this, e);
			let { k1neg: a, k1: o, k2neg: c, k2: l } = i.splitScalar(e), u = r, f = r, m = this;
			for (; o > ir || l > ir;) o & ar && (u = u.add(m)), l & ar && (f = f.add(m)), m = m.double(), o >>= ar, l >>= ar;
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
			let r = d.BASE, i = (e, t) => t !== ir && t !== ar && e.equals(r) ? e.multiply(t) : e.multiplyUnsafe(t), a = i(this, t).add(i(e, n));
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
			if (e === ar) return !0;
			if (n) return n(d, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === ar ? this : n ? n(d, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return this.assertValidity(), r(d, this, e);
		}
		toHex(e = !0) {
			return yn(this.toRawBytes(e));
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
				for (; n > Qn;) n & $n && (r = r.add(i)), i = i.double(), n >>= $n;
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
					a >>= f, r > s && (r -= d, a += $n);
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
function cr(e) {
	let t = function(e) {
		let t = er(e);
		return Nn(t, {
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
		return Vn(e, r);
	}
	function s(e) {
		return Wn(e, r);
	}
	let { ProjectivePoint: c, normPrivateKeyToScalar: l, weierstrassEquation: u, isWithinCurveOrder: d } = sr({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = Dn;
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
				let e = Sn(o);
				if (!(ir < (s = e) && s < n.ORDER)) throw Error("Point is not on curve");
				let t = u(e), i = n.sqrt(t);
				return !(1 & ~r) != ((i & ar) === ar) && (i = n.neg(i)), {
					x: e,
					y: i
				};
			}
			var s;
		}
	}), f = (e) => yn(wn(e, t.nByteLength));
	function p(e) {
		return e > r >> ar;
	}
	let m = (e, t, n) => Sn(e.slice(t, n));
	class h {
		constructor(e, t, n) {
			this.r = e, this.s = t, this.recovery = n, this.assertValidity();
		}
		static fromCompact(e) {
			let n = t.nByteLength;
			return e = En("compactSignature", e, 2 * n), new h(m(e, 0, n), m(e, n, 2 * n));
		}
		static fromDER(e) {
			let { r: t, s: n } = rr.toSig(En("DER", e));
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
			let { r, s: i, recovery: a } = this, l = y(En("msgHash", e));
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
			return xn(this.toDERHex());
		}
		toDERHex() {
			return rr.hexFromSig({
				r: this.r,
				s: this.s
			});
		}
		toCompactRawBytes() {
			return xn(this.toCompactHex());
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
			let e = Yn(t.n);
			return function(e, t, n = !1) {
				let r = e.length, i = Jn(t), a = Yn(t);
				if (r < 16 || r < a || r > 1024) throw Error(`expected ${a}-1024 bytes of input, got ${r}`);
				let o = Vn(n ? Sn(e) : Cn(e), t - Fn) + Fn;
				return n ? Tn(o, i) : wn(o, i);
			}(t.randomBytes(e), t.n);
		},
		precompute: (e = 8, t = c.BASE) => (t._setWindowSize(e), t.multiply(BigInt(3)), t)
	};
	function _(e) {
		let t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
		return t ? r === i || r === a : n ? r === 2 * i || r === 2 * a : e instanceof c;
	}
	let v = t.bits2int || function(e) {
		let n = Sn(e), r = 8 * e.length - t.nBitLength;
		return r > 0 ? n >> BigInt(r) : n;
	}, y = t.bits2int_modN || function(e) {
		return o(v(e));
	}, b = On(t.nBitLength);
	function x(e) {
		if (typeof e != "bigint") throw Error("bigint expected");
		if (!(ir <= e && e < b)) throw Error(`bigint expected < 2^${t.nBitLength}`);
		return wn(e, t.nByteLength);
	}
	function S(e, r, i = C) {
		if (["recovered", "canonical"].some(((e) => e in i))) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: u } = t, { lowS: f, prehash: m, extraEntropy: g } = i;
		f ??= !0, e = En("msgHash", e), m && (e = En("prehashed msgHash", a(e)));
		let _ = y(e), b = l(r), S = [x(b), x(_)];
		if (g != null) {
			let e = !0 === g ? u(n.BYTES) : g;
			S.push(En("extraEntropy", e));
		}
		let w = Dn(...S), T = _;
		return {
			seed: w,
			k2sig: function(e) {
				let t = v(e);
				if (!d(t)) return;
				let n = s(t), r = c.BASE.multiply(t).toAffine(), i = o(r.x);
				if (i === ir) return;
				let a = o(n * o(T + i * b));
				if (a === ir) return;
				let l = (r.x === i ? 0 : 2) | Number(r.y & ar), u = a;
				return f && p(a) && (u = function(e) {
					return p(e) ? o(-e) : e;
				}(a), l ^= 1), new h(i, u, l);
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
			return jn(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
		},
		verify: function(e, n, r, i = w) {
			let a = e;
			if (n = En("msgHash", n), r = En("publicKey", r), "strict" in i) throw Error("options.strict was renamed to lowS");
			let { lowS: l, prehash: u } = i, d, f;
			try {
				if (typeof a == "string" || a instanceof Uint8Array) try {
					d = h.fromDER(a);
				} catch (e) {
					if (!(e instanceof rr.Err)) throw e;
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
function lr(e) {
	return {
		hash: e,
		hmac: (t, ...n) => Zn(e, t, function(...e) {
			let t = new Uint8Array(e.reduce(((e, t) => e + t.length), 0)), n = 0;
			return e.forEach(((e) => {
				if (!en(e)) throw Error("Uint8Array expected");
				t.set(e, n), n += e.length;
			})), t;
		}(...n)),
		randomBytes: sn
	};
}
var ur = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), dr = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), fr = BigInt(1), pr = BigInt(2), mr = (e, t) => (e + t / pr) / t;
function hr(e) {
	let t = ur, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = Un(Un(Un(u, n, t) * u % t, n, t) * u % t, pr, t) * l % t, f = Un(d, i, t) * d % t, p = Un(f, a, t) * f % t, m = Un(p, s, t) * p % t, h = Un(Un(Un(Un(Un(Un(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, pr, t);
	if (!gr.eql(gr.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var gr = function(e, t, n = !1, r = {}) {
	if (e <= Pn) throw Error(`Expected Field ORDER > 0, got ${e}`);
	let { nBitLength: i, nByteLength: a } = qn(e, t);
	if (a > 2048) throw Error("Field lengths over 2048 bytes are not supported");
	let o = Gn(e), s = Object.freeze({
		ORDER: e,
		BITS: i,
		BYTES: a,
		MASK: On(i),
		ZERO: Pn,
		ONE: Fn,
		create: (t) => Vn(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("Invalid field element: expected bigint, got " + typeof t);
			return Pn <= t && t < e;
		},
		is0: (e) => e === Pn,
		isOdd: (e) => (e & Fn) === Fn,
		neg: (t) => Vn(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => Vn(t * t, e),
		add: (t, n) => Vn(t + n, e),
		sub: (t, n) => Vn(t - n, e),
		mul: (t, n) => Vn(t * n, e),
		pow: (e, t) => function(e, t, n) {
			if (n < Pn) throw Error("Expected power > 0");
			if (n === Pn) return e.ONE;
			if (n === Fn) return t;
			let r = e.ONE, i = t;
			for (; n > Pn;) n & Fn && (r = e.mul(r, i)), i = e.sqr(i), n >>= Fn;
			return r;
		}(s, e, t),
		div: (t, n) => Vn(t * Wn(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => Wn(t, e),
		sqrt: r.sqrt || ((e) => o(s, e)),
		invertBatch: (e) => function(e, t) {
			let n = Array(t.length), r = t.reduce(((t, r, i) => e.is0(r) ? t : (n[i] = t, e.mul(t, r))), e.ONE), i = e.inv(r);
			return t.reduceRight(((t, r, i) => e.is0(r) ? t : (n[i] = e.mul(t, n[i]), e.mul(t, r))), i), n;
		}(s, e),
		cmov: (e, t, n) => n ? t : e,
		toBytes: (e) => n ? Tn(e, a) : wn(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error(`Fp.fromBytes: expected ${a}, got ${e.length}`);
			return n ? Cn(e) : Sn(e);
		}
	});
	return Object.freeze(s);
}(ur, void 0, void 0, { sqrt: hr }), _r = function(e, t) {
	let n = (t) => cr({
		...e,
		...lr(t)
	});
	return Object.freeze({
		...n(t),
		create: n
	});
}({
	a: BigInt(0),
	b: BigInt(7),
	Fp: gr,
	n: dr,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: !0,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (e) => {
			let t = dr, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -fr * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = mr(a * e, t), c = mr(-r * e, t), l = Vn(e - s * n - c * i, t), u = Vn(-s * r - c * a, t), d = l > o, f = u > o;
			if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}
	}
}, mn), vr = BigInt(0), yr = (e) => typeof e == "bigint" && vr < e && e < ur, br = {};
function xr(e, ...t) {
	let n = br[e];
	if (n === void 0) {
		let t = mn(Uint8Array.from(e, ((e) => e.charCodeAt(0))));
		n = Dn(t, t), br[e] = n;
	}
	return mn(Dn(n, ...t));
}
var Sr = (e) => e.toRawBytes(!0).slice(1), Cr = (e) => wn(e, 32), wr = (e) => Vn(e, ur), Tr = (e) => Vn(e, dr), Er = _r.ProjectivePoint;
function Dr(e) {
	let t = _r.utils.normPrivateKeyToScalar(e), n = Er.fromPrivateKey(t);
	return {
		scalar: n.hasEvenY() ? t : Tr(-t),
		bytes: Sr(n)
	};
}
function Or(e) {
	if (!yr(e)) throw Error("bad x: need 0 < x < p");
	let t = hr(wr(wr(e * e) * e + BigInt(7)));
	t % pr !== vr && (t = wr(-t));
	let n = new Er(e, t, fr);
	return n.assertValidity(), n;
}
function kr(...e) {
	return Tr(Sn(xr("BIP0340/challenge", ...e)));
}
function Ar(e) {
	return Dr(e).bytes;
}
function jr(e, t, n = sn(32)) {
	let r = En("message", e), { bytes: i, scalar: a } = Dr(t), o = Tr(Sn(xr("BIP0340/nonce", Cr(a ^ Sn(xr("BIP0340/aux", En("auxRand", n, 32)))), i, r)));
	if (o === vr) throw Error("sign failed: k is zero");
	let { bytes: s, scalar: c } = Dr(o), l = kr(s, i, r), u = /* @__PURE__ */ new Uint8Array(64);
	if (u.set(s, 0), u.set(Cr(Tr(c + l * a)), 32), !Mr(u, r, i)) throw Error("sign: Invalid signature produced");
	return u;
}
function Mr(e, t, n) {
	let r = En("signature", e, 64), i = En("message", t), a = En("publicKey", n, 32);
	try {
		let e = Or(Sn(a)), t = Sn(r.subarray(0, 32));
		if (!yr(t)) return !1;
		let n = Sn(r.subarray(32, 64));
		if (!(typeof (l = n) == "bigint" && vr < l && l < dr)) return !1;
		let u = kr(Cr(t), Sr(e), i), d = (o = e, s = n, c = Tr(-u), Er.BASE.multiplyAndAddUnsafe(o, s, c));
		return !(!d || !d.hasEvenY() || d.toAffine().x !== t);
	} catch {
		return !1;
	}
	var o, s, c, l;
}
var Nr = {
	getPublicKey: Ar,
	sign: jr,
	verify: Mr,
	utils: {
		randomPrivateKey: _r.utils.randomPrivateKey,
		lift_x: Or,
		pointToBytes: Sr,
		numberToBytesBE: wn,
		bytesToNumberBE: Sn,
		taggedHash: xr,
		mod: Vn
	}
}, Pr = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0, Fr = (e) => e instanceof Uint8Array, Ir = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Lr = (e, t) => e << 32 - t | e >>> t;
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
var Rr = Array.from({ length: 256 }, ((e, t) => t.toString(16).padStart(2, "0")));
function zr(e) {
	if (!Fr(e)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += Rr[e[n]];
	return t;
}
function Br(e) {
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
function Vr(e) {
	if (typeof e == "string" && (e = function(e) {
		if (typeof e != "string") throw Error("utf8ToBytes expected string, got " + typeof e);
		return new Uint8Array(new TextEncoder().encode(e));
	}(e)), !Fr(e)) throw Error("expected Uint8Array, got " + typeof e);
	return e;
}
function Hr(...e) {
	let t = new Uint8Array(e.reduce(((e, t) => e + t.length), 0)), n = 0;
	return e.forEach(((e) => {
		if (!Fr(e)) throw Error("Uint8Array expected");
		t.set(e, n), n += e.length;
	})), t;
}
var Ur = class {
	clone() {
		return this._cloneInto();
	}
};
function Wr(e) {
	let t = (t) => e().update(Vr(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function Gr(e = 32) {
	if (Pr && typeof Pr.getRandomValues == "function") return Pr.getRandomValues(new Uint8Array(e));
	throw Error("crypto.getRandomValues must be defined");
}
function Kr(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
function qr(e, ...t) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
var Jr = {
	number: Kr,
	bool: function(e) {
		if (typeof e != "boolean") throw Error(`Expected boolean, not ${e}`);
	},
	bytes: qr,
	hash: function(e) {
		if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
		Kr(e.outputLen), Kr(e.blockLen);
	},
	exists: function(e, t = !0) {
		if (e.destroyed) throw Error("Hash instance has been destroyed");
		if (t && e.finished) throw Error("Hash#digest() has already been called");
	},
	output: function(e, t) {
		qr(e);
		let n = t.outputLen;
		if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
	}
}, Yr = class extends Ur {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Ir(this.buffer);
	}
	update(e) {
		Jr.exists(this);
		let { view: t, buffer: n, blockLen: r } = this, i = (e = Vr(e)).length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o !== r) n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			else {
				let t = Ir(e);
				for (; r <= i - a; a += r) this.process(t, a);
			}
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		Jr.exists(this), Jr.output(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		(function(e, t, n, r) {
			if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
			let i = BigInt(32), a = BigInt(4294967295), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
			e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
		})(n, r - 8, BigInt(8 * this.length), i), this.process(n, 0);
		let o = Ir(e), s = this.outputLen;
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
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, Xr = (e, t, n) => e & t ^ e & n ^ t & n, Zr = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]), Qr = new Uint32Array([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]), $r = /* @__PURE__ */ new Uint32Array(64), ei = class extends Yr {
	constructor() {
		super(64, 32, 8, !1), this.A = 0 | Qr[0], this.B = 0 | Qr[1], this.C = 0 | Qr[2], this.D = 0 | Qr[3], this.E = 0 | Qr[4], this.F = 0 | Qr[5], this.G = 0 | Qr[6], this.H = 0 | Qr[7];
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
		for (let n = 0; n < 16; n++, t += 4) $r[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = $r[e - 15], n = $r[e - 2], r = Lr(t, 7) ^ Lr(t, 18) ^ t >>> 3, i = Lr(n, 17) ^ Lr(n, 19) ^ n >>> 10;
			$r[e] = i + $r[e - 7] + r + $r[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = l + (Lr(o, 6) ^ Lr(o, 11) ^ Lr(o, 25)) + ((u = o) & s ^ ~u & c) + Zr[e] + $r[e] | 0, d = (Lr(n, 2) ^ Lr(n, 13) ^ Lr(n, 22)) + Xr(n, r, i) | 0;
			l = c, c = s, s = o, o = a + t | 0, a = i, i = r, r = n, n = t + d | 0;
		}
		var u;
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		$r.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, ti = class extends ei {
	constructor() {
		super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
	}
}, ni = Wr((() => new ei()));
Wr((() => new ti()));
function ri(e) {
	if (!Number.isSafeInteger(e)) throw Error(`Wrong integer: ${e}`);
}
function ii(...e) {
	let t = (e, t) => (n) => e(t(n));
	return {
		encode: Array.from(e).reverse().reduce(((e, n) => e ? t(e, n.encode) : n.encode), void 0),
		decode: e.reduce(((e, n) => e ? t(e, n.decode) : n.decode), void 0)
	};
}
function ai(e) {
	return {
		encode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("alphabet.encode input should be an array of numbers");
			return t.map(((t) => {
				if (ri(t), t < 0 || t >= e.length) throw Error(`Digit index outside alphabet: ${t} (alphabet: ${e.length})`);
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
function oi(e = "") {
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
function si(e, t = "=") {
	if (ri(e), typeof t != "string") throw Error("padding chr should be string");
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
function ci(e) {
	if (typeof e != "function") throw Error("normalize fn should be function");
	return {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
function li(e, t, n) {
	if (t < 2) throw Error(`convertRadix: wrong from=${t}, base cannot be less than 2`);
	if (n < 2) throw Error(`convertRadix: wrong to=${n}, base cannot be less than 2`);
	if (!Array.isArray(e)) throw Error("convertRadix: data should be array");
	if (!e.length) return [];
	let r = 0, i = [], a = Array.from(e);
	for (a.forEach(((e) => {
		if (ri(e), e < 0 || e >= t) throw Error(`Wrong integer: ${e}`);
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
var ui = (e, t) => t ? ui(t, e % t) : e, di = (e, t) => e + (t - ui(e, t));
function fi(e, t, n, r) {
	if (!Array.isArray(e)) throw Error("convertRadix2: data should be array");
	if (t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (di(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${di(t, n)}`);
	let i = 0, a = 0, o = 2 ** n - 1, s = [];
	for (let r of e) {
		if (ri(r), r >= 2 ** t) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) s.push((i >> a - n & o) >>> 0);
		i &= 2 ** a - 1;
	}
	if (i = i << n - a & o, !r && a >= t) throw Error("Excess padding");
	if (!r && i) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && s.push(i >>> 0), s;
}
function pi(e) {
	return ri(e), {
		encode: (t) => {
			if (!(t instanceof Uint8Array)) throw Error("radix.encode input should be Uint8Array");
			return li(Array.from(t), 256, e);
		},
		decode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("radix.decode input should be array of strings");
			return Uint8Array.from(li(t, e, 256));
		}
	};
}
function mi(e, t = !1) {
	if (ri(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (di(8, e) > 32 || di(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!(n instanceof Uint8Array)) throw Error("radix2.encode input should be Uint8Array");
			return fi(Array.from(n), 8, e, !t);
		},
		decode: (n) => {
			if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("radix2.decode input should be array of strings");
			return Uint8Array.from(fi(n, e, 8, t));
		}
	};
}
function hi(e) {
	if (typeof e != "function") throw Error("unsafeWrapper fn should be function");
	return function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
ii(mi(4), ai("0123456789ABCDEF"), oi("")), ii(mi(5), ai("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), si(5), oi(""));
var gi = (ii(mi(5), ai("0123456789ABCDEFGHIJKLMNOPQRSTUV"), si(5), oi("")), ii(mi(5), ai("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), oi(""), ci(((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")))), ii(mi(6), ai("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), si(6), oi("")));
ii(mi(6), ai("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), si(6), oi(""));
var _i = (e) => ii(pi(58), ai(e), oi(""));
_i("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"), _i("123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"), _i("rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz");
var vi = ii(ai("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), oi("")), yi = [
	996825010,
	642813549,
	513874426,
	1027748829,
	705979059
];
function bi(e) {
	let t = e >> 25, n = (33554431 & e) << 5;
	for (let e = 0; e < yi.length; e++) (t >> e & 1) == 1 && (n ^= yi[e]);
	return n;
}
function xi(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = bi(i) ^ n >> 5;
	}
	i = bi(i);
	for (let t = 0; t < r; t++) i = bi(i) ^ 31 & e.charCodeAt(t);
	for (let e of t) i = bi(i) ^ e;
	for (let e = 0; e < 6; e++) i = bi(i);
	return i ^= n, vi.encode(fi([i % 2 ** 30], 30, 5, !1));
}
function Si(e) {
	let t = e === "bech32" ? 1 : 734539939, n = mi(5), r = n.decode, i = n.encode, a = hi(r);
	function o(e, n = 90) {
		if (typeof e != "string") throw Error("bech32.decode input should be string, not " + typeof e);
		if (e.length < 8 || !1 !== n && e.length > n) throw TypeError(`Wrong string length: ${e.length} (${e}). Expected (8..${n})`);
		let r = e.toLowerCase();
		if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		let i = (e = r).lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let a = e.slice(0, i), o = e.slice(i + 1);
		if (o.length < 6) throw Error("Data must be at least 6 characters long");
		let s = vi.decode(o).slice(0, -6), c = xi(a, s, t);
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
			return `${e = e.toLowerCase()}1${vi.encode(n)}${xi(e, n, t)}`;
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
		decodeUnsafe: hi(o),
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var Ci = Si("bech32");
Si("bech32m"), ii(mi(4), ai("0123456789abcdef"), oi(""), ci(((e) => {
	if (typeof e != "string" || e.length % 2) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
	return e.toLowerCase();
})));
function wi(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`positive integer expected, not ${e}`);
}
function Ti(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function Ei(e) {
	return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
}
function Di(e, ...t) {
	if (!Ei(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Uint8Array expected of length ${t}, not of length=${e.length}`);
}
function Oi(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ki(e, t) {
	Di(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
var Ai = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength), G = (e) => new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)), ji = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength);
if (new Uint8Array(new Uint32Array([287454020]).buffer)[0] !== 68) throw Error("Non little-endian hardware is not supported");
function Mi(e) {
	if (typeof e == "string") e = function(e) {
		if (typeof e != "string") throw Error("string expected, got " + typeof e);
		return new Uint8Array(new TextEncoder().encode(e));
	}(e);
	else {
		if (!Ei(e)) throw Error("Uint8Array expected, got " + typeof e);
		e = e.slice();
	}
	return e;
}
function Ni(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var Pi = (e, t) => (Object.assign(t, e), t);
function Fi(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(4294967295), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
var Ii = 16, Li = /* @__PURE__ */ new Uint8Array(16), Ri = G(Li), zi = (e) => (e >>> 0 & 255) << 24 | (e >>> 8 & 255) << 16 | (e >>> 16 & 255) << 8 | e >>> 24 & 255, Bi = class {
	constructor(e, t) {
		this.blockLen = Ii, this.outputLen = Ii, this.s0 = 0, this.s1 = 0, this.s2 = 0, this.s3 = 0, this.finished = !1, Di(e = Mi(e), 16);
		let n = ji(e), r = n.getUint32(0, !1), i = n.getUint32(4, !1), a = n.getUint32(8, !1), o = n.getUint32(12, !1), s = [];
		for (let e = 0; e < 128; e++) s.push({
			s0: zi(r),
			s1: zi(i),
			s2: zi(a),
			s3: zi(o)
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
		e = Mi(e), Oi(this);
		let t = G(e), n = Math.floor(e.length / Ii), r = e.length % Ii;
		for (let e = 0; e < n; e++) this._updateBlock(t[4 * e + 0], t[4 * e + 1], t[4 * e + 2], t[4 * e + 3]);
		return r && (Li.set(e.subarray(n * Ii)), this._updateBlock(Ri[0], Ri[1], Ri[2], Ri[3]), Ri.fill(0)), this;
	}
	destroy() {
		let { t: e } = this;
		for (let t of e) t.s0 = 0, t.s1 = 0, t.s2 = 0, t.s3 = 0;
	}
	digestInto(e) {
		Oi(this), ki(e, this), this.finished = !0;
		let { s0: t, s1: n, s2: r, s3: i } = this, a = G(e);
		return a[0] = t, a[1] = n, a[2] = r, a[3] = i, e;
	}
	digest() {
		let e = new Uint8Array(Ii);
		return this.digestInto(e), this.destroy(), e;
	}
}, Vi = class extends Bi {
	constructor(e, t) {
		let n = function(e) {
			e.reverse();
			let t = 1 & e[15], n = 0;
			for (let t = 0; t < e.length; t++) {
				let r = e[t];
				e[t] = r >>> 1 | n, n = (1 & r) << 7;
			}
			return e[0] ^= 225 & -t, e;
		}((e = Mi(e)).slice());
		super(n, t), n.fill(0);
	}
	update(e) {
		e = Mi(e), Oi(this);
		let t = G(e), n = e.length % Ii, r = Math.floor(e.length / Ii);
		for (let e = 0; e < r; e++) this._updateBlock(zi(t[4 * e + 3]), zi(t[4 * e + 2]), zi(t[4 * e + 1]), zi(t[4 * e + 0]));
		return n && (Li.set(e.subarray(r * Ii)), this._updateBlock(zi(Ri[3]), zi(Ri[2]), zi(Ri[1]), zi(Ri[0])), Ri.fill(0)), this;
	}
	digestInto(e) {
		Oi(this), ki(e, this), this.finished = !0;
		let { s0: t, s1: n, s2: r, s3: i } = this, a = G(e);
		return a[0] = t, a[1] = n, a[2] = r, a[3] = i, e.reverse();
	}
};
function Hi(e) {
	let t = (t, n) => e(n, t.length).update(Mi(t)).digest(), n = e(/* @__PURE__ */ new Uint8Array(16), 0);
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t, n) => e(t, n), t;
}
var Ui = Hi(((e, t) => new Bi(e, t))), Wi = Hi(((e, t) => new Vi(e, t))), Gi = 16, Ki = new Uint8Array(Gi);
function qi(e) {
	return e << 1 ^ 283 & -(e >> 7);
}
function Ji(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(1 & t), e = qi(e);
	return n;
}
var Yi = (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= qi(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = 255 & (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99);
	}
	return t;
})(), Xi = Yi.map(((e, t) => Yi.indexOf(t))), Zi = (e) => e << 8 | e >>> 24;
function Qi(e, t) {
	if (e.length !== 256) throw Error("Wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map(((n, r) => t(e[r]))), r = n.map(Zi), i = r.map(Zi), a = i.map(Zi), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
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
var $i = Qi(Yi, ((e) => Ji(e, 3) << 24 | e << 16 | e << 8 | Ji(e, 2))), ea = Qi(Xi, ((e) => Ji(e, 11) << 24 | Ji(e, 13) << 16 | Ji(e, 9) << 8 | Ji(e, 14))), ta = (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = qi(n)) e[t] = n;
	return e;
})();
function na(e) {
	Di(e);
	let t = e.length;
	if (![
		16,
		24,
		32
	].includes(t)) throw Error(`aes: wrong key size: should be 16, 24 or 32, got: ${t}`);
	let { sbox2: n } = $i, r = G(e), i = r.length, a = (e) => aa(n, e, e, e, e), o = new Uint32Array(t + 28);
	o.set(r);
	for (let e = i; e < o.length; e++) {
		let t = o[e - 1];
		e % i == 0 ? t = a((s = t) << 24 | s >>> 8) ^ ta[e / i - 1] : i > 6 && e % i == 4 && (t = a(t)), o[e] = o[e - i] ^ t;
	}
	var s;
	return o;
}
function ra(e) {
	let t = na(e), n = t.slice(), r = t.length, { sbox2: i } = $i, { T0: a, T1: o, T2: s, T3: c } = ea;
	for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
	t.fill(0);
	for (let e = 4; e < r - 4; e++) {
		let t = n[e], r = aa(i, t, t, t, t);
		n[e] = a[255 & r] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
	}
	return n;
}
function ia(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function aa(e, t, n, r, i) {
	return e[255 & t | 65280 & n] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function oa(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = $i, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ ia(o, s, t, n, r, i), l = e[c++] ^ ia(o, s, n, r, i, t), u = e[c++] ^ ia(o, s, r, i, t, n), d = e[c++] ^ ia(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ aa(a, t, n, r, i),
		s1: e[c++] ^ aa(a, n, r, i, t),
		s2: e[c++] ^ aa(a, r, i, t, n),
		s3: e[c++] ^ aa(a, i, t, n, r)
	};
}
function sa(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = ea, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ ia(o, s, t, i, r, n), l = e[c++] ^ ia(o, s, n, t, i, r), u = e[c++] ^ ia(o, s, r, n, t, i), d = e[c++] ^ ia(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ aa(a, t, i, r, n),
		s1: e[c++] ^ aa(a, n, t, i, r),
		s2: e[c++] ^ aa(a, r, n, t, i),
		s3: e[c++] ^ aa(a, i, r, n, t)
	};
}
function ca(e, t) {
	if (!t) return new Uint8Array(e);
	if (Di(t), t.length < e) throw Error(`aes: wrong destination length, expected at least ${e}, got: ${t.length}`);
	return t;
}
function la(e, t, n, r) {
	Di(t, Gi), Di(n);
	let i = n.length;
	r = ca(i, r);
	let a = t, o = G(a), { s0: s, s1: c, s2: l, s3: u } = oa(e, o[0], o[1], o[2], o[3]), d = G(n), f = G(r);
	for (let t = 0; t + 4 <= d.length; t += 4) {
		f[t + 0] = d[t + 0] ^ s, f[t + 1] = d[t + 1] ^ c, f[t + 2] = d[t + 2] ^ l, f[t + 3] = d[t + 3] ^ u;
		let n = 1;
		for (let e = a.length - 1; e >= 0; e--) n = n + (255 & a[e]) | 0, a[e] = 255 & n, n >>>= 8;
		({s0: s, s1: c, s2: l, s3: u} = oa(e, o[0], o[1], o[2], o[3]));
	}
	let p = Gi * Math.floor(d.length / 4);
	if (p < i) {
		let e = Ai(new Uint32Array([
			s,
			c,
			l,
			u
		]));
		for (let t = p, a = 0; t < i; t++, a++) r[t] = n[t] ^ e[a];
	}
	return r;
}
function ua(e, t, n, r, i) {
	Di(n, Gi), Di(r), i = ca(r.length, i);
	let a = n, o = G(a), s = ji(a), c = G(r), l = G(i), u = t ? 0 : 12, d = r.length, f = s.getUint32(u, t), { s0: p, s1: m, s2: h, s3: g } = oa(e, o[0], o[1], o[2], o[3]);
	for (let n = 0; n + 4 <= c.length; n += 4) l[n + 0] = c[n + 0] ^ p, l[n + 1] = c[n + 1] ^ m, l[n + 2] = c[n + 2] ^ h, l[n + 3] = c[n + 3] ^ g, f = f + 1 >>> 0, s.setUint32(u, f, t), {s0: p, s1: m, s2: h, s3: g} = oa(e, o[0], o[1], o[2], o[3]);
	let _ = Gi * Math.floor(c.length / 4);
	if (_ < d) {
		let e = Ai(new Uint32Array([
			p,
			m,
			h,
			g
		]));
		for (let t = _, n = 0; t < d; t++, n++) i[t] = r[t] ^ e[n];
	}
	return i;
}
Pi({
	blockSize: 16,
	nonceLength: 16
}, (function(e, t) {
	function n(n, r) {
		let i = na(e), a = t.slice(), o = la(i, a, n, r);
		return i.fill(0), a.fill(0), o;
	}
	return Di(e), Di(t, Gi), {
		encrypt: (e, t) => n(e, t),
		decrypt: (e, t) => n(e, t)
	};
}));
function da(e) {
	if (Di(e), e.length % Gi != 0) throw Error("aes/(cbc-ecb).decrypt ciphertext should consist of blocks with size 16");
}
function fa(e, t, n) {
	let r = e.length, i = r % Gi;
	if (!t && i !== 0) throw Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
	let a = G(e);
	if (t) {
		let e = Gi - i;
		e ||= Gi, r += e;
	}
	let o = ca(r, n);
	return {
		b: a,
		o: G(o),
		out: o
	};
}
function pa(e, t) {
	if (!t) return e;
	let n = e.length;
	if (!n) throw Error("aes/pcks5: empty ciphertext not allowed");
	let r = e[n - 1];
	if (r <= 0 || r > 16) throw Error(`aes/pcks5: wrong padding byte: ${r}`);
	let i = e.subarray(0, -r);
	for (let t = 0; t < r; t++) if (e[n - t - 1] !== r) throw Error("aes/pcks5: wrong padding");
	return i;
}
function ma(e) {
	let t = /* @__PURE__ */ new Uint8Array(16), n = G(t);
	t.set(e);
	let r = Gi - e.length;
	for (let e = Gi - r; e < Gi; e++) t[e] = r;
	return n;
}
Pi({ blockSize: 16 }, (function(e, t = {}) {
	Di(e);
	let n = !t.disablePadding;
	return {
		encrypt: (t, r) => {
			Di(t);
			let { b: i, o: a, out: o } = fa(t, n, r), s = na(e), c = 0;
			for (; c + 4 <= i.length;) {
				let { s0: e, s1: t, s2: n, s3: r } = oa(s, i[c + 0], i[c + 1], i[c + 2], i[c + 3]);
				a[c++] = e, a[c++] = t, a[c++] = n, a[c++] = r;
			}
			if (n) {
				let e = ma(t.subarray(4 * c)), { s0: n, s1: r, s2: i, s3: o } = oa(s, e[0], e[1], e[2], e[3]);
				a[c++] = n, a[c++] = r, a[c++] = i, a[c++] = o;
			}
			return s.fill(0), o;
		},
		decrypt: (t, r) => {
			da(t);
			let i = ra(e), a = ca(t.length, r), o = G(t), s = G(a);
			for (let e = 0; e + 4 <= o.length;) {
				let { s0: t, s1: n, s2: r, s3: a } = sa(i, o[e + 0], o[e + 1], o[e + 2], o[e + 3]);
				s[e++] = t, s[e++] = n, s[e++] = r, s[e++] = a;
			}
			return i.fill(0), pa(a, n);
		}
	};
}));
var ha = Pi({
	blockSize: 16,
	nonceLength: 16
}, (function(e, t, n = {}) {
	Di(e), Di(t, 16);
	let r = !n.disablePadding;
	return {
		encrypt: (n, i) => {
			let a = na(e), { b: o, o: s, out: c } = fa(n, r, i), l = G(t), u = l[0], d = l[1], f = l[2], p = l[3], m = 0;
			for (; m + 4 <= o.length;) u ^= o[m + 0], d ^= o[m + 1], f ^= o[m + 2], p ^= o[m + 3], {s0: u, s1: d, s2: f, s3: p} = oa(a, u, d, f, p), s[m++] = u, s[m++] = d, s[m++] = f, s[m++] = p;
			if (r) {
				let e = ma(n.subarray(4 * m));
				u ^= e[0], d ^= e[1], f ^= e[2], p ^= e[3], {s0: u, s1: d, s2: f, s3: p} = oa(a, u, d, f, p), s[m++] = u, s[m++] = d, s[m++] = f, s[m++] = p;
			}
			return a.fill(0), c;
		},
		decrypt: (n, i) => {
			da(n);
			let a = ra(e), o = G(t), s = ca(n.length, i), c = G(n), l = G(s), u = o[0], d = o[1], f = o[2], p = o[3];
			for (let e = 0; e + 4 <= c.length;) {
				let t = u, n = d, r = f, i = p;
				u = c[e + 0], d = c[e + 1], f = c[e + 2], p = c[e + 3];
				let { s0: o, s1: s, s2: m, s3: h } = sa(a, u, d, f, p);
				l[e++] = o ^ t, l[e++] = s ^ n, l[e++] = m ^ r, l[e++] = h ^ i;
			}
			return a.fill(0), pa(s, r);
		}
	};
}));
Pi({
	blockSize: 16,
	nonceLength: 16
}, (function(e, t) {
	function n(n, r, i) {
		let a = na(e), o = n.length;
		i = ca(o, i);
		let s = G(n), c = G(i), l = r ? c : s, u = G(t), d = u[0], f = u[1], p = u[2], m = u[3];
		for (let e = 0; e + 4 <= s.length;) {
			let { s0: t, s1: n, s2: r, s3: i } = oa(a, d, f, p, m);
			c[e + 0] = s[e + 0] ^ t, c[e + 1] = s[e + 1] ^ n, c[e + 2] = s[e + 2] ^ r, c[e + 3] = s[e + 3] ^ i, d = l[e++], f = l[e++], p = l[e++], m = l[e++];
		}
		let h = Gi * Math.floor(s.length / 4);
		if (h < o) {
			({s0: d, s1: f, s2: p, s3: m} = oa(a, d, f, p, m));
			let e = Ai(new Uint32Array([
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
	return Di(e), Di(t, 16), {
		encrypt: (e, t) => n(e, !0, t),
		decrypt: (e, t) => n(e, !1, t)
	};
}));
function ga(e, t, n, r, i) {
	let a = e.create(n, r.length + (i?.length || 0));
	i && a.update(i), a.update(r);
	let o = /* @__PURE__ */ new Uint8Array(16), s = ji(o);
	return i && Fi(s, 0, BigInt(8 * i.length), t), Fi(s, 8, BigInt(8 * r.length), t), a.update(o), a.digest();
}
Pi({
	blockSize: 16,
	nonceLength: 12,
	tagLength: 16
}, (function(e, t, n) {
	if (Di(t), t.length === 0) throw Error("aes/gcm: empty nonce");
	function r(e, t, r) {
		let i = ga(Ui, !1, e, r, n);
		for (let e = 0; e < t.length; e++) i[e] ^= t[e];
		return i;
	}
	function i() {
		let n = na(e), r = Ki.slice(), i = Ki.slice();
		if (ua(n, !1, i, i, r), t.length === 12) i.set(t);
		else {
			let e = Ki.slice();
			Fi(ji(e), 8, BigInt(8 * t.length), !1), Ui.create(r).update(t).update(e).digestInto(i);
		}
		return {
			xk: n,
			authKey: r,
			counter: i,
			tagMask: ua(n, !1, i, Ki)
		};
	}
	return {
		encrypt: (e) => {
			Di(e);
			let { xk: t, authKey: n, counter: a, tagMask: o } = i(), s = new Uint8Array(e.length + 16);
			ua(t, !1, a, e, s);
			let c = r(n, o, s.subarray(0, s.length - 16));
			return s.set(c, e.length), t.fill(0), s;
		},
		decrypt: (e) => {
			if (Di(e), e.length < 16) throw Error("aes/gcm: ciphertext less than tagLen (16)");
			let { xk: t, authKey: n, counter: a, tagMask: o } = i(), s = e.subarray(0, -16), c = e.subarray(-16);
			if (!Ni(r(n, o, s), c)) throw Error("aes/gcm: invalid ghash tag");
			let l = ua(t, !1, a, s);
			return n.fill(0), o.fill(0), t.fill(0), l;
		}
	};
}));
var _a = (e, t, n) => (r) => {
	if (!Number.isSafeInteger(r) || t > r || r > n) throw Error(`${e}: invalid value=${r}, must be [${t}..${n}]`);
};
Pi({
	blockSize: 16,
	nonceLength: 12,
	tagLength: 16
}, (function(e, t, n) {
	let r = _a("AAD", 0, 2 ** 36), i = _a("plaintext", 0, 2 ** 36), a = _a("nonce", 12, 12), o = _a("ciphertext", 16, 2 ** 36 + 16);
	function s() {
		let n = e.length;
		if (n !== 16 && n !== 24 && n !== 32) throw Error(`key length must be 16, 24 or 32 bytes, got: ${n} bytes`);
		let r = na(e), i = new Uint8Array(n), a = /* @__PURE__ */ new Uint8Array(16), o = G(t), s = 0, c = o[0], l = o[1], u = o[2], d = 0;
		for (let e of [a, i].map(G)) {
			let t = G(e);
			for (let e = 0; e < t.length; e += 2) {
				let { s0: n, s1: i } = oa(r, s, c, l, u);
				t[e + 0] = n, t[e + 1] = i, s = ++d;
			}
		}
		return r.fill(0), {
			authKey: a,
			encKey: na(i)
		};
	}
	function c(e, r, i) {
		let a = ga(Wi, !0, r, i, n);
		for (let e = 0; e < 12; e++) a[e] ^= t[e];
		a[15] &= 127;
		let o = G(a), s = o[0], c = o[1], l = o[2], u = o[3];
		return {s0: s, s1: c, s2: l, s3: u} = oa(e, s, c, l, u), o[0] = s, o[1] = c, o[2] = l, o[3] = u, a;
	}
	function l(e, t, n) {
		let r = t.slice();
		return r[15] |= 128, ua(e, !0, r, n);
	}
	return Di(t), a(t.length), n && (Di(n), r(n.length)), {
		encrypt: (e) => {
			Di(e), i(e.length);
			let { encKey: t, authKey: n } = s(), r = c(t, n, e), a = new Uint8Array(e.length + 16);
			return a.set(r, e.length), a.set(l(t, r, e)), t.fill(0), n.fill(0), a;
		},
		decrypt: (e) => {
			Di(e), o(e.length);
			let t = e.subarray(-16), { encKey: n, authKey: r } = s(), i = l(n, t, e.subarray(0, -16)), a = c(n, r, i);
			if (n.fill(0), r.fill(0), !Ni(t, a)) throw Error("invalid polyval tag");
			return i;
		}
	};
}));
var va = (e, t) => 255 & e[t++] | (255 & e[t++]) << 8, ya = class {
	constructor(e) {
		this.blockLen = 16, this.outputLen = 16, this.buffer = /* @__PURE__ */ new Uint8Array(16), this.r = /* @__PURE__ */ new Uint16Array(10), this.h = /* @__PURE__ */ new Uint16Array(10), this.pad = /* @__PURE__ */ new Uint16Array(8), this.pos = 0, this.finished = !1, Di(e = Mi(e), 32);
		let t = va(e, 0), n = va(e, 2), r = va(e, 4), i = va(e, 6), a = va(e, 8), o = va(e, 10), s = va(e, 12), c = va(e, 14);
		this.r[0] = 8191 & t, this.r[1] = 8191 & (t >>> 13 | n << 3), this.r[2] = 7939 & (n >>> 10 | r << 6), this.r[3] = 8191 & (r >>> 7 | i << 9), this.r[4] = 255 & (i >>> 4 | a << 12), this.r[5] = a >>> 1 & 8190, this.r[6] = 8191 & (a >>> 14 | o << 2), this.r[7] = 8065 & (o >>> 11 | s << 5), this.r[8] = 8191 & (s >>> 8 | c << 8), this.r[9] = c >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = va(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = va(e, t + 0), _ = va(e, t + 2), v = va(e, t + 4), y = va(e, t + 6), b = va(e, t + 8), x = va(e, t + 10), S = va(e, t + 12), C = va(e, t + 14), w = i[0] + (8191 & g), T = i[1] + (8191 & (g >>> 13 | _ << 3)), E = i[2] + (8191 & (_ >>> 10 | v << 6)), D = i[3] + (8191 & (v >>> 7 | y << 9)), O = i[4] + (8191 & (y >>> 4 | b << 12)), k = i[5] + (b >>> 1 & 8191), A = i[6] + (8191 & (b >>> 14 | x << 2)), j = i[7] + (8191 & (x >>> 11 | S << 5)), M = i[8] + (8191 & (S >>> 8 | C << 8)), N = i[9] + (C >>> 5 | r), P = 0, F = P + w * o + 5 * h * T + 5 * m * E + 5 * p * D + 5 * f * O;
		P = F >>> 13, F &= 8191, F += 5 * d * k + 5 * u * A + 5 * l * j + 5 * c * M + 5 * s * N, P += F >>> 13, F &= 8191;
		let I = P + w * s + T * o + 5 * h * E + 5 * m * D + 5 * p * O;
		P = I >>> 13, I &= 8191, I += 5 * f * k + 5 * d * A + 5 * u * j + 5 * l * M + 5 * c * N, P += I >>> 13, I &= 8191;
		let L = P + w * c + T * s + E * o + 5 * h * D + 5 * m * O;
		P = L >>> 13, L &= 8191, L += 5 * p * k + 5 * f * A + 5 * d * j + 5 * u * M + 5 * l * N, P += L >>> 13, L &= 8191;
		let R = P + w * l + T * c + E * s + D * o + 5 * h * O;
		P = R >>> 13, R &= 8191, R += 5 * m * k + 5 * p * A + 5 * f * j + 5 * d * M + 5 * u * N, P += R >>> 13, R &= 8191;
		let ee = P + w * u + T * l + E * c + D * s + O * o;
		P = ee >>> 13, ee &= 8191, ee += 5 * h * k + 5 * m * A + 5 * p * j + 5 * f * M + 5 * d * N, P += ee >>> 13, ee &= 8191;
		let z = P + w * d + T * u + E * l + D * c + O * s;
		P = z >>> 13, z &= 8191, z += k * o + 5 * h * A + 5 * m * j + 5 * p * M + 5 * f * N, P += z >>> 13, z &= 8191;
		let te = P + w * f + T * d + E * u + D * l + O * c;
		P = te >>> 13, te &= 8191, te += k * s + A * o + 5 * h * j + 5 * m * M + 5 * p * N, P += te >>> 13, te &= 8191;
		let B = P + w * p + T * f + E * d + D * u + O * l;
		P = B >>> 13, B &= 8191, B += k * c + A * s + j * o + 5 * h * M + 5 * m * N, P += B >>> 13, B &= 8191;
		let ne = P + w * m + T * p + E * f + D * d + O * u;
		P = ne >>> 13, ne &= 8191, ne += k * l + A * c + j * s + M * o + 5 * h * N, P += ne >>> 13, ne &= 8191;
		let re = P + w * h + T * m + E * p + D * f + O * d;
		P = re >>> 13, re &= 8191, re += k * u + A * l + j * c + M * s + N * o, P += re >>> 13, re &= 8191, P = (P << 2) + P | 0, P = P + F | 0, F = 8191 & P, P >>>= 13, I += P, i[0] = F, i[1] = I, i[2] = L, i[3] = R, i[4] = ee, i[5] = z, i[6] = te, i[7] = B, i[8] = ne, i[9] = re;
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
		Oi(this);
		let { buffer: t, blockLen: n } = this, r = (e = Mi(e)).length;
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
		Oi(this), ki(e, this), this.finished = !0;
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
	let t = (t, n) => e(n).update(Mi(t)).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
})(((e) => new ya(e)));
var ba = (e) => Uint8Array.from(e.split("").map(((e) => e.charCodeAt(0)))), xa = ba("expand 16-byte k"), Sa = ba("expand 32-byte k"), Ca = G(xa), wa = G(Sa);
wa.slice();
function K(e, t) {
	return e << t | e >>> 32 - t;
}
function Ta(e) {
	return e.byteOffset % 4 == 0;
}
var Ea = 2 ** 32 - 1, Da = /* @__PURE__ */ new Uint32Array();
function Oa(e, t) {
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
	return wi(i), wi(o), Ti(a), Ti(n), (t, s, c, l, u = 0) => {
		Di(t), Di(s), Di(c);
		let d = c.length;
		if (l ||= new Uint8Array(d), Di(l), wi(u), u < 0 || u >= Ea) throw Error("arx: counter overflow");
		if (l.length < d) throw Error(`arx: output (${l.length}) is shorter than data (${d})`);
		let f = [], p, m, h = t.length;
		if (h === 32) p = t.slice(), f.push(p), m = wa;
		else {
			if (h !== 16 || !n) throw Error(`arx: invalid 32-byte key, got length=${h}`);
			p = /* @__PURE__ */ new Uint8Array(32), p.set(t), p.set(t, 16), m = Ca, f.push(p);
		}
		Ta(s) || (s = s.slice(), f.push(s));
		let g = G(p);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			r(m, g, G(s.subarray(0, 16)), g), s = s.subarray(16);
		}
		let _ = 16 - i;
		if (_ !== s.length) throw Error(`arx: nonce must be ${_} or 16 bytes`);
		if (_ !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, f.push(s);
		}
		let v = G(s);
		for (function(e, t, n, r, i, a, o, s) {
			let c = i.length, l = /* @__PURE__ */ new Uint8Array(64), u = G(l), d = Ta(i) && Ta(a), f = d ? G(i) : Da, p = d ? G(a) : Da;
			for (let m = 0; m < c; o++) {
				if (e(t, n, r, u, o, s), o >= Ea) throw Error("arx: counter overflow");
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
function ka(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, y = n[0], b = n[1], x = n[2], S = o, C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = v, F = y, I = b, L = x;
	for (let e = 0; e < a; e += 2) S = S + E | 0, P = K(P ^ S, 16), A = A + P | 0, E = K(E ^ A, 12), S = S + E | 0, P = K(P ^ S, 8), A = A + P | 0, E = K(E ^ A, 7), C = C + D | 0, F = K(F ^ C, 16), j = j + F | 0, D = K(D ^ j, 12), C = C + D | 0, F = K(F ^ C, 8), j = j + F | 0, D = K(D ^ j, 7), w = w + O | 0, I = K(I ^ w, 16), M = M + I | 0, O = K(O ^ M, 12), w = w + O | 0, I = K(I ^ w, 8), M = M + I | 0, O = K(O ^ M, 7), T = T + k | 0, L = K(L ^ T, 16), N = N + L | 0, k = K(k ^ N, 12), T = T + k | 0, L = K(L ^ T, 8), N = N + L | 0, k = K(k ^ N, 7), S = S + D | 0, L = K(L ^ S, 16), M = M + L | 0, D = K(D ^ M, 12), S = S + D | 0, L = K(L ^ S, 8), M = M + L | 0, D = K(D ^ M, 7), C = C + O | 0, P = K(P ^ C, 16), N = N + P | 0, O = K(O ^ N, 12), C = C + O | 0, P = K(P ^ C, 8), N = N + P | 0, O = K(O ^ N, 7), w = w + k | 0, F = K(F ^ w, 16), A = A + F | 0, k = K(k ^ A, 12), w = w + k | 0, F = K(F ^ w, 8), A = A + F | 0, k = K(k ^ A, 7), T = T + E | 0, I = K(I ^ T, 16), j = j + I | 0, E = K(E ^ j, 12), T = T + E | 0, I = K(I ^ T, 8), j = j + I | 0, E = K(E ^ j, 7);
	let R = 0;
	r[R++] = o + S | 0, r[R++] = s + C | 0, r[R++] = c + w | 0, r[R++] = l + T | 0, r[R++] = u + E | 0, r[R++] = d + D | 0, r[R++] = f + O | 0, r[R++] = p + k | 0, r[R++] = m + A | 0, r[R++] = h + j | 0, r[R++] = g + M | 0, r[R++] = _ + N | 0, r[R++] = v + P | 0, r[R++] = y + F | 0, r[R++] = b + I | 0, r[R++] = x + L | 0;
}
var Aa = Oa(ka, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
});
Oa(ka, {
	counterRight: !1,
	counterLength: 8,
	extendNonceFn: function(e, t, n, r) {
		let i = e[0], a = e[1], o = e[2], s = e[3], c = t[0], l = t[1], u = t[2], d = t[3], f = t[4], p = t[5], m = t[6], h = t[7], g = n[0], _ = n[1], v = n[2], y = n[3];
		for (let e = 0; e < 20; e += 2) i = i + c | 0, g = K(g ^ i, 16), f = f + g | 0, c = K(c ^ f, 12), i = i + c | 0, g = K(g ^ i, 8), f = f + g | 0, c = K(c ^ f, 7), a = a + l | 0, _ = K(_ ^ a, 16), p = p + _ | 0, l = K(l ^ p, 12), a = a + l | 0, _ = K(_ ^ a, 8), p = p + _ | 0, l = K(l ^ p, 7), o = o + u | 0, v = K(v ^ o, 16), m = m + v | 0, u = K(u ^ m, 12), o = o + u | 0, v = K(v ^ o, 8), m = m + v | 0, u = K(u ^ m, 7), s = s + d | 0, y = K(y ^ s, 16), h = h + y | 0, d = K(d ^ h, 12), s = s + d | 0, y = K(y ^ s, 8), h = h + y | 0, d = K(d ^ h, 7), i = i + l | 0, y = K(y ^ i, 16), m = m + y | 0, l = K(l ^ m, 12), i = i + l | 0, y = K(y ^ i, 8), m = m + y | 0, l = K(l ^ m, 7), a = a + u | 0, g = K(g ^ a, 16), h = h + g | 0, u = K(u ^ h, 12), a = a + u | 0, g = K(g ^ a, 8), h = h + g | 0, u = K(u ^ h, 7), o = o + d | 0, _ = K(_ ^ o, 16), f = f + _ | 0, d = K(d ^ f, 12), o = o + d | 0, _ = K(_ ^ o, 8), f = f + _ | 0, d = K(d ^ f, 7), s = s + c | 0, v = K(v ^ s, 16), p = p + v | 0, c = K(c ^ p, 12), s = s + c | 0, v = K(v ^ s, 8), p = p + v | 0, c = K(c ^ p, 7);
		let b = 0;
		r[b++] = i, r[b++] = a, r[b++] = o, r[b++] = s, r[b++] = g, r[b++] = _, r[b++] = v, r[b++] = y;
	},
	allowShortKeys: !1
});
var ja = class extends Ur {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, Jr.hash(e);
		let n = Vr(t);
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
		return Jr.exists(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		Jr.exists(this), Jr.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
}, Ma = (e, t, n) => new ja(e, t).update(n).digest();
function Na(e, t, n) {
	return Jr.hash(e), n === void 0 && (n = new Uint8Array(e.outputLen)), Ma(e, Vr(n), Vr(t));
}
Ma.create = (e, t) => new ja(e, t);
var Pa = new Uint8Array([0]), Fa = /* @__PURE__ */ new Uint8Array();
function Ia(e, t, n, r = 32) {
	if (Jr.hash(e), Jr.number(r), r > 255 * e.outputLen) throw Error("Length should be <= 255*HashLen");
	let i = Math.ceil(r / e.outputLen);
	n === void 0 && (n = Fa);
	let a = new Uint8Array(i * e.outputLen), o = Ma.create(e, t), s = o._cloneInto(), c = new Uint8Array(o.outputLen);
	for (let t = 0; t < i; t++) Pa[0] = t + 1, s.update(t === 0 ? Fa : c).update(n).update(Pa).digestInto(c), a.set(c, e.outputLen * t), o._cloneInto(s);
	return o.destroy(), s.destroy(), c.fill(0), Pa.fill(0), a.slice(0, r);
}
var La = Object.defineProperty, Ra = (e, t) => {
	for (var n in t) La(e, n, {
		get: t[n],
		enumerable: !0
	});
}, za = Symbol("verified"), Ba = (e) => e instanceof Object;
function Va(e) {
	if (!Ba(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !e.pubkey.match(/^[a-f0-9]{64}$/) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] == "object") return !1;
	}
	return !0;
}
function Ha(e) {
	return e.sort(((e, t) => e.created_at === t.created_at ? e.id.localeCompare(t.id) : t.created_at - e.created_at));
}
var Ua = {};
Ra(Ua, {
	Queue: () => Za,
	QueueNode: () => Xa,
	binarySearch: () => Ya,
	insertEventIntoAscendingList: () => Ja,
	insertEventIntoDescendingList: () => qa,
	normalizeURL: () => Ka,
	utf8Decoder: () => Wa,
	utf8Encoder: () => Ga
});
var Wa = new TextDecoder("utf-8"), Ga = new TextEncoder();
function Ka(e) {
	e.indexOf("://") === -1 && (e = "wss://" + e);
	let t = new URL(e);
	return t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
}
function qa(e, t) {
	let [n, r] = Ya(e, ((e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at));
	return r || e.splice(n, 0, t), e;
}
function Ja(e, t) {
	let [n, r] = Ya(e, ((e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at));
	return r || e.splice(n, 0, t), e;
}
function Ya(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
var Xa = class {
	value;
	next = null;
	prev = null;
	constructor(e) {
		this.value = e;
	}
}, Za = class {
	first;
	last;
	constructor() {
		this.first = null, this.last = null;
	}
	enqueue(e) {
		let t = new Xa(e);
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
function Qa(e) {
	if (!Va(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function $a(e) {
	return zr(ni(Ga.encode(Qa(e))));
}
var eo = new class {
	generateSecretKey() {
		return Nr.utils.randomPrivateKey();
	}
	getPublicKey(e) {
		return zr(Nr.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = zr(Nr.getPublicKey(t)), n.id = $a(n), n.sig = zr(Nr.sign($a(n), t)), n[za] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[za] == "boolean") return e[za];
		let t = $a(e);
		if (t !== e.id) return e[za] = !1, !1;
		try {
			let n = Nr.verify(e.sig, t, e.pubkey);
			return e[za] = n, n;
		} catch {
			return e[za] = !1, !1;
		}
	}
}(), to = eo.generateSecretKey, no = eo.getPublicKey, ro = eo.finalizeEvent, io = eo.verifyEvent, ao = {};
function oo(e) {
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
function so(e) {
	return [0, 3].includes(e) || 1e4 <= e && e < 2e4;
}
function co(e) {
	return 2e4 <= e && e < 3e4;
}
function lo(e) {
	return 3e4 <= e && e < 4e4;
}
function uo(e) {
	return oo(e) ? "regular" : so(e) ? "replaceable" : co(e) ? "ephemeral" : lo(e) ? "parameterized" : "unknown";
}
function fo(e, t) {
	let n = t instanceof Array ? t : [t];
	return Va(e) && n.includes(e.kind) || !1;
}
Ra(ao, {
	Application: () => ws,
	BadgeAward: () => xo,
	BadgeDefinition: () => _s,
	BlockedRelaysList: () => Qo,
	BookmarkList: () => Yo,
	Bookmarksets: () => ms,
	Calendar: () => js,
	CalendarEventRSVP: () => Ms,
	ChannelCreation: () => To,
	ChannelHideMessage: () => Oo,
	ChannelMessage: () => Do,
	ChannelMetadata: () => Eo,
	ChannelMuteUser: () => ko,
	ClassifiedListing: () => Ds,
	ClientAuth: () => os,
	CommunitiesList: () => Xo,
	CommunityDefinition: () => Fs,
	CommunityPostApproval: () => Ro,
	Contacts: () => go,
	CreateOrUpdateProduct: () => bs,
	CreateOrUpdateStall: () => ys,
	Curationsets: () => hs,
	Date: () => ks,
	DirectMessageRelaysList: () => ns,
	DraftClassifiedListing: () => Os,
	DraftLong: () => Ss,
	Emojisets: () => Cs,
	EncryptedDirectMessage: () => _o,
	EventDeletion: () => vo,
	FileMetadata: () => Mo,
	FileServerPreference: () => rs,
	Followsets: () => ds,
	GenericRepost: () => wo,
	Genericlists: () => fs,
	GiftWrap: () => jo,
	HTTPAuth: () => us,
	Handlerinformation: () => Ps,
	Handlerrecommendation: () => Ns,
	Highlights: () => Go,
	InterestsList: () => es,
	Interestsets: () => vs,
	JobFeedback: () => Vo,
	JobRequest: () => zo,
	JobResult: () => Bo,
	Label: () => Lo,
	LightningPubRPC: () => as,
	LiveChatMessage: () => No,
	LiveEvent: () => Ts,
	LongFormArticle: () => xs,
	Metadata: () => po,
	Mutelist: () => Ko,
	NWCWalletInfo: () => is,
	NWCWalletRequest: () => ss,
	NWCWalletResponse: () => cs,
	NostrConnect: () => ls,
	OpenTimestamps: () => Ao,
	Pinlist: () => qo,
	PrivateDirectMessage: () => Co,
	ProblemTracker: () => Po,
	ProfileBadges: () => gs,
	PublicChatsList: () => Zo,
	Reaction: () => bo,
	RecommendRelay: () => ho,
	RelayList: () => Jo,
	Relaysets: () => ps,
	Report: () => Fo,
	Reporting: () => Io,
	Repost: () => yo,
	Seal: () => So,
	SearchRelaysList: () => $o,
	ShortTextNote: () => mo,
	Time: () => As,
	UserEmojiList: () => ts,
	UserStatuses: () => Es,
	Zap: () => Wo,
	ZapGoal: () => Ho,
	ZapRequest: () => Uo,
	classifyKind: () => uo,
	isEphemeralKind: () => co,
	isKind: () => fo,
	isParameterizedReplaceableKind: () => lo,
	isRegularKind: () => oo,
	isReplaceableKind: () => so
});
var po = 0, mo = 1, ho = 2, go = 3, _o = 4, vo = 5, yo = 6, bo = 7, xo = 8, So = 13, Co = 14, wo = 16, To = 40, Eo = 41, Do = 42, Oo = 43, ko = 44, Ao = 1040, jo = 1059, Mo = 1063, No = 1311, Po = 1971, Fo = 1984, Io = 1984, Lo = 1985, Ro = 4550, zo = 5999, Bo = 6999, Vo = 7e3, Ho = 9041, Uo = 9734, Wo = 9735, Go = 9802, Ko = 1e4, qo = 10001, Jo = 10002, Yo = 10003, Xo = 10004, Zo = 10005, Qo = 10006, $o = 10007, es = 10015, ts = 10030, ns = 10050, rs = 10096, is = 13194, as = 21e3, os = 22242, ss = 23194, cs = 23195, ls = 24133, us = 27235, ds = 3e4, fs = 30001, ps = 30002, ms = 30003, hs = 30004, gs = 30008, _s = 30009, vs = 30015, ys = 30017, bs = 30018, xs = 30023, Ss = 30024, Cs = 30030, ws = 30078, Ts = 30311, Es = 30315, Ds = 30402, Os = 30403, ks = 31922, As = 31923, js = 31924, Ms = 31925, Ns = 31989, Ps = 31990, Fs = 34550;
function Is(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find((([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1))) return !1;
	}
	return !(e.since && t.created_at < e.since) && !(e.until && t.created_at > e.until);
}
function Ls(e, t) {
	for (let n = 0; n < e.length; n++) if (Is(e[n], t)) return !0;
	return !1;
}
function Rs(...e) {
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
function zs(e) {
	if (e.ids && !e.ids.length || e.kinds && !e.kinds.length || e.authors && !e.authors.length) return 0;
	for (let [t, n] of Object.entries(e)) if (t[0] === "#" && Array.isArray(n) && !n.length) return 0;
	return Math.min(Math.max(0, e.limit ?? 1 / 0), e.ids?.length ?? 1 / 0, e.authors?.length && e.kinds?.every(((e) => so(e))) ? e.authors.length * e.kinds.length : 1 / 0, e.authors?.length && e.kinds?.every(((e) => lo(e))) && e["#d"]?.length ? e.authors.length * e.kinds.length * e["#d"].length : 1 / 0);
}
var Bs = {};
function Vs(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function Hs(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function Us(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function Ws(e, t) {
	return t === Vs(e, "id");
}
function Gs(e, t) {
	return t === Vs(e, "pubkey");
}
function Ks(e, t) {
	return t === Hs(e, "kind");
}
Ra(Bs, {
	getHex64: () => Vs,
	getInt: () => Hs,
	getSubscriptionId: () => Us,
	matchEventId: () => Ws,
	matchEventKind: () => Ks,
	matchEventPubkey: () => Gs
});
var qs = {};
function Js(e, t) {
	return {
		kind: os,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
async function Ys() {
	return new Promise(((e) => {
		let t = new MessageChannel(), n = () => {
			t.port1.removeEventListener("message", n), e();
		};
		t.port1.addEventListener("message", n), t.port2.postMessage(0), t.port1.start();
	}));
}
Ra(qs, { makeAuthEvent: () => Js });
var Xs, Zs = (e) => (e[za] = !0, !0), Qs = class {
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
	incomingMessageQueue = new Za();
	queueRunning = !1;
	challenge;
	serial = 0;
	verifyEvent;
	_WebSocket;
	constructor(e, t) {
		this.url = Ka(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket;
	}
	static async connect(e, t) {
		let n = new Qs(e, t);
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
		for (this.queueRunning = !0; !1 !== this.handleNext();) await Ys();
		this.queueRunning = !1;
	}
	handleNext() {
		let e = this.incomingMessageQueue.dequeue();
		if (!e) return !1;
		let t = Us(e);
		if (t) {
			let n = this.openSubs.get(t);
			if (!n) return;
			let r = Vs(e, "id"), i = n.alreadyHaveEvent?.(r);
			if (n.receivedEvent?.(this, r), i) return;
		}
		try {
			let t = JSON.parse(e);
			switch (t[0]) {
				case "EVENT": {
					let e = this.openSubs.get(t[1]), n = t[2];
					this.verifyEvent(n) && Ls(e.filters, n) && e.onevent(n);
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
				case "AUTH":
					this.challenge = t[1], this._onauth?.(t[1]);
					return;
			}
		} catch {
			return;
		}
	}
	async send(e) {
		if (!this.connectionPromise) throw Error("sending on closed connection");
		this.connectionPromise.then((() => {
			this.ws?.send(e);
		}));
	}
	async auth(e) {
		if (!this.challenge) throw Error("can't perform auth, no challenge was received");
		let t = await e(Js(this.url, this.challenge)), n = new Promise(((e, n) => {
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
		let n = t.id || "sub:" + this.serial, r = new $s(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.ws?.close();
	}
	_onmessage(e) {
		this.incomingMessageQueue.enqueue(e.data), this.queueRunning || this.runQueue();
	}
}, $s = class {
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
	Xs = WebSocket;
} catch {}
var ec, tc = class extends Qs {
	constructor(e) {
		super(e, {
			verifyEvent: io,
			websocketImplementation: Xs
		});
	}
	static async connect(e) {
		let t = new tc(e);
		return await t.connect(), t;
	}
}, nc = class {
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
		e = Ka(e);
		let n = this.relays.get(e);
		return n || (n = new Qs(e, {
			verifyEvent: this.trustedRelayURLs.has(e) ? Zs : this.verifyEvent,
			websocketImplementation: this._WebSocket
		}), t?.connectionTimeout && (n.connectionTimeout = t.connectionTimeout), this.relays.set(e, n)), await n.connect(), n;
	}
	close(e) {
		e.map(Ka).forEach(((e) => {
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
			s = Ka(s);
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
		return e.map(Ka).map((async (e, n, r) => {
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
	ec = WebSocket;
} catch {}
var rc = class extends nc {
	constructor() {
		super({
			verifyEvent: io,
			websocketImplementation: ec
		});
	}
}, ic = {};
Ra(ic, {
	BECH32_REGEX: () => sc,
	Bech32MaxSize: () => oc,
	NostrTypeGuard: () => ac,
	decode: () => cc,
	encodeBytes: () => mc,
	naddrEncode: () => _c,
	neventEncode: () => gc,
	noteEncode: () => fc,
	nprofileEncode: () => hc,
	npubEncode: () => dc,
	nsecEncode: () => uc
});
var ac = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, oc = 5e3, sc = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function cc(e) {
	let { prefix: t, words: n } = Ci.decode(e, oc), r = new Uint8Array(Ci.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = lc(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: zr(e[0][0]),
					relays: e[1] ? e[1].map(((e) => Wa.decode(e))) : []
				}
			};
		}
		case "nevent": {
			let e = lc(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: zr(e[0][0]),
					relays: e[1] ? e[1].map(((e) => Wa.decode(e))) : [],
					author: e[2]?.[0] ? zr(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(zr(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = lc(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: Wa.decode(e[0][0]),
					pubkey: zr(e[2][0]),
					kind: parseInt(zr(e[3][0]), 16),
					relays: e[1] ? e[1].map(((e) => Wa.decode(e))) : []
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
			data: zr(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function lc(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function uc(e) {
	return mc("nsec", e);
}
function dc(e) {
	return mc("npub", Br(e));
}
function fc(e) {
	return mc("note", Br(e));
}
function pc(e, t) {
	let n = Ci.toWords(t);
	return Ci.encode(e, n, oc);
}
function mc(e, t) {
	return pc(e, t);
}
function hc(e) {
	return pc("nprofile", vc({
		0: [Br(e.pubkey)],
		1: (e.relays || []).map(((e) => Ga.encode(e)))
	}));
}
function gc(e) {
	let t;
	return e.kind !== void 0 && (t = function(e) {
		let t = /* @__PURE__ */ new Uint8Array(4);
		return t[0] = e >> 24 & 255, t[1] = e >> 16 & 255, t[2] = e >> 8 & 255, t[3] = 255 & e, t;
	}(e.kind)), pc("nevent", vc({
		0: [Br(e.id)],
		1: (e.relays || []).map(((e) => Ga.encode(e))),
		2: e.author ? [Br(e.author)] : [],
		3: t ? [new Uint8Array(t)] : []
	}));
}
function _c(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), pc("naddr", vc({
		0: [Ga.encode(e.identifier)],
		1: (e.relays || []).map(((e) => Ga.encode(e))),
		2: [Br(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function vc(e) {
	let t = [];
	return Object.entries(e).reverse().forEach((([e, n]) => {
		n.forEach(((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		}));
	})), Hr(...t);
}
var yc = /\bnostr:((note|npub|naddr|nevent|nprofile)1\w+)\b|#\[(\d+)\]/g;
function bc(e) {
	let t = [];
	for (let n of e.content.matchAll(yc)) if (n[2]) try {
		let { type: e, data: r } = cc(n[1]);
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
var xc = {};
async function Sc(e, t, n) {
	let r = e instanceof Uint8Array ? zr(e) : e, i = wc(_r.getSharedSecret(r, "02" + t)), a = Uint8Array.from(Gr(16)), o = Ga.encode(n), s = ha(i, a).encrypt(o);
	return `${gi.encode(new Uint8Array(s))}?iv=${gi.encode(new Uint8Array(a.buffer))}`;
}
async function Cc(e, t, n) {
	let r = e instanceof Uint8Array ? zr(e) : e, [i, a] = n.split("?iv="), o = wc(_r.getSharedSecret(r, "02" + t)), s = gi.decode(a), c = gi.decode(i), l = ha(o, s).decrypt(c);
	return Wa.decode(l);
}
function wc(e) {
	return e.slice(1, 33);
}
Ra(xc, {
	decrypt: () => Cc,
	encrypt: () => Sc
});
var Tc = {};
Ra(Tc, {
	NIP05_REGEX: () => Dc,
	isNip05: () => Oc,
	isValid: () => Mc,
	queryProfile: () => jc,
	searchDomain: () => Ac,
	useFetchImplementation: () => kc
});
var Ec, Dc = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, Oc = (e) => Dc.test(e || "");
try {
	Ec = fetch;
} catch {}
function kc(e) {
	Ec = e;
}
async function Ac(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${t}`, r = await Ec(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function jc(e) {
	let t = e.match(Dc);
	if (!t) return null;
	let [, n = "_", r] = t;
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${n}`, t = await Ec(e, { redirect: "manual" });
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
async function Mc(e, t) {
	let n = await jc(t);
	return !!n && n.pubkey === e;
}
var Nc = {};
function Pc(e) {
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
Ra(Nc, { parse: () => Pc });
var Fc = {};
Ra(Fc, {
	fetchRelayInformation: () => Lc,
	useFetchImplementation: () => Ic
});
function Ic(e) {}
async function Lc(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
var Rc = {};
function zc(e) {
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
function Bc(e, t) {
	let n = 0, r = e, i = [
		"nonce",
		n.toString(),
		t.toString()
	];
	for (r.tags.push(i);;) {
		let e = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
		if (e !== r.created_at && (n = 0, r.created_at = e), i[1] = (++n).toString(), r.id = Vc(r), zc(r.id) >= t) break;
	}
	return r;
}
function Vc(e) {
	return zr(ni(Ga.encode(JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]))));
}
Ra(Rc, {
	fastEventHash: () => Vc,
	getPow: () => zc,
	minePow: () => Bc
});
var Hc = {};
function Uc(e, t, n, r) {
	return ro({
		kind: yo,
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
function Wc(e) {
	if (e.kind !== yo) return;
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
function Gc(e, { skipVerification: t } = {}) {
	let n = Wc(e);
	if (n === void 0 || e.content === "") return;
	let r;
	try {
		r = JSON.parse(e.content);
	} catch {
		return;
	}
	return r.id === n.id && (t || io(r)) ? r : void 0;
}
Ra(Hc, {
	finishRepostEvent: () => Uc,
	getRepostedEvent: () => Gc,
	getRepostedEventPointer: () => Wc
});
var Kc = {};
Ra(Kc, {
	NOSTR_URI_REGEX: () => qc,
	parse: () => Yc,
	test: () => Jc
});
var qc = RegExp(`nostr:(${sc.source})`);
function Jc(e) {
	return typeof e == "string" && RegExp(`^${qc.source}$`).test(e);
}
function Yc(e) {
	let t = e.match(RegExp(`^${qc.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: cc(t[1])
	};
}
var Xc = {};
function Zc(e, t, n) {
	let r = t.tags.filter(((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p")));
	return ro({
		...e,
		kind: bo,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function Qc(e) {
	if (e.kind !== bo) return;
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
Ra(Xc, {
	finishReactionEvent: () => Zc,
	getReactedEventPointer: () => Qc
});
var $c = {};
Ra($c, {
	matchAll: () => tl,
	regex: () => el,
	replaceAll: () => nl
});
var el = () => RegExp(`\\b${qc.source}\\b`, "g");
function* tl(e) {
	let t = e.matchAll(el());
	for (let e of t) try {
		let [t, n] = e;
		yield {
			uri: t,
			value: n,
			decoded: cc(n),
			start: e.index,
			end: e.index + t.length
		};
	} catch {}
}
function nl(e, t) {
	return e.replaceAll(el(), ((e, n) => t({
		uri: e,
		value: n,
		decoded: cc(n)
	})));
}
var rl = {};
Ra(rl, {
	channelCreateEvent: () => il,
	channelHideMessageEvent: () => sl,
	channelMessageEvent: () => ol,
	channelMetadataEvent: () => al,
	channelMuteUserEvent: () => cl
});
var il = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return ro({
		kind: To,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, al = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return ro({
		kind: Eo,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, ol = (e, t) => {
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
	]), ro({
		kind: Do,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, sl = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return ro({
		kind: Oo,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, cl = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else {
		if (typeof e.content != "string") return;
		n = e.content;
	}
	return ro({
		kind: ko,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, ll = {};
Ra(ll, {
	EMOJI_SHORTCODE_REGEX: () => ul,
	matchAll: () => fl,
	regex: () => dl,
	replaceAll: () => pl
});
var ul = /:(\w+):/, dl = () => RegExp(`\\B${ul.source}\\B`, "g");
function* fl(e) {
	let t = e.matchAll(dl());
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
function pl(e, t) {
	return e.replaceAll(dl(), ((e, n) => t({
		shortcode: e,
		name: n
	})));
}
var ml, hl = {};
Ra(hl, {
	useFetchImplementation: () => gl,
	validateGithub: () => _l
});
try {
	ml = fetch;
} catch {}
function gl(e) {
	ml = e;
}
async function _l(e, t, n) {
	try {
		return await (await ml(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
var vl = {};
Ra(vl, {
	decrypt: () => Dl,
	encrypt: () => El,
	getConversationKey: () => xl,
	v2: () => Ol
});
var yl = 1, bl = 65535;
function xl(e, t) {
	return Na(ni, _r.getSharedSecret(e, "02" + t).subarray(1, 33), "nip44-v2");
}
function Sl(e, t) {
	let n = Ia(ni, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function Cl(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 1 << Math.floor(Math.log2(e - 1)) + 1, n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function wl(e) {
	let t = Ga.encode(e), n = t.length;
	return Hr(function(e) {
		if (!Number.isSafeInteger(e) || e < yl || e > bl) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
		let t = /* @__PURE__ */ new Uint8Array(2);
		return new DataView(t.buffer).setUint16(0, e, !1), t;
	}(n), t, new Uint8Array(Cl(n) - n));
}
function Tl(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	return Ma(ni, e, Hr(n, t));
}
function El(e, t, n = Gr(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = Sl(t, n), o = Aa(r, i, wl(e)), s = Tl(a, o, n);
	return gi.encode(Hr(new Uint8Array([2]), n, o, s));
}
function Dl(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length;
		if (t < 132 || t > 87472) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		let n;
		try {
			n = gi.decode(e);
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
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = Sl(t, n);
	if (!Ni(Tl(s, r, n), i)) throw Error("invalid MAC");
	return function(e) {
		let t = new DataView(e.buffer).getUint16(0), n = e.subarray(2, 2 + t);
		if (t < yl || t > bl || n.length !== t || e.length !== 2 + Cl(t)) throw Error("invalid padding");
		return Wa.decode(n);
	}(Aa(a, o, r));
}
var Ol = {
	utils: {
		getConversationKey: xl,
		calcPaddedLen: Cl
	},
	encrypt: El,
	decrypt: Dl
}, kl = {};
function Al(e) {
	let { pathname: t, searchParams: n } = new URL(e), r = t, i = n.get("relay"), a = n.get("secret");
	if (!r || !i || !a) throw Error("invalid connection string");
	return {
		pubkey: r,
		relay: i,
		secret: a
	};
}
async function jl(e, t, n) {
	let r = await Sc(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return ro({
		kind: ss,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
Ra(kl, {
	makeNwcRequestEvent: () => jl,
	parseConnectionString: () => Al
});
var Ml, Nl = {};
Ra(Nl, {
	getZapEndpoint: () => Fl,
	makeZapReceipt: () => Rl,
	makeZapRequest: () => Il,
	useFetchImplementation: () => Pl,
	validateZapRequest: () => Ll
});
try {
	Ml = fetch;
} catch {}
function Pl(e) {
	Ml = e;
}
async function Fl(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (n) {
			let { words: e } = Ci.decode(n, 1e3), r = Ci.fromWords(e);
			t = Wa.decode(r);
		} else {
			if (!r) return null;
			{
				let [e, n] = r.split("@");
				t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
			}
		}
		let i = await (await Ml(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function Il({ profile: e, event: t, amount: n, relays: r, comment: i = "" }) {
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
function Ll(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!Va(t)) return "Zap request is not a valid Nostr event.";
	if (!io(t)) return "Invalid signature on zap request.";
	let n = t.tags.find((([e, t]) => e === "p" && t));
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!n[1].match(/^[a-f0-9]{64}$/)) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find((([e, t]) => e === "e" && t));
	return r && !r[1].match(/^[a-f0-9]{64}$/) ? "Zap request 'e' tag is not valid hex." : t.tags.find((([e, t]) => e === "relays" && t)) ? null : "Zap request doesn't have a 'relays' tag.";
}
function Rl({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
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
var zl = {};
Ra(zl, {
	createRumor: () => Gl,
	createSeal: () => Kl,
	createWrap: () => ql,
	unwrapEvent: () => Xl,
	unwrapManyEvents: () => Zl,
	wrapEvent: () => Jl,
	wrapManyEvents: () => Yl
});
var Bl = () => Math.round(Date.now() / 1e3), Vl = () => Math.round(Bl() - 172800 * Math.random()), Hl = (e, t) => xl(e, t), Ul = (e, t, n) => El(JSON.stringify(e), Hl(t, n)), Wl = (e, t) => JSON.parse(Dl(e.content, Hl(t, e.pubkey)));
function Gl(e, t) {
	let n = {
		created_at: Bl(),
		content: "",
		tags: [],
		...e,
		pubkey: no(t)
	};
	return n.id = $a(n), n;
}
function Kl(e, t, n) {
	return ro({
		kind: So,
		content: Ul(e, t, n),
		created_at: Vl(),
		tags: []
	}, t);
}
function ql(e, t) {
	let n = to();
	return ro({
		kind: jo,
		content: Ul(e, n, t),
		created_at: Vl(),
		tags: [["p", t]]
	}, n);
}
function Jl(e, t, n) {
	return ql(Kl(Gl(e, t), t, n), n);
}
function Yl(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = [Jl(e, t, no(t))];
	return n.forEach(((n) => {
		r.push(Jl(e, t, n));
	})), r;
}
function Xl(e, t) {
	return Wl(Wl(e, t), t);
}
function Zl(e, t) {
	let n = [];
	return e.forEach(((e) => {
		n.push(Xl(e, t));
	})), n.sort(((e, t) => e.created_at - t.created_at)), n;
}
var Ql = {};
Ra(Ql, {
	getToken: () => eu,
	hashPayload: () => su,
	unpackEventFromToken: () => nu,
	validateEvent: () => lu,
	validateEventKind: () => iu,
	validateEventMethodTag: () => ou,
	validateEventPayloadTag: () => cu,
	validateEventTimestamp: () => ru,
	validateEventUrlTag: () => au,
	validateToken: () => tu
});
var $l = "Nostr ";
async function eu(e, t, n, r = !1, i) {
	let a = {
		kind: us,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", su(i)]);
	let o = await n(a);
	return (r ? $l : "") + gi.encode(Ga.encode(JSON.stringify(o)));
}
async function tu(e, t, n) {
	return await lu(await nu(e).catch(((e) => {
		throw e;
	})), t, n).catch(((e) => {
		throw e;
	}));
}
async function nu(e) {
	if (!e) throw Error("Missing token");
	e = e.replace($l, "");
	let t = Wa.decode(gi.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function ru(e) {
	return !!e.created_at && Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at < 60;
}
function iu(e) {
	return e.kind === us;
}
function au(e, t) {
	let n = e.tags.find(((e) => e[0] === "u"));
	return !!n && n.length > 0 && n[1] === t;
}
function ou(e, t) {
	let n = e.tags.find(((e) => e[0] === "method"));
	return !!n && n.length > 0 && n[1].toLowerCase() === t.toLowerCase();
}
function su(e) {
	return zr(ni(Ga.encode(JSON.stringify(e))));
}
function cu(e, t) {
	let n = e.tags.find(((e) => e[0] === "payload"));
	if (!n) return !1;
	let r = su(t);
	return n.length > 0 && n[1] === r;
}
async function lu(e, t, n, r) {
	if (!io(e)) throw Error("Invalid nostr event, signature invalid");
	if (!iu(e)) throw Error("Invalid nostr event, kind invalid");
	if (!ru(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!au(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!ou(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !cu(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
var q = {
	LIBRARIES: {
		decodeBolt11: qt.decode,
		NostrTools: Kt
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
}, uu = class e {
	constructor(e, t, n = null) {
		this.identifier = e, this.relayUrls = t, this.isColorModeEnabled = n === null ? q.ZAP_CONFIG.DEFAULT_COLOR_MODE : String(n).toLowerCase() === "true";
	}
	static determineColorMode(e) {
		if (!e || !e.hasAttribute("data-zap-color-mode")) return q.ZAP_CONFIG.DEFAULT_COLOR_MODE;
		let t = e.getAttribute("data-zap-color-mode");
		return t.toLowerCase() !== "true" && t.toLowerCase() !== "false" || t.toLowerCase() === "true";
	}
	static fromButton(t) {
		if (!t) throw Error(q.ZAP_CONFIG.ERRORS.BUTTON_NOT_FOUND);
		let n = e.determineColorMode(t);
		return new e(t.getAttribute("data-nzv-id"), t.getAttribute("data-relay-urls").split(","), n);
	}
}, du = class {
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
}, fu = class extends du {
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
}, pu = class extends du {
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
}, mu = class extends du {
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
}, hu = class extends du {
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
}, gu = class extends du {
	hasDecoded(e) {
		return this.has(e);
	}
	setDecoded(e, t) {
		this.set(e, t);
	}
	getDecoded(e) {
		return this.get(e);
	}
}, _u = class extends du {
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
}, vu = class extends du {
	setZapInfo(e, t) {
		this.set(e, t);
	}
	getZapInfo(e) {
		return this.get(e);
	}
	clearZapInfo(e) {
		this.delete(e);
	}
}, yu = class extends fu {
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
}, bu = class extends fu {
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
}, J = new class e {
	static #e = null;
	#t = null;
	#n = {};
	constructor() {
		if (e.#e) return e.#e;
		this.profileCache = new fu(), this.zapEventCache = new pu(), this.referenceCache = new mu(), this.statsCache = new hu(), this.decodedCache = new gu(), this.loadStateCache = new _u(), this.zapInfoCache = new vu(), this.imageCache = new yu(), this.nip05Cache = new bu(), this.nip05PendingCache = new du(), this.#n = [
			"zapInfo",
			"uiComponent",
			"decoded",
			"nip05",
			"nip05PendingFetches",
			"zapLoadStates",
			"imageCache",
			"isEventIdentifier"
		].reduce(((e, t) => (e[t] = new du(), e)), {}), this.viewStats = /* @__PURE__ */ new Map(), this.viewStates = /* @__PURE__ */ new Map(), e.#e = this;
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
			hasEnoughCachedEvents: n.length >= q.REQ_CONFIG.INITIAL_LOAD_COUNT,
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
}(), xu = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAyMDYuMzMgMjA2LjMzIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogICA8ZGVmcz4KICAgICAgPHN0eWxlPgogICAgICAgICAuY2xzLTEgewogICAgICAgICAgICBmaWxsOiBub25lOwogICAgICAgICB9CgogICAgICAgICAuY2xzLTIgewogICAgICAgICAgICBmaWxsOiAjZmZmOwogICAgICAgICB9CgogICAgICAgICAuY2xzLTMgewogICAgICAgICAgICBmaWxsOiAjNjY2OwogICAgICAgICB9CiAgICAgIDwvc3R5bGU+CiAgIDwvZGVmcz4KICAgPHBhdGggY2xhc3M9ImNscy0yIgogICAgICBkPSJtMjA2LjMzIDEzNC4zOWMwIDIwLjcxIDAgMzEuMDctMy41MyA0Mi4yMi00LjQzIDEyLjE3LTE0LjAyIDIxLjc2LTI2LjE5IDI2LjE5LTExLjE1IDMuNTMtMjEuNSAzLjUzLTQyLjIyIDMuNTNoLTYyLjQ2Yy0yMC43MSAwLTMxLjA2IDAtNDIuMjEtMy41My0xMi4xNy00LjQzLTIxLjc2LTE0LjAyLTI2LjE5LTI2LjE5LTMuNTMtMTEuMTUtMy41My0yMS41LTMuNTMtNDIuMjJ2LTYyLjQ2YzAtMjAuNzEgMC0zMS4wNyAzLjUzLTQyLjIyIDQuNDMtMTIuMTcgMTQuMDItMjEuNzYgMjYuMTktMjYuMTkgMTEuMTUtMy41MiAyMS41LTMuNTIgNDIuMjEtMy41Mmg2Mi40NmMyMC43MSAwIDMxLjA3IDAgNDIuMjIgMy41MiAxMi4xNyA0LjQzIDIxLjc2IDE0LjAyIDI2LjE5IDI2LjE5IDMuNTMgMTEuMTUgMy41MyAyMS41IDMuNTMgNDIuMjJ6IiAvPgogICA8cGF0aCBjbGFzcz0iY2xzLTMiCiAgICAgIGQ9Im0xODUuOTggOTEuMXY4My4yM2MwIDMuMTMtMi41NCA1LjY3LTUuNjcgNS42N2gtNjguMDRjLTMuMTMgMC01LjY3LTIuNTQtNS42Ny01LjY3di0xNS41YzAuMzEtMTkgMi4zMi0zNy4yIDYuNTQtNDUuNDggMi41My00Ljk4IDYuNy03LjY5IDExLjQ5LTkuMTQgOS4wNS0yLjcyIDI0LjkzLTAuODYgMzEuNjctMS4xOCAwIDAgMjAuMzYgMC44MSAyMC4zNi0xMC43MiAwLTkuMjgtOS4xLTguNTUtOS4xLTguNTUtMTAuMDMgMC4yNi0xNy42Ny0wLjQyLTIyLjYyLTIuMzctOC4yOS0zLjI2LTguNTctOS4yNC04LjYtMTEuMjQtMC40MS0yMy4xLTM0LjQ3LTI1Ljg3LTY0LjQ4LTIwLjE0LTMyLjgxIDYuMjQgMC4zNiA1My4yNyAwLjM2IDExNi4wNXY4LjM4Yy0wLjA2IDMuMDgtMi41NSA1LjU3LTUuNjUgNS41N2gtMzMuNjljLTMuMTMgMC01LjY3LTIuNTQtNS42Ny01LjY3di0xNDMuOTVjMC0zLjEzIDIuNTQtNS42NyA1LjY3LTUuNjdoMzEuNjdjMy4xMyAwIDUuNjcgMi41NCA1LjY3IDUuNjcgMCA0LjY1IDUuMjMgNy4yNCA5LjAxIDQuNTMgMTEuMzktOC4xNiAyNi4wMS0xMi41MSA0Mi4zNy0xMi41MSAzNi42NSAwIDY0LjM2IDIxLjM2IDY0LjM2IDY4LjY5em0tNjAuODQtMTYuODljMC02LjctNS40My0xMi4xMy0xMi4xMy0xMi4xM3MtMTIuMTMgNS40My0xMi4xMyAxMi4xMyA1LjQzIDEyLjEzIDEyLjEzIDEyLjEzIDEyLjEzLTUuNDMgMTIuMTMtMTIuMTN6IiAvPgo8L3N2Zz4=", Su = (e) => typeof e == "string" && e.length > 0, Cu = (e) => {
	try {
		return window.NostrTools.nip19.decode(e);
	} catch {
		return null;
	}
}, wu = (e, t, n) => {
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
	return i.limit = n ? q.REQ_CONFIG.ADDITIONAL_LOAD_COUNT : q.REQ_CONFIG.INITIAL_LOAD_COUNT, n && (i.until = n), { req: i };
};
function Tu(e, t = null) {
	let n = `${e}:${t}`;
	if (J.hasDecoded(n)) return J.getDecoded(n);
	if (!Su(e)) throw Error(q.ZAP_CONFIG.ERRORS.DECODE_FAILED);
	let r = Cu(e);
	if (!r) return null;
	let i = wu(r.type, r.data, t);
	return i && J.setDecoded(n, i), i;
}
function Eu(e) {
	return e?.display_name || e?.name || "nameless";
}
async function Du(e, t) {
	if (!e || !t) return null;
	try {
		return (await window.NostrTools.nip05.queryProfile(e))?.pubkey === t ? e : null;
	} catch {
		return null;
	}
}
function Ou(e) {
	return new Intl.NumberFormat().format(e);
}
function ku(e) {
	if (!e || typeof e != "string") return "unknown";
	try {
		return `${window.NostrTools.nip19.decode(e).type.toLowerCase()}1${e.slice(5, 11)}...${e.slice(-4)}`;
	} catch {
		return "unknown";
	}
}
function Au(e) {
	let t = document.createElement("div");
	return t.textContent = e, t.innerHTML;
}
function ju(e) {
	try {
		return window.NostrTools.nip19.npubEncode(e);
	} catch {
		return null;
	}
}
function Mu(e) {
	if (!e || typeof e != "string") return !1;
	let t = `isEventIdentifier:${e}`, n = J.getCacheItem("isEventIdentifier", t);
	if (n !== void 0) return n;
	let r = e.startsWith("note1") || e.startsWith("nevent1") || e.startsWith("naddr1");
	return J.setCacheItem("isEventIdentifier", t, r), r;
}
async function Nu(e) {
	let { pubkey: t, content: n } = function(e) {
		let t = e.tags.find(((e) => e[0] === "description"))?.[1];
		if (!t) return {
			pubkey: null,
			content: ""
		};
		try {
			let e = Fu(t), n;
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
				return e ? `${Ou(Math.floor(e / 1e3))} sats` : "Amount: Unknown";
			} catch {
				return "Amount: Unknown";
			}
		}(e)
	};
}
function Pu(e) {
	try {
		return window.NostrTools.nip19.decode(e);
	} catch {
		return null;
	}
}
function Fu(e) {
	return e.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").replace(/\\\\/g, "\\").replace(/\\(?!(["\\\/bfnrt]|u[0-9a-fA-F]{4}))/g, "").replace(/\\+(["\\/bfnrt])/g, "\\$1").replace(/\\u(?![0-9a-fA-F]{4})/g, "");
}
var Iu = class {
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
		return `\n      <div class="stats-item">Total Count</div>\n      <div class="stats-item"><span class="number">${Ou(e.count)}</span></div>\n      <div class="stats-item">times</div>\n      <div class="stats-item">Total Amount</div>\n      <div class="stats-item"><span class="number">${Ou(Math.floor(e.msats / 1e3))}</span></div>\n      <div class="stats-item">sats</div>\n      <div class="stats-item">Max Amount</div>\n      <div class="stats-item"><span class="number">${Ou(Math.floor(e.maxMsats / 1e3))}</span></div>\n      <div class="stats-item">sats</div>\n    `;
	}
}, Lu = class {
	constructor(e = {}) {
		this._validateOptions(e), this._initializeProperties(e);
	}
	_validateOptions(e) {
		if (!e.pool?.ensureRelay) throw Error("Invalid pool object: ensureRelay method is required");
	}
	_initializeProperties(e) {
		this.pool = e.pool, this.batchSize = e.batchSize || q.BATCH_PROCESSOR_CONFIG.DEFAULT_BATCH_SIZE, this.batchDelay = e.batchDelay || q.BATCH_PROCESSOR_CONFIG.DEFAULT_BATCH_DELAY, this.relayUrls = e.relayUrls || q.BATCH_PROCESSOR_CONFIG.DEFAULT_RELAY_URLS, this.batchQueue = /* @__PURE__ */ new Set(), this.pendingFetches = /* @__PURE__ */ new Map(), this.resolvers = /* @__PURE__ */ new Map(), this.processingItems = /* @__PURE__ */ new Set(), this.batchTimer = null, this.eventCache = /* @__PURE__ */ new Map(), this.maxCacheAge = e.maxCacheAge || q.BATCH_PROCESSOR_CONFIG.DEFAULT_MAX_CACHE_AGE;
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
			let a = /* @__PURE__ */ new Set(), o = q.BATCH_PROCESSOR_CONFIG.TIMEOUT_DURATION, s, c, l = !1, u = () => {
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
}, Ru = class extends Lu {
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
}, zu = class extends Lu {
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
}, Bu = class extends Lu {
	constructor(e = {}) {
		let { simplePool: t, config: n } = e;
		super({
			pool: t,
			batchSize: n.BATCH_SIZE || q.PROFILE_CONFIG.BATCH_SIZE,
			batchDelay: n.BATCH_DELAY || q.PROFILE_CONFIG.BATCH_DELAY,
			relayUrls: n.RELAYS || q.PROFILE_CONFIG.RELAYS,
			maxCacheAge: q.BATCH_PROCESSOR_CONFIG.DEFAULT_MAX_CACHE_AGE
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
}, Vu = Symbol("verified");
function Hu(e) {
	if (!(e instanceof Object) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !e.pubkey.match(/^[a-f0-9]{64}$/) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] == "object") return !1;
	}
	return !0;
}
new TextDecoder("utf-8");
var Uu = new TextEncoder();
function Wu(e) {
	e.indexOf("://") === -1 && (e = "wss://" + e);
	let t = new URL(e);
	return t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
}
var Gu = class {
	value;
	next = null;
	prev = null;
	constructor(e) {
		this.value = e;
	}
}, Ku = class {
	first;
	last;
	constructor() {
		this.first = null, this.last = null;
	}
	enqueue(e) {
		let t = new Gu(e);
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
function qu(e) {
	return zr(ni(Uu.encode(function(e) {
		if (!Hu(e)) throw Error("can't serialize event with wrong or missing properties");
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
var Ju = new class {
	generateSecretKey() {
		return Nr.utils.randomPrivateKey();
	}
	getPublicKey(e) {
		return zr(Nr.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = zr(Nr.getPublicKey(t)), n.id = qu(n), n.sig = zr(Nr.sign(qu(n), t)), n[Vu] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[Vu] == "boolean") return e[Vu];
		let t = qu(e);
		if (t !== e.id) return e[Vu] = !1, !1;
		try {
			let n = Nr.verify(e.sig, t, e.pubkey);
			return e[Vu] = n, n;
		} catch {
			return e[Vu] = !1, !1;
		}
	}
}(), Yu = (Ju.generateSecretKey, Ju.getPublicKey, Ju.finalizeEvent, Ju.verifyEvent);
function Xu(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find((([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1))) return !1;
	}
	return !(e.since && t.created_at < e.since) && !(e.until && t.created_at > e.until);
}
async function Zu() {
	return new Promise(((e) => {
		let t = new MessageChannel(), n = () => {
			t.port1.removeEventListener("message", n), e();
		};
		t.port1.addEventListener("message", n), t.port2.postMessage(0), t.port1.start();
	}));
}
var Qu, $u = (e) => (e[Vu] = !0, !0), ed = class {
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
	incomingMessageQueue = new Ku();
	queueRunning = !1;
	challenge;
	serial = 0;
	verifyEvent;
	_WebSocket;
	constructor(e, t) {
		this.url = Wu(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket;
	}
	static async connect(e, t) {
		let n = new ed(e, t);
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
		for (this.queueRunning = !0; !1 !== this.handleNext();) await Zu();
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
						for (let n = 0; n < e.length; n++) if (Xu(e[n], t)) return !0;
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
				case "AUTH":
					this.challenge = t[1], this._onauth?.(t[1]);
					return;
			}
		} catch {
			return;
		}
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
		let n = t.id || "sub:" + this.serial, r = new td(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.ws?.close();
	}
	_onmessage(e) {
		this.incomingMessageQueue.enqueue(e.data), this.queueRunning || this.runQueue();
	}
}, td = class {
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
}, nd = class {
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
		e = Wu(e);
		let n = this.relays.get(e);
		return n || (n = new ed(e, {
			verifyEvent: this.trustedRelayURLs.has(e) ? $u : this.verifyEvent,
			websocketImplementation: this._WebSocket
		}), t?.connectionTimeout && (n.connectionTimeout = t.connectionTimeout), this.relays.set(e, n)), await n.connect(), n;
	}
	close(e) {
		e.map(Wu).forEach(((e) => {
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
			s = Wu(s);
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
		return e.map(Wu).map((async (e, n, r) => {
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
	Qu = WebSocket;
} catch {}
var rd = class extends nd {
	constructor() {
		super({
			verifyEvent: Yu,
			websocketImplementation: Qu
		});
	}
}, id = new class e {
	static instance = null;
	#e;
	#t;
	#n = !0;
	#r;
	constructor() {
		return e.instance ? e.instance : (this.#i(), e.instance = this, this);
	}
	#i() {
		if (this.#e = q.PROFILE_CONFIG, this.#t = new rd(), !this.#t?.ensureRelay) throw Error("Failed to initialize SimplePool");
		this.#r = new Bu({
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
			let a = J.getProfile(r);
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
		let t = J.getNip05(e);
		if (t !== void 0) return t;
		let n = J.getNip05PendingFetch(e);
		if (n) return n;
		let r = this.#l(e);
		return J.setNip05PendingFetch(e, r), r;
	}
	getNip05(e) {
		return J.getNip05(e);
	}
	clearCache() {
		J.clearAll(), this.#r.clearPendingFetches();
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
			e >= 0 && e < t.length && (t[e] = a[r], n[e] && J.setProfile(n[e], a[r]));
		}));
	}
	async #c(e, t) {
		if (!e || typeof e != "string" || e.length !== 64) return this.#u();
		try {
			let n = {
				kinds: [0],
				authors: [e],
				limit: 1
			}, r = await this.#r.getOrCreateFetchPromise(e, n);
			if (!r?.content) return this.#u();
			let i;
			try {
				i = JSON.parse(r.content);
			} catch {
				return this.#u();
			}
			return {
				...i,
				name: Eu(i) || "nameless",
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
			if (!t?.nip05) return J.setNip05(e, null), null;
			let n = await Promise.race([Du(t.nip05, e), new Promise(((e, t) => setTimeout((() => t(/* @__PURE__ */ Error("NIP-05 timeout"))), 5e3)))]);
			if (!n) return J.setNip05(e, null), null;
			let r = Au(n.startsWith("_@") ? n.slice(1) : n);
			return J.setNip05(e, r), r;
		} catch {
			return J.setNip05(e, null), null;
		} finally {
			J.deleteNip05PendingFetch(e);
		}
	}
	#u() {
		return {
			name: "anonymous",
			display_name: "anonymous"
		};
	}
}(), ad = class {
	async loadAndUpdate(e, t) {
		if (e) try {
			let n = t.querySelector(".sender-name"), r = t.querySelector(".zap-placeholder-name"), i = t.querySelector(".sender-icon"), a = i?.querySelector(".zap-placeholder-icon"), o = t.querySelector(".sender-pubkey"), s = J.getProfile(e), c = s ? Eu(s) || "nameless" : "anonymous", l = s?.picture ? function(e) {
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
		let n = `https://robohash.org/${e}.png?set=set5&bgset=bg2&size=128x128`, r = J.getImageCache(n), i = Object.assign(document.createElement("img"), {
			alt: t,
			loading: "lazy",
			className: "profile-icon"
		});
		if (r) return i.src = n, i;
		let a = new Image();
		return a.onerror = () => {
			i.src = xu, J.setImageCache(n, xu);
		}, a.onload = () => {
			J.setImageCache(n, a);
		}, a.src = n, i.src = n, i;
	}
	#n(e, t, n, r) {
		if (e && t) {
			let i = (n) => {
				e.remove();
				let i = t.querySelector("img"), a = t.querySelector("a");
				i && i.remove(), a && a.remove();
				let o = n === "robohash" ? this.#t(t.closest("[data-pubkey]")?.dataset.pubkey, `${Au(r)}'s icon`) : Object.assign(document.createElement("img"), {
					src: n,
					alt: `${Au(r)}'s icon`,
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
					J.setImageCache(n, e), i(n);
				}, e.onerror = () => {
					i("robohash");
				}, e.src = n;
			} else i("robohash");
		}
	}
	#r(e, t) {
		if (e && !e.getAttribute("data-nip05-updated")) {
			let n = id.getNip05(t);
			n ? (e.textContent = n, e.setAttribute("data-nip05-updated", "true")) : id.verifyNip05Async(t).then(((t) => {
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
}, od = class e {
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
			let r = this.viewConfigs?.get(t), i = n || r?.identifier, a = Mu(i) ? null : this.#o(e);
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
		return `\n      <div class="no-zaps-container">\n        <div class="no-zaps-message">${e}</div>\n      </div>\n    `;
	}
	static #a(e, t, n) {
		let [r, i] = e.satsText.split(" "), a = (o = e.created_at, Math.floor(Date.now() / 1e3) - o < 86400);
		var o;
		return `\n      <div class="zap-content">\n        <div class="zap-sender${e.comment ? " with-comment" : ""}" data-pubkey="${e.pubkey}">\n          <div class="sender-icon${a ? " is-new" : ""}">\n            ${n.iconComponent}\n          </div>\n          <div class="sender-info">\n            ${n.nameComponent}\n            ${n.pubkeyComponent}\n          </div>\n          <div class="zap-amount ${t}"><span class="number">${r}</span> ${i}</div>\n        </div>\n        ${e.comment ? `<div class="zap-details"><span class="zap-comment">${Au(e.comment)}</span></div>` : ""}\n        ${n.referenceComponent}\n      </div>\n    `;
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
		return e ? `<span class="sender-name">${Au(e)}</span>` : "<div class=\"zap-placeholder-name skeleton\"></div>";
	}
	static #l({ pubkey: e, displayIdentifier: t, reference: n }, r) {
		let i = !Mu(r), a = `class="sender-pubkey" data-pubkey="${e}"`;
		return n && i ? `<span ${a}>${t}</span>` : `<span ${a} data-nip05-target="true">${t}</span>`;
	}
	static #u(e) {
		if (!this.#s(e)) return "";
		let t = e.id, n = J.getReferenceComponent(t);
		if (n) return n;
		try {
			let n = this.#d(e), r = this.#p(e), i = this.#m(n, r);
			return J.setReferenceComponent(t, i), i;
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
		return `\n      <div class="zap-reference">\n        <div class="reference-arrow">\n          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjODg4Ij4NCiAgICA8cGF0aCBkPSJtNTYwLTEyMC01Ny01NyAxNDQtMTQzSDIwMHYtNDgwaDgwdjQwMGgzNjdMNTAzLTU0NGw1Ni01NyAyNDEgMjQxLTI0MCAyNDBaIiAvPg0KPC9zdmc+" alt="Reference" width="18" height="18" />\n        </div>\n        <div class="reference-text">${Au(t)}</div>\n        <a href="${e}" target="_blank" class="reference-link">\n          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjODg4Ij4NCiAgICA8cGF0aA0KICAgICAgICBkPSJNNDQwLTI4MEgyODBxLTgzIDAtMTQxLjUtNTguNVQ4MC00ODBxMC04MyA1OC41LTE0MS41VDI4MC02ODBoMTYwdjgwSDI4MHEtNTAgMC04NSAzNXQtMzUgODVxMCA1MCAzNSA4NXQ4NSAzNWgxNjB2ODBaTTMyMC00NDB2LTgwaDMyMHY4MEgzMjBabTIwMCAxNjB2LTgwaDE2MHE1MCAwIDg1LTM1dDM1LTg1cTAtNTAtMzUtODV0LTg1LTM1SDUyMHYtODBoMTYwcTgzIDAgMTQxLjUgNTguNVQ4ODAtNDgwcTAgODMtNTguNSAxNDEuNVQ2ODAtMjgwSDUyMFoiIC8+DQo8L3N2Zz4=" alt="Quick Reference" width="16" height="16" />\n        </a>\n      </div>\n    `;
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
			return (t === void 0 ? q.ZAP_AMOUNT_CONFIG.DEFAULT_COLOR_MODE : t) ? this.#g(e) : q.ZAP_AMOUNT_CONFIG.DISABLED_CLASS;
		}
		static #g(e) {
			let { THRESHOLDS: t, DEFAULT_CLASS: n } = q.ZAP_AMOUNT_CONFIG;
			return t.find(((t) => e >= t.value))?.className || n;
		}
		async extractInfo(t = {}) {
			let n = this.#h.id, r = J.getZapInfo(n);
			if (r) return r.colorClass = e.ZapInfo.getAmountColorClass(r.satsAmount, t.isColorModeEnabled), r;
			try {
				let { pubkey: r, content: i, satsText: a } = await Nu(this.#h), o = parseInt(a.replace(/,/g, "").split(" ")[0], 10), s = typeof r == "string" ? r : null, c = this.#h.reference || null, l = {
					satsText: a,
					satsAmount: o,
					comment: i || "",
					pubkey: s || "",
					created_at: this.#h.created_at,
					displayIdentifier: s ? ku(ju(s)) : "anonymous",
					senderName: null,
					senderIcon: null,
					reference: c,
					colorClass: e.ZapInfo.getAmountColorClass(o, t?.isColorModeEnabled)
				};
				return J.setZapInfo(n, l), l;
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
				return J.setZapInfo(n, e), e;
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
}, sd = class {
	constructor(e, t) {
		this.viewId = e, this.config = t;
	}
	async createListItem(e) {
		let t = await od.ZapInfo.createFromEvent(e, { isColorModeEnabled: this.config?.isColorModeEnabled }), n = document.createElement("li");
		return n.className = `zap-list-item ${t.colorClass}${t.comment ? " with-comment" : ""}`, n.setAttribute("data-pubkey", t.pubkey), e?.id && n.setAttribute("data-event-id", e.id), n.innerHTML = od.createZapItemHTML(t, t.colorClass, this.viewId), n.setAttribute("data-timestamp", e.created_at.toString()), {
			li: n,
			zapInfo: t
		};
	}
}, cd = class {
	constructor(e, t, n, r) {
		if (!e) throw Error("shadowRoot is required");
		if (!r) throw Error("config is required");
		this.shadowRoot = e, this.profileUI = t, this.viewId = n, this.config = r, this.itemBuilder = new sd(n, this.config), this.profileUpdateUnsubscribe = null, this.#f();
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
		if (!e?.length) return J.setNoZapsState(this.viewId, !1), this.showNoZapsMessage();
		await this.#t((async (t) => {
			let { initialBatch: n, remainingBatch: r } = this.#a(e), { fragment: i, profileUpdates: a } = await this.#o(n);
			this.#n(t, i), r.length > 0 ? this.#s(r, t, a) : await this.#m(a);
		}));
	}
	#a(e) {
		let t = this.#_(e), n = q.DIALOG_CONFIG.ZAP_LIST.INITIAL_BATCH;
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
		let r = q.DIALOG_CONFIG.ZAP_LIST.REMAINING_BATCH, i = 0, a = async () => {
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
			if (J.hasNoZaps(this.viewId)) return void this.#u(e);
			await this.#l() || (this.#u(e), J.setNoZapsState(this.viewId, !0));
		}
	}
	async #l() {
		let e = this.config.noZapsDelay || q.DIALOG_CONFIG.DEFAULT_NO_ZAPS_DELAY;
		await new Promise(((t) => setTimeout(t, e)));
		let t = J.getZapEvents(this.viewId);
		return !!t?.length && (await this.renderZapListFromCache(t), !0);
	}
	#u(e) {
		let t = this.config.noZapsMessage || q.DIALOG_CONFIG.NO_ZAPS_MESSAGE;
		e.innerHTML = od.createNoZapsMessageHTML(t), e.style.minHeight = q.DIALOG_CONFIG.ZAP_LIST.MIN_HEIGHT;
	}
	async batchUpdate(e, t = {}) {
		let n = this.#e(".dialog-zap-list");
		if (n) try {
			let r = new Map(Array.from(n.querySelectorAll(".zap-list-item")).map(((e) => [e.getAttribute("data-event-id"), e]))), i = this.#_(e), a = Mu(this.config.identifier), o = i.filter(((e) => {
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
			od.addReferenceToElement(t, e.reference), J.setReference(e.id, e.reference);
		} catch {}
	}
	#f() {
		this.profileUpdateUnsubscribe = J.subscribeToProfileUpdates(this.#p.bind(this));
	}
	async #p(e, t) {
		let n = this.shadowRoot.querySelectorAll(`[data-pubkey="${e}"]`);
		await Promise.allSettled(Array.from(n).map(((e) => this.profileUI.updateProfileElement(e, t))));
	}
	async #m(e) {
		let t = q.DIALOG_CONFIG.ZAP_LIST.PROFILE_BATCH;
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
		if (Mu(this.config.identifier)) return;
		let n = J.getReference(e);
		n && od.addReferenceToElement(t, n);
	}
	#y(e) {
		return e && e.classList.contains("placeholder");
	}
	#b(e, t, n) {
		let r = this.itemBuilder.getAmountColorClass(t.satsAmount);
		e.className = `zap-list-item ${r}${t.comment ? " with-comment" : ""}`, e.setAttribute("data-pubkey", t.pubkey), e.setAttribute("data-event-id", n), e.innerHTML = od.createZapItemHTML(t, r, this.viewId), e.removeAttribute("data-index");
	}
}, ld = Ut(0), ud = Ut.n(ld), dd = new class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	constructor() {}
	async getZapStats(e, t) {
		let n = await this.#n(t, e);
		if (n) return n;
		let r = await this.fetchStats(e);
		return r && J.updateStatsCache(t, e, r), r;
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
		let t = Pu(e);
		if (!t) return null;
		let n = `https://api.nostr.band/v0/stats/${t.type === "npub" || t.type === "nprofile" ? "profile" : "event"}/${e}`, r = new AbortController(), i = setTimeout((() => r.abort()), q.REQUEST_CONFIG.REQUEST_TIMEOUT);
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
		if (Pu(e)?.type === "naddr") {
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
		let n = J.getCachedStats(e, t);
		return n && Date.now() - n.timestamp < q.REQUEST_CONFIG.CACHE_DURATION ? n.stats : null;
	}
	getCurrentStats(e) {
		return this.#e.get(e);
	}
	async handleZapEvent(e, t, n) {
		if (e?.isRealTimeEvent) try {
			let r = e.tags.find(((e) => e[0].toLowerCase() === "bolt11"))?.[1], i = this.extractAmountFromBolt11(r);
			if (i <= 0) return;
			let a = J.getViewStats(t), o = {
				count: a?.count || 0,
				msats: a?.msats || 0,
				maxMsats: a?.maxMsats || 0
			}, s = {
				count: o.count + 1,
				msats: o.msats + i,
				maxMsats: Math.max(o.maxMsats, i)
			};
			J.updateStatsCache(t, n, s), this.#e.set(t, s), await this.displayStats(s, t), e.isStatsCalculated = !0, e.amountMsats = i;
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
			await _d(e, t);
		} catch {}
	}
}(), fd = new class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	constructor() {
		this.#e = new rd(), this.#s(), this.#c();
	}
	#s() {
		this.#n = /* @__PURE__ */ new Map(), this.#r = /* @__PURE__ */ new Map(), this.#i = /* @__PURE__ */ new Map(), this.#t = !1;
	}
	#c() {
		let e = {
			pool: this.#e,
			batchSize: q.BATCH_CONFIG.REFERENCE_PROCESSOR.BATCH_SIZE,
			batchDelay: q.BATCH_CONFIG.REFERENCE_PROCESSOR.BATCH_DELAY
		};
		this.#a = new Ru(e), this.#o = new zu(e);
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
			let r = n === "e" ? e[1] : `${e[1]}`, i = J.getReference(r);
			if (i) return i;
			let a = this.#i.get(r);
			if (a) return a;
			let o = n === "e" ? this.#a : this.#o;
			try {
				let e = await o.getOrCreateFetchPromise(r);
				return e && J.setReference(r, e), this.#i.delete(r), e;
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
}(), { zapPool: pd } = fd, md = new class {
	constructor() {
		this.viewConfigs = /* @__PURE__ */ new Map(), this.configStore = /* @__PURE__ */ new Map(), this.observers = /* @__PURE__ */ new Map(), this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new Map();
	}
	#e;
	#t;
	setZapListUI(e) {
		this.zapListUI = e;
	}
	setViewConfig(e, t) {
		this.viewConfigs.set(e, t), od.viewConfigs.set(e, t), J.initializeZapView(e);
	}
	getViewConfig(e) {
		return this.viewConfigs.get(e);
	}
	async updateEventReference(e, t) {
		try {
			let n = this.getViewConfig(t);
			if (!n?.relayUrls?.length || Mu(n?.identifier || "")) return !1;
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
				if (e.tags.find(((e) => Array.isArray(e) && e[0] === "a"))?.[1]) return await fd.fetchReference(t.relayUrls, e, "a");
				let n = e.tags.find(((e) => Array.isArray(e) && e[0] === "e"));
				return n?.[1] && /^[0-9a-f]{64}$/.test(n[1].toLowerCase()) ? await fd.fetchReference(t.relayUrls, e, "e") : null;
			} catch {
				return null;
			}
		};
		try {
			return await J.getOrFetchReference(e.id, n);
		} catch {
			return null;
		}
	}
	async updateEventReferenceBatch(e, t) {
		let n = this.getViewConfig(t);
		if (!n?.relayUrls?.length || Mu(n?.identifier || "")) return;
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
			let n = Tu(e.identifier);
			if (!n) throw Error(q.ZAP_CONFIG.ERRORS.DECODE_FAILED);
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
		let n = J.getZapEvents(e), r = this._getListElement(e), i = J.updateLoadState(e, {
			isInitialFetchComplete: !0,
			lastEventTime: t
		});
		await Promise.all([
			i,
			n.length === 0 ? this.zapListUI?.showNoZapsMessage() : null,
			n.length >= q.REQ_CONFIG.INITIAL_LOAD_COUNT ? this.setupInfiniteScroll(e) : null
		]), r?.querySelector(".load-more-trigger")?.remove();
	}
	_initializeLoadState(e) {
		J.updateLoadState(e, {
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
			rootMargin: q.INFINITE_SCROLL.ROOT_MARGIN,
			threshold: q.INFINITE_SCROLL.THRESHOLD
		});
		r.observe(e), this.observers.set(t, r);
	}
	async _handleIntersection(e, t) {
		e.isIntersecting && (J.getLoadState(t).isLoading ? setTimeout((() => {
			e.isIntersecting && this._handleIntersection(e, t);
		}), q.INFINITE_SCROLL.RETRY_DELAY) : this.loadMoreZaps(t).then(((e) => {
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
		let t = J.getLoadState(e), n = this.getViewConfig(e);
		if (!this._canLoadMore(t, n)) return 0;
		t.isLoading = !0;
		try {
			let r = await this._executeLoadMore(e, t, n);
			if (r > 0) {
				let t = J.getZapEvents(e).slice(-r);
				await this.updateEventReferenceBatch(t, e), this.updateUIReferences(t);
			}
			return r;
		} finally {
			t.isLoading = !1;
		}
	}
	async _executeLoadMore(e, t, n) {
		let r = Tu(n.identifier, t.lastEventTime);
		if (!r) return 0;
		let i = [], a = setTimeout((() => {
			i.length === 0 && this._cleanupInfiniteScroll(e);
		}), q.LOAD_TIMEOUT);
		try {
			return await this._collectEvents(e, n, r, i, q.REQ_CONFIG.ADDITIONAL_LOAD_COUNT, t), i.length > 0 && await this._processBatchEvents(i, e), i.length;
		} catch {
			return 0;
		} finally {
			clearTimeout(a);
		}
	}
	async _collectEvents(e, t, n, r, i, a) {
		return new Promise(((o, s) => {
			let c = setTimeout((() => s(/* @__PURE__ */ Error("Load timeout"))), q.LOAD_TIMEOUT);
			fd.subscribeToZaps(e, t, n, {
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
			let o = this._setupBufferInterval(r, e), s = fd.subscribeToZaps(e, t, n, {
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
		if (J.addZapEvent(r, e)) {
			if (t.push(e), this.updateEventReference(e, r).then(((t) => {
				t && this.zapListUI && e.reference && this.zapListUI.updateZapReference(e);
			})), e.isRealTimeEvent) {
				let t = this.getViewConfig(r);
				dd.handleZapEvent(e, r, t?.identifier), this.zapListUI && this.zapListUI.prependZap(e).catch(console.error);
			}
			t.length >= q.BATCH_SIZE && this.zapListUI && this.zapListUI.batchUpdate(J.getZapEvents(r)).catch(console.error);
		}
		return i;
	}
	async _processBatchEvents(e, t) {
		if (e?.length) {
			e.sort(((e, t) => t.created_at - e.created_at)), e.forEach(((e) => J.addZapEvent(t, e)));
			try {
				await Promise.all([id.processBatchProfiles(e)]);
			} catch {}
			await this._updateUI(e, t);
		}
	}
	async _updateUI(e, t) {
		this.zapListUI && await this.zapListUI.batchUpdate(e, { isFullUpdate: !0 });
	}
	_setupBufferInterval(e, t) {
		let n = 0, r = q.BUFFER_MIN_INTERVAL;
		return setInterval((() => {
			let i = Date.now();
			e.length > 0 && i - n >= r && this.zapListUI && (this.zapListUI.batchUpdate(J.getZapEvents(t), { isBufferUpdate: !0 }).catch(console.error), n = i);
		}), q.BUFFER_INTERVAL);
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
}(), hd = class extends HTMLElement {
	#e;
	#t;
	constructor() {
		super(), this.attachShadow({ mode: "open" }), this.#e = {
			isInitialized: !1,
			theme: q.DEFAULT_OPTIONS.theme
		}, this.popStateHandler = (e) => {
			e.preventDefault(), this.#s(".dialog")?.open && this.closeDialog();
		};
	}
	async connectedCallback() {
		if (this.viewId = this.getAttribute("data-view-id"), this.viewId) {
			this.#t = this.#n();
			try {
				await this.#t, this.#e.isInitialized = !0;
				let e = md.getViewConfig(this.viewId);
				if (!e) throw Error("Config is required for initialization");
				if (await this.#r(e), this.getAttribute("data-nzv-id")) {
					let e = await dd.getCurrentStats(this.viewId);
					e && this.statsUI.displayStats(e);
				}
				this.#e.isInitialized = !0, this.dispatchEvent(new CustomEvent("dialog-initialized", { detail: { viewId: this.viewId } }));
			} catch {}
		}
	}
	async #n() {
		return new Promise(((e) => {
			let t = document.createElement("template");
			t.innerHTML = od.getDialogTemplate(), this.shadowRoot.appendChild(t.content.cloneNode(!0)), this.#i(), queueMicrotask((() => e()));
		}));
	}
	async #r(e) {
		let t = document.createElement("style");
		t.textContent = ud(), this.shadowRoot.appendChild(t), this.statsUI = new Iu(this.shadowRoot), this.profileUI = new ad(), this.zapListUI = new cd(this.shadowRoot, this.profileUI, this.viewId, e), md.setZapListUI(this.zapListUI);
		let n = J.getZapEvents(this.viewId);
		n?.length ? await this.zapListUI.renderZapListFromCache(n) : this.zapListUI.showNoZapsMessage();
		let r = this.getAttribute("data-nzv-id");
		if (r) {
			let e = await J.getCachedStats(this.viewId, r);
			if (e?.stats) this.statsUI.displayStats(e.stats);
			else {
				let e = await dd.getCurrentStats(this.viewId);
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
		J.updateThemeState(this.viewId, { theme: e }).isInitialized && this.#o();
	}
	#o() {
		let e = J.getThemeState(this.viewId).theme === "dark" ? "dark-theme" : "light-theme";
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
		e?.open && (this.zapListUI?.destroy(), md.unsubscribe(this.viewId), e.close(), this.remove(), window.removeEventListener("popstate", this.popStateHandler));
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
		r.href = a ? `https://njump.me/${a}` : "#", i?.trim() ? (r.textContent = i, n.classList.add("custom-title")) : (r.textContent = q.DIALOG_CONFIG.DEFAULT_TITLE + ku(a), n.classList.remove("custom-title"));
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
customElements.define("nzv-dialog", hd);
var gd = {
	create: async (e, t) => {
		if (!e || !t) return Promise.reject(/* @__PURE__ */ Error("Invalid viewId or config"));
		md.setViewConfig(e, t);
		let n = document.querySelector(`nzv-dialog[data-view-id="${e}"]`);
		if (n) return n;
		let r = document.createElement("nzv-dialog");
		r.setAttribute("data-view-id", e), r.setAttribute("data-config", JSON.stringify(t));
		let i = document.querySelector(`button[data-zap-view-id="${e}"]`);
		return i?.getAttribute("data-nzv-id") && r.setAttribute("data-nzv-id", i.getAttribute("data-nzv-id")), document.body.appendChild(r), await r.waitForInitialization(), r;
	},
	get: (e) => document.querySelector(`nzv-dialog[data-view-id="${e}"]`),
	execute: (e, t, ...n) => {
		let r = gd.get(e)?.getOperations();
		return r ? r[t]?.(...n) ?? null : null;
	}
}, _d = (e, t) => gd.execute(t, "displayZapStats", e);
async function vd(e, t) {
	try {
		let n = uu.fromButton(e);
		if (!n) throw Error("Failed to create config from button");
		if (md.setViewConfig(t, n), !await async function(e) {
			try {
				let t = md.getViewConfig(e);
				if (!t) throw Error(`View configuration not found for viewId: ${e}`);
				return md.setViewConfig(e, t), await gd.create(e, t);
			} catch {
				return null;
			}
		}(t)) throw Error(q.ZAP_CONFIG.ERRORS.DIALOG_NOT_FOUND);
		await async function(e) {
			try {
				let t = gd.get(e);
				if (!t) throw Error("Dialog not found");
				await t.waitForInitialization();
				let n = t.getOperations();
				if (!n?.showDialog) throw Error("Basic dialog operations not available");
				n.showDialog();
			} catch {}
		}(t), setTimeout((async () => {
			if (await async function(e, t) {
				let n = J.getZapEvents(e);
				if (n.length > 0) {
					let e = [...new Set(n.map(((e) => e.pubkey)))];
					id.fetchProfiles(e);
				}
				let { hasEnoughCachedEvents: r } = await J.processCachedData(e, t);
				return r && md.setupInfiniteScroll(e), r;
			}(t, n), !e.hasAttribute("data-initialized")) {
				let r = e.getAttribute("data-nzv-id");
				await Promise.all([
					fd.connectToRelays(n.relayUrls),
					md.initializeSubscriptions(n, t),
					r ? dd.initializeStats(r, t, !0) : Promise.resolve()
				]), e.setAttribute("data-initialized", "true");
			}
		}), 0);
	} catch {}
}
function yd() {
	Object.entries(q.LIBRARIES).forEach((([e, t]) => {
		window[e] = t;
	})), document.querySelectorAll("button[data-nzv-id]").forEach(((e, t) => {
		if (e.hasAttribute("data-zap-view-id")) return;
		let n = `nostr-zap-view-${t}`;
		e.setAttribute("data-zap-view-id", n), e.hasAttribute("data-zap-color-mode") || e.setAttribute("data-zap-color-mode", q.ZAP_CONFIG.DEFAULT_COLOR_MODE), e.addEventListener("click", (() => vd(e, n)));
	}));
}
function bd(e = {}) {
	Object.assign(q, e), typeof window < "u" && yd();
}
function xd(e = {}) {
	return bd(e);
}
typeof window < "u" && document.addEventListener("DOMContentLoaded", yd), Wt.vQ, Wt.ZM, Wt.yk, Wt.h0, Wt.n_;
var Sd = Wt.Xz;
Wt.Uv, Wt.fU, Wt.Dw;
var Cd = globalThis;
function wd(e) {
	return e && e.__esModule ? e.default : e;
}
var Td = {}, Ed = {}, Dd = Cd.parcelRequire1faa;
Dd ?? (Dd = function(e) {
	if (e in Td) return Td[e].exports;
	if (e in Ed) {
		var t = Ed[e];
		delete Ed[e];
		var n = {
			id: e,
			exports: {}
		};
		return Td[e] = n, t.call(n.exports, n, n.exports), n.exports;
	}
	var r = /* @__PURE__ */ Error("Cannot find module '" + e + "'");
	throw r.code = "MODULE_NOT_FOUND", r;
}, Dd.register = function(e, t) {
	Ed[e] = t;
}, Cd.parcelRequire1faa = Dd);
var Od = Dd.register;
Od("58QMB", function(e, t) {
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
		function r(e) {
			var t = {
				left: "start",
				right: "end",
				center: "middle",
				start: "start",
				end: "end"
			};
			return t[e] || t.start;
		}
		function i(e) {
			var t = {
				alphabetic: "alphabetic",
				hanging: "hanging",
				top: "text-before-edge",
				bottom: "text-after-edge",
				middle: "central"
			};
			return t[e] || t.alphabetic;
		}
		var a, o, s, c, l = function(e, t) {
			var n, r, i, a = {};
			for (e = e.split(","), t ||= 10, n = 0; n < e.length; n += 2) r = "&" + e[n + 1] + ";", i = parseInt(e[n], t), a[r] = "&#" + i + ";";
			return a["\\xa0"] = "&#160;", a;
		}("50,nbsp,51,iexcl,52,cent,53,pound,54,curren,55,yen,56,brvbar,57,sect,58,uml,59,copy,5a,ordf,5b,laquo,5c,not,5d,shy,5e,reg,5f,macr,5g,deg,5h,plusmn,5i,sup2,5j,sup3,5k,acute,5l,micro,5m,para,5n,middot,5o,cedil,5p,sup1,5q,ordm,5r,raquo,5s,frac14,5t,frac12,5u,frac34,5v,iquest,60,Agrave,61,Aacute,62,Acirc,63,Atilde,64,Auml,65,Aring,66,AElig,67,Ccedil,68,Egrave,69,Eacute,6a,Ecirc,6b,Euml,6c,Igrave,6d,Iacute,6e,Icirc,6f,Iuml,6g,ETH,6h,Ntilde,6i,Ograve,6j,Oacute,6k,Ocirc,6l,Otilde,6m,Ouml,6n,times,6o,Oslash,6p,Ugrave,6q,Uacute,6r,Ucirc,6s,Uuml,6t,Yacute,6u,THORN,6v,szlig,70,agrave,71,aacute,72,acirc,73,atilde,74,auml,75,aring,76,aelig,77,ccedil,78,egrave,79,eacute,7a,ecirc,7b,euml,7c,igrave,7d,iacute,7e,icirc,7f,iuml,7g,eth,7h,ntilde,7i,ograve,7j,oacute,7k,ocirc,7l,otilde,7m,ouml,7n,divide,7o,oslash,7p,ugrave,7q,uacute,7r,ucirc,7s,uuml,7t,yacute,7u,thorn,7v,yuml,ci,fnof,sh,Alpha,si,Beta,sj,Gamma,sk,Delta,sl,Epsilon,sm,Zeta,sn,Eta,so,Theta,sp,Iota,sq,Kappa,sr,Lambda,ss,Mu,st,Nu,su,Xi,sv,Omicron,t0,Pi,t1,Rho,t3,Sigma,t4,Tau,t5,Upsilon,t6,Phi,t7,Chi,t8,Psi,t9,Omega,th,alpha,ti,beta,tj,gamma,tk,delta,tl,epsilon,tm,zeta,tn,eta,to,theta,tp,iota,tq,kappa,tr,lambda,ts,mu,tt,nu,tu,xi,tv,omicron,u0,pi,u1,rho,u2,sigmaf,u3,sigma,u4,tau,u5,upsilon,u6,phi,u7,chi,u8,psi,u9,omega,uh,thetasym,ui,upsih,um,piv,812,bull,816,hellip,81i,prime,81j,Prime,81u,oline,824,frasl,88o,weierp,88h,image,88s,real,892,trade,89l,alefsym,8cg,larr,8ch,uarr,8ci,rarr,8cj,darr,8ck,harr,8dl,crarr,8eg,lArr,8eh,uArr,8ei,rArr,8ej,dArr,8ek,hArr,8g0,forall,8g2,part,8g3,exist,8g5,empty,8g7,nabla,8g8,isin,8g9,notin,8gb,ni,8gf,prod,8gh,sum,8gi,minus,8gn,lowast,8gq,radic,8gt,prop,8gu,infin,8h0,ang,8h7,and,8h8,or,8h9,cap,8ha,cup,8hb,int,8hk,there4,8hs,sim,8i5,cong,8i8,asymp,8j0,ne,8j1,equiv,8j4,le,8j5,ge,8k2,sub,8k3,sup,8k4,nsub,8k6,sube,8k7,supe,8kl,oplus,8kn,otimes,8l5,perp,8m5,sdot,8o8,lceil,8o9,rceil,8oa,lfloor,8ob,rfloor,8p9,lang,8pa,rang,9ea,loz,9j0,spades,9j3,clubs,9j5,hearts,9j6,diams,ai,OElig,aj,oelig,b0,Scaron,b1,scaron,bo,Yuml,m6,circ,ms,tilde,802,ensp,803,emsp,809,thinsp,80c,zwnj,80d,zwj,80e,lrm,80f,rlm,80j,ndash,80k,mdash,80o,lsquo,80p,rsquo,80q,sbquo,80s,ldquo,80t,rdquo,80u,bdquo,810,dagger,811,Dagger,81g,permil,81p,lsaquo,81q,rsaquo,85c,euro", 32);
		a = {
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
		}, s = function(e, t) {
			this.__root = e, this.__ctx = t;
		}, s.prototype.addColorStop = function(e, n) {
			var r, i, a = this.__ctx.__createElement("stop");
			a.setAttribute("offset", e), n.indexOf("rgba") === -1 ? a.setAttribute("stop-color", n) : (r = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d?\.?\d*)\s*\)/gi, i = r.exec(n), a.setAttribute("stop-color", t("rgb({r},{g},{b})", {
				r: i[1],
				g: i[2],
				b: i[3]
			})), a.setAttribute("stop-opacity", i[4])), this.__root.appendChild(a);
		}, c = function(e, t) {
			this.__root = e, this.__ctx = t;
		}, o = function(e) {
			var t, n = {
				width: 500,
				height: 500,
				veiwBoxWidth: 500,
				veiwBoxHeight: 500,
				enableMirroring: !1
			};
			if (arguments.length > 1 ? (t = n, t.width = arguments[0], t.height = arguments[1], t.veiwBoxWidth = arguments[2], t.veiwBoxHeight = arguments[3]) : t = e || n, !(this instanceof o)) return new o(t);
			this.width = t.width || n.width, this.height = t.height || n.height, this.veiwBoxWidth = t.veiwBoxWidth || this.width, this.veiwBoxHeight = t.veiwBoxHeight || this.height, this.enableMirroring = t.enableMirroring === void 0 ? n.enableMirroring : t.enableMirroring, this.canvas = this, this.__document = t.document || document, t.ctx ? this.__ctx = t.ctx : (this.__canvas = this.__document.createElement("canvas"), this.__ctx = this.__canvas.getContext("2d")), this.__setDefaultStyles(), this.__stack = [this.__getStyleState()], this.__groupStack = [], this.__root = this.__document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.__root.setAttribute("version", 1.1), this.__root.setAttribute("xmlns", "http://www.w3.org/2000/svg"), this.__root.setAttributeNS("http://www.w3.org/2000/xmlns/", "xmlns:xlink", "http://www.w3.org/1999/xlink"), this.__root.setAttribute("width", this.width), this.__root.setAttribute("height", this.height), this.__root.setAttribute("viewBox", "0 0 " + this.veiwBoxWidth + " " + this.veiwBoxHeight), this.__ids = {}, this.__defs = this.__document.createElementNS("http://www.w3.org/2000/svg", "defs"), this.__root.appendChild(this.__defs), this.__currentElement = this.__document.createElementNS("http://www.w3.org/2000/svg", "g"), this.__root.appendChild(this.__currentElement);
		}, o.prototype.__createElement = function(e, t, n) {
			t === void 0 && (t = {});
			var r, i, a = this.__document.createElementNS("http://www.w3.org/2000/svg", e), o = Object.keys(t);
			for (n && (a.setAttribute("fill", "none"), a.setAttribute("stroke", "none")), r = 0; r < o.length; r++) i = o[r], a.setAttribute(i, t[i]);
			return a;
		}, o.prototype.__setDefaultStyles = function() {
			var e, t, n = Object.keys(a);
			for (e = 0; e < n.length; e++) t = n[e], this[t] = a[t].canvas;
		}, o.prototype.__applyStyleState = function(e) {
			var t, n, r = Object.keys(e);
			for (t = 0; t < r.length; t++) n = r[t], this[n] = e[n];
		}, o.prototype.__getStyleState = function() {
			var e, t, n = {}, r = Object.keys(a);
			for (e = 0; e < r.length; e++) t = r[e], n[t] = this[t];
			return n;
		}, o.prototype.__applyStyleToCurrentElement = function(e) {
			var n = this.__currentElement, r = this.__currentElementsToStyle;
			r && (n.setAttribute(e, ""), n = r.element, r.children.forEach(function(t) {
				t.setAttribute(e, "");
			}));
			var i, o, l, u, d, f, p = Object.keys(a);
			for (i = 0; i < p.length; i++) if (o = a[p[i]], l = this[p[i]], o.apply) {
				if (l instanceof c) {
					if (l.__ctx) for (; l.__ctx.__defs.childNodes.length;) u = l.__ctx.__defs.childNodes[0].getAttribute("id"), this.__ids[u] = u, this.__defs.appendChild(l.__ctx.__defs.childNodes[0]);
					n.setAttribute(o.apply, t("url(#{id})", { id: l.__root.getAttribute("id") }));
				} else if (l instanceof s) n.setAttribute(o.apply, t("url(#{id})", { id: l.__root.getAttribute("id") }));
				else if (o.apply.indexOf(e) !== -1 && o.svg !== l) {
					if (o.svgAttr !== "stroke" && o.svgAttr !== "fill" || l.indexOf("rgba") === -1) {
						var m = o.svgAttr;
						if (p[i] === "globalAlpha" && (m = e + "-" + o.svgAttr, n.getAttribute(m))) continue;
						n.setAttribute(m, l);
					} else {
						d = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d?\.?\d*)\s*\)/gi, f = d.exec(l), n.setAttribute(o.svgAttr, t("rgb({r},{g},{b})", {
							r: f[1],
							g: f[2],
							b: f[3]
						}));
						var h = f[4], g = this.globalAlpha;
						g != null && (h *= g), n.setAttribute(o.svgAttr + "-opacity", h);
					}
				}
			}
		}, o.prototype.__closestGroupOrSvg = function(e) {
			return e ||= this.__currentElement, e.nodeName === "g" || e.nodeName === "svg" ? e : this.__closestGroupOrSvg(e.parentNode);
		}, o.prototype.getSerializedSvg = function(e) {
			var t, n, r, i, a, o, s = new XMLSerializer().serializeToString(this.__root);
			if (o = /xmlns="http:\/\/www\.w3\.org\/2000\/svg".+xmlns="http:\/\/www\.w3\.org\/2000\/svg/gi, o.test(s) && (s = s.replace("xmlns=\"http://www.w3.org/2000/svg", "xmlns:xlink=\"http://www.w3.org/1999/xlink")), e) for (t = Object.keys(l), n = 0; n < t.length; n++) r = t[n], i = l[r], a = new RegExp(r, "gi"), a.test(s) && (s = s.replace(a, i));
			return s;
		}, o.prototype.getSvg = function() {
			return this.__root;
		}, o.prototype.save = function() {
			var e = this.__createElement("g"), t = this.__closestGroupOrSvg();
			this.__groupStack.push(t), t.appendChild(e), this.__currentElement = e, this.__stack.push(this.__getStyleState());
		}, o.prototype.restore = function() {
			this.__currentElement = this.__groupStack.pop(), this.__currentElementsToStyle = null, this.__currentElement ||= this.__root.childNodes[1];
			var e = this.__stack.pop();
			this.__applyStyleState(e);
		}, o.prototype.__addTransform = function(e) {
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
		}, o.prototype.scale = function(e, n) {
			n === void 0 && (n = e), this.__addTransform(t("scale({x},{y})", {
				x: e,
				y: n
			}));
		}, o.prototype.rotate = function(e) {
			var n = 180 * e / Math.PI;
			this.__addTransform(t("rotate({angle},{cx},{cy})", {
				angle: n,
				cx: 0,
				cy: 0
			}));
		}, o.prototype.translate = function(e, n) {
			this.__addTransform(t("translate({x},{y})", {
				x: e,
				y: n
			}));
		}, o.prototype.transform = function(e, n, r, i, a, o) {
			this.__addTransform(t("matrix({a},{b},{c},{d},{e},{f})", {
				a: e,
				b: n,
				c: r,
				d: i,
				e: a,
				f: o
			}));
		}, o.prototype.beginPath = function() {
			var e, t;
			this.__currentDefaultPath = "", this.__currentPosition = {}, e = this.__createElement("path", {}, !0), t = this.__closestGroupOrSvg(), t.appendChild(e), this.__currentElement = e;
		}, o.prototype.__applyCurrentDefaultPath = function() {
			var e = this.__currentElement;
			e.nodeName === "path" ? e.setAttribute("d", this.__currentDefaultPath) : console.error("Attempted to apply path command to node", e.nodeName);
		}, o.prototype.__addPathCommand = function(e) {
			this.__currentDefaultPath += " ", this.__currentDefaultPath += e;
		}, o.prototype.moveTo = function(e, n) {
			this.__currentElement.nodeName !== "path" && this.beginPath(), this.__currentPosition = {
				x: e,
				y: n
			}, this.__addPathCommand(t("M {x} {y}", {
				x: e,
				y: n
			}));
		}, o.prototype.closePath = function() {
			this.__currentDefaultPath && this.__addPathCommand("Z");
		}, o.prototype.lineTo = function(e, n) {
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
		}, o.prototype.bezierCurveTo = function(e, n, r, i, a, o) {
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
		}, o.prototype.quadraticCurveTo = function(e, n, r, i) {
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
		var u = function(e) {
			var t = Math.sqrt(e[0] * e[0] + e[1] * e[1]);
			return [e[0] / t, e[1] / t];
		};
		o.prototype.arcTo = function(e, t, n, r, i) {
			var a = this.__currentPosition && this.__currentPosition.x, o = this.__currentPosition && this.__currentPosition.y;
			if (a !== void 0 && o !== void 0) {
				if (i < 0) throw Error("IndexSizeError: The radius provided (" + i + ") is negative.");
				if (a === e && o === t || e === n && t === r || i === 0) return void this.lineTo(e, t);
				var s = u([a - e, o - t]), c = u([n - e, r - t]);
				if (s[0] * c[1] == s[1] * c[0]) return void this.lineTo(e, t);
				var l = s[0] * c[0] + s[1] * c[1], d = Math.acos(Math.abs(l)), f = u([s[0] + c[0], s[1] + c[1]]), p = i / Math.sin(d / 2), m = e + p * f[0], h = t + p * f[1], g = [-s[1], s[0]], _ = [c[1], -c[0]], v = function(e) {
					var t = e[0];
					return e[1] >= 0 ? Math.acos(t) : -Math.acos(t);
				}, y = v(g), b = v(_);
				this.lineTo(m + g[0] * i, h + g[1] * i), this.arc(m, h, i, y, b);
			}
		}, o.prototype.stroke = function() {
			this.__currentElement.nodeName === "path" && this.__currentElement.setAttribute("paint-order", "fill stroke markers"), this.__applyCurrentDefaultPath(), this.__applyStyleToCurrentElement("stroke");
		}, o.prototype.fill = function() {
			this.__currentElement.nodeName === "path" && this.__currentElement.setAttribute("paint-order", "stroke fill markers"), this.__applyCurrentDefaultPath(), this.__applyStyleToCurrentElement("fill");
		}, o.prototype.rect = function(e, t, n, r) {
			this.__currentElement.nodeName !== "path" && this.beginPath(), this.moveTo(e, t), this.lineTo(e + n, t), this.lineTo(e + n, t + r), this.lineTo(e, t + r), this.lineTo(e, t), this.closePath();
		}, o.prototype.fillRect = function(e, t, n, r) {
			var i = this.__createElement("rect", {
				x: e,
				y: t,
				width: n,
				height: r,
				"shape-rendering": "crispEdges"
			}, !0);
			this.__closestGroupOrSvg().appendChild(i), this.__currentElement = i, this.__applyStyleToCurrentElement("fill");
		}, o.prototype.strokeRect = function(e, t, n, r) {
			var i = this.__createElement("rect", {
				x: e,
				y: t,
				width: n,
				height: r
			}, !0);
			this.__closestGroupOrSvg().appendChild(i), this.__currentElement = i, this.__applyStyleToCurrentElement("stroke");
		}, o.prototype.__clearCanvas = function() {
			for (var e = this.__closestGroupOrSvg().getAttribute("transform"), t = this.__root.childNodes[1], n = t.childNodes, r = n.length - 1; r >= 0; r--) n[r] && t.removeChild(n[r]);
			this.__currentElement = t, this.__groupStack = [], e && this.__addTransform(e);
		}, o.prototype.clearRect = function(e, t, n, r) {
			if (e === 0 && t === 0 && n === this.width && r === this.height) return void this.__clearCanvas();
			var i, a = this.__closestGroupOrSvg();
			i = this.__createElement("rect", {
				x: e,
				y: t,
				width: n,
				height: r,
				fill: "#FFFFFF"
			}, !0), a.appendChild(i);
		}, o.prototype.createLinearGradient = function(e, t, r, i) {
			var a = this.__createElement("linearGradient", {
				id: n(this.__ids),
				x1: e + "px",
				x2: r + "px",
				y1: t + "px",
				y2: i + "px",
				gradientUnits: "userSpaceOnUse"
			}, !1);
			return this.__defs.appendChild(a), new s(a, this);
		}, o.prototype.createRadialGradient = function(e, t, r, i, a, o) {
			var c = this.__createElement("radialGradient", {
				id: n(this.__ids),
				cx: i + "px",
				cy: a + "px",
				r: o + "px",
				fx: e + "px",
				fy: t + "px",
				gradientUnits: "userSpaceOnUse"
			}, !1);
			return this.__defs.appendChild(c), new s(c, this);
		}, o.prototype.__parseFont = function() {
			var e = /^\s*(?=(?:(?:[-a-z]+\s*){0,2}(italic|oblique))?)(?=(?:(?:[-a-z]+\s*){0,2}(small-caps))?)(?=(?:(?:[-a-z]+\s*){0,2}(bold(?:er)?|lighter|[1-9]00))?)(?:(?:normal|\1|\2|\3)\s*){0,3}((?:xx?-)?(?:small|large)|medium|smaller|larger|[.\d]+(?:\%|in|[cem]m|ex|p[ctx]))(?:\s*\/\s*(normal|[.\d]+(?:\%|in|[cem]m|ex|p[ctx])))?\s*([-,\'\"\sa-z0-9]+?)\s*$/i.exec(this.font), t = {
				style: e[1] || "normal",
				size: e[4] || "10px",
				family: e[6] || "sans-serif",
				weight: e[3] || "normal",
				decoration: e[2] || "normal",
				href: null
			};
			return this.__fontUnderline === "underline" && (t.decoration = "underline"), this.__fontHref && (t.href = this.__fontHref), t;
		}, o.prototype.__wrapTextLink = function(e, t) {
			if (e.href) {
				var n = this.__createElement("a");
				return n.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e.href), n.appendChild(t), n;
			}
			return t;
		}, o.prototype.__applyText = function(e, t, n, a) {
			var o = this.__parseFont(), s = this.__closestGroupOrSvg(), c = this.__createElement("text", {
				"font-family": o.family,
				"font-size": o.size,
				"font-style": o.style,
				"font-weight": o.weight,
				"text-decoration": o.decoration,
				x: t,
				y: n,
				"text-anchor": r(this.textAlign),
				"dominant-baseline": i(this.textBaseline)
			}, !0);
			c.appendChild(this.__document.createTextNode(e)), this.__currentElement = c, this.__applyStyleToCurrentElement(a), s.appendChild(this.__wrapTextLink(o, c));
		}, o.prototype.fillText = function(e, t, n) {
			this.__applyText(e, t, n, "fill");
		}, o.prototype.strokeText = function(e, t, n) {
			this.__applyText(e, t, n, "stroke");
		}, o.prototype.measureText = function(e) {
			return this.__ctx.font = this.font, this.__ctx.measureText(e);
		}, o.prototype.arc = function(e, n, r, i, a, o) {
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
		}, o.prototype.clip = function() {
			var e = this.__closestGroupOrSvg(), r = this.__createElement("clipPath"), i = n(this.__ids), a = this.__createElement("g");
			this.__applyCurrentDefaultPath(), e.removeChild(this.__currentElement), r.setAttribute("id", i), r.appendChild(this.__currentElement), this.__defs.appendChild(r), e.setAttribute("clip-path", t("url(#{id})", { id: i })), e.appendChild(a), this.__currentElement = a;
		}, o.prototype.drawImage = function() {
			var e, t, n, r, i, a, s, c, l, u, d, f, p, m, h = Array.prototype.slice.call(arguments), g = h[0], _ = 0, v = 0;
			if (h.length === 3) e = h[1], t = h[2], i = g.width, a = g.height, n = i, r = a;
			else if (h.length === 5) e = h[1], t = h[2], n = h[3], r = h[4], i = g.width, a = g.height;
			else {
				if (h.length !== 9) throw Error("Invalid number of arguments passed to drawImage: " + arguments.length);
				_ = h[1], v = h[2], i = h[3], a = h[4], e = h[5], t = h[6], n = h[7], r = h[8];
			}
			s = this.__closestGroupOrSvg(), this.__currentElement;
			var y = "translate(" + e + ", " + t + ")";
			if (g instanceof o) {
				if (c = g.getSvg().cloneNode(!0), c.childNodes && c.childNodes.length > 1) {
					for (l = c.childNodes[0]; l.childNodes.length;) m = l.childNodes[0].getAttribute("id"), this.__ids[m] = m, this.__defs.appendChild(l.childNodes[0]);
					if (u = c.childNodes[1]) {
						var b, x = u.getAttribute("transform");
						b = x ? x + " " + y : y, u.setAttribute("transform", b), s.appendChild(u);
					}
				}
			} else g.nodeName !== "CANVAS" && g.nodeName !== "IMG" || (d = this.__createElement("image"), d.setAttribute("width", n), d.setAttribute("height", r), d.setAttribute("preserveAspectRatio", "none"), d.setAttribute("opacity", this.globalAlpha), (_ || v || i !== g.width || a !== g.height) && (f = this.__document.createElement("canvas"), f.width = n, f.height = r, p = f.getContext("2d"), p.drawImage(g, _, v, i, a, 0, 0, n, r), g = f), d.setAttribute("transform", y), d.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", g.nodeName === "CANVAS" ? g.toDataURL() : g.originalSrc), s.appendChild(d));
		}, o.prototype.createPattern = function(e, t) {
			var r, i = this.__document.createElementNS("http://www.w3.org/2000/svg", "pattern"), a = n(this.__ids);
			return i.setAttribute("id", a), i.setAttribute("width", e.width), i.setAttribute("height", e.height), e.nodeName === "CANVAS" || e.nodeName === "IMG" ? (r = this.__document.createElementNS("http://www.w3.org/2000/svg", "image"), r.setAttribute("width", e.width), r.setAttribute("height", e.height), r.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e.nodeName === "CANVAS" ? e.toDataURL() : e.getAttribute("src")), i.appendChild(r), this.__defs.appendChild(i)) : e instanceof o && (i.appendChild(e.__root.childNodes[1]), this.__defs.appendChild(i)), new c(i, this);
		}, o.prototype.setLineDash = function(e) {
			this.lineDash = e && e.length > 0 ? e.join(",") : null;
		}, o.prototype.drawFocusRing = function() {}, o.prototype.createImageData = function() {}, o.prototype.getImageData = function() {}, o.prototype.putImageData = function() {}, o.prototype.globalCompositeOperation = function() {}, o.prototype.setTransform = function() {}, typeof window == "object" && (window.C2S = o), typeof e.exports == "object" && (e.exports = o);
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
		var u, d, f = typeof Cd == "object" && Cd && Cd.Object === Object && Cd, p = typeof self == "object" && self && self.Object === Object && self, m = f || p || Function("return this")(), h = t && !t.nodeType && t, g = h && e && !e.nodeType && e, _ = m.QRCode;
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
				for (var i = 0; i < this.modules.length; i++) for (var a = 1 * i, o = 0; o < this.modules[i].length; o++) {
					var s = 1 * o;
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
						a < e.length && (c = (e[a] >>> i & 1) == 1), x.getMask(t, r, o - s) && (c = !c), this.modules[r][o - s][0] = c, i--, i == -1 && (a++, i = 7);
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
		], T = function() {
			return typeof CanvasRenderingContext2D < "u";
		}() ? function() {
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
				l < 4 && (l = 4, u = 4);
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
var kd = Dd("58QMB"), Ad = {}, Y = BigInt(0), jd = BigInt(1), Md = BigInt(2), Nd = BigInt(3), Pd = BigInt(8), Fd = Object.freeze({
	a: Y,
	b: BigInt(7),
	P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: jd,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), Id = (e, t) => (e + t / Md) / t, Ld = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	splitScalar(e) {
		let { n: t } = Fd, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -jd * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = Id(a * e, t), c = Id(-r * e, t), l = X(e - s * n - c * i, t), u = X(-s * r - c * a, t), d = l > o, f = u > o;
		if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalarEndo: Endomorphism failed, k=" + e);
		return {
			k1neg: d,
			k1: l,
			k2neg: f,
			k2: u
		};
	}
}, Rd = 32, zd = 32, Bd = 32, Vd = 33, Hd = 65;
function Ud(e) {
	let { a: t, b: n } = Fd;
	return X(X(X(e * e) * e) + t * e + n);
}
var Wd = Fd.a === Y, Gd = class extends Error {
	constructor(e) {
		super(e);
	}
};
function Kd(e) {
	if (!(e instanceof qd)) throw TypeError("JacobianPoint expected");
}
var qd = class e {
	constructor(e, t, n) {
		this.x = e, this.y = t, this.z = n;
	}
	static fromAffine(t) {
		if (!(t instanceof Xd)) throw TypeError("JacobianPoint#fromAffine: expected Point");
		return t.equals(Xd.ZERO) ? e.ZERO : new e(t.x, t.y, jd);
	}
	static toAffineBatch(e) {
		let t = _f(e.map((e) => e.z));
		return e.map((e, n) => e.toAffine(t[n]));
	}
	static normalizeZ(t) {
		return e.toAffineBatch(t).map(e.fromAffine);
	}
	equals(e) {
		Kd(e);
		let { x: t, y: n, z: r } = this, { x: i, y: a, z: o } = e, s = X(r * r), c = X(o * o), l = X(t * c), u = X(i * s), d = X(X(n * o) * c), f = X(X(a * r) * s);
		return l === u && d === f;
	}
	negate() {
		return new e(this.x, X(-this.y), this.z);
	}
	double() {
		let { x: t, y: n, z: r } = this, i = X(t * t), a = X(n * n), o = X(a * a), s = t + a, c = X(Md * (X(s * s) - i - o)), l = X(Nd * i), u = X(X(l * l) - Md * c), d = X(l * (c - u) - Pd * o), f = X(Md * n * r);
		return new e(u, d, f);
	}
	add(t) {
		Kd(t);
		let { x: n, y: r, z: i } = this, { x: a, y: o, z: s } = t;
		if (a === Y || o === Y) return this;
		if (n === Y || r === Y) return t;
		let c = X(i * i), l = X(s * s), u = X(n * l), d = X(a * c), f = X(X(r * s) * l), p = X(X(o * i) * c), m = X(d - u), h = X(p - f);
		if (m === Y) return h === Y ? this.double() : e.ZERO;
		let g = X(m * m), _ = X(m * g), v = X(u * g), y = X(h * h - _ - Md * v), b = X(h * (v - y) - f * _), x = X(i * s * m);
		return new e(y, b, x);
	}
	subtract(e) {
		return this.add(e.negate());
	}
	multiplyUnsafe(t) {
		let n = e.ZERO;
		if (typeof t == "bigint" && t === Y) return n;
		let r = pf(t);
		if (r === jd) return this;
		if (!Wd) {
			let e = n, t = this;
			for (; r > Y;) r & jd && (e = e.add(t)), t = t.double(), r >>= jd;
			return e;
		}
		let { k1neg: i, k1: a, k2neg: o, k2: s } = Ld.splitScalar(r), c = n, l = n, u = this;
		for (; a > Y || s > Y;) a & jd && (c = c.add(u)), s & jd && (l = l.add(u)), u = u.double(), a >>= jd, s >>= jd;
		return i && (c = c.negate()), o && (l = l.negate()), l = new e(X(l.x * Ld.beta), l.y, l.z), c.add(l);
	}
	precomputeWindow(e) {
		let t = Wd ? 128 / e + 1 : 256 / e + 1, n = [], r = this, i = r;
		for (let a = 0; a < t; a++) {
			i = r, n.push(i);
			for (let t = 1; t < 2 ** (e - 1); t++) i = i.add(r), n.push(i);
			r = i.double();
		}
		return n;
	}
	wNAF(t, n) {
		!n && this.equals(e.BASE) && (n = Xd.BASE);
		let r = n && n._WINDOW_SIZE || 1;
		if (256 % r) throw Error("Point#wNAF: Invalid precomputation window, must be power of 2");
		let i = n && Yd.get(n);
		i || (i = this.precomputeWindow(r), n && r !== 1 && (i = e.normalizeZ(i), Yd.set(n, i)));
		let a = e.ZERO, o = e.BASE, s = 1 + (Wd ? 128 / r : 256 / r), c = 2 ** (r - 1), l = BigInt(2 ** r - 1), u = 2 ** r, d = BigInt(r);
		for (let e = 0; e < s; e++) {
			let n = e * c, r = Number(t & l);
			t >>= d, r > c && (r -= u, t += jd);
			let s = n, f = n + Math.abs(r) - 1, p = e % 2 != 0, m = r < 0;
			r === 0 ? o = o.add(Jd(p, i[s])) : a = a.add(Jd(m, i[f]));
		}
		return {
			p: a,
			f: o
		};
	}
	multiply(t, n) {
		let r = pf(t), i, a;
		if (Wd) {
			let { k1neg: t, k1: o, k2neg: s, k2: c } = Ld.splitScalar(r), { p: l, f: u } = this.wNAF(o, n), { p: d, f } = this.wNAF(c, n);
			l = Jd(t, l), d = Jd(s, d), d = new e(X(d.x * Ld.beta), d.y, d.z), i = l.add(d), a = u.add(f);
		} else {
			let { p: e, f: t } = this.wNAF(r, n);
			i = e, a = t;
		}
		return e.normalizeZ([i, a])[0];
	}
	toAffine(t) {
		let { x: n, y: r, z: i } = this, a = this.equals(e.ZERO);
		t ??= a ? Pd : gf(i);
		let o = t, s = X(o * o), c = X(s * o), l = X(n * s), u = X(r * c), d = X(i * o);
		if (a) return Xd.ZERO;
		if (d !== jd) throw Error("invZ was invalid");
		return new Xd(l, u);
	}
};
qd.BASE = new qd(Fd.Gx, Fd.Gy, jd), qd.ZERO = new qd(Y, jd, Y);
function Jd(e, t) {
	let n = t.negate();
	return e ? n : t;
}
var Yd = /* @__PURE__ */ new WeakMap(), Xd = class e {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	_setWindowSize(e) {
		this._WINDOW_SIZE = e, Yd.delete(this);
	}
	hasEvenY() {
		return this.y % Md === Y;
	}
	static fromCompressedHex(t) {
		let n = t.length === 32, r = df(n ? t : t.subarray(1));
		if (!wf(r)) throw Error("Point is not on curve");
		let i = hf(Ud(r)), a = (i & jd) === jd;
		n ? a && (i = X(-i)) : (t[0] & 1) == 1 !== a && (i = X(-i));
		let o = new e(r, i);
		return o.assertValidity(), o;
	}
	static fromUncompressedHex(t) {
		let n = df(t.subarray(1, 33)), r = df(t.subarray(33, 65)), i = new e(n, r);
		return i.assertValidity(), i;
	}
	static fromHex(e) {
		let t = ff(e), n = t.length, r = t[0];
		if (n === Rd || n === Vd && (r === 2 || r === 3)) return this.fromCompressedHex(t);
		if (n === Hd && r === 4) return this.fromUncompressedHex(t);
		throw Error(`Point.fromHex: received invalid point. Expected 32-${Vd} compressed bytes or ${Hd} uncompressed bytes, not ${n}`);
	}
	static fromPrivateKey(t) {
		return e.BASE.multiply(Ef(t));
	}
	static fromSignature(t, n, r) {
		let { r: i, s: a } = Of(n);
		if (![
			0,
			1,
			2,
			3
		].includes(r)) throw Error("Cannot recover: invalid recovery bit");
		let o = yf(ff(t)), { n: s } = Fd, c = r === 2 || r === 3 ? i + s : i, l = gf(c, s), u = X(-o * l, s), d = X(a * l, s), f = r & 1 ? "03" : "02", p = e.fromHex(f + of(c)), m = e.BASE.multiplyAndAddUnsafe(p, u, d);
		if (!m) throw Error("Cannot recover signature: point at infinify");
		return m.assertValidity(), m;
	}
	toRawBytes(e = !1) {
		return uf(this.toHex(e));
	}
	toHex(e = !1) {
		let t = of(this.x);
		return e ? `${this.hasEvenY() ? "02" : "03"}${t}` : `04${t}${of(this.y)}`;
	}
	toHexX() {
		return this.toHex(!0).slice(2);
	}
	toRawX() {
		return this.toRawBytes(!0).slice(1);
	}
	assertValidity() {
		let { x: e, y: t } = this;
		if (!wf(e) || !wf(t) || X(X(t * t) - Ud(e)) !== Y) throw Error("Point is not on elliptic curve");
	}
	equals(e) {
		return this.x === e.x && this.y === e.y;
	}
	negate() {
		return new e(this.x, X(-this.y));
	}
	double() {
		return qd.fromAffine(this).double().toAffine();
	}
	add(e) {
		return qd.fromAffine(this).add(qd.fromAffine(e)).toAffine();
	}
	subtract(e) {
		return this.add(e.negate());
	}
	multiply(e) {
		return qd.fromAffine(this).multiply(e, this).toAffine();
	}
	multiplyAndAddUnsafe(t, n, r) {
		let i = qd.fromAffine(this), a = n === Y || n === jd || this !== e.BASE ? i.multiplyUnsafe(n) : i.multiply(n), o = qd.fromAffine(t).multiplyUnsafe(r), s = a.add(o);
		return s.equals(qd.ZERO) ? void 0 : s.toAffine();
	}
};
Xd.BASE = new Xd(Fd.Gx, Fd.Gy), Xd.ZERO = new Xd(Y, Y);
function Zd(e) {
	return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function Qd(e) {
	if (e.length < 2 || e[0] !== 2) throw Error(`Invalid signature integer tag: ${rf(e)}`);
	let t = e[1], n = e.subarray(2, t + 2);
	if (!t || n.length !== t) throw Error("Invalid signature integer: wrong length");
	if (n[0] === 0 && n[1] <= 127) throw Error("Invalid signature integer: trailing length");
	return {
		data: df(n),
		left: e.subarray(t + 2)
	};
}
function $d(e) {
	if (e.length < 2 || e[0] != 48) throw Error(`Invalid signature tag: ${rf(e)}`);
	if (e[1] !== e.length - 2) throw Error("Invalid signature: incorrect length");
	let { data: t, left: n } = Qd(e.subarray(2)), { data: r, left: i } = Qd(n);
	if (i.length) throw Error(`Invalid signature: left bytes after parsing: ${rf(i)}`);
	return {
		r: t,
		s: r
	};
}
var ef = class e {
	constructor(e, t) {
		this.r = e, this.s = t, this.assertValidity();
	}
	static fromCompact(t) {
		let n = t instanceof Uint8Array, r = "Signature.fromCompact";
		if (typeof t != "string" && !n) throw TypeError(`${r}: Expected string or Uint8Array`);
		let i = n ? rf(t) : t;
		if (i.length !== 128) throw Error(`${r}: Expected 64-byte hex`);
		return new e(lf(i.slice(0, 64)), lf(i.slice(64, 128)));
	}
	static fromDER(t) {
		let n = t instanceof Uint8Array;
		if (typeof t != "string" && !n) throw TypeError("Signature.fromDER: Expected string or Uint8Array");
		let { r, s: i } = $d(n ? t : uf(t));
		return new e(r, i);
	}
	static fromHex(e) {
		return this.fromDER(e);
	}
	assertValidity() {
		let { r: e, s: t } = this;
		if (!Cf(e)) throw Error("Invalid Signature: r must be 0 < r < n");
		if (!Cf(t)) throw Error("Invalid Signature: s must be 0 < s < n");
	}
	hasHighS() {
		let e = Fd.n >> jd;
		return this.s > e;
	}
	normalizeS() {
		return this.hasHighS() ? new e(this.r, X(-this.s, Fd.n)) : this;
	}
	toDERRawBytes() {
		return uf(this.toDERHex());
	}
	toDERHex() {
		let e = Zd(cf(this.s)), t = Zd(cf(this.r)), n = e.length / 2, r = t.length / 2, i = cf(n), a = cf(r);
		return `30${cf(r + n + 4)}02${a}${t}02${i}${e}`;
	}
	toRawBytes() {
		return this.toDERRawBytes();
	}
	toHex() {
		return this.toDERHex();
	}
	toCompactRawBytes() {
		return uf(this.toCompactHex());
	}
	toCompactHex() {
		return of(this.r) + of(this.s);
	}
};
function tf(...e) {
	if (!e.every((e) => e instanceof Uint8Array)) throw Error("Uint8Array list expected");
	if (e.length === 1) return e[0];
	let t = e.reduce((e, t) => e + t.length, 0), n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var nf = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function rf(e) {
	if (!(e instanceof Uint8Array)) throw Error("Expected Uint8Array");
	let t = "";
	for (let n = 0; n < e.length; n++) t += nf[e[n]];
	return t;
}
var af = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function of(e) {
	if (typeof e != "bigint") throw Error("Expected bigint");
	if (!(Y <= e && e < af)) throw Error("Expected number 0 <= n < 2^256");
	return e.toString(16).padStart(64, "0");
}
function sf(e) {
	let t = uf(of(e));
	if (t.length !== 32) throw Error("Error: expected 32 bytes");
	return t;
}
function cf(e) {
	let t = e.toString(16);
	return t.length & 1 ? `0${t}` : t;
}
function lf(e) {
	if (typeof e != "string") throw TypeError("hexToNumber: expected string, got " + typeof e);
	return BigInt(`0x${e}`);
}
function uf(e) {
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
function df(e) {
	return lf(rf(e));
}
function ff(e) {
	return e instanceof Uint8Array ? Uint8Array.from(e) : uf(e);
}
function pf(e) {
	if (typeof e == "number" && Number.isSafeInteger(e) && e > 0) return BigInt(e);
	if (typeof e == "bigint" && Cf(e)) return e;
	throw TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function X(e, t = Fd.P) {
	let n = e % t;
	return n >= Y ? n : t + n;
}
function mf(e, t) {
	let { P: n } = Fd, r = e;
	for (; t-- > Y;) r *= r, r %= n;
	return r;
}
function hf(e) {
	let { P: t } = Fd, n = BigInt(6), r = BigInt(11), i = BigInt(22), a = BigInt(23), o = BigInt(44), s = BigInt(88), c = e * e * e % t, l = c * c * e % t, u = mf(mf(mf(l, Nd) * l % t, Nd) * l % t, Md) * c % t, d = mf(u, r) * u % t, f = mf(d, i) * d % t, p = mf(f, o) * f % t, m = mf(mf(mf(mf(mf(mf(p, s) * p % t, o) * f % t, Nd) * l % t, a) * d % t, n) * c % t, Md);
	if (m * m % t !== e) throw Error("Cannot find square root");
	return m;
}
function gf(e, t = Fd.P) {
	if (e === Y || t <= Y) throw Error(`invert: expected positive integers, got n=${e} mod=${t}`);
	let n = X(e, t), r = t, i = Y, a = jd, o = jd, s = Y;
	for (; n !== Y;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== jd) throw Error("invert: does not exist");
	return X(i, t);
}
function _f(e, t = Fd.P) {
	let n = Array(e.length), r = gf(e.reduce((e, r, i) => r === Y ? e : (n[i] = e, X(e * r, t)), jd), t);
	return e.reduceRight((e, r, i) => r === Y ? e : (n[i] = X(e * n[i], t), X(e * r, t)), r), n;
}
function vf(e) {
	let t = e.length * 8 - 256, n = df(e);
	return t > 0 ? n >> BigInt(t) : n;
}
function yf(e, t = !1) {
	let n = vf(e);
	if (t) return n;
	let { n: r } = Fd;
	return n >= r ? n - r : n;
}
var bf, xf, Sf = class {
	constructor(e, t) {
		if (this.hashLen = e, this.qByteLen = t, typeof e != "number" || e < 2) throw Error("hashLen must be a number");
		if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
		this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
	}
	hmac(...e) {
		return Z.hmacSha256(this.k, ...e);
	}
	hmacSync(...e) {
		return xf(this.k, ...e);
	}
	checkSync() {
		if (typeof xf != "function") throw new Gd("hmacSha256Sync needs to be set");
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
		return tf(...t);
	}
	generateSync() {
		this.checkSync(), this.incr();
		let e = 0, t = [];
		for (; e < this.qByteLen;) {
			this.v = this.hmacSync(this.v);
			let n = this.v.slice();
			t.push(n), e += this.v.length;
		}
		return tf(...t);
	}
};
function Cf(e) {
	return Y < e && e < Fd.n;
}
function wf(e) {
	return Y < e && e < Fd.P;
}
function Tf(e, t, n, r = !0) {
	let { n: i } = Fd, a = yf(e, !0);
	if (!Cf(a)) return;
	let o = gf(a, i), s = Xd.BASE.multiply(a), c = X(s.x, i);
	if (c === Y) return;
	let l = X(o * X(t + n * c, i), i);
	if (l === Y) return;
	let u = new ef(c, l), d = (s.x === u.r ? 0 : 2) | Number(s.y & jd);
	return r && u.hasHighS() && (u = u.normalizeS(), d ^= 1), {
		sig: u,
		recovery: d
	};
}
function Ef(e) {
	let t;
	if (typeof e == "bigint") t = e;
	else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0) t = BigInt(e);
	else if (typeof e == "string") {
		if (e.length !== 64) throw Error("Expected 32 bytes of private key");
		t = lf(e);
	} else if (e instanceof Uint8Array) {
		if (e.length !== zd) throw Error("Expected 32 bytes of private key");
		t = df(e);
	} else throw TypeError("Expected valid private key");
	if (!Cf(t)) throw Error("Expected private key: 0 < key < n");
	return t;
}
function Df(e) {
	return e instanceof Xd ? (e.assertValidity(), e) : Xd.fromHex(e);
}
function Of(e) {
	if (e instanceof ef) return e.assertValidity(), e;
	try {
		return ef.fromDER(e);
	} catch {
		return ef.fromCompact(e);
	}
}
function kf(e, t = !1) {
	return Xd.fromPrivateKey(e).toRawBytes(t);
}
function Af(e) {
	let t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
	return t ? r === Vd || r === Hd : n ? r === 66 || r === 130 : e instanceof Xd;
}
function jf(e, t, n = !1) {
	if (Af(e)) throw TypeError("getSharedSecret: first arg must be private key");
	if (!Af(t)) throw TypeError("getSharedSecret: second arg must be public key");
	let r = Df(t);
	return r.assertValidity(), r.multiply(Ef(e)).toRawBytes(n);
}
function Mf(e) {
	return df(e.length > Rd ? e.slice(0, Rd) : e);
}
function Nf(e) {
	let t = Mf(e), n = X(t, Fd.n);
	return Pf(n < Y ? t : n);
}
function Pf(e) {
	return sf(e);
}
function Ff(e, t, n) {
	if (e == null) throw Error(`sign: expected valid message hash, not "${e}"`);
	let r = ff(e), i = Ef(t), a = [Pf(i), Nf(r)];
	if (n != null) {
		n === !0 && (n = Z.randomBytes(Rd));
		let e = ff(n);
		if (e.length !== Rd) throw Error(`sign: Expected ${Rd} bytes of extra data`);
		a.push(e);
	}
	return {
		seed: tf(...a),
		m: Mf(r),
		d: i
	};
}
function If(e, t) {
	let { sig: n, recovery: r } = e, { der: i, recovered: a } = Object.assign({
		canonical: !0,
		der: !0
	}, t), o = i ? n.toDERRawBytes() : n.toCompactRawBytes();
	return a ? [o, r] : o;
}
function Lf(e, t, n = {}) {
	let { seed: r, m: i, d: a } = Ff(e, t, n.extraEntropy), o = new Sf(Bd, zd);
	o.reseedSync(r);
	let s;
	for (; !(s = Tf(o.generateSync(), i, a, n.canonical));) o.reseedSync();
	return If(s, n);
}
var Rf = { strict: !0 };
function zf(e, t, n, r = Rf) {
	let i;
	try {
		i = Of(e), t = ff(t);
	} catch {
		return !1;
	}
	let { r: a, s: o } = i;
	if (r.strict && i.hasHighS()) return !1;
	let s = yf(t), c;
	try {
		c = Df(n);
	} catch {
		return !1;
	}
	let { n: l } = Fd, u = gf(o, l), d = X(s * u, l), f = X(a * u, l), p = Xd.BASE.multiplyAndAddUnsafe(c, d, f);
	return p ? X(p.x, l) === a : !1;
}
function Bf(e) {
	return X(df(e), Fd.n);
}
var Vf = class e {
	constructor(e, t) {
		this.r = e, this.s = t, this.assertValidity();
	}
	static fromHex(t) {
		let n = ff(t);
		if (n.length !== 64) throw TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
		let r = df(n.subarray(0, 32)), i = df(n.subarray(32, 64));
		return new e(r, i);
	}
	assertValidity() {
		let { r: e, s: t } = this;
		if (!wf(e) || !Cf(t)) throw Error("Invalid signature");
	}
	toHex() {
		return of(this.r) + of(this.s);
	}
	toRawBytes() {
		return uf(this.toHex());
	}
};
function Hf(e) {
	return Xd.fromPrivateKey(e).toRawX();
}
var Uf = class {
	constructor(e, t, n = Z.randomBytes()) {
		if (e == null) throw TypeError(`sign: Expected valid message, not "${e}"`);
		this.m = ff(e);
		let { x: r, scalar: i } = this.getScalar(Ef(t));
		if (this.px = r, this.d = i, this.rand = ff(n), this.rand.length !== 32) throw TypeError("sign: Expected 32 bytes of aux randomness");
	}
	getScalar(e) {
		let t = Xd.fromPrivateKey(e);
		return {
			point: t,
			scalar: t.hasEvenY() ? e : Fd.n - e,
			x: t.toRawX()
		};
	}
	initNonce(e, t) {
		return sf(e ^ df(t));
	}
	finalizeNonce(e) {
		let t = X(df(e), Fd.n);
		if (t === Y) throw Error("sign: Creation of signature failed. k is zero");
		let { point: n, x: r, scalar: i } = this.getScalar(t);
		return {
			R: n,
			rx: r,
			k: i
		};
	}
	finalizeSig(e, t, n, r) {
		return new Vf(e.x, X(t + n * r, Fd.n)).toRawBytes();
	}
	error() {
		throw Error("sign: Invalid signature produced");
	}
	async calc() {
		let { m: e, d: t, px: n, rand: r } = this, i = Z.taggedHash, a = this.initNonce(t, await i(Qf.aux, r)), { R: o, rx: s, k: c } = this.finalizeNonce(await i(Qf.nonce, a, n, e)), l = Bf(await i(Qf.challenge, s, n, e)), u = this.finalizeSig(o, c, l, t);
		return await Jf(u, e, n) || this.error(), u;
	}
	calcSync() {
		let { m: e, d: t, px: n, rand: r } = this, i = Z.taggedHashSync, a = this.initNonce(t, i(Qf.aux, r)), { R: o, rx: s, k: c } = this.finalizeNonce(i(Qf.nonce, a, n, e)), l = Bf(i(Qf.challenge, s, n, e)), u = this.finalizeSig(o, c, l, t);
		return Yf(u, e, n) || this.error(), u;
	}
};
async function Wf(e, t, n) {
	return new Uf(e, t, n).calc();
}
function Gf(e, t, n) {
	return new Uf(e, t, n).calcSync();
}
function Kf(e, t, n) {
	let r = e instanceof Vf, i = r ? e : Vf.fromHex(e);
	return r && i.assertValidity(), {
		...i,
		m: ff(t),
		P: Df(n)
	};
}
function qf(e, t, n, r) {
	let i = Xd.BASE.multiplyAndAddUnsafe(t, Ef(n), X(-r, Fd.n));
	return !(!i || !i.hasEvenY() || i.x !== e);
}
async function Jf(e, t, n) {
	try {
		let { r, s: i, m: a, P: o } = Kf(e, t, n);
		return qf(r, o, i, Bf(await Z.taggedHash(Qf.challenge, sf(r), o.toRawX(), a)));
	} catch {
		return !1;
	}
}
function Yf(e, t, n) {
	try {
		let { r, s: i, m: a, P: o } = Kf(e, t, n);
		return qf(r, o, i, Bf(Z.taggedHashSync(Qf.challenge, sf(r), o.toRawX(), a)));
	} catch (e) {
		if (e instanceof Gd) throw e;
		return !1;
	}
}
var Xf = {
	Signature: Vf,
	getPublicKey: Hf,
	sign: Wf,
	verify: Jf,
	signSync: Gf,
	verifySync: Yf
};
Xd.BASE._setWindowSize(8);
var Zf = {
	node: Ad,
	web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Qf = {
	challenge: "BIP0340/challenge",
	aux: "BIP0340/aux",
	nonce: "BIP0340/nonce"
}, $f = {}, Z = {
	bytesToHex: rf,
	hexToBytes: uf,
	concatBytes: tf,
	mod: X,
	invert: gf,
	isValidPrivateKey(e) {
		try {
			return Ef(e), !0;
		} catch {
			return !1;
		}
	},
	_bigintTo32Bytes: sf,
	_normalizePrivateKey: Ef,
	hashToPrivateKey: (e) => {
		if (e = ff(e), e.length < 40 || e.length > 1024) throw Error("Expected valid bytes of private key as per FIPS 186");
		return sf(X(df(e), Fd.n - jd) + jd);
	},
	randomBytes: (e = 32) => {
		if (Zf.web) return Zf.web.getRandomValues(new Uint8Array(e));
		if (Zf.node) {
			let { randomBytes: t } = Zf.node;
			return Uint8Array.from(t(e));
		}
		throw Error("The environment doesn't have randomBytes function");
	},
	randomPrivateKey: () => Z.hashToPrivateKey(Z.randomBytes(40)),
	precompute(e = 8, t = Xd.BASE) {
		let n = t === Xd.BASE ? t : new Xd(t.x, t.y);
		return n._setWindowSize(e), n.multiply(Nd), n;
	},
	sha256: async (...e) => {
		if (Zf.web) {
			let t = await Zf.web.subtle.digest("SHA-256", tf(...e));
			return new Uint8Array(t);
		}
		if (Zf.node) {
			let { createHash: t } = Zf.node, n = t("sha256");
			return e.forEach((e) => n.update(e)), Uint8Array.from(n.digest());
		}
		throw Error("The environment doesn't have sha256 function");
	},
	hmacSha256: async (e, ...t) => {
		if (Zf.web) {
			let n = await Zf.web.subtle.importKey("raw", e, {
				name: "HMAC",
				hash: { name: "SHA-256" }
			}, !1, ["sign"]), r = tf(...t), i = await Zf.web.subtle.sign("HMAC", n, r);
			return new Uint8Array(i);
		}
		if (Zf.node) {
			let { createHmac: n } = Zf.node, r = n("sha256", e);
			return t.forEach((e) => r.update(e)), Uint8Array.from(r.digest());
		}
		throw Error("The environment doesn't have hmac-sha256 function");
	},
	sha256Sync: void 0,
	hmacSha256Sync: void 0,
	taggedHash: async (e, ...t) => {
		let n = $f[e];
		if (n === void 0) {
			let t = await Z.sha256(Uint8Array.from(e, (e) => e.charCodeAt(0)));
			n = tf(t, t), $f[e] = n;
		}
		return Z.sha256(n, ...t);
	},
	taggedHashSync: (e, ...t) => {
		if (typeof bf != "function") throw new Gd("sha256Sync is undefined, you need to set it");
		let n = $f[e];
		if (n === void 0) {
			let t = bf(Uint8Array.from(e, (e) => e.charCodeAt(0)));
			n = tf(t, t), $f[e] = n;
		}
		return bf(n, ...t);
	},
	_JacobianPoint: qd
};
Object.defineProperties(Z, {
	sha256Sync: {
		configurable: !1,
		get() {
			return bf;
		},
		set(e) {
			bf ||= e;
		}
	},
	hmacSha256Sync: {
		configurable: !1,
		get() {
			return xf;
		},
		set(e) {
			xf ||= e;
		}
	}
});
var ep = {};
Object.defineProperty(ep, "__esModule", { value: !0 }), ep.sha224 = ep.sha256 = void 0;
var tp = {};
Object.defineProperty(tp, "__esModule", { value: !0 }), tp.SHA2 = void 0;
var np = {};
Object.defineProperty(np, "__esModule", { value: !0 }), np.output = np.exists = np.hash = np.bytes = np.bool = np.number = void 0;
function rp(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error(`Wrong positive integer: ${e}`);
}
np.number = rp;
function ip(e) {
	if (typeof e != "boolean") throw Error(`Expected boolean, not ${e}`);
}
np.bool = ip;
function ap(e, ...t) {
	if (!(e instanceof Uint8Array)) throw TypeError("Expected Uint8Array");
	if (t.length > 0 && !t.includes(e.length)) throw TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
np.bytes = ap;
function op(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
	rp(e.outputLen), rp(e.blockLen);
}
np.hash = op;
function sp(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
np.exists = sp;
function cp(e, t) {
	ap(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
np.output = cp, np.default = {
	number: rp,
	bool: ip,
	bytes: ap,
	hash: op,
	exists: sp,
	output: cp
};
var Q = {};
Object.defineProperty(Q, "__esModule", { value: !0 }), Q.randomBytes = Q.wrapConstructorWithOpts = Q.wrapConstructor = Q.checkOpts = Q.Hash = Q.concatBytes = Q.toBytes = Q.utf8ToBytes = Q.asyncLoop = Q.nextTick = Q.hexToBytes = Q.bytesToHex = Q.isLE = Q.rotr = Q.createView = Q.u32 = Q.u8 = void 0;
var lp = {};
if (Object.defineProperty(lp, "__esModule", { value: !0 }), lp.crypto = void 0, lp.crypto = {
	node: void 0,
	web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Q.u8 = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength), Q.u32 = (e) => new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)), Q.createView = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Q.rotr = (e, t) => e << 32 - t | e >>> t, Q.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, !Q.isLE) throw Error("Non little-endian hardware is not supported");
var up = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function dp(e) {
	if (!(e instanceof Uint8Array)) throw Error("Uint8Array expected");
	let t = "";
	for (let n = 0; n < e.length; n++) t += up[e[n]];
	return t;
}
Q.bytesToHex = dp;
function fp(e) {
	if (typeof e != "string") throw TypeError("hexToBytes: expected string, got " + typeof e);
	if (e.length % 2) throw Error("hexToBytes: received invalid unpadded hex");
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < t.length; n++) {
		let r = n * 2, i = e.slice(r, r + 2), a = Number.parseInt(i, 16);
		if (Number.isNaN(a) || a < 0) throw Error("Invalid byte sequence");
		t[n] = a;
	}
	return t;
}
Q.hexToBytes = fp, Q.nextTick = async () => {};
async function pp(e, t, n) {
	let r = Date.now();
	for (let i = 0; i < e; i++) {
		n(i);
		let e = Date.now() - r;
		e >= 0 && e < t || (await (0, Q.nextTick)(), r += e);
	}
}
Q.asyncLoop = pp;
function mp(e) {
	if (typeof e != "string") throw TypeError(`utf8ToBytes expected string, got ${typeof e}`);
	return new TextEncoder().encode(e);
}
Q.utf8ToBytes = mp;
function hp(e) {
	if (typeof e == "string" && (e = mp(e)), !(e instanceof Uint8Array)) throw TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
	return e;
}
Q.toBytes = hp;
function gp(...e) {
	if (!e.every((e) => e instanceof Uint8Array)) throw Error("Uint8Array list expected");
	if (e.length === 1) return e[0];
	let t = e.reduce((e, t) => e + t.length, 0), n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
Q.concatBytes = gp, Q.Hash = class {
	clone() {
		return this._cloneInto();
	}
};
var _p = (e) => Object.prototype.toString.call(e) === "[object Object]" && e.constructor === Object;
function vp(e, t) {
	if (t !== void 0 && (typeof t != "object" || !_p(t))) throw TypeError("Options should be object or undefined");
	return Object.assign(e, t);
}
Q.checkOpts = vp;
function yp(e) {
	let t = (t) => e().update(hp(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
Q.wrapConstructor = yp;
function bp(e) {
	let t = (t, n) => e(n).update(hp(t)).digest(), n = e({});
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}
Q.wrapConstructorWithOpts = bp;
function xp(e = 32) {
	if (lp.crypto.web) return lp.crypto.web.getRandomValues(new Uint8Array(e));
	if (lp.crypto.node) return new Uint8Array(lp.crypto.node.randomBytes(e).buffer);
	throw Error("The environment doesn't have randomBytes function");
}
Q.randomBytes = xp;
function Sp(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(4294967295), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
tp.SHA2 = class extends Q.Hash {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = (0, Q.createView)(this.buffer);
	}
	update(e) {
		np.default.exists(this);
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
		np.default.exists(this), np.default.output(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		Sp(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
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
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
};
var Cp = (e, t, n) => e & t ^ ~e & n, wp = (e, t, n) => e & t ^ e & n ^ t & n, Tp = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]), Ep = new Uint32Array([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]), Dp = /* @__PURE__ */ new Uint32Array(64), Op = class extends tp.SHA2 {
	constructor() {
		super(64, 32, 8, !1), this.A = Ep[0] | 0, this.B = Ep[1] | 0, this.C = Ep[2] | 0, this.D = Ep[3] | 0, this.E = Ep[4] | 0, this.F = Ep[5] | 0, this.G = Ep[6] | 0, this.H = Ep[7] | 0;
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
		for (let n = 0; n < 16; n++, t += 4) Dp[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = Dp[e - 15], n = Dp[e - 2], r = (0, Q.rotr)(t, 7) ^ (0, Q.rotr)(t, 18) ^ t >>> 3, i = (0, Q.rotr)(n, 17) ^ (0, Q.rotr)(n, 19) ^ n >>> 10;
			Dp[e] = i + Dp[e - 7] + r + Dp[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = (0, Q.rotr)(o, 6) ^ (0, Q.rotr)(o, 11) ^ (0, Q.rotr)(o, 25), u = l + t + Cp(o, s, c) + Tp[e] + Dp[e] | 0, d = ((0, Q.rotr)(n, 2) ^ (0, Q.rotr)(n, 13) ^ (0, Q.rotr)(n, 22)) + wp(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		Dp.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, kp = class extends Op {
	constructor() {
		super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
	}
};
ep.sha256 = (0, Q.wrapConstructor)(() => new Op()), ep.sha224 = (0, Q.wrapConstructor)(() => new kp());
function Ap(e) {
	if (!Number.isSafeInteger(e)) throw Error(`Wrong integer: ${e}`);
}
function jp(...e) {
	let t = (e, t) => (n) => e(t(n));
	return {
		encode: Array.from(e).reverse().reduce((e, n) => e ? t(e, n.encode) : n.encode, void 0),
		decode: e.reduce((e, n) => e ? t(e, n.decode) : n.decode, void 0)
	};
}
function Mp(e) {
	return {
		encode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("alphabet.encode input should be an array of numbers");
			return t.map((t) => {
				if (Ap(t), t < 0 || t >= e.length) throw Error(`Digit index outside alphabet: ${t} (alphabet: ${e.length})`);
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
function Np(e = "") {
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
function Pp(e, t = "=") {
	if (Ap(e), typeof t != "string") throw Error("padding chr should be string");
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
function Fp(e) {
	if (typeof e != "function") throw Error("normalize fn should be function");
	return {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
function Ip(e, t, n) {
	if (t < 2) throw Error(`convertRadix: wrong from=${t}, base cannot be less than 2`);
	if (n < 2) throw Error(`convertRadix: wrong to=${n}, base cannot be less than 2`);
	if (!Array.isArray(e)) throw Error("convertRadix: data should be array");
	if (!e.length) return [];
	let r = 0, i = [], a = Array.from(e);
	for (a.forEach((e) => {
		if (Ap(e), e < 0 || e >= t) throw Error(`Wrong integer: ${e}`);
	});;) {
		let e = 0, o = !0;
		for (let i = r; i < a.length; i++) {
			let s = a[i], c = t * e + s;
			if (!Number.isSafeInteger(c) || t * e / t !== e || c - s !== t * e || (e = c % n, a[i] = Math.floor(c / n), !Number.isSafeInteger(a[i]) || a[i] * n + e !== c)) throw Error("convertRadix: carry overflow");
			if (o) a[i] ? o = !1 : r = i;
			else continue;
		}
		if (i.push(e), o) break;
	}
	for (let t = 0; t < e.length - 1 && e[t] === 0; t++) i.push(0);
	return i.reverse();
}
var Lp = (e, t) => t ? Lp(t, e % t) : e, Rp = (e, t) => e + (t - Lp(e, t));
function zp(e, t, n, r) {
	if (!Array.isArray(e)) throw Error("convertRadix2: data should be array");
	if (t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (Rp(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${Rp(t, n)}`);
	let i = 0, a = 0, o = 2 ** n - 1, s = [];
	for (let r of e) {
		if (Ap(r), r >= 2 ** t) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) s.push((i >> a - n & o) >>> 0);
		i &= 2 ** a - 1;
	}
	if (i = i << n - a & o, !r && a >= t) throw Error("Excess padding");
	if (!r && i) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && s.push(i >>> 0), s;
}
function Bp(e) {
	return Ap(e), {
		encode: (t) => {
			if (!(t instanceof Uint8Array)) throw Error("radix.encode input should be Uint8Array");
			return Ip(Array.from(t), 256, e);
		},
		decode: (t) => {
			if (!Array.isArray(t) || t.length && typeof t[0] != "number") throw Error("radix.decode input should be array of strings");
			return Uint8Array.from(Ip(t, e, 256));
		}
	};
}
function Vp(e, t = !1) {
	if (Ap(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (Rp(8, e) > 32 || Rp(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!(n instanceof Uint8Array)) throw Error("radix2.encode input should be Uint8Array");
			return zp(Array.from(n), 8, e, !t);
		},
		decode: (n) => {
			if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error("radix2.decode input should be array of strings");
			return Uint8Array.from(zp(n, e, 8, t));
		}
	};
}
function Hp(e) {
	if (typeof e != "function") throw Error("unsafeWrapper fn should be function");
	return function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
function Up(e, t) {
	if (Ap(e), typeof t != "function") throw Error("checksum fn should be function");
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
var Wp = {
	alphabet: Mp,
	chain: jp,
	checksum: Up,
	radix: Bp,
	radix2: Vp,
	join: Np,
	padding: Pp
}, Gp = jp(Vp(4), Mp("0123456789ABCDEF"), Np("")), Kp = jp(Vp(5), Mp("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), Pp(5), Np(""));
jp(Vp(5), Mp("0123456789ABCDEFGHIJKLMNOPQRSTUV"), Pp(5), Np("")), jp(Vp(5), Mp("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), Np(""), Fp((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")));
var qp = jp(Vp(6), Mp("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), Pp(6), Np("")), Jp = jp(Vp(6), Mp("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), Pp(6), Np("")), Yp = (e) => jp(Bp(58), Mp(e), Np("")), Xp = Yp("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz");
Yp("123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"), Yp("rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz");
var Zp = [
	0,
	2,
	3,
	5,
	6,
	7,
	9,
	10,
	11
], Qp = {
	encode(e) {
		let t = "";
		for (let n = 0; n < e.length; n += 8) {
			let r = e.subarray(n, n + 8);
			t += Xp.encode(r).padStart(Zp[r.length], "1");
		}
		return t;
	},
	decode(e) {
		let t = [];
		for (let n = 0; n < e.length; n += 11) {
			let r = e.slice(n, n + 11), i = Zp.indexOf(r.length), a = Xp.decode(r);
			for (let e = 0; e < a.length - i; e++) if (a[e] !== 0) throw Error("base58xmr: wrong padding");
			t = t.concat(Array.from(a.slice(a.length - i)));
		}
		return Uint8Array.from(t);
	}
}, $p = (e) => jp(Up(4, (t) => e(e(t))), Xp), em = jp(Mp("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), Np("")), tm = [
	996825010,
	642813549,
	513874426,
	1027748829,
	705979059
];
function nm(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < tm.length; e++) (t >> e & 1) == 1 && (n ^= tm[e]);
	return n;
}
function rm(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = nm(i) ^ n >> 5;
	}
	i = nm(i);
	for (let t = 0; t < r; t++) i = nm(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = nm(i) ^ e;
	for (let e = 0; e < 6; e++) i = nm(i);
	return i ^= n, em.encode(zp([i % 2 ** 30], 30, 5, !1));
}
function im(e) {
	let t = e === "bech32" ? 1 : 734539939, n = Vp(5), r = n.decode, i = n.encode, a = Hp(r);
	function o(e, n, r = 90) {
		if (typeof e != "string") throw Error(`bech32.encode prefix should be string, not ${typeof e}`);
		if (!Array.isArray(n) || n.length && typeof n[0] != "number") throw Error(`bech32.encode words should be array of numbers, not ${typeof n}`);
		let i = e.length + 7 + n.length;
		if (r !== !1 && i > r) throw TypeError(`Length ${i} exceeds limit ${r}`);
		return e = e.toLowerCase(), `${e}1${em.encode(n)}${rm(e, n, t)}`;
	}
	function s(e, n = 90) {
		if (typeof e != "string") throw Error(`bech32.decode input should be string, not ${typeof e}`);
		if (e.length < 8 || n !== !1 && e.length > n) throw TypeError(`Wrong string length: ${e.length} (${e}). Expected (8..${n})`);
		let r = e.toLowerCase();
		if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		e = r;
		let i = e.lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let a = e.slice(0, i), o = e.slice(i + 1);
		if (o.length < 6) throw Error("Data must be at least 6 characters long");
		let s = em.decode(o).slice(0, -6), c = rm(a, s, t);
		if (!o.endsWith(c)) throw Error(`Invalid checksum in ${e}: expected "${c}"`);
		return {
			prefix: a,
			words: s
		};
	}
	let c = Hp(s);
	function l(e) {
		let { prefix: t, words: n } = s(e, !1);
		return {
			prefix: t,
			words: n,
			bytes: r(n)
		};
	}
	return {
		encode: o,
		decode: s,
		decodeToBytes: l,
		decodeUnsafe: c,
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var am = im("bech32");
im("bech32m");
var om = {
	utf8: {
		encode: (e) => new TextDecoder().decode(e),
		decode: (e) => new TextEncoder().encode(e)
	},
	hex: jp(Vp(4), Mp("0123456789abcdef"), Np(""), Fp((e) => {
		if (typeof e != "string" || e.length % 2) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
		return e.toLowerCase();
	})),
	base16: Gp,
	base32: Kp,
	base64: qp,
	base64url: Jp,
	base58: Xp,
	base58xmr: Qp
};
`${Object.keys(om).join(", ")}`;
var sm = {};
Object.defineProperty(sm, "__esModule", { value: !0 }), sm.wordlist = void 0, sm.wordlist = "abandon\nability\nable\nabout\nabove\nabsent\nabsorb\nabstract\nabsurd\nabuse\naccess\naccident\naccount\naccuse\nachieve\nacid\nacoustic\nacquire\nacross\nact\naction\nactor\nactress\nactual\nadapt\nadd\naddict\naddress\nadjust\nadmit\nadult\nadvance\nadvice\naerobic\naffair\nafford\nafraid\nagain\nage\nagent\nagree\nahead\naim\nair\nairport\naisle\nalarm\nalbum\nalcohol\nalert\nalien\nall\nalley\nallow\nalmost\nalone\nalpha\nalready\nalso\nalter\nalways\namateur\namazing\namong\namount\namused\nanalyst\nanchor\nancient\nanger\nangle\nangry\nanimal\nankle\nannounce\nannual\nanother\nanswer\nantenna\nantique\nanxiety\nany\napart\napology\nappear\napple\napprove\napril\narch\narctic\narea\narena\nargue\narm\narmed\narmor\narmy\naround\narrange\narrest\narrive\narrow\nart\nartefact\nartist\nartwork\nask\naspect\nassault\nasset\nassist\nassume\nasthma\nathlete\natom\nattack\nattend\nattitude\nattract\nauction\naudit\naugust\naunt\nauthor\nauto\nautumn\naverage\navocado\navoid\nawake\naware\naway\nawesome\nawful\nawkward\naxis\nbaby\nbachelor\nbacon\nbadge\nbag\nbalance\nbalcony\nball\nbamboo\nbanana\nbanner\nbar\nbarely\nbargain\nbarrel\nbase\nbasic\nbasket\nbattle\nbeach\nbean\nbeauty\nbecause\nbecome\nbeef\nbefore\nbegin\nbehave\nbehind\nbelieve\nbelow\nbelt\nbench\nbenefit\nbest\nbetray\nbetter\nbetween\nbeyond\nbicycle\nbid\nbike\nbind\nbiology\nbird\nbirth\nbitter\nblack\nblade\nblame\nblanket\nblast\nbleak\nbless\nblind\nblood\nblossom\nblouse\nblue\nblur\nblush\nboard\nboat\nbody\nboil\nbomb\nbone\nbonus\nbook\nboost\nborder\nboring\nborrow\nboss\nbottom\nbounce\nbox\nboy\nbracket\nbrain\nbrand\nbrass\nbrave\nbread\nbreeze\nbrick\nbridge\nbrief\nbright\nbring\nbrisk\nbroccoli\nbroken\nbronze\nbroom\nbrother\nbrown\nbrush\nbubble\nbuddy\nbudget\nbuffalo\nbuild\nbulb\nbulk\nbullet\nbundle\nbunker\nburden\nburger\nburst\nbus\nbusiness\nbusy\nbutter\nbuyer\nbuzz\ncabbage\ncabin\ncable\ncactus\ncage\ncake\ncall\ncalm\ncamera\ncamp\ncan\ncanal\ncancel\ncandy\ncannon\ncanoe\ncanvas\ncanyon\ncapable\ncapital\ncaptain\ncar\ncarbon\ncard\ncargo\ncarpet\ncarry\ncart\ncase\ncash\ncasino\ncastle\ncasual\ncat\ncatalog\ncatch\ncategory\ncattle\ncaught\ncause\ncaution\ncave\nceiling\ncelery\ncement\ncensus\ncentury\ncereal\ncertain\nchair\nchalk\nchampion\nchange\nchaos\nchapter\ncharge\nchase\nchat\ncheap\ncheck\ncheese\nchef\ncherry\nchest\nchicken\nchief\nchild\nchimney\nchoice\nchoose\nchronic\nchuckle\nchunk\nchurn\ncigar\ncinnamon\ncircle\ncitizen\ncity\ncivil\nclaim\nclap\nclarify\nclaw\nclay\nclean\nclerk\nclever\nclick\nclient\ncliff\nclimb\nclinic\nclip\nclock\nclog\nclose\ncloth\ncloud\nclown\nclub\nclump\ncluster\nclutch\ncoach\ncoast\ncoconut\ncode\ncoffee\ncoil\ncoin\ncollect\ncolor\ncolumn\ncombine\ncome\ncomfort\ncomic\ncommon\ncompany\nconcert\nconduct\nconfirm\ncongress\nconnect\nconsider\ncontrol\nconvince\ncook\ncool\ncopper\ncopy\ncoral\ncore\ncorn\ncorrect\ncost\ncotton\ncouch\ncountry\ncouple\ncourse\ncousin\ncover\ncoyote\ncrack\ncradle\ncraft\ncram\ncrane\ncrash\ncrater\ncrawl\ncrazy\ncream\ncredit\ncreek\ncrew\ncricket\ncrime\ncrisp\ncritic\ncrop\ncross\ncrouch\ncrowd\ncrucial\ncruel\ncruise\ncrumble\ncrunch\ncrush\ncry\ncrystal\ncube\nculture\ncup\ncupboard\ncurious\ncurrent\ncurtain\ncurve\ncushion\ncustom\ncute\ncycle\ndad\ndamage\ndamp\ndance\ndanger\ndaring\ndash\ndaughter\ndawn\nday\ndeal\ndebate\ndebris\ndecade\ndecember\ndecide\ndecline\ndecorate\ndecrease\ndeer\ndefense\ndefine\ndefy\ndegree\ndelay\ndeliver\ndemand\ndemise\ndenial\ndentist\ndeny\ndepart\ndepend\ndeposit\ndepth\ndeputy\nderive\ndescribe\ndesert\ndesign\ndesk\ndespair\ndestroy\ndetail\ndetect\ndevelop\ndevice\ndevote\ndiagram\ndial\ndiamond\ndiary\ndice\ndiesel\ndiet\ndiffer\ndigital\ndignity\ndilemma\ndinner\ndinosaur\ndirect\ndirt\ndisagree\ndiscover\ndisease\ndish\ndismiss\ndisorder\ndisplay\ndistance\ndivert\ndivide\ndivorce\ndizzy\ndoctor\ndocument\ndog\ndoll\ndolphin\ndomain\ndonate\ndonkey\ndonor\ndoor\ndose\ndouble\ndove\ndraft\ndragon\ndrama\ndrastic\ndraw\ndream\ndress\ndrift\ndrill\ndrink\ndrip\ndrive\ndrop\ndrum\ndry\nduck\ndumb\ndune\nduring\ndust\ndutch\nduty\ndwarf\ndynamic\neager\neagle\nearly\nearn\nearth\neasily\neast\neasy\necho\necology\neconomy\nedge\nedit\neducate\neffort\negg\neight\neither\nelbow\nelder\nelectric\nelegant\nelement\nelephant\nelevator\nelite\nelse\nembark\nembody\nembrace\nemerge\nemotion\nemploy\nempower\nempty\nenable\nenact\nend\nendless\nendorse\nenemy\nenergy\nenforce\nengage\nengine\nenhance\nenjoy\nenlist\nenough\nenrich\nenroll\nensure\nenter\nentire\nentry\nenvelope\nepisode\nequal\nequip\nera\nerase\nerode\nerosion\nerror\nerupt\nescape\nessay\nessence\nestate\neternal\nethics\nevidence\nevil\nevoke\nevolve\nexact\nexample\nexcess\nexchange\nexcite\nexclude\nexcuse\nexecute\nexercise\nexhaust\nexhibit\nexile\nexist\nexit\nexotic\nexpand\nexpect\nexpire\nexplain\nexpose\nexpress\nextend\nextra\neye\neyebrow\nfabric\nface\nfaculty\nfade\nfaint\nfaith\nfall\nfalse\nfame\nfamily\nfamous\nfan\nfancy\nfantasy\nfarm\nfashion\nfat\nfatal\nfather\nfatigue\nfault\nfavorite\nfeature\nfebruary\nfederal\nfee\nfeed\nfeel\nfemale\nfence\nfestival\nfetch\nfever\nfew\nfiber\nfiction\nfield\nfigure\nfile\nfilm\nfilter\nfinal\nfind\nfine\nfinger\nfinish\nfire\nfirm\nfirst\nfiscal\nfish\nfit\nfitness\nfix\nflag\nflame\nflash\nflat\nflavor\nflee\nflight\nflip\nfloat\nflock\nfloor\nflower\nfluid\nflush\nfly\nfoam\nfocus\nfog\nfoil\nfold\nfollow\nfood\nfoot\nforce\nforest\nforget\nfork\nfortune\nforum\nforward\nfossil\nfoster\nfound\nfox\nfragile\nframe\nfrequent\nfresh\nfriend\nfringe\nfrog\nfront\nfrost\nfrown\nfrozen\nfruit\nfuel\nfun\nfunny\nfurnace\nfury\nfuture\ngadget\ngain\ngalaxy\ngallery\ngame\ngap\ngarage\ngarbage\ngarden\ngarlic\ngarment\ngas\ngasp\ngate\ngather\ngauge\ngaze\ngeneral\ngenius\ngenre\ngentle\ngenuine\ngesture\nghost\ngiant\ngift\ngiggle\nginger\ngiraffe\ngirl\ngive\nglad\nglance\nglare\nglass\nglide\nglimpse\nglobe\ngloom\nglory\nglove\nglow\nglue\ngoat\ngoddess\ngold\ngood\ngoose\ngorilla\ngospel\ngossip\ngovern\ngown\ngrab\ngrace\ngrain\ngrant\ngrape\ngrass\ngravity\ngreat\ngreen\ngrid\ngrief\ngrit\ngrocery\ngroup\ngrow\ngrunt\nguard\nguess\nguide\nguilt\nguitar\ngun\ngym\nhabit\nhair\nhalf\nhammer\nhamster\nhand\nhappy\nharbor\nhard\nharsh\nharvest\nhat\nhave\nhawk\nhazard\nhead\nhealth\nheart\nheavy\nhedgehog\nheight\nhello\nhelmet\nhelp\nhen\nhero\nhidden\nhigh\nhill\nhint\nhip\nhire\nhistory\nhobby\nhockey\nhold\nhole\nholiday\nhollow\nhome\nhoney\nhood\nhope\nhorn\nhorror\nhorse\nhospital\nhost\nhotel\nhour\nhover\nhub\nhuge\nhuman\nhumble\nhumor\nhundred\nhungry\nhunt\nhurdle\nhurry\nhurt\nhusband\nhybrid\nice\nicon\nidea\nidentify\nidle\nignore\nill\nillegal\nillness\nimage\nimitate\nimmense\nimmune\nimpact\nimpose\nimprove\nimpulse\ninch\ninclude\nincome\nincrease\nindex\nindicate\nindoor\nindustry\ninfant\ninflict\ninform\ninhale\ninherit\ninitial\ninject\ninjury\ninmate\ninner\ninnocent\ninput\ninquiry\ninsane\ninsect\ninside\ninspire\ninstall\nintact\ninterest\ninto\ninvest\ninvite\ninvolve\niron\nisland\nisolate\nissue\nitem\nivory\njacket\njaguar\njar\njazz\njealous\njeans\njelly\njewel\njob\njoin\njoke\njourney\njoy\njudge\njuice\njump\njungle\njunior\njunk\njust\nkangaroo\nkeen\nkeep\nketchup\nkey\nkick\nkid\nkidney\nkind\nkingdom\nkiss\nkit\nkitchen\nkite\nkitten\nkiwi\nknee\nknife\nknock\nknow\nlab\nlabel\nlabor\nladder\nlady\nlake\nlamp\nlanguage\nlaptop\nlarge\nlater\nlatin\nlaugh\nlaundry\nlava\nlaw\nlawn\nlawsuit\nlayer\nlazy\nleader\nleaf\nlearn\nleave\nlecture\nleft\nleg\nlegal\nlegend\nleisure\nlemon\nlend\nlength\nlens\nleopard\nlesson\nletter\nlevel\nliar\nliberty\nlibrary\nlicense\nlife\nlift\nlight\nlike\nlimb\nlimit\nlink\nlion\nliquid\nlist\nlittle\nlive\nlizard\nload\nloan\nlobster\nlocal\nlock\nlogic\nlonely\nlong\nloop\nlottery\nloud\nlounge\nlove\nloyal\nlucky\nluggage\nlumber\nlunar\nlunch\nluxury\nlyrics\nmachine\nmad\nmagic\nmagnet\nmaid\nmail\nmain\nmajor\nmake\nmammal\nman\nmanage\nmandate\nmango\nmansion\nmanual\nmaple\nmarble\nmarch\nmargin\nmarine\nmarket\nmarriage\nmask\nmass\nmaster\nmatch\nmaterial\nmath\nmatrix\nmatter\nmaximum\nmaze\nmeadow\nmean\nmeasure\nmeat\nmechanic\nmedal\nmedia\nmelody\nmelt\nmember\nmemory\nmention\nmenu\nmercy\nmerge\nmerit\nmerry\nmesh\nmessage\nmetal\nmethod\nmiddle\nmidnight\nmilk\nmillion\nmimic\nmind\nminimum\nminor\nminute\nmiracle\nmirror\nmisery\nmiss\nmistake\nmix\nmixed\nmixture\nmobile\nmodel\nmodify\nmom\nmoment\nmonitor\nmonkey\nmonster\nmonth\nmoon\nmoral\nmore\nmorning\nmosquito\nmother\nmotion\nmotor\nmountain\nmouse\nmove\nmovie\nmuch\nmuffin\nmule\nmultiply\nmuscle\nmuseum\nmushroom\nmusic\nmust\nmutual\nmyself\nmystery\nmyth\nnaive\nname\nnapkin\nnarrow\nnasty\nnation\nnature\nnear\nneck\nneed\nnegative\nneglect\nneither\nnephew\nnerve\nnest\nnet\nnetwork\nneutral\nnever\nnews\nnext\nnice\nnight\nnoble\nnoise\nnominee\nnoodle\nnormal\nnorth\nnose\nnotable\nnote\nnothing\nnotice\nnovel\nnow\nnuclear\nnumber\nnurse\nnut\noak\nobey\nobject\noblige\nobscure\nobserve\nobtain\nobvious\noccur\nocean\noctober\nodor\noff\noffer\noffice\noften\noil\nokay\nold\nolive\nolympic\nomit\nonce\none\nonion\nonline\nonly\nopen\nopera\nopinion\noppose\noption\norange\norbit\norchard\norder\nordinary\norgan\norient\noriginal\norphan\nostrich\nother\noutdoor\nouter\noutput\noutside\noval\noven\nover\nown\nowner\noxygen\noyster\nozone\npact\npaddle\npage\npair\npalace\npalm\npanda\npanel\npanic\npanther\npaper\nparade\nparent\npark\nparrot\nparty\npass\npatch\npath\npatient\npatrol\npattern\npause\npave\npayment\npeace\npeanut\npear\npeasant\npelican\npen\npenalty\npencil\npeople\npepper\nperfect\npermit\nperson\npet\nphone\nphoto\nphrase\nphysical\npiano\npicnic\npicture\npiece\npig\npigeon\npill\npilot\npink\npioneer\npipe\npistol\npitch\npizza\nplace\nplanet\nplastic\nplate\nplay\nplease\npledge\npluck\nplug\nplunge\npoem\npoet\npoint\npolar\npole\npolice\npond\npony\npool\npopular\nportion\nposition\npossible\npost\npotato\npottery\npoverty\npowder\npower\npractice\npraise\npredict\nprefer\nprepare\npresent\npretty\nprevent\nprice\npride\nprimary\nprint\npriority\nprison\nprivate\nprize\nproblem\nprocess\nproduce\nprofit\nprogram\nproject\npromote\nproof\nproperty\nprosper\nprotect\nproud\nprovide\npublic\npudding\npull\npulp\npulse\npumpkin\npunch\npupil\npuppy\npurchase\npurity\npurpose\npurse\npush\nput\npuzzle\npyramid\nquality\nquantum\nquarter\nquestion\nquick\nquit\nquiz\nquote\nrabbit\nraccoon\nrace\nrack\nradar\nradio\nrail\nrain\nraise\nrally\nramp\nranch\nrandom\nrange\nrapid\nrare\nrate\nrather\nraven\nraw\nrazor\nready\nreal\nreason\nrebel\nrebuild\nrecall\nreceive\nrecipe\nrecord\nrecycle\nreduce\nreflect\nreform\nrefuse\nregion\nregret\nregular\nreject\nrelax\nrelease\nrelief\nrely\nremain\nremember\nremind\nremove\nrender\nrenew\nrent\nreopen\nrepair\nrepeat\nreplace\nreport\nrequire\nrescue\nresemble\nresist\nresource\nresponse\nresult\nretire\nretreat\nreturn\nreunion\nreveal\nreview\nreward\nrhythm\nrib\nribbon\nrice\nrich\nride\nridge\nrifle\nright\nrigid\nring\nriot\nripple\nrisk\nritual\nrival\nriver\nroad\nroast\nrobot\nrobust\nrocket\nromance\nroof\nrookie\nroom\nrose\nrotate\nrough\nround\nroute\nroyal\nrubber\nrude\nrug\nrule\nrun\nrunway\nrural\nsad\nsaddle\nsadness\nsafe\nsail\nsalad\nsalmon\nsalon\nsalt\nsalute\nsame\nsample\nsand\nsatisfy\nsatoshi\nsauce\nsausage\nsave\nsay\nscale\nscan\nscare\nscatter\nscene\nscheme\nschool\nscience\nscissors\nscorpion\nscout\nscrap\nscreen\nscript\nscrub\nsea\nsearch\nseason\nseat\nsecond\nsecret\nsection\nsecurity\nseed\nseek\nsegment\nselect\nsell\nseminar\nsenior\nsense\nsentence\nseries\nservice\nsession\nsettle\nsetup\nseven\nshadow\nshaft\nshallow\nshare\nshed\nshell\nsheriff\nshield\nshift\nshine\nship\nshiver\nshock\nshoe\nshoot\nshop\nshort\nshoulder\nshove\nshrimp\nshrug\nshuffle\nshy\nsibling\nsick\nside\nsiege\nsight\nsign\nsilent\nsilk\nsilly\nsilver\nsimilar\nsimple\nsince\nsing\nsiren\nsister\nsituate\nsix\nsize\nskate\nsketch\nski\nskill\nskin\nskirt\nskull\nslab\nslam\nsleep\nslender\nslice\nslide\nslight\nslim\nslogan\nslot\nslow\nslush\nsmall\nsmart\nsmile\nsmoke\nsmooth\nsnack\nsnake\nsnap\nsniff\nsnow\nsoap\nsoccer\nsocial\nsock\nsoda\nsoft\nsolar\nsoldier\nsolid\nsolution\nsolve\nsomeone\nsong\nsoon\nsorry\nsort\nsoul\nsound\nsoup\nsource\nsouth\nspace\nspare\nspatial\nspawn\nspeak\nspecial\nspeed\nspell\nspend\nsphere\nspice\nspider\nspike\nspin\nspirit\nsplit\nspoil\nsponsor\nspoon\nsport\nspot\nspray\nspread\nspring\nspy\nsquare\nsqueeze\nsquirrel\nstable\nstadium\nstaff\nstage\nstairs\nstamp\nstand\nstart\nstate\nstay\nsteak\nsteel\nstem\nstep\nstereo\nstick\nstill\nsting\nstock\nstomach\nstone\nstool\nstory\nstove\nstrategy\nstreet\nstrike\nstrong\nstruggle\nstudent\nstuff\nstumble\nstyle\nsubject\nsubmit\nsubway\nsuccess\nsuch\nsudden\nsuffer\nsugar\nsuggest\nsuit\nsummer\nsun\nsunny\nsunset\nsuper\nsupply\nsupreme\nsure\nsurface\nsurge\nsurprise\nsurround\nsurvey\nsuspect\nsustain\nswallow\nswamp\nswap\nswarm\nswear\nsweet\nswift\nswim\nswing\nswitch\nsword\nsymbol\nsymptom\nsyrup\nsystem\ntable\ntackle\ntag\ntail\ntalent\ntalk\ntank\ntape\ntarget\ntask\ntaste\ntattoo\ntaxi\nteach\nteam\ntell\nten\ntenant\ntennis\ntent\nterm\ntest\ntext\nthank\nthat\ntheme\nthen\ntheory\nthere\nthey\nthing\nthis\nthought\nthree\nthrive\nthrow\nthumb\nthunder\nticket\ntide\ntiger\ntilt\ntimber\ntime\ntiny\ntip\ntired\ntissue\ntitle\ntoast\ntobacco\ntoday\ntoddler\ntoe\ntogether\ntoilet\ntoken\ntomato\ntomorrow\ntone\ntongue\ntonight\ntool\ntooth\ntop\ntopic\ntopple\ntorch\ntornado\ntortoise\ntoss\ntotal\ntourist\ntoward\ntower\ntown\ntoy\ntrack\ntrade\ntraffic\ntragic\ntrain\ntransfer\ntrap\ntrash\ntravel\ntray\ntreat\ntree\ntrend\ntrial\ntribe\ntrick\ntrigger\ntrim\ntrip\ntrophy\ntrouble\ntruck\ntrue\ntruly\ntrumpet\ntrust\ntruth\ntry\ntube\ntuition\ntumble\ntuna\ntunnel\nturkey\nturn\nturtle\ntwelve\ntwenty\ntwice\ntwin\ntwist\ntwo\ntype\ntypical\nugly\numbrella\nunable\nunaware\nuncle\nuncover\nunder\nundo\nunfair\nunfold\nunhappy\nuniform\nunique\nunit\nuniverse\nunknown\nunlock\nuntil\nunusual\nunveil\nupdate\nupgrade\nuphold\nupon\nupper\nupset\nurban\nurge\nusage\nuse\nused\nuseful\nuseless\nusual\nutility\nvacant\nvacuum\nvague\nvalid\nvalley\nvalve\nvan\nvanish\nvapor\nvarious\nvast\nvault\nvehicle\nvelvet\nvendor\nventure\nvenue\nverb\nverify\nversion\nvery\nvessel\nveteran\nviable\nvibrant\nvicious\nvictory\nvideo\nview\nvillage\nvintage\nviolin\nvirtual\nvirus\nvisa\nvisit\nvisual\nvital\nvivid\nvocal\nvoice\nvoid\nvolcano\nvolume\nvote\nvoyage\nwage\nwagon\nwait\nwalk\nwall\nwalnut\nwant\nwarfare\nwarm\nwarrior\nwash\nwasp\nwaste\nwater\nwave\nway\nwealth\nweapon\nwear\nweasel\nweather\nweb\nwedding\nweekend\nweird\nwelcome\nwest\nwet\nwhale\nwhat\nwheat\nwheel\nwhen\nwhere\nwhip\nwhisper\nwide\nwidth\nwife\nwild\nwill\nwin\nwindow\nwine\nwing\nwink\nwinner\nwinter\nwire\nwisdom\nwise\nwish\nwitness\nwolf\nwoman\nwonder\nwood\nwool\nword\nwork\nworld\nworry\nworth\nwrap\nwreck\nwrestle\nwrist\nwrite\nwrong\nyard\nyear\nyellow\nyou\nyoung\nyouth\nzebra\nzero\nzone\nzoo".split("\n");
var cm = {};
Object.defineProperty(cm, "__esModule", { value: !0 }), cm.mnemonicToSeedSync = cm.mnemonicToSeed = cm.validateMnemonic = cm.entropyToMnemonic = cm.mnemonicToEntropy = cm.generateMnemonic = void 0;
var lm = {};
Object.defineProperty(lm, "__esModule", { value: !0 }), lm.pbkdf2Async = lm.pbkdf2 = void 0;
var um = {};
Object.defineProperty(um, "__esModule", { value: !0 }), um.hmac = void 0;
var dm = class extends Q.Hash {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, np.default.hash(e);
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
		return np.default.exists(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		np.default.exists(this), np.default.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
um.hmac = (e, t, n) => new dm(e, t).update(n).digest(), um.hmac.create = (e, t) => new dm(e, t);
function fm(e, t, n, r) {
	np.default.hash(e);
	let { c: i, dkLen: a, asyncTick: o } = (0, Q.checkOpts)({
		dkLen: 32,
		asyncTick: 10
	}, r);
	if (np.default.number(i), np.default.number(a), np.default.number(o), i < 1) throw Error("PBKDF2: iterations (c) should be >= 1");
	let s = (0, Q.toBytes)(t), c = (0, Q.toBytes)(n), l = new Uint8Array(a), u = um.hmac.create(e, s);
	return {
		c: i,
		dkLen: a,
		asyncTick: o,
		DK: l,
		PRF: u,
		PRFSalt: u._cloneInto().update(c)
	};
}
function pm(e, t, n, r, i) {
	return e.destroy(), t.destroy(), r && r.destroy(), i.fill(0), n;
}
function mm(e, t, n, r) {
	let { c: i, dkLen: a, DK: o, PRF: s, PRFSalt: c } = fm(e, t, n, r), l, u = /* @__PURE__ */ new Uint8Array(4), d = (0, Q.createView)(u), f = new Uint8Array(s.outputLen);
	for (let e = 1, t = 0; t < a; e++, t += s.outputLen) {
		let n = o.subarray(t, t + s.outputLen);
		d.setInt32(0, e, !1), (l = c._cloneInto(l)).update(u).digestInto(f), n.set(f.subarray(0, n.length));
		for (let e = 1; e < i; e++) {
			s._cloneInto(l).update(f).digestInto(f);
			for (let e = 0; e < n.length; e++) n[e] ^= f[e];
		}
	}
	return pm(s, c, o, l, f);
}
lm.pbkdf2 = mm;
async function hm(e, t, n, r) {
	let { c: i, dkLen: a, asyncTick: o, DK: s, PRF: c, PRFSalt: l } = fm(e, t, n, r), u, d = /* @__PURE__ */ new Uint8Array(4), f = (0, Q.createView)(d), p = new Uint8Array(c.outputLen);
	for (let e = 1, t = 0; t < a; e++, t += c.outputLen) {
		let n = s.subarray(t, t + c.outputLen);
		f.setInt32(0, e, !1), (u = l._cloneInto(u)).update(d).digestInto(p), n.set(p.subarray(0, n.length)), await (0, Q.asyncLoop)(i - 1, o, (e) => {
			c._cloneInto(u).update(p).digestInto(p);
			for (let e = 0; e < n.length; e++) n[e] ^= p[e];
		});
	}
	return pm(c, l, s, u, p);
}
lm.pbkdf2Async = hm;
var gm = {};
Object.defineProperty(gm, "__esModule", { value: !0 }), gm.sha384 = gm.sha512_256 = gm.sha512_224 = gm.sha512 = gm.SHA512 = void 0;
var $ = {};
Object.defineProperty($, "__esModule", { value: !0 }), $.add = $.toBig = $.split = $.fromBig = void 0;
var _m = BigInt(2 ** 32 - 1), vm = BigInt(32);
function ym(e, t = !1) {
	return t ? {
		h: Number(e & _m),
		l: Number(e >> vm & _m)
	} : {
		h: Number(e >> vm & _m) | 0,
		l: Number(e & _m) | 0
	};
}
$.fromBig = ym;
function bm(e, t = !1) {
	let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
	for (let i = 0; i < e.length; i++) {
		let { h: a, l: o } = ym(e[i], t);
		[n[i], r[i]] = [a, o];
	}
	return [n, r];
}
$.split = bm, $.toBig = (e, t) => BigInt(e >>> 0) << vm | BigInt(t >>> 0);
var xm = (e, t, n) => e >>> n, Sm = (e, t, n) => e << 32 - n | t >>> n, Cm = (e, t, n) => e >>> n | t << 32 - n, wm = (e, t, n) => e << 32 - n | t >>> n, Tm = (e, t, n) => e << 64 - n | t >>> n - 32, Em = (e, t, n) => e >>> n - 32 | t << 64 - n, Dm = (e, t) => t, Om = (e, t) => e, km = (e, t, n) => e << n | t >>> 32 - n, Am = (e, t, n) => t << n | e >>> 32 - n, jm = (e, t, n) => t << n - 32 | e >>> 64 - n, Mm = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Nm(e, t, n, r) {
	let i = (t >>> 0) + (r >>> 0);
	return {
		h: e + n + (i / 2 ** 32 | 0) | 0,
		l: i | 0
	};
}
$.add = Nm, $.default = {
	fromBig: ym,
	split: bm,
	toBig: $.toBig,
	shrSH: xm,
	shrSL: Sm,
	rotrSH: Cm,
	rotrSL: wm,
	rotrBH: Tm,
	rotrBL: Em,
	rotr32H: Dm,
	rotr32L: Om,
	rotlSH: km,
	rotlSL: Am,
	rotlBH: jm,
	rotlBL: Mm,
	add: Nm,
	add3L: (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0),
	add3H: (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0,
	add4L: (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0),
	add4H: (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0,
	add5H: (e, t, n, r, i, a) => t + n + r + i + a + (e / 2 ** 32 | 0) | 0,
	add5L: (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0)
};
var [Pm, Fm] = $.default.split((/* @__PURE__ */ "0x428a2f98d728ae22.0x7137449123ef65cd.0xb5c0fbcfec4d3b2f.0xe9b5dba58189dbbc.0x3956c25bf348b538.0x59f111f1b605d019.0x923f82a4af194f9b.0xab1c5ed5da6d8118.0xd807aa98a3030242.0x12835b0145706fbe.0x243185be4ee4b28c.0x550c7dc3d5ffb4e2.0x72be5d74f27b896f.0x80deb1fe3b1696b1.0x9bdc06a725c71235.0xc19bf174cf692694.0xe49b69c19ef14ad2.0xefbe4786384f25e3.0x0fc19dc68b8cd5b5.0x240ca1cc77ac9c65.0x2de92c6f592b0275.0x4a7484aa6ea6e483.0x5cb0a9dcbd41fbd4.0x76f988da831153b5.0x983e5152ee66dfab.0xa831c66d2db43210.0xb00327c898fb213f.0xbf597fc7beef0ee4.0xc6e00bf33da88fc2.0xd5a79147930aa725.0x06ca6351e003826f.0x142929670a0e6e70.0x27b70a8546d22ffc.0x2e1b21385c26c926.0x4d2c6dfc5ac42aed.0x53380d139d95b3df.0x650a73548baf63de.0x766a0abb3c77b2a8.0x81c2c92e47edaee6.0x92722c851482353b.0xa2bfe8a14cf10364.0xa81a664bbc423001.0xc24b8b70d0f89791.0xc76c51a30654be30.0xd192e819d6ef5218.0xd69906245565a910.0xf40e35855771202a.0x106aa07032bbd1b8.0x19a4c116b8d2d0c8.0x1e376c085141ab53.0x2748774cdf8eeb99.0x34b0bcb5e19b48a8.0x391c0cb3c5c95a63.0x4ed8aa4ae3418acb.0x5b9cca4f7763e373.0x682e6ff3d6b2b8a3.0x748f82ee5defb2fc.0x78a5636f43172f60.0x84c87814a1f0ab72.0x8cc702081a6439ec.0x90befffa23631e28.0xa4506cebde82bde9.0xbef9a3f7b2c67915.0xc67178f2e372532b.0xca273eceea26619c.0xd186b8c721c0c207.0xeada7dd6cde0eb1e.0xf57d4f7fee6ed178.0x06f067aa72176fba.0x0a637dc5a2c898a6.0x113f9804bef90dae.0x1b710b35131c471b.0x28db77f523047d84.0x32caab7b40c72493.0x3c9ebe0a15c9bebc.0x431d67c49c100d4c.0x4cc5d4becb3e42b6.0x597f299cfc657e2a.0x5fcb6fab3ad6faec.0x6c44198c4a475817".split(".")).map((e) => BigInt(e))), Im = /* @__PURE__ */ new Uint32Array(80), Lm = /* @__PURE__ */ new Uint32Array(80), Rm = class extends tp.SHA2 {
	constructor() {
		super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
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
		for (let n = 0; n < 16; n++, t += 4) Im[n] = e.getUint32(t), Lm[n] = e.getUint32(t += 4);
		for (let e = 16; e < 80; e++) {
			let t = Im[e - 15] | 0, n = Lm[e - 15] | 0, r = $.default.rotrSH(t, n, 1) ^ $.default.rotrSH(t, n, 8) ^ $.default.shrSH(t, n, 7), i = $.default.rotrSL(t, n, 1) ^ $.default.rotrSL(t, n, 8) ^ $.default.shrSL(t, n, 7), a = Im[e - 2] | 0, o = Lm[e - 2] | 0, s = $.default.rotrSH(a, o, 19) ^ $.default.rotrBH(a, o, 61) ^ $.default.shrSH(a, o, 6), c = $.default.rotrSL(a, o, 19) ^ $.default.rotrBL(a, o, 61) ^ $.default.shrSL(a, o, 6), l = $.default.add4L(i, c, Lm[e - 7], Lm[e - 16]), u = $.default.add4H(l, r, s, Im[e - 7], Im[e - 16]);
			Im[e] = u | 0, Lm[e] = l | 0;
		}
		let { Ah: n, Al: r, Bh: i, Bl: a, Ch: o, Cl: s, Dh: c, Dl: l, Eh: u, El: d, Fh: f, Fl: p, Gh: m, Gl: h, Hh: g, Hl: _ } = this;
		for (let e = 0; e < 80; e++) {
			let t = $.default.rotrSH(u, d, 14) ^ $.default.rotrSH(u, d, 18) ^ $.default.rotrBH(u, d, 41), v = $.default.rotrSL(u, d, 14) ^ $.default.rotrSL(u, d, 18) ^ $.default.rotrBL(u, d, 41), y = u & f ^ ~u & m, b = d & p ^ ~d & h, x = $.default.add5L(_, v, b, Fm[e], Lm[e]), S = $.default.add5H(x, g, t, y, Pm[e], Im[e]), C = x | 0, w = $.default.rotrSH(n, r, 28) ^ $.default.rotrBH(n, r, 34) ^ $.default.rotrBH(n, r, 39), T = $.default.rotrSL(n, r, 28) ^ $.default.rotrBL(n, r, 34) ^ $.default.rotrBL(n, r, 39), E = n & i ^ n & o ^ i & o, D = r & a ^ r & s ^ a & s;
			g = m | 0, _ = h | 0, m = f | 0, h = p | 0, f = u | 0, p = d | 0, {h: u, l: d} = $.default.add(c | 0, l | 0, S | 0, C | 0), c = o | 0, l = s | 0, o = i | 0, s = a | 0, i = n | 0, a = r | 0;
			let O = $.default.add3L(C, T, D);
			n = $.default.add3H(O, S, w, E), r = O | 0;
		}
		({h: n, l: r} = $.default.add(this.Ah | 0, this.Al | 0, n | 0, r | 0)), {h: i, l: a} = $.default.add(this.Bh | 0, this.Bl | 0, i | 0, a | 0), {h: o, l: s} = $.default.add(this.Ch | 0, this.Cl | 0, o | 0, s | 0), {h: c, l: l} = $.default.add(this.Dh | 0, this.Dl | 0, c | 0, l | 0), {h: u, l: d} = $.default.add(this.Eh | 0, this.El | 0, u | 0, d | 0), {h: f, l: p} = $.default.add(this.Fh | 0, this.Fl | 0, f | 0, p | 0), {h: m, l: h} = $.default.add(this.Gh | 0, this.Gl | 0, m | 0, h | 0), {h: g, l: _} = $.default.add(this.Hh | 0, this.Hl | 0, g | 0, _ | 0), this.set(n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _);
	}
	roundClean() {
		Im.fill(0), Lm.fill(0);
	}
	destroy() {
		this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
};
gm.SHA512 = Rm;
var zm = class extends Rm {
	constructor() {
		super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
	}
}, Bm = class extends Rm {
	constructor() {
		super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
	}
}, Vm = class extends Rm {
	constructor() {
		super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
	}
};
gm.sha512 = (0, Q.wrapConstructor)(() => new Rm()), gm.sha512_224 = (0, Q.wrapConstructor)(() => new zm()), gm.sha512_256 = (0, Q.wrapConstructor)(() => new Bm()), gm.sha384 = (0, Q.wrapConstructor)(() => new Vm());
var Hm = (e) => e[0] === "あいこくしん";
function Um(e) {
	if (typeof e != "string") throw TypeError(`Invalid mnemonic type: ${typeof e}`);
	return e.normalize("NFKD");
}
function Wm(e) {
	let t = Um(e), n = t.split(" ");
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
function Gm(e) {
	np.default.bytes(e, 16, 20, 24, 28, 32);
}
function Km(e, t = 128) {
	if (np.default.number(t), t % 32 != 0 || t > 256) throw TypeError("Invalid entropy");
	return Xm((0, Q.randomBytes)(t / 8), e);
}
cm.generateMnemonic = Km;
var qm = (e) => {
	let t = 8 - e.length / 4;
	return new Uint8Array([(0, ep.sha256)(e)[0] >> t << t]);
};
function Jm(e) {
	if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string") throw Error("Worlist: expected array of 2048 strings");
	return e.forEach((e) => {
		if (typeof e != "string") throw Error(`Wordlist: non-string element: ${e}`);
	}), Wp.chain(Wp.checksum(1, qm), Wp.radix2(11, !0), Wp.alphabet(e));
}
function Ym(e, t) {
	let { words: n } = Wm(e), r = Jm(t).decode(n);
	return Gm(r), r;
}
cm.mnemonicToEntropy = Ym;
function Xm(e, t) {
	return Gm(e), Jm(t).encode(e).join(Hm(t) ? "　" : " ");
}
cm.entropyToMnemonic = Xm;
function Zm(e, t) {
	try {
		Ym(e, t);
	} catch {
		return !1;
	}
	return !0;
}
cm.validateMnemonic = Zm;
var Qm = (e) => Um(`mnemonic${e}`);
function $m(e, t = "") {
	return (0, lm.pbkdf2Async)(gm.sha512, Wm(e).nfkd, Qm(t), {
		c: 2048,
		dkLen: 64
	});
}
cm.mnemonicToSeed = $m;
function eh(e, t = "") {
	return (0, lm.pbkdf2)(gm.sha512, Wm(e).nfkd, Qm(t), {
		c: 2048,
		dkLen: 64
	});
}
cm.mnemonicToSeedSync = eh;
var th = {};
Object.defineProperty(th, "__esModule", { value: !0 }), th.ripemd160 = th.RIPEMD160 = void 0;
var nh = new Uint8Array([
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
]), rh = Uint8Array.from({ length: 16 }, (e, t) => t), ih = rh.map((e) => (9 * e + 5) % 16), ah = [rh], oh = [ih];
for (let e = 0; e < 4; e++) for (let t of [ah, oh]) t.push(t[e].map((e) => nh[e]));
var sh = [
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
].map((e) => new Uint8Array(e)), ch = ah.map((e, t) => e.map((e) => sh[t][e])), lh = oh.map((e, t) => e.map((e) => sh[t][e])), uh = new Uint32Array([
	0,
	1518500249,
	1859775393,
	2400959708,
	2840853838
]), dh = new Uint32Array([
	1352829926,
	1548603684,
	1836072691,
	2053994217,
	0
]), fh = (e, t) => e << t | e >>> 32 - t;
function ph(e, t, n, r) {
	return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
var mh = /* @__PURE__ */ new Uint32Array(16), hh = class extends tp.SHA2 {
	constructor() {
		super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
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
		for (let n = 0; n < 16; n++, t += 4) mh[n] = e.getUint32(t, !0);
		let n = this.h0 | 0, r = n, i = this.h1 | 0, a = i, o = this.h2 | 0, s = o, c = this.h3 | 0, l = c, u = this.h4 | 0, d = u;
		for (let e = 0; e < 5; e++) {
			let t = 4 - e, f = uh[e], p = dh[e], m = ah[e], h = oh[e], g = ch[e], _ = lh[e];
			for (let t = 0; t < 16; t++) {
				let r = fh(n + ph(e, i, o, c) + mh[m[t]] + f, g[t]) + u | 0;
				n = u, u = c, c = fh(o, 10) | 0, o = i, i = r;
			}
			for (let e = 0; e < 16; e++) {
				let n = fh(r + ph(t, a, s, l) + mh[h[e]] + p, _[e]) + d | 0;
				r = d, d = l, l = fh(s, 10) | 0, s = a, a = n;
			}
		}
		this.set(this.h1 + o + l | 0, this.h2 + c + d | 0, this.h3 + u + r | 0, this.h4 + n + a | 0, this.h0 + i + s | 0);
	}
	roundClean() {
		mh.fill(0);
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
	}
};
th.RIPEMD160 = hh, th.ripemd160 = (0, Q.wrapConstructor)(() => new hh()), Z.hmacSha256Sync = (e, ...t) => (0, um.hmac)(ep.sha256, e, Z.concatBytes(...t));
var gh = $p(ep.sha256);
function _h(e) {
	return BigInt(`0x${(0, Q.bytesToHex)(e)}`);
}
function vh(e) {
	return (0, Q.hexToBytes)(e.toString(16).padStart(64, "0"));
}
var yh = (0, Q.utf8ToBytes)("Bitcoin seed"), bh = {
	private: 76066276,
	public: 76067358
}, xh = 2147483648, Sh = (e) => (0, th.ripemd160)((0, ep.sha256)(e)), Ch = (e) => (0, Q.createView)(e).getUint32(0, !1), wh = (e) => {
	if (!Number.isSafeInteger(e) || e < 0 || e > 2 ** 32 - 1) throw Error(`Invalid number=${e}. Should be from 0 to 2 ** 32 - 1`);
	let t = /* @__PURE__ */ new Uint8Array(4);
	return (0, Q.createView)(t).setUint32(0, e, !1), t;
}, Th = class e {
	constructor(e) {
		if (this.depth = 0, this.index = 0, this.chainCode = null, this.parentFingerprint = 0, !e || typeof e != "object") throw Error("HDKey.constructor must not be called directly");
		if (this.versions = e.versions || bh, this.depth = e.depth || 0, this.chainCode = e.chainCode, this.index = e.index || 0, this.parentFingerprint = e.parentFingerprint || 0, !this.depth && (this.parentFingerprint || this.index)) throw Error("HDKey: zero depth with non-zero index/parent fingerprint");
		if (e.publicKey && e.privateKey) throw Error("HDKey: publicKey and privateKey at same time.");
		if (e.privateKey) {
			if (!Z.isValidPrivateKey(e.privateKey)) throw Error("Invalid private key");
			this.privKey = typeof e.privateKey == "bigint" ? e.privateKey : _h(e.privateKey), this.privKeyBytes = vh(this.privKey), this.pubKey = kf(e.privateKey, !0);
		} else if (e.publicKey) this.pubKey = Xd.fromHex(e.publicKey).toRawBytes(!0);
		else throw Error("HDKey: no public or private key provided");
		this.pubHash = Sh(this.pubKey);
	}
	get fingerprint() {
		if (!this.pubHash) throw Error("No publicKey set!");
		return Ch(this.pubHash);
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
		return gh.encode(this.serialize(this.versions.private, (0, Q.concatBytes)(new Uint8Array([0]), e)));
	}
	get publicExtendedKey() {
		if (!this.pubKey) throw Error("No public key");
		return gh.encode(this.serialize(this.versions.public, this.pubKey));
	}
	static fromMasterSeed(t, n = bh) {
		if ((0, np.bytes)(t), 8 * t.length < 128 || 8 * t.length > 512) throw Error(`HDKey: wrong seed length=${t.length}. Should be between 128 and 512 bits; 256 bits is advised)`);
		let r = (0, um.hmac)(gm.sha512, yh, t);
		return new e({
			versions: n,
			chainCode: r.slice(32),
			privateKey: r.slice(0, 32)
		});
	}
	static fromExtendedKey(t, n = bh) {
		let r = gh.decode(t), i = (0, Q.createView)(r), a = i.getUint32(0, !1), o = {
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
			if (!Number.isSafeInteger(r) || r >= xh) throw Error("Invalid index");
			t[2] === "'" && (r += xh), n = n.deriveChild(r);
		}
		return n;
	}
	deriveChild(t) {
		if (!this.pubKey || !this.chainCode) throw Error("No publicKey or chainCode set");
		let n = wh(t);
		if (t >= xh) {
			let e = this.privateKey;
			if (!e) throw Error("Could not derive hardened child key");
			n = (0, Q.concatBytes)(new Uint8Array([0]), e, n);
		} else n = (0, Q.concatBytes)(this.pubKey, n);
		let r = (0, um.hmac)(gm.sha512, this.chainCode, n), i = _h(r.slice(0, 32)), a = r.slice(32);
		if (!Z.isValidPrivateKey(i)) throw Error("Tweak bigger than curve order");
		let o = {
			versions: this.versions,
			chainCode: a,
			depth: this.depth + 1,
			parentFingerprint: this.fingerprint,
			index: t
		};
		try {
			if (this.privateKey) {
				let e = Z.mod(this.privKey + i, Fd.n);
				if (!Z.isValidPrivateKey(e)) throw Error("The tweak was out of range or the resulted private key is invalid");
				o.privateKey = e;
			} else {
				let e = Xd.fromHex(this.pubKey).add(Xd.fromPrivateKey(i));
				if (e.equals(Xd.ZERO)) throw Error("The tweak was equal to negative P, which made the result key invalid");
				o.publicKey = e.toRawBytes(!0);
			}
			return new e(o);
		} catch {
			return this.deriveChild(t + 1);
		}
	}
	sign(e) {
		if (!this.privateKey) throw Error("No privateKey set!");
		return (0, np.bytes)(e, 32), Lf(e, this.privKey, {
			canonical: !0,
			der: !1
		});
	}
	verify(e, t) {
		if ((0, np.bytes)(e, 32), (0, np.bytes)(t, 64), !this.publicKey) throw Error("No publicKey set!");
		let n;
		try {
			n = ef.fromCompact(t);
		} catch {
			return !1;
		}
		return zf(n, e, this.publicKey);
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
		return (0, np.bytes)(t, 33), (0, Q.concatBytes)(wh(e), new Uint8Array([this.depth]), wh(this.parentFingerprint), wh(this.index), this.chainCode, t);
	}
}, Eh = Object.defineProperty, Dh = (e, t) => {
	for (var n in t) Eh(e, n, {
		get: t[n],
		enumerable: !0
	});
};
function Oh() {
	return Z.bytesToHex(Z.randomPrivateKey());
}
function kh(e) {
	return Z.bytesToHex(Xf.getPublicKey(e));
}
Dh({}, {
	insertEventIntoAscendingList: () => Ph,
	insertEventIntoDescendingList: () => Nh,
	normalizeURL: () => Mh,
	utf8Decoder: () => Ah,
	utf8Encoder: () => jh
});
var Ah = new TextDecoder("utf-8"), jh = new TextEncoder();
function Mh(e) {
	let t = new URL(e);
	return t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
}
function Nh(e, t) {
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
function Ph(e, t) {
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
function Fh(e, t) {
	let n = e;
	return n.pubkey = kh(t), n.id = Lh(n), n.sig = Vh(n, t), n;
}
function Ih(e) {
	if (!zh(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function Lh(e) {
	let t = (0, ep.sha256)(jh.encode(Ih(e)));
	return Z.bytesToHex(t);
}
var Rh = (e) => e instanceof Object;
function zh(e) {
	if (!Rh(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !e.pubkey.match(/^[a-f0-9]{64}$/) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] == "object") return !1;
	}
	return !0;
}
function Bh(e) {
	return Xf.verifySync(e.sig, Lh(e), e.pubkey);
}
function Vh(e, t) {
	return Z.bytesToHex(Xf.signSync(Lh(e), t));
}
function Hh(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 && !e.ids.some((e) => t.id.startsWith(e)) || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1 && !e.authors.some((e) => t.pubkey.startsWith(e))) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at >= e.until);
}
function Uh(e, t) {
	for (let n = 0; n < e.length; n++) if (Hh(e[n], t)) return !0;
	return !1;
}
Dh({}, {
	getHex64: () => Wh,
	getInt: () => Gh,
	getSubscriptionId: () => Kh,
	matchEventId: () => qh,
	matchEventKind: () => Yh,
	matchEventPubkey: () => Jh
});
function Wh(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function Gh(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function Kh(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function qh(e, t) {
	return t === Wh(e, "id");
}
function Jh(e, t) {
	return t === Wh(e, "pubkey");
}
function Yh(e, t) {
	return t === Gh(e, "kind");
}
var Xh = () => ({
	connect: [],
	disconnect: [],
	error: [],
	notice: [],
	auth: []
});
function Zh(e, t = {}) {
	let { listTimeout: n = 3e3, getTimeout: r = 3e3, countTimeout: i = 3e3 } = t;
	var a, o = {}, s = Xh(), c = {}, l = {}, u;
	async function d() {
		return u || (u = new Promise((t, n) => {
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
				let n = Kh(t);
				if (n) {
					let r = o[n];
					if (r && r.alreadyHaveEvent && r.alreadyHaveEvent(Wh(t, "id"), e)) return;
				}
				try {
					let e = JSON.parse(t);
					switch (e[0]) {
						case "EVENT": {
							let t = e[1], n = e[2];
							zh(n) && o[t] && (o[t].skipVerification || Bh(n)) && Uh(o[t].filters, n) && (o[t], (c[t]?.event || []).forEach((e) => e(n)));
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
							return;
						}
					}
				} catch {
					return;
				}
			}
		}), u);
	}
	function f() {
		return a?.readyState === 1;
	}
	async function p() {
		f() || await d();
	}
	async function m(e) {
		let t = JSON.stringify(e);
		if (!(!f() && (await new Promise((e) => setTimeout(e, 1e3)), !f()))) try {
			a.send(t);
		} catch (e) {
			console.log(e);
		}
	}
	let h = (e, { verb: t = "REQ", skipVerification: n = !1, alreadyHaveEvent: r = null, id: i = Math.random().toString().slice(2) } = {}) => {
		let a = i;
		return o[a] = {
			id: a,
			filters: e,
			skipVerification: n,
			alreadyHaveEvent: r
		}, m([
			t,
			a,
			...e
		]), {
			sub: (t, i = {}) => h(t || e, {
				skipVerification: i.skipVerification || n,
				alreadyHaveEvent: i.alreadyHaveEvent || r,
				id: a
			}),
			unsub: () => {
				delete o[a], delete c[a], m(["CLOSE", a]);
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
	function g(e, t) {
		if (!e.id) throw Error(`event ${e} has no id`);
		let n = e.id;
		return m([t, e]), {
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
		sub: h,
		on: (e, t) => {
			s[e].push(t), e === "connect" && a?.readyState === 1 && t();
		},
		off: (e, t) => {
			let n = s[e].indexOf(t);
			n !== -1 && s[e].splice(n, 1);
		},
		list: (e, t) => new Promise((r) => {
			let i = h(e, t), a = [], o = setTimeout(() => {
				i.unsub(), r(a);
			}, n);
			i.on("eose", () => {
				i.unsub(), clearTimeout(o), r(a);
			}), i.on("event", (e) => {
				a.push(e);
			});
		}),
		get: (e, t) => new Promise((n) => {
			let i = h([e], t), a = setTimeout(() => {
				i.unsub(), n(null);
			}, r);
			i.on("event", (e) => {
				i.unsub(), clearTimeout(a), n(e);
			});
		}),
		count: (e) => new Promise((t) => {
			let n = h(e, {
				...h,
				verb: "COUNT"
			}), r = setTimeout(() => {
				n.unsub(), t(null);
			}, i);
			n.on("count", (e) => {
				n.unsub(), clearTimeout(r), t(e);
			});
		}),
		publish(e) {
			return g(e, "EVENT");
		},
		auth(e) {
			return g(e, "AUTH");
		},
		connect: p,
		close() {
			s = Xh(), c = {}, l = {}, a.readyState === WebSocket.OPEN && a?.close();
		},
		get status() {
			return a?.readyState ?? 3;
		}
	};
}
var Qh = class {
	_conn;
	_seenOn = {};
	eoseSubTimeout;
	getTimeout;
	constructor(e = {}) {
		this._conn = {}, this.eoseSubTimeout = e.eoseSubTimeout || 3400, this.getTimeout = e.getTimeout || 3400;
	}
	close(e) {
		e.forEach((e) => {
			let t = this._conn[Mh(e)];
			t && t.close();
		});
	}
	async ensureRelay(e) {
		let t = Mh(e);
		this._conn[t] || (this._conn[t] = Zh(t, {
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
				if (c--, c === 0) {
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
			let n;
			try {
				return n = await this.ensureRelay(e), n.publish(t);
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
}, $h = {};
Dh($h, {
	decode: () => tg,
	naddrEncode: () => lg,
	neventEncode: () => cg,
	noteEncode: () => ag,
	nprofileEncode: () => sg,
	npubEncode: () => ig,
	nrelayEncode: () => ug,
	nsecEncode: () => rg
});
var eg = 5e3;
function tg(e) {
	let { prefix: t, words: n } = am.decode(e, eg), r = new Uint8Array(am.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = ng(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: Z.bytesToHex(e[0][0]),
					relays: e[1] ? e[1].map((e) => Ah.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = ng(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			return {
				type: "nevent",
				data: {
					id: Z.bytesToHex(e[0][0]),
					relays: e[1] ? e[1].map((e) => Ah.decode(e)) : [],
					author: e[2]?.[0] ? Z.bytesToHex(e[2][0]) : void 0
				}
			};
		}
		case "naddr": {
			let e = ng(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: Ah.decode(e[0][0]),
					pubkey: Z.bytesToHex(e[2][0]),
					kind: parseInt(Z.bytesToHex(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => Ah.decode(e)) : []
				}
			};
		}
		case "nrelay": {
			let e = ng(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nrelay");
			return {
				type: "nrelay",
				data: Ah.decode(e[0][0])
			};
		}
		case "nsec":
		case "npub":
		case "note": return {
			type: t,
			data: Z.bytesToHex(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function ng(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		n = n.slice(2 + r), !(i.length < r) && (t[e] = t[e] || [], t[e].push(i));
	}
	return t;
}
function rg(e) {
	return og("nsec", e);
}
function ig(e) {
	return og("npub", e);
}
function ag(e) {
	return og("note", e);
}
function og(e, t) {
	let n = Z.hexToBytes(t), r = am.toWords(n);
	return am.encode(e, r, eg);
}
function sg(e) {
	let t = dg({
		0: [Z.hexToBytes(e.pubkey)],
		1: (e.relays || []).map((e) => jh.encode(e))
	}), n = am.toWords(t);
	return am.encode("nprofile", n, eg);
}
function cg(e) {
	let t = dg({
		0: [Z.hexToBytes(e.id)],
		1: (e.relays || []).map((e) => jh.encode(e)),
		2: e.author ? [Z.hexToBytes(e.author)] : []
	}), n = am.toWords(t);
	return am.encode("nevent", n, eg);
}
function lg(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	new DataView(t).setUint32(0, e.kind, !1);
	let n = dg({
		0: [jh.encode(e.identifier)],
		1: (e.relays || []).map((e) => jh.encode(e)),
		2: [Z.hexToBytes(e.pubkey)],
		3: [new Uint8Array(t)]
	}), r = am.toWords(n);
	return am.encode("naddr", r, eg);
}
function ug(e) {
	let t = dg({ 0: [jh.encode(e)] }), n = am.toWords(t);
	return am.encode("nrelay", n, eg);
}
function dg(e) {
	let t = [];
	return Object.entries(e).forEach(([e, n]) => {
		n.forEach((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), Z.concatBytes(...t);
}
Dh({}, {
	decrypt: () => pg,
	encrypt: () => fg
});
async function fg(e, t, n) {
	let r = mg(jf(e, "02" + t)), i = Uint8Array.from((0, Q.randomBytes)(16)), a = jh.encode(n), o = await crypto.subtle.importKey("raw", r, { name: "AES-CBC" }, !1, ["encrypt"]), s = await crypto.subtle.encrypt({
		name: "AES-CBC",
		iv: i
	}, o, a);
	return `${qp.encode(new Uint8Array(s))}?iv=${qp.encode(new Uint8Array(i.buffer))}`;
}
async function pg(e, t, n) {
	let [r, i] = n.split("?iv="), a = mg(jf(e, "02" + t)), o = await crypto.subtle.importKey("raw", a, { name: "AES-CBC" }, !1, ["decrypt"]), s = qp.decode(r), c = qp.decode(i), l = await crypto.subtle.decrypt({
		name: "AES-CBC",
		iv: c
	}, o, s);
	return Ah.decode(l);
}
function mg(e) {
	return e.slice(1, 33);
}
Dh({}, {
	queryProfile: () => vg,
	searchDomain: () => _g,
	useFetchImplementation: () => gg
});
var hg;
try {
	hg = fetch;
} catch {}
function gg(e) {
	hg = e;
}
async function _g(e, t = "") {
	try {
		return (await (await hg(`https://${e}/.well-known/nostr.json?name=${t}`)).json()).names;
	} catch {
		return {};
	}
}
async function vg(e) {
	let [t, n] = e.split("@");
	if (n || (n = t, t = "_"), !t.match(/^[A-Za-z0-9-_.]+$/) || !n.includes(".")) return null;
	let r;
	try {
		r = await (await hg(`https://${n}/.well-known/nostr.json?name=${t}`)).json();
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
Dh({}, {
	generateSeedWords: () => bg,
	privateKeyFromSeedWords: () => yg,
	validateWords: () => xg
});
function yg(e, t) {
	let n = Th.fromMasterSeed((0, cm.mnemonicToSeedSync)(e, t)).derive("m/44'/1237'/0'/0/0").privateKey;
	if (!n) throw Error("could not derive private key");
	return Z.bytesToHex(n);
}
function bg() {
	return (0, cm.generateMnemonic)(sm.wordlist);
}
function xg(e) {
	return (0, cm.validateMnemonic)(e, sm.wordlist);
}
Dh({}, { parse: () => Sg });
function Sg(e) {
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
Dh({}, { getPow: () => Cg });
function Cg(e) {
	return wg(Z.hexToBytes(e));
}
function wg(e) {
	let t, n, r;
	for (n = 0, t = 0; n < e.length && (r = Tg(e[n]), t += r, r === 8); n++);
	return t;
}
function Tg(e) {
	let t = 0;
	if (e === 0) return 8;
	for (; e >>= 1;) t++;
	return 7 - t;
}
Dh({}, {
	BECH32_REGEX: () => Eg,
	NOSTR_URI_REGEX: () => Dg,
	parse: () => kg,
	test: () => Og
});
var Eg = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/, Dg = RegExp(`nostr:(${Eg.source})`);
function Og(e) {
	return typeof e == "string" && RegExp(`^${Dg.source}$`).test(e);
}
function kg(e) {
	let t = e.match(RegExp(`^${Dg.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: tg(t[1])
	};
}
Dh({}, {
	createDelegation: () => Ag,
	getDelegator: () => jg
});
function Ag(e, t) {
	let n = [];
	(t.kind || -1) >= 0 && n.push(`kind=${t.kind}`), t.until && n.push(`created_at<${t.until}`), t.since && n.push(`created_at>${t.since}`);
	let r = n.join("&");
	if (r === "") throw Error("refusing to create a delegation without any conditions");
	let i = (0, ep.sha256)(jh.encode(`nostr:delegation:${t.pubkey}:${r}`)), a = Z.bytesToHex(Xf.signSync(i, e));
	return {
		from: kh(e),
		to: t.pubkey,
		cond: r,
		sig: a
	};
}
function jg(e) {
	let t = e.tags.find((e) => e[0] === "delegation" && e.length >= 4);
	if (!t) return null;
	let n = t[1], r = t[2], i = t[3], a = r.split("&");
	for (let t = 0; t < a.length; t++) {
		let [n, r, i] = a[t].split(/\b/);
		if ((n !== "kind" || r !== "=" || e.kind !== parseInt(i)) && !(n === "created_at" && r === "<" && e.created_at < parseInt(i)) && !(n === "created_at" && r === ">" && e.created_at > parseInt(i))) return null;
	}
	let o = (0, ep.sha256)(jh.encode(`nostr:delegation:${e.pubkey}:${r}`));
	return Xf.verifySync(i, o, n) ? n : null;
}
Dh({}, {
	matchAll: () => Ng,
	regex: () => Mg,
	replaceAll: () => Pg
});
var Mg = () => RegExp(`\\b${Dg.source}\\b`, "g");
function* Ng(e) {
	let t = e.matchAll(Mg());
	for (let e of t) {
		let [t, n] = e;
		yield {
			uri: t,
			value: n,
			decoded: tg(n),
			start: e.index,
			end: e.index + t.length
		};
	}
}
function Pg(e, t) {
	return e.replaceAll(Mg(), (e, n) => t({
		uri: e,
		value: n,
		decoded: tg(n)
	}));
}
Dh({}, {
	useFetchImplementation: () => Ig,
	validateGithub: () => Lg
});
var Fg;
try {
	Fg = fetch;
} catch {}
function Ig(e) {
	Fg = e;
}
async function Lg(e, t, n) {
	try {
		return await (await Fg(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
Dh({}, { authenticate: () => Rg });
var Rg = async ({ challenge: e, relay: t, sign: n }) => {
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
}, zg = {};
Dh(zg, {
	getZapEndpoint: () => Hg,
	makeZapReceipt: () => Gg,
	makeZapRequest: () => Ug,
	useFetchImplementation: () => Vg,
	validateZapRequest: () => Wg
});
var Bg;
try {
	Bg = fetch;
} catch {}
function Vg(e) {
	Bg = e;
}
async function Hg(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (n) {
			let { words: e } = am.decode(n, 1e3), r = am.fromWords(e);
			t = Ah.decode(r);
		} else if (r) {
			let [e, n] = r.split("@");
			t = `https://${n}/.well-known/lnurlp/${e}`;
		} else return null;
		let i = await (await Bg(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function Ug({ profile: e, event: t, amount: n, relays: r, comment: i = "" }) {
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
function Wg(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!zh(t)) return "Zap request is not a valid Nostr event.";
	if (!Bh(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!n[1].match(/^[a-f0-9]{64}$/)) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !r[1].match(/^[a-f0-9]{64}$/) ? "Zap request 'e' tag is not valid hex." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function Gg({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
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
Z.hmacSha256Sync = (e, ...t) => (0, um.hmac)(ep.sha256, e, Z.concatBytes(...t)), Z.sha256Sync = (...e) => (0, ep.sha256)(Z.concatBytes(...e));
var Kg = (e) => $h.decode(e).data, qg = (e) => $h.decode(e).data, Jg = {}, Yg = async (e) => {
	if (Jg[e]) return Jg[e];
	let t = new Qh(), n = [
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
}, Xg = (e) => JSON.parse(e.content), Zg = async (e) => {
	let t = await zg.getZapEndpoint(e);
	if (!t) throw Error("failed to retrieve zap endpoint :(");
	return t;
}, Qg = async (e, t) => {
	let n = t_() && !t;
	if (n) try {
		return {
			signedEvent: await window.nostr.signEvent(e),
			signedAnonymously: !1,
			usedAnonymousFallback: !1
		};
	} catch {}
	return e.tags.some((e) => e[0] === "anon") || e.tags.push(["anon"]), {
		signedEvent: Fh(e, Oh()),
		signedAnonymously: !0,
		usedAnonymousFallback: n
	};
}, $g = async ({ profile: e, nip19Target: t, amount: n, relays: r, comment: i, anon: a }) => {
	let o = zg.makeZapRequest({
		profile: e,
		event: t && t.startsWith("note") ? qg(t) : void 0,
		amount: n,
		relays: r,
		comment: i
	}), s = t && t.startsWith("naddr") ? qg(t) : void 0;
	if (s) {
		let e = s.relays ? s.relays.reduce((e, t) => `${t},${e}`, "") : "";
		o.tags.push([
			"a",
			`${s.kind}:${s.pubkey}:${s.identifier}`,
			e
		]);
	}
	return (!t_() || a) && o.tags.push(["anon"]), Qg(o, a);
}, e_ = async ({ zapEndpoint: e, amount: t, comment: n, authorId: r, nip19Target: i, normalizedRelays: a, anon: o }) => {
	let { signedEvent: s, signedAnonymously: c, usedAnonymousFallback: l } = await $g({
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
}, t_ = () => window !== void 0 && window.nostr !== void 0, n_ = ({ relays: e, invoice: t, onSuccess: n, recipientPubkey: r }) => {
	let i = new Qh(), a = Array.from(/* @__PURE__ */ new Set([...e, "wss://relay.ditto.pub"])), o = Math.round(Date.now() / 1e3), s = !1, c = null, l = null, u = () => {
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
}, r_ = "nostrZap.", i_ = "lightningUri", a_ = () => typeof localStorage < "u", o_ = (e) => {
	if (a_()) return localStorage.getItem(`${r_}${e}`);
}, s_ = (e, t) => {
	a_() && localStorage.setItem(`${r_}${e}`, t);
}, c_ = () => o_(i_), l_ = (e) => s_(i_, e), u_ = null, d_ = (e) => String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), f_ = (e) => {
	try {
		let { protocol: t } = new URL(e);
		return t === "https:" || t === "http:";
	} catch {
		return !1;
	}
}, p_ = (e, t) => {
	if (e?.lud16 && typeof e.lud16 == "string") return e.lud16;
	try {
		return new URL(t).host;
	} catch {
		return t;
	}
}, m_ = (e) => {
	if (typeof e != "string") return null;
	let t = e.trim();
	return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(t) ? t : null;
}, h_ = (e) => {
	e = e.replace(/^#/, ""), e.length === 3 && (e = e.split("").map((e) => e + e).join(""));
	let t = parseInt(e, 16);
	return {
		r: t >> 16 & 255,
		g: t >> 8 & 255,
		b: t & 255
	};
}, g_ = ({ r: e, g: t, b: n }) => (e * 299 + t * 587 + n * 114) / 1e3, __ = (e) => g_(h_(e)) < 128 ? "#fff" : "#000", v_ = (e) => {
	let t = document.createElement("dialog");
	return t.classList.add("nostr-zap-dialog"), t.innerHTML = e, t.addEventListener("click", function({ clientX: e, clientY: n }) {
		let { left: r, right: i, top: a, bottom: o } = t.getBoundingClientRect();
		(e !== 0 || n !== 0) && (e < r || e > i || n < a || n > o) && t.close();
	}), D_(), u_.appendChild(t), t;
}, y_ = (e = !1) => `<p class="zap-anon-notice">Extension signing was declined or failed. This zap ${e ? "was" : "will be"} sent anonymously.</p>`, b_ = () => {
	let e = v_(`
    <button class="close-button">X</button>
    ${y_(!0)}
    <button class="cta-button">OK</button>
  `);
	return e.addEventListener("close", function() {
		e.remove();
	}), e.querySelector(".close-button").addEventListener("click", function() {
		e.close();
	}), e.querySelector(".cta-button").addEventListener("click", function() {
		e.close();
	}), e;
}, x_ = ({ dialogHeader: e, invoice: t, relays: n, buttonColor: r, usedAnonymousFallback: i, recipientPubkey: a }) => {
	let o = c_(), s = m_(r), c = v_(`
        <button class="close-button">X</button>
        ${e}
        ${i ? y_() : ""}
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
          ${s ? `style="background-color: ${s}; color: ${__(s)}"` : ""} 
        >Open Wallet</button>
      `), l = c.querySelector(".qrcode"), u = c.querySelector("select[name=\"lightning-wallet\"]"), d = c.querySelector(".cta-button"), f = l.querySelector(".overlay"), p = n_({
		relays: n,
		invoice: t,
		recipientPubkey: a,
		onSuccess: () => {
			c.close();
		}
	});
	return new (/*@__PURE__*/ wd(kd))(l, {
		text: t,
		quietZone: 10
	}), l.addEventListener("click", function() {
		navigator.clipboard.writeText(t), f.classList.add("show"), setTimeout(() => f.classList.remove("show"), 2e3);
	}), d.addEventListener("click", function() {
		l_(u.value), window.location.href = `${u.value}${t}`;
	}), c.addEventListener("close", function() {
		p(), c.remove();
	}), c.querySelector(".close-button").addEventListener("click", function() {
		c.close();
	}), c;
}, S_ = async ({ npub: e, nip19Target: t, relays: n, buttonColor: r, anon: i }) => {
	let a = (e) => `${e.substring(0, 12)}...${e.substring(e.length - 12)}`, o = n ? n.split(",") : [
		"wss://relay.ditto.pub",
		"wss://relay.damus.io",
		"wss://nos.lol"
	], s = Kg(e), c = Yg(s), l = c.then(Zg), u = m_(r), d = "https://pbs.twimg.com/profile_images/1604195803748306944/LxHDoJ7P_400x400.jpg", f = async () => {
		let [n, r] = await Promise.all([c, l]), i = Xg(n), { picture: o, display_name: s, name: u } = i, f = o && f_(o) ? o : d;
		return `
      <h2>${d_(s || u || "")}</h2>
        <img
          src="${d_(f)}"
          width="80"
          height="80"
          alt="nostr user avatar"
        />
      <p class="zap-destination">${d_(p_(i, r))}</p>
      <p>${d_(a(t || e))}</p>
    `;
	}, p = v_(`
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
        <button data-value="21">21 \u{26A1}\u{FE0F}</button>
        <button data-value="69">69 \u{26A1}\u{FE0F}</button>
        <button data-value="420">420 \u{26A1}\u{FE0F}</button>
        <button data-value="1337">1337 \u{26A1}\u{FE0F}</button>
        <button data-value="5000">5k \u{26A1}\u{FE0F}</button>
        <button data-value="10000">10k \u{26A1}\u{FE0F}</button>
        <button data-value="21000">21k \u{26A1}\u{FE0F}</button>
        <button data-value="1000000">1M \u{26A1}\u{FE0F}</button>
      </div>
      <form>
        <input name="amount" type="number" placeholder="amount in sats" required />
        <input name="comment" placeholder="optional comment" />
        <button class="cta-button" 
          ${u ? `style="background-color: ${u}; color: ${__(u)}"` : ""} 
          type="submit" disabled>Zap</button>
      </form>
    `), m = p.querySelector(".preset-zap-options-container"), h = p.querySelector("form"), g = p.querySelector("input[name=\"amount\"]"), _ = p.querySelector("input[name=\"comment\"]"), v = p.querySelector("button[type=\"submit\"]"), y = p.querySelector(".dialog-header-container"), b = (t) => {
		p.close(), C_(t, e).showModal();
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
			let { invoice: e, usedAnonymousFallback: a } = await e_({
				zapEndpoint: await l,
				amount: n,
				comment: r,
				authorId: s,
				nip19Target: t,
				normalizedRelays: o,
				anon: i
			}), c = async () => {
				let t = x_({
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
					let e = b_();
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
}, C_ = (e, t) => {
	let n = v_(`
    <button class="close-button">X</button>
    <p class="error-message">${d_(e instanceof Error ? e.message : String(e ?? "Something went wrong"))}</p>
    <a href="https://nosta.me/${encodeURIComponent(String(t ?? ""))}" target="_blank" rel="noopener noreferrer">
      <button class="cta-button">View Nostr Profile</button>
    </a>
  `);
	return n.addEventListener("close", function() {
		n.remove();
	}), n.querySelector(".close-button").addEventListener("click", function() {
		n.close();
	}), n;
}, w_ = async ({ npub: e, noteId: t, naddr: n, relays: r, cachedAmountDialog: i, buttonColor: a, anon: o }) => {
	let s = i;
	try {
		return s ||= await S_({
			npub: e,
			nip19Target: n || t,
			relays: r,
			buttonColor: a,
			anon: o
		}), s.showModal(), window.matchMedia("(max-height: 932px)").matches || s.querySelector("input[name=\"amount\"]").focus(), s;
	} catch (t) {
		s && s.close(), C_(t, e).showModal();
	}
}, T_ = (e) => {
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
		}, t = await w_({
			npub: r,
			noteId: i,
			naddr: a,
			relays: o,
			cachedAmountDialog: t,
			buttonColor: s,
			anon: c
		});
	});
}, E_ = (e) => {
	document.querySelectorAll(e || "[data-npub]").forEach(T_);
}, D_ = () => {
	if (u_) return;
	let e = document.createElement("style");
	e.innerHTML = "\n      .nostr-zap-dialog {\n        width: 424px;\n        min-width: 376px;\n        margin: auto;\n        box-sizing: content-box;\n        border: none;\n        border-radius: 10px;\n        padding: 36px;\n        text-align: center;\n        font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto,\n          Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif;\n        background-color: white;\n      }\n      .nostr-zap-dialog[open],\n      .nostr-zap-dialog form {\n        display: block;\n        max-width: fit-content;\n      }\n      .nostr-zap-dialog form {\n        padding: 0;\n        width: 100%;\n      }\n      .nostr-zap-dialog img {\n        display: inline;\n        border-radius: 50%;\n      }\n      .nostr-zap-dialog h2 {\n        font-size: 1.5em;\n        font-weight: bold;\n        color: black;\n      }\n      .nostr-zap-dialog p {\n        font-size: 1em;\n        font-weight: normal;\n        color: black;\n      }\n      .nostr-zap-dialog h2,\n      .nostr-zap-dialog p,\n      .nostr-zap-dialog .skeleton-placeholder {\n        margin: 4px;\n        word-wrap: break-word;\n      }\n      .nostr-zap-dialog button {\n        background-color: inherit;\n        padding: 12px 0;\n        border-radius: 5px;\n        border: none;\n        font-size: 16px;\n        cursor: pointer;\n        border: 1px solid rgb(226, 232, 240);\n        width: 100px;\n        max-width: 100px;\n        max-height: 52px;\n        white-space: nowrap;\n        color: black;\n        box-sizing: border-box;\n      }\n      .nostr-zap-dialog button:hover {\n        background-color: #edf2f7;\n      }\n      .nostr-zap-dialog button:disabled {\n        opacity: 0.5;\n        cursor: not-allowed;\n      }\n      .nostr-zap-dialog .cta-button {\n        background-color: #7f00ff;\n        color: #fff;\n        width: 100%;\n        max-width: 100%;\n        margin-top: 16px;\n      }\n      .nostr-zap-dialog .cta-button:hover {\n        background-color: indigo;\n      }\n      .nostr-zap-dialog .close-button {\n        background-color: inherit;\n        color: black;\n        border-radius: 50%;\n        width: 42px;\n        height: 42px;\n        position: absolute;\n        top: 8px;\n        right: 8px;\n        padding: 12px;\n        border: none;\n      }\n      .nostr-zap-dialog .preset-zap-options-container {\n        display: flex;\n        flex-wrap: wrap;\n        justify-content: space-between;\n        margin: 24px 0 8px 0;\n        height: 120px;\n      }\n      .nostr-zap-dialog input {\n        padding: 12px;\n        border-radius: 5px;\n        border: none;\n        font-size: 16px;\n        width: 100%;\n        max-width: 100%;\n        background-color: #f7fafc;\n        color: #1a202c;\n        box-shadow: none;\n        box-sizing: border-box;\n        margin-bottom: 16px;\n        border: 1px solid lightgray;\n      }\n      .nostr-zap-dialog .spinner {\n        display: flex;\n        justify-content: center;\n        align-items: center;\n      }\n      .nostr-zap-dialog .spinner:after {\n        content: \" \";\n        display: block;\n        width: 12px;\n        height: 12px;\n        border-radius: 50%;\n        border: 4px solid #fff;\n        border-color: #fff transparent #fff transparent;\n        animation: nostr-zap-dialog-spinner 1.2s linear infinite;\n        margin-left: 8px;\n      }\n      .nostr-zap-dialog .error-message {\n        text-align: left;\n        color: red;\n        margin-top: 8px;\n      }\n      .nostr-zap-dialog .zap-destination {\n        font-size: 0.875em;\n        color: #4a5568;\n        margin: 4px;\n        word-break: break-word;\n      }\n      .nostr-zap-dialog .zap-anon-notice {\n        font-size: 0.875em;\n        color: #744210;\n        margin: 8px 0 0 0;\n        word-break: break-word;\n      }\n      .nostr-zap-dialog .qrcode {\n        position: relative;\n        display: inline-block;\n        margin-top: 24px;\n      }\n      .nostr-zap-dialog .qrcode .overlay {\n        position: absolute;\n        color: white;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        background-color: rgba(127, 17, 224, 0.8);\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        opacity: 0;\n      }\n      .nostr-zap-dialog .qrcode .overlay.show {\n        opacity: 1;\n      }\n      @keyframes nostr-zap-dialog-spinner {\n        0% {\n          transform: rotate(0deg);\n        }\n        100% {\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes nostr-zap-dialog-skeleton-pulse {\n        0% {\n          opacity: 0.6;\n        }\n        50% {\n          opacity: 0.8;\n        }\n        100% {\n          opacity: 0.6;\n        }\n      }\n      .nostr-zap-dialog .skeleton-placeholder {\n        animation-name: nostr-zap-dialog-skeleton-pulse;\n        animation-duration: 1.5s;\n        animation-iteration-count: infinite;\n        animation-timing-function: ease-in-out;\n        background-color: #e8e8e8;\n        border-radius: 4px;\n        margin: 4px auto;\n      }\n      .nostr-zap-dialog p.skeleton-placeholder {\n        height: 20px;\n        width: 200px;\n      }\n      .nostr-zap-dialog h2.skeleton-placeholder {\n        height: 28px;\n        width: 300px;\n      }\n      .nostr-zap-dialog select[name=\"lightning-wallet\"] {\n        appearance: none;\n        background-color: white;\n        background-image: url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"%232D3748\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><path d=\"M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z\" /></svg>');\n        background-repeat: no-repeat;\n        background-position: right 0.7rem center;\n        background-size: 16px;\n        border: 1px solid #CBD5E0;\n        padding: 0.5rem 1rem;\n        font-size: 1rem;\n        border-radius: 0.25rem;\n        width: 100%;\n        margin-top: 24px;\n        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n        cursor: pointer;\n      }\n      .nostr-zap-dialog select[name=\"lightning-wallet\"]:focus {\n        outline: none;\n        border-color: #4FD1C5;\n        box-shadow: 0 0 0 2px #4FD1C5;\n      }\n      @media only screen and (max-width: 480px) {\n        .nostr-zap-dialog {\n          padding: 18px;\n        }\n\n        .nostr-zap-dialog button {\n          width: 92px;\n          max-width: 92px;\n        }\n      }\n      @media only screen and (max-width: 413px) {\n        .nostr-zap-dialog {\n          min-width: 324px;\n        }\n        .nostr-zap-dialog button {\n          width: 78px;\n          max-width: 78px;\n        }\n      }\n  ";
	let t = document.createElement("div");
	document.body.appendChild(t), u_ = t.attachShadow({ mode: "closed" }), u_.appendChild(e);
}, O_ = () => {
	D_(), E_();
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", O_) : O_(), window.nostrZap = {
	init: w_,
	initTarget: T_,
	initTargets: E_
};
var k_ = l("<span class=\"refresh-spinner-slot svelte-1x7qm6n\" aria-hidden=\"true\"><!></span>"), A_ = l("<div class=\"rotate-right-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></div>"), j_ = l("<!> <span class=\"btn-text\"> </span>", 1), M_ = l("<p role=\"status\"> </p>"), N_ = l("<span class=\"host-relay-note svelte-1x7qm6n\"> </span>"), P_ = l("<span class=\"relay-check-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></span>"), F_ = l("<div class=\"relay-copy-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></div>"), I_ = l("<li class=\"svelte-1x7qm6n\"><span class=\"relay-url svelte-1x7qm6n\"> </span> <span><!></span> <span><!></span> <div class=\"relay-copy-cell svelte-1x7qm6n\"><!></div></li>"), L_ = l("<div class=\"relay-list-header svelte-1x7qm6n\" aria-hidden=\"true\"><span> </span> <span> </span> <span> </span> <span class=\"relay-copy-column\" aria-hidden=\"true\"></span></div> <ul class=\"svelte-1x7qm6n\"></ul>", 1), R_ = l("<span style=\"color: #888;\"> </span>"), z_ = l("<div class=\"setting-section svelte-1x7qm6n\"><div class=\"setting-row\"><div class=\"setting-label-with-icon svelte-1x7qm6n\"><span class=\"setting-menu-icon setting-menu-mask-icon relay-refresh-setting-icon svelte-1x7qm6n\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <div class=\"setting-control svelte-1x7qm6n\"><!></div></div> <!> <div class=\"setting-info svelte-1x7qm6n\"><!> <div class=\"relay-list svelte-1x7qm6n\"><!></div></div></div>"), B_ = {
	hash: "svelte-1x7qm6n",
	code: ".setting-section.svelte-1x7qm6n {gap:20px;}.setting-label-with-icon.svelte-1x7qm6n {flex:1 1 auto;}.setting-control.svelte-1x7qm6n {flex-shrink:0;}.setting-control.svelte-1x7qm6n .btn-text {white-space:nowrap;}.refresh-spinner-slot.svelte-1x7qm6n {display:flex;width:24px;height:24px;align-items:center;justify-content:center;flex-shrink:0;}.refresh-spinner-slot.svelte-1x7qm6n .refresh-spinner {width:20px;color:currentColor;}.relay-refresh-setting-icon.svelte-1x7qm6n {mask-image:var(--ehagaki-icon-73796e635f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.setting-info.svelte-1x7qm6n {margin-inline-start:10px;}.host-relay-note.svelte-1x7qm6n {display:block;margin:0 10px 4px;color:var(--text-light);font-size:0.8125rem;}.rotate-right-icon.svelte-1x7qm6n {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.relay-list.svelte-1x7qm6n {margin-inline-start:10px;.relay-list-header:where(.svelte-1x7qm6n),\n        li:where(.svelte-1x7qm6n) {display:grid;grid-template-columns:minmax(0, 1fr) 48px 52px 44px;align-items:stretch;column-gap:8px;}.relay-list-header:where(.svelte-1x7qm6n) {align-items:center;margin-top:0;padding-bottom:4px;border-bottom:1px solid var(--border-hr);color:var(--text-light);font-size:0.8125rem;font-weight:600;}ul:where(.svelte-1x7qm6n) {margin:0;padding-inline-start:0;font-size:0.9375rem;list-style:none;}li:where(.svelte-1x7qm6n) {color:var(--text-light);padding:0;border-bottom:1px solid var(--border-hr);}li:where(.svelte-1x7qm6n) > :where(.svelte-1x7qm6n):not(.relay-copy-cell) {padding-block:6px;}li:where(.svelte-1x7qm6n):last-child {border-bottom:none;}.relay-url:where(.svelte-1x7qm6n),\n        .relay-capability:where(.svelte-1x7qm6n) {align-self:center;}.relay-url:where(.svelte-1x7qm6n) {min-width:0;overflow-wrap:anywhere;}.relay-copy-cell:where(.svelte-1x7qm6n) {display:flex;align-items:stretch;justify-content:flex-end;min-width:0;min-height:44px;}button.relay-copy-btn {width:44px;min-width:44px;height:100%;min-height:44px;padding:0;border:none;border-radius:0;opacity:1;backdrop-filter:none;--btn-bg: var(--dialog-bg);background-color:transparent;background-image:none;}\n\n        @media (hover: hover) and (pointer: fine) {button.relay-copy-btn:hover:not(:disabled) {background-color:var(--button-hover-bg);color:var(--button-hover-color);}button.relay-copy-btn:hover:not(:disabled) .relay-copy-icon {background-color:var(--icon-hover-color);}\n        }.relay-copy-icon:where(.svelte-1x7qm6n) {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.relay-capability:where(.svelte-1x7qm6n) {color:var(--text-light);font-weight:700;text-align:center;}.relay-capability.enabled:where(.svelte-1x7qm6n) {color:var(--theme);}.relay-check-icon:where(.svelte-1x7qm6n) {display:inline-block;width:20px;height:20px;vertical-align:middle;mask-image:var(--ehagaki-icon-636865636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}"
};
function V_(e, t) {
	p(t, !0), d(e, B_);
	let n = () => ne(he, "$_", o), [o, s] = ee(), c = B(t, "hostRelayConfigActive", 3, !1);
	function l(e) {
		return e ? Array.isArray(e) ? e.map((e) => ({
			url: ue.normalizeRelayUrl(e),
			read: !0,
			write: !0
		})) : Object.entries(e).map(([e, t]) => ({
			url: ue.normalizeRelayUrl(e),
			read: t.read,
			write: t.write
		})) : [];
	}
	let h = r(() => l(t.relayConfig)), _ = E(!1), v = E(!1), x = r(() => n()(c() ? "settingsDialog.refresh_profile_and_follows" : "settingsDialog.refresh_relays_profile_and_follows"));
	async function C() {
		if (!P(_)) {
			V(_, !0), V(v, !1);
			try {
				V(v, await t.onRefreshRelaysAndProfile?.() === "unavailable");
			} finally {
				V(_, !1);
			}
		}
	}
	async function w(e, t) {
		return t.stopPropagation(), ft(e, "URL", navigator, window);
	}
	var T = z_(), D = k(T), O = k(D), A = M(k(O), 2), j = L(A, !0);
	m(O);
	var N = M(O, 2), I = k(N);
	{
		let e = r(() => P(_) ? "true" : void 0);
		Ke(I, {
			variant: "default",
			shape: "rounded",
			contentLayout: "iconText",
			className: "refresh-relays-profile-btn",
			onClick: C,
			get disabled() {
				return P(_);
			},
			get ariaLabel() {
				return P(x);
			},
			get "aria-busy"() {
				return P(e);
			},
			children: (e, t) => {
				var r = j_(), i = z(r), a = (e) => {
					var t = k_(), n = k(t);
					nt(n, {
						variant: "spinner",
						showLoader: !0,
						loaderSize: 20,
						ariaHidden: !0,
						customClass: "refresh-spinner"
					}), m(t), u(e, t);
				}, o = (e) => {
					var t = A_();
					u(e, t);
				};
				b(i, (e) => {
					P(_) ? e(a) : e(o, -1);
				});
				var s = M(i, 2), c = L(s, !0);
				F((e) => y(c, e), [() => n()("settingsDialog.refresh")]), u(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	m(N), m(D);
	var R = M(D, 2), te = (e) => {
		var t = M_(), r = L(t, !0);
		F((e) => y(r, e), [() => n()("settingsDialog.follow_list_refresh_failed")]), u(e, t);
	};
	b(R, (e) => {
		P(v) && e(te);
	});
	var re = M(R, 2), ie = k(re), ae = (e) => {
		var t = N_(), r = L(t, !0);
		F((e) => y(r, e), [() => n()("settingsDialog.host_relay_config") || "ホストから一時的に指定されています"]), u(e, t);
	};
	b(ie, (e) => {
		c() && e(ae);
	});
	var oe = M(ie, 2), se = k(oe), ce = (e) => {
		var t = L_(), a = z(t), o = k(a), s = L(o, !0), c = M(o, 2), l = L(c, !0), d = M(c, 2), p = L(d, !0);
		f(2), m(a);
		var _ = M(a, 2);
		g(_, 21, () => P(h), (e) => e.url, (e, t) => {
			var a = I_(), o = k(a), s = L(o, !0), c = M(o, 2);
			let l;
			var d = k(c), f = (e) => {
				var t = P_();
				u(e, t);
			}, p = (e) => {
				var t = S("–");
				u(e, t);
			};
			b(d, (e) => {
				P(t).read ? e(f) : e(p, -1);
			}), m(c);
			var h = M(c, 2);
			let g;
			var _ = k(h), v = (e) => {
				var t = P_();
				u(e, t);
			}, x = (e) => {
				var t = S("–");
				u(e, t);
			};
			b(_, (e) => {
				P(t).write ? e(v) : e(x, -1);
			}), m(h);
			var C = M(h, 2), T = k(C);
			{
				let e = r(() => `${n()("settingsDialog.copy_relay_url") || "リレーURLをコピー"}: ${P(t).url}`), i = r(() => n()("common.copySuccess"));
				Ke(T, {
					shape: "square",
					variant: "default",
					className: "relay-copy-btn",
					get ariaLabel() {
						return P(e);
					},
					onClick: (e) => w(P(t).url, e),
					get floatingMessage() {
						return P(i);
					},
					children: (e, t) => {
						var n = F_();
						u(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			m(C), m(a), F((e, n) => {
				y(s, P(t).url), l = i(c, 1, "relay-capability svelte-1x7qm6n", null, l, { enabled: P(t).read }), H(c, "aria-label", e), g = i(h, 1, "relay-capability svelte-1x7qm6n", null, g, { enabled: P(t).write }), H(h, "aria-label", n);
			}, [() => P(t).read ? n()("settingsDialog.relay_read_enabled") || "Read enabled" : n()("settingsDialog.relay_read_disabled") || "Read disabled", () => P(t).write ? n()("settingsDialog.relay_write_enabled") || "Write enabled" : n()("settingsDialog.relay_write_disabled") || "Write disabled"]), u(e, a);
		}), m(_), F((e, t, n) => {
			y(s, e), y(l, t), y(p, n);
		}, [
			() => n()("settingsDialog.relay") || "リレー",
			() => n()("settingsDialog.relay_read") || "Read",
			() => n()("settingsDialog.relay_write") || "Write"
		]), u(e, t);
	}, le = (e) => {
		var t = R_(), r = L(t, !0);
		F((e) => y(r, e), [() => n()("settingsDialog.no_relay_info") || "リレー情報なし"]), u(e, t);
	};
	b(se, (e) => {
		P(h).length > 0 ? e(ce) : e(le, -1);
	}), m(oe), m(re), m(T), F(() => y(j, P(x))), u(e, T), a(), s();
}
var H_ = l("<div class=\"local-relay-url-clear-icon svg-icon svelte-zqf0o\" aria-hidden=\"true\"></div>"), U_ = l("<div class=\"setting-section\"><div class=\"setting-row local-relay-row svelte-zqf0o\"><div class=\"setting-label-with-icon local-relay-label-group svelte-zqf0o\"><span class=\"setting-menu-icon setting-menu-mask-icon local-relay-setting-icon svelte-zqf0o\" aria-hidden=\"true\"></span> <label id=\"local-relay-url-label\" class=\"setting-label local-relay-label svelte-zqf0o\" for=\"local-relay-url\"> </label></div> <div class=\"setting-control local-relay-control svelte-zqf0o\"><div class=\"local-relay-url-input-shell svelte-zqf0o\"><input id=\"local-relay-url\" class=\"local-relay-url-input svelte-zqf0o\" type=\"url\" placeholder=\"ws://127.0.0.1:4869/\" aria-describedby=\"local-relay-error\"/> <!></div> <span id=\"local-relay-error\" class=\"svelte-zqf0o\"><!></span> <div class=\"actions svelte-zqf0o\"><!> <!></div></div></div></div>"), W_ = {
	hash: "svelte-zqf0o",
	code: ".local-relay-row.svelte-zqf0o {align-items:flex-start;gap:12px;}.local-relay-label-group.svelte-zqf0o {flex:1 1 auto;min-width:0;align-items:flex-start;padding-block-start:10px;}.local-relay-setting-icon.svelte-zqf0o {mask-image:var(--ehagaki-icon-646576696365735f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.local-relay-label.svelte-zqf0o {flex:1 1 auto;min-width:0;margin-block:0;align-items:flex-start;}.local-relay-control.svelte-zqf0o {flex:0 1 260px;min-width:0;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:4px;margin-block:0;}.local-relay-url-input-shell.svelte-zqf0o {position:relative;display:flex;align-items:center;min-width:0;width:100%;}.local-relay-url-input.svelte-zqf0o {box-sizing:border-box;flex:1 1 auto;width:100%;min-width:0;min-height:44px;padding:8px 47px 8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.local-relay-url-input[aria-invalid=\"true\"].svelte-zqf0o {border-color:var(--danger);}.ehagaki-app-root button.local-relay-url-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.local-relay-url-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.local-relay-url-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.local-relay-url-clear-button:focus-visible,\n    .ehagaki-app-root button.local-relay-url-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.local-relay-url-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.local-relay-url-clear-icon.svelte-zqf0o {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}#local-relay-error.svelte-zqf0o {color:var(--danger);font-size:0.875rem;line-height:1.4;}.actions.svelte-zqf0o {display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:flex-end;}"
};
function G_(t, n) {
	p(n, !0), d(t, W_);
	let i = () => ne(he, "$_", o), [o, s] = ee(), c = E(j(W.localRelayUrl ?? "")), l = E(null), h = E(null);
	function g(e) {
		if (e.trim() && !ze(e)) V(l, "invalid");
		else try {
			W.setLocalRelayUrl(e), V(c, W.localRelayUrl ?? "", !0), V(l, null);
		} catch {
			V(l, "storage");
		}
	}
	function _() {
		V(c, ""), V(l, null), setTimeout(() => {
			P(h)?.focus({ preventScroll: !0 });
		}, 0);
	}
	var v = U_(), x = k(v), C = k(x), w = M(k(C), 2), D = L(w, !0);
	m(C);
	var N = M(C, 2), I = k(N), R = k(I);
	T(R), H(R, "spellcheck", !1), O(R, (e) => V(h, e), () => P(h));
	var z = M(R, 2), te = (e) => {
		{
			let t = r(() => i()("clearInput") || "入力内容を消去");
			Ke(e, {
				type: "button",
				className: "local-relay-url-clear-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return P(t);
				},
				onClick: _,
				get onmousedown() {
					return mt;
				},
				get ontouchstart() {
					return mt;
				},
				children: (e, t) => {
					var n = H_();
					u(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	b(z, (e) => {
		P(c).length > 0 && e(te);
	}), m(I);
	var B = M(I, 2), re = k(B), ie = (e) => {
		var t = S();
		F((e) => y(t, e), [() => i()(`settingsDialog.local_relay_${P(l)}_error`)]), u(e, t);
	};
	b(re, (e) => {
		P(l) && e(ie);
	}), m(B);
	var ae = M(B, 2), oe = k(ae);
	Ke(oe, {
		variant: "default",
		shape: "rounded",
		onClick: () => g(P(c)),
		children: (e, t) => {
			f();
			var n = S();
			F((e) => y(n, e), [() => i()("settingsDialog.local_relay_save")]), u(e, n);
		},
		$$slots: { default: !0 }
	});
	var se = M(oe, 2);
	Ke(se, {
		variant: "default",
		shape: "rounded",
		onClick: () => g(""),
		children: (e, t) => {
			f();
			var n = S();
			F((e) => y(n, e), [() => i()("settingsDialog.local_relay_clear")]), u(e, n);
		},
		$$slots: { default: !0 }
	}), m(ae), m(N), m(x), m(v), F((e) => {
		y(D, e), H(R, "aria-invalid", P(l) === "invalid" ? "true" : void 0), H(B, "role", P(l) ? "alert" : void 0);
	}, [() => i()("settingsDialog.local_relay_url")]), e("input", R, () => {
		V(l, null);
	}), A(R, () => P(c), (e) => V(c, e)), u(t, v), a(), s();
}
h(["input"]);
var K_ = l("<table class=\"popover-table svelte-7juqqk\"><thead class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th></tr></thead><tbody class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr></tbody></table>"), q_ = l("<div class=\"radio-pair svelte-7juqqk\"></div>"), J_ = l("<table class=\"popover-table svelte-7juqqk\"><thead class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th></tr></thead><tbody class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr></tbody></table>"), Y_ = l("<div class=\"setting-section svelte-7juqqk\"><div class=\"setting-row compression-setting-row svelte-7juqqk\"><div class=\"setting-label-wrapper svelte-7juqqk\"><div class=\"setting-label-with-icon svelte-7juqqk\"><span class=\"setting-menu-icon setting-menu-mask-icon image-quality-icon svelte-7juqqk\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <!></div> <!></div></div> <div class=\"setting-section svelte-7juqqk\"><div class=\"setting-row compression-setting-row svelte-7juqqk\"><div class=\"setting-label-wrapper svelte-7juqqk\"><div class=\"setting-label-with-icon svelte-7juqqk\"><span class=\"setting-menu-icon setting-menu-mask-icon video-quality-icon svelte-7juqqk\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <!></div> <!></div></div>", 1), X_ = {
	hash: "svelte-7juqqk",
	code: ".setting-label-wrapper.svelte-7juqqk {display:flex;align-items:center;gap:4px;flex-wrap:wrap;flex:1 1 auto;min-width:0;}.setting-label-with-icon.svelte-7juqqk {flex:0 1 auto;max-width:calc(100% - 48px);}.image-quality-icon.svelte-7juqqk {mask-image:var(--ehagaki-icon-696d6167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.video-quality-icon.svelte-7juqqk {mask-image:var(--ehagaki-icon-6d6f7669655f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 430px) {.compression-setting-row.svelte-7juqqk {flex-direction:column;align-items:stretch;gap:8px;}.compression-setting-row > .setting-control.radio-group {width:100%;justify-content:flex-end;margin-block:0;}\n    }.popover-table {border-collapse:collapse;font-size:1rem;th.svelte-7juqqk,\n        td.svelte-7juqqk {padding:4px 8px;text-align:start;}th.svelte-7juqqk {font-weight:600;border-bottom:1px solid var(--border);}td.svelte-7juqqk {font-weight:normal;}}.radio-group {display:flex;gap:4px;flex-wrap:wrap;button {font-size:0.875rem;padding:10px;min-height:50px;min-width:44px;font-weight:normal;}}.radio-pair.svelte-7juqqk {display:flex;gap:4px;}"
};
function Z_(e, t) {
	p(t, !0), d(e, X_);
	let n = () => ne(he, "$_", i), [i, s] = ee();
	var c = Y_(), l = z(c), h = k(l), _ = k(h), v = k(_), b = M(k(v), 2), x = L(b, !0);
	m(v);
	var C = M(v, 2);
	{
		let e = r(() => n()("settingsDialog.image_compression_settings_description"));
		Dt(C, {
			side: "top",
			get ariaLabel() {
				return P(e);
			},
			children: (e, t) => {
				var r = K_(), i = k(r), a = k(i), o = k(a), s = L(o, !0), c = M(o), l = L(c, !0), d = M(c), f = L(d, !0);
				m(a), m(i);
				var p = M(i), h = k(p), g = k(h), _ = L(g, !0), v = M(g), b = L(v), x = M(v), S = L(x);
				m(h);
				var C = M(h), w = k(C), T = L(w, !0), E = M(w), D = L(E), O = M(E), A = L(O);
				m(C);
				var j = M(C), N = k(j), P = L(N, !0), I = M(N), R = L(I), ee = M(I), z = L(ee);
				m(j), m(p), m(r), F((e, t, n, r, i, a, o, c, u) => {
					y(s, e), y(l, t), y(f, n), y(_, r), y(b, `${Ne.high.maxShortEdge ?? ""}px`), y(S, `${i ?? ""}%`), y(T, a), y(D, `${Ne.medium.maxShortEdge ?? ""}px`), y(A, `${o ?? ""}%`), y(P, c), y(R, `${Ne.low.maxShortEdge ?? ""}px`), y(z, `${u ?? ""}%`);
				}, [
					() => n()("settingsDialog.info_header_setting"),
					() => n()("settingsDialog.info_header_short_edge"),
					() => n()("settingsDialog.info_header_quality"),
					() => n()("settingsDialog.quality_high"),
					() => Math.round(Ne.high.quality * 100),
					() => n()("settingsDialog.quality_medium"),
					() => Math.round(Ne.medium.quality * 100),
					() => n()("settingsDialog.quality_low"),
					() => Math.round(Ne.low.quality * 100)
				]), u(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	m(_);
	var w = M(_, 2);
	{
		let e = r(() => n()("settingsDialog.image_quality_setting"));
		o(w, () => yt, (n, r) => {
			r(n, {
				class: "setting-control radio-group",
				name: "compression",
				orientation: "horizontal",
				get value() {
					return t.selectedCompression;
				},
				get "aria-label"() {
					return P(e);
				},
				get onValueChange() {
					return t.onCompressionChange;
				},
				children: (e, n) => {
					var r = te(), i = z(r);
					g(i, 17, () => t.compressionPairs, se, (e, t) => {
						var n = q_();
						g(n, 21, () => P(t), se, (e, t) => {
							gt(e, {
								get value() {
									return P(t).value;
								},
								variant: "default",
								shape: "rounded",
								get ariaLabel() {
									return P(t).label;
								},
								children: (e, n) => {
									f();
									var r = S();
									F(() => y(r, P(t).label)), u(e, r);
								},
								$$slots: { default: !0 }
							});
						}), m(n), u(e, n);
					}), u(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	m(h), m(l);
	var T = M(l, 2), E = k(T), D = k(E), O = k(D), A = M(k(O), 2), j = L(A, !0);
	m(O);
	var N = M(O, 2);
	{
		let e = r(() => n()("settingsDialog.video_compression_settings_description"));
		Dt(N, {
			side: "top",
			get ariaLabel() {
				return P(e);
			},
			children: (e, t) => {
				var r = J_(), i = k(r), a = k(i), o = k(a), s = L(o, !0), c = M(o), l = L(c, !0);
				m(a), m(i);
				var d = M(i), f = k(d), p = k(f), h = L(p, !0), g = M(p), _ = L(g);
				m(f);
				var v = M(f), b = k(v), x = L(b, !0), S = M(b), C = L(S);
				m(v);
				var w = M(v), T = k(w), E = L(T, !0), D = M(T), O = L(D);
				m(w), m(d), m(r), F((e, t, n, r, i) => {
					y(s, e), y(l, t), y(h, n), y(_, `${je.high.maxSize ?? ""}px`), y(x, r), y(C, `${je.medium.maxSize ?? ""}px`), y(E, i), y(O, `${je.low.maxSize ?? ""}px`);
				}, [
					() => n()("settingsDialog.info_header_setting"),
					() => n()("settingsDialog.info_header_pixels"),
					() => n()("settingsDialog.quality_high"),
					() => n()("settingsDialog.quality_medium"),
					() => n()("settingsDialog.quality_low")
				]), u(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	m(D);
	var I = M(D, 2);
	{
		let e = r(() => n()("settingsDialog.video_quality_setting"));
		o(I, () => yt, (n, r) => {
			r(n, {
				class: "setting-control radio-group",
				name: "videoCompression",
				orientation: "horizontal",
				get value() {
					return t.selectedVideoCompression;
				},
				get "aria-label"() {
					return P(e);
				},
				get onValueChange() {
					return t.onVideoCompressionChange;
				},
				children: (e, n) => {
					var r = te(), i = z(r);
					g(i, 17, () => t.videoCompressionPairs, se, (e, t) => {
						var n = q_();
						g(n, 21, () => P(t), se, (e, t) => {
							gt(e, {
								get value() {
									return P(t).value;
								},
								variant: "default",
								shape: "rounded",
								get ariaLabel() {
									return P(t).label;
								},
								children: (e, n) => {
									f();
									var r = S();
									F(() => y(r, P(t).label)), u(e, r);
								},
								$$slots: { default: !0 }
							});
						}), m(n), u(e, n);
					}), u(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	m(E), m(T), F((e, t) => {
		y(x, e), y(j, t);
	}, [() => n()("settingsDialog.image_quality_setting"), () => n()("settingsDialog.video_quality_setting")]), u(e, c), a(), s();
}
var Q_ = l("<option> </option>"), $_ = l("<div class=\"url-clear-input-icon svg-icon svelte-odrb59\" aria-hidden=\"true\"></div>"), ev = l("<span class=\"form-error svelte-odrb59\" role=\"alert\"> </span>"), tv = l("<label class=\"svelte-odrb59\"><span> </span> <select class=\"svelte-odrb59\"><option>Blossom</option><option>NIP-96 legacy</option><option>Custom HTTP</option></select></label> <div class=\"url-field svelte-odrb59\"><label for=\"upload-destination-url-input\" class=\"svelte-odrb59\"><span>URL</span></label> <div class=\"url-input-shell svelte-odrb59\"><input id=\"upload-destination-url-input\" class=\"upload-destination-url-input svelte-odrb59\" inputmode=\"url\"/> <!></div> <!></div>", 1), nv = l("<div class=\"destination-form svelte-odrb59\"><label class=\"svelte-odrb59\"><span> </span> <select class=\"svelte-odrb59\"><optgroup label=\"Blossom\"></optgroup><optgroup label=\"NIP-96\"></optgroup><option>custom</option></select></label> <!> <div class=\"checkbox-group svelte-odrb59\"><label class=\"checkbox-row svelte-odrb59\"><input type=\"checkbox\" class=\"svelte-odrb59\"/> <span> </span></label> <label class=\"checkbox-row svelte-odrb59\"><input type=\"checkbox\" class=\"svelte-odrb59\"/> <span> </span></label></div> <div class=\"form-actions svelte-odrb59\"><!> <!></div></div>"), rv = l("<span class=\"btn-text\"> </span>"), iv = l("<div class=\"blossom-test-popover svelte-odrb59\"><p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p></div>"), av = l("<span class=\"badge default-badge svelte-odrb59\"> </span>"), ov = l("<span class=\"badge muted svelte-odrb59\"> </span>"), sv = l("<button type=\"button\" class=\"mime-toggle svelte-odrb59\"> </button>"), cv = l("<span class=\"more-icon svg-icon svelte-odrb59\" aria-hidden=\"true\"></span>"), lv = l("<!> <!> <!> <!> <!> <!>", 1), uv = l("<!> <!>", 1), dv = l("<span class=\"test-result-detail svelte-odrb59\"> </span>"), fv = l("<span> </span> <!>", 1), pv = l("<div role=\"status\" aria-live=\"polite\"><!></div>"), mv = l("<div class=\"destination-row svelte-odrb59\" role=\"listitem\"><div class=\"destination-main svelte-odrb59\"><div class=\"destination-content svelte-odrb59\"><div class=\"destination-title svelte-odrb59\"><span class=\"destination-name svelte-odrb59\"> </span> <!> <!></div> <div class=\"destination-meta svelte-odrb59\"> </div> <div class=\"destination-meta mime-meta svelte-odrb59\"><span> </span> <!></div></div> <div class=\"destination-actions svelte-odrb59\"><!> <!></div></div> <!> <!></div>"), hv = l("<div class=\"bud03-popover svelte-odrb59\"><p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p></div>"), gv = l("<p> <!></p>"), _v = l("<div class=\"test-result svelte-odrb59\" role=\"status\" aria-live=\"polite\"><p> </p> <!></div>"), vv = l("<section class=\"relay-sync-section svelte-odrb59\"><div class=\"relay-sync-toolbar svelte-odrb59\"><div class=\"section-heading svelte-odrb59\"><h3 class=\"svelte-odrb59\"> </h3></div> <div class=\"panel-actions svelte-odrb59\"><!> <!></div> <!></div> <!></section>"), yv = l("<div class=\"upload-panel svelte-odrb59\"><div class=\"list-heading svelte-odrb59\"><div class=\"section-heading svelte-odrb59\"><h3 class=\"svelte-odrb59\"> </h3> <!></div> <!></div> <!> <div class=\"destination-list svelte-odrb59\" role=\"list\"></div> <!></div>"), bv = l("<div class=\"setting-section upload-destination-section svelte-odrb59\"><div class=\"setting-row\"><div class=\"setting-label-group svelte-odrb59\"><div class=\"setting-label-with-icon\"><span class=\"setting-menu-icon setting-menu-mask-icon upload-destination-setting-icon svelte-odrb59\" aria-hidden=\"true\"></span> <span class=\"upload-destination-label-copy svelte-odrb59\"><span class=\"setting-label\"> </span> <span class=\"upload-summary svelte-odrb59\"> </span></span></div></div> <div class=\"setting-control svelte-odrb59\"><!></div></div> <!></div>"), xv = {
	hash: "svelte-odrb59",
	code: ".upload-destination-section.svelte-odrb59 {display:flex;flex-direction:column;gap:12px;}.upload-destination-setting-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-636c6f75645f75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.upload-destination-label-copy.svelte-odrb59 {display:flex;flex-direction:column;min-width:0;}.setting-label-group.svelte-odrb59 {min-width:0;}.setting-control.svelte-odrb59 {flex-shrink:0;}.upload-summary.svelte-odrb59 {overflow-wrap:anywhere;}.upload-destination-manage-btn {white-space:nowrap;}.upload-summary.svelte-odrb59,\n    .destination-meta.svelte-odrb59 {color:var(--text-light);font-size:0.875rem;}.mime-meta.svelte-odrb59 {display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere;}.mime-toggle.svelte-odrb59 {min-inline-size:0;min-block-size:0;height:auto;border:none;background:transparent;color:var(--link);cursor:pointer;font:inherit;padding:0;text-decoration:underline;}.upload-panel.svelte-odrb59 {display:flex;flex-direction:column;gap:12px;}.list-heading.svelte-odrb59 {display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;}.section-heading.svelte-odrb59 {display:flex;align-items:center;gap:2px;min-width:0;}h3.svelte-odrb59 {margin:0;font-size:0.95rem;font-weight:600;min-width:0;}.destination-list.svelte-odrb59 {min-width:0;}.destination-row.svelte-odrb59 {padding:10px 0;border-bottom:1px solid var(--border);display:flex;flex-direction:column;gap:6px;}.destination-row.svelte-odrb59:first-child {padding-top:0;}.destination-row.svelte-odrb59:last-child {border-bottom:0;padding-bottom:0;}.destination-form.svelte-odrb59 {border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0;}.destination-title.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-weight:600;}.destination-name.svelte-odrb59 {overflow-wrap:anywhere;min-width:0;}.destination-main.svelte-odrb59 {display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;}.destination-content.svelte-odrb59 {min-width:0;display:flex;flex:1 1 200px;flex-direction:column;gap:2px;overflow-wrap:anywhere;}.destination-menu-trigger {display:inline-flex;justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0;border-radius:6px;color:var(--text);background:transparent;}.more-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.destination-menu-content {box-sizing:border-box;max-width:min(240px, var(--bits-dropdown-menu-content-available-width));max-height:var(--bits-dropdown-menu-content-available-height);overflow:auto;padding:4px;border:1px solid var(--border);border-radius:8px;background:var(--dialog-bg);color:var(--text);box-shadow:0 6px 20px rgb(0 0 0 / 18%);z-index:100002;}.destination-menu-item {display:flex;align-items:center;min-height:44px;padding:8px 12px;box-sizing:border-box;border-radius:4px;overflow-wrap:anywhere;cursor:pointer;}.destination-menu-item[data-highlighted]:not([data-disabled]) {background:var(--btn-hover-bg);}.destination-menu-item[data-disabled] {opacity:0.5;cursor:default;}.destination-menu-separator {height:1px;background:var(--border);margin:4px;}.relay-sync-section.svelte-odrb59 {border-top:1px solid var(--border);padding-top:12px;display:flex;flex-direction:column;gap:8px;min-width:0;}.relay-sync-toolbar.svelte-odrb59 {display:flex;align-items:center;gap:10px;min-width:0;white-space:nowrap;}.relay-sync-toolbar.svelte-odrb59 .panel-actions:where(.svelte-odrb59) {flex-wrap:nowrap;gap:4px;}.badge.svelte-odrb59 {border:1px solid var(--border);border-radius:999px;padding:2px 7px;font-size:0.75rem;font-weight:400;}.badge.default-badge.svelte-odrb59 {background-color:var(--theme);border-color:var(--theme);color:white;font-weight:500;}.badge.muted.svelte-odrb59 {opacity:0.6;}.destination-actions.svelte-odrb59,\n    .form-actions.svelte-odrb59,\n    .panel-actions.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:6px;}.destination-actions.svelte-odrb59 {justify-content:flex-end;margin-inline-start:auto;}.test-result.svelte-odrb59 {overflow-wrap:anywhere;font-size:0.875rem;color:var(--text-light);}.test-result-detail.svelte-odrb59 {display:block;}.test-result.error.svelte-odrb59 {color:var(--danger);}.form-error.svelte-odrb59 {color:var(--danger);font-size:0.875rem;}.bud03-popover.svelte-odrb59 {display:flex;flex-direction:column;gap:8px;font-size:0.875rem;line-height:1.5;}.bud03-popover.svelte-odrb59 p:where(.svelte-odrb59) {margin:0;}.blossom-test-popover.svelte-odrb59 {display:flex;flex-direction:column;gap:8px;font-size:0.875rem;line-height:1.5;}.blossom-test-popover.svelte-odrb59 p:where(.svelte-odrb59) {margin:0;}label.svelte-odrb59 {display:flex;flex-direction:column;gap:4px;font-size:0.875rem;}.url-field.svelte-odrb59 {display:flex;flex-direction:column;gap:4px;font-size:0.875rem;}.url-input-shell.svelte-odrb59 {position:relative;display:flex;align-items:center;min-width:0;}.upload-destination-url-input.svelte-odrb59 {flex:1 1 auto;min-width:0;min-height:46px;padding:8px 47px 8px 10px;border:1px solid var(--border);border-radius:4px;background:var(--bg-input);color:var(--text);font:inherit;outline:none;}.upload-destination-url-input.svelte-odrb59:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.upload-destination-url-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.upload-destination-url-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.upload-destination-url-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.upload-destination-url-clear-button:focus-visible,\n    .ehagaki-app-root button.upload-destination-url-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.upload-destination-url-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.upload-destination-url-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.url-clear-input-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.checkbox-group.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:16px;}.checkbox-row.svelte-odrb59 {flex-direction:row;align-items:center;gap:8px;min-height:32px;}.checkbox-row.svelte-odrb59 input[type=\"checkbox\"]:where(.svelte-odrb59) {width:24px;height:24px;min-height:24px;margin:0;padding:0;accent-color:var(--theme);}input.svelte-odrb59,\n    select.svelte-odrb59 {width:100%;min-height:42px;padding:8px 10px;border:1px solid var(--border);border-radius:4px;background:var(--bg-input);color:var(--text);font:inherit;font-size:1rem;}input.svelte-odrb59:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}select.svelte-odrb59:focus-visible {outline:2px solid currentColor;outline-offset:-1px;}"
};
function Sv(t, s) {
	let c = x();
	p(s, !0), d(t, xv);
	let l = () => ne(he, "$_", h), [h, _] = ee(), C = (t) => {
		var i = nv(), a = k(i), o = k(a), s = L(o, !0), c = M(o, 2), d = k(c);
		g(d, 21, () => Oe, se, (e, t) => {
			var n = Q_(), r = L(n, !0), i = {};
			F(() => {
				y(r, P(t).name), i !== (i = P(t).id) && (n.value = (n.__value = i) ?? "");
			}), u(e, n);
		}), m(d);
		var p = M(d);
		g(p, 21, () => ke, se, (e, t) => {
			var n = Q_(), r = L(n, !0), i = {};
			F(() => {
				y(r, P(t).name), i !== (i = P(t).id) && (n.value = (n.__value = i) ?? "");
			}), u(e, n);
		}), m(p);
		var h = M(p);
		h.value = h.__value = "custom", m(c), O(c, (e) => V(oe, e), () => P(oe));
		var _;
		ae(c), m(a);
		var x = M(a, 2), C = (t) => {
			var i = tv(), a = z(i), o = k(a), s = L(o, !0), c = M(o, 2), d = k(c);
			d.value = d.__value = "blossom";
			var f = M(d);
			f.value = f.__value = "nip96";
			var p = M(f);
			p.value = p.__value = "custom-http", m(c), ae(c), m(a);
			var h = M(a, 2), g = M(k(h), 2), _ = k(g);
			T(_), O(_, (e) => V(_e, e), () => P(_e));
			var v = M(_, 2), x = (e) => {
				{
					let t = r(() => l()("clearInput") || "入力内容を消去");
					Ke(e, {
						type: "button",
						className: "upload-destination-url-clear-button",
						variant: "default",
						shape: "square",
						contentLayout: "icon",
						get ariaLabel() {
							return P(t);
						},
						onClick: Be,
						get onmousedown() {
							return mt;
						},
						get ontouchstart() {
							return mt;
						},
						children: (e, t) => {
							var n = $_();
							u(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			}, S = r(() => P(U).serverUrl.trim().length > 0);
			b(v, (e) => {
				P(S) && e(x);
			}), m(g);
			var C = M(g, 2), w = (e) => {
				var t = ev(), n = L(t, !0);
				F(() => y(n, P(ye))), u(e, t);
			};
			b(C, (e) => {
				P(ye) && e(w);
			}), m(h), F((e) => y(s, e), [() => l()("settingsDialog.uploadDestinationProtocol") || "Protocol"]), e("change", c, () => V(ye, null)), n(c, () => P(U).protocol, (e) => P(U).protocol = e), e("input", _, () => V(ye, null)), A(_, () => P(U).serverUrl, (e) => P(U).serverUrl = e), u(t, i);
		};
		b(x, (e) => {
			P(U).presetId === "custom" && e(C);
		});
		var w = M(x, 2), E = k(w), D = k(E);
		T(D);
		var j = M(D, 2), N = L(j, !0);
		m(E);
		var R = M(E, 2), ee = k(R);
		T(ee);
		var te = M(ee, 2), B = L(te, !0);
		m(R), m(w);
		var ne = M(w, 2), re = k(ne);
		{
			let e = r(() => !P(U).serverUrl.trim());
			Ke(re, {
				variant: "primary",
				shape: "rounded",
				onClick: Ve,
				get disabled() {
					return P(e);
				},
				children: (e, t) => {
					f();
					var n = S();
					F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationSave") || "保存"]), u(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var ie = M(re, 2);
		Ke(ie, {
			variant: "default",
			shape: "rounded",
			onClick: Fe,
			children: (e, t) => {
				f();
				var n = S();
				F((e) => y(n, e), [() => l()("postComponent.cancel") || "キャンセル"]), u(e, n);
			},
			$$slots: { default: !0 }
		}), m(ne), m(i), F((e, t, n) => {
			y(s, e), _ !== (_ = P(U).presetId) && (c.value = (c.__value = _) ?? "", v(c, _)), y(N, t), y(B, n);
		}, [
			() => l()("settingsDialog.uploadDestinationPreset") || "プリセット",
			() => l()("settingsDialog.uploadDestinationEnabled") || "有効",
			() => l()("settingsDialog.uploadDestinationDefault") || "使用先にする"
		]), e("change", c, (e) => ze(e.currentTarget.value)), I(D, () => P(U).enabled, (e) => P(U).enabled = e), I(ee, () => P(U).isDefault, (e) => P(U).isDefault = e), u(t, i);
	}, D = B(s, "rxNostr", 3, null), N = ce().overlayTarget, re = E(void 0), oe = E(void 0), le = null, ue = E(null), de = lt.find((e) => e.id === "blossom-band"), fe = {
		id: "",
		protocol: de.protocol,
		serverUrl: de.serverUrl,
		presetId: de.id,
		enabled: !0,
		isDefault: !0
	}, pe = E(!1), me = E(!1), ge = E(null), _e = E(null), U = E(j({ ...fe })), ve = E(null), ye = E(null), be = E(j({})), xe = r(() => Ct.value), Se = E(null), Ce = r(() => ct().pubkeyHex), we = r(() => !!(D() && P(Ce))), Te = new Map(lt.map((e) => [e.id, e])), Ee = [
		"blossom-band",
		"cdn-nostrcheck-me",
		"nostr-download",
		"blossom-primal-net",
		"files-sovbit-host"
	], De = [
		"nostr-build",
		"nostrcheck-me",
		"share-yabu-me",
		"nostpic-com"
	], Oe = Ee.map((e) => Te.get(e)), ke = De.map((e) => Te.get(e));
	R(() => {
		V(Se, P(Ce), !0), Ct.load(P(Se));
	}), ie(() => {
		P(Se) !== P(Ce) && (V(Se, P(Ce), !0), V(ve, null), V(ue, null), Ct.load(P(Se)));
	});
	function Ae(e) {
		if (!e) return l()("settingsDialog.uploadDestinationUnknown") || "未確認";
		let t = [
			"B",
			"KB",
			"MB",
			"GB"
		], n = e, r = 0;
		for (; n >= 1024 && r < t.length - 1;) n /= 1024, r += 1;
		return `${n.toFixed(n >= 10 || r === 0 ? 0 : 1)} ${t[r]}`;
	}
	function je(e) {
		let t = e.capabilities.supportedMimeTypes;
		return t.length ? P(be)[e.id] || t.length <= 3 ? t.join(", ") : `${t.slice(0, 3).join(", ")} +${t.length - 3}` : l()("settingsDialog.uploadDestinationMimeUnknown");
	}
	function Me(e) {
		return e.capabilities.supportedMimeTypes.length > 3;
	}
	function Ne(e) {
		V(be, {
			...P(be),
			[e]: !P(be)[e]
		}, !0);
	}
	function Pe() {
		V(U, { ...fe }, !0), V(ye, null), V(me, !0), V(ge, null), V(pe, !0), w().then(() => P(oe)?.focus());
	}
	function Fe() {
		let e = P(ge);
		V(me, !1), V(ge, null), V(ye, null), w().then(() => W(e));
	}
	function W(e) {
		(Array.from(P(re)?.querySelectorAll("[data-destination-id]") ?? []).find((t) => t.dataset.destinationId === e)?.querySelector("[data-destination-menu]") ?? P(re)?.querySelector(".destination-add-button"))?.focus({ preventScroll: !0 });
	}
	function Ie(e) {
		let t = le;
		le = null, t && (e.preventDefault(), t === "form" && w().then(() => P(oe)?.focus()));
	}
	async function Le(e, t) {
		le = "handled", await Ct.move(e.id, t, P(Ce)), await w(), W(e.id);
	}
	function Re(e) {
		P(ge) === e.id ? Fe() : (V(U, {
			id: e.id,
			protocol: e.protocol,
			serverUrl: e.serverUrl,
			presetId: e.presetId ?? "custom",
			enabled: e.enabled,
			isDefault: e.isDefault
		}, !0), V(ye, null), V(me, !0), V(ge, e.id, !0), V(pe, !0));
	}
	function ze(e) {
		if (P(U).presetId = e, V(ye, null), e === "custom") {
			P(U).serverUrl = "";
			return;
		}
		let t = lt.find((t) => t.id === e);
		t && (P(U).protocol = t.protocol, P(U).serverUrl = t.serverUrl);
	}
	function Be() {
		P(U).serverUrl = "", P(U).presetId = "custom", V(ye, null), setTimeout(() => {
			P(_e)?.focus({ preventScroll: !0 });
		}, 0);
	}
	async function Ve() {
		let e = Date.now(), t = lt.find((e) => e.id === P(U).presetId), n = P(xe).destinations.find((e) => e.id === P(U).id), r = P(U).serverUrl || t?.serverUrl || "", i = P(U).protocol, a = ut(r);
		if (i === "nip96") try {
			a = ot(r).url;
		} catch {
			V(ye, l()("settingsDialog.uploadDestinationInvalidNip96Url") || "有効な絶対 HTTP(S) URL を入力してください", !0);
			return;
		}
		V(ye, null);
		let o = dt({
			protocol: i,
			presetId: P(U).presetId,
			serverUrl: a
		}), s = i === "nip96" ? o?.resolvedUploadUrl ?? null : null, c = rt({
			serverUrl: a,
			resolvedUploadUrl: s,
			fallbackName: t?.name ?? n?.name ?? "Custom NIP-96",
			protocol: i,
			presetId: P(U).presetId
		}), u = t && !n ? {
			...at({
				preset: t,
				pubkeyHex: P(Ce),
				isDefault: P(U).isDefault || P(xe).destinations.length === 0,
				now: e
			}),
			name: c,
			serverUrl: a,
			enabled: P(U).enabled
		} : n ?? at({
			preset: t ?? {
				id: "custom",
				name: c,
				protocol: P(U).protocol,
				serverUrl: P(U).serverUrl,
				capabilities: it
			},
			pubkeyHex: P(Ce),
			isDefault: P(U).isDefault || P(xe).destinations.length === 0,
			now: e
		}), d = !1;
		if (n?.protocol === "nip96" && i === "nip96") try {
			d = ot(n.serverUrl).url === a;
		} catch {}
		let f = d && n ? st(n, { pubkeyHex: P(Ce) }).resolvedUploadUrl : void 0, { resolvedUploadUrl: p, nip96ServerUrl: m, nip96UrlMode: h, ...g } = u, _ = {
			...g,
			...n ? {} : { sortIndex: P(xe).destinations.reduce((e, t) => Math.min(e, t.sortIndex ?? t.createdAt), e) - 1 },
			name: c,
			protocol: i,
			serverUrl: a,
			presetId: P(U).presetId,
			enabled: P(U).enabled,
			isDefault: P(U).isDefault,
			updatedAt: e,
			...d && n ? {
				...f ? { resolvedUploadUrl: f } : {},
				...n.nip96ServerUrl ? { nip96ServerUrl: n.nip96ServerUrl } : {},
				...n.nip96UrlMode ? { nip96UrlMode: n.nip96UrlMode } : {}
			} : s ? {
				resolvedUploadUrl: s,
				nip96ServerUrl: o?.nip96ServerUrl,
				nip96UrlMode: "direct"
			} : {}
		}, v = P(ge);
		await Ct.save(_), V(me, !1), V(ge, null), await w(), W(v);
	}
	async function He(e) {
		V(ve, e.id, !0);
		let t = P(Se);
		try {
			await Ct.test(e);
		} finally {
			P(Se) === t && P(ve) === e.id && V(ve, null);
		}
	}
	async function Ue(e) {
		le = "handled";
		let t = P(xe).destinations.findIndex((t) => t.id === e.id), n = P(xe).destinations[t + 1]?.id ?? P(xe).destinations[t - 1]?.id ?? null;
		P(ge) === e.id && (V(me, !1), V(ge, null)), await Ct.delete(e.id, P(Ce)), await w(), W(n);
	}
	async function We() {
		D() && P(Ce) && await Ct.fetchFromRelays(D(), P(Ce));
	}
	async function Ge() {
		D() && P(Ce) && await Ct.publishToRelays(D(), P(Ce));
	}
	var qe = bv(), et = k(qe), tt = k(et), nt = k(tt), ft = M(k(nt), 2), pt = k(ft), ht = L(pt, !0), gt = M(pt, 2), _t = L(gt, !0);
	m(ft), m(nt), m(tt);
	var vt = M(tt, 2), yt = k(vt);
	Ke(yt, {
		variant: "default",
		shape: "rounded",
		contentLayout: "text",
		className: "upload-destination-manage-btn",
		get "aria-expanded"() {
			return P(pe);
		},
		get "aria-controls"() {
			return c;
		},
		onClick: () => V(pe, !P(pe)),
		children: (e, t) => {
			var n = rv(), r = L(n, !0);
			F((e) => y(r, e), [() => P(pe) ? l()("settingsDialog.uploadDestinationClose") || "閉じる" : l()("settingsDialog.uploadDestinationManage") || "管理"]), u(e, n);
		},
		$$slots: { default: !0 }
	}), m(vt), m(et);
	var xt = M(et, 2), St = (t) => {
		var n = yv(), a = k(n), s = k(a), d = k(s), p = L(d, !0), h = M(d, 2), _ = (e) => {
			{
				let t = r(() => l()("settingsDialog.uploadDestinationBlossomTestInfoLabel") || "Blossom 接続テストの説明");
				Dt(e, {
					side: "top",
					sideOffset: 4,
					get ariaLabel() {
						return P(t);
					},
					children: (e, t) => {
						var n = iv(), r = k(n), i = L(r, !0), a = M(r, 2), o = L(a, !0);
						m(n), F((e, t) => {
							y(i, e), y(o, t);
						}, [() => l()("settingsDialog.uploadDestinationBlossomTestInfoNoUpload") || "Blossomの接続テストでは実際のファイルをアップロードせず、HEAD /upload でアップロード可否を確認します。", () => l()("settingsDialog.uploadDestinationBlossomTestInfoAuthorization") || "Blossom の仕様上、確認に必要な署名で upload 権限が要求される場合があります。"]), u(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		}, v = r(() => P(xe).destinations.some((e) => e.protocol === "blossom"));
		b(h, (e) => {
			P(v) && e(_);
		}), m(s);
		var x = M(s, 2), w = (e) => {
			Ke(e, {
				variant: "default",
				shape: "rounded",
				className: "destination-add-button",
				onClick: Pe,
				children: (e, t) => {
					f();
					var n = S();
					F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationAdd")]), u(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		b(x, (e) => {
			P(me) || e(w);
		}), m(a);
		var T = M(a, 2), E = (e) => {
			C(e);
		};
		b(T, (e) => {
			P(me) && !P(ge) && e(E);
		});
		var D = M(T, 2);
		g(D, 23, () => P(xe).destinations, (e) => e.id, (t, n, a) => {
			var s = mv(), d = k(s), p = k(d), h = k(p), g = k(h), _ = L(g, !0), v = M(g, 2), x = (e) => {
				var t = av(), n = L(t, !0);
				F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationInUse")]), u(e, t);
			};
			b(v, (e) => {
				P(n).isDefault && e(x);
			});
			var w = M(v, 2), T = (e) => {
				var t = ov(), n = L(t, !0);
				F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationDisabled")]), u(e, t);
			};
			b(w, (e) => {
				P(n).enabled || e(T);
			}), m(h);
			var E = M(h, 2), D = L(E), O = M(E, 2), A = k(O), j = L(A, !0), I = M(A, 2), R = (t) => {
				var r = sv(), i = L(r, !0);
				F((e, t) => {
					H(r, "aria-expanded", e), H(r, "aria-controls", c + "-mime-" + P(n).id), y(i, t);
				}, [() => !!P(be)[P(n).id], () => l()(P(be)[P(n).id] ? "settingsDialog.uploadDestinationMimeCollapse" : "settingsDialog.uploadDestinationMimeExpand")]), e("click", r, () => Ne(P(n).id)), u(t, r);
			}, ee = r(() => Me(P(n)));
			b(I, (e) => {
				P(ee) && e(R);
			}), m(O), m(p);
			var B = M(p, 2), ne = k(B);
			{
				let e = r(() => P(ve) === P(n).id);
				Ke(ne, {
					variant: "default",
					shape: "rounded",
					onClick: () => He(P(n)),
					get disabled() {
						return P(e);
					},
					children: (e, t) => {
						f();
						var r = S();
						F((e) => y(r, e), [() => l()(P(ve) === P(n).id ? "settingsDialog.uploadDestinationTesting" : "settingsDialog.uploadDestinationTest")]), u(e, r);
					},
					$$slots: { default: !0 }
				});
			}
			var re = M(ne, 2);
			{
				let e = r(() => P(ue) === P(n).id);
				o(re, () => Qe, (t, i) => {
					i(t, {
						get open() {
							return P(e);
						},
						onOpenChange: (e) => V(ue, e ? P(n).id : null, !0),
						children: (e, t) => {
							var i = uv(), s = z(i);
							{
								let e = r(() => l()("settingsDialog.uploadDestinationActions", { values: { name: P(n).name } }));
								o(s, () => $e, (t, n) => {
									n(t, {
										class: "destination-menu-trigger",
										"data-destination-menu": !0,
										get "aria-label"() {
											return P(e);
										},
										children: (e, t) => {
											var n = cv();
											u(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var c = M(s, 2);
							o(c, () => Je, (e, t) => {
								t(e, {
									get to() {
										return N;
									},
									children: (e, t) => {
										var i = te(), s = z(i);
										o(s, () => Ze, (e, t) => {
											t(e, {
												class: "destination-menu-content",
												align: "end",
												sideOffset: 4,
												preventScroll: !1,
												onCloseAutoFocus: Ie,
												children: (e, t) => {
													var i = lv(), s = z(i);
													o(s, () => Ye, (e, t) => {
														t(e, {
															class: "destination-menu-item",
															get disabled() {
																return P(n).isDefault;
															},
															onSelect: () => void Ct.setDefault(P(n).id, P(Ce)),
															children: (e, t) => {
																f();
																var n = S();
																F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationSetDefault")]), u(e, n);
															},
															$$slots: { default: !0 }
														});
													});
													var c = M(s, 2);
													o(c, () => Ye, (e, t) => {
														t(e, {
															class: "destination-menu-item",
															onSelect: () => {
																Re(P(n)), P(me) && (le = "form");
															},
															children: (e, t) => {
																f();
																var n = S();
																F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationEdit")]), u(e, n);
															},
															$$slots: { default: !0 }
														});
													});
													var d = M(c, 2);
													{
														let e = r(() => P(a) === 0);
														o(d, () => Ye, (t, r) => {
															r(t, {
																class: "destination-menu-item",
																get disabled() {
																	return P(e);
																},
																onSelect: () => void Le(P(n), "up"),
																children: (e, t) => {
																	f();
																	var n = S();
																	F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationMoveUp")]), u(e, n);
																},
																$$slots: { default: !0 }
															});
														});
													}
													var p = M(d, 2);
													{
														let e = r(() => P(a) === P(xe).destinations.length - 1);
														o(p, () => Ye, (t, r) => {
															r(t, {
																class: "destination-menu-item",
																get disabled() {
																	return P(e);
																},
																onSelect: () => void Le(P(n), "down"),
																children: (e, t) => {
																	f();
																	var n = S();
																	F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationMoveDown")]), u(e, n);
																},
																$$slots: { default: !0 }
															});
														});
													}
													var m = M(p, 2);
													o(m, () => Xe, (e, t) => {
														t(e, { class: "destination-menu-separator" });
													});
													var h = M(m, 2);
													{
														let e = r(() => P(xe).destinations.length <= 1);
														o(h, () => Ye, (t, r) => {
															r(t, {
																class: "destination-menu-item",
																get disabled() {
																	return P(e);
																},
																onSelect: () => void Ue(P(n)),
																children: (e, t) => {
																	f();
																	var n = S();
																	F((e) => y(n, e), [() => l()("settingsDialog.uploadDestinationDelete")]), u(e, n);
																},
																$$slots: { default: !0 }
															});
														});
													}
													u(e, i);
												},
												$$slots: { default: !0 }
											});
										}), u(e, i);
									},
									$$slots: { default: !0 }
								});
							}), u(e, i);
						},
						$$slots: { default: !0 }
					});
				});
			}
			m(B), m(d);
			var ie = M(d, 2), ae = (e) => {
				let t = r(() => P(xe).testResults[P(n).id]);
				var a = pv();
				let o;
				var s = k(a), c = (e) => {
					var t = S();
					F((e) => y(t, e), [() => l()("settingsDialog.uploadDestinationTesting")]), u(e, t);
				}, d = (e) => {
					var n = fv(), r = z(n), i = L(r, !0), a = M(r, 2), o = (e) => {
						var n = dv(), r = L(n, !0);
						F(() => y(r, P(t).message)), u(e, n);
					};
					b(a, (e) => {
						P(t).message && e(o);
					}), F((e) => y(i, e), [() => l()(P(t).success ? "settingsDialog.uploadDestinationTestSuccess" : "settingsDialog.uploadDestinationTestFailure")]), u(e, n);
				};
				b(s, (e) => {
					P(ve) === P(n).id ? e(c) : P(t) && e(d, 1);
				}), m(a), F(() => o = i(a, 1, "test-result svelte-odrb59", null, o, { error: P(ve) !== P(n).id && !P(t)?.success })), u(e, a);
			};
			b(ie, (e) => {
				(P(ve) === P(n).id || P(xe).testResults[P(n).id]) && e(ae);
			});
			var oe = M(ie, 2), se = (e) => {
				C(e);
			};
			b(oe, (e) => {
				P(me) && P(ge) === P(n).id && e(se);
			}), m(s), F((e, t) => {
				H(s, "data-destination-id", P(n).id), y(_, P(n).name), y(D, `${P(n).protocol === "blossom" ? "Blossom" : P(n).protocol === "nip96" ? "NIP-96" : "Custom HTTP"}
                                    · ${e ?? ""}`), H(A, "id", c + "-mime-" + P(n).id), y(j, t);
			}, [() => P(n).capabilities.maxUploadSize ? l()("settingsDialog.uploadDestinationMaxSize", { values: { size: Ae(P(n).capabilities.maxUploadSize) } }) : Ae(null), () => je(P(n))]), u(t, s);
		}), m(D);
		var A = M(D, 2), j = (e) => {
			var t = vv(), n = k(t), i = k(n), a = k(i), o = L(a, !0);
			m(i);
			var s = M(i, 2), d = k(s);
			{
				let e = r(() => !P(we) || P(xe).relayFetching || P(xe).relayPublishing);
				Ke(d, {
					variant: "default",
					shape: "rounded",
					onClick: We,
					get disabled() {
						return P(e);
					},
					children: (e, t) => {
						f();
						var n = S();
						F((e) => y(n, e), [() => P(xe).relayFetching ? l()("settingsDialog.uploadDestinationRelayFetching") || "取得中" : l()("settingsDialog.uploadDestinationRelayFetch") || "取得"]), u(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			var p = M(d, 2);
			{
				let e = r(() => !P(we) || P(xe).relayFetching || P(xe).relayPublishing || !P(xe).destinations.some((e) => (e.protocol === "blossom" || e.protocol === "nip96") && e.enabled));
				Ke(p, {
					variant: "default",
					shape: "rounded",
					onClick: Ge,
					get disabled() {
						return P(e);
					},
					children: (e, t) => {
						f();
						var n = S();
						F((e) => y(n, e), [() => P(xe).relayPublishing ? l()("settingsDialog.uploadDestinationRelayPublishing") || "送信中" : l()("settingsDialog.uploadDestinationRelayPublish") || "送信"]), u(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			m(s);
			var h = M(s, 2);
			{
				let e = r(() => l()("settingsDialog.uploadDestinationRelayInfoLabel") || "リレー同期の説明");
				Dt(h, {
					side: "top",
					get ariaLabel() {
						return P(e);
					},
					children: (e, t) => {
						var n = hv(), r = k(n), i = L(r, !0), a = M(r, 2), o = L(a, !0), s = M(a, 2), c = L(s, !0), d = M(s, 2), f = L(d, !0);
						m(n), F((e, t, n, r) => {
							y(i, e), y(o, t), y(c, n), y(f, r);
						}, [
							() => l()("settingsDialog.uploadDestinationRelayDescription"),
							() => l()("settingsDialog.uploadDestinationRelayInfoScope") || "Blossom は kind 10063、NIP-96 は kind 10096 として同期します。Custom HTTP は対象外です。",
							() => l()("settingsDialog.uploadDestinationRelayInfoOrder") || "送信時は各プロトコルの有効なアップロード先を一覧の順番で保存します。",
							() => l()("settingsDialog.uploadDestinationRelayInfoFetch") || "取得に成功したプロトコルだけを取得結果で置き換えます。"
						]), u(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			m(n);
			var _ = M(n, 2), v = (e) => {
				var t = _v(), n = k(t), i = L(n, !0), a = M(n, 2);
				g(a, 16, () => ["blossom", "nip96"], se, (e, t) => {
					let n = r(() => P(xe).relaySyncResults[t]);
					var i = gv(), a = k(i), o = M(a), s = (e) => {
						var t = S();
						F((e) => y(t, `— ${e ?? ""}`), [() => l()("settingsDialog.uploadDestinationRelayReason." + P(n).reason)]), u(e, t);
					};
					b(o, (e) => {
						P(n).reason && e(s);
					}), m(i), F((e) => y(a, `${t === "blossom" ? "Blossom" : "NIP-96"}: ${e ?? ""}`), [() => l()("settingsDialog.uploadDestinationRelayOutcome." + P(n).status)]), u(e, i);
				}), m(t), F((e) => y(i, e), [() => l()("settingsDialog.uploadDestinationRelaySummary." + bt(P(xe).relaySyncResults))]), u(e, t);
			};
			b(_, (e) => {
				P(xe).relaySyncResults && e(v);
			}), m(t), F((e) => {
				H(t, "aria-labelledby", c + "-relay-heading"), H(a, "id", c + "-relay-heading"), y(o, e);
			}, [() => l()("settingsDialog.uploadDestinationRelayTitle")]), u(e, t);
		};
		b(A, (e) => {
			P(me) || e(j);
		}), m(n), O(n, (e) => V(re, e), () => P(re)), F((e, t) => {
			H(n, "id", c), y(p, e), H(D, "aria-label", t);
		}, [() => l()("settingsDialog.uploadDestinationServers"), () => l()("settingsDialog.uploadDestinationServers")]), u(t, n);
	};
	b(xt, (e) => {
		P(pe) && e(St);
	}), m(qe), F((e, t) => {
		y(ht, e), y(_t, t);
	}, [() => l()("settingsDialog.upload_destination") || "アップロード先", () => P(xe).defaultDestination?.name || l()("settingsDialog.uploadDestinationNone") || "未設定"]), u(t, qe), a(), _();
}
h([
	"change",
	"input",
	"click"
]);
var Cv = l("<span class=\"setting-description secret-key-passkey-status svelte-1ylomt1\"> </span>"), wv = l("<p class=\"secret-key-storage-changed svelte-1ylomt1\" role=\"status\"> </p>"), Tv = l("<p class=\"setting-description svelte-1ylomt1\"> </p>"), Ev = l("<div class=\"secret-key-storage-actions svelte-1ylomt1\" role=\"group\" aria-labelledby=\"secret-key-storage-label\"></div>"), Dv = l("<p class=\"setting-description secret-key-storage-hint svelte-1ylomt1\"> </p>"), Ov = l("<label class=\"secret-key-field svelte-1ylomt1\"><span> </span> <input id=\"secretKeyNsec\" name=\"secretKey\" autocomplete=\"off\" class=\"svelte-1ylomt1\"/></label>"), kv = l("<input class=\"visually-hidden-username svelte-1ylomt1\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), Av = l("<label class=\"secret-key-field svelte-1ylomt1\"><span> </span> <input id=\"secretKeyCurrentPassword\" autocomplete=\"current-password\" class=\"svelte-1ylomt1\"/></label>"), jv = l("<label class=\"secret-key-field svelte-1ylomt1\"><span> </span> <input id=\"secretKeyNewPassword\" autocomplete=\"new-password\" class=\"svelte-1ylomt1\"/></label> <label class=\"secret-key-field svelte-1ylomt1\"><span> </span> <input id=\"secretKeyNewPasswordConfirm\" autocomplete=\"new-password\" class=\"svelte-1ylomt1\"/></label>", 1), Mv = l("<label class=\"secret-key-show-password svelte-1ylomt1\"><input type=\"checkbox\"/> </label>"), Nv = l("<p class=\"form-error secret-key-storage-error svelte-1ylomt1\" role=\"alert\"> </p>"), Pv = l("<form class=\"secret-key-storage-form svelte-1ylomt1\" novalidate=\"\"><!> <!> <!> <!> <!> <!> <!> <div class=\"secret-key-storage-buttons svelte-1ylomt1\"><!> <!></div></form>"), Fv = l("<div class=\"setting-section secret-key-storage-section svelte-1ylomt1\"><div class=\"setting-row secret-key-storage-row\"><div class=\"setting-label-group svelte-1ylomt1\"><div class=\"setting-label-with-icon\"><span class=\"setting-menu-icon setting-menu-mask-icon secret-key-storage-icon svelte-1ylomt1\" aria-hidden=\"true\"></span> <span id=\"secret-key-storage-label\" class=\"setting-label\"> </span></div> <span class=\"setting-description secret-key-storage-status svelte-1ylomt1\"> </span> <!></div></div> <!> <!> <!></div>"), Iv = {
	hash: "svelte-1ylomt1",
	code: ".secret-key-storage-section.svelte-1ylomt1 {gap:10px;}.secret-key-storage-icon.svelte-1ylomt1 {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.setting-label-group.svelte-1ylomt1 {display:flex;flex-direction:column;gap:4px;min-width:0;margin-block:auto;}.setting-description.svelte-1ylomt1 {margin:0;color:var(--text-muted);font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;}.secret-key-storage-changed.svelte-1ylomt1 {margin:0;font-size:0.875rem;}.secret-key-storage-actions.svelte-1ylomt1,\n    .secret-key-storage-buttons.svelte-1ylomt1 {display:flex;flex-wrap:wrap;gap:8px;}.secret-key-storage-buttons.svelte-1ylomt1 {justify-content:flex-end;}.secret-key-storage-form.svelte-1ylomt1 {display:flex;flex-direction:column;gap:10px;min-width:0;}.secret-key-field.svelte-1ylomt1 {display:flex;flex-direction:column;gap:4px;min-width:0;}.secret-key-field.svelte-1ylomt1 input:where(.svelte-1ylomt1) {width:100%;min-width:0;min-height:44px;box-sizing:border-box;padding:8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.secret-key-show-password.svelte-1ylomt1 {display:flex;align-items:center;gap:6px;}.visually-hidden-username.svelte-1ylomt1 {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.form-error.svelte-1ylomt1 {margin:0;color:var(--danger);font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;}"
};
function Lv(t, n) {
	p(n, !0), d(t, Iv);
	let i = () => ne(he, "$_", o), [o, s] = ee(), c = {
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
		}
	}, l = {
		plain: ["encrypt", "forget"],
		encrypted: [
			"change-password",
			"decrypt",
			"forget"
		],
		passkey: [
			"add-password",
			"passkey-decrypt",
			"forget"
		],
		none: ["encrypt", "save-plain"]
	}, h = /* @__PURE__ */ new Set([
		"passkey_create_cancelled",
		"passkey_create_prf_unavailable",
		"passkey_create_failed"
	]), v = /* @__PURE__ */ new Set([
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_not_registered",
		"identity_mismatch"
	]), x = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable"
	]), C = E(0), w = r(() => (P(C), n.secretKeyStorage.getStatus(n.pubkeyHex))), O = r(() => (P(C), P(w)?.storage === "encrypted" && (n.secretKeyStorage.passkey?.has(n.pubkeyHex) ?? !1))), j = E(!1), N = r(() => {
		let e = P(w) ? l[P(w).storage] ?? [] : [];
		return P(w)?.storage === "plain" || P(w)?.storage === "none" ? P(j) ? [...e, "protect-passkey"] : e : P(w)?.storage === "encrypted" ? P(O) ? [
			...e,
			"passkey-only",
			"passkey-disable"
		] : P(j) ? [
			...e,
			"passkey-enable",
			"passkey-only"
		] : e : e;
	});
	R(() => {
		let e = !0;
		return n.secretKeyStorage.passkey?.isSupported().then((t) => {
			e && V(j, t, !0);
		}).catch(() => void 0), () => {
			e = !1;
		};
	});
	let B = E(null), re = E(""), ie = E(""), ae = E(""), oe = E(""), se = E(!1), ce = E(!1), ue = E(""), de = E(null), fe = r(() => P(B) ? c[P(B)] : null), pe = r(() => P(w)?.storage === "none" && !!P(fe)?.storage && P(fe).storage !== "none"), me = r(() => !!P(fe) && (P(fe).needsCurrentPassword || P(fe).needsNewPassword)), ge = r(() => {
		try {
			return le.npubEncode(n.pubkeyHex);
		} catch {
			return "";
		}
	});
	function _e() {
		V(re, ""), V(ie, ""), V(ae, ""), V(oe, ""), V(se, !1), V(ue, "");
	}
	function U(e) {
		P(ce) || (_e(), V(de, null), V(B, e, !0));
	}
	function ve() {
		return P(fe) ? P(pe) && !P(ie).trim() ? i()("loginDialog.secret_key_required") : P(fe).needsCurrentPassword && !P(re) ? i()("loginDialog.password_required") : P(fe).needsNewPassword ? P(ae) ? Ge(P(ae)) ? P(ae) === P(oe) ? null : i()("loginDialog.password_mismatch") : i()("loginDialog.password_too_short", { values: { min: 8 } }) : i()("loginDialog.password_required") : null : null;
	}
	function ye(e) {
		let { code: t, detail: n } = xt(e);
		return wt(be(t), n);
	}
	function be(e) {
		if (x.has(e)) return i()(`loginDialog.${e}`);
		if (P(pe)) {
			if (e === "secret_key_required" || e === "invalid_secret") return i()(`loginDialog.${e}`);
			if (e === "identity_mismatch") return i()("unlockDialog.identity_mismatch");
		}
		return h.has(e) ? i()(`passkeyCreate.${e}`) : e === "passkey_unsupported" ? i()("passkeyCreate.passkey_unsupported") : e === "passkey_cancelled" ? i()("unlockDialog.passkey_cancelled") : v.has(e) ? i()("settingsDialog.secret_key_passkey_confirm_failed") : e === "password_too_short" ? i()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "secret_key_unavailable" ? i()("settingsDialog.secret_key_unavailable") : i()("settingsDialog.secret_key_change_failed");
	}
	async function xe(e) {
		if (P(B) === "passkey-enable" || P(B) === "passkey-disable") {
			let e = n.secretKeyStorage.passkey;
			return e ? P(B) === "passkey-enable" ? e.enable(n.pubkeyHex, P(re)) : e.disable(n.pubkeyHex) : "passkey_unsupported";
		}
		return e.storage ? n.secretKeyStorage.change(n.pubkeyHex, {
			storage: e.storage,
			...e.needsNewPassword ? { password: P(ae) } : {},
			...e.needsCurrentPassword ? { currentPassword: P(re) } : {},
			...P(pe) ? { secretKey: P(ie).trim() } : {}
		}) : "error_saving";
	}
	async function Se(e) {
		if (e.preventDefault(), P(ce) || !P(fe)) return;
		let t = ve();
		if (t) V(ue, t, !0);
		else {
			V(ce, !0), V(ue, "");
			try {
				let e = await xe(P(fe));
				if (e) {
					V(ue, ye(e), !0);
					return;
				}
				V(de, P(B) === "passkey-enable" || P(B) === "passkey-disable" ? "settingsDialog.secret_key_passkey_changed" : "settingsDialog.secret_key_changed", !0), _e(), V(B, null), V(C, P(C) + 1);
			} catch {
				V(ue, i()("settingsDialog.secret_key_change_failed"), !0);
			} finally {
				V(ce, !1);
			}
		}
	}
	var Ce = te(), we = z(Ce), Te = (t) => {
		var n = Fv(), a = k(n), o = k(a), s = k(o), l = M(k(s), 2), d = L(l, !0);
		m(s);
		var p = M(s, 2), h = L(p, !0), v = M(p, 2), x = (e) => {
			var t = Cv(), n = L(t, !0);
			F((e) => y(n, e), [() => i()("settingsDialog.secret_key_status_passkey_also")]), u(e, t);
		};
		b(v, (e) => {
			P(O) && e(x);
		}), m(o), m(a);
		var C = M(a, 2), E = (e) => {
			var t = wv(), n = L(t, !0);
			F((e) => y(n, e), [() => i()(P(de))]), u(e, t);
		};
		b(C, (e) => {
			P(de) && e(E);
		});
		var j = M(C, 2), R = (e) => {
			var t = Tv(), n = L(t, !0);
			F((e) => y(n, e), [() => i()("settingsDialog.secret_key_unavailable")]), u(e, t);
		}, ee = (e) => {
			var t = Ev();
			g(t, 20, () => P(N), (e) => e, (e, t) => {
				{
					let n = r(() => P(B) === t), a = r(() => P(B) === t);
					Ke(e, {
						variant: "default",
						shape: "rounded",
						get className() {
							return `secret-key-action secret-key-action-${t ?? ""}`;
						},
						get selected() {
							return P(n);
						},
						get "aria-pressed"() {
							return P(a);
						},
						get disabled() {
							return P(ce);
						},
						onClick: () => U(P(B) === t ? null : t),
						children: (e, n) => {
							f();
							var r = S();
							F((e) => y(r, e), [() => i()(c[t].labelKey)]), u(e, r);
						},
						$$slots: { default: !0 }
					});
				}
			}), m(t), u(e, t);
		};
		b(j, (e) => {
			P(w).available ? P(N).length > 0 && e(ee, 1) : e(R);
		});
		var ne = M(j, 2), le = (t) => {
			var n = Pv(), a = k(n), o = (e) => {
				var t = Dv(), n = L(t, !0);
				F((e) => y(n, e), [() => i()(P(fe).hintKey)]), u(e, t);
			};
			b(a, (e) => {
				P(fe).hintKey && e(o);
			});
			var s = M(a, 2), c = (t) => {
				var n = Ov(), r = k(n), a = L(r, !0), o = M(r, 2);
				T(o), H(o, "spellcheck", !1), m(n), F((e) => {
					y(a, e), H(o, "type", P(se) ? "text" : "password"), o.disabled = P(ce);
				}, [() => i()("unlockDialog.secret_key_label")]), e("input", o, () => V(ue, "")), A(o, () => P(ie), (e) => V(ie, e)), u(t, n);
			};
			b(s, (e) => {
				P(pe) && e(c);
			});
			var l = M(s, 2), d = (e) => {
				var t = kv();
				T(t), F(() => _(t, P(ge))), u(e, t);
			};
			b(l, (e) => {
				P(me) && e(d);
			});
			var p = M(l, 2), h = (t) => {
				var n = Av(), r = k(n), a = L(r, !0), o = M(r, 2);
				T(o), H(o, "spellcheck", !1), m(n), F((e) => {
					y(a, e), H(o, "type", P(se) ? "text" : "password"), o.disabled = P(ce);
				}, [() => i()("settingsDialog.secret_key_current_password")]), e("input", o, () => V(ue, "")), A(o, () => P(re), (e) => V(re, e)), u(t, n);
			};
			b(p, (e) => {
				P(fe).needsCurrentPassword && e(h);
			});
			var g = M(p, 2), v = (t) => {
				var n = jv(), r = z(n), a = k(r), o = L(a, !0), s = M(a, 2);
				T(s), H(s, "spellcheck", !1), m(r);
				var c = M(r, 2), l = k(c), d = L(l, !0), f = M(l, 2);
				T(f), H(f, "spellcheck", !1), m(c), F((e, t) => {
					y(o, e), H(s, "type", P(se) ? "text" : "password"), s.disabled = P(ce), y(d, t), H(f, "type", P(se) ? "text" : "password"), f.disabled = P(ce);
				}, [() => i()("settingsDialog.secret_key_new_password"), () => i()("settingsDialog.secret_key_new_password_confirm")]), e("input", s, () => V(ue, "")), A(s, () => P(ae), (e) => V(ae, e)), e("input", f, () => V(ue, "")), A(f, () => P(oe), (e) => V(oe, e)), u(t, n);
			};
			b(g, (e) => {
				P(fe).needsNewPassword && e(v);
			});
			var x = M(g, 2), C = (e) => {
				var t = Mv(), n = k(t);
				T(n);
				var r = M(n);
				m(t), F((e) => y(r, ` ${e ?? ""}`), [() => P(me) ? i()("loginDialog.show_password") : i()("unlockDialog.show_secret_key")]), I(n, () => P(se), (e) => V(se, e)), u(e, t);
			};
			b(x, (e) => {
				(P(me) || P(pe)) && e(C);
			});
			var w = M(x, 2), E = (e) => {
				var t = Nv(), n = L(t, !0);
				F(() => y(n, P(ue))), u(e, t);
			};
			b(w, (e) => {
				P(ue) && e(E);
			});
			var O = M(w, 2), j = k(O);
			Ke(j, {
				variant: "default",
				shape: "rounded",
				className: "secret-key-cancel",
				get disabled() {
					return P(ce);
				},
				onClick: () => U(null),
				children: (e, t) => {
					f();
					var n = S();
					F((e) => y(n, e), [() => i()("common.cancel")]), u(e, n);
				},
				$$slots: { default: !0 }
			});
			var N = M(j, 2);
			{
				let e = r(() => P(B) === "forget" || P(B) === "passkey-disable" ? "danger" : "primary"), t = r(() => P(ce) ? "loading" : "");
				Ke(N, {
					get variant() {
						return P(e);
					},
					shape: "rounded",
					type: "submit",
					get className() {
						return `secret-key-apply ${P(t) ?? ""}`;
					},
					get disabled() {
						return P(ce);
					},
					children: (e, t) => {
						var n = te(), r = z(n), a = (e) => {
							nt(e, { showLoader: !0 });
						}, o = (e) => {
							var t = S();
							F((e) => y(t, e), [() => i()(P(fe).labelKey)]), u(e, t);
						};
						b(r, (e) => {
							P(ce) ? e(a) : e(o, -1);
						}), u(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			m(O), m(n), D("submit", n, Se), u(t, n);
		};
		b(ne, (e) => {
			P(fe) && P(w).available && e(le);
		}), m(n), F((e, t) => {
			y(d, e), y(h, t);
		}, [() => i()("settingsDialog.secret_key_storage"), () => i()(`settingsDialog.secret_key_status_${P(w).storage}`)]), u(t, n);
	};
	b(we, (e) => {
		P(w) && e(Te);
	}), u(t, Ce), a(), s();
}
h(["input"]);
var Rv = l("<div class=\"xmark-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), zv = l("<div class=\"help-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), Bv = l("<div class=\"settings-header svelte-1ud3sov\"><div class=\"first-row svelte-1ud3sov\"><div class=\"site-title svelte-1ud3sov\"><span class=\"site-name svelte-1ud3sov\">eHagaki</span> <span class=\"cache-version svelte-1ud3sov\"> </span></div> <!></div></div>"), Vv = l("<span class=\"settings-back-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></span>"), Hv = l("<div class=\"settings-category-back svelte-1ud3sov\"><!> <h2 class=\"settings-category-title svelte-1ud3sov\"> </h2></div>"), Uv = l("<div class=\"rotate-right-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div> <span class=\"btn-text svelte-1ud3sov\"> </span>", 1), Wv = l("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row sw-update-row svelte-1ud3sov\"><div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>"), Gv = l("<div class=\"language-setting-icon setting-menu-icon setting-menu-mask-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div> <span class=\"btn-text svelte-1ud3sov\"> </span>", 1), Kv = l("<span class=\"settings-category-label svelte-1ud3sov\"> </span> <span class=\"settings-category-chevron svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></span>", 1), qv = l("<!> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row language-setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <nav class=\"settings-category-list svelte-1ud3sov\"></nav>", 1), Jv = l("<!> <!>", 1), Yv = l("<!> <!> <!>", 1), Xv = l("<span class=\"form-error svelte-1ud3sov\" role=\"alert\"> </span>"), Zv = l("<div class=\"setting-section color-settings-section svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon color-settings-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <div class=\"color-settings-content svelte-1ud3sov\"><div class=\"color-settings-heading-row svelte-1ud3sov\"><div class=\"setting-label-with-icon color-settings-heading svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div> <div class=\"color-setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><label class=\"setting-label svelte-1ud3sov\" for=\"accent-color-input\"> </label> <span class=\"setting-description svelte-1ud3sov\"> </span></div> <div class=\"color-setting-controls svelte-1ud3sov\"><input type=\"color\" class=\"svelte-1ud3sov\"/> <input id=\"accent-color-input\" class=\"color-hex-input svelte-1ud3sov\" type=\"text\" inputmode=\"text\" autocomplete=\"off\"/></div></div> <!> <div class=\"color-setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><label class=\"setting-label svelte-1ud3sov\" for=\"base-color-input\"> </label> <span class=\"setting-description svelte-1ud3sov\"> </span></div> <div class=\"color-setting-controls svelte-1ud3sov\"><input type=\"color\" class=\"svelte-1ud3sov\"/> <input id=\"base-color-input\" class=\"color-hex-input svelte-1ud3sov\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" placeholder=\"#RRGGBB\"/></div></div> <!></div></div>"), Qv = l("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon theme-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"theme-mode-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <!>", 1), $v = l("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon media-placement-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"media-free-placement-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>"), ey = l("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon client-tag-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"client-tag-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"notification-group svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon quote-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"quote-notification-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon reply-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"reply-notification-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon fail-closed-content-warning-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"fail-closed-content-warning-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>", 1), ty = l("<option class=\"svelte-1ud3sov\"> </option>"), ny = l("<label class=\"footer-shortcut-slot svelte-1ud3sov\"><span class=\"svelte-1ud3sov\"> </span> <select class=\"footer-shortcut-select svelte-1ud3sov\"><option class=\"svelte-1ud3sov\"> </option><!></select></label>"), ry = l("<div class=\"setting-section footer-shortcut-settings svelte-1ud3sov\"><div class=\"setting-label-with-icon footer-shortcuts-setting-heading svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon footer-shortcuts-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"footer-shortcut-slots svelte-1ud3sov\"></div></div> <div class=\"hide-mascot-flavor-group svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><img class=\"setting-menu-icon mascot-setting-icon svelte-1ud3sov\" alt=\"\" aria-hidden=\"true\"/> <span id=\"hide-mascot-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon flavor-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"hide-flavor-text-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div>", 1), iy = l("<div class=\"external-nostr-client-custom-url svelte-1ud3sov\"><label for=\"external-nostr-client-custom-url-input\" class=\"setting-label svelte-1ud3sov\"> </label> <span id=\"external-nostr-client-custom-url-description\" class=\"setting-description svelte-1ud3sov\"> </span> <input id=\"external-nostr-client-custom-url-input\" type=\"url\" inputmode=\"url\" aria-describedby=\"external-nostr-client-custom-url-description\" class=\"svelte-1ud3sov\"/> <!></div>"), ay = l("<!> <!> <!> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon external-nostr-client-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"external-nostr-client-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <select class=\"setting-control external-nostr-client-select svelte-1ud3sov\" id=\"external-nostr-client-select\" aria-labelledby=\"external-nostr-client-label\"></select></div> <!></div>", 1), oy = l("<div class=\"github-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), sy = l("<div class=\"setting-section settings-about svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><a class=\"settings-about-author-link svelte-1ud3sov\" href=\"https://lokuyow.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\"> </a></div></div> <div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><!></div></div> <div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><div class=\"zap-view-btn-group svelte-1ud3sov\"><button class=\"zap-btn svelte-1ud3sov\" data-npub=\"npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3\" data-note-id=\"naddr1qqxnzde4xsunzwpnxymrgwpsqgswcsk8v4qck0deepdtluag3a9rh0jh2d0wh0w9g53qg8a9x2xqvqqrqsqqql8kt67m30\" data-relays=\"wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me\">Support</button> <span class=\"divider svelte-1ud3sov\"></span> <button class=\"view-btn svelte-1ud3sov\" data-title=\"Thanks for the Support!\" data-nzv-id=\"naddr1qqxnzde4xsunzwpnxymrgwpsqgswcsk8v4qck0deepdtluag3a9rh0jh2d0wh0w9g53qg8a9x2xqvqqrqsqqql8kt67m30\" data-zap-color-mode=\"true\" data-relay-urls=\"wss://nos.lol,wss://nostr.bitcoiner.social,wss://relay.nostr.wirednet.jp,wss://yabu.me\">View</button></div></div></div></div>"), cy = l("<!> <div class=\"modal-body svelte-1ud3sov\"><!> <!> <!> <!> <!> <!> <!> <!></div>", 1), ly = {
	hash: "svelte-1ud3sov",
	code: ".settings-dialog :where(button:not(.bui-switch)) {min-inline-size:44px;min-block-size:44px;}\n\n    /* SettingsDialog固有: paddingなしのdialog-content */.settings-dialog .dialog-content {padding:0;}.settings-dialog .setting-label {font-weight:normal;}.xmark-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.settings-header.svelte-1ud3sov {display:flex;flex-direction:column;align-items:center;justify-content:space-between;font-weight:bold;font-size:1.3rem;width:100%;padding:8px 12px;gap:2px;border-bottom:1px solid var(--border-hr);}.first-row.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;}.site-title.svelte-1ud3sov {display:flex;align-items:baseline;gap:8px;.site-name:where(.svelte-1ud3sov) {font-size:1.5rem;font-weight:bold;letter-spacing:0.5px;}.cache-version:where(.svelte-1ud3sov) {font-size:1rem;color:var(--text-light);}}.github-link-btn.circle,\n    .help-btn.circle {width:44px;height:44px;min-width:44px;min-height:44px;--btn-bg: var(--dialog-bg);}.github-link-btn.circle {.github-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6769746875622d6d61726b2e737667);width:26px;height:26px;}}.help-btn.circle {.help-icon {mask-image:var(--ehagaki-icon-68656c705f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:30px;height:30px;}}.zap-view-btn-group.svelte-1ud3sov {display:inline-flex;height:44px;min-height:44px;.zap-btn:where(.svelte-1ud3sov),\n        .view-btn:where(.svelte-1ud3sov) {min-width:70px;min-height:44px;height:44px;background:var(--btn-bg);}.zap-btn:where(.svelte-1ud3sov) {border-radius:6px 0 0 6px;border-right-color:transparent;padding:0 10px 0 13px;}.divider:where(.svelte-1ud3sov) {width:1px;background-color:var(--border);}.view-btn:where(.svelte-1ud3sov) {border-radius:0 6px 6px 0;border-left-color:transparent;padding:0 14px 0 12px;}}.language-setting-row.svelte-1ud3sov .setting-label-with-icon:where(.svelte-1ud3sov) {padding-inline-start:12px;}.settings-category-list.svelte-1ud3sov {display:flex;flex-direction:column;gap:0;}.settings-dialog button.settings-category-button {width:100%;justify-content:space-between;gap:12px;min-height:50px;height:50px;padding-inline:12px;border-radius:0;border:none;font-weight:normal;--btn-bg: var(--dialog-bg);background-color:transparent;background-image:none;}\n\n    @media (hover: hover) and (pointer: fine) {.settings-dialog button.settings-category-button:hover:not(:disabled) {background-color:var(--button-hover-bg);color:var(--button-hover-color);}\n                .settings-dialog\n                    button.settings-category-button:hover:not(:disabled)\n                    .settings-category-chevron\n             {color:inherit;background-color:currentColor;}\n    }.settings-category-label.svelte-1ud3sov {min-width:0;text-align:start;font-weight:normal;}.settings-category-chevron.svelte-1ud3sov,\n    .settings-back-icon.svelte-1ud3sov {width:24px;height:24px;flex:0 0 24px;background-color:currentColor;}.settings-category-chevron.svelte-1ud3sov {color:var(--text-muted);--svg: var(--text-muted);mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.settings-back-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6172726f775f6261636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.ehagaki-app-root .settings-dialog button.settings-back-button {position:relative;display:inline-flex;width:50px;height:50px;min-width:50px;min-height:50px;flex:0 0 50px;justify-content:flex-start;align-items:center;padding:0;border:none;border-radius:0;--btn-bg: transparent;background-color:transparent;background-image:none;}.settings-category-back button.settings-back-button .settings-back-icon.svelte-1ud3sov {position:absolute;inset-inline-start:0;top:50%;transform:translateY(-50%);width:24px;height:24px;inline-size:24px;block-size:24px;margin:0;flex:none;}.ehagaki-app-root .settings-dialog button.settings-back-button:hover:not(:disabled),\n    .ehagaki-app-root .settings-dialog button.settings-back-button:active:not(:disabled),\n    .ehagaki-app-root .settings-dialog button.settings-back-button:focus-visible {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;}.settings-category-back.svelte-1ud3sov {display:flex;align-items:center;min-width:0;min-height:50px;}.settings-category-title.svelte-1ud3sov {margin:0;min-width:0;font-size:1.125rem;font-weight:600;line-height:1.3;}.settings-about-author-link.svelte-1ud3sov {font-size:1rem;color:var(--text-light);text-decoration:underline;}.modal-body.svelte-1ud3sov {padding:16px;display:flex;flex-direction:column;gap:30px;width:100%;overflow-y:auto;}.footer-shortcut-slots.svelte-1ud3sov {display:flex;flex-direction:column;gap:12px;padding-inline-start:calc(24px + var(--setting-label-icon-gap));}.footer-shortcut-slot.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;gap:12px;}.footer-shortcut-select.svelte-1ud3sov {flex:0 1 260px;min-width:0;min-height:44px;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);}.setting-label-with-icon.svelte-1ud3sov {flex:1 1 auto;}.language-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-7472616e736c6174655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.theme-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636f6e74726173745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.media-placement-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6f70656e5f776974685f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.color-settings-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636f6c6f72735f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.external-nostr-client-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.footer-shortcuts-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f626f74746f6d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.mascot-setting-icon.svelte-1ud3sov {filter:grayscale(1);object-fit:contain;}.flavor-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636861745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.quote-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.reply-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.client-tag-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6c6162656c5f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.fail-closed-content-warning-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-7669736962696c6974795f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.setting-row-with-note.svelte-1ud3sov {align-items:flex-start;}.setting-label-group.svelte-1ud3sov,\n    .hide-mascot-flavor-group.svelte-1ud3sov,\n    .notification-group.svelte-1ud3sov {display:flex;flex-direction:column;}.setting-label-group.svelte-1ud3sov {gap:4px;min-width:0;margin-block:auto;}.external-nostr-client-select.svelte-1ud3sov {min-width:160px;min-height:44px;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.external-nostr-client-custom-url.svelte-1ud3sov {display:flex;flex-direction:column;gap:6px;margin-top:12px;}.external-nostr-client-custom-url.svelte-1ud3sov input:where(.svelte-1ud3sov) {width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.external-nostr-client-custom-url.svelte-1ud3sov input[aria-invalid=\"true\"]:where(.svelte-1ud3sov) {border-color:var(--danger);}.setting-description.svelte-1ud3sov {color:var(--text-muted);font-size:0.875rem;line-height:1.4;}.form-error.svelte-1ud3sov {color:var(--danger);font-size:0.875rem;line-height:1.4;}.setting-label-row.svelte-1ud3sov {display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}.setting-label-row.svelte-1ud3sov .setting-label-with-icon:where(.svelte-1ud3sov) {flex:0 1 auto;max-width:calc(100% - 50px);}.rotate-right-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.bui-switch {position:relative;display:inline-block;width:90px;height:44px;--btn-bg: var(--toggle-bg);background-color:var(--btn-bg);opacity:0.2;border-radius:50px;border:none;padding:0;cursor:pointer;transition:opacity 0.2s;flex-shrink:0;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {opacity:0.15;background:var(--btn-bg);transition:none;}\n        }}button.bui-switch[data-state=\"checked\"] {opacity:1;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {opacity:0.9;}\n        }}.bui-switch[data-disabled] {cursor:not-allowed;opacity:0.5;}.bui-switch-thumb {position:absolute;display:block;height:38px;width:38px;left:3px;bottom:3px;background-color:var(--toggle-circle);translate:0 0;transition:translate 0.2s cubic-bezier(0, 1, 0.5, 1);border-radius:50%;}.bui-switch[data-state=\"checked\"] .bui-switch-thumb {translate:46px 0;}\n\n    @media (prefers-reduced-motion: reduce) {.bui-switch {transition:none;}.bui-switch-thumb {transition:none;}\n    }.sw-update-btn.primary {height:54px;width:auto;padding:12px 10px 12px 8px;flex-shrink:0;}.sw-update-row.svelte-1ud3sov {justify-content:flex-end;}.sw-update-btn:disabled {opacity:0.6;}.theme-mode-group {display:flex;gap:4px;flex-wrap:nowrap;button {min-width:74px;min-height:50px;padding:8px 10px;font-size:0.875rem;font-weight:normal;}}.color-settings-section.svelte-1ud3sov {gap:10px;}.color-settings-section.svelte-1ud3sov {display:grid;grid-template-columns:24px minmax(0, 1fr);column-gap:16px;align-items:start;}.color-settings-content.svelte-1ud3sov {display:flex;flex-direction:column;gap:10px;min-width:0;}.color-settings-heading-row.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;}.color-settings-heading.svelte-1ud3sov {min-height:24px;flex:1 1 auto;min-width:0;}.color-setting-row.svelte-1ud3sov,\n    .color-setting-controls.svelte-1ud3sov {display:flex;gap:10px;}.color-setting-row.svelte-1ud3sov {align-items:center;justify-content:space-between;}.color-setting-controls.svelte-1ud3sov {align-items:center;flex-shrink:0;}.color-setting-controls.svelte-1ud3sov input[type=\"color\"]:where(.svelte-1ud3sov) {width:44px;height:44px;padding:2px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);cursor:pointer;}.color-hex-input.svelte-1ud3sov {width:104px;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.color-hex-input[aria-invalid=\"true\"].svelte-1ud3sov {border-color:var(--danger);}.reset-theme-colors-btn.rounded {flex-shrink:0;min-height:44px;}\n\n    @media (max-width: 430px) {.color-setting-row.svelte-1ud3sov {align-items:flex-start;flex-direction:column;}.color-setting-controls.svelte-1ud3sov {align-self:flex-end;}\n    }.footer-shortcut-settings.svelte-1ud3sov {gap:10px;}"
};
function uy(n, i) {
	p(i, !0), d(n, ly);
	let s = () => ne(he, "$_", O), c = () => ne(Ce, "$swUpdateStatus", O), l = () => ne(Ae, "$dbUpgradeBlocked", O), h = () => ne(ge, "$locale", O), x = () => ne(Te, "$swNeedRefresh", O), [O, A] = ee(), N = B(i, "show", 15, !1), I = B(i, "onRefreshRelaysAndProfile", 3, () => {}), oe = B(i, "hostRelayConfigActive", 3, !1), se = B(i, "onOpenWelcomeDialog", 3, void 0), le = B(i, "rxNostr", 3, null), ue = B(i, "secretKeyStorage", 3, null), de = r(() => Pe.value?.isAuthenticated && Pe.value.type === "nsec" && Pe.value.pubkey || null), fe = [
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
	], pe = E(null), me = r(() => fe.find((e) => e.id === P(pe))?.labelKey ?? ""), _e = null;
	function U() {
		return ce().historyEnabled;
	}
	function ve(e) {
		if (V(pe, e, !0), !U() || _e !== null) return;
		let t = He();
		history.pushState({ settingsCategoryDepth: t }, "", window.location.href), _e = t;
	}
	function ye() {
		if (P(pe) === null) return;
		let e = _e !== null;
		_e = null, V(pe, null), e && history.back();
	}
	function be() {
		N() && _e !== null && history.state?.settingsCategoryDepth !== _e && (_e = null, V(pe, null));
	}
	function xe() {
		let e = _e !== null;
		e && (_e = null, V(pe, null)), N(!1), i.onClose?.(), e && U() && history.go(-2);
	}
	St(() => N(), xe, !0), R(() => {
		window.addEventListener("popstate", be);
	}), re(() => {
		window.removeEventListener("popstate", be), _e !== null && U() && (_e = null, history.go(-2));
	});
	let Se = r(() => Me(s())), je = r(() => pt(P(Se), 2)), Ne = E(j(W.externalNostrClientCustomUrl)), ze = E(null), Ge = "#1dbf73", qe = E(j(_t.accentColor ?? Ge)), Je = E(j(_t.baseColor ?? "")), Ye = E(null), Xe = E(null), Ze = r(() => !W.showMascot || !W.showFlavorText), Qe = r(() => De.value), $e = r(() => Ie.value), et = r(() => Re.value), rt = r(() => c() === "installing"), it = r(l), at = r(() => we.required), ot = r(() => P(at) || c() === "ready" && !P(it));
	function st() {
		P(at) ? ke() : Ue(Oe, (e) => Re.set(e));
	}
	R(() => {
		W.reload(), V(Ne, W.externalNostrClientCustomUrl, !0), _t.reload(), V(qe, _t.accentColor ?? Ge, !0), V(Je, _t.baseColor ?? "", !0), Ee(), !oe() && Pe.value?.pubkey && Pe.value?.isAuthenticated && Fe(Pe.value.pubkey);
	}), ie(() => {
		N() ? Pe.value?.pubkey && Pe.value?.isAuthenticated && Fe(Pe.value.pubkey) : (_e = null, V(pe, null));
	}), ie(() => {
		N() && P(pe) === "about" && (async () => {
			await w(), Sd(), window.nostrZap?.initTargets();
		})();
	});
	function ct() {
		W.locale = h() === "ja" ? "en" : "ja";
	}
	function lt(e, t) {
		let n = t.currentTarget.value;
		vt.set({
			...vt.value,
			[e]: n || null
		});
	}
	function ut(e) {
		V(Ne, e, !0);
		let t = Ve(e);
		V(ze, t ? null : s()("settingsDialog.external_nostr_client_invalid_url"), !0), t && (W.externalNostrClientCustomUrl = t);
	}
	function dt(e, t) {
		V(e === "accent" ? qe : Je, t, !0);
		let n = We(t);
		n && (e === "accent" ? (V(qe, _t.setAccentColor(n) ?? t, !0), V(Ye, null)) : (V(Je, _t.setBaseColor(n) ?? t, !0), V(Xe, null)));
	}
	function ft(e) {
		let t = P(e === "accent" ? qe : Je), n = e === "accent" ? _t.accentColor : _t.baseColor, r = e === "base" && !t && !n || We(t) ? null : s()("settingsDialog.invalid_hex_color");
		V(e === "accent" ? Ye : Xe, r, !0);
	}
	function mt(e, t) {
		let n = We(t);
		n && (e === "accent" ? (V(qe, _t.setAccentColor(n) ?? n, !0), V(Ye, null)) : (V(Je, _t.setBaseColor(n) ?? n, !0), V(Xe, null)));
	}
	function bt() {
		_t.reset(), V(qe, Ge), V(Je, ""), V(Ye, null), V(Xe, null);
	}
	{
		let i = (e) => {
			var t = te(), n = z(t);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = r(() => s()("global.close"));
						Ke(e, C(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return P(t);
							},
							children: (e, t) => {
								var n = Rv();
								u(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				o(n, () => tt, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			u(e, t);
		}, a = r(() => s()("settings") || "設定"), c = r(() => s()("settingsDialog.image_quality_setting"));
		Et(n, {
			onOpenChange: (e) => !e && xe(),
			get title() {
				return P(a);
			},
			get description() {
				return P(c);
			},
			contentClass: "settings-dialog",
			footerVariant: "close-button",
			get open() {
				return N();
			},
			set open(e) {
				N(e);
			},
			footer: i,
			children: (n, i) => {
				var a = cy(), c = z(a), l = (e) => {
					var t = Bv(), n = k(t), r = k(n), i = M(k(r), 2), a = L(i, !0);
					m(r);
					var o = M(r, 2);
					Ke(o, {
						shape: "circle",
						variant: "default",
						className: "help-btn",
						onClick: () => {
							xe(), se()?.();
						},
						ariaLabel: "Help",
						children: (e, t) => {
							var n = zv();
							u(e, n);
						},
						$$slots: { default: !0 }
					}), m(n), m(t), F(() => y(a, P(Qe) ? `v${P(Qe)}` : "")), u(e, t);
				};
				b(c, (e) => {
					P(pe) === null && e(l);
				});
				var d = M(c, 2), p = k(d), h = (e) => {
					var t = Hv(), n = k(t);
					{
						let e = r(() => s()("settingsDialog.back"));
						Ke(n, {
							variant: "default",
							shape: "square",
							contentLayout: "icon",
							className: "settings-back-button",
							get ariaLabel() {
								return P(e);
							},
							onClick: ye,
							children: (e, t) => {
								var n = Vv();
								u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					var i = M(n, 2), a = L(i, !0);
					m(t), F((e) => y(a, e), [() => s()(P(me))]), u(e, t);
				};
				b(p, (e) => {
					P(pe) && e(h);
				});
				var C = M(p, 2), w = (e) => {
					var t = qv(), n = z(t), i = (e) => {
						var t = Wv(), n = k(t), i = k(n), a = k(i);
						{
							let e = r(() => P(et) || P(rt) && !P(at) ? "loading" : ""), t = r(() => P(et) || !P(ot)), n = r(() => P(at) ? s()("staleAsset.reload") : s()("settingsDialog.update_app") || "アプリを更新");
							Ke(a, {
								variant: "primary",
								shape: "rounded",
								contentLayout: "iconText",
								get className() {
									return `sw-update-btn ${P(e) ?? ""}`;
								},
								onClick: st,
								get disabled() {
									return P(t);
								},
								get ariaLabel() {
									return P(n);
								},
								children: (e, t) => {
									var n = te(), i = z(n), a = (e) => {
										{
											let t = r(() => P(rt) ? s()("settingsDialog.sw_update_installing_short") || "インストール中..." : s()("settingsDialog.updating") || "更新中...");
											nt(e, {
												showLoader: !0,
												loaderSize: 32,
												get text() {
													return P(t);
												}
											});
										}
									}, o = (e) => {
										var t = Uv(), n = M(z(t), 2), r = L(n, !0);
										F((e) => y(r, e), [() => P(at) ? s()("staleAsset.reload") : s()("settingsDialog.update_app") || "更新"]), u(e, t);
									};
									b(i, (e) => {
										P(et) || P(rt) && !P(at) ? e(a) : e(o, -1);
									}), u(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						m(i), m(n), m(t), u(e, t);
					};
					b(n, (e) => {
						(x() || P(at)) && e(i);
					});
					var a = M(n, 2), o = k(a), c = k(o), l = k(c), d = L(l, !0);
					m(c);
					var p = M(c, 2), h = k(p);
					Ke(h, {
						variant: "default",
						shape: "rounded",
						contentLayout: "iconText",
						className: "lang-btn",
						onClick: ct,
						children: (e, t) => {
							var n = Gv(), r = M(z(n), 2), i = L(r, !0);
							F((e) => y(i, e), [() => s()("settingsDialog.change") || "変更"]), u(e, n);
						},
						$$slots: { default: !0 }
					}), m(p), m(o), m(a);
					var _ = M(a, 2);
					g(_, 21, () => fe, (e) => e.id, (e, t) => {
						Ke(e, {
							variant: "default",
							shape: "square",
							className: "settings-category-button",
							onClick: () => ve(P(t).id),
							children: (e, n) => {
								var r = Kv(), i = z(r), a = L(i, !0);
								f(2), F((e) => y(a, e), [() => s()(P(t).labelKey)]), u(e, r);
							},
							$$slots: { default: !0 }
						});
					}), m(_), F((e, t) => {
						y(d, e), H(_, "aria-label", t);
					}, [() => s()("settingsDialog.language_setting_label"), () => s()("settings") || "設定"]), u(e, t);
				};
				b(C, (e) => {
					P(pe) === null && e(w);
				});
				var E = M(C, 2), O = (e) => {
					var t = Jv(), n = z(t);
					Z_(n, {
						get compressionPairs() {
							return P(je);
						},
						get selectedCompression() {
							return W.imageQualityLevel;
						},
						onCompressionChange: (e) => W.imageQualityLevel = e,
						get videoCompressionPairs() {
							return P(je);
						},
						get selectedVideoCompression() {
							return W.videoQualityLevel;
						},
						onVideoCompressionChange: (e) => W.videoQualityLevel = e
					}), Sv(M(n, 2), { get rxNostr() {
						return le();
					} }), u(e, t);
				};
				b(E, (e) => {
					P(pe) === "media" && e(O);
				});
				var A = M(E, 2), j = (t) => {
					var n = Qv(), i = z(n), a = k(i), c = k(a), l = M(k(c), 2), d = L(l, !0);
					m(c);
					var p = M(c, 2);
					o(p, () => yt, (e, t) => {
						t(e, {
							class: "setting-control theme-mode-group",
							name: "themeMode",
							orientation: "horizontal",
							get value() {
								return Le.value;
							},
							"aria-labelledby": "theme-mode-label",
							onValueChange: (e) => Le.set(e),
							children: (e, t) => {
								var n = Yv(), i = z(n);
								{
									let e = r(() => s()("settingsDialog.theme_system") || "システム");
									gt(i, {
										value: "system",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return P(e);
										},
										children: (e, t) => {
											f();
											var n = S();
											F((e) => y(n, e), [() => s()("settingsDialog.theme_system") || "システム"]), u(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								var a = M(i, 2);
								{
									let e = r(() => s()("settingsDialog.theme_light") || "ライト");
									gt(a, {
										value: "light",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return P(e);
										},
										children: (e, t) => {
											f();
											var n = S();
											F((e) => y(n, e), [() => s()("settingsDialog.theme_light") || "ライト"]), u(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								var o = M(a, 2);
								{
									let e = r(() => s()("settingsDialog.theme_dark") || "ダーク");
									gt(o, {
										value: "dark",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return P(e);
										},
										children: (e, t) => {
											f();
											var n = S();
											F((e) => y(n, e), [() => s()("settingsDialog.theme_dark") || "ダーク"]), u(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								u(e, n);
							},
							$$slots: { default: !0 }
						});
					}), m(a), m(i);
					var h = M(i, 2), g = (t) => {
						var n = Zv(), r = M(k(n), 2), i = k(r), a = k(i), o = k(a), c = L(o, !0);
						m(a);
						var l = M(a, 2);
						Ke(l, {
							variant: "default",
							shape: "rounded",
							className: "reset-theme-colors-btn",
							onClick: bt,
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => s()("settingsDialog.reset_colors")]), u(e, n);
							},
							$$slots: { default: !0 }
						}), m(i);
						var d = M(i, 2), p = k(d), h = k(p), g = L(h, !0), v = M(h, 2), x = L(v, !0);
						m(p);
						var C = M(p, 2), w = k(C);
						T(w);
						var E = M(w, 2);
						T(E), m(C), m(d);
						var O = M(d, 2), A = (e) => {
							var t = Xv(), n = L(t, !0);
							F(() => y(n, P(Ye))), u(e, t);
						};
						b(O, (e) => {
							P(Ye) && e(A);
						});
						var j = M(O, 2), N = k(j), I = k(N), R = L(I, !0), ee = M(I, 2), z = L(ee, !0);
						m(N);
						var te = M(N, 2), B = k(te);
						T(B);
						var ne = M(B, 2);
						T(ne), m(te), m(j);
						var re = M(j, 2), ie = (e) => {
							var t = Xv(), n = L(t, !0);
							F(() => y(n, P(Xe))), u(e, t);
						};
						b(re, (e) => {
							P(Xe) && e(ie);
						}), m(r), m(n), F((e, t, n, r, i, a, o, s, l, u, d) => {
							y(c, e), y(g, t), y(x, n), H(w, "aria-label", r), _(w, i), H(E, "aria-label", a), _(E, P(qe)), H(E, "aria-invalid", P(Ye) ? "true" : "false"), y(R, o), y(z, s), H(B, "aria-label", l), _(B, u), H(ne, "aria-label", d), _(ne, P(Je)), H(ne, "aria-invalid", P(Xe) ? "true" : "false");
						}, [
							() => s()("settingsDialog.color"),
							() => s()("settingsDialog.accent_color"),
							() => s()("settingsDialog.accent_color_description"),
							() => s()("settingsDialog.accent_color_picker"),
							() => We(_t.accentColor) ?? Ge,
							() => s()("settingsDialog.accent_color_hex"),
							() => s()("settingsDialog.base_color"),
							() => s()("settingsDialog.base_color_description"),
							() => s()("settingsDialog.base_color_picker"),
							() => We(_t.baseColor) ?? "#808080",
							() => s()("settingsDialog.base_color_hex")
						]), e("input", w, (e) => mt("accent", e.currentTarget.value)), e("input", E, (e) => dt("accent", e.currentTarget.value)), D("blur", E, () => ft("accent")), e("input", B, (e) => mt("base", e.currentTarget.value)), e("input", ne, (e) => dt("base", e.currentTarget.value)), D("blur", ne, () => ft("base")), u(t, n);
					};
					b(h, (e) => {
						_t.isAvailable && e(g);
					}), F((e) => y(d, e), [() => s()("settingsDialog.theme_mode") || "カラーテーマ"]), u(t, n);
				};
				b(A, (e) => {
					P(pe) === "display" && e(j);
				});
				var N = M(A, 2), R = (e) => {
					var t = $v(), n = k(t), r = k(n), i = M(k(r), 2), a = L(i, !0);
					m(r);
					var c = M(r, 2), l = k(c);
					o(l, () => Lt, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "media-free-placement-label",
							get checked() {
								return W.mediaFreePlacement;
							},
							set checked(e) {
								W.mediaFreePlacement = e;
							},
							children: (e, t) => {
								var n = te(), r = z(n);
								o(r, () => Bt, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}), m(c), m(n), m(t), F((e) => y(a, e), [() => s()("settingsDialog.media_bottom_mode") || "メディア自由配置モード"]), u(e, t);
				};
				b(N, (e) => {
					P(pe) === "media" && e(R);
				});
				var ee = M(N, 2), B = (e) => {
					var t = ey(), n = z(t), i = k(n), a = k(i), c = M(k(a), 2), l = L(c, !0);
					m(a);
					var d = M(a, 2), p = k(d);
					o(p, () => Lt, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "client-tag-label",
							get checked() {
								return W.clientTagEnabled;
							},
							set checked(e) {
								W.clientTagEnabled = e;
							},
							children: (e, t) => {
								var n = te(), r = z(n);
								o(r, () => Bt, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}), m(d), m(i), m(n);
					var h = M(n, 2), g = k(h), _ = k(g), v = k(_), b = k(v), x = k(b), C = M(k(x), 2), w = L(C, !0);
					m(x);
					var T = M(x, 2);
					{
						let e = r(() => s()("settingsDialog.quote_notification_description"));
						Dt(T, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return P(e);
							},
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => s()("settingsDialog.quote_notification_note") || "引用投稿時、引用元の投稿者への通知をデフォルトで有効にします"]), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					m(b), m(v);
					var E = M(v, 2), D = k(E);
					o(D, () => Lt, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "quote-notification-label",
							get checked() {
								return W.quoteNotificationEnabled;
							},
							set checked(e) {
								W.quoteNotificationEnabled = e;
							},
							children: (e, t) => {
								var n = te(), r = z(n);
								o(r, () => Bt, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}), m(E), m(_), m(g);
					var O = M(g, 2), A = k(O), j = k(A), N = k(j), I = k(N), R = M(k(I), 2), ee = L(R, !0);
					m(I);
					var B = M(I, 2);
					{
						let e = r(() => s()("settingsDialog.reply_notification_description"));
						Dt(B, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return P(e);
							},
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => s()("settingsDialog.reply_notification_note") || "返信時、スレッド内のほかの参加者をデフォルトで通知対象に含めます"]), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					m(N), m(j);
					var ne = M(j, 2), re = k(ne);
					o(re, () => Lt, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "reply-notification-label",
							get checked() {
								return W.replyNotificationEnabled;
							},
							set checked(e) {
								W.replyNotificationEnabled = e;
							},
							children: (e, t) => {
								var n = te(), r = z(n);
								o(r, () => Bt, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}), m(ne), m(A), m(O), m(h);
					var ie = M(h, 2), V = k(ie), ae = k(V), H = k(ae), oe = k(H), se = M(k(oe), 2), ce = L(se, !0);
					m(oe);
					var le = M(oe, 2);
					{
						let e = r(() => s()("settingsDialog.fail_closed_content_warning_info_label"));
						Dt(le, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return P(e);
							},
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => s()("settingsDialog.fail_closed_content_warning_info")]), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					m(H), m(ae);
					var ue = M(ae, 2), de = k(ue);
					o(de, () => Lt, (e, t) => {
						t(e, {
							class: "bui-switch",
							get checked() {
								return W.failClosedContentWarning;
							},
							onCheckedChange: (e) => W.failClosedContentWarning = e,
							"aria-labelledby": "fail-closed-content-warning-label",
							children: (e, t) => {
								var n = te(), r = z(n);
								o(r, () => Bt, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}), m(ue), m(V), m(ie), F((e, t, n, r) => {
						y(l, e), y(w, t), y(ee, n), y(ce, r);
					}, [
						() => s()("settingsDialog.client_tag_label") || "投稿詳細にクライアント名をつける（Client tag）",
						() => s()("settingsDialog.quote_notification_label") || "引用元の投稿者に通知",
						() => s()("settingsDialog.reply_notification_label") || "返信先以外にも通知",
						() => s()("settingsDialog.fail_closed_content_warning_label")
					]), u(e, t);
				};
				b(ee, (e) => {
					P(pe) === "post" && e(B);
				});
				var ne = M(ee, 2), re = (t) => {
					var n = ry(), i = z(n), a = k(i), c = M(k(a), 2), l = L(c, !0);
					m(a);
					var d = M(a, 2);
					g(d, 20, () => ["left", "right"], (e) => e, (t, n) => {
						let i = r(() => n);
						var a = ny(), o = k(a), c = L(o, !0), l = M(o, 2), d = k(l), f = L(d, !0);
						d.value = d.__value = "";
						var p = M(d);
						g(p, 17, () => Tt, (e) => e.id, (e, t) => {
							var n = ty(), r = L(n, !0), a = {};
							F((e) => {
								n.disabled = P(t).id === vt.value[P(i) === "left" ? "right" : "left"], y(r, e), a !== (a = P(t).id) && (n.value = (n.__value = a) ?? "");
							}, [() => s()(P(t).labelKey)]), u(e, n);
						}), m(l);
						var h;
						ae(l), m(a), F((e, t) => {
							H(a, "for", `footer-shortcut-${P(i)}`), y(c, e), H(l, "id", `footer-shortcut-${P(i)}`), y(f, t), h !== (h = vt.value[P(i)] ?? "") && (l.value = (l.__value = h) ?? "", v(l, h));
						}, [() => s()(`settingsDialog.footer_shortcuts_${P(i)}`), () => s()("settingsDialog.footer_shortcuts_none")]), e("change", l, (e) => lt(P(i), e)), u(t, a);
					}), m(d), m(i);
					var p = M(i, 2), h = k(p), _ = k(h), x = k(_), C = k(x), w = k(C), T = k(w), E = M(T, 2), D = L(E, !0);
					m(w);
					var O = M(w, 2);
					{
						let e = r(() => s()("settingsDialog.hide_mascot_description"));
						Dt(O, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return P(e);
							},
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => s()("settingsDialog.hide_mascot_note") || "オンにすると左上のマスコットを隠し、フレーバーテキストもあわせて非表示にします。"]), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					m(C), m(x);
					var A = M(x, 2), j = k(A);
					{
						let e = r(() => !W.showMascot);
						o(j, () => Lt, (t, n) => {
							n(t, {
								class: "bui-switch",
								get checked() {
									return P(e);
								},
								onCheckedChange: (e) => W.showMascot = !e,
								"aria-labelledby": "hide-mascot-label",
								children: (e, t) => {
									var n = te(), r = z(n);
									o(r, () => Bt, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), u(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					m(A), m(_), m(h);
					var N = M(h, 2), I = k(N), R = k(I), ee = k(R), B = k(ee), ne = M(k(B), 2), re = L(ne, !0);
					m(B);
					var ie = M(B, 2);
					{
						let e = r(() => s()("settingsDialog.hide_flavor_text_description"));
						Dt(ie, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return P(e);
							},
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => W.showMascot ? s()("settingsDialog.hide_flavor_text_note") || "オンにすると info のフレーバーテキストだけを隠します。success / error / tips は簡素な表示で残ります。" : s()("settingsDialog.hide_flavor_text_note_included") || "マスコットを非表示にしている間は、この設定も自動でオンになります。"]), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					m(ee), m(R);
					var V = M(R, 2), oe = k(V), se = (e) => {
						var t = te(), n = z(t);
						o(n, () => Lt, (e, t) => {
							t(e, {
								class: "bui-switch",
								get checked() {
									return P(Ze);
								},
								disabled: !0,
								"aria-labelledby": "hide-flavor-text-label",
								children: (e, t) => {
									var n = te(), r = z(n);
									o(r, () => Bt, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), u(e, n);
								},
								$$slots: { default: !0 }
							});
						}), u(e, t);
					}, ce = (e) => {
						var t = te(), n = z(t);
						o(n, () => Lt, (e, t) => {
							t(e, {
								class: "bui-switch",
								get checked() {
									return P(Ze);
								},
								onCheckedChange: (e) => W.showFlavorText = !e,
								"aria-labelledby": "hide-flavor-text-label",
								children: (e, t) => {
									var n = te(), r = z(n);
									o(r, () => Bt, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), u(e, n);
								},
								$$slots: { default: !0 }
							});
						}), u(e, t);
					};
					b(oe, (e) => {
						W.showMascot ? e(ce, -1) : e(se);
					}), m(V), m(I), m(N), m(p), F((e, t, n, r) => {
						y(l, e), H(T, "src", t), y(D, n), y(re, r);
					}, [
						() => s()("settingsDialog.footer_shortcuts"),
						() => ht("ehagaki_icon.svg"),
						() => s()("settingsDialog.hide_mascot_label") || "きってんを非表示",
						() => s()("settingsDialog.hide_flavor_text_label") || "フレーバーテキストを非表示"
					]), u(t, n);
				};
				b(ne, (e) => {
					P(pe) === "display" && e(re);
				});
				var ie = M(ne, 2), he = (n) => {
					var i = ay(), a = z(i);
					V_(a, {
						get relayConfig() {
							return P($e);
						},
						get onRefreshRelaysAndProfile() {
							return I();
						},
						get hostRelayConfigActive() {
							return oe();
						}
					});
					var o = M(a, 2), c = (e) => {
						G_(e, {});
					}, l = r(() => ce().runtimeKind === "standalone");
					b(o, (e) => {
						P(l) && e(c);
					});
					var d = M(o, 2), p = (e) => {
						var n = te(), r = z(n);
						t(r, () => P(de), (e) => {
							Lv(e, {
								get pubkeyHex() {
									return P(de);
								},
								get secretKeyStorage() {
									return ue();
								}
							});
						}), u(e, n);
					};
					b(d, (e) => {
						ue() && P(de) && e(p);
					});
					var h = M(d, 2), x = k(h), C = k(x), w = k(C), E = k(w), D = M(k(E), 2), O = L(D, !0);
					m(E);
					var A = M(E, 2);
					{
						let e = r(() => s()("settingsDialog.external_nostr_client_description"));
						Dt(A, {
							get ariaLabel() {
								return P(e);
							},
							children: (e, t) => {
								f();
								var n = S();
								F((e) => y(n, e), [() => s()("settingsDialog.external_nostr_client_description")]), u(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					m(w), m(C);
					var j = M(C, 2);
					g(j, 20, () => Be, (e) => e, (e, t) => {
						var n = ty(), r = L(n, !0), i = {};
						F((e) => {
							y(r, e), i !== (i = t) && (n.value = (n.__value = i) ?? "");
						}, [() => t === "custom" ? s()("settingsDialog.external_nostr_client_custom") : t === "nostter" ? "nostter" : t === "njump" ? "njump" : t[0].toUpperCase() + t.slice(1)]), u(e, n);
					}), m(j);
					var N;
					ae(j), m(x);
					var R = M(x, 2), ee = (t) => {
						var n = iy(), r = k(n), i = L(r, !0), a = M(r, 2), o = L(a, !0), c = M(a, 2);
						T(c);
						var l = M(c, 2), d = (e) => {
							var t = Xv(), n = L(t, !0);
							F(() => y(n, P(ze))), u(e, t);
						};
						b(l, (e) => {
							P(ze) && e(d);
						}), m(n), F((e, t) => {
							y(i, e), y(o, t), _(c, P(Ne)), H(c, "aria-invalid", P(ze) ? "true" : "false");
						}, [() => s()("settingsDialog.external_nostr_client_custom_url"), () => s()("settingsDialog.external_nostr_client_custom_url_description")]), e("input", c, (e) => ut(e.currentTarget.value)), u(t, n);
					};
					b(R, (e) => {
						W.externalNostrClient === "custom" && e(ee);
					}), m(h), F((e) => {
						y(O, e), N !== (N = W.externalNostrClient) && (j.value = (j.__value = N) ?? "", v(j, N));
					}, [() => s()("settingsDialog.external_nostr_client")]), e("change", j, (e) => {
						W.externalNostrClient = e.currentTarget.value, V(ze, null);
					}), u(n, i);
				}, ge = (e) => {
					var t = sy(), n = k(t), r = k(n), i = L(r, !0), a = M(r, 2), o = k(a), c = L(o, !0);
					m(a), m(n);
					var l = M(n, 2), d = k(l), p = L(d, !0), h = M(d, 2), g = k(h);
					Ke(g, {
						shape: "circle",
						variant: "default",
						className: "github-link-btn",
						onClick: () => window.open("https://github.com/Lokuyow/ehagaki", "_blank", "noopener"),
						ariaLabel: "GitHub Repository",
						children: (e, t) => {
							var n = oy();
							u(e, n);
						},
						$$slots: { default: !0 }
					}), m(h), m(l);
					var _ = M(l, 2), v = k(_), b = L(v, !0);
					f(2), m(_), m(t), F((e, t, n, r) => {
						y(i, e), y(c, t), y(p, n), y(b, r);
					}, [
						() => s()("settingsDialog.about_author_label"),
						() => s()("settingsDialog.author_name"),
						() => s()("settingsDialog.about_source_code_label"),
						() => s()("settingsDialog.about_bitcoin_tip_label")
					]), u(e, t);
				};
				b(ie, (e) => {
					P(pe) === "nostr" ? e(he) : P(pe) === "about" && e(ge, 1);
				}), m(d), u(n, a);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	a(), A();
}
h(["input", "change"]);
export { uy as default };

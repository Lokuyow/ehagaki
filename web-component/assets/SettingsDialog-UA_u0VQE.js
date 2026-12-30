import { $l as pt, Ao as en, Ca as tr, Cc as pr, Cn as i, Co as a, Do as o, Ec as s, Fc as c, Gi as l, Hi as u, Ja as d, Jc as f, Ji as p, Jo as m, Kc as h, Ki as g, Ko as _, Qc as v, Sa as y, Sn as b, Uo as x, Ut as S, Wi as C, Wo as w, Xc as T, Xl as E, Xo as D, Yc as O, Yi as k, Yl as ee, Yo as A, Zc as j, _a as M, _n as te, a as N, al as ne, as as re, bc as ie, bn as ae, c as oe, co as se, dl as ce, el as le, eu as ue, fr as de, ga as fe, gn as pe, ha as me, hn as he, ii as ge, il as _e, io as et, jo as tt, ko as nt, l as rt, lo as it, ls as at, lt as ot, lu as st, mo as ct, mr as lt, na as ut, ni as dt, nl as ft, ns as e, o as oi, pr as ht, qc as gt, qi as _t, qo as t, rl as tn, so, ss as rn, tl, tu as on, ua as sn, ul as cn, un as ln, us as un, va as dn, vn as fn, wa as pn, xn as mn, ya as hn, yc as gn, yi as _n, yn as er } from "./App-BWe8HNPG.js";
import { $ as n, C as nr, D as rr, E as ir, Et as P, F, H, Ht as L, I as ar, J, M as or, Ot as z, Pt as B, Q, R as sr, Rt as cr, S as lr, St as ur, T as dr, V as fr, Vt as I, W, Y as r, Z as mr, _t as U, a as hr, at as G, b as gr, bt as K, et as _r, f as ei, g as ti, ht as ni, i as ri, k as ii, m as ai, mt, n as si, o as ci, ot as li, pt as R, q, qt as ui, r as di, s as fi, st as pi, t as mi, tt as hi, vt as Y, w as gi, x as X, xt as Z, y as _i, z as ea, zt as ta } from "./index-client-w1jwvPgF.js";
import { t as na } from "./PanelPageHeader-BSekw4i8.js";
import { t as ra } from "./InfoPopoverButton-CamDggGK.js";
import { n as ia } from "./appRuntimeEnvironment-DpZHE72H.js";
import { t as aa } from "./menu-separator-Da5KoB6r.js";
import { n as oa } from "./relayConfigUtils-2eD6VlSs.js";
import { a as sa } from "./esm-3UplZROY.js";
import { n as ca, t as la } from "./SecretField-CX3UNIde.js";
import { n as ua, r as da, t as fa } from "./secretKeyInput-D3ANPxP5.js";
var pa = t({
	component: "switch",
	parts: ["root", "thumb"]
}), ma = new e("Switch.Root"), ha = class e {
	static create(t) {
		return ma.set(new e(t));
	}
	opts;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = D(e.ref), this.onkeydown = this.onkeydown.bind(this), this.onclick = this.onclick.bind(this), tt(this, {
			component: "switch",
			getElements: () => [this.opts.ref.current],
			isDisabled: () => this.opts.disabled.current,
			getState: () => ({
				checked: this.opts.checked.current,
				...this.opts.required.current ? { required: !0 } : {}
			}),
			actions: {
				setChecked: (e) => {
					this.opts.disabled.current || (this.opts.checked.current = !!e);
				},
				toggle: () => {
					this.opts.disabled.current || this.#e();
				}
			}
		});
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
	#t = B(() => ({
		"data-disabled": x(this.opts.disabled.current),
		"data-state": A(this.opts.checked.current),
		"data-required": x(this.opts.required.current)
	}));
	get sharedProps() {
		return G(this.#t);
	}
	set sharedProps(e) {
		P(this.#t, e);
	}
	#n = B(() => ({ checked: this.opts.checked.current }));
	get snippetProps() {
		return G(this.#n);
	}
	set snippetProps(e) {
		P(this.#n, e);
	}
	#r = B(() => ({
		...this.sharedProps,
		id: this.opts.id.current,
		role: "switch",
		disabled: _(this.opts.disabled.current),
		"aria-checked": m(this.opts.checked.current, !1),
		"aria-required": w(this.opts.required.current),
		[pa.root]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return G(this.#r);
	}
	set props(e) {
		P(this.#r, e);
	}
}, ga = class e {
	static create() {
		return new e(ma.get());
	}
	root;
	#e = B(() => this.root.opts.name.current !== void 0);
	get shouldRender() {
		return G(this.#e);
	}
	set shouldRender(e) {
		P(this.#e, e);
	}
	constructor(e) {
		this.root = e;
	}
	#t = B(() => ({
		type: "checkbox",
		name: this.root.opts.name.current,
		value: this.root.opts.value.current,
		checked: this.root.opts.checked.current,
		disabled: this.root.opts.disabled.current,
		required: this.root.opts.required.current
	}));
	get props() {
		return G(this.#t);
	}
	set props(e) {
		P(this.#t, e);
	}
}, _a = class e {
	static create(t) {
		return new e(t, ma.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = D(e.ref);
	}
	#e = B(() => ({ checked: this.root.opts.checked.current }));
	get snippetProps() {
		return G(this.#e);
	}
	set snippetProps(e) {
		P(this.#e, e);
	}
	#t = B(() => ({
		...this.root.sharedProps,
		id: this.opts.id.current,
		[pa.thumb]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#t);
	}
	set props(e) {
		P(this.#t, e);
	}
}, eo = /* @__PURE__ */ new Set([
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
]), to = r("<button><!></button>"), no = r("<!> <!>", 1);
function ro(e, t) {
	let n = mr();
	ta(t, !0);
	let r = di(t, "ref", 15, null), i = di(t, "id", 19, () => nt(n)), o = di(t, "disabled", 3, !1), s = di(t, "required", 3, !1), c = di(t, "checked", 15, !1), l = di(t, "value", 3, "on"), u = di(t, "name", 3, void 0), d = di(t, "type", 3, "button"), f = di(t, "onCheckedChange", 3, en), p = ri(t, eo), m = ha.create({
		checked: rn(() => c(), (e) => {
			c(e), f()?.(e);
		}),
		disabled: rn(() => o() ?? !1),
		required: rn(() => s()),
		value: rn(() => l()),
		name: rn(() => u()),
		id: rn(() => i()),
		ref: rn(() => r(), (e) => r(e))
	}), h = B(() => re(p, m.props, { type: d() }));
	var g = no(), _ = Y(g), v = (e) => {
		var n = J(), r = Y(n);
		{
			let e = B(() => ({
				props: G(h),
				...m.snippetProps
			}));
			ar(r, () => t.child, () => G(e));
		}
		q(e, n);
	}, y = (e) => {
		var n = to();
		_i(n, () => ({ ...G(h) }));
		var r = U(n);
		ar(r, () => t.children ?? ui, () => m.snippetProps), L(n), q(e, n);
	};
	H(_, (e) => {
		t.child ? e(v) : e(y, -1);
	}), function(e, t) {
		ta(t, !0);
		let n = ga.create();
		var r = J(), i = Y(r), o = (e) => {
			a(e, hr(() => n.props));
		};
		H(i, (e) => {
			n.shouldRender && e(o);
		}), q(e, r), cr();
	}(Z(_, 2), {}), q(e, g), cr();
}
var io = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id"
]), ao = r("<span><!></span>");
function oo(e, t) {
	let n = mr();
	ta(t, !0);
	let r = di(t, "ref", 15, null), i = di(t, "id", 19, () => nt(n)), a = ri(t, io), o = _a.create({
		id: rn(() => i()),
		ref: rn(() => r(), (e) => r(e))
	}), s = B(() => re(a, o.props));
	var c = J(), l = Y(c), u = (e) => {
		var n = J(), r = Y(n);
		{
			let e = B(() => ({
				props: G(s),
				...o.snippetProps
			}));
			ar(r, () => t.child, () => G(e));
		}
		q(e, n);
	}, d = (e) => {
		var n = ao();
		_i(n, () => ({ ...G(s) }));
		var r = U(n);
		ar(r, () => t.children ?? ui, () => o.snippetProps), L(n), q(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), q(e, c), cr();
}
var nn = /^[0-9a-f]{64}$/i;
function co(e, t = {}) {
	let n = {
		authStateStore: t.authStateStore ?? cn,
		keyManager: t.keyManager ?? pr,
		canUseNosskey: t.canUseNosskey ?? ue,
		getNip07Signer: t.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
		getNip46Signer: t.getNip46Signer ?? ((e) => ie.getSignerForSession(e)),
		getParentClientSigner: t.getParentClientSigner ?? (() => gn.getSigner()),
		seckeySignerFn: t.seckeySignerFn ?? ee
	};
	if (!e.isAuthenticated || e.type === "none" || e.type === "npub" || !nn.test(e.pubkey) || e.type === "nosskey" && !n.canUseNosskey() || e.type === "nsec" && !E(n.keyManager, e.pubkey)) return;
	let r = e.pubkey, i = r.toLowerCase(), a = () => {
		let t = n.authStateStore.value;
		return st(t, e) && t.isAuthenticated && t.pubkey.toLowerCase() === i;
	}, o = () => {
		if (!a()) throw Error("Auth session changed while signing zap request");
	};
	return {
		pubkey: i,
		async signEvent(t) {
			if (t.kind !== 9734) throw Error("Only kind 9734 zap requests can be signed");
			o();
			let i = pt({
				auth: e,
				pubkey: r,
				isActive: a,
				getCurrentAuth: () => n.authStateStore.value,
				providers: {
					nip07: n.getNip07Signer,
					nip46: n.getNip46Signer,
					parentClient: n.getParentClientSigner,
					nosskey: (e, t) => on(n.authStateStore, e, t),
					getSecretKey: (e) => E(n.keyManager, e),
					createSecretKeySigner: n.seckeySignerFn
				}
			}), s = i instanceof Promise ? await i : i;
			if (o(), !s.ok) throw Error(`Signer unavailable: ${s.error}`);
			let c = at({
				kind: t.kind,
				created_at: t.created_at,
				tags: t.tags,
				content: t.content
			}), l = await s.signer.signEvent(c.signerTemplate);
			return o(), un(c.expectedTemplate, l, r);
		}
	};
}
function V(e, t = {}, ...n) {
	let r = document.createElement(e), { class: i, label: a, ...o } = t;
	return i && (r.className = i), a && r.setAttribute("aria-label", a), Object.assign(r, o), r.append(...n.filter((e) => e !== void 0)), r;
}
var lo = new Intl.NumberFormat(void 0, { numberingSystem: "latn" }), uo = lo.formatToParts(1e6).find(({ type: e }) => e === "group")?.value ?? ",", fo = (e) => lo.format(e), po = (e) => String(e) === "1" ? "sat" : "sats", mo = (e) => fo(Math.floor(e / 1e3)), ho = [
	["year", 31536e3],
	["month", 2592e3],
	["day", 86400],
	["hour", 3600],
	["minute", 60]
];
function go(e) {
	if (e) try {
		let t = new URL(e);
		return t.protocol === "https:" || t.protocol === "http:" ? t.href : void 0;
	} catch {}
}
function _o(e) {
	let [t = 0, n = 0, r = 0] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
	return .2126 * t + .7152 * n + .0722 * r;
}
var es = .179;
function ts(e, t) {
	let n = t?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
	if (!n) return;
	let r = n.length === 3 ? [...n].map((e) => e + e).join("") : n, i = _o([
		0,
		2,
		4
	].map((e) => parseInt(r.slice(e, e + 2), 16) / 255));
	e.style.setProperty("--button", `#${r}`), e.style.setProperty("--on-button", i > es ? "#000" : "#fff"), e.style.setProperty("--bolt", "currentColor");
}
var ns = "any-zap", rs = [
	"target",
	"to",
	"relays",
	"show",
	"view",
	"heading",
	"color",
	"theme",
	"amount-colors",
	"anonymous",
	"lang"
];
function is(e) {
	let t = e.localName === ns, n = (n) => os(e, t ? n : `data-anyzap-${n}`), r = n("target");
	if (!r) throw Error("The element names nothing to zap");
	let i = n("view"), a = n("theme"), o = e.getAttribute(t ? "anonymous" : "data-anyzap-anonymous");
	return {
		target: r === "page" ? [document.querySelector("link[rel=\"canonical\"][href]")?.href, document.querySelector("meta[property=\"og:url\"]")?.content].map(go).find((e) => e !== void 0) ?? document.location.href : r,
		to: n("to"),
		relays: n("relays")?.split(","),
		heading: n("heading"),
		view: ss(i) ? i : "send",
		amountColors: n("amount-colors") !== "false",
		anonymous: o !== null && o !== "false",
		lang: n("lang"),
		color: n("color"),
		theme: a === "light" || a === "dark" ? a : void 0,
		login: as(e)
	};
}
var as = (e) => os(e, e.localName === ns ? "login" : "data-anyzap-login") !== "false", os = (e, t) => e.getAttribute(t)?.trim() || void 0, ss = (e) => e === "list" || e === "send";
function cs(e, t = "") {
	if (!Number.isSafeInteger(e) || e < 0) {
		let n = t && `"${t}" `;
		throw Error(`${n}expected integer >= 0, got ${e}`);
	}
}
function ls(e, t, n = "") {
	let r = e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array", i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function us(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ds(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function fs(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ps(e, t) {
	return e << 32 - t | e >>> t;
}
var ms = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", hs = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function gs(e) {
	if (ls(e), ms) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += hs[e[n]];
	return t;
}
var _s = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function ec(e) {
	if (e >= _s._0 && e <= _s._9) return e - _s._0;
	if (e >= _s.A && e <= _s.F) return e - (_s.A - 10);
	if (e >= _s.a && e <= _s.f) return e - (_s.a - 10);
}
function tc(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (ms) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = ec(e.charCodeAt(i)), a = ec(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function nc(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		ls(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function rc(e = 32) {
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	return t.getRandomValues(new Uint8Array(e));
}
function ic(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function ac(e, t) {
	return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((e) => typeof e == "string") : t.every((e) => Number.isSafeInteger(e)) : !1;
}
function oc(e) {
	if (typeof e != "function") throw Error("function expected");
	return !0;
}
function sc(e, t) {
	if (typeof t != "string") throw Error(`${e}: string expected`);
	return !0;
}
function cc(e) {
	if (!Number.isSafeInteger(e)) throw Error(`invalid integer: ${e}`);
}
function lc(e) {
	if (!Array.isArray(e)) throw Error("array expected");
}
function uc(e, t) {
	if (!ac(!0, t)) throw Error(`${e}: array of strings expected`);
}
function dc(e, t) {
	if (!ac(!1, t)) throw Error(`${e}: array of numbers expected`);
}
function fc(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
function pc(e) {
	let t = typeof e == "string" ? e.split("") : e, n = t.length;
	uc("alphabet", t);
	let r = new Map(t.map((e, t) => [e, t]));
	return {
		encode: (r) => (lc(r), r.map((r) => {
			if (!Number.isSafeInteger(r) || r < 0 || r >= n) throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);
			return t[r];
		})),
		decode: (t) => (lc(t), t.map((t) => {
			sc("alphabet.decode", t);
			let n = r.get(t);
			if (n === void 0) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
			return n;
		}))
	};
}
function mc(e = "") {
	return sc("join", e), {
		encode: (t) => (uc("join.decode", t), t.join(e)),
		decode: (t) => (sc("join.decode", t), t.split(e))
	};
}
var hc = (e, t) => t === 0 ? e : hc(t, e % t), gc = (e, t) => e + (t - hc(e, t)), _c = (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function el(e, t, n, r) {
	if (lc(e), t <= 0 || t > 32) throw Error(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw Error(`convertRadix2: wrong to=${n}`);
	if (gc(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${gc(t, n)}`);
	let i = 0, a = 0, o = _c[t], s = _c[n] - 1, c = [];
	for (let r of e) {
		if (cc(r), r >= o) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) c.push((i >> a - n & s) >>> 0);
		let e = _c[a];
		if (e === void 0) throw Error("invalid carry");
		i &= e - 1;
	}
	if (i = i << n - a & s, !r && a >= t) throw Error("Excess padding");
	if (!r && i > 0) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && c.push(i >>> 0), c;
}
function an(e, t = !1) {
	if (cc(e), e <= 0 || e > 32) throw Error("radix2: bits should be in (0..32]");
	if (gc(8, e) > 32 || gc(e, 8) > 32) throw Error("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!ic(n)) throw Error("radix2.encode input should be Uint8Array");
			return el(Array.from(n), 8, e, !t);
		},
		decode: (n) => (dc("radix2.decode", n), Uint8Array.from(el(n, e, 8, t)))
	};
}
function nl(e) {
	return oc(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
var rl = fc(pc("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), mc("")), il = [
	996825010,
	642813549,
	513874426,
	0x3d4233dd,
	705979059
];
function al(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < il.length; e++) (t >> e & 1) == 1 && (n ^= il[e]);
	return n;
}
function ol(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = al(i) ^ n >> 5;
	}
	i = al(i);
	for (let t = 0; t < r; t++) i = al(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = al(i) ^ e;
	for (let e = 0; e < 6; e++) i = al(i);
	return i ^= n, rl.encode(el([i % _c[30]], 30, 5, !1));
}
var sl = function(e) {
	let t = an(5), n = t.decode, r = t.encode, i = nl(n);
	function a(e, t, n = 90) {
		sc("bech32.encode prefix", e), ic(t) && (t = Array.from(t)), dc("bech32.encode", t);
		let r = e.length;
		if (r === 0) throw TypeError(`Invalid prefix length ${r}`);
		let i = r + 7 + t.length;
		if (n !== !1 && i > n) throw TypeError(`Length ${i} exceeds limit ${n}`);
		let a = e.toLowerCase(), o = ol(a, t, 1);
		return `${a}1${rl.encode(t)}${o}`;
	}
	function o(e, t = 90) {
		sc("bech32.decode input", e);
		let n = e.length;
		if (n < 8 || t !== !1 && n > t) throw TypeError(`invalid string length: ${n} (${e}). Expected (8..${t})`);
		let r = e.toLowerCase();
		if (e !== r && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		let i = r.lastIndexOf("1");
		if (i === 0 || i === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let a = r.slice(0, i), o = r.slice(i + 1);
		if (o.length < 6) throw Error("Data must be at least 6 characters long");
		let s = rl.decode(o).slice(0, -6), c = ol(a, s, 1);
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
		decodeUnsafe: nl(o),
		fromWords: n,
		fromWordsUnsafe: i,
		toWords: r
	};
}("bech32"), cl = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function" ? {
	encode(e) {
		return function(e) {
			if (!ic(e)) throw Error("Uint8Array expected");
		}(e), e.toHex();
	},
	decode(e) {
		return sc("hex", e), Uint8Array.fromHex(e);
	}
} : fc(an(4), pc("0123456789abcdef"), mc(""), function(e) {
	return oc(e), {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}((e) => {
	if (typeof e != "string" || e.length % 2 != 0) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
	return e.toLowerCase();
})), ll = new TextDecoder("utf-8"), ul = new TextEncoder(), dl = 5e3;
function fl(e) {
	let { prefix: t, words: n } = sl.decode(e, dl), r = new Uint8Array(sl.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = pl(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: gs(e[0][0]),
					relays: e[1] ? e[1].map((e) => ll.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = pl(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: gs(e[0][0]),
					relays: e[1] ? e[1].map((e) => ll.decode(e)) : [],
					author: e[2]?.[0] ? gs(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(gs(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = pl(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: ll.decode(e[0][0]),
					pubkey: gs(e[2][0]),
					kind: parseInt(gs(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => ll.decode(e)) : []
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
			data: gs(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function pl(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function ml(e) {
	return function(e, t) {
		return hl(e, t);
	}("npub", tc(e));
}
function hl(e, t) {
	let n = sl.toWords(t);
	return sl.encode(e, n, dl);
}
function gl(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = t & 255, n)), hl("nevent", eu({
		0: [tc(e.id)],
		1: (e.relays || []).map((e) => ul.encode(e)),
		2: e.author ? [tc(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function _l(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), hl("naddr", eu({
		0: [ul.encode(e.identifier)],
		1: (e.relays || []).map((e) => ul.encode(e)),
		2: [tc(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function eu(e) {
	let t = [];
	return Object.entries(e).reverse().forEach(([e, n]) => {
		n.forEach((n) => {
			if (n.length > 255) throw Error(`TLV ${e} value is too long (${n.length} bytes, max 255)`);
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), nc(...t);
}
var tu, nu = /* @__PURE__ */ new Set(), ru = () => tu;
function iu(e) {
	let t = e?.pubkey === tu?.pubkey;
	if (tu = e, !t) for (let e of [...nu]) e();
}
var au = [
	"wss://relay.primal.net",
	"wss://relay.ditto.pub",
	"wss://nos.lol"
], ou = [
	"wss://directory.yabu.me",
	"wss://purplepag.es",
	"wss://indexer.coracle.social",
	"wss://user.kindpag.es",
	"wss://profiles.nostr1.com"
], su = [
	1,
	21,
	100,
	200,
	500,
	1e3,
	2e3,
	5e3,
	1e4
], cu = 100, lu = [
	[1e4, "zap-amount-10k"],
	[5e3, "zap-amount-5k"],
	[2e3, "zap-amount-2k"],
	[1e3, "zap-amount-1k"],
	[500, "zap-amount-500"],
	[200, "zap-amount-200"],
	[100, "zap-amount-100"]
], uu = 5e3;
function du(e, t) {
	let n = t ? lu.find(([t]) => e >= t)?.[1] : void 0;
	return [...n ? [n] : [], ...e >= uu ? ["big"] : []];
}
var fu = "lightning:", pu = [
	["Wallet of Satoshi", "walletofsatoshi:lightning:"],
	["Alby Go", "alby:lightning:"],
	["Blink", "blink:"],
	["Phoenix", "phoenix:lightning:"],
	["ZEUS", "zeusln:"],
	["Muun", "muun:"]
], mu = "https://lokuyow.github.io/anyzap/", hu = {
	profiles: "anyzap:v2:profiles",
	providers: "anyzap:v2:providers",
	feeds: "anyzap:v2:feeds",
	refs: "anyzap:v2:refs"
}, gu = {
	profiles: 200,
	providers: 50,
	feeds: 20,
	refs: 100
}, _u = /^[0-9a-f]{64}$/i;
function ed() {
	try {
		return typeof localStorage < "u" ? localStorage : void 0;
	} catch {}
}
var td = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e = ed()) {
		this.#e = e;
	}
	getProfile(e) {
		return this.#a().get(e);
	}
	setProfile(e, t) {
		this.setProfiles([[e, t]]);
	}
	setProfiles(e) {
		if (e.length === 0) return;
		let t = this.#a();
		for (let [n, r] of e) t.set(n, r);
		this.#u("profiles", t);
	}
	getProvider(e, t) {
		let n = this.#o(), r = n.get(e);
		if (r) {
			if (Date.now() - r.cachedAt >= t) {
				n.delete(e), this.#u("providers", n);
				return;
			}
			return r.provider;
		}
	}
	setProvider(e, t) {
		let n = this.#o();
		n.set(e, {
			provider: t,
			cachedAt: Date.now()
		}), this.#u("providers", n);
	}
	getFeed(e, t) {
		let n = this.#s(), r = n.get(e);
		if (!r) return;
		let i = Date.now() - r.cachedAt;
		if (i < t) return r;
		i >= 864e5 && (n.delete(e), this.#u("feeds", n));
	}
	setFeed(e, t, n = Date.now()) {
		let r = [...t.receipts].sort((e, t) => t.createdAt - e.createdAt), i = r.length > 20, a = i ? r.slice(0, 20) : r, o = !i && t.isDone, s = t.isDone ? -1 / 0 : t.until ?? 1 / 0, c = i ? Math.max(a[19].createdAt, s) : t.until, l = c === 1 / 0 ? void 0 : c, u = {
			receipts: a,
			isDone: o,
			...l === void 0 ? {} : { until: l },
			relays: [...new Set(t.relays)],
			...t.isPartial ? { isPartial: !0 } : {},
			...t.recipient === void 0 ? {} : { recipient: t.recipient },
			cachedAt: n
		}, d = this.#s(), f = t.payee ?? d.get(e)?.payee, p = (t.shown ?? d.get(e)?.shown ?? []).filter((e) => !a.some(({ id: t }) => t === e.id));
		f && (u.payee = f), p.length > 0 && (u.shown = p.slice(0, 10)), d.set(e, u), this.#u("feeds", d);
	}
	addReceipt(e, t) {
		let n = this.#s().get(e);
		if (!n) return;
		let r = `${t.signer} ${t.invoice}`;
		n.receipts.some((e) => e.id === t.id || `${e.signer} ${e.invoice}` === r) || rd(n, t) || this.setFeed(e, {
			receipts: [...n.receipts, t],
			isDone: n.isDone,
			until: n.until,
			relays: n.relays,
			isPartial: n.isPartial,
			recipient: n.recipient
		}, n.cachedAt);
	}
	getReference(e, t) {
		let n = this.#c(), r = n.get(e);
		if (r) {
			if (Date.now() - r.cachedAt >= t) {
				n.delete(e), this.#u("refs", n);
				return;
			}
			return r;
		}
	}
	setReference(e, t) {
		let n = this.#c();
		n.set(e, {
			...t,
			cachedAt: Date.now()
		}), this.#u("refs", n);
	}
	#a() {
		return this.#t ??= this.#l("profiles", cd);
	}
	#o() {
		return this.#n ??= this.#l("providers", ld);
	}
	#s() {
		return this.#r ??= this.#l("feeds", dd);
	}
	#c() {
		return this.#i ??= this.#l("refs", fd);
	}
	#l(e, t) {
		let n = /* @__PURE__ */ new Map();
		if (!this.#e) return n;
		try {
			let r = this.#e.getItem(hu[e]);
			if (!r) return n;
			let i = JSON.parse(r);
			if (!ad(i)) return n;
			for (let [e, r] of Object.entries(i)) {
				let i = t(r);
				i && n.set(e, i);
			}
		} catch {
			return /* @__PURE__ */ new Map();
		}
		return id(n, gu[e]), n;
	}
	#u(e, t) {
		if (id(t, gu[e]), !this.#e) return;
		let n = () => {
			let n = {};
			for (let [r, i] of t) if (e === "providers") {
				let e = i;
				n[r] = {
					...e,
					provider: {
						...e.provider,
						maxMsats: Number.isFinite(e.provider.maxMsats) ? e.provider.maxMsats : null
					}
				};
			} else n[r] = i;
			return JSON.stringify(n);
		};
		try {
			this.#e.setItem(hu[e], n());
		} catch {
			id(t, Math.floor(t.size / 2));
			try {
				this.#e.setItem(hu[e], n());
			} catch {}
		}
	}
};
function nd(e, t, n) {
	let r = {};
	for (let t of Object.keys(e).sort()) {
		let n = e[t];
		n !== void 0 && (r[t] = n);
	}
	let i = [...new Set(t)].sort().join(",");
	return `${JSON.stringify(r)}|${i}|${n ?? ""}`;
}
function rd({ receipts: e, isDone: t, until: n }, r) {
	if (t || e.length !== 20) return !1;
	let i = e[19].createdAt;
	return r.createdAt <= i && (n === void 0 || n >= i);
}
function id(e, t) {
	if (e.size <= t) return;
	let n = [...e.entries()].sort((e, t) => e[1].cachedAt - t[1].cachedAt), r = n.length - t;
	for (let t = 0; t < r; t++) e.delete(n[t][0]);
}
function ad(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function od(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function sd(e) {
	return typeof e == "string" ? e : void 0;
}
function cd(e) {
	if (!ad(e) || !od(e.cachedAt)) return;
	let t, n;
	if (ad(e.profile)) {
		let { id: n, createdAt: r, value: i } = e.profile;
		if (typeof n == "string" && od(r) && ad(i)) {
			let e = {};
			for (let t of [
				"name",
				"picture",
				"nip05",
				"lud16",
				"lud06"
			]) {
				let n = sd(i[t]);
				n !== void 0 && (e[t] = n);
			}
			t = {
				id: n,
				createdAt: r,
				value: e
			};
		}
	}
	if (ad(e.list)) {
		let { id: t, createdAt: r, tags: i } = e.list;
		typeof t == "string" && od(r) && Array.isArray(i) && (n = {
			id: t,
			createdAt: r,
			tags: i.filter((e) => Array.isArray(e) && e[0] === "r" && e.every((e) => typeof e == "string"))
		});
	}
	if (t || n) return {
		...t ? { profile: t } : {},
		...n ? { list: n } : {},
		...typeof e.thorough == "boolean" ? { thorough: e.thorough } : {},
		cachedAt: e.cachedAt
	};
}
function ld(e) {
	if (!ad(e) || !od(e.cachedAt) || !ad(e.provider)) return;
	let { label: t, lnurl: n, callback: r, nostrPubkey: i, minMsats: a, maxMsats: o, commentAllowed: s, metadataHash: c } = e.provider;
	if (typeof t != "string" || typeof n != "string" || !function(e) {
		if (typeof e != "string") return !1;
		try {
			return new URL(e).protocol === "https:";
		} catch {
			return !1;
		}
	}(r) || typeof i != "string" || !_u.test(i) || !od(a) || !od(s)) return;
	let l = o === null ? 1 / 0 : od(o) ? o : void 0;
	if (!(l === void 0 || l <= 0)) return {
		provider: {
			label: t,
			lnurl: n,
			callback: r,
			nostrPubkey: i.toLowerCase(),
			minMsats: a,
			maxMsats: l,
			commentAllowed: s,
			...typeof c == "string" ? { metadataHash: c } : {}
		},
		cachedAt: e.cachedAt
	};
}
function ud(e) {
	if (!ad(e)) return;
	let { id: t, createdAt: n, signer: r, recipient: i, sender: a, comment: o, msats: s, invoice: c, zappedEventId: l, zappedAddress: u } = e;
	if (!(typeof t != "string" || !od(n) || typeof r != "string" || typeof o != "string" || !od(s) || s <= 0 || typeof c != "string") && (i === void 0 || typeof i == "string") && (a === void 0 || typeof a == "string") && (l === void 0 || typeof l == "string") && (u === void 0 || typeof u == "string")) return {
		id: t,
		createdAt: n,
		signer: r,
		...i === void 0 ? {} : { recipient: i },
		...a === void 0 ? {} : { sender: a },
		comment: o,
		msats: s,
		invoice: c,
		...l === void 0 ? {} : { zappedEventId: l },
		...u === void 0 ? {} : { zappedAddress: u }
	};
}
function dd(e) {
	if (!ad(e) || !od(e.cachedAt) || typeof e.isDone != "boolean" || !Array.isArray(e.receipts) || !Array.isArray(e.relays)) return;
	let t = e.relays.filter((e) => typeof e == "string"), n = e.receipts.map(ud).filter((e) => e !== void 0);
	if (n.length !== e.receipts.length || e.until !== void 0 && !od(e.until) || e.recipient !== void 0 && typeof e.recipient != "string") return;
	let r = Array.isArray(e.shown) ? e.shown.map(ud).filter((e) => e !== void 0) : [], i = function(e) {
		if (!ad(e)) return;
		let { pubkey: t, signer: n } = e;
		if (typeof t == "string" && _u.test(t) && typeof n == "string" && _u.test(n)) return {
			pubkey: t,
			signer: n
		};
	}(e.payee);
	return {
		receipts: n,
		...i ? { payee: i } : {},
		...r.length > 0 ? { shown: r } : {},
		isDone: e.isDone,
		...e.until === void 0 ? {} : { until: e.until },
		relays: t,
		...e.isPartial === !0 ? { isPartial: !0 } : {},
		...e.recipient === void 0 ? {} : { recipient: e.recipient },
		cachedAt: e.cachedAt
	};
}
function fd(e) {
	if (!ad(e) || !od(e.cachedAt)) return;
	let { text: t, url: n, id: r, createdAt: i } = e;
	if (typeof t == "string" && typeof n == "string" && typeof r == "string" && od(i)) return {
		text: t,
		url: n,
		id: r,
		createdAt: i,
		cachedAt: e.cachedAt
	};
}
function pd(e, t, n) {
	return e & t ^ ~e & n;
}
function md(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var hd = class {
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
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = fs(this.buffer);
	}
	update(e) {
		us(this), ls(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = fs(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		us(this), function(e, t) {
			ls(e, void 0, "digestInto() output");
			let n = t.outputLen;
			if (e.length < n) throw Error("\"digestInto() output\" expected to be of length >=" + n);
		}(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, ds(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		n.setBigUint64(r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = fs(e), s = this.outputLen;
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
}, gd = Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), _d = Uint32Array.from([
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
]), ef = /* @__PURE__ */ new Uint32Array(64), tf = class extends hd {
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
		for (let n = 0; n < 16; n++, t += 4) ef[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = ef[e - 15], n = ef[e - 2], r = ps(t, 7) ^ ps(t, 18) ^ t >>> 3, i = ps(n, 17) ^ ps(n, 19) ^ n >>> 10;
			ef[e] = i + ef[e - 7] + r + ef[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = ps(o, 6) ^ ps(o, 11) ^ ps(o, 25), u = l + t + pd(o, s, c) + _d[e] + ef[e] | 0, d = (ps(n, 2) ^ ps(n, 13) ^ ps(n, 22)) + md(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		ds(ef);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), ds(this.buffer);
	}
}, nf = class extends tf {
	A = gd[0] | 0;
	B = gd[1] | 0;
	C = gd[2] | 0;
	D = gd[3] | 0;
	E = gd[4] | 0;
	F = gd[5] | 0;
	G = gd[6] | 0;
	H = gd[7] | 0;
	constructor() {
		super(32);
	}
}, rf = function(e, t = {}) {
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}(() => new nf(), { oid: Uint8Array.from([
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
]) }), af = BigInt(0), of = BigInt(1);
function sf(e, t = "") {
	if (typeof e != "boolean") {
		let n = t && `"${t}" `;
		throw Error(n + "expected boolean, got type=" + typeof e);
	}
	return e;
}
function cf(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? af : BigInt("0x" + e);
}
function lf(e) {
	return cf(gs(e));
}
function uf(e) {
	return cf(gs(function(e) {
		return Uint8Array.from(e);
	}(ls(e)).reverse()));
}
function df(e, t) {
	cs(t), e = function(e) {
		if (typeof e == "bigint") {
			if (!pf(e)) throw Error("positive bigint expected, got " + e);
		} else cs(e);
		return e;
	}(e);
	let n = tc(e.toString(16).padStart(t * 2, "0"));
	if (n.length !== t) throw Error("number too large");
	return n;
}
function ff(e, t) {
	return df(e, t).reverse();
}
var pf = (e) => typeof e == "bigint" && af <= e, mf = (e) => (of << BigInt(e)) - of;
function hf(e, t = {}, n = {}) {
	if (!e || typeof e != "object") throw Error("expected valid options object");
	let r = (t, n) => Object.entries(t).forEach(([t, r]) => function(t, n, r) {
		let i = e[t];
		if (r && i === void 0) return;
		let a = typeof i;
		if (a !== n || i === null) throw Error(`param "${t}" is invalid: expected ${n}, got ${a}`);
	}(t, r, n));
	r(t, !1), r(n, !0);
}
function gf(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
var _f = BigInt(0), ep = BigInt(1), tp = BigInt(2), np = BigInt(3), rp = BigInt(4), ip = BigInt(5), ap = BigInt(7), op = BigInt(8), sp = BigInt(9), cp = BigInt(16);
function lp(e, t) {
	let n = e % t;
	return n >= _f ? n : t + n;
}
function up(e, t, n) {
	let r = e;
	for (; t-- > _f;) r *= r, r %= n;
	return r;
}
function dp(e, t) {
	if (e === _f) throw Error("invert: expected non-zero number");
	if (t <= _f) throw Error("invert: expected positive modulus, got " + t);
	let n = lp(e, t), r = t, i = _f, a = ep, o = ep, s = _f;
	for (; n !== _f;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== ep) throw Error("invert: does not exist");
	return lp(i, t);
}
function fp(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function pp(e, t) {
	let n = (e.ORDER + ep) / rp, r = e.pow(t, n);
	return fp(e, r, t), r;
}
function mp(e, t) {
	let n = (e.ORDER - ip) / op, r = e.mul(t, tp), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, tp), i), s = e.mul(a, e.sub(o, e.ONE));
	return fp(e, s, t), s;
}
function hp(e) {
	if (e < np) throw Error("sqrt is not defined for small field");
	let t = e - ep, n = 0;
	for (; t % tp === _f;) t /= tp, n++;
	let r = tp, i = nm(e);
	for (; em(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return pp;
	let a = i.pow(r, t), o = (t + ep) / tp;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (em(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = ep << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
var gp = [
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
function _p(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function em(e, t) {
	let n = (e.ORDER - ep) / tp, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
var tm = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = _f;
	ONE = ep;
	_lengths;
	_sqrt;
	_mod;
	constructor(e, t = {}) {
		if (e <= _f) throw Error("invalid field: expected ORDER > 0, got " + e);
		let n;
		this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && (this.sqrt = t.sqrt), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = t.allowedLengths?.slice()), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
		let { nBitLength: r, nByteLength: i } = function(e, t) {
			t !== void 0 && cs(t);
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
		return lp(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw Error("invalid field element: expected bigint, got " + typeof e);
		return _f <= e && e < this.ORDER;
	}
	is0(e) {
		return e === _f;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & ep) === ep;
	}
	neg(e) {
		return lp(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return lp(e * e, this.ORDER);
	}
	add(e, t) {
		return lp(e + t, this.ORDER);
	}
	sub(e, t) {
		return lp(e - t, this.ORDER);
	}
	mul(e, t) {
		return lp(e * t, this.ORDER);
	}
	pow(e, t) {
		return function(e, t, n) {
			if (n < _f) throw Error("invalid exponent, negatives unsupported");
			if (n === _f) return e.ONE;
			if (n === ep) return t;
			let r = e.ONE, i = t;
			for (; n > _f;) n & ep && (r = e.mul(r, i)), i = e.sqr(i), n >>= ep;
			return r;
		}(this, e, t);
	}
	div(e, t) {
		return lp(e * dp(t, this.ORDER), this.ORDER);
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
		return dp(e, this.ORDER);
	}
	sqrt(e) {
		var t;
		return this._sqrt ||= (t = this.ORDER) % rp === np ? pp : t % op === ip ? mp : t % cp === sp ? function(e) {
			let t = nm(e), n = hp(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + ap) / cp;
			return (e, t) => {
				let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
				n = e.cmov(n, s, u), s = e.cmov(l, c, d);
				let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
				return fp(e, p, t), p;
			};
		}(t) : hp(t), this._sqrt(this, e);
	}
	toBytes(e) {
		return this.isLE ? ff(e, this.BYTES) : df(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		ls(e);
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (!n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? uf(e) : lf(e);
		if (o && (s = lp(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return _p(this, e);
	}
	cmov(e, t, n) {
		return n ? t : e;
	}
};
function nm(e, t = {}) {
	return new tm(e, t);
}
function rm(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function im(e, t, n = !1) {
	ls(e);
	let r = e.length, i = rm(t), a = function(e) {
		let t = rm(e);
		return t + Math.ceil(t / 2);
	}(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = lp(n ? uf(e) : lf(e), t - ep) + ep;
	return n ? ff(o, i) : df(o, i);
}
var am = BigInt(0), om = BigInt(1);
function sm(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function cm(e, t) {
	let n = _p(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function lm(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function um(e, t) {
	lm(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: mf(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function dm(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += om);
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
var fm = /* @__PURE__ */ new WeakMap(), pm = /* @__PURE__ */ new WeakMap();
function mm(e) {
	return pm.get(e) || 1;
}
function hm(e) {
	if (e !== am) throw Error("invalid wNAF");
}
var gm = class {
	BASE;
	ZERO;
	Fn;
	bits;
	constructor(e, t) {
		this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = t;
	}
	_unsafeLadder(e, t, n = this.ZERO) {
		let r = e;
		for (; t > am;) t & om && (n = n.add(r)), r = r.double(), t >>= om;
		return n;
	}
	precomputeWindow(e, t) {
		let { windows: n, windowSize: r } = um(t, this.bits), i = [], a = e, o = a;
		for (let e = 0; e < n; e++) {
			o = a, i.push(o);
			for (let e = 1; e < r; e++) o = o.add(a), i.push(o);
			a = o.double();
		}
		return i;
	}
	wNAF(e, t, n) {
		if (!this.Fn.isValid(n)) throw Error("invalid scalar");
		let r = this.ZERO, i = this.BASE, a = um(e, this.bits);
		for (let e = 0; e < a.windows; e++) {
			let { nextN: o, offset: s, isZero: c, isNeg: l, isNegF: u, offsetF: d } = dm(n, e, a);
			n = o, c ? i = i.add(sm(u, t[d])) : r = r.add(sm(l, t[s]));
		}
		return hm(n), {
			p: r,
			f: i
		};
	}
	wNAFUnsafe(e, t, n, r = this.ZERO) {
		let i = um(e, this.bits);
		for (let e = 0; e < i.windows && n !== am; e++) {
			let { nextN: a, offset: o, isZero: s, isNeg: c } = dm(n, e, i);
			if (n = a, !s) {
				let e = t[o];
				r = r.add(c ? e.negate() : e);
			}
		}
		return hm(n), r;
	}
	getPrecomputes(e, t, n) {
		let r = fm.get(t);
		return r || (r = this.precomputeWindow(t, e), e !== 1 && (typeof n == "function" && (r = n(r)), fm.set(t, r))), r;
	}
	cached(e, t, n) {
		let r = mm(e);
		return this.wNAF(r, this.getPrecomputes(r, e, n), t);
	}
	unsafe(e, t, n, r) {
		let i = mm(e);
		return i === 1 ? this._unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
	}
	createCache(e, t) {
		lm(t, this.bits), pm.set(e, t), fm.delete(e);
	}
	hasCache(e) {
		return mm(e) !== 1;
	}
};
function _m(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return function(e) {
			return hf(e, gp.reduce((e, t) => (e[t] = "function", e), {
				ORDER: "bigint",
				BYTES: "number",
				BITS: "number"
			})), e;
		}(t), t;
	}
	return nm(e, { isLE: n });
}
function eh(e, t, n = {}, r) {
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(typeof n == "bigint" && n > am)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = _m(t.p, n.Fp, r), a = _m(t.n, n.Fn, r), o = [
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
var th = (e, t) => (e + (e >= 0 ? t : -t) / ih) / t, nh = BigInt(0), rh = BigInt(1), ih = BigInt(2), ah = BigInt(3), oh = BigInt(4), sh = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, ch = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, lh = BigInt(0), uh = BigInt(2), dh = nm(sh.p, { sqrt: function(e) {
	let t = sh.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = up(up(up(u, n, t) * u % t, n, t) * u % t, uh, t) * l % t, f = up(d, i, t) * d % t, p = up(f, a, t) * f % t, m = up(p, s, t) * p % t, h = up(up(up(up(up(up(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, uh, t);
	if (!dh.eql(dh.sqr(h), e)) throw Error("Cannot find square root");
	return h;
} }), fh = function(e, t = {}) {
	let n = eh("weierstrass", e, t), { Fp: r, Fn: i } = n, a = n.CURVE, { h: o, n: s } = a;
	hf(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object"
	});
	let { endo: c } = t;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let l = function(e, t) {
		return {
			secretKey: t.BYTES,
			publicKey: 1 + e.BYTES,
			publicKeyUncompressed: 1 + 2 * e.BYTES,
			publicKeyHasPrefix: !0,
			signature: 2 * t.BYTES
		};
	}(r, i);
	function u() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	let d = t.toBytes || function(e, t, n) {
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return sf(n, "isCompressed"), n ? (u(), nc(function(e) {
			return Uint8Array.of(e ? 2 : 3);
		}(!r.isOdd(a)), o)) : nc(Uint8Array.of(4), o, r.toBytes(a));
	}, f = t.fromBytes || function(e) {
		ls(e, void 0, "Point");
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
	let h = r.mul(r.pow(a.a, ah), oh), g = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(h, g))) throw Error("bad curve params: a or b");
	function _(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return t;
	}
	function v(e) {
		if (!(e instanceof C)) throw Error("Weierstrass Point expected");
	}
	function y(e) {
		if (!c || !c.basises) throw Error("no endo");
		return function(e, t, n) {
			let [[r, i], [a, o]] = t, s = th(o * e, n), c = th(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < nh, f = u < nh;
			d && (l = -l), f && (u = -u);
			let p = mf(Math.ceil(function(e) {
				let t = 0;
				for (; e > af; e >>= of, t += 1);
				return t;
			}(n) / 2)) + rh;
			if (l < nh || l >= p || u < nh || u >= p) throw Error("splitScalar (endomorphism): failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}(e, c.basises, i.ORDER);
	}
	let b = gf((e, t) => {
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
	}), x = gf((e) => {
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
	function S(e, t, n, i, a) {
		return n = new C(r.mul(n.X, e), n.Y, n.Z), t = sm(i, t), n = sm(a, n), t.add(n);
	}
	class C {
		static BASE = new C(a.Gx, a.Gy, r.ONE);
		static ZERO = new C(r.ZERO, r.ONE, r.ZERO);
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
			if (e instanceof C) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? C.ZERO : new C(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = C.fromAffine(f(ls(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return C.fromBytes(tc(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return T.createCache(this, e), t || this.multiply(ah), this;
		}
		assertValidity() {
			x(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			v(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new C(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { a: e, b: t } = a, n = r.mul(t, ah), { X: i, Y: o, Z: s } = this, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(i, i), f = r.mul(o, o), p = r.mul(s, s), m = r.mul(i, o);
			return m = r.add(m, m), u = r.mul(i, s), u = r.add(u, u), c = r.mul(e, u), l = r.mul(n, p), l = r.add(c, l), c = r.sub(f, l), l = r.add(f, l), l = r.mul(c, l), c = r.mul(m, c), u = r.mul(n, u), p = r.mul(e, p), m = r.sub(d, p), m = r.mul(e, m), m = r.add(m, u), u = r.add(d, d), d = r.add(u, d), d = r.add(d, p), d = r.mul(d, m), l = r.add(l, d), p = r.mul(o, s), p = r.add(p, p), d = r.mul(p, m), c = r.sub(c, d), u = r.mul(p, f), u = r.add(u, u), u = r.add(u, u), new C(c, l, u);
		}
		add(e) {
			v(e);
			let { X: t, Y: n, Z: i } = this, { X: o, Y: s, Z: c } = e, l = r.ZERO, u = r.ZERO, d = r.ZERO, f = a.a, p = r.mul(a.b, ah), m = r.mul(t, o), h = r.mul(n, s), g = r.mul(i, c), _ = r.add(t, n), y = r.add(o, s);
			_ = r.mul(_, y), y = r.add(m, h), _ = r.sub(_, y), y = r.add(t, i);
			let b = r.add(o, c);
			return y = r.mul(y, b), b = r.add(m, g), y = r.sub(y, b), b = r.add(n, i), l = r.add(s, c), b = r.mul(b, l), l = r.add(h, g), b = r.sub(b, l), d = r.mul(f, y), l = r.mul(p, g), d = r.add(l, d), l = r.sub(h, d), d = r.add(h, d), u = r.mul(l, d), h = r.add(m, m), h = r.add(h, m), g = r.mul(f, g), y = r.mul(p, y), h = r.add(h, g), g = r.sub(m, g), g = r.mul(f, g), y = r.add(y, g), m = r.mul(h, y), u = r.add(u, m), m = r.mul(b, y), l = r.mul(_, l), l = r.sub(l, m), m = r.mul(_, h), d = r.mul(b, d), d = r.add(d, m), new C(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(C.ZERO);
		}
		multiply(e) {
			let { endo: n } = t;
			if (!i.isValidNot0(e)) throw Error("invalid scalar: out of range");
			let r, a, o = (e) => T.cached(this, e, (e) => cm(C, e));
			if (n) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = y(e), { p: l, f: u } = o(i), { p: d, f } = o(c);
				a = u.add(f), r = S(n.beta, l, d, t, s);
			} else {
				let { p: t, f: n } = o(e);
				r = t, a = n;
			}
			return cm(C, [r, a])[0];
		}
		multiplyUnsafe(e) {
			let { endo: n } = t, r = this;
			if (!i.isValid(e)) throw Error("invalid scalar: out of range");
			if (e === nh || r.is0()) return C.ZERO;
			if (e === rh) return r;
			if (T.hasCache(this)) return this.multiply(e);
			if (n) {
				let { k1neg: t, k1: i, k2neg: a, k2: o } = y(e), { p1: s, p2: c } = function(e, t, n, r) {
					let i = t, a = e.ZERO, o = e.ZERO;
					for (; n > am || r > am;) n & om && (a = a.add(i)), r & om && (o = o.add(i)), i = i.double(), n >>= om, r >>= om;
					return {
						p1: a,
						p2: o
					};
				}(C, r, i, o);
				return S(n.beta, s, c, t, a);
			}
			return T.unsafe(r, e);
		}
		toAffine(e) {
			return b(this, e);
		}
		isTorsionFree() {
			let { isTorsionFree: e } = t;
			return o === rh ? !0 : e ? e(C, this) : T.unsafe(this, s).is0();
		}
		clearCofactor() {
			let { clearCofactor: e } = t;
			return o === rh ? this : e ? e(C, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(o).is0();
		}
		toBytes(e = !0) {
			return sf(e, "isCompressed"), this.assertValidity(), d(C, this, e);
		}
		toHex(e = !0) {
			return gs(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let w = i.BITS, T = new gm(C, t.endo ? Math.ceil(w / 2) : w);
	return C.BASE.precompute(8), C;
}(sh, {
	Fp: dh,
	endo: ch
}), ph = {};
function mh(e, ...t) {
	let n = ph[e];
	if (n === void 0) {
		let t = rf(function(e) {
			return Uint8Array.from(e, (t, n) => {
				let r = t.charCodeAt(0);
				if (t.length !== 1 || r > 127) throw Error(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
				return r;
			});
		}(e));
		n = nc(t, t), ph[e] = n;
	}
	return rf(nc(n, ...t));
}
var hh = (e) => e.toBytes(!0).slice(1), gh = (e) => e % uh === lh;
function _h(e) {
	let { Fn: t, BASE: n } = fh, r = t.fromBytes(e), i = n.multiply(r);
	return {
		scalar: gh(i.y) ? r : t.neg(r),
		bytes: hh(i)
	};
}
function eg(e) {
	let t = dh;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.create(e * e), r = t.create(n * e + BigInt(7)), i = t.sqrt(r);
	gh(i) || (i = t.neg(i));
	let a = fh.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var tg = lf;
function ng(...e) {
	return fh.Fn.create(tg(mh("BIP0340/challenge", ...e)));
}
function rg(e) {
	return _h(e).bytes;
}
function ig(e, t, n = rc(32)) {
	let { Fn: r } = fh, i = ls(e, void 0, "message"), { bytes: a, scalar: o } = _h(t), s = ls(n, 32, "auxRand"), { bytes: c, scalar: l } = _h(mh("BIP0340/nonce", r.toBytes(o ^ tg(mh("BIP0340/aux", s))), a, i)), u = ng(c, a, i), d = /* @__PURE__ */ new Uint8Array(64);
	if (d.set(c, 0), d.set(r.toBytes(r.create(l + u * o)), 32), !ag(d, i, a)) throw Error("sign: Invalid signature produced");
	return d;
}
function ag(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = fh, o = ls(e, 64, "signature"), s = ls(t, void 0, "message"), c = ls(n, 32, "publicKey");
	try {
		let e = eg(tg(c)), t = tg(o.subarray(0, 32));
		if (!r.isValidNot0(t)) return !1;
		let n = tg(o.subarray(32, 64));
		if (!i.isValidNot0(n)) return !1;
		let l = ng(i.toBytes(t), hh(e), s), u = a.multiplyUnsafe(n).add(e.multiplyUnsafe(i.neg(l))), { x: d, y: f } = u.toAffine();
		return !(u.is0() || !gh(f) || d !== t);
	} catch {
		return !1;
	}
}
var og = (() => {
	let e = (e = rc(48)) => im(e, sh.n);
	return {
		keygen: function(e, t) {
			return function(n) {
				let r = e(n);
				return {
					secretKey: r,
					publicKey: t(r)
				};
			};
		}(e, rg),
		getPublicKey: rg,
		sign: ig,
		verify: ag,
		Point: fh,
		utils: {
			randomSecretKey: e,
			taggedHash: mh,
			lift_x: eg,
			pointToBytes: hh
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
new TextDecoder("utf-8");
var sg = new TextEncoder(), cg = Symbol("verified"), lg = (e) => e instanceof Object;
function ug(e) {
	return gs(rf(sg.encode(function(e) {
		if (!function(e) {
			if (!lg(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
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
var dg = new class {
	generateSecretKey() {
		return og.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return gs(og.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		return e.pubkey = gs(og.getPublicKey(t)), e.id = ug(e), e.sig = gs(og.sign(tc(ug(e)), t)), e[cg] = !0, e;
	}
	verifyEvent(e) {
		if (typeof e[cg] == "boolean") return e[cg];
		try {
			let t = ug(e);
			if (t !== e.id) return e[cg] = !1, !1;
			let n = og.verify(tc(e.sig), tc(t), tc(e.pubkey));
			return e[cg] = n, n;
		} catch {
			return e[cg] = !1, !1;
		}
	}
}(), fg = dg.generateSecretKey;
dg.getPublicKey;
var pg = dg.finalizeEvent, mg = dg.verifyEvent, hg = {
	en: {
		titleTo: (e) => `To ${e}`,
		close: "Close",
		back: "Back",
		zap: "Send a Zap",
		zapShort: "Zap",
		zapAmount: (e) => `Send ${e} ${po(e)}`,
		received: "Received Zaps",
		seeReceived: "See received Zaps",
		openList: "Open the list of Zaps",
		loading: "Loading...",
		empty: ["No Zaps yet!", "Send the first Zap!"],
		more: "Show more",
		showing: (e) => `Showing ${e} Zaps`,
		noneVerified: "No Zaps could be verified yet.",
		openUnverified: "See the unverified Zaps",
		unreachable: "Couldn't reach the relays.",
		retry: "Try again",
		anonymousSender: "anonymous",
		nameless: "nameless",
		unverified: "unverified",
		unverifiedHint: "This can't be shown to have reached the recipient. It may be for somebody else, from an unfamiliar wallet, or fake.",
		openPost: "Open the zapped post",
		sendTo: "To",
		you: "You",
		preview: "This is how it will look",
		extensionAccount: "Extension account",
		showName: "Show my name",
		logIn: "Log in to show my name",
		change: "Change",
		changeAccount: "Change the account",
		amount: "Amount in sats",
		pickAmount: "Pick an amount",
		comment: "Comment (optional)",
		anonymous: "Zap anonymously",
		publicNamed: "Anyone will be able to see your name, the amount and your comment.",
		publicAnonymous: "Your name won't be shown. Anyone will be able to see the amount and your comment.",
		approveInApp: "Approve it in your signer app",
		approveInNosskey: "Approve it in Nosskey",
		split: (e) => `This post asks to split Zaps between ${e} people. This Zap will go to the author alone.`,
		doubts: {
			contact: "The relay names this account as its contact. That may not be where its operator wants to receive money, so check who it is first.",
			otherAdmin: "This Zap goes to somebody other than the administrator that the relay names. Check who it is first.",
			unknownAdmin: "It couldn't be checked whether this account runs the relay. Check who it is first."
		},
		checkingRecipient: "Checking the recipient...",
		confirmContact: "Zap this account",
		gettingInvoice: "Getting an invoice...",
		wholeSats: "Enter a whole number of sats.",
		range: (e, t) => `The recipient's wallet accepts ${e} to ${t} sats.`,
		payment: "Payment",
		payTo: (e) => `to ${e}`,
		waiting: "Waiting for the payment... If you have paid already, you can close this. Don't pay again.",
		copy: "Copy invoice",
		copied: "Copied!",
		copyFailed: "Couldn't copy",
		browserWallet: "Pay with the browser wallet",
		browserWalletFailed: "The browser wallet didn't pay. You can pay with the QR code instead.",
		wallet: "Lightning wallet",
		defaultWallet: "Default wallet",
		otherWallet: "Another wallet",
		openWallet: "Open wallet",
		sent: "Payment sent. Waiting for the Zap to arrive...",
		arrived: "Your Zap has arrived",
		errors: {
			noPost: "Couldn't find the post to zap on the relays.",
			noRecipient: "This page doesn't say who receives its Zaps, so there is nobody to zap.",
			relayUnreachable: "Couldn't read the relay's information, so there is nobody to zap.",
			noRelayContact: "The relay doesn't say whose it is, so there is nobody to zap.",
			noProfile: "Couldn't find the recipient's profile on the relays.",
			noAddress: "The recipient has no Lightning address, so they can't receive Zaps.",
			walletUnreachable: "Couldn't reach the recipient's Lightning wallet.",
			zapsUnsupported: "The recipient's wallet doesn't support Zaps.",
			walletInvalid: "The recipient's wallet sent an invalid answer.",
			walletRefused: "The recipient's wallet refused the request.",
			wrongAmount: "The recipient's wallet sent an invoice for a different amount, so it isn't shown.",
			notAZap: "The recipient's wallet returned a plain payment invoice instead of a Zap, so it isn't shown.",
			notSigned: "The Zap wasn't signed. Try again, or send it anonymously.",
			badSignature: "The signature that came back is invalid."
		},
		unknownError: "Something went wrong. Please try again."
	},
	ja: {
		titleTo: (e) => `${e} へのZap`,
		close: "閉じる",
		back: "戻る",
		zap: "Zapを送る",
		zapShort: "Zap",
		zapAmount: (e) => `${e} ${po(e)}を送る`,
		received: "届いたZap",
		seeReceived: "届いたZapを見る",
		openList: "Zapの一覧を開く",
		loading: "読み込み中...",
		empty: ["まだZapがありません", "最初のZapを送ろう！"],
		more: "もっと見る",
		showing: (e) => `${e}件のZapを表示しています`,
		noneVerified: "確認できたZapはまだありません。",
		openUnverified: "未確認のZapを見る",
		unreachable: "リレーにつながりませんでした。",
		retry: "もう一度試す",
		anonymousSender: "匿名",
		nameless: "名前なし",
		unverified: "未確認",
		unverifiedHint: "受取人に届いたと確認できません。別の人に届いたものや、知らないウォレットのもの、偽のZapの可能性があります。",
		openPost: "Zapされた投稿を開く",
		sendTo: "送り先",
		you: "あなた",
		preview: "こう表示されます",
		extensionAccount: "拡張機能のアカウント",
		showName: "名前を表示",
		logIn: "ログインして名前を出す",
		change: "変更",
		changeAccount: "アカウントを変更",
		amount: "金額（sats）",
		pickAmount: "金額を選ぶ",
		comment: "コメント（任意）",
		anonymous: "匿名で送る",
		publicNamed: "あなたの名前、金額、コメントは誰でも見られます。",
		publicAnonymous: "名前は出ません。金額とコメントは誰でも見られます。",
		approveInApp: "署名アプリで許可してください",
		approveInNosskey: "Nosskeyで許可してください",
		split: (e) => `この投稿はZapを${e}人で分ける設定ですが、このZapは投稿者だけに届きます。`,
		doubts: {
			contact: "リレーが連絡先として公開しているアカウントです。運営者の受取口とは限らないので、先に誰のアカウントかを確かめてください。",
			otherAdmin: "このZapは、リレーが公開している管理者とは別の人に届きます。先に誰のアカウントかを確かめてください。",
			unknownAdmin: "このアカウントがリレーの管理者かどうかを確かめられませんでした。先に誰のアカウントかを確かめてください。"
		},
		checkingRecipient: "受取人を確認中...",
		confirmContact: "このアカウントに送る",
		gettingInvoice: "インボイスを取得中...",
		wholeSats: "satsを整数で入力してください。",
		range: (e, t) => `受取人のウォレットが受け取れるのは${e}〜${t} satsです。`,
		payment: "支払い",
		payTo: (e) => `宛先: ${e}`,
		waiting: "支払いを待っています... 支払い済みなら閉じてかまいません。もう一度払う必要はありません。",
		copy: "インボイスをコピー",
		copied: "コピーしました",
		copyFailed: "コピーできませんでした",
		browserWallet: "ブラウザのウォレットで払う",
		browserWalletFailed: "ブラウザのウォレットでは支払われませんでした。QRコードでも支払えます。",
		wallet: "ライトニングウォレット",
		defaultWallet: "標準のウォレット",
		otherWallet: "ほかのウォレットを選ぶ",
		openWallet: "ウォレットを開く",
		sent: "支払いました。Zapが届くのを待っています...",
		arrived: "Zapが届きました",
		errors: {
			noPost: "Zapする投稿がリレーに見つかりませんでした。",
			noRecipient: "このページにはZapの受取人が設定されていないため、送り先がありません。",
			relayUnreachable: "リレーの情報を読めないため、Zapの送り先が分かりません。",
			noRelayContact: "リレーが管理者のアカウントを公開していないため、Zapの送り先がありません。",
			noProfile: "受取人のプロフィールがリレーに見つかりませんでした。",
			noAddress: "受取人がライトニングアドレスを設定していないため、Zapを送れません。",
			walletUnreachable: "受取人のウォレットにつながりませんでした。",
			zapsUnsupported: "受取人のウォレットはZapに対応していません。",
			walletInvalid: "受取人のウォレットから正しい応答がありませんでした。",
			walletRefused: "受取人のウォレットに断られました。",
			wrongAmount: "受取人のウォレットから違う金額のインボイスが届いたため、表示しません。",
			notAZap: "受取人のウォレットがZapではない通常のインボイスを返したため、表示しません。",
			notSigned: "署名されませんでした。もう一度試すか、匿名で送ってください。",
			badSignature: "正しい署名が返りませんでした。"
		},
		unknownError: "うまくいきませんでした。もう一度試してください。"
	}
};
function gg(e) {
	let t = e ? [e] : navigator.languages;
	for (let e of t) {
		let t = e.toLowerCase().split("-")[0];
		if (t === "ja" || t === "en") return t;
	}
	return "en";
}
var _g = (e) => hg[e];
function e_(e, t) {
	if (e.length <= t) return e;
	let n = [...e];
	return n.length > t ? `${n.slice(0, t - 1).join("")}…` : e;
}
var t_ = (e, t, n) => e.length > t ? `${e.slice(0, t - n - 1)}…${e.slice(-n)}` : e;
function n_(e, t) {
	if (!(e instanceof $)) return t.unknownError;
	let n = t.errors[e.code];
	return e.detail ? `${n} (${e.detail})` : n;
}
var r_ = "be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479", i_ = /* @__PURE__ */ new Set([
	r_,
	"79f00d3f5a19ec806189fcab03c1be4ff81d18ee4f653c88fac41fe03570f432",
	"f81611363554b64306467234d7396ec88455707633f54738f6c4683535098cd3",
	"f819a63879ab06d51eafe069a0417f49ef58b374254011ad7b5cadc1159fa63d",
	"8fe53b37518e3dbe9bab26d912292001d8b882de9456b7b08b615f912dc8bf4a",
	"8b7cd4981e30ed2dd6b5ef1f816763453b282b3e44f41ef2a3da77ff5ef8d141",
	"abd32a8bc530142cc04a23f9c07239dbbc6664f4f7eeceb8092c0e3530f94e9d",
	"beeb48407a6f087ea8f76dc384a5d88c67ced9bd9fb0cdba90930210df3d92e7",
	"00e43ba66facdb5bd6abe821b049af419f7762090a6c575fa3ef3513da5850ee",
	"8576fd19bfe693cba6f0aee33b8427334306846ec61b65e2d617209e1c021046",
	"6538925ebfb661f418d8c7d074bee2e8afd778701dd89070c2da936d571e55c3"
]), $ = class extends Error {
	code;
	detail;
	constructor(e, t) {
		super(t ? `${e}: ${t}` : e), this.code = e, this.detail = t;
	}
}, a_ = /^[0-9a-f]{64}$/i, o_ = /^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i, s_ = /(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i, c_ = /* @__PURE__ */ new Set();
function l_(e) {
	if (c_.has(e.callback) || e.nostrPubkey.toLowerCase() === r_) return !0;
	try {
		return s_.test(new URL(e.callback).hostname);
	} catch {
		return !1;
	}
}
function u_(e) {
	c_.add(e.callback);
}
var d_ = 90, f_ = 50, p_ = (e) => t_(e, d_, f_);
function m_(e) {
	let t = e.lud16?.match(o_);
	if (t) {
		let [e, n, r] = t;
		return {
			url: `https://${r}/.well-known/lnurlp/${encodeURIComponent(n.toLowerCase())}`,
			label: p_(e)
		};
	}
	if (e.lud06) try {
		let { prefix: t, words: n } = sl.decode(e.lud06.toLowerCase(), 2e3), r = new URL(new TextDecoder().decode(sl.fromWords(n)));
		if (t === "lnurl" && r.protocol === "https:") return {
			url: r.href,
			label: p_(r.host)
		};
	} catch {}
}
var h_ = (e) => sl.encode("lnurl", sl.toWords(new TextEncoder().encode(e)), 2e3), g_ = 3e5, __ = /* @__PURE__ */ new Map(), e1 = /* @__PURE__ */ new Map();
function t1(e, t = {}) {
	let { force: n = !1, cache: r } = t;
	if (!n) {
		let t = __.get(e.url);
		if (t && t.expiresAt > Date.now()) return t.provider;
		let n = r?.getProvider(e.url, 216e5);
		if (n) {
			let t = Promise.resolve(n), r = Date.now() + g_;
			return __.set(e.url, {
				provider: t,
				expiresAt: r
			}), e1.set(e.url, {
				provider: n,
				expiresAt: r
			}), t;
		}
	}
	let i = n1(e), a = Date.now() + g_;
	return __.set(e.url, {
		provider: i,
		expiresAt: a
	}), i.then((t) => {
		e1.set(e.url, {
			provider: t,
			expiresAt: Date.now() + g_
		}), r?.setProvider(e.url, t);
	}, () => {
		__.get(e.url)?.provider === i && __.delete(e.url);
	}), i;
}
async function n1(e) {
	let { callback: t, allowsNostr: n, nostrPubkey: r, minSendable: i, maxSendable: a, commentAllowed: o, metadata: s } = await s1(e.url);
	if (n !== !0 || typeof r != "string" || !a_.test(r)) throw new $("zapsUnsupported");
	if (typeof t != "string" || !function(e) {
		try {
			return new URL(e).protocol === "https:";
		} catch {
			return !1;
		}
	}(t)) throw new $("walletInvalid");
	return {
		label: e.label,
		lnurl: h_(e.url),
		callback: t,
		nostrPubkey: r.toLowerCase(),
		minMsats: Number(i) || 1e3,
		maxMsats: Number(a) || 1 / 0,
		commentAllowed: Number(o) || 0,
		metadataHash: typeof s == "string" ? await o1(s) : void 0
	};
}
async function r1(e, t, n) {
	let r = new URL(e.callback);
	r.searchParams.set("amount", String(n)), r.searchParams.set("nostr", JSON.stringify(t)), r.searchParams.set("lnurl", e.lnurl);
	let i = t.content;
	i && i.length <= e.commentAllowed && r.searchParams.set("comment", i);
	let { pr: a } = await s1(r.href);
	if (typeof a != "string") throw new $("walletInvalid");
	if (a1(a) !== n) throw new $("wrongAmount");
	if (e.metadataHash && function(e) {
		let t = e.toLowerCase();
		if (!t.includes("1")) return;
		let n = sl.decodeUnsafe(t, !1);
		if (!n || !/^ln(?:bc|tb|bcrt)/.test(n.prefix)) return;
		let { words: r } = n, i = r.length - 104;
		for (let e = 7; e + 3 <= i;) {
			let t = r[e], n = r[e + 1] << 5 | r[e + 2], a = e + 3;
			if ((e = a + n) > i) return;
			if (t === 23 && n === 52) {
				let t = sl.fromWordsUnsafe(r.slice(a, e));
				return t?.length === 32 ? cl.encode(t) : void 0;
			}
		}
	}(a) === e.metadataHash) throw new $("notAZap");
	return a;
}
var i1 = 21e17;
function a1(e) {
	let t = function(e) {
		let t = e.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);
		if (!t) return;
		let n = BigInt(t[1]);
		switch (t[2].toLowerCase()) {
			case "m": return Number(n * 100000000n);
			case "u": return Number(n * 100000n);
			case "n": return Number(n * 100n);
			case "p": return n % 10n == 0n ? Number(n / 10n) : void 0;
			default: return Number(n * 100000000000n);
		}
	}(e);
	return t !== void 0 && t <= i1 ? t : void 0;
}
async function o1(e) {
	let t = globalThis.crypto?.subtle;
	if (t) try {
		let n = await t.digest("SHA-256", new TextEncoder().encode(e));
		return cl.encode(new Uint8Array(n));
	} catch {}
}
async function s1(e) {
	let t;
	try {
		t = await (await fetch(e, {
			signal: AbortSignal.timeout(15e3),
			credentials: "omit"
		})).json();
	} catch {
		throw new $("walletUnreachable");
	}
	if (!t || typeof t != "object") throw new $("walletInvalid");
	let n = t;
	if (n.status === "ERROR") throw new $("walletRefused", typeof n.reason == "string" ? n.reason.slice(0, 200) : void 0);
	return n;
}
var c1 = (e, t) => e.tags.find((e) => e[0] === t)?.[1], l1 = 86400, u1 = ({ signer: e, recipient: t }, n) => t === n.pubkey && (e === n.signer || i_.has(e));
function d1(e) {
	let { target: t, recipient: n, address: r = t.address, kind: i, msats: a, comment: o, relays: s, lnurl: c } = e, l = [
		["relays", ...s],
		["amount", String(a)],
		["lnurl", c],
		["p", n]
	];
	return t.eventId && l.push(["e", t.eventId]), r && l.push(["a", r]), i !== void 0 && l.push(["k", String(i)]), {
		kind: 9734,
		created_at: Math.floor(Date.now() / 1e3),
		content: o,
		tags: l
	};
}
function f1(e) {
	return pg({
		...e,
		tags: [...e.tags, ["anon"]]
	}, fg());
}
async function p1(e, t, n) {
	let r;
	try {
		r = await (t ? t.signEvent(e, n) : window.nostr?.signEvent(e));
	} catch {}
	if (!r || typeof r != "object") throw new $("notSigned");
	let { id: i, pubkey: a, created_at: o, kind: s, tags: c, content: l, sig: u } = r, d = {
		id: i,
		pubkey: a,
		created_at: o,
		kind: s,
		tags: c,
		content: l,
		sig: u
	}, f = !1;
	try {
		f = s === e.kind && l === e.content && JSON.stringify(c) === JSON.stringify(e.tags) && mg(d);
	} catch {}
	if (!f) throw new $("badSignature");
	if (t?.pubkey && a !== t.pubkey) throw new $("notSigned");
	return d;
}
var m1 = 600, h1 = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o = /* @__PURE__ */ new Set();
	#s = [];
	#c = new AbortController();
	#l = Math.floor(Date.now() / 1e3);
	#u = 1 / 0;
	#d = !1;
	#f;
	#p = !1;
	#m;
	constructor(e, t, n, r, i) {
		if (this.#e = e, this.#t = t.then((e) => this.#n = e), this.#t.catch(() => {}), this.#a = r, i) {
			let e = [...i.receipts].sort((e, t) => t.createdAt - e.createdAt);
			for (let t of e) {
				if (this.#o.has(t.id)) continue;
				let e = `${t.signer} ${t.invoice}`;
				this.#o.add(t.id), this.#o.add(e), this.#s.push(t);
			}
			let t = new Set(i.relays);
			this.#i = {
				relays: t,
				until: i.until,
				isDone: i.isDone,
				readAt: i.cachedAt
			};
			let r = n.filter((e) => t.has(e)), a = n.filter((e) => !t.has(e));
			this.#r = [], r.length > 0 && this.#r.push(this.#h(this.#i, r)), a.length > 0 || this.#r.length === 0 ? this.#r.push({
				relays: a.length > 0 ? a : n,
				hasAnswered: !1,
				isDone: !1
			}) : this.#u = i.isDone ? -1 / 0 : i.until ?? 1 / 0;
		} else this.#r = [{
			relays: n,
			hasAnswered: !1,
			isDone: !1
		}];
	}
	#h({ until: e, isDone: t, readAt: n }, r) {
		return {
			relays: r,
			until: e,
			isDone: t,
			readAt: n,
			complete: r,
			hasAnswered: !0
		};
	}
	get #g() {
		return this.#r.flatMap(({ relays: e }) => e);
	}
	addRelays(e) {
		let t = this.#g, n = e.filter((e) => !t.includes(e));
		if (n.length === 0 || this.#c.signal.aborted) return !1;
		let r = this.#i, i = r ? n.filter((e) => r.relays.has(e)) : [], a = r ? n.filter((e) => !r.relays.has(e)) : n;
		if (i.length > 0 && r && this.#r.push(this.#h(r, i)), a.length > 0) {
			let e = {
				relays: a,
				hasAnswered: !1,
				isDone: !1
			};
			this.#r.push(e), this.#d && this.#n && this.#_(e, this.#n);
		}
		return this.#f && this.listen(), a.length > 0 || i.length > 0 && !r.isDone;
	}
	snapshot() {
		let e = this.#r.filter(({ hasAnswered: e }) => e);
		if (e.length === 0) return;
		let t = [...this.#s].sort((e, t) => t.createdAt - e.createdAt), n = [...new Set(e.flatMap(({ complete: e = [] }) => e))], r = {
			relays: n,
			isPartial: this.#g.some((e) => !n.includes(e)),
			cachedAt: Math.min(...e.map(({ readAt: e = 0 }) => e))
		};
		if (t.length > 20) {
			let e = t.slice(0, 20), n = this.#r.filter(({ hasAnswered: e, isDone: t }) => e && !t), i = Math.max(e[19].createdAt, ...n.map(({ until: e = 1 / 0 }) => e));
			return {
				receipts: e,
				isDone: !1,
				...Number.isFinite(i) ? { until: i } : {},
				...r
			};
		}
		let i = this.#r.every((e) => e.isDone), a = i || !Number.isFinite(this.#u) ? void 0 : this.#u;
		return {
			receipts: t,
			isDone: i,
			...a === void 0 ? {} : { until: a },
			...r
		};
	}
	async loadMore() {
		this.#d = !0;
		let e = await this.#t, t = ({ until: e = 1 / 0 }) => e;
		for (;;) {
			let n = this.#r.filter(({ isDone: e }) => !e);
			if (n.length === 0) return "end";
			let r = Math.max(...n.map(t));
			if (r < this.#u) return this.#u = r, "more";
			let i = n.filter((e) => t(e) === r), a = (t) => Promise.all(t.map((t) => t.loading ?? this.#_(t, e))), o = await a(i);
			if (this.#c.signal.aborted) return "end";
			let s = i.filter((e, t) => !o[t]);
			if (s.length > 0 && s.length === i.length) {
				let e = await a(n.filter((e) => !i.includes(e))), t = s.some(({ hasAnswered: e }) => e), r = this.#r.some(({ hasAnswered: e }) => e);
				if (this.#c.signal.aborted) return "end";
				if (!e.some(Boolean) && (t || !r)) return "unreachable";
			}
			for (let e of s) e.isDone = !0, e.complete = [];
		}
	}
	#_(e, t) {
		return e.loading = this.#v(e, t).finally(() => e.loading = void 0), e.loading;
	}
	async #v(e, { receiptFilter: t }) {
		let { relays: n, until: r } = e, i = /* @__PURE__ */ new Map(), a = !1, o = Date.now(), s = [], c = !1, l, u = () => {}, d = new Promise((e) => u = () => e(!0)), f = () => {
			c && i.size >= 20 && u();
		}, p = this.#e.collect(n, {
			...t,
			limit: 20,
			until: r
		}, (e) => {
			i.set(e.id, e.created_at), a = this.#b(e) || a, f();
		}, {
			timeoutMs: 8e3,
			signal: this.#c.signal,
			onAnswer: (e) => {
				s.push(e), l ??= setTimeout(() => {
					c = !0, f();
				}, 2e3);
			}
		}), m = await Promise.race([p, d]);
		if (clearTimeout(l), !m) return !1;
		if (e.hasAnswered = !0, e.readAt ??= o, e.complete = e.complete?.filter((e) => s.includes(e)) ?? [...s], i.size < 20) return e.isDone = !0, !0;
		let h = [...i.values()].sort((e, t) => t - e)[19];
		return e.until = a || h !== r ? h : h - 1, !0;
	}
	#y(e) {
		return this.#m ? {
			kinds: [9735],
			"#p": [this.#m]
		} : e.receiptFilter;
	}
	get isListening() {
		return this.#p;
	}
	listen({ reconnect: e = !1, since: t } = {}) {
		if (this.#c.signal.aborted) return;
		if (this.#p = !0, !this.#n) {
			this.#t.then(() => {
				this.#p && this.listen({
					reconnect: e,
					since: t
				});
			}).catch(() => {});
			return;
		}
		this.#f?.(), e && !this.#r.some(({ loading: e }) => e) && this.#e.disconnect(this.#g);
		let n = this.#y(this.#n);
		this.#f = this.#e.subscribe(this.#g, {
			...n,
			since: t ?? this.#l - m1
		}, (e) => this.#b(e));
	}
	expectFrom(e) {
		if (e === this.#m) return;
		let t = this.#n, n = t && this.#y(t);
		this.#m = e, !(this.#f && function(e, t) {
			let n = (e) => JSON.stringify(Object.entries(e).sort().map(([e, t]) => [e, Array.isArray(t) ? [...t].sort() : t]));
			return n(e) === n(t);
		}(n, this.#y(t))) && this.listen();
	}
	stopListening() {
		this.#m = void 0, this.#p = !1, this.#f?.(), this.#f = void 0;
	}
	close() {
		this.#c.abort(), this.stopListening();
	}
	#b(e) {
		if (!this.#n || this.#c.signal.aborted || this.#o.has(e.id)) return !1;
		this.#o.add(e.id);
		let t = function(e, t) {
			if (e.kind !== 9735 || e.created_at > Date.now() / 1e3 + l1) return;
			let n = c1(e, "bolt11"), r = c1(e, "description");
			if (!n || !r) return;
			let i = function(e) {
				let t = e.replace(/[\u0000-\u001f]/g, (e) => `\\u${e.charCodeAt(0).toString(16).padStart(4, "0")}`);
				for (let n of /* @__PURE__ */ new Set([e, t])) try {
					let e = JSON.parse(n), t = typeof e == "string" ? JSON.parse(e) : e;
					if (t.kind === 9734 && mg(t)) return t;
				} catch {}
			}(r);
			if (!i) return;
			let a = a1(n), o = c1(i, "amount");
			if (!a || o !== void 0 && Number(o) !== a) return;
			let s = c1(i, "e"), c = c1(i, "a"), l = c !== void 0 && (c === t.address || c === t.strictAddress);
			if (t.type === "profile" && t.address === void 0 && c1(i, "p") === t.pubkey || t.type === "event" && s === t.eventId || l) return {
				id: e.id,
				createdAt: e.created_at,
				signer: e.pubkey,
				recipient: c1(i, "p"),
				sender: i.tags.some((e) => e[0] === "anon") ? void 0 : i.pubkey,
				comment: i.content.trim(),
				msats: a,
				invoice: n.toLowerCase(),
				zappedEventId: s,
				zappedAddress: c
			};
		}(e, this.#n);
		if (!t) return !0;
		let n = `${t.signer} ${t.invoice}`;
		return this.#o.has(n) || (this.#s.push(t), this.#a(t)), this.#o.add(n), !0;
	}
};
async function g1(e, t, n, r) {
	return n.length === 0 || !await function(e, t, n, r) {
		if (r.aborted) return Promise.resolve(!1);
		let i = {
			kinds: [9735],
			"#p": [t],
			limit: 1
		}, a = new AbortController(), o = () => a.abort();
		return r.addEventListener("abort", o), new Promise((t) => {
			let s = n.map(async (n) => {
				!await e.collect([n], i, () => {}, {
					timeoutMs: 3e3,
					signal: a.signal
				}) || a.signal.aborted || (t(!0), o());
			});
			Promise.all(s).then(() => {
				r.removeEventListener("abort", o), t(!1);
			});
		});
	}(e, t, n, r) ? au : [.../* @__PURE__ */ new Set([...n, ...au])];
}
var _1 = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a = !1;
	constructor(e, t, n) {
		this.#e = e, this.#t = n, this.#i = Promise.resolve(t), n.addEventListener("abort", () => this.#r?.abort.abort());
	}
	setInbox(e, t) {
		this.#n = {
			recipient: e,
			relays: t
		}, this.#o();
	}
	prepare() {
		this.#a = !0, this.#o();
	}
	reset() {
		this.#r?.abort.abort(), this.#r = void 0;
	}
	async relays() {
		let e, t;
		do
			e = this.#i, t = await e;
		while (e !== this.#i);
		return t;
	}
	#o() {
		if (!this.#a || !this.#n || this.#t.aborted) return;
		let { recipient: e, relays: t } = this.#n, n = [e, ...t].join(" ");
		if (this.#r?.key === n) return;
		this.#r?.abort.abort();
		let r = new AbortController();
		this.#r = {
			key: n,
			abort: r
		}, this.#i = g1(this.#e, e, t, r.signal);
	}
};
typeof document > "u" || document.currentScript?.src;
var e0 = 0;
async function t0() {
	try {
		return await import("./login-cb0uhQ3-.js");
	} catch (e) {
		throw e0++, e;
	}
}
new TextDecoder("utf-8");
var n0 = new TextEncoder();
function r0(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var i0 = Symbol("verified"), a0 = (e) => e instanceof Object;
function o0(e) {
	return gs(rf(n0.encode(function(e) {
		if (!function(e) {
			if (!a0(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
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
var s0 = new class {
	generateSecretKey() {
		return og.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return gs(og.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		return e.pubkey = gs(og.getPublicKey(t)), e.id = o0(e), e.sig = gs(og.sign(tc(o0(e)), t)), e[i0] = !0, e;
	}
	verifyEvent(e) {
		if (typeof e[i0] == "boolean") return e[i0];
		try {
			let t = o0(e);
			if (t !== e.id) return e[i0] = !1, !1;
			let n = og.verify(tc(e.sig), tc(t), tc(e.pubkey));
			return e[i0] = n, n;
		} catch {
			return e[i0] = !1, !1;
		}
	}
}();
s0.generateSecretKey, s0.getPublicKey, s0.finalizeEvent;
var c0 = s0.verifyEvent, l0 = 22242;
function u0(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function d0(e, t) {
	for (let n = 0; n < e.length; n++) if (u0(e[n], t)) return !0;
	return !1;
}
function f0(e, t) {
	return {
		kind: l0,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var p0 = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, m0 = class {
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
		this.url = r0(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
	}
	static async connect(e, t) {
		let n = new m0(e, t);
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
		if (!this.connectionPromise) throw new p0(e, this.url);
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
				let i = await e(f0(this.url, t)), a = setTimeout(() => {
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
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new h0(this, n, e, t);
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
					d0(t.filters, n) && this.verifyEvent(n, this.url) ? ((!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at), t.onevent(n)) : t.oninvalidevent?.(n);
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
						e instanceof p0 || console.warn("automatic auth failed:", e);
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
}, h0 = class {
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
			e instanceof p0 || console.warn("sending CLOSE failed:", e);
		}), this.closed = !0), this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, g0 = 256, _0 = g0 * 2;
new TextEncoder();
function ev(e) {
	if (e.length !== _0 || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(g0);
	for (let n = 0; n < g0; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function tv(e, t) {
	if (e.length === 0 && (e = new Uint8Array(g0)), e.length !== g0) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== g0) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < g0; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var nv = class {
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
		e = r0(e);
		let n = this.relays.get(e);
		if (n || (n = new m0(e, {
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
		e.map(r0).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = r0(e[n]);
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
			let n = r0(e[t]);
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
			let t = ev(e.hll);
			t && (c = tv(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: function(e) {
				if (e.length !== g0) throw Error(`invalid number of registers ${e.length}`);
				let t = "";
				for (let n = 0; n < g0; n++) t += e[n].toString(16).padStart(2, "0");
				return t;
			}(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(r0).map(async (e, r, i) => {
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
}, rv;
try {
	rv = WebSocket;
} catch {}
var iv = class extends nv {
	constructor(e) {
		super({
			verifyEvent: c0,
			websocketImplementation: rv,
			maxWaitForConnection: 3e3,
			...e
		});
	}
};
function av(e = {}) {
	let t = new iv(), n = e.idleDisconnectMs ?? 5e3, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (e) => {
		let t = i.get(e);
		t !== void 0 && (clearTimeout(t), i.delete(e));
	}, o = (e) => {
		for (let t of new Set(e)) a(t), r.set(t, (r.get(t) ?? 0) + 1);
	}, s = (e) => {
		let o = (r.get(e) ?? 0) - 1;
		o > 0 ? r.set(e, o) : (r.delete(e), a(e), n <= 0 ? t.close([e]) : i.set(e, setTimeout(() => {
			i.delete(e), (r.get(e) ?? 0) === 0 && t.close([e]);
		}, n)));
	}, c = (e) => {
		for (let t of new Set(e)) s(t);
	};
	return {
		collect(e, n, r, { timeoutMs: i, signal: a, onAnswer: c }) {
			if (e.length === 0 || a?.aborted) return Promise.resolve(!1);
			let l = [...new Set(e)];
			return o(l), new Promise((e) => {
				let o = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d = 0, f = !1, p = !1, m = (e) => {
					let t = u.get(e);
					t && (u.delete(e), t.close(), s(e));
				}, h = (t) => {
					if (!p) {
						p = !0, clearTimeout(_), a?.removeEventListener("abort", g);
						for (let e of [...u.keys()]) m(e);
						e(t);
					}
				}, g = () => h(f), _ = setTimeout(() => h(f), i);
				a?.addEventListener("abort", g);
				for (let e of l) {
					let a = !1;
					d++;
					let s = t.subscribe([e], n, {
						maxWait: i,
						alreadyHaveEvent: (e) => o.has(e),
						onevent: (e) => {
							p || (o.add(e.id), f = !0, r(e));
						},
						oneose: () => queueMicrotask(() => {
							if (!p) {
								let t = a;
								m(e), t || (f = !0, c?.(e));
							}
							--d === 0 && h(f);
						}),
						onclose: () => a = !0
					});
					u.set(e, s);
				}
			});
		},
		subscribe(e, n, r) {
			if (e.length === 0) return () => {};
			let i = [...new Set(e)], a = !1;
			o(i);
			let s = t.subscribe(i, n, { onevent: (e) => {
				a || r(e);
			} });
			return () => {
				a || (a = !0, s.close(), c(i));
			};
		},
		disconnect(e) {
			for (let t of e) a(t);
			t.close(e);
		}
	};
}
var ov = /^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;
function sv(e, { publicOnly: t = !1 } = {}) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e;
		try {
			e = new URL(r.trim());
		} catch {
			continue;
		}
		e.protocol !== "wss:" && (t || e.protocol !== "ws:") || t && ov.test(e.hostname) || (e.hash = "", n.add(e.pathname === "/" && !e.search ? e.origin : e.href));
	}
	return [...n];
}
var cv = 50, lv = 200, uv = 100, dv = 3e5, fv = 200, pv = 5, mv = 12, hv = 4;
function gv(e, t) {
	return t ? e.created_at === t.created_at ? e.id < t.id : e.created_at > t.created_at : !0;
}
var _v = (e) => ty(e, "read").slice(0, pv), ey = (e) => ty(e, "write").slice(0, hv), ty = (e, t) => sv(e.tags.filter(([e, n, r]) => e === "r" && n && r !== t).map(([, e]) => e), { publicOnly: !0 });
async function ny(e, t, n, r) {
	let i;
	return await e.collect(sv(n), {
		kinds: [10002],
		authors: [t]
	}, (e) => {
		gv(e, i) && (i = e);
	}, r), i;
}
var ry = class {
	#e = /* @__PURE__ */ new Map();
	add(e, t) {
		let n = this.#e.get(e) ?? /* @__PURE__ */ new Set();
		return this.#e.set(e, n.add(t)), () => {
			n.delete(t), n.size === 0 && this.#e.get(e) === n && this.#e.delete(e);
		};
	}
	call(e, t) {
		for (let n of [...this.#e.get(e) ?? []]) n(t);
	}
}, iy = class {
	#e;
	#t;
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new Set();
	#a = new ry();
	#o = new ry();
	#s = /* @__PURE__ */ new Map();
	#c = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new Map();
	#u = /* @__PURE__ */ new Map();
	#d = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.#e = e, this.#t = t;
	}
	get(e) {
		return this.#g(e), this.#n.get(e)?.profile;
	}
	watch(e, t) {
		let n = this.#a.add(e, t), r = this.get(e);
		return r && t(r), n;
	}
	watchRelayList(e, t) {
		let n = this.#o.add(e, t), r = this.relayList(e);
		return r && t(r), n;
	}
	relayList(e) {
		return this.#g(e), this.#r.get(e);
	}
	load(e, t = [], n = {}) {
		let { force: r = !1, fast: i = !1, preferRelays: a = !1 } = n;
		this.#g(e);
		let o = this.#s.get(e);
		if (o) {
			let n = this.#f(o, e, t, r, i);
			if (n) return n;
		} else if (!r) {
			let t = this.#p(e, i);
			if (t !== void 0) return Promise.resolve(t);
		}
		return this.#m(e, t, i, a);
	}
	#f({ promise: e, batch: t }, n, r, i, a) {
		if (!t.started) {
			a || t.thorough.add(n);
			for (let e of r) t.relays.add(e);
			return e;
		}
		let o = t.thorough.has(n);
		if (i || !a && !o) return;
		let s = t.preferRelays && !o ? [] : ou, c = new Set(sv([...s, ...t.relays]));
		return sv(r).every((e) => c.has(e)) ? e : void 0;
	}
	#p(e, t) {
		let n = this.#n.has(e) || this.#r.has(e), r = this.#t && n ? 216e5 : dv, i = t ? Math.max(this.#c.get(e) ?? -1 / 0, this.#l.get(e) ?? -1 / 0) : this.#l.get(e) ?? -1 / 0;
		if (Date.now() - i < r) return !0;
		let a = this.#u.get(e);
		if (a && (t || a.thorough) && Date.now() - a.at < dv) return !1;
	}
	#m(e, t, n, r) {
		let i = r && t.length > 0, a = i ? sv(t).sort().join(",") : "", o = this.#_(a, i);
		o.pubkeys.add(e), n || o.thorough.add(e);
		for (let e of t) o.relays.add(e);
		let s = o.settled.finally(() => {
			this.#s.get(e)?.batch === o && this.#s.delete(e);
		}).then((t) => {
			let n = o.thorough.has(e);
			if (!t.has(e)) return this.#h(e, n), !1;
			let r = Date.now();
			return this.#c.set(e, r), n && this.#l.set(e, r), !0;
		});
		return this.#s.set(e, {
			promise: s,
			batch: o
		}), s;
	}
	#h(e, t) {
		let n = Date.now(), r = this.#u.get(e);
		!t && r?.thorough && n - r.at < dv || this.#u.set(e, {
			at: n,
			thorough: t
		});
	}
	#g(e) {
		if (this.#i.has(e)) return;
		this.#i.add(e);
		let t = this.#t?.getProfile(e);
		if (!(!t || Date.now() - t.cachedAt >= 216e5)) {
			if (t.profile) {
				let n = {
					id: t.profile.id,
					pubkey: e,
					created_at: t.profile.createdAt,
					kind: 0,
					tags: [],
					content: "",
					sig: ""
				};
				gv(n, this.#n.get(e)?.event) && this.#n.set(e, {
					event: n,
					profile: t.profile.value
				});
			}
			if (t.list) {
				let n = {
					id: t.list.id,
					pubkey: e,
					created_at: t.list.createdAt,
					kind: 10002,
					tags: t.list.tags,
					content: "",
					sig: ""
				};
				gv(n, this.#r.get(e)) && this.#r.set(e, n);
			}
			this.#c.set(e, t.cachedAt), t.thorough && this.#l.set(e, t.cachedAt);
		}
	}
	#_(e, t) {
		let n = this.#d.get(e);
		if (n) return n;
		let r = {
			key: e,
			pubkeys: /* @__PURE__ */ new Set(),
			thorough: /* @__PURE__ */ new Set(),
			relays: /* @__PURE__ */ new Set(),
			preferRelays: t,
			started: !1,
			settled: Promise.resolve(/* @__PURE__ */ new Set())
		};
		return r.settled = new Promise((e) => setTimeout(e, cv)).then(() => (r.started = !0, this.#d.get(e) === r && this.#d.delete(e), this.#v([...r.pubkeys], new Set(r.thorough), [...r.relays], r.preferRelays))), this.#d.set(e, r), r;
	}
	async #v(e, t, n, r) {
		let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c, l = (e) => {
			e.kind === 0 && a.add(e.pubkey), e.kind === 10002 && o.add(e.pubkey), this.#x(e), a.has(e.pubkey) && (s.add(e.pubkey), c ??= setTimeout(() => {
				c = void 0, this.#b([...s], /* @__PURE__ */ new Set()), s.clear();
			}, uv));
		}, u = () => (clearTimeout(c), this.#b(e.filter((e) => a.has(e) || o.has(e) && !this.#n.has(e)), t), a), d = /* @__PURE__ */ new Set(), f = [], p = e, m = sv([...ou, ...n]);
		if (r && n.length > 0) {
			let r = sv(n), a = e.some((e) => t.has(e));
			await this.#y(r, e, !a, l);
			for (let t of r) for (let n of e) i.add(`${t} ${n}`);
			if ((p = e.filter((e) => !this.#n.has(e) || t.has(e))).length === 0) return u();
			m = sv(ou.filter((e) => !r.includes(e)));
		}
		let h = (e) => t.has(e) || !this.#n.has(e), g, _ = () => {
			g = void 0;
			let e = /* @__PURE__ */ new Map();
			for (let t of p) {
				if (!h(t)) continue;
				let n = this.#r.get(t);
				for (let r of n ? _v(n) : []) m.includes(r) || i.has(`${r} ${t}`) || e.set(r, [...e.get(r) ?? [], t]);
			}
			let t = [...e].sort((e, t) => t[1].length - e[1].length);
			for (let [e, n] of t) if (!(!d.has(e) && d.size >= mv)) {
				d.add(e);
				for (let t of n) i.add(`${e} ${t}`);
				f.push(this.#e.collect([e], {
					kinds: [0, 10002],
					authors: n
				}, l, { timeoutMs: 8e3 }));
			}
		}, v = () => g ??= setTimeout(_, lv);
		p.some((e) => this.#r.has(e) && h(e)) && v();
		let y = p.some((e) => t.has(e));
		return await this.#y(m, p, !y, (e) => {
			l(e), e.kind === 10002 && h(e.pubkey) && v();
		}), clearTimeout(g), _(), await Promise.all(f), u();
	}
	async #y(e, t, n, r) {
		if (e.length === 0 || t.length === 0) return;
		let i = n ? new AbortController() : void 0, a, o = () => {
			!i || a || !t.every((e) => this.#n.has(e)) || (a = setTimeout(() => i.abort(), 300));
		};
		try {
			await this.#e.collect(e, {
				kinds: [0, 10002],
				authors: t
			}, (e) => {
				r(e), o();
			}, {
				timeoutMs: 8e3,
				signal: i?.signal
			});
		} finally {
			clearTimeout(a);
		}
	}
	#b(e, t) {
		if (!this.#t) return;
		let n = Date.now(), r = [];
		for (let i of e) {
			let e = this.#n.get(i), a = this.#r.get(i);
			if (!e && !a) continue;
			let o = n - (this.#l.get(i) ?? -1 / 0) < 216e5;
			r.push([i, {
				...e ? { profile: {
					id: e.event.id,
					createdAt: e.event.created_at,
					value: e.profile
				} } : {},
				...a ? { list: {
					id: a.id,
					createdAt: a.created_at,
					tags: a.tags.filter((e) => e[0] === "r")
				} } : {},
				thorough: t.has(i) || o,
				cachedAt: n
			}]);
		}
		this.#t.setProfiles(r);
	}
	idOf(e) {
		return this.#g(e), this.#n.get(e)?.event.id;
	}
	offer(e) {
		if (!e || typeof e != "object" || e.kind !== 0 && e.kind !== 10002) return !1;
		let { id: t, pubkey: n, created_at: r, kind: i, tags: a, content: o, sig: s } = e, c = {
			id: t,
			pubkey: n,
			created_at: r,
			kind: i,
			tags: a,
			content: o,
			sig: s
		};
		try {
			if (!mg(c)) return !1;
		} catch {
			return !1;
		}
		return this.#x(c), !0;
	}
	#x(e) {
		if (e.kind === 10002) {
			if (!gv(e, this.#r.get(e.pubkey))) return;
			this.#r.set(e.pubkey, e), this.#o.call(e.pubkey, e);
			return;
		}
		if (e.kind !== 0 || !gv(e, this.#n.get(e.pubkey)?.event)) return;
		let t = function(e) {
			let t = {};
			try {
				let n = JSON.parse(e.content);
				n && typeof n == "object" && (t = n);
			} catch {}
			let n = (e) => {
				let n = t[e];
				return typeof n == "string" && n.trim() ? n.trim() : void 0;
			}, r = n("display_name") ?? n("name");
			return {
				name: r && e_(r.replace(/\s+/g, " "), fv),
				picture: n("picture"),
				nip05: n("nip05"),
				lud16: n("lud16"),
				lud06: n("lud06")
			};
		}(e);
		this.#n.set(e.pubkey, {
			event: e,
			profile: t
		}), this.#a.call(e.pubkey, t);
	}
}, ay;
function oy() {
	if (!ay) {
		let e = new td(), t = av();
		ay = {
			client: t,
			profiles: new iy(t, e),
			cache: e
		};
	}
	return ay;
}
var sy = "anyzap-login", cy = [
	"nip07",
	"nosskey",
	"nip46"
], ly = class {
	look = {
		language: "en",
		theme: "light"
	};
	#e;
	#t;
	#n = () => {};
	constructor() {
		let e = function() {
			try {
				let { pubkey: e, method: t } = JSON.parse(sessionStorage.getItem(sy) ?? localStorage.getItem(sy) ?? "{}");
				return /^[0-9a-f]{64}$/.test(e) && dy(t) ? {
					pubkey: e,
					method: t
				} : void 0;
			} catch {}
		}();
		e && iu(this.#a(e.pubkey, e.method));
	}
	async open(e) {
		let t = ru() !== void 0, n = await this.#r();
		if (e?.aborted || !t && ru()) return;
		let r = () => n.close();
		e?.addEventListener("abort", r), await n.openAccount(), e?.removeEventListener("abort", r);
	}
	#r() {
		let { language: e, theme: t } = this.look;
		if (this.#e && this.#t?.language === e && this.#t.theme === t) return this.#e;
		let n = this.#i({
			language: e,
			theme: t
		}, this.#e);
		return this.#t = {
			language: e,
			theme: t
		}, this.#e = n, n.catch(() => {
			this.#e === n && (this.#e = void 0);
		}), n;
	}
	async #i({ language: e, theme: t }, n) {
		let { createKeytten: r } = await t0(), i = await n?.catch(() => {});
		this.#n(), i?.destroy();
		let a = r({
			appName: "anyzap",
			methods: cy,
			permissions: ["sign_event:9734"],
			storagePrefix: "anyzap:",
			locale: e,
			theme: t,
			colors: {
				background: "#fff",
				accent: "#0f0f0f",
				dark: {
					background: "#1a1b1e",
					accent: "#f1f1f2"
				}
			},
			getProfile: async (e) => {
				let { profiles: t } = oy();
				await t.load(e, [], { fast: !0 });
				let { name: n, picture: r } = t.get(e) ?? {};
				return {
					name: n,
					picture: go(r)
				};
			}
		}), { status: o } = await a.restore(), s = o === "failed";
		return this.#n = a.session.subscribe(({ isAuthenticated: e, method: t, pubkey: n }) => {
			let r = ru() !== void 0, i = e && dy(t) ? {
				pubkey: n,
				method: t
			} : void 0;
			iu(i && this.#a(i.pubkey, i.method)), (i || r) && !s && function(e) {
				let t = JSON.stringify(e ?? {});
				try {
					sessionStorage.setItem(sy, t), e ? localStorage.setItem(sy, t) : localStorage.removeItem(sy);
				} catch {}
			}(i), s = !1;
		}), a;
	}
	#a(e, t) {
		return {
			pubkey: e,
			waiting: () => {
				let { approveInApp: e, approveInNosskey: n } = _g(this.look.language);
				return t === "nip46" ? e : t === "nosskey" ? n : void 0;
			},
			signEvent: async (t, n) => {
				let r = await this.#r();
				if (r.session.value.pubkey !== e) throw Error("no longer logged in");
				return (await r.core.createAuthService(n).getEventSigner()).signEvent(t);
			}
		};
	}
}, uy, dy = (e) => cy.includes(e), fy = 39735;
function py(e, t) {
	let n = e.trim().replace(/^nostr:/i, "");
	if (/^https?:/i.test(n)) {
		if (!t) throw new $("noRecipient");
		return hy("page", function(e) {
			let t = new URL(e);
			if (t.protocol !== "https:" && t.protocol !== "http:") throw Error("Not a web page");
			if (/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(t.hostname)) {
				let [, e, n] = t.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/) ?? [];
				if (e) return `https://x.com/${e.toLowerCase()}/status/${n}`;
			}
			let n = o2(t);
			if (n && /^[\w-]{11}$/.test(n)) return `https://www.youtube.com/watch?v=${n}`;
			let r = t.hostname.replace(/^(?:(?:m|mobile)\.)+/, "") + (t.port && `:${t.port}`), i = t.pathname.replace(/\/+/g, "/").replace(/\/$/, ""), a = new URLSearchParams(t.search);
			for (let e of [...a.keys()]) /^(utm_.*|fbclid|gclid|mc_cid)$/i.test(e) && a.delete(e);
			a.sort();
			let o = a.toString();
			return `https://${r}${i}${o && `?${o}`}`;
		}(n), t);
	}
	if (/^wss?:/i.test(n)) {
		if (!t) throw Error("The recipient of a relay has to be looked up first");
		return hy("relay", a2(n), t);
	}
	let r = fl(n), i = {
		label: s2(n),
		link: `https://njump.me/${n}`
	}, a = [9735];
	switch (r.type) {
		case "npub":
		case "nprofile": {
			let e = r.type === "npub" ? r.data : r.data.pubkey, n = r.type === "npub" ? [] : r.data.relays ?? [], o = {
				...i,
				type: "profile",
				pubkey: e,
				relayHints: n
			};
			if (!t || t === e) return {
				...o,
				receiptFilter: {
					kinds: a,
					"#p": [e]
				}
			};
			let s = `0:${e}:`, c = `${fy}:${t}:${ml(e)}`;
			return {
				...o,
				address: s,
				strictAddress: c,
				receiptFilter: {
					kinds: a,
					"#a": [s, c]
				}
			};
		}
		case "note": return {
			...i,
			type: "event",
			eventId: r.data,
			relayHints: [],
			receiptFilter: {
				kinds: a,
				"#e": [r.data]
			}
		};
		case "nevent": {
			let { id: e, author: t, kind: n, relays: o = [] } = r.data;
			return {
				...i,
				type: "event",
				eventId: e,
				pubkey: t,
				kind: n,
				relayHints: o,
				receiptFilter: {
					kinds: a,
					"#e": [e]
				}
			};
		}
		case "naddr": {
			let { kind: e, pubkey: t, identifier: n, relays: o = [] } = r.data, s = `${e}:${t}:${n}`;
			return {
				...i,
				type: "address",
				pubkey: t,
				address: s,
				kind: e,
				relayHints: o,
				receiptFilter: {
					kinds: a,
					"#a": [s]
				}
			};
		}
		default: throw Error(`Unsupported identifier: ${r.type}`);
	}
}
var my = (e) => e.replace(/^(https|wss):\/\//, "$1//").replaceAll(":", "%3A");
function hy(e, t, n) {
	let r = `${fy}:${n}:${t}`, i = `${fy}:${n}:${my(t)}`;
	return {
		...e2(t),
		type: e,
		pubkey: n,
		address: r,
		strictAddress: i,
		url: t,
		relayHints: [],
		receiptFilter: {
			kinds: [9735],
			"#a": [r, i]
		}
	};
}
var gy = 36, _y = 24, e2 = (e) => {
	let t = e.replace(/^\w+:\/\//, ""), [n] = t.split(/[/?#]/, 1);
	return {
		label: t_(n, gy, _y) + function(e) {
			try {
				let t = decodeURI(e);
				return /[\p{C}\p{Z}]/u.test(t) ? e : t;
			} catch {
				return e;
			}
		}(t.slice(n.length)),
		link: `https://${t}`
	};
};
function t2(e) {
	return /^wss?:/i.test(e.trim()) ? {
		type: "relay",
		...e2(a2(e.trim()))
	} : py(e, "0".repeat(64));
}
async function n2(e, t) {
	return t || !/^wss?:/i.test(e.trim()) ? py(e, t) : {
		...py(e, await r2(a2(e.trim()))),
		isContact: !0
	};
}
async function r2(e, t = 15e3) {
	let n;
	try {
		n = await (await fetch(e.replace(/^wss:/, "https:"), {
			headers: { accept: "application/nostr+json" },
			signal: AbortSignal.timeout(t),
			credentials: "omit"
		})).json();
	} catch {
		throw new $("relayUnreachable");
	}
	let r = n?.pubkey;
	if (typeof r != "string" || !/^[0-9a-f]{64}$/i.test(r)) throw new $("noRelayContact");
	return r.toLowerCase();
}
function i2(e) {
	let t = py(e);
	if (t.type !== "profile" || !t.pubkey) throw Error("Not an npub");
	return t.pubkey;
}
function a2(e) {
	let t = new URL(e);
	if (t.protocol !== "wss:" && t.protocol !== "ws:") throw Error("Not a relay");
	return `wss://${t.host}${t.pathname.replace(/\/+/g, "/").replace(/\/$/, "")}`;
}
function o2({ hostname: e, pathname: t, searchParams: n }) {
	if (e === "youtu.be") return t.split("/")[1];
	if (/^((www|m)\.)?youtube\.com$/.test(e)) return t === "/watch" ? n.get("v") : t.startsWith("/shorts/") ? t.split("/")[2] : void 0;
}
var s2 = (e) => e.length > 20 ? `${e.slice(0, 12)}...${e.slice(-4)}` : e, c2 = class {
	target;
	event;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u = !1;
	constructor(e) {
		this.#e = e, this.#t = e.client, this.#n = e.listener, this.#r = e.signal, this.#r.addEventListener("abort", () => this.#i?.()), this.#l = this.#d(e.force);
	}
	async settled() {
		let e = await this.#l;
		if (!this.#c) throw new $(this.#s ? "walletUnreachable" : "noAddress");
		return {
			target: this.target,
			pubkey: e,
			provider: await this.#c
		};
	}
	retry() {
		return this.#u ? (this.#l = this.#d(!0), !0) : !this.#o || !this.#s || this.#c ? !1 : (this.#m(this.#o, this.#a), !0);
	}
	#d(e) {
		this.#u = !1;
		let t = this.#f(e);
		return t.catch((e) => {
			this.#u = !0, this.#_(e);
		}), t;
	}
	async #f(e) {
		let { profiles: t, pubkey: n, relays: r } = this.#e, i = this.target = await this.#e.target, a = sv(i.relayHints, { publicOnly: !0 }).slice(0, 3), o = sv([...r, ...a]), s = r.length > 0 ? o : sv([...au, ...a]);
		i.isContact && !this.#r.aborted && this.#n.onDoubt?.("contact");
		let c = function(e, t) {
			if (!e || typeof e != "object") return;
			let { id: n, pubkey: r, created_at: i, kind: a, tags: o, content: s, sig: c } = e, l = {
				id: n,
				pubkey: r,
				created_at: i,
				kind: a,
				tags: o,
				content: s,
				sig: c
			};
			try {
				if (!mg(l)) return;
			} catch {
				return;
			}
			if (t.type === "event") return l.id === t.eventId ? l : void 0;
			if (t.type === "address") {
				let e = t.address.split(":").slice(2).join(":");
				return l.kind === t.kind && l.pubkey === t.pubkey && (c1(l, "d") ?? "") === e ? l : void 0;
			}
		}(this.#e.event, i);
		c && (this.event = c);
		let l = c ? Promise.resolve(c) : this.#h(i, s, o);
		n && i.type === "relay" && this.#n.onDoubt && this.#p(i.url, n);
		let u = n;
		if (!u) {
			let e = await l, t = e ? function(e) {
				let t = e.tags.filter((e) => e[0] === "zap" && /^[0-9a-f]{64}$/.test(e[1] ?? "")), n = t.some((e) => e[3]);
				return t.filter((e) => !n || Number(e[3]) > 0).map((e) => ({
					pubkey: e[1],
					relay: e[2] || void 0
				}));
			}(e) : [], [n] = t;
			n && t.length === 1 ? (u = n.pubkey, n.relay && (o = [...o, ...sv([n.relay], { publicOnly: !0 })])) : (u = e?.pubkey ?? (i.type === "event" ? void 0 : i.pubkey), t.length > 1 && !this.#r.aborted && this.#n.onSplit?.(t.length));
		}
		if (!u) throw new $("noPost");
		if (this.#r.aborted) return u;
		this.#n.onPubkey?.(u), this.#i?.();
		let d = [t.watch(u, (e) => {
			this.#a = u, this.#o = e, this.#n.onProfile?.(e, u), this.#m(e, u);
		}), t.watchRelayList(u, (e) => this.#n.onRelayList?.(e, u))];
		this.#i = () => d.forEach((e) => e());
		let [, f] = await Promise.all([l, t.load(u, o, {
			force: e,
			fast: this.#e.fast,
			preferRelays: this.#e.preferRelays
		})]), p = this.#e.profileId !== void 0 && t.idOf(u) === this.#e.profileId;
		if (e && !f && !p) throw this.#s = void 0, this.#c = void 0, new $("noProfile");
		if (!this.#o) throw new $("noProfile");
		if (!m_(this.#o)) throw new $("noAddress");
		return u;
	}
	async #p(e, t) {
		let n = await r2(e, 5e3).catch(() => {});
		this.#r.aborted || this.#n.onDoubt?.(n === t ? void 0 : n ? "otherAdmin" : "unknownAdmin");
	}
	#m(e, t) {
		let n = m_(e);
		if (n && n.url === this.#s && this.#c || (this.#s = n?.url, this.#c = void 0, this.#n.onProvider(void 0, t), !n)) return;
		let r = t1(n, {
			force: this.#e.force,
			cache: this.#e.cache
		});
		this.#c = r, r.then((e) => {
			this.#c === r && !this.#r.aborted && this.#n.onProvider(e, t);
		}, (e) => {
			this.#c === r && (this.#c = void 0, this.#_(e));
		});
	}
	async #h(e, t, n) {
		let { type: r, eventId: i, address: a, kind: o, pubkey: s } = e;
		if (r !== "event" && r !== "address") return;
		let c = i ? { ids: [i] } : {
			kinds: [o],
			authors: [s],
			"#d": [a.split(":").slice(2).join(":")]
		};
		if (await this.#g(t, c), this.event || !s || this.#e.pubkey || this.#r.aborted) return this.event;
		let l = new Set(t), u = async (e) => {
			let t = _v(e).filter((e) => !l.has(e));
			for (let e of t) l.add(e);
			await this.#g(t, c);
		}, d = i ? this.#e.profiles.relayList(s) : void 0;
		if (d && await u(d), this.event || this.#r.aborted) return this.event;
		let f = await ny(this.#t, s, [...ou, ...n], {
			timeoutMs: 3e3,
			signal: this.#r
		});
		return f && (this.#e.profiles.offer(f), await u(f)), this.event;
	}
	async #g(e, t) {
		if (this.#r.aborted) return;
		let n = new AbortController(), r = () => n.abort();
		this.#r.addEventListener("abort", r), await this.#t.collect(e, t, (e) => {
			gv(e, this.event) && (this.event = e), t.ids && r();
		}, {
			timeoutMs: t.ids ? 8e3 : 3e3,
			signal: n.signal
		}), this.#r.removeEventListener("abort", r);
	}
	#_(e) {
		this.#r.aborted || this.#n.onError?.(e);
	}
}, l2 = 100, u2 = 300, d2 = class {
	#e;
	#t;
	#n;
	#r;
	#i = /* @__PURE__ */ new Map();
	#a = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Map();
	#s = /* @__PURE__ */ new Set();
	#c = /* @__PURE__ */ new Map();
	#l;
	constructor(e, t, n, r) {
		this.#e = e, this.#t = r, this.#n = t, this.#r = n, n.addEventListener("abort", () => {
			clearTimeout(this.#l);
			for (let e of this.#c.keys()) e.abort();
		}, { once: !0 });
	}
	watch(e, t) {
		let n = function(e) {
			let t = e.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];
			if (t) try {
				return e2(new URL(t).href.replace(/\/$/, ""));
			} catch {
				return;
			}
			let n = e.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);
			if (n) {
				let [, e, t] = n, r = t.replace(/^\[([0-9a-f.]|%3A)+\]/i, (e) => e.replace(/%3A/gi, ":")).replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i, "$1:$2");
				try {
					let t = new URL(`${e}://${r}`);
					return t.pathname = t.pathname.replace(/%3A/gi, ":"), e2(t.href.replace(/\/$/, ""));
				} catch {
					return;
				}
			}
			let r = e.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];
			if (r) try {
				if (fl(r).type === "npub") return {
					label: s2(r),
					link: `https://njump.me/${r}`
				};
			} catch {}
		}(e);
		if (n) {
			t({
				text: n.label,
				url: n.link
			});
			return;
		}
		let r = this.#o.get(e);
		if (r) {
			r.push(t);
			let n = this.#i.get(e), i = this.#a.get(e);
			n ? t(f2(n)) : i && t({
				text: i.text,
				url: i.url
			});
			return;
		}
		this.#o.set(e, [t]);
		let i = this.#t?.getReference(e, 216e5);
		i ? (this.#a.set(e, i), t({
			text: i.text,
			url: i.url
		})) : this.#r.aborted || (this.#s.size === 0 && (this.#l = setTimeout(() => this.#u(), l2)), this.#s.add(e));
	}
	addRelays(e) {
		let t = e.filter((e) => !this.#n.includes(e));
		if (t.length === 0 || this.#r.aborted) return;
		this.#n = [...this.#n, ...t];
		let n = [...this.#o.keys()].filter((e) => !this.#i.has(e) && !this.#a.has(e) && !this.#s.has(e));
		this.#d(n, t);
	}
	#u() {
		if (this.#r.aborted) return;
		let e = [...this.#s];
		this.#s.clear(), this.#d(e, this.#n);
	}
	#d(e, t) {
		let n = {
			timeoutMs: 8e3,
			signal: this.#r
		}, r = e.filter((e) => /^[0-9a-f]{64}$/.test(e));
		r.length > 0 && this.#f(r, t);
		let i = e.map((e) => e.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter((e) => e !== null);
		if (i.length > 0) {
			let e = (e) => [...new Set(i.map((t) => t[e]))], r = {
				kinds: e(1).map(Number),
				authors: e(2),
				"#d": e(3)
			};
			this.#e.collect(t, r, (e) => this.#m(`${e.kind}:${e.pubkey}:${c1(e, "d") ?? ""}`, e), n);
		}
	}
	#f(e, t) {
		let n = new AbortController();
		this.#c.set(n, e);
		let r = {
			timeoutMs: 8e3,
			signal: n.signal
		};
		this.#e.collect(t, { ids: e }, (e) => this.#m(e.id, e), r).finally(() => this.#c.delete(n));
	}
	#p() {
		for (let [e, t] of this.#c) t.every((e) => this.#i.has(e)) && e.abort();
	}
	#m(e, t) {
		if (this.#r.aborted || !this.#o.has(e)) return;
		let n = this.#i.get(e), r = this.#a.get(e);
		if (!n && r && (n = {
			...t,
			id: r.id,
			created_at: r.createdAt
		}), !gv(t, n)) return;
		this.#i.set(e, t), this.#p();
		let i = f2(t);
		this.#t?.setReference(e, {
			...i,
			id: t.id,
			createdAt: t.created_at
		});
		for (let t of this.#o.get(e) ?? []) t(i);
	}
};
function f2(e) {
	let { id: t, kind: n, pubkey: r } = e, i = c1(e, "d"), a = n >= 3e4 && n < 4e4 && i !== void 0 && new TextEncoder().encode(i).length <= 255 ? _l({
		kind: n,
		pubkey: r,
		identifier: i
	}) : gl({
		id: t,
		kind: n,
		author: r
	});
	return {
		text: function(e) {
			if (e.kind === 40) try {
				let { name: t } = JSON.parse(e.content);
				if (typeof t == "string") return e_(t, u2);
			} catch {}
			return e_((e.kind === 1 ? void 0 : c1(e, "title") ?? c1(e, "name") ?? c1(e, "alt")) || e.content, u2) || `kind ${e.kind}`;
		}(e),
		url: `https://njump.me/${a}`
	};
}
var p2 = "/*\n * For the widget in the page and for the dialog: the cards of the Zaps, their colors, and the\n * main button.\n *\n * Sizes are in px, because rem would follow the page that the widget is in, and many pages change\n * what a rem is.\n */\n\n.look {\n  --button: #0f0f0f;\n  --on-button: #fff;\n  --bolt: #ffca28;\n  /* Behind a Zap without a color. Works on light and on dark. */\n  --plain: rgb(128 132 140 / 0.16);\n  --plain-line: rgb(128 132 140 / 0.55);\n  --caution: #8a4b00;\n\n  &.dark {\n    --button: #fff;\n    --on-button: #0f0f0f;\n    --bolt: #c98500;\n    --caution: #ffb95e;\n  }\n}\n\n*,\n*::before {\n  box-sizing: border-box;\n}\n\n[hidden] {\n  display: none !important;\n}\n\np {\n  margin: 0;\n}\n\nbutton {\n  border: none;\n  background: none;\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n}\n\n:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 2px;\n}\n\n.icon {\n  flex-shrink: 0;\n  width: 1em;\n  height: 1em;\n}\n\n/* Said by screen readers, and shown to nobody else. */\n.said {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: 0;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n\n/* The main button */\n\n.zap-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 40px;\n  padding: 8px 16px 8px 13px;\n  border-radius: 6px;\n  background: var(--button);\n  color: var(--on-button);\n  font-size: 15px;\n  font-weight: 700;\n  line-height: 1.3;\n  text-align: center;\n  text-decoration: none;\n\n  & .bolt {\n    color: var(--bolt);\n  }\n\n  &:hover {\n    opacity: 0.85;\n  }\n\n  &:focus-visible {\n    outline-color: var(--button);\n  }\n\n  &:disabled {\n    opacity: 0.5;\n    cursor: not-allowed;\n  }\n\n  &.busy {\n    cursor: progress;\n  }\n}\n\n/* A list of Zaps */\n\n.cards {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 6px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.card {\n  overflow: hidden;\n  border-radius: 6px;\n  background: var(--body, var(--plain));\n  color: var(--on-body, inherit);\n  font-size: 15px;\n  line-height: 1.55;\n\n  &.is-unverified {\n    outline: 1px dashed var(--plain-line);\n    outline-offset: -1px;\n  }\n}\n\n.card-top {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0 11px;\n  min-height: 52px;\n  padding: 7px 14px 7px 11px;\n  background: var(--top, transparent);\n  color: var(--on-top, inherit);\n}\n\n/* The picture and the name stay side by side. In a narrow place, the amount goes below them. */\n.from {\n  display: flex;\n  flex: 1 1 140px;\n  align-items: center;\n  gap: 11px;\n  min-width: 0;\n\n  & > a:first-child {\n    display: block;\n    flex-shrink: 0;\n    border-radius: 50%;\n  }\n}\n\n.avatar {\n  display: block;\n  flex-shrink: 0;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: #fff;\n  object-fit: cover;\n}\n\n.sender {\n  flex: 1;\n  min-width: 0;\n  line-height: 1.3;\n}\n\n.sender-name {\n  display: block;\n  width: fit-content;\n  max-width: 100%;\n  overflow: hidden;\n  color: inherit;\n  font-weight: 700;\n  text-decoration: none;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n\n  &:is(a):hover {\n    text-decoration: underline;\n  }\n\n  &.skeleton {\n    width: 110px;\n  }\n}\n\n.sender-details {\n  display: flex;\n  gap: 8px;\n  overflow: hidden;\n  font-size: 12px;\n  white-space: nowrap;\n\n  & > :not(.unverified) {\n    opacity: 0.9;\n  }\n}\n\ntime,\n.unverified {\n  flex-shrink: 0;\n}\n\n.sender-id {\n  overflow: hidden;\n  text-overflow: ellipsis;\n\n  &:empty {\n    display: none;\n  }\n}\n\n.unverified {\n  color: var(--caution);\n  font-weight: 700;\n  cursor: help;\n}\n\n.amount {\n  /* A number that is wider than the card would be cut off, so then it may break. */\n  max-width: 100%;\n  margin-left: auto;\n  font-size: 22px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.01em;\n  text-align: end;\n  overflow-wrap: anywhere;\n\n  & small {\n    font-size: 12px;\n    font-weight: 700;\n    letter-spacing: 0;\n  }\n}\n\n.comment {\n  /* Holds the longest comment that this form takes. Longer ones from elsewhere scroll. */\n  max-height: 340px;\n  padding: 8px 14px 10px;\n  overflow-y: auto;\n  overflow-wrap: anywhere;\n  font-weight: 500;\n  white-space: pre-wrap;\n  /* No last line of a single letter, where the browser can. */\n  text-wrap: pretty;\n}\n\n.reference {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 32px;\n  padding: 0 14px;\n  border-top: 1px solid color-mix(in srgb, currentColor 22%, transparent);\n  color: inherit;\n  font-size: 13px;\n  text-decoration: none;\n\n  & span {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  &:hover span {\n    text-decoration: underline;\n  }\n\n  &:focus-visible {\n    outline-offset: -3px;\n  }\n}\n\n/* The largest Zaps take more room. */\n\n.card.big {\n  & .avatar {\n    width: 44px;\n    height: 44px;\n  }\n\n  & .amount {\n    font-size: 29px;\n\n    & small {\n      font-size: 13px;\n    }\n  }\n\n  & .comment {\n    padding: 11px 16px 14px;\n    font-size: 19px;\n    font-weight: 700;\n    line-height: 1.5;\n  }\n}\n\n/* The smallest, and those that nobody vouches for, take less. */\n\n.card:not([class*=\"zap-amount-\"], .big) {\n  & .card-top {\n    padding-bottom: 5px;\n  }\n\n  & .avatar {\n    width: 32px;\n    height: 32px;\n    margin: 0 2px;\n  }\n\n  & .amount {\n    font-size: 17px;\n    font-weight: 700;\n  }\n\n  & .comment {\n    padding: 0 14px 10px 58px;\n    font-weight: 400;\n  }\n}\n\n/*\n * The colors by amount, with white or black text on them. All of these are those of nostr-zap-view\n * and must stay as they are.\n */\n\n.zap-amount-100 {\n  --top: #1565c0;\n  --body: #1e88e5;\n  --on-top: #fff;\n  --on-body: #fff;\n}\n\n.zap-amount-200 {\n  --top: #00b8d4;\n  --body: #00e5ff;\n  --on-top: #000;\n  --on-body: #000;\n}\n\n.zap-amount-500 {\n  --top: #00bfa5;\n  --body: #1de9b6;\n  --on-top: #000;\n  --on-body: #000;\n}\n\n.zap-amount-1k {\n  --top: #ffb300;\n  --body: #ffca28;\n  --on-top: #000;\n  --on-body: #000;\n}\n\n.zap-amount-2k {\n  --top: #e65100;\n  --body: #f57c00;\n  --on-top: #fff;\n  --on-body: #fff;\n}\n\n.zap-amount-5k {\n  --top: #c2185b;\n  --body: #e91e63;\n  --on-top: #fff;\n  --on-body: #fff;\n}\n\n.zap-amount-10k {\n  --top: #d00000;\n  --body: #e62117;\n  --on-top: #fff;\n  --on-body: #fff;\n}\n\n.skeleton {\n  border-radius: 3px;\n  background: var(--plain-line);\n  color: transparent !important;\n  animation: skeleton 1.6s ease-in-out infinite alternate;\n}\n\n@keyframes skeleton {\n  to {\n    opacity: 0.4;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation: none !important;\n  }\n}\n", m2 = ":host {\n  all: initial;\n}\n\n.dialog {\n  --ink: #0f0f0f;\n  --paper: #fff;\n  --soft: #5b5f66;\n  --line: #dcdde0;\n  --field: #f3f4f5;\n  --edge: #85888f;\n  --error: #c00000;\n  --good: #e2f4ea;\n  --caution-soft: #fff6e5;\n\n  width: 400px;\n  max-width: calc(100vw - 16px);\n  /* Hangs from the top, so that what appears further down doesn't move the buttons above it. */\n  --above: max(8px, min(9dvh, 80px));\n  max-height: min(740px, calc(100dvh - var(--above) - 8px));\n  margin: var(--above) auto auto;\n  padding: 0;\n  border: none;\n  border-radius: 14px;\n  overflow: hidden;\n  background: var(--paper);\n  color: var(--ink);\n  color-scheme: light;\n  font: 15px/1.5 system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Hiragino Sans\", \"Noto Sans JP\",\n    \"Yu Gothic UI\", Meiryo, sans-serif;\n  text-align: start;\n\n  &.dark {\n    --ink: #f1f1f2;\n    --paper: #1a1b1e;\n    --soft: #a9adb4;\n    --line: #36383d;\n    --field: #292b30;\n    --edge: #7d818a;\n    --error: #ff9a90;\n    --good: #143d2a;\n    --caution-soft: #3a2c12;\n\n    color-scheme: dark;\n  }\n\n  &[open] {\n    display: flex;\n    flex-direction: column;\n  }\n\n  &.is-list {\n    height: 100dvh;\n  }\n\n  &::backdrop {\n    background: rgb(0 0 0 / 0.55);\n  }\n}\n\ninput,\nselect,\ntextarea {\n  font: inherit;\n  color: inherit;\n}\n\n:focus-visible {\n  outline-color: var(--ink);\n}\n\n/* Header */\n\nheader {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n  min-height: 64px;\n  padding: 10px 8px;\n}\n\n.heading {\n  flex: 1;\n  min-width: 0;\n  padding: 0 10px;\n\n  .back-button:not([hidden]) + & {\n    padding-left: 0;\n  }\n}\n\n.dialog-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 900;\n  line-height: 1.35;\n}\n\n.dialog-title:not(.said),\n.zapped {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.zapped {\n  color: var(--soft);\n  font-size: 13px;\n\n  & a {\n    color: inherit;\n    text-decoration: none;\n  }\n\n  & a:hover {\n    text-decoration: underline;\n  }\n}\n\n.close-button,\n.back-button {\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  align-self: flex-start;\n  width: 44px;\n  height: 44px;\n  padding: 0;\n  border-radius: 8px;\n  font-size: 20px;\n\n  &:hover {\n    background: var(--field);\n  }\n\n  &:focus-visible {\n    outline-offset: -2px;\n  }\n}\n\n/* Under every view, and out of the way of what it holds */\n\n.site-link {\n  flex-shrink: 0;\n  /* Into the space that the view above leaves at its end. */\n  margin-top: -6px;\n  color: var(--soft);\n  font-size: 11px;\n  line-height: 24px;\n  text-align: center;\n\n  & a {\n    display: inline-block;\n    padding: 0 10px;\n    color: inherit;\n    text-decoration: none;\n  }\n\n  & a:hover {\n    text-decoration: underline;\n  }\n\n  /* On a short screen, such as a phone on its side, the form and the QR code need the room. */\n  @media (max-height: 500px) {\n    display: none;\n  }\n}\n\n/* Views */\n\n/* The dialog is as high as what it holds. \"flex: 1\" would start from 0%, which some versions of\n   Safari take for 0 there, and then only the header is left. */\n.view {\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n  min-height: 0;\n  outline: none;\n}\n\n.footer {\n  padding: 10px 14px 14px;\n  border-top: 1px solid var(--line);\n}\n\n.wide {\n  width: 100%;\n  min-height: 50px;\n  border-radius: 8px;\n  font-size: 17px;\n}\n\n.list-button {\n  min-height: 46px;\n  margin-top: -4px;\n  padding: 8px 14px;\n  border: 1.5px solid var(--edge);\n  font-size: 15px;\n  font-weight: 700;\n\n  &:hover {\n    background: var(--field);\n  }\n}\n\n.secondary-button {\n  min-height: 46px;\n  padding: 8px 14px;\n  border-radius: 8px;\n  background: var(--field);\n  font-weight: 700;\n\n  &:hover {\n    background: var(--line);\n  }\n\n  &:disabled {\n    opacity: 0.5;\n    cursor: progress;\n  }\n}\n\n.notice {\n  margin: 0 14px 12px;\n  padding: 10px 14px;\n  border-radius: 6px;\n  background: var(--good);\n  font-weight: 700;\n  text-align: center;\n\n  &:empty {\n    margin: 0;\n    padding: 0;\n  }\n}\n\n/* The list */\n\n.dialog-list {\n  flex: 1 1 auto;\n  grid-auto-rows: max-content;\n  align-content: start;\n  padding: 4px 14px 14px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n\n  &:focus-visible {\n    outline-offset: -2px;\n  }\n\n  /* The bolt and the words under it stand in the middle of the free space. */\n  &.is-empty {\n    align-content: center;\n  }\n}\n\n.card.just-arrived {\n  animation: just-arrived 3s ease-out;\n}\n\n@keyframes just-arrived {\n  0%,\n  60% {\n    box-shadow: 0 0 0 2px var(--paper), 0 0 0 5px var(--ink);\n  }\n}\n\n.list-end {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 14px 10px;\n  text-align: center;\n\n  &:only-child {\n    min-height: 240px;\n  }\n\n  &.empty {\n    gap: 2px;\n    font-weight: 700;\n  }\n\n  & .waiting-bolt {\n    width: 56px;\n    margin-bottom: 16px;\n  }\n\n  & .invitation {\n    color: var(--soft);\n    font-size: 14px;\n    font-weight: 400;\n  }\n}\n\n.loading-spinner {\n  width: 26px;\n  height: 26px;\n  border: 3px solid var(--line);\n  border-top-color: var(--ink);\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n/* Sending */\n\n.send-view,\n.invoice-view {\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n  gap: 14px;\n  padding: 4px 18px 18px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n\n  & > * {\n    flex-shrink: 0;\n  }\n}\n\n.recipient {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  line-height: 1.35;\n\n  & .avatar {\n    width: 40px;\n    height: 40px;\n  }\n\n  & > div {\n    flex: 1;\n    min-width: 0;\n  }\n\n  & small {\n    display: block;\n    color: var(--soft);\n    font-size: 12px;\n  }\n}\n\n.recipient-name {\n  display: -webkit-box;\n  width: fit-content;\n  overflow: hidden;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  color: inherit;\n  font-weight: 700;\n  overflow-wrap: anywhere;\n  text-decoration: none;\n\n  &:hover {\n    text-decoration: underline;\n  }\n\n  &.skeleton {\n    width: 140px;\n  }\n}\n\n.recipient-address {\n  min-height: 17px;\n  color: var(--soft);\n  font-size: 12.5px;\n  overflow-wrap: anywhere;\n}\n\n.about {\n  /* Nothing above: the form scrolls, and what is above its edge can't be reached. */\n  margin-bottom: -2px;\n\n  & strong {\n    display: block;\n    overflow-wrap: anywhere;\n  }\n}\n\n.fields {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 14px;\n}\n\n/* The Zap as it will look, which is also where it is written */\n\n.card.draft {\n  border-radius: 10px;\n\n  & .card-top {\n    display: block;\n    padding: 12px 16px 14px;\n  }\n\n  & .you {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 8px 11px;\n    line-height: 1.3;\n\n    /* A long name is cut. The button for the login goes below instead, where it has no room. */\n    & .sender {\n      flex-basis: 70px;\n    }\n\n    &.is-nobody .sender {\n      flex-basis: auto;\n    }\n\n    & .sender-name:focus-visible {\n      outline-offset: -2px;\n    }\n  }\n\n  & .sender-hint {\n    display: block;\n    font-size: 12px;\n    opacity: 0.9;\n  }\n\n  & .show-me {\n    max-width: 100%;\n    min-height: 36px;\n    padding: 6px 12px;\n    border: 1.5px solid currentColor;\n    border-radius: 8px;\n    font-size: 13px;\n    font-weight: 700;\n\n    &:hover {\n      background: rgb(128 132 140 / 0.25);\n    }\n\n    &[aria-disabled=\"true\"] {\n      opacity: 0.6;\n      cursor: progress;\n    }\n  }\n\n  & .avatar {\n    width: 36px;\n    height: 36px;\n    margin: 0;\n  }\n\n  & .comment {\n    display: block;\n    width: 100%;\n    min-height: 78px;\n    max-height: 200px;\n    padding: 13px 16px 14px;\n    border: none;\n    border-radius: 0;\n    background: none;\n    /* An iPhone zooms in on smaller text than this. */\n    font-size: 16px;\n    resize: none;\n\n    &::placeholder {\n      color: inherit;\n      opacity: 0.85;\n    }\n\n    &:focus-visible {\n      outline: 2px solid currentColor;\n      outline-offset: -5px;\n    }\n  }\n}\n\n.card.draft.big .comment {\n  font-size: 19px;\n}\n\n.sats {\n  display: flex;\n  align-items: baseline;\n  gap: 7px;\n  margin-top: 8px;\n  font-size: 46px;\n  font-weight: 900;\n  line-height: 1.1;\n  letter-spacing: -0.02em;\n  cursor: text;\n\n  & small {\n    font-size: 17px;\n    font-weight: 700;\n    letter-spacing: 0;\n  }\n\n  &.is-long {\n    font-size: 28px;\n  }\n}\n\n/* The input is as wide as what is in it, because the invisible copy next to it is. */\n.typed {\n  display: inline-grid;\n  min-width: 1.2em;\n  max-width: calc(100% - 50px);\n  border-bottom: 2px dashed color-mix(in srgb, currentColor 60%, transparent);\n\n  &:focus-within {\n    border-bottom-style: solid;\n    border-bottom-color: currentColor;\n  }\n\n  & > * {\n    grid-area: 1 / 1;\n    min-width: 0;\n    padding: 0 2px 2px 0;\n    font-variant-numeric: tabular-nums;\n  }\n\n  & span {\n    visibility: hidden;\n    white-space: pre;\n  }\n\n  & input {\n    width: 0;\n    min-width: 100%;\n    border: none;\n    border-radius: 0;\n    background: none;\n    letter-spacing: inherit;\n    line-height: inherit;\n\n    &:focus-visible {\n      outline: none;\n    }\n\n    &::selection {\n      background: var(--on-top, var(--ink));\n      color: var(--top, var(--paper));\n    }\n  }\n}\n\n/* The scale. Each stop is a radio button, so a finger that scrolls past can't change the amount. */\n\n.scale {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(var(--stops), minmax(0, 1fr));\n  margin: 0;\n  padding: 0;\n  border: none;\n  touch-action: pan-y;\n  user-select: none;\n  -webkit-user-select: none;\n}\n\n.stop {\n  position: relative;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  height: 50px;\n  color: var(--soft);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n\n  &::before {\n    content: \"\";\n    position: absolute;\n    top: 11px;\n    right: 0;\n    left: 0;\n    height: 10px;\n    background: var(--top, var(--line));\n  }\n\n  &:first-of-type::before {\n    border-radius: 5px 0 0 5px;\n  }\n\n  &:last-of-type::before {\n    border-radius: 0 5px 5px 0;\n  }\n\n  & input {\n    position: absolute;\n    inset: 0;\n    margin: 0;\n    opacity: 0;\n    cursor: pointer;\n  }\n\n  & span {\n    padding: 0 5px 1px;\n    border-radius: 4px;\n  }\n\n  &:hover {\n    color: var(--ink);\n  }\n\n  & input:checked + span {\n    color: var(--ink);\n    font-weight: 900;\n  }\n\n  & input:focus-visible + span {\n    outline: 2px solid var(--ink);\n  }\n}\n\n.knob {\n  position: absolute;\n  top: 2px;\n  left: calc((var(--at) + 0.5) * 100% / var(--stops));\n  width: 28px;\n  height: 28px;\n  margin-left: -14px;\n  border: 7px solid var(--top, var(--edge));\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 0 0 1.5px var(--paper), 0 2px 7px rgb(0 0 0 / 0.4);\n  pointer-events: none;\n  transition: left 0.12s;\n}\n\n.check {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 32px;\n  cursor: pointer;\n\n  & input {\n    flex-shrink: 0;\n    width: 20px;\n    height: 20px;\n    margin: 0;\n    accent-color: var(--ink);\n  }\n}\n\n.consent {\n  display: grid;\n  gap: 6px;\n  padding: 12px 14px;\n  border-radius: 8px;\n  border-left: 5px solid #ffb300;\n  background: var(--caution-soft);\n  font-size: 14px;\n\n  & .check {\n    font-weight: 700;\n  }\n}\n\n.fine {\n  display: grid;\n  gap: 4px;\n  color: var(--soft);\n  font-size: 13px;\n  line-height: 1.55;\n}\n\n.error {\n  color: var(--error);\n  font-weight: 700;\n  overflow-wrap: anywhere;\n\n  &:empty {\n    display: none;\n  }\n}\n\n/* Paying */\n\n.invoice-view {\n  gap: 10px;\n}\n\n.due {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 2px 12px;\n  padding: 12px 16px;\n  background: var(--top, var(--plain));\n  color: var(--on-top, inherit);\n\n  & .amount {\n    margin: 0;\n    font-size: 29px;\n  }\n\n  & .payee {\n    min-width: 0;\n    font-size: 13px;\n    overflow-wrap: anywhere;\n  }\n}\n\n.qr {\n  align-self: center;\n  width: min(256px, 100%);\n  padding: 4px;\n  border-radius: 8px;\n  background: #fff;\n  color: #000;\n  cursor: pointer;\n\n  & svg {\n    display: block;\n    width: 100%;\n  }\n}\n\n.status {\n  font-size: 13.5px;\n}\n\n.invoice-view .zap-button {\n  min-height: 48px;\n  border-radius: 8px;\n}\n\n.pay-row {\n  display: flex;\n  gap: 8px;\n\n  & > select {\n    flex: 1 1 172px;\n  }\n\n  /* On the smallest screens the name in the select gives way, and not this. */\n  & > a {\n    flex: 1 1 140px;\n    padding: 8px 10px;\n    white-space: nowrap;\n  }\n\n  & .secondary-button {\n    display: grid;\n    place-items: center;\n    color: inherit;\n    text-decoration: none;\n  }\n}\n\nselect {\n  width: 100%;\n  min-width: 0;\n  min-height: 48px;\n  padding: 8px 10px;\n  border: 1px solid var(--edge);\n  border-radius: 8px;\n  background: var(--paper);\n  font-size: 16px;\n}\n", h2 = "/* The small bolt where no Zap has arrived yet. Its gray stands out from light and from dark. */\n\n.waiting-bolt {\n  display: block;\n  flex-shrink: 0;\n\n  & .body {\n    fill: #7f828a;\n    stroke: #7f828a;\n    stroke-linejoin: round;\n    stroke-width: 11;\n  }\n\n  & .face {\n    fill: #fff;\n    animation: look-around 6s ease-in-out var(--loops, infinite);\n  }\n\n  & .eyes {\n    transform-origin: 33.5px 32px;\n    animation: blink 6s ease-in-out var(--loops, infinite);\n  }\n\n  & .mouth {\n    fill: none;\n    stroke: #fff;\n    stroke-linecap: round;\n    stroke-width: 1.6;\n  }\n}\n\n@keyframes blink {\n  0%,\n  44%,\n  48%,\n  90%,\n  94%,\n  100% {\n    transform: none;\n  }\n\n  46%,\n  92% {\n    transform: scaleY(0.18);\n  }\n}\n\n@keyframes look-around {\n  0%,\n  18%,\n  72%,\n  100% {\n    transform: none;\n  }\n\n  26%,\n  42% {\n    transform: translateX(-2px);\n  }\n\n  52%,\n  66% {\n    transform: translateX(2px);\n  }\n}\n", g2 = .18, _2 = .4;
function e4(e) {
	if (!e.startsWith("rgb")) {
		let t = V("span", { hidden: !0 });
		t.style.color = `color-mix(in srgb, ${e}, ${e})`, document.documentElement.append(t), e = getComputedStyle(t).color.replace("color(srgb", ""), t.remove();
	}
	let t = e.startsWith("rgb") ? 255 : 1, [n = 0, r = 0, i = 0, a = 1] = (e.match(/[\d.]+(?:e-?\d+)?/gi) ?? []).map(Number);
	return {
		luminance: _o([
			n,
			r,
			i
		].map((e) => e / t)),
		alpha: a
	};
}
function t4(e) {
	let t = e4(getComputedStyle(e).color).luminance;
	return t <= g2 ? "light" : t > _2 || t > (function(e) {
		for (let t = e; t; t = t.parentElement) {
			let { backgroundColor: e, backgroundImage: n } = getComputedStyle(t);
			if (n !== "none") return;
			let { luminance: r, alpha: i } = e4(e);
			if (i > .5) return r;
		}
	}(e) ?? 1) ? "dark" : "light";
}
var n4 = "http://www.w3.org/2000/svg";
function r4(e, t, n = !1) {
	let r = document.createElementNS(n4, "svg");
	r.setAttribute("class", `icon ${e}`), r.setAttribute("viewBox", "0 0 24 24"), r.setAttribute("aria-hidden", "true");
	let i = document.createElementNS(n4, "path");
	return i.setAttribute("d", t), i.setAttribute(n ? "fill" : "stroke", "none"), i.setAttribute(n ? "stroke" : "fill", "currentColor"), n && i.setAttribute("stroke-width", "2.4"), r.append(i), r;
}
var i4 = () => r4("bolt", "M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"), a4 = ((e) => (e[e.Border = -1] = "Border", e[e.Data = 0] = "Data", e[e.Function = 1] = "Function", e[e.Position = 2] = "Position", e[e.Timing = 3] = "Timing", e[e.Alignment = 4] = "Alignment", e))(a4 || {}), o4 = [0, 1], s4 = [1, 0], c4 = [2, 3], l4 = [3, 2], u4 = {
	L: o4,
	M: s4,
	Q: c4,
	H: l4
}, d4 = /^\d*$/, f4 = /^[A-Z0-9 $%*+./:-]*$/, p4 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:", m4 = 1, h4 = 40, g4 = 3, _4 = 3, e3 = 40, t3 = 10, n3 = [
	[
		-1,
		7,
		10,
		15,
		20,
		26,
		18,
		20,
		24,
		30,
		18,
		20,
		24,
		26,
		30,
		22,
		24,
		28,
		30,
		28,
		28,
		28,
		28,
		30,
		30,
		26,
		28,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30
	],
	[
		-1,
		10,
		16,
		26,
		18,
		24,
		16,
		18,
		22,
		22,
		26,
		30,
		22,
		22,
		24,
		24,
		28,
		28,
		26,
		26,
		26,
		26,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28
	],
	[
		-1,
		13,
		22,
		18,
		26,
		18,
		24,
		18,
		22,
		20,
		24,
		28,
		26,
		24,
		20,
		30,
		24,
		28,
		28,
		26,
		30,
		28,
		30,
		30,
		30,
		30,
		28,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30
	],
	[
		-1,
		17,
		28,
		22,
		16,
		22,
		28,
		26,
		26,
		24,
		28,
		24,
		28,
		22,
		24,
		24,
		30,
		28,
		28,
		26,
		28,
		30,
		24,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30
	]
], r3 = [
	[
		-1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		4,
		4,
		4,
		4,
		4,
		6,
		6,
		6,
		6,
		7,
		8,
		8,
		9,
		9,
		10,
		12,
		12,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		19,
		20,
		21,
		22,
		24,
		25
	],
	[
		-1,
		1,
		1,
		1,
		2,
		2,
		4,
		4,
		4,
		5,
		5,
		5,
		8,
		9,
		9,
		10,
		10,
		11,
		13,
		14,
		16,
		17,
		17,
		18,
		20,
		21,
		23,
		25,
		26,
		28,
		29,
		31,
		33,
		35,
		37,
		38,
		40,
		43,
		45,
		47,
		49
	],
	[
		-1,
		1,
		1,
		2,
		2,
		4,
		4,
		6,
		6,
		8,
		8,
		8,
		10,
		12,
		16,
		12,
		17,
		16,
		18,
		21,
		20,
		23,
		23,
		25,
		27,
		29,
		34,
		34,
		35,
		38,
		40,
		43,
		45,
		48,
		51,
		53,
		56,
		59,
		62,
		65,
		68
	],
	[
		-1,
		1,
		1,
		2,
		4,
		4,
		4,
		5,
		6,
		8,
		8,
		11,
		11,
		16,
		16,
		18,
		16,
		19,
		21,
		25,
		25,
		25,
		34,
		30,
		32,
		35,
		37,
		40,
		42,
		45,
		48,
		51,
		54,
		57,
		60,
		63,
		66,
		70,
		74,
		77,
		81
	]
], i3 = class {
	constructor(e, t, n, r) {
		if (this.version = e, this.ecc = t, e < m4 || e > h4) throw RangeError("Version value out of range");
		if (r < -1 || r > 7) throw RangeError("Mask value out of range");
		this.size = e * 4 + 17;
		let i = Array.from({ length: this.size }).fill(!1);
		for (let e = 0; e < this.size; e++) this.modules.push(i.slice()), this.types.push(i.map(() => 0));
		this.drawFunctionPatterns();
		let a = this.addEccAndInterleave(n);
		if (this.drawCodewords(a), r === -1) {
			let e = 1e9;
			for (let t = 0; t < 8; t++) {
				this.applyMask(t), this.drawFormatBits(t);
				let n = this.getPenaltyScore();
				n < e && (r = t, e = n), this.applyMask(t);
			}
		}
		this.mask = r, this.applyMask(r), this.drawFormatBits(r);
	}
	size;
	mask;
	modules = [];
	types = [];
	getModule(e, t) {
		return e >= 0 && e < this.size && t >= 0 && t < this.size && this.modules[t][e];
	}
	drawFunctionPatterns() {
		for (let e = 0; e < this.size; e++) this.setFunctionModule(6, e, e % 2 == 0, a4.Timing), this.setFunctionModule(e, 6, e % 2 == 0, a4.Timing);
		this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
		let e = this.getAlignmentPatternPositions(), t = e.length;
		for (let n = 0; n < t; n++) for (let r = 0; r < t; r++) n === 0 && r === 0 || n === 0 && r === t - 1 || n === t - 1 && r === 0 || this.drawAlignmentPattern(e[n], e[r]);
		this.drawFormatBits(0), this.drawVersion();
	}
	drawFormatBits(e) {
		let t = this.ecc[1] << 3 | e, n = t;
		for (let e = 0; e < 10; e++) n = n << 1 ^ (n >>> 9) * 1335;
		let r = (t << 10 | n) ^ 21522;
		for (let e = 0; e <= 5; e++) this.setFunctionModule(8, e, o3(r, e));
		this.setFunctionModule(8, 7, o3(r, 6)), this.setFunctionModule(8, 8, o3(r, 7)), this.setFunctionModule(7, 8, o3(r, 8));
		for (let e = 9; e < 15; e++) this.setFunctionModule(14 - e, 8, o3(r, e));
		for (let e = 0; e < 8; e++) this.setFunctionModule(this.size - 1 - e, 8, o3(r, e));
		for (let e = 8; e < 15; e++) this.setFunctionModule(8, this.size - 15 + e, o3(r, e));
		this.setFunctionModule(8, this.size - 8, !0);
	}
	drawVersion() {
		if (this.version < 7) return;
		let e = this.version;
		for (let t = 0; t < 12; t++) e = e << 1 ^ (e >>> 11) * 7973;
		let t = this.version << 12 | e;
		for (let e = 0; e < 18; e++) {
			let n = o3(t, e), r = this.size - 11 + e % 3, i = Math.floor(e / 3);
			this.setFunctionModule(r, i, n), this.setFunctionModule(i, r, n);
		}
	}
	drawFinderPattern(e, t) {
		for (let n = -4; n <= 4; n++) for (let r = -4; r <= 4; r++) {
			let i = Math.max(Math.abs(r), Math.abs(n)), a = e + r, o = t + n;
			a >= 0 && a < this.size && o >= 0 && o < this.size && this.setFunctionModule(a, o, i !== 2 && i !== 4, a4.Position);
		}
	}
	drawAlignmentPattern(e, t) {
		for (let n = -2; n <= 2; n++) for (let r = -2; r <= 2; r++) this.setFunctionModule(e + r, t + n, Math.max(Math.abs(r), Math.abs(n)) !== 1, a4.Alignment);
	}
	setFunctionModule(e, t, n, r = a4.Function) {
		this.modules[t][e] = n, this.types[t][e] = r;
	}
	addEccAndInterleave(e) {
		let t = this.version, n = this.ecc;
		if (e.length !== _3(t, n)) throw RangeError("Invalid argument");
		let r = r3[n[0]][t], i = n3[n[0]][t], a = Math.floor(g3(t) / 8), o = r - a % r, s = Math.floor(a / r), c = [], l = function(e) {
			if (e < 1 || e > 255) throw RangeError("Degree out of range");
			let t = [];
			for (let n = 0; n < e - 1; n++) t.push(0);
			t.push(1);
			let n = 1;
			for (let r = 0; r < e; r++) {
				for (let e = 0; e < t.length; e++) t[e] = t6(t[e], n), e + 1 < t.length && (t[e] ^= t[e + 1]);
				n = t6(n, 2);
			}
			return t;
		}(i);
		for (let t = 0, n = 0; t < r; t++) {
			let r = e.slice(n, n + s - i + (t < o ? 0 : 1));
			n += r.length;
			let a = e6(r, l);
			t < o && r.push(0), c.push(r.concat(a));
		}
		let u = [];
		for (let e = 0; e < c[0].length; e++) c.forEach((t, n) => {
			(e !== s - i || n >= o) && u.push(t[e]);
		});
		return u;
	}
	drawCodewords(e) {
		if (e.length !== Math.floor(g3(this.version) / 8)) throw RangeError("Invalid argument");
		let t = 0;
		for (let n = this.size - 1; n >= 1; n -= 2) {
			n === 6 && (n = 5);
			for (let r = 0; r < this.size; r++) for (let i = 0; i < 2; i++) {
				let a = n - i, o = n + 1 & 2 ? r : this.size - 1 - r;
				!this.types[o][a] && t < e.length * 8 && (this.modules[o][a] = o3(e[t >>> 3], 7 - (t & 7)), t++);
			}
		}
	}
	applyMask(e) {
		if (e < 0 || e > 7) throw RangeError("Mask value out of range");
		for (let t = 0; t < this.size; t++) for (let n = 0; n < this.size; n++) {
			let r;
			switch (e) {
				case 0:
					r = (n + t) % 2 == 0;
					break;
				case 1:
					r = t % 2 == 0;
					break;
				case 2:
					r = n % 3 == 0;
					break;
				case 3:
					r = (n + t) % 3 == 0;
					break;
				case 4:
					r = (Math.floor(n / 3) + Math.floor(t / 2)) % 2 == 0;
					break;
				case 5:
					r = n * t % 2 + n * t % 3 == 0;
					break;
				case 6:
					r = (n * t % 2 + n * t % 3) % 2 == 0;
					break;
				case 7:
					r = ((n + t) % 2 + n * t % 3) % 2 == 0;
					break;
				default: throw Error("Unreachable");
			}
			!this.types[t][n] && r && (this.modules[t][n] = !this.modules[t][n]);
		}
	}
	getPenaltyScore() {
		let e = 0;
		for (let t = 0; t < this.size; t++) {
			let n = !1, r = 0, i = [
				0,
				0,
				0,
				0,
				0,
				0,
				0
			];
			for (let a = 0; a < this.size; a++) this.modules[t][a] === n ? ++r === 5 ? e += g4 : r > 5 && e++ : (this.finderPenaltyAddHistory(r, i), n || (e += this.finderPenaltyCountPatterns(i) * e3), n = this.modules[t][a], r = 1);
			e += this.finderPenaltyTerminateAndCount(n, r, i) * e3;
		}
		for (let t = 0; t < this.size; t++) {
			let n = !1, r = 0, i = [
				0,
				0,
				0,
				0,
				0,
				0,
				0
			];
			for (let a = 0; a < this.size; a++) this.modules[a][t] === n ? ++r === 5 ? e += g4 : r > 5 && e++ : (this.finderPenaltyAddHistory(r, i), n || (e += this.finderPenaltyCountPatterns(i) * e3), n = this.modules[a][t], r = 1);
			e += this.finderPenaltyTerminateAndCount(n, r, i) * e3;
		}
		for (let t = 0; t < this.size - 1; t++) for (let n = 0; n < this.size - 1; n++) {
			let r = this.modules[t][n];
			r === this.modules[t][n + 1] && r === this.modules[t + 1][n] && r === this.modules[t + 1][n + 1] && (e += _4);
		}
		let t = 0;
		for (let e of this.modules) t = e.reduce((e, t) => e + +!!t, t);
		let n = this.size * this.size, r = Math.ceil(Math.abs(t * 20 - n * 10) / n) - 1;
		return e += r * t3;
	}
	getAlignmentPatternPositions() {
		if (this.version === 1) return [];
		{
			let e = Math.floor(this.version / 7) + 2, t = this.version === 32 ? 26 : Math.ceil((this.version * 4 + 4) / (e * 2 - 2)) * 2, n = [6];
			for (let r = this.size - 7; n.length < e; r -= t) n.splice(1, 0, r);
			return n;
		}
	}
	finderPenaltyCountPatterns(e) {
		let t = e[1], n = t > 0 && e[2] === t && e[3] === t * 3 && e[4] === t && e[5] === t;
		return (n && e[0] >= t * 4 && e[6] >= t ? 1 : 0) + (n && e[6] >= t * 4 && e[0] >= t ? 1 : 0);
	}
	finderPenaltyTerminateAndCount(e, t, n) {
		return e && (this.finderPenaltyAddHistory(t, n), t = 0), t += this.size, this.finderPenaltyAddHistory(t, n), this.finderPenaltyCountPatterns(n);
	}
	finderPenaltyAddHistory(e, t) {
		t[0] === 0 && (e += this.size), t.pop(), t.unshift(e);
	}
};
function a3(e, t, n) {
	if (t < 0 || t > 31 || e >>> t) throw RangeError("Value out of range");
	for (let r = t - 1; r >= 0; r--) n.push(e >>> r & 1);
}
function o3(e, t) {
	return !!(e >>> t & 1);
}
var s3 = class {
	constructor(e, t, n) {
		if (this.mode = e, this.numChars = t, this.bitData = n, t < 0) throw RangeError("Invalid argument");
		this.bitData = n.slice();
	}
	getData() {
		return this.bitData.slice();
	}
}, c3 = [
	1,
	10,
	12,
	14
], l3 = [
	2,
	9,
	11,
	13
], u3 = [
	4,
	8,
	16,
	16
];
function d3(e, t) {
	return e[Math.floor((t + 7) / 17) + 1];
}
function f3(e) {
	let t = [];
	for (let n of e) a3(n, 8, t);
	return new s3(u3, e.length, t);
}
function p3(e) {
	return d4.test(e);
}
function m3(e) {
	return f4.test(e);
}
function h3(e, t) {
	let n = 0;
	for (let r of e) {
		let e = d3(r.mode, t);
		if (r.numChars >= 1 << e) return 1e400;
		n += 4 + e + r.bitData.length;
	}
	return n;
}
function g3(e) {
	if (e < m4 || e > h4) throw RangeError("Version number out of range");
	let t = (16 * e + 128) * e + 64;
	if (e >= 2) {
		let n = Math.floor(e / 7) + 2;
		t -= (25 * n - 10) * n - 55, e >= 7 && (t -= 36);
	}
	return t;
}
function _3(e, t) {
	return Math.floor(g3(e) / 8) - n3[t[0]][e] * r3[t[0]][e];
}
function e6(e, t) {
	let n = t.map((e) => 0);
	for (let r of e) {
		let e = r ^ n.shift();
		n.push(0), t.forEach((t, r) => n[r] ^= t6(t, e));
	}
	return n;
}
function t6(e, t) {
	if (e >>> 8 || t >>> 8) throw RangeError("Byte out of range");
	let n = 0;
	for (let r = 7; r >= 0; r--) n = n << 1 ^ (n >>> 7) * 285, n ^= (t >>> r & 1) * e;
	return n;
}
function n6(e, t, n = 1, r = 40, i = -1, a = !0) {
	if (!(m4 <= n && n <= r && r <= h4) || i < -1 || i > 7) throw RangeError("Invalid value");
	let o, s;
	for (o = n;; o++) {
		let n = _3(o, t) * 8, i = h3(e, o);
		if (i <= n) {
			s = i;
			break;
		}
		if (o >= r) throw RangeError("Data too long");
	}
	for (let e of [
		s4,
		c4,
		l4
	]) a && s <= _3(o, e) * 8 && (t = e);
	let c = [];
	for (let t of e) {
		a3(t.mode[0], 4, c), a3(t.numChars, d3(t.mode, o), c);
		for (let e of t.getData()) c.push(e);
	}
	let l = _3(o, t) * 8;
	a3(0, Math.min(4, l - c.length), c), a3(0, (8 - c.length % 8) % 8, c);
	for (let e = 236; c.length < l; e ^= 253) a3(e, 8, c);
	let u = Array.from({ length: Math.ceil(c.length / 8) }, () => 0);
	return c.forEach((e, t) => u[t >>> 3] |= e << 7 - (t & 7)), new i3(o, t, u, i);
}
function r6(e, t = 1) {
	if (!t) return e;
	let { size: n } = e, r = n + t * 2;
	e.size = r, e.data.forEach((e) => {
		for (let n = 0; n < t; n++) e.unshift(!1), e.push(!1);
	});
	for (let n = 0; n < t; n++) e.data.unshift(Array.from({ length: r }, (e) => !1)), e.data.push(Array.from({ length: r }, (e) => !1));
	let i = a4.Border;
	e.types.forEach((e) => {
		for (let n = 0; n < t; n++) e.unshift(i), e.push(i);
	});
	for (let n = 0; n < t; n++) e.types.unshift(Array.from({ length: r }, (e) => i)), e.types.push(Array.from({ length: r }, (e) => i));
	return e;
}
var i6 = "anyzap.wallet", a6 = 1e3, o6 = class {
	#e = V("span", { class: "number" });
	#t = V("small");
	#n = V("div", { class: "payee" });
	#r = V("div", {}, this.#n, V("div", { class: "amount" }, this.#e, this.#t));
	#i = V("div", {
		class: "qr",
		onclick: () => this.#C()
	});
	#a = V("button", {
		type: "button",
		class: "secondary-button",
		onclick: () => this.#C()
	});
	#o = V("button", {
		type: "button",
		class: "zap-button",
		onclick: () => this.#w()
	});
	#s = V("option", { value: fu });
	#c = V("select", { name: "wallet" }, this.#s);
	#l = V("a");
	#u = V("div", { class: "pay-row" }, this.#c, this.#l);
	#d = V("p", {
		class: "status",
		role: "status"
	});
	#f;
	#p;
	#m;
	#h;
	#g;
	#_ = 0;
	#v;
	#y;
	element = V("div", { class: "invoice-view" }, this.#r, this.#i, this.#d, this.#o, this.#u, this.#a);
	constructor(e, t, n) {
		this.#f = e, this.#p = t, this.#m = n, this.#i.setAttribute("aria-hidden", "true"), this.#o.textContent = e.browserWallet, this.#l.textContent = e.openWallet, this.#c.append(...pu.map(([e, t]) => V("option", { value: t }, e))), this.#c.setAttribute("aria-label", e.wallet);
		let r = function(e) {
			try {
				return localStorage.getItem(e);
			} catch {
				return null;
			}
		}(i6);
		pu.some(([, e]) => e === r) && (this.#c.value = r), this.#c.addEventListener("change", () => this.#S()), this.#l.addEventListener("click", () => function(e, t) {
			try {
				localStorage.setItem(e, t);
			} catch {}
		}(i6, this.#c.value)), this.#l.addEventListener("pointerenter", () => this.#S()), this.#l.addEventListener("focus", () => {
			this.#S(), this.#l.hidden && this.#o.focus();
		});
	}
	show(e) {
		this.#b(), this.#h = e, this.#x();
		let t = e.msats / 1e3;
		this.#e.textContent = fo(t), this.#t.textContent = ` ${po(t)}`, this.#r.className = ["card due", ...du(t, this.#p)].join(" "), this.#n.textContent = this.#f.payTo(e.payee), this.#i.replaceChildren(function(e) {
			let { data: t, size: n } = function(e, t) {
				let { ecc: n = "L", boostEcc: r = !1, minVersion: i = 1, maxVersion: a = 40, maskPattern: o = -1, border: s = 1 } = t || {}, c = typeof e == "string" ? e === "" ? [] : p3(e) ? [function(e) {
					if (!p3(e)) throw RangeError("String contains non-numeric characters");
					let t = [];
					for (let n = 0; n < e.length;) {
						let r = Math.min(e.length - n, 3);
						a3(Number.parseInt(e.substring(n, n + r), 10), r * 3 + 1, t), n += r;
					}
					return new s3(c3, e.length, t);
				}(e)] : m3(e) ? [function(e) {
					if (!m3(e)) throw RangeError("String contains unencodable characters in alphanumeric mode");
					let t = [], n = 0;
					for (; n + 2 <= e.length; n += 2) {
						let r = p4.indexOf(e.charAt(n)) * 45;
						r += p4.indexOf(e.charAt(n + 1)), a3(r, 11, t);
					}
					return n < e.length && a3(p4.indexOf(e.charAt(n)), 6, t), new s3(l3, e.length, t);
				}(e)] : [f3(function(e) {
					e = encodeURI(e);
					let t = [];
					for (let n = 0; n < e.length; n++) e.charAt(n) === "%" ? (t.push(Number.parseInt(e.substring(n + 1, n + 3), 16)), n += 2) : t.push(e.charCodeAt(n));
					return t;
				}(e))] : Array.isArray(e) ? [f3(e)] : void 0;
				if (!c) throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);
				let l = n6(c, u4[n], i, a, o, r), u = r6({
					version: l.version,
					maskPattern: l.mask,
					size: l.size,
					data: l.modules,
					types: l.types
				}, s);
				return t?.invert && (u.data = u.data.map((e) => e.map((e) => !e))), t?.onEncoded?.(u), u;
			}(e, { border: 2 }), r = t.flatMap((e, t) => e.map((e, n) => e ? `M${n} ${t}h1v1h-1z` : "")).join(""), i = "http://www.w3.org/2000/svg", a = document.createElementNS(i, "svg");
			a.setAttribute("viewBox", `0 0 ${n} ${n}`), a.setAttribute("shape-rendering", "crispEdges");
			let o = document.createElementNS(i, "path");
			return o.setAttribute("d", r), a.append(o), a;
		}(`lightning:${e.bolt11}`.toUpperCase())), this.#a.textContent = this.#f.copy, this.#d.textContent = this.#f.waiting, this.#S();
	}
	refresh() {
		this.#h && this.#u.hidden && this.#o.hidden && window.webln && (this.#v = setTimeout(() => {
			this.#v = void 0, this.#x();
		}, a6), this.#x(), this.#S());
	}
	clear() {
		this.#b(), this.#h = void 0;
	}
	#b() {
		clearTimeout(this.#v), clearTimeout(this.#y), this.#v = void 0;
	}
	#x() {
		let e = this.#g !== void 0 && this.#g === this.#h;
		this.#o.disabled = e || this.#_ > 0 || this.#v !== void 0;
	}
	#S() {
		let e = !!window.webln, t = matchMedia("(any-pointer: coarse)").matches;
		this.#o.hidden = !e, this.#u.hidden = !t, this.#a.className = t || e ? "secondary-button" : "zap-button", this.#s.textContent = e ? this.#f.otherWallet : this.#f.defaultWallet, this.#l.hidden = e && this.#c.value === fu, this.#l.className = e ? "secondary-button" : "zap-button", this.#l.href = this.#c.value + (this.#h?.bolt11 ?? "");
	}
	async #C() {
		let e = this.#h, t;
		if (e) {
			try {
				await navigator.clipboard.writeText(e.bolt11), t = this.#f.copied;
			} catch {
				t = this.#f.copyFailed;
			}
			e === this.#h && (this.#a.textContent = t, clearTimeout(this.#y), this.#y = setTimeout(() => this.#a.textContent = this.#f.copy, 2e3));
		}
	}
	async #w() {
		let { webln: e } = window, t = this.#h;
		if (e && t) {
			this.#g = t, this.#x(), this.#d.textContent = this.#f.waiting;
			try {
				if (await e.enable(), t !== this.#h) return;
				this.#_++;
				try {
					await e.sendPayment(t.bolt11);
				} finally {
					this.#_--;
				}
				t === this.#h && this.#m();
			} catch {
				t === this.#h && (this.#d.textContent = this.#f.browserWalletFailed);
			} finally {
				this.#g === t && (this.#g = void 0), this.#x();
			}
		}
	}
}, s6 = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, c6 = function({ ttlMs: e = 3e5, timeoutMs: t = 5e3 } = {}) {
	let n = /* @__PURE__ */ new Map();
	return async (r, i) => {
		let a = r?.match(s6);
		if (!a) return;
		let [o, s = "_", c] = a, l = `https://${c}/.well-known/nostr.json?name=${encodeURIComponent(s)}`, u = n.get(l);
		if (!u || u.expiresAt <= Date.now()) {
			let r = {
				pubkey: l6(l, s, t),
				expiresAt: 1 / 0
			};
			n.set(l, r), r.pubkey.then((t) => {
				t === void 0 ? n.delete(l) : r.expiresAt = Date.now() + e;
			}), u = r;
		}
		return await u.pubkey === i ? o.replace(/^_@/, "@") : void 0;
	};
}();
async function l6(e, t, n) {
	try {
		let r = await fetch(e, {
			redirect: "manual",
			credentials: "omit",
			signal: AbortSignal.timeout(n)
		});
		if (r.status !== 200) return;
		let { names: i } = await r.json(), a = i[t];
		return typeof a == "string" ? a : void 0;
	} catch {}
}
var u6 = "data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><path fill=\"%23b9bcc2\" d=\"M0 0h48v48H0z\"/><circle cx=\"24\" cy=\"19\" r=\"8\" fill=\"%23fff\"/><path d=\"M8 48c0-13 8-19 16-19s16 6 16 19z\" fill=\"%23fff\"/></svg>%0A";
function d6(e) {
	let t = V("img", {
		class: "avatar",
		src: u6,
		alt: "",
		width: e,
		height: e,
		loading: "lazy",
		referrerPolicy: "no-referrer"
	});
	return t.addEventListener("error", () => {
		t.src !== u6 && (t.src = u6);
	}), t;
}
function f6(e, t) {
	e.src = go(t) ?? u6;
}
var p6 = class {
	receipt;
	element;
	#e;
	#t;
	constructor(e, t) {
		this.receipt = e, this.#e = t;
		let { sender: n, comment: r, msats: i, createdAt: a } = e, o = mo(i), { text: s, language: c } = t, l = d6(44), u = n ? function(e, t) {
			return V("a", {
				href: e,
				target: "_blank",
				rel: "noopener noreferrer"
			}, t);
		}(m6(n), l) : l, d = V(n ? "a" : "span", { class: "sender-name" }), f = V("span", { class: "sender-id" });
		n ? (u.tabIndex = -1, u.setAttribute("aria-hidden", "true"), Object.assign(d, {
			href: m6(n),
			target: "_blank",
			rel: "noopener noreferrer"
		}), this.#r(n, l, d, f)) : d.textContent = s.anonymousSender;
		let p = /* @__PURE__ */ new Date(a * 1e3), m = V("time", {
			dateTime: p.toISOString(),
			title: p.toLocaleString()
		}, function(e, t) {
			let n = Math.max(0, Date.now() / 1e3 - e), [r, i] = ho.find(([, e]) => n >= e) ?? ["second", 1];
			return new Intl.RelativeTimeFormat(t, {
				style: "short",
				numeric: "auto"
			}).format(r === "second" ? 0 : -Math.floor(n / i), r);
		}(a, c));
		this.#t = V("span", {
			class: "unverified",
			title: s.unverifiedHint,
			hidden: !0
		}, s.unverified), this.element = V("li", { class: "card" }, V("div", { class: "card-top" }, V("div", { class: "from" }, u, V("div", { class: "sender" }, d, V("div", { class: "sender-details" }, m, this.#t, f))), V("div", { class: "amount" }, V("span", { class: "number" }, o), V("small", {}, ` ${po(o)}`))), r ? V("p", { class: "comment" }, r) : void 0, this.#n());
	}
	setVerified(e) {
		this.#t.hidden = e !== !1, this.element.className = [
			"card",
			...e ? du(this.receipt.msats / 1e3, this.#e.amountColors) : [],
			...e === !1 ? ["is-unverified"] : []
		].join(" ");
	}
	#n() {
		let { references: e, text: t } = this.#e, n = this.receipt.zappedAddress ?? this.receipt.zappedEventId;
		if (!e || !n) return;
		let r = V("span", {}, t.openPost), i = V("a", {
			class: "reference",
			target: "_blank",
			rel: "noopener noreferrer"
		}, r4("arrow-turn", "M5 4v11h13m-5-5 5 5-5 5", !0), r), a = ({ text: e, url: t }) => {
			i.href = t, r.textContent = e;
		}, o = function(e) {
			let [t, n, ...r] = e.split(":");
			try {
				return `https://njump.me/${n ? _l({
					kind: Number(t),
					pubkey: n,
					identifier: r.join(":")
				}) : gl({ id: e })}`;
			} catch {}
		}(n);
		return o && (i.href = o), e.watch(n, a), i;
	}
	#r(e, t, n, r) {
		let { profiles: i, relays: a, signal: o, text: s, checkNames: c } = this.#e;
		n.classList.add("skeleton"), n.textContent = "...";
		let l = (t) => {
			n.classList.remove("skeleton"), n.textContent = t ?? s.nameless, n.title = t ?? "", t || (r.textContent = s2(ml(e)));
		}, u, d, f = i.watch(e, (n) => {
			let { nip05: i } = n;
			i !== u && (d = void 0), r.textContent = "", l(n.name), d && (r.textContent = d), f6(t, n.picture), c && i !== u && (u = i, c6(i, e).then((e) => {
				o.aborted || i !== u || (e ? r.textContent = d = e : u = void 0);
			}));
		});
		o.addEventListener("abort", f), i.load(e, a, {
			fast: !0,
			preferRelays: a.length > 0
		}).then(() => {
			i.get(e) || l(void 0);
		});
	}
}, m6 = (e) => {
	var t;
	return `https://njump.me/${t = { pubkey: e }, hl("nprofile", eu({
		0: [tc(t.pubkey)],
		1: (t.relays || []).map((e) => ul.encode(e))
	}))}`;
}, h6 = "http://www.w3.org/2000/svg";
function g6(e, t, ...n) {
	let r = document.createElementNS(h6, e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
var _6 = (e) => g6("circle", {
	cx: e,
	cy: "32",
	r: "2.5"
});
function eb() {
	return g6("svg", {
		class: "waiting-bolt",
		viewBox: "11 8 45 54",
		"aria-hidden": "true"
	}, g6("path", {
		class: "body",
		d: "M35 14 17 36h14l-3 20 22-26H35z"
	}), g6("g", { class: "face" }, g6("g", { class: "eyes" }, _6("28"), _6("39")), g6("path", {
		class: "mouth",
		d: "M31.5 36.5q2 2 4 0"
	})));
}
function tb({ empty: [e, t] }) {
	return [V("div", {}, e), V("div", { class: "invitation" }, t)];
}
var nb = class {
	#e;
	#t = [];
	#n = V("li", { class: "list-end" });
	#r;
	#i;
	#a = "";
	#o = !1;
	#s = !1;
	element = V("ul", {
		class: "cards dialog-list",
		tabIndex: 0
	}, this.#n);
	constructor(e) {
		this.#e = e, this.element.setAttribute("aria-label", e.text.received), this.element.setAttribute("role", "list"), this.#r = new IntersectionObserver((e) => {
			e.some((e) => e.isIntersecting) && this.#l();
		}, {
			root: this.element,
			rootMargin: "400px"
		}), e.signal.addEventListener("abort", () => this.#r.disconnect());
	}
	start(e) {
		e?.seeded ? e.isDone ? this.#u(this.#t.length === 0 ? "empty" : "nothing") : this.#r.observe(this.#n) : this.#l();
	}
	resume() {
		this.#o ? this.#s = !0 : this.#l();
	}
	add(e) {
		let t = new p6(e, this.#e), n = this.#t.findIndex(({ receipt: t }) => t.createdAt < e.createdAt);
		n === -1 && (n = this.#t.length), this.element.insertBefore(t.element, this.#t[n]?.element ?? this.#n), this.#t.splice(n, 0, t), this.#c(t), this.#n.classList.contains("empty") && this.#u("nothing");
	}
	setPayee(e) {
		this.#i = e, this.#t.forEach((e) => this.#c(e));
	}
	#c(e) {
		let t = this.#i;
		e.setVerified(t === void 0 ? void 0 : t !== null && u1(e.receipt, t));
	}
	highlight(e) {
		let t = this.#t.find(({ receipt: { id: t } }) => t === e.id);
		t && (t.element.classList.add("just-arrived"), t.element.scrollIntoView({ block: "nearest" }));
	}
	async #l() {
		if (this.#o) return;
		this.#o = !0, this.#s = !1, this.#r.unobserve(this.#n), this.#u("loading");
		let e = await this.#e.feed.loadMore().catch((e) => (this.#a = n_(e, this.#e.text), "failed"));
		if (this.#o = !1, !this.#e.signal.aborted) {
			if (this.#s) return this.#l();
			(e === "more" || e === "end") && this.#e.onPageLoaded?.(e), e === "more" ? this.#r.observe(this.#n) : e === "unreachable" ? this.#u("unreachable") : e === "failed" ? this.#u("failed") : this.#u(this.#t.length === 0 ? "empty" : "nothing");
		}
	}
	#u(e) {
		let { text: t } = this.#e;
		this.#n.className = `list-end ${e}`, this.#n.hidden = e === "nothing", this.element.classList.toggle("is-empty", e === "empty");
		let n = {
			loading: [V("div", {
				class: "loading-spinner",
				role: "img",
				label: t.loading
			})],
			nothing: [],
			failed: [V("div", { role: "alert" }, this.#a)],
			empty: [eb(), ...tb(t)],
			unreachable: [V("div", { role: "alert" }, t.unreachable), V("button", {
				type: "button",
				class: "secondary-button",
				onclick: () => {
					this.#l();
				}
			}, t.retry)]
		};
		this.#n.replaceChildren(...n[e]);
	}
}, rb = class {
	#e;
	#t = V("span", {});
	#n = V("small", {}, "sats");
	input = V("input", {
		type: "text",
		name: "amount",
		inputMode: "numeric",
		autocomplete: "off",
		maxLength: 14
	});
	element;
	constructor(e, t) {
		this.#e = t;
		let { input: n } = this;
		n.setAttribute("aria-label", e), this.#t.setAttribute("aria-hidden", "true"), this.element = V("label", { class: "sats" }, V("span", { class: "typed" }, this.#t, n), this.#n), n.addEventListener("input", (e) => {
			e.isComposing || this.#r(), this.#i(), t();
		}), n.addEventListener("compositionend", () => {
			this.#r(), this.#i(), t();
		});
	}
	get sats() {
		return function(e) {
			let t = e.normalize("NFKC").replaceAll(uo, "").replace(/\s/g, "");
			return /^\d+$/.test(t) ? Number(t) : NaN;
		}(this.input.value);
	}
	set sats(e) {
		this.input.value = fo(e), this.#i(), this.#e();
	}
	#r() {
		let { input: e } = this, { sats: t } = this;
		if (Number.isNaN(t)) return;
		let n = (e.value.slice(e.selectionEnd ?? e.value.length).normalize("NFKC").match(/\d/g) ?? []).length, r = fo(t);
		if (r === e.value) return;
		let i = r.length;
		for (let e = n; e > 0 && i > 0; i--) /\d/.test(r[i - 1]) && e--;
		e.value = r, e.setSelectionRange(i, i);
	}
	#i() {
		this.#t.textContent = this.input.value, this.#n.textContent = po(this.sats), this.element.classList.toggle("is-long", this.input.value.length > 7);
	}
}, ib = 8, ab = (e) => e >= 1e3 ? `${e / 1e3}k` : String(e), ob = class {
	#e;
	#t;
	#n;
	#r = V("span", { class: "knob" });
	element;
	constructor(e, t, n) {
		this.#e = n, this.#t = t, this.#n = su.map((e) => {
			let t = V("input", {
				type: "radio",
				name: "scale",
				value: String(e),
				label: `${fo(e)} ${po(e)}`
			});
			return t.addEventListener("change", () => n(e)), t;
		}), this.element = V("fieldset", { class: "scale" }, V("legend", { class: "said" }, e), ...this.#n.map((e, t) => V("label", { class: `stop ${this.#i(su[t])}` }, e, V("span", {}, ab(su[t])))), this.#r), this.element.style.setProperty("--stops", String(su.length)), this.#a();
	}
	show(e) {
		this.#n.forEach((t, n) => t.checked = su[n] === e), this.#r.hidden = !(e > 0), !this.#r.hidden && (this.#r.className = `knob ${this.#i(e)}`, this.#r.style.setProperty("--at", String(function(e) {
			let t = su.findIndex((t) => e < t);
			if (t === 0) return 0;
			if (t === -1) return su.length - 1;
			let [n, r] = [su[t - 1], su[t]];
			return t - 1 + Math.log(e / n) / Math.log(r / n);
		}(e))));
	}
	#i(e) {
		return this.#t && lu.find(([t]) => e >= t)?.[1] || "";
	}
	#a() {
		let { element: e } = this, t, n = !1;
		e.addEventListener("pointerdown", (e) => {
			t = e.isPrimary && e.button === 0 ? e.clientX : void 0, n = !1;
		}), e.addEventListener("pointermove", (r) => {
			if (t === void 0 || !r.isPrimary) return;
			if (r.buttons === 0) return void (t = void 0);
			if (!n && Math.abs(r.clientX - t) < ib) return;
			n = !0, e.setPointerCapture(r.pointerId);
			let { left: i, width: a } = e.getBoundingClientRect(), o = Math.floor((r.clientX - i) / a * su.length), s = su[Math.min(Math.max(o, 0), su.length - 1)];
			this.#n[su.indexOf(s)].checked || this.#e(s);
		});
		for (let r of ["pointerup", "pointercancel"]) e.addEventListener(r, () => {
			t = void 0, setTimeout(() => n = !1);
		});
		e.addEventListener("click", (e) => {
			n && e.detail > 0 && e.preventDefault();
		}, { capture: !0 });
	}
}, sb = 3e4, cb, lb = class {
	#e;
	#t = d6(36);
	#n = V("b", {
		class: "sender-name",
		tabIndex: -1
	});
	#r = V("span", { class: "sender-hint" });
	#i = V("button", {
		type: "button",
		class: "show-me",
		onclick: () => {
			this.#h();
		}
	});
	element;
	#a = !0;
	#o = !1;
	#s = !1;
	#c;
	#l;
	#u = !1;
	#d;
	#f;
	constructor(e) {
		this.#e = e, this.element = V("div", { class: "you" }, this.#t, V("div", { class: "sender" }, this.#n, this.#r), this.#i), e.signal.addEventListener("abort", () => this.#d?.()), this.#v();
	}
	update(e) {
		let t = this.#e.account(), n = t ? t.pubkey : this.#e.allowExtension ? cb : void 0, r = this.#e.allowExtension && !!window.nostr?.getPublicKey;
		e === this.#a && r === this.#o && n === this.#l || (this.#a = e, this.#o = r, n !== this.#l && this.#p(n), this.#v());
	}
	showExtension(e) {
		cb = e, this.update(this.#a);
	}
	#p(e) {
		let { profiles: t, relays: n, signal: r } = this.#e;
		this.#l = e, this.#d?.(), this.#d = void 0, e && !r.aborted && (this.#u = !0, this.#d = t.watch(e, () => this.#v()), t.load(e, n, {
			fast: !0,
			preferRelays: n.length > 0
		}).then(() => {
			e === this.#l && (this.#u = !1, this.#v());
		}));
	}
	get #m() {
		let e = this.#o || !!this.#e.account();
		if (!(this.#a && e)) return this.#l ? this.#e.logIn ? "change" : void 0 : this.#o ? "showName" : this.#e.logIn ? "logIn" : void 0;
	}
	async #h() {
		let e = this.#m;
		if (!(this.#s || !e)) {
			this.#_(!0);
			try {
				await (e === "showName" ? this.#g() : this.#e.logIn()), this.#c = void 0;
			} catch {
				this.#c = e;
			}
			this.#_(!1), this.#v();
		}
	}
	async #g() {
		let e = async () => {
			let e = await window.nostr.getPublicKey();
			if (!/^[0-9a-f]{64}$/.test(e)) throw Error("no public key");
			if (cb) return;
			let t = this.#i.getRootNode().activeElement === this.#i;
			this.showExtension(e), t && this.#n.focus();
		}, t = new Promise((e, t) => setTimeout(t, sb));
		await Promise.race([e(), t]);
	}
	#_(e) {
		this.#s = e, this.#i.setAttribute("aria-disabled", String(e));
	}
	#v() {
		let { text: e, profiles: t } = this.#e, n = this.#a ? void 0 : this.#l, r = n ? t.get(n) : void 0, i = n !== void 0 && !r && this.#u, a = this.#m, o = this.#a ? e.anonymousSender : e.you;
		this.#n.textContent = i ? "..." : n ? r?.name ?? e.nameless : o, this.#n.title = r?.name ?? "", this.#n.classList.toggle("skeleton", i), this.#r.textContent = n && !r?.name ? s2(ml(n)) : a === "showName" ? e.extensionAccount : e.preview;
		let s = a === "logIn";
		this.#r.hidden = s, this.element.classList.toggle("is-nobody", s), this.#i.hidden = !a;
		let c = a !== void 0 && a === this.#c;
		this.#i.textContent = a ? c ? e.retry : e[a] : "", a === "change" && !c ? this.#i.setAttribute("aria-label", e.changeAccount) : this.#i.removeAttribute("aria-label"), r?.picture !== this.#f && (this.#f = r?.picture, f6(this.#t, r?.picture));
	}
}, ub = class {
	#e;
	#t;
	#n = d6(40);
	#r = V("a", {
		class: "recipient-name skeleton",
		target: "_blank",
		rel: "noopener noreferrer"
	}, "...");
	#i = V("div", { class: "recipient-address" });
	recipient;
	#a;
	#o;
	#s = V("textarea", {
		class: "comment",
		name: "comment",
		rows: 2,
		maxLength: 300
	});
	#c;
	#l;
	#u = V("input", {
		type: "checkbox",
		name: "anonymous"
	});
	#d = V("label", {
		class: "check",
		hidden: !0
	}, this.#u);
	#f = V("input", {
		type: "checkbox",
		name: "confirm"
	});
	#p = V("div", {
		class: "consent",
		hidden: !0
	});
	#m;
	#h = V("p", {
		class: "error",
		role: "alert"
	});
	#g = V("span");
	#_ = V("button", {
		type: "submit",
		class: "zap-button wide",
		disabled: !0
	}, i4(), this.#g);
	#v = V("p", { hidden: !0 });
	#y = V("p", { role: "status" });
	#b;
	#x = !1;
	#S;
	#C;
	#w = !1;
	#T;
	#E = !1;
	#D = !1;
	element;
	constructor(e) {
		this.#e = e;
		let t = this.#t = e.text;
		this.recipient = V("div", { class: "recipient" }, this.#n, V("div", {}, V("small", {}, t.sendTo), this.#r, this.#i)), this.#o = new rb(t.amount, () => this.#N()), this.#l = new ob(t.pickAmount, e.amountColors, (e) => {
			this.#D = !0, this.#o.sats = e;
		}), this.#s.placeholder = t.comment, this.#s.setAttribute("aria-label", t.comment), this.#a = new lb({
			...e,
			logIn: e.logIn ? () => this.#k() : void 0
		}), this.#c = V("div", { class: "card draft" }, V("div", { class: "card-top" }, this.#a.element, this.#o.element), this.#s), this.#d.append(t.anonymous), this.#u.checked = e.anonymous, this.#u.addEventListener("change", () => this.#N()), this.#f.addEventListener("change", () => this.#N()), this.#s.addEventListener("input", () => this.#M()), this.#m = V("div", { class: "fields" }, this.#c, this.#l.element, this.#d, this.#p), this.element = V("form", {
			class: "send-view",
			noValidate: !0
		}, e.about, this.#m, this.#h, this.#_, V("button", {
			type: "button",
			class: "wide list-button",
			onclick: () => e.onList()
		}, t.seeReceived), V("div", { class: "fine" }, this.#v, this.#y)), this.element.addEventListener("input", () => this.#D = !0), this.element.addEventListener("submit", (e) => {
			e.preventDefault(), this.#O();
		}), this.#o.sats = cu, this.refresh();
	}
	async #O() {
		if (this.#_.disabled) return;
		let e = this.#A();
		e && (this.#w = !0, this.#h.textContent = "", this.#N(), await this.#e.onSubmit(e), this.#w = !1, this.#T = void 0, this.#N(), this.#h.textContent && this.#_.focus());
	}
	async #k() {
		if (!this.#e.logIn) return;
		let e = this.#e.account()?.pubkey;
		await this.#e.logIn();
		let t = this.#e.account()?.pubkey;
		t && t !== e && !this.#w && (this.#u.checked = !1), this.refresh(), this.#N();
	}
	refresh() {
		if (this.#w) return;
		let e = !!(this.#e.account() ?? (this.#e.allowExtension && window.nostr));
		e === this.#E ? this.#a.update(this.#j) : (this.#E = e, e && this.#D && (this.#u.checked = !0), this.#d.hidden = !e, this.#N());
	}
	showProgress(e) {
		this.#T = e, this.#N();
	}
	showExtension(e) {
		this.#a.showExtension(e);
	}
	reset() {
		this.#o.sats = cu, this.#s.value = "", this.#s.style.height = "", this.#D = !1;
	}
	setRecipient(e) {
		this.#C = e, this.#r.href = `https://njump.me/${e}`;
	}
	setProfile(e) {
		this.#r.classList.remove("skeleton"), this.#r.textContent = e.name ?? this.#t.nameless, this.#r.title = e.name ?? "", f6(this.#n, e.picture);
	}
	setProvider(e) {
		this.#S = e, this.#i.textContent = e?.label ?? "", e && (this.#h.textContent = ""), this.#N();
	}
	showSplit(e) {
		this.#v.textContent = this.#t.split(e), this.#v.hidden = !1;
	}
	awaitCheck() {
		this.#x = !0, this.#N();
	}
	setDoubt(e) {
		let { doubts: t, confirmContact: n } = this.#t;
		if (this.#x = !1, e !== this.#b && (this.#f.checked = !1), this.#b = e, this.#p.hidden = !e, e) {
			let r = V("label", { class: "check" }, this.#f, n);
			this.#p.replaceChildren(V("p", {}, t[e]), r);
		}
		this.#N();
	}
	focus() {
		return window.matchMedia("(hover: hover) and (pointer: fine)").matches ? (this.#o.input.select(), this.#o.input.focus(), !0) : !1;
	}
	showError(e) {
		this.#r.classList.remove("skeleton"), this.#r.textContent === "..." && (this.#r.textContent = this.#C ? this.#t.nameless : ""), !this.#S && this.#C && (this.#i.textContent = s2(this.#C)), this.#h.textContent = e;
	}
	clearError() {
		this.#h.textContent = "";
	}
	#A() {
		let { sats: e } = this.#o, { minMsats: t, maxMsats: n } = this.#S ?? {
			minMsats: 1e3,
			maxMsats: 1 / 0
		};
		if (!Number.isInteger(e) || !Number.isSafeInteger(e * 1e3) || e < 1) this.showError(this.#t.wholeSats);
		else if (e * 1e3 < t || e * 1e3 > n) {
			let e = fo(Math.ceil(t / 1e3)), r = fo(Math.floor(n / 1e3));
			this.showError(this.#t.range(e, r));
		} else return {
			msats: e * 1e3,
			comment: this.#s.value.trim(),
			anonymous: this.#j
		};
	}
	get #j() {
		return !this.#E || this.#u.checked;
	}
	#M() {
		this.#s.clientWidth !== 0 && (this.#s.style.height = "auto", this.#s.style.height = `${this.#s.scrollHeight}px`);
	}
	#N() {
		let { sats: e } = this.#o;
		this.#l.show(e), this.#c.className = ["card draft", ...du(e, this.#e.amountColors)].join(" "), this.#M();
		let t = !this.#p.hidden && !this.#f.checked;
		this.#_.disabled = this.#w || !this.#S || this.#x || t, this.#_.classList.toggle("busy", this.#w), this.#m.inert = this.#w;
		let { gettingInvoice: n, checkingRecipient: r, zapAmount: i, zap: a, publicNamed: o, publicAnonymous: s } = this.#t;
		this.#a.update(this.#j);
		let c = this.#j ? s : o;
		this.#y.textContent !== c && (this.#y.textContent = c);
		let l = e > 0 ? i(fo(e)) : a, u = this.#x && this.#S !== void 0;
		this.#g.textContent = this.#w ? this.#T ?? n : u ? r : l;
	}
}, db = /^[0-9a-f]{64}$/i, fb, pb = class {
	#e = new AbortController();
	#t = V("div");
	#n;
	#r = V("button", {
		type: "button",
		class: "back-button"
	}, r4("arrow-left", "M20 12H5m7-7-7 7 7 7", !0));
	#i = V("button", {
		type: "button",
		class: "zap-button wide"
	}, i4());
	#a = V("h2", { id: "title" });
	#o = V("p", {
		class: "notice",
		role: "status"
	});
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p;
	#m;
	#h;
	#g;
	#_;
	#v;
	#y;
	#b;
	#x;
	#S;
	#C;
	#w;
	#T = 0;
	#E;
	#D;
	#O = !1;
	#k;
	#A;
	constructor(e, { place: t = document.body, onReceipt: n } = {}) {
		let r = this.#f = e.to ? i2(e.to) : void 0, i = t2(e.target);
		if (e.signer && typeof e.signer.signEvent != "function") throw Error("Invalid signer");
		let a = e.signer?.pubkey;
		if (a !== void 0 && !db.test(a)) throw Error("Invalid signer pubkey");
		let { client: o, profiles: s, cache: c } = oy(), { signal: l } = this.#e, u = gg(e.lang), d = this.#l = _g(u), f = e.theme ?? t4(t);
		fb?.close(), this.#b = e.signer ? {
			pubkey: a?.toLowerCase(),
			signEvent: (t) => e.signer.signEvent(t)
		} : void 0, this.#x = !this.#b && e.login !== !1;
		let p = this.#x ? uy ??= new ly() : void 0;
		p && (p.look = {
			language: u,
			theme: f
		});
		let m = function(e, t) {
			if (!/^wss?:/i.test(e.trim()) || t) try {
				return py(e, t);
			} catch {}
		}(e.target, r), h = n2(e.target, r), g = sv(e.relays ?? []);
		this.#u = g.length > 0 ? g : au, this.#d = m ? nd(m.receiptFilter, g, r) : void 0;
		let _ = this.#d ? c.getFeed(this.#d, 3e5) : void 0;
		this.#k = _, this.#A = this.#u.some((e) => !_?.relays.includes(e)), this.#m = new _1(o, this.#u, l);
		let v = e.amountColors ?? !0;
		this.#h = new h1(o, h, this.#u, (e) => {
			this.#V(e), n?.(e);
		}, _);
		let y = i.type === "profile" ? new d2(o, this.#u, l, c) : void 0;
		this.#_ = new nb({
			feed: this.#h,
			profiles: s,
			relays: g,
			references: y,
			checkNames: !0,
			amountColors: v,
			text: d,
			language: u,
			signal: l,
			onPageLoaded: () => this.#L()
		}), this.#v = new ub({
			text: d,
			anonymous: e.anonymous ?? !1,
			amountColors: v,
			profiles: s,
			relays: g,
			signal: l,
			account: () => this.#z(),
			allowExtension: !this.#b,
			logIn: p ? () => p.open((this.#D = new AbortController()).signal) : void 0,
			onSubmit: (e) => this.#B(e),
			onList: () => this.#N("list"),
			about: this.#j(e.heading, i, r !== void 0)
		});
		let b = e.signer?.getPublicKey;
		if (this.#b && !this.#b.pubkey && b) {
			let t = this.#b;
			Promise.resolve().then(() => b.call(e.signer)).then((e) => {
				l.aborted || t.pubkey || typeof e != "string" || !db.test(e) || (t.pubkey = e.toLowerCase(), this.#v.refresh());
			}, () => {});
		}
		r && i.type === "relay" && this.#v.awaitCheck(), this.#y = new o6(d, v, () => {
			this.#P("list"), this.#v.reset(), this.#I(d.sent), this.#H();
		});
		let { profile: x } = e, S = x?.kind === 0 && s.offer(x);
		this.#g = new c2({
			client: o,
			profiles: s,
			cache: c,
			target: h,
			event: e.event,
			profileId: S ? x.id : void 0,
			pubkey: r,
			relays: g,
			force: !0,
			signal: l,
			listener: {
				onPubkey: (e) => {
					this.#p = e, this.#v.setRecipient(ml(e));
				},
				onProfile: (e) => this.#v.setProfile(e),
				onProvider: (e, t) => {
					this.#v.setProvider(e), this.#_.setPayee(e && {
						pubkey: t,
						signer: e.nostrPubkey
					}), e && this.#L();
				},
				onRelayList: (e, t) => {
					if (g.length > 0) return;
					let n = ey(e);
					this.#m.setInbox(t, n), this.#h.addRelays(n) && (this.#O ? this.#_.resume() : this.#A = !0), y?.addRelays(_v(e));
				},
				onSplit: (e) => this.#v.showSplit(e),
				onDoubt: (e) => this.#v.setDoubt(e),
				onError: (e) => {
					this.#v.setProvider(void 0), this.#v.showError(n_(e, d)), this.#_.setPayee(null);
				}
			}
		}), this.#s = {
			list: V("div", { class: "view" }, this.#_.element, V("div", { class: "footer" }, this.#i)),
			send: V("div", { class: "view" }, this.#v.element),
			invoice: V("div", { class: "view" }, this.#y.element)
		};
		for (let e of Object.values(this.#s)) e.tabIndex = -1;
		let C = d.titleTo(i.label);
		this.#c = {
			list: {
				title: e.heading?.trim() || d.received,
				below: V("p", { class: "zapped" }, mb(i))
			},
			send: {
				title: C,
				isHidden: !0,
				below: this.#v.recipient
			},
			invoice: {
				title: d.payment,
				below: V("p", { class: "zapped" }, C)
			}
		}, this.#n = this.#M(f, u), ts(this.#n, e.color), this.#P(e.view ?? "send"), this.#C = setInterval(() => {
			this.#v.refresh(), this.#y.refresh();
		}, 300), this.#x && l.addEventListener("abort", function(e) {
			return nu.add(e), () => {
				nu.delete(e);
			};
		}(() => this.#v.refresh())), fb = this, document.body.append(this.#t), this.#n.showModal(), this.#H(), this.#s.list.hidden || this.#F();
	}
	close() {
		this.#n.close(), this.#U();
	}
	#j(e, t, n) {
		let r = e?.trim(), i = t.type === "profile" && !n;
		if (r || !i) return V("div", { class: "about" }, r ? V("strong", {}, r) : void 0, i ? void 0 : V("p", { class: "zapped" }, mb(t, this.#l.titleTo(t.label))));
	}
	#M(e, t) {
		let n = V("button", {
			type: "button",
			class: "close-button",
			label: this.#l.close
		}, r4("cross", "m5 5 14 14M19 5 5 19", !0));
		this.#r.setAttribute("aria-label", this.#l.back), this.#i.append(this.#l.zap);
		let r = V("dialog", {
			class: `look dialog ${e}`,
			lang: t
		}, V("header", {}, this.#r, V("div", { class: "heading" }, this.#a, ...Object.values(this.#c).map(({ below: e }) => e)), n), this.#o, ...Object.values(this.#s), V("p", { class: "site-link" }, V("a", {
			href: mu,
			target: "_blank",
			rel: "noopener noreferrer"
		}, "anyzap v1.3.1")));
		r.setAttribute("aria-labelledby", "title"), this.#t.attachShadow({ mode: "open" }).append(V("style", {}, p2 + h2 + m2), r);
		let { signal: i } = this.#e;
		n.addEventListener("click", () => this.close()), this.#r.addEventListener("click", () => this.#N("send")), this.#i.addEventListener("click", () => {
			this.#g.retry() && (this.#m.reset(), this.#v.clearError()), this.#P("send"), this.#H();
		});
		let a = performance.now(), o = !1;
		r.addEventListener("pointerdown", (e) => {
			o = e.target === r && performance.now() - a > 500;
		}), r.addEventListener("click", (e) => {
			e.target === r && o && this.close();
		}), r.addEventListener("close", () => this.#U()), window.addEventListener("popstate", () => this.close(), { signal: i });
		let s = 0;
		return document.addEventListener("visibilitychange", () => {
			document.visibilityState === "hidden" ? s = Date.now() : this.#h.isListening && this.#h.listen({ reconnect: Date.now() - s > 3e3 });
		}, { signal: i }), r;
	}
	#N(e) {
		this.#s.invoice.hidden || this.#R(void 0), this.#T++, this.#E?.abort(), this.#D?.abort(), this.#P(e), this.#H();
	}
	#P(e) {
		for (let [t, n] of Object.entries(this.#s)) n.hidden = t !== e;
		for (let [t, { below: n }] of Object.entries(this.#c)) n.hidden = t !== e;
		let { title: t, isHidden: n } = this.#c[e];
		this.#a.textContent = t, this.#a.className = `dialog-title${n ? " said" : ""}`, this.#n.classList.toggle("is-list", e === "list"), this.#r.hidden = e !== "invoice", e !== "list" && this.#I(""), e !== "invoice" && this.#y.clear(), e === "send" && this.#m.prepare(), e === "list" && this.#n.open && this.#F();
	}
	#F() {
		if (this.#O) return;
		this.#O = !0;
		let e = this.#k;
		for (let t of e?.receipts ?? []) this.#_.add(t);
		let t = e && !this.#A && (e.isDone || e.receipts.length > 0);
		this.#_.start(t ? {
			seeded: !0,
			isDone: e.isDone
		} : void 0), this.#h.isListening || this.#h.listen(e ? { since: Math.floor(e.cachedAt / 1e3) - m1 } : void 0);
	}
	#I(e) {
		this.#o.textContent = e;
	}
	#L() {
		if (!this.#d || !this.#O) return;
		let e = this.#h.snapshot();
		if (!e) return;
		let t = this.#p ?? this.#f;
		oy().cache.setFeed(this.#d, {
			...e,
			recipient: t
		}, e.cachedAt);
	}
	#R(e) {
		this.#S = e, clearInterval(this.#w), e || this.#O ? this.#h.expectFrom(e?.recipient) : this.#h.stopListening(), e && (this.#w = setInterval(() => this.#h.listen(), 1e4));
	}
	#z() {
		return this.#b ?? (this.#x ? ru() : void 0);
	}
	async #B({ msats: e, comment: t, anonymous: n }) {
		let r = ++this.#T;
		this.#D?.abort();
		let i = this.#z(), a = () => r !== this.#T || this.#e.signal.aborted;
		try {
			let { target: r, pubkey: o, provider: s } = await this.#g.settled(), c = await this.#m.relays();
			if (a()) return;
			let l = async (l) => {
				let u = d1({
					target: r,
					recipient: o,
					address: l,
					kind: this.#g.event?.kind ?? r.kind,
					msats: e,
					comment: t,
					relays: c,
					lnurl: s.lnurl
				}), d;
				if (!n && !this.#b && this.#z()?.pubkey !== i?.pubkey) throw new $("notSigned");
				if (n) d = f1(u);
				else {
					this.#v.showProgress(i?.waiting?.());
					let { signal: e } = this.#E = new AbortController(), t = new Promise((t) => e.addEventListener("abort", () => t(void 0)));
					(d = await Promise.race([p1(u, i, e), t])) && !i && this.#v.showExtension(d.pubkey), d && this.#b && !this.#b.pubkey && (this.#b.pubkey = d.pubkey, this.#v.refresh());
				}
				if (d && !a()) return this.#v.showProgress(void 0), r1(s, d, e);
			}, u = !!(r.strictAddress && l_(s)), d;
			try {
				d = await l(u ? r.strictAddress : r.address);
			} catch (e) {
				if (e instanceof $ && e.code === "notAZap" && !u && r.strictAddress && !a()) (d = await l(r.strictAddress)) && u_(s);
				else throw e;
			}
			if (!d || a()) return;
			this.#R({
				bolt11: d.toLowerCase(),
				providerKey: s.nostrPubkey,
				recipient: o
			}), this.#P("invoice"), this.#y.show({
				bolt11: d,
				msats: e,
				payee: s.label
			}), this.#H();
		} catch (e) {
			a() || this.#v.showError(n_(e, this.#l));
		}
	}
	#V(e) {
		this.#d && oy().cache.addReceipt(this.#d, e), this.#_.add(e);
		let t = this.#S;
		if (t && e.invoice === t.bolt11 && e.signer === t.providerKey) {
			if (this.#R(void 0), !this.#s.send.hidden) {
				this.#I(this.#l.arrived);
				return;
			}
			this.#s.invoice.hidden || (this.#P("list"), this.#v.reset()), this.#I(this.#l.arrived), this.#_.highlight(e), this.#H();
		}
	}
	#H() {
		!this.#s.send.hidden && this.#v.focus() || (this.#s.list.hidden ? Object.values(this.#s).find((e) => !e.hidden)?.focus() : this.#_.element.focus());
	}
	#U() {
		this.#e.signal.aborted || (fb === this && (fb = void 0), clearInterval(this.#w), clearInterval(this.#C), this.#y.clear(), this.#e.abort(), this.#E?.abort(), this.#D?.abort(), this.#h.close(), this.#t.remove());
	}
};
function mb({ label: e, link: t }, n = e) {
	return V("a", {
		href: t,
		target: "_blank",
		rel: "noopener noreferrer",
		title: e
	}, n);
}
var hb = "/* The widget in somebody else's page. It takes that page's font and text color. */\n\n:host {\n  display: block;\n}\n\n:host([hidden]) {\n  display: none !important;\n}\n\n.look {\n  font-size: 15px;\n  font-style: normal;\n  font-weight: 400;\n  line-height: 1.4;\n  letter-spacing: normal;\n  text-align: start;\n  text-indent: 0;\n  text-shadow: none;\n  text-transform: none;\n  white-space: normal;\n  word-break: normal;\n\n  /* The page named its look itself, so its text color may not fit. */\n  &.is-named {\n    color: #0f0f0f;\n\n    &.dark {\n      color: #f1f1f2;\n    }\n  }\n}\n\n.theme-sensor {\n  position: absolute;\n  transition: color 1ms;\n}\n\n/* The list */\n\n.list-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 12px;\n  margin-bottom: 12px;\n  overflow-wrap: anywhere;\n\n  & strong {\n    font-size: 18px;\n    font-weight: 900;\n  }\n}\n\n/* As high as two cards, so that the page doesn't move if there is nothing to show after all. */\n.waiting,\n.message,\n.empty {\n  height: 110px;\n}\n\n.waiting {\n  display: grid;\n  gap: 6px;\n\n  & span {\n    border-radius: 6px;\n    background: var(--plain);\n    animation: skeleton 1.6s ease-in-out infinite alternate;\n  }\n}\n\n.message,\n.empty {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  gap: 8px 20px;\n  height: auto;\n  min-height: 110px;\n  padding: 12px 16px;\n  border-radius: 6px;\n  background: var(--plain);\n  font-weight: 700;\n  text-align: center;\n  overflow-wrap: anywhere;\n}\n\n.empty {\n  & .waiting-bolt {\n    /* Somebody may be reading next to it, so it rests after a while. */\n    --loops: 3;\n\n    width: 42px;\n  }\n\n  & .invitation {\n    font-size: 14px;\n    font-weight: 400;\n    opacity: 0.75;\n  }\n}\n\n.list-foot {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n\n  & > * {\n    margin-top: 6px;\n  }\n}\n\n.more {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 44px;\n  padding: 8px 20px;\n  border-radius: 6px;\n  font-size: 14px;\n  font-weight: 700;\n\n  &:hover {\n    background: var(--plain);\n  }\n\n  &.quiet {\n    font-weight: 400;\n    text-decoration: underline;\n  }\n\n  &[aria-disabled=\"true\"] {\n    opacity: 0.65;\n    cursor: progress;\n  }\n}\n\n/* One row */\n\n.row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n\n  & .zap-button {\n    flex-shrink: 0;\n    min-height: 34px;\n    padding: 6px 12px 6px 9px;\n    border-radius: 5px;\n    font-size: 14px;\n  }\n}\n\n/*\n * What doesn't fit wraps to a second line, which is cut off. So the row never pushes the page down.\n * Those in the first line then share the room that is left. If all fit, none is left to share.\n * If one more nearly fits, page-row.ts sets --squeeze, up to 1, to move them closer together.\n */\n.supporters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n  min-width: 0;\n  height: 34px;\n  padding: 0;\n  border-radius: 5px;\n  overflow: hidden;\n  text-align: start;\n}\n\n.is-measuring .chip {\n  flex-grow: 0;\n}\n\n.chip {\n  display: inline-flex;\n  flex-grow: 1;\n  align-items: center;\n  justify-content: center;\n  gap: calc(6px - 3px * var(--squeeze, 0));\n  height: 34px;\n  padding: 0 calc(9px - 5px * var(--squeeze, 0)) 0 calc(5px - 3px * var(--squeeze, 0));\n  border-radius: 5px;\n  background: var(--top, var(--plain));\n  color: var(--on-top, inherit);\n  font-size: 14px;\n  font-weight: 800;\n  white-space: nowrap;\n\n  & .avatar {\n    width: 24px;\n    height: 24px;\n  }\n}\n", gb = (e, t) => e.length === t.length && e.every(({ id: e }, n) => e === t[n]), _b = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = V("ul", {
		class: "cards",
		hidden: !0
	});
	#r = V("div", { class: "waiting" }, V("span"), V("span"));
	#i = V("p", { hidden: !0 });
	#a = V("span");
	#o = r4("chevron-down", "m5 9 7 7 7-7", !0);
	#s = V("button", {
		type: "button",
		class: "more",
		hidden: !0,
		onclick: () => this.#m()
	}, this.#a, this.#o);
	#c;
	#l = V("p", {
		class: "said",
		role: "status"
	});
	element;
	#u = 5;
	#d = [];
	#f;
	#p;
	constructor(e) {
		this.#e = e;
		let { text: t } = e.card;
		this.#n.setAttribute("aria-label", t.received), this.#n.setAttribute("role", "list"), this.#c = V("button", {
			type: "button",
			class: "more quiet",
			hidden: !0,
			onclick: () => e.onOpen()
		}, t.openUnverified), this.element = V("div", {}, this.#n, this.#r, V("div", { class: "list-foot" }, this.#i, this.#s, this.#c), this.#l);
	}
	get limit() {
		return this.#u;
	}
	update(e) {
		this.#f = e;
		let { text: t } = this.#e.card, { verified: n, hasUnverified: r, state: i, failure: a } = e, o = n.slice(0, this.#u);
		gb(o, this.#d) || (this.#h(o), this.#d = o.map(({ id: e }) => e));
		let s = i === "unreachable" || i === "failed", c = i === "unreachable" ? t.unreachable : i === "failed" ? a : "";
		if (this.#n.hidden = o.length === 0, this.#r.hidden = o.length > 0, o.length > 0) this.#r.className !== "" && (this.#r.className = "", this.#r.replaceChildren());
		else if (i === "loading") this.#r.className !== "waiting" && (this.#r.className = "waiting", this.#r.replaceChildren(V("span"), V("span")));
		else if (s || r) {
			let e = s ? c : t.noneVerified;
			(this.#r.className !== "message" || this.#r.textContent !== e) && (this.#r.className = "message", this.#r.replaceChildren(e));
		} else this.#r.className !== "empty" && (this.#r.className = "empty", this.#r.replaceChildren(eb(), V("div", {}, ...tb(t))));
		this.#i.hidden = !s || o.length === 0, this.#i.textContent = this.#i.hidden ? "" : c;
		let l = i === "loading", u = this.#s.matches(":focus"), d = i === "unreachable";
		if (l || (this.#s.hidden = !(d || i === "more" || n.length > o.length)), this.#s.setAttribute("aria-disabled", String(l)), this.#a.textContent = l ? t.loading : d ? t.retry : t.more, this.#o.toggleAttribute("hidden", l || d), this.#c.hidden = !r || !this.#s.hidden && o.length > 0, l || this.#p === void 0) return;
		let f = this.#n.children[this.#p];
		this.#p = void 0, this.#l.textContent = t.showing(o.length), u && this.#s.hidden && (f?.querySelector("a") ?? this.#c).focus();
	}
	#m() {
		let e = this.#f;
		if (!e || e.state === "loading") return;
		this.#p = this.#n.childElementCount;
		let { verified: t, state: n } = e;
		if (n === "unreachable") return this.#e.onMore();
		this.#u = Math.min(this.#u, t.length) + 10, t.length > this.#u || n === "end" ? this.update(e) : this.#e.onMore();
	}
	#h(e) {
		let t = e.map((e) => this.#t.get(e.id) ?? this.#g(e));
		for (let [e, { element: n }] of t.entries()) {
			let t = this.#n.children[e];
			t !== n && this.#n.insertBefore(n, t ?? null);
		}
		for (; this.#n.childElementCount > t.length;) this.#n.lastElementChild.remove();
	}
	#g(e) {
		let t = new p6(e, this.#e.card);
		return t.setVerified(!0), this.#t.set(e.id, t), t;
	}
}, e8 = 11, t8 = class {
	limit = 10;
	element;
	#e;
	#t = /* @__PURE__ */ new Map();
	#n;
	#r = [];
	#i = !1;
	#a = 0;
	constructor(e, t) {
		this.#e = e, this.#n = V("span", { class: "said" }, e.text.openList), this.element = V("button", {
			type: "button",
			class: "supporters",
			hidden: !0,
			onclick: t
		});
		let n = new ResizeObserver(() => {
			cancelAnimationFrame(this.#a), this.#a = requestAnimationFrame(() => this.#o());
		});
		n.observe(this.element), e.signal.addEventListener("abort", () => {
			n.disconnect(), cancelAnimationFrame(this.#a);
		});
	}
	update({ verified: e }) {
		let t = e.slice(0, this.limit);
		gb(t, this.#r) || (this.#r = t.map(({ id: e }) => e), this.element.replaceChildren(...t.map((e) => this.#s(e)), this.#n)), this.element.hidden = e.length === 0, this.#o(), !this.#i && !this.element.hidden && (this.#i = !0, document.fonts.ready.then(() => this.#o()));
	}
	#o() {
		let { element: e } = this;
		e.style.removeProperty("--squeeze"), e.classList.add("is-measuring");
		let t = getComputedStyle(e), n = parseFloat(t.width), r = parseFloat(t.columnGap), i = -r, a = 0, o = 0;
		for (let t of e.querySelectorAll(".chip")) {
			i += r + parseFloat(getComputedStyle(t).width), a++;
			let e = i + .5 - n;
			if (e > .5) {
				e <= a * e8 && (o = e / (a * e8));
				break;
			}
		}
		e.classList.remove("is-measuring"), o && e.style.setProperty("--squeeze", String(o));
	}
	#s({ id: e, sender: t, msats: n }) {
		let r = this.#t.get(e);
		if (r) return r;
		let { profiles: i, relays: a, amountColors: o, text: s, signal: c } = this.#e, l = d6(24), u = V("span", { class: `chip ${o && lu.find(([e]) => n / 1e3 >= e)?.[1] || ""}` }, l, mo(n), V("span", { class: "said" }, ` ${po(mo(n))}`)), d = (e) => {
			l.alt = e, u.title = e;
		};
		if (d(t ? s.nameless : s.anonymousSender), t) {
			let e = i.watch(t, (e) => {
				d(e.name ?? s.nameless), f6(l, e.picture);
			});
			c.addEventListener("abort", e), i.load(t, a, {
				fast: !0,
				preferRelays: a.length > 0
			});
		}
		return this.#t.set(e, u), u;
	}
}, n8 = class {
	#e;
	#t;
	#n;
	#r;
	#i = new AbortController();
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p;
	#m = [];
	#h;
	#g = !1;
	#_ = !1;
	#v;
	#y = [];
	#b = /* @__PURE__ */ new Set();
	#x;
	#S = () => {};
	#C = new Promise((e) => this.#S = e);
	#w = "loading";
	#T = "";
	#E = !1;
	#D;
	#O = !1;
	constructor(e, t, n) {
		this.#e = e, this.#t = n, this.#n = gg(n.lang);
		let r = this.#r = _g(this.#n);
		this.#s = sv(n.relays ?? []), this.#o = this.#s.length > 0 ? this.#s : au;
		let i = e.getAttribute("show"), a = i === "row", o = this.#j(a ? r.zapShort : r.zap, i === "button" ? n.view : "send"), s = () => this.#k("list"), c = V("div", { lang: this.#n });
		i === "button" ? c.append(o) : a ? (this.#a = new t8(this.#M(), s), c.append(V("div", { class: "row" }, this.#a.element, o))) : (this.#a = new _b({
			card: this.#M(),
			onMore: () => {
				this.#z();
			},
			onOpen: s
		}), c.append(V("div", { class: "list-head" }, V("strong", {}, r.received), o), this.#a.element));
		let l = () => c.className = `look ${this.#A}${n.theme ? " is-named" : ""}`;
		l(), c.append(function(e) {
			let t = V("span", { class: "theme-sensor" });
			return t.setAttribute("aria-hidden", "true"), t.addEventListener("transitionend", e), t;
		}(l)), ts(c, n.color), t.replaceChildren(V("style", {}, p2 + h2 + hb), c), this.#a && this.#N();
	}
	close() {
		this.#i.abort();
	}
	open(e = this.#t.view) {
		let { signer: t, login: n } = this.#e, r = this.#h?.target?.type === "event" ? this.#h.event : void 0;
		return new pb({
			...this.#t,
			view: e,
			event: r,
			signer: t ?? void 0,
			login: n
		}, {
			place: this.#e,
			onReceipt: (e) => this.#V(e)
		});
	}
	#k(e) {
		try {
			this.open(e);
		} catch (e) {
			console.error("[anyzap]", e);
		}
	}
	get #A() {
		return this.#t.theme ?? t4(this.#e);
	}
	#j(e, t) {
		let n = V("slot"), r = V("span", {}, e), i = i4(), a = () => {
			let e = this.#e.textContent?.trim();
			r.hidden = !!e, i.toggleAttribute("hidden", !!e?.includes("⚡"));
		};
		return n.addEventListener("slotchange", a), a(), V("button", {
			type: "button",
			class: "zap-button",
			onclick: () => this.#k(t)
		}, i, r, n);
	}
	#M() {
		let { client: e, profiles: t, cache: n } = oy(), { signal: r } = this.#i;
		return t2(this.#t.target).type === "profile" && (this.#c = new d2(e, this.#o, r, n)), {
			profiles: t,
			relays: this.#s,
			references: this.#c,
			checkNames: !1,
			amountColors: this.#t.amountColors ?? !0,
			text: this.#r,
			language: this.#n,
			signal: r
		};
	}
	#N() {
		let e = new IntersectionObserver((t) => {
			t.some((e) => e.isIntersecting) && (e.disconnect(), this.#P());
		}, { rootMargin: "200px" });
		e.observe(this.#e), this.#i.signal.addEventListener("abort", () => e.disconnect());
	}
	#P() {
		let { profiles: e, cache: t } = oy(), { target: n, to: r } = this.#t, i = this.#d = r ? i2(r) : void 0, a = function(e, t) {
			if (!/^wss?:/i.test(e.trim()) || t) try {
				return py(e, t);
			} catch {}
		}(n, i);
		this.#f = n2(n, i), this.#u = a ? nd(a.receiptFilter, this.#s, i) : void 0;
		let o = this.#u ? t.getFeed(this.#u, 864e5) : void 0;
		if (o) {
			for (let e of [...o.receipts, ...o.shown ?? []]) this.#B(e) && this.#y.push(e);
			this.#y.sort((e, t) => t.createdAt - e.createdAt);
			let n = i ?? o.recipient ?? (a && a.type !== "event" ? a.pubkey : void 0), r = n ? e.get(n) : void 0, s = r ? m_(r) : void 0, c = s ? function(e, t) {
				let n = e1.get(e.url);
				if (n && n.expiresAt > Date.now()) return n.provider;
				let r = t?.getProvider(e.url, 216e5);
				return r && e1.set(e.url, {
					provider: r,
					expiresAt: Date.now() + g_
				}), r;
			}(s, t) : void 0, l = o.payee?.pubkey === (i ?? o.payee?.pubkey) ? o.payee : void 0, u = n && c ? {
				pubkey: n,
				signer: c.nostrPubkey
			} : l, d = Date.now() - o.cachedAt < 3e5;
			if (d && (this.#p = o), d && !o.isPartial) {
				if (u) {
					this.#x = u, this.#S(), this.#w = o.isDone ? "end" : "more", this.#E = !0, this.#U();
					return;
				}
				this.#v = o.isDone ? "end" : "more", this.#I();
				return;
			}
			u && (this.#x = u, this.#S(), this.#E = !0, this.#_ = !0, this.#U());
		}
		this.#F(this.#p), this.#I(), this.#z(!0);
	}
	#F(e) {
		if (this.#l) return this.#l;
		let { client: t } = oy(), n = this.#l = new h1(t, this.#f, this.#o, (e) => this.#V(e), e);
		return this.#i.signal.addEventListener("abort", () => n.close()), n.addRelays(this.#m), n;
	}
	#I() {
		if (this.#g) return;
		this.#g = !0;
		let { client: e, profiles: t, cache: n } = oy(), { signal: r } = this.#i, i = this.#s.length > 0;
		this.#h = new c2({
			client: e,
			profiles: t,
			cache: n,
			target: this.#f,
			pubkey: this.#d,
			relays: this.#s,
			force: !1,
			fast: i,
			preferRelays: i,
			signal: r,
			listener: {
				onProvider: (e, t) => {
					e && this.#L({
						pubkey: t,
						signer: e.nostrPubkey
					});
				},
				onRelayList: (e) => {
					this.#s.length > 0 || (this.#c?.addRelays(_v(e)), this.#m = ey(e), this.#l?.addRelays(this.#m) && (this.#w === "loading" ? this.#O = !0 : this.#z(!0)));
				},
				onError: () => this.#L(null)
			}
		});
	}
	#L(e) {
		this.#x = e, this.#S(), this.#v !== void 0 && (this.#w = this.#v, this.#v = void 0, this.#E = !0), e && this.#R(), this.#U();
	}
	#R({ isReading: e = !1 } = {}) {
		if (!this.#u || !this.#l || !e && this.#w !== "more" && this.#w !== "end") return;
		let t = this.#l.snapshot();
		if (!t) return;
		let n = this.#x?.pubkey ?? this.#d, r = this.#x ?? void 0, i = r ? this.#H.slice(0, this.#a.limit) : void 0;
		oy().cache.setFeed(this.#u, {
			...t,
			receipts: this.#y,
			recipient: n,
			payee: r,
			shown: i
		}, t.cachedAt);
	}
	async #z(e = !1) {
		let t = this.#l ?? this.#F(this.#p);
		this.#p = void 0, this.#v = void 0, this.#I();
		let { signal: n } = this.#i;
		this.#w = "loading", this.#U();
		let r = "more";
		for (let i = 0; i < 3 && !(!e && !this.#O && this.#H.length > this.#a.limit); i++) {
			if (e = this.#O = !1, r = await t.loadMore().catch((e) => (this.#T = n_(e, this.#r), "failed")), this.#y.length > 0 && await this.#C, n.aborted) return;
			if ((r === "more" || r === "end") && this.#R({ isReading: !0 }), !this.#O && (r !== "more" || !this.#x)) break;
		}
		let i = r === "end" && this.#O ? "more" : r;
		this.#w = i === "unreachable" && this.#_ && this.#y.length > 0 && this.#x ? "more" : i, this.#E = !0, this.#R(), this.#U();
	}
	#B(e) {
		let t = `${e.signer} ${e.invoice}`;
		return this.#b.has(e.id) || this.#b.has(t) ? !1 : (this.#b.add(e.id), this.#b.add(t), !0);
	}
	#V(e) {
		if (this.#i.signal.aborted || !this.#B(e)) return;
		let t = this.#y.findIndex(({ createdAt: t }) => t < e.createdAt);
		this.#y.splice(t < 0 ? this.#y.length : t, 0, e), this.#u && oy().cache.addReceipt(this.#u, e), this.#U();
	}
	get #H() {
		let e = this.#x;
		return e ? this.#y.filter((t) => u1(t, e)) : [];
	}
	#U() {
		let e = this.#H;
		if (this.#E) this.#a?.update({
			verified: e,
			hasUnverified: this.#x !== void 0 && e.length < this.#y.length,
			state: this.#w,
			failure: this.#T
		});
		else {
			if (e.length === 0 || this.#D) return;
			this.#D = setTimeout(() => {
				this.#E = !0, this.#U();
			}, 1500), this.#i.signal.addEventListener("abort", () => clearTimeout(this.#D));
		}
	}
}, r8 = Symbol.for("anyzap");
function i8(e) {
	let t = e.composedPath().find((e) => e instanceof Element && e.localName !== ns && e.hasAttribute("data-anyzap-target"));
	if (t) try {
		new pb(is(t), { place: t.parentElement ?? document.body }), e.preventDefault();
	} catch (e) {
		console.error("[anyzap]", e);
	}
}
(function() {
	if (typeof document > "u") return;
	let e = document;
	e[r8] || (e[r8] = !0, document.addEventListener("click", i8, { capture: !0 }), customElements.get(ns) || customElements.define(ns, class extends HTMLElement {
		static observedAttributes = rs;
		#e;
		#t = !1;
		#n;
		constructor() {
			super();
			let e = this;
			for (let t of ["signer", "login"]) {
				if (!Object.hasOwn(this, t)) continue;
				let n = e[t];
				delete e[t], Object.assign(this, { [t]: n });
			}
		}
		get signer() {
			return this.#n;
		}
		set signer(e) {
			this.#n = e;
		}
		get login() {
			return as(this);
		}
		set login(e) {
			String(e) === "false" ? this.setAttribute("login", "false") : this.removeAttribute("login");
		}
		connectedCallback() {
			this.#r();
		}
		open(e) {
			return this.#t && this.#i(), this.#e?.open(e);
		}
		disconnectedCallback() {
			this.#r();
		}
		attributeChangedCallback(e, t, n) {
			t !== n && this.#r();
		}
		#r() {
			this.#t || (this.#t = !0, queueMicrotask(() => {
				this.#t && this.#i();
			}));
		}
		#i() {
			if (this.#t = !1, this.#e?.close(), this.#e = void 0, this.isConnected) try {
				let e = this.shadowRoot ?? this.attachShadow({ mode: "open" });
				this.#e = new n8(this, e, is(this));
			} catch (e) {
				console.error("[anyzap]", e);
			}
		}
	}));
})();
var a8 = null, o8 = null, s8 = z(null), c8 = z(!1), l8 = {
	get mode() {
		return ia().runtimeKind !== "standalone" || G(c8) || ln() ? null : G(s8) ? "prompt" : dt() ? "ios-guide" : null;
	},
	get promptState() {
		return G(s8);
	}
};
function u8() {
	a8 = null, P(s8, null), P(c8, !0);
}
async function d8() {
	let e = a8;
	if (e) {
		a8 = null, o8 = e, P(s8, "open");
		try {
			await e.prompt();
			let { outcome: t } = await e.userChoice;
			if (t === "accepted") {
				u8();
				return;
			}
		} catch (e) {
			console.warn("Failed to open the PWA install prompt:", e);
		}
		G(s8) === "open" && o8 === e && P(s8, "unavailable");
	}
}
var f8 = r("<span class=\"install-icon svg-icon svelte-vl3gph\" aria-hidden=\"true\"></span> <span class=\"btn-text\"> </span>", 1), p8 = r("<span class=\"btn-text\"> </span> <span aria-hidden=\"true\"></span>", 1), m8 = r("<div id=\"pwa-install-guide\" class=\"install-guide svelte-vl3gph\"><ol class=\"install-steps svelte-vl3gph\" role=\"list\"><li class=\"svelte-vl3gph\"><span class=\"step-main svelte-vl3gph\"> <span class=\"share-icon svg-icon svelte-vl3gph\" aria-hidden=\"true\"></span></span> <span class=\"step-note svelte-vl3gph\"> </span></li> <li class=\"svelte-vl3gph\"><span class=\"step-main svelte-vl3gph\"> </span> <span class=\"step-note svelte-vl3gph\"> </span></li> <li class=\"svelte-vl3gph\"><span class=\"step-main svelte-vl3gph\"> </span> <span class=\"step-note svelte-vl3gph\"> </span></li></ol> <p class=\"install-login-note svelte-vl3gph\"> </p></div>"), h8 = r("<section class=\"install-section svelte-vl3gph\" aria-labelledby=\"pwa-install-title\"><div class=\"install-main svelte-vl3gph\"><img class=\"install-app-icon svelte-vl3gph\" alt=\"\"/> <div class=\"install-text svelte-vl3gph\"><h3 id=\"pwa-install-title\" class=\"install-title svelte-vl3gph\"> </h3> <p class=\"install-description svelte-vl3gph\" role=\"status\"> </p></div> <!></div> <!></section>"), g8 = {
	hash: "svelte-vl3gph",
	code: ".install-section.svelte-vl3gph {display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg2);}.install-main.svelte-vl3gph {display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:12px;}.install-app-icon.svelte-vl3gph {flex:none;width:48px;height:48px;object-fit:contain;}.install-text.svelte-vl3gph {flex:1 1 200px;min-width:0;}.install-title.svelte-vl3gph {margin:0;color:var(--text);font-size:1rem;font-weight:600;line-height:1.4;}.install-description.svelte-vl3gph {margin:2px 0 0;color:var(--text-light);font-size:0.875rem;line-height:1.4;}.settings-dialog button.install-btn {flex:0 1 auto;min-height:48px;margin-inline-start:auto;}\n\n    /* 押したあとにフォーカスを失わないよう、disabled ではなく aria-disabled にしている */.settings-dialog button.install-btn[aria-disabled=\"true\"] {opacity:0.5;pointer-events:none;scale:1;}\n\n    /* スマートフォンの幅では、文を細く折り返さずにボタンを次の行いっぱいに置く */\n    @media (max-width: 480px) {.settings-dialog button.install-btn {flex-basis:100%;}\n    }.settings-dialog button.install-btn .svg-icon {width:24px;height:24px;}.install-icon.svelte-vl3gph {mask-image:var(--ehagaki-icon-696e7374616c6c5f6465736b746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.install-chevron.svelte-vl3gph {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);transition:rotate var(--motion-base) var(--ease-out);}.install-chevron.open.svelte-vl3gph {rotate:180deg;}.install-guide.svelte-vl3gph {padding:12px;border-top:1px solid var(--border);}.install-steps.svelte-vl3gph {display:flex;flex-direction:column;gap:14px;margin:0;padding:0;list-style:none;counter-reset:install-step;}.install-steps.svelte-vl3gph li:where(.svelte-vl3gph) {display:grid;grid-template-columns:28px minmax(0, 1fr);column-gap:12px;counter-increment:install-step;}.install-steps.svelte-vl3gph li:where(.svelte-vl3gph)::before {content:counter(install-step);grid-row:1 / span 2;display:grid;place-items:center;width:28px;height:28px;border-radius:var(--radius);background:var(--theme);color:white;font-weight:600;line-height:1;}.step-main.svelte-vl3gph {grid-column:2;align-self:center;color:var(--text);line-height:1.5;}.step-note.svelte-vl3gph {grid-column:2;color:var(--text-light);font-size:0.875rem;line-height:1.5;}.share-icon.svelte-vl3gph {width:22px;height:22px;vertical-align:-5px;mask-image:var(--ehagaki-icon-696f735f73686172655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.install-login-note.svelte-vl3gph {margin:14px 0 0;color:var(--text-light);font-size:0.875rem;line-height:1.5;}"
}, _8 = r("<span class=\"update-dot svelte-1vrr3jc\"></span>"), ex = r("<span class=\"update-mark svelte-1vrr3jc\" aria-hidden=\"true\"><!></span>"), tx = r("<div><!> <span class=\"update-message svelte-1vrr3jc\" role=\"status\"> </span> <!></div>"), nx = {
	hash: "svelte-1vrr3jc",
	code: "\n    /* 案内がないときは、見出しの余白に影響させない */.update-notice.svelte-1vrr3jc:not(.visible) {position:absolute;}.update-notice.visible.svelte-1vrr3jc {display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin-block-start:6px;font-size:1rem;font-weight:normal;}.update-mark.svelte-1vrr3jc {display:grid;flex:none;place-items:center;width:16px;height:16px;}\n\n    /* フッターの設定ボタンに付く更新の印と同じ点。どこから来た印かが分かる */.update-dot.svelte-1vrr3jc {width:10px;height:10px;border-radius:50%;background:var(--theme);}.update-message.svelte-1vrr3jc {flex:1 1 auto;min-width:0;color:var(--text);font-size:0.9375rem;line-height:1.4;}.settings-dialog button.sw-update-btn {flex:none;padding-inline:16px;font-size:1rem;font-weight:500;}.settings-dialog button.sw-update-btn:disabled {opacity:0.5;}"
};
function rx(e, t) {
	ta(t, !0), or(e, nx);
	let n = () => fi(ae, "$swUpdateStatus", o), r = () => fi(pe, "$dbUpgradeBlocked", o), a = () => fi(tl, "$_", o), [o, s] = ci(), c = B(() => tn.value), l = B(() => i.required), u = B(() => n() === "installing" && !G(l)), f = B(() => G(c) || G(u)), p = B(() => fi(er, "$swNeedRefresh", o) || G(l)), m = B(() => r() && !G(f) && !G(l)), h = B(() => G(l) || n() === "ready" && !r()), g = B(() => G(c) ? "settingsDialog.updating" : G(l) ? "staleAsset.reload_required_title" : G(u) ? "settingsDialog.sw_update_preparing" : G(m) ? "settingsDialog.sw_update_blocked" : "settingsDialog.sw_update_available");
	function _() {
		G(l) ? b() : tr(fn, (e) => tn.set(e));
	}
	var v = tx();
	let y;
	var x = U(v), S = (e) => {
		var t = ex(), n = U(t), r = (e) => {
			pn(e, {
				variant: "spinner",
				showLoader: !0,
				loaderSize: 16,
				ariaHidden: !0
			});
		}, i = (e) => {
			var t = _8();
			q(e, t);
		};
		H(n, (e) => {
			G(f) ? e(r) : e(i, -1);
		}), L(t), q(e, t);
	};
	H(x, (e) => {
		G(p) && e(S);
	});
	var C = Z(x, 2), w = K(C, !0), T = Z(C, 2), E = (e) => {
		{
			let t = B(() => G(c) || !G(h)), n = B(() => G(l) ? a()("staleAsset.reload") : a()("settingsDialog.update_app"));
			d(e, {
				variant: "primary",
				shape: "rounded",
				className: "sw-update-btn",
				onClick: _,
				get disabled() {
					return G(t);
				},
				get ariaLabel() {
					return G(n);
				},
				children: (e, t) => {
					I();
					var n = Q();
					R((e) => W(n, e), [() => G(l) ? a()("staleAsset.reload") : a()("settingsDialog.update_app_short")]), q(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	H(T, (e) => {
		G(p) && !G(m) && e(E);
	}), L(v), R((e) => {
		y = ii(v, 1, "update-notice svelte-1vrr3jc", null, y, { visible: G(p) }), W(w, e);
	}, [() => G(p) ? a()(G(g)) : ""]), q(e, v), cr(), s();
}
var ix = r("<span class=\"refresh-spinner-slot svelte-1x7qm6n\" aria-hidden=\"true\"><!></span>"), ax = r("<div class=\"rotate-right-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></div>"), ox = r("<!> <span class=\"btn-text\"> </span>", 1), sx = r("<p role=\"status\"> </p>"), cx = r("<span class=\"host-relay-note svelte-1x7qm6n\"> </span>"), lx = r("<span class=\"relay-check-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></span>"), ux = r("<div class=\"relay-copy-icon svg-icon svelte-1x7qm6n\" aria-hidden=\"true\"></div>"), dx = r("<li class=\"svelte-1x7qm6n\"><span class=\"relay-url svelte-1x7qm6n\"> </span> <span><!></span> <span><!></span> <div class=\"relay-copy-cell svelte-1x7qm6n\"><!></div></li>"), fx = r("<div class=\"relay-list-header svelte-1x7qm6n\" aria-hidden=\"true\"><span> </span> <span> </span> <span> </span> <span class=\"relay-copy-column\" aria-hidden=\"true\"></span></div> <ul class=\"svelte-1x7qm6n\"></ul>", 1), px = r("<span style=\"color: #888;\"> </span>"), mx = r("<div class=\"setting-section svelte-1x7qm6n\"><div class=\"setting-row\"><div class=\"setting-label-with-icon svelte-1x7qm6n\"><span class=\"setting-menu-icon setting-menu-mask-icon relay-refresh-setting-icon svelte-1x7qm6n\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <div class=\"setting-control svelte-1x7qm6n\"><!></div></div> <!> <div class=\"setting-info svelte-1x7qm6n\"><!> <div class=\"relay-list svelte-1x7qm6n\"><!></div></div></div>"), hx = {
	hash: "svelte-1x7qm6n",
	code: ".setting-section.svelte-1x7qm6n {gap:20px;}.setting-label-with-icon.svelte-1x7qm6n {flex:1 1 auto;}.setting-control.svelte-1x7qm6n {flex-shrink:0;}.setting-control.svelte-1x7qm6n .btn-text {white-space:nowrap;}.refresh-spinner-slot.svelte-1x7qm6n {display:flex;width:24px;height:24px;align-items:center;justify-content:center;flex-shrink:0;}.refresh-spinner-slot.svelte-1x7qm6n .refresh-spinner {width:20px;color:currentColor;}.relay-refresh-setting-icon.svelte-1x7qm6n {mask-image:var(--ehagaki-icon-73796e635f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.setting-info.svelte-1x7qm6n {margin-inline-start:10px;}.host-relay-note.svelte-1x7qm6n {display:block;margin:0 10px 4px;color:var(--text-light);font-size:0.8125rem;}.rotate-right-icon.svelte-1x7qm6n {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.relay-list.svelte-1x7qm6n {margin-inline-start:10px;.relay-list-header:where(.svelte-1x7qm6n),\n        li:where(.svelte-1x7qm6n) {display:grid;grid-template-columns:minmax(0, 1fr) 48px 52px 44px;align-items:stretch;column-gap:8px;}.relay-list-header:where(.svelte-1x7qm6n) {align-items:center;margin-top:0;padding-bottom:4px;border-bottom:1px solid var(--border-hr);color:var(--text-light);font-size:0.8125rem;font-weight:600;}ul:where(.svelte-1x7qm6n) {margin:0;padding-inline-start:0;font-size:0.9375rem;list-style:none;}li:where(.svelte-1x7qm6n) {color:var(--text-light);padding:0;border-bottom:1px solid var(--border-hr);}li:where(.svelte-1x7qm6n) > :where(.svelte-1x7qm6n):not(.relay-copy-cell) {padding-block:6px;}li:where(.svelte-1x7qm6n):last-child {border-bottom:none;}.relay-url:where(.svelte-1x7qm6n),\n        .relay-capability:where(.svelte-1x7qm6n) {align-self:center;}.relay-url:where(.svelte-1x7qm6n) {min-width:0;overflow-wrap:anywhere;}.relay-copy-cell:where(.svelte-1x7qm6n) {display:flex;align-items:stretch;justify-content:flex-end;min-width:0;min-height:44px;}button.relay-copy-btn {width:44px;min-width:44px;height:100%;min-height:44px;padding:0;border:none;border-radius:0;opacity:1;backdrop-filter:none;--btn-bg: var(--dialog-bg);background-color:transparent;background-image:none;}\n\n        @media (hover: hover) and (pointer: fine) {button.relay-copy-btn:hover:not(:disabled) {background-color:var(--button-hover-bg);color:var(--button-hover-color);}button.relay-copy-btn:hover:not(:disabled) .relay-copy-icon {background-color:var(--icon-hover-color);}\n        }.relay-copy-icon:where(.svelte-1x7qm6n) {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.relay-capability:where(.svelte-1x7qm6n) {color:var(--text-light);font-weight:700;text-align:center;}.relay-capability.enabled:where(.svelte-1x7qm6n) {color:var(--theme);}.relay-check-icon:where(.svelte-1x7qm6n) {display:inline-block;width:20px;height:20px;vertical-align:middle;mask-image:var(--ehagaki-icon-636865636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}"
}, gx = r("<div class=\"local-relay-url-clear-icon svg-icon svelte-zqf0o\" aria-hidden=\"true\"></div>"), _x = r("<div class=\"setting-section\"><div class=\"setting-row local-relay-row svelte-zqf0o\"><div class=\"setting-label-with-icon local-relay-label-group svelte-zqf0o\"><span class=\"setting-menu-icon setting-menu-mask-icon local-relay-setting-icon svelte-zqf0o\" aria-hidden=\"true\"></span> <label id=\"local-relay-url-label\" class=\"setting-label local-relay-label svelte-zqf0o\" for=\"local-relay-url\"> </label></div> <div class=\"setting-control local-relay-control svelte-zqf0o\"><div class=\"local-relay-url-input-shell svelte-zqf0o\"><input id=\"local-relay-url\" class=\"local-relay-url-input svelte-zqf0o\" type=\"url\" placeholder=\"ws://127.0.0.1:4869/\" aria-describedby=\"local-relay-error\"/> <!></div> <span id=\"local-relay-error\" class=\"svelte-zqf0o\"><!></span> <div class=\"actions svelte-zqf0o\"><!> <!></div></div></div></div>"), e5 = {
	hash: "svelte-zqf0o",
	code: ".local-relay-row.svelte-zqf0o {align-items:flex-start;gap:12px;}.local-relay-label-group.svelte-zqf0o {flex:1 1 auto;min-width:0;align-items:flex-start;padding-block-start:10px;}.local-relay-setting-icon.svelte-zqf0o {mask-image:var(--ehagaki-icon-646576696365735f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.local-relay-label.svelte-zqf0o {flex:1 1 auto;min-width:0;margin-block:0;align-items:flex-start;}.local-relay-control.svelte-zqf0o {flex:0 1 260px;min-width:0;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:4px;margin-block:0;}.local-relay-url-input-shell.svelte-zqf0o {position:relative;display:flex;align-items:center;min-width:0;width:100%;}.local-relay-url-input.svelte-zqf0o {box-sizing:border-box;flex:1 1 auto;width:100%;min-width:0;min-height:44px;padding:8px 47px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.local-relay-url-input[aria-invalid=\"true\"].svelte-zqf0o {border-color:var(--danger);}.ehagaki-app-root button.local-relay-url-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.local-relay-url-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.local-relay-url-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.local-relay-url-clear-button:focus-visible,\n    .ehagaki-app-root button.local-relay-url-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.local-relay-url-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.local-relay-url-clear-icon.svelte-zqf0o {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}#local-relay-error.svelte-zqf0o {color:var(--danger);font-size:0.875rem;line-height:1.4;}.actions.svelte-zqf0o {display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:flex-end;}"
};
n(["input"]);
var t5 = r("<table class=\"popover-table svelte-7juqqk\"><thead class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th></tr></thead><tbody class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr></tbody></table>"), n5 = r("<div class=\"radio-pair svelte-7juqqk\"></div>"), r5 = r("<table class=\"popover-table svelte-7juqqk\"><thead class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><th class=\"svelte-7juqqk\"> </th><th class=\"svelte-7juqqk\"> </th></tr></thead><tbody class=\"svelte-7juqqk\"><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr><tr class=\"svelte-7juqqk\"><td class=\"svelte-7juqqk\"> </td><td class=\"svelte-7juqqk\"> </td></tr></tbody></table>"), i5 = r("<div class=\"setting-section svelte-7juqqk\"><div class=\"setting-row compression-setting-row svelte-7juqqk\"><div class=\"setting-label-wrapper svelte-7juqqk\"><div class=\"setting-label-with-icon svelte-7juqqk\"><span class=\"setting-menu-icon setting-menu-mask-icon image-quality-icon svelte-7juqqk\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <!></div> <!></div></div> <div class=\"setting-section svelte-7juqqk\"><div class=\"setting-row compression-setting-row svelte-7juqqk\"><div class=\"setting-label-wrapper svelte-7juqqk\"><div class=\"setting-label-with-icon svelte-7juqqk\"><span class=\"setting-menu-icon setting-menu-mask-icon video-quality-icon svelte-7juqqk\" aria-hidden=\"true\"></span> <span class=\"setting-label\"> </span></div> <!></div> <!></div></div>", 1), a5 = {
	hash: "svelte-7juqqk",
	code: ".setting-label-wrapper.svelte-7juqqk {display:flex;align-items:center;gap:4px;flex-wrap:wrap;flex:1 1 auto;min-width:0;}.setting-label-with-icon.svelte-7juqqk {flex:0 1 auto;max-width:calc(100% - 48px);}.image-quality-icon.svelte-7juqqk {mask-image:var(--ehagaki-icon-696d6167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.video-quality-icon.svelte-7juqqk {mask-image:var(--ehagaki-icon-6d6f7669655f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 430px) {.compression-setting-row.svelte-7juqqk {flex-direction:column;align-items:stretch;gap:8px;}.compression-setting-row > .setting-control.radio-group {width:100%;justify-content:flex-end;margin-block:0;}\n    }.popover-table {border-collapse:collapse;font-size:1rem;th.svelte-7juqqk,\n        td.svelte-7juqqk {padding:4px 8px;text-align:start;}th.svelte-7juqqk {font-weight:600;border-bottom:1px solid var(--border);}td.svelte-7juqqk {font-weight:normal;}}.radio-group {display:flex;gap:4px;flex-wrap:wrap;button {font-size:0.875rem;padding:10px;min-height:50px;min-width:44px;font-weight:normal;}}.radio-pair.svelte-7juqqk {display:flex;gap:4px;}"
}, o5 = r("<option> </option>"), s5 = r("<div class=\"url-clear-input-icon svg-icon svelte-odrb59\" aria-hidden=\"true\"></div>"), c5 = r("<span class=\"form-error svelte-odrb59\" role=\"alert\"> </span>"), l5 = r("<label class=\"svelte-odrb59\"><span> </span> <select class=\"svelte-odrb59\"><option>Blossom</option><option>NIP-96 legacy</option><option>Custom HTTP</option></select></label> <div class=\"url-field svelte-odrb59\"><label for=\"upload-destination-url-input\" class=\"svelte-odrb59\"><span>URL</span></label> <div class=\"url-input-shell svelte-odrb59\"><input id=\"upload-destination-url-input\" class=\"upload-destination-url-input svelte-odrb59\" inputmode=\"url\"/> <!></div> <!></div>", 1), u5 = r("<div class=\"destination-form svelte-odrb59\"><label class=\"svelte-odrb59\"><span> </span> <select class=\"svelte-odrb59\"><optgroup label=\"Blossom\"></optgroup><optgroup label=\"NIP-96\"></optgroup><option>custom</option></select></label> <!> <div class=\"checkbox-group svelte-odrb59\"><label class=\"checkbox-row svelte-odrb59\"><input type=\"checkbox\" class=\"svelte-odrb59\"/> <span> </span></label> <label class=\"checkbox-row svelte-odrb59\"><input type=\"checkbox\" class=\"svelte-odrb59\"/> <span> </span></label></div> <div class=\"form-actions svelte-odrb59\"><!> <!></div></div>"), d5 = r("<span class=\"btn-text\"> </span>"), f5 = r("<div class=\"blossom-test-popover svelte-odrb59\"><p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p></div>"), p5 = r("<span class=\"badge default-badge svelte-odrb59\"> </span>"), m5 = r("<span class=\"badge muted svelte-odrb59\"> </span>"), h5 = r("<button type=\"button\" class=\"mime-toggle svelte-odrb59\"> </button>"), g5 = r("<span class=\"more-icon svg-icon svelte-odrb59\" aria-hidden=\"true\"></span>"), _5 = r("<!> <!> <!> <!> <!> <!>", 1), e7 = r("<!> <!>", 1), t7 = r("<span class=\"test-result-detail svelte-odrb59\"> </span>"), n7 = r("<span> </span> <!>", 1), r7 = r("<div role=\"status\" aria-live=\"polite\"><!></div>"), i7 = r("<div class=\"destination-row svelte-odrb59\" role=\"listitem\"><div class=\"destination-main svelte-odrb59\"><div class=\"destination-content svelte-odrb59\"><div class=\"destination-title svelte-odrb59\"><span class=\"destination-name svelte-odrb59\"> </span> <!> <!></div> <div class=\"destination-meta svelte-odrb59\"> </div> <div class=\"destination-meta mime-meta svelte-odrb59\"><span> </span> <!></div></div> <div class=\"destination-actions svelte-odrb59\"><!> <!></div></div> <!> <!></div>"), a7 = r("<div class=\"bud03-popover svelte-odrb59\"><p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p> <p class=\"svelte-odrb59\"> </p></div>"), o7 = r("<p> <!></p>"), s7 = r("<div class=\"test-result svelte-odrb59\" role=\"status\" aria-live=\"polite\"><p> </p> <!></div>"), c7 = r("<section class=\"relay-sync-section svelte-odrb59\"><div class=\"relay-sync-toolbar svelte-odrb59\"><div class=\"section-heading svelte-odrb59\"><h3 class=\"svelte-odrb59\"> </h3></div> <div class=\"panel-actions svelte-odrb59\"><!> <!></div> <!></div> <!></section>"), l7 = r("<div class=\"upload-panel svelte-odrb59\"><div class=\"list-heading svelte-odrb59\"><div class=\"section-heading svelte-odrb59\"><h3 class=\"svelte-odrb59\"> </h3> <!></div> <!></div> <!> <div class=\"destination-list svelte-odrb59\" role=\"list\"></div> <!></div>"), u7 = r("<div class=\"setting-section upload-destination-section svelte-odrb59\"><div class=\"setting-row\"><div class=\"setting-label-group svelte-odrb59\"><div class=\"setting-label-with-icon\"><span class=\"setting-menu-icon setting-menu-mask-icon upload-destination-setting-icon svelte-odrb59\" aria-hidden=\"true\"></span> <span class=\"upload-destination-label-copy svelte-odrb59\"><span class=\"setting-label\"> </span> <span class=\"upload-summary svelte-odrb59\"> </span></span></div></div> <div class=\"setting-control svelte-odrb59\"><!></div></div> <!></div>"), d7 = {
	hash: "svelte-odrb59",
	code: ".upload-destination-section.svelte-odrb59 {display:flex;flex-direction:column;gap:12px;}.upload-destination-setting-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-636c6f75645f75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.upload-destination-label-copy.svelte-odrb59 {display:flex;flex-direction:column;min-width:0;}.setting-label-group.svelte-odrb59 {min-width:0;}.setting-control.svelte-odrb59 {flex-shrink:0;}.upload-summary.svelte-odrb59 {overflow-wrap:anywhere;}.upload-destination-manage-btn {white-space:nowrap;}.upload-summary.svelte-odrb59,\n    .destination-meta.svelte-odrb59 {color:var(--text-light);font-size:0.875rem;}.mime-meta.svelte-odrb59 {display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere;}.mime-toggle.svelte-odrb59 {min-inline-size:0;min-block-size:0;height:auto;border:none;background:transparent;color:var(--link);cursor:pointer;font:inherit;padding:0;text-decoration:underline;}.upload-panel.svelte-odrb59 {display:flex;flex-direction:column;gap:12px;}.list-heading.svelte-odrb59 {display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;}.section-heading.svelte-odrb59 {display:flex;align-items:center;gap:2px;min-width:0;}h3.svelte-odrb59 {margin:0;font-size:0.95rem;font-weight:600;min-width:0;}.destination-list.svelte-odrb59 {min-width:0;}.destination-row.svelte-odrb59 {padding:10px 0;border-bottom:1px solid var(--border);display:flex;flex-direction:column;gap:6px;}.destination-row.svelte-odrb59:first-child {padding-top:0;}.destination-row.svelte-odrb59:last-child {border-bottom:0;padding-bottom:0;}.destination-form.svelte-odrb59 {border:1px solid var(--border);border-radius:var(--radius);padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0;}.destination-title.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-weight:600;}.destination-name.svelte-odrb59 {overflow-wrap:anywhere;min-width:0;}.destination-main.svelte-odrb59 {display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;}.destination-content.svelte-odrb59 {min-width:0;display:flex;flex:1 1 200px;flex-direction:column;gap:2px;overflow-wrap:anywhere;}.destination-menu-trigger {display:inline-flex;justify-content:center;align-items:center;min-width:44px;min-height:44px;padding:0;border-radius:var(--radius);color:var(--text);background:transparent;}.more-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.destination-menu-content {box-sizing:border-box;max-width:min(240px, var(--bits-dropdown-menu-content-available-width));max-height:var(--bits-dropdown-menu-content-available-height);overflow:auto;padding:4px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);z-index:100002;}.destination-menu-item {display:flex;align-items:center;min-height:44px;padding:8px 12px;box-sizing:border-box;border-radius:var(--radius);overflow-wrap:anywhere;cursor:pointer;}.destination-menu-item[data-highlighted]:not([data-disabled]) {background:var(--btn-hover-bg);}.destination-menu-item[data-disabled] {opacity:0.5;cursor:default;}.destination-menu-separator {height:1px;background:var(--border);margin:4px;}.relay-sync-section.svelte-odrb59 {border-top:1px solid var(--border);padding-top:12px;display:flex;flex-direction:column;gap:8px;min-width:0;}.relay-sync-toolbar.svelte-odrb59 {display:flex;align-items:center;gap:10px;min-width:0;white-space:nowrap;}.relay-sync-toolbar.svelte-odrb59 .panel-actions:where(.svelte-odrb59) {flex-wrap:nowrap;gap:4px;}.badge.svelte-odrb59 {border:1px solid var(--border);border-radius:999px;padding:2px 7px;font-size:0.75rem;font-weight:400;}.badge.default-badge.svelte-odrb59 {background-color:var(--theme);border-color:var(--theme);color:white;font-weight:500;}.badge.muted.svelte-odrb59 {opacity:0.6;}.destination-actions.svelte-odrb59,\n    .form-actions.svelte-odrb59,\n    .panel-actions.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:6px;}.form-actions.svelte-odrb59 {justify-content:flex-end;}.destination-actions.svelte-odrb59 {justify-content:flex-end;margin-inline-start:auto;}.test-result.svelte-odrb59 {overflow-wrap:anywhere;font-size:0.875rem;color:var(--text-light);}.test-result-detail.svelte-odrb59 {display:block;}.test-result.error.svelte-odrb59 {color:var(--danger);}.form-error.svelte-odrb59 {color:var(--danger);font-size:0.875rem;}.bud03-popover.svelte-odrb59 {display:flex;flex-direction:column;gap:8px;font-size:0.875rem;line-height:1.5;}.bud03-popover.svelte-odrb59 p:where(.svelte-odrb59) {margin:0;}.blossom-test-popover.svelte-odrb59 {display:flex;flex-direction:column;gap:8px;font-size:0.875rem;line-height:1.5;}.blossom-test-popover.svelte-odrb59 p:where(.svelte-odrb59) {margin:0;}label.svelte-odrb59 {display:flex;flex-direction:column;gap:4px;font-size:0.875rem;}.url-field.svelte-odrb59 {display:flex;flex-direction:column;gap:4px;font-size:0.875rem;}.url-input-shell.svelte-odrb59 {position:relative;display:flex;align-items:center;min-width:0;}.upload-destination-url-input.svelte-odrb59 {flex:1 1 auto;min-width:0;min-height:46px;padding:8px 47px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;outline:none;}.upload-destination-url-input.svelte-odrb59:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.upload-destination-url-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.upload-destination-url-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.upload-destination-url-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.upload-destination-url-clear-button:focus-visible,\n    .ehagaki-app-root button.upload-destination-url-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.upload-destination-url-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.upload-destination-url-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.url-clear-input-icon.svelte-odrb59 {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.checkbox-group.svelte-odrb59 {display:flex;align-items:center;flex-wrap:wrap;gap:16px;}.checkbox-row.svelte-odrb59 {flex-direction:row;align-items:center;gap:8px;min-height:32px;}.checkbox-row.svelte-odrb59 input[type=\"checkbox\"]:where(.svelte-odrb59) {width:24px;height:24px;min-height:24px;margin:0;padding:0;accent-color:var(--theme);}input.svelte-odrb59,\n    select.svelte-odrb59 {width:100%;min-height:42px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;font-size:1rem;}input.svelte-odrb59:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}select.svelte-odrb59:focus-visible {outline:2px solid currentColor;outline-offset:-1px;}"
};
n([
	"change",
	"input",
	"click"
]);
var f7 = r("<p class=\"setting-description secret-key-storage-hint svelte-1ylomt1\"> </p>"), p7 = r("<input id=\"secretKeyNsec\" name=\"secretKey\" autocomplete=\"off\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), m7 = r("<div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyNsec\"> </label> <!></div>"), h7 = r("<input class=\"visually-hidden-username svelte-1ylomt1\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), g7 = r("<input id=\"secretKeyCurrentPassword\" autocomplete=\"current-password\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), _7 = r("<div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyCurrentPassword\"> </label> <!></div>"), e9 = r("<label class=\"secret-key-export-option svelte-1ylomt1\"><input type=\"checkbox\" class=\"secret-key-export-other-password svelte-1ylomt1\"/> </label>"), t9 = r("<p class=\"setting-description svelte-1ylomt1\"> </p>"), n9 = r("<input id=\"secretKeyNewPassword\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), r9 = r("<input id=\"secretKeyNewPasswordConfirm\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" class=\"svelte-1ylomt1\"/>"), i9 = r("<!> <div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyNewPassword\"> </label> <!></div> <div class=\"secret-key-field svelte-1ylomt1\"><label for=\"secretKeyNewPasswordConfirm\"> </label> <!></div>", 1), a9 = r("<p class=\"form-error secret-key-storage-error svelte-1ylomt1\" role=\"alert\"> </p>"), o9 = r("<form id=\"secret-key-storage-form\" class=\"secret-key-storage-form svelte-1ylomt1\" novalidate=\"\"><!> <!> <!> <!> <!> <!> <!> <div class=\"secret-key-storage-buttons svelte-1ylomt1\"><!> <!></div></form>"), s9 = r("<li><button type=\"button\"><span class=\"secret-key-action-label svelte-1ylomt1\"> </span> <span class=\"secret-key-action-chevron setting-menu-mask-icon svelte-1ylomt1\" aria-hidden=\"true\"></span></button> <!></li>"), c9 = r("<span class=\"setting-description secret-key-passkey-status svelte-1ylomt1\"> </span>"), l9 = r("<p class=\"secret-key-storage-changed svelte-1ylomt1\" role=\"status\" tabindex=\"-1\"> </p>"), u9 = r("<div class=\"secret-key-group svelte-1ylomt1\"><span id=\"secret-key-change-heading\" class=\"secret-key-group-title svelte-1ylomt1\"> </span> <ul class=\"secret-key-action-list svelte-1ylomt1\" aria-labelledby=\"secret-key-change-heading\"></ul></div>"), d9 = r("<p class=\"secret-key-export-copy-status svelte-1ylomt1\" role=\"status\"> </p>"), f9 = r("<div class=\"secret-key-export-result svelte-1ylomt1\" role=\"group\" aria-labelledby=\"secret-key-exported-label\" tabindex=\"-1\"><span id=\"secret-key-exported-label\" class=\"setting-label\"> </span> <p> </p> <p class=\"setting-description svelte-1ylomt1\"> </p> <div class=\"secret-key-storage-buttons svelte-1ylomt1\"><!> <!> <!></div> <!></div>"), p9 = r("<div class=\"secret-key-group svelte-1ylomt1\"><span id=\"secret-key-backup-heading\" class=\"secret-key-group-title svelte-1ylomt1\"> </span> <!> <ul class=\"secret-key-action-list svelte-1ylomt1\" aria-labelledby=\"secret-key-backup-heading\"><!></ul></div>"), m9 = r("<!> <!>", 1), h9 = r("<div class=\"setting-section secret-key-storage-section svelte-1ylomt1\"><div class=\"setting-row secret-key-storage-row\"><div class=\"setting-label-group svelte-1ylomt1\"><div class=\"setting-label-with-icon\"><span class=\"setting-menu-icon setting-menu-mask-icon secret-key-storage-icon svelte-1ylomt1\" aria-hidden=\"true\"></span> <span id=\"secret-key-storage-label\" class=\"setting-label\"> </span></div> <span class=\"setting-description secret-key-storage-status svelte-1ylomt1\"> </span> <!></div></div> <!>  <!></div>"), g9 = {
	hash: "svelte-1ylomt1",
	code: ".secret-key-storage-section.svelte-1ylomt1 {gap:10px;}.secret-key-storage-icon.svelte-1ylomt1 {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.setting-label-group.svelte-1ylomt1 {display:flex;flex-direction:column;gap:4px;min-width:0;margin-block:auto;}.setting-description.svelte-1ylomt1 {margin:0;color:var(--text-muted);font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;}.secret-key-storage-changed.svelte-1ylomt1 {margin:0;font-size:0.875rem;}.secret-key-storage-changed.svelte-1ylomt1:focus,\n    .secret-key-export-result.svelte-1ylomt1:focus {outline:none;}.secret-key-storage-buttons.svelte-1ylomt1 {display:flex;flex-wrap:wrap;gap:8px;}.secret-key-group.svelte-1ylomt1 {display:flex;flex-direction:column;gap:6px;min-width:0;margin-top:4px;}.secret-key-group-title.svelte-1ylomt1 {color:var(--text-muted);font-size:0.8125rem;font-weight:600;line-height:1.4;}.secret-key-action-list.svelte-1ylomt1 {margin:0;padding:0;list-style:none;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;}.secret-key-action-item.svelte-1ylomt1 + .secret-key-action-item:where(.svelte-1ylomt1) {border-top:1px solid var(--border);}.secret-key-action.svelte-1ylomt1 {display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;padding:10px 12px;border:0;background:transparent;color:var(--text);font:inherit;text-align:left;cursor:pointer;}.secret-key-action.svelte-1ylomt1:hover:not(:disabled) {background:var(--btn-hover-bg);}.secret-key-action.svelte-1ylomt1:focus-visible {outline:2px solid var(--accent-color);outline-offset:-2px;}.secret-key-action.svelte-1ylomt1:disabled {cursor:default;opacity:0.6;}.secret-key-action.danger.svelte-1ylomt1 {color:var(--danger);}.secret-key-action-label.svelte-1ylomt1 {min-width:0;overflow-wrap:anywhere;}.expanded.svelte-1ylomt1 > .secret-key-action:where(.svelte-1ylomt1) {font-weight:600;}.secret-key-action-chevron.svelte-1ylomt1 {width:20px;height:20px;flex:0 0 20px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);transition:transform 0.15s ease;}.expanded.svelte-1ylomt1 .secret-key-action-chevron:where(.svelte-1ylomt1) {transform:rotate(180deg);}\n\n    @media (prefers-reduced-motion: reduce) {.secret-key-action-chevron.svelte-1ylomt1 {transition:none;}\n    }.secret-key-storage-buttons.svelte-1ylomt1 {justify-content:flex-end;}\n\n    /* Button pads only some variants (not \"danger\"), and caps \"default\" at\n       100px: give every button here room for its label. */.secret-key-storage-buttons.svelte-1ylomt1 button {flex:0 1 auto;min-width:0;max-width:100%;padding:8px 16px;overflow-wrap:anywhere;}.secret-key-storage-form.svelte-1ylomt1 {display:flex;flex-direction:column;gap:10px;min-width:0;padding:2px 12px 12px;}.secret-key-field.svelte-1ylomt1 {display:flex;flex-direction:column;gap:4px;min-width:0;}.secret-key-field.svelte-1ylomt1 input:where(.svelte-1ylomt1) {width:100%;min-width:0;min-height:44px;box-sizing:border-box;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.secret-key-export-option.svelte-1ylomt1 {display:flex;align-items:center;gap:6px;}.secret-key-export-result.svelte-1ylomt1 {display:flex;flex-direction:column;gap:8px;min-width:0;padding:10px;border:1px solid var(--border);border-radius:var(--radius);}.secret-key-exported-value.svelte-1ylomt1 {margin:0;font-family:monospace;font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;user-select:all;}.secret-key-exported-value.hidden-value.svelte-1ylomt1 {color:var(--text-muted);font-family:inherit;user-select:none;}.secret-key-export-copy-status.svelte-1ylomt1 {margin:0;font-size:0.875rem;}.visually-hidden-username.svelte-1ylomt1 {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.form-error.svelte-1ylomt1 {margin:0;color:var(--danger);font-size:0.875rem;line-height:1.4;overflow-wrap:anywhere;}"
};
function _9(e, t) {
	ta(t, !0), or(e, g9);
	let n = () => fi(tl, "$_", r), [r, i] = ci(), a = {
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
	}, o = /* @__PURE__ */ new Set(["forget", "passkey-disable"]), c = /* @__PURE__ */ new Set([
		"passkey_create_cancelled",
		"passkey_create_prf_unavailable",
		"passkey_create_failed"
	]), l = /* @__PURE__ */ new Set([
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_not_registered",
		"identity_mismatch"
	]), u = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable"
	]), f = z(0), p = B(() => (G(f), t.secretKeyStorage.getStatus(t.pubkeyHex))), m = B(() => (G(f), G(p)?.storage === "encrypted" && (t.secretKeyStorage.passkey?.has(t.pubkeyHex) ?? !1))), h = z(!1), g = B(function() {
		let e = (e) => G(h) ? [e] : [];
		switch (G(p)?.storage) {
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
			case "encrypted": return G(m) ? [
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
	}), _ = B(() => G(g).length > 0 ? [...G(g), "export"] : G(g)), v = z(!1);
	si(() => {
		let e = !0, n = setTimeout(() => {
			P(v, !0);
		}, 1500), r = (t) => {
			e && (clearTimeout(n), G(v) || P(h, t, !0), P(v, !0));
		};
		return t.secretKeyStorage.passkey ? t.secretKeyStorage.passkey.isSupported().then(r, () => r(!1)) : (clearTimeout(n), P(v, !0)), () => {
			e = !1, clearTimeout(n);
		};
	});
	let y = z(null), b = z(""), x = z(""), S = z(""), C = z(""), w = z(!1), T = z(!1), E = z(!1), D = "", O = z(""), k = z(null), ee = z(!1), A = z(""), j = z(!1), M = z(null), te = B(() => G(y) ? a[G(y)] : null), N = B(() => G(y) === "export"), ne = B(() => G(N) ? G(p)?.storage === "encrypted" : !!G(te)?.needsCurrentPassword), re = B(() => G(N) ? G(p)?.storage !== "encrypted" || G(ee) : !!G(te)?.needsNewPassword), ie = B(() => G(N) ? `settingsDialog.secret_key_export_hint_${G(p)?.storage}` : G(te)?.hintKey), ae = B(() => G(p)?.storage === "none" && (G(N) || !!G(te)?.storage && G(te).storage !== "none")), oe = B(() => !!G(te) && (G(ne) || G(re))), se = B(() => {
		try {
			return sa.npubEncode(t.pubkeyHex);
		} catch {
			return "";
		}
	});
	function ce() {
		P(b, ""), D = "", P(x, ""), P(S, ""), P(C, ""), P(w, !1), P(T, !1), P(O, ""), P(ee, !1);
	}
	function le(e) {
		let t = e.currentTarget;
		fa(e) ? D = "" : G(b) && t.value !== G(b) && (t.value && t.value === G(S) ? t.value = G(b) : D = G(b));
	}
	function ue(e) {
		let { value: t } = e.currentTarget;
		D && t === G(b) && !fa(e) && P(b, D, !0), D = "";
	}
	function de() {
		P(A, ""), P(j, !1), P(M, null);
	}
	function fe(e) {
		G(E) || (ce(), de(), P(k, null), P(y, e, !0));
	}
	let pe = ur({}), me = z(null), he = z(null);
	async function ge(e) {
		await li(), e()?.focus();
	}
	function _e() {
		let e = G(y);
		fe(null), e && ge(() => pe[e]);
	}
	function et() {
		de(), ge(() => pe.export);
	}
	async function tt() {
		if (!G(A)) return;
		let e = await _n(G(A), "ncryptsec");
		P(M, e ? "settingsDialog.secret_key_export_copied" : "settingsDialog.secret_key_export_copy_failed", !0);
	}
	function nt(e) {
		let { code: t, detail: r } = sn(e);
		return ca(function(e) {
			if (u.has(e)) return n()(`loginDialog.${e}`);
			if (G(ae)) {
				if (e === "secret_key_required" || e === "invalid_secret") return n()(`loginDialog.${e}`);
				if (e === "identity_mismatch") return n()("unlockDialog.identity_mismatch");
			}
			return G(N) && G(ne) && e === "identity_mismatch" ? n()("unlockDialog.identity_mismatch") : c.has(e) ? n()(`passkeyCreate.${e}`) : e === "passkey_unsupported" ? n()("passkeyCreate.passkey_unsupported") : e === "passkey_cancelled" ? n()("unlockDialog.passkey_cancelled") : l.has(e) ? n()("settingsDialog.secret_key_passkey_confirm_failed") : e === "password_too_short" ? n()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "secret_key_unavailable" ? n()(G(N) ? "settingsDialog.secret_key_export_unavailable" : "settingsDialog.secret_key_unavailable") : n()(G(N) ? "settingsDialog.secret_key_export_failed" : "settingsDialog.secret_key_change_failed");
		}(t), r);
	}
	async function rt(e) {
		if (G(y) === "passkey-enable" || G(y) === "passkey-disable") {
			let e = t.secretKeyStorage.passkey;
			return e ? G(y) === "passkey-enable" ? e.enable(t.pubkeyHex, G(b)) : e.disable(t.pubkeyHex) : "passkey_unsupported";
		}
		return e.storage ? t.secretKeyStorage.change(t.pubkeyHex, {
			storage: e.storage,
			...it()
		}) : "error_saving";
	}
	function it() {
		return {
			...G(re) ? { password: G(S) } : {},
			...G(ne) ? { currentPassword: G(b) } : {},
			...G(ae) ? { secretKey: G(x).trim() } : {}
		};
	}
	async function at() {
		let e = await t.secretKeyStorage.exportNcryptsec(t.pubkeyHex, it());
		if ("error" in e) return e.error;
		P(A, e.ncryptsec, !0), P(j, !1), P(M, null);
	}
	async function ot(e) {
		if (e.preventDefault(), G(E) || !G(te)) return;
		let t = G(te) ? G(ae) && !G(x).trim() ? n()("loginDialog.secret_key_required") : G(ne) && !G(b) ? n()("loginDialog.password_required") : G(re) ? G(S) ? s(G(S)) ? G(S) === G(C) ? null : n()("loginDialog.password_mismatch") : n()("loginDialog.password_too_short", { values: { min: 8 } }) : n()("loginDialog.password_required") : null : null;
		if (t) P(O, t, !0);
		else {
			P(E, !0), P(O, "");
			try {
				if (G(N)) {
					let e = await at();
					if (e) {
						P(O, nt(e), !0);
						return;
					}
					ce(), P(y, null), ge(() => G(he));
					return;
				}
				let e = await rt(G(te));
				if (e) {
					P(O, nt(e), !0);
					return;
				}
				P(k, G(y) === "passkey-enable" || G(y) === "passkey-disable" ? "settingsDialog.secret_key_passkey_changed" : "settingsDialog.secret_key_changed", !0), ce(), P(y, null), P(f, G(f) + 1), ge(() => G(me));
			} catch {
				P(O, n()(G(N) ? "settingsDialog.secret_key_export_failed" : "settingsDialog.secret_key_change_failed"), !0);
			} finally {
				P(E, !1);
			}
		}
	}
	var st = J(), ct = Y(st), lt = (e) => {
		var t = h9();
		{
			let e = (e) => {
				var t = J(), r = Y(t), i = (e) => {
					var t = o9(), r = U(t), i = (e) => {
						var t = f7(), r = K(t, !0);
						R((e) => W(r, e), [() => n()(G(ie))]), q(e, t);
					};
					H(r, (e) => {
						G(ie) && e(i);
					});
					var a = Z(r, 2), s = (e) => {
						var t = m7(), r = U(t), i = K(r, !0), a = Z(r, 2);
						{
							let e = B(() => n()("unlockDialog.show_secret_key"));
							la(a, {
								get showLabel() {
									return G(e);
								},
								get shown() {
									return G(w);
								},
								set shown(e) {
									P(w, e, !0);
								},
								children: (e, t) => {
									var n = p7();
									gr(n), X(n, "spellcheck", !1), R(() => {
										X(n, "type", G(w) ? "text" : "password"), nr(n, "disabled", G(E));
									}), hi("input", n, (e) => da(e, G(x)), !0), _r("change", n, (e) => da(e, G(x))), _r("input", n, () => P(O, "")), ti(n, () => G(x), (e) => P(x, e)), q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(t), R((e) => W(i, e), [() => n()("unlockDialog.secret_key_label")]), q(e, t);
					};
					H(a, (e) => {
						G(ae) && e(s);
					});
					var c = Z(a, 2), l = (e) => {
						var t = h7();
						gr(t), R(() => gi(t, G(se))), q(e, t);
					};
					H(c, (e) => {
						G(oe) && e(l);
					});
					var u = Z(c, 2), f = (e) => {
						var t = _7(), r = U(t), i = K(r, !0), a = Z(r, 2);
						{
							let e = B(() => n()("loginDialog.show_password"));
							la(a, {
								get showLabel() {
									return G(e);
								},
								get shown() {
									return G(T);
								},
								set shown(e) {
									P(T, e, !0);
								},
								children: (e, t) => {
									var n = g7();
									gr(n), X(n, "spellcheck", !1), R(() => {
										X(n, "type", G(T) ? "text" : "password"), nr(n, "disabled", G(E));
									}), hi("input", n, le, !0), _r("input", n, () => P(O, "")), ti(n, () => G(b), (e) => P(b, e)), q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(t), R((e) => W(i, e), [() => n()("settingsDialog.secret_key_current_password")]), q(e, t);
					};
					H(u, (e) => {
						G(ne) && e(f);
					});
					var m = Z(u, 2), h = (e) => {
						var t = e9(), r = U(t);
						gr(r);
						var i = Z(r);
						L(t), R((e) => {
							nr(r, "disabled", G(E)), W(i, ` ${e ?? ""}`);
						}, [() => n()("settingsDialog.secret_key_export_other_password")]), _r("change", r, () => {
							P(S, ""), P(C, ""), P(O, "");
						}), ai(r, () => G(ee), (e) => P(ee, e)), q(e, t);
					};
					H(m, (e) => {
						G(N) && G(p).storage === "encrypted" && e(h);
					});
					var g = Z(m, 2), _ = (e) => {
						var t = i9(), r = Y(t), i = (e) => {
							var t = t9(), r = K(t, !0);
							R((e) => W(r, e), [() => n()("settingsDialog.secret_key_export_password_warning")]), q(e, t);
						};
						H(r, (e) => {
							G(N) && e(i);
						});
						var a = Z(r, 2), o = U(a), s = K(o, !0), c = Z(o, 2);
						{
							let e = B(() => n()("loginDialog.show_password"));
							la(c, {
								get showLabel() {
									return G(e);
								},
								get shown() {
									return G(T);
								},
								set shown(e) {
									P(T, e, !0);
								},
								children: (e, t) => {
									var n = n9();
									gr(n), X(n, "spellcheck", !1), R(() => {
										X(n, "type", G(T) ? "text" : "password"), nr(n, "disabled", G(E));
									}), hi("input", n, (e) => {
										ue(e), ua(e, G(S));
									}, !0), _r("change", n, (e) => ua(e, G(S))), _r("input", n, () => P(O, "")), ti(n, () => G(S), (e) => P(S, e)), q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(a);
						var l = Z(a, 2), u = U(l), d = K(u, !0), f = Z(u, 2);
						{
							let e = B(() => n()("loginDialog.show_password"));
							la(f, {
								get showLabel() {
									return G(e);
								},
								get shown() {
									return G(T);
								},
								set shown(e) {
									P(T, e, !0);
								},
								children: (e, t) => {
									var n = r9();
									gr(n), X(n, "spellcheck", !1), R(() => {
										X(n, "type", G(T) ? "text" : "password"), nr(n, "disabled", G(E));
									}), hi("input", n, (e) => ua(e, G(C)), !0), _r("change", n, (e) => ua(e, G(C))), _r("input", n, () => P(O, "")), ti(n, () => G(C), (e) => P(C, e)), q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						L(l), R((e, t) => {
							W(s, e), W(d, t);
						}, [() => n()("settingsDialog.secret_key_new_password"), () => n()("settingsDialog.secret_key_new_password_confirm")]), q(e, t);
					};
					H(g, (e) => {
						G(re) && e(_);
					});
					var v = Z(g, 2), D = (e) => {
						var t = a9(), n = K(t, !0);
						R(() => W(n, G(O))), q(e, t);
					};
					H(v, (e) => {
						G(O) && e(D);
					});
					var k = Z(v, 2), A = U(k);
					d(A, {
						variant: "default",
						shape: "rounded",
						className: "secret-key-cancel",
						get disabled() {
							return G(E);
						},
						onClick: _e,
						children: (e, t) => {
							I();
							var r = Q();
							R((e) => W(r, e), [() => n()("common.cancel")]), q(e, r);
						},
						$$slots: { default: !0 }
					});
					var j = Z(A, 2);
					{
						let e = B(() => G(y) && o.has(G(y)) ? "danger" : "primary"), t = B(() => G(E) ? "loading" : "");
						d(j, {
							get variant() {
								return G(e);
							},
							shape: "rounded",
							type: "submit",
							get className() {
								return `secret-key-apply ${G(t) ?? ""}`;
							},
							get disabled() {
								return G(E);
							},
							children: (e, t) => {
								var r = J(), i = Y(r), a = (e) => {
									pn(e, { showLoader: !0 });
								}, o = (e) => {
									var t = Q();
									R((e) => W(t, e), [() => n()(G(te).labelKey)]), q(e, t);
								};
								H(i, (e) => {
									G(E) ? e(a) : e(o, -1);
								}), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(k), L(t), hi("submit", t, ot), q(e, t);
				};
				H(r, (e) => {
					G(te) && e(i);
				}), q(e, t);
			}, it = (t, r = ui) => {
				var i = s9();
				let s;
				var c = U(i);
				let l;
				var u = U(c), d = K(u, !0);
				I(2), L(c), ei(c, (e) => pe[r()] = e, () => pe?.[r()]);
				var f = Z(c, 2), p = (t) => {
					e(t);
				};
				H(f, (e) => {
					G(y) === r() && e(p);
				}), L(i), R((e, t) => {
					s = ii(i, 1, "secret-key-action-item svelte-1ylomt1", null, s, { expanded: G(y) === r() }), l = ii(c, 1, `secret-key-action secret-key-action-${r() ?? ""}`, "svelte-1ylomt1", l, { danger: e }), X(c, "aria-expanded", G(y) === r()), X(c, "aria-controls", G(y) === r() ? "secret-key-storage-form" : void 0), nr(c, "disabled", G(E)), W(d, t);
				}, [() => o.has(r()), () => n()(a[r()].labelKey)]), _r("click", c, () => fe(G(y) === r() ? null : r())), q(t, i);
			};
			var r = U(t), i = U(r), s = U(i), c = Z(U(s), 2), l = K(c, !0);
			L(s);
			var u = Z(s, 2), f = K(u, !0), h = Z(u, 2), D = (e) => {
				var t = c9(), r = K(t, !0);
				R((e) => W(r, e), [() => n()("settingsDialog.secret_key_status_passkey_also")]), q(e, t);
			};
			H(h, (e) => {
				G(m) && e(D);
			}), L(i), L(r);
			var ce = Z(r, 2), de = (e) => {
				var t = l9(), r = K(t, !0);
				ei(t, (e) => P(me, e), () => G(me)), R((e) => W(r, e), [() => n()(G(k))]), q(e, t);
			};
			H(ce, (e) => {
				G(k) && e(de);
			});
			var ge = Z(ce, 2), nt = (e) => {
				var t = t9(), r = K(t, !0);
				R((e) => W(r, e), [() => n()("settingsDialog.secret_key_unavailable")]), q(e, t);
			}, rt = (e) => {
				var t = m9(), r = Y(t), i = (e) => {
					var t = u9(), r = U(t), i = K(r, !0), a = Z(r, 2);
					sr(a, 20, () => G(g), (e) => e, (e, t) => {
						it(e, () => t);
					}), L(a), L(t), R((e) => W(i, e), [() => n()("settingsDialog.secret_key_change_heading")]), q(e, t);
				};
				H(r, (e) => {
					G(g).length > 0 && e(i);
				});
				var a = Z(r, 2), o = (e) => {
					var t = p9(), r = U(t), i = K(r, !0), a = Z(r, 2), o = (e) => {
						var t = f9(), r = U(t), i = K(r, !0), a = Z(r, 2);
						let o;
						var s = K(a, !0), c = Z(a, 2), l = K(c, !0), u = Z(c, 2), f = U(u);
						d(f, {
							variant: "default",
							shape: "rounded",
							className: "secret-key-export-toggle",
							get "aria-pressed"() {
								return G(j);
							},
							onClick: () => P(j, !G(j)),
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()(G(j) ? "settingsDialog.secret_key_export_hide" : "settingsDialog.secret_key_export_show")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
						var p = Z(f, 2);
						d(p, {
							variant: "default",
							shape: "rounded",
							className: "secret-key-export-copy",
							onClick: () => void tt(),
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.secret_key_export_copy")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
						var m = Z(p, 2);
						d(m, {
							variant: "default",
							shape: "rounded",
							className: "secret-key-export-close",
							onClick: et,
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.secret_key_export_close")]), q(e, r);
							},
							$$slots: { default: !0 }
						}), L(u);
						var h = Z(u, 2), g = (e) => {
							var t = d9(), r = K(t, !0);
							R((e) => W(r, e), [() => n()(G(M))]), q(e, t);
						};
						H(h, (e) => {
							G(M) && e(g);
						}), L(t), ei(t, (e) => P(he, e), () => G(he)), R((e, t, n) => {
							W(i, e), o = ii(a, 1, "secret-key-exported-value svelte-1ylomt1", null, o, { "hidden-value": !G(j) }), W(s, t), W(l, n);
						}, [
							() => n()("settingsDialog.secret_key_exported"),
							() => G(j) ? G(A) : n()("settingsDialog.secret_key_exported_hidden"),
							() => n()("settingsDialog.secret_key_export_password_warning")
						]), q(e, t);
					};
					H(a, (e) => {
						G(A) && e(o);
					});
					var s = Z(a, 2), c = U(s);
					it(c, () => "export"), L(s), L(t), R((e) => W(i, e), [() => n()("settingsDialog.secret_key_backup_heading")]), q(e, t);
				}, s = B(() => G(_).includes("export"));
				H(a, (e) => {
					G(s) && e(o);
				}), q(e, t);
			};
			H(ge, (e) => {
				G(p).available ? G(v) && e(rt, 1) : e(nt);
			}), L(t), R((e, t) => {
				W(l, e), W(f, t);
			}, [() => n()("settingsDialog.secret_key_storage"), () => n()(`settingsDialog.secret_key_status_${G(p).storage}`)]);
		}
		q(e, t);
	};
	H(ct, (e) => {
		G(p) && e(lt);
	}), q(e, st), cr(), i();
}
n([
	"change",
	"input",
	"click"
]);
var eS = r("<div class=\"help-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), tS = r("<div class=\"settings-header svelte-1ud3sov\"><div class=\"first-row svelte-1ud3sov\"><div class=\"site-title svelte-1ud3sov\"><span class=\"site-name svelte-1ud3sov\">eHagaki</span> <span class=\"cache-version svelte-1ud3sov\"> </span></div> <!></div> <!></div>"), nS = r("<!> <!> <!>", 1), rS = r("<div class=\"language-setting-icon setting-menu-icon setting-menu-mask-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div> <span class=\"btn-text svelte-1ud3sov\"> </span>", 1), iS = r("<span class=\"settings-category-label svelte-1ud3sov\"> </span> <span class=\"settings-category-chevron svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></span>", 1), aS = r("<!> <div class=\"top-settings svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row top-setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span id=\"theme-mode-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row top-setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div> <nav class=\"settings-category-list svelte-1ud3sov\"></nav>", 1), oS = r("<!> <!>", 1), sS = r("<span class=\"form-error svelte-1ud3sov\" role=\"alert\"> </span>"), cS = r("<div class=\"setting-section color-settings-section svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon color-settings-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <div class=\"color-settings-content svelte-1ud3sov\"><div class=\"color-settings-heading-row svelte-1ud3sov\"><div class=\"setting-label-with-icon color-settings-heading svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div> <div class=\"color-setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><label class=\"setting-label svelte-1ud3sov\" for=\"accent-color-input\"> </label> <span class=\"setting-description svelte-1ud3sov\"> </span></div> <div class=\"color-setting-controls svelte-1ud3sov\"><input type=\"color\" class=\"svelte-1ud3sov\"/> <input id=\"accent-color-input\" class=\"color-hex-input svelte-1ud3sov\" type=\"text\" inputmode=\"text\" autocomplete=\"off\"/></div></div> <!> <div class=\"color-setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><label class=\"setting-label svelte-1ud3sov\" for=\"base-color-input\"> </label> <span class=\"setting-description svelte-1ud3sov\"> </span></div> <div class=\"color-setting-controls svelte-1ud3sov\"><input type=\"color\" class=\"svelte-1ud3sov\"/> <input id=\"base-color-input\" class=\"color-hex-input svelte-1ud3sov\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" placeholder=\"#RRGGBB\"/></div></div> <!></div></div>"), lS = r("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon media-placement-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"media-free-placement-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>"), uS = r("<div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon client-tag-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"client-tag-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"notification-group svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon quote-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"quote-notification-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon reply-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"reply-notification-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon fail-closed-content-warning-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"fail-closed-content-warning-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div>", 1), dS = r("<option class=\"svelte-1ud3sov\"> </option>"), fS = r("<label class=\"footer-shortcut-slot svelte-1ud3sov\"><span class=\"svelte-1ud3sov\"> </span> <select class=\"footer-shortcut-select svelte-1ud3sov\"><option class=\"svelte-1ud3sov\"> </option><!></select></label>"), pS = r("<div class=\"setting-section footer-shortcut-settings svelte-1ud3sov\"><div class=\"setting-label-with-icon footer-shortcuts-setting-heading svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon footer-shortcuts-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span class=\"setting-label svelte-1ud3sov\"> </span></div> <div class=\"footer-shortcut-slots svelte-1ud3sov\"></div></div> <div class=\"hide-mascot-flavor-group svelte-1ud3sov\"><div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><img class=\"setting-menu-icon mascot-setting-icon svelte-1ud3sov\" alt=\"\" aria-hidden=\"true\"/> <span id=\"hide-mascot-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon flavor-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"hide-flavor-text-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <div class=\"setting-control svelte-1ud3sov\"><!></div></div></div></div>", 1), mS = r("<div class=\"external-nostr-client-custom-url svelte-1ud3sov\"><label for=\"external-nostr-client-custom-url-input\" class=\"setting-label svelte-1ud3sov\"> </label> <span id=\"external-nostr-client-custom-url-description\" class=\"setting-description svelte-1ud3sov\"> </span> <input id=\"external-nostr-client-custom-url-input\" type=\"url\" inputmode=\"url\" aria-describedby=\"external-nostr-client-custom-url-description\" class=\"svelte-1ud3sov\"/> <!></div>"), hS = r("<!> <!> <!> <div class=\"setting-section svelte-1ud3sov\"><div class=\"setting-row setting-row-with-note svelte-1ud3sov\"><div class=\"setting-label-group svelte-1ud3sov\"><div class=\"setting-label-row svelte-1ud3sov\"><div class=\"setting-label-with-icon svelte-1ud3sov\"><span class=\"setting-menu-icon setting-menu-mask-icon external-nostr-client-setting-icon svelte-1ud3sov\" aria-hidden=\"true\"></span> <span id=\"external-nostr-client-label\" class=\"setting-label svelte-1ud3sov\"> </span></div> <!></div></div> <select class=\"setting-control external-nostr-client-select svelte-1ud3sov\" id=\"external-nostr-client-select\" aria-labelledby=\"external-nostr-client-label\"></select></div> <!></div>", 1), gS = r("<div class=\"github-icon svg-icon svelte-1ud3sov\" aria-hidden=\"true\"></div>"), _S = r("<div class=\"setting-section settings-about svelte-1ud3sov\"><div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><a class=\"settings-about-author-link svelte-1ud3sov\" href=\"https://lokuyow.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\"> </a></div></div> <div class=\"setting-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control svelte-1ud3sov\"><!></div></div> <div class=\"setting-row settings-about-tip-row svelte-1ud3sov\"><span class=\"setting-label svelte-1ud3sov\"> </span> <div class=\"setting-control settings-about-tip-control svelte-1ud3sov\"><any-zap></any-zap></div></div></div>"), eC = r("<!> <!> <div><!> <!> <!> <!> <!> <!> <!></div>", 1), tC = {
	hash: "svelte-1ud3sov",
	code: ".settings-dialog :where(button:not(.bui-switch)) {min-inline-size:44px;min-block-size:44px;}\n\n    /* SettingsDialog固有: paddingなしのdialog-content */.settings-dialog .dialog-content {padding:0;}.settings-dialog .setting-label {font-weight:normal;}.settings-header.svelte-1ud3sov {display:flex;flex-direction:column;align-items:center;justify-content:space-between;font-weight:bold;font-size:1.3rem;width:100%;padding:8px 12px;gap:2px;border-bottom:1px solid var(--border-hr);}.first-row.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;}.site-title.svelte-1ud3sov {display:flex;align-items:baseline;gap:8px;.site-name:where(.svelte-1ud3sov) {font-size:1.5rem;font-weight:bold;letter-spacing:0.5px;}.cache-version:where(.svelte-1ud3sov) {font-size:1rem;color:var(--text-light);}}.github-link-btn.circle,\n    .help-btn.circle {width:44px;height:44px;min-width:44px;min-height:44px;--btn-bg: var(--dialog-bg);}.github-link-btn.circle {.github-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6769746875622d6d61726b2e737667);width:26px;height:26px;}}.help-btn.circle {.help-icon {mask-image:var(--ehagaki-icon-68656c705f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:30px;height:30px;}}.settings-about-tip-row.svelte-1ud3sov {flex-wrap:wrap;align-items:center;gap:8px 16px;}.settings-about-tip-control.svelte-1ud3sov {flex:1 1 220px;min-width:0;justify-content:flex-end;}.settings-about-tip-control.svelte-1ud3sov any-zap:where(.svelte-1ud3sov) {max-width:100%;min-width:0;}.top-settings.svelte-1ud3sov {display:flex;flex-direction:column;gap:10px;}\n\n    /* 狭い埋め込みでは、はみ出す前に操作部を次の行へ送る */.top-setting-row.svelte-1ud3sov {flex-wrap:wrap;gap:4px 8px;padding-inline-start:12px;}.top-setting-row.svelte-1ud3sov .setting-control:where(.svelte-1ud3sov) {margin-inline-start:auto;}.top-setting-row .theme-mode-group {flex-wrap:wrap;margin-inline-start:auto;}.settings-category-list.svelte-1ud3sov {display:flex;flex-direction:column;gap:0;}.settings-dialog button.settings-category-button {width:100%;justify-content:space-between;gap:12px;min-height:50px;height:50px;padding-inline:12px;border-radius:0;border:none;font-weight:normal;--btn-bg: var(--dialog-bg);background-color:transparent;background-image:none;}\n\n    @media (hover: hover) and (pointer: fine) {.settings-dialog button.settings-category-button:hover:not(:disabled) {background-color:var(--button-hover-bg);color:var(--button-hover-color);}\n                .settings-dialog\n                    button.settings-category-button:hover:not(:disabled)\n                    .settings-category-chevron\n             {color:inherit;background-color:currentColor;translate:4px 0;}\n    }.settings-category-label.svelte-1ud3sov {min-width:0;text-align:start;font-weight:normal;}.settings-category-chevron.svelte-1ud3sov {width:24px;height:24px;flex:0 0 24px;background-color:currentColor;transition:translate var(--motion-base) var(--ease-out);}.settings-category-chevron.svelte-1ud3sov {color:var(--text-muted);--svg: var(--text-muted);mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.settings-about-author-link.svelte-1ud3sov {font-size:1rem;color:var(--text-light);text-decoration:underline;}.modal-body.svelte-1ud3sov {padding:16px;display:flex;flex-direction:column;gap:30px;width:100%;overflow-y:auto;}\n    /* 一覧から中へ進んだことが分かるよう、カテゴリの中身を右から出す。余白（16px）を超えると横スクロールバーが出る */.category-page.svelte-1ud3sov > * {\n        animation: svelte-1ud3sov-settings-category-enter var(--motion-enter) var(--ease-enter);}\n    @keyframes svelte-1ud3sov-settings-category-enter {\n        from {\n            transform: translateX(16px);\n        }\n    }.footer-shortcut-slots.svelte-1ud3sov {display:flex;flex-direction:column;gap:12px;padding-inline-start:calc(24px + var(--setting-label-icon-gap));}.footer-shortcut-slot.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;gap:12px;}.footer-shortcut-select.svelte-1ud3sov {flex:0 1 260px;min-width:0;min-height:44px;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);}.setting-label-with-icon.svelte-1ud3sov {flex:1 1 auto;}.language-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-7472616e736c6174655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.media-placement-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6f70656e5f776974685f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.color-settings-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636f6c6f72735f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.external-nostr-client-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.footer-shortcuts-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f626f74746f6d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.mascot-setting-icon.svelte-1ud3sov {filter:grayscale(1);object-fit:contain;}.flavor-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636861745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.quote-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.reply-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.client-tag-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-6c6162656c5f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.fail-closed-content-warning-setting-icon.svelte-1ud3sov {mask-image:var(--ehagaki-icon-7669736962696c6974795f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.setting-row-with-note.svelte-1ud3sov {align-items:flex-start;}.setting-label-group.svelte-1ud3sov,\n    .hide-mascot-flavor-group.svelte-1ud3sov,\n    .notification-group.svelte-1ud3sov {display:flex;flex-direction:column;}.setting-label-group.svelte-1ud3sov {gap:4px;min-width:0;margin-block:auto;}.external-nostr-client-select.svelte-1ud3sov {min-width:160px;min-height:44px;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.external-nostr-client-custom-url.svelte-1ud3sov {display:flex;flex-direction:column;gap:6px;margin-top:12px;}.external-nostr-client-custom-url.svelte-1ud3sov input:where(.svelte-1ud3sov) {width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.external-nostr-client-custom-url.svelte-1ud3sov input[aria-invalid=\"true\"]:where(.svelte-1ud3sov) {border-color:var(--danger);}.setting-description.svelte-1ud3sov {color:var(--text-muted);font-size:0.875rem;line-height:1.4;}.form-error.svelte-1ud3sov {color:var(--danger);font-size:0.875rem;line-height:1.4;}.setting-label-row.svelte-1ud3sov {display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}.setting-label-row.svelte-1ud3sov .setting-label-with-icon:where(.svelte-1ud3sov) {flex:0 1 auto;max-width:calc(100% - 50px);}.bui-switch {position:relative;display:inline-block;width:90px;height:44px;--btn-bg: var(--toggle-bg);background-color:var(--btn-bg);opacity:0.2;border-radius:var(--radius);border:none;padding:0;cursor:pointer;transition:opacity 0.2s;flex-shrink:0;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {opacity:0.15;background:var(--btn-bg);transition:none;}\n        }}button.bui-switch[data-state=\"checked\"] {opacity:1;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {opacity:0.9;}\n        }}.bui-switch[data-disabled] {cursor:not-allowed;opacity:0.5;}.bui-switch-thumb {position:absolute;display:block;height:38px;width:38px;left:3px;bottom:3px;background-color:var(--toggle-circle);translate:0 0;transition:translate var(--motion-base) var(--ease-spring),\n            scale var(--motion-fast) ease-out;\n        /* 外枠（--radius）との余白 3px に合わせて、角を 1 段小さくする */border-radius:2px;}.bui-switch:active:not([data-disabled]) .bui-switch-thumb {scale:0.88;}.bui-switch[data-state=\"checked\"] .bui-switch-thumb {translate:46px 0;}\n\n    @media (prefers-reduced-motion: reduce) {.bui-switch {transition:none;}.bui-switch-thumb,\n        .bui-switch:active:not([data-disabled]) .bui-switch-thumb {transition:none;scale:1;}\n    }.theme-mode-group {display:flex;gap:4px;flex-wrap:nowrap;button {min-width:74px;min-height:50px;padding:8px 10px;font-size:0.875rem;font-weight:normal;}}.color-settings-section.svelte-1ud3sov {gap:10px;}.color-settings-section.svelte-1ud3sov {display:grid;grid-template-columns:24px minmax(0, 1fr);column-gap:16px;align-items:start;}.color-settings-content.svelte-1ud3sov {display:flex;flex-direction:column;gap:10px;min-width:0;}.color-settings-heading-row.svelte-1ud3sov {display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;}.color-settings-heading.svelte-1ud3sov {min-height:24px;flex:1 1 auto;min-width:0;}.color-setting-row.svelte-1ud3sov,\n    .color-setting-controls.svelte-1ud3sov {display:flex;gap:10px;}.color-setting-row.svelte-1ud3sov {align-items:center;justify-content:space-between;}.color-setting-controls.svelte-1ud3sov {align-items:center;flex-shrink:0;}.color-setting-controls.svelte-1ud3sov input[type=\"color\"]:where(.svelte-1ud3sov) {width:44px;height:44px;padding:2px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);cursor:pointer;}.color-hex-input.svelte-1ud3sov {width:104px;min-height:44px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.color-hex-input[aria-invalid=\"true\"].svelte-1ud3sov {border-color:var(--danger);}.reset-theme-colors-btn.rounded {flex-shrink:0;min-height:44px;}\n\n    @media (max-width: 430px) {.color-setting-row.svelte-1ud3sov {align-items:flex-start;flex-direction:column;}.color-setting-controls.svelte-1ud3sov {align-self:flex-end;}\n    }.footer-shortcut-settings.svelte-1ud3sov {gap:10px;}"
};
function nC(e, t) {
	ta(t, !0), or(e, tC);
	let n = () => fi(tl, "$_", i), r = () => fi(ft, "$locale", i), [i, a] = ci(), s = di(t, "show", 15, !1), m = di(t, "onRefreshRelaysAndProfile", 3, () => {}), _ = di(t, "hostRelayConfigActive", 3, !1), b = di(t, "onOpenWelcomeDialog", 3, void 0), x = di(t, "rxNostr", 3, null), w = di(t, "secretKeyStorage", 3, null), E = B(() => cn.value?.isAuthenticated && cn.value.type === "nsec" && cn.value.pubkey || null), D = B(() => {
		let e = cn.value;
		return e.type === "nsec" && ce.value, co(e);
	}), ee = [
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
	], A = z(null), re = B(() => ee.find((e) => e.id === G(A))?.labelKey ?? ""), ie = null, ae = () => {};
	function ue() {
		return ia().historyEnabled;
	}
	function pe() {
		if (G(A) === null) return;
		ae();
		let e = ie !== null;
		ie = null, P(A, null), e && hn(-1);
	}
	function tt() {
		s() && ie !== null && history.state?.settingsCategoryDepth !== ie && (ie = null, P(A, null));
	}
	function nt() {
		ae();
		let e = ie !== null, n = me();
		e && n && fe(at.getModalId()), e && (ie = null, P(A, null)), s(!1), t.onClose?.(), e && !n && ue() && hn(-2);
	}
	let at = M(() => s(), nt, !0);
	si(() => {
		window.addEventListener("popstate", tt), document.body.addEventListener("keydown", tr);
	}), mi(() => {
		window.removeEventListener("popstate", tt), document.body.removeEventListener("keydown", tr), ae(), ie !== null && ue() && (ie = null, hn(-2));
	});
	let st = B(() => j(n())), dt = B(() => ut(G(st), 2)), pt = z(ur(c.externalNostrClientCustomUrl)), en = z(null), tn = "#1dbf73", rn = z(ur(ot.accentColor ?? tn)), on = z(ur(ot.baseColor ?? "")), sn = z(null), ln = z(null), un = B(() => !c.showMascot || !c.showFlavorText), fn = B(() => mn.value), gn = B(() => ne.value);
	si(() => {
		c.reload(), P(pt, c.externalNostrClientCustomUrl, !0), ot.reload(), P(rn, ot.accentColor ?? tn, !0), P(on, ot.baseColor ?? "", !0), te(), !_() && cn.value?.pubkey && cn.value?.isAuthenticated && _e(cn.value.pubkey);
	}), mt(() => {
		s() ? cn.value?.pubkey && cn.value?.isAuthenticated && _e(cn.value.pubkey) : (ae(), ie = null, P(A, null));
	});
	function er(e) {
		return e instanceof Element && e.closest("dialog[open]") !== null || Array.from(document.body.children).some((e) => e.matches("dialog[open]") || !!e.shadowRoot?.querySelector("dialog[open]"));
	}
	function tr(e) {
		s() && e.key === "Escape" && er(e.composedPath()[0] ?? e.target) && e.stopPropagation();
	}
	function ar() {
		c.locale = r() === "ja" ? "en" : "ja";
	}
	function pr(e, t) {
		P(e === "accent" ? rn : on, t, !0);
		let n = gt(t);
		n && (e === "accent" ? (P(rn, ot.setAccentColor(n) ?? t, !0), P(sn, null)) : (P(on, ot.setBaseColor(n) ?? t, !0), P(ln, null)));
	}
	function hr(e) {
		let t = G(e === "accent" ? rn : on), r = e === "accent" ? ot.accentColor : ot.baseColor, i = e === "base" && !t && !r || gt(t) ? null : n()("settingsDialog.invalid_hex_color");
		P(e === "accent" ? sn : ln, i, !0);
	}
	function ri(e, t) {
		let n = gt(t);
		n && (e === "accent" ? (P(rn, ot.setAccentColor(n) ?? n, !0), P(sn, null)) : (P(on, ot.setBaseColor(n) ?? n, !0), P(ln, null)));
	}
	function ui() {
		ot.reset(), P(rn, tn), P(on, ""), P(sn, null), P(ln, null);
	}
	var _i = { requestClose: function() {
		return s() && nt(), !0;
	} };
	{
		let t = B(() => n()("settings") || "設定"), i = B(() => n()("settingsDialog.image_quality_setting"));
		S(e, {
			onOpenChange: (e) => !e && nt(),
			onInteractOutside: (e, t) => {
				er(t) && e.preventDefault();
			},
			onEscapeKeydown: (e) => {
				er() && e.preventDefault();
			},
			get title() {
				return G(t);
			},
			get description() {
				return G(i);
			},
			contentClass: "settings-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return s();
			},
			set open(e) {
				s(e);
			},
			children: (e, t) => {
				var i = eC(), a = Y(i), s = (e) => {
					var t = tS(), n = U(t), r = U(n), i = Z(U(r), 2), a = K(i, !0);
					L(r);
					var o = Z(r, 2);
					d(o, {
						shape: "circle",
						variant: "default",
						className: "help-btn",
						onClick: () => {
							nt(), b()?.();
						},
						ariaLabel: "Help",
						children: (e, t) => {
							var n = eS();
							q(e, n);
						},
						$$slots: { default: !0 }
					}), L(n), rx(Z(n, 2), {}), L(t), R(() => W(a, G(fn) ? `v${G(fn)}` : "")), q(e, t);
				};
				H(a, (e) => {
					G(A) === null && e(s);
				});
				var S = Z(a, 2), j = (e) => {
					{
						let t = B(() => n()(G(re))), r = B(() => n()("settingsDialog.back"));
						na(e, {
							get title() {
								return G(t);
							},
							onBack: pe,
							get backLabel() {
								return G(r);
							},
							heading: !0
						});
					}
				};
				H(S, (e) => {
					G(A) && e(j);
				});
				var M = Z(S, 2);
				let te;
				var ne = U(M), ce = (e) => {
					var t = aS(), r = Y(t);
					(function(e, t) {
						ta(t, !0), or(e, g8);
						let n = () => fi(tl, "$_", r), [r, i] = ci(), a = lt("ehagaki_icon.svg"), o = z(null), s = z(!1);
						ni(() => {
							if (l8.mode) return;
							let e = pi(() => G(o));
							if (!e?.contains(document.activeElement)) return;
							let t = e.closest("[role=\"dialog\"]");
							li().then(() => t?.focus({ preventScroll: !0 }));
						});
						var c = J(), l = Y(c), u = (e) => {
							var t = h8(), r = U(t), i = U(r), c = Z(i, 2), l = U(c), u = K(l, !0), f = Z(l, 2), p = K(f, !0);
							L(c);
							var m = Z(c, 2), h = (e) => {
								{
									let t = B(() => l8.promptState !== "ready");
									d(e, {
										variant: "outline",
										shape: "rounded",
										contentLayout: "iconText",
										className: "install-btn",
										get "aria-disabled"() {
											return G(t);
										},
										get onClick() {
											return d8;
										},
										children: (e, t) => {
											var r = f8(), i = Z(Y(r), 2), a = K(i, !0);
											R((e) => W(a, e), [() => n()("settingsDialog.install")]), q(e, r);
										},
										$$slots: { default: !0 }
									});
								}
							}, g = (e) => {
								d(e, {
									variant: "outline",
									shape: "rounded",
									contentLayout: "iconText",
									className: "install-btn",
									get "aria-expanded"() {
										return G(s);
									},
									"aria-controls": "pwa-install-guide",
									onClick: () => P(s, !G(s)),
									children: (e, t) => {
										var r = p8(), i = Y(r), a = K(i, !0), o = Z(i, 2);
										let c;
										R((e) => {
											W(a, e), c = ii(o, 1, "install-chevron svg-icon svelte-vl3gph", null, c, { open: G(s) });
										}, [() => n()("settingsDialog.install_ios_show_steps")]), q(e, r);
									},
									$$slots: { default: !0 }
								});
							};
							H(m, (e) => {
								l8.mode === "prompt" ? e(h) : e(g, -1);
							}), L(r);
							var _ = Z(r, 2), v = (e) => {
								var t = m8(), r = U(t), i = U(r), a = U(i), o = U(a);
								I(), L(a);
								var c = Z(a, 2), l = K(c, !0);
								L(i);
								var u = Z(i, 2), d = U(u), f = K(d, !0), p = Z(d, 2), m = K(p, !0);
								L(u);
								var h = Z(u, 2), g = U(h), _ = K(g, !0), v = Z(g, 2), y = K(v, !0);
								L(h), L(r);
								var b = Z(r, 2), x = K(b, !0);
								L(t), R((e, n, r, i, a, c, u) => {
									X(t, "hidden", !G(s)), W(o, `${e ?? ""} `), W(l, n), W(f, r), W(m, i), W(_, a), W(y, c), W(x, u);
								}, [
									() => n()("settingsDialog.install_ios_step_share"),
									() => n()("settingsDialog.install_ios_step_share_note"),
									() => n()("settingsDialog.install_ios_step_add"),
									() => n()("settingsDialog.install_ios_step_add_note"),
									() => n()("settingsDialog.install_ios_step_confirm"),
									() => n()("settingsDialog.install_ios_step_confirm_note"),
									() => n()("settingsDialog.install_ios_login_note")
								]), q(e, t);
							};
							H(_, (e) => {
								l8.mode === "ios-guide" && e(v);
							}), L(t), ei(t, (e) => P(o, e), () => G(o)), R((e, t) => {
								X(i, "src", a), W(u, e), W(p, t);
							}, [() => n()("settingsDialog.install_title"), () => l8.mode === "ios-guide" ? n()("settingsDialog.install_ios_description") : l8.promptState === "unavailable" ? n()("settingsDialog.install_unavailable") : n()("settingsDialog.install_description")]), q(e, t);
						};
						H(l, (e) => {
							l8.mode && e(u);
						}), q(e, c), cr(), i();
					})(r, {});
					var i = Z(r, 2), a = U(i), o = U(a), s = U(o), c = U(s), l = K(c, !0);
					L(s);
					var u = Z(s, 2);
					F(u, () => et, (e, t) => {
						t(e, {
							class: "setting-control theme-mode-group",
							name: "themeMode",
							orientation: "horizontal",
							get value() {
								return h.value;
							},
							"aria-labelledby": "theme-mode-label",
							onValueChange: (e) => h.set(e),
							children: (e, t) => {
								var r = nS(), i = Y(r);
								{
									let e = B(() => n()("settingsDialog.theme_system") || "システム");
									he(i, {
										value: "system",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return G(e);
										},
										children: (e, t) => {
											I();
											var r = Q();
											R((e) => W(r, e), [() => n()("settingsDialog.theme_system") || "システム"]), q(e, r);
										},
										$$slots: { default: !0 }
									});
								}
								var a = Z(i, 2);
								{
									let e = B(() => n()("settingsDialog.theme_light") || "ライト");
									he(a, {
										value: "light",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return G(e);
										},
										children: (e, t) => {
											I();
											var r = Q();
											R((e) => W(r, e), [() => n()("settingsDialog.theme_light") || "ライト"]), q(e, r);
										},
										$$slots: { default: !0 }
									});
								}
								var o = Z(a, 2);
								{
									let e = B(() => n()("settingsDialog.theme_dark") || "ダーク");
									he(o, {
										value: "dark",
										variant: "default",
										shape: "rounded",
										get ariaLabel() {
											return G(e);
										},
										children: (e, t) => {
											I();
											var r = Q();
											R((e) => W(r, e), [() => n()("settingsDialog.theme_dark") || "ダーク"]), q(e, r);
										},
										$$slots: { default: !0 }
									});
								}
								q(e, r);
							},
							$$slots: { default: !0 }
						});
					}), L(o), L(a);
					var f = Z(a, 2), p = U(f), m = U(p), g = U(m), _ = K(g, !0);
					L(m);
					var v = Z(m, 2), b = U(v);
					d(b, {
						variant: "default",
						shape: "rounded",
						contentLayout: "iconText",
						className: "lang-btn",
						onClick: ar,
						children: (e, t) => {
							var r = rS(), i = Z(Y(r), 2), a = K(i, !0);
							R((e) => W(a, e), [() => n()("settingsDialog.change") || "変更"]), q(e, r);
						},
						$$slots: { default: !0 }
					}), L(v), L(p), L(f), L(i);
					var x = Z(i, 2);
					sr(x, 21, () => ee, (e) => e.id, (e, t) => {
						d(e, {
							variant: "default",
							shape: "square",
							className: "settings-category-button",
							onClick: () => function(e) {
								P(A, e, !0), ae(), ue() && ie === null && (ae = dn(() => {
									let e = y();
									history.pushState({
										settingsCategoryDepth: e,
										dialogSubEntry: !0
									}, "", window.location.href), ie = e;
								}));
							}(G(t).id),
							children: (e, r) => {
								var i = iS(), a = Y(i), o = K(a, !0);
								I(2), R((e) => W(o, e), [() => n()(G(t).labelKey)]), q(e, i);
							},
							$$slots: { default: !0 }
						});
					}), L(x), R((e, t, n) => {
						W(l, e), W(_, t), X(x, "aria-label", n);
					}, [
						() => n()("settingsDialog.theme_mode") || "カラーテーマ",
						() => n()("settingsDialog.language_setting_label"),
						() => n()("settings") || "設定"
					]), q(e, t);
				};
				H(ne, (e) => {
					G(A) === null && e(ce);
				});
				var fe = Z(ne, 2), me = (e) => {
					var t = oS(), n = Y(t);
					(function(e, t) {
						ta(t, !0), or(e, a5);
						let n = () => fi(tl, "$_", r), [r, i] = ci();
						var a = i5(), o = Y(a), s = U(o), c = U(s), l = U(c), u = Z(U(l), 2), d = K(u, !0);
						L(l);
						var f = Z(l, 2);
						{
							let e = B(() => n()("settingsDialog.image_compression_settings_description"));
							ra(f, {
								side: "top",
								get ariaLabel() {
									return G(e);
								},
								children: (e, t) => {
									var r = t5(), i = U(r), a = U(i), o = U(a), s = K(o, !0), c = Z(o), l = K(c, !0), u = Z(c), d = K(u, !0);
									L(a), L(i);
									var f = Z(i), p = U(f), m = U(p), h = K(m, !0), g = Z(m), _ = K(g), v = Z(g), y = K(v);
									L(p);
									var b = Z(p), x = U(b), S = K(x, !0), C = Z(x), w = K(C), E = Z(C), D = K(E);
									L(b);
									var O = Z(b), k = U(O), ee = K(k, !0), A = Z(k), j = K(A), M = Z(A), te = K(M);
									L(O), L(f), L(r), R((e, t, n, r, i, a, o, c, u) => {
										W(s, e), W(l, t), W(d, n), W(h, r), W(_, `${T.high.maxShortEdge ?? ""}px`), W(y, `${i ?? ""}%`), W(S, a), W(w, `${T.medium.maxShortEdge ?? ""}px`), W(D, `${o ?? ""}%`), W(ee, c), W(j, `${T.low.maxShortEdge ?? ""}px`), W(te, `${u ?? ""}%`);
									}, [
										() => n()("settingsDialog.info_header_setting"),
										() => n()("settingsDialog.info_header_short_edge"),
										() => n()("settingsDialog.info_header_quality"),
										() => n()("settingsDialog.quality_high"),
										() => Math.round(T.high.quality * 100),
										() => n()("settingsDialog.quality_medium"),
										() => Math.round(T.medium.quality * 100),
										() => n()("settingsDialog.quality_low"),
										() => Math.round(T.low.quality * 100)
									]), q(e, r);
								},
								$$slots: { default: !0 }
							});
						}
						L(c);
						var p = Z(c, 2);
						{
							let e = B(() => n()("settingsDialog.image_quality_setting"));
							F(p, () => et, (n, r) => {
								r(n, {
									class: "setting-control radio-group",
									name: "compression",
									orientation: "horizontal",
									get value() {
										return t.selectedCompression;
									},
									get "aria-label"() {
										return G(e);
									},
									get onValueChange() {
										return t.onCompressionChange;
									},
									children: (e, n) => {
										var r = J(), i = Y(r);
										sr(i, 17, () => t.compressionPairs, ea, (e, t) => {
											var n = n5();
											sr(n, 21, () => G(t), ea, (e, t) => {
												he(e, {
													get value() {
														return G(t).value;
													},
													variant: "default",
													shape: "rounded",
													get ariaLabel() {
														return G(t).label;
													},
													children: (e, n) => {
														I();
														var r = Q();
														R(() => W(r, G(t).label)), q(e, r);
													},
													$$slots: { default: !0 }
												});
											}), L(n), q(e, n);
										}), q(e, r);
									},
									$$slots: { default: !0 }
								});
							});
						}
						L(s), L(o);
						var m = Z(o, 2), h = U(m), g = U(h), _ = U(g), y = Z(U(_), 2), b = K(y, !0);
						L(_);
						var x = Z(_, 2);
						{
							let e = B(() => n()("settingsDialog.video_compression_settings_description"));
							ra(x, {
								side: "top",
								get ariaLabel() {
									return G(e);
								},
								children: (e, t) => {
									var r = r5(), i = U(r), a = U(i), o = U(a), s = K(o, !0), c = Z(o), l = K(c, !0);
									L(a), L(i);
									var u = Z(i), d = U(u), f = U(d), p = K(f, !0), m = Z(f), h = K(m);
									L(d);
									var g = Z(d), _ = U(g), y = K(_, !0), b = Z(_), x = K(b);
									L(g);
									var S = Z(g), C = U(S), w = K(C, !0), T = Z(C), E = K(T);
									L(S), L(u), L(r), R((e, t, n, r, i) => {
										W(s, e), W(l, t), W(p, n), W(h, `${v.high.maxSize ?? ""}px`), W(y, r), W(x, `${v.medium.maxSize ?? ""}px`), W(w, i), W(E, `${v.low.maxSize ?? ""}px`);
									}, [
										() => n()("settingsDialog.info_header_setting"),
										() => n()("settingsDialog.info_header_pixels"),
										() => n()("settingsDialog.quality_high"),
										() => n()("settingsDialog.quality_medium"),
										() => n()("settingsDialog.quality_low")
									]), q(e, r);
								},
								$$slots: { default: !0 }
							});
						}
						L(g);
						var S = Z(g, 2);
						{
							let e = B(() => n()("settingsDialog.video_quality_setting"));
							F(S, () => et, (n, r) => {
								r(n, {
									class: "setting-control radio-group",
									name: "videoCompression",
									orientation: "horizontal",
									get value() {
										return t.selectedVideoCompression;
									},
									get "aria-label"() {
										return G(e);
									},
									get onValueChange() {
										return t.onVideoCompressionChange;
									},
									children: (e, n) => {
										var r = J(), i = Y(r);
										sr(i, 17, () => t.videoCompressionPairs, ea, (e, t) => {
											var n = n5();
											sr(n, 21, () => G(t), ea, (e, t) => {
												he(e, {
													get value() {
														return G(t).value;
													},
													variant: "default",
													shape: "rounded",
													get ariaLabel() {
														return G(t).label;
													},
													children: (e, n) => {
														I();
														var r = Q();
														R(() => W(r, G(t).label)), q(e, r);
													},
													$$slots: { default: !0 }
												});
											}), L(n), q(e, n);
										}), q(e, r);
									},
									$$slots: { default: !0 }
								});
							});
						}
						L(h), L(m), R((e, t) => {
							W(d, e), W(b, t);
						}, [() => n()("settingsDialog.image_quality_setting"), () => n()("settingsDialog.video_quality_setting")]), q(e, a), cr(), i();
					})(n, {
						get compressionPairs() {
							return G(dt);
						},
						get selectedCompression() {
							return c.imageQualityLevel;
						},
						onCompressionChange: (e) => c.imageQualityLevel = e,
						get videoCompressionPairs() {
							return G(dt);
						},
						get selectedVideoCompression() {
							return c.videoQualityLevel;
						},
						onVideoCompressionChange: (e) => c.videoQualityLevel = e
					}), function(e, t) {
						let n = mr();
						ta(t, !0), or(e, d7);
						let r = () => fi(tl, "$_", i), [i, a] = ci(), s = (e) => {
							var t = u5(), n = U(t), i = U(n), a = K(i, !0), o = Z(i, 2), s = U(o);
							sr(s, 21, () => ae, ea, (e, t) => {
								var n = o5(), r = K(n, !0), i = {};
								R(() => {
									W(r, G(t).name), i !== (i = G(t).id) && (n.value = (n.__value = i) ?? "");
								}), q(e, n);
							}), L(s);
							var c = Z(s);
							sr(c, 21, () => ce, ea, (e, t) => {
								var n = o5(), r = K(n, !0), i = {};
								R(() => {
									W(r, G(t).name), i !== (i = G(t).id) && (n.value = (n.__value = i) ?? "");
								}), q(e, n);
							}), L(c);
							var u = Z(c);
							u.value = u.__value = "custom", L(o), ei(o, (e) => P(h, e), () => G(h));
							var f;
							ir(o), L(n);
							var p = Z(n, 2), m = (e) => {
								var t = l5(), n = Y(t), i = U(n), a = K(i, !0), o = Z(i, 2), s = U(o);
								s.value = s.__value = "blossom";
								var c = Z(s);
								c.value = c.__value = "nip96";
								var l = Z(c);
								l.value = l.__value = "custom-http", L(o), ir(o), L(n);
								var u = Z(n, 2), f = Z(U(u), 2), p = U(f);
								gr(p), ei(p, (e) => P(T, e), () => G(T));
								var m = Z(p, 2), h = (e) => {
									{
										let t = B(() => r()("clearInput") || "入力内容を消去");
										d(e, {
											type: "button",
											className: "upload-destination-url-clear-button",
											variant: "default",
											shape: "square",
											contentLayout: "icon",
											get ariaLabel() {
												return G(t);
											},
											onClick: _e,
											get onmousedown() {
												return ge;
											},
											get ontouchstart() {
												return ge;
											},
											children: (e, t) => {
												var n = s5();
												q(e, n);
											},
											$$slots: { default: !0 }
										});
									}
								}, g = B(() => G(E).serverUrl.trim().length > 0);
								H(m, (e) => {
									G(g) && e(h);
								}), L(f);
								var _ = Z(f, 2), v = (e) => {
									var t = c5(), n = K(t, !0);
									R(() => W(n, G(O))), q(e, t);
								};
								H(_, (e) => {
									G(O) && e(v);
								}), L(u), R((e) => W(a, e), [() => r()("settingsDialog.uploadDestinationProtocol") || "Protocol"]), _r("change", o, () => P(O, null)), dr(o, () => G(E).protocol, (e) => G(E).protocol = e), _r("input", p, () => P(O, null)), ti(p, () => G(E).serverUrl, (e) => G(E).serverUrl = e), q(e, t);
							};
							H(p, (e) => {
								G(E).presetId === "custom" && e(m);
							});
							var g = Z(p, 2), _ = U(g), v = U(_);
							gr(v);
							var y = Z(v, 2), b = K(y, !0);
							L(_);
							var x = Z(_, 2), S = U(x);
							gr(S);
							var C = Z(S, 2), w = K(C, !0);
							L(x), L(g);
							var D = Z(g, 2), k = U(D);
							d(k, {
								variant: "default",
								shape: "rounded",
								onClick: de,
								children: (e, t) => {
									I();
									var n = Q();
									R((e) => W(n, e), [() => r()("postComponent.cancel") || "キャンセル"]), q(e, n);
								},
								$$slots: { default: !0 }
							});
							var ee = Z(k, 2);
							{
								let e = B(() => !G(E).serverUrl.trim());
								d(ee, {
									variant: "primary",
									shape: "rounded",
									onClick: et,
									get disabled() {
										return G(e);
									},
									children: (e, t) => {
										I();
										var n = Q();
										R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationSave") || "保存"]), q(e, n);
									},
									$$slots: { default: !0 }
								});
							}
							L(D), L(t), R((e, t, n) => {
								W(a, e), f !== (f = G(E).presetId) && (o.value = (o.__value = f) ?? "", rr(o, f)), W(b, t), W(w, n);
							}, [
								() => r()("settingsDialog.uploadDestinationPreset") || "プリセット",
								() => r()("settingsDialog.uploadDestinationEnabled") || "有効",
								() => r()("settingsDialog.uploadDestinationDefault") || "使用先にする"
							]), _r("change", o, (e) => function(e) {
								if (G(E).presetId = e, P(O, null), e === "custom") {
									G(E).serverUrl = "";
									return;
								}
								let t = l.find((t) => t.id === e);
								t && (G(E).protocol = t.protocol, G(E).serverUrl = t.serverUrl);
							}(e.currentTarget.value)), ai(v, () => G(E).enabled, (e) => G(E).enabled = e), ai(S, () => G(E).isDefault, (e) => G(E).isDefault = e), q(e, t);
						}, c = di(t, "rxNostr", 3, null), f = ia().overlayTarget, m = z(void 0), h = z(void 0), _ = null, v = z(null), y = l.find((e) => e.id === "blossom-band"), b = {
							id: "",
							protocol: y.protocol,
							serverUrl: y.serverUrl,
							presetId: y.id,
							enabled: !0,
							isDefault: !0
						}, x = z(!1), S = z(!1), w = z(null), T = z(null), E = z(ur({ ...b })), D = z(null), O = z(null), ee = z(ur({})), A = B(() => N.value), j = z(null), M = B(() => oi().pubkeyHex), te = B(() => !!(c() && G(M))), ne = new Map(l.map((e) => [e.id, e])), re = [
							"blossom-band",
							"cdn-nostrcheck-me",
							"nostr-download",
							"blossom-primal-net",
							"files-sovbit-host"
						], ie = [
							"nostr-build",
							"nostrcheck-me",
							"share-yabu-me",
							"nostpic-com"
						], ae = re.map((e) => ne.get(e)), ce = ie.map((e) => ne.get(e));
						si(() => {
							P(j, G(M), !0), N.load(G(j));
						}), mt(() => {
							G(j) !== G(M) && (P(j, G(M), !0), P(D, null), P(v, null), N.load(G(j)));
						});
						function le(e) {
							if (!e) return r()("settingsDialog.uploadDestinationUnknown") || "未確認";
							let t = [
								"B",
								"KB",
								"MB",
								"GB"
							], n = e, i = 0;
							for (; n >= 1024 && i < t.length - 1;) n /= 1024, i += 1;
							return `${n.toFixed(n >= 10 || i === 0 ? 0 : 1)} ${t[i]}`;
						}
						function ue() {
							P(E, { ...b }, !0), P(O, null), P(S, !0), P(w, null), P(x, !0), li().then(() => G(h)?.focus());
						}
						function de() {
							let e = G(w);
							P(S, !1), P(w, null), P(O, null), li().then(() => fe(e));
						}
						function fe(e) {
							(Array.from(G(m)?.querySelectorAll("[data-destination-id]") ?? []).find((t) => t.dataset.destinationId === e)?.querySelector("[data-destination-menu]") ?? G(m)?.querySelector(".destination-add-button"))?.focus({ preventScroll: !0 });
						}
						function pe(e) {
							let t = _;
							_ = null, t && (e.preventDefault(), t === "form" && li().then(() => G(h)?.focus()));
						}
						async function me(e, t) {
							_ = "handled", await N.move(e.id, t, G(M)), await li(), fe(e.id);
						}
						function he(e) {
							G(w) === e.id ? de() : (P(E, {
								id: e.id,
								protocol: e.protocol,
								serverUrl: e.serverUrl,
								presetId: e.presetId ?? "custom",
								enabled: e.enabled,
								isDefault: e.isDefault
							}, !0), P(O, null), P(S, !0), P(w, e.id, !0), P(x, !0));
						}
						function _e() {
							G(E).serverUrl = "", G(E).presetId = "custom", P(O, null), setTimeout(() => {
								G(T)?.focus({ preventScroll: !0 });
							}, 0);
						}
						async function et() {
							let e = Date.now(), t = l.find((e) => e.id === G(E).presetId), n = G(A).destinations.find((e) => e.id === G(E).id), i = G(E).serverUrl || t?.serverUrl || "", a = G(E).protocol, o = k(i);
							if (a === "nip96") try {
								o = u(i).url;
							} catch {
								P(O, r()("settingsDialog.uploadDestinationInvalidNip96Url") || "有効な絶対 HTTP(S) URL を入力してください", !0);
								return;
							}
							P(O, null);
							let s = _t({
								protocol: a,
								presetId: G(E).presetId,
								serverUrl: o
							}), c = a === "nip96" ? s?.resolvedUploadUrl ?? null : null, d = p({
								serverUrl: o,
								resolvedUploadUrl: c,
								fallbackName: t?.name ?? n?.name ?? "Custom NIP-96",
								protocol: a,
								presetId: G(E).presetId
							}), f = t && !n ? {
								...g({
									preset: t,
									pubkeyHex: G(M),
									isDefault: G(E).isDefault || G(A).destinations.length === 0,
									now: e
								}),
								name: d,
								serverUrl: o,
								enabled: G(E).enabled
							} : n ?? g({
								preset: t ?? {
									id: "custom",
									name: d,
									protocol: G(E).protocol,
									serverUrl: G(E).serverUrl,
									capabilities: C
								},
								pubkeyHex: G(M),
								isDefault: G(E).isDefault || G(A).destinations.length === 0,
								now: e
							}), m = !1;
							if (n?.protocol === "nip96" && a === "nip96") try {
								m = u(n.serverUrl).url === o;
							} catch {}
							let h = m && n ? rt(n, { pubkeyHex: G(M) }).resolvedUploadUrl : void 0, { resolvedUploadUrl: _, nip96ServerUrl: v, nip96UrlMode: y, ...b } = f, x = {
								...b,
								...n ? {} : { sortIndex: G(A).destinations.reduce((e, t) => Math.min(e, t.sortIndex ?? t.createdAt), e) - 1 },
								name: d,
								protocol: a,
								serverUrl: o,
								presetId: G(E).presetId,
								enabled: G(E).enabled,
								isDefault: G(E).isDefault,
								updatedAt: e,
								...m && n ? {
									...h ? { resolvedUploadUrl: h } : {},
									...n.nip96ServerUrl ? { nip96ServerUrl: n.nip96ServerUrl } : {},
									...n.nip96UrlMode ? { nip96UrlMode: n.nip96UrlMode } : {}
								} : c ? {
									resolvedUploadUrl: c,
									nip96ServerUrl: s?.nip96ServerUrl,
									nip96UrlMode: "direct"
								} : {}
							}, T = G(w);
							await N.save(x), P(S, !1), P(w, null), await li(), fe(T);
						}
						async function tt(e) {
							P(D, e.id, !0);
							let t = G(j);
							try {
								await N.test(e);
							} finally {
								G(j) === t && G(D) === e.id && P(D, null);
							}
						}
						async function nt(e) {
							_ = "handled";
							let t = G(A).destinations.findIndex((t) => t.id === e.id), n = G(A).destinations[t + 1]?.id ?? G(A).destinations[t - 1]?.id ?? null;
							G(w) === e.id && (P(S, !1), P(w, null)), await N.delete(e.id, G(M)), await li(), fe(n);
						}
						async function at() {
							c() && G(M) && await N.fetchFromRelays(c(), G(M));
						}
						async function ot() {
							c() && G(M) && await N.publishToRelays(c(), G(M));
						}
						var st = u7(), lt = U(st), ut = U(lt), dt = U(ut), ft = Z(U(dt), 2), pt = U(ft), ht = K(pt, !0), gt = Z(pt, 2), en = K(gt, !0);
						L(ft), L(dt), L(ut);
						var tn = Z(ut, 2), rn = U(tn);
						d(rn, {
							variant: "default",
							shape: "rounded",
							contentLayout: "text",
							className: "upload-destination-manage-btn",
							get "aria-expanded"() {
								return G(x);
							},
							get "aria-controls"() {
								return n;
							},
							onClick: () => P(x, !G(x)),
							children: (e, t) => {
								var n = d5(), i = K(n, !0);
								R((e) => W(i, e), [() => G(x) ? r()("settingsDialog.uploadDestinationClose") || "閉じる" : r()("settingsDialog.uploadDestinationManage") || "管理"]), q(e, n);
							},
							$$slots: { default: !0 }
						}), L(tn), L(lt);
						var on = Z(lt, 2), sn = (e) => {
							var t = l7(), i = U(t), a = U(i), c = U(a), l = K(c, !0), u = Z(c, 2), p = (e) => {
								{
									let t = B(() => r()("settingsDialog.uploadDestinationBlossomTestInfoLabel") || "Blossom 接続テストの説明");
									ra(e, {
										side: "top",
										sideOffset: 4,
										get ariaLabel() {
											return G(t);
										},
										children: (e, t) => {
											var n = f5(), i = U(n), a = K(i, !0), o = Z(i, 2), s = K(o, !0);
											L(n), R((e, t) => {
												W(a, e), W(s, t);
											}, [() => r()("settingsDialog.uploadDestinationBlossomTestInfoNoUpload") || "Blossomの接続テストでは実際のファイルをアップロードせず、HEAD /upload でアップロード可否を確認します。", () => r()("settingsDialog.uploadDestinationBlossomTestInfoAuthorization") || "Blossom の仕様上、確認に必要な署名で upload 権限が要求される場合があります。"]), q(e, n);
										},
										$$slots: { default: !0 }
									});
								}
							}, h = B(() => G(A).destinations.some((e) => e.protocol === "blossom"));
							H(u, (e) => {
								G(h) && e(p);
							}), L(a);
							var g = Z(a, 2), y = (e) => {
								d(e, {
									variant: "default",
									shape: "rounded",
									className: "destination-add-button",
									onClick: ue,
									children: (e, t) => {
										I();
										var n = Q();
										R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationAdd")]), q(e, n);
									},
									$$slots: { default: !0 }
								});
							};
							H(g, (e) => {
								G(S) || e(y);
							}), L(i);
							var b = Z(i, 2), x = (e) => {
								s(e);
							};
							H(b, (e) => {
								G(S) && !G(w) && e(x);
							});
							var C = Z(b, 2);
							sr(C, 23, () => G(A).destinations, (e) => e.id, (e, t, i) => {
								var a = i7(), c = U(a), l = U(c), u = U(l), p = U(u), m = K(p, !0), h = Z(p, 2), g = (e) => {
									var t = p5(), n = K(t, !0);
									R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationInUse")]), q(e, t);
								};
								H(h, (e) => {
									G(t).isDefault && e(g);
								});
								var y = Z(h, 2), b = (e) => {
									var t = m5(), n = K(t, !0);
									R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationDisabled")]), q(e, t);
								};
								H(y, (e) => {
									G(t).enabled || e(b);
								}), L(u);
								var x = Z(u, 2), C = K(x), T = Z(x, 2), E = U(T), O = K(E, !0), k = Z(E, 2), j = (e) => {
									var i = h5(), a = K(i, !0);
									R((e, r) => {
										X(i, "aria-expanded", e), X(i, "aria-controls", n + "-mime-" + G(t).id), W(a, r);
									}, [() => !!G(ee)[G(t).id], () => r()(G(ee)[G(t).id] ? "settingsDialog.uploadDestinationMimeCollapse" : "settingsDialog.uploadDestinationMimeExpand")]), _r("click", i, () => function(e) {
										P(ee, {
											...G(ee),
											[e]: !G(ee)[e]
										}, !0);
									}(G(t).id)), q(e, i);
								}, te = B(() => G(t).capabilities.supportedMimeTypes.length > 3);
								H(k, (e) => {
									G(te) && e(j);
								}), L(T), L(l);
								var ne = Z(l, 2), re = U(ne);
								{
									let e = B(() => G(D) === G(t).id);
									d(re, {
										variant: "default",
										shape: "rounded",
										onClick: () => tt(G(t)),
										get disabled() {
											return G(e);
										},
										children: (e, n) => {
											I();
											var i = Q();
											R((e) => W(i, e), [() => r()(G(D) === G(t).id ? "settingsDialog.uploadDestinationTesting" : "settingsDialog.uploadDestinationTest")]), q(e, i);
										},
										$$slots: { default: !0 }
									});
								}
								var ie = Z(re, 2);
								{
									let e = B(() => G(v) === G(t).id);
									F(ie, () => it, (n, a) => {
										a(n, {
											get open() {
												return G(e);
											},
											onOpenChange: (e) => P(v, e ? G(t).id : null, !0),
											children: (e, n) => {
												var a = e7(), s = Y(a);
												{
													let e = B(() => r()("settingsDialog.uploadDestinationActions", { values: { name: G(t).name } }));
													F(s, () => so, (t, n) => {
														n(t, {
															class: "destination-menu-trigger",
															"data-destination-menu": !0,
															get "aria-label"() {
																return G(e);
															},
															children: (e, t) => {
																var n = g5();
																q(e, n);
															},
															$$slots: { default: !0 }
														});
													});
												}
												var c = Z(s, 2);
												F(c, () => o, (e, n) => {
													n(e, {
														get to() {
															return f;
														},
														children: (e, n) => {
															var a = J(), o = Y(a);
															F(o, () => se, (e, n) => {
																n(e, {
																	class: "destination-menu-content",
																	align: "end",
																	sideOffset: 4,
																	preventScroll: !1,
																	onCloseAutoFocus: pe,
																	children: (e, n) => {
																		var a = _5(), o = Y(a);
																		F(o, () => ct, (e, n) => {
																			n(e, {
																				class: "destination-menu-item",
																				get disabled() {
																					return G(t).isDefault;
																				},
																				onSelect: () => void N.setDefault(G(t).id, G(M)),
																				children: (e, t) => {
																					I();
																					var n = Q();
																					R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationSetDefault")]), q(e, n);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																		var s = Z(o, 2);
																		F(s, () => ct, (e, n) => {
																			n(e, {
																				class: "destination-menu-item",
																				onSelect: () => {
																					he(G(t)), G(S) && (_ = "form");
																				},
																				children: (e, t) => {
																					I();
																					var n = Q();
																					R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationEdit")]), q(e, n);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																		var c = Z(s, 2);
																		{
																			let e = B(() => G(i) === 0);
																			F(c, () => ct, (n, i) => {
																				i(n, {
																					class: "destination-menu-item",
																					get disabled() {
																						return G(e);
																					},
																					onSelect: () => void me(G(t), "up"),
																					children: (e, t) => {
																						I();
																						var n = Q();
																						R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationMoveUp")]), q(e, n);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		var l = Z(c, 2);
																		{
																			let e = B(() => G(i) === G(A).destinations.length - 1);
																			F(l, () => ct, (n, i) => {
																				i(n, {
																					class: "destination-menu-item",
																					get disabled() {
																						return G(e);
																					},
																					onSelect: () => void me(G(t), "down"),
																					children: (e, t) => {
																						I();
																						var n = Q();
																						R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationMoveDown")]), q(e, n);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		var u = Z(l, 2);
																		F(u, () => aa, (e, t) => {
																			t(e, { class: "destination-menu-separator" });
																		});
																		var d = Z(u, 2);
																		{
																			let e = B(() => G(A).destinations.length <= 1);
																			F(d, () => ct, (n, i) => {
																				i(n, {
																					class: "destination-menu-item",
																					get disabled() {
																						return G(e);
																					},
																					onSelect: () => void nt(G(t)),
																					children: (e, t) => {
																						I();
																						var n = Q();
																						R((e) => W(n, e), [() => r()("settingsDialog.uploadDestinationDelete")]), q(e, n);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		q(e, a);
																	},
																	$$slots: { default: !0 }
																});
															}), q(e, a);
														},
														$$slots: { default: !0 }
													});
												}), q(e, a);
											},
											$$slots: { default: !0 }
										});
									});
								}
								L(ne), L(c);
								var ae = Z(c, 2), oe = (e) => {
									let n = B(() => G(A).testResults[G(t).id]);
									var i = r7();
									let a;
									var o = U(i), s = (e) => {
										var t = Q();
										R((e) => W(t, e), [() => r()("settingsDialog.uploadDestinationTesting")]), q(e, t);
									}, c = (e) => {
										var t = n7(), i = Y(t), a = K(i, !0), o = Z(i, 2), s = (e) => {
											var t = t7(), r = K(t, !0);
											R(() => W(r, G(n).message)), q(e, t);
										};
										H(o, (e) => {
											G(n).message && e(s);
										}), R((e) => W(a, e), [() => r()(G(n).success ? "settingsDialog.uploadDestinationTestSuccess" : "settingsDialog.uploadDestinationTestFailure")]), q(e, t);
									};
									H(o, (e) => {
										G(D) === G(t).id ? e(s) : G(n) && e(c, 1);
									}), L(i), R(() => a = ii(i, 1, "test-result svelte-odrb59", null, a, { error: G(D) !== G(t).id && !G(n)?.success })), q(e, i);
								};
								H(ae, (e) => {
									(G(D) === G(t).id || G(A).testResults[G(t).id]) && e(oe);
								});
								var ce = Z(ae, 2), ue = (e) => {
									s(e);
								};
								H(ce, (e) => {
									G(S) && G(w) === G(t).id && e(ue);
								}), L(a), R((e, r) => {
									X(a, "data-destination-id", G(t).id), W(m, G(t).name), W(C, `${G(t).protocol === "blossom" ? "Blossom" : G(t).protocol === "nip96" ? "NIP-96" : "Custom HTTP"}
                                    · ${e ?? ""}`), X(E, "id", n + "-mime-" + G(t).id), W(O, r);
								}, [() => G(t).capabilities.maxUploadSize ? r()("settingsDialog.uploadDestinationMaxSize", { values: { size: le(G(t).capabilities.maxUploadSize) } }) : le(null), () => function(e) {
									let t = e.capabilities.supportedMimeTypes;
									return t.length ? G(ee)[e.id] || t.length <= 3 ? t.join(", ") : `${t.slice(0, 3).join(", ")} +${t.length - 3}` : r()("settingsDialog.uploadDestinationMimeUnknown");
								}(G(t))]), q(e, a);
							}), L(C);
							var T = Z(C, 2), E = (e) => {
								var t = c7(), i = U(t), a = U(i), o = U(a), s = K(o, !0);
								L(a);
								var c = Z(a, 2), l = U(c);
								{
									let e = B(() => !G(te) || G(A).relayFetching || G(A).relayPublishing);
									d(l, {
										variant: "default",
										shape: "rounded",
										onClick: at,
										get disabled() {
											return G(e);
										},
										children: (e, t) => {
											I();
											var n = Q();
											R((e) => W(n, e), [() => G(A).relayFetching ? r()("settingsDialog.uploadDestinationRelayFetching") || "取得中" : r()("settingsDialog.uploadDestinationRelayFetch") || "取得"]), q(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								var u = Z(l, 2);
								{
									let e = B(() => !G(te) || G(A).relayFetching || G(A).relayPublishing || !G(A).destinations.some((e) => (e.protocol === "blossom" || e.protocol === "nip96") && e.enabled));
									d(u, {
										variant: "default",
										shape: "rounded",
										onClick: ot,
										get disabled() {
											return G(e);
										},
										children: (e, t) => {
											I();
											var n = Q();
											R((e) => W(n, e), [() => G(A).relayPublishing ? r()("settingsDialog.uploadDestinationRelayPublishing") || "送信中" : r()("settingsDialog.uploadDestinationRelayPublish") || "送信"]), q(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								L(c);
								var f = Z(c, 2);
								{
									let e = B(() => r()("settingsDialog.uploadDestinationRelayInfoLabel") || "リレー同期の説明");
									ra(f, {
										side: "top",
										get ariaLabel() {
											return G(e);
										},
										children: (e, t) => {
											var n = a7(), i = U(n), a = K(i, !0), o = Z(i, 2), s = K(o, !0), c = Z(o, 2), l = K(c, !0), u = Z(c, 2), d = K(u, !0);
											L(n), R((e, t, n, r) => {
												W(a, e), W(s, t), W(l, n), W(d, r);
											}, [
												() => r()("settingsDialog.uploadDestinationRelayDescription"),
												() => r()("settingsDialog.uploadDestinationRelayInfoScope") || "Blossom は kind 10063、NIP-96 は kind 10096 として同期します。Custom HTTP は対象外です。",
												() => r()("settingsDialog.uploadDestinationRelayInfoOrder") || "送信時は各プロトコルの有効なアップロード先を一覧の順番で保存します。",
												() => r()("settingsDialog.uploadDestinationRelayInfoFetch") || "取得に成功したプロトコルだけを取得結果で置き換えます。"
											]), q(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								L(i);
								var p = Z(i, 2), m = (e) => {
									var t = s7(), n = U(t), i = K(n, !0), a = Z(n, 2);
									sr(a, 16, () => ["blossom", "nip96"], ea, (e, t) => {
										let n = B(() => G(A).relaySyncResults[t]);
										var i = o7(), a = U(i), o = Z(a), s = (e) => {
											var t = Q();
											R((e) => W(t, `— ${e ?? ""}`), [() => r()("settingsDialog.uploadDestinationRelayReason." + G(n).reason)]), q(e, t);
										};
										H(o, (e) => {
											G(n).reason && e(s);
										}), L(i), R((e) => W(a, `${t === "blossom" ? "Blossom" : "NIP-96"}: ${e ?? ""}`), [() => r()("settingsDialog.uploadDestinationRelayOutcome." + G(n).status)]), q(e, i);
									}), L(t), R((e) => W(i, e), [() => r()("settingsDialog.uploadDestinationRelaySummary." + oe(G(A).relaySyncResults))]), q(e, t);
								};
								H(p, (e) => {
									G(A).relaySyncResults && e(m);
								}), L(t), R((e) => {
									X(t, "aria-labelledby", n + "-relay-heading"), X(o, "id", n + "-relay-heading"), W(s, e);
								}, [() => r()("settingsDialog.uploadDestinationRelayTitle")]), q(e, t);
							};
							H(T, (e) => {
								G(S) || e(E);
							}), L(t), ei(t, (e) => P(m, e), () => G(m)), R((e, r) => {
								X(t, "id", n), W(l, e), X(C, "aria-label", r);
							}, [() => r()("settingsDialog.uploadDestinationServers"), () => r()("settingsDialog.uploadDestinationServers")]), q(e, t);
						};
						H(on, (e) => {
							G(x) && e(sn);
						}), L(st), R((e, t) => {
							W(ht, e), W(en, t);
						}, [() => r()("settingsDialog.upload_destination") || "アップロード先", () => G(A).defaultDestination?.name || r()("settingsDialog.uploadDestinationNone") || "未設定"]), q(e, st), cr(), a();
					}(Z(n, 2), { get rxNostr() {
						return x();
					} }), q(e, t);
				};
				H(fe, (e) => {
					G(A) === "media" && e(me);
				});
				var _e = Z(fe, 2), tt = (e) => {
					var t = J(), r = Y(t), i = (e) => {
						var t = cS(), r = Z(U(t), 2), i = U(r), a = U(i), o = U(a), s = K(o, !0);
						L(a);
						var c = Z(a, 2);
						d(c, {
							variant: "default",
							shape: "rounded",
							className: "reset-theme-colors-btn",
							onClick: ui,
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.reset_colors")]), q(e, r);
							},
							$$slots: { default: !0 }
						}), L(i);
						var l = Z(i, 2), u = U(l), f = U(u), p = K(f, !0), m = Z(f, 2), h = K(m, !0);
						L(u);
						var g = Z(u, 2), _ = U(g);
						gr(_);
						var v = Z(_, 2);
						gr(v), L(g), L(l);
						var y = Z(l, 2), b = (e) => {
							var t = sS(), n = K(t, !0);
							R(() => W(n, G(sn))), q(e, t);
						};
						H(y, (e) => {
							G(sn) && e(b);
						});
						var x = Z(y, 2), S = U(x), C = U(S), w = K(C, !0), T = Z(C, 2), E = K(T, !0);
						L(S);
						var D = Z(S, 2), O = U(D);
						gr(O);
						var k = Z(O, 2);
						gr(k), L(D), L(x);
						var ee = Z(x, 2), A = (e) => {
							var t = sS(), n = K(t, !0);
							R(() => W(n, G(ln))), q(e, t);
						};
						H(ee, (e) => {
							G(ln) && e(A);
						}), L(r), L(t), R((e, t, n, r, i, a, o, c, l, u, d) => {
							W(s, e), W(p, t), W(h, n), X(_, "aria-label", r), gi(_, i), X(v, "aria-label", a), gi(v, G(rn)), X(v, "aria-invalid", G(sn) ? "true" : "false"), W(w, o), W(E, c), X(O, "aria-label", l), gi(O, u), X(k, "aria-label", d), gi(k, G(on)), X(k, "aria-invalid", G(ln) ? "true" : "false");
						}, [
							() => n()("settingsDialog.color"),
							() => n()("settingsDialog.accent_color"),
							() => n()("settingsDialog.accent_color_description"),
							() => n()("settingsDialog.accent_color_picker"),
							() => gt(ot.accentColor) ?? tn,
							() => n()("settingsDialog.accent_color_hex"),
							() => n()("settingsDialog.base_color"),
							() => n()("settingsDialog.base_color_description"),
							() => n()("settingsDialog.base_color_picker"),
							() => gt(ot.baseColor) ?? "#808080",
							() => n()("settingsDialog.base_color_hex")
						]), _r("input", _, (e) => ri("accent", e.currentTarget.value)), _r("input", v, (e) => pr("accent", e.currentTarget.value)), hi("blur", v, () => hr("accent")), _r("input", O, (e) => ri("base", e.currentTarget.value)), _r("input", k, (e) => pr("base", e.currentTarget.value)), hi("blur", k, () => hr("base")), q(e, t);
					};
					H(r, (e) => {
						ot.isAvailable && e(i);
					}), q(e, t);
				};
				H(_e, (e) => {
					G(A) === "display" && e(tt);
				});
				var at = Z(_e, 2), st = (e) => {
					var t = lS(), r = U(t), i = U(r), a = Z(U(i), 2), o = K(a, !0);
					L(i);
					var s = Z(i, 2), l = U(s);
					F(l, () => ro, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "media-free-placement-label",
							get checked() {
								return c.mediaFreePlacement;
							},
							set checked(e) {
								c.mediaFreePlacement = e;
							},
							children: (e, t) => {
								var n = J(), r = Y(n);
								F(r, () => oo, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), q(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(s), L(r), L(t), R((e) => W(o, e), [() => n()("settingsDialog.media_bottom_mode") || "メディア自由配置モード"]), q(e, t);
				};
				H(at, (e) => {
					G(A) === "media" && e(st);
				});
				var ut = Z(at, 2), ft = (e) => {
					var t = uS(), r = Y(t), i = U(r), a = U(i), o = Z(U(a), 2), s = K(o, !0);
					L(a);
					var l = Z(a, 2), u = U(l);
					F(u, () => ro, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "client-tag-label",
							get checked() {
								return c.clientTagEnabled;
							},
							set checked(e) {
								c.clientTagEnabled = e;
							},
							children: (e, t) => {
								var n = J(), r = Y(n);
								F(r, () => oo, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), q(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(l), L(i), L(r);
					var d = Z(r, 2), f = U(d), p = U(f), m = U(p), h = U(m), g = U(h), _ = Z(U(g), 2), v = K(_, !0);
					L(g);
					var y = Z(g, 2);
					{
						let e = B(() => n()("settingsDialog.quote_notification_description"));
						ra(y, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return G(e);
							},
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.quote_notification_note") || "引用投稿時、引用元の投稿者への通知をデフォルトで有効にします"]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(h), L(m);
					var b = Z(m, 2), x = U(b);
					F(x, () => ro, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "quote-notification-label",
							get checked() {
								return c.quoteNotificationEnabled;
							},
							set checked(e) {
								c.quoteNotificationEnabled = e;
							},
							children: (e, t) => {
								var n = J(), r = Y(n);
								F(r, () => oo, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), q(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(b), L(p), L(f);
					var S = Z(f, 2), C = U(S), w = U(C), T = U(w), E = U(T), D = Z(U(E), 2), O = K(D, !0);
					L(E);
					var k = Z(E, 2);
					{
						let e = B(() => n()("settingsDialog.reply_notification_description"));
						ra(k, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return G(e);
							},
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.reply_notification_note") || "返信時、スレッド内のほかの参加者をデフォルトで通知対象に含めます"]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(T), L(w);
					var ee = Z(w, 2), A = U(ee);
					F(A, () => ro, (e, t) => {
						t(e, {
							class: "bui-switch",
							"aria-labelledby": "reply-notification-label",
							get checked() {
								return c.replyNotificationEnabled;
							},
							set checked(e) {
								c.replyNotificationEnabled = e;
							},
							children: (e, t) => {
								var n = J(), r = Y(n);
								F(r, () => oo, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), q(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(ee), L(C), L(S), L(d);
					var j = Z(d, 2), M = U(j), te = U(M), N = U(te), ne = U(N), re = Z(U(ne), 2), ie = K(re, !0);
					L(ne);
					var ae = Z(ne, 2);
					{
						let e = B(() => n()("settingsDialog.fail_closed_content_warning_info_label"));
						ra(ae, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return G(e);
							},
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.fail_closed_content_warning_info")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(N), L(te);
					var oe = Z(te, 2), se = U(oe);
					F(se, () => ro, (e, t) => {
						t(e, {
							class: "bui-switch",
							get checked() {
								return c.failClosedContentWarning;
							},
							onCheckedChange: (e) => c.failClosedContentWarning = e,
							"aria-labelledby": "fail-closed-content-warning-label",
							children: (e, t) => {
								var n = J(), r = Y(n);
								F(r, () => oo, (e, t) => {
									t(e, { class: "bui-switch-thumb" });
								}), q(e, n);
							},
							$$slots: { default: !0 }
						});
					}), L(oe), L(M), L(j), R((e, t, n, r) => {
						W(s, e), W(v, t), W(O, n), W(ie, r);
					}, [
						() => n()("settingsDialog.client_tag_label") || "投稿詳細にクライアント名をつける（Client tag）",
						() => n()("settingsDialog.quote_notification_label") || "引用元の投稿者に通知",
						() => n()("settingsDialog.reply_notification_label") || "返信先以外にも通知",
						() => n()("settingsDialog.fail_closed_content_warning_label")
					]), q(e, t);
				};
				H(ut, (e) => {
					G(A) === "post" && e(ft);
				});
				var cn = Z(ut, 2), mn = (e) => {
					var t = pS(), r = Y(t), i = U(r), a = Z(U(i), 2), o = K(a, !0);
					L(i);
					var s = Z(i, 2);
					sr(s, 20, () => ["left", "right"], (e) => e, (e, t) => {
						let r = B(() => t);
						var i = fS(), a = U(i), o = K(a, !0), s = Z(a, 2), c = U(s), l = K(c, !0);
						c.value = c.__value = "";
						var u = Z(c);
						sr(u, 17, () => ht, (e) => e.id, (e, t) => {
							var i = dS(), a = K(i, !0), o = {};
							R((e) => {
								nr(i, "disabled", G(t).id === de.value[G(r) === "left" ? "right" : "left"]), W(a, e), o !== (o = G(t).id) && (i.value = (i.__value = o) ?? "");
							}, [() => n()(G(t).labelKey)]), q(e, i);
						}), L(s);
						var d;
						ir(s), L(i), R((e, t) => {
							X(i, "for", `footer-shortcut-${G(r)}`), W(o, e), X(s, "id", `footer-shortcut-${G(r)}`), W(l, t), d !== (d = de.value[G(r)] ?? "") && (s.value = (s.__value = d) ?? "", rr(s, d));
						}, [() => n()(`settingsDialog.footer_shortcuts_${G(r)}`), () => n()("settingsDialog.footer_shortcuts_none")]), _r("change", s, (e) => function(e, t) {
							let n = t.currentTarget.value;
							de.set({
								...de.value,
								[e]: n || null
							});
						}(G(r), e)), q(e, i);
					}), L(s), L(r);
					var l = Z(r, 2), u = U(l), d = U(u), f = U(d), p = U(f), m = U(p), h = U(m), g = Z(h, 2), _ = K(g, !0);
					L(m);
					var v = Z(m, 2);
					{
						let e = B(() => n()("settingsDialog.hide_mascot_description"));
						ra(v, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return G(e);
							},
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.hide_mascot_note") || "オンにすると左上のマスコットを隠し、フレーバーテキストもあわせて非表示にします。"]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(p), L(f);
					var y = Z(f, 2), b = U(y);
					{
						let e = B(() => !c.showMascot);
						F(b, () => ro, (t, n) => {
							n(t, {
								class: "bui-switch",
								get checked() {
									return G(e);
								},
								onCheckedChange: (e) => c.showMascot = !e,
								"aria-labelledby": "hide-mascot-label",
								children: (e, t) => {
									var n = J(), r = Y(n);
									F(r, () => oo, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), q(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					L(y), L(d), L(u);
					var x = Z(u, 2), S = U(x), C = U(S), w = U(C), T = U(w), E = Z(U(T), 2), D = K(E, !0);
					L(T);
					var O = Z(T, 2);
					{
						let e = B(() => n()("settingsDialog.hide_flavor_text_description"));
						ra(O, {
							side: "top",
							sideOffset: 8,
							get ariaLabel() {
								return G(e);
							},
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => c.showMascot ? n()("settingsDialog.hide_flavor_text_note") || "オンにすると info のフレーバーテキストだけを隠します。success / error / tips は簡素な表示で残ります。" : n()("settingsDialog.hide_flavor_text_note_included") || "マスコットを非表示にしている間は、この設定も自動でオンになります。"]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(w), L(C);
					var k = Z(C, 2), ee = U(k), A = (e) => {
						var t = J(), n = Y(t);
						F(n, () => ro, (e, t) => {
							t(e, {
								class: "bui-switch",
								get checked() {
									return G(un);
								},
								disabled: !0,
								"aria-labelledby": "hide-flavor-text-label",
								children: (e, t) => {
									var n = J(), r = Y(n);
									F(r, () => oo, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), q(e, n);
								},
								$$slots: { default: !0 }
							});
						}), q(e, t);
					}, j = (e) => {
						var t = J(), n = Y(t);
						F(n, () => ro, (e, t) => {
							t(e, {
								class: "bui-switch",
								get checked() {
									return G(un);
								},
								onCheckedChange: (e) => c.showFlavorText = !e,
								"aria-labelledby": "hide-flavor-text-label",
								children: (e, t) => {
									var n = J(), r = Y(n);
									F(r, () => oo, (e, t) => {
										t(e, { class: "bui-switch-thumb" });
									}), q(e, n);
								},
								$$slots: { default: !0 }
							});
						}), q(e, t);
					};
					H(ee, (e) => {
						c.showMascot ? e(j, -1) : e(A);
					}), L(k), L(S), L(x), L(l), R((e, t, n, r) => {
						W(o, e), X(h, "src", t), W(_, n), W(D, r);
					}, [
						() => n()("settingsDialog.footer_shortcuts"),
						() => lt("ehagaki_icon.svg"),
						() => n()("settingsDialog.hide_mascot_label") || "きってんを非表示",
						() => n()("settingsDialog.hide_flavor_text_label") || "フレーバーテキストを非表示"
					]), q(e, t);
				};
				H(cn, (e) => {
					G(A) === "display" && e(mn);
				});
				var hn = Z(cn, 2), er = (e) => {
					var t = hS(), r = Y(t);
					(function(e, t) {
						ta(t, !0), or(e, hx);
						let n = () => fi(tl, "$_", r), [r, i] = ci(), a = di(t, "hostRelayConfigActive", 3, !1), o = B(() => {
							var e = t.relayConfig;
							return e ? Array.isArray(e) ? e.map((e) => ({
								url: oa.normalizeRelayUrl(e),
								read: !0,
								write: !0
							})) : Object.entries(e).map(([e, t]) => ({
								url: oa.normalizeRelayUrl(e),
								read: t.read,
								write: t.write
							})) : [];
						}), s = z(!1), c = z(!1), l = B(() => n()(a() ? "settingsDialog.refresh_profile_and_follows" : "settingsDialog.refresh_relays_profile_and_follows"));
						async function u(e, t) {
							return t.stopPropagation(), _n(e, "URL", navigator, window);
						}
						var f = mx(), p = U(f), m = U(p), h = Z(U(m), 2), g = K(h, !0);
						L(m);
						var _ = Z(m, 2), v = U(_);
						{
							let e = B(() => G(s) ? "true" : void 0);
							d(v, {
								variant: "default",
								shape: "rounded",
								contentLayout: "iconText",
								className: "refresh-relays-profile-btn",
								onClick: async function() {
									if (!G(s)) {
										P(s, !0), P(c, !1);
										try {
											P(c, await t.onRefreshRelaysAndProfile?.() === "unavailable");
										} finally {
											P(s, !1);
										}
									}
								},
								get disabled() {
									return G(s);
								},
								get ariaLabel() {
									return G(l);
								},
								get "aria-busy"() {
									return G(e);
								},
								children: (e, t) => {
									var r = ox(), i = Y(r), a = (e) => {
										var t = ix(), n = U(t);
										pn(n, {
											variant: "spinner",
											showLoader: !0,
											loaderSize: 20,
											ariaHidden: !0,
											customClass: "refresh-spinner"
										}), L(t), q(e, t);
									}, o = (e) => {
										var t = ax();
										q(e, t);
									};
									H(i, (e) => {
										G(s) ? e(a) : e(o, -1);
									});
									var c = Z(i, 2), l = K(c, !0);
									R((e) => W(l, e), [() => n()("settingsDialog.refresh")]), q(e, r);
								},
								$$slots: { default: !0 }
							});
						}
						L(_), L(p);
						var y = Z(p, 2), b = (e) => {
							var t = sx(), r = K(t, !0);
							R((e) => W(r, e), [() => n()("settingsDialog.follow_list_refresh_failed")]), q(e, t);
						};
						H(y, (e) => {
							G(c) && e(b);
						});
						var x = Z(y, 2), S = U(x), C = (e) => {
							var t = cx(), r = K(t, !0);
							R((e) => W(r, e), [() => n()("settingsDialog.host_relay_config") || "ホストから一時的に指定されています"]), q(e, t);
						};
						H(S, (e) => {
							a() && e(C);
						});
						var w = Z(S, 2), T = U(w), E = (e) => {
							var t = fx(), r = Y(t), i = U(r), a = K(i, !0), s = Z(i, 2), c = K(s, !0), l = Z(s, 2), f = K(l, !0);
							I(2), L(r);
							var p = Z(r, 2);
							sr(p, 21, () => G(o), (e) => e.url, (e, t) => {
								var r = dx(), i = U(r), a = K(i, !0), o = Z(i, 2);
								let s;
								var c = U(o), l = (e) => {
									var t = lx();
									q(e, t);
								}, f = (e) => {
									var t = Q("–");
									q(e, t);
								};
								H(c, (e) => {
									G(t).read ? e(l) : e(f, -1);
								}), L(o);
								var p = Z(o, 2);
								let m;
								var h = U(p), g = (e) => {
									var t = lx();
									q(e, t);
								}, _ = (e) => {
									var t = Q("–");
									q(e, t);
								};
								H(h, (e) => {
									G(t).write ? e(g) : e(_, -1);
								}), L(p);
								var v = Z(p, 2), y = U(v);
								{
									let e = B(() => `${n()("settingsDialog.copy_relay_url") || "リレーURLをコピー"}: ${G(t).url}`), r = B(() => n()("common.copySuccess"));
									d(y, {
										shape: "square",
										variant: "default",
										className: "relay-copy-btn",
										get ariaLabel() {
											return G(e);
										},
										onClick: (e) => u(G(t).url, e),
										get floatingMessage() {
											return G(r);
										},
										children: (e, t) => {
											var n = ux();
											q(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								L(v), L(r), R((e, n) => {
									W(a, G(t).url), s = ii(o, 1, "relay-capability svelte-1x7qm6n", null, s, { enabled: G(t).read }), X(o, "aria-label", e), m = ii(p, 1, "relay-capability svelte-1x7qm6n", null, m, { enabled: G(t).write }), X(p, "aria-label", n);
								}, [() => G(t).read ? n()("settingsDialog.relay_read_enabled") || "Read enabled" : n()("settingsDialog.relay_read_disabled") || "Read disabled", () => G(t).write ? n()("settingsDialog.relay_write_enabled") || "Write enabled" : n()("settingsDialog.relay_write_disabled") || "Write disabled"]), q(e, r);
							}), L(p), R((e, t, n) => {
								W(a, e), W(c, t), W(f, n);
							}, [
								() => n()("settingsDialog.relay") || "リレー",
								() => n()("settingsDialog.relay_read") || "Read",
								() => n()("settingsDialog.relay_write") || "Write"
							]), q(e, t);
						}, D = (e) => {
							var t = px(), r = K(t, !0);
							R((e) => W(r, e), [() => n()("settingsDialog.no_relay_info") || "リレー情報なし"]), q(e, t);
						};
						H(T, (e) => {
							G(o).length > 0 ? e(E) : e(D, -1);
						}), L(w), L(x), L(f), R(() => W(g, G(l))), q(e, f), cr(), i();
					})(r, {
						get relayConfig() {
							return G(gn);
						},
						get onRefreshRelaysAndProfile() {
							return m();
						},
						get hostRelayConfigActive() {
							return _();
						}
					});
					var i = Z(r, 2), a = (e) => {
						(function(e, t) {
							ta(t, !0), or(e, e5);
							let n = () => fi(tl, "$_", r), [r, i] = ci(), a = z(ur(c.localRelayUrl ?? "")), o = z(null), s = z(null);
							function l(e) {
								if (e.trim() && !le(e)) P(o, "invalid");
								else try {
									c.setLocalRelayUrl(e), P(a, c.localRelayUrl ?? "", !0), P(o, null);
								} catch {
									P(o, "storage");
								}
							}
							function u() {
								P(a, ""), P(o, null), setTimeout(() => {
									G(s)?.focus({ preventScroll: !0 });
								}, 0);
							}
							var f = _x(), p = U(f), m = U(p), h = Z(U(m), 2), g = K(h, !0);
							L(m);
							var _ = Z(m, 2), v = U(_), y = U(v);
							gr(y), X(y, "spellcheck", !1), ei(y, (e) => P(s, e), () => G(s));
							var b = Z(y, 2), x = (e) => {
								{
									let t = B(() => n()("clearInput") || "入力内容を消去");
									d(e, {
										type: "button",
										className: "local-relay-url-clear-button",
										variant: "default",
										shape: "square",
										contentLayout: "icon",
										get ariaLabel() {
											return G(t);
										},
										onClick: u,
										get onmousedown() {
											return ge;
										},
										get ontouchstart() {
											return ge;
										},
										children: (e, t) => {
											var n = gx();
											q(e, n);
										},
										$$slots: { default: !0 }
									});
								}
							};
							H(b, (e) => {
								G(a).length > 0 && e(x);
							}), L(v);
							var S = Z(v, 2), C = U(S), w = (e) => {
								var t = Q();
								R((e) => W(t, e), [() => n()(`settingsDialog.local_relay_${G(o)}_error`)]), q(e, t);
							};
							H(C, (e) => {
								G(o) && e(w);
							}), L(S);
							var T = Z(S, 2), E = U(T);
							d(E, {
								variant: "default",
								shape: "rounded",
								onClick: () => l(G(a)),
								children: (e, t) => {
									I();
									var r = Q();
									R((e) => W(r, e), [() => n()("settingsDialog.local_relay_save")]), q(e, r);
								},
								$$slots: { default: !0 }
							});
							var D = Z(E, 2);
							d(D, {
								variant: "default",
								shape: "rounded",
								onClick: () => l(""),
								children: (e, t) => {
									I();
									var r = Q();
									R((e) => W(r, e), [() => n()("settingsDialog.local_relay_clear")]), q(e, r);
								},
								$$slots: { default: !0 }
							}), L(T), L(_), L(p), L(f), R((e) => {
								W(g, e), X(y, "aria-invalid", G(o) === "invalid" ? "true" : void 0), X(S, "role", G(o) ? "alert" : void 0);
							}, [() => n()("settingsDialog.local_relay_url")]), _r("input", y, () => {
								P(o, null);
							}), ti(y, () => G(a), (e) => P(a, e)), q(e, f), cr(), i();
						})(e, {});
					}, o = B(() => ia().runtimeKind === "standalone");
					H(i, (e) => {
						G(o) && e(a);
					});
					var s = Z(i, 2), l = (e) => {
						var t = J(), n = Y(t);
						fr(n, () => G(E), (e) => {
							_9(e, {
								get pubkeyHex() {
									return G(E);
								},
								get secretKeyStorage() {
									return w();
								}
							});
						}), q(e, t);
					};
					H(s, (e) => {
						w() && G(E) && e(l);
					});
					var u = Z(s, 2), p = U(u), h = U(p), g = U(h), v = U(g), y = Z(U(v), 2), b = K(y, !0);
					L(v);
					var x = Z(v, 2);
					{
						let e = B(() => n()("settingsDialog.external_nostr_client_description"));
						ra(x, {
							get ariaLabel() {
								return G(e);
							},
							children: (e, t) => {
								I();
								var r = Q();
								R((e) => W(r, e), [() => n()("settingsDialog.external_nostr_client_description")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(g), L(h);
					var S = Z(h, 2);
					sr(S, 20, () => f, (e) => e, (e, t) => {
						var r = dS(), i = K(r, !0), a = {};
						R((e) => {
							W(i, e), a !== (a = t) && (r.value = (r.__value = a) ?? "");
						}, [() => t === "custom" ? n()("settingsDialog.external_nostr_client_custom") : t === "nostter" ? "nostter" : t === "njump" ? "njump" : t[0].toUpperCase() + t.slice(1)]), q(e, r);
					}), L(S);
					var C;
					ir(S), L(p);
					var T = Z(p, 2), D = (e) => {
						var t = mS(), r = U(t), i = K(r, !0), a = Z(r, 2), o = K(a, !0), s = Z(a, 2);
						gr(s);
						var l = Z(s, 2), u = (e) => {
							var t = sS(), n = K(t, !0);
							R(() => W(n, G(en))), q(e, t);
						};
						H(l, (e) => {
							G(en) && e(u);
						}), L(t), R((e, t) => {
							W(i, e), W(o, t), gi(s, G(pt)), X(s, "aria-invalid", G(en) ? "true" : "false");
						}, [() => n()("settingsDialog.external_nostr_client_custom_url"), () => n()("settingsDialog.external_nostr_client_custom_url_description")]), _r("input", s, (e) => function(e) {
							P(pt, e, !0);
							let t = O(e);
							P(en, t ? null : n()("settingsDialog.external_nostr_client_invalid_url"), !0), t && (c.externalNostrClientCustomUrl = t);
						}(e.currentTarget.value)), q(e, t);
					};
					H(T, (e) => {
						c.externalNostrClient === "custom" && e(D);
					}), L(u), R((e) => {
						W(b, e), C !== (C = c.externalNostrClient) && (S.value = (S.__value = C) ?? "", rr(S, C));
					}, [() => n()("settingsDialog.external_nostr_client")]), _r("change", S, (e) => {
						c.externalNostrClient = e.currentTarget.value, P(en, null);
					}), q(e, t);
				}, tr = (e) => {
					var t = _S(), i = U(t), a = U(i), o = K(a, !0), s = Z(a, 2), c = U(s), l = K(c, !0);
					L(s), L(i);
					var u = Z(i, 2), f = U(u), p = K(f, !0), m = Z(f, 2), h = U(m);
					d(h, {
						shape: "circle",
						variant: "default",
						className: "github-link-btn",
						onClick: () => window.open("https://github.com/Lokuyow/ehagaki", "_blank", "noopener"),
						ariaLabel: "GitHub Repository",
						children: (e, t) => {
							var n = gS();
							q(e, n);
						},
						$$slots: { default: !0 }
					}), L(m), L(u);
					var g = Z(u, 2), _ = U(g), v = K(_, !0), y = Z(_, 2), b = U(y);
					lr(b, "target", "naddr1qqxnzde4xsunzwpnxymrgwpsqgswcsk8v4qck0deepdtluag3a9rh0jh2d0wh0w9g53qg8a9x2xqvqqrqsqqql8kt67m30"), lr(b, "to", "npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3"), lr(b, "show", "row"), lr(b, "heading", "Thanks for the Support!"), R(() => lr(b, "lang", r() === "ja" ? "ja" : "en")), R(() => lr(b, "signer", G(D))), lr(b, "login", !1), ii(b, 1, "svelte-1ud3sov"), L(y), L(g), L(t), R((e, t, n, r) => {
						W(o, e), W(l, t), W(p, n), W(v, r);
					}, [
						() => n()("settingsDialog.about_author_label"),
						() => n()("settingsDialog.author_name"),
						() => n()("settingsDialog.about_source_code_label"),
						() => n()("settingsDialog.about_bitcoin_tip_label")
					]), q(e, t);
				};
				H(hn, (e) => {
					G(A) === "nostr" ? e(er) : G(A) === "about" && e(tr, 1);
				}), L(M), R(() => te = ii(M, 1, "modal-body svelte-1ud3sov", null, te, { "category-page": G(A) !== null })), q(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	var sa = cr(_i);
	return a(), sa;
}
n(["input", "change"]);
export { nC as default };

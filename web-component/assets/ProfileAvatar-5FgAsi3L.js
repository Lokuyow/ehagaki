import { At as e, F as t, I as n, It as r, J as i, K as a, Lt as o, M as s, V as c, X as l, _t as u, dt as d, gt as f, i as p, it as m, kt as h, lt as g, mt as _, nt as v, ot as y, pt as b, q as x, r as S, wt as C, x as w, xt as T, y as E, yt as D } from "./index-client-BT0G1IZp.js";
import { a as O } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as k, f as A } from "./esm-D0lnBI_d.js";
import { i as ee, r as te } from "./profilePictureUrlUtils-BfvLmPOl.js";
import { C as j, I as M, N, U as P, j as F, t as I, v as L, w as R } from "./create-id-CKC7oW-9.js";
import { t as z } from "./graphemeUtils-Cl4fKvRg.js";
var B = L({
	component: "avatar",
	parts: [
		"root",
		"image",
		"fallback"
	]
}), V = new N("Avatar.Root"), H = class e {
	static create(t) {
		return V.set(new e(t));
	}
	opts;
	domContext;
	attachment;
	constructor(e) {
		this.opts = e, this.domContext = new R(this.opts.ref), this.loadImage = this.loadImage.bind(this), this.attachment = j(this.opts.ref);
	}
	loadImage(e, t, n) {
		if (this.opts.loadingStatus.current === "loaded") return;
		let r, i = new Image();
		return i.src = e, t !== void 0 && (i.crossOrigin = t), n && (i.referrerPolicy = n), this.opts.loadingStatus.current = "loading", i.onload = () => {
			r = this.domContext.setTimeout(() => {
				this.opts.loadingStatus.current = "loaded";
			}, this.opts.delayMs.current);
		}, i.onerror = () => {
			this.opts.loadingStatus.current = "error";
		}, () => {
			i.onload = null, i.onerror = null, r && this.domContext.clearTimeout(r);
		};
	}
	#e = C(() => ({
		id: this.opts.id.current,
		[B.root]: "",
		"data-status": this.opts.loadingStatus.current,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		D(this.#e, e);
	}
}, U = class e {
	static create(t) {
		return new e(t, V.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = j(this.opts.ref), F.pre([() => this.opts.src.current, () => this.opts.crossOrigin.current], ([e, t]) => {
			if (!e) this.root.opts.loadingStatus.current = "error";
			else return this.root.loadImage(e, t, this.opts.referrerPolicy.current);
		});
	}
	#e = C(() => ({
		id: this.opts.id.current,
		style: { display: this.root.opts.loadingStatus.current === "loaded" ? "block" : "none" },
		"data-status": this.root.opts.loadingStatus.current,
		[B.image]: "",
		src: this.opts.src.current,
		crossorigin: this.opts.crossOrigin.current,
		referrerpolicy: this.opts.referrerPolicy.current,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		D(this.#e, e);
	}
}, W = class e {
	static create(t) {
		return new e(t, V.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = j(this.opts.ref);
	}
	#e = C(() => this.root.opts.loadingStatus.current === "loaded" ? { display: "none" } : void 0);
	get style() {
		return m(this.#e);
	}
	set style(e) {
		D(this.#e, e);
	}
	#t = C(() => ({
		style: this.style,
		"data-status": this.root.opts.loadingStatus.current,
		[B.fallback]: "",
		...this.attachment
	}));
	get props() {
		return m(this.#t);
	}
	set props(e) {
		D(this.#t, e);
	}
}, G = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"delayMs",
	"loadingStatus",
	"onLoadingStatusChange",
	"child",
	"children",
	"id",
	"ref"
]), K = i("<div><!></div>");
function ne(t, i) {
	let s = l();
	e(i, !0);
	let u = S(i, "delayMs", 3, 0), d = S(i, "loadingStatus", 15, "loading"), f = S(i, "id", 19, () => I(s)), g = S(i, "ref", 15, null), v = p(i, G), y = H.create({
		delayMs: P(() => u()),
		loadingStatus: P(() => d(), (e) => {
			d() !== e && (d(e), i.onLoadingStatusChange?.(e));
		}),
		id: P(() => f()),
		ref: P(() => g(), (e) => g(e))
	}), w = C(() => M(v, y.props));
	var T = x(), D = _(T), O = (e) => {
		var t = x(), r = _(t);
		n(r, () => i.child, () => ({ props: m(w) })), a(e, t);
	}, k = (e) => {
		var t = K();
		E(t, () => ({ ...m(w) }));
		var s = b(t);
		n(s, () => i.children ?? o), r(t), a(e, t);
	};
	c(D, (e) => {
		i.child ? e(O) : e(k, -1);
	}), a(t, T), h();
}
var q = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"src",
	"child",
	"id",
	"ref",
	"crossorigin",
	"referrerpolicy"
]), J = i("<img/>");
function re(t, r) {
	let i = l();
	e(r, !0);
	let o = S(r, "id", 19, () => I(i)), s = S(r, "ref", 15, null), u = S(r, "crossorigin", 3, void 0), d = S(r, "referrerpolicy", 3, void 0), f = p(r, q), g = U.create({
		src: P(() => r.src),
		id: P(() => o()),
		ref: P(() => s(), (e) => s(e)),
		crossOrigin: P(() => u()),
		referrerPolicy: P(() => d())
	}), y = C(() => M(f, g.props));
	var b = x(), w = _(b), T = (e) => {
		var t = x(), i = _(t);
		n(i, () => r.child, () => ({ props: m(y) })), a(e, t);
	}, D = (e) => {
		var t = J();
		E(t, () => ({
			...m(y),
			src: r.src
		})), v(t), a(e, t);
	};
	c(w, (e) => {
		r.child ? e(T) : e(D, -1);
	}), a(t, b), h();
}
var Y = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref"
]), X = i("<span><!></span>");
function ie(t, i) {
	let s = l();
	e(i, !0);
	let u = S(i, "id", 19, () => I(s)), d = S(i, "ref", 15, null), f = p(i, Y), g = W.create({
		id: P(() => u()),
		ref: P(() => d(), (e) => d(e))
	}), v = C(() => M(f, g.props));
	var y = x(), w = _(y), T = (e) => {
		var t = x(), r = _(t);
		n(r, () => i.child, () => ({ props: m(v) })), a(e, t);
	}, D = (e) => {
		var t = X();
		E(t, () => ({ ...m(v) }));
		var s = b(t);
		n(s, () => i.children ?? o), r(t), a(e, t);
	};
	c(w, (e) => {
		i.child ? e(T) : e(D, -1);
	}), a(t, y), h();
}
var Z = "profile-fallback-avatars-v1", ae = (e) => Array.from(e, (e) => {
	let t = e.codePointAt(0);
	return t >= 55296 && t <= 57343 || t < 32 || t >= 65534 && t <= 65535 ? "�" : e;
}).join("").replace(/[<>&"']/g, (e) => ({
	"<": "&lt;",
	">": "&gt;",
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&apos;"
})[e]);
function Q(e) {
	let t = e.pubkeyHex?.trim().toLowerCase() ?? "", n = A(t), r = e.displayName?.trim() || e.name?.trim() || "", i = z(r) || (n ? k.npubEncode(t).slice(5, 6) : "");
	if (!i) return null;
	let a = n ? `#${t.slice(0, 6)}` : "#808080", o = [
		1,
		3,
		5
	].map((e) => {
		let t = parseInt(a.slice(e, e + 2), 16) / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}), s = o[0] * .2126 + o[1] * .7152 + o[2] * .0722, c = (s + .05) / .05 >= 1.05 / (s + .05) ? "#000000" : "#ffffff";
	return {
		pubkey: n ? t : "",
		initial: i,
		background: a,
		foreground: c
	};
}
function $(e) {
	let t = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${e.background}"/><text x="32" y="32" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="36" font-weight="600" fill="${e.foreground}">${ae(e.initial)}</text></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(t)}`;
}
function oe(e) {
	let t = /* @__PURE__ */ new Map();
	try {
		let n = JSON.parse(e?.getItem("profile-fallback-avatars-v1") ?? "null");
		if (Array.isArray(n)) for (let e of n.slice(-256)) {
			if (!Array.isArray(e) || typeof e[0] != "string") continue;
			let n = e[1];
			if (!n || typeof n.initial != "string" || !n.initial || !/^#[0-9a-f]{6}$/.test(n.background) || !["#000000", "#ffffff"].includes(n.foreground) || typeof n.dataUrl != "string" || n.dataUrl.length > 16384) continue;
			let r = e[0].split(":")[1], i = Q({
				pubkeyHex: r,
				name: n.initial
			});
			i && e[0] === `v1:${i.pubkey}:${i.initial}` && n.background === i.background && n.foreground === i.foreground && n.dataUrl === $(i) && t.set(e[0], n);
		}
	} catch {}
	let n = !1, r = () => {
		n = !1;
		try {
			e?.setItem(Z, JSON.stringify([...t]));
		} catch {}
	}, i = () => {
		e && !n && (n = !0, queueMicrotask(r));
	};
	return { get(e) {
		let n = Q(e);
		if (!n) return null;
		let r = `v1:${n.pubkey}:${n.initial}`, a = t.get(r);
		if (a) return t.delete(r), t.set(r, a), a;
		let { initial: o, background: s, foreground: c } = n, l = {
			initial: o,
			background: s,
			foreground: c,
			dataUrl: $(n)
		};
		return t.set(r, l), t.size > 256 && t.delete(t.keys().next().value), i(), l;
	} };
}
var se = /* @__PURE__ */ new WeakMap(), ce = oe();
function le(e) {
	let t;
	try {
		t = O();
	} catch {
		return ce.get(e);
	}
	let n = se.get(t);
	return n || (n = oe(t), se.set(t, n)), n.get(e);
}
var ue = i("<img class=\"profile-avatar-initial svelte-qnbxxi\" alt=\"\" aria-hidden=\"true\"/>"), de = i("<div class=\"profile-avatar-fallback-icon svg-icon svelte-qnbxxi\" aria-hidden=\"true\"></div>"), fe = i("<!> <!>", 1), pe = {
	hash: "svelte-qnbxxi",
	code: ".profile-avatar-initial.svelte-qnbxxi {display:block;width:100%;height:100%;border-radius:inherit;}.profile-avatar-fallback {display:flex;align-items:center;justify-content:center;width:100%;height:100%;opacity:1;.profile-avatar-fallback-icon.svelte-qnbxxi {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:100%;height:100%;}}.profile-avatar-fallback[data-status=\"loading\"] {opacity:0;\n        animation: svelte-qnbxxi-profile-avatar-fallback-reveal 0s linear\n            var(--profile-avatar-fallback-delay, 120ms) forwards;}.profile-avatar-fallback[data-status=\"loaded\"] {opacity:0;\n        animation: none;}.profile-avatar-fallback[data-status=\"error\"] {opacity:1;\n        animation: none;}.profile-avatar-fallback[data-loading=\"true\"] {opacity:1;\n        animation: svelte-qnbxxi-profile-avatar-loading-pulse 1.6s ease-in-out infinite;}\n\n    @keyframes svelte-qnbxxi-profile-avatar-loading-pulse {\n        50% {\n            opacity: 0.4;\n        }\n    }\n\n    @media (prefers-reduced-motion: reduce) {.profile-avatar-fallback[data-loading=\"true\"] {\n            animation: none;outline:1px dotted currentColor;outline-offset:-1px;border-radius:50%;}\n    }\n\n    @keyframes svelte-qnbxxi-profile-avatar-fallback-reveal {\n        to {\n            opacity: 1;\n        }\n    }"
};
function me(n, r) {
	e(r, !0), s(n, pe);
	let i = S(r, "pubkeyHex", 3, ""), o = S(r, "displayName", 3, ""), l = S(r, "name", 3, ""), p = S(r, "src", 3, ""), v = S(r, "alt", 3, ""), b = S(r, "rootClassName", 3, ""), E = S(r, "imageClassName", 3, ""), O = S(r, "fallbackClassName", 3, ""), k = S(r, "fallbackAriaLabel", 3, "User"), A = S(r, "fallbackDelayMs", 3, 120), j = S(r, "preferInstantDisplay", 3, !0), M = S(r, "showLoadingIndicator", 3, !1), N = S(r, "pending", 3, !1), P = S(r, "loadingStatus", 3, void 0), F = S(r, "onLoadingStatusChange", 3, void 0), I = S(r, "crossorigin", 3, void 0), L = S(r, "referrerpolicy", 3, void 0), R = S(r, "delayMs", 3, 0), z = C(() => le({
		pubkeyHex: i(),
		displayName: o(),
		name: l()
	})), B = C(() => te(p())), V = C(() => I() ?? (m(B) && ee(m(B)) ? "anonymous" : void 0)), H = C(() => L() ?? (m(B) ? "no-referrer" : void 0)), U = T(u(P() === void 0 ? m(B) ? j() && !M() ? "loaded" : "loading" : "error" : P())), W = C(() => M() && (m(U) === "loading" || N() && !m(B))), G = C(() => (m(U) === "error" || m(W)) && !!k());
	function K(e) {
		m(U) !== e && (D(U, e, !0), F()?.(e));
	}
	function q(e) {
		P() === void 0 ? K(e) : F()?.(e);
	}
	function J() {
		P() === void 0 && K("loaded");
	}
	function Y() {
		P() === void 0 && K("error");
	}
	d(() => {
		let e = m(B) ? P() ?? (j() && !M() ? "loaded" : "loading") : "error";
		y(() => K(e));
	});
	var X = x(), Z = _(X);
	{
		let e = C(() => m(W) ? "true" : void 0);
		t(Z, () => ne, (n, r) => {
			r(n, {
				get class() {
					return b();
				},
				get loadingStatus() {
					return m(U);
				},
				onLoadingStatusChange: q,
				get delayMs() {
					return R();
				},
				get "aria-busy"() {
					return m(e);
				},
				children: (e, n) => {
					var r = fe(), i = _(r), o = (e) => {
						var n = x(), r = _(n);
						{
							let e = C(() => M() ? "eager" : "lazy");
							t(r, () => re, (t, n) => {
								n(t, {
									get src() {
										return m(B);
									},
									get alt() {
										return v();
									},
									get class() {
										return E();
									},
									get loading() {
										return m(e);
									},
									get crossorigin() {
										return m(V);
									},
									get referrerpolicy() {
										return m(H);
									},
									onload: J,
									onerror: Y
								});
							});
						}
						a(e, n);
					};
					c(i, (e) => {
						m(B) && e(o);
					});
					var s = f(i, 2);
					{
						let e = C(() => `profile-avatar-fallback ${O()}`), n = C(() => `--profile-avatar-fallback-delay: ${A()}ms;`), r = C(() => m(G) ? "img" : void 0), i = C(() => m(G) ? k() : void 0), o = C(() => m(G) ? void 0 : "true"), l = C(() => m(W) ? "true" : void 0);
						t(s, () => ie, (t, s) => {
							s(t, {
								get class() {
									return m(e);
								},
								get style() {
									return m(n);
								},
								get role() {
									return m(r);
								},
								get "aria-label"() {
									return m(i);
								},
								get "aria-hidden"() {
									return m(o);
								},
								get "data-loading"() {
									return m(l);
								},
								children: (e, t) => {
									var n = x(), r = _(n), i = (e) => {
										var t = ue();
										g(() => w(t, "src", m(z).dataUrl)), a(e, t);
									}, o = (e) => {
										var t = de();
										a(e, t);
									};
									c(r, (e) => {
										m(z) ? e(i) : e(o, -1);
									}), a(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					a(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	a(n, X), h();
}
export { me as t };

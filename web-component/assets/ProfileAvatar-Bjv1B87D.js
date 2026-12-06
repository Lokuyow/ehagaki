import { Ct as e, Dt as t, F as n, Ft as r, I as i, J as a, K as o, M as s, Ot as c, Pt as l, V as u, X as d, bt as f, dt as p, ft as m, gt as h, ht as g, i as _, it as v, lt as y, nt as b, ot as x, pt as S, q as C, r as w, vt as T, x as E, y as D } from "./index-client-CqCiFHFs.js";
import { a as O } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as k, f as A } from "./esm-D0lnBI_d.js";
import { i as ee, r as te } from "./profilePictureUrlUtils-BfvLmPOl.js";
import { C as j, I as M, N, U as P, j as F, t as I, v as L, w as R } from "./create-id-Cd4xXLEB.js";
import { t as z } from "./graphemeUtils-Cl4fKvRg.js";
var B = L({
	component: "avatar",
	parts: [
		"root",
		"image",
		"fallback"
	]
}), V = new N("Avatar.Root"), H = class t {
	static create(e) {
		return V.set(new t(e));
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
	#e = e(() => ({
		id: this.opts.id.current,
		[B.root]: "",
		"data-status": this.opts.loadingStatus.current,
		...this.attachment
	}));
	get props() {
		return v(this.#e);
	}
	set props(e) {
		T(this.#e, e);
	}
}, U = class t {
	static create(e) {
		return new t(e, V.get());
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
	#e = e(() => ({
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
		return v(this.#e);
	}
	set props(e) {
		T(this.#e, e);
	}
}, W = class t {
	static create(e) {
		return new t(e, V.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = j(this.opts.ref);
	}
	#e = e(() => this.root.opts.loadingStatus.current === "loaded" ? { display: "none" } : void 0);
	get style() {
		return v(this.#e);
	}
	set style(e) {
		T(this.#e, e);
	}
	#t = e(() => ({
		style: this.style,
		"data-status": this.root.opts.loadingStatus.current,
		[B.fallback]: "",
		...this.attachment
	}));
	get props() {
		return v(this.#t);
	}
	set props(e) {
		T(this.#t, e);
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
]), K = a("<div><!></div>");
function ne(n, a) {
	let s = d();
	c(a, !0);
	let f = w(a, "delayMs", 3, 0), p = w(a, "loadingStatus", 15, "loading"), h = w(a, "id", 19, () => I(s)), g = w(a, "ref", 15, null), y = _(a, G), b = H.create({
		delayMs: P(() => f()),
		loadingStatus: P(() => p(), (e) => {
			p() !== e && (p(e), a.onLoadingStatusChange?.(e));
		}),
		id: P(() => h()),
		ref: P(() => g(), (e) => g(e))
	}), x = e(() => M(y, b.props));
	var T = C(), E = S(T), O = (e) => {
		var t = C(), n = S(t);
		i(n, () => a.child, () => ({ props: v(x) })), o(e, t);
	}, k = (e) => {
		var t = K();
		D(t, () => ({ ...v(x) }));
		var n = m(t);
		i(n, () => a.children ?? r), l(t), o(e, t);
	};
	u(E, (e) => {
		a.child ? e(O) : e(k, -1);
	}), o(n, T), t();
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
]), J = a("<img/>");
function re(n, r) {
	let a = d();
	c(r, !0);
	let s = w(r, "id", 19, () => I(a)), l = w(r, "ref", 15, null), f = w(r, "crossorigin", 3, void 0), p = w(r, "referrerpolicy", 3, void 0), m = _(r, q), h = U.create({
		src: P(() => r.src),
		id: P(() => s()),
		ref: P(() => l(), (e) => l(e)),
		crossOrigin: P(() => f()),
		referrerPolicy: P(() => p())
	}), g = e(() => M(m, h.props));
	var y = C(), x = S(y), T = (e) => {
		var t = C(), n = S(t);
		i(n, () => r.child, () => ({ props: v(g) })), o(e, t);
	}, E = (e) => {
		var t = J();
		D(t, () => ({
			...v(g),
			src: r.src
		})), b(t), o(e, t);
	};
	u(x, (e) => {
		r.child ? e(T) : e(E, -1);
	}), o(n, y), t();
}
var Y = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref"
]), X = a("<span><!></span>");
function ie(n, a) {
	let s = d();
	c(a, !0);
	let f = w(a, "id", 19, () => I(s)), p = w(a, "ref", 15, null), h = _(a, Y), g = W.create({
		id: P(() => f()),
		ref: P(() => p(), (e) => p(e))
	}), y = e(() => M(h, g.props));
	var b = C(), x = S(b), T = (e) => {
		var t = C(), n = S(t);
		i(n, () => a.child, () => ({ props: v(y) })), o(e, t);
	}, E = (e) => {
		var t = X();
		D(t, () => ({ ...v(y) }));
		var n = m(t);
		i(n, () => a.children ?? r), l(t), o(e, t);
	};
	u(x, (e) => {
		a.child ? e(T) : e(E, -1);
	}), o(n, b), t();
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
var ue = a("<img class=\"profile-avatar-initial svelte-qnbxxi\" alt=\"\" aria-hidden=\"true\"/>"), de = a("<div class=\"profile-avatar-fallback-icon svg-icon svelte-qnbxxi\" aria-hidden=\"true\"></div>"), fe = a("<!> <!>", 1), pe = {
	hash: "svelte-qnbxxi",
	code: ".profile-avatar-initial.svelte-qnbxxi {display:block;width:100%;height:100%;border-radius:inherit;}.profile-avatar-fallback {display:flex;align-items:center;justify-content:center;width:100%;height:100%;opacity:1;.profile-avatar-fallback-icon.svelte-qnbxxi {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:100%;height:100%;}}.profile-avatar-fallback[data-status=\"loading\"] {opacity:0;\n        animation: svelte-qnbxxi-profile-avatar-fallback-reveal 0s linear\n            var(--profile-avatar-fallback-delay, 120ms) forwards;}.profile-avatar-fallback[data-status=\"loaded\"] {opacity:0;\n        animation: none;}.profile-avatar-fallback[data-status=\"error\"] {opacity:1;\n        animation: none;}.profile-avatar-fallback[data-loading=\"true\"] {opacity:1;\n        animation: svelte-qnbxxi-profile-avatar-loading-pulse 1.6s ease-in-out infinite;}\n\n    @keyframes svelte-qnbxxi-profile-avatar-loading-pulse {\n        50% {\n            opacity: 0.4;\n        }\n    }\n\n    @media (prefers-reduced-motion: reduce) {.profile-avatar-fallback[data-loading=\"true\"] {\n            animation: none;outline:1px dotted currentColor;outline-offset:-1px;border-radius:50%;}\n    }\n\n    @keyframes svelte-qnbxxi-profile-avatar-fallback-reveal {\n        to {\n            opacity: 1;\n        }\n    }"
};
function me(r, i) {
	c(i, !0), s(r, pe);
	let a = w(i, "pubkeyHex", 3, ""), l = w(i, "displayName", 3, ""), d = w(i, "name", 3, ""), m = w(i, "src", 3, ""), _ = w(i, "alt", 3, ""), b = w(i, "rootClassName", 3, ""), D = w(i, "imageClassName", 3, ""), O = w(i, "fallbackClassName", 3, ""), k = w(i, "fallbackAriaLabel", 3, "User"), A = w(i, "fallbackDelayMs", 3, 120), j = w(i, "preferInstantDisplay", 3, !0), M = w(i, "showLoadingIndicator", 3, !1), N = w(i, "pending", 3, !1), P = w(i, "loadingStatus", 3, void 0), F = w(i, "onLoadingStatusChange", 3, void 0), I = w(i, "crossorigin", 3, void 0), L = w(i, "referrerpolicy", 3, void 0), R = w(i, "delayMs", 3, 0), z = e(() => le({
		pubkeyHex: a(),
		displayName: l(),
		name: d()
	})), B = e(() => te(m())), V = e(() => I() ?? (v(B) && ee(v(B)) ? "anonymous" : void 0)), H = e(() => L() ?? (v(B) ? "no-referrer" : void 0)), U = f(h(P() === void 0 ? v(B) ? j() && !M() ? "loaded" : "loading" : "error" : P())), W = e(() => M() && (v(U) === "loading" || N() && !v(B))), G = e(() => (v(U) === "error" || v(W)) && !!k());
	function K(e) {
		v(U) !== e && (T(U, e, !0), F()?.(e));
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
	p(() => {
		let e = v(B) ? P() ?? (j() && !M() ? "loaded" : "loading") : "error";
		x(() => K(e));
	});
	var X = C(), Z = S(X);
	{
		let t = e(() => v(W) ? "true" : void 0);
		n(Z, () => ne, (r, i) => {
			i(r, {
				get class() {
					return b();
				},
				get loadingStatus() {
					return v(U);
				},
				onLoadingStatusChange: q,
				get delayMs() {
					return R();
				},
				get "aria-busy"() {
					return v(t);
				},
				children: (t, r) => {
					var i = fe(), a = S(i), s = (t) => {
						var r = C(), i = S(r);
						{
							let t = e(() => M() ? "eager" : "lazy");
							n(i, () => re, (e, n) => {
								n(e, {
									get src() {
										return v(B);
									},
									get alt() {
										return _();
									},
									get class() {
										return D();
									},
									get loading() {
										return v(t);
									},
									get crossorigin() {
										return v(V);
									},
									get referrerpolicy() {
										return v(H);
									},
									onload: J,
									onerror: Y
								});
							});
						}
						o(t, r);
					};
					u(a, (e) => {
						v(B) && e(s);
					});
					var c = g(a, 2);
					{
						let t = e(() => `profile-avatar-fallback ${O()}`), r = e(() => `--profile-avatar-fallback-delay: ${A()}ms;`), i = e(() => v(G) ? "img" : void 0), a = e(() => v(G) ? k() : void 0), s = e(() => v(G) ? void 0 : "true"), l = e(() => v(W) ? "true" : void 0);
						n(c, () => ie, (e, n) => {
							n(e, {
								get class() {
									return v(t);
								},
								get style() {
									return v(r);
								},
								get role() {
									return v(i);
								},
								get "aria-label"() {
									return v(a);
								},
								get "aria-hidden"() {
									return v(s);
								},
								get "data-loading"() {
									return v(l);
								},
								children: (e, t) => {
									var n = C(), r = S(n), i = (e) => {
										var t = ue();
										y(() => E(t, "src", v(z).dataUrl)), o(e, t);
									}, a = (e) => {
										var t = de();
										o(e, t);
									};
									u(r, (e) => {
										v(z) ? e(i) : e(a, -1);
									}), o(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					o(t, i);
				},
				$$slots: { default: !0 }
			});
		});
	}
	o(r, X), t();
}
export { me as t };

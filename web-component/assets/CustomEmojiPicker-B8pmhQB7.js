import { Br as e, Di as t, Do as n, Ei as r, Go as i, Ho as a, Ja as o, Kr as s, Qr as c, Ro as l, To as u, Vo as d, Xa as f, Xr as p, Ya as ee, Yc as te, Zo as m, Zr as h, _a as ne, bi as re, do as ie, es as g, fo as ae, go as oe, ho as se, ku as ce, mo as _, ns as v, po as le, qa as ue, xi as de, zr as et } from "./App-B3jIg9zH.js";
import { $ as tt, At as y, E as b, F as x, I as S, It as C, J as w, K as T, M as nt, Mt as rt, Nt as E, Q as it, R as at, U as ot, V as D, X as O, Z as st, _t as ct, dt as lt, et as ut, f as dt, g as k, gt as A, ht as en, i as j, it as M, kt as N, lt as P, mt as F, n as tn, nt as nn, o as rn, ot as an, p as on, pt as I, q as L, r as R, s as sn, ut as z, wt as B, x as V, xt as H, y as U, yt as W } from "./index-client-B10c4WQM.js";
import { a as cn } from "./appRuntimeEnvironment-BuaWUgFN.js";
var ln = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"forceMount"
]), G = w("<div><!></div>");
function un(e, t) {
	let n = O();
	y(t, !0);
	let r = R(t, "id", 19, () => u(n)), i = R(t, "ref", 15, null), a = R(t, "forceMount", 3, !1), o = j(t, ln), s = _.create({
		id: v(() => r()),
		ref: v(() => i(), (e) => i(e)),
		forceMount: v(() => a())
	}), c = B(() => g(s.props, o));
	var l = L(), d = F(l), f = (e) => {
		var n = L(), r = F(n), i = (e) => {
			var n = L(), r = F(n);
			S(r, () => t.child, () => ({ props: M(c) })), T(e, n);
		}, a = (e) => {
			var n = G();
			U(n, () => ({ ...M(c) }));
			var r = I(n);
			S(r, () => t.children ?? C), E(n), T(e, n);
		};
		D(r, (e) => {
			t.child ? e(i) : e(a, -1);
		}), T(e, n);
	};
	D(d, (e) => {
		s.shouldRender && e(f);
	}), T(e, l), N();
}
var K = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value",
	"autofocus",
	"id",
	"ref",
	"child"
]), dn = w("<input/>");
function er(e, t) {
	let n = O();
	y(t, !0);
	let r = R(t, "value", 15, ""), i = R(t, "autofocus", 3, !1), a = R(t, "id", 19, () => u(n)), o = R(t, "ref", 15, null), s = j(t, K), c = se.create({
		id: v(() => a()),
		ref: v(() => o(), (e) => o(e)),
		value: v(() => r(), (e) => {
			r(e);
		}),
		autofocus: v(() => i() ?? !1)
	}), l = B(() => g(s, c.props));
	var d = L(), f = F(d), p = (e) => {
		var n = L(), r = F(n);
		S(r, () => t.child, () => ({ props: M(l) })), T(e, n);
	}, ee = (e) => {
		var t = dn();
		U(t, () => ({ ...M(l) }), void 0, void 0, void 0, void 0, !0), k(t, r), T(e, t);
	};
	D(f, (e) => {
		t.child ? e(p) : e(ee, -1);
	}), T(e, d), N();
}
var tr = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"progress",
	"id",
	"ref",
	"children",
	"child"
]), nr = w("<div><!></div>");
function rr(e, t) {
	let n = O();
	y(t, !0);
	let r = R(t, "progress", 3, 0), i = R(t, "id", 19, () => u(n)), a = R(t, "ref", 15, null), o = j(t, tr), s = oe.create({
		id: v(() => i()),
		ref: v(() => a(), (e) => a(e)),
		progress: v(() => r())
	}), c = B(() => g(o, s.props));
	var l = L(), d = F(l), f = (e) => {
		var n = L(), r = F(n);
		S(r, () => t.child, () => ({ props: M(c) })), T(e, n);
	}, p = (e) => {
		var n = nr();
		U(n, () => ({ ...M(c) }));
		var r = I(n);
		S(r, () => t.children ?? C), E(n), T(e, n);
	};
	D(d, (e) => {
		t.child ? e(f) : e(p, -1);
	}), T(e, l), N();
}
var q = a({
	component: "toolbar",
	parts: [
		"root",
		"item",
		"group",
		"group-item",
		"link",
		"button"
	]
}), ir = new m("Toolbar.Root");
new m("Toolbar.Group");
var ar = class e {
	static create(t) {
		return ir.set(new e(t));
	}
	opts;
	rovingFocusGroup;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = i(this.opts.ref), this.rovingFocusGroup = new n({
			orientation: this.opts.orientation,
			loop: this.opts.loop,
			rootNode: this.opts.ref,
			candidateAttr: q.item,
			rootAttr: q.root
		});
	}
	#e = B(() => ({
		id: this.opts.id.current,
		role: "toolbar",
		"data-orientation": this.opts.orientation.current,
		[q.root]: "",
		...this.attachment
	}));
	get props() {
		return M(this.#e);
	}
	set props(e) {
		W(this.#e, e);
	}
}, or = class e {
	static create(t) {
		return new e(t, ir.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = i(this.opts.ref), z(() => {
			W(this.#e, this.root.rovingFocusGroup.getTabIndex(this.opts.ref.current), !0);
		}), this.onkeydown = this.onkeydown.bind(this);
	}
	onkeydown(e) {
		this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
	}
	#e = H(0);
	#t = B(() => {
		if (this.opts.ref.current && this.opts.ref.current.tagName !== "BUTTON") return "button";
	});
	#n = B(() => ({
		id: this.opts.id.current,
		[q.item]: "",
		[q.button]: "",
		role: M(this.#t),
		tabindex: M(this.#e),
		"data-disabled": l(this.opts.disabled.current),
		"data-orientation": this.root.opts.orientation.current,
		disabled: d(this.opts.disabled.current),
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return M(this.#n);
	}
	set props(e) {
		W(this.#n, e);
	}
}, sr = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation",
	"loop",
	"child",
	"children"
]), cr = w("<div><!></div>");
function lr(e, t) {
	let n = O();
	y(t, !0);
	let r = R(t, "ref", 15, null), i = R(t, "id", 19, () => u(n)), a = R(t, "orientation", 3, "horizontal"), o = R(t, "loop", 3, !0), s = j(t, sr), c = ar.create({
		id: v(() => i()),
		orientation: v(() => a()),
		loop: v(() => o()),
		ref: v(() => r(), (e) => r(e))
	}), l = B(() => g(s, c.props));
	var d = L(), f = F(d), p = (e) => {
		var n = L(), r = F(n);
		S(r, () => t.child, () => ({ props: M(l) })), T(e, n);
	}, ee = (e) => {
		var n = cr();
		U(n, () => ({ ...M(l) }));
		var r = I(n);
		S(r, () => t.children ?? C), E(n), T(e, n);
	};
	D(f, (e) => {
		t.child ? e(p) : e(ee, -1);
	}), T(e, d), N();
}
var ur = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"disabled",
	"type",
	"id",
	"ref"
]), dr = w("<button><!></button>");
function ei(e, t) {
	let n = O();
	y(t, !0);
	let r = R(t, "disabled", 3, !1), i = R(t, "type", 3, "button"), a = R(t, "id", 19, () => u(n)), o = R(t, "ref", 15, null), s = j(t, ur), c = or.create({
		id: v(() => a()),
		disabled: v(() => r() ?? !1),
		ref: v(() => o(), (e) => o(e))
	}), l = B(() => g(s, c.props, { type: i() }));
	var d = L(), f = F(d), p = (e) => {
		var n = L(), r = F(n);
		S(r, () => t.child, () => ({ props: M(l) })), T(e, n);
	}, ee = (e) => {
		var n = dr();
		U(n, () => ({ ...M(l) }));
		var r = I(n);
		S(r, () => t.children ?? C), E(n), T(e, n);
	};
	D(f, (e) => {
		t.child ? e(p) : e(ee, -1);
	}), T(e, d), N();
}
var ti = w("<img class=\"emoji-image svelte-u7m8y9\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), ni = w("<div class=\"svelte-u7m8y9\"><section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section> <section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section></div>"), ri = w("<div class=\"svelte-u7m8y9\"></div>"), ii = w("<!> <div class=\"emoji-virtual-list svelte-u7m8y9\"><div class=\"emoji-grid svelte-u7m8y9\"></div></div>", 1), ai = w("<!> <!>", 1), oi = w("<span class=\"caret-left-icon svg-icon svelte-u7m8y9\"></span>"), si = w("<span class=\"caret-right-icon svg-icon svelte-u7m8y9\"></span>"), ci = w("<span class=\"enter-key-icon svg-icon svelte-u7m8y9\"></span>"), li = w("<span class=\"delete-left-icon svg-icon svelte-u7m8y9\"></span>"), ui = w("<div class=\"arrow-keys svelte-u7m8y9\"><!> <!></div> <div class=\"line-break-delete svelte-u7m8y9\"><!> <!></div>", 1), di = w("<!> <div class=\"custom-emoji-search-row svelte-u7m8y9\"><!> <!></div>", 1), ea = w("<div class=\"custom-emoji-picker svelte-u7m8y9\"><div class=\"resize-handle svelte-u7m8y9\" role=\"separator\" tabindex=\"0\" aria-orientation=\"horizontal\"></div> <!></div>"), ta = {
	hash: "svelte-u7m8y9",
	code: ".custom-emoji-picker.svelte-u7m8y9 {width:100%;max-width:800px;background:var(--dialog-bg);color:var(--text);overflow:hidden;position:relative;z-index:99;}.resize-handle.svelte-u7m8y9 {width:100%;height:var(--custom-emoji-picker-resize-handle-height);margin-bottom:calc(\n            var(--custom-emoji-picker-resize-handle-overlap) * -1\n        );cursor:ns-resize;touch-action:none;position:relative;z-index:1;background:transparent;}.resize-handle.svelte-u7m8y9::before {content:\"\";position:absolute;inset:0 0 auto 0;height:12px;background:var(--bg-buttonbar);}.resize-handle.svelte-u7m8y9::after {content:\"\";position:absolute;left:50%;top:6px;width:38px;height:4px;border-radius:999px;translate:-50% -50%;background:var(--border);}.custom-emoji-command {display:flex;flex-direction:column;}.custom-emoji-search-row.svelte-u7m8y9 {display:flex;align-items:center;width:100%;min-height:var(--custom-emoji-picker-search-row-height);border-top:1px solid var(--border);background:var(--input-bg, var(--dialog-bg));}.custom-emoji-search {flex:1 1 auto;min-width:0;width:100%;height:var(--custom-emoji-picker-search-row-height);padding:0 8px;border:0;background:transparent;color:var(--text);font-size:1rem;outline:none;}.custom-emoji-editor-toolbar {display:flex;align-items:center;flex:0 0 auto;height:var(--custom-emoji-picker-search-row-height);gap:2px;.arrow-keys.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;}.line-break-delete.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;.line-break {width:62px;}.delete {width:62px;}}}.custom-emoji-editor-button {display:flex;align-items:center;justify-content:center;width:50px;height:100%;padding:0;color:var(--text);background-color:var(--btn-bg);touch-action:manipulation;\n\n        @media (hover: hover) and (pointer: fine) {&:hover {background:var(--btn-bg);}\n        }}.custom-emoji-editor-button:active {scale:0.94;}.custom-emoji-editor-button .svg-icon {width:34px;height:34px;background-color:var(--svg, currentColor);mask-repeat:no-repeat;mask-position:center;mask-size:contain;}.caret-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.caret-right-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.delete-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6261636b73706163655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.enter-key-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6b6579626f6172645f72657475726e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.custom-emoji-scroll-root,\n    .custom-emoji-scroll-viewport {width:100%;}.custom-emoji-scroll-root {overflow:hidden;}.custom-emoji-scroll-viewport {height:100%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}.custom-emoji-list {min-height:100%;}.emoji-virtual-list.svelte-u7m8y9 {position:relative;width:100%;}.emoji-grid.svelte-u7m8y9 {position:absolute;inset:4px 4px auto 4px;display:grid;justify-items:center;}.custom-emoji-usage-section.svelte-u7m8y9 {padding:4px;border-bottom:1px solid var(--border);}.custom-emoji-usage-title.svelte-u7m8y9 {padding:0 6px 2px;color:var(--text-muted, var(--text));font-size:0.78rem;font-weight:700;}.custom-emoji-usage-grid.svelte-u7m8y9 {display:grid;grid-auto-rows:40px;justify-items:center;}.emoji-item {display:flex;align-items:center;justify-content:center;width:100%;height:100%;cursor:pointer;outline:none;}.emoji-item[data-highlighted] {background:var(--btn-hover-bg);}\n\n    @media (hover: hover) and (pointer: fine) {.emoji-item:hover {background:var(--btn-hover-bg);}\n    }.emoji-image.svelte-u7m8y9 {width:32px;height:32px;object-fit:contain;user-select:none;-webkit-user-drag:none;}.custom-emoji-message {padding:18px 12px;text-align:center;color:var(--text-muted, var(--text));font-size:0.9rem;}.custom-emoji-loading {min-height:96px;.placeholder-text.loading-text {font-size:1rem;}}.scrollbar {display:flex;width:8px;padding:1px;background:transparent;}.scrollbar-thumb {flex:1;border-radius:999px;background:var(--border);}"
};
function na(n, i) {
	y(i, !0), nt(n, ta);
	let a = () => sn(te, "$_", l), [l, u] = rn(), d = cn(), m = R(i, "open", 3, !1), g = R(i, "maxHeight", 3, null), oe = R(i, "customEmojiUsageItems", 19, () => []), se = R(i, "customEmojiUsageReady", 3, !0), _ = H(""), v = H(ct(240)), S = H(!1), C = H(!1), w = H(0), it = H(800), O = null, k = null, j = null, U = null, ln = H(0), G, K, dn = !1, tr, nr, q = !1, ir, ar, or = /* @__PURE__ */ new Set(), sr = H([]), cr = !1, ur, dr = !1, na = B(() => i.hostCustomEmojiItems ?? s.items), ra = B(() => i.hostCustomEmojiItems === void 0 && s.loading), ia = B(() => {
		let e = M(_).trim().toLowerCase();
		return e ? M(na).filter((t) => t.shortcodeLower.includes(e)) : M(na);
	}), aa = B(() => M(_).trim().length === 0 && M(sr).length > 0), J = B(() => Math.max(1, Math.floor(M(it) / 40))), oa = B(() => et(M(J))), sa = B(() => M(sr).slice(0, M(oa))), ca = B(() => [...M(sr)].sort(e).slice(0, M(oa))), la = B(() => Math.ceil(M(ia).length / M(J))), Y = B(() => Math.max(48, M(v))), ua = B(() => Math.ceil(M(Y) / 40) + 6), da = B(() => Math.max(0, Math.min(Math.max(0, M(la) - M(ua)), Math.floor(Math.max(0, M(w) - M(ln)) / 40) - 3))), eo = B(() => Math.min(M(la), M(da) + M(ua))), to = B(() => M(da) * M(J)), no = B(() => Math.min(M(ia).length, M(eo) * M(J))), ro = B(() => M(ia).slice(M(to), M(no))), io = B(() => M(la) * 40 + 8), ao = B(() => M(da) * 40), oo = B(() => Number.isFinite(g()) ? Math.max(48, Math.floor(g())) : void 0), X = B(() => M(oo) === void 0 ? void 0 : M(oo)), so = B(() => "--custom-emoji-picker-resize-handle-height: 30px; --custom-emoji-picker-resize-handle-overlap: 16px; --custom-emoji-picker-search-row-height: 40px;");
	function co(e) {
		i.hostCustomEmojiItems === void 0 && (or.has(e) || (or.add(e), re([e])));
	}
	function lo() {
		let e = window.visualViewport?.height ?? 0, t = c();
		return Math.max(window.innerHeight || 0, e + t, e, 800);
	}
	function uo() {
		{
			let e = window.visualViewport?.width ?? window.innerWidth ?? 800;
			W(it, Math.min(800, Math.max(1, e)), !0);
		}
	}
	function es() {
		if (typeof window > "u") return 48;
		let e = lo(), t = Math.floor(e * .6);
		return Math.max(48, M(X) === void 0 ? t : M(X));
	}
	function ts(e) {
		W(v, t(d, e, lo(), M(X)), !0);
	}
	function Z() {
		k !== null && cancelAnimationFrame(k), k = requestAnimationFrame(() => {
			k = null, uo();
		});
	}
	tn(() => (W(v, r(d, lo(), M(X)), !0), uo(), window.addEventListener("resize", Z), window.visualViewport?.addEventListener("resize", Z), () => {
		ss(), k !== null && (cancelAnimationFrame(k), k = null), window.removeEventListener("resize", Z), window.visualViewport?.removeEventListener("resize", Z);
	})), lt(() => {
		let e = m(), t = i.pubkey, n = oe(), r = se(), a = e && (!cr || t !== ur);
		cr = e, ur = t, e ? (a && (dr = !1), dr ||= (W(sr, ce(n)), r)) : dr = !1;
	}), z(() => {
		let e = m(), t = i.rxNostr, n = i.pubkey;
		i.hostCustomEmojiItems === void 0 ? e ? ((t !== G || n !== K) && (G = t, K = n, an(() => s.load({
			rxNostr: t,
			pubkey: n
		}))), Z()) : (G = void 0, K = void 0) : (G = void 0, K = void 0, e && Z());
	}), z(() => {
		let e = m() && (!dn || i.rxNostr !== tr || i.pubkey !== nr);
		if (dn = m(), tr = i.rxNostr, nr = i.pubkey, O !== null && (cancelAnimationFrame(O), O = null), !m() || !e) m() || W(C, !1);
		else return W(C, !1), O = requestAnimationFrame(() => {
			O = null, W(C, !0);
		}), () => {
			O !== null && (cancelAnimationFrame(O), O = null);
		};
	}), z(() => {
		let e = m() && (!q || M(_) !== ir || i.pubkey !== ar);
		q = m(), ir = M(_), ar = i.pubkey, e && (W(w, 0), U?.querySelector(".custom-emoji-scroll-viewport")?.scrollTo({ top: 0 }));
	}), z(() => {
		M(X);
		let e = lo();
		an(() => M(S)) ? W(v, de(an(() => M(v)), e, M(X)), !0) : W(v, r(d, e, M(X)), !0);
	});
	function ns(e) {
		dr = !0, i.onSelect?.(e);
	}
	function rs() {
		i.onMoveCaretLeft?.();
	}
	function is() {
		i.onMoveCaretRight?.();
	}
	function as() {
		i.onDeleteBackward?.();
	}
	function os() {
		i.onInsertLineBreak?.();
	}
	function ss() {
		j?.();
	}
	function cs(e) {
		W(w, e.currentTarget.scrollTop, !0);
	}
	var Q = ea(), $ = I(Q), ls = A($, 2);
	{
		let e = B(() => a()("customEmoji.search_label"));
		x(ls, () => le, (t, n) => {
			n(t, {
				class: "custom-emoji-command",
				get label() {
					return M(e);
				},
				shouldFilter: !1,
				loop: !0,
				children: (e, t) => {
					var n = di(), r = F(n);
					{
						let e = B(() => `height: ${M(Y)}px;`);
						x(r, () => f, (t, n) => {
							n(t, {
								type: "auto",
								class: "custom-emoji-scroll-root",
								get style() {
									return M(e);
								},
								children: (e, t) => {
									var n = ai(), r = F(n);
									x(r, () => ee, (e, t) => {
										t(e, {
											class: "custom-emoji-scroll-viewport",
											onscroll: cs,
											children: (e, t) => {
												var n = L(), r = F(n);
												x(r, () => ie, (e, t) => {
													t(e, {
														class: "custom-emoji-list",
														children: (e, t) => {
															var n = L(), r = F(n), i = (e) => {
																var t = L(), n = F(t);
																x(n, () => rr, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			{
																				let t = B(() => a()("customEmoji.loading"));
																				ne(e, {
																					showLoader: !0,
																					get text() {
																						return M(t);
																					},
																					customClass: "custom-emoji-loading"
																				});
																			}
																		},
																		$$slots: { default: !0 }
																	});
																}), T(e, t);
															}, o = (e) => {
																var t = L(), n = F(t);
																x(n, () => un, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			rt();
																			var n = st();
																			P((e) => ot(n, e), [() => a()("customEmoji.empty")]), T(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																}), T(e, t);
															}, s = (e) => {
																var t = ii(), n = F(t), r = (e) => {
																	var t = ni(), n = I(t), r = I(n), i = en(r, !0), o = A(r, 2);
																	at(o, 21, () => M(sa), (e) => e.identityKey, (e, t) => {
																		var n = L(), r = F(n);
																		{
																			let e = B(() => `recent:${M(t).identityKey}`), n = B(() => [M(t).shortcode]);
																			x(r, () => ae, (r, i) => {
																				i(r, {
																					get value() {
																						return M(e);
																					},
																					get keywords() {
																						return M(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => ns(M(t)),
																					get onmousedown() {
																						return h;
																					},
																					get ontouchstart() {
																						return p;
																					},
																					children: (e, n) => {
																						var r = ti();
																						P(() => {
																							V(r, "src", M(t).src), V(r, "alt", `:${M(t).shortcode}:`), V(r, "title", `:${M(t).shortcode}:`);
																						}), ut("load", r, () => co(M(t).src)), nn(r), T(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		T(e, n);
																	}), E(o), E(n);
																	var s = A(n, 2), c = I(s), l = en(c, !0), u = A(c, 2);
																	at(u, 21, () => M(ca), (e) => e.identityKey, (e, t) => {
																		var n = L(), r = F(n);
																		{
																			let e = B(() => `frequent:${M(t).identityKey}`), n = B(() => [M(t).shortcode]);
																			x(r, () => ae, (r, i) => {
																				i(r, {
																					get value() {
																						return M(e);
																					},
																					get keywords() {
																						return M(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => ns(M(t)),
																					get onmousedown() {
																						return h;
																					},
																					get ontouchstart() {
																						return p;
																					},
																					children: (e, n) => {
																						var r = ti();
																						P(() => {
																							V(r, "src", M(t).src), V(r, "alt", `:${M(t).shortcode}:`), V(r, "title", `:${M(t).shortcode}:`);
																						}), ut("load", r, () => co(M(t).src)), nn(r), T(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		T(e, n);
																	}), E(u), E(s), E(t), P((e, t, r, a) => {
																		V(n, "aria-label", e), ot(i, t), b(o, `grid-template-columns: repeat(${M(J)}, minmax(0, 1fr));`), V(s, "aria-label", r), ot(l, a), b(u, `grid-template-columns: repeat(${M(J)}, minmax(0, 1fr));`);
																	}, [
																		() => a()("customEmoji.recent"),
																		() => a()("customEmoji.recent"),
																		() => a()("customEmoji.frequent"),
																		() => a()("customEmoji.frequent")
																	]), on(t, "clientHeight", (e) => W(ln, e)), T(e, t);
																}, i = (e) => {
																	var t = ri();
																	on(t, "clientHeight", (e) => W(ln, e)), T(e, t);
																};
																D(n, (e) => {
																	M(aa) ? e(r) : e(i, -1);
																});
																var o = A(n, 2), s = I(o);
																at(s, 21, () => M(ro), (e) => e.identityKey, (e, t) => {
																	var n = L(), r = F(n);
																	{
																		let e = B(() => [M(t).shortcode]);
																		x(r, () => ae, (n, r) => {
																			r(n, {
																				get value() {
																					return M(t).identityKey;
																				},
																				get keywords() {
																					return M(e);
																				},
																				class: "emoji-item",
																				onSelect: () => ns(M(t)),
																				get onmousedown() {
																					return h;
																				},
																				get ontouchstart() {
																					return p;
																				},
																				children: (e, n) => {
																					var r = ti();
																					P(() => {
																						V(r, "src", M(t).src), V(r, "alt", `:${M(t).shortcode}:`), V(r, "title", `:${M(t).shortcode}:`);
																					}), ut("load", r, () => co(M(t).src)), nn(r), T(e, r);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																	}
																	T(e, n);
																}), E(s), E(o), P(() => {
																	b(o, `height: ${M(io)}px;`), b(s, `transform: translateY(${M(ao)}px); grid-template-columns: repeat(${M(J)}, minmax(0, 1fr)); grid-auto-rows: 40px;`);
																}), T(e, t);
															};
															D(r, (e) => {
																M(ra) || !M(C) ? e(i) : M(ia).length === 0 && !M(aa) ? e(o, 1) : e(s, -1);
															}), T(e, n);
														},
														$$slots: { default: !0 }
													});
												}), T(e, n);
											},
											$$slots: { default: !0 }
										});
									});
									var i = A(r, 2);
									x(i, () => o, (e, t) => {
										t(e, {
											orientation: "vertical",
											class: "scrollbar",
											children: (e, t) => {
												var n = L(), r = F(n);
												x(r, () => ue, (e, t) => {
													t(e, { class: "scrollbar-thumb" });
												}), T(e, n);
											},
											$$slots: { default: !0 }
										});
									}), T(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var i = A(r, 2), s = I(i);
					{
						let e = B(() => a()("customEmoji.search_placeholder"));
						x(s, () => er, (t, n) => {
							n(t, {
								class: "custom-emoji-search",
								get placeholder() {
									return M(e);
								},
								get value() {
									return M(_);
								},
								set value(e) {
									W(_, e, !0);
								}
							});
						});
					}
					var c = A(s, 2);
					{
						let e = B(() => a()("customEmoji.editor_toolbar"));
						x(c, () => lr, (t, n) => {
							n(t, {
								class: "custom-emoji-editor-toolbar",
								orientation: "horizontal",
								loop: !1,
								get "aria-label"() {
									return M(e);
								},
								children: (e, t) => {
									var n = ui(), r = F(n), i = I(r);
									{
										let e = B(() => a()("customEmoji.move_left"));
										x(i, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button left",
												get "aria-label"() {
													return M(e);
												},
												get onmousedown() {
													return h;
												},
												get ontouchstart() {
													return h;
												},
												onclick: rs,
												children: (e, t) => {
													var n = oi();
													T(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var o = A(i, 2);
									{
										let e = B(() => a()("customEmoji.move_right"));
										x(o, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button right",
												get "aria-label"() {
													return M(e);
												},
												get onmousedown() {
													return h;
												},
												get ontouchstart() {
													return h;
												},
												onclick: is,
												children: (e, t) => {
													var n = si();
													T(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									E(r);
									var s = A(r, 2), c = I(s);
									{
										let e = B(() => a()("customEmoji.insert_line_break"));
										x(c, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button line-break",
												get "aria-label"() {
													return M(e);
												},
												get onmousedown() {
													return h;
												},
												get ontouchstart() {
													return h;
												},
												onclick: os,
												children: (e, t) => {
													var n = ci();
													T(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var l = A(c, 2);
									{
										let e = B(() => a()("customEmoji.delete_backward"));
										x(l, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button delete",
												get "aria-label"() {
													return M(e);
												},
												get onmousedown() {
													return h;
												},
												get ontouchstart() {
													return h;
												},
												onclick: as,
												children: (e, t) => {
													var n = li();
													T(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									E(s), T(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					E(i), T(e, n);
				},
				$$slots: { default: !0 }
			});
		});
	}
	E(Q), dt(Q, (e) => U = e, () => U), P((e, t) => {
		V(Q, "data-resizing", M(S)), b(Q, M(so)), V($, "aria-label", e), V($, "aria-valuemin", 48), V($, "aria-valuenow", M(Y)), V($, "aria-valuemax", t);
	}, [() => a()("customEmoji.resize"), () => es()]), tt("pointerdown", $, function(e) {
		e.preventDefault(), ss(), uo();
		let t = e.clientY, n = M(Y), r = lo(), i = !1;
		W(S, !0);
		let a = (e) => {
			e.preventDefault(), i = !0;
			let a = n + (t - e.clientY);
			W(v, de(a, r, M(X)), !0);
		}, o = () => {
			j === o && (j = null), W(S, !1), window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", o), i && ts(M(v));
		};
		j = o, window.addEventListener("pointermove", a), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", o);
	}), tt("keydown", $, function(e) {
		e.key === "ArrowUp" ? (e.preventDefault(), ts(M(Y) + 24)) : e.key === "ArrowDown" && (e.preventDefault(), ts(M(Y) - 24));
	}), T(n, Q), N(), u();
}
it(["pointerdown", "keydown"]);
export { na as default };

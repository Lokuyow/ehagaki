import { $ as e, Ct as t, Dt as n, E as r, F as i, Ft as a, I as o, J as s, K as c, M as l, Nt as u, Ot as d, Pt as f, Q as p, R as m, U as h, V as g, X as _, Z as v, bt as y, et as b, f as x, ft as S, g as C, gt as ee, ht as w, i as T, it as E, lt as D, mt as te, n as ne, nt as re, o as ie, ot as ae, p as oe, pt as O, q as k, r as A, s as se, ut as j, vt as M, x as N, y as P } from "./index-client-CqCiFHFs.js";
import { a as ce } from "./appRuntimeEnvironment-COhOGhyf.js";
import { C as F, I, N as L, U as R, Y as le, _ as z, m as ue, t as B, v as V } from "./create-id-Cd4xXLEB.js";
import { t as H } from "./roving-focus-group-K0uW_FT0.js";
import { a as de, c as fe, d as pe, i as me, l as he, n as ge, o as _e, r as ve, s as ye, t as be, u as U } from "./customEmojiStore.svelte-CA61LRtC.js";
import { t as xe } from "./LoadingPlaceholder-DxIhzhWq.js";
import { _ as Se, h as Ce, n as we } from "./customEmoji-DKExTlDD.js";
import { a as Te, i as W, r as Ee } from "./keyboardFocusUtils-sbEpyz33.js";
import { a as De, r as Oe } from "./customEmojiUsage-COe-V9er.js";
var G = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"forceMount"
]), ke = s("<div><!></div>");
function Ae(e, r) {
	let i = _();
	d(r, !0);
	let s = A(r, "id", 19, () => B(i)), l = A(r, "ref", 15, null), u = A(r, "forceMount", 3, !1), p = T(r, G), m = he.create({
		id: R(() => s()),
		ref: R(() => l(), (e) => l(e)),
		forceMount: R(() => u())
	}), h = t(() => I(m.props, p));
	var v = k(), y = O(v), b = (e) => {
		var t = k(), n = O(t), i = (e) => {
			var t = k(), n = O(t);
			o(n, () => r.child, () => ({ props: E(h) })), c(e, t);
		}, s = (e) => {
			var t = ke();
			P(t, () => ({ ...E(h) }));
			var n = S(t);
			o(n, () => r.children ?? a), f(t), c(e, t);
		};
		g(n, (e) => {
			r.child ? e(i) : e(s, -1);
		}), c(e, t);
	};
	g(y, (e) => {
		m.shouldRender && e(b);
	}), c(e, v), n();
}
var je = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value",
	"autofocus",
	"id",
	"ref",
	"child"
]), Me = s("<input/>");
function Ne(e, r) {
	let i = _();
	d(r, !0);
	let a = A(r, "value", 15, ""), s = A(r, "autofocus", 3, !1), l = A(r, "id", 19, () => B(i)), u = A(r, "ref", 15, null), f = T(r, je), p = U.create({
		id: R(() => l()),
		ref: R(() => u(), (e) => u(e)),
		value: R(() => a(), (e) => {
			a(e);
		}),
		autofocus: R(() => s() ?? !1)
	}), m = t(() => I(f, p.props));
	var h = k(), v = O(h), y = (e) => {
		var t = k(), n = O(t);
		o(n, () => r.child, () => ({ props: E(m) })), c(e, t);
	}, b = (e) => {
		var t = Me();
		P(t, () => ({ ...E(m) }), void 0, void 0, void 0, void 0, !0), C(t, a), c(e, t);
	};
	g(v, (e) => {
		r.child ? e(y) : e(b, -1);
	}), c(e, h), n();
}
var Pe = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"progress",
	"id",
	"ref",
	"children",
	"child"
]), Fe = s("<div><!></div>");
function Ie(e, r) {
	let i = _();
	d(r, !0);
	let s = A(r, "progress", 3, 0), l = A(r, "id", 19, () => B(i)), u = A(r, "ref", 15, null), p = T(r, Pe), m = pe.create({
		id: R(() => l()),
		ref: R(() => u(), (e) => u(e)),
		progress: R(() => s())
	}), h = t(() => I(p, m.props));
	var v = k(), y = O(v), b = (e) => {
		var t = k(), n = O(t);
		o(n, () => r.child, () => ({ props: E(h) })), c(e, t);
	}, x = (e) => {
		var t = Fe();
		P(t, () => ({ ...E(h) }));
		var n = S(t);
		o(n, () => r.children ?? a), f(t), c(e, t);
	};
	g(y, (e) => {
		r.child ? e(b) : e(x, -1);
	}), c(e, v), n();
}
var K = V({
	component: "toolbar",
	parts: [
		"root",
		"item",
		"group",
		"group-item",
		"link",
		"button"
	]
}), Le = new L("Toolbar.Root");
new L("Toolbar.Group");
var Re = class e {
	static create(t) {
		return Le.set(new e(t));
	}
	opts;
	rovingFocusGroup;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = F(this.opts.ref), this.rovingFocusGroup = new H({
			orientation: this.opts.orientation,
			loop: this.opts.loop,
			rootNode: this.opts.ref,
			candidateAttr: K.item,
			rootAttr: K.root
		});
	}
	#e = t(() => ({
		id: this.opts.id.current,
		role: "toolbar",
		"data-orientation": this.opts.orientation.current,
		[K.root]: "",
		...this.attachment
	}));
	get props() {
		return E(this.#e);
	}
	set props(e) {
		M(this.#e, e);
	}
}, ze = class e {
	static create(t) {
		return new e(t, Le.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = F(this.opts.ref), j(() => {
			M(this.#e, this.root.rovingFocusGroup.getTabIndex(this.opts.ref.current), !0);
		}), this.onkeydown = this.onkeydown.bind(this);
	}
	onkeydown(e) {
		this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
	}
	#e = y(0);
	#t = t(() => {
		if (this.opts.ref.current && this.opts.ref.current.tagName !== "BUTTON") return "button";
	});
	#n = t(() => ({
		id: this.opts.id.current,
		[K.item]: "",
		[K.button]: "",
		role: E(this.#t),
		tabindex: E(this.#e),
		"data-disabled": ue(this.opts.disabled.current),
		"data-orientation": this.root.opts.orientation.current,
		disabled: z(this.opts.disabled.current),
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return E(this.#n);
	}
	set props(e) {
		M(this.#n, e);
	}
}, q = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation",
	"loop",
	"child",
	"children"
]), Be = s("<div><!></div>");
function Ve(e, r) {
	let i = _();
	d(r, !0);
	let s = A(r, "ref", 15, null), l = A(r, "id", 19, () => B(i)), u = A(r, "orientation", 3, "horizontal"), p = A(r, "loop", 3, !0), m = T(r, q), h = Re.create({
		id: R(() => l()),
		orientation: R(() => u()),
		loop: R(() => p()),
		ref: R(() => s(), (e) => s(e))
	}), v = t(() => I(m, h.props));
	var y = k(), b = O(y), x = (e) => {
		var t = k(), n = O(t);
		o(n, () => r.child, () => ({ props: E(v) })), c(e, t);
	}, C = (e) => {
		var t = Be();
		P(t, () => ({ ...E(v) }));
		var n = S(t);
		o(n, () => r.children ?? a), f(t), c(e, t);
	};
	g(b, (e) => {
		r.child ? e(x) : e(C, -1);
	}), c(e, y), n();
}
var J = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"disabled",
	"type",
	"id",
	"ref"
]), He = s("<button><!></button>");
function Ue(e, r) {
	let i = _();
	d(r, !0);
	let s = A(r, "disabled", 3, !1), l = A(r, "type", 3, "button"), u = A(r, "id", 19, () => B(i)), p = A(r, "ref", 15, null), m = T(r, J), h = ze.create({
		id: R(() => u()),
		disabled: R(() => s() ?? !1),
		ref: R(() => p(), (e) => p(e))
	}), v = t(() => I(m, h.props, { type: l() }));
	var y = k(), b = O(y), x = (e) => {
		var t = k(), n = O(t);
		o(n, () => r.child, () => ({ props: E(v) })), c(e, t);
	}, C = (e) => {
		var t = He();
		P(t, () => ({ ...E(v) }));
		var n = S(t);
		o(n, () => r.children ?? a), f(t), c(e, t);
	};
	g(b, (e) => {
		r.child ? e(x) : e(C, -1);
	}), c(e, y), n();
}
var We = s("<img class=\"emoji-image svelte-u7m8y9\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), Ge = s("<div class=\"svelte-u7m8y9\"><section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section> <section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section></div>"), Ke = s("<div class=\"svelte-u7m8y9\"></div>"), qe = s("<!> <div class=\"emoji-virtual-list svelte-u7m8y9\"><div class=\"emoji-grid svelte-u7m8y9\"></div></div>", 1), Je = s("<!> <!>", 1), Ye = s("<span class=\"caret-left-icon svg-icon svelte-u7m8y9\"></span>"), Xe = s("<span class=\"caret-right-icon svg-icon svelte-u7m8y9\"></span>"), Ze = s("<span class=\"enter-key-icon svg-icon svelte-u7m8y9\"></span>"), Qe = s("<span class=\"delete-left-icon svg-icon svelte-u7m8y9\"></span>"), $e = s("<div class=\"arrow-keys svelte-u7m8y9\"><!> <!></div> <div class=\"line-break-delete svelte-u7m8y9\"><!> <!></div>", 1), et = s("<!> <div class=\"custom-emoji-search-row svelte-u7m8y9\"><!> <!></div>", 1), tt = s("<div class=\"custom-emoji-picker svelte-u7m8y9\"><div class=\"resize-handle svelte-u7m8y9\" role=\"separator\" tabindex=\"0\" aria-orientation=\"horizontal\"></div> <!></div>"), nt = {
	hash: "svelte-u7m8y9",
	code: ".custom-emoji-picker.svelte-u7m8y9 {width:100%;max-width:800px;background:var(--dialog-bg);color:var(--text);overflow:hidden;position:relative;z-index:99;}.resize-handle.svelte-u7m8y9 {width:100%;height:var(--custom-emoji-picker-resize-handle-height);margin-bottom:calc(\n            var(--custom-emoji-picker-resize-handle-overlap) * -1\n        );cursor:ns-resize;touch-action:none;position:relative;z-index:1;background:transparent;}.resize-handle.svelte-u7m8y9::before {content:\"\";position:absolute;inset:0 0 auto 0;height:12px;background:var(--bg-buttonbar);}.resize-handle.svelte-u7m8y9::after {content:\"\";position:absolute;left:50%;top:6px;width:38px;height:4px;border-radius:999px;translate:-50% -50%;background:var(--border);}.custom-emoji-command {display:flex;flex-direction:column;}.custom-emoji-search-row.svelte-u7m8y9 {display:flex;align-items:center;width:100%;min-height:var(--custom-emoji-picker-search-row-height);border-top:1px solid var(--border);background:var(--input-bg, var(--dialog-bg));}.custom-emoji-search {flex:1 1 auto;min-width:0;width:100%;height:var(--custom-emoji-picker-search-row-height);padding:0 8px;border:0;background:transparent;color:var(--text);font-size:1rem;outline:none;}.custom-emoji-editor-toolbar {display:flex;align-items:center;flex:0 0 auto;height:var(--custom-emoji-picker-search-row-height);gap:2px;.arrow-keys.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;}.line-break-delete.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;.line-break {width:62px;}.delete {width:62px;}}}.custom-emoji-editor-button {display:flex;align-items:center;justify-content:center;width:50px;height:100%;padding:0;color:var(--text);background-color:var(--btn-bg);touch-action:manipulation;\n\n        @media (hover: hover) and (pointer: fine) {&:hover {background:var(--btn-bg);}\n        }}.custom-emoji-editor-button:active {scale:0.94;}.custom-emoji-editor-button .svg-icon {width:34px;height:34px;background-color:var(--svg, currentColor);mask-repeat:no-repeat;mask-position:center;mask-size:contain;}.caret-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.caret-right-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.delete-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6261636b73706163655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.enter-key-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6b6579626f6172645f72657475726e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.custom-emoji-scroll-root,\n    .custom-emoji-scroll-viewport {width:100%;}.custom-emoji-scroll-root {overflow:hidden;}.custom-emoji-scroll-viewport {height:100%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}.custom-emoji-list {min-height:100%;}.emoji-virtual-list.svelte-u7m8y9 {position:relative;width:100%;}.emoji-grid.svelte-u7m8y9 {position:absolute;inset:4px 4px auto 4px;display:grid;justify-items:center;}.custom-emoji-usage-section.svelte-u7m8y9 {padding:4px;border-bottom:1px solid var(--border);}.custom-emoji-usage-title.svelte-u7m8y9 {padding:0 6px 2px;color:var(--text-muted, var(--text));font-size:0.78rem;font-weight:700;}.custom-emoji-usage-grid.svelte-u7m8y9 {display:grid;grid-auto-rows:40px;justify-items:center;}.emoji-item {display:flex;align-items:center;justify-content:center;width:100%;height:100%;cursor:pointer;outline:none;}.emoji-item[data-highlighted] {background:var(--btn-hover-bg);}\n\n    @media (hover: hover) and (pointer: fine) {.emoji-item:hover {background:var(--btn-hover-bg);}\n    }.emoji-image.svelte-u7m8y9 {width:32px;height:32px;object-fit:contain;user-select:none;-webkit-user-drag:none;}.custom-emoji-message {padding:18px 12px;text-align:center;color:var(--text-muted, var(--text));font-size:0.9rem;}.custom-emoji-loading {min-height:96px;.placeholder-text.loading-text {font-size:1rem;}}.scrollbar {display:flex;width:8px;padding:1px;background:transparent;}.scrollbar-thumb {flex:1;border-radius:999px;background:var(--border);}"
};
function rt(a, o) {
	d(o, !0), l(a, nt);
	let s = () => se(le, "$_", p), [p, _] = ie(), C = ce(), T = A(o, "open", 3, !1), P = A(o, "maxHeight", 3, null), F = A(o, "customEmojiUsageItems", 19, () => []), I = y(""), L = y(ee(240)), R = y(!1), z = y(!1), ue = y(0), B = y(800), V = null, H = null, pe = null, he = y(0), U, G, ke = !1, je, Me, Pe = !1, Fe, K, Le = /* @__PURE__ */ new Set(), Re = t(() => o.hostCustomEmojiItems ?? be.items), ze = t(() => o.hostCustomEmojiItems === void 0 && be.loading), q = t(() => {
		let e = E(I).trim().toLowerCase();
		return e ? E(Re).filter((t) => t.shortcodeLower.includes(e)) : E(Re);
	}), Be = t(() => E(I).trim().length === 0 && F().length > 0), J = t(() => Math.max(1, Math.floor(E(B) / 40))), He = t(() => Oe(E(J))), rt = t(() => F().slice(0, E(He))), it = t(() => [...F()].sort(De).slice(0, E(He))), at = t(() => Math.ceil(E(q).length / E(J))), Y = t(() => Math.max(48, E(L))), ot = t(() => Math.ceil(E(Y) / 40) + 6), st = t(() => Math.max(0, Math.min(Math.max(0, E(at) - E(ot)), Math.floor(Math.max(0, E(ue) - E(he)) / 40) - 3))), ct = t(() => Math.min(E(at), E(st) + E(ot))), lt = t(() => E(st) * E(J)), ut = t(() => Math.min(E(q).length, E(ct) * E(J))), dt = t(() => E(q).slice(E(lt), E(ut))), ft = t(() => E(at) * 40 + 8), pt = t(() => E(st) * 40), mt = t(() => Number.isFinite(P()) ? Math.max(48, Math.floor(P())) : void 0), X = t(() => E(mt) === void 0 ? void 0 : E(mt)), ht = t(() => "--custom-emoji-picker-resize-handle-height: 30px; --custom-emoji-picker-resize-handle-overlap: 16px; --custom-emoji-picker-search-row-height: 40px;");
	function gt() {
		let e = window.visualViewport?.width ?? window.innerWidth ?? 800;
		M(B, Math.min(800, Math.max(1, e)), !0);
	}
	function _t(e) {
		o.hostCustomEmojiItems === void 0 && (Le.has(e) || (Le.add(e), we([e])));
	}
	function vt() {
		let e = window.visualViewport?.height ?? 0, t = Te();
		return Math.max(window.innerHeight || 0, e + t, e, 800);
	}
	function yt() {
		gt();
	}
	function bt() {
		if (typeof window > "u") return 48;
		let e = vt(), t = Math.floor(e * .6);
		return Math.max(48, E(X) === void 0 ? t : E(X));
	}
	function xt(e) {
		M(L, Se(C, e, vt(), E(X)), !0);
	}
	function St(e) {
		e.key === "ArrowUp" ? (e.preventDefault(), xt(E(Y) + 24)) : e.key === "ArrowDown" && (e.preventDefault(), xt(E(Y) - 24));
	}
	function Z() {
		H !== null && cancelAnimationFrame(H), H = requestAnimationFrame(() => {
			H = null, yt();
		});
	}
	ne(() => (M(L, Ce(C, vt(), E(X)), !0), yt(), window.addEventListener("resize", Z), window.visualViewport?.addEventListener("resize", Z), () => {
		H !== null && (cancelAnimationFrame(H), H = null), window.removeEventListener("resize", Z), window.visualViewport?.removeEventListener("resize", Z);
	})), j(() => {
		let e = T(), t = o.rxNostr, n = o.pubkey;
		o.hostCustomEmojiItems === void 0 ? e ? ((t !== U || n !== G) && (U = t, G = n, ae(() => be.load({
			rxNostr: t,
			pubkey: n
		}))), Z()) : (U = void 0, G = void 0) : (U = void 0, G = void 0, e && Z());
	}), j(() => {
		let e = T() && (!ke || o.rxNostr !== je || o.pubkey !== Me);
		if (ke = T(), je = o.rxNostr, Me = o.pubkey, V !== null && (cancelAnimationFrame(V), V = null), !T() || !e) T() || M(z, !1);
		else return M(z, !1), V = requestAnimationFrame(() => {
			V = null, M(z, !0);
		}), () => {
			V !== null && (cancelAnimationFrame(V), V = null);
		};
	}), j(() => {
		let e = T() && (!Pe || E(I) !== Fe || o.pubkey !== K);
		Pe = T(), Fe = E(I), K = o.pubkey, e && (M(ue, 0), pe?.querySelector(".custom-emoji-scroll-viewport")?.scrollTo({ top: 0 }));
	}), j(() => {
		E(X), M(L, Ce(C, vt(), E(X)), !0);
	});
	function Ct(e) {
		o.onSelect?.(e);
	}
	function wt() {
		o.onMoveCaretLeft?.();
	}
	function Tt() {
		o.onMoveCaretRight?.();
	}
	function Et() {
		o.onDeleteBackward?.();
	}
	function Dt() {
		o.onInsertLineBreak?.();
	}
	function Ot(e) {
		e.preventDefault(), yt();
		let t = e.clientY, n = E(Y);
		M(R, !0);
		let r = (e) => {
			e.preventDefault(), xt(n + (t - e.clientY));
		}, i = () => {
			M(R, !1), window.removeEventListener("pointermove", r), window.removeEventListener("pointerup", i), window.removeEventListener("pointercancel", i);
		};
		window.addEventListener("pointermove", r), window.addEventListener("pointerup", i), window.addEventListener("pointercancel", i);
	}
	function kt(e) {
		M(ue, e.currentTarget.scrollTop, !0);
	}
	var Q = tt(), $ = S(Q), At = w($, 2);
	{
		let e = t(() => s()("customEmoji.search_label"));
		i(At, () => fe, (n, a) => {
			a(n, {
				class: "custom-emoji-command",
				get label() {
					return E(e);
				},
				shouldFilter: !1,
				loop: !0,
				children: (e, n) => {
					var a = et(), o = O(a);
					{
						let e = t(() => `height: ${E(Y)}px;`);
						i(o, () => de, (n, a) => {
							a(n, {
								type: "auto",
								class: "custom-emoji-scroll-root",
								get style() {
									return E(e);
								},
								children: (e, n) => {
									var a = Je(), o = O(a);
									i(o, () => me, (e, n) => {
										n(e, {
											class: "custom-emoji-scroll-viewport",
											onscroll: kt,
											children: (e, n) => {
												var a = k(), o = O(a);
												i(o, () => _e, (e, n) => {
													n(e, {
														class: "custom-emoji-list",
														children: (e, n) => {
															var a = k(), o = O(a), l = (e) => {
																var n = k(), r = O(n);
																i(r, () => Ie, (e, n) => {
																	n(e, {
																		class: "custom-emoji-message",
																		children: (e, n) => {
																			{
																				let n = t(() => s()("customEmoji.loading"));
																				xe(e, {
																					showLoader: !0,
																					get text() {
																						return E(n);
																					},
																					customClass: "custom-emoji-loading"
																				});
																			}
																		},
																		$$slots: { default: !0 }
																	});
																}), c(e, n);
															}, d = (e) => {
																var t = k(), n = O(t);
																i(n, () => Ae, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			u();
																			var n = v();
																			D((e) => h(n, e), [() => s()("customEmoji.empty")]), c(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																}), c(e, t);
															}, p = (e) => {
																var n = qe(), a = O(n), o = (e) => {
																	var n = Ge(), a = S(n), o = S(a), l = te(o, !0), u = w(o, 2);
																	m(u, 21, () => E(rt), (e) => e.identityKey, (e, n) => {
																		var r = k(), a = O(r);
																		{
																			let e = t(() => `recent:${E(n).identityKey}`), r = t(() => [E(n).shortcode]);
																			i(a, () => ye, (t, i) => {
																				i(t, {
																					get value() {
																						return E(e);
																					},
																					get keywords() {
																						return E(r);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => Ct(E(n)),
																					get onmousedown() {
																						return W;
																					},
																					get ontouchstart() {
																						return Ee;
																					},
																					children: (e, t) => {
																						var r = We();
																						D(() => {
																							N(r, "src", E(n).src), N(r, "alt", `:${E(n).shortcode}:`), N(r, "title", `:${E(n).shortcode}:`);
																						}), b("load", r, () => _t(E(n).src)), re(r), c(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		c(e, r);
																	}), f(u), f(a);
																	var d = w(a, 2), p = S(d), g = te(p, !0), _ = w(p, 2);
																	m(_, 21, () => E(it), (e) => e.identityKey, (e, n) => {
																		var r = k(), a = O(r);
																		{
																			let e = t(() => `frequent:${E(n).identityKey}`), r = t(() => [E(n).shortcode]);
																			i(a, () => ye, (t, i) => {
																				i(t, {
																					get value() {
																						return E(e);
																					},
																					get keywords() {
																						return E(r);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => Ct(E(n)),
																					get onmousedown() {
																						return W;
																					},
																					get ontouchstart() {
																						return Ee;
																					},
																					children: (e, t) => {
																						var r = We();
																						D(() => {
																							N(r, "src", E(n).src), N(r, "alt", `:${E(n).shortcode}:`), N(r, "title", `:${E(n).shortcode}:`);
																						}), b("load", r, () => _t(E(n).src)), re(r), c(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		c(e, r);
																	}), f(_), f(d), f(n), D((e, t, n, i) => {
																		N(a, "aria-label", e), h(l, t), r(u, `grid-template-columns: repeat(${E(J)}, minmax(0, 1fr));`), N(d, "aria-label", n), h(g, i), r(_, `grid-template-columns: repeat(${E(J)}, minmax(0, 1fr));`);
																	}, [
																		() => s()("customEmoji.recent"),
																		() => s()("customEmoji.recent"),
																		() => s()("customEmoji.frequent"),
																		() => s()("customEmoji.frequent")
																	]), oe(n, "clientHeight", (e) => M(he, e)), c(e, n);
																}, l = (e) => {
																	var t = Ke();
																	oe(t, "clientHeight", (e) => M(he, e)), c(e, t);
																};
																g(a, (e) => {
																	E(Be) ? e(o) : e(l, -1);
																});
																var u = w(a, 2), d = S(u);
																m(d, 21, () => E(dt), (e) => e.identityKey, (e, n) => {
																	var r = k(), a = O(r);
																	{
																		let e = t(() => [E(n).shortcode]);
																		i(a, () => ye, (t, r) => {
																			r(t, {
																				get value() {
																					return E(n).identityKey;
																				},
																				get keywords() {
																					return E(e);
																				},
																				class: "emoji-item",
																				onSelect: () => Ct(E(n)),
																				get onmousedown() {
																					return W;
																				},
																				get ontouchstart() {
																					return Ee;
																				},
																				children: (e, t) => {
																					var r = We();
																					D(() => {
																						N(r, "src", E(n).src), N(r, "alt", `:${E(n).shortcode}:`), N(r, "title", `:${E(n).shortcode}:`);
																					}), b("load", r, () => _t(E(n).src)), re(r), c(e, r);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																	}
																	c(e, r);
																}), f(d), f(u), D(() => {
																	r(u, `height: ${E(ft)}px;`), r(d, `transform: translateY(${E(pt)}px); grid-template-columns: repeat(${E(J)}, minmax(0, 1fr)); grid-auto-rows: 40px;`);
																}), c(e, n);
															};
															g(o, (e) => {
																E(ze) || !E(z) ? e(l) : E(q).length === 0 && !E(Be) ? e(d, 1) : e(p, -1);
															}), c(e, a);
														},
														$$slots: { default: !0 }
													});
												}), c(e, a);
											},
											$$slots: { default: !0 }
										});
									});
									var l = w(o, 2);
									i(l, () => ve, (e, t) => {
										t(e, {
											orientation: "vertical",
											class: "scrollbar",
											children: (e, t) => {
												var n = k(), r = O(n);
												i(r, () => ge, (e, t) => {
													t(e, { class: "scrollbar-thumb" });
												}), c(e, n);
											},
											$$slots: { default: !0 }
										});
									}), c(e, a);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var l = w(o, 2), d = S(l);
					{
						let e = t(() => s()("customEmoji.search_placeholder"));
						i(d, () => Ne, (t, n) => {
							n(t, {
								class: "custom-emoji-search",
								get placeholder() {
									return E(e);
								},
								get value() {
									return E(I);
								},
								set value(e) {
									M(I, e, !0);
								}
							});
						});
					}
					var p = w(d, 2);
					{
						let e = t(() => s()("customEmoji.editor_toolbar"));
						i(p, () => Ve, (n, r) => {
							r(n, {
								class: "custom-emoji-editor-toolbar",
								orientation: "horizontal",
								loop: !1,
								get "aria-label"() {
									return E(e);
								},
								children: (e, n) => {
									var r = $e(), a = O(r), o = S(a);
									{
										let e = t(() => s()("customEmoji.move_left"));
										i(o, () => Ue, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button left",
												get "aria-label"() {
													return E(e);
												},
												get onmousedown() {
													return W;
												},
												get ontouchstart() {
													return W;
												},
												onclick: wt,
												children: (e, t) => {
													var n = Ye();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var l = w(o, 2);
									{
										let e = t(() => s()("customEmoji.move_right"));
										i(l, () => Ue, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button right",
												get "aria-label"() {
													return E(e);
												},
												get onmousedown() {
													return W;
												},
												get ontouchstart() {
													return W;
												},
												onclick: Tt,
												children: (e, t) => {
													var n = Xe();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									f(a);
									var u = w(a, 2), d = S(u);
									{
										let e = t(() => s()("customEmoji.insert_line_break"));
										i(d, () => Ue, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button line-break",
												get "aria-label"() {
													return E(e);
												},
												get onmousedown() {
													return W;
												},
												get ontouchstart() {
													return W;
												},
												onclick: Dt,
												children: (e, t) => {
													var n = Ze();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var p = w(d, 2);
									{
										let e = t(() => s()("customEmoji.delete_backward"));
										i(p, () => Ue, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button delete",
												get "aria-label"() {
													return E(e);
												},
												get onmousedown() {
													return W;
												},
												get ontouchstart() {
													return W;
												},
												onclick: Et,
												children: (e, t) => {
													var n = Qe();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									f(u), c(e, r);
								},
								$$slots: { default: !0 }
							});
						});
					}
					f(l), c(e, a);
				},
				$$slots: { default: !0 }
			});
		});
	}
	f(Q), x(Q, (e) => pe = e, () => pe), D((e, t) => {
		N(Q, "data-resizing", E(R)), r(Q, E(ht)), N($, "aria-label", e), N($, "aria-valuemin", 48), N($, "aria-valuenow", E(Y)), N($, "aria-valuemax", t);
	}, [() => s()("customEmoji.resize"), () => bt()]), e("pointerdown", $, Ot), e("keydown", $, St), c(a, Q), n(), _();
}
p(["pointerdown", "keydown"]);
export { rt as default };

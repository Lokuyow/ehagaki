import { $ as e, At as t, E as n, F as r, Ft as i, I as a, It as o, J as s, K as c, Lt as l, M as u, Pt as d, Q as f, R as p, U as m, V as h, X as g, Z as _, _t as v, dt as ee, et as te, f as ne, g as re, gt as y, ht as ie, i as b, it as x, kt as S, lt as C, mt as w, n as ae, nt as oe, o as se, ot as ce, p as le, pt as T, q as E, r as D, s as ue, ut as O, wt as k, x as A, xt as j, y as M, yt as N } from "./index-client-BT0G1IZp.js";
import { a as de } from "./appRuntimeEnvironment-COhOGhyf.js";
import { C as fe, I as P, N as F, U as I, Y as pe, _ as L, m as R, t as z, v as me } from "./create-id-CKC7oW-9.js";
import { t as B } from "./roving-focus-group-8piFpN8y.js";
import { a as he, c as ge, d as V, i as _e, l as H, n as ve, o as ye, r as be, s as xe, t as Se, u as Ce } from "./customEmojiStore.svelte-Bm-FGCGZ.js";
import { t as we } from "./LoadingPlaceholder-B958_92K.js";
import { g as Te, n as Ee, r as De, v as Oe } from "./customEmoji-Rt5I5VFo.js";
import { a as ke, i as U, r as Ae } from "./keyboardFocusUtils-sbEpyz33.js";
import { a as je, r as Me } from "./customEmojiUsage-CTgHDDhS.js";
var Ne = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"forceMount"
]), W = s("<div><!></div>");
function Pe(e, n) {
	let r = g();
	t(n, !0);
	let i = D(n, "id", 19, () => z(r)), s = D(n, "ref", 15, null), u = D(n, "forceMount", 3, !1), d = b(n, Ne), f = H.create({
		id: I(() => i()),
		ref: I(() => s(), (e) => s(e)),
		forceMount: I(() => u())
	}), p = k(() => P(f.props, d));
	var m = E(), _ = w(m), v = (e) => {
		var t = E(), r = w(t), i = (e) => {
			var t = E(), r = w(t);
			a(r, () => n.child, () => ({ props: x(p) })), c(e, t);
		}, s = (e) => {
			var t = W();
			M(t, () => ({ ...x(p) }));
			var r = T(t);
			a(r, () => n.children ?? l), o(t), c(e, t);
		};
		h(r, (e) => {
			n.child ? e(i) : e(s, -1);
		}), c(e, t);
	};
	h(_, (e) => {
		f.shouldRender && e(v);
	}), c(e, m), S();
}
var G = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value",
	"autofocus",
	"id",
	"ref",
	"child"
]), Fe = s("<input/>");
function Ie(e, n) {
	let r = g();
	t(n, !0);
	let i = D(n, "value", 15, ""), o = D(n, "autofocus", 3, !1), s = D(n, "id", 19, () => z(r)), l = D(n, "ref", 15, null), u = b(n, G), d = Ce.create({
		id: I(() => s()),
		ref: I(() => l(), (e) => l(e)),
		value: I(() => i(), (e) => {
			i(e);
		}),
		autofocus: I(() => o() ?? !1)
	}), f = k(() => P(u, d.props));
	var p = E(), m = w(p), _ = (e) => {
		var t = E(), r = w(t);
		a(r, () => n.child, () => ({ props: x(f) })), c(e, t);
	}, v = (e) => {
		var t = Fe();
		M(t, () => ({ ...x(f) }), void 0, void 0, void 0, void 0, !0), re(t, i), c(e, t);
	};
	h(m, (e) => {
		n.child ? e(_) : e(v, -1);
	}), c(e, p), S();
}
var Le = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"progress",
	"id",
	"ref",
	"children",
	"child"
]), Re = s("<div><!></div>");
function ze(e, n) {
	let r = g();
	t(n, !0);
	let i = D(n, "progress", 3, 0), s = D(n, "id", 19, () => z(r)), u = D(n, "ref", 15, null), d = b(n, Le), f = V.create({
		id: I(() => s()),
		ref: I(() => u(), (e) => u(e)),
		progress: I(() => i())
	}), p = k(() => P(d, f.props));
	var m = E(), _ = w(m), v = (e) => {
		var t = E(), r = w(t);
		a(r, () => n.child, () => ({ props: x(p) })), c(e, t);
	}, ee = (e) => {
		var t = Re();
		M(t, () => ({ ...x(p) }));
		var r = T(t);
		a(r, () => n.children ?? l), o(t), c(e, t);
	};
	h(_, (e) => {
		n.child ? e(v) : e(ee, -1);
	}), c(e, m), S();
}
var K = me({
	component: "toolbar",
	parts: [
		"root",
		"item",
		"group",
		"group-item",
		"link",
		"button"
	]
}), Be = new F("Toolbar.Root");
new F("Toolbar.Group");
var Ve = class e {
	static create(t) {
		return Be.set(new e(t));
	}
	opts;
	rovingFocusGroup;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = fe(this.opts.ref), this.rovingFocusGroup = new B({
			orientation: this.opts.orientation,
			loop: this.opts.loop,
			rootNode: this.opts.ref,
			candidateAttr: K.item,
			rootAttr: K.root
		});
	}
	#e = k(() => ({
		id: this.opts.id.current,
		role: "toolbar",
		"data-orientation": this.opts.orientation.current,
		[K.root]: "",
		...this.attachment
	}));
	get props() {
		return x(this.#e);
	}
	set props(e) {
		N(this.#e, e);
	}
}, He = class e {
	static create(t) {
		return new e(t, Be.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = fe(this.opts.ref), O(() => {
			N(this.#e, this.root.rovingFocusGroup.getTabIndex(this.opts.ref.current), !0);
		}), this.onkeydown = this.onkeydown.bind(this);
	}
	onkeydown(e) {
		this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
	}
	#e = j(0);
	#t = k(() => {
		if (this.opts.ref.current && this.opts.ref.current.tagName !== "BUTTON") return "button";
	});
	#n = k(() => ({
		id: this.opts.id.current,
		[K.item]: "",
		[K.button]: "",
		role: x(this.#t),
		tabindex: x(this.#e),
		"data-disabled": R(this.opts.disabled.current),
		"data-orientation": this.root.opts.orientation.current,
		disabled: L(this.opts.disabled.current),
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return x(this.#n);
	}
	set props(e) {
		N(this.#n, e);
	}
}, Ue = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation",
	"loop",
	"child",
	"children"
]), We = s("<div><!></div>");
function Ge(e, n) {
	let r = g();
	t(n, !0);
	let i = D(n, "ref", 15, null), s = D(n, "id", 19, () => z(r)), u = D(n, "orientation", 3, "horizontal"), d = D(n, "loop", 3, !0), f = b(n, Ue), p = Ve.create({
		id: I(() => s()),
		orientation: I(() => u()),
		loop: I(() => d()),
		ref: I(() => i(), (e) => i(e))
	}), m = k(() => P(f, p.props));
	var _ = E(), v = w(_), ee = (e) => {
		var t = E(), r = w(t);
		a(r, () => n.child, () => ({ props: x(m) })), c(e, t);
	}, te = (e) => {
		var t = We();
		M(t, () => ({ ...x(m) }));
		var r = T(t);
		a(r, () => n.children ?? l), o(t), c(e, t);
	};
	h(v, (e) => {
		n.child ? e(ee) : e(te, -1);
	}), c(e, _), S();
}
var Ke = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"disabled",
	"type",
	"id",
	"ref"
]), q = s("<button><!></button>");
function qe(e, n) {
	let r = g();
	t(n, !0);
	let i = D(n, "disabled", 3, !1), s = D(n, "type", 3, "button"), u = D(n, "id", 19, () => z(r)), d = D(n, "ref", 15, null), f = b(n, Ke), p = He.create({
		id: I(() => u()),
		disabled: I(() => i() ?? !1),
		ref: I(() => d(), (e) => d(e))
	}), m = k(() => P(f, p.props, { type: s() }));
	var _ = E(), v = w(_), ee = (e) => {
		var t = E(), r = w(t);
		a(r, () => n.child, () => ({ props: x(m) })), c(e, t);
	}, te = (e) => {
		var t = q();
		M(t, () => ({ ...x(m) }));
		var r = T(t);
		a(r, () => n.children ?? l), o(t), c(e, t);
	};
	h(v, (e) => {
		n.child ? e(ee) : e(te, -1);
	}), c(e, _), S();
}
var Je = s("<img class=\"emoji-image svelte-u7m8y9\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), Ye = s("<div class=\"svelte-u7m8y9\"><section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section> <section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section></div>"), Xe = s("<div class=\"svelte-u7m8y9\"></div>"), Ze = s("<!> <div class=\"emoji-virtual-list svelte-u7m8y9\"><div class=\"emoji-grid svelte-u7m8y9\"></div></div>", 1), Qe = s("<!> <!>", 1), $e = s("<span class=\"caret-left-icon svg-icon svelte-u7m8y9\"></span>"), et = s("<span class=\"caret-right-icon svg-icon svelte-u7m8y9\"></span>"), tt = s("<span class=\"enter-key-icon svg-icon svelte-u7m8y9\"></span>"), nt = s("<span class=\"delete-left-icon svg-icon svelte-u7m8y9\"></span>"), rt = s("<div class=\"arrow-keys svelte-u7m8y9\"><!> <!></div> <div class=\"line-break-delete svelte-u7m8y9\"><!> <!></div>", 1), it = s("<!> <div class=\"custom-emoji-search-row svelte-u7m8y9\"><!> <!></div>", 1), at = s("<div class=\"custom-emoji-picker svelte-u7m8y9\"><div class=\"resize-handle svelte-u7m8y9\" role=\"separator\" tabindex=\"0\" aria-orientation=\"horizontal\"></div> <!></div>"), ot = {
	hash: "svelte-u7m8y9",
	code: ".custom-emoji-picker.svelte-u7m8y9 {width:100%;max-width:800px;background:var(--dialog-bg);color:var(--text);overflow:hidden;position:relative;z-index:99;}.resize-handle.svelte-u7m8y9 {width:100%;height:var(--custom-emoji-picker-resize-handle-height);margin-bottom:calc(\n            var(--custom-emoji-picker-resize-handle-overlap) * -1\n        );cursor:ns-resize;touch-action:none;position:relative;z-index:1;background:transparent;}.resize-handle.svelte-u7m8y9::before {content:\"\";position:absolute;inset:0 0 auto 0;height:12px;background:var(--bg-buttonbar);}.resize-handle.svelte-u7m8y9::after {content:\"\";position:absolute;left:50%;top:6px;width:38px;height:4px;border-radius:999px;translate:-50% -50%;background:var(--border);}.custom-emoji-command {display:flex;flex-direction:column;}.custom-emoji-search-row.svelte-u7m8y9 {display:flex;align-items:center;width:100%;min-height:var(--custom-emoji-picker-search-row-height);border-top:1px solid var(--border);background:var(--input-bg, var(--dialog-bg));}.custom-emoji-search {flex:1 1 auto;min-width:0;width:100%;height:var(--custom-emoji-picker-search-row-height);padding:0 8px;border:0;background:transparent;color:var(--text);font-size:1rem;outline:none;}.custom-emoji-editor-toolbar {display:flex;align-items:center;flex:0 0 auto;height:var(--custom-emoji-picker-search-row-height);gap:2px;.arrow-keys.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;}.line-break-delete.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;.line-break {width:62px;}.delete {width:62px;}}}.custom-emoji-editor-button {display:flex;align-items:center;justify-content:center;width:50px;height:100%;padding:0;color:var(--text);background-color:var(--btn-bg);touch-action:manipulation;\n\n        @media (hover: hover) and (pointer: fine) {&:hover {background:var(--btn-bg);}\n        }}.custom-emoji-editor-button:active {scale:0.94;}.custom-emoji-editor-button .svg-icon {width:34px;height:34px;background-color:var(--svg, currentColor);mask-repeat:no-repeat;mask-position:center;mask-size:contain;}.caret-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.caret-right-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.delete-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6261636b73706163655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.enter-key-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6b6579626f6172645f72657475726e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.custom-emoji-scroll-root,\n    .custom-emoji-scroll-viewport {width:100%;}.custom-emoji-scroll-root {overflow:hidden;}.custom-emoji-scroll-viewport {height:100%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}.custom-emoji-list {min-height:100%;}.emoji-virtual-list.svelte-u7m8y9 {position:relative;width:100%;}.emoji-grid.svelte-u7m8y9 {position:absolute;inset:4px 4px auto 4px;display:grid;justify-items:center;}.custom-emoji-usage-section.svelte-u7m8y9 {padding:4px;border-bottom:1px solid var(--border);}.custom-emoji-usage-title.svelte-u7m8y9 {padding:0 6px 2px;color:var(--text-muted, var(--text));font-size:0.78rem;font-weight:700;}.custom-emoji-usage-grid.svelte-u7m8y9 {display:grid;grid-auto-rows:40px;justify-items:center;}.emoji-item {display:flex;align-items:center;justify-content:center;width:100%;height:100%;cursor:pointer;outline:none;}.emoji-item[data-highlighted] {background:var(--btn-hover-bg);}\n\n    @media (hover: hover) and (pointer: fine) {.emoji-item:hover {background:var(--btn-hover-bg);}\n    }.emoji-image.svelte-u7m8y9 {width:32px;height:32px;object-fit:contain;user-select:none;-webkit-user-drag:none;}.custom-emoji-message {padding:18px 12px;text-align:center;color:var(--text-muted, var(--text));font-size:0.9rem;}.custom-emoji-loading {min-height:96px;.placeholder-text.loading-text {font-size:1rem;}}.scrollbar {display:flex;width:8px;padding:1px;background:transparent;}.scrollbar-thumb {flex:1;border-radius:999px;background:var(--border);}"
};
function st(a, s) {
	t(s, !0), u(a, ot);
	let l = () => ue(pe, "$_", f), [f, g] = se(), re = de(), b = D(s, "open", 3, !1), M = D(s, "maxHeight", 3, null), fe = D(s, "customEmojiUsageItems", 19, () => []), P = D(s, "customEmojiUsageReady", 3, !0), F = j(""), I = j(v(240)), L = j(!1), R = j(!1), z = j(0), me = j(800), B = null, V = null, H = null, Ce = null, Ne = j(0), W, G, Fe = !1, Le, Re, K = !1, Be, Ve, He = /* @__PURE__ */ new Set(), Ue = j([]), We = !1, Ke, q = !1, st = k(() => s.hostCustomEmojiItems ?? Se.items), ct = k(() => s.hostCustomEmojiItems === void 0 && Se.loading), lt = k(() => {
		let e = x(F).trim().toLowerCase();
		return e ? x(st).filter((t) => t.shortcodeLower.includes(e)) : x(st);
	}), ut = k(() => x(F).trim().length === 0 && x(Ue).length > 0), J = k(() => Math.max(1, Math.floor(x(me) / 40))), dt = k(() => Me(x(J))), ft = k(() => x(Ue).slice(0, x(dt))), pt = k(() => [...x(Ue)].sort(je).slice(0, x(dt))), mt = k(() => Math.ceil(x(lt).length / x(J))), Y = k(() => Math.max(48, x(I))), ht = k(() => Math.ceil(x(Y) / 40) + 6), gt = k(() => Math.max(0, Math.min(Math.max(0, x(mt) - x(ht)), Math.floor(Math.max(0, x(z) - x(Ne)) / 40) - 3))), _t = k(() => Math.min(x(mt), x(gt) + x(ht))), vt = k(() => x(gt) * x(J)), yt = k(() => Math.min(x(lt).length, x(_t) * x(J))), bt = k(() => x(lt).slice(x(vt), x(yt))), xt = k(() => x(mt) * 40 + 8), St = k(() => x(gt) * 40), Ct = k(() => Number.isFinite(M()) ? Math.max(48, Math.floor(M())) : void 0), X = k(() => x(Ct) === void 0 ? void 0 : x(Ct)), wt = k(() => "--custom-emoji-picker-resize-handle-height: 30px; --custom-emoji-picker-resize-handle-overlap: 16px; --custom-emoji-picker-search-row-height: 40px;");
	function Tt() {
		let e = window.visualViewport?.width ?? window.innerWidth ?? 800;
		N(me, Math.min(800, Math.max(1, e)), !0);
	}
	function Et(e) {
		s.hostCustomEmojiItems === void 0 && (He.has(e) || (He.add(e), Ee([e])));
	}
	function Dt() {
		let e = window.visualViewport?.height ?? 0, t = ke();
		return Math.max(window.innerHeight || 0, e + t, e, 800);
	}
	function Ot() {
		Tt();
	}
	function kt() {
		if (typeof window > "u") return 48;
		let e = Dt(), t = Math.floor(e * .6);
		return Math.max(48, x(X) === void 0 ? t : x(X));
	}
	function At(e) {
		N(I, Oe(re, e, Dt(), x(X)), !0);
	}
	function jt(e) {
		e.key === "ArrowUp" ? (e.preventDefault(), At(x(Y) + 24)) : e.key === "ArrowDown" && (e.preventDefault(), At(x(Y) - 24));
	}
	function Z() {
		V !== null && cancelAnimationFrame(V), V = requestAnimationFrame(() => {
			V = null, Ot();
		});
	}
	ae(() => (N(I, Te(re, Dt(), x(X)), !0), Ot(), window.addEventListener("resize", Z), window.visualViewport?.addEventListener("resize", Z), () => {
		Lt(), V !== null && (cancelAnimationFrame(V), V = null), window.removeEventListener("resize", Z), window.visualViewport?.removeEventListener("resize", Z);
	})), ee(() => {
		let e = b(), t = s.pubkey, n = fe(), r = P(), i = e && (!We || t !== Ke);
		We = e, Ke = t, e ? (i && (q = !1), !q && (N(Ue, d(n)), q = r)) : q = !1;
	}), O(() => {
		let e = b(), t = s.rxNostr, n = s.pubkey;
		s.hostCustomEmojiItems === void 0 ? e ? ((t !== W || n !== G) && (W = t, G = n, ce(() => Se.load({
			rxNostr: t,
			pubkey: n
		}))), Z()) : (W = void 0, G = void 0) : (W = void 0, G = void 0, e && Z());
	}), O(() => {
		let e = b() && (!Fe || s.rxNostr !== Le || s.pubkey !== Re);
		if (Fe = b(), Le = s.rxNostr, Re = s.pubkey, B !== null && (cancelAnimationFrame(B), B = null), !b() || !e) b() || N(R, !1);
		else return N(R, !1), B = requestAnimationFrame(() => {
			B = null, N(R, !0);
		}), () => {
			B !== null && (cancelAnimationFrame(B), B = null);
		};
	}), O(() => {
		let e = b() && (!K || x(F) !== Be || s.pubkey !== Ve);
		K = b(), Be = x(F), Ve = s.pubkey, e && (N(z, 0), Ce?.querySelector(".custom-emoji-scroll-viewport")?.scrollTo({ top: 0 }));
	}), O(() => {
		x(X);
		let e = Dt();
		ce(() => x(L)) ? N(I, De(ce(() => x(I)), e, x(X)), !0) : N(I, Te(re, e, x(X)), !0);
	});
	function Mt(e) {
		q = !0, s.onSelect?.(e);
	}
	function Nt() {
		s.onMoveCaretLeft?.();
	}
	function Pt() {
		s.onMoveCaretRight?.();
	}
	function Ft() {
		s.onDeleteBackward?.();
	}
	function It() {
		s.onInsertLineBreak?.();
	}
	function Lt() {
		H?.();
	}
	function Rt(e) {
		e.preventDefault(), Lt(), Ot();
		let t = e.clientY, n = x(Y), r = Dt(), i = !1;
		N(L, !0);
		let a = (e) => {
			e.preventDefault(), i = !0;
			let a = n + (t - e.clientY);
			N(I, De(a, r, x(X)), !0);
		}, o = () => {
			H === o && (H = null), N(L, !1), window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", o), i && At(x(I));
		};
		H = o, window.addEventListener("pointermove", a), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", o);
	}
	function zt(e) {
		N(z, e.currentTarget.scrollTop, !0);
	}
	var Q = at(), $ = T(Q), Bt = y($, 2);
	{
		let e = k(() => l()("customEmoji.search_label"));
		r(Bt, () => ge, (t, a) => {
			a(t, {
				class: "custom-emoji-command",
				get label() {
					return x(e);
				},
				shouldFilter: !1,
				loop: !0,
				children: (e, t) => {
					var a = it(), s = w(a);
					{
						let e = k(() => `height: ${x(Y)}px;`);
						r(s, () => he, (t, a) => {
							a(t, {
								type: "auto",
								class: "custom-emoji-scroll-root",
								get style() {
									return x(e);
								},
								children: (e, t) => {
									var a = Qe(), s = w(a);
									r(s, () => _e, (e, t) => {
										t(e, {
											class: "custom-emoji-scroll-viewport",
											onscroll: zt,
											children: (e, t) => {
												var a = E(), s = w(a);
												r(s, () => ye, (e, t) => {
													t(e, {
														class: "custom-emoji-list",
														children: (e, t) => {
															var a = E(), s = w(a), u = (e) => {
																var t = E(), n = w(t);
																r(n, () => ze, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			{
																				let t = k(() => l()("customEmoji.loading"));
																				we(e, {
																					showLoader: !0,
																					get text() {
																						return x(t);
																					},
																					customClass: "custom-emoji-loading"
																				});
																			}
																		},
																		$$slots: { default: !0 }
																	});
																}), c(e, t);
															}, d = (e) => {
																var t = E(), n = w(t);
																r(n, () => Pe, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			i();
																			var n = _();
																			C((e) => m(n, e), [() => l()("customEmoji.empty")]), c(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																}), c(e, t);
															}, f = (e) => {
																var t = Ze(), i = w(t), a = (e) => {
																	var t = Ye(), i = T(t), a = T(i), s = ie(a, !0), u = y(a, 2);
																	p(u, 21, () => x(ft), (e) => e.identityKey, (e, t) => {
																		var n = E(), i = w(n);
																		{
																			let e = k(() => `recent:${x(t).identityKey}`), n = k(() => [x(t).shortcode]);
																			r(i, () => xe, (r, i) => {
																				i(r, {
																					get value() {
																						return x(e);
																					},
																					get keywords() {
																						return x(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => Mt(x(t)),
																					get onmousedown() {
																						return U;
																					},
																					get ontouchstart() {
																						return Ae;
																					},
																					children: (e, n) => {
																						var r = Je();
																						C(() => {
																							A(r, "src", x(t).src), A(r, "alt", `:${x(t).shortcode}:`), A(r, "title", `:${x(t).shortcode}:`);
																						}), te("load", r, () => Et(x(t).src)), oe(r), c(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		c(e, n);
																	}), o(u), o(i);
																	var d = y(i, 2), f = T(d), h = ie(f, !0), g = y(f, 2);
																	p(g, 21, () => x(pt), (e) => e.identityKey, (e, t) => {
																		var n = E(), i = w(n);
																		{
																			let e = k(() => `frequent:${x(t).identityKey}`), n = k(() => [x(t).shortcode]);
																			r(i, () => xe, (r, i) => {
																				i(r, {
																					get value() {
																						return x(e);
																					},
																					get keywords() {
																						return x(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => Mt(x(t)),
																					get onmousedown() {
																						return U;
																					},
																					get ontouchstart() {
																						return Ae;
																					},
																					children: (e, n) => {
																						var r = Je();
																						C(() => {
																							A(r, "src", x(t).src), A(r, "alt", `:${x(t).shortcode}:`), A(r, "title", `:${x(t).shortcode}:`);
																						}), te("load", r, () => Et(x(t).src)), oe(r), c(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		c(e, n);
																	}), o(g), o(d), o(t), C((e, t, r, a) => {
																		A(i, "aria-label", e), m(s, t), n(u, `grid-template-columns: repeat(${x(J)}, minmax(0, 1fr));`), A(d, "aria-label", r), m(h, a), n(g, `grid-template-columns: repeat(${x(J)}, minmax(0, 1fr));`);
																	}, [
																		() => l()("customEmoji.recent"),
																		() => l()("customEmoji.recent"),
																		() => l()("customEmoji.frequent"),
																		() => l()("customEmoji.frequent")
																	]), le(t, "clientHeight", (e) => N(Ne, e)), c(e, t);
																}, s = (e) => {
																	var t = Xe();
																	le(t, "clientHeight", (e) => N(Ne, e)), c(e, t);
																};
																h(i, (e) => {
																	x(ut) ? e(a) : e(s, -1);
																});
																var u = y(i, 2), d = T(u);
																p(d, 21, () => x(bt), (e) => e.identityKey, (e, t) => {
																	var n = E(), i = w(n);
																	{
																		let e = k(() => [x(t).shortcode]);
																		r(i, () => xe, (n, r) => {
																			r(n, {
																				get value() {
																					return x(t).identityKey;
																				},
																				get keywords() {
																					return x(e);
																				},
																				class: "emoji-item",
																				onSelect: () => Mt(x(t)),
																				get onmousedown() {
																					return U;
																				},
																				get ontouchstart() {
																					return Ae;
																				},
																				children: (e, n) => {
																					var r = Je();
																					C(() => {
																						A(r, "src", x(t).src), A(r, "alt", `:${x(t).shortcode}:`), A(r, "title", `:${x(t).shortcode}:`);
																					}), te("load", r, () => Et(x(t).src)), oe(r), c(e, r);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																	}
																	c(e, n);
																}), o(d), o(u), C(() => {
																	n(u, `height: ${x(xt)}px;`), n(d, `transform: translateY(${x(St)}px); grid-template-columns: repeat(${x(J)}, minmax(0, 1fr)); grid-auto-rows: 40px;`);
																}), c(e, t);
															};
															h(s, (e) => {
																x(ct) || !x(R) ? e(u) : x(lt).length === 0 && !x(ut) ? e(d, 1) : e(f, -1);
															}), c(e, a);
														},
														$$slots: { default: !0 }
													});
												}), c(e, a);
											},
											$$slots: { default: !0 }
										});
									});
									var u = y(s, 2);
									r(u, () => be, (e, t) => {
										t(e, {
											orientation: "vertical",
											class: "scrollbar",
											children: (e, t) => {
												var n = E(), i = w(n);
												r(i, () => ve, (e, t) => {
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
					var u = y(s, 2), d = T(u);
					{
						let e = k(() => l()("customEmoji.search_placeholder"));
						r(d, () => Ie, (t, n) => {
							n(t, {
								class: "custom-emoji-search",
								get placeholder() {
									return x(e);
								},
								get value() {
									return x(F);
								},
								set value(e) {
									N(F, e, !0);
								}
							});
						});
					}
					var f = y(d, 2);
					{
						let e = k(() => l()("customEmoji.editor_toolbar"));
						r(f, () => Ge, (t, n) => {
							n(t, {
								class: "custom-emoji-editor-toolbar",
								orientation: "horizontal",
								loop: !1,
								get "aria-label"() {
									return x(e);
								},
								children: (e, t) => {
									var n = rt(), i = w(n), a = T(i);
									{
										let e = k(() => l()("customEmoji.move_left"));
										r(a, () => qe, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button left",
												get "aria-label"() {
													return x(e);
												},
												get onmousedown() {
													return U;
												},
												get ontouchstart() {
													return U;
												},
												onclick: Nt,
												children: (e, t) => {
													var n = $e();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var s = y(a, 2);
									{
										let e = k(() => l()("customEmoji.move_right"));
										r(s, () => qe, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button right",
												get "aria-label"() {
													return x(e);
												},
												get onmousedown() {
													return U;
												},
												get ontouchstart() {
													return U;
												},
												onclick: Pt,
												children: (e, t) => {
													var n = et();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									o(i);
									var u = y(i, 2), d = T(u);
									{
										let e = k(() => l()("customEmoji.insert_line_break"));
										r(d, () => qe, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button line-break",
												get "aria-label"() {
													return x(e);
												},
												get onmousedown() {
													return U;
												},
												get ontouchstart() {
													return U;
												},
												onclick: It,
												children: (e, t) => {
													var n = tt();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var f = y(d, 2);
									{
										let e = k(() => l()("customEmoji.delete_backward"));
										r(f, () => qe, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button delete",
												get "aria-label"() {
													return x(e);
												},
												get onmousedown() {
													return U;
												},
												get ontouchstart() {
													return U;
												},
												onclick: Ft,
												children: (e, t) => {
													var n = nt();
													c(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									o(u), c(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					o(u), c(e, a);
				},
				$$slots: { default: !0 }
			});
		});
	}
	o(Q), ne(Q, (e) => Ce = e, () => Ce), C((e, t) => {
		A(Q, "data-resizing", x(L)), n(Q, x(wt)), A($, "aria-label", e), A($, "aria-valuemin", 48), A($, "aria-valuenow", x(Y)), A($, "aria-valuemax", t);
	}, [() => l()("customEmoji.resize"), () => kt()]), e("pointerdown", $, Rt), e("keydown", $, jt), c(a, Q), S(), g();
}
f(["pointerdown", "keydown"]);
export { st as default };

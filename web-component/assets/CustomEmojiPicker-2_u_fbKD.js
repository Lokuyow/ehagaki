import { Co as e, Ga as t, Gc as n, Gr as r, Jr as i, Ka as a, Lo as o, Po as s, Qo as c, Ro as l, Rr as u, Ti as d, Ua as f, Vo as p, Wa as ee, Xo as m, Xr as te, Yr as h, co as ne, do as re, fo as ie, lo as ae, pa as oe, qo as se, so as ce, uo as g, vi as le, wi as ue, wu as de, xo as _, yi as et, zr as tt } from "./App-UDTR5mux.js";
import { $ as nt, At as v, E as y, F as b, I as x, It as S, J as C, K as w, M as rt, Mt as it, Nt as T, Q as at, R as ot, U as st, V as E, X as D, Z as ct, _t as lt, dt as ut, et as dt, f as en, g as O, gt as k, ht as tn, i as A, it as j, kt as M, lt as N, mt as P, n as nn, nt as rn, o as an, ot as on, p as sn, pt as F, q as I, r as L, s as cn, ut as R, wt as z, x as B, xt as V, y as H, yt as U } from "./index-client-B10c4WQM.js";
import { a as ln } from "./appRuntimeEnvironment-BuaWUgFN.js";
var un = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"forceMount"
]), W = C("<div><!></div>");
function dn(e, t) {
	let n = D();
	v(t, !0);
	let r = L(t, "id", 19, () => _(n)), i = L(t, "ref", 15, null), a = L(t, "forceMount", 3, !1), o = A(t, un), s = g.create({
		id: c(() => r()),
		ref: c(() => i(), (e) => i(e)),
		forceMount: c(() => a())
	}), l = z(() => m(s.props, o));
	var u = I(), d = P(u), f = (e) => {
		var n = I(), r = P(n), i = (e) => {
			var n = I(), r = P(n);
			x(r, () => t.child, () => ({ props: j(l) })), w(e, n);
		}, a = (e) => {
			var n = W();
			H(n, () => ({ ...j(l) }));
			var r = F(n);
			x(r, () => t.children ?? S), T(n), w(e, n);
		};
		E(r, (e) => {
			t.child ? e(i) : e(a, -1);
		}), w(e, n);
	};
	E(d, (e) => {
		s.shouldRender && e(f);
	}), w(e, u), M();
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
]), er = C("<input/>");
function tr(e, t) {
	let n = D();
	v(t, !0);
	let r = L(t, "value", 15, ""), i = L(t, "autofocus", 3, !1), a = L(t, "id", 19, () => _(n)), o = L(t, "ref", 15, null), s = A(t, G), l = re.create({
		id: c(() => a()),
		ref: c(() => o(), (e) => o(e)),
		value: c(() => r(), (e) => {
			r(e);
		}),
		autofocus: c(() => i() ?? !1)
	}), u = z(() => m(s, l.props));
	var d = I(), f = P(d), p = (e) => {
		var n = I(), r = P(n);
		x(r, () => t.child, () => ({ props: j(u) })), w(e, n);
	}, ee = (e) => {
		var t = er();
		H(t, () => ({ ...j(u) }), void 0, void 0, void 0, void 0, !0), O(t, r), w(e, t);
	};
	E(f, (e) => {
		t.child ? e(p) : e(ee, -1);
	}), w(e, d), M();
}
var nr = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"progress",
	"id",
	"ref",
	"children",
	"child"
]), rr = C("<div><!></div>");
function ir(e, t) {
	let n = D();
	v(t, !0);
	let r = L(t, "progress", 3, 0), i = L(t, "id", 19, () => _(n)), a = L(t, "ref", 15, null), o = A(t, nr), s = ie.create({
		id: c(() => i()),
		ref: c(() => a(), (e) => a(e)),
		progress: c(() => r())
	}), l = z(() => m(o, s.props));
	var u = I(), d = P(u), f = (e) => {
		var n = I(), r = P(n);
		x(r, () => t.child, () => ({ props: j(l) })), w(e, n);
	}, p = (e) => {
		var n = rr();
		H(n, () => ({ ...j(l) }));
		var r = F(n);
		x(r, () => t.children ?? S), T(n), w(e, n);
	};
	E(d, (e) => {
		t.child ? e(f) : e(p, -1);
	}), w(e, u), M();
}
var K = l({
	component: "toolbar",
	parts: [
		"root",
		"item",
		"group",
		"group-item",
		"link",
		"button"
	]
}), ar = new se("Toolbar.Root");
new se("Toolbar.Group");
var or = class t {
	static create(e) {
		return ar.set(new t(e));
	}
	opts;
	rovingFocusGroup;
	attachment;
	constructor(t) {
		this.opts = t, this.attachment = p(this.opts.ref), this.rovingFocusGroup = new e({
			orientation: this.opts.orientation,
			loop: this.opts.loop,
			rootNode: this.opts.ref,
			candidateAttr: K.item,
			rootAttr: K.root
		});
	}
	#e = z(() => ({
		id: this.opts.id.current,
		role: "toolbar",
		"data-orientation": this.opts.orientation.current,
		[K.root]: "",
		...this.attachment
	}));
	get props() {
		return j(this.#e);
	}
	set props(e) {
		U(this.#e, e);
	}
}, sr = class e {
	static create(t) {
		return new e(t, ar.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = p(this.opts.ref), R(() => {
			U(this.#e, this.root.rovingFocusGroup.getTabIndex(this.opts.ref.current), !0);
		}), this.onkeydown = this.onkeydown.bind(this);
	}
	onkeydown(e) {
		this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
	}
	#e = V(0);
	#t = z(() => {
		if (this.opts.ref.current && this.opts.ref.current.tagName !== "BUTTON") return "button";
	});
	#n = z(() => ({
		id: this.opts.id.current,
		[K.item]: "",
		[K.button]: "",
		role: j(this.#t),
		tabindex: j(this.#e),
		"data-disabled": s(this.opts.disabled.current),
		"data-orientation": this.root.opts.orientation.current,
		disabled: o(this.opts.disabled.current),
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return j(this.#n);
	}
	set props(e) {
		U(this.#n, e);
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
]), cr = C("<div><!></div>");
function lr(e, t) {
	let n = D();
	v(t, !0);
	let r = L(t, "ref", 15, null), i = L(t, "id", 19, () => _(n)), a = L(t, "orientation", 3, "horizontal"), o = L(t, "loop", 3, !0), s = A(t, q), l = or.create({
		id: c(() => i()),
		orientation: c(() => a()),
		loop: c(() => o()),
		ref: c(() => r(), (e) => r(e))
	}), u = z(() => m(s, l.props));
	var d = I(), f = P(d), p = (e) => {
		var n = I(), r = P(n);
		x(r, () => t.child, () => ({ props: j(u) })), w(e, n);
	}, ee = (e) => {
		var n = cr();
		H(n, () => ({ ...j(u) }));
		var r = F(n);
		x(r, () => t.children ?? S), T(n), w(e, n);
	};
	E(f, (e) => {
		t.child ? e(p) : e(ee, -1);
	}), w(e, d), M();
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
]), dr = C("<button><!></button>");
function ei(e, t) {
	let n = D();
	v(t, !0);
	let r = L(t, "disabled", 3, !1), i = L(t, "type", 3, "button"), a = L(t, "id", 19, () => _(n)), o = L(t, "ref", 15, null), s = A(t, ur), l = sr.create({
		id: c(() => a()),
		disabled: c(() => r() ?? !1),
		ref: c(() => o(), (e) => o(e))
	}), u = z(() => m(s, l.props, { type: i() }));
	var d = I(), f = P(d), p = (e) => {
		var n = I(), r = P(n);
		x(r, () => t.child, () => ({ props: j(u) })), w(e, n);
	}, ee = (e) => {
		var n = dr();
		H(n, () => ({ ...j(u) }));
		var r = F(n);
		x(r, () => t.children ?? S), T(n), w(e, n);
	};
	E(f, (e) => {
		t.child ? e(p) : e(ee, -1);
	}), w(e, d), M();
}
var ti = C("<img class=\"emoji-image svelte-u7m8y9\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), ni = C("<div class=\"svelte-u7m8y9\"><section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section> <section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section></div>"), ri = C("<div class=\"svelte-u7m8y9\"></div>"), ii = C("<!> <div class=\"emoji-virtual-list svelte-u7m8y9\"><div class=\"emoji-grid svelte-u7m8y9\"></div></div>", 1), ai = C("<!> <!>", 1), oi = C("<span class=\"caret-left-icon svg-icon svelte-u7m8y9\"></span>"), si = C("<span class=\"caret-right-icon svg-icon svelte-u7m8y9\"></span>"), ci = C("<span class=\"enter-key-icon svg-icon svelte-u7m8y9\"></span>"), li = C("<span class=\"delete-left-icon svg-icon svelte-u7m8y9\"></span>"), ui = C("<div class=\"arrow-keys svelte-u7m8y9\"><!> <!></div> <div class=\"line-break-delete svelte-u7m8y9\"><!> <!></div>", 1), di = C("<!> <div class=\"custom-emoji-search-row svelte-u7m8y9\"><!> <!></div>", 1), ea = C("<div class=\"custom-emoji-picker svelte-u7m8y9\"><div class=\"resize-handle svelte-u7m8y9\" role=\"separator\" tabindex=\"0\" aria-orientation=\"horizontal\"></div> <!></div>"), ta = {
	hash: "svelte-u7m8y9",
	code: ".custom-emoji-picker.svelte-u7m8y9 {width:100%;max-width:800px;background:var(--dialog-bg);color:var(--text);overflow:hidden;position:relative;z-index:99;}.resize-handle.svelte-u7m8y9 {width:100%;height:var(--custom-emoji-picker-resize-handle-height);margin-bottom:calc(\n            var(--custom-emoji-picker-resize-handle-overlap) * -1\n        );cursor:ns-resize;touch-action:none;position:relative;z-index:1;background:transparent;}.resize-handle.svelte-u7m8y9::before {content:\"\";position:absolute;inset:0 0 auto 0;height:12px;background:var(--bg-buttonbar);}.resize-handle.svelte-u7m8y9::after {content:\"\";position:absolute;left:50%;top:6px;width:38px;height:4px;border-radius:999px;translate:-50% -50%;background:var(--border);}.custom-emoji-command {display:flex;flex-direction:column;}.custom-emoji-search-row.svelte-u7m8y9 {display:flex;align-items:center;width:100%;min-height:var(--custom-emoji-picker-search-row-height);border-top:1px solid var(--border);background:var(--input-bg, var(--dialog-bg));}.custom-emoji-search {flex:1 1 auto;min-width:0;width:100%;height:var(--custom-emoji-picker-search-row-height);padding:0 8px;border:0;background:transparent;color:var(--text);font-size:1rem;outline:none;}.custom-emoji-editor-toolbar {display:flex;align-items:center;flex:0 0 auto;height:var(--custom-emoji-picker-search-row-height);gap:2px;.arrow-keys.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;}.line-break-delete.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;.line-break {width:62px;}.delete {width:62px;}}}.custom-emoji-editor-button {display:flex;align-items:center;justify-content:center;width:50px;height:100%;padding:0;color:var(--text);background-color:var(--btn-bg);touch-action:manipulation;\n\n        @media (hover: hover) and (pointer: fine) {&:hover {background:var(--btn-bg);}\n        }}.custom-emoji-editor-button:active {scale:0.94;}.custom-emoji-editor-button .svg-icon {width:34px;height:34px;background-color:var(--svg, currentColor);mask-repeat:no-repeat;mask-position:center;mask-size:contain;}.caret-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.caret-right-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.delete-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6261636b73706163655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.enter-key-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6b6579626f6172645f72657475726e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.custom-emoji-scroll-root,\n    .custom-emoji-scroll-viewport {width:100%;}.custom-emoji-scroll-root {overflow:hidden;}.custom-emoji-scroll-viewport {height:100%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}.custom-emoji-list {min-height:100%;}.emoji-virtual-list.svelte-u7m8y9 {position:relative;width:100%;}.emoji-grid.svelte-u7m8y9 {position:absolute;inset:4px 4px auto 4px;display:grid;justify-items:center;}.custom-emoji-usage-section.svelte-u7m8y9 {padding:4px;border-bottom:1px solid var(--border);}.custom-emoji-usage-title.svelte-u7m8y9 {padding:0 6px 2px;color:var(--text-muted, var(--text));font-size:0.78rem;font-weight:700;}.custom-emoji-usage-grid.svelte-u7m8y9 {display:grid;grid-auto-rows:40px;justify-items:center;}.emoji-item {display:flex;align-items:center;justify-content:center;width:100%;height:100%;cursor:pointer;outline:none;}.emoji-item[data-highlighted] {background:var(--btn-hover-bg);}\n\n    @media (hover: hover) and (pointer: fine) {.emoji-item:hover {background:var(--btn-hover-bg);}\n    }.emoji-image.svelte-u7m8y9 {width:32px;height:32px;object-fit:contain;user-select:none;-webkit-user-drag:none;}.custom-emoji-message {padding:18px 12px;text-align:center;color:var(--text-muted, var(--text));font-size:0.9rem;}.custom-emoji-loading {min-height:96px;.placeholder-text.loading-text {font-size:1rem;}}.scrollbar {display:flex;width:8px;padding:1px;background:transparent;}.scrollbar-thumb {flex:1;border-radius:999px;background:var(--border);}"
};
function na(e, o) {
	v(o, !0), rt(e, ta);
	let s = () => cn(n, "$_", c), [c, l] = an(), p = ln(), m = L(o, "open", 3, !1), re = L(o, "maxHeight", 3, null), ie = L(o, "customEmojiUsageItems", 19, () => []), se = L(o, "customEmojiUsageReady", 3, !0), g = V(""), _ = V(lt(240)), x = V(!1), S = V(!1), C = V(0), at = V(800), D = null, O = null, A = null, H = null, un = V(0), W, G, er = !1, nr, rr, K = !1, ar, or, sr = /* @__PURE__ */ new Set(), q = V([]), cr = !1, ur, dr = !1, na = z(() => o.hostCustomEmojiItems ?? r.items), ra = z(() => o.hostCustomEmojiItems === void 0 && r.loading), ia = z(() => {
		let e = j(g).trim().toLowerCase();
		return e ? j(na).filter((t) => t.shortcodeLower.includes(e)) : j(na);
	}), aa = z(() => j(g).trim().length === 0 && j(q).length > 0), J = z(() => Math.max(1, Math.floor(j(at) / 40))), oa = z(() => u(j(J))), sa = z(() => j(q).slice(0, j(oa))), ca = z(() => [...j(q)].sort(tt).slice(0, j(oa))), la = z(() => Math.ceil(j(ia).length / j(J))), Y = z(() => Math.max(48, j(_))), ua = z(() => Math.ceil(j(Y) / 40) + 6), da = z(() => Math.max(0, Math.min(Math.max(0, j(la) - j(ua)), Math.floor(Math.max(0, j(C) - j(un)) / 40) - 3))), eo = z(() => Math.min(j(la), j(da) + j(ua))), to = z(() => j(da) * j(J)), no = z(() => Math.min(j(ia).length, j(eo) * j(J))), ro = z(() => j(ia).slice(j(to), j(no))), io = z(() => j(la) * 40 + 8), ao = z(() => j(da) * 40), oo = z(() => Number.isFinite(re()) ? Math.max(48, Math.floor(re())) : void 0), X = z(() => j(oo) === void 0 ? void 0 : j(oo)), so = z(() => "--custom-emoji-picker-resize-handle-height: 30px; --custom-emoji-picker-resize-handle-overlap: 16px; --custom-emoji-picker-search-row-height: 40px;");
	function co(e) {
		o.hostCustomEmojiItems === void 0 && (sr.has(e) || (sr.add(e), le([e])));
	}
	function lo() {
		let e = window.visualViewport?.height ?? 0, t = te();
		return Math.max(window.innerHeight || 0, e + t, e, 800);
	}
	function uo() {
		{
			let e = window.visualViewport?.width ?? window.innerWidth ?? 800;
			U(at, Math.min(800, Math.max(1, e)), !0);
		}
	}
	function es() {
		if (typeof window > "u") return 48;
		let e = lo(), t = Math.floor(e * .6);
		return Math.max(48, j(X) === void 0 ? t : j(X));
	}
	function ts(e) {
		U(_, d(p, e, lo(), j(X)), !0);
	}
	function Z() {
		O !== null && cancelAnimationFrame(O), O = requestAnimationFrame(() => {
			O = null, uo();
		});
	}
	nn(() => (U(_, ue(p, lo(), j(X)), !0), uo(), window.addEventListener("resize", Z), window.visualViewport?.addEventListener("resize", Z), () => {
		ss(), O !== null && (cancelAnimationFrame(O), O = null), window.removeEventListener("resize", Z), window.visualViewport?.removeEventListener("resize", Z);
	})), ut(() => {
		let e = m(), t = o.pubkey, n = ie(), r = se(), i = e && (!cr || t !== ur);
		cr = e, ur = t, e ? (i && (dr = !1), dr ||= (U(q, de(n)), r)) : dr = !1;
	}), R(() => {
		let e = m(), t = o.rxNostr, n = o.pubkey;
		o.hostCustomEmojiItems === void 0 ? e ? ((t !== W || n !== G) && (W = t, G = n, on(() => r.load({
			rxNostr: t,
			pubkey: n
		}))), Z()) : (W = void 0, G = void 0) : (W = void 0, G = void 0, e && Z());
	}), R(() => {
		let e = m() && (!er || o.rxNostr !== nr || o.pubkey !== rr);
		if (er = m(), nr = o.rxNostr, rr = o.pubkey, D !== null && (cancelAnimationFrame(D), D = null), !m() || !e) m() || U(S, !1);
		else return U(S, !1), D = requestAnimationFrame(() => {
			D = null, U(S, !0);
		}), () => {
			D !== null && (cancelAnimationFrame(D), D = null);
		};
	}), R(() => {
		let e = m() && (!K || j(g) !== ar || o.pubkey !== or);
		K = m(), ar = j(g), or = o.pubkey, e && (U(C, 0), H?.querySelector(".custom-emoji-scroll-viewport")?.scrollTo({ top: 0 }));
	}), R(() => {
		j(X);
		let e = lo();
		on(() => j(x)) ? U(_, et(on(() => j(_)), e, j(X)), !0) : U(_, ue(p, e, j(X)), !0);
	});
	function ns(e) {
		dr = !0, o.onSelect?.(e);
	}
	function rs() {
		o.onMoveCaretLeft?.();
	}
	function is() {
		o.onMoveCaretRight?.();
	}
	function as() {
		o.onDeleteBackward?.();
	}
	function os() {
		o.onInsertLineBreak?.();
	}
	function ss() {
		A?.();
	}
	function cs(e) {
		U(C, e.currentTarget.scrollTop, !0);
	}
	var Q = ea(), $ = F(Q), ls = k($, 2);
	{
		let e = z(() => s()("customEmoji.search_label"));
		b(ls, () => ae, (n, r) => {
			r(n, {
				class: "custom-emoji-command",
				get label() {
					return j(e);
				},
				shouldFilter: !1,
				loop: !0,
				children: (e, n) => {
					var r = di(), o = P(r);
					{
						let e = z(() => `height: ${j(Y)}px;`);
						b(o, () => a, (n, r) => {
							r(n, {
								type: "auto",
								class: "custom-emoji-scroll-root",
								get style() {
									return j(e);
								},
								children: (e, n) => {
									var r = ai(), a = P(r);
									b(a, () => t, (e, t) => {
										t(e, {
											class: "custom-emoji-scroll-viewport",
											onscroll: cs,
											children: (e, t) => {
												var n = I(), r = P(n);
												b(r, () => ce, (e, t) => {
													t(e, {
														class: "custom-emoji-list",
														children: (e, t) => {
															var n = I(), r = P(n), a = (e) => {
																var t = I(), n = P(t);
																b(n, () => ir, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			{
																				let t = z(() => s()("customEmoji.loading"));
																				oe(e, {
																					showLoader: !0,
																					get text() {
																						return j(t);
																					},
																					customClass: "custom-emoji-loading"
																				});
																			}
																		},
																		$$slots: { default: !0 }
																	});
																}), w(e, t);
															}, o = (e) => {
																var t = I(), n = P(t);
																b(n, () => dn, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			it();
																			var n = ct();
																			N((e) => st(n, e), [() => s()("customEmoji.empty")]), w(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																}), w(e, t);
															}, c = (e) => {
																var t = ii(), n = P(t), r = (e) => {
																	var t = ni(), n = F(t), r = F(n), a = tn(r, !0), o = k(r, 2);
																	ot(o, 21, () => j(sa), (e) => e.identityKey, (e, t) => {
																		var n = I(), r = P(n);
																		{
																			let e = z(() => `recent:${j(t).identityKey}`), n = z(() => [j(t).shortcode]);
																			b(r, () => ne, (r, a) => {
																				a(r, {
																					get value() {
																						return j(e);
																					},
																					get keywords() {
																						return j(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => ns(j(t)),
																					get onmousedown() {
																						return h;
																					},
																					get ontouchstart() {
																						return i;
																					},
																					children: (e, n) => {
																						var r = ti();
																						N(() => {
																							B(r, "src", j(t).src), B(r, "alt", `:${j(t).shortcode}:`), B(r, "title", `:${j(t).shortcode}:`);
																						}), dt("load", r, () => co(j(t).src)), rn(r), w(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		w(e, n);
																	}), T(o), T(n);
																	var c = k(n, 2), l = F(c), u = tn(l, !0), d = k(l, 2);
																	ot(d, 21, () => j(ca), (e) => e.identityKey, (e, t) => {
																		var n = I(), r = P(n);
																		{
																			let e = z(() => `frequent:${j(t).identityKey}`), n = z(() => [j(t).shortcode]);
																			b(r, () => ne, (r, a) => {
																				a(r, {
																					get value() {
																						return j(e);
																					},
																					get keywords() {
																						return j(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => ns(j(t)),
																					get onmousedown() {
																						return h;
																					},
																					get ontouchstart() {
																						return i;
																					},
																					children: (e, n) => {
																						var r = ti();
																						N(() => {
																							B(r, "src", j(t).src), B(r, "alt", `:${j(t).shortcode}:`), B(r, "title", `:${j(t).shortcode}:`);
																						}), dt("load", r, () => co(j(t).src)), rn(r), w(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		w(e, n);
																	}), T(d), T(c), T(t), N((e, t, r, i) => {
																		B(n, "aria-label", e), st(a, t), y(o, `grid-template-columns: repeat(${j(J)}, minmax(0, 1fr));`), B(c, "aria-label", r), st(u, i), y(d, `grid-template-columns: repeat(${j(J)}, minmax(0, 1fr));`);
																	}, [
																		() => s()("customEmoji.recent"),
																		() => s()("customEmoji.recent"),
																		() => s()("customEmoji.frequent"),
																		() => s()("customEmoji.frequent")
																	]), sn(t, "clientHeight", (e) => U(un, e)), w(e, t);
																}, a = (e) => {
																	var t = ri();
																	sn(t, "clientHeight", (e) => U(un, e)), w(e, t);
																};
																E(n, (e) => {
																	j(aa) ? e(r) : e(a, -1);
																});
																var o = k(n, 2), c = F(o);
																ot(c, 21, () => j(ro), (e) => e.identityKey, (e, t) => {
																	var n = I(), r = P(n);
																	{
																		let e = z(() => [j(t).shortcode]);
																		b(r, () => ne, (n, r) => {
																			r(n, {
																				get value() {
																					return j(t).identityKey;
																				},
																				get keywords() {
																					return j(e);
																				},
																				class: "emoji-item",
																				onSelect: () => ns(j(t)),
																				get onmousedown() {
																					return h;
																				},
																				get ontouchstart() {
																					return i;
																				},
																				children: (e, n) => {
																					var r = ti();
																					N(() => {
																						B(r, "src", j(t).src), B(r, "alt", `:${j(t).shortcode}:`), B(r, "title", `:${j(t).shortcode}:`);
																					}), dt("load", r, () => co(j(t).src)), rn(r), w(e, r);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																	}
																	w(e, n);
																}), T(c), T(o), N(() => {
																	y(o, `height: ${j(io)}px;`), y(c, `transform: translateY(${j(ao)}px); grid-template-columns: repeat(${j(J)}, minmax(0, 1fr)); grid-auto-rows: 40px;`);
																}), w(e, t);
															};
															E(r, (e) => {
																j(ra) || !j(S) ? e(a) : j(ia).length === 0 && !j(aa) ? e(o, 1) : e(c, -1);
															}), w(e, n);
														},
														$$slots: { default: !0 }
													});
												}), w(e, n);
											},
											$$slots: { default: !0 }
										});
									});
									var o = k(a, 2);
									b(o, () => ee, (e, t) => {
										t(e, {
											orientation: "vertical",
											class: "scrollbar",
											children: (e, t) => {
												var n = I(), r = P(n);
												b(r, () => f, (e, t) => {
													t(e, { class: "scrollbar-thumb" });
												}), w(e, n);
											},
											$$slots: { default: !0 }
										});
									}), w(e, r);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var c = k(o, 2), l = F(c);
					{
						let e = z(() => s()("customEmoji.search_placeholder"));
						b(l, () => tr, (t, n) => {
							n(t, {
								class: "custom-emoji-search",
								get placeholder() {
									return j(e);
								},
								get value() {
									return j(g);
								},
								set value(e) {
									U(g, e, !0);
								}
							});
						});
					}
					var u = k(l, 2);
					{
						let e = z(() => s()("customEmoji.editor_toolbar"));
						b(u, () => lr, (t, n) => {
							n(t, {
								class: "custom-emoji-editor-toolbar",
								orientation: "horizontal",
								loop: !1,
								get "aria-label"() {
									return j(e);
								},
								children: (e, t) => {
									var n = ui(), r = P(n), i = F(r);
									{
										let e = z(() => s()("customEmoji.move_left"));
										b(i, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button left",
												get "aria-label"() {
													return j(e);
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
													w(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var a = k(i, 2);
									{
										let e = z(() => s()("customEmoji.move_right"));
										b(a, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button right",
												get "aria-label"() {
													return j(e);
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
													w(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									T(r);
									var o = k(r, 2), c = F(o);
									{
										let e = z(() => s()("customEmoji.insert_line_break"));
										b(c, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button line-break",
												get "aria-label"() {
													return j(e);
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
													w(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var l = k(c, 2);
									{
										let e = z(() => s()("customEmoji.delete_backward"));
										b(l, () => ei, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button delete",
												get "aria-label"() {
													return j(e);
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
													w(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									T(o), w(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					T(c), w(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	T(Q), en(Q, (e) => H = e, () => H), N((e, t) => {
		B(Q, "data-resizing", j(x)), y(Q, j(so)), B($, "aria-label", e), B($, "aria-valuemin", 48), B($, "aria-valuenow", j(Y)), B($, "aria-valuemax", t);
	}, [() => s()("customEmoji.resize"), () => es()]), nt("pointerdown", $, function(e) {
		e.preventDefault(), ss(), uo();
		let t = e.clientY, n = j(Y), r = lo(), i = !1;
		U(x, !0);
		let a = (e) => {
			e.preventDefault(), i = !0;
			let a = n + (t - e.clientY);
			U(_, et(a, r, j(X)), !0);
		}, o = () => {
			A === o && (A = null), U(x, !1), window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", o), i && ts(j(_));
		};
		A = o, window.addEventListener("pointermove", a), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", o);
	}), nt("keydown", $, function(e) {
		e.key === "ArrowUp" ? (e.preventDefault(), ts(j(Y) + 24)) : e.key === "ArrowDown" && (e.preventDefault(), ts(j(Y) - 24));
	}), w(e, Q), M(), l();
}
at(["pointerdown", "keydown"]);
export { na as default };

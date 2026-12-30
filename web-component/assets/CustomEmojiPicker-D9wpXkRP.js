import { $r as ae, Di as oe, Ko as v, Kr as ct, Mo as i, Ni as a, Oi as o, Pi as s, Uo as c, Wu as l, Xo as u, _o as d, ai as ee, as as f, bo as te, eo as ne, go as re, ii as p, ko as m, no, ns as e, qo as t, qr as se, ri, ro, ss as h, tl as ue, to, vo as ut, wa as cn, xo as M, yo as _ } from "./App-BWe8HNPG.js";
import { $ as n, Et as B, F, H, Ht as S, I as C, J, M as nt, O, Ot as E, Pt as D, Q as an, R as it, Rt as T, St as at, Vt as ot, W as sn, Y as r, Z, _t as A, at as j, bt as lt, et, f as dt, g, ht as en, i as N, mt as P, n as tn, o as nn, p as rn, pt as b, q, qt as L, r as R, rt, s as on, st, tt, vt as z, x, xt as V, y, zt as U } from "./index-client-w1jwvPgF.js";
import { a as ln } from "./appRuntimeEnvironment-DpZHE72H.js";
var un = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"forceMount"
]), W = r("<div><!></div>");
function dn(e, t) {
	let n = Z();
	U(t, !0);
	let r = R(t, "id", 19, () => m(n)), i = R(t, "ref", 15, null), a = R(t, "forceMount", 3, !1), o = N(t, un), s = _.create({
		id: h(() => r()),
		ref: h(() => i(), (e) => i(e)),
		forceMount: h(() => a())
	}), c = D(() => f(s.props, o));
	var l = J(), u = z(l), d = (e) => {
		var n = J(), r = z(n), i = (e) => {
			var n = J(), r = z(n);
			C(r, () => t.child, () => ({ props: j(c) })), q(e, n);
		}, a = (e) => {
			var n = W();
			y(n, () => ({ ...j(c) }));
			var r = A(n);
			C(r, () => t.children ?? L), S(n), q(e, n);
		};
		H(r, (e) => {
			t.child ? e(i) : e(a, -1);
		}), q(e, n);
	};
	H(u, (e) => {
		s.shouldRender && e(d);
	}), q(e, l), T();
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
]), er = r("<input/>");
function tr(e, t) {
	let n = Z();
	U(t, !0);
	let r = R(t, "value", 15, ""), i = R(t, "autofocus", 3, !1), a = R(t, "id", 19, () => m(n)), o = R(t, "ref", 15, null), s = N(t, G), c = te.create({
		id: h(() => a()),
		ref: h(() => o(), (e) => o(e)),
		value: h(() => r(), (e) => {
			r(e);
		}),
		autofocus: h(() => i() ?? !1)
	}), l = D(() => f(s, c.props));
	var u = J(), d = z(u), ee = (e) => {
		var n = J(), r = z(n);
		C(r, () => t.child, () => ({ props: j(l) })), q(e, n);
	}, ne = (e) => {
		var t = er();
		y(t, () => ({ ...j(l) }), void 0, void 0, void 0, void 0, !0), g(t, r), q(e, t);
	};
	H(d, (e) => {
		t.child ? e(ee) : e(ne, -1);
	}), q(e, u), T();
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
]), rr = r("<div><!></div>");
function ir(e, t) {
	let n = Z();
	U(t, !0);
	let r = R(t, "progress", 3, 0), i = R(t, "id", 19, () => m(n)), a = R(t, "ref", 15, null), o = N(t, nr), s = M.create({
		id: h(() => i()),
		ref: h(() => a(), (e) => a(e)),
		progress: h(() => r())
	}), c = D(() => f(o, s.props));
	var l = J(), u = z(l), d = (e) => {
		var n = J(), r = z(n);
		C(r, () => t.child, () => ({ props: j(c) })), q(e, n);
	}, ee = (e) => {
		var n = rr();
		y(n, () => ({ ...j(c) }));
		var r = A(n);
		C(r, () => t.children ?? L), S(n), q(e, n);
	};
	H(u, (e) => {
		t.child ? e(d) : e(ee, -1);
	}), q(e, l), T();
}
var K = t({
	component: "toolbar",
	parts: [
		"root",
		"item",
		"group",
		"group-item",
		"link",
		"button"
	]
}), ar = new e("Toolbar.Root");
new e("Toolbar.Group");
var or = class e {
	static create(t) {
		return ar.set(new e(t));
	}
	opts;
	rovingFocusGroup;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = u(this.opts.ref), this.rovingFocusGroup = new i({
			orientation: this.opts.orientation,
			loop: this.opts.loop,
			rootNode: this.opts.ref,
			candidateAttr: K.item,
			rootAttr: K.root
		});
	}
	#e = D(() => ({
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
		B(this.#e, e);
	}
}, sr = class e {
	static create(t) {
		return new e(t, ar.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = u(this.opts.ref), P(() => {
			B(this.#e, this.root.rovingFocusGroup.getTabIndex(this.opts.ref.current), !0);
		}), this.onkeydown = this.onkeydown.bind(this);
	}
	onkeydown(e) {
		this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
	}
	#e = E(0);
	#t = D(() => {
		if (this.opts.ref.current && this.opts.ref.current.tagName !== "BUTTON") return "button";
	});
	#n = D(() => ({
		id: this.opts.id.current,
		[K.item]: "",
		[K.button]: "",
		role: j(this.#t),
		tabindex: j(this.#e),
		"data-disabled": c(this.opts.disabled.current),
		"data-orientation": this.root.opts.orientation.current,
		disabled: v(this.opts.disabled.current),
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return j(this.#n);
	}
	set props(e) {
		B(this.#n, e);
	}
}, cr = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation",
	"loop",
	"child",
	"children"
]), lr = r("<div><!></div>");
function ur(e, t) {
	let n = Z();
	U(t, !0);
	let r = R(t, "ref", 15, null), i = R(t, "id", 19, () => m(n)), a = R(t, "orientation", 3, "horizontal"), o = R(t, "loop", 3, !0), s = N(t, cr), c = or.create({
		id: h(() => i()),
		orientation: h(() => a()),
		loop: h(() => o()),
		ref: h(() => r(), (e) => r(e))
	}), l = D(() => f(s, c.props));
	var u = J(), d = z(u), ee = (e) => {
		var n = J(), r = z(n);
		C(r, () => t.child, () => ({ props: j(l) })), q(e, n);
	}, te = (e) => {
		var n = lr();
		y(n, () => ({ ...j(l) }));
		var r = A(n);
		C(r, () => t.children ?? L), S(n), q(e, n);
	};
	H(d, (e) => {
		t.child ? e(ee) : e(te, -1);
	}), q(e, u), T();
}
var dr = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"disabled",
	"type",
	"id",
	"ref"
]), ei = r("<button><!></button>");
function ti(e, t) {
	let n = Z();
	U(t, !0);
	let r = R(t, "disabled", 3, !1), i = R(t, "type", 3, "button"), a = R(t, "id", 19, () => m(n)), o = R(t, "ref", 15, null), s = N(t, dr), c = sr.create({
		id: h(() => a()),
		disabled: h(() => r() ?? !1),
		ref: h(() => o(), (e) => o(e))
	}), l = D(() => f(s, c.props, { type: i() }));
	var u = J(), d = z(u), ee = (e) => {
		var n = J(), r = z(n);
		C(r, () => t.child, () => ({ props: j(l) })), q(e, n);
	}, te = (e) => {
		var n = ei();
		y(n, () => ({ ...j(l) }));
		var r = A(n);
		C(r, () => t.children ?? L), S(n), q(e, n);
	};
	H(d, (e) => {
		t.child ? e(ee) : e(te, -1);
	}), q(e, u), T();
}
var ni = r("<img class=\"emoji-image svelte-u7m8y9\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), ce = r("<div class=\"svelte-u7m8y9\"><section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section> <section class=\"custom-emoji-usage-section svelte-u7m8y9\"><div class=\"custom-emoji-usage-title svelte-u7m8y9\"> </div> <div class=\"custom-emoji-usage-grid svelte-u7m8y9\"></div></section></div>"), ii = r("<div class=\"svelte-u7m8y9\"></div>"), ai = r("<!> <div class=\"emoji-virtual-list svelte-u7m8y9\"><div class=\"emoji-grid svelte-u7m8y9\"></div></div>", 1), oi = r("<!> <!>", 1), si = r("<span class=\"caret-left-icon svg-icon svelte-u7m8y9\"></span>"), ci = r("<span class=\"caret-right-icon svg-icon svelte-u7m8y9\"></span>"), li = r("<span class=\"enter-key-icon svg-icon svelte-u7m8y9\"></span>"), ui = r("<span class=\"delete-left-icon svg-icon svelte-u7m8y9\"></span>"), di = r("<div class=\"arrow-keys svelte-u7m8y9\"><!> <!></div> <div class=\"line-break-delete svelte-u7m8y9\"><!> <!></div>", 1), ea = r("<!> <div class=\"custom-emoji-search-row svelte-u7m8y9\"><!> <!></div>", 1), ta = r("<div class=\"custom-emoji-picker svelte-u7m8y9\"><div class=\"resize-handle svelte-u7m8y9\" role=\"separator\" tabindex=\"0\" aria-orientation=\"horizontal\"></div> <!></div>"), na = {
	hash: "svelte-u7m8y9",
	code: ".custom-emoji-picker.svelte-u7m8y9 {width:100%;max-width:800px;background:var(--dialog-bg);color:var(--text);overflow:hidden;position:relative;z-index:99;}.resize-handle.svelte-u7m8y9 {width:100%;height:var(--custom-emoji-picker-resize-handle-height);margin-bottom:calc(\n            var(--custom-emoji-picker-resize-handle-overlap) * -1\n        );cursor:ns-resize;touch-action:none;position:relative;z-index:1;background:transparent;}.resize-handle.svelte-u7m8y9::before {content:\"\";position:absolute;inset:0 0 auto 0;height:12px;background:var(--bg-buttonbar);}.resize-handle.svelte-u7m8y9::after {content:\"\";position:absolute;left:50%;top:6px;width:38px;height:4px;border-radius:999px;translate:-50% -50%;background:var(--border);}.custom-emoji-command {display:flex;flex-direction:column;}.custom-emoji-search-row.svelte-u7m8y9 {display:flex;align-items:center;width:100%;min-height:var(--custom-emoji-picker-search-row-height);border-top:1px solid var(--border);background:var(--input-bg, var(--dialog-bg));}.custom-emoji-search {flex:1 1 auto;min-width:0;width:100%;height:var(--custom-emoji-picker-search-row-height);padding:0 8px;border:0;background:transparent;color:var(--text);font-size:1rem;outline:none;}.custom-emoji-editor-toolbar {display:flex;align-items:center;flex:0 0 auto;height:var(--custom-emoji-picker-search-row-height);gap:2px;.arrow-keys.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;}.line-break-delete.svelte-u7m8y9 {display:flex;align-items:center;height:100%;gap:2px;.line-break {width:62px;}.delete {width:62px;}}}.custom-emoji-editor-button {display:flex;align-items:center;justify-content:center;width:50px;height:100%;padding:0;color:var(--text);background-color:var(--btn-bg);touch-action:manipulation;\n\n        @media (hover: hover) and (pointer: fine) {&:hover {background:var(--btn-bg);}\n        }}.custom-emoji-editor-button:active {scale:0.94;}.custom-emoji-editor-button .svg-icon {width:34px;height:34px;background-color:var(--svg, currentColor);mask-repeat:no-repeat;mask-position:center;mask-size:contain;}.caret-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.caret-right-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.delete-left-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6261636b73706163655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.enter-key-icon.svelte-u7m8y9 {mask-image:var(--ehagaki-icon-6b6579626f6172645f72657475726e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.custom-emoji-scroll-root,\n    .custom-emoji-scroll-viewport {width:100%;}.custom-emoji-scroll-root {overflow:hidden;}.custom-emoji-scroll-viewport {height:100%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}.custom-emoji-list {min-height:100%;}.emoji-virtual-list.svelte-u7m8y9 {position:relative;width:100%;}.emoji-grid.svelte-u7m8y9 {position:absolute;inset:4px 4px auto 4px;display:grid;justify-items:center;}.custom-emoji-usage-section.svelte-u7m8y9 {padding:4px;border-bottom:1px solid var(--border);}.custom-emoji-usage-title.svelte-u7m8y9 {padding:0 6px 2px;color:var(--text-muted, var(--text));font-size:0.78rem;font-weight:700;}.custom-emoji-usage-grid.svelte-u7m8y9 {display:grid;grid-auto-rows:40px;justify-items:center;}.emoji-item {display:flex;align-items:center;justify-content:center;width:100%;height:100%;cursor:pointer;outline:none;}.emoji-item[data-highlighted] {background:var(--btn-hover-bg);}\n\n    @media (hover: hover) and (pointer: fine) {.emoji-item:hover {background:var(--btn-hover-bg);}\n    }.emoji-image.svelte-u7m8y9 {width:32px;height:32px;object-fit:contain;user-select:none;-webkit-user-drag:none;}.custom-emoji-message {padding:18px 12px;text-align:center;color:var(--text-muted, var(--text));font-size:0.9rem;}.custom-emoji-loading {min-height:96px;.placeholder-text.loading-text {font-size:1rem;}}.scrollbar {display:flex;width:8px;padding:1px;background:transparent;}.scrollbar-thumb {flex:1;border-radius:999px;background:var(--border);}"
};
function ra(e, t) {
	U(t, !0), nt(e, na);
	let n = () => on(ue, "$_", r), [r, i] = nn(), c = ln(), u = R(t, "open", 3, !1), f = R(t, "maxHeight", 3, null), te = R(t, "customEmojiUsageItems", 19, () => []), m = R(t, "customEmojiUsageReady", 3, !0), h = E(""), M = E(at(240)), _ = E(!1), v = E(!1), C = E(0), Z = E(800), g = null, N = null, L = null, y = null, un = E(0), W, G, er = !1, nr, rr, K = !1, ar, or, sr = /* @__PURE__ */ new Set(), cr = E([]), lr = !1, dr, ei = !1, ra = D(() => t.hostCustomEmojiItems ?? ae.items), ia = D(() => t.hostCustomEmojiItems === void 0 && ae.loading), aa = D(() => {
		let e = j(h).trim().toLowerCase();
		return e ? j(ra).filter((t) => t.shortcodeLower.includes(e)) : j(ra);
	}), oa = D(() => j(h).trim().length === 0 && j(cr).length > 0), I = D(() => Math.max(1, Math.floor(j(Z) / 40))), sa = D(() => ct(j(I))), ca = D(() => j(cr).slice(0, j(sa))), la = D(() => [...j(cr)].sort(se).slice(0, j(sa))), ua = D(() => Math.ceil(j(aa).length / j(I))), w = D(() => Math.max(48, j(M))), da = D(() => Math.ceil(j(w) / 40) + 6), eo = D(() => Math.max(0, Math.min(Math.max(0, j(ua) - j(da)), Math.floor(Math.max(0, j(C) - j(un)) / 40) - 3))), de = D(() => Math.min(j(ua), j(eo) + j(da))), ie = D(() => j(eo) * j(I)), le = D(() => Math.min(j(aa).length, j(de) * j(I))), io = D(() => j(aa).slice(j(ie), j(le))), ao = D(() => j(ua) * 40 + 8), oo = D(() => j(eo) * 40), so = D(() => Number.isFinite(f()) ? Math.max(48, Math.floor(f())) : void 0), Y = D(() => j(so) === void 0 ? void 0 : j(so)), co = D(() => "--custom-emoji-picker-resize-handle-height: 30px; --custom-emoji-picker-resize-handle-overlap: 16px; --custom-emoji-picker-search-row-height: 40px;");
	function lo(e) {
		t.hostCustomEmojiItems === void 0 && (sr.has(e) || (sr.add(e), oe([e])));
	}
	function X() {
		let e = window.visualViewport?.height ?? 0, t = ee();
		return Math.max(window.innerHeight || 0, e + t, e, 800);
	}
	function uo() {
		{
			let e = window.visualViewport?.width ?? window.innerWidth ?? 800;
			B(Z, Math.min(800, Math.max(1, e)), !0);
		}
	}
	function es(e) {
		B(M, s(c, e, X(), j(Y)), !0);
	}
	function k() {
		N !== null && cancelAnimationFrame(N), N = requestAnimationFrame(() => {
			N = null, uo();
		});
	}
	tn(() => (B(M, a(c, X(), j(Y)), !0), uo(), window.addEventListener("resize", k), window.visualViewport?.addEventListener("resize", k), () => {
		os(), N !== null && (cancelAnimationFrame(N), N = null), window.removeEventListener("resize", k), window.visualViewport?.removeEventListener("resize", k);
	})), en(() => {
		let e = u(), n = t.pubkey, r = te(), i = m(), a = e && (!lr || n !== dr);
		lr = e, dr = n, e ? (a && (ei = !1), ei ||= (B(cr, l(r)), i)) : ei = !1;
	}), P(() => {
		let e = u(), n = t.rxNostr, r = t.pubkey;
		t.hostCustomEmojiItems === void 0 ? e ? ((n !== W || r !== G) && (W = n, G = r, st(() => ae.load({
			rxNostr: n,
			pubkey: r
		}))), k()) : (W = void 0, G = void 0) : (W = void 0, G = void 0, e && k());
	}), P(() => {
		let e = u() && (!er || t.rxNostr !== nr || t.pubkey !== rr);
		if (er = u(), nr = t.rxNostr, rr = t.pubkey, g !== null && (cancelAnimationFrame(g), g = null), !u() || !e) u() || B(v, !1);
		else return B(v, !1), g = requestAnimationFrame(() => {
			g = null, B(v, !0);
		}), () => {
			g !== null && (cancelAnimationFrame(g), g = null);
		};
	}), P(() => {
		let e = u() && (!K || j(h) !== ar || t.pubkey !== or);
		K = u(), ar = j(h), or = t.pubkey, e && (B(C, 0), y?.querySelector(".custom-emoji-scroll-viewport")?.scrollTo({ top: 0 }));
	}), P(() => {
		j(Y);
		let e = X();
		st(() => j(_)) ? B(M, o(st(() => j(M)), e, j(Y)), !0) : B(M, a(c, e, j(Y)), !0);
	});
	function ts(e) {
		ei = !0, t.onSelect?.(e);
	}
	function ns() {
		t.onMoveCaretLeft?.();
	}
	function rs() {
		t.onMoveCaretRight?.();
	}
	function is() {
		t.onDeleteBackward?.();
	}
	function as() {
		t.onInsertLineBreak?.();
	}
	function os() {
		L?.();
	}
	function ss(e) {
		B(C, e.currentTarget.scrollTop, !0);
	}
	var Q = ta(), $ = A(Q), cs = V($, 2);
	{
		let e = D(() => n()("customEmoji.search_label"));
		F(cs, () => ut, (t, r) => {
			r(t, {
				class: "custom-emoji-command",
				get label() {
					return j(e);
				},
				shouldFilter: !1,
				loop: !0,
				children: (e, t) => {
					var r = ea(), i = z(r);
					{
						let e = D(() => `height: ${j(w)}px;`);
						F(i, () => ro, (t, r) => {
							r(t, {
								type: "auto",
								class: "custom-emoji-scroll-root",
								get style() {
									return j(e);
								},
								children: (e, t) => {
									var r = oi(), i = z(r);
									F(i, () => no, (e, t) => {
										t(e, {
											class: "custom-emoji-scroll-viewport",
											onscroll: ss,
											children: (e, t) => {
												var r = J(), i = z(r);
												F(i, () => re, (e, t) => {
													t(e, {
														class: "custom-emoji-list",
														children: (e, t) => {
															var r = J(), i = z(r), a = (e) => {
																var t = J(), r = z(t);
																F(r, () => ir, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			{
																				let t = D(() => n()("customEmoji.loading"));
																				cn(e, {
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
																}), q(e, t);
															}, o = (e) => {
																var t = J(), r = z(t);
																F(r, () => dn, (e, t) => {
																	t(e, {
																		class: "custom-emoji-message",
																		children: (e, t) => {
																			ot();
																			var r = an();
																			b((e) => sn(r, e), [() => n()("customEmoji.empty")]), q(e, r);
																		},
																		$$slots: { default: !0 }
																	});
																}), q(e, t);
															}, s = (e) => {
																var t = ai(), r = z(t), i = (e) => {
																	var t = ce(), r = A(t), i = A(r), a = lt(i, !0), o = V(i, 2);
																	it(o, 21, () => j(ca), (e) => e.identityKey, (e, t) => {
																		var n = J(), r = z(n);
																		{
																			let e = D(() => `recent:${j(t).identityKey}`), n = D(() => [j(t).shortcode]);
																			F(r, () => d, (r, i) => {
																				i(r, {
																					get value() {
																						return j(e);
																					},
																					get keywords() {
																						return j(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => ts(j(t)),
																					get onmousedown() {
																						return p;
																					},
																					get ontouchstart() {
																						return ri;
																					},
																					children: (e, n) => {
																						var r = ni();
																						b(() => {
																							x(r, "src", j(t).src), x(r, "alt", `:${j(t).shortcode}:`), x(r, "title", `:${j(t).shortcode}:`);
																						}), tt("load", r, () => lo(j(t).src)), rt(r), q(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		q(e, n);
																	}), S(o), S(r);
																	var s = V(r, 2), c = A(s), l = lt(c, !0), u = V(c, 2);
																	it(u, 21, () => j(la), (e) => e.identityKey, (e, t) => {
																		var n = J(), r = z(n);
																		{
																			let e = D(() => `frequent:${j(t).identityKey}`), n = D(() => [j(t).shortcode]);
																			F(r, () => d, (r, i) => {
																				i(r, {
																					get value() {
																						return j(e);
																					},
																					get keywords() {
																						return j(n);
																					},
																					class: "emoji-item custom-emoji-usage-item",
																					onSelect: () => ts(j(t)),
																					get onmousedown() {
																						return p;
																					},
																					get ontouchstart() {
																						return ri;
																					},
																					children: (e, n) => {
																						var r = ni();
																						b(() => {
																							x(r, "src", j(t).src), x(r, "alt", `:${j(t).shortcode}:`), x(r, "title", `:${j(t).shortcode}:`);
																						}), tt("load", r, () => lo(j(t).src)), rt(r), q(e, r);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																		}
																		q(e, n);
																	}), S(u), S(s), S(t), b((e, t, n, i) => {
																		x(r, "aria-label", e), sn(a, t), O(o, `grid-template-columns: repeat(${j(I)}, minmax(0, 1fr));`), x(s, "aria-label", n), sn(l, i), O(u, `grid-template-columns: repeat(${j(I)}, minmax(0, 1fr));`);
																	}, [
																		() => n()("customEmoji.recent"),
																		() => n()("customEmoji.recent"),
																		() => n()("customEmoji.frequent"),
																		() => n()("customEmoji.frequent")
																	]), rn(t, "clientHeight", (e) => B(un, e)), q(e, t);
																}, a = (e) => {
																	var t = ii();
																	rn(t, "clientHeight", (e) => B(un, e)), q(e, t);
																};
																H(r, (e) => {
																	j(oa) ? e(i) : e(a, -1);
																});
																var o = V(r, 2), s = A(o);
																it(s, 21, () => j(io), (e) => e.identityKey, (e, t) => {
																	var n = J(), r = z(n);
																	{
																		let e = D(() => [j(t).shortcode]);
																		F(r, () => d, (n, r) => {
																			r(n, {
																				get value() {
																					return j(t).identityKey;
																				},
																				get keywords() {
																					return j(e);
																				},
																				class: "emoji-item",
																				onSelect: () => ts(j(t)),
																				get onmousedown() {
																					return p;
																				},
																				get ontouchstart() {
																					return ri;
																				},
																				children: (e, n) => {
																					var r = ni();
																					b(() => {
																						x(r, "src", j(t).src), x(r, "alt", `:${j(t).shortcode}:`), x(r, "title", `:${j(t).shortcode}:`);
																					}), tt("load", r, () => lo(j(t).src)), rt(r), q(e, r);
																				},
																				$$slots: { default: !0 }
																			});
																		});
																	}
																	q(e, n);
																}), S(s), S(o), b(() => {
																	O(o, `height: ${j(ao)}px;`), O(s, `transform: translateY(${j(oo)}px); grid-template-columns: repeat(${j(I)}, minmax(0, 1fr)); grid-auto-rows: 40px;`);
																}), q(e, t);
															};
															H(i, (e) => {
																j(ia) || !j(v) ? e(a) : j(aa).length === 0 && !j(oa) ? e(o, 1) : e(s, -1);
															}), q(e, r);
														},
														$$slots: { default: !0 }
													});
												}), q(e, r);
											},
											$$slots: { default: !0 }
										});
									});
									var a = V(i, 2);
									F(a, () => to, (e, t) => {
										t(e, {
											orientation: "vertical",
											class: "scrollbar",
											children: (e, t) => {
												var n = J(), r = z(n);
												F(r, () => ne, (e, t) => {
													t(e, { class: "scrollbar-thumb" });
												}), q(e, n);
											},
											$$slots: { default: !0 }
										});
									}), q(e, r);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var a = V(i, 2), o = A(a);
					{
						let e = D(() => n()("customEmoji.search_placeholder"));
						F(o, () => tr, (t, n) => {
							n(t, {
								class: "custom-emoji-search",
								get placeholder() {
									return j(e);
								},
								get value() {
									return j(h);
								},
								set value(e) {
									B(h, e, !0);
								}
							});
						});
					}
					var s = V(o, 2);
					{
						let e = D(() => n()("customEmoji.editor_toolbar"));
						F(s, () => ur, (t, r) => {
							r(t, {
								class: "custom-emoji-editor-toolbar",
								orientation: "horizontal",
								loop: !1,
								get "aria-label"() {
									return j(e);
								},
								children: (e, t) => {
									var r = di(), i = z(r), a = A(i);
									{
										let e = D(() => n()("customEmoji.move_left"));
										F(a, () => ti, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button left",
												get "aria-label"() {
													return j(e);
												},
												get onmousedown() {
													return p;
												},
												get ontouchstart() {
													return p;
												},
												onclick: ns,
												children: (e, t) => {
													var n = si();
													q(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var o = V(a, 2);
									{
										let e = D(() => n()("customEmoji.move_right"));
										F(o, () => ti, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button right",
												get "aria-label"() {
													return j(e);
												},
												get onmousedown() {
													return p;
												},
												get ontouchstart() {
													return p;
												},
												onclick: rs,
												children: (e, t) => {
													var n = ci();
													q(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									S(i);
									var s = V(i, 2), c = A(s);
									{
										let e = D(() => n()("customEmoji.insert_line_break"));
										F(c, () => ti, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button line-break",
												get "aria-label"() {
													return j(e);
												},
												get onmousedown() {
													return p;
												},
												get ontouchstart() {
													return p;
												},
												onclick: as,
												children: (e, t) => {
													var n = li();
													q(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									var l = V(c, 2);
									{
										let e = D(() => n()("customEmoji.delete_backward"));
										F(l, () => ti, (t, n) => {
											n(t, {
												class: "custom-emoji-editor-button delete",
												get "aria-label"() {
													return j(e);
												},
												get onmousedown() {
													return p;
												},
												get ontouchstart() {
													return p;
												},
												onclick: is,
												children: (e, t) => {
													var n = ui();
													q(e, n);
												},
												$$slots: { default: !0 }
											});
										});
									}
									S(s), q(e, r);
								},
								$$slots: { default: !0 }
							});
						});
					}
					S(a), q(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	S(Q), dt(Q, (e) => y = e, () => y), b((e, t) => {
		x(Q, "data-resizing", j(_)), O(Q, j(co)), x($, "aria-label", e), x($, "aria-valuemin", 48), x($, "aria-valuenow", j(w)), x($, "aria-valuemax", t);
	}, [() => n()("customEmoji.resize"), () => function() {
		if (typeof window > "u") return 48;
		let e = X(), t = Math.floor(e * .6);
		return Math.max(48, j(Y) === void 0 ? t : j(Y));
	}()]), et("pointerdown", $, function(e) {
		e.preventDefault(), os(), uo();
		let t = e.clientY, n = j(w), r = X(), i = !1;
		B(_, !0);
		let a = (e) => {
			e.preventDefault(), i = !0;
			let a = n + (t - e.clientY);
			B(M, o(a, r, j(Y)), !0);
		}, s = () => {
			L === s && (L = null), B(_, !1), window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", s), window.removeEventListener("pointercancel", s), i && es(j(M));
		};
		L = s, window.addEventListener("pointermove", a), window.addEventListener("pointerup", s), window.addEventListener("pointercancel", s);
	}), et("keydown", $, function(e) {
		e.key === "ArrowUp" ? (e.preventDefault(), es(j(w) + 24)) : e.key === "ArrowDown" && (e.preventDefault(), es(j(w) - 24));
	}), q(e, Q), T(), i();
}
n(["pointerdown", "keydown"]);
export { ra as default };

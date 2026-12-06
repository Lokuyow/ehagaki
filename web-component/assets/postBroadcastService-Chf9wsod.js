import { $ as e, Ct as t, D as n, Dt as r, E as i, F as a, Ft as o, I as s, J as c, K as l, M as u, N as d, Nt as f, O as p, Ot as m, Pt as h, Q as g, R as _, U as v, V as y, Z as b, _ as x, a as S, at as C, bt as w, et as T, f as E, ft as D, gt as O, ht as k, i as A, it as j, lt as M, mt as N, o as P, ot as F, pt as I, q as L, r as R, s as z, t as ee, ut as B, vt as V, x as H, y as U } from "./index-client-CqCiFHFs.js";
import { n as W } from "./appRuntimeEnvironment-COhOGhyf.js";
import { n as G } from "./relayConfigUtils-DCjtcA7g.js";
import { i as K, o as q, s as J } from "./postHistoryEventUtils-CRavKef0.js";
import { Y } from "./create-id-Cd4xXLEB.js";
import { d as te, h as X, p as Z, r as Q, u as ne } from "./nosskeyBridge.svelte-DL4KRWsh.js";
import { f as re, n as ie, o as ae, p as oe, r as se } from "./parentClientAuthService-BLvf_I3n.js";
import { d as ce, u as le } from "./nostrUtils-DRxQpqWo.js";
import { l as ue, n as de } from "./ehagakiDb-DHlqLBrT.js";
import { L as fe, R as pe, V as me, et as he, it as ge, z as _e } from "./postHistoryRepository-D93c3Ew3.js";
import { r as ve } from "./authStore.svelte-DKhDLY3m.js";
import { i as ye } from "./hostRelayRuntime-IBhotscs.js";
import { p as be, v as xe } from "./settingsStore.svelte-C_-fGjOv.js";
import { n as Se } from "./postEventBuilder-5s0mgePN.js";
import { n as Ce, r as we, t as Te } from "./postHistoryContextFetchService-BKdKpORB.js";
import { n as Ee } from "./nip65RelayDirectory-vfQCR-bS.js";
import { n as De, t as Oe } from "./signedEventResultValidator-BzoY3cr9.js";
import { n as ke, t as $ } from "./Button-CTMIHhRx.js";
import { J as Ae, X as je, Y as Me, Z as Ne, o as Pe, r as Fe } from "./usePostHistoryEmojiState.svelte-BVrk1YhL.js";
import { t as Ie } from "./portal-DeRSweR5.js";
import { a as Le, i as Re, n as ze, r as Be, t as Ve } from "./menu-trigger-jcH2fKyH.js";
import { t as He } from "./ProfileAvatar-Bjv1B87D.js";
import { t as Ue } from "./dialog-close-BcYDUwIe.js";
import { i as We, n as Ge, r as Ke, t as qe } from "./tabs-trigger-DJteq3JU.js";
import { t as Je } from "./graphemeUtils-Cl4fKvRg.js";
import { c as Ye, d as Xe, t as Ze } from "./customEmoji-DKExTlDD.js";
import { h as Qe } from "./mediaNodeUtils-y3_ElMF6.js";
import { n as $e } from "./postReactionUtils-DKBpASf4.js";
import { t as et } from "./appAssetUrl-ZSflQC3N.js";
import { t as tt } from "./DialogWrapper-BkM7GJRd.js";
var nt = 1e3;
function rt(e) {
	let t = w(!1), n = !1;
	function r(e) {
		let t = {
			bubbles: !1,
			cancelable: !1,
			clientX: e.clientX,
			clientY: e.clientY,
			pointerType: e.pointerType,
			pointerId: e.pointerId,
			isPrimary: e.isPrimary
		};
		if (typeof PointerEvent == "function") return new PointerEvent("pointerenter", t);
		let n = new MouseEvent("pointerenter", t);
		return Object.defineProperty(n, "pointerType", { value: e.pointerType }), n;
	}
	async function i(n, r) {
		let i = n !== null && Qe() === n;
		V(t, !0), await C();
		let a = e();
		a && a !== n && (r(a), i && Qe() !== a && a.focus({ preventScroll: !0 }));
	}
	function a(e) {
		j(t) || e.pointerType === "touch" || i(e.currentTarget, (t) => {
			t.dispatchEvent(r(e));
		});
	}
	function o(e) {
		if (j(t)) return;
		n = !0;
		let r = e.currentTarget, i = (r instanceof Node ? r.ownerDocument : null) ?? document, a = () => {
			n = !1, clearTimeout(o), i.removeEventListener("click", a, !0), i.removeEventListener("pointercancel", a, !0);
		}, o = setTimeout(a, nt);
		i.addEventListener("click", a, !0), i.addEventListener("pointercancel", a, !0);
	}
	function s(e) {
		j(t) || n || i(e.currentTarget, (e) => {
			e.focus({ preventScroll: !0 });
		});
	}
	return {
		get active() {
			return j(t);
		},
		onpointerenter: a,
		onpointerdown: o,
		onfocus: s
	};
}
var it = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"tooltipContent",
	"children",
	"onClick",
	"ariaLabel"
]), at = c("<!> <!>", 1);
function ot(e, n) {
	m(n, !0);
	let i = R(n, "onClick", 3, void 0), c = R(n, "ariaLabel", 3, ""), u = A(n, it), d = W().overlayTarget, p = w(null), h = rt(() => j(p));
	var g = L(), _ = I(g), x = (e) => {
		var r = L(), m = I(r);
		a(m, () => Ae, (e, r) => {
			r(e, {
				children: (e, r) => {
					var m = L(), h = I(m);
					a(h, () => Ne, (e, r) => {
						r(e, {
							delayDuration: 500,
							children: (e, r) => {
								var m = at(), h = I(m);
								{
									let e = (e, r) => {
										let a = () => (r?.()).props, d = t(() => {
											let { onclick: e, ...t } = a();
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										$(e, S(() => u, () => j(d).restProps, {
											get ariaLabel() {
												return c();
											},
											onClick: (e) => {
												let t = i()?.(e);
												return typeof j(d).tooltipOnclick == "function" && j(d).tooltipOnclick(e), t;
											},
											get ref() {
												return j(p);
											},
											set ref(e) {
												V(p, e, !0);
											},
											children: (e, t) => {
												var r = L(), i = I(r);
												s(i, () => n.children ?? o), l(e, r);
											},
											$$slots: { default: !0 }
										}));
									};
									a(h, () => Me, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var g = k(h, 2);
								a(g, () => Ie, (e, t) => {
									t(e, {
										get to() {
											return d;
										},
										children: (e, t) => {
											var r = L(), i = I(r);
											a(i, () => je, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														f();
														var r = b();
														M(() => v(r, n.tooltipContent)), l(e, r);
													},
													$$slots: { default: !0 }
												});
											}), l(e, r);
										},
										$$slots: { default: !0 }
									});
								}), l(e, m);
							},
							$$slots: { default: !0 }
						});
					}), l(e, m);
				},
				$$slots: { default: !0 }
			});
		}), l(e, r);
	}, C = (e) => {
		$(e, S(() => u, {
			get ariaLabel() {
				return c();
			},
			get onClick() {
				return i();
			},
			get onpointerenter() {
				return h.onpointerenter;
			},
			get onpointerdown() {
				return h.onpointerdown;
			},
			get onfocus() {
				return h.onfocus;
			},
			get ref() {
				return j(p);
			},
			set ref(e) {
				V(p, e, !0);
			},
			children: (e, t) => {
				var r = L(), i = I(r);
				s(i, () => n.children ?? o), l(e, r);
			},
			$$slots: { default: !0 }
		}));
	};
	y(_, (e) => {
		h.active ? e(x) : e(C, -1);
	}), l(e, g), r();
}
var st = c("<div aria-hidden=\"true\"></div>"), ct = c("<span class=\"reaction-action-error svelte-kvh7jt\" role=\"alert\"> </span>"), lt = c("<!> <!>", 1), ut = {
	hash: "svelte-kvh7jt",
	code: ".reaction-compose-icon.svelte-kvh7jt {--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.failed.svelte-kvh7jt {color:var(--danger);}.reaction-action-error.svelte-kvh7jt {position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);}"
};
function dt(e, i) {
	m(i, !0), u(e, ut);
	let a = () => z(Y, "$_", o), [o, s] = P(), c = w(!1), d = w(!1);
	async function f() {
		if (!j(c)) {
			V(c, !0), V(d, !1);
			try {
				V(d, await i.onReact() === !1);
			} catch {
				V(d, !0);
			} finally {
				V(c, !1);
			}
		}
	}
	var p = lt(), h = I(p);
	{
		let e = t(() => a()("reaction.action")), r = t(() => a()(j(d) ? "reaction.targetFailed" : "reaction.action"));
		ot(h, {
			type: "button",
			className: "post-history-action-button post-preview-action-button reaction-compose-button",
			get ariaLabel() {
				return j(e);
			},
			get tooltipContent() {
				return j(r);
			},
			shape: "circle",
			contentLayout: "icon",
			get disabled() {
				return j(c);
			},
			onClick: f,
			children: (e, t) => {
				var r = st();
				let i;
				M(() => i = n(r, 1, "reaction-compose-icon svg-icon svelte-kvh7jt", null, i, { failed: j(d) })), l(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var g = k(h, 2), _ = (e) => {
		var t = ct(), n = N(t, !0);
		M((e) => v(n, e), [() => a()("reaction.targetFailed")]), l(e, t);
	};
	y(g, (e) => {
		j(d) && e(_);
	}), l(e, p), r(), s();
}
var ft = c("<div class=\"reply-icon svg-icon\" aria-hidden=\"true\"></div>"), pt = c("<span class=\"count-kind-icon svg-icon svelte-120z4bl\" aria-hidden=\"true\"></span>"), mt = c("<div class=\"quote-icon svg-icon\" aria-hidden=\"true\"></div>"), ht = c("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell svelte-120z4bl\"><div class=\"post-preview-reply-button-slot\"><!></div> <div class=\"post-preview-footer-replies-slot svelte-120z4bl\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"><!></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell svelte-120z4bl\"><!> <div class=\"post-preview-footer-reaction-slot svelte-120z4bl\"><!></div></div></div>"), gt = {
	hash: "svelte-120z4bl",
	code: ".count-kind-icon.svelte-120z4bl {display:none;align-self:center;justify-self:center;inline-size:18px;block-size:18px;--svg: var(--text-muted);pointer-events:none;}.post-preview-reply-action-cell.svelte-120z4bl:has(.post-preview-footer-replies-slot:where(.svelte-120z4bl) > .post-preview-replies-badge-button)\n        .count-kind-icon:where(.svelte-120z4bl),\n    .post-preview-reaction-action-cell.svelte-120z4bl:has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button)\n        .count-kind-icon:where(.svelte-120z4bl) {display:block;}.post-preview-reaction-action-cell.svelte-120z4bl:has(> .count-kind-icon:where(.svelte-120z4bl)):has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button) {display:grid;grid-template-columns:minmax(0, 36px) 36px;}"
};
function _t(e, n) {
	m(n, !0), u(e, gt);
	let a = () => z(Y, "$_", c), [c, d] = P(), f = R(n, "onReactionPost", 3, void 0), p = R(n, "onReplyPost", 3, void 0), g = R(n, "onQuotePost", 3, void 0), _ = R(n, "replyExtras", 3, void 0), v = R(n, "reactionExtras", 3, void 0), b = t(() => ve.value.type === "npub"), x = et("icons/chat_bubble_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), S = et("icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), C = t(() => n.post.deletedAt === void 0 && (n.post.kind !== 42 || !!n.resolvedChannelEventId || !!K(n.post).channelEventId));
	var w = ht(), T = D(w), E = D(T), O = D(E), A = (e) => {
		{
			let r = t(() => a()("replyQuote.reply_label")), i = t(() => a()("replyQuote.reply_label"));
			ot(e, {
				type: "button",
				className: "post-preview-action-button post-history-action-button",
				get ariaLabel() {
					return j(r);
				},
				contentLayout: "icon",
				shape: "circle",
				onClick: () => p()?.(n.post),
				get tooltipContent() {
					return j(i);
				},
				children: (e, t) => {
					var n = ft();
					l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	}, N = (e) => {
		var t = pt();
		let n;
		M(() => n = i(t, "", n, { "mask-image": `url("${x}")` })), l(e, t);
	};
	y(O, (e) => {
		p() && j(C) ? e(A) : j(b) && _() && e(N, 1);
	}), h(E);
	var F = k(E, 2), I = D(F);
	s(I, () => _() ?? o), h(F), h(T);
	var L = k(T, 2), ee = D(L), B = (e) => {
		{
			let r = t(() => a()("replyQuote.quote_label")), i = t(() => a()("replyQuote.quote_label"));
			ot(e, {
				type: "button",
				className: "post-preview-action-button post-history-action-button",
				get ariaLabel() {
					return j(r);
				},
				contentLayout: "icon",
				shape: "circle",
				onClick: () => g()?.(n.post),
				get tooltipContent() {
					return j(i);
				},
				children: (e, t) => {
					var n = mt();
					l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	y(ee, (e) => {
		g() && j(C) && e(B);
	}), h(L);
	var V = k(L, 2), H = D(V), U = (e) => {
		dt(e, { onReact: () => f()(n.post) });
	}, W = t(() => f() && n.post.deletedAt === void 0 && $e(n.post.kind)), G = (e) => {
		var t = pt();
		let n;
		M(() => n = i(t, "", n, { "mask-image": `url("${S}")` })), l(e, t);
	};
	y(H, (e) => {
		j(W) ? e(U) : j(b) && v() && e(G, 1);
	});
	var q = k(H, 2), J = D(q);
	s(J, () => v() ?? o), h(q), h(V), h(w), l(e, w), r(), d();
}
var vt = c("<div class=\"repost-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), yt = {
	hash: "svelte-1s9x7c7",
	code: ".repost-icon {mask-image:var(--ehagaki-icon-7265706f73742e737667);}"
};
function bt(e, t) {
	m(t, !0), u(e, yt);
	let n = () => z(Y, "$_", i), [i, o] = P(), s = R(t, "pending", 3, !1);
	var c = L(), d = I(c);
	a(d, () => Le, (e, r) => {
		r(e, {
			class: "menu-action-button",
			get disabled() {
				return s();
			},
			get onSelect() {
				return t.onSelect;
			},
			children: (e, t) => {
				var r = vt(), i = k(I(r), 2), a = N(i, !0);
				M((e) => v(a, e), [() => n()(s() ? "repost.sending" : "repost.action")]), l(e, r);
			},
			$$slots: { default: !0 }
		});
	}), l(e, c), r(), o();
}
var xt = c("<div class=\"repost-save-feedback svelte-rif0a0\" role=\"status\"><span> </span> <!></div>"), St = c("<div class=\"repost-message svelte-rif0a0\"> </div>"), Ct = c("<!> <!>", 1), wt = {
	hash: "svelte-rif0a0",
	code: ".repost-message.svelte-rif0a0 {white-space:normal;overflow-wrap:anywhere;}.repost-save-feedback.svelte-rif0a0 {display:flex;flex:0 0 auto;flex-wrap:wrap;align-items:center;gap:8px;min-width:0;width:100%;padding:8px 12px;box-sizing:border-box;}.repost-save-feedback.svelte-rif0a0 .repost-retry-save {height:auto;min-height:44px;padding:8px 12px;}"
};
function Tt(e, n) {
	m(n, !0), u(e, wt);
	let i = () => z(Y, "$_", a), [a, o] = P(), s = R(n, "saveFailure", 3, null), c = R(n, "pending", 3, !1), d = R(n, "anchor", 3, null), p = R(n, "anchorRightOffset", 3, 0), g = w(!1), _ = w(!1), x = w(null), S = t(() => s() ?? (n.result?.retryInput ? n.result : null));
	B(() => {
		if (V(g, c() || !!n.result && n.result !== j(x) && n.result.error !== "repost_stale" && !ne(n.result.error), !0), c() || !n.result || n.result.retryInput) return;
		let e = setTimeout(() => {
			V(g, !1);
		}, 4e3);
		return () => clearTimeout(e);
	});
	let C = t(() => c() ? "repost.sending" : n.result?.success ? n.result.historySaved === !1 ? "repost.saveFailed" : "repost.sent" : n.result?.error === "repost_relay_missing" ? "repost.relayMissing" : "repost.failed");
	async function T() {
		if (!j(S) || !n.onRetrySave || j(_)) return;
		let e = j(S);
		V(_, !0);
		try {
			await n.onRetrySave(e) && (V(x, e), n.result === e && V(g, !1));
		} finally {
			V(_, !1);
		}
	}
	var E = Ct(), O = I(E), A = (e) => {
		var n = xt(), r = D(n), a = N(r, !0), o = k(r, 2);
		{
			let e = t(() => c() || j(_));
			$(o, {
				className: "repost-retry-save",
				variant: "default",
				shape: "rounded",
				get disabled() {
					return j(e);
				},
				onClick: () => void T(),
				children: (e, t) => {
					f();
					var n = b();
					M((e) => v(n, e), [() => i()("repost.retrySave")]), l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		h(n), M((e) => v(a, e), [() => i()("repost.saveFailed")]), l(e, n);
	};
	y(O, (e) => {
		j(S) && j(S) !== j(x) && n.onRetrySave && e(A);
	});
	var F = k(O, 2);
	{
		let e = t(() => j(g) && (c() || !n.result?.retryInput)), r = t(() => d() ? "anchor-bottom-right" : "top-right");
		ke(F, {
			get show() {
				return j(e);
			},
			get variant() {
				return j(r);
			},
			get anchor() {
				return d();
			},
			get anchorRightOffset() {
				return p();
			},
			children: (e, t) => {
				var n = St(), r = N(n, !0);
				M((e) => v(r, e), [() => i()(j(C))]), l(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	l(e, E), r(), o();
}
var Et = c("<div class=\"more-icon svg-icon\"></div>"), Dt = c("<!> <!>", 1), Ot = c("<div class=\"post-history-menu-timestamp\"> </div> <!>", 1), kt = c("<div class=\"post-history-menu-body\"><!> <!></div>"), At = c("<button><div class=\"more-icon svg-icon\"></div></button>"), jt = c("<button type=\"button\" aria-haspopup=\"menu\"><div class=\"more-icon svg-icon\"></div></button>"), Mt = {
	hash: "svelte-ea4c9b",
	code: ".post-history-menu-trigger {aspect-ratio:1;border-radius:50%;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-history-menu-trigger .more-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);--svg: currentColor;}.post-history-menu-trigger.post-history-heading-menu-trigger {min-height:50px;padding:0;border-radius:0;--btn-bg: var(--dialog-bg);background-color:var(--dialog-bg);color:var(--text-muted);}\n            .post-history-menu-trigger.post-history-heading-menu-trigger\n                .more-icon\n         {width:28px;height:28px;}.post-history-menu-content {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:10px;box-shadow:0 8px 24px rgba(0, 0, 0, 0.16);padding:8px;min-width:180px;z-index:102;outline:none;--post-history-menu-action-hover-bg: light-dark(\n            color-mix(in srgb, var(--dialog-bg), black 6%),\n            color-mix(in srgb, var(--dialog-bg), white 10%)\n        );--post-history-menu-action-hover-color: light-dark(\n            color-mix(in srgb, var(--text), black 6%),\n            color-mix(in srgb, var(--text), white 10%)\n        );--post-history-menu-action-danger-hover-bg: color-mix(\n            in srgb,\n            var(--dialog-bg),\n            var(--danger) 12%\n        );}.post-history-menu-body {display:flex;flex-direction:column;align-items:stretch;gap:2px;}.post-history-menu-timestamp {width:fit-content;margin-inline:auto;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;white-space:nowrap;}.post-history-menu-content[data-state=\"open\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-in 150ms ease-out;}.post-history-menu-content[data-state=\"closed\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-out 100ms ease-in;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-menu-content[data-state=\"open\"],\n        .post-history-menu-content[data-state=\"closed\"] {\n            animation: none;}\n    }.post-history-menu-content .post-history-menu-separator {height:1px;margin:4px 0;background:var(--border-hr);}.post-history-menu-content .menu-action-button {display:flex;align-items:center;justify-content:flex-start;gap:10px;width:100%;min-height:44px;padding:10px 12px;border:none;border-radius:6px;background-color:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer;}.post-history-menu-content .menu-action-button-danger {color:var(--danger);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button[data-highlighted]:not([data-disabled])\n         {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button-danger[data-highlighted]:not(\n                    [data-disabled]\n                )\n         {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-history-menu-content\n                    .menu-action-button:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n                .post-history-menu-content\n                    .menu-action-button-danger:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n    }.post-history-menu-content .menu-action-button[data-disabled] {opacity:0.55;cursor:not-allowed;}.post-history-menu-content .menu-action-button .svg-icon {display:inline-flex;align-items:center;justify-content:center;--icon-size: 20px;}\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-in {\n        from {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n        to {\n            opacity: 1;\n            translate: 0 0;\n        }\n    }\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-out {\n        from {\n            opacity: 1;\n            translate: 0 0;\n        }\n        to {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n    }"
};
function Nt(i, c) {
	m(c, !0), u(i, Mt);
	let d = R(c, "open", 3, !1), g = R(c, "onOpenChange", 3, void 0), _ = R(c, "triggerClassName", 3, ""), x = R(c, "align", 3, "start"), O = R(c, "timestamp", 3, void 0), A = R(c, "items", 3, void 0), P = R(c, "tooltipContent", 3, void 0), F = R(c, "enableTooltip", 3, !1), z = R(c, "lazy", 3, !1), ee = R(c, "restoreFocusOnClose", 3, !1), G = W().overlayTarget, K = w(!1), q = w(!1), J = w(!1), Y = w(null), te = t(() => !z() || j(K) || d()), X = w(null), Z = rt(() => j(X)), Q = t(() => F() && !!P()), ne = !1;
	B(() => {
		d() !== ne && (ne = d(), V(q, d()), d() && V(J, !1));
	});
	function re(e) {
		V(q, e, !0), e && V(J, !1), g()?.(e);
	}
	function ie() {
		return j(J) && !j(q);
	}
	function ae(e) {
		V(J, e && !j(q), !0);
	}
	async function oe(e, t) {
		typeof t == "function" && t(e);
		let n = typeof g() == "function";
		V(J, !1), V(K, !0), await C(), n && (V(q, !0), V(J, !1), g()(!0)), j(Y) && (j(Y).focus({ preventScroll: !0 }), n || j(Y).click());
	}
	function se(e) {
		e.key === "ArrowDown" && (e.preventDefault(), oe(e));
	}
	var ce = L(), le = I(ce), ue = (e) => {
		var n = L(), r = I(n);
		a(r, () => Be, (e, n) => {
			n(e, {
				get open() {
					return j(q);
				},
				onOpenChange: re,
				children: (e, n) => {
					var r = Dt(), i = I(r), u = (e) => {
						var n = L(), r = I(n);
						a(r, () => Ae, (e, n) => {
							n(e, {
								children: (e, n) => {
									var r = L(), i = I(r), o = ie, s = ae;
									a(i, () => Ne, (e, n) => {
										n(e, {
											get open() {
												return o();
											},
											set open(e) {
												s(e);
											},
											delayDuration: 500,
											get disabled() {
												return j(q);
											},
											children: (e, n) => {
												var r = Dt(), i = I(r);
												{
													let e = (e, n) => {
														let r = () => (n?.()).props, i = t(() => {
															let { onclick: e, ...t } = r();
															return {
																tooltipOnclick: e,
																restProps: t
															};
														});
														var o = L(), s = I(o);
														{
															let e = t(() => `menu-trigger post-history-menu-trigger ${_()} ${j(q) ? "is-open" : ""}`.trim());
															a(s, () => Ve, (t, n) => {
																n(t, S({
																	get class() {
																		return j(e);
																	},
																	get "aria-label"() {
																		return c.triggerAriaLabel;
																	}
																}, () => j(i).restProps, {
																	onclick: (e) => {
																		typeof j(i).tooltipOnclick == "function" && j(i).tooltipOnclick(e);
																	},
																	get ref() {
																		return j(Y);
																	},
																	set ref(e) {
																		V(Y, e, !0);
																	},
																	children: (e, t) => {
																		var n = Et();
																		l(e, n);
																	},
																	$$slots: { default: !0 }
																}));
															});
														}
														l(e, o);
													};
													a(i, () => Me, (t, n) => {
														n(t, {
															child: e,
															$$slots: { child: !0 }
														});
													});
												}
												var o = k(i, 2);
												a(o, () => Ie, (e, t) => {
													t(e, {
														get to() {
															return G;
														},
														children: (e, t) => {
															var n = L(), r = I(n);
															a(r, () => je, (e, t) => {
																t(e, {
																	sideOffset: 8,
																	class: "tooltip-content post-preview-tooltip-content",
																	children: (e, t) => {
																		f();
																		var n = b();
																		M(() => v(n, P())), l(e, n);
																	},
																	$$slots: { default: !0 }
																});
															}), l(e, n);
														},
														$$slots: { default: !0 }
													});
												}), l(e, r);
											},
											$$slots: { default: !0 }
										});
									}), l(e, r);
								},
								$$slots: { default: !0 }
							});
						}), l(e, n);
					}, d = (e) => {
						var n = L(), r = I(n);
						{
							let e = t(() => `menu-trigger post-history-menu-trigger ${_()} ${j(q) ? "is-open" : ""}`.trim());
							a(r, () => Ve, (t, n) => {
								n(t, {
									get class() {
										return j(e);
									},
									get "aria-label"() {
										return c.triggerAriaLabel;
									},
									get ref() {
										return j(Y);
									},
									set ref(e) {
										V(Y, e, !0);
									},
									children: (e, t) => {
										var n = Et();
										l(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						l(e, n);
					};
					y(i, (e) => {
						F() && P() ? e(u) : e(d, -1);
					});
					var p = k(i, 2);
					a(p, () => Ie, (e, t) => {
						t(e, {
							get to() {
								return G;
							},
							children: (e, t) => {
								var n = L(), r = I(n);
								a(r, () => ze, (e, t) => {
									t(e, {
										side: "bottom",
										get align() {
											return x();
										},
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => {
											e.preventDefault(), ee() && j(Y)?.focus({ preventScroll: !0 });
										},
										children: (e, t) => {
											var n = kt(), r = D(n), i = (e) => {
												var t = Ot(), n = I(t), r = N(n, !0), i = k(n, 2);
												a(i, () => Re, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), M(() => v(r, O())), l(e, t);
											};
											y(r, (e) => {
												O() && e(i);
											});
											var c = k(r, 2);
											s(c, () => A() ?? o), h(n), l(e, n);
										},
										$$slots: { default: !0 }
									});
								}), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}), l(e, r);
				},
				$$slots: { default: !0 }
			});
		}), l(e, n);
	}, de = (e) => {
		var n = L(), r = I(n);
		a(r, () => Ae, (e, n) => {
			n(e, {
				children: (e, n) => {
					var r = L(), i = I(r), o = ie, s = ae;
					a(i, () => Ne, (e, n) => {
						n(e, {
							get open() {
								return o();
							},
							set open(e) {
								s(e);
							},
							delayDuration: 500,
							get disabled() {
								return j(q);
							},
							children: (e, n) => {
								var r = Dt(), i = I(r);
								{
									let e = (e, n) => {
										let r = () => (n?.()).props, i = t(() => {
											let { onclick: e, ...t } = r();
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										var a = At(), o = (e) => void oe(e, j(i).tooltipOnclick);
										U(a, (e) => ({
											type: "button",
											class: e,
											"aria-label": c.triggerAriaLabel,
											"aria-haspopup": "menu",
											"aria-expanded": j(q),
											...j(i).restProps,
											onclick: o,
											onkeydown: se
										}), [() => `menu-trigger post-history-menu-trigger ${_()}`.trim()]), E(a, (e) => V(X, e), () => j(X)), l(e, a);
									};
									a(i, () => Me, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var o = k(i, 2);
								a(o, () => Ie, (e, t) => {
									t(e, {
										get to() {
											return G;
										},
										children: (e, t) => {
											var n = L(), r = I(n);
											a(r, () => je, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														f();
														var n = b();
														M(() => v(n, P())), l(e, n);
													},
													$$slots: { default: !0 }
												});
											}), l(e, n);
										},
										$$slots: { default: !0 }
									});
								}), l(e, r);
							},
							$$slots: { default: !0 }
						});
					}), l(e, r);
				},
				$$slots: { default: !0 }
			});
		}), l(e, n);
	}, fe = (t) => {
		var r = jt();
		E(r, (e) => V(X, e), () => j(X)), M((e) => {
			n(r, 1, e), H(r, "aria-label", c.triggerAriaLabel), H(r, "aria-expanded", j(q));
		}, [() => p(`menu-trigger post-history-menu-trigger ${_()}`.trim())]), e("click", r, (e) => void oe(e)), e("keydown", r, se), T("pointerenter", r, function(...e) {
			(j(Q) ? Z.onpointerenter : void 0)?.apply(this, e);
		}), e("pointerdown", r, function(...e) {
			(j(Q) ? Z.onpointerdown : void 0)?.apply(this, e);
		}), T("focus", r, function(...e) {
			(j(Q) ? Z.onfocus : void 0)?.apply(this, e);
		}), l(t, r);
	};
	y(le, (e) => {
		j(te) ? e(ue) : j(Q) && Z.active ? e(de, 1) : e(fe, -1);
	}), l(i, ce), r();
}
g([
	"click",
	"keydown",
	"pointerdown"
]);
var Pt = {
	totalCount: 0,
	groups: []
};
function Ft(e) {
	if (!Ye(e.content)) return;
	let t = Xe(e.content);
	if (t) return Ze(e.tags ?? []).get(t)?.url;
}
function It(e) {
	let t = e.trim();
	return t ? Ye(t) ? t : Je(t) : "+";
}
function Lt(e, t) {
	return e ? e instanceof Map ? e.get(t) ?? null : e[t] ?? null : null;
}
function Rt(e) {
	try {
		return ce(le(e), 9, 4);
	} catch {
		return e.slice(0, 12);
	}
}
function zt(e) {
	return e.profile?.displayName?.trim() || e.profile?.name?.trim() || Rt(e.pubkey);
}
async function Bt(e, t = Fe) {
	return e ? t.getReactionRecords(e) : [];
}
function Vt(e, t) {
	if (e.length === 0) return Pt;
	let n = [], r = /* @__PURE__ */ new Map(), i = 0;
	for (let a of e) {
		if (a.kind !== 7) continue;
		i += 1;
		let e = It(a.content);
		if (!e) continue;
		let o = {
			eventId: a.eventId,
			pubkey: a.authorPubkey,
			profile: Lt(t, a.authorPubkey),
			createdAt: a.createdAt
		}, s = r.get(e), c = Ft(a);
		if (s === void 0) {
			r.set(e, n.length), n.push({
				content: e,
				count: 1,
				...c ? { emojiUrl: c } : {},
				reactors: [o]
			});
			continue;
		}
		let l = n[s], u = l.emojiUrl ?? c;
		n[s] = {
			...l,
			count: l.count + 1,
			...u ? { emojiUrl: u } : {},
			reactors: [...l.reactors, o]
		};
	}
	return i === 0 ? Pt : {
		totalCount: i,
		groups: n
	};
}
var Ht = c("<div class=\"favorite-icon svg-icon post-preview-reaction-symbol\" aria-hidden=\"true\"></div>"), Ut = c("<span class=\"post-preview-reaction-emoji-slot post-preview-reaction-emoji-failed\" role=\"img\" tabindex=\"0\"> </span>"), Wt = c("<img class=\"post-preview-reaction-emoji\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), Gt = c("<span class=\"post-preview-reaction-emoji-placeholder\" aria-hidden=\"true\"></span>"), Kt = c("<span class=\"post-preview-reaction-emoji-slot\"><!></span>"), qt = c("<span class=\"post-preview-reaction-content\"> </span>"), Jt = c("<span class=\"post-preview-reaction-count\"> </span>"), Yt = c("<span class=\"single-actor-name svelte-j0ansb\"> </span>"), Xt = c("<div class=\"post-preview-reaction-summary svelte-j0ansb\"><!> <!></div> <div class=\"post-preview-reaction-actors svelte-j0ansb\"></div> <!>", 1), Zt = c("<div></div>"), Qt = {
	hash: "svelte-j0ansb",
	code: ".selectable.svelte-j0ansb {font:inherit;text-align:start;max-width:100%;min-width:0;}.has-named-actor.svelte-j0ansb {min-width:0;max-width:100%;}.selectable.svelte-j0ansb .post-preview-reaction-summary:where(.svelte-j0ansb),\n    .selectable.svelte-j0ansb .post-preview-reaction-actors:where(.svelte-j0ansb) {flex-shrink:0;}.single-actor-name.svelte-j0ansb {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.actor-selectable.svelte-j0ansb {padding:0;min-height:0;border:0;background:transparent;color:inherit;}.post-preview-reactions-panel {display:flex;flex-wrap:wrap;gap:4px;padding:0 16px;}.post-preview-reaction-chip {display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:4px 8px;border-radius:18px;background:color-mix(in srgb, var(--btn-bg), transparent 40%);color:var(--text);}.post-preview-reaction-summary {display:inline-flex;align-items:center;justify-content:center;gap:4px;row-gap:4px;flex-wrap:wrap;}.post-preview-reaction-content {font-size:20px;line-height:1;}.post-preview-reaction-count {font-size:1rem;line-height:1;color:var(--text-muted);}.post-preview-reaction-emoji-slot {display:inline-grid;margin:0;padding:0;}.post-preview-reaction-emoji,\n    .post-preview-reaction-emoji-placeholder {width:100%;height:100%;}.post-preview-reaction-emoji {display:block;margin:0;padding:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}.post-preview-reaction-emoji-placeholder {display:block;border-radius:4px;background:rgba(127, 127, 127, 0.18);}.post-preview-reaction-emoji-failed {display:inline-grid;place-items:center;overflow:hidden;border-radius:4px;background:rgba(127, 127, 127, 0.18);font-size:0.45em;line-height:1;white-space:nowrap;cursor:help;}.post-preview-reaction-actors {display:inline-flex;flex-wrap:wrap;gap:2px;align-items:center;}.post-preview-reaction-actor {display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:999px;overflow:hidden;flex:0 0 auto;}.post-preview-reaction-avatar,\n    .post-preview-reaction-avatar-image,\n    .post-preview-reaction-avatar-fallback {width:100%;height:100%;}.post-preview-reaction-avatar-image {object-fit:cover;}.post-preview-reaction-symbol {width:18px;height:18px;background-color:rgb(249, 24, 128);mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function $t(e, a) {
	m(a, !0), u(e, Qt);
	let o = R(a, "emojiLoadStateByUrl", 19, () => ({})), s = R(a, "emojiImageMetaByUrl", 19, () => ({})), c = R(a, "showCount", 3, !0), f = R(a, "showSingleCount", 3, !1), p = R(a, "showSingleActorName", 3, !1);
	function g(e) {
		let t = s()[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 18 * t : 18}px;height:18px;vertical-align:bottom;`;
	}
	var b = L(), S = I(b), C = (e) => {
		var r = Zt();
		let s;
		_(r, 21, () => a.readModel.groups, (e) => e.content, (e, n) => {
			let r = t(() => j(n).reactors.length === 1 ? j(n).reactors[0] : null);
			var s = L(), u = I(s);
			d(u, () => a.onSelectActor && j(r) ? "button" : "div", !1, (e, s) => {
				U(e, (e, t) => ({
					type: a.onSelectActor && j(r) ? "button" : void 0,
					role: a.onSelectActor && j(r) ? "button" : void 0,
					"data-notification-event": j(r)?.eventId,
					class: "post-preview-reaction-chip",
					title: e,
					"aria-label": t,
					onclick: a.onSelectActor && j(r) ? () => a.onSelectActor?.(j(r).eventId) : void 0,
					[x]: { selectable: !!a.onSelectActor && !!j(r) }
				}), [() => j(r) ? zt(j(r)) : void 0, () => a.onSelectActor && j(r) ? zt(j(r)) : void 0], void 0, void 0, "svelte-j0ansb");
				var u = Xt(), m = I(u), b = D(m), S = (e) => {
					var t = Ht();
					l(e, t);
				}, C = t(() => Pe(j(n).content)), w = (e) => {
					var t = L(), r = I(t), a = (e) => {
						var t = Ut(), r = N(t, !0);
						M((e) => {
							i(t, e), H(t, "aria-label", j(n).content), H(t, "title", j(n).content), v(r, j(n).content);
						}, [() => g(j(n).emojiUrl)]), l(e, t);
					}, s = (e) => {
						var t = Kt(), r = D(t), a = (e) => {
							var t = Wt();
							M(() => {
								H(t, "src", j(n).emojiUrl), H(t, "alt", j(n).content), H(t, "title", j(n).content);
							}), l(e, t);
						}, s = (e) => {
							var t = Gt();
							l(e, t);
						};
						y(r, (e) => {
							o()[j(n).emojiUrl] === "ready" ? e(a) : e(s, -1);
						}), h(t), M((e) => i(t, e), [() => g(j(n).emojiUrl)]), l(e, t);
					};
					y(r, (e) => {
						o()[j(n).emojiUrl] === "failed" ? e(a) : e(s, -1);
					}), l(e, t);
				}, T = (e) => {
					var t = qt(), r = N(t, !0);
					M(() => v(r, j(n).content)), l(e, t);
				};
				y(b, (e) => {
					j(C) ? e(S) : j(n).emojiUrl ? e(w, 1) : e(T, -1);
				});
				var E = k(b, 2), O = (e) => {
					var t = Jt(), r = N(t, !0);
					M(() => v(r, j(n).count)), l(e, t);
				};
				y(E, (e) => {
					c() && (f() || j(n).count > 1) && e(O);
				}), h(m);
				var A = k(m, 2);
				_(A, 21, () => j(n).reactors, (e) => e.eventId, (e, n) => {
					let i = t(() => zt(j(n)));
					var o = L(), s = I(o);
					d(s, () => a.onSelectActor && !j(r) ? "button" : "span", !1, (e, o) => {
						U(e, () => ({
							type: a.onSelectActor && !j(r) ? "button" : void 0,
							role: a.onSelectActor && !j(r) ? "button" : void 0,
							"data-notification-event": j(n).eventId,
							class: "post-preview-reaction-actor",
							title: j(i),
							"aria-label": j(i),
							onclick: a.onSelectActor && !j(r) ? () => a.onSelectActor?.(j(n).eventId) : void 0,
							[x]: { "actor-selectable": !!a.onSelectActor && !j(r) }
						}), void 0, void 0, void 0, "svelte-j0ansb");
						{
							let e = t(() => j(n).profile?.displayName), r = t(() => j(n).profile?.name), a = t(() => j(n).profile?.picture || "");
							He(o, {
								get pubkeyHex() {
									return j(n).pubkey;
								},
								get displayName() {
									return j(e);
								},
								get name() {
									return j(r);
								},
								get src() {
									return j(a);
								},
								get alt() {
									return j(i);
								},
								rootClassName: "post-preview-reaction-avatar",
								imageClassName: "post-preview-reaction-avatar-image",
								fallbackClassName: "post-preview-reaction-avatar-fallback",
								get fallbackAriaLabel() {
									return j(i);
								},
								fallbackDelayMs: 0
							});
						}
					}), l(e, o);
				}), h(A);
				var P = k(A, 2), F = (e) => {
					var t = Yt(), n = N(t, !0);
					M((e, r) => {
						H(t, "title", e), v(n, r);
					}, [() => zt(j(r)), () => zt(j(r))]), l(e, t);
				};
				y(P, (e) => {
					j(r) && p() && e(F);
				}), l(s, u);
			}), l(e, s);
		}), h(r), M(() => s = n(r, 1, "post-preview-reactions-panel svelte-j0ansb", null, s, { "has-named-actor": p() })), l(e, r);
	};
	y(S, (e) => {
		a.readModel.totalCount > 0 && e(C);
	}), l(e, b), r();
}
var en = c("<div class=\"xmark-icon svg-icon svelte-10wau4w\"></div>"), tn = c("<!> <!>", 1), nn = c("<pre class=\"raw-json-content svelte-10wau4w\"><code> </code></pre>"), rn = c("<!> <!> <!>", 1), an = c("<div class=\"raw-json-heading svelte-10wau4w\"><h2 class=\"svelte-10wau4w\"> </h2></div> <!>", 1), on = {
	hash: "svelte-10wau4w",
	code: ".xmark-icon.svelte-10wau4w {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-raw-json-dialog .dialog-content {padding:8px;}.post-history-raw-json-dialog--tabs {height:min(80svh, 720px);max-height:calc(100svh - 24px);}.post-history-raw-json-dialog--tabs .dialog-content {flex:1 1 0;min-height:0;max-height:none;overflow:hidden;box-sizing:border-box;align-items:stretch;}.raw-json-heading.svelte-10wau4w {width:100%;flex:0 0 auto;}.raw-json-heading.svelte-10wau4w h2:where(.svelte-10wau4w) {margin:0;font-size:1.1rem;}.raw-json-tabs {display:flex;width:100%;box-sizing:border-box;gap:4px;margin-top:8px;border-bottom:1px solid var(--border-hr);}.raw-json-tabs-root,\n    .raw-json-panel {width:100%;min-width:0;}.raw-json-tabs-root {display:flex;flex:1 1 0;flex-direction:column;min-height:0;overflow:hidden;}.raw-json-panel[data-state=\"active\"] {display:flex;flex:1 1 0;min-height:0;overflow:hidden;}.post-history-raw-json-dialog--tabs .raw-json-content {flex:1 1 0;min-height:0;height:auto;}.raw-json-tabs button {border:0;border-bottom:2px solid transparent;padding:6px 10px;background:transparent;color:var(--text);font:inherit;cursor:pointer;}.raw-json-tabs button[data-state=\"active\"] {border-bottom-color:var(--accent-color);}.raw-json-content.svelte-10wau4w {width:100%;min-width:0;box-sizing:border-box;height:100%;margin:10px 0 0;padding:8px;overflow:auto;border:1px solid var(--border-hr);border-radius:8px;background:color-mix(in srgb, var(--dialog-bg), var(--text) 4%);color:var(--text);font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,\n            \"Liberation Mono\", monospace;font-size:0.82rem;line-height:1.45;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;}.post-history-raw-json-dialog {max-width:min(760px, calc(100% - 10px));}"
};
function sn(e, n) {
	m(n, !0), u(e, on);
	let i = () => z(Y, "$_", o), [o, s] = P(), c = R(n, "open", 15, !1), d = R(n, "resetKey", 3, 0), p = R(n, "loadPayloadEvent", 3, void 0), g = R(n, "observePayloadStatus", 3, void 0), _ = R(n, "onOpenChange", 3, void 0), x = w("structure"), C = w(void 0), T, E, O = 0, A = -1, F = t(() => me(n.rawEvent) && pe(n.rawEvent) ? n.rawEvent : null), U = t(() => p() !== void 0 && j(F) !== null), W = t(() => JSON.stringify(n.rawEvent, null, 2) ?? ""), G = t(() => j(C) ? JSON.stringify(j(C), null, 2) ?? "" : "");
	function K() {
		O += 1, T?.abort(), T = void 0, E?.(), E = void 0, V(x, "structure"), V(C, void 0);
	}
	ee(K), B(() => {
		let e = d();
		e !== A && K(), A = e;
	});
	async function q(e) {
		if (V(x, e, !0), e !== "payload" || j(C) !== void 0 || !j(F) || !p()) return;
		let t = new AbortController();
		T?.abort(), T = t;
		let n = ++O, r = j(F).id;
		E?.(), E = g()?.(j(F), (e) => {
			(e === "deleted" || e === "invalid") && c() && j(F)?.id === r && V(C, null);
		});
		try {
			let e = await p()(j(F), t.signal);
			!t.signal.aborted && n === O && V(C, e, !0);
		} catch {
			!t.signal.aborted && n === O && V(C, null);
		} finally {
			n === O && (T = void 0);
		}
	}
	function J(e) {
		e || (K(), _()?.(!1));
	}
	{
		let n = (e) => {
			var n = L(), r = I(n);
			{
				let e = (e, n) => {
					let r = () => (n?.()).props;
					{
						let n = t(() => i()("global.close"));
						$(e, S(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return j(n);
							},
							children: (e, t) => {
								var n = en();
								M((e) => H(n, "aria-label", e), [() => i()("global.close")]), l(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				a(r, () => Ue, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			l(e, n);
		}, r = t(() => i()("postHistory.rawJsonTitle")), o = t(() => i()("postHistory.rawJsonDescription")), s = t(() => j(U) ? "post-history-raw-json-dialog post-history-raw-json-dialog--tabs" : "post-history-raw-json-dialog");
		tt(e, {
			onOpenChange: J,
			get title() {
				return j(r);
			},
			get description() {
				return j(o);
			},
			get contentClass() {
				return j(s);
			},
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return c();
			},
			set open(e) {
				c(e);
			},
			footer: n,
			children: (e, t) => {
				var n = an(), r = I(n), o = D(r), s = N(o, !0);
				h(r);
				var c = k(r, 2), u = (e) => {
					var t = L(), n = I(t);
					a(n, () => We, (e, t) => {
						t(e, {
							get value() {
								return j(x);
							},
							onValueChange: (e) => void q(e),
							class: "raw-json-tabs-root",
							children: (e, t) => {
								var n = rn(), r = I(n);
								a(r, () => Ge, (e, t) => {
									t(e, {
										class: "raw-json-tabs",
										children: (e, t) => {
											var n = tn(), r = I(n);
											a(r, () => qe, (e, t) => {
												t(e, {
													value: "structure",
													children: (e, t) => {
														f();
														var n = b("Structure");
														l(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var i = k(r, 2);
											a(i, () => qe, (e, t) => {
												t(e, {
													value: "payload",
													children: (e, t) => {
														f();
														var n = b("Payload");
														l(e, n);
													},
													$$slots: { default: !0 }
												});
											}), l(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var i = k(r, 2);
								a(i, () => Ke, (e, t) => {
									t(e, {
										value: "structure",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = nn(), r = D(n), i = N(r, !0);
											h(n), M(() => v(i, j(W))), l(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var o = k(i, 2);
								a(o, () => Ke, (e, t) => {
									t(e, {
										value: "payload",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = nn(), r = D(n), i = N(r, !0);
											h(n), M(() => v(i, j(G))), l(e, n);
										},
										$$slots: { default: !0 }
									});
								}), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}), l(e, t);
				}, d = (e) => {
					var t = nn(), n = D(t), r = N(n, !0);
					h(t), M(() => v(r, j(W))), l(e, t);
				};
				y(c, (e) => {
					j(U) ? e(u) : e(d, -1);
				}), M((e) => v(s, e), [() => i()("postHistory.rawJsonTitle")]), l(e, n);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	r(), s();
}
var cn = c("<div><!></div>"), ln = {
	hash: "svelte-1yd56n0",
	code: ".post-preview-toggle-row.svelte-1yd56n0 {display:flex;&.post-preview-toggle-hidden {visibility:hidden;pointer-events:none;}&.post-preview-toggle-overlay {position:absolute;inset-inline-end:0;inset-block-end:0;z-index:1;padding-inline-start:12px;background:linear-gradient(90deg, transparent, var(--dialog-bg) 18%);}&.post-preview-toggle-flow {position:static;align-self:flex-end;padding:0;background:none;}.ehagaki-app-root & button.post-preview-toggle-button,\n        .ehagaki-app-root & button.post-preview-toggle-button:hover {color:var(--text-muted);font-size:0.875rem;font-weight:normal;min-height:24px;padding:0;background:transparent;}\n\n        @media (hover: hover) and (pointer: fine) {.ehagaki-app-root & button.post-preview-toggle-button:hover {text-decoration:underline;}\n        }}"
};
function un(e, i) {
	m(i, !0), u(e, ln);
	let a = () => z(Y, "$_", o), [o, s] = P(), c = R(i, "visible", 3, !0), d = R(i, "placement", 3, "inline");
	var p = cn();
	let g;
	var _ = D(p);
	{
		let e = t(() => !c());
		$(_, {
			type: "button",
			class: "post-preview-action-button post-preview-toggle-button",
			get "aria-expanded"() {
				return i.expanded;
			},
			get "aria-controls"() {
				return i.controls;
			},
			get disabled() {
				return j(e);
			},
			get onClick() {
				return i.onToggle;
			},
			children: (e, t) => {
				f();
				var n = b();
				M((e) => v(n, e), [() => i.expanded ? a()("postHistory.collapse") : a()("postHistory.expand")]), l(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	h(p), M(() => g = n(p, 1, "post-preview-toggle-row svelte-1yd56n0", null, g, {
		"post-preview-toggle-overlay": d() === "overlay" && (!i.expanded || !c()),
		"post-preview-toggle-flow": d() === "overlay" && i.expanded && c(),
		"post-preview-toggle-hidden": !c()
	})), l(e, p), r(), s();
}
function dn({ getShow: e, getSessionOpen: t = e, getPosts: n, getContainer: r, maxLines: i = 5 }) {
	let a = w(O({})), o = w(O({})), s = {}, c = null, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), d = !1, f = null, p = 0;
	function m(e) {
		let t = getComputedStyle(e), n = parseFloat(t.lineHeight);
		if (!n || Number.isNaN(n)) {
			let e = parseFloat(t.fontSize);
			return e && !Number.isNaN(e) ? e * 1.5 : 24;
		}
		return n;
	}
	function h(e, t) {
		return s[t] = e, y(t), { destroy() {
			s[t] === e && delete s[t];
		} };
	}
	function g(e) {
		let t = Object.keys(j(a)), n = Object.keys(e);
		t.length === n.length && t.every((t) => j(a)[t] === e[t]) || V(a, e, !0);
	}
	function _() {
		if (!e()) {
			u.clear(), d = !1, g({});
			return;
		}
		let t = n(), r = u, o = d;
		u = /* @__PURE__ */ new Set(), d = !1;
		let c = {}, l;
		for (let e of t) {
			if (e.forceCollapsible) continue;
			if (!o && !r.has(e.eventId)) {
				let t = j(a)[e.eventId];
				t !== void 0 && (c[e.eventId] = t);
				continue;
			}
			let t = s[e.eventId];
			if (!t) continue;
			l ??= m(t);
			let n = l * i, u = t.scrollHeight;
			c[e.eventId] = u > 0 ? u > n + .5 : e.content.split("\n").length > i;
		}
		g(c);
	}
	function v() {
		if (f) return f;
		let e = ++p, t = C().then(() => {
			e === p && (f = null, _());
		});
		return f = t, t;
	}
	function y(e) {
		return e ? u.add(e) : d = !0, v();
	}
	function b() {
		let e = r();
		typeof ResizeObserver < "u" && e && (c || (c = new ResizeObserver(() => {
			y();
		}), c.observe(e)));
	}
	function x() {
		c?.disconnect(), c = null;
	}
	function S() {
		p++, f = null, x(), s = {};
	}
	function T() {
		S(), g({}), V(o, {}, !0), s = {}, l.clear(), u.clear(), d = !1, x();
	}
	function E(e) {
		return j(o)[e.eventId] ?? !1;
	}
	function D(e) {
		V(o, {
			...j(o),
			[e]: !j(o)[e]
		}, !0);
	}
	function k(e) {
		return e.forceCollapsible === !0 || (j(a)[e.eventId] ?? !1);
	}
	return B(() => {
		t() || F(T);
	}), B(() => {
		if (!e()) return;
		let t = n(), r = /* @__PURE__ */ new Map();
		for (let e of t) {
			let t = {
				content: e.content,
				forceCollapsible: e.forceCollapsible
			}, n = l.get(e.eventId);
			(n?.content !== t.content || n.forceCollapsible !== t.forceCollapsible) && u.add(e.eventId), r.set(e.eventId, t);
		}
		l = r, v();
	}), B(() => {
		if (e() && r()) return b(), () => {
			x();
		};
	}), ee(() => {
		x();
	}), {
		suspend: S,
		previewRef: h,
		isPostExpanded: E,
		remeasure: () => y(),
		togglePostExpanded: D,
		shouldCollapsePost: k
	};
}
var fn = [
	1,
	6,
	7,
	16,
	42,
	1111
];
function pn() {
	return {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	};
}
function mn(e, t) {
	return !t || e.pubkeyHex !== t || typeof e.deletedAt == "number" ? !1 : fn.includes(e.kind) && typeof e.eventId == "string" && e.eventId.length > 0;
}
function hn(e, t = Math.floor(Date.now() / 1e3), n) {
	let r = [["e", e.eventId], ["k", String(e.kind)]];
	return n && r.push(["e", n], ["k", "36"]), {
		kind: 5,
		pubkey: e.pubkeyHex,
		content: "",
		tags: r,
		created_at: t
	};
}
function gn(e, t, n) {
	return G.sanitizeExternalRelayUrls([
		...e.acceptedRelays ?? [],
		...e.fetchedRelays ?? [],
		...e.relayHints ?? [],
		...e.kind === 42 ? e.channelRelayHints ?? [] : [],
		...n?.acceptedRelays ?? [],
		...n?.fetchedRelays ?? [],
		...t
	]);
}
var _n = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? ve,
			keyManager: e.keyManager ?? ae,
			window: e.window ?? (typeof window < "u" ? window : {}),
			console: e.console ?? (globalThis.console === void 0 ? pn() : globalThis.console),
			seckeySignerFn: e.seckeySignerFn ?? ue,
			getNip46SignerForSessionFn: e.getNip46SignerForSessionFn ?? ((e) => se.getSignerForSession(e)),
			getParentClientSignerFn: e.getParentClientSignerFn ?? (() => ie.getSigner()),
			writeRelaysStore: e.writeRelaysStore ?? xe,
			postHistoryDeletionRequestsRepository: e.postHistoryDeletionRequestsRepository ?? we,
			eventSenderFactory: e.eventSenderFactory,
			sensitivePayloadRepository: e.sensitivePayloadRepository ?? Ee,
			fetchPayloadFn: e.fetchPayloadFn ?? Te.fetchEventById.bind(Te),
			saveSensitivePayloadFn: e.saveSensitivePayloadFn ?? Ee.putCandidate.bind(Ee),
			now: e.now ?? Date.now,
			storeSignedEventsFn: e.storeSignedEventsFn ?? (() => void 0)
		};
	}
	async requestDeletion(e) {
		let t = this.deps.authStateStore.value, n = t.pubkey || null;
		if (!e.rxNostr) return {
			success: !1,
			error: "nostr_not_ready"
		};
		if (!t.isAuthenticated || !n) return {
			success: !1,
			error: "pubkey_not_found"
		};
		if (ye() && G.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value).length === 0) return {
			success: !1,
			error: "no_write_relays"
		};
		let r = () => Z(this.deps.authStateStore, n);
		if (!mn(e.post, n)) return {
			success: !1,
			error: "deletion_request_not_allowed"
		};
		let i = () => oe({
			auth: t,
			pubkey: n,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => this.deps.window.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn(e),
				parentClient: () => this.deps.getParentClientSignerFn(),
				nosskey: (e, t) => Q(this.deps.authStateStore, e, t),
				getSecretKey: (e) => re(this.deps.keyManager, e),
				createSecretKeySigner: (e) => this.deps.seckeySignerFn(e)
			}
		}), a;
		if (t.type === "nip46") try {
			r(), a = await i();
		} catch {
			return this.deps.console.error("post_deletion_nip46_signer_failed", {
				stage: "resolve-signer",
				reason: "unexpected"
			}), {
				success: !1,
				error: "post_error"
			};
		}
		else try {
			a = await i();
		} catch (e) {
			let t = te(e);
			return t ? {
				success: !1,
				error: t
			} : (this.deps.console.error("post_deletion_signer_failed", {
				stage: "resolve-signer",
				reason: "unexpected"
			}), {
				success: !1,
				error: "post_error"
			});
		}
		if (!a.ok) return {
			success: !1,
			error: a.error
		};
		try {
			r();
		} catch {
			return {
				success: !1,
				error: "post_error"
			};
		}
		let o = e.post.rawEvent, s = J(o) ? fe(o) : null, c, l = () => (c === void 0 && (c = me(e.post.rawEvent)), c ? o : void 0), u, d = !1;
		if (s) {
			let t = l();
			t && (u = await this.resolveAssociatedPayload(e.post, e.rxNostr, t, s), d = !u);
		}
		let f = hn(e.post, Math.floor(this.deps.now() / 1e3), u?.id), p;
		try {
			r();
			let e = Oe(f), t = await a.signer.signEvent(e.signerTemplate);
			r(), p = De(e.expectedTemplate, t, n), r();
		} catch (e) {
			let t = te(e);
			return t ? {
				success: !1,
				error: t
			} : (this.deps.console.error("post_deletion_sign_failed", {
				stage: "sign-event",
				reason: "unexpected"
			}), {
				success: !1,
				error: "post_error"
			});
		}
		let m = ge(p);
		if (!m) return {
			success: !1,
			error: "post_error"
		};
		let h = gn(e.post, this.deps.writeRelaysStore.value, u), g;
		try {
			r(), g = await this.createEventSender(e.rxNostr).sendEvent(m.event, {
				targetRelays: h,
				includeDefaultWriteRelays: !0
			});
		} catch {
			return this.deps.console.error("post_deletion_send_failed", {
				stage: "publish",
				reason: "unexpected"
			}), {
				success: !1,
				error: "post_error"
			};
		}
		if (!g.success) return g;
		try {
			Promise.resolve(this.deps.storeSignedEventsFn([m], () => X(this.deps.authStateStore.value, t) && t.isAuthenticated)).catch(() => void 0);
		} catch {}
		let _ = m.event.id ?? g.eventId;
		if (!_) return {
			success: !1,
			error: "post_error"
		};
		let v = this.deps.now();
		try {
			await this.deps.postHistoryDeletionRequestsRepository.saveLocalDeletion({
				targetEvent: l(),
				targetEventIds: f.tags.filter((e) => e[0] === "e").map((e) => e[1]),
				deletionEvent: m.event,
				attestation: m.attestation,
				deletedAt: v,
				relayUrls: h
			});
		} catch {
			this.deps.console.warn("post_history_local_deletion_save_failed", {
				stage: "post-history",
				reason: "unexpected"
			});
		}
		return {
			...g,
			eventId: _,
			deletionEventId: _,
			deletionEvent: m.event,
			deletionEventAttestation: m.attestation,
			deletedAt: v,
			...d ? { sensitivePayloadOmitted: !0 } : {}
		};
	}
	createEventSender(e) {
		return this.deps.eventSenderFactory ? this.deps.eventSenderFactory(e, this.deps.console) : new Se(e, this.deps.console);
	}
	async resolveAssociatedPayload(e, t, n, r) {
		if (n.id !== e.eventId || n.pubkey !== e.pubkeyHex) return;
		let i;
		try {
			[i] = await this.deps.sensitivePayloadRepository.getByIds([r.eventId]);
		} catch {
			return;
		}
		if (i?.deletedAt !== void 0) return;
		let a = !1;
		if (!i) {
			let o;
			try {
				o = await he(de, e.pubkeyHex);
			} catch {
				return;
			}
			let s = this.deps.fetchPayloadFn(t, {
				eventId: r.eventId,
				relayHints: G.sanitizeExternalRelayUrls([
					...r.relayHint ? [r.relayHint] : [],
					...e.acceptedRelays ?? [],
					...e.fetchedRelays ?? [],
					...e.relayHints ?? []
				]),
				relayConfig: be.value
			});
			try {
				let t = await s.promise;
				if (!t.event || !_e(n, t.event, r.eventId)) return;
				let c = G.sanitizeExternalRelayUrls(t.relayUrl ? [t.relayUrl] : []);
				try {
					await this.deps.saveSensitivePayloadFn({
						event: t.event,
						fetchedRelays: c,
						localWriteScope: {
							ownerPubkeyHex: e.pubkeyHex,
							expectedRevision: o,
							isActive: () => !0
						}
					});
				} catch {
					this.deps.console.warn("sensitive_payload_cache_save_failed", {
						stage: "deletion",
						reason: "storage"
					});
				}
				if ([i] = await this.deps.sensitivePayloadRepository.getByIds([r.eventId]), i?.deletedAt !== void 0) return;
				if (!i) return {
					id: t.event.id,
					fetchedRelays: c
				};
				a = q(i.rawEvent, t.event);
			} catch {
				return;
			} finally {
				s.cancel();
			}
		}
		let o = i.rawEvent;
		if (a || _e(n, o, r.eventId)) return {
			id: r.eventId,
			acceptedRelays: i.acceptedRelays,
			fetchedRelays: i.fetchedRelays
		};
	}
}({ storeSignedEventsFn: (e, t) => Ce.storeSignedEventsBestEffort(e, t) });
function vn() {
	return {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	};
}
function yn(e) {
	let t = e.rawEvent;
	if (!t || typeof t != "object") return null;
	let n = t;
	return typeof n.id != "string" || typeof n.pubkey != "string" || typeof n.created_at != "number" || typeof n.kind != "number" || !Array.isArray(n.tags) || typeof n.content != "string" || typeof n.sig != "string" ? null : n;
}
var bn = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			writeRelaysStore: e.writeRelaysStore ?? xe,
			console: e.console ?? (globalThis.console === void 0 ? vn() : globalThis.console)
		};
	}
	async broadcast(e) {
		if (!e.rxNostr || ve.value.type === "npub") return {
			success: !1,
			error: "nostr_not_ready"
		};
		let t = e.rxNostr, n = yn(e.post);
		if (!n) return {
			success: !1,
			error: "invalid_event"
		};
		let r = G.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value);
		return r.length === 0 ? {
			success: !1,
			error: "no_write_relays"
		} : new Se(t, this.deps.console).sendEvent(n, {
			targetRelays: r,
			includeDefaultWriteRelays: !1
		});
	}
}();
export { dn as a, $t as c, Bt as d, Nt as f, ot as g, _t as h, _n as i, Pt as l, bt as m, yn as n, un as o, Tt as p, mn as r, sn as s, bn as t, Vt as u };

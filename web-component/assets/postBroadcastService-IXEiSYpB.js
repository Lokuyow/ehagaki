import { $ as e, At as t, D as n, E as r, F as i, Ft as a, I as o, It as s, J as c, K as l, Lt as u, M as d, N as f, O as p, Q as m, R as h, U as g, V as _, Z as v, _ as y, _t as b, a as x, at as S, et as C, f as w, gt as T, ht as E, i as D, it as O, kt as k, lt as A, mt as j, o as M, ot as N, pt as P, q as F, r as I, s as L, t as ee, ut as R, wt as z, x as B, xt as V, y as H, yt as U } from "./index-client-BT0G1IZp.js";
import { n as W } from "./appRuntimeEnvironment-COhOGhyf.js";
import { n as G } from "./relayConfigUtils-DCjtcA7g.js";
import { i as K, o as q, s as J } from "./postHistoryEventUtils-CRavKef0.js";
import { Y } from "./create-id-CKC7oW-9.js";
import { d as te, h as X, p as Z, r as Q, u as ne } from "./nosskeyBridge.svelte-CbDnbRd_.js";
import { c as re, n as ie, o as ae, r as oe, s as se } from "./parentClientAuthService-aW-xXED_.js";
import { d as ce, f as le, i as ue } from "./nostrUtils-CQaga5_m.js";
import { d as de, n as fe } from "./ehagakiDb-Db6fb6pk.js";
import { i as pe } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { $ as me, B as he, I as ge, L as _e, R as ve } from "./postHistoryRepository-Copm-rT-.js";
import { r as ye } from "./authStore.svelte-mgRwc_mX.js";
import { i as be } from "./hostRelayRuntime-IBhotscs.js";
import { x as xe } from "./mediaNodeUtils-Ea03xmA_.js";
import { n as Se } from "./postEventBuilder-BcrO3eUW.js";
import { n as Ce, r as we, t as Te } from "./postHistoryContextFetchService-_OPchlIq.js";
import { t as Ee } from "./sensitivePayloadRepository-DY_T1ofC.js";
import { n as De, t as Oe } from "./signedEventResultValidator-BzoY3cr9.js";
import { n as ke, t as $ } from "./Button-9_UETx-2.js";
import { $ as Ae, E as je, M as Me, Q as Ne, et as Pe, j as Fe, r as Ie, tt as Le, x as Re } from "./usePostHistoryEmojiState.svelte-CdBHIt6W.js";
import { t as ze } from "./portal-ByNG4UnY.js";
import { a as Be, i as Ve, n as He, r as Ue, t as We } from "./menu-trigger-BgY7PQh0.js";
import { t as Ge } from "./ProfileAvatar-5FgAsi3L.js";
import { i as Ke, n as qe, r as Je, t as Ye } from "./tabs-trigger-vmyTei4D.js";
import { s as Xe } from "./zapReceipt-B7TKK55k.js";
import { i as Ze, o as Qe, s as $e } from "./zapRecipientResolver-By7FjFSL.js";
import { t as et } from "./graphemeUtils-Cl4fKvRg.js";
import { f as tt, l as nt, t as rt } from "./customEmoji-Rt5I5VFo.js";
import { n as it } from "./postReactionUtils-DxrPJTZW.js";
import { t as at } from "./appAssetUrl-ZSflQC3N.js";
import { Et as ot, Tt as st, X as ct, xt as lt } from "./App-CJLvP9Ut.js";
var ut = 1e3;
function dt(e) {
	let t = V(!1), n = !1;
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
		let i = n !== null && xe() === n;
		U(t, !0), await S();
		let a = e();
		a && a !== n && (r(a), i && xe() !== a && a.focus({ preventScroll: !0 }));
	}
	function a(e) {
		O(t) || e.pointerType === "touch" || i(e.currentTarget, (t) => {
			t.dispatchEvent(r(e));
		});
	}
	function o(e) {
		if (O(t)) return;
		n = !0;
		let r = e.currentTarget, i = (r instanceof Node ? r.ownerDocument : null) ?? document, a = () => {
			n = !1, clearTimeout(o), i.removeEventListener("click", a, !0), i.removeEventListener("pointercancel", a, !0);
		}, o = setTimeout(a, ut);
		i.addEventListener("click", a, !0), i.addEventListener("pointercancel", a, !0);
	}
	function s(e) {
		O(t) || n || i(e.currentTarget, (e) => {
			e.focus({ preventScroll: !0 });
		});
	}
	return {
		get active() {
			return O(t);
		},
		onpointerenter: a,
		onpointerdown: o,
		onfocus: s
	};
}
var ft = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"tooltipContent",
	"children",
	"onClick",
	"ariaLabel"
]), pt = c("<!> <!>", 1);
function mt(e, n) {
	t(n, !0);
	let r = I(n, "onClick", 3, void 0), s = I(n, "ariaLabel", 3, ""), c = D(n, ft), d = W().overlayTarget, f = V(null), p = dt(() => O(f));
	var m = F(), h = j(m), y = (e) => {
		var t = F(), p = j(t);
		i(p, () => Ne, (e, t) => {
			t(e, {
				children: (e, t) => {
					var p = F(), m = j(p);
					i(m, () => Le, (e, t) => {
						t(e, {
							delayDuration: 500,
							children: (e, t) => {
								var p = pt(), m = j(p);
								{
									let e = (e, t) => {
										let i = () => (t?.()).props, a = z(() => {
											let { onclick: e, ...t } = i();
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										$(e, x(() => c, () => O(a).restProps, {
											get ariaLabel() {
												return s();
											},
											onClick: (e) => {
												let t = r()?.(e);
												return typeof O(a).tooltipOnclick == "function" && O(a).tooltipOnclick(e), t;
											},
											get ref() {
												return O(f);
											},
											set ref(e) {
												U(f, e, !0);
											},
											children: (e, t) => {
												var r = F(), i = j(r);
												o(i, () => n.children ?? u), l(e, r);
											},
											$$slots: { default: !0 }
										}));
									};
									i(m, () => Ae, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var h = T(m, 2);
								i(h, () => ze, (e, t) => {
									t(e, {
										get to() {
											return d;
										},
										children: (e, t) => {
											var r = F(), o = j(r);
											i(o, () => Pe, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														a();
														var r = v();
														A(() => g(r, n.tooltipContent)), l(e, r);
													},
													$$slots: { default: !0 }
												});
											}), l(e, r);
										},
										$$slots: { default: !0 }
									});
								}), l(e, p);
							},
							$$slots: { default: !0 }
						});
					}), l(e, p);
				},
				$$slots: { default: !0 }
			});
		}), l(e, t);
	}, b = (e) => {
		$(e, x(() => c, {
			get ariaLabel() {
				return s();
			},
			get onClick() {
				return r();
			},
			get onpointerenter() {
				return p.onpointerenter;
			},
			get onpointerdown() {
				return p.onpointerdown;
			},
			get onfocus() {
				return p.onfocus;
			},
			get ref() {
				return O(f);
			},
			set ref(e) {
				U(f, e, !0);
			},
			children: (e, t) => {
				var r = F(), i = j(r);
				o(i, () => n.children ?? u), l(e, r);
			},
			$$slots: { default: !0 }
		}));
	};
	_(h, (e) => {
		p.active ? e(y) : e(b, -1);
	}), l(e, m), k();
}
var ht = c("<div aria-hidden=\"true\"></div>"), gt = c("<span class=\"reaction-action-error svelte-kvh7jt\" role=\"alert\"> </span>"), _t = c("<!> <!>", 1), vt = {
	hash: "svelte-kvh7jt",
	code: ".reaction-compose-icon.svelte-kvh7jt {--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.failed.svelte-kvh7jt {color:var(--danger);}.reaction-action-error.svelte-kvh7jt {position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);}"
};
function yt(e, r) {
	t(r, !0), d(e, vt);
	let i = () => L(Y, "$_", a), [a, o] = M(), s = V(!1), c = V(!1);
	async function u() {
		if (!O(s)) {
			U(s, !0), U(c, !1);
			try {
				U(c, await r.onReact() === !1);
			} catch {
				U(c, !0);
			} finally {
				U(s, !1);
			}
		}
	}
	var f = _t(), p = j(f);
	{
		let e = z(() => i()("reaction.action")), t = z(() => i()(O(c) ? "reaction.targetFailed" : "reaction.action"));
		mt(p, {
			type: "button",
			className: "post-history-action-button post-preview-action-button reaction-compose-button",
			get ariaLabel() {
				return O(e);
			},
			get tooltipContent() {
				return O(t);
			},
			shape: "circle",
			contentLayout: "icon",
			get disabled() {
				return O(s);
			},
			onClick: u,
			children: (e, t) => {
				var r = ht();
				let i;
				A(() => i = n(r, 1, "reaction-compose-icon svg-icon svelte-kvh7jt", null, i, { failed: O(c) })), l(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var m = T(p, 2), h = (e) => {
		var t = gt(), n = E(t, !0);
		A((e) => g(n, e), [() => i()("reaction.targetFailed")]), l(e, t);
	};
	_(m, (e) => {
		O(c) && e(h);
	}), l(e, f), k(), o();
}
var bt = c("<div class=\"zap-action-icon svg-icon svelte-1iyqogr\" aria-hidden=\"true\"></div>"), xt = {
	hash: "svelte-1iyqogr",
	code: ".zap-action-icon.svelte-1iyqogr {--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function St(e, n) {
	t(n, !0), d(e, xt);
	let r = () => L(Y, "$_", i), [i, a] = M(), o = z(() => Ze.getReactiveEntry(n.recipientPubkey)?.metadataRaw ?? null), s = z(() => O(o) !== null && Qe(O(o)) === null), c = z(() => r()(O(s) ? "zap.noLightningAddress" : "zap.action"));
	mt(e, {
		type: "button",
		className: "post-history-action-button post-preview-action-button zap-action-button",
		get ariaLabel() {
			return O(c);
		},
		get tooltipContent() {
			return O(c);
		},
		shape: "circle",
		contentLayout: "icon",
		get disabled() {
			return O(s);
		},
		get onClick() {
			return n.onZap;
		},
		children: (e, t) => {
			var n = bt();
			l(e, n);
		},
		$$slots: { default: !0 }
	}), k(), a();
}
var Ct = c("<div class=\"reply-icon svg-icon\" aria-hidden=\"true\"></div>"), wt = c("<span class=\"count-kind-icon svg-icon svelte-120z4bl\" aria-hidden=\"true\"></span>"), Tt = c("<div class=\"quote-icon svg-icon\" aria-hidden=\"true\"></div>"), Et = c("<div class=\"post-preview-action-cell post-preview-zap-action-cell\"><!></div>"), Dt = c("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell svelte-120z4bl\"><div class=\"post-preview-reply-button-slot\"><!></div> <div class=\"post-preview-footer-replies-slot svelte-120z4bl\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"><!></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell svelte-120z4bl\"><!> <div class=\"post-preview-footer-reaction-slot svelte-120z4bl\"><!></div></div> <!></div>"), Ot = {
	hash: "svelte-120z4bl",
	code: ".count-kind-icon.svelte-120z4bl {display:none;align-self:center;justify-self:center;inline-size:18px;block-size:18px;--svg: var(--text-muted);pointer-events:none;}.post-preview-reply-action-cell.svelte-120z4bl:has(.post-preview-footer-replies-slot:where(.svelte-120z4bl) > .post-preview-replies-badge-button)\n        .count-kind-icon:where(.svelte-120z4bl),\n    .post-preview-reaction-action-cell.svelte-120z4bl:has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button)\n        .count-kind-icon:where(.svelte-120z4bl) {display:block;}.post-preview-reaction-action-cell.svelte-120z4bl:has(> .count-kind-icon:where(.svelte-120z4bl)):has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button) {display:grid;grid-template-columns:minmax(0, 36px) 36px;}"
};
function kt(e, n) {
	t(n, !0), d(e, Ot);
	let i = () => L(Y, "$_", a), [a, c] = M(), f = I(n, "onReactionPost", 3, void 0), p = I(n, "onReplyPost", 3, void 0), m = I(n, "onQuotePost", 3, void 0), h = I(n, "onZapPost", 3, void 0), g = I(n, "replyExtras", 3, void 0), v = I(n, "reactionExtras", 3, void 0), y = I(n, "zapExtras", 3, void 0), b = z(() => ye.value.type === "npub"), x = at("icons/chat_bubble_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), S = at("icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), C = z(() => n.post.deletedAt === void 0 && $e(n.post.kind) && n.post.pubkeyHex !== ye.value.pubkey), w = z(() => n.post.deletedAt === void 0 && (n.post.kind !== 42 || !!n.resolvedChannelEventId || !!K(n.post).channelEventId));
	var E = Dt(), D = P(E), N = P(D), ee = P(N), R = (e) => {
		{
			let t = z(() => i()("replyQuote.reply_label")), r = z(() => i()("replyQuote.reply_label"));
			mt(e, {
				type: "button",
				className: "post-preview-action-button post-history-action-button",
				get ariaLabel() {
					return O(t);
				},
				contentLayout: "icon",
				shape: "circle",
				onClick: () => p()?.(n.post),
				get tooltipContent() {
					return O(r);
				},
				children: (e, t) => {
					var n = Ct();
					l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	}, B = (e) => {
		var t = wt();
		let n;
		A(() => n = r(t, "", n, { "mask-image": `url("${x}")` })), l(e, t);
	};
	_(ee, (e) => {
		p() && O(w) ? e(R) : O(b) && g() && e(B, 1);
	}), s(N);
	var V = T(N, 2), H = P(V);
	o(H, () => g() ?? u), s(V), s(D);
	var U = T(D, 2), W = P(U), G = (e) => {
		{
			let t = z(() => i()("replyQuote.quote_label")), r = z(() => i()("replyQuote.quote_label"));
			mt(e, {
				type: "button",
				className: "post-preview-action-button post-history-action-button",
				get ariaLabel() {
					return O(t);
				},
				contentLayout: "icon",
				shape: "circle",
				onClick: () => m()?.(n.post),
				get tooltipContent() {
					return O(r);
				},
				children: (e, t) => {
					var n = Tt();
					l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	_(W, (e) => {
		m() && O(w) && e(G);
	}), s(U);
	var q = T(U, 2), J = P(q), te = (e) => {
		yt(e, { onReact: () => f()(n.post) });
	}, X = z(() => f() && n.post.deletedAt === void 0 && it(n.post.kind)), Z = (e) => {
		var t = wt();
		let n;
		A(() => n = r(t, "", n, { "mask-image": `url("${S}")` })), l(e, t);
	};
	_(J, (e) => {
		O(X) ? e(te) : O(b) && v() && e(Z, 1);
	});
	var Q = T(J, 2), ne = P(Q);
	o(ne, () => v() ?? u), s(Q), s(q);
	var re = T(q, 2), ie = (e) => {
		var t = Et(), r = P(t), i = (e) => {
			St(e, {
				get recipientPubkey() {
					return n.post.pubkeyHex;
				},
				onZap: () => h()?.(n.post)
			});
		}, a = (e) => {
			var t = F(), r = j(t);
			o(r, () => y() ?? u, () => n.post), l(e, t);
		};
		_(r, (e) => {
			h() && O(C) ? e(i) : e(a, -1);
		}), s(t), l(e, t);
	};
	_(re, (e) => {
		(h() || y()) && e(ie);
	}), s(E), l(e, E), k(), c();
}
var At = c("<div class=\"repost-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), jt = {
	hash: "svelte-1s9x7c7",
	code: ".repost-icon {mask-image:var(--ehagaki-icon-7265706f73742e737667);}"
};
function Mt(e, n) {
	t(n, !0), d(e, jt);
	let r = () => L(Y, "$_", a), [a, o] = M(), s = I(n, "pending", 3, !1);
	var c = F(), u = j(c);
	i(u, () => Be, (e, t) => {
		t(e, {
			class: "menu-action-button",
			get disabled() {
				return s();
			},
			get onSelect() {
				return n.onSelect;
			},
			children: (e, t) => {
				var n = At(), i = T(j(n), 2), a = E(i, !0);
				A((e) => g(a, e), [() => r()(s() ? "repost.sending" : "repost.action")]), l(e, n);
			},
			$$slots: { default: !0 }
		});
	}), l(e, c), k(), o();
}
var Nt = c("<div class=\"repost-save-feedback svelte-rif0a0\" role=\"status\"><span> </span> <!></div>"), Pt = c("<div class=\"repost-message svelte-rif0a0\"> </div>"), Ft = c("<!> <!>", 1), It = {
	hash: "svelte-rif0a0",
	code: ".repost-message.svelte-rif0a0 {white-space:normal;overflow-wrap:anywhere;}.repost-save-feedback.svelte-rif0a0 {display:flex;flex:0 0 auto;flex-wrap:wrap;align-items:center;gap:8px;min-width:0;width:100%;padding:8px 12px;box-sizing:border-box;}.repost-save-feedback.svelte-rif0a0 .repost-retry-save {height:auto;min-height:44px;padding:8px 12px;}"
};
function Lt(e, n) {
	t(n, !0), d(e, It);
	let r = () => L(Y, "$_", i), [i, o] = M(), c = I(n, "saveFailure", 3, null), u = I(n, "pending", 3, !1), f = I(n, "anchor", 3, null), p = I(n, "anchorRightOffset", 3, 0), m = V(!1), h = V(!1), y = V(null), b = z(() => c() ?? (n.result?.retryInput ? n.result : null));
	R(() => {
		if (U(m, u() || !!n.result && n.result !== O(y) && n.result.error !== "repost_stale" && !ne(n.result.error), !0), u() || !n.result || n.result.retryInput) return;
		let e = setTimeout(() => {
			U(m, !1);
		}, 4e3);
		return () => clearTimeout(e);
	});
	let x = z(() => u() ? "repost.sending" : n.result?.success ? n.result.historySaved === !1 ? "repost.saveFailed" : "repost.sent" : n.result?.error === "repost_relay_missing" ? "repost.relayMissing" : "repost.failed");
	async function S() {
		if (!O(b) || !n.onRetrySave || O(h)) return;
		let e = O(b);
		U(h, !0);
		try {
			await n.onRetrySave(e) && (U(y, e), n.result === e && U(m, !1));
		} finally {
			U(h, !1);
		}
	}
	var C = Ft(), w = j(C), D = (e) => {
		var t = Nt(), n = P(t), i = E(n, !0), o = T(n, 2);
		{
			let e = z(() => u() || O(h));
			$(o, {
				className: "repost-retry-save",
				variant: "default",
				shape: "rounded",
				get disabled() {
					return O(e);
				},
				onClick: () => void S(),
				children: (e, t) => {
					a();
					var n = v();
					A((e) => g(n, e), [() => r()("repost.retrySave")]), l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		s(t), A((e) => g(i, e), [() => r()("repost.saveFailed")]), l(e, t);
	};
	_(w, (e) => {
		O(b) && O(b) !== O(y) && n.onRetrySave && e(D);
	});
	var N = T(w, 2);
	{
		let e = z(() => O(m) && (u() || !n.result?.retryInput)), t = z(() => f() ? "anchor-bottom-right" : "top-right");
		ke(N, {
			get show() {
				return O(e);
			},
			get variant() {
				return O(t);
			},
			get anchor() {
				return f();
			},
			get anchorRightOffset() {
				return p();
			},
			children: (e, t) => {
				var n = Pt(), i = E(n, !0);
				A((e) => g(i, e), [() => r()(O(x))]), l(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	l(e, C), k(), o();
}
var Rt = c("<div class=\"more-icon svg-icon\"></div>"), zt = c("<!> <!>", 1), Bt = c("<div class=\"post-history-menu-timestamp\"> </div> <!>", 1), Vt = c("<div class=\"post-history-menu-body\"><!> <!></div>"), Ht = c("<button><div class=\"more-icon svg-icon\"></div></button>"), Ut = c("<button type=\"button\" aria-haspopup=\"menu\"><div class=\"more-icon svg-icon\"></div></button>"), Wt = {
	hash: "svelte-ea4c9b",
	code: ".post-history-menu-trigger {aspect-ratio:1;border-radius:50%;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-history-menu-trigger .more-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);--svg: currentColor;}.post-history-menu-trigger.post-history-heading-menu-trigger {min-height:50px;padding:0;border-radius:0;--btn-bg: var(--dialog-bg);background-color:var(--dialog-bg);color:var(--text-muted);}\n            .post-history-menu-trigger.post-history-heading-menu-trigger\n                .more-icon\n         {width:28px;height:28px;}.post-history-menu-content {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:6px;box-shadow:0 8px 24px rgba(0, 0, 0, 0.16);padding:8px;min-width:180px;z-index:102;outline:none;--post-history-menu-action-hover-bg: light-dark(\n            color-mix(in srgb, var(--dialog-bg), black 6%),\n            color-mix(in srgb, var(--dialog-bg), white 10%)\n        );--post-history-menu-action-hover-color: light-dark(\n            color-mix(in srgb, var(--text), black 6%),\n            color-mix(in srgb, var(--text), white 10%)\n        );--post-history-menu-action-danger-hover-bg: color-mix(\n            in srgb,\n            var(--dialog-bg),\n            var(--danger) 12%\n        );}.post-history-menu-body {display:flex;flex-direction:column;align-items:stretch;gap:2px;}.post-history-menu-timestamp {width:fit-content;margin-inline:auto;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;white-space:nowrap;}.post-history-menu-content[data-state=\"open\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-in 150ms ease-out;}.post-history-menu-content[data-state=\"closed\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-out 100ms ease-in;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-menu-content[data-state=\"open\"],\n        .post-history-menu-content[data-state=\"closed\"] {\n            animation: none;}\n    }.post-history-menu-content .post-history-menu-separator {height:1px;margin:4px 0;background:var(--border-hr);}.post-history-menu-content .menu-action-button {display:flex;align-items:center;justify-content:flex-start;gap:10px;width:100%;min-height:44px;padding:10px 12px;border:none;border-radius:6px;background-color:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer;}.post-history-menu-content .menu-action-button-danger {color:var(--danger);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button[data-highlighted]:not([data-disabled])\n         {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button-danger[data-highlighted]:not(\n                    [data-disabled]\n                )\n         {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-history-menu-content\n                    .menu-action-button:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n                .post-history-menu-content\n                    .menu-action-button-danger:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n    }.post-history-menu-content .menu-action-button[data-disabled] {opacity:0.55;cursor:not-allowed;}.post-history-menu-content .menu-action-button .svg-icon {display:inline-flex;align-items:center;justify-content:center;--icon-size: 20px;}\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-in {\n        from {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n        to {\n            opacity: 1;\n            translate: 0 0;\n        }\n    }\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-out {\n        from {\n            opacity: 1;\n            translate: 0 0;\n        }\n        to {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n    }"
};
function Gt(r, c) {
	t(c, !0), d(r, Wt);
	let f = I(c, "open", 3, !1), m = I(c, "onOpenChange", 3, void 0), h = I(c, "triggerClassName", 3, ""), y = I(c, "align", 3, "start"), b = I(c, "timestamp", 3, void 0), D = I(c, "items", 3, void 0), M = I(c, "tooltipContent", 3, void 0), N = I(c, "enableTooltip", 3, !1), L = I(c, "lazy", 3, !1), ee = I(c, "restoreFocusOnClose", 3, !1), G = W().overlayTarget, K = V(!1), q = V(!1), J = V(!1), Y = V(null), te = z(() => !L() || O(K) || f()), X = V(null), Z = dt(() => O(X)), Q = z(() => N() && !!M()), ne = !1;
	R(() => {
		f() !== ne && (ne = f(), U(q, f()), f() && U(J, !1));
	});
	function re(e) {
		U(q, e, !0), e && U(J, !1), m()?.(e);
	}
	function ie() {
		return O(J) && !O(q);
	}
	function ae(e) {
		U(J, e && !O(q), !0);
	}
	async function oe(e, t) {
		typeof t == "function" && t(e);
		let n = typeof m() == "function";
		U(J, !1), U(K, !0), await S(), n && (U(q, !0), U(J, !1), m()(!0)), O(Y) && (O(Y).focus({ preventScroll: !0 }), n || O(Y).click());
	}
	function se(e) {
		e.key === "ArrowDown" && (e.preventDefault(), oe(e));
	}
	var ce = F(), le = j(ce), ue = (e) => {
		var t = F(), n = j(t);
		i(n, () => Ue, (e, t) => {
			t(e, {
				get open() {
					return O(q);
				},
				onOpenChange: re,
				children: (e, t) => {
					var n = zt(), r = j(n), d = (e) => {
						var t = F(), n = j(t);
						i(n, () => Ne, (e, t) => {
							t(e, {
								children: (e, t) => {
									var n = F(), r = j(n), o = ie, s = ae;
									i(r, () => Le, (e, t) => {
										t(e, {
											get open() {
												return o();
											},
											set open(e) {
												s(e);
											},
											delayDuration: 500,
											get disabled() {
												return O(q);
											},
											children: (e, t) => {
												var n = zt(), r = j(n);
												{
													let e = (e, t) => {
														let n = () => (t?.()).props, r = z(() => {
															let { onclick: e, ...t } = n();
															return {
																tooltipOnclick: e,
																restProps: t
															};
														});
														var a = F(), o = j(a);
														{
															let e = z(() => `menu-trigger post-history-menu-trigger ${h()} ${O(q) ? "is-open" : ""}`.trim());
															i(o, () => We, (t, n) => {
																n(t, x({
																	get class() {
																		return O(e);
																	},
																	get "aria-label"() {
																		return c.triggerAriaLabel;
																	}
																}, () => O(r).restProps, {
																	onclick: (e) => {
																		typeof O(r).tooltipOnclick == "function" && O(r).tooltipOnclick(e);
																	},
																	get ref() {
																		return O(Y);
																	},
																	set ref(e) {
																		U(Y, e, !0);
																	},
																	children: (e, t) => {
																		var n = Rt();
																		l(e, n);
																	},
																	$$slots: { default: !0 }
																}));
															});
														}
														l(e, a);
													};
													i(r, () => Ae, (t, n) => {
														n(t, {
															child: e,
															$$slots: { child: !0 }
														});
													});
												}
												var o = T(r, 2);
												i(o, () => ze, (e, t) => {
													t(e, {
														get to() {
															return G;
														},
														children: (e, t) => {
															var n = F(), r = j(n);
															i(r, () => Pe, (e, t) => {
																t(e, {
																	sideOffset: 8,
																	class: "tooltip-content post-preview-tooltip-content",
																	children: (e, t) => {
																		a();
																		var n = v();
																		A(() => g(n, M())), l(e, n);
																	},
																	$$slots: { default: !0 }
																});
															}), l(e, n);
														},
														$$slots: { default: !0 }
													});
												}), l(e, n);
											},
											$$slots: { default: !0 }
										});
									}), l(e, n);
								},
								$$slots: { default: !0 }
							});
						}), l(e, t);
					}, f = (e) => {
						var t = F(), n = j(t);
						{
							let e = z(() => `menu-trigger post-history-menu-trigger ${h()} ${O(q) ? "is-open" : ""}`.trim());
							i(n, () => We, (t, n) => {
								n(t, {
									get class() {
										return O(e);
									},
									get "aria-label"() {
										return c.triggerAriaLabel;
									},
									get ref() {
										return O(Y);
									},
									set ref(e) {
										U(Y, e, !0);
									},
									children: (e, t) => {
										var n = Rt();
										l(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						l(e, t);
					};
					_(r, (e) => {
						N() && M() ? e(d) : e(f, -1);
					});
					var p = T(r, 2);
					i(p, () => ze, (e, t) => {
						t(e, {
							get to() {
								return G;
							},
							children: (e, t) => {
								var n = F(), r = j(n);
								i(r, () => He, (e, t) => {
									t(e, {
										side: "bottom",
										get align() {
											return y();
										},
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => {
											e.preventDefault(), ee() && O(Y)?.focus({ preventScroll: !0 });
										},
										children: (e, t) => {
											var n = Vt(), r = P(n), a = (e) => {
												var t = Bt(), n = j(t), r = E(n, !0), a = T(n, 2);
												i(a, () => Ve, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), A(() => g(r, b())), l(e, t);
											};
											_(r, (e) => {
												b() && e(a);
											});
											var c = T(r, 2);
											o(c, () => D() ?? u), s(n), l(e, n);
										},
										$$slots: { default: !0 }
									});
								}), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}), l(e, n);
				},
				$$slots: { default: !0 }
			});
		}), l(e, t);
	}, de = (e) => {
		var t = F(), n = j(t);
		i(n, () => Ne, (e, t) => {
			t(e, {
				children: (e, t) => {
					var n = F(), r = j(n), o = ie, s = ae;
					i(r, () => Le, (e, t) => {
						t(e, {
							get open() {
								return o();
							},
							set open(e) {
								s(e);
							},
							delayDuration: 500,
							get disabled() {
								return O(q);
							},
							children: (e, t) => {
								var n = zt(), r = j(n);
								{
									let e = (e, t) => {
										let n = () => (t?.()).props, r = z(() => {
											let { onclick: e, ...t } = n();
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										var i = Ht(), a = (e) => void oe(e, O(r).tooltipOnclick);
										H(i, (e) => ({
											type: "button",
											class: e,
											"aria-label": c.triggerAriaLabel,
											"aria-haspopup": "menu",
											"aria-expanded": O(q),
											...O(r).restProps,
											onclick: a,
											onkeydown: se
										}), [() => `menu-trigger post-history-menu-trigger ${h()}`.trim()]), w(i, (e) => U(X, e), () => O(X)), l(e, i);
									};
									i(r, () => Ae, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var o = T(r, 2);
								i(o, () => ze, (e, t) => {
									t(e, {
										get to() {
											return G;
										},
										children: (e, t) => {
											var n = F(), r = j(n);
											i(r, () => Pe, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														a();
														var n = v();
														A(() => g(n, M())), l(e, n);
													},
													$$slots: { default: !0 }
												});
											}), l(e, n);
										},
										$$slots: { default: !0 }
									});
								}), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}), l(e, n);
				},
				$$slots: { default: !0 }
			});
		}), l(e, t);
	}, fe = (t) => {
		var r = Ut();
		w(r, (e) => U(X, e), () => O(X)), A((e) => {
			n(r, 1, e), B(r, "aria-label", c.triggerAriaLabel), B(r, "aria-expanded", O(q));
		}, [() => p(`menu-trigger post-history-menu-trigger ${h()}`.trim())]), e("click", r, (e) => void oe(e)), e("keydown", r, se), C("pointerenter", r, function(...e) {
			(O(Q) ? Z.onpointerenter : void 0)?.apply(this, e);
		}), e("pointerdown", r, function(...e) {
			(O(Q) ? Z.onpointerdown : void 0)?.apply(this, e);
		}), C("focus", r, function(...e) {
			(O(Q) ? Z.onfocus : void 0)?.apply(this, e);
		}), l(t, r);
	};
	_(le, (e) => {
		O(te) ? e(ue) : O(Q) && Z.active ? e(de, 1) : e(fe, -1);
	}), l(r, ce), k();
}
m([
	"click",
	"keydown",
	"pointerdown"
]);
var Kt = {
	totalCount: 0,
	groups: []
};
function qt(e) {
	if (!nt(e.content)) return;
	let t = tt(e.content);
	if (t) return rt(e.tags ?? []).get(t)?.url;
}
function Jt(e) {
	let t = e.trim();
	return t ? nt(t) ? t : et(t) : "+";
}
function Yt(e, t) {
	return e ? e instanceof Map ? e.get(t) ?? null : e[t] ?? null : null;
}
function Xt(e) {
	try {
		return le(ce(e), 9, 4);
	} catch {
		return e.slice(0, 12);
	}
}
function Zt(e) {
	return e.profile?.displayName?.trim() || e.profile?.name?.trim() || Xt(e.pubkey);
}
async function Qt(e, t = Ie) {
	return e ? t.getReactionRecords(e) : [];
}
function $t(e, t) {
	if (e.length === 0) return Kt;
	let n = [], r = /* @__PURE__ */ new Map(), i = 0;
	for (let a of e) {
		if (a.kind !== 7) continue;
		i += 1;
		let e = Jt(a.content);
		if (!e) continue;
		let o = {
			eventId: a.eventId,
			pubkey: a.authorPubkey,
			profile: Yt(t, a.authorPubkey),
			createdAt: a.createdAt
		}, s = r.get(e), c = qt(a);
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
	return i === 0 ? Kt : {
		totalCount: i,
		groups: n
	};
}
var en = c("<div class=\"favorite-icon svg-icon post-preview-reaction-symbol\" aria-hidden=\"true\"></div>"), tn = c("<span class=\"post-preview-reaction-emoji-slot post-preview-reaction-emoji-failed\" role=\"img\" tabindex=\"0\"> </span>"), nn = c("<img class=\"post-preview-reaction-emoji\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), rn = c("<span class=\"post-preview-reaction-emoji-placeholder\" aria-hidden=\"true\"></span>"), an = c("<span class=\"post-preview-reaction-emoji-slot\"><!></span>"), on = c("<span class=\"post-preview-reaction-content\"> </span>"), sn = c("<span class=\"post-preview-reaction-count\"> </span>"), cn = c("<span class=\"single-actor-name svelte-j0ansb\"> </span>"), ln = c("<div class=\"post-preview-reaction-summary svelte-j0ansb\"><!> <!></div> <div class=\"post-preview-reaction-actors svelte-j0ansb\"></div> <!>", 1), un = c("<div></div>"), dn = {
	hash: "svelte-j0ansb",
	code: ".selectable.svelte-j0ansb {font:inherit;text-align:start;max-width:100%;min-width:0;}.has-named-actor.svelte-j0ansb {min-width:0;max-width:100%;}.selectable.svelte-j0ansb .post-preview-reaction-summary:where(.svelte-j0ansb),\n    .selectable.svelte-j0ansb .post-preview-reaction-actors:where(.svelte-j0ansb) {flex-shrink:0;}.single-actor-name.svelte-j0ansb {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.actor-selectable.svelte-j0ansb {padding:0;min-height:0;border:0;background:transparent;color:inherit;}.post-preview-reactions-panel {display:flex;flex-wrap:wrap;gap:4px;padding:0 16px;}.post-preview-reaction-chip {display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:4px 8px;border-radius:18px;background:color-mix(in srgb, var(--btn-bg), transparent 40%);color:var(--text);}.post-preview-reaction-summary {display:inline-flex;align-items:center;justify-content:center;gap:4px;row-gap:4px;flex-wrap:wrap;}.post-preview-reaction-content {font-size:20px;line-height:1;}.post-preview-reaction-count {font-size:1rem;line-height:1;color:var(--text-muted);}.post-preview-reaction-emoji-slot {display:inline-grid;margin:0;padding:0;}.post-preview-reaction-emoji,\n    .post-preview-reaction-emoji-placeholder {width:100%;height:100%;}.post-preview-reaction-emoji {display:block;margin:0;padding:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}.post-preview-reaction-emoji-placeholder {display:block;border-radius:4px;background:rgba(127, 127, 127, 0.18);}.post-preview-reaction-emoji-failed {display:inline-grid;place-items:center;overflow:hidden;border-radius:4px;background:rgba(127, 127, 127, 0.18);font-size:0.45em;line-height:1;white-space:nowrap;cursor:help;}.post-preview-reaction-actors {display:inline-flex;flex-wrap:wrap;gap:2px;align-items:center;}.post-preview-reaction-actor {display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:999px;overflow:hidden;flex:0 0 auto;}.post-preview-reaction-avatar,\n    .post-preview-reaction-avatar-image,\n    .post-preview-reaction-avatar-fallback {width:100%;height:100%;}.post-preview-reaction-avatar-image {object-fit:cover;}.post-preview-reaction-symbol {width:18px;height:18px;background-color:rgb(249, 24, 128);mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function fn(e, i) {
	t(i, !0), d(e, dn);
	let a = I(i, "emojiLoadStateByUrl", 19, () => ({})), o = I(i, "emojiImageMetaByUrl", 19, () => ({})), c = I(i, "showCount", 3, !0), u = I(i, "showSingleCount", 3, !1), p = I(i, "showSingleActorName", 3, !1);
	function m(e) {
		let t = o()[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 18 * t : 18}px;height:18px;vertical-align:bottom;`;
	}
	var v = F(), b = j(v), x = (e) => {
		var t = un();
		let o;
		h(t, 21, () => i.readModel.groups, (e) => e.content, (e, t) => {
			let n = z(() => O(t).reactors.length === 1 ? O(t).reactors[0] : null);
			var o = F(), d = j(o);
			f(d, () => i.onSelectActor && O(n) ? "button" : "div", !1, (e, o) => {
				H(e, (e, t) => ({
					type: i.onSelectActor && O(n) ? "button" : void 0,
					role: i.onSelectActor && O(n) ? "button" : void 0,
					"data-notification-event": O(n)?.eventId,
					class: "post-preview-reaction-chip",
					title: e,
					"aria-label": t,
					onclick: i.onSelectActor && O(n) ? () => i.onSelectActor?.(O(n).eventId) : void 0,
					[y]: { selectable: !!i.onSelectActor && !!O(n) }
				}), [() => O(n) ? Zt(O(n)) : void 0, () => i.onSelectActor && O(n) ? Zt(O(n)) : void 0], void 0, void 0, "svelte-j0ansb");
				var d = ln(), v = j(d), b = P(v), x = (e) => {
					var t = en();
					l(e, t);
				}, S = z(() => je(O(t).content)), C = (e) => {
					var n = F(), i = j(n), o = (e) => {
						var n = tn(), i = E(n, !0);
						A((e) => {
							r(n, e), B(n, "aria-label", O(t).content), B(n, "title", O(t).content), g(i, O(t).content);
						}, [() => m(O(t).emojiUrl)]), l(e, n);
					}, c = (e) => {
						var n = an(), i = P(n), o = (e) => {
							var n = nn();
							A(() => {
								B(n, "src", O(t).emojiUrl), B(n, "alt", O(t).content), B(n, "title", O(t).content);
							}), l(e, n);
						}, c = (e) => {
							var t = rn();
							l(e, t);
						};
						_(i, (e) => {
							a()[O(t).emojiUrl] === "ready" ? e(o) : e(c, -1);
						}), s(n), A((e) => r(n, e), [() => m(O(t).emojiUrl)]), l(e, n);
					};
					_(i, (e) => {
						a()[O(t).emojiUrl] === "failed" ? e(o) : e(c, -1);
					}), l(e, n);
				}, w = (e) => {
					var n = on(), r = E(n, !0);
					A(() => g(r, O(t).content)), l(e, n);
				};
				_(b, (e) => {
					O(S) ? e(x) : O(t).emojiUrl ? e(C, 1) : e(w, -1);
				});
				var D = T(b, 2), k = (e) => {
					var n = sn(), r = E(n, !0);
					A(() => g(r, O(t).count)), l(e, n);
				};
				_(D, (e) => {
					c() && (u() || O(t).count > 1) && e(k);
				}), s(v);
				var M = T(v, 2);
				h(M, 21, () => O(t).reactors, (e) => e.eventId, (e, t) => {
					let r = z(() => Zt(O(t)));
					var a = F(), o = j(a);
					f(o, () => i.onSelectActor && !O(n) ? "button" : "span", !1, (e, a) => {
						H(e, () => ({
							type: i.onSelectActor && !O(n) ? "button" : void 0,
							role: i.onSelectActor && !O(n) ? "button" : void 0,
							"data-notification-event": O(t).eventId,
							class: "post-preview-reaction-actor",
							title: O(r),
							"aria-label": O(r),
							onclick: i.onSelectActor && !O(n) ? () => i.onSelectActor?.(O(t).eventId) : void 0,
							[y]: { "actor-selectable": !!i.onSelectActor && !O(n) }
						}), void 0, void 0, void 0, "svelte-j0ansb");
						{
							let e = z(() => O(t).profile?.displayName), n = z(() => O(t).profile?.name), i = z(() => O(t).profile?.picture || "");
							Ge(a, {
								get pubkeyHex() {
									return O(t).pubkey;
								},
								get displayName() {
									return O(e);
								},
								get name() {
									return O(n);
								},
								get src() {
									return O(i);
								},
								get alt() {
									return O(r);
								},
								rootClassName: "post-preview-reaction-avatar",
								imageClassName: "post-preview-reaction-avatar-image",
								fallbackClassName: "post-preview-reaction-avatar-fallback",
								get fallbackAriaLabel() {
									return O(r);
								},
								fallbackDelayMs: 0
							});
						}
					}), l(e, a);
				}), s(M);
				var N = T(M, 2), I = (e) => {
					var t = cn(), r = E(t, !0);
					A((e, n) => {
						B(t, "title", e), g(r, n);
					}, [() => Zt(O(n)), () => Zt(O(n))]), l(e, t);
				};
				_(N, (e) => {
					O(n) && p() && e(I);
				}), l(o, d);
			}), l(e, o);
		}), s(t), A(() => o = n(t, 1, "post-preview-reactions-panel svelte-j0ansb", null, o, { "has-named-actor": p() })), l(e, t);
	};
	_(b, (e) => {
		i.readModel.totalCount > 0 && e(x);
	}), l(e, v), k();
}
var pn = c("<p class=\"zap-receipt-comment svelte-ccf03v\"> </p>"), mn = c("<div class=\"zap-receipt-indented svelte-ccf03v\"><!></div>"), hn = c("<div class=\"zap-receipt-summary svelte-ccf03v\"><div class=\"zap-receipt-row svelte-ccf03v\"><span class=\"zap-receipt-person svelte-ccf03v\"><!> <span class=\"zap-receipt-name svelte-ccf03v\"> </span></span> <!></div> <!> <!></div>"), gn = {
	hash: "svelte-ccf03v",
	code: "\n    /* Avatar, name and amount on one row (the name is shortened); the comment follows below, under the name. */.zap-receipt-summary.svelte-ccf03v {display:flex;flex-direction:column;gap:2px;min-width:0;padding-inline-start:6px;}.zap-receipt-row.svelte-ccf03v {display:flex;flex-wrap:nowrap;align-items:center;gap:8px;min-width:0;color:var(--btn-post-preview-action);--zap-receipt-icon-size: 20px;}.zap-receipt-person.svelte-ccf03v {display:inline-flex;flex:0 1 auto;align-items:center;gap:6px;min-width:0;}.zap-receipt-name.svelte-ccf03v {min-width:0;overflow:hidden;color:var(--text);font-weight:600;text-overflow:ellipsis;white-space:nowrap;}.zap-receipt-avatar {flex:0 0 auto;width:24px;height:24px;border-radius:50%;overflow:hidden;}.zap-receipt-avatar-image,\n    .zap-receipt-avatar-fallback {width:100%;height:100%;object-fit:cover;}.zap-receipt-comment.svelte-ccf03v {margin:0;padding-inline-start:30px;color:var(--text);overflow-wrap:anywhere;white-space:pre-wrap;}.zap-receipt-indented.svelte-ccf03v {padding-inline-start:30px;}"
};
function _n(e, n) {
	t(n, !0), d(e, gn);
	let r = I(n, "relayHints", 19, () => []), i = I(n, "showRecipient", 3, !0), a = I(n, "showComment", 3, !0), o = I(n, "verifySigner", 3, !0), c = z(() => Xe(n.event)), u = z(() => O(c) ? Ze.getReactiveEntry(O(c).senderPubkey)?.profile ?? null : null), f = z(() => O(c) ? Ze.getReactiveEntry(O(c).recipientPubkey)?.profile ?? null : null), p = z(() => o() ? Re.status(n.event) : "unknown");
	R(() => {
		let e = O(c);
		if (!e) return;
		let t = {
			rxNostr: n.rxNostr,
			additionalRelays: r()
		};
		for (let n of i() ? [e.senderPubkey, e.recipientPubkey] : [e.senderPubkey]) Ze.getReactiveEntry(n) || Ze.getProfile(n, t).catch(() => null);
		o() && Re.ensure(e.recipientPubkey, {
			rxNostr: n.rxNostr,
			relayHints: r()
		});
	});
	let m = z(() => O(c) ? ue(O(u), O(c).senderPubkey) : "");
	var h = F(), v = j(h), y = (e) => {
		var t = hn(), r = P(t), o = P(r), d = P(o);
		{
			let e = z(() => O(u)?.displayName), t = z(() => O(u)?.name), n = z(() => O(u)?.picture ?? "");
			Ge(d, {
				get pubkeyHex() {
					return O(c).senderPubkey;
				},
				get displayName() {
					return O(e);
				},
				get name() {
					return O(t);
				},
				get src() {
					return O(n);
				},
				alt: "",
				rootClassName: "zap-receipt-avatar",
				imageClassName: "zap-receipt-avatar-image",
				fallbackClassName: "zap-receipt-avatar-fallback",
				fallbackAriaLabel: ""
			});
		}
		var h = T(d, 2), v = E(h, !0);
		s(o);
		var y = T(o, 2);
		{
			let e = z(() => i() ? ue(O(f), O(c).recipientPubkey) : null);
			Me(y, {
				get amountMsat() {
					return O(c).amountMsat;
				},
				get signerStatus() {
					return O(p);
				},
				get recipientName() {
					return O(e);
				}
			});
		}
		s(r);
		var b = T(r, 2), x = (e) => {
			var t = pn(), n = E(t, !0);
			A(() => g(n, O(c).comment)), l(e, t);
		}, S = z(() => a() && O(c).comment.trim());
		_(b, (e) => {
			O(S) && e(x);
		});
		var C = T(b, 2), w = (e) => {
			var t = mn(), n = P(t);
			Fe(n, { kind: "profileZap" }), s(t), l(e, t);
		};
		_(C, (e) => {
			O(c).targetEventId || e(w);
		}), s(t), A(() => {
			B(t, "data-zap-receipt-id", n.event.id), B(t, "data-zap-signer", O(p)), B(h, "title", O(m)), g(v, O(m));
		}), l(e, t);
	}, b = (e) => {
		Fe(e, { kind: "invalid" });
	};
	_(v, (e) => {
		O(c) ? e(y) : e(b, -1);
	}), l(e, h), k();
}
var vn = c("<div class=\"xmark-icon svg-icon svelte-10wau4w\"></div>"), yn = c("<!> <!>", 1), bn = c("<pre class=\"raw-json-content svelte-10wau4w\"><code> </code></pre>"), xn = c("<!> <!> <!>", 1), Sn = c("<div class=\"raw-json-heading svelte-10wau4w\"><h2 class=\"svelte-10wau4w\"> </h2></div> <!>", 1), Cn = {
	hash: "svelte-10wau4w",
	code: ".xmark-icon.svelte-10wau4w {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-raw-json-dialog .dialog-content {padding:8px;}.post-history-raw-json-dialog--tabs {height:min(80svh, 720px);max-height:calc(100svh - 24px);}.post-history-raw-json-dialog--tabs .dialog-content {flex:1 1 0;min-height:0;max-height:none;overflow:hidden;box-sizing:border-box;align-items:stretch;}.raw-json-heading.svelte-10wau4w {width:100%;flex:0 0 auto;}.raw-json-heading.svelte-10wau4w h2:where(.svelte-10wau4w) {margin:0;font-size:1.1rem;}.raw-json-tabs {display:flex;width:100%;box-sizing:border-box;gap:4px;margin-top:8px;border-bottom:1px solid var(--border-hr);}.raw-json-tabs-root,\n    .raw-json-panel {width:100%;min-width:0;}.raw-json-tabs-root {display:flex;flex:1 1 0;flex-direction:column;min-height:0;overflow:hidden;}.raw-json-panel[data-state=\"active\"] {display:flex;flex:1 1 0;min-height:0;overflow:hidden;}.post-history-raw-json-dialog--tabs .raw-json-content {flex:1 1 0;min-height:0;height:auto;}.raw-json-tabs button {border:0;border-bottom:2px solid transparent;padding:6px 10px;background:transparent;color:var(--text);font:inherit;cursor:pointer;}.raw-json-tabs button[data-state=\"active\"] {border-bottom-color:var(--accent-color);}.raw-json-content.svelte-10wau4w {width:100%;min-width:0;box-sizing:border-box;height:100%;margin:10px 0 0;padding:8px;overflow:auto;border:1px solid var(--border-hr);border-radius:6px;background:color-mix(in srgb, var(--dialog-bg), var(--text) 4%);color:var(--text);font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,\n            \"Liberation Mono\", monospace;font-size:0.82rem;line-height:1.45;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;}.post-history-raw-json-dialog {max-width:min(760px, calc(100% - 10px));}"
};
function wn(e, n) {
	t(n, !0), d(e, Cn);
	let r = () => L(Y, "$_", o), [o, c] = M(), u = I(n, "open", 15, !1), f = I(n, "resetKey", 3, 0), p = I(n, "loadPayloadEvent", 3, void 0), m = I(n, "observePayloadStatus", 3, void 0), h = I(n, "onOpenChange", 3, void 0), y = V("structure"), b = V(void 0), S, C, w = 0, D = -1, N = z(() => he(n.rawEvent) && _e(n.rawEvent) ? n.rawEvent : null), H = z(() => p() !== void 0 && O(N) !== null), W = z(() => JSON.stringify(n.rawEvent, null, 2) ?? ""), G = z(() => O(b) ? JSON.stringify(O(b), null, 2) ?? "" : "");
	function K() {
		w += 1, S?.abort(), S = void 0, C?.(), C = void 0, U(y, "structure"), U(b, void 0);
	}
	ee(K), R(() => {
		let e = f();
		e !== D && K(), D = e;
	});
	async function q(e) {
		if (U(y, e, !0), e !== "payload" || O(b) !== void 0 || !O(N) || !p()) return;
		let t = new AbortController();
		S?.abort(), S = t;
		let n = ++w, r = O(N).id;
		C?.(), C = m()?.(O(N), (e) => {
			(e === "deleted" || e === "invalid") && u() && O(N)?.id === r && U(b, null);
		});
		try {
			let e = await p()(O(N), t.signal);
			!t.signal.aborted && n === w && U(b, e, !0);
		} catch {
			!t.signal.aborted && n === w && U(b, null);
		} finally {
			n === w && (S = void 0);
		}
	}
	function J(e) {
		e || (K(), h()?.(!1));
	}
	{
		let t = (e) => {
			var t = F(), n = j(t);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = z(() => r()("global.close"));
						$(e, x(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return O(t);
							},
							children: (e, t) => {
								var n = vn();
								A((e) => B(n, "aria-label", e), [() => r()("global.close")]), l(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				i(n, () => lt, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			l(e, t);
		}, n = z(() => r()("postHistory.rawJsonTitle")), o = z(() => r()("postHistory.rawJsonDescription")), c = z(() => O(H) ? "post-history-raw-json-dialog post-history-raw-json-dialog--tabs" : "post-history-raw-json-dialog");
		ct(e, {
			onOpenChange: J,
			get title() {
				return O(n);
			},
			get description() {
				return O(o);
			},
			get contentClass() {
				return O(c);
			},
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return u();
			},
			set open(e) {
				u(e);
			},
			footer: t,
			children: (e, t) => {
				var n = Sn(), o = j(n), c = P(o), u = E(c, !0);
				s(o);
				var d = T(o, 2), f = (e) => {
					var t = F(), n = j(t);
					i(n, () => Ke, (e, t) => {
						t(e, {
							get value() {
								return O(y);
							},
							onValueChange: (e) => void q(e),
							class: "raw-json-tabs-root",
							children: (e, t) => {
								var n = xn(), r = j(n);
								i(r, () => qe, (e, t) => {
									t(e, {
										class: "raw-json-tabs",
										children: (e, t) => {
											var n = yn(), r = j(n);
											i(r, () => Ye, (e, t) => {
												t(e, {
													value: "structure",
													children: (e, t) => {
														a();
														var n = v("Structure");
														l(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var o = T(r, 2);
											i(o, () => Ye, (e, t) => {
												t(e, {
													value: "payload",
													children: (e, t) => {
														a();
														var n = v("Payload");
														l(e, n);
													},
													$$slots: { default: !0 }
												});
											}), l(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var o = T(r, 2);
								i(o, () => Je, (e, t) => {
									t(e, {
										value: "structure",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = bn(), r = P(n), i = E(r, !0);
											s(n), A(() => g(i, O(W))), l(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var c = T(o, 2);
								i(c, () => Je, (e, t) => {
									t(e, {
										value: "payload",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = bn(), r = P(n), i = E(r, !0);
											s(n), A(() => g(i, O(G))), l(e, n);
										},
										$$slots: { default: !0 }
									});
								}), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}), l(e, t);
				}, p = (e) => {
					var t = bn(), n = P(t), r = E(n, !0);
					s(t), A(() => g(r, O(W))), l(e, t);
				};
				_(d, (e) => {
					O(H) ? e(f) : e(p, -1);
				}), A((e) => g(u, e), [() => r()("postHistory.rawJsonTitle")]), l(e, n);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	k(), c();
}
var Tn = c("<div><!></div>"), En = {
	hash: "svelte-1yd56n0",
	code: ".post-preview-toggle-row.svelte-1yd56n0 {display:flex;&.post-preview-toggle-hidden {visibility:hidden;pointer-events:none;}&.post-preview-toggle-overlay {position:absolute;inset-inline-end:0;inset-block-end:0;z-index:1;padding-inline-start:12px;background:linear-gradient(90deg, transparent, var(--dialog-bg) 18%);}&.post-preview-toggle-flow {position:static;align-self:flex-end;padding:0;background:none;}.ehagaki-app-root & button.post-preview-toggle-button,\n        .ehagaki-app-root & button.post-preview-toggle-button:hover {color:var(--text-muted);font-size:0.875rem;font-weight:normal;min-height:24px;padding:0;background:transparent;}\n\n        @media (hover: hover) and (pointer: fine) {.ehagaki-app-root & button.post-preview-toggle-button:hover {text-decoration:underline;}\n        }}"
};
function Dn(e, r) {
	t(r, !0), d(e, En);
	let i = () => L(Y, "$_", o), [o, c] = M(), u = I(r, "visible", 3, !0), f = I(r, "placement", 3, "inline");
	var p = Tn();
	let m;
	var h = P(p);
	{
		let e = z(() => !u());
		$(h, {
			type: "button",
			class: "post-preview-action-button post-preview-toggle-button",
			get "aria-expanded"() {
				return r.expanded;
			},
			get "aria-controls"() {
				return r.controls;
			},
			get disabled() {
				return O(e);
			},
			get onClick() {
				return r.onToggle;
			},
			children: (e, t) => {
				a();
				var n = v();
				A((e) => g(n, e), [() => r.expanded ? i()("postHistory.collapse") : i()("postHistory.expand")]), l(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	s(p), A(() => m = n(p, 1, "post-preview-toggle-row svelte-1yd56n0", null, m, {
		"post-preview-toggle-overlay": f() === "overlay" && (!r.expanded || !u()),
		"post-preview-toggle-flow": f() === "overlay" && r.expanded && u(),
		"post-preview-toggle-hidden": !u()
	})), l(e, p), k(), c();
}
function On({ getShow: e, getSessionOpen: t = e, getPosts: n, getContainer: r, maxLines: i = 5 }) {
	let a = V(b({})), o = V(b({})), s = {}, c = null, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), d = !1, f = null, p = 0;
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
		let t = Object.keys(O(a)), n = Object.keys(e);
		t.length === n.length && t.every((t) => O(a)[t] === e[t]) || U(a, e, !0);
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
				let t = O(a)[e.eventId];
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
		let e = ++p, t = S().then(() => {
			e === p && (f = null, _());
		});
		return f = t, t;
	}
	function y(e) {
		return e ? u.add(e) : d = !0, v();
	}
	function x(e) {
		if (e === void 0) return y();
		let t = !1;
		for (let n of e) n && (u.add(n), t = !0);
		return t ? v() : f ?? Promise.resolve();
	}
	function C() {
		let e = r();
		typeof ResizeObserver < "u" && e && (c || (c = new ResizeObserver(() => {
			y();
		}), c.observe(e)));
	}
	function w() {
		c?.disconnect(), c = null;
	}
	function T() {
		p++, f = null, w(), s = {};
	}
	function E() {
		T(), g({}), U(o, {}, !0), s = {}, l.clear(), u.clear(), d = !1, w();
	}
	function D(e) {
		return O(o)[e.eventId] ?? !1;
	}
	function k(e) {
		U(o, {
			...O(o),
			[e]: !O(o)[e]
		}, !0);
	}
	function A(e) {
		return e.forceCollapsible === !0 || (O(a)[e.eventId] ?? !1);
	}
	return R(() => {
		t() || N(E);
	}), R(() => {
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
	}), R(() => {
		if (e() && r()) return C(), () => {
			w();
		};
	}), ee(() => {
		w();
	}), {
		suspend: T,
		previewRef: h,
		isPostExpanded: D,
		remeasure: x,
		togglePostExpanded: k,
		shouldCollapsePost: A
	};
}
var kn = [
	1,
	6,
	7,
	16,
	42,
	1111
];
function An() {
	return {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	};
}
function jn(e, t) {
	return !t || e.pubkeyHex !== t || typeof e.deletedAt == "number" ? !1 : kn.includes(e.kind) && typeof e.eventId == "string" && e.eventId.length > 0;
}
function Mn(e, t = Math.floor(Date.now() / 1e3), n) {
	let r = [["e", e.eventId], ["k", String(e.kind)]];
	return n && r.push(["e", n], ["k", "36"]), {
		kind: 5,
		pubkey: e.pubkeyHex,
		content: "",
		tags: r,
		created_at: t
	};
}
function Nn(e, t, n) {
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
var Pn = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? ye,
			keyManager: e.keyManager ?? ae,
			window: e.window ?? (typeof window < "u" ? window : {}),
			console: e.console ?? (globalThis.console === void 0 ? An() : globalThis.console),
			seckeySignerFn: e.seckeySignerFn ?? de,
			getNip46SignerForSessionFn: e.getNip46SignerForSessionFn ?? ((e) => oe.getSignerForSession(e)),
			getParentClientSignerFn: e.getParentClientSignerFn ?? (() => ie.getSigner()),
			writeRelaysStore: e.writeRelaysStore ?? ot,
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
		if (be() && G.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value).length === 0) return {
			success: !1,
			error: "no_write_relays"
		};
		let r = () => Z(this.deps.authStateStore, n);
		if (!jn(e.post, n)) return {
			success: !1,
			error: "deletion_request_not_allowed"
		};
		let i = () => re({
			auth: t,
			pubkey: n,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => this.deps.window.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn(e),
				parentClient: () => this.deps.getParentClientSignerFn(),
				nosskey: (e, t) => Q(this.deps.authStateStore, e, t),
				getSecretKey: (e) => se(this.deps.keyManager, e),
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
		let o = e.post.rawEvent, s = J(o) ? ge(o) : null, c, l = () => (c === void 0 && (c = he(e.post.rawEvent)), c ? o : void 0), u, d = !1;
		if (s) {
			let t = l();
			t && (u = await this.resolveAssociatedPayload(e.post, e.rxNostr, t, s), d = !u);
		}
		let f = Mn(e.post, Math.floor(this.deps.now() / 1e3), u?.id), p;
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
		let m = pe(p);
		if (!m) return {
			success: !1,
			error: "post_error"
		};
		let h = Nn(e.post, this.deps.writeRelaysStore.value, u), g;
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
				o = await me(fe, e.pubkeyHex);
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
				relayConfig: st.value
			});
			try {
				let t = await s.promise;
				if (!t.event || !ve(n, t.event, r.eventId)) return;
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
		if (a || ve(n, o, r.eventId)) return {
			id: r.eventId,
			acceptedRelays: i.acceptedRelays,
			fetchedRelays: i.fetchedRelays
		};
	}
}({ storeSignedEventsFn: (e, t) => Ce.storeSignedEventsBestEffort(e, t) });
function Fn() {
	return {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	};
}
function In(e) {
	let t = e.rawEvent;
	if (!t || typeof t != "object") return null;
	let n = t;
	return typeof n.id != "string" || typeof n.pubkey != "string" || typeof n.created_at != "number" || typeof n.kind != "number" || !Array.isArray(n.tags) || typeof n.content != "string" || typeof n.sig != "string" ? null : n;
}
var Ln = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			writeRelaysStore: e.writeRelaysStore ?? ot,
			console: e.console ?? (globalThis.console === void 0 ? Fn() : globalThis.console)
		};
	}
	async broadcast(e) {
		if (!e.rxNostr || ye.value.type === "npub") return {
			success: !1,
			error: "nostr_not_ready"
		};
		let t = e.rxNostr, n = In(e.post);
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
export { mt as _, On as a, _n as c, $t as d, Qt as f, kt as g, Mt as h, Pn as i, fn as l, Lt as m, In as n, Dn as o, Gt as p, jn as r, wn as s, Ln as t, Kt as u };

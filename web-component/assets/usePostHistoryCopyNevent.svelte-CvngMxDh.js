import { $ as e, B as x, Bt as ro, Et as $, F as i, H as a, Ht as o, I as s, It as c, J as l, M as u, N as d, O as f, Ot as p, Pt as m, Q as h, R as g, Rt as _, St as v, Vt as y, W as b, Y as t, _ as S, _t as C, a as w, at as T, bt as E, et as D, f as O, i as A, j, k, mt as M, o as N, ot as P, pt as F, q as I, qt as L, r as R, s as z, st as B, t as V, tt as ee, vt as H, x as U, xt as W, y as te, zt as G } from "./index-client-w1jwvPgF.js";
import { $a as ne, $i as K, $l as re, Ai as q, Bs as J, Cc as ie, Do as Y, Dt as ae, Ei as oe, Fr as se, Ga as ce, Hs as X, Ja as Z, Nc as le, Pc as ue, Qa as de, Rs as et, Sl as tt, Ua as nt, Ut as rt, X as it, Xa as at, Xl as ot, Ya as st, Yl as ct, Za as lt, Zi as ut, _c as dt, _l as en, aa, al, au, b as an, ba as on, bc as sn, ca, cc, cl, co, ds, fs as tr, gl as nr, hi as rr, iu, ji as ar, js as or, lo, ls, lu, mo as ur, mr as dr, ol, ps as ti, qt as ni, so, su, tl as Q, tu, uc, ul, uo, us, yc as ui, yi as di, zr as ea, zs as ta } from "./App-BWe8HNPG.js";
import { n as na } from "./appRuntimeEnvironment-DpZHE72H.js";
import { n as ra } from "./relayConfigUtils-2eD6VlSs.js";
import { i as ia, o as tn, s as oa } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { t as sa } from "./menu-separator-Da5KoB6r.js";
import { i as cn, n as la, r as ua, t as da } from "./tabs-trigger-R-NxcYqj.js";
var eo = t("<div class=\"collapse-content-icon svg-icon svelte-fmwvdn\" aria-hidden=\"true\"></div>"), to = t("<div><!></div>"), no = {
	hash: "svelte-fmwvdn",
	code: "\n    /* Takes no height, so showing it never moves the content; the button extends upward from it. */.sticky.svelte-fmwvdn {position:sticky;\n        /* Sticky counts from inside the dialog's 16px padding; this leaves 12px to its edge. */bottom:-4px;z-index:3;width:100%;height:0;}.sticky.svelte-fmwvdn button.post-history-floating-collapse-button {position:absolute;inset:auto auto 0 50%;translate:-50% 0;}.floating-collapse.svelte-fmwvdn button.post-history-floating-collapse-button {width:50px;height:50px;min-width:50px;min-height:50px;padding:0;--btn-bg: color-mix(in srgb, color-mix(in srgb, var(--text) 14%, var(--dialog-bg)) 75%, transparent);--button-hover-bg: color-mix(in srgb, color-mix(in srgb, var(--text) 22%, var(--dialog-bg)) 85%, transparent);background-color:var(--btn-bg);backdrop-filter:blur(1px);}.collapse-content-icon.svelte-fmwvdn {mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;opacity:0.8;}"
};
function n(e, t) {
	G(t, !0), u(e, no);
	let n = () => z(Q, "$_", r), [r, i] = N(), a = R(t, "sticky", 3, !1);
	var s = to();
	let c;
	var l = C(s);
	{
		let e = m(() => n()("postHistory.collapse")), r = m(() => n()("postHistory.collapse"));
		Z(l, {
			type: "button",
			variant: "default",
			shape: "rounded",
			className: "post-history-floating-collapse-button",
			contentLayout: "icon",
			get ariaLabel() {
				return T(e);
			},
			get title() {
				return T(r);
			},
			get onClick() {
				return t.onCollapse;
			},
			children: (e, t) => {
				var n = eo();
				I(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	o(s), F(() => c = k(s, 1, "floating-collapse svelte-fmwvdn", null, c, { sticky: a() })), I(e, s), _(), i();
}
var io = t("<div class=\"repost-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ao = {
	hash: "svelte-1s9x7c7",
	code: ".repost-icon {mask-image:var(--ehagaki-icon-7265706f73742e737667);}"
}, oo = t("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ri = t("<div class=\"raw-json-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), dn = t("<!> <!>", 1), sr = t("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ci = t("<div class=\"broadcast-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), es = t("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ts = t("<!> <!> <!> <!> <!>", 1), ns = {
	hash: "svelte-8tu42h",
	code: ".open-in-new-icon {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function r(e, t) {
	G(t, !0), u(e, ns);
	let n = () => z(Q, "$_", r), [r, o] = N(), c = (e) => {
		var r = l(), a = H(r);
		i(a, () => ur, (e, r) => {
			r(e, {
				class: "menu-action-button",
				get onpointerdown() {
					return t.onCopyPointerDown;
				},
				get onSelect() {
					return t.onCopyNevent;
				},
				children: (e, r) => {
					var i = oo(), a = H(i);
					let o;
					var s = W(a, 2), c = E(s, !0);
					F((e, t) => {
						o = f(a, "", o, { "mask-image": e }), b(c, t);
					}, [() => `url("${dr("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => t.copyFailed ? n()("postHistory.copyFailed") : n()(p() === 0 ? "postHistory.copyProfile" : "postHistory.copyNevent")]), I(e, i);
				},
				$$slots: { default: !0 }
			});
		}), I(e, r);
	}, d = (e) => {
		var r = dn(), o = H(r), s = (e) => {
			(function(e, t) {
				G(t, !0), u(e, ao);
				let [n, r] = N(), a = R(t, "pending", 3, !1);
				var o = l(), s = H(o);
				i(s, () => ur, (e, r) => {
					r(e, {
						class: "menu-action-button",
						get disabled() {
							return a();
						},
						get onSelect() {
							return t.onSelect;
						},
						children: (e, t) => {
							var r = io(), i = W(H(r), 2), o = E(i, !0);
							F((e) => b(o, e), [() => z(Q, "$_", n)(a() ? "repost.sending" : "repost.action")]), I(e, r);
						},
						$$slots: { default: !0 }
					});
				}), I(e, o), _(), r();
			})(e, {
				get pending() {
					return y();
				},
				get onSelect() {
					return v();
				}
			});
		};
		a(o, (e) => {
			v() && e(s);
		});
		var c = W(o, 2);
		i(c, () => ur, (e, r) => {
			r(e, {
				class: "menu-action-button",
				onSelect: () => t.onShowRawJson(),
				children: (e, t) => {
					var r = ri(), i = H(r);
					let a;
					var o = W(i, 2), s = E(o, !0);
					F((e, t) => {
						a = f(i, "", a, { "mask-image": e }), b(s, t);
					}, [() => `url("${dr("icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => n()("postHistory.rawJson")]), I(e, r);
				},
				$$slots: { default: !0 }
			});
		}), I(e, r);
	}, p = R(t, "kind", 3, void 0), m = R(t, "externalClientLabel", 3, void 0), h = R(t, "onOpenExternalClient", 3, void 0), g = R(t, "afterExternalClient", 3, void 0), v = R(t, "onRepost", 3, void 0), y = R(t, "repostPending", 3, !1);
	var x = ts(), S = H(x), C = (e) => {
		var t = dn(), n = H(t);
		i(n, () => ur, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get onSelect() {
					return h();
				},
				children: (e, t) => {
					var n = sr(), r = W(H(n), 2), i = E(r, !0);
					F(() => b(i, m())), I(e, n);
				},
				$$slots: { default: !0 }
			});
		});
		var r = W(n, 2);
		i(r, () => sa, (e, t) => {
			t(e, { class: "post-history-menu-separator" });
		}), I(e, t);
	};
	a(S, (e) => {
		m() && h() && e(C);
	});
	var w = W(S, 2);
	s(w, () => g() ?? L);
	var T = W(w, 2), D = (e) => {
		var t = dn(), n = H(t);
		d(n);
		var r = W(n, 2);
		c(r), I(e, t);
	}, O = (e) => {
		var t = dn(), n = H(t);
		c(n);
		var r = W(n, 2);
		d(r), I(e, t);
	};
	a(T, (e) => {
		t.order === "raw-json-first" ? e(D) : e(O, -1);
	});
	var A = W(T, 2), j = (e) => {
		var r = l(), a = H(r);
		i(a, () => ur, (e, r) => {
			r(e, {
				class: "menu-action-button",
				get disabled() {
					return t.broadcastSending;
				},
				get onpointerdown() {
					return t.onBroadcastPointerDown;
				},
				get onSelect() {
					return t.onBroadcastPost;
				},
				children: (e, t) => {
					var r = ci(), i = H(r);
					let a;
					var o = W(i, 2), s = E(o, !0);
					F((e, t) => {
						a = f(i, "", a, { "mask-image": e }), b(s, t);
					}, [() => `url("${dr("icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => n()("postHistory.broadcast")]), I(e, r);
				},
				$$slots: { default: !0 }
			});
		}), I(e, r);
	};
	a(A, (e) => {
		t.showBroadcast && e(j);
	});
	var k = W(A, 2), M = (e) => {
		var r = dn(), o = H(r), s = (e) => {
			var t = l(), n = H(t);
			i(n, () => sa, (e, t) => {
				t(e, { class: "post-history-menu-separator" });
			}), I(e, t);
		};
		a(o, (e) => {
			t.showDeleteSeparator && e(s);
		});
		var c = W(o, 2);
		i(c, () => ur, (e, r) => {
			r(e, {
				class: "menu-action-button menu-action-button-danger",
				get disabled() {
					return t.deletionSending;
				},
				onSelect: () => t.onOpenDeleteConfirm(),
				children: (e, r) => {
					var i = es(), a = H(i);
					let o;
					var s = W(a, 2), c = E(s, !0);
					F((e, t) => {
						o = f(a, "", o, { "mask-image": e }), b(c, t);
					}, [() => `url("${dr("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => t.deletionSending ? n()("postHistory.deleteSending") : n()("postHistory.delete")]), I(e, i);
				},
				$$slots: { default: !0 }
			});
		}), I(e, r);
	};
	a(k, (e) => {
		t.showDelete && e(M);
	}), I(e, x), _(), o();
}
var rs = 1e3;
function is(e) {
	let t = p(!1), n = !1;
	async function r(n, r) {
		let i = n !== null && rr() === n;
		$(t, !0), await P();
		let a = e();
		a && a !== n && (r(a), i && rr() !== a && a.focus({ preventScroll: !0 }));
	}
	return {
		get active() {
			return T(t);
		},
		onpointerenter: function(e) {
			T(t) || e.pointerType === "touch" || r(e.currentTarget, (t) => {
				t.dispatchEvent(function(e) {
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
				}(e));
			});
		},
		onpointerdown: function(e) {
			if (T(t)) return;
			n = !0;
			let r = e.currentTarget, i = (r instanceof Node ? r.ownerDocument : null) ?? document, a = () => {
				n = !1, clearTimeout(o), i.removeEventListener("click", a, !0), i.removeEventListener("pointercancel", a, !0);
			}, o = setTimeout(a, rs);
			i.addEventListener("click", a, !0), i.addEventListener("pointercancel", a, !0);
		},
		onfocus: function(e) {
			T(t) || n || r(e.currentTarget, (e) => {
				e.focus({ preventScroll: !0 });
			});
		}
	};
}
var as = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"tooltipContent",
	"children",
	"onClick",
	"ariaLabel"
]), os = t("<!> <!>", 1);
function ss(e, t) {
	G(t, !0);
	let n = R(t, "onClick", 3, void 0), r = R(t, "ariaLabel", 3, ""), o = A(t, as), c = na().overlayTarget, u = p(null), d = is(() => T(u));
	var f = l(), g = H(f), v = (e) => {
		var a = l(), d = H(a);
		i(d, () => at, (e, a) => {
			a(e, {
				children: (e, a) => {
					var d = l(), f = H(d);
					i(f, () => ne, (e, a) => {
						a(e, {
							delayDuration: 500,
							children: (e, a) => {
								var d = os(), f = H(d);
								{
									let e = (e, i) => {
										let a = m(() => {
											let { onclick: e, ...t } = (i?.()).props;
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										Z(e, w(() => o, () => T(a).restProps, {
											get ariaLabel() {
												return r();
											},
											onClick: (e) => {
												let t = n()?.(e);
												return typeof T(a).tooltipOnclick == "function" && T(a).tooltipOnclick(e), t;
											},
											get ref() {
												return T(u);
											},
											set ref(e) {
												$(u, e, !0);
											},
											children: (e, n) => {
												var r = l(), i = H(r);
												s(i, () => t.children ?? L), I(e, r);
											},
											$$slots: { default: !0 }
										}));
									};
									i(f, () => lt, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var p = W(f, 2);
								i(p, () => Y, (e, n) => {
									n(e, {
										get to() {
											return c;
										},
										children: (e, n) => {
											var r = l(), a = H(r);
											i(a, () => de, (e, n) => {
												n(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, n) => {
														y();
														var r = h();
														F(() => b(r, t.tooltipContent)), I(e, r);
													},
													$$slots: { default: !0 }
												});
											}), I(e, r);
										},
										$$slots: { default: !0 }
									});
								}), I(e, d);
							},
							$$slots: { default: !0 }
						});
					}), I(e, d);
				},
				$$slots: { default: !0 }
			});
		}), I(e, a);
	}, x = (e) => {
		Z(e, w(() => o, {
			get ariaLabel() {
				return r();
			},
			get onClick() {
				return n();
			},
			get onpointerenter() {
				return d.onpointerenter;
			},
			get onpointerdown() {
				return d.onpointerdown;
			},
			get onfocus() {
				return d.onfocus;
			},
			get ref() {
				return T(u);
			},
			set ref(e) {
				$(u, e, !0);
			},
			children: (e, n) => {
				var r = l(), i = H(r);
				s(i, () => t.children ?? L), I(e, r);
			},
			$$slots: { default: !0 }
		}));
	};
	a(g, (e) => {
		d.active ? e(v) : e(x, -1);
	}), I(e, f), _();
}
var cs = t("<div aria-hidden=\"true\"></div>"), cr = {
	hash: "svelte-r1wuvj",
	code: ".post-preview-footer .metadata-action-icon.svg-icon.svelte-r1wuvj {width:var(--post-history-preview-action-icon-size);height:var(--post-history-preview-action-icon-size);}.composer-target-mention-icon.svelte-r1wuvj {mask-image:var(--ehagaki-icon-616c7465726e6174655f656d61696c5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-icon.svelte-r1wuvj {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function li(e, t) {
	G(t, !0), u(e, cr);
	let [n, r] = N(), i = R(t, "disabled", 3, !1), a = m(() => z(Q, "$_", n)(t.type === "mention" ? "composerTarget.mention" : "composerTarget.post"));
	{
		let n = m(() => `post-preview-action-button post-history-action-button${t.type === "mention" ? " composer-target-mention-button" : ""}`);
		ss(e, {
			type: "button",
			get className() {
				return T(n);
			},
			get ariaLabel() {
				return T(a);
			},
			contentLayout: "icon",
			shape: "rounded",
			get disabled() {
				return i();
			},
			get onClick() {
				return t.onClick;
			},
			get tooltipContent() {
				return T(a);
			},
			children: (e, n) => {
				var r = cs();
				let i;
				F(() => i = k(r, 1, "metadata-action-icon svg-icon svelte-r1wuvj", null, i, {
					"composer-target-mention-icon": t.type === "mention",
					"post-icon": t.type === "channel"
				})), I(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	_(), r();
}
var er = t("<div aria-hidden=\"true\"></div>"), ec = t("<span class=\"reaction-action-error svelte-kvh7jt\" role=\"alert\"> </span>"), tc = t("<!> <!>", 1), nc = {
	hash: "svelte-kvh7jt",
	code: ".reaction-compose-icon.svelte-kvh7jt {--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.failed.svelte-kvh7jt {color:var(--danger);}.reaction-action-error.svelte-kvh7jt {position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);}"
}, rc = t("<div class=\"zap-action-icon svg-icon svelte-1iyqogr\" aria-hidden=\"true\"></div>"), ic = {
	hash: "svelte-1iyqogr",
	code: ".zap-action-icon.svelte-1iyqogr {--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
}, ac = t("<div class=\"reply-icon svg-icon\" aria-hidden=\"true\"></div>"), oc = t("<span class=\"count-kind-icon svg-icon svelte-120z4bl\" aria-hidden=\"true\"></span>"), sc = t("<div class=\"quote-icon svg-icon\" aria-hidden=\"true\"></div>"), ln = t("<div class=\"post-preview-action-cell post-preview-zap-action-cell\"><!></div>"), lc = t("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell svelte-120z4bl\"><div class=\"post-preview-reply-button-slot\"><!></div> <div class=\"post-preview-footer-replies-slot svelte-120z4bl\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"><!></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell svelte-120z4bl\"><!> <div class=\"post-preview-footer-reaction-slot svelte-120z4bl\"><!></div></div> <!></div>"), oi = {
	hash: "svelte-120z4bl",
	code: ".count-kind-icon.svelte-120z4bl {display:none;align-self:center;justify-self:center;inline-size:18px;block-size:18px;--svg: var(--btn-post-preview-action);pointer-events:none;}.post-preview-reply-action-cell.svelte-120z4bl:has(.post-preview-footer-replies-slot:where(.svelte-120z4bl) > .post-preview-replies-badge-button)\n        .count-kind-icon:where(.svelte-120z4bl),\n    .post-preview-reaction-action-cell.svelte-120z4bl:has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button)\n        .count-kind-icon:where(.svelte-120z4bl) {display:block;}.post-preview-reaction-action-cell.svelte-120z4bl:has(> .count-kind-icon:where(.svelte-120z4bl)):has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button) {display:grid;grid-template-columns:minmax(0, 36px) var(--post-preview-count-column, 28px);}"
};
function dc(e, t) {
	G(t, !0), u(e, oi);
	let n = () => z(Q, "$_", r), [r, i] = N(), c = R(t, "onReactionPost", 3, void 0), d = R(t, "onReplyPost", 3, void 0), h = R(t, "onQuotePost", 3, void 0), g = R(t, "onZapPost", 3, void 0), v = R(t, "primaryAction", 3, void 0), y = R(t, "replyExtras", 3, void 0), x = R(t, "reactionExtras", 3, void 0), S = R(t, "zapExtras", 3, void 0), w = ut(), D = m(() => ul.value.type === "npub"), O = dr("icons/chat_bubble_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), A = dr("icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), j = m(() => t.post.deletedAt === void 0 && ce(t.post.kind) && t.post.pubkeyHex !== ul.value.pubkey), M = m(() => t.post.deletedAt === void 0 && (t.post.kind !== 42 || !!t.resolvedChannelEventId || !!ia(t.post).channelEventId));
	var P = lc(), B = C(P), V = C(B), ee = C(V), U = (e) => {
		var t = l(), n = H(t);
		s(n, v), I(e, t);
	}, te = (e) => {
		{
			let n = m(() => t.post.kind === 0 ? "mention" : "channel"), r = m(() => t.post.kind === 0 && w?.canMention?.() === !1);
			li(e, {
				get type() {
					return T(n);
				},
				get disabled() {
					return T(r);
				},
				onClick: () => d()?.(t.post)
			});
		}
	}, ne = m(() => d() && T(M) && K(t.post.kind)), re = (e) => {
		{
			let r = m(() => n()("replyQuote.reply_label")), i = m(() => n()("replyQuote.reply_label"));
			ss(e, {
				type: "button",
				className: "post-preview-action-button post-history-action-button",
				get ariaLabel() {
					return T(r);
				},
				contentLayout: "icon",
				shape: "rounded",
				onClick: () => d()?.(t.post),
				get tooltipContent() {
					return T(i);
				},
				children: (e, t) => {
					var n = ac();
					I(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	}, q = (e) => {
		var t = oc();
		let n;
		F(() => n = f(t, "", n, { "mask-image": `url("${O}")` })), I(e, t);
	};
	a(ee, (e) => {
		v() ? e(U) : T(ne) ? e(te, 1) : d() && T(M) ? e(re, 2) : T(D) && y() && e(q, 3);
	}), o(V);
	var J = W(V, 2), ie = C(J);
	s(ie, () => y() ?? L), o(J), o(B);
	var Y = W(B, 2), ae = C(Y), oe = (e) => {
		{
			let r = m(() => n()("replyQuote.quote_label")), i = m(() => n()("replyQuote.quote_label"));
			ss(e, {
				type: "button",
				className: "post-preview-action-button post-history-action-button",
				get ariaLabel() {
					return T(r);
				},
				contentLayout: "icon",
				shape: "rounded",
				onClick: () => h()?.(t.post),
				get tooltipContent() {
					return T(i);
				},
				children: (e, t) => {
					var n = sc();
					I(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	a(ae, (e) => {
		h() && T(M) && e(oe);
	}), o(Y);
	var se = W(Y, 2), X = C(se), Z = (e) => {
		(function(e, t) {
			G(t, !0), u(e, nc);
			let n = () => z(Q, "$_", r), [r, i] = N(), o = p(!1), s = p(!1);
			var c = tc(), l = H(c);
			{
				let e = m(() => n()("reaction.action")), r = m(() => n()(T(s) ? "reaction.targetFailed" : "reaction.action"));
				ss(l, {
					type: "button",
					className: "post-history-action-button post-preview-action-button reaction-compose-button",
					get ariaLabel() {
						return T(e);
					},
					get tooltipContent() {
						return T(r);
					},
					shape: "rounded",
					contentLayout: "icon",
					get disabled() {
						return T(o);
					},
					onClick: async function() {
						if (!T(o)) {
							$(o, !0), $(s, !1);
							try {
								$(s, await t.onReact() === !1);
							} catch {
								$(s, !0);
							} finally {
								$(o, !1);
							}
						}
					},
					children: (e, t) => {
						var n = er();
						let r;
						F(() => r = k(n, 1, "reaction-compose-icon svg-icon svelte-kvh7jt", null, r, { failed: T(s) })), I(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			var d = W(l, 2), f = (e) => {
				var t = ec(), r = E(t, !0);
				F((e) => b(r, e), [() => n()("reaction.targetFailed")]), I(e, t);
			};
			a(d, (e) => {
				T(s) && e(f);
			}), I(e, c), _(), i();
		})(e, { onReact: () => c()(t.post) });
	}, le = m(() => c() && t.post.deletedAt === void 0 && it(t.post.kind)), ue = (e) => {
		var t = oc();
		let n;
		F(() => n = f(t, "", n, { "mask-image": `url("${A}")` })), I(e, t);
	};
	a(X, (e) => {
		T(le) ? e(Z) : T(D) && x() && e(ue, 1);
	});
	var de = W(X, 2), et = C(de);
	s(et, () => x() ?? L), o(de), o(se);
	var tt = W(se, 2), rt = (e) => {
		var n = ln(), r = C(n), i = (e) => {
			{
				let n = {
					get recipientPubkey() {
						return t.post.pubkeyHex;
					},
					onZap: () => g()?.(t.post)
				};
				G(n, !0), u(e, ic);
				let [r, i] = N(), a = m(() => aa.getReactiveEntry(n.recipientPubkey)?.metadataRaw ?? null), o = m(() => T(a) !== null && nt(T(a)) === null), s = m(() => z(Q, "$_", r)(T(o) ? "zap.noLightningAddress" : "zap.action"));
				ss(e, {
					type: "button",
					className: "post-history-action-button post-preview-action-button zap-action-button",
					get ariaLabel() {
						return T(s);
					},
					get tooltipContent() {
						return T(s);
					},
					shape: "rounded",
					contentLayout: "icon",
					get disabled() {
						return T(o);
					},
					get onClick() {
						return n.onZap;
					},
					children: (e, t) => {
						var n = rc();
						I(e, n);
					},
					$$slots: { default: !0 }
				}), _(), i();
			}
		}, c = (e) => {
			var n = l(), r = H(n);
			s(r, () => S() ?? L, () => t.post), I(e, n);
		};
		a(r, (e) => {
			g() && T(j) ? e(i) : e(c, -1);
		}), o(n), I(e, n);
	};
	a(tt, (e) => {
		(g() || S()) && e(rt);
	}), o(P), I(e, P), _(), i();
}
var el = t("<div class=\"repost-save-feedback svelte-rif0a0\" role=\"status\"><span> </span> <!></div>"), tl = t("<div class=\"repost-message svelte-rif0a0\"> </div>"), nl = t("<!> <!>", 1), rl = {
	hash: "svelte-rif0a0",
	code: ".repost-message.svelte-rif0a0 {white-space:normal;overflow-wrap:anywhere;}.repost-save-feedback.svelte-rif0a0 {display:flex;flex:0 0 auto;flex-wrap:wrap;align-items:center;gap:8px;min-width:0;width:100%;padding:8px 12px;box-sizing:border-box;}.repost-save-feedback.svelte-rif0a0 .repost-retry-save {height:auto;min-height:44px;padding:8px 12px;}"
};
function il(e, t) {
	G(t, !0), u(e, rl);
	let n = () => z(Q, "$_", r), [r, i] = N(), s = R(t, "saveFailure", 3, null), c = R(t, "pending", 3, !1), l = R(t, "anchor", 3, null), d = R(t, "anchorRightOffset", 3, 0), f = p(!1), g = p(!1), v = p(null), x = m(() => s() ?? (t.result?.retryInput ? t.result : null));
	M(() => {
		if ($(f, c() || !!t.result && t.result !== T(v) && t.result.error !== "repost_stale" && !iu(t.result.error), !0), c() || !t.result || t.result.retryInput) return;
		let e = setTimeout(() => {
			$(f, !1);
		}, 4e3);
		return () => clearTimeout(e);
	});
	let S = m(() => c() ? "repost.sending" : t.result?.success ? t.result.historySaved === !1 ? "repost.saveFailed" : "repost.sent" : t.result?.error === "repost_relay_missing" ? "repost.relayMissing" : "repost.failed");
	async function w() {
		if (!T(x) || !t.onRetrySave || T(g)) return;
		let e = T(x);
		$(g, !0);
		try {
			await t.onRetrySave(e) && ($(v, e), t.result === e && $(f, !1));
		} finally {
			$(g, !1);
		}
	}
	var D = nl(), O = H(D), A = (e) => {
		var t = el(), r = C(t), i = E(r, !0), a = W(r, 2);
		{
			let e = m(() => c() || T(g));
			Z(a, {
				className: "repost-retry-save",
				variant: "default",
				shape: "rounded",
				get disabled() {
					return T(e);
				},
				onClick: () => void w(),
				children: (e, t) => {
					y();
					var r = h();
					F((e) => b(r, e), [() => n()("repost.retrySave")]), I(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		o(t), F((e) => b(i, e), [() => n()("repost.saveFailed")]), I(e, t);
	};
	a(O, (e) => {
		T(x) && T(x) !== T(v) && t.onRetrySave && e(A);
	});
	var j = W(O, 2);
	{
		let e = m(() => T(f) && (c() || !t.result?.retryInput)), r = m(() => l() ? "anchor-bottom-right" : "top-right");
		st(j, {
			get show() {
				return T(e);
			},
			get variant() {
				return T(r);
			},
			get anchor() {
				return l();
			},
			get anchorRightOffset() {
				return d();
			},
			children: (e, t) => {
				var r = tl(), i = E(r, !0);
				F((e) => b(i, e), [() => n()(T(S))]), I(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	I(e, D), _(), i();
}
var nn = t("<div class=\"more-icon svg-icon\"></div>"), ei = t("<!> <!>", 1), sl = t("<div class=\"post-history-menu-timestamp\"> </div> <!>", 1), un = t("<div class=\"post-history-menu-body\"><!> <!></div>"), ll = t("<button><div class=\"more-icon svg-icon\"></div></button>"), si = t("<button type=\"button\" aria-haspopup=\"menu\"><div class=\"more-icon svg-icon\"></div></button>"), dl = {
	hash: "svelte-ea4c9b",
	code: ".post-history-menu-trigger {aspect-ratio:1;border-radius:var(--radius);color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-history-menu-trigger .more-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);--svg: currentColor;}.post-history-menu-trigger.post-history-heading-menu-trigger {min-height:50px;padding:0;border-radius:0;--btn-bg: var(--dialog-bg);background-color:var(--dialog-bg);color:var(--text-muted);}\n            .post-history-menu-trigger.post-history-heading-menu-trigger\n                .more-icon\n         {width:28px;height:28px;}.post-history-menu-content {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:var(--radius);padding:8px;min-width:180px;z-index:102;outline:none;--post-history-menu-action-hover-bg: light-dark(\n            color-mix(in srgb, var(--dialog-bg), black 6%),\n            color-mix(in srgb, var(--dialog-bg), white 10%)\n        );--post-history-menu-action-hover-color: light-dark(\n            color-mix(in srgb, var(--text), black 6%),\n            color-mix(in srgb, var(--text), white 10%)\n        );--post-history-menu-action-danger-hover-bg: color-mix(\n            in srgb,\n            var(--dialog-bg),\n            var(--danger) 12%\n        );}.post-history-menu-body {display:flex;flex-direction:column;align-items:stretch;gap:2px;}.post-history-menu-timestamp {width:fit-content;margin-inline:auto;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;white-space:nowrap;}.post-history-menu-content[data-state=\"open\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-in var(--motion-enter) var(--ease-enter);}.post-history-menu-content[data-state=\"closed\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-out 60ms ease-in;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-menu-content[data-state=\"open\"],\n        .post-history-menu-content[data-state=\"closed\"] {\n            animation: none;}\n    }.post-history-menu-content .post-history-menu-separator {height:1px;margin:4px 0;background:var(--border-hr);}.post-history-menu-content .menu-action-button {display:flex;align-items:center;justify-content:flex-start;gap:10px;width:100%;min-height:44px;padding:10px 12px;border:none;border-radius:var(--radius);background-color:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer;}.post-history-menu-content .menu-action-button-danger {color:var(--danger);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button[data-highlighted]:not([data-disabled])\n         {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button-danger[data-highlighted]:not(\n                    [data-disabled]\n                )\n         {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-history-menu-content\n                    .menu-action-button:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n                .post-history-menu-content\n                    .menu-action-button-danger:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n    }.post-history-menu-content .menu-action-button[data-disabled] {opacity:0.55;cursor:not-allowed;}.post-history-menu-content .menu-action-button .svg-icon {display:inline-flex;align-items:center;justify-content:center;--icon-size: 20px;}\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-in {\n        from {\n            translate: 0 -8px;\n        }\n        to {\n            translate: 0 0;\n        }\n    }\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-out {\n        from {\n            opacity: 1;\n            translate: 0 0;\n        }\n        to {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n    }"
};
function eu(e, t) {
	G(t, !0), u(e, dl);
	let n = R(t, "open", 3, !1), r = R(t, "onOpenChange", 3, void 0), c = R(t, "triggerClassName", 3, ""), d = R(t, "align", 3, "start"), f = R(t, "timestamp", 3, void 0), g = R(t, "items", 3, void 0), v = R(t, "tooltipContent", 3, void 0), S = R(t, "enableTooltip", 3, !1), A = R(t, "lazy", 3, !1), j = R(t, "restoreFocusOnClose", 3, !1), N = na().overlayTarget, z = p(!1), B = p(!1), V = p(!1), K = p(null), re = m(() => !A() || T(z) || n()), q = p(null), J = is(() => T(q)), ie = m(() => S() && !!v()), ae = !1;
	M(() => {
		n() !== ae && (ae = n(), $(B, n(), !0), n() && $(V, !1));
	});
	function oe(e) {
		$(B, e, !0), e && $(V, !1), r()?.(e);
	}
	function se() {
		return T(V) && !T(B);
	}
	function ce(e) {
		$(V, e && !T(B), !0);
	}
	async function X(e, t) {
		typeof t == "function" && t(e);
		let n = typeof r() == "function";
		$(V, !1), $(z, !0), await P(), n && ($(B, !0), $(V, !1), r()(!0)), T(K) && (T(K).focus({ preventScroll: !0 }), n || T(K).click());
	}
	function Z() {
		let e = T(K)?.getRootNode(), t = e instanceof Document || e instanceof ShadowRoot ? e.activeElement : null;
		return !!t && t !== t.ownerDocument.body && !t.closest(".post-history-menu-content");
	}
	function le(e) {
		e.key === "ArrowDown" && (e.preventDefault(), X(e));
	}
	var ue = l(), et = H(ue), tt = (e) => {
		var n = l(), r = H(n);
		i(r, () => lo, (e, n) => {
			n(e, {
				get open() {
					return T(B);
				},
				onOpenChange: oe,
				children: (e, n) => {
					var r = ei(), u = H(r), p = (e) => {
						var n = l(), r = H(n);
						i(r, () => at, (e, n) => {
							n(e, {
								children: (e, n) => {
									var r = l(), a = H(r), o = se, s = ce;
									i(a, () => ne, (e, n) => {
										n(e, {
											get open() {
												return o();
											},
											set open(e) {
												s(e);
											},
											delayDuration: 500,
											get disabled() {
												return T(B);
											},
											children: (e, n) => {
												var r = ei(), a = H(r);
												{
													let e = (e, n) => {
														let r = m(() => {
															let { onclick: e, ...t } = (n?.()).props;
															return {
																tooltipOnclick: e,
																restProps: t
															};
														});
														var a = l(), o = H(a);
														{
															let e = m(() => `menu-trigger post-history-menu-trigger ${c()} ${T(B) ? "is-open" : ""}`.trim());
															i(o, () => so, (n, i) => {
																i(n, w({
																	get class() {
																		return T(e);
																	},
																	get "aria-label"() {
																		return t.triggerAriaLabel;
																	}
																}, () => T(r).restProps, {
																	onclick: (e) => {
																		typeof T(r).tooltipOnclick == "function" && T(r).tooltipOnclick(e);
																	},
																	get ref() {
																		return T(K);
																	},
																	set ref(e) {
																		$(K, e, !0);
																	},
																	children: (e, t) => {
																		var n = nn();
																		I(e, n);
																	},
																	$$slots: { default: !0 }
																}));
															});
														}
														I(e, a);
													};
													i(a, () => lt, (t, n) => {
														n(t, {
															child: e,
															$$slots: { child: !0 }
														});
													});
												}
												var o = W(a, 2);
												i(o, () => Y, (e, t) => {
													t(e, {
														get to() {
															return N;
														},
														children: (e, t) => {
															var n = l(), r = H(n);
															i(r, () => de, (e, t) => {
																t(e, {
																	sideOffset: 8,
																	class: "tooltip-content post-preview-tooltip-content",
																	children: (e, t) => {
																		y();
																		var n = h();
																		F(() => b(n, v())), I(e, n);
																	},
																	$$slots: { default: !0 }
																});
															}), I(e, n);
														},
														$$slots: { default: !0 }
													});
												}), I(e, r);
											},
											$$slots: { default: !0 }
										});
									}), I(e, r);
								},
								$$slots: { default: !0 }
							});
						}), I(e, n);
					}, _ = (e) => {
						var n = l(), r = H(n);
						{
							let e = m(() => `menu-trigger post-history-menu-trigger ${c()} ${T(B) ? "is-open" : ""}`.trim());
							i(r, () => so, (n, r) => {
								r(n, {
									get class() {
										return T(e);
									},
									get "aria-label"() {
										return t.triggerAriaLabel;
									},
									get ref() {
										return T(K);
									},
									set ref(e) {
										$(K, e, !0);
									},
									children: (e, t) => {
										var n = nn();
										I(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						I(e, n);
					};
					a(u, (e) => {
						S() && v() ? e(p) : e(_, -1);
					});
					var x = W(u, 2);
					i(x, () => Y, (e, t) => {
						t(e, {
							get to() {
								return N;
							},
							children: (e, t) => {
								var n = l(), r = H(n);
								i(r, () => co, (e, t) => {
									t(e, {
										side: "bottom",
										get align() {
											return d();
										},
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => {
											e.preventDefault(), j() && !Z() && T(K)?.focus({ preventScroll: !0 });
										},
										children: (e, t) => {
											var n = un(), r = C(n), c = (e) => {
												var t = sl(), n = H(t), r = E(n, !0), a = W(n, 2);
												i(a, () => sa, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), F(() => b(r, f())), I(e, t);
											};
											a(r, (e) => {
												f() && e(c);
											});
											var l = W(r, 2);
											s(l, () => g() ?? L), o(n), I(e, n);
										},
										$$slots: { default: !0 }
									});
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), I(e, r);
				},
				$$slots: { default: !0 }
			});
		}), I(e, n);
	}, nt = (e) => {
		var n = l(), r = H(n);
		i(r, () => at, (e, n) => {
			n(e, {
				children: (e, n) => {
					var r = l(), a = H(r), o = se, s = ce;
					i(a, () => ne, (e, n) => {
						n(e, {
							get open() {
								return o();
							},
							set open(e) {
								s(e);
							},
							delayDuration: 500,
							get disabled() {
								return T(B);
							},
							children: (e, n) => {
								var r = ei(), a = H(r);
								{
									let e = (e, n) => {
										let r = m(() => {
											let { onclick: e, ...t } = (n?.()).props;
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										var i = ll(), a = (e) => void X(e, T(r).tooltipOnclick);
										te(i, (e) => ({
											type: "button",
											class: e,
											"aria-label": t.triggerAriaLabel,
											"aria-haspopup": "menu",
											"aria-expanded": T(B),
											...T(r).restProps,
											onclick: a,
											onkeydown: le
										}), [() => `menu-trigger post-history-menu-trigger ${c()}`.trim()]), O(i, (e) => $(q, e), () => T(q)), I(e, i);
									};
									i(a, () => lt, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var o = W(a, 2);
								i(o, () => Y, (e, t) => {
									t(e, {
										get to() {
											return N;
										},
										children: (e, t) => {
											var n = l(), r = H(n);
											i(r, () => de, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														y();
														var n = h();
														F(() => b(n, v())), I(e, n);
													},
													$$slots: { default: !0 }
												});
											}), I(e, n);
										},
										$$slots: { default: !0 }
									});
								}), I(e, r);
							},
							$$slots: { default: !0 }
						});
					}), I(e, r);
				},
				$$slots: { default: !0 }
			});
		}), I(e, n);
	}, rt = (e) => {
		var n = si();
		O(n, (e) => $(q, e), () => T(q)), F((e) => {
			k(n, 1, e), U(n, "aria-label", t.triggerAriaLabel), U(n, "aria-expanded", T(B));
		}, [() => x(`menu-trigger post-history-menu-trigger ${c()}`.trim())]), D("click", n, (e) => void X(e)), D("keydown", n, le), ee("pointerenter", n, function(...e) {
			(T(ie) ? J.onpointerenter : void 0)?.apply(this, e);
		}), D("pointerdown", n, function(...e) {
			(T(ie) ? J.onpointerdown : void 0)?.apply(this, e);
		}), ee("focus", n, function(...e) {
			(T(ie) ? J.onfocus : void 0)?.apply(this, e);
		}), I(e, n);
	};
	a(et, (e) => {
		T(re) ? e(tt) : T(ie) && J.active ? e(nt, 1) : e(rt, -1);
	}), I(e, ue), _();
}
e([
	"click",
	"keydown",
	"pointerdown"
]);
var ai = {
	totalCount: 0,
	groups: []
};
function nu(e) {
	if (!q(e.content)) return;
	let t = ar(e.content);
	if (t) return oe(e.tags ?? []).get(t)?.url;
}
function ru(e) {
	let t = e.trim();
	return t ? q(t) ? t : ca(t) : "+";
}
function ir(e, t) {
	return e ? e instanceof Map ? e.get(t) ?? null : e[t] ?? null : null;
}
function rn(e) {
	return e.profile?.displayName?.trim() || e.profile?.name?.trim() || function(e) {
		try {
			return ue(le(e), 9, 4);
		} catch {
			return e.slice(0, 12);
		}
	}(e.pubkey);
}
async function ou(e, t = an) {
	return e ? t.getReactionRecords(e) : [];
}
function ii(e, t) {
	if (e.length === 0) return ai;
	let n = [], r = /* @__PURE__ */ new Map(), i = 0;
	for (let a of e) {
		if (a.kind !== 7) continue;
		i += 1;
		let e = ru(a.content);
		if (!e) continue;
		let o = {
			eventId: a.eventId,
			pubkey: a.authorPubkey,
			profile: ir(t, a.authorPubkey),
			createdAt: a.createdAt
		}, s = r.get(e), c = nu(a);
		if (s === void 0) {
			r.set(e, n.length), n.push({
				content: e,
				count: 1,
				...c ? { emojiUrl: c } : {},
				reactors: [o]
			});
			continue;
		}
		let l = n[s];
		l.count += 1, l.reactors.push(o), c && !l.emojiUrl && (l.emojiUrl = c);
	}
	return i === 0 ? ai : {
		totalCount: i,
		groups: n
	};
}
var cu = Symbol("reaction-actor-profile");
function lr(e) {
	ro(cu, e);
}
var uu = t("<div class=\"favorite-icon svg-icon post-preview-reaction-symbol\" aria-hidden=\"true\"></div>"), du = t("<span class=\"post-preview-reaction-emoji-slot post-preview-reaction-emoji-failed\" role=\"img\" tabindex=\"0\"> </span>"), ed = t("<img class=\"post-preview-reaction-emoji\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), td = t("<span class=\"post-preview-reaction-emoji-placeholder\" aria-hidden=\"true\"></span>"), nd = t("<span class=\"post-preview-reaction-emoji-slot\"><!></span>"), rd = t("<span class=\"post-preview-reaction-content\"> </span>"), id = t("<span class=\"post-preview-reaction-count\"> </span>"), ad = t("<span class=\"single-actor-name svelte-j0ansb\"> </span>"), od = t("<div class=\"post-preview-reaction-summary svelte-j0ansb\"><!> <!></div> <div class=\"post-preview-reaction-actors svelte-j0ansb\"></div> <!>", 1), sd = t("<div></div>"), cd = {
	hash: "svelte-j0ansb",
	code: ".selectable.svelte-j0ansb {font:inherit;text-align:start;max-width:100%;min-width:0;}.has-named-actor.svelte-j0ansb {min-width:0;max-width:100%;}.selectable.svelte-j0ansb .post-preview-reaction-summary:where(.svelte-j0ansb),\n    .selectable.svelte-j0ansb .post-preview-reaction-actors:where(.svelte-j0ansb) {flex-shrink:0;}.single-actor-name.svelte-j0ansb {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.actor-selectable.svelte-j0ansb {padding:0;min-height:0;border:0;background:transparent;color:inherit;}.post-preview-reactions-panel {display:flex;flex-wrap:wrap;gap:4px;padding:0 16px;}.post-preview-reaction-chip {display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:4px 8px;border-radius:var(--radius);background:color-mix(in srgb, var(--btn-bg), transparent 40%);color:var(--text);}.post-preview-reaction-summary {display:inline-flex;align-items:center;justify-content:center;gap:4px;row-gap:4px;flex-wrap:wrap;}.post-preview-reaction-content {font-size:20px;line-height:1;}.post-preview-reaction-count {font-size:1rem;line-height:1;white-space:nowrap;color:var(--text-muted);}.post-preview-reaction-emoji-slot {display:inline-grid;margin:0;padding:0;}.post-preview-reaction-emoji,\n    .post-preview-reaction-emoji-placeholder {width:100%;height:100%;}.post-preview-reaction-emoji {display:block;margin:0;padding:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}.post-preview-reaction-emoji-placeholder {display:block;border-radius:var(--radius);background:rgba(127, 127, 127, 0.18);}.post-preview-reaction-emoji-failed {display:inline-grid;place-items:center;overflow:hidden;border-radius:var(--radius);background:rgba(127, 127, 127, 0.18);font-size:0.45em;line-height:1;white-space:nowrap;cursor:help;}.post-preview-reaction-actors {display:inline-flex;\n        /* The avatars give way first, down to one column, so the emoji and its count stay side by side. */flex-shrink:99999;flex-wrap:wrap;gap:2px;align-items:center;}.post-preview-reaction-actor {display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:var(--radius);overflow:hidden;flex:0 0 auto;}.post-preview-reaction-avatar,\n    .post-preview-reaction-avatar-image,\n    .post-preview-reaction-avatar-fallback {width:100%;height:100%;}.post-preview-reaction-avatar-image {object-fit:cover;}.post-preview-reaction-symbol {width:18px;height:18px;background-color:rgb(249, 24, 128);mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function ld(e, t) {
	G(t, !0), u(e, cd);
	let n = R(t, "emojiLoadStateByUrl", 19, () => ({})), r = R(t, "emojiImageMetaByUrl", 19, () => ({})), i = R(t, "showCount", 3, !0), s = R(t, "showSingleCount", 3, !1), p = R(t, "showSingleActorName", 3, !1), h = c(cu), v = /* @__PURE__ */ new WeakMap(), y = h && typeof IntersectionObserver < "u" ? new IntersectionObserver((e, t) => {
		for (let { isIntersecting: n, target: r } of e) {
			if (!n) continue;
			t.unobserve(r);
			let e = v.get(r);
			e && h(e);
		}
	}, { rootMargin: "200px 0px" }) : null;
	V(() => y?.disconnect());
	function x(e, t) {
		if (!y) h?.(t);
		else return v.set(e, t), y.observe(e), { destroy: () => y.unobserve(e) };
	}
	function w(e) {
		let t = r()[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 18 * t : 18}px;height:18px;vertical-align:bottom;`;
	}
	var D = l(), O = H(D), A = (e) => {
		var r = sd();
		let c;
		g(r, 21, () => t.readModel.groups, (e) => e.content, (e, r) => {
			let c = m(() => T(r).reactors.length === 1 ? T(r).reactors[0] : null);
			var u = l(), h = H(u);
			d(h, () => t.onSelectActor && T(c) ? "button" : "div", !1, (e, u) => {
				te(e, (e, n) => ({
					type: t.onSelectActor && T(c) ? "button" : void 0,
					role: t.onSelectActor && T(c) ? "button" : void 0,
					"data-notification-event": T(c)?.eventId,
					class: "post-preview-reaction-chip",
					title: e,
					"aria-label": n,
					onclick: t.onSelectActor && T(c) ? () => t.onSelectActor?.(T(c).eventId) : void 0,
					[S]: { selectable: !!t.onSelectActor && !!T(c) }
				}), [() => T(c) ? rn(T(c)) : void 0, () => t.onSelectActor && T(c) ? rn(T(c)) : void 0], void 0, void 0, "svelte-j0ansb");
				var h = od(), _ = H(h), v = C(_), y = (e) => {
					var t = uu();
					I(e, t);
				}, D = m(() => ni(T(r).content)), O = (e) => {
					var t = l(), i = H(t), s = (e) => {
						var t = du(), n = E(t, !0);
						F((e) => {
							f(t, e), U(t, "aria-label", T(r).content), U(t, "title", T(r).content), b(n, T(r).content);
						}, [() => w(T(r).emojiUrl)]), I(e, t);
					}, c = (e) => {
						var t = nd(), i = C(t), s = (e) => {
							var t = ed();
							F(() => {
								U(t, "src", T(r).emojiUrl), U(t, "alt", T(r).content), U(t, "title", T(r).content);
							}), I(e, t);
						}, c = (e) => {
							var t = td();
							I(e, t);
						};
						a(i, (e) => {
							n()[T(r).emojiUrl] === "ready" ? e(s) : e(c, -1);
						}), o(t), F((e) => f(t, e), [() => w(T(r).emojiUrl)]), I(e, t);
					};
					a(i, (e) => {
						n()[T(r).emojiUrl] === "failed" ? e(s) : e(c, -1);
					}), I(e, t);
				}, A = (e) => {
					var t = rd(), n = E(t, !0);
					F(() => b(n, T(r).content)), I(e, t);
				};
				a(v, (e) => {
					T(D) ? e(y) : T(r).emojiUrl ? e(O, 1) : e(A, -1);
				});
				var k = W(v, 2), M = (e) => {
					var t = id(), n = E(t, !0);
					F(() => b(n, T(r).count)), I(e, t);
				};
				a(k, (e) => {
					i() && (s() || T(r).count > 1) && e(M);
				}), o(_);
				var N = W(_, 2);
				g(N, 21, () => T(r).reactors, (e) => e.eventId, (e, n) => {
					let r = m(() => rn(T(n)));
					var i = l(), a = H(i);
					d(a, () => t.onSelectActor && !T(c) ? "button" : "span", !1, (e, i) => {
						j(e, (e, t) => x?.(e, t), () => T(n).pubkey), te(e, () => ({
							type: t.onSelectActor && !T(c) ? "button" : void 0,
							role: t.onSelectActor && !T(c) ? "button" : void 0,
							"data-notification-event": T(n).eventId,
							class: "post-preview-reaction-actor",
							title: T(r),
							"aria-label": T(r),
							onclick: t.onSelectActor && !T(c) ? () => t.onSelectActor?.(T(n).eventId) : void 0,
							[S]: { "actor-selectable": !!t.onSelectActor && !T(c) }
						}), void 0, void 0, void 0, "svelte-j0ansb");
						{
							let e = m(() => T(n).profile?.displayName), t = m(() => T(n).profile?.name), a = m(() => T(n).profile?.picture || "");
							ea(i, {
								get pubkeyHex() {
									return T(n).pubkey;
								},
								get displayName() {
									return T(e);
								},
								get name() {
									return T(t);
								},
								get src() {
									return T(a);
								},
								get alt() {
									return T(r);
								},
								rootClassName: "post-preview-reaction-avatar",
								imageClassName: "post-preview-reaction-avatar-image",
								fallbackClassName: "post-preview-reaction-avatar-fallback",
								get fallbackAriaLabel() {
									return T(r);
								},
								fallbackDelayMs: 0
							});
						}
					}), I(e, i);
				}), o(N);
				var P = W(N, 2), L = (e) => {
					var t = ad(), n = E(t, !0);
					F((e, r) => {
						U(t, "title", e), b(n, r);
					}, [() => rn(T(c)), () => rn(T(c))]), I(e, t);
				};
				a(P, (e) => {
					T(c) && p() && e(L);
				}), I(u, h);
			}), I(e, u);
		}), o(r), F(() => c = k(r, 1, "post-preview-reactions-panel svelte-j0ansb", null, c, { "has-named-actor": p() })), I(e, r);
	};
	a(O, (e) => {
		t.readModel.totalCount > 0 && e(A);
	}), I(e, D), _();
}
var ud = t("<div class=\"xmark-icon svg-icon svelte-10wau4w\"></div>"), dd = t("<!> <!>", 1), ef = t("<pre class=\"raw-json-content svelte-10wau4w\"><code> </code></pre>"), tf = t("<!> <!> <!>", 1), nf = t("<div class=\"raw-json-heading svelte-10wau4w\"><h2 class=\"svelte-10wau4w\"> </h2></div> <!>", 1), rf = {
	hash: "svelte-10wau4w",
	code: ".xmark-icon.svelte-10wau4w {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-raw-json-dialog .dialog-content {padding:8px;}.post-history-raw-json-dialog--tabs {height:min(80svh, 720px);max-height:calc(100svh - 24px);}.post-history-raw-json-dialog--tabs .dialog-content {flex:1 1 0;min-height:0;max-height:none;overflow:hidden;box-sizing:border-box;align-items:stretch;}.raw-json-heading.svelte-10wau4w {width:100%;flex:0 0 auto;}.raw-json-heading.svelte-10wau4w h2:where(.svelte-10wau4w) {margin:0;font-size:1.1rem;}.raw-json-tabs {display:flex;width:100%;box-sizing:border-box;gap:4px;margin-top:8px;border-bottom:1px solid var(--border-hr);}.raw-json-tabs-root,\n    .raw-json-panel {width:100%;min-width:0;}.raw-json-tabs-root {display:flex;flex:1 1 0;flex-direction:column;min-height:0;overflow:hidden;}.raw-json-panel[data-state=\"active\"] {display:flex;flex:1 1 0;min-height:0;overflow:hidden;}.post-history-raw-json-dialog--tabs .raw-json-content {flex:1 1 0;min-height:0;height:auto;}.raw-json-tabs button {border:0;border-bottom:2px solid transparent;padding:6px 10px;background:transparent;color:var(--text);font:inherit;cursor:pointer;}.raw-json-tabs button[data-state=\"active\"] {border-bottom-color:var(--accent-color);}.raw-json-content.svelte-10wau4w {width:100%;min-width:0;box-sizing:border-box;height:100%;margin:10px 0 0;padding:8px;overflow:auto;border:1px solid var(--border-hr);border-radius:var(--radius);background:color-mix(in srgb, var(--dialog-bg), var(--text) 4%);color:var(--text);font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,\n            \"Liberation Mono\", monospace;font-size:0.82rem;line-height:1.45;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;}.post-history-raw-json-dialog {max-width:min(760px, calc(100% - 10px));}"
};
function af(e, t) {
	G(t, !0), u(e, rf);
	let n = () => z(Q, "$_", r), [r, s] = N(), c = R(t, "open", 15, !1), d = R(t, "resetKey", 3, 0), f = R(t, "loadPayloadEvent", 3, void 0), g = R(t, "observePayloadStatus", 3, void 0), v = R(t, "onOpenChange", 3, void 0), x = p("structure"), S = p(void 0), D, O, A = 0, j = -1, k = m(() => X(t.rawEvent) && ta(t.rawEvent) ? t.rawEvent : null), P = m(() => f() !== void 0 && T(k) !== null), L = m(() => JSON.stringify(t.rawEvent, null, 2) ?? ""), B = m(() => T(S) ? JSON.stringify(T(S), null, 2) ?? "" : "");
	function ee() {
		A += 1, D?.abort(), D = void 0, O?.(), O = void 0, $(x, "structure"), $(S, void 0);
	}
	V(ee), M(() => {
		let e = d();
		e !== j && ee(), j = e;
	});
	async function te(e) {
		if ($(x, e, !0), e !== "payload" || T(S) !== void 0 || !T(k) || !f()) return;
		let t = new AbortController();
		D?.abort(), D = t;
		let n = ++A, r = T(k).id;
		O?.(), O = g()?.(T(k), (e) => {
			(e === "deleted" || e === "invalid") && c() && T(k)?.id === r && $(S, null);
		});
		try {
			let e = await f()(T(k), t.signal);
			!t.signal.aborted && n === A && $(S, e, !0);
		} catch {
			!t.signal.aborted && n === A && $(S, null);
		} finally {
			n === A && (D = void 0);
		}
	}
	{
		let t = (e) => {
			var t = l(), r = H(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = m(() => n()("global.close"));
						Z(e, w(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return T(t);
							},
							children: (e, t) => {
								var r = ud();
								F((e) => U(r, "aria-label", e), [() => n()("global.close")]), I(e, r);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				i(r, () => uo, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			I(e, t);
		}, r = m(() => n()("postHistory.rawJsonTitle")), s = m(() => n()("postHistory.rawJsonDescription")), u = m(() => T(P) ? "post-history-raw-json-dialog post-history-raw-json-dialog--tabs" : "post-history-raw-json-dialog");
		rt(e, {
			onOpenChange: function(e) {
				e || (ee(), v()?.(!1));
			},
			get title() {
				return T(r);
			},
			get description() {
				return T(s);
			},
			get contentClass() {
				return T(u);
			},
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return c();
			},
			set open(e) {
				c(e);
			},
			footer: t,
			children: (e, t) => {
				var r = nf(), s = H(r), c = C(s), u = E(c, !0);
				o(s);
				var d = W(s, 2), f = (e) => {
					var t = l(), n = H(t);
					i(n, () => cn, (e, t) => {
						t(e, {
							get value() {
								return T(x);
							},
							onValueChange: (e) => void te(e),
							class: "raw-json-tabs-root",
							children: (e, t) => {
								var n = tf(), r = H(n);
								i(r, () => la, (e, t) => {
									t(e, {
										class: "raw-json-tabs",
										children: (e, t) => {
											var n = dd(), r = H(n);
											i(r, () => da, (e, t) => {
												t(e, {
													value: "structure",
													children: (e, t) => {
														y();
														var n = h("Structure");
														I(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var a = W(r, 2);
											i(a, () => da, (e, t) => {
												t(e, {
													value: "payload",
													children: (e, t) => {
														y();
														var n = h("Payload");
														I(e, n);
													},
													$$slots: { default: !0 }
												});
											}), I(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var a = W(r, 2);
								i(a, () => ua, (e, t) => {
									t(e, {
										value: "structure",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = ef(), r = C(n), i = E(r, !0);
											o(n), F(() => b(i, T(L))), I(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var s = W(a, 2);
								i(s, () => ua, (e, t) => {
									t(e, {
										value: "payload",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = ef(), r = C(n), i = E(r, !0);
											o(n), F(() => b(i, T(B))), I(e, n);
										},
										$$slots: { default: !0 }
									});
								}), I(e, n);
							},
							$$slots: { default: !0 }
						});
					}), I(e, t);
				}, p = (e) => {
					var t = ef(), n = C(t), r = E(n, !0);
					o(t), F(() => b(r, T(L))), I(e, t);
				};
				a(d, (e) => {
					T(P) ? e(f) : e(p, -1);
				}), F((e) => b(u, e), [() => n()("postHistory.rawJsonTitle")]), I(e, r);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	_(), s();
}
function of({ getShow: e, getSessionOpen: t = e, getPosts: n, getContainer: r, getScrollContainer: i = r, maxLines: a = 5 }) {
	let o = p(v({})), s = p(v({})), c = p(null), l = {}, u = null, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), m = !1, h = null, g = 0, _ = null;
	function y(e) {
		let t = getComputedStyle(e), n = parseFloat(t.lineHeight);
		if (!n || Number.isNaN(n)) {
			let e = parseFloat(t.fontSize);
			return e && !Number.isNaN(e) ? e * 1.5 : 24;
		}
		return n;
	}
	function b(e) {
		let t = Object.keys(T(o)), n = Object.keys(e);
		t.length === n.length && t.every((t) => T(o)[t] === e[t]) || $(o, e, !0);
	}
	function x() {
		if (h) return h;
		let t = ++g, r = P().then(() => {
			t === g && (h = null, function() {
				if (!e()) {
					f.clear(), m = !1, b({});
					return;
				}
				let t = n(), r = f, i = m;
				f = /* @__PURE__ */ new Set(), m = !1;
				let s = {}, c = /* @__PURE__ */ new Map();
				for (let e of t) {
					if (e.forceCollapsible) continue;
					if (!i && !r.has(e.eventId)) {
						let t = T(o)[e.eventId];
						t !== void 0 && (s[e.eventId] = t);
						continue;
					}
					let t = l[e.eventId];
					if (!t) continue;
					let n = `${t.className}\0${t.parentElement?.getAttribute("style") ?? ""}`, u = c.get(n);
					u === void 0 && (u = y(t), c.set(n, u));
					let d = u * a, f = t.scrollHeight;
					s[e.eventId] = f > 0 ? f > d + .5 : e.content.split("\n").length > a;
				}
				b(s);
			}());
		});
		return h = r, r;
	}
	function S(e) {
		return e ? f.add(e) : m = !0, x();
	}
	function C() {
		_ !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(_), _ = null;
	}
	function w() {
		$(c, function() {
			if (!e()) return null;
			let t = i();
			if (!t) return null;
			let n = t.getBoundingClientRect();
			if (n.height <= 0) return null;
			let r = null, a = 0;
			for (let [e, t] of Object.entries(T(s))) {
				if (!t) continue;
				let i = l[e];
				if (!i?.isConnected) continue;
				let o = i.getBoundingClientRect();
				if (!(o.height <= 0) && o.top < n.bottom - 48 && o.bottom > n.top + 48 && o.bottom > n.bottom + 24) {
					let t = Math.min(o.bottom, n.bottom) - Math.max(o.top, n.top);
					t > a && (a = t, r = e);
				}
			}
			return r;
		}(), !0);
	}
	function E() {
		typeof requestAnimationFrame == "function" ? _ === null && (_ = requestAnimationFrame(() => {
			_ = null, w();
		})) : w();
	}
	function D() {
		u?.disconnect(), u = null;
	}
	function O() {
		g++, h = null, C(), $(c, null), D(), l = {};
	}
	function A() {
		O(), b({}), $(s, {}, !0), l = {}, d.clear(), f.clear(), m = !1, D();
	}
	function j(e) {
		$(s, {
			...T(s),
			[e]: !T(s)[e]
		}, !0);
	}
	return M(() => {
		t() || B(A);
	}), M(() => {
		if (!e()) return;
		let t = n(), r = /* @__PURE__ */ new Map();
		for (let e of t) {
			let t = {
				content: e.content,
				forceCollapsible: e.forceCollapsible
			}, n = d.get(e.eventId);
			(n?.content !== t.content || n.forceCollapsible !== t.forceCollapsible) && f.add(e.eventId), r.set(e.eventId, t);
		}
		d = r, x();
	}), M(() => {
		if (e() && r()) return function() {
			let e = r();
			typeof ResizeObserver < "u" && e && (u || (u = new ResizeObserver(() => {
				S(), E();
			}), u.observe(e)));
		}(), () => {
			D();
		};
	}), M(() => {
		let t = e(), n = T(s);
		T(o);
		let r = i(), a = Object.values(n).some(Boolean);
		if (!t || !a || !r) {
			C(), $(c, null);
			return;
		}
		w();
		let l = () => E();
		return r.addEventListener("scroll", l, { passive: !0 }), () => {
			r.removeEventListener("scroll", l), C();
		};
	}), V(() => {
		C(), $(c, null), D();
	}), {
		suspend: O,
		previewRef: function(e, t) {
			return l[t] = e, S(t), { destroy() {
				l[t] === e && delete l[t];
			} };
		},
		isPostExpanded: function(e) {
			return T(s)[e.eventId] ?? !1;
		},
		remeasure: function(e) {
			if (e === void 0) return S();
			let t = !1;
			for (let n of e) n && (f.add(n), t = !0);
			return t ? x() : h ?? Promise.resolve();
		},
		togglePostExpanded: j,
		shouldCollapsePost: function(e) {
			return e.forceCollapsible === !0 || (T(o)[e.eventId] ?? !1);
		},
		get floatingCollapseEventId() {
			return T(c);
		},
		collapseFloatingPost: function() {
			let e = T(c);
			if (!e) return;
			let t = i(), n = l[e];
			if (t && n?.isConnected) {
				let e = t.getBoundingClientRect(), r = (n.closest(".post-history-related-card, .post-history-item, .notification-entry, .target-preview") ?? n).getBoundingClientRect();
				r.top < e.top && (t.scrollTop = Math.max(0, t.scrollTop + (r.top - e.top) - 8));
			}
			j(e), $(c, null);
		}
	};
}
var sf = [
	1,
	6,
	7,
	16,
	40,
	42,
	1068,
	1111
];
function cf(e, t) {
	return !t || e.pubkeyHex !== t || typeof e.deletedAt == "number" ? !1 : sf.includes(e.kind) && typeof e.eventId == "string" && e.eventId.length > 0;
}
function lf(e, t = Math.floor(Date.now() / 1e3), n) {
	let r = [["e", e.eventId], ["k", String(e.kind)]];
	return n && r.push(["e", n], ["k", "36"]), {
		kind: 5,
		pubkey: e.pubkeyHex,
		content: "",
		tags: r,
		created_at: t
	};
}
var uf = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? ul,
			keyManager: e.keyManager ?? ie,
			window: e.window ?? (typeof window < "u" ? window : {}),
			console: e.console ?? (globalThis.console === void 0 ? {
				log: () => void 0,
				warn: () => void 0,
				error: () => void 0
			} : globalThis.console),
			seckeySignerFn: e.seckeySignerFn ?? ct,
			getNip46SignerForSessionFn: e.getNip46SignerForSessionFn ?? ((e) => sn.getSignerForSession(e)),
			getParentClientSignerFn: e.getParentClientSignerFn ?? (() => ui.getSigner()),
			writeRelaysStore: e.writeRelaysStore ?? ol,
			postHistoryDeletionRequestsRepository: e.postHistoryDeletionRequestsRepository ?? tr,
			eventSenderFactory: e.eventSenderFactory,
			sensitivePayloadRepository: e.sensitivePayloadRepository ?? ti,
			fetchPayloadFn: e.fetchPayloadFn ?? ae.fetchEventById.bind(ae),
			saveSensitivePayloadFn: e.saveSensitivePayloadFn ?? ti.putCandidate.bind(ti),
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
		if (cl() && ra.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value).length === 0) return {
			success: !1,
			error: "no_write_relays"
		};
		let r = () => su(this.deps.authStateStore, n);
		if (!cf(e.post, n)) return {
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
				nosskey: (e, t) => tu(this.deps.authStateStore, e, t),
				getSecretKey: (e) => ot(this.deps.keyManager, e),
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
			let t = au(e);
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
		let o = e.post.rawEvent, s = oa(o) ? et(o) : null, c, l = () => (c === void 0 && (c = X(e.post.rawEvent)), c ? o : void 0), u, d = !1;
		if (s) {
			let t = l();
			t && (u = await this.resolveAssociatedPayload(e.post, e.rxNostr, t, s), d = !u);
		}
		let f = lf(e.post, Math.floor(this.deps.now() / 1e3), u?.id), p;
		try {
			r();
			let e = ls(f), t = await a.signer.signEvent(e.signerTemplate);
			r(), p = us(e.expectedTemplate, t, n), r();
		} catch (e) {
			let t = au(e);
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
		let m = tt(p);
		if (!m) return {
			success: !1,
			error: "post_error"
		};
		let h = function(e, t, n) {
			return ra.sanitizeExternalRelayUrls([
				...e.acceptedRelays ?? [],
				...e.fetchedRelays ?? [],
				...e.relayHints ?? [],
				...e.kind === 42 ? e.channelRelayHints ?? [] : [],
				...n?.acceptedRelays ?? [],
				...n?.fetchedRelays ?? [],
				...t
			]);
		}(e.post, this.deps.writeRelaysStore.value, u), g;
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
			Promise.resolve(this.deps.storeSignedEventsFn([m], () => lu(this.deps.authStateStore.value, t) && t.isAuthenticated)).catch(() => void 0);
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
		return this.deps.eventSenderFactory ? this.deps.eventSenderFactory(e, this.deps.console) : new uc(e, this.deps.console);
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
				o = await nr(en, e.pubkeyHex);
			} catch {
				return;
			}
			let s = this.deps.fetchPayloadFn(t, {
				eventId: r.eventId,
				relayHints: ra.sanitizeExternalRelayUrls([
					...r.relayHint ? [r.relayHint] : [],
					...e.acceptedRelays ?? [],
					...e.fetchedRelays ?? [],
					...e.relayHints ?? []
				]),
				relayConfig: al.value
			});
			try {
				let t = await s.promise;
				if (!t.event || !J(n, t.event, r.eventId)) return;
				let c = ra.sanitizeExternalRelayUrls(t.relayUrl ? [t.relayUrl] : []);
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
				a = tn(i.rawEvent, t.event);
			} catch {
				return;
			} finally {
				s.cancel();
			}
		}
		let o = i.rawEvent;
		if (a || J(n, o, r.eventId)) return {
			id: r.eventId,
			acceptedRelays: i.acceptedRelays,
			fetchedRelays: i.fetchedRelays
		};
	}
}({ storeSignedEventsFn: (e, t) => ds.storeSignedEventsBestEffort(e, t) });
function df(e) {
	let t = e.rawEvent;
	return !t || typeof t != "object" || typeof t.id != "string" || typeof t.pubkey != "string" || typeof t.created_at != "number" || typeof t.kind != "number" || !Array.isArray(t.tags) || typeof t.content != "string" || typeof t.sig != "string" ? null : t;
}
var ep = 5e3, tp = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			writeRelaysStore: e.writeRelaysStore ?? ol,
			console: e.console ?? (globalThis.console === void 0 ? {
				log: () => void 0,
				warn: () => void 0,
				error: () => void 0
			} : globalThis.console)
		};
	}
	async broadcast(e) {
		if (!e.rxNostr || ul.value.type === "npub") return {
			success: !1,
			error: "nostr_not_ready"
		};
		let t = e.rxNostr, n = df(e.post);
		if (!n) return {
			success: !1,
			error: "invalid_event"
		};
		let r = ra.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value);
		return r.length === 0 ? {
			success: !1,
			error: "no_write_relays"
		} : n.kind === 0 && !(n = await function(e, t, n) {
			return new Promise((r) => {
				let i = t, a = !1, o, s = () => r(a || o?.eoseRelays.length ? i : null), c = dt();
				cc(e, c, { on: {
					relays: n,
					defaultReadRelays: !0
				} }, {
					timeoutMs: ep,
					onEnd: (e) => {
						o = e;
					}
				}).subscribe({
					next: (e) => {
						let n = or(e.event)?.event;
						n?.kind === 0 && n.pubkey === t.pubkey && (a = !0, n.created_at > i.created_at || n.created_at === i.created_at && n.id < i.id) && (i = n);
					},
					complete: s,
					error: s
				}).closed || (c.emit({
					kinds: [0],
					authors: [t.pubkey]
				}), c.over());
			});
		}(t, n, ra.sanitizeExternalRelayUrls([
			...r,
			...e.post.fetchedRelays ?? [],
			...e.post.relayHints
		], { limit: 12 }))) ? {
			success: !1,
			error: "latest_profile_unconfirmed"
		} : new uc(t, this.deps.console).sendEvent(n, {
			targetRelays: r,
			includeDefaultWriteRelays: !1
		});
	}
}();
function np() {
	let e = 0, t = /* @__PURE__ */ new Set(), n = p(v({})), r = p(!1), i = p(0), a = p(0), o, s = p(void 0);
	function c() {
		o &&= (clearTimeout(o), void 0), $(r, !1), $(s, void 0);
	}
	return {
		get copyState() {
			return T(n);
		},
		get showCopyFloatingMessage() {
			return T(r);
		},
		get copyFloatingMessageX() {
			return T(i);
		},
		get copyFloatingMessageY() {
			return T(a);
		},
		captureCopyPointerPosition: function(e, t) {
			$(s, {
				eventId: e.eventId,
				...on(t.clientX, t.clientY)
			}, !0);
		},
		hideCopyFloatingMessage: c,
		handleCopyNevent: async function(c, l) {
			let u = e, d = function(e, t) {
				if (T(s)?.eventId === e.eventId) return {
					x: T(s).x,
					y: T(s).y
				};
				let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
				return on(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
			}(c, l), f = function(e) {
				return se(e, ol.value);
			}(c), p = f ? await di(f, "nevent", navigator, window) : !1;
			if (u !== e) return;
			if (p) {
				$(n, {
					...T(n),
					[c.eventId]: void 0
				}, !0), function(e, t) {
					o && clearTimeout(o), $(i, e, !0), $(a, t, !0), $(r, !0), o = setTimeout(() => {
						$(r, !1), o = void 0;
					}, 1800);
				}(d.x, d.y);
				return;
			}
			$(n, {
				...T(n),
				[c.eventId]: "failed"
			}, !0);
			let m = setTimeout(() => {
				t.delete(m), u === e && $(n, {
					...T(n),
					[c.eventId]: void 0
				}, !0);
			}, 1800);
			t.add(m);
		},
		resetState: function() {
			e++, t.forEach(clearTimeout), t.clear(), $(n, {}, !0), c();
		}
	};
}
export { r as _, uf as a, ld as c, ii as d, ou as f, li as g, dc as h, cf as i, lr as l, il as m, tp as n, of as o, eu as p, df as r, af as s, np as t, ai as u, n as v };

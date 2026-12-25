import { $ as e, At as t, D as n, E as r, F as i, I as a, It as o, J as s, K as c, M as l, Mt as u, N as d, Nt as f, O as p, Q as m, R as h, U as g, V as _, Z as v, _ as y, _t as b, a as x, at as S, et as C, f as w, gt as T, ht as E, i as D, it as O, kt as k, lt as A, mt as j, o as M, ot as N, pt as P, q as F, r as I, s as L, t as R, ut as z, wt as B, x as V, xt as H, y as U, yt as W } from "./index-client-B10c4WQM.js";
import { $c as G, $l as ee, Bl as K, Ci as q, Dc as J, Es as te, Et as Y, Fs as X, Ga as ne, Gl as Z, Ha as re, Ia as ie, Jl as ae, Ka as oe, Ki as se, Ls as Q, Mr as ce, Ns as le, Oc as ue, Or as de, Ps as et, Qi as tt, Ra as nt, So as rt, Ua as it, Ul as at, Ut as ot, Va as st, Wa as ct, Wi as lt, Y as ut, Yc as $, Yl as dt, Zl as en, ac as tn, as as nn, b as rn, ci as an, cs as on, el as sn, eo as cn, fc as ln, fi as un, fn as dn, hc as er, hl as tr, il as nr, io as rr, is as ir, ll as ar, lo as or, mc as sr, nl as cr, no as lr, os as ur, pa as dr, rc as ei, ss as ti, ta as ni, to as ri, ul as ii, vc as ai, wi as oi, yi as si, zl as ci, zt as li } from "./App-B3jIg9zH.js";
import { n as ui } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { n as di } from "./relayConfigUtils-BsaTexZJ.js";
import { i as ea, o as ta, s as na } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { t as ra } from "./menu-separator-DBpEqA2z.js";
import { i as ia, n as aa, r as oa, t as sa } from "./tabs-trigger-CRPWRZtW.js";
var ca = s("<div class=\"repost-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), la = {
	hash: "svelte-1s9x7c7",
	code: ".repost-icon {mask-image:var(--ehagaki-icon-7265706f73742e737667);}"
};
function ua(e, n) {
	t(n, !0), l(e, la);
	let r = () => L($, "$_", a), [a, o] = M(), s = I(n, "pending", 3, !1);
	var u = F(), d = j(u);
	i(d, () => or, (e, t) => {
		t(e, {
			class: "menu-action-button",
			get disabled() {
				return s();
			},
			get onSelect() {
				return n.onSelect;
			},
			children: (e, t) => {
				var n = ca(), i = T(j(n), 2), a = E(i, !0);
				A((e) => g(a, e), [() => r()(s() ? "repost.sending" : "repost.action")]), c(e, n);
			},
			$$slots: { default: !0 }
		});
	}), c(e, u), k(), o();
}
var da = s("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), eo = s("<div class=\"raw-json-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), to = s("<!> <!>", 1), no = s("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ro = s("<div class=\"broadcast-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), io = s("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ao = s("<!> <!> <!> <!> <!>", 1), oo = {
	hash: "svelte-8tu42h",
	code: ".open-in-new-icon {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function so(e, n) {
	t(n, !0), l(e, oo);
	let s = () => L($, "$_", u), [u, d] = M(), f = (e) => {
		var t = F(), a = j(t);
		i(a, () => or, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get onpointerdown() {
					return n.onCopyPointerDown;
				},
				get onSelect() {
					return n.onCopyNevent;
				},
				children: (e, t) => {
					var i = da(), a = j(i);
					let o;
					var l = T(a, 2), u = E(l, !0);
					A((e, t) => {
						o = r(a, "", o, { "mask-image": e }), g(u, t);
					}, [() => `url("${dn("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => n.copyFailed ? s()("postHistory.copyFailed") : s()(m() === 0 ? "postHistory.copyProfile" : "postHistory.copyNevent")]), c(e, i);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	}, p = (e) => {
		var t = to(), a = j(t), o = (e) => {
			ua(e, {
				get pending() {
					return x();
				},
				get onSelect() {
					return b();
				}
			});
		};
		_(a, (e) => {
			b() && e(o);
		});
		var l = T(a, 2);
		i(l, () => or, (e, t) => {
			t(e, {
				class: "menu-action-button",
				onSelect: () => n.onShowRawJson(),
				children: (e, t) => {
					var n = eo(), i = j(n);
					let a;
					var o = T(i, 2), l = E(o, !0);
					A((e, t) => {
						a = r(i, "", a, { "mask-image": e }), g(l, t);
					}, [() => `url("${dn("icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => s()("postHistory.rawJson")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	}, m = I(n, "kind", 3, void 0), h = I(n, "externalClientLabel", 3, void 0), v = I(n, "onOpenExternalClient", 3, void 0), y = I(n, "afterExternalClient", 3, void 0), b = I(n, "onRepost", 3, void 0), x = I(n, "repostPending", 3, !1);
	var S = ao(), C = j(S), w = (e) => {
		var t = to(), n = j(t);
		i(n, () => or, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get onSelect() {
					return v();
				},
				children: (e, t) => {
					var n = no(), r = T(j(n), 2), i = E(r, !0);
					A(() => g(i, h())), c(e, n);
				},
				$$slots: { default: !0 }
			});
		});
		var r = T(n, 2);
		i(r, () => ra, (e, t) => {
			t(e, { class: "post-history-menu-separator" });
		}), c(e, t);
	};
	_(C, (e) => {
		h() && v() && e(w);
	});
	var D = T(C, 2);
	a(D, () => y() ?? o);
	var O = T(D, 2), N = (e) => {
		var t = to(), n = j(t);
		p(n);
		var r = T(n, 2);
		f(r), c(e, t);
	}, P = (e) => {
		var t = to(), n = j(t);
		f(n);
		var r = T(n, 2);
		p(r), c(e, t);
	};
	_(O, (e) => {
		n.order === "raw-json-first" ? e(N) : e(P, -1);
	});
	var R = T(O, 2), z = (e) => {
		var t = F(), a = j(t);
		i(a, () => or, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get disabled() {
					return n.broadcastSending;
				},
				get onpointerdown() {
					return n.onBroadcastPointerDown;
				},
				get onSelect() {
					return n.onBroadcastPost;
				},
				children: (e, t) => {
					var n = ro(), i = j(n);
					let a;
					var o = T(i, 2), l = E(o, !0);
					A((e, t) => {
						a = r(i, "", a, { "mask-image": e }), g(l, t);
					}, [() => `url("${dn("icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => s()("postHistory.broadcast")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	};
	_(R, (e) => {
		n.showBroadcast && e(z);
	});
	var B = T(R, 2), V = (e) => {
		var t = to(), a = j(t), o = (e) => {
			var t = F(), n = j(t);
			i(n, () => ra, (e, t) => {
				t(e, { class: "post-history-menu-separator" });
			}), c(e, t);
		};
		_(a, (e) => {
			n.showDeleteSeparator && e(o);
		});
		var l = T(a, 2);
		i(l, () => or, (e, t) => {
			t(e, {
				class: "menu-action-button menu-action-button-danger",
				get disabled() {
					return n.deletionSending;
				},
				onSelect: () => n.onOpenDeleteConfirm(),
				children: (e, t) => {
					var i = io(), a = j(i);
					let o;
					var l = T(a, 2), u = E(l, !0);
					A((e, t) => {
						o = r(a, "", o, { "mask-image": e }), g(u, t);
					}, [() => `url("${dn("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => n.deletionSending ? s()("postHistory.deleteSending") : s()("postHistory.delete")]), c(e, i);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	};
	_(B, (e) => {
		n.showDelete && e(V);
	}), c(e, S), k(), d();
}
var co = 1e3;
function lo(e) {
	let t = H(!1), n = !1;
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
		let i = n !== null && an() === n;
		W(t, !0), await S();
		let a = e();
		a && a !== n && (r(a), i && an() !== a && a.focus({ preventScroll: !0 }));
	}
	return {
		get active() {
			return O(t);
		},
		onpointerenter: function(e) {
			O(t) || e.pointerType === "touch" || i(e.currentTarget, (t) => {
				t.dispatchEvent(r(e));
			});
		},
		onpointerdown: function(e) {
			if (O(t)) return;
			n = !0;
			let r = e.currentTarget, i = (r instanceof Node ? r.ownerDocument : null) ?? document, a = () => {
				n = !1, clearTimeout(o), i.removeEventListener("click", a, !0), i.removeEventListener("pointercancel", a, !0);
			}, o = setTimeout(a, co);
			i.addEventListener("click", a, !0), i.addEventListener("pointercancel", a, !0);
		},
		onfocus: function(e) {
			O(t) || n || i(e.currentTarget, (e) => {
				e.focus({ preventScroll: !0 });
			});
		}
	};
}
var uo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"tooltipContent",
	"children",
	"onClick",
	"ariaLabel"
]), es = s("<!> <!>", 1);
function ts(e, n) {
	t(n, !0);
	let r = I(n, "onClick", 3, void 0), s = I(n, "ariaLabel", 3, ""), l = D(n, uo), d = ui().overlayTarget, f = H(null), p = lo(() => O(f));
	var m = F(), h = j(m), y = (e) => {
		var t = F(), p = j(t);
		i(p, () => it, (e, t) => {
			t(e, {
				children: (e, t) => {
					var p = F(), m = j(p);
					i(m, () => oe, (e, t) => {
						t(e, {
							delayDuration: 500,
							children: (e, t) => {
								var p = es(), m = j(p);
								{
									let e = (e, t) => {
										let i = () => (t?.()).props, u = B(() => {
											let { onclick: e, ...t } = i();
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										st(e, x(() => l, () => O(u).restProps, {
											get ariaLabel() {
												return s();
											},
											onClick: (e) => {
												let t = r()?.(e);
												return typeof O(u).tooltipOnclick == "function" && O(u).tooltipOnclick(e), t;
											},
											get ref() {
												return O(f);
											},
											set ref(e) {
												W(f, e, !0);
											},
											children: (e, t) => {
												var r = F(), i = j(r);
												a(i, () => n.children ?? o), c(e, r);
											},
											$$slots: { default: !0 }
										}));
									};
									i(m, () => ct, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var h = T(m, 2);
								i(h, () => rt, (e, t) => {
									t(e, {
										get to() {
											return d;
										},
										children: (e, t) => {
											var r = F(), a = j(r);
											i(a, () => ne, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														u();
														var r = v();
														A(() => g(r, n.tooltipContent)), c(e, r);
													},
													$$slots: { default: !0 }
												});
											}), c(e, r);
										},
										$$slots: { default: !0 }
									});
								}), c(e, p);
							},
							$$slots: { default: !0 }
						});
					}), c(e, p);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	}, b = (e) => {
		st(e, x(() => l, {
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
				W(f, e, !0);
			},
			children: (e, t) => {
				var r = F(), i = j(r);
				a(i, () => n.children ?? o), c(e, r);
			},
			$$slots: { default: !0 }
		}));
	};
	_(h, (e) => {
		p.active ? e(y) : e(b, -1);
	}), c(e, m), k();
}
var ns = s("<div aria-hidden=\"true\"></div>"), rs = {
	hash: "svelte-r1wuvj",
	code: ".post-preview-footer .metadata-action-icon.svg-icon.svelte-r1wuvj {width:var(--post-history-preview-action-icon-size);height:var(--post-history-preview-action-icon-size);}.composer-target-mention-icon.svelte-r1wuvj {mask-image:var(--ehagaki-icon-616c7465726e6174655f656d61696c5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-icon.svelte-r1wuvj {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function is(e, r) {
	t(r, !0), l(e, rs);
	let i = () => L($, "$_", a), [a, o] = M(), s = I(r, "disabled", 3, !1), u = B(() => i()(r.type === "mention" ? "composerTarget.mention" : "composerTarget.post"));
	{
		let t = B(() => `post-preview-action-button post-history-action-button${r.type === "mention" ? " composer-target-mention-button" : ""}`);
		ts(e, {
			type: "button",
			get className() {
				return O(t);
			},
			get ariaLabel() {
				return O(u);
			},
			contentLayout: "icon",
			shape: "circle",
			get disabled() {
				return s();
			},
			get onClick() {
				return r.onClick;
			},
			get tooltipContent() {
				return O(u);
			},
			children: (e, t) => {
				var i = ns();
				let a;
				A(() => a = n(i, 1, "metadata-action-icon svg-icon svelte-r1wuvj", null, a, {
					"composer-target-mention-icon": r.type === "mention",
					"post-icon": r.type === "channel"
				})), c(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	k(), o();
}
var as = s("<div aria-hidden=\"true\"></div>"), os = s("<span class=\"reaction-action-error svelte-kvh7jt\" role=\"alert\"> </span>"), ss = s("<!> <!>", 1), cs = {
	hash: "svelte-kvh7jt",
	code: ".reaction-compose-icon.svelte-kvh7jt {--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.failed.svelte-kvh7jt {color:var(--danger);}.reaction-action-error.svelte-kvh7jt {position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);}"
};
function ls(e, r) {
	t(r, !0), l(e, cs);
	let i = () => L($, "$_", a), [a, o] = M(), s = H(!1), u = H(!1);
	var d = ss(), f = j(d);
	{
		let e = B(() => i()("reaction.action")), t = B(() => i()(O(u) ? "reaction.targetFailed" : "reaction.action"));
		ts(f, {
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
			onClick: async function() {
				if (!O(s)) {
					W(s, !0), W(u, !1);
					try {
						W(u, await r.onReact() === !1);
					} catch {
						W(u, !0);
					} finally {
						W(s, !1);
					}
				}
			},
			children: (e, t) => {
				var r = as();
				let i;
				A(() => i = n(r, 1, "reaction-compose-icon svg-icon svelte-kvh7jt", null, i, { failed: O(u) })), c(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var p = T(f, 2), m = (e) => {
		var t = os(), n = E(t, !0);
		A((e) => g(n, e), [() => i()("reaction.targetFailed")]), c(e, t);
	};
	_(p, (e) => {
		O(u) && e(m);
	}), c(e, d), k(), o();
}
var us = s("<div class=\"zap-action-icon svg-icon svelte-1iyqogr\" aria-hidden=\"true\"></div>"), ds = {
	hash: "svelte-1iyqogr",
	code: ".zap-action-icon.svelte-1iyqogr {--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function ec(e, n) {
	t(n, !0), l(e, ds);
	let r = () => L($, "$_", i), [i, a] = M(), o = B(() => tt.getReactiveEntry(n.recipientPubkey)?.metadataRaw ?? null), s = B(() => O(o) !== null && ie(O(o)) === null), u = B(() => r()(O(s) ? "zap.noLightningAddress" : "zap.action"));
	ts(e, {
		type: "button",
		className: "post-history-action-button post-preview-action-button zap-action-button",
		get ariaLabel() {
			return O(u);
		},
		get tooltipContent() {
			return O(u);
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
			var n = us();
			c(e, n);
		},
		$$slots: { default: !0 }
	}), k(), a();
}
var tc = s("<div class=\"reply-icon svg-icon\" aria-hidden=\"true\"></div>"), nc = s("<span class=\"count-kind-icon svg-icon svelte-120z4bl\" aria-hidden=\"true\"></span>"), rc = s("<div class=\"quote-icon svg-icon\" aria-hidden=\"true\"></div>"), ic = s("<div class=\"post-preview-action-cell post-preview-zap-action-cell\"><!></div>"), ac = s("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell svelte-120z4bl\"><div class=\"post-preview-reply-button-slot\"><!></div> <div class=\"post-preview-footer-replies-slot svelte-120z4bl\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"><!></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell svelte-120z4bl\"><!> <div class=\"post-preview-footer-reaction-slot svelte-120z4bl\"><!></div></div> <!></div>"), oc = {
	hash: "svelte-120z4bl",
	code: ".count-kind-icon.svelte-120z4bl {display:none;align-self:center;justify-self:center;inline-size:18px;block-size:18px;--svg: var(--text-muted);pointer-events:none;}.post-preview-reply-action-cell.svelte-120z4bl:has(.post-preview-footer-replies-slot:where(.svelte-120z4bl) > .post-preview-replies-badge-button)\n        .count-kind-icon:where(.svelte-120z4bl),\n    .post-preview-reaction-action-cell.svelte-120z4bl:has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button)\n        .count-kind-icon:where(.svelte-120z4bl) {display:block;}.post-preview-reaction-action-cell.svelte-120z4bl:has(> .count-kind-icon:where(.svelte-120z4bl)):has(.post-preview-footer-reaction-slot:where(.svelte-120z4bl) > .post-preview-reactions-button) {display:grid;grid-template-columns:minmax(0, 36px) 36px;}"
};
function sc(e, n) {
	t(n, !0), l(e, oc);
	let i = () => L($, "$_", s), [s, u] = M(), d = I(n, "onReactionPost", 3, void 0), p = I(n, "onReplyPost", 3, void 0), m = I(n, "onQuotePost", 3, void 0), h = I(n, "onZapPost", 3, void 0), g = I(n, "primaryAction", 3, void 0), v = I(n, "replyExtras", 3, void 0), y = I(n, "reactionExtras", 3, void 0), b = I(n, "zapExtras", 3, void 0), x = lt(), S = B(() => nr.value.type === "npub"), C = dn("icons/chat_bubble_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), w = dn("icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), E = B(() => n.post.deletedAt === void 0 && nt(n.post.kind) && n.post.pubkeyHex !== nr.value.pubkey), D = B(() => n.post.deletedAt === void 0 && (n.post.kind !== 42 || !!n.resolvedChannelEventId || !!ea(n.post).channelEventId));
	var N = ac(), R = P(N), z = P(R), V = P(z), H = (e) => {
		var t = F(), n = j(t);
		a(n, g), c(e, t);
	}, U = (e) => {
		{
			let t = B(() => n.post.kind === 0 ? "mention" : "channel"), r = B(() => n.post.kind === 0 && x?.canMention?.() === !1);
			is(e, {
				get type() {
					return O(t);
				},
				get disabled() {
					return O(r);
				},
				onClick: () => p()?.(n.post)
			});
		}
	}, W = B(() => p() && O(D) && se(n.post.kind)), G = (e) => {
		{
			let t = B(() => i()("replyQuote.reply_label")), r = B(() => i()("replyQuote.reply_label"));
			ts(e, {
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
					var n = tc();
					c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	}, ee = (e) => {
		var t = nc();
		let n;
		A(() => n = r(t, "", n, { "mask-image": `url("${C}")` })), c(e, t);
	};
	_(V, (e) => {
		g() ? e(H) : O(W) ? e(U, 1) : p() && O(D) ? e(G, 2) : O(S) && v() && e(ee, 3);
	}), f(z);
	var K = T(z, 2), q = P(K);
	a(q, () => v() ?? o), f(K), f(R);
	var J = T(R, 2), te = P(J), Y = (e) => {
		{
			let t = B(() => i()("replyQuote.quote_label")), r = B(() => i()("replyQuote.quote_label"));
			ts(e, {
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
					var n = rc();
					c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	_(te, (e) => {
		m() && O(D) && e(Y);
	}), f(J);
	var X = T(J, 2), ne = P(X), Z = (e) => {
		ls(e, { onReact: () => d()(n.post) });
	}, re = B(() => d() && n.post.deletedAt === void 0 && ut(n.post.kind)), ie = (e) => {
		var t = nc();
		let n;
		A(() => n = r(t, "", n, { "mask-image": `url("${w}")` })), c(e, t);
	};
	_(ne, (e) => {
		O(re) ? e(Z) : O(S) && y() && e(ie, 1);
	});
	var ae = T(ne, 2), oe = P(ae);
	a(oe, () => y() ?? o), f(ae), f(X);
	var Q = T(X, 2), ce = (e) => {
		var t = ic(), r = P(t), i = (e) => {
			ec(e, {
				get recipientPubkey() {
					return n.post.pubkeyHex;
				},
				onZap: () => h()?.(n.post)
			});
		}, s = (e) => {
			var t = F(), r = j(t);
			a(r, () => b() ?? o, () => n.post), c(e, t);
		};
		_(r, (e) => {
			h() && O(E) ? e(i) : e(s, -1);
		}), f(t), c(e, t);
	};
	_(Q, (e) => {
		(h() || b()) && e(ce);
	}), f(N), c(e, N), k(), u();
}
var cc = s("<div class=\"repost-save-feedback svelte-rif0a0\" role=\"status\"><span> </span> <!></div>"), lc = s("<div class=\"repost-message svelte-rif0a0\"> </div>"), uc = s("<!> <!>", 1), dc = {
	hash: "svelte-rif0a0",
	code: ".repost-message.svelte-rif0a0 {white-space:normal;overflow-wrap:anywhere;}.repost-save-feedback.svelte-rif0a0 {display:flex;flex:0 0 auto;flex-wrap:wrap;align-items:center;gap:8px;min-width:0;width:100%;padding:8px 12px;box-sizing:border-box;}.repost-save-feedback.svelte-rif0a0 .repost-retry-save {height:auto;min-height:44px;padding:8px 12px;}"
};
function el(e, n) {
	t(n, !0), l(e, dc);
	let r = () => L($, "$_", i), [i, a] = M(), o = I(n, "saveFailure", 3, null), s = I(n, "pending", 3, !1), d = I(n, "anchor", 3, null), p = I(n, "anchorRightOffset", 3, 0), m = H(!1), h = H(!1), y = H(null), b = B(() => o() ?? (n.result?.retryInput ? n.result : null));
	z(() => {
		if (W(m, s() || !!n.result && n.result !== O(y) && n.result.error !== "repost_stale" && !ae(n.result.error), !0), s() || !n.result || n.result.retryInput) return;
		let e = setTimeout(() => {
			W(m, !1);
		}, 4e3);
		return () => clearTimeout(e);
	});
	let x = B(() => s() ? "repost.sending" : n.result?.success ? n.result.historySaved === !1 ? "repost.saveFailed" : "repost.sent" : n.result?.error === "repost_relay_missing" ? "repost.relayMissing" : "repost.failed");
	async function S() {
		if (!O(b) || !n.onRetrySave || O(h)) return;
		let e = O(b);
		W(h, !0);
		try {
			await n.onRetrySave(e) && (W(y, e), n.result === e && W(m, !1));
		} finally {
			W(h, !1);
		}
	}
	var C = uc(), w = j(C), D = (e) => {
		var t = cc(), n = P(t), i = E(n, !0), a = T(n, 2);
		{
			let e = B(() => s() || O(h));
			st(a, {
				className: "repost-retry-save",
				variant: "default",
				shape: "rounded",
				get disabled() {
					return O(e);
				},
				onClick: () => void S(),
				children: (e, t) => {
					u();
					var n = v();
					A((e) => g(n, e), [() => r()("repost.retrySave")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		f(t), A((e) => g(i, e), [() => r()("repost.saveFailed")]), c(e, t);
	};
	_(w, (e) => {
		O(b) && O(b) !== O(y) && n.onRetrySave && e(D);
	});
	var N = T(w, 2);
	{
		let e = B(() => O(m) && (s() || !n.result?.retryInput)), t = B(() => d() ? "anchor-bottom-right" : "top-right");
		re(N, {
			get show() {
				return O(e);
			},
			get variant() {
				return O(t);
			},
			get anchor() {
				return d();
			},
			get anchorRightOffset() {
				return p();
			},
			children: (e, t) => {
				var n = lc(), i = E(n, !0);
				A((e) => g(i, e), [() => r()(O(x))]), c(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	c(e, C), k(), a();
}
var tl = s("<div class=\"more-icon svg-icon\"></div>"), nl = s("<!> <!>", 1), rl = s("<div class=\"post-history-menu-timestamp\"> </div> <!>", 1), il = s("<div class=\"post-history-menu-body\"><!> <!></div>"), al = s("<button><div class=\"more-icon svg-icon\"></div></button>"), ol = s("<button type=\"button\" aria-haspopup=\"menu\"><div class=\"more-icon svg-icon\"></div></button>"), sl = {
	hash: "svelte-ea4c9b",
	code: ".post-history-menu-trigger {aspect-ratio:1;border-radius:50%;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-history-menu-trigger .more-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-6d6f72655f766572745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);--svg: currentColor;}.post-history-menu-trigger.post-history-heading-menu-trigger {min-height:50px;padding:0;border-radius:0;--btn-bg: var(--dialog-bg);background-color:var(--dialog-bg);color:var(--text-muted);}\n            .post-history-menu-trigger.post-history-heading-menu-trigger\n                .more-icon\n         {width:28px;height:28px;}.post-history-menu-content {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:var(--radius);padding:8px;min-width:180px;z-index:102;outline:none;--post-history-menu-action-hover-bg: light-dark(\n            color-mix(in srgb, var(--dialog-bg), black 6%),\n            color-mix(in srgb, var(--dialog-bg), white 10%)\n        );--post-history-menu-action-hover-color: light-dark(\n            color-mix(in srgb, var(--text), black 6%),\n            color-mix(in srgb, var(--text), white 10%)\n        );--post-history-menu-action-danger-hover-bg: color-mix(\n            in srgb,\n            var(--dialog-bg),\n            var(--danger) 12%\n        );}.post-history-menu-body {display:flex;flex-direction:column;align-items:stretch;gap:2px;}.post-history-menu-timestamp {width:fit-content;margin-inline:auto;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;white-space:nowrap;}.post-history-menu-content[data-state=\"open\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-in var(--motion-enter) var(--ease-enter);}.post-history-menu-content[data-state=\"closed\"] {\n        animation: svelte-ea4c9b-post-history-menu-popover-out 60ms ease-in;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-menu-content[data-state=\"open\"],\n        .post-history-menu-content[data-state=\"closed\"] {\n            animation: none;}\n    }.post-history-menu-content .post-history-menu-separator {height:1px;margin:4px 0;background:var(--border-hr);}.post-history-menu-content .menu-action-button {display:flex;align-items:center;justify-content:flex-start;gap:10px;width:100%;min-height:44px;padding:10px 12px;border:none;border-radius:var(--radius);background-color:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer;}.post-history-menu-content .menu-action-button-danger {color:var(--danger);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button[data-highlighted]:not([data-disabled])\n         {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n            .post-history-menu-content\n                .menu-action-button-danger[data-highlighted]:not(\n                    [data-disabled]\n                )\n         {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-history-menu-content\n                    .menu-action-button:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-hover-bg);color:var(--post-history-menu-action-hover-color);--svg: currentColor;}\n                .post-history-menu-content\n                    .menu-action-button-danger:hover:not([data-disabled])\n             {background-color:var(--post-history-menu-action-danger-hover-bg);color:var(--danger);--svg: currentColor;}\n    }.post-history-menu-content .menu-action-button[data-disabled] {opacity:0.55;cursor:not-allowed;}.post-history-menu-content .menu-action-button .svg-icon {display:inline-flex;align-items:center;justify-content:center;--icon-size: 20px;}\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-in {\n        from {\n            translate: 0 -8px;\n        }\n        to {\n            translate: 0 0;\n        }\n    }\n\n    @keyframes svelte-ea4c9b-post-history-menu-popover-out {\n        from {\n            opacity: 1;\n            translate: 0 0;\n        }\n        to {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n    }"
};
function cl(r, s) {
	t(s, !0), l(r, sl);
	let d = I(s, "open", 3, !1), m = I(s, "onOpenChange", 3, void 0), h = I(s, "triggerClassName", 3, ""), y = I(s, "align", 3, "start"), b = I(s, "timestamp", 3, void 0), D = I(s, "items", 3, void 0), M = I(s, "tooltipContent", 3, void 0), N = I(s, "enableTooltip", 3, !1), L = I(s, "lazy", 3, !1), R = I(s, "restoreFocusOnClose", 3, !1), G = ui().overlayTarget, ee = H(!1), K = H(!1), q = H(!1), J = H(null), te = B(() => !L() || O(ee) || d()), Y = H(null), X = lo(() => O(Y)), Z = B(() => N() && !!M()), re = !1;
	z(() => {
		d() !== re && (re = d(), W(K, d()), d() && W(q, !1));
	});
	function ie(e) {
		W(K, e, !0), e && W(q, !1), m()?.(e);
	}
	function ae() {
		return O(q) && !O(K);
	}
	function se(e) {
		W(q, e && !O(K), !0);
	}
	async function Q(e, t) {
		typeof t == "function" && t(e);
		let n = typeof m() == "function";
		W(q, !1), W(ee, !0), await S(), n && (W(K, !0), W(q, !1), m()(!0)), O(J) && (O(J).focus({ preventScroll: !0 }), n || O(J).click());
	}
	function ce(e) {
		e.key === "ArrowDown" && (e.preventDefault(), Q(e));
	}
	var le = F(), ue = j(le), de = (e) => {
		var t = F(), n = j(t);
		i(n, () => lr, (e, t) => {
			t(e, {
				get open() {
					return O(K);
				},
				onOpenChange: ie,
				children: (e, t) => {
					var n = nl(), r = j(n), l = (e) => {
						var t = F(), n = j(t);
						i(n, () => it, (e, t) => {
							t(e, {
								children: (e, t) => {
									var n = F(), r = j(n), a = ae, o = se;
									i(r, () => oe, (e, t) => {
										t(e, {
											get open() {
												return a();
											},
											set open(e) {
												o(e);
											},
											delayDuration: 500,
											get disabled() {
												return O(K);
											},
											children: (e, t) => {
												var n = nl(), r = j(n);
												{
													let e = (e, t) => {
														let n = () => (t?.()).props, r = B(() => {
															let { onclick: e, ...t } = n();
															return {
																tooltipOnclick: e,
																restProps: t
															};
														});
														var a = F(), o = j(a);
														{
															let e = B(() => `menu-trigger post-history-menu-trigger ${h()} ${O(K) ? "is-open" : ""}`.trim());
															i(o, () => cn, (t, n) => {
																n(t, x({
																	get class() {
																		return O(e);
																	},
																	get "aria-label"() {
																		return s.triggerAriaLabel;
																	}
																}, () => O(r).restProps, {
																	onclick: (e) => {
																		typeof O(r).tooltipOnclick == "function" && O(r).tooltipOnclick(e);
																	},
																	get ref() {
																		return O(J);
																	},
																	set ref(e) {
																		W(J, e, !0);
																	},
																	children: (e, t) => {
																		var n = tl();
																		c(e, n);
																	},
																	$$slots: { default: !0 }
																}));
															});
														}
														c(e, a);
													};
													i(r, () => ct, (t, n) => {
														n(t, {
															child: e,
															$$slots: { child: !0 }
														});
													});
												}
												var a = T(r, 2);
												i(a, () => rt, (e, t) => {
													t(e, {
														get to() {
															return G;
														},
														children: (e, t) => {
															var n = F(), r = j(n);
															i(r, () => ne, (e, t) => {
																t(e, {
																	sideOffset: 8,
																	class: "tooltip-content post-preview-tooltip-content",
																	children: (e, t) => {
																		u();
																		var n = v();
																		A(() => g(n, M())), c(e, n);
																	},
																	$$slots: { default: !0 }
																});
															}), c(e, n);
														},
														$$slots: { default: !0 }
													});
												}), c(e, n);
											},
											$$slots: { default: !0 }
										});
									}), c(e, n);
								},
								$$slots: { default: !0 }
							});
						}), c(e, t);
					}, d = (e) => {
						var t = F(), n = j(t);
						{
							let e = B(() => `menu-trigger post-history-menu-trigger ${h()} ${O(K) ? "is-open" : ""}`.trim());
							i(n, () => cn, (t, n) => {
								n(t, {
									get class() {
										return O(e);
									},
									get "aria-label"() {
										return s.triggerAriaLabel;
									},
									get ref() {
										return O(J);
									},
									set ref(e) {
										W(J, e, !0);
									},
									children: (e, t) => {
										var n = tl();
										c(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						c(e, t);
					};
					_(r, (e) => {
						N() && M() ? e(l) : e(d, -1);
					});
					var p = T(r, 2);
					i(p, () => rt, (e, t) => {
						t(e, {
							get to() {
								return G;
							},
							children: (e, t) => {
								var n = F(), r = j(n);
								i(r, () => ri, (e, t) => {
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
											e.preventDefault(), R() && O(J)?.focus({ preventScroll: !0 });
										},
										children: (e, t) => {
											var n = il(), r = P(n), s = (e) => {
												var t = rl(), n = j(t), r = E(n, !0), a = T(n, 2);
												i(a, () => ra, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), A(() => g(r, b())), c(e, t);
											};
											_(r, (e) => {
												b() && e(s);
											});
											var l = T(r, 2);
											a(l, () => D() ?? o), f(n), c(e, n);
										},
										$$slots: { default: !0 }
									});
								}), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	}, et = (e) => {
		var t = F(), n = j(t);
		i(n, () => it, (e, t) => {
			t(e, {
				children: (e, t) => {
					var n = F(), r = j(n), a = ae, o = se;
					i(r, () => oe, (e, t) => {
						t(e, {
							get open() {
								return a();
							},
							set open(e) {
								o(e);
							},
							delayDuration: 500,
							get disabled() {
								return O(K);
							},
							children: (e, t) => {
								var n = nl(), r = j(n);
								{
									let e = (e, t) => {
										let n = () => (t?.()).props, r = B(() => {
											let { onclick: e, ...t } = n();
											return {
												tooltipOnclick: e,
												restProps: t
											};
										});
										var i = al(), a = (e) => void Q(e, O(r).tooltipOnclick);
										U(i, (e) => ({
											type: "button",
											class: e,
											"aria-label": s.triggerAriaLabel,
											"aria-haspopup": "menu",
											"aria-expanded": O(K),
											...O(r).restProps,
											onclick: a,
											onkeydown: ce
										}), [() => `menu-trigger post-history-menu-trigger ${h()}`.trim()]), w(i, (e) => W(Y, e), () => O(Y)), c(e, i);
									};
									i(r, () => ct, (t, n) => {
										n(t, {
											child: e,
											$$slots: { child: !0 }
										});
									});
								}
								var a = T(r, 2);
								i(a, () => rt, (e, t) => {
									t(e, {
										get to() {
											return G;
										},
										children: (e, t) => {
											var n = F(), r = j(n);
											i(r, () => ne, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "tooltip-content post-preview-tooltip-content",
													children: (e, t) => {
														u();
														var n = v();
														A(() => g(n, M())), c(e, n);
													},
													$$slots: { default: !0 }
												});
											}), c(e, n);
										},
										$$slots: { default: !0 }
									});
								}), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}), c(e, t);
	}, tt = (t) => {
		var r = ol();
		w(r, (e) => W(Y, e), () => O(Y)), A((e) => {
			n(r, 1, e), V(r, "aria-label", s.triggerAriaLabel), V(r, "aria-expanded", O(K));
		}, [() => p(`menu-trigger post-history-menu-trigger ${h()}`.trim())]), e("click", r, (e) => void Q(e)), e("keydown", r, ce), C("pointerenter", r, function(...e) {
			(O(Z) ? X.onpointerenter : void 0)?.apply(this, e);
		}), e("pointerdown", r, function(...e) {
			(O(Z) ? X.onpointerdown : void 0)?.apply(this, e);
		}), C("focus", r, function(...e) {
			(O(Z) ? X.onfocus : void 0)?.apply(this, e);
		}), c(t, r);
	};
	_(ue, (e) => {
		O(te) ? e(de) : O(Z) && X.active ? e(et, 1) : e(tt, -1);
	}), c(r, le), k();
}
m([
	"click",
	"keydown",
	"pointerdown"
]);
var ll = {
	totalCount: 0,
	groups: []
};
function ul(e) {
	if (!q(e.content)) return;
	let t = oi(e.content);
	if (t) return si(e.tags ?? []).get(t)?.url;
}
function dl(e) {
	let t = e.trim();
	return t ? q(t) ? t : ni(t) : "+";
}
function eu(e, t) {
	return e ? e instanceof Map ? e.get(t) ?? null : e[t] ?? null : null;
}
function tu(e) {
	return e.profile?.displayName?.trim() || e.profile?.name?.trim() || function(e) {
		try {
			return ue(J(e), 9, 4);
		} catch {
			return e.slice(0, 12);
		}
	}(e.pubkey);
}
async function nu(e, t = rn) {
	return e ? t.getReactionRecords(e) : [];
}
function ru(e, t) {
	if (e.length === 0) return ll;
	let n = [], r = /* @__PURE__ */ new Map(), i = 0;
	for (let a of e) {
		if (a.kind !== 7) continue;
		i += 1;
		let e = dl(a.content);
		if (!e) continue;
		let o = {
			eventId: a.eventId,
			pubkey: a.authorPubkey,
			profile: eu(t, a.authorPubkey),
			createdAt: a.createdAt
		}, s = r.get(e), c = ul(a);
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
	return i === 0 ? ll : {
		totalCount: i,
		groups: n
	};
}
var iu = s("<div class=\"favorite-icon svg-icon post-preview-reaction-symbol\" aria-hidden=\"true\"></div>"), au = s("<span class=\"post-preview-reaction-emoji-slot post-preview-reaction-emoji-failed\" role=\"img\" tabindex=\"0\"> </span>"), ou = s("<img class=\"post-preview-reaction-emoji\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), su = s("<span class=\"post-preview-reaction-emoji-placeholder\" aria-hidden=\"true\"></span>"), cu = s("<span class=\"post-preview-reaction-emoji-slot\"><!></span>"), lu = s("<span class=\"post-preview-reaction-content\"> </span>"), uu = s("<span class=\"post-preview-reaction-count\"> </span>"), du = s("<span class=\"single-actor-name svelte-j0ansb\"> </span>"), ed = s("<div class=\"post-preview-reaction-summary svelte-j0ansb\"><!> <!></div> <div class=\"post-preview-reaction-actors svelte-j0ansb\"></div> <!>", 1), td = s("<div></div>"), nd = {
	hash: "svelte-j0ansb",
	code: ".selectable.svelte-j0ansb {font:inherit;text-align:start;max-width:100%;min-width:0;}.has-named-actor.svelte-j0ansb {min-width:0;max-width:100%;}.selectable.svelte-j0ansb .post-preview-reaction-summary:where(.svelte-j0ansb),\n    .selectable.svelte-j0ansb .post-preview-reaction-actors:where(.svelte-j0ansb) {flex-shrink:0;}.single-actor-name.svelte-j0ansb {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.actor-selectable.svelte-j0ansb {padding:0;min-height:0;border:0;background:transparent;color:inherit;}.post-preview-reactions-panel {display:flex;flex-wrap:wrap;gap:4px;padding:0 16px;}.post-preview-reaction-chip {display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:4px 8px;border-radius:var(--radius);background:color-mix(in srgb, var(--btn-bg), transparent 40%);color:var(--text);}.post-preview-reaction-summary {display:inline-flex;align-items:center;justify-content:center;gap:4px;row-gap:4px;flex-wrap:wrap;}.post-preview-reaction-content {font-size:20px;line-height:1;}.post-preview-reaction-count {font-size:1rem;line-height:1;color:var(--text-muted);}.post-preview-reaction-emoji-slot {display:inline-grid;margin:0;padding:0;}.post-preview-reaction-emoji,\n    .post-preview-reaction-emoji-placeholder {width:100%;height:100%;}.post-preview-reaction-emoji {display:block;margin:0;padding:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}.post-preview-reaction-emoji-placeholder {display:block;border-radius:var(--radius);background:rgba(127, 127, 127, 0.18);}.post-preview-reaction-emoji-failed {display:inline-grid;place-items:center;overflow:hidden;border-radius:var(--radius);background:rgba(127, 127, 127, 0.18);font-size:0.45em;line-height:1;white-space:nowrap;cursor:help;}.post-preview-reaction-actors {display:inline-flex;flex-wrap:wrap;gap:2px;align-items:center;}.post-preview-reaction-actor {display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:var(--radius);overflow:hidden;flex:0 0 auto;}.post-preview-reaction-avatar,\n    .post-preview-reaction-avatar-image,\n    .post-preview-reaction-avatar-fallback {width:100%;height:100%;}.post-preview-reaction-avatar-image {object-fit:cover;}.post-preview-reaction-symbol {width:18px;height:18px;background-color:rgb(249, 24, 128);mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function rd(e, i) {
	t(i, !0), l(e, nd);
	let a = I(i, "emojiLoadStateByUrl", 19, () => ({})), o = I(i, "emojiImageMetaByUrl", 19, () => ({})), s = I(i, "showCount", 3, !0), u = I(i, "showSingleCount", 3, !1), p = I(i, "showSingleActorName", 3, !1);
	function m(e) {
		let t = o()[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 18 * t : 18}px;height:18px;vertical-align:bottom;`;
	}
	var v = F(), b = j(v), x = (e) => {
		var t = td();
		let o;
		h(t, 21, () => i.readModel.groups, (e) => e.content, (e, t) => {
			let n = B(() => O(t).reactors.length === 1 ? O(t).reactors[0] : null);
			var o = F(), l = j(o);
			d(l, () => i.onSelectActor && O(n) ? "button" : "div", !1, (e, o) => {
				U(e, (e, t) => ({
					type: i.onSelectActor && O(n) ? "button" : void 0,
					role: i.onSelectActor && O(n) ? "button" : void 0,
					"data-notification-event": O(n)?.eventId,
					class: "post-preview-reaction-chip",
					title: e,
					"aria-label": t,
					onclick: i.onSelectActor && O(n) ? () => i.onSelectActor?.(O(n).eventId) : void 0,
					[y]: { selectable: !!i.onSelectActor && !!O(n) }
				}), [() => O(n) ? tu(O(n)) : void 0, () => i.onSelectActor && O(n) ? tu(O(n)) : void 0], void 0, void 0, "svelte-j0ansb");
				var l = ed(), v = j(l), b = P(v), x = (e) => {
					var t = iu();
					c(e, t);
				}, S = B(() => ot(O(t).content)), C = (e) => {
					var n = F(), i = j(n), o = (e) => {
						var n = au(), i = E(n, !0);
						A((e) => {
							r(n, e), V(n, "aria-label", O(t).content), V(n, "title", O(t).content), g(i, O(t).content);
						}, [() => m(O(t).emojiUrl)]), c(e, n);
					}, s = (e) => {
						var n = cu(), i = P(n), o = (e) => {
							var n = ou();
							A(() => {
								V(n, "src", O(t).emojiUrl), V(n, "alt", O(t).content), V(n, "title", O(t).content);
							}), c(e, n);
						}, s = (e) => {
							var t = su();
							c(e, t);
						};
						_(i, (e) => {
							a()[O(t).emojiUrl] === "ready" ? e(o) : e(s, -1);
						}), f(n), A((e) => r(n, e), [() => m(O(t).emojiUrl)]), c(e, n);
					};
					_(i, (e) => {
						a()[O(t).emojiUrl] === "failed" ? e(o) : e(s, -1);
					}), c(e, n);
				}, w = (e) => {
					var n = lu(), r = E(n, !0);
					A(() => g(r, O(t).content)), c(e, n);
				};
				_(b, (e) => {
					O(S) ? e(x) : O(t).emojiUrl ? e(C, 1) : e(w, -1);
				});
				var D = T(b, 2), k = (e) => {
					var n = uu(), r = E(n, !0);
					A(() => g(r, O(t).count)), c(e, n);
				};
				_(D, (e) => {
					s() && (u() || O(t).count > 1) && e(k);
				}), f(v);
				var M = T(v, 2);
				h(M, 21, () => O(t).reactors, (e) => e.eventId, (e, t) => {
					let r = B(() => tu(O(t)));
					var a = F(), o = j(a);
					d(o, () => i.onSelectActor && !O(n) ? "button" : "span", !1, (e, a) => {
						U(e, () => ({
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
							let e = B(() => O(t).profile?.displayName), n = B(() => O(t).profile?.name), i = B(() => O(t).profile?.picture || "");
							ce(a, {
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
					}), c(e, a);
				}), f(M);
				var N = T(M, 2), I = (e) => {
					var t = du(), r = E(t, !0);
					A((e, n) => {
						V(t, "title", e), g(r, n);
					}, [() => tu(O(n)), () => tu(O(n))]), c(e, t);
				};
				_(N, (e) => {
					O(n) && p() && e(I);
				}), c(o, l);
			}), c(e, o);
		}), f(t), A(() => o = n(t, 1, "post-preview-reactions-panel svelte-j0ansb", null, o, { "has-named-actor": p() })), c(e, t);
	};
	_(b, (e) => {
		i.readModel.totalCount > 0 && e(x);
	}), c(e, v), k();
}
var id = s("<div class=\"xmark-icon svg-icon svelte-10wau4w\"></div>"), ad = s("<!> <!>", 1), od = s("<pre class=\"raw-json-content svelte-10wau4w\"><code> </code></pre>"), sd = s("<!> <!> <!>", 1), cd = s("<div class=\"raw-json-heading svelte-10wau4w\"><h2 class=\"svelte-10wau4w\"> </h2></div> <!>", 1), ld = {
	hash: "svelte-10wau4w",
	code: ".xmark-icon.svelte-10wau4w {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-raw-json-dialog .dialog-content {padding:8px;}.post-history-raw-json-dialog--tabs {height:min(80svh, 720px);max-height:calc(100svh - 24px);}.post-history-raw-json-dialog--tabs .dialog-content {flex:1 1 0;min-height:0;max-height:none;overflow:hidden;box-sizing:border-box;align-items:stretch;}.raw-json-heading.svelte-10wau4w {width:100%;flex:0 0 auto;}.raw-json-heading.svelte-10wau4w h2:where(.svelte-10wau4w) {margin:0;font-size:1.1rem;}.raw-json-tabs {display:flex;width:100%;box-sizing:border-box;gap:4px;margin-top:8px;border-bottom:1px solid var(--border-hr);}.raw-json-tabs-root,\n    .raw-json-panel {width:100%;min-width:0;}.raw-json-tabs-root {display:flex;flex:1 1 0;flex-direction:column;min-height:0;overflow:hidden;}.raw-json-panel[data-state=\"active\"] {display:flex;flex:1 1 0;min-height:0;overflow:hidden;}.post-history-raw-json-dialog--tabs .raw-json-content {flex:1 1 0;min-height:0;height:auto;}.raw-json-tabs button {border:0;border-bottom:2px solid transparent;padding:6px 10px;background:transparent;color:var(--text);font:inherit;cursor:pointer;}.raw-json-tabs button[data-state=\"active\"] {border-bottom-color:var(--accent-color);}.raw-json-content.svelte-10wau4w {width:100%;min-width:0;box-sizing:border-box;height:100%;margin:10px 0 0;padding:8px;overflow:auto;border:1px solid var(--border-hr);border-radius:var(--radius);background:color-mix(in srgb, var(--dialog-bg), var(--text) 4%);color:var(--text);font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,\n            \"Liberation Mono\", monospace;font-size:0.82rem;line-height:1.45;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;}.post-history-raw-json-dialog {max-width:min(760px, calc(100% - 10px));}"
};
function ud(e, n) {
	t(n, !0), l(e, ld);
	let r = () => L($, "$_", a), [a, o] = M(), s = I(n, "open", 15, !1), d = I(n, "resetKey", 3, 0), p = I(n, "loadPayloadEvent", 3, void 0), m = I(n, "observePayloadStatus", 3, void 0), h = I(n, "onOpenChange", 3, void 0), y = H("structure"), b = H(void 0), S, C, w = 0, D = -1, N = B(() => Q(n.rawEvent) && et(n.rawEvent) ? n.rawEvent : null), U = B(() => p() !== void 0 && O(N) !== null), G = B(() => JSON.stringify(n.rawEvent, null, 2) ?? ""), ee = B(() => O(b) ? JSON.stringify(O(b), null, 2) ?? "" : "");
	function K() {
		w += 1, S?.abort(), S = void 0, C?.(), C = void 0, W(y, "structure"), W(b, void 0);
	}
	R(K), z(() => {
		let e = d();
		e !== D && K(), D = e;
	});
	async function q(e) {
		if (W(y, e, !0), e !== "payload" || O(b) !== void 0 || !O(N) || !p()) return;
		let t = new AbortController();
		S?.abort(), S = t;
		let n = ++w, r = O(N).id;
		C?.(), C = m()?.(O(N), (e) => {
			(e === "deleted" || e === "invalid") && s() && O(N)?.id === r && W(b, null);
		});
		try {
			let e = await p()(O(N), t.signal);
			!t.signal.aborted && n === w && W(b, e, !0);
		} catch {
			!t.signal.aborted && n === w && W(b, null);
		} finally {
			n === w && (S = void 0);
		}
	}
	{
		let t = (e) => {
			var t = F(), n = j(t);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = B(() => r()("global.close"));
						st(e, x(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return O(t);
							},
							children: (e, t) => {
								var n = id();
								A((e) => V(n, "aria-label", e), [() => r()("global.close")]), c(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				i(n, () => rr, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			c(e, t);
		}, n = B(() => r()("postHistory.rawJsonTitle")), a = B(() => r()("postHistory.rawJsonDescription")), o = B(() => O(U) ? "post-history-raw-json-dialog post-history-raw-json-dialog--tabs" : "post-history-raw-json-dialog");
		li(e, {
			onOpenChange: function(e) {
				e || (K(), h()?.(!1));
			},
			get title() {
				return O(n);
			},
			get description() {
				return O(a);
			},
			get contentClass() {
				return O(o);
			},
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return s();
			},
			set open(e) {
				s(e);
			},
			footer: t,
			children: (e, t) => {
				var n = cd(), a = j(n), o = P(a), s = E(o, !0);
				f(a);
				var l = T(a, 2), d = (e) => {
					var t = F(), n = j(t);
					i(n, () => ia, (e, t) => {
						t(e, {
							get value() {
								return O(y);
							},
							onValueChange: (e) => void q(e),
							class: "raw-json-tabs-root",
							children: (e, t) => {
								var n = sd(), r = j(n);
								i(r, () => aa, (e, t) => {
									t(e, {
										class: "raw-json-tabs",
										children: (e, t) => {
											var n = ad(), r = j(n);
											i(r, () => sa, (e, t) => {
												t(e, {
													value: "structure",
													children: (e, t) => {
														u();
														var n = v("Structure");
														c(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var a = T(r, 2);
											i(a, () => sa, (e, t) => {
												t(e, {
													value: "payload",
													children: (e, t) => {
														u();
														var n = v("Payload");
														c(e, n);
													},
													$$slots: { default: !0 }
												});
											}), c(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var a = T(r, 2);
								i(a, () => oa, (e, t) => {
									t(e, {
										value: "structure",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = od(), r = P(n), i = E(r, !0);
											f(n), A(() => g(i, O(G))), c(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var o = T(a, 2);
								i(o, () => oa, (e, t) => {
									t(e, {
										value: "payload",
										class: "raw-json-panel",
										children: (e, t) => {
											var n = od(), r = P(n), i = E(r, !0);
											f(n), A(() => g(i, O(ee))), c(e, n);
										},
										$$slots: { default: !0 }
									});
								}), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}), c(e, t);
				}, p = (e) => {
					var t = od(), n = P(t), r = E(n, !0);
					f(t), A(() => g(r, O(G))), c(e, t);
				};
				_(l, (e) => {
					O(U) ? e(d) : e(p, -1);
				}), A((e) => g(s, e), [() => r()("postHistory.rawJsonTitle")]), c(e, n);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	k(), o();
}
var dd = s("<div><!></div>"), ef = {
	hash: "svelte-1yd56n0",
	code: ".post-preview-toggle-row.svelte-1yd56n0 {display:flex;&.post-preview-toggle-hidden {visibility:hidden;pointer-events:none;}&.post-preview-toggle-overlay {position:absolute;inset-inline-end:0;inset-block-end:0;z-index:1;padding-inline-start:12px;background:linear-gradient(90deg, transparent, var(--dialog-bg) 18%);}&.post-preview-toggle-flow {position:static;align-self:flex-end;padding:0;background:none;}.ehagaki-app-root & button.post-preview-toggle-button,\n        .ehagaki-app-root & button.post-preview-toggle-button:hover {color:var(--text-muted);font-size:0.875rem;font-weight:normal;min-height:24px;padding:0;background:transparent;}\n\n        @media (hover: hover) and (pointer: fine) {.ehagaki-app-root & button.post-preview-toggle-button:hover {text-decoration:underline;}\n        }}"
};
function tf(e, r) {
	t(r, !0), l(e, ef);
	let i = () => L($, "$_", a), [a, o] = M(), s = I(r, "visible", 3, !0), d = I(r, "placement", 3, "inline");
	var p = dd();
	let m;
	var h = P(p);
	{
		let e = B(() => !s());
		st(h, {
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
				u();
				var n = v();
				A((e) => g(n, e), [() => r.expanded ? i()("postHistory.collapse") : i()("postHistory.expand")]), c(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	f(p), A(() => m = n(p, 1, "post-preview-toggle-row svelte-1yd56n0", null, m, {
		"post-preview-toggle-overlay": d() === "overlay" && (!r.expanded || !s()),
		"post-preview-toggle-flow": d() === "overlay" && r.expanded && s(),
		"post-preview-toggle-hidden": !s()
	})), c(e, p), k(), o();
}
function nf({ getShow: e, getSessionOpen: t = e, getPosts: n, getContainer: r, maxLines: i = 5 }) {
	let a = H(b({})), o = H(b({})), s = {}, c = null, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), d = !1, f = null, p = 0;
	function m(e) {
		let t = getComputedStyle(e), n = parseFloat(t.lineHeight);
		if (!n || Number.isNaN(n)) {
			let e = parseFloat(t.fontSize);
			return e && !Number.isNaN(e) ? e * 1.5 : 24;
		}
		return n;
	}
	function h(e) {
		let t = Object.keys(O(a)), n = Object.keys(e);
		t.length === n.length && t.every((t) => O(a)[t] === e[t]) || W(a, e, !0);
	}
	function g() {
		if (!e()) {
			u.clear(), d = !1, h({});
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
		h(c);
	}
	function _() {
		if (f) return f;
		let e = ++p, t = S().then(() => {
			e === p && (f = null, g());
		});
		return f = t, t;
	}
	function v(e) {
		return e ? u.add(e) : d = !0, _();
	}
	function y() {
		c?.disconnect(), c = null;
	}
	function x() {
		p++, f = null, y(), s = {};
	}
	function C() {
		x(), h({}), W(o, {}, !0), s = {}, l.clear(), u.clear(), d = !1, y();
	}
	return z(() => {
		t() || N(C);
	}), z(() => {
		if (!e()) return;
		let t = n(), r = /* @__PURE__ */ new Map();
		for (let e of t) {
			let t = {
				content: e.content,
				forceCollapsible: e.forceCollapsible
			}, n = l.get(e.eventId);
			(n?.content !== t.content || n.forceCollapsible !== t.forceCollapsible) && u.add(e.eventId), r.set(e.eventId, t);
		}
		l = r, _();
	}), z(() => {
		if (e() && r()) return function() {
			let e = r();
			typeof ResizeObserver < "u" && e && (c || (c = new ResizeObserver(() => {
				v();
			}), c.observe(e)));
		}(), () => {
			y();
		};
	}), R(() => {
		y();
	}), {
		suspend: x,
		previewRef: function(e, t) {
			return s[t] = e, v(t), { destroy() {
				s[t] === e && delete s[t];
			} };
		},
		isPostExpanded: function(e) {
			return O(o)[e.eventId] ?? !1;
		},
		remeasure: function(e) {
			if (e === void 0) return v();
			let t = !1;
			for (let n of e) n && (u.add(n), t = !0);
			return t ? _() : f ?? Promise.resolve();
		},
		togglePostExpanded: function(e) {
			W(o, {
				...O(o),
				[e]: !O(o)[e]
			}, !0);
		},
		shouldCollapsePost: function(e) {
			return e.forceCollapsible === !0 || (O(a)[e.eventId] ?? !1);
		}
	};
}
var rf = [
	1,
	6,
	7,
	16,
	40,
	42,
	1068,
	1111
];
function af() {
	return {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	};
}
function of(e, t) {
	return !t || e.pubkeyHex !== t || typeof e.deletedAt == "number" ? !1 : rf.includes(e.kind) && typeof e.eventId == "string" && e.eventId.length > 0;
}
function sf(e, t = Math.floor(Date.now() / 1e3), n) {
	let r = [["e", e.eventId], ["k", String(e.kind)]];
	return n && r.push(["e", n], ["k", "36"]), {
		kind: 5,
		pubkey: e.pubkeyHex,
		content: "",
		tags: r,
		created_at: t
	};
}
function cf(e, t, n) {
	return di.sanitizeExternalRelayUrls([
		...e.acceptedRelays ?? [],
		...e.fetchedRelays ?? [],
		...e.relayHints ?? [],
		...e.kind === 42 ? e.channelRelayHints ?? [] : [],
		...n?.acceptedRelays ?? [],
		...n?.fetchedRelays ?? [],
		...t
	]);
}
var lf = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? nr,
			keyManager: e.keyManager ?? ai,
			window: e.window ?? (typeof window < "u" ? window : {}),
			console: e.console ?? (globalThis.console === void 0 ? af() : globalThis.console),
			seckeySignerFn: e.seckeySignerFn ?? ci,
			getNip46SignerForSessionFn: e.getNip46SignerForSessionFn ?? ((e) => er.getSignerForSession(e)),
			getParentClientSignerFn: e.getParentClientSignerFn ?? (() => sr.getSigner()),
			writeRelaysStore: e.writeRelaysStore ?? sn,
			postHistoryDeletionRequestsRepository: e.postHistoryDeletionRequestsRepository ?? ti,
			eventSenderFactory: e.eventSenderFactory,
			sensitivePayloadRepository: e.sensitivePayloadRepository ?? on,
			fetchPayloadFn: e.fetchPayloadFn ?? Y.fetchEventById.bind(Y),
			saveSensitivePayloadFn: e.saveSensitivePayloadFn ?? on.putCandidate.bind(on),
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
		if (cr() && di.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value).length === 0) return {
			success: !1,
			error: "no_write_relays"
		};
		let r = () => en(this.deps.authStateStore, n);
		if (!of(e.post, n)) return {
			success: !1,
			error: "deletion_request_not_allowed"
		};
		let i = () => at({
			auth: t,
			pubkey: n,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => this.deps.window.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn(e),
				parentClient: () => this.deps.getParentClientSignerFn(),
				nosskey: (e, t) => Z(this.deps.authStateStore, e, t),
				getSecretKey: (e) => K(this.deps.keyManager, e),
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
			let t = dt(e);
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
		let o = e.post.rawEvent, s = na(o) ? le(o) : null, c, l = () => (c === void 0 && (c = Q(e.post.rawEvent)), c ? o : void 0), u, d = !1;
		if (s) {
			let t = l();
			t && (u = await this.resolveAssociatedPayload(e.post, e.rxNostr, t, s), d = !u);
		}
		let f = sf(e.post, Math.floor(this.deps.now() / 1e3), u?.id), p;
		try {
			r();
			let e = ir(f), t = await a.signer.signEvent(e.signerTemplate);
			r(), p = nn(e.expectedTemplate, t, n), r();
		} catch (e) {
			let t = dt(e);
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
		let m = tr(p);
		if (!m) return {
			success: !1,
			error: "post_error"
		};
		let h = cf(e.post, this.deps.writeRelaysStore.value, u), g;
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
			Promise.resolve(this.deps.storeSignedEventsFn([m], () => ee(this.deps.authStateStore.value, t) && t.isAuthenticated)).catch(() => void 0);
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
		return this.deps.eventSenderFactory ? this.deps.eventSenderFactory(e, this.deps.console) : new tn(e, this.deps.console);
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
				o = await ar(ii, e.pubkeyHex);
			} catch {
				return;
			}
			let s = this.deps.fetchPayloadFn(t, {
				eventId: r.eventId,
				relayHints: di.sanitizeExternalRelayUrls([
					...r.relayHint ? [r.relayHint] : [],
					...e.acceptedRelays ?? [],
					...e.fetchedRelays ?? [],
					...e.relayHints ?? []
				]),
				relayConfig: G.value
			});
			try {
				let t = await s.promise;
				if (!t.event || !X(n, t.event, r.eventId)) return;
				let c = di.sanitizeExternalRelayUrls(t.relayUrl ? [t.relayUrl] : []);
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
				a = ta(i.rawEvent, t.event);
			} catch {
				return;
			} finally {
				s.cancel();
			}
		}
		let o = i.rawEvent;
		if (a || X(n, o, r.eventId)) return {
			id: r.eventId,
			acceptedRelays: i.acceptedRelays,
			fetchedRelays: i.fetchedRelays
		};
	}
}({ storeSignedEventsFn: (e, t) => ur.storeSignedEventsBestEffort(e, t) });
function uf() {
	return {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	};
}
function df(e) {
	let t = e.rawEvent;
	if (!t || typeof t != "object") return null;
	let n = t;
	return typeof n.id != "string" || typeof n.pubkey != "string" || typeof n.created_at != "number" || typeof n.kind != "number" || !Array.isArray(n.tags) || typeof n.content != "string" || typeof n.sig != "string" ? null : n;
}
var ep = 5e3;
function tp(e, t, n) {
	return new Promise((r) => {
		let i = t, a = !1, o, s = () => r(a || o?.eoseRelays.length ? i : null), c = ln();
		ei(e, c, { on: {
			relays: n,
			defaultReadRelays: !0
		} }, {
			timeoutMs: ep,
			onEnd: (e) => {
				o = e;
			}
		}).subscribe({
			next: (e) => {
				let n = te(e.event)?.event;
				n?.kind === 0 && n.pubkey === t.pubkey && (a = !0, n.created_at > i.created_at || n.created_at === i.created_at && n.id < i.id) && (i = n);
			},
			complete: s,
			error: s
		}).closed || (c.emit({
			kinds: [0],
			authors: [t.pubkey]
		}), c.over());
	});
}
var np = new class {
	deps;
	constructor(e = {}) {
		this.deps = {
			writeRelaysStore: e.writeRelaysStore ?? sn,
			console: e.console ?? (globalThis.console === void 0 ? uf() : globalThis.console)
		};
	}
	async broadcast(e) {
		if (!e.rxNostr || nr.value.type === "npub") return {
			success: !1,
			error: "nostr_not_ready"
		};
		let t = e.rxNostr, n = df(e.post);
		if (!n) return {
			success: !1,
			error: "invalid_event"
		};
		let r = di.sanitizeExternalRelayUrls(this.deps.writeRelaysStore.value);
		return r.length === 0 ? {
			success: !1,
			error: "no_write_relays"
		} : n.kind === 0 && !(n = await tp(t, n, di.sanitizeExternalRelayUrls([
			...r,
			...e.post.fetchedRelays ?? [],
			...e.post.relayHints
		], { limit: 12 }))) ? {
			success: !1,
			error: "latest_profile_unconfirmed"
		} : new tn(t, this.deps.console).sendEvent(n, {
			targetRelays: r,
			includeDefaultWriteRelays: !1
		});
	}
}();
function rp() {
	let e = 0, t = /* @__PURE__ */ new Set(), n = H(b({})), r = H(!1), i = H(0), a = H(0), o, s = H(void 0);
	function c() {
		o &&= (clearTimeout(o), void 0), W(r, !1), W(s, void 0);
	}
	function l(e, t) {
		if (O(s)?.eventId === e.eventId) return {
			x: O(s).x,
			y: O(s).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return dr(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	return {
		get copyState() {
			return O(n);
		},
		get showCopyFloatingMessage() {
			return O(r);
		},
		get copyFloatingMessageX() {
			return O(i);
		},
		get copyFloatingMessageY() {
			return O(a);
		},
		captureCopyPointerPosition: function(e, t) {
			W(s, {
				eventId: e.eventId,
				...dr(t.clientX, t.clientY)
			}, !0);
		},
		hideCopyFloatingMessage: c,
		handleCopyNevent: async function(s, c) {
			let u = e, d = l(s, c), f = function(e) {
				return de(e, sn.value);
			}(s), p = f ? await un(f, "nevent", navigator, window) : !1;
			if (u !== e) return;
			if (p) {
				W(n, {
					...O(n),
					[s.eventId]: void 0
				}, !0), function(e, t) {
					o && clearTimeout(o), W(i, e, !0), W(a, t, !0), W(r, !0), o = setTimeout(() => {
						W(r, !1), o = void 0;
					}, 1800);
				}(d.x, d.y);
				return;
			}
			W(n, {
				...O(n),
				[s.eventId]: "failed"
			}, !0);
			let m = setTimeout(() => {
				t.delete(m), u === e && W(n, {
					...O(n),
					[s.eventId]: void 0
				}, !0);
			}, 1800);
			t.add(m);
		},
		resetState: function() {
			e++, t.forEach(clearTimeout), t.clear(), W(n, {}, !0), c();
		}
	};
}
export { so as _, lf as a, ud as c, ru as d, nu as f, is as g, sc as h, of as i, rd as l, el as m, np as n, nf as o, cl as p, df as r, tf as s, rp as t, ll as u };

import { At as e, F as t, Ft as n, I as r, It as i, J as a, K as o, Lt as s, M as c, R as l, U as u, V as d, Z as f, _t as p, a as m, gt as h, ht as g, it as _, kt as v, lt as y, mt as b, o as x, ot as S, pt as C, q as w, r as T, s as E, t as D, ut as O, wt as k, x as A, xt as j, yt as M } from "./index-client-BT0G1IZp.js";
import { n as N } from "./appRuntimeEnvironment-COhOGhyf.js";
import { i as ee, n as P } from "./relayConfigUtils-DCjtcA7g.js";
import { o as F, u as I } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as L } from "./create-id-CKC7oW-9.js";
import { i as R, n as z } from "./ehagakiDb-Db6fb6pk.js";
import { n as te } from "./operation-BvvVb9hz.js";
import { l as ne } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { Q as B, v as re } from "./postHistoryRepository-Copm-rT-.js";
import { a as V, r as ie } from "./hostRelayRuntime-IBhotscs.js";
import { i as ae } from "./query-ek3--mC4.js";
import { r as oe } from "./postHistoryContextFetchService-_OPchlIq.js";
import { t as H } from "./Button-9_UETx-2.js";
import { $ as U, F as se, K as ce, P as le, Q as W, S as ue, V as de, Y as fe, _ as pe, b as me, et as he, r as G, tt as ge, x as _e, y as ve } from "./usePostHistoryEmojiState.svelte-CdBHIt6W.js";
import { t as ye } from "./portal-ByNG4UnY.js";
import { o as be, r as xe, s as Se, t as Ce } from "./zapReceipt-B7TKK55k.js";
import { s as we } from "./zapRecipientResolver-By7FjFSL.js";
import { c as Te, l as Ee, o as K, s as De } from "./postReactionUtils-DxrPJTZW.js";
import { c as Oe, f as ke, st as q, y as Ae } from "./App-CJLvP9Ut.js";
import { c as je, d as Me, g as Ne } from "./postBroadcastService-IXEiSYpB.js";
var Pe = a("<p> </p>"), Fe = a("<div class=\"repost-target-label svelte-1l68xot\"> </div>"), Ie = a("<div class=\"repost-channel-row svelte-1l68xot\"><span> </span> <strong> </strong></div>"), J = a("<!> <!>", 1), Le = a("<p role=\"status\"> </p> <!>", 1), Re = a("<div class=\"post-history-repost svelte-1l68xot\"><div class=\"post-history-repost-label svelte-1l68xot\"><span class=\"post-history-repost-title svelte-1l68xot\"><!> <span class=\"post-history-repost-icon svg-icon svelte-1l68xot\" aria-hidden=\"true\"></span> <span> </span></span> <!></div> <!> <!></div>"), ze = {
	hash: "svelte-1l68xot",
	code: ".post-history-repost.svelte-1l68xot {min-width:0;}.repost-target-label.svelte-1l68xot {padding:4px 6px;color:var(--text-muted);}.repost-channel-row.svelte-1l68xot {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.post-history-repost-label.svelte-1l68xot {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.post-history-repost-title.svelte-1l68xot {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.post-history-repost-icon.svelte-1l68xot {--icon-size: 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-7265706f73742e737667);}.post-history-repost-label .post-history-menu-trigger {inline-size:28px;block-size:28px;min-inline-size:28px;min-block-size:28px;flex:0 0 28px;padding:0;}"
};
function Be(t, a) {
	e(a, !0), c(t, ze);
	let l = () => E(L, "$_", p), [p, m] = x(), S = T(a, "channelText", 3, null), D = T(a, "targetLabel", 3, null), O = T(a, "scrollRoot", 3, null), j = T(a, "emojiLoadStateByUrl", 19, () => ({})), M = T(a, "emojiImageMetaByUrl", 19, () => ({})), N = k(() => a.preview.event ? re(a.preview.event, a.preview.relayHints) : null), ee = k(() => a.preview.status === "deleted" ? "repost.targetDeleted" : a.preview.status === "unsupported-target-kind" ? "repost.targetUnsupported" : a.preview.status === "unsupported-reference" ? "repost.referenceUnsupported" : a.preview.status === "invalid-reference" || a.preview.status === "invalid-target" || a.preview.status === "outer-target-kind-mismatch" ? "repost.targetInvalid" : a.preview.status === "loading" ? "repost.targetLoading" : "repost.targetMissing");
	var P = Re(), F = C(P), I = C(F), R = C(I);
	r(R, () => a.author ?? s);
	var z = h(R, 4), te = g(z, !0);
	i(I);
	var ne = h(I, 2), B = (e) => {
		var t = w(), n = b(t);
		r(n, () => a.menu ?? s, () => a.post, () => `repost-outer:${a.post.eventId}`), o(e, t);
	};
	d(ne, (e) => {
		a.post.deletedAt !== void 0 && e(B);
	}), i(F);
	var V = h(F, 2), ie = (e) => {
		var t = Pe(), n = g(t, !0);
		y((e) => u(n, e), [() => l()("postHistory.deleted")]), o(e, t);
	}, ae = (e) => {
		var t = J(), c = b(t);
		ve(c, {
			get event() {
				return a.preview.event;
			},
			get profile() {
				return a.preview.profile;
			},
			get model() {
				return a.model;
			},
			get loadSensitiveBody() {
				return a.loadSensitiveBody;
			},
			get scrollRoot() {
				return O();
			},
			get onImageOpen() {
				return a.onImageOpen;
			},
			get emojiLoadStateByUrl() {
				return j();
			},
			get emojiImageMetaByUrl() {
				return M();
			},
			topActions: (e) => {
				var t = J(), n = b(t), r = (e) => {
					var t = Fe(), n = g(t, !0);
					y(() => u(n, D())), o(e, t);
				};
				d(n, (e) => {
					D() && e(r);
				});
				var a = h(n, 2), s = (e) => {
					var t = Ie(), n = C(t), r = g(n, !0), a = h(n, 2), s = g(a, !0);
					i(t), y((e) => {
						u(r, e), u(s, S());
					}, [() => l()("postHistory.channel")]), o(e, t);
				};
				d(a, (e) => {
					S() && e(s);
				}), o(e, t);
			},
			footerActions: (e) => {
				Ne(e, {
					get post() {
						return _(N);
					},
					get onReplyPost() {
						return a.onReplyPost;
					},
					get onQuotePost() {
						return a.onQuotePost;
					},
					get onReactionPost() {
						return a.onReactionPost;
					},
					get onZapPost() {
						return a.onZapPost;
					},
					reactionExtras: (e) => {
						var t = w(), n = b(t);
						r(n, () => a.reactionExtras ?? s, () => _(N)), o(e, t);
					},
					$$slots: { reactionExtras: !0 }
				});
			},
			footerDetails: (e) => {
				var t = w(), n = b(t);
				r(n, () => a.reactionDetails ?? s, () => _(N)), o(e, t);
			},
			footerMenu: (e) => {
				var t = w(), n = b(t);
				r(n, () => a.menu ?? s, () => _(N), () => `repost-target:${a.post.eventId}:${_(N).eventId}`), o(e, t);
			},
			afterContent: (e) => {
				var t = w(), n = b(t);
				r(n, () => a.targetQuotes ?? s, () => _(N)), o(e, t);
			},
			$$slots: {
				topActions: !0,
				footerActions: !0,
				footerDetails: !0,
				footerMenu: !0,
				afterContent: !0
			}
		});
		var p = h(c, 2), m = (e) => {
			var t = Le(), r = b(t), i = g(r, !0), s = h(r, 2);
			H(s, {
				get onClick() {
					return a.onRetry;
				},
				children: (e, t) => {
					n();
					var r = f();
					y((e) => u(r, e), [() => l()("repost.retrySave")]), o(e, r);
				},
				$$slots: { default: !0 }
			}), y((e) => u(i, e), [() => l()("repost.targetSaveFailed")]), o(e, t);
		};
		d(p, (e) => {
			"saveFailed" in a.preview && a.preview.saveFailed && e(m);
		}), o(e, t);
	}, oe = (e) => {
		var t = Le(), r = b(t), i = g(r, !0), s = h(r, 2), c = (e) => {
			H(e, {
				get onClick() {
					return a.onRetry;
				},
				children: (e, t) => {
					n();
					var r = f();
					y((e) => u(r, e), [() => l()("postHistory.contextRetry")]), o(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		d(s, (e) => {
			(a.preview.status === "not-found" || a.preview.status === "error" || a.preview.status === "invalid-target") && e(c);
		}), y((e) => u(i, e), [() => l()(_(ee))]), o(e, t);
	};
	d(V, (e) => {
		a.post.deletedAt === void 0 ? a.preview.status === "resolved" && a.preview.event && _(N) ? e(ae, 1) : e(oe, -1) : e(ie);
	});
	var U = h(V, 2), se = (e) => {
		var t = J(), n = b(t);
		{
			let e = (e) => {
				Ne(e, {
					get post() {
						return a.post;
					},
					get onReplyPost() {
						return a.onReplyPost;
					},
					get onQuotePost() {
						return a.onQuotePost;
					},
					get onReactionPost() {
						return a.onReactionPost;
					},
					get onZapPost() {
						return a.onZapPost;
					},
					reactionExtras: (e) => {
						var t = w(), n = b(t);
						r(n, () => a.reactionExtras ?? s, () => a.post), o(e, t);
					},
					$$slots: { reactionExtras: !0 }
				});
			}, t = (e) => {
				var t = w(), n = b(t), i = (e) => {
					var t = w(), n = b(t);
					r(n, () => a.footerMenu, () => a.post), o(e, t);
				}, c = (e) => {
					var t = w(), n = b(t);
					r(n, () => a.menu ?? s, () => a.post, () => `repost-outer:${a.post.eventId}`), o(e, t);
				};
				d(n, (e) => {
					a.footerMenu ? e(i) : e(c, -1);
				}), o(e, t);
			}, i = k(() => ce(a.post.postedAt));
			ue(n, {
				get formattedDate() {
					return _(i);
				},
				actions: e,
				trailing: t,
				$$slots: {
					actions: !0,
					trailing: !0
				}
			});
		}
		var i = h(n, 2);
		r(i, () => a.reactionDetails ?? s, () => a.post), o(e, t);
	};
	d(U, (e) => {
		a.post.deletedAt === void 0 && (a.onReplyPost || a.onQuotePost || a.onReactionPost || a.footerMenu || a.menu) && e(se);
	}), i(P), y((e) => {
		A(P, "data-repost-event-id", a.post.eventId), u(te, e);
	}, [() => l()("repost.entry")]), o(t, P), v(), m();
}
function Ve({ getShow: e, getSessionOpen: t = e, getPosts: n, getRxNostr: r, getRelayConfig: i, getIsSearchMode: a }) {
	let o = j(p({})), s = 0, c = [];
	function l() {
		c = [];
	}
	function u() {
		s++, c.forEach((e) => e.release()), l();
	}
	function d() {
		u(), M(o, {}, !0);
	}
	function f(e, t) {
		if (e.kind !== 42) return null;
		if (!e.channelEventId) return t("postHistory.channelUnknown");
		let n = _(o)[e.channelEventId];
		return !n || n.status === "loading" ? t("postHistory.channelLoading") : n.status === "resolved" && n.name ? n.name : t("postHistory.channelUnknown");
	}
	return O(() => {
		t() || S(d);
	}), O(() => {
		if (e()) return () => {
			u();
		};
	}), O(() => {
		if (!e()) {
			u();
			return;
		}
		u();
		let t = n().filter((e) => e.kind === 42);
		if (t.length === 0) return;
		let d = Array.from(new Set(t.map((e) => e.channelEventId).filter((e) => typeof e == "string")));
		if (d.length === 0) return;
		let f = ++s, p = a() ? void 0 : r(), m = d.map((e) => {
			let n = P.sanitizeExternalRelayUrls(t.filter((t) => t.channelEventId === e).flatMap((e) => de(e, null)), { limit: 8 });
			return Ae.resolveInternal({
				eventId: e,
				relayHints: n
			}, p, i());
		});
		c = m, M(o, {
			...S(() => _(o)),
			...Object.fromEntries(d.map((e) => [e, {
				status: "loading",
				name: null
			}]))
		}, !0), Promise.all(m.map((e) => e.cacheReady)).then((t) => {
			e() && f === s && M(o, {
				..._(o),
				...Object.fromEntries(t.map((e) => [e.context.eventId, fe(e.cache, !!p)]))
			}, !0);
		}).catch((e) => {
			console.error("チャンネル表示のキャッシュ解決に失敗しました:", e);
		}), Promise.all(m.map((e) => e.refresh)).then((t) => {
			e() && f === s && (l(), M(o, {
				..._(o),
				...Object.fromEntries(t.map((e) => [e.snapshot.context.eventId, {
					status: e.snapshot.context.name ? "resolved" : "failed",
					name: e.snapshot.context.name
				}]))
			}, !0));
		}).catch((e) => {
			f === s && l(), console.error("チャンネル表示のバックグラウンド解決に失敗しました:", e);
		});
	}), D(() => {
		u();
	}), {
		getChannelText: f,
		cancelCurrentChannelResolution: u
	};
}
var He = a("<span class=\"post-preview-replies-badge svelte-11vk23d\" aria-hidden=\"true\"> </span>"), Ue = a("<!> <!>", 1), We = {
	hash: "svelte-11vk23d",
	code: ".post-preview-replies-badge-button {width:36px;min-width:36px;min-height:auto;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-preview-replies-badge.svelte-11vk23d {display:inline-flex;align-items:center;justify-content:center;aspect-ratio:1;width:20px;height:20px;border-radius:999px;background:var(--btn-post-preview-action);color:var(--post-history-preview-footer-surface, var(--dialog-bg));font-size:0.6875rem;font-weight:700;line-height:20px;text-align:center;}\n            .post-preview-replies-badge-button.selected\n                .post-preview-replies-badge\n         {background-color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-preview-replies-badge-button:hover:not(:disabled)\n                    .post-preview-replies-badge\n             {background-color:var(--text);}\n    }"
};
function Ge(r, i) {
	e(i, !0), c(r, We);
	let a = T(i, "tooltipContent", 19, () => i.ariaLabel), s = T(i, "className", 3, ""), l = N().overlayTarget;
	var d = w(), p = b(d);
	t(p, () => W, (e, r) => {
		r(e, {
			children: (e, r) => {
				var c = w(), d = b(c);
				t(d, () => ge, (e, r) => {
					r(e, {
						delayDuration: 500,
						children: (e, r) => {
							var c = Ue(), d = b(c);
							{
								let e = (e, t) => {
									let n = () => (t?.()).props, r = k(() => {
										let { onclick: e, ...t } = n();
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let t = k(() => `post-preview-replies-badge-button ${s()}`);
										H(e, m({
											type: "button",
											get class() {
												return _(t);
											},
											get ariaLabel() {
												return i.ariaLabel;
											},
											contentLayout: "icon",
											shape: "circle",
											get selected() {
												return i.selected;
											},
											onClick: (e) => {
												i.onClick(), typeof _(r).tooltipOnclick == "function" && _(r).tooltipOnclick(e);
											}
										}, () => _(r).restProps, {
											children: (e, t) => {
												var n = He(), r = g(n, !0);
												y(() => u(r, i.count)), o(e, n);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								t(d, () => U, (t, n) => {
									n(t, {
										child: e,
										$$slots: { child: !0 }
									});
								});
							}
							var p = h(d, 2);
							t(p, () => ye, (e, r) => {
								r(e, {
									get to() {
										return l;
									},
									children: (e, r) => {
										var i = w(), s = b(i);
										t(s, () => he, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													n();
													var r = f();
													y(() => u(r, a())), o(e, r);
												},
												$$slots: { default: !0 }
											});
										}), o(e, i);
									},
									$$slots: { default: !0 }
								});
							}), o(e, c);
						},
						$$slots: { default: !0 }
					});
				}), o(e, c);
			},
			$$slots: { default: !0 }
		});
	}), o(r, d), v();
}
function Ke(e, t) {
	Ge(e, {
		className: "post-preview-reactions-button",
		get count() {
			return t.count;
		},
		get ariaLabel() {
			return t.ariaLabel;
		},
		get selected() {
			return t.expanded;
		},
		get onClick() {
			return t.onToggle;
		}
	});
}
var qe = a("<li><!></li>"), Je = a("<section class=\"post-preview-zaps-panel svelte-ckapgd\"><p class=\"post-preview-zaps-total svelte-ckapgd\"> <span class=\"post-preview-zaps-count svelte-ckapgd\"> </span></p> <ul class=\"post-preview-zaps-list svelte-ckapgd\"></ul></section>"), Ye = {
	hash: "svelte-ckapgd",
	code: ".post-preview-zaps-panel.svelte-ckapgd {display:flex;flex-direction:column;gap:6px;min-width:0;padding:4px 1rem 8px;}.post-preview-zaps-total.svelte-ckapgd {display:flex;flex-wrap:wrap;gap:4px 8px;margin:0;color:var(--text);font-size:0.875rem;font-weight:600;}.post-preview-zaps-count.svelte-ckapgd {color:var(--text-muted);font-weight:400;}.post-preview-zaps-list.svelte-ckapgd {display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;}"
};
function Xe(t, n) {
	e(n, !0), c(t, Ye);
	let r = () => E(L, "$_", a), [a, s] = x();
	var f = w(), p = b(f), m = (e) => {
		var t = Je(), a = C(t), s = C(a), c = h(s), d = g(c, !0);
		i(a);
		var f = h(a, 2);
		l(f, 21, () => n.readModel.items, (e) => e.event.id, (e, t) => {
			var r = qe(), a = C(r);
			je(a, {
				get event() {
					return _(t).event;
				},
				get rxNostr() {
					return n.rxNostr;
				},
				showRecipient: !1,
				verifySigner: !1
			}), i(r), o(e, r);
		}), i(f), i(t), y((e, n, r) => {
			A(t, "aria-label", e), u(s, `${n ?? ""} `), u(d, r);
		}, [
			() => r()("zap.receipt.detailsTitle"),
			() => r()("zap.receipt.total", { values: { amount: be(n.readModel.totalMsat).toLocaleString() } }),
			() => r()("zap.receipt.count", { values: { count: n.readModel.count } })
		]), o(e, t);
	};
	d(p, (e) => {
		n.readModel.count > 0 && e(m);
	}), o(t, f), v(), s();
}
var Ze = a("<span class=\"post-preview-zap-total svelte-1ex7g4h\" aria-hidden=\"true\"><span class=\"post-preview-zap-total-icon svg-icon svelte-1ex7g4h\"></span> <span class=\"post-preview-zap-total-amount svelte-1ex7g4h\"> </span></span>"), Qe = a("<!> <!>", 1), $e = {
	hash: "svelte-1ex7g4h",
	code: ".post-preview-zap-total-button {width:36px;min-width:36px;min-height:auto;padding:0;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(--post-history-preview-footer-surface, var(--dialog-bg));}.post-preview-zap-total.svelte-1ex7g4h {display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:0;line-height:1;}.post-preview-zap-total-icon.svelte-1ex7g4h {width:16px;height:16px;--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-preview-zap-total-amount.svelte-1ex7g4h {max-width:34px;overflow:hidden;font-size:0.625rem;font-weight:700;white-space:nowrap;}.post-preview-zap-total-button.selected {color:var(--text);}"
};
function et(r, a) {
	e(a, !0), c(r, $e);
	let s = () => E(L, "$_", l), [l, d] = x(), p = N().overlayTarget, S = k(() => be(a.totalMsat)), T = k(() => `${s()("zap.receipt.total", { values: { amount: _(S).toLocaleString() } })} (${s()("zap.receipt.count", { values: { count: a.count } })})`), D = k(() => s()(a.expanded ? "zap.receipt.hideDetails" : "zap.receipt.showDetails"));
	var O = w(), A = b(O);
	t(A, () => W, (e, r) => {
		r(e, {
			children: (e, r) => {
				var s = w(), c = b(s);
				t(c, () => ge, (e, r) => {
					r(e, {
						delayDuration: 500,
						children: (e, r) => {
							var s = Qe(), c = b(s);
							{
								let e = (e, t) => {
									let n = () => (t?.()).props, r = k(() => {
										let { onclick: e, ...t } = n();
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let t = k(() => `${_(D)}: ${_(T)}`);
										H(e, m({
											type: "button",
											class: "post-preview-zap-total-button",
											get ariaLabel() {
												return _(t);
											},
											contentLayout: "icon",
											shape: "circle",
											get selected() {
												return a.expanded;
											},
											onClick: (e) => {
												a.onToggle(), typeof _(r).tooltipOnclick == "function" && _(r).tooltipOnclick(e);
											}
										}, () => _(r).restProps, {
											children: (e, t) => {
												var n = Ze(), r = h(C(n), 2), a = g(r, !0);
												i(n), y((e) => u(a, e), [() => xe(_(S))]), o(e, n);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								t(c, () => U, (t, n) => {
									n(t, {
										child: e,
										$$slots: { child: !0 }
									});
								});
							}
							var l = h(c, 2);
							t(l, () => ye, (e, r) => {
								r(e, {
									get to() {
										return p;
									},
									children: (e, r) => {
										var i = w(), a = b(i);
										t(a, () => he, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													n();
													var r = f();
													y(() => u(r, _(T))), o(e, r);
												},
												$$slots: { default: !0 }
											});
										}), o(e, i);
									},
									$$slots: { default: !0 }
								});
							}), o(e, s);
						},
						$$slots: { default: !0 }
					});
				}), o(e, s);
			},
			$$slots: { default: !0 }
		});
	}), o(r, O), v(), d();
}
function tt(e) {
	let t = e.rawEvent;
	return !t || typeof t != "object" || t.id !== e.eventId ? null : t;
}
function nt(e, t) {
	if (e === t) return !0;
	if (e.totalMsat !== t.totalMsat || e.count !== t.count || e.items.length !== t.items.length) return !1;
	for (let n = 0; n < e.items.length; n += 1) {
		let r = e.items[n], i = t.items[n];
		if (r.event.id !== i.event.id || r.event.sig !== i.event.sig || r.senderPubkey !== i.senderPubkey || r.amountMsat !== i.amountMsat || r.comment !== i.comment || r.createdAt !== i.createdAt) return !1;
	}
	return !0;
}
function rt(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
	for (let i of e) {
		if (n.has(i.eventId)) continue;
		let e = tt(i), a = e ? Se(e) : null;
		if (!e || !a || a.targetEventId !== i.parentEventId || a.recipientPubkey !== t.recipientPubkey || a.senderPubkey === t.recipientPubkey || t.isDisplayable && !t.isDisplayable(e)) continue;
		n.add(i.eventId);
		let o = r.get(i.parentEventId) ?? {
			totalMsat: 0,
			count: 0,
			items: []
		};
		o.totalMsat += a.amountMsat, o.count += 1, o.items.push({
			event: e,
			senderPubkey: a.senderPubkey,
			amountMsat: a.amountMsat,
			comment: a.comment,
			createdAt: e.created_at
		}), r.set(i.parentEventId, o);
	}
	for (let [e, n] of r) {
		n.items.sort((e, t) => t.createdAt - e.createdAt || e.event.id.localeCompare(t.event.id));
		let i = t.previousModels?.get(e);
		i && nt(i, n) && r.set(e, i);
	}
	return r;
}
function it(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.parentEventId);
		e ? e.push(n) : t.set(n.parentEventId, [n]);
	}
	return t;
}
function at(e) {
	let t = e.repository ?? K, n = 0, r = "", i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = 0, s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = j(""), f = j(0), p = k(() => e.getShow() ? e.getOwnerPubkey() ?? "" : ""), m = k(() => _(p) ? Array.from(new Set(e.getTargets().filter((e) => e.pubkeyHex === _(p) && we(e.kind) && !!e.eventId).map((e) => e.eventId))).sort().join(",") : ""), h = k(() => _(m) !== "");
	function g(e, t) {
		let n = c.get(e);
		for (let e of n ?? []) l.delete(e.eventId);
		if (t.length === 0) return c.delete(e), !!n;
		c.set(e, t);
		for (let n of t) l.set(n.eventId, e);
		return !0;
	}
	function v(e) {
		n += 1, r = e, i.clear(), a.clear();
		let t = c.size > 0;
		c.clear(), l.clear(), (t || _(d) !== e) && (M(d, e, !0), M(f, _(f) + 1));
	}
	async function y(e) {
		let r = n, c = ++o;
		for (let t of e) a.set(t, c);
		let l = { stale: !1 };
		s.add(l);
		let u;
		try {
			u = await t.getZapInteractionsForParents(e);
		} catch {
			u = null;
		} finally {
			s.delete(l);
		}
		if (r !== n) return;
		let d = e.filter((e) => i.has(e) && a.get(e) === c);
		if (d.length === 0) return;
		let p = it(u ?? []), m = !1;
		for (let e of d) g(e, p.get(e) ?? []) && (m = !0);
		m && M(f, _(f) + 1), l.stale && u && y(d);
	}
	function b(e) {
		if (e.cleared || e.eventIds.size > 0) for (let e of s) e.stale = !0;
		let t = /* @__PURE__ */ new Set();
		if (e.cleared) for (let e of c.keys()) t.add(e);
		for (let n of e.parentEventIds) i.has(n) && t.add(n);
		for (let n of e.eventIds) {
			let e = l.get(n);
			e && t.add(e);
		}
		t.size > 0 && y(Array.from(t));
	}
	O(() => {
		let t = _(p);
		t && _e.ensure(t, { rxNostr: S(() => e.getRxNostr?.()) });
	}), O(() => {
		let e = _(p), t = _(m);
		S(() => {
			if (!t) {
				v("");
				return;
			}
			e !== r && v(e);
			let n = new Set(t.split(",")), o = !1;
			for (let e of Array.from(i)) n.has(e) || (i.delete(e), a.delete(e), g(e, []) && (o = !0));
			o && M(f, _(f) + 1);
			let s = Array.from(n).filter((e) => !i.has(e));
			for (let e of s) i.add(e);
			s.length > 0 && y(s);
		});
	}), O(() => {
		if (_(h)) return R(b);
	}), O(() => () => {
		n += 1;
	});
	let x = k(() => {
		let e = _(p);
		return _(f), !e || _(d) !== e || c.size === 0 ? (u.size > 0 && (u = /* @__PURE__ */ new Map()), u) : (u = rt(Array.from(c.values()).flat(), {
			recipientPubkey: e,
			isDisplayable: (e) => me(e),
			previousModels: u
		}), u);
	});
	return { getReadModel(e) {
		return _(x).get(e) ?? null;
	} };
}
var Y = {
	status: "saved",
	savedParentEventIds: [],
	savedDirectReplyCount: 0,
	deletedEventIds: [],
	deletionConfirmationIncomplete: !1
};
function ot(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!n.parentEventId || !n.event?.id || !n.event.pubkey || ![
			1,
			42,
			1111
		].includes(n.event.kind)) continue;
		let e = t.get(n.event.id);
		t.set(n.event.id, {
			parentEventId: n.parentEventId,
			event: n.event,
			relayUrls: Array.from(/* @__PURE__ */ new Set([...e?.relayUrls ?? [], ...n.relayUrls ?? []]))
		});
	}
	return Array.from(t.values());
}
function st(e, t) {
	return e.filter((e) => t.get(e.event.pubkey)?.has(e.event.id)).map((e) => e.event.id);
}
function X(e) {
	return {
		...e,
		status: "cancelled",
		savedParentEventIds: [],
		savedDirectReplyCount: 0
	};
}
var ct = new class {
	deletionFetchService;
	deletionRequestsRepository;
	childInteractionsRepository;
	now;
	constructor(e = {}) {
		this.deletionFetchService = e.deletionFetchService ?? pe, this.deletionRequestsRepository = e.deletionRequestsRepository ?? oe, this.childInteractionsRepository = e.childInteractionsRepository ?? K, this.now = e.now ?? Date.now;
	}
	saveRepairDirectReplies(e, t) {
		let n = !0, r = null, i = () => n && t.isActive?.() !== !1;
		return {
			promise: (async () => {
				let n = ot(t.items);
				if (n.length === 0) return Y;
				let a = await this.filterKnownDeletedDirectReplies(n), o = a.deletedEventIds;
				if (!i()) return X({
					...Y,
					deletedEventIds: o
				});
				let s = a.visibleItems, c = !1;
				if (s.length > 0) {
					r = this.deletionFetchService.fetchDeletionRequests(e, {
						targets: s.map((e) => ({
							event: e.event,
							relayUrls: e.relayUrls
						})),
						relayHints: t.relayHints,
						relayConfig: t.relayConfig
					});
					let n = await r.promise;
					if (r = null, !i() || n.status === "cancelled") return X({
						...Y,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c || n.status !== "success"
					});
					if (c = n.status !== "success", n.events.length > 0 && await this.deletionRequestsRepository.upsertValidDeletionRequests({
						targetEvents: s.map((e) => e.event),
						deletionEvents: n.events,
						fetchedAt: n.fetchedAt
					}), !i()) return X({
						...Y,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c
					});
					let a = await this.filterKnownDeletedDirectReplies(s);
					s = a.visibleItems, o = Array.from(/* @__PURE__ */ new Set([...o, ...a.deletedEventIds]));
				}
				if (!i()) return X({
					...Y,
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				});
				let l = await this.saveVisibleDirectReplies(s, t.fetchedAt ?? this.now(), i, t.expectedChildGeneration);
				return i() ? {
					...l,
					status: "saved",
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				} : X({
					...l,
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				});
			})(),
			cancel: () => {
				n = !1, r?.cancel();
			}
		};
	}
	async filterKnownDeletedDirectReplies(e) {
		let t = st(e, await this.deletionRequestsRepository.getDeletedTargets(e.map((e) => ({
			targetAuthorPubkey: e.event.pubkey,
			targetEventId: e.event.id
		}))));
		await this.purgeDeletedReplyCache(t);
		let n = new Set(t);
		return {
			visibleItems: e.filter((e) => !n.has(e.event.id)),
			deletedEventIds: t
		};
	}
	async purgeDeletedReplyCache(e) {
		await ke(this.childInteractionsRepository, e);
	}
	async saveVisibleDirectReplies(e, t, n, r) {
		let i = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = i.get(t.parentEventId) ?? [];
			e.push({
				event: t.event,
				...t.relayUrls ? { relayUrls: t.relayUrls } : {}
			}), i.set(t.parentEventId, e);
		}
		let a = [], o = 0;
		for (let [e, s] of i.entries()) {
			if (!n()) break;
			let i = await this.childInteractionsRepository.upsertChildInteractions({
				parentEventId: e,
				events: s,
				fetchedAt: t,
				expectedChildGeneration: r
			}), c = i.insertedCount + i.updatedCount;
			c > 0 && (a.push(e), o += c);
		}
		return {
			status: "saved",
			savedParentEventIds: a,
			savedDirectReplyCount: o
		};
	}
}(), Z = [
	"reply",
	"reaction",
	"quote"
];
function lt(e) {
	let t = e ?? Z;
	return Array.from(new Set(t.filter((e) => e === "reply" || e === "reaction" || e === "quote")));
}
function ut(e, t) {
	let n = lt(t.relationKinds);
	return {
		source: e,
		relationKinds: n,
		parentEventIds: Array.from(new Set(t.savedParentEventIds)),
		shouldRefreshQuotePreviews: n.includes("quote") && t.quoteRepairApplied
	};
}
var dt = 6e3, ft = 8, pt = Z, Q = {
	status: "success",
	targetParentEventIds: [],
	checkedParentEventIds: [],
	savedParentEventIds: [],
	savedDirectReplyCount: 0,
	attemptedChunkCount: 0,
	saturatedChunkCount: 0,
	incompleteParentEventIds: [],
	deletionConfirmationIncomplete: !1
};
function mt() {
	let e = Math.random().toString(36).slice(2, 10);
	return `post-history-visible-relation-repair-${Date.now().toString(36)}-${e}`;
}
function ht(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) if ([
		1,
		42,
		1111
	].includes(r.kind) && r.pubkeyHex === e && r.eventId && !n.has(r.eventId) && (n.set(r.eventId, r), n.size >= 150)) break;
	return Array.from(n.values());
}
function gt(e, t) {
	return t.includeDirectReplies ? [
		1,
		42,
		1111
	].flatMap((t) => q(e.filter((e) => e.kind === t), 30).map((e) => ({
		posts: e,
		depth: 0
	}))) : q(e, 30).map((e) => ({
		posts: e,
		depth: 0
	}));
}
function _t(e) {
	return Array.from(e.values()).map((e) => ({
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : t.event.created_at - e.event.created_at);
}
var $ = new class {
	directReplySaveService;
	childInteractionsRepository;
	quoteVisibleRangeRepairExecutor;
	console;
	setTimeoutFn;
	clearTimeoutFn;
	now;
	constructor(e = {}) {
		this.directReplySaveService = e.directReplySaveService ?? ct, this.childInteractionsRepository = e.childInteractionsRepository ?? K, this.quoteVisibleRangeRepairExecutor = e.quoteVisibleRangeRepairExecutor, this.console = e.console ?? (globalThis.console === void 0 ? {
			warn: () => void 0,
			error: () => void 0
		} : globalThis.console), this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.now = e.now ?? Date.now;
	}
	repairVisibleRangeChildInteractions(e, t) {
		return this.repairVisibleRangeChildInteractionsInternal(e, t, {
			includeDirectReplies: !0,
			includeReactions: !0
		});
	}
	repairRelatedCardReactions(e, t) {
		let n = !0, r = /* @__PURE__ */ new Set(), i = () => n && t.isActive?.() !== !1, a = /* @__PURE__ */ new Map();
		for (let e of t.targets) {
			if (!e.eventId) continue;
			let t = a.get(e.eventId);
			a.set(e.eventId, {
				eventId: e.eventId,
				targetAuthorPubkey: e.targetAuthorPubkey ?? t?.targetAuthorPubkey,
				targetKind: e.targetKind ?? t?.targetKind,
				relayHints: P.sanitizeExternalRelayUrls([...t?.relayHints ?? [], ...e.relayHints])
			});
		}
		let o = Array.from(a.values()).slice(0, 150), s = o.map((e) => e.eventId), c = B(z);
		return {
			promise: (async () => {
				if (o.length === 0) return {
					status: "success",
					targetEventIds: s
				};
				let n = !1, a = [];
				for (let e = 0; e < o.length; e += 30) a.push(o.slice(e, e + 30).map((e) => ({
					eventId: e.eventId,
					kind: 1,
					relayHints: e.relayHints,
					reactionTarget: {
						eventId: e.eventId,
						targetAuthorPubkey: e.targetAuthorPubkey,
						targetKind: e.targetKind
					}
				})));
				let l = 0, u = async (a, o) => {
					if (!i()) return;
					let s = this.fetchCandidates(e, a, t.relayConfig, {
						includeDirectReplies: !1,
						includeReactions: !0
					});
					r.add(s);
					let l = await s.promise;
					if (r.delete(s), !i() || l.status === "cancelled") return;
					let d = o === 0 && l.requiresFallback;
					l.status !== "success" && !d && (n = !0);
					let f = this.toReactionItems(a.map((e) => e.reactionTarget ?? { eventId: e.eventId }), l.items);
					if (f.length > 0 && await this.saveReactionInteractions(f, l.fetchedAt, i, await c), l.requiresFallback) {
						if (o === 0) for (let e = 0; e < a.length; e += 10) await u(a.slice(e, e + 10), 1);
						else l.coverageSaturated && (n = !0);
					}
				}, d = async () => {
					for (; i();) {
						let e = a[l++];
						if (!e) return;
						await u(e, 0);
					}
				};
				return await Promise.all(Array.from({ length: Math.min(2, a.length) }, () => d())), {
					status: i() ? n ? "partial" : "success" : "cancelled",
					targetEventIds: s
				};
			})(),
			cancel: () => {
				n = !1, r.forEach((e) => e.cancel());
			}
		};
	}
	repairVisibleRangeRelations(e, t) {
		let n = lt(t.relationKinds ?? pt), r = this.repairVisibleRangeChildInteractionsInternal(e, t, {
			includeDirectReplies: n.includes("reply"),
			includeReactions: n.includes("reaction")
		});
		return {
			promise: (async () => {
				let i = await r.promise, a = !1, o = t.quoteVisibleRangeRepairExecutor ?? this.quoteVisibleRangeRepairExecutor;
				return n.includes("quote") && i.status !== "cancelled" && t.isActive?.() !== !1 && o && (await o(e, t), a = !0), {
					...i,
					relationKinds: n,
					quoteRepairApplied: a
				};
			})(),
			cancel: () => r.cancel()
		};
	}
	repairVisibleRangeChildInteractionsInternal(e, t, n) {
		let r = !0, i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = () => r && t.isActive?.() !== !1, s = ht(t.ownerPubkeyHex, t.visiblePosts), c = s.map((e) => e.eventId), l = B(z);
		return {
			promise: (async () => {
				if (s.length === 0) return {
					...Q,
					targetParentEventIds: c
				};
				let r = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = 0, f = 0, p = 0, m = !1, h = !1, g = async (s) => {
					let c = [], g = 0, _ = Math.min(2, s.length), v = async () => {
						for (; o();) {
							let _ = s[g++];
							if (!_) return;
							f += 1;
							let v = this.fetchCandidates(e, _.posts, t.relayConfig, n);
							i.add(v);
							let y = await v.promise;
							if (i.delete(v), !o() || y.status === "cancelled") return;
							let b = _.depth === 0 && y.requiresFallback;
							y.status !== "success" && !b && (h = !0), y.requiresFallback && (p += 1, _.depth === 0 ? c.push(...q(_.posts, 10).map((e) => ({
								posts: e,
								depth: 1
							}))) : y.coverageSaturated && (h = !0));
							let x = n.includeDirectReplies ? this.toDirectReplyItems(_.posts, y.items) : [], S = n.includeReactions ? this.toReactionItems(_.posts.map((e) => ({
								eventId: e.eventId,
								targetAuthorPubkey: e.pubkeyHex,
								targetKind: e.kind
							})), y.items) : [], C = y.status === "success" && !y.coverageSaturated && !(_.depth === 0 && y.requiresFallback);
							if (x.length === 0 && S.length === 0) C && _.posts.forEach((e) => u.add(e.eventId));
							else {
								if (x.length > 0) {
									let n = this.directReplySaveService.saveRepairDirectReplies(e, {
										items: x,
										expectedChildGeneration: await l,
										relayHints: [...this.collectParentRelayHints(_.posts), ...y.relayUrls],
										relayConfig: t.relayConfig,
										fetchedAt: y.fetchedAt,
										isActive: o
									});
									a.add(n);
									let i = await n.promise;
									if (a.delete(n), !o() || i.status === "cancelled") return;
									i.savedParentEventIds.forEach((e) => r.add(e)), d += i.savedDirectReplyCount, m ||= i.deletionConfirmationIncomplete;
								}
								if (S.length > 0) {
									let e = await this.saveReactionInteractions(S, y.fetchedAt, o, await l);
									if (!o()) return;
									e.savedParentEventIds.forEach((e) => r.add(e));
								}
								C && _.posts.forEach((e) => u.add(e.eventId));
							}
						}
					};
					return await Promise.all(Array.from({ length: _ }, () => v())), c;
				}, _ = await g(gt(s, n));
				if (o() && _.length > 0 && await g(_), !o()) return {
					...Q,
					status: "cancelled",
					targetParentEventIds: c,
					attemptedChunkCount: f,
					saturatedChunkCount: p,
					deletionConfirmationIncomplete: m
				};
				let v = c.filter((e) => !u.has(e));
				return {
					status: h || v.length > 0 ? "partial" : "success",
					targetParentEventIds: c,
					checkedParentEventIds: Array.from(u),
					savedParentEventIds: Array.from(r),
					savedDirectReplyCount: d,
					attemptedChunkCount: f,
					saturatedChunkCount: p,
					incompleteParentEventIds: v,
					deletionConfirmationIncomplete: m
				};
			})(),
			cancel: () => {
				r = !1, i.forEach((e) => e.cancel()), a.forEach((e) => e.cancel());
			}
		};
	}
	toDirectReplyItems(e, t) {
		let n = new Map(e.flatMap((e) => {
			let t = le({
				event: {
					id: e.eventId,
					kind: e.kind,
					tags: e.tags,
					created_at: e.createdAt
				},
				relayHints: [
					...e.relayHints,
					...e.acceptedRelays,
					...e.fetchedRelays ?? []
				]
			});
			return t ? [[e.eventId, t]] : [];
		}));
		return t.flatMap((e) => {
			let t = I(e.event).parentId, r = t ? n.get(t) : null;
			return !t || !r || !se({
				child: e.event,
				parent: r
			}).valid ? [] : [{
				parentEventId: t,
				event: e.event,
				relayUrls: e.relayUrls
			}];
		});
	}
	toReactionItems(e, t) {
		let n = new Map(e.map((e) => [e.eventId, e]));
		return t.flatMap((e) => {
			if (!De(e.event.kind)) return [];
			let t = Te(e.event).reference, r = t ? n.get(t.eventId) : void 0;
			return !t || !r || !Ee(t, r) || e.event.id === t.eventId ? [] : [{
				parentEventId: t.eventId,
				event: e.event,
				relayUrls: e.relayUrls,
				reactionTarget: r
			}];
		});
	}
	async saveReactionInteractions(e, t, n, r) {
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = i.get(t.parentEventId) ?? [];
			e.push({
				event: t.event,
				relayUrls: t.relayUrls
			}), i.set(t.parentEventId, e), t.reactionTarget && a.set(t.parentEventId, t.reactionTarget);
		}
		let o = [];
		for (let [e, s] of i.entries()) {
			if (!n()) break;
			let i = a.get(e), c = await this.childInteractionsRepository.upsertChildInteractions({
				parentEventId: e,
				expectedChildGeneration: r,
				events: s,
				fetchedAt: t,
				...i && (i.targetKind != null || i.targetAuthorPubkey != null) ? { reactionTarget: i } : {}
			});
			c.insertedCount + c.updatedCount > 0 && o.push(e);
		}
		return { savedParentEventIds: o };
	}
	fetchCandidates(e, t, n, r) {
		let { destinationRelayUrls: i, coverageRelayUrls: a } = this.resolveRelayPlan(t, n), o = t.map((e) => e.eventId), s = mt(), c = `${s}:0`, l = ae(s), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = 0, _ = !1, v, y, b, x, S, C, w = () => {
			v?.unsubscribe?.(), v = void 0, y?.unsubscribe?.(), y = void 0, b?.unsubscribe?.(), b = void 0, x?.unsubscribe?.(), x = void 0;
		}, T = (e) => {
			let t = _t(u), n = new Set(Array.from(d.entries()).filter(([, e]) => e >= 250).map(([e]) => e)), r = a.some((e) => n.has(e)), o = a.length > 0 && a.every((e) => f.has(e));
			return {
				status: e === "cancelled" ? "cancelled" : e === "error" ? "error" : o ? "success" : "partial",
				items: t,
				rawCount: g,
				requiresFallback: n.size > 0,
				coverageSaturated: r,
				fetchedAt: this.now(),
				relayUrls: i,
				eoseRelayUrls: Array.from(f).sort(),
				closedRelayUrls: Array.from(p).sort(),
				errorRelayUrls: Array.from(m).sort(),
				downRelayUrls: Array.from(h).sort(),
				perRelayRawCounts: Array.from(d.entries()).map(([e, t]) => ({
					relayUrl: e,
					rawCount: t
				})).sort((e, t) => e.relayUrl.localeCompare(t.relayUrl))
			};
		};
		return {
			promise: new Promise((n) => {
				let a = (e) => {
					_ || (_ = !0, S?.finish(e === "complete" ? "complete" : e), n(T(e)));
				};
				C = a, S = new te(dt, (e) => a(e === "cancelled" ? "cancelled" : e === "timeout" ? "timeout" : "complete"), {
					now: this.now,
					setTimeoutFn: this.setTimeoutFn,
					clearTimeoutFn: this.clearTimeoutFn
				}), S.add(w);
				try {
					if (o.length === 0) {
						a("complete");
						return;
					}
					y = e.createAllMessageObservable?.().subscribe({ next: (e) => {
						this.handleCandidateMessagePacket({
							packet: e,
							targetSubId: c,
							destinationRelayUrls: i,
							eoseRelayUrls: f,
							closedRelayUrls: p,
							perRelayRawCounts: d
						});
					} }), b = e.createAllErrorObservable?.().subscribe({ next: (e) => {
						let t = this.sanitizeCandidateRelayUrl(e.from, i);
						t && m.add(t);
					} }), x = e.createConnectionStateObservable?.().subscribe({ next: (e) => {
						let t = this.sanitizeCandidateRelayUrl(e.from, i);
						t && (e.state === "error" || e.state === "rejected" || e.state === "terminated") && h.add(t);
					} }), v = ne(e, l, { on: i.length > 0 ? { relays: i } : { defaultReadRelays: !0 } }).subscribe({
						next: (e) => {
							g += 1;
							let t = this.sanitizeCandidateRelayUrl(e.from, i);
							this.handleCandidatePacket(u, e, t);
						},
						complete: () => a("complete"),
						error: (e) => {
							this.console.error("post_history_visible_child_interaction_repair_fetch_error", e), a("error");
						}
					});
					let n = r.includeDirectReplies ? t.flatMap((e) => e.kind === 1 ? [1, 1111] : e.kind === 42 ? [42] : e.kind === 1111 ? [1111] : []) : [], s = Array.from(/* @__PURE__ */ new Set([
						...n,
						...r.includeReactions ? [7] : [],
						...r.includeReactions && t.some((e) => we(e.kind)) ? [Ce] : []
					])).sort((e, t) => e - t);
					l.emit({
						kinds: s,
						"#e": o,
						limit: 250
					}), l.over();
				} catch (e) {
					this.console.error("post_history_visible_child_interaction_repair_request_error", e), a("error");
				}
			}),
			cancel: () => C?.("cancelled")
		};
	}
	handleCandidatePacket(e, t, n) {
		let r = t.event;
		if (!r?.id || ![
			1,
			7,
			42,
			1111,
			9735
		].includes(r.kind)) return;
		let i = e.get(r.id);
		i ? F(i.event, r) ? n && i.relayUrls.add(n) : this.console.warn("post_history_visible_child_interaction_repair_packet_conflict") : e.set(r.id, {
			event: r,
			relayUrls: new Set(n ? [n] : [])
		});
	}
	collectParentRelayHints(e) {
		return e.flatMap((e) => [
			...e.relayHints ?? [],
			...e.acceptedRelays ?? [],
			...e.fetchedRelays ?? []
		]);
	}
	handleCandidateMessagePacket(e) {
		let t = this.sanitizeCandidateRelayUrl(e.packet.from, e.destinationRelayUrls);
		t && (e.packet.type === "EVENT" && e.packet.subId === e.targetSubId ? e.perRelayRawCounts.set(t, (e.perRelayRawCounts.get(t) ?? 0) + 1) : e.packet.type === "EOSE" && e.packet.subId === e.targetSubId ? e.eoseRelayUrls.add(t) : e.packet.type === "CLOSED" && e.packet.subId === e.targetSubId && e.closedRelayUrls.add(t));
	}
	sanitizeCandidateRelayUrl(e, t) {
		let n = P.sanitizeExternalRelayUrls(typeof e == "string" ? [e] : [], { limit: 1 })[0] ?? null;
		return n && t.includes(n) ? n : null;
	}
	resolveRelayPlan(e, t) {
		let n = this.collectParentRelayHints(e), r = V(n, ft);
		if (r !== null) return {
			destinationRelayUrls: r,
			coverageRelayUrls: ie()
		};
		let i = t ? P.sanitizeExternalRelayUrls(P.extractReadRelays(t)) : [], a = t ? P.sanitizeExternalRelayUrls(P.extractWriteRelays(t)) : [], o = P.sanitizeExternalRelayUrls(ee), s = i.length > 0 ? i : a.length > 0 ? a : o, c = i.length > 0 ? a.filter((e) => !s.includes(e)) : [], l = P.sanitizeExternalRelayUrls(n, { limit: ft });
		return {
			coverageRelayUrls: s,
			destinationRelayUrls: P.sanitizeExternalRelayUrls([
				...s,
				...c,
				...l
			])
		};
	}
}();
function vt(e) {
	let t = j({}), n = j({}), r = j({}), i = j(0), a = 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), l = null, u = e.source ?? "related-card-display", d = e.profileSync.subscribe((t, r) => {
		e.getShow() && M(n, {
			..._(n),
			[t]: r
		});
	}), f = () => {
		M(i, _(i) + 1);
	}, p = () => {
		document.visibilityState === "visible" && M(i, _(i) + 1);
	};
	O(() => {
		if (e.getShow() && typeof window < "u") return window.addEventListener("online", f), document.addEventListener("visibilitychange", p), () => {
			window.removeEventListener("online", f), document.removeEventListener("visibilitychange", p);
		};
	}), D(() => {
		a += 1, l?.cancel(), typeof window < "u" && (window.removeEventListener("online", f), document.removeEventListener("visibilitychange", p)), d();
	});
	function m(e) {
		return _(r)[e] ? Me(_(t)[e] ?? [], _(n)) : null;
	}
	function h(e) {
		return !!_(r)[e];
	}
	O(() => {
		let d = e.getShow(), f = e.getPubkeyHex() ?? "", p = e.getRxNostr(), m = e.getRelayConfig(), h = e.getTargets(), g = _(i);
		if (!d) {
			a += 1, l?.cancel(), l = null, s.clear(), (e.getSessionOpen ?? e.getShow)() || (o.clear(), c.clear(), M(t, {}), M(r, {}));
			return;
		}
		let v = ++a, y = !0, b = null, x = () => y && v === a && e.getShow() && (e.getPubkeyHex() ?? "") === f && e.getRxNostr() === p, S = /* @__PURE__ */ new Map();
		for (let e of h) {
			if (!e.eventId) continue;
			let t = S.get(e.eventId);
			S.set(e.eventId, {
				eventId: e.eventId,
				targetAuthorPubkey: e.targetAuthorPubkey ?? t?.targetAuthorPubkey,
				targetKind: e.targetKind ?? t?.targetKind,
				relayHints: Array.from(/* @__PURE__ */ new Set([...t?.relayHints ?? [], ...e.relayHints])).sort()
			});
		}
		let C = Array.from(S.values()), w = C.map((e) => e.eventId), T = JSON.stringify(Object.entries(m ?? {}).sort(([e], [t]) => e.localeCompare(t))), E = (e) => JSON.stringify([
			e.eventId,
			e.targetAuthorPubkey,
			e.targetKind,
			e.relayHints,
			T
		]), D = (e) => JSON.stringify([E(e), g]), O = new Set(C.map((e) => e.eventId));
		for (let e of c.keys()) O.has(e) || c.delete(e);
		return C.forEach((e) => c.set(e.eventId, D(e))), (async () => {
			let a = await G.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => G.getReactionRecords(e, S.get(e))))).flat();
			if (!x()) return;
			let d = {};
			for (let e of w) d[e] = a.filter((t) => t.parentEventId === e);
			M(t, {
				..._(t),
				...d
			}), M(r, {
				..._(r),
				...Object.fromEntries(w.map((e) => [e, !0]))
			});
			let h = null;
			for (let t of a) {
				let r = e.profileSync.ensureProfile(t.authorPubkey, t.relayUrls);
				r && _(n)[t.authorPubkey] !== r && (h ??= {}, h[t.authorPubkey] = r);
			}
			if (h && M(n, {
				..._(n),
				...h
			}), !p || w.length === 0) return;
			let g = await Oe({
				source: u,
				parentEventIds: w,
				rxNostr: p,
				relayConfig: m,
				isActive: x
			});
			if (!x()) return;
			if (g.deletedReactionEventIds.length > 0) {
				let e = await G.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => G.getReactionRecords(e, S.get(e))))).flat();
				if (!x()) return;
				let n = {};
				for (let t of w) n[t] = e.filter((e) => e.parentEventId === t);
				M(t, {
					..._(t),
					...n
				});
			}
			let v = C.filter((e) => !o.has(E(e)) && !s.has(e.eventId));
			if (!v.length) return;
			v.forEach((e) => s.add(e.eventId));
			let y = new Map(v.map((e) => [e.eventId, D(e)]));
			b = $.repairRelatedCardReactions(p, {
				targets: v,
				relayConfig: m,
				isActive: x
			}), l = b;
			let T = await b.promise.catch(() => ({
				status: "partial",
				targetEventIds: v.map((e) => e.eventId)
			}));
			l === b && (l = null), b = null, v.forEach((e) => s.delete(e.eventId));
			let O = e.getShow() && (e.getPubkeyHex() ?? "") === f && e.getRxNostr() === p, k = v.some((e) => {
				let t = c.get(e.eventId);
				return t !== void 0 && (T.status === "cancelled" || t !== y.get(e.eventId));
			});
			if (O && k && M(i, _(i) + 1), !x() || T.status === "cancelled") return;
			if (T.status === "success") {
				let e = new Set(T.targetEventIds);
				v.filter((t) => e.has(t.eventId)).forEach((e) => o.add(E(e)));
			}
			let A = await G.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => G.getReactionRecords(e, S.get(e))))).flat();
			if (!x()) return;
			for (let e of w) d[e] = A.filter((t) => t.parentEventId === e);
			M(t, {
				..._(t),
				...d
			});
			for (let t of A) {
				let r = e.profileSync.ensureProfile(t.authorPubkey, t.relayUrls);
				r && M(n, {
					..._(n),
					[t.authorPubkey]: r
				});
			}
			let j = await Oe({
				source: u,
				parentEventIds: w,
				rxNostr: p,
				relayConfig: m,
				isActive: x
			});
			if (x() && j.deletedReactionEventIds.length > 0) {
				let e = await G.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => G.getReactionRecords(e, S.get(e))))).flat();
				if (!x()) return;
				for (let t of w) d[t] = e.filter((e) => e.parentEventId === t);
				M(t, {
					..._(t),
					...d
				});
			}
		})().catch(() => void 0), () => {
			y = !1, b?.cancel(), l === b && (l = null);
		};
	});
	async function g(i) {
		let o = a, s = e.getPubkeyHex(), c = e.getRxNostr(), l = e.getTargets().filter((e) => i.includes(e.eventId)), u = await Promise.all(l.map((e) => G.getReactionRecords(e.eventId, e)));
		o === a && e.getShow() && e.getPubkeyHex() === s && e.getRxNostr() === c && l.forEach((i, a) => {
			M(t, {
				..._(t),
				[i.eventId]: u[a]
			}), M(r, {
				..._(r),
				[i.eventId]: !0
			});
			for (let t of u[a]) {
				let r = e.profileSync.ensureProfile(t.authorPubkey, t.relayUrls);
				r && M(n, {
					..._(n),
					[t.authorPubkey]: r
				});
			}
		});
	}
	function v() {
		a++, l?.cancel(), l = null, s.clear();
	}
	return {
		getReadModel: m,
		isLoaded: h,
		refreshCachedReactions: g,
		suspend: v
	};
}
function yt() {
	let e = j(p({})), t = j(!1), n = j(null);
	function r(t) {
		return _(e)[t] ?? !1;
	}
	function i(t, n) {
		M(e, {
			..._(e),
			[t]: n
		}, !0);
	}
	function a() {
		Object.keys(_(e)).length > 0 && M(e, {}, !0);
	}
	function o(e) {
		M(t, e, !0), e || M(n, null);
	}
	function s(e) {
		a(), M(n, e, !0), M(t, !0);
	}
	function c() {
		o(!1);
	}
	function l() {
		M(n, null);
	}
	function u() {
		M(t, !1), M(n, null);
	}
	function d() {
		M(e, {}, !0), u();
	}
	return {
		get deleteConfirmOpen() {
			return _(t);
		},
		get deleteTargetPost() {
			return _(n);
		},
		isPostMenuOpen: r,
		setPostMenuOpen: i,
		closeAllPostItemMenus: a,
		setDeleteConfirmOpen: o,
		openDeleteConfirm: s,
		cancelDeleteConfirm: c,
		clearDeleteTarget: l,
		resetDeleteConfirmation: u,
		reset: d
	};
}
export { ut as a, Xe as c, Ve as d, Be as f, Z as i, Ke as l, vt as n, at as o, $ as r, et as s, yt as t, Ge as u };

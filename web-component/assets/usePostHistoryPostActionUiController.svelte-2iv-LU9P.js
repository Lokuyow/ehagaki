import { Et as h, F, H, Ht as X, I as i, J as a, M as o, Ot as s, Pt as c, Q as l, R as u, Rt as d, St as f, Vt as p, W as m, Y as e, _t as g, a as _, at as v, bt as y, mt as b, o as x, pt as S, q as C, qt as w, r as T, s as E, st as D, t as O, vt as k, x as A, xt as j, zt as M } from "./index-client-w1jwvPgF.js";
import { $a as N, $t as ee, An as P, Bt as te, Da as ne, Do as J, Ds as re, Et as I, Fn as ie, Ga as L, Ir as ae, Ja as R, Ma as z, Mt as oe, Na as B, Nn as se, Nt as V, Pn as ce, Qa as le, Qt as ue, Vt as de, Xa as et, Yn as tt, Za as nt, _c as rt, _l as it, aa as Y, b as U, cr, dr, ea, fs as ct, gc as lt, hc as ut, hl as dt, jn as en, jt as tn, ka as nn, kc as rn, ll as an, m as on, na as W, rr, sc as cn, sl as ln, tl as G, v as un, vl as dn, wl as er, zr as tr } from "./App-BWe8HNPG.js";
import { n as nr } from "./appRuntimeEnvironment-DpZHE72H.js";
import { n as K } from "./relayConfigUtils-2eD6VlSs.js";
import { o as sn, u as ir } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { d as ar, h as or } from "./usePostHistoryCopyNevent.svelte-CvngMxDh.js";
var sr = e("<div class=\"post-history-repost-label svelte-1l68xot\"><span class=\"post-history-repost-title svelte-1l68xot\"><!> <span class=\"post-history-repost-icon svg-icon svelte-1l68xot\" role=\"img\"></span></span> <!></div>"), q = e("<!> <!>", 1), at = e("<p> </p>"), lr = e("<div class=\"repost-target-label svelte-1l68xot\"> </div>"), ur = e("<div class=\"repost-channel-row svelte-1l68xot\"><span> </span> <strong> </strong></div>"), ot = e("<p role=\"status\"> </p> <!>", 1), ei = e("<div class=\"post-history-repost svelte-1l68xot\"><!> <!></div>"), ti = {
	hash: "svelte-1l68xot",
	code: ".post-history-repost.svelte-1l68xot {min-width:0;}.post-history-repost.svelte-1l68xot > .post-history-related-card {--post-history-related-card-bg: var(--post-history-focused-bg, var(--dialog-bg));border-inline-start:0;background:transparent;margin-inline-start:0;}.repost-target-label.svelte-1l68xot {padding:4px 6px;color:var(--text-muted);}.repost-channel-row.svelte-1l68xot {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.post-history-repost-label.svelte-1l68xot {display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;color:var(--btn-post-preview-action);}.post-history-repost-title.svelte-1l68xot {display:flex;align-items:center;gap:6px;min-width:0;}.post-history-repost.svelte-1l68xot > .post-history-repost-label:where(.svelte-1l68xot) .post-history-repost-title:where(.svelte-1l68xot) {padding-left:6px;}.post-history-repost-icon.svelte-1l68xot {--icon-size: 20px;--svg: color-mix(in srgb, var(--theme), transparent 45%);--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);flex:0 0 20px;mask-image:var(--ehagaki-icon-7265706f73742e737667);}.post-history-repost-label .post-history-menu-trigger {inline-size:28px;block-size:28px;min-inline-size:28px;min-block-size:28px;flex:0 0 28px;padding:0;}"
};
function t(e, t) {
	M(t, !0), o(e, ti);
	let n = () => E(G, "$_", r), [r, s] = x(), u = (e) => {
		var r = sr(), o = g(r), s = g(o);
		i(s, () => t.author ?? w);
		var c = j(s, 2);
		X(o);
		var l = j(o, 2), u = (e) => {
			var n = a(), r = k(n);
			i(r, () => t.menu ?? w, () => t.post, () => `repost-outer:${t.post.eventId}`), C(e, n);
		};
		H(l, (e) => {
			t.post.deletedAt !== void 0 && e(u);
		}), X(r), S((e, t) => {
			A(c, "aria-label", e), A(c, "title", t);
		}, [() => n()("repost.entry"), () => n()("repost.entry")]), C(e, r);
	}, f = T(t, "channelText", 3, null), h = T(t, "targetLabel", 3, null), _ = T(t, "scrollRoot", 3, null), b = T(t, "emojiLoadStateByUrl", 19, () => ({})), D = T(t, "emojiImageMetaByUrl", 19, () => ({})), O = c(() => t.preview.event ? re(t.preview.event, t.preview.relayHints) : null), N = c(() => t.post.deletedAt === void 0 ? ae(t.post) : null), ee = c(() => !!v(N) && [
		"loading",
		"not-found",
		"error",
		"unsupported-reference"
	].includes(t.preview.status)), P = c(() => t.preview.status === "deleted" ? "repost.targetDeleted" : t.preview.status === "unsupported-target-kind" ? "repost.targetUnsupported" : t.preview.status === "unsupported-reference" ? "repost.referenceUnsupported" : t.preview.status === "invalid-reference" || t.preview.status === "invalid-target" || t.preview.status === "outer-target-kind-mismatch" ? "repost.targetInvalid" : t.preview.status === "loading" ? "repost.targetLoading" : "repost.targetMissing"), ne = c(() => t.post.deletedAt === void 0 && !!(t.onReplyPost || t.onQuotePost || t.onReactionPost || t.onZapPost || t.footerMenu || t.menu));
	var J = ei(), I = g(J), ie = (e) => {
		var n = q(), r = k(n);
		{
			let e = (e) => {
				or(e, {
					get post() {
						return t.post;
					},
					get onReplyPost() {
						return t.onReplyPost;
					},
					get onQuotePost() {
						return t.onQuotePost;
					},
					get onReactionPost() {
						return t.onReactionPost;
					},
					get onZapPost() {
						return t.onZapPost;
					},
					reactionExtras: (e) => {
						var n = a(), r = k(n);
						i(r, () => t.reactionExtras ?? w, () => t.post), C(e, n);
					},
					$$slots: { reactionExtras: !0 }
				});
			}, n = (e) => {
				var n = a(), r = k(n), o = (e) => {
					var n = a(), r = k(n);
					i(r, () => t.footerMenu, () => t.post), C(e, n);
				}, s = (e) => {
					var n = a(), r = k(n);
					i(r, () => t.menu ?? w, () => t.post, () => `repost-outer:${t.post.eventId}`), C(e, n);
				};
				H(r, (e) => {
					t.footerMenu ? e(o) : e(s, -1);
				}), C(e, n);
			}, o = c(() => cr(t.post.postedAt)), s = c(() => !!t.author);
			te(r, {
				get formattedDate() {
					return v(o);
				},
				get leading() {
					return u;
				},
				get wideLeading() {
					return v(s);
				},
				actions: e,
				trailing: n,
				$$slots: {
					actions: !0,
					trailing: !0
				}
			});
		}
		var o = j(r, 2);
		i(o, () => t.reactionDetails ?? w, () => t.post), C(e, n);
	}, L = (e) => {
		u(e);
	};
	H(I, (e) => {
		v(ne) ? e(ie) : e(L, -1);
	});
	var z = j(I, 2), oe = (e) => {
		var t = at(), r = y(t, !0);
		S((e) => m(r, e), [() => n()("postHistory.deleted")]), C(e, t);
	}, B = (e) => {
		var r = q(), o = k(r);
		tn(o, {
			get event() {
				return t.preview.event;
			},
			get profile() {
				return t.preview.profile;
			},
			get relayHints() {
				return t.preview.relayHints;
			},
			get model() {
				return t.model;
			},
			get loadSensitiveBody() {
				return t.loadSensitiveBody;
			},
			get scrollRoot() {
				return _();
			},
			get onImageOpen() {
				return t.onImageOpen;
			},
			get emojiLoadStateByUrl() {
				return b();
			},
			get emojiImageMetaByUrl() {
				return D();
			},
			topActions: (e) => {
				var t = q(), r = k(t), i = (e) => {
					var t = lr(), n = y(t, !0);
					S(() => m(n, h())), C(e, t);
				};
				H(r, (e) => {
					h() && e(i);
				});
				var a = j(r, 2), o = (e) => {
					var t = ur(), r = g(t), i = y(r, !0), a = j(r, 2), o = y(a, !0);
					X(t), S((e) => {
						m(i, e), m(o, f());
					}, [() => n()("postHistory.channel")]), C(e, t);
				};
				H(a, (e) => {
					f() && e(o);
				}), C(e, t);
			},
			footerActions: (e) => {
				or(e, {
					get post() {
						return v(O);
					},
					get onReplyPost() {
						return t.onReplyPost;
					},
					get onQuotePost() {
						return t.onQuotePost;
					},
					get onReactionPost() {
						return t.onReactionPost;
					},
					get onZapPost() {
						return t.onZapPost;
					},
					reactionExtras: (e) => {
						var n = a(), r = k(n);
						i(r, () => t.reactionExtras ?? w, () => v(O)), C(e, n);
					},
					$$slots: { reactionExtras: !0 }
				});
			},
			footerDetails: (e) => {
				var n = a(), r = k(n);
				i(r, () => t.reactionDetails ?? w, () => v(O)), C(e, n);
			},
			footerMenu: (e) => {
				var n = a(), r = k(n);
				i(r, () => t.menu ?? w, () => v(O), () => `repost-target:${t.post.eventId}:${v(O).eventId}`), C(e, n);
			},
			afterContent: (e) => {
				var n = a(), r = k(n);
				i(r, () => t.targetQuotes ?? w, () => v(O)), C(e, n);
			},
			$$slots: {
				topActions: !0,
				footerActions: !0,
				footerDetails: !0,
				footerMenu: !0,
				afterContent: !0
			}
		});
		var s = j(o, 2), c = (e) => {
			var r = ot(), i = k(r), a = y(i, !0), o = j(i, 2);
			R(o, {
				get onClick() {
					return t.onRetry;
				},
				children: (e, t) => {
					p();
					var r = l();
					S((e) => m(r, e), [() => n()("repost.retrySave")]), C(e, r);
				},
				$$slots: { default: !0 }
			}), S((e) => m(a, e), [() => n()("repost.targetSaveFailed")]), C(e, r);
		};
		H(s, (e) => {
			"saveFailed" in t.preview && t.preview.saveFailed && e(c);
		}), C(e, r);
	}, se = (e) => {
		de(e, { get profile() {
			return v(N);
		} });
	}, V = (e) => {
		var r = ot(), i = k(r), a = y(i, !0), o = j(i, 2), s = (e) => {
			R(e, {
				get onClick() {
					return t.onRetry;
				},
				children: (e, t) => {
					p();
					var r = l();
					S((e) => m(r, e), [() => n()("postHistory.contextRetry")]), C(e, r);
				},
				$$slots: { default: !0 }
			});
		};
		H(o, (e) => {
			(t.preview.status === "not-found" || t.preview.status === "error" || t.preview.status === "invalid-target") && e(s);
		}), S((e) => m(a, e), [() => n()(v(P))]), C(e, r);
	};
	H(z, (e) => {
		t.post.deletedAt === void 0 ? t.preview.status === "resolved" && t.preview.event && v(O) ? e(B, 1) : v(ee) && v(N) ? e(se, 2) : e(V, -1) : e(oe);
	}), X(J), S(() => A(J, "data-repost-event-id", t.post.eventId)), C(e, J), d(), s();
}
function n({ getShow: e, getSessionOpen: t = e, getPosts: n, getRxNostr: r, getRelayConfig: i, getIsSearchMode: a }) {
	let o = s(f({})), c = 0, l = [];
	function u() {
		l = [];
	}
	function d() {
		c++, l.forEach((e) => e.release()), u();
	}
	function p() {
		d(), h(o, {}, !0);
	}
	return b(() => {
		t() || D(p);
	}), b(() => {
		if (e()) return () => {
			d();
		};
	}), b(() => {
		if (!e()) {
			d();
			return;
		}
		d();
		let t = n().filter((e) => e.kind === 42);
		if (t.length === 0) return;
		let s = Array.from(new Set(t.map((e) => e.channelEventId).filter((e) => typeof e == "string")));
		if (s.length === 0) return;
		let f = ++c, p = a() ? void 0 : r(), m = s.map((e) => {
			let n = K.sanitizeExternalRelayUrls(t.filter((t) => t.channelEventId === e).flatMap((e) => rr(e, null)), { limit: 8 });
			return ea.resolveInternal({
				eventId: e,
				relayHints: n
			}, p, i());
		});
		l = m, h(o, {
			...D(() => v(o)),
			...Object.fromEntries(s.map((e) => [e, {
				status: "loading",
				name: null
			}]))
		}, !0), Promise.all(m.map((e) => e.cacheReady)).then((t) => {
			e() && f === c && h(o, {
				...v(o),
				...Object.fromEntries(t.map((e) => [e.context.eventId, dr(e.cache, !!p)]))
			}, !0);
		}).catch((e) => {
			console.error("チャンネル表示のキャッシュ解決に失敗しました:", e);
		}), Promise.all(m.map((e) => e.refresh)).then((t) => {
			e() && f === c && (u(), h(o, {
				...v(o),
				...Object.fromEntries(t.map((e) => [e.snapshot.context.eventId, {
					status: e.snapshot.context.name ? "resolved" : "failed",
					name: e.snapshot.context.name
				}]))
			}, !0));
		}).catch((e) => {
			f === c && u(), console.error("チャンネル表示のバックグラウンド解決に失敗しました:", e);
		});
	}), O(() => {
		d();
	}), {
		getChannelText: function(e, t) {
			if (e.kind !== 42) return null;
			if (!e.channelEventId) return t("postHistory.channelUnknown");
			let n = v(o)[e.channelEventId];
			return !n || n.status === "loading" ? t("postHistory.channelLoading") : n.status === "resolved" && n.name ? n.name : t("postHistory.channelUnknown");
		},
		cancelCurrentChannelResolution: d
	};
}
var ni = e("<span class=\"post-preview-replies-badge svelte-11vk23d\" aria-hidden=\"true\"> </span>"), ri = e("<!> <!>", 1), ii = {
	hash: "svelte-11vk23d",
	code: ".post-preview-replies-badge-button {display:flex;align-items:center;justify-content:flex-start;width:28px;min-width:28px;min-height:auto;padding:0;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));--button-selected-bg: var(--btn-bg);--button-hover-bg: var(--btn-bg);--button-selected-hover-bg: var(--btn-bg);background-color:var(--btn-bg);}\n\n    /* PostHistoryPreviewFooter widens the count's column to match. */.post-preview-replies-badge-button.has-long-count {width:auto;}.post-preview-replies-badge.svelte-11vk23d {display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:22px;padding:0 3px;box-sizing:border-box;border-radius:var(--radius);background:transparent;color:var(--btn-post-preview-action);font-size:0.8125rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:22px;text-align:center;white-space:nowrap;}\n            .post-preview-replies-badge-button.selected\n                .post-preview-replies-badge\n         {background-color:color-mix(\n            in srgb,\n            var(--post-history-preview-footer-surface, var(--dialog-bg)),\n            var(--border-hr) 42%\n        );color:var(--text);}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-preview-replies-badge-button:hover:not(:disabled)\n                    .post-preview-replies-badge\n             {background-color:var(--btn-hover-bg);color:var(--text);}\n    }"
};
function ai(e, t) {
	M(t, !0), o(e, ii);
	let n = T(t, "tooltipContent", 19, () => t.ariaLabel), r = T(t, "className", 3, ""), i = nr().overlayTarget;
	var s = a(), u = k(s);
	F(u, () => et, (e, o) => {
		o(e, {
			children: (e, o) => {
				var s = a(), u = k(s);
				F(u, () => N, (e, o) => {
					o(e, {
						delayDuration: 500,
						children: (e, o) => {
							var s = ri(), u = k(s);
							{
								let e = (e, n) => {
									let i = c(() => {
										let { onclick: e, ...t } = (n?.()).props;
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let n = c(() => `post-preview-replies-badge-button ${t.count > 999 ? "has-long-count " : ""}${r()}`);
										R(e, _({
											type: "button",
											get class() {
												return v(n);
											},
											get ariaLabel() {
												return t.ariaLabel;
											},
											contentLayout: "icon",
											shape: "rounded",
											get selected() {
												return t.selected;
											},
											onClick: (e) => {
												t.onClick(), typeof v(i).tooltipOnclick == "function" && v(i).tooltipOnclick(e);
											}
										}, () => v(i).restProps, {
											children: (e, n) => {
												var r = ni(), i = y(r, !0);
												S(() => m(i, t.count)), C(e, r);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								F(u, () => nt, (t, n) => {
									n(t, {
										child: e,
										$$slots: { child: !0 }
									});
								});
							}
							var d = j(u, 2);
							F(d, () => J, (e, t) => {
								t(e, {
									get to() {
										return i;
									},
									children: (e, t) => {
										var r = a(), i = k(r);
										F(i, () => le, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													p();
													var r = l();
													S(() => m(r, n())), C(e, r);
												},
												$$slots: { default: !0 }
											});
										}), C(e, r);
									},
									$$slots: { default: !0 }
								});
							}), C(e, s);
						},
						$$slots: { default: !0 }
					});
				}), C(e, s);
			},
			$$slots: { default: !0 }
		});
	}), C(e, s), d();
}
function r(e, t) {
	ai(e, {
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
var oi = e("<p class=\"zap-receipt-comment svelte-ccf03v\"> </p>"), si = e("<div class=\"zap-receipt-indented svelte-ccf03v\"><!></div>"), ci = e("<div class=\"zap-receipt-summary svelte-ccf03v\"><div class=\"zap-receipt-row svelte-ccf03v\"><span class=\"zap-receipt-person svelte-ccf03v\"><!> <span class=\"zap-receipt-name svelte-ccf03v\"> </span></span> <!></div> <!> <!></div>"), li = {
	hash: "svelte-ccf03v",
	code: "\n    /* Avatar, name and amount on one row (the name is shortened); the comment follows below, under the name. */.zap-receipt-summary.svelte-ccf03v {display:flex;flex-direction:column;gap:2px;min-width:0;padding-inline-start:6px;}.zap-receipt-row.svelte-ccf03v {display:flex;flex-wrap:nowrap;align-items:center;gap:8px;min-width:0;color:var(--btn-post-preview-action);--zap-receipt-icon-size: 20px;}.zap-receipt-person.svelte-ccf03v {display:inline-flex;flex:0 1 auto;align-items:center;gap:6px;min-width:0;}.zap-receipt-name.svelte-ccf03v {min-width:0;overflow:hidden;color:var(--text);font-weight:600;text-overflow:ellipsis;white-space:nowrap;}.zap-receipt-avatar {flex:0 0 auto;width:24px;height:24px;border-radius:var(--radius);overflow:hidden;}.zap-receipt-avatar-image,\n    .zap-receipt-avatar-fallback {width:100%;height:100%;object-fit:cover;}.zap-receipt-comment.svelte-ccf03v {margin:0;padding-inline-start:30px;color:var(--text);overflow-wrap:anywhere;white-space:pre-wrap;}.zap-receipt-indented.svelte-ccf03v {padding-inline-start:30px;}"
};
function ui(e, t) {
	M(t, !0), o(e, li);
	let n = T(t, "relayHints", 19, () => []), r = T(t, "showRecipient", 3, !0), i = T(t, "showComment", 3, !0), s = T(t, "verifySigner", 3, !0), l = c(() => B(t.event)), u = c(() => v(l) ? Y.getReactiveEntry(v(l).senderPubkey)?.profile ?? null : null), f = c(() => v(l) ? Y.getReactiveEntry(v(l).recipientPubkey)?.profile ?? null : null), p = c(() => s() ? V.status(t.event) : "unknown");
	b(() => {
		let e = v(l);
		if (!e) return;
		let i = {
			rxNostr: t.rxNostr,
			additionalRelays: n()
		};
		for (let t of r() ? [e.senderPubkey, e.recipientPubkey] : [e.senderPubkey]) Y.getReactiveEntry(t) || Y.getProfile(t, i).catch(() => null);
		s() && V.ensure(e.recipientPubkey, {
			rxNostr: t.rxNostr,
			relayHints: n()
		});
	});
	let h = c(() => v(l) ? rn(v(u), v(l).senderPubkey) : "");
	var _ = a(), x = k(_), w = (e) => {
		var n = ci(), a = g(n), o = g(a), s = g(o);
		{
			let e = c(() => v(u)?.displayName), t = c(() => v(u)?.name), n = c(() => v(u)?.picture ?? "");
			tr(s, {
				get pubkeyHex() {
					return v(l).senderPubkey;
				},
				get displayName() {
					return v(e);
				},
				get name() {
					return v(t);
				},
				get src() {
					return v(n);
				},
				alt: "",
				rootClassName: "zap-receipt-avatar",
				imageClassName: "zap-receipt-avatar-image",
				fallbackClassName: "zap-receipt-avatar-fallback",
				fallbackAriaLabel: ""
			});
		}
		var d = j(s, 2), _ = y(d, !0);
		X(o);
		var b = j(o, 2);
		{
			let e = c(() => r() ? rn(v(f), v(l).recipientPubkey) : null);
			ee(b, {
				get amountMsat() {
					return v(l).amountMsat;
				},
				get signerStatus() {
					return v(p);
				},
				get recipientName() {
					return v(e);
				}
			});
		}
		X(a);
		var x = j(a, 2), w = (e) => {
			var t = oi(), n = y(t, !0);
			S(() => m(n, v(l).comment)), C(e, t);
		}, T = c(() => i() && v(l).comment.trim());
		H(x, (e) => {
			v(T) && e(w);
		});
		var E = j(x, 2), D = (e) => {
			var t = si(), n = g(t);
			ue(n, { kind: "profileZap" }), X(t), C(e, t);
		};
		H(E, (e) => {
			v(l).targetEventId || e(D);
		}), X(n), S(() => {
			A(n, "data-zap-receipt-id", t.event.id), A(n, "data-zap-signer", v(p)), A(d, "title", v(h)), m(_, v(h));
		}), C(e, n);
	}, E = (e) => {
		ue(e, { kind: "invalid" });
	};
	H(x, (e) => {
		v(l) ? e(w) : e(E, -1);
	}), C(e, _), d();
}
var di = e("<li><!></li>"), st = e("<section class=\"post-preview-zaps-panel svelte-ckapgd\"><p class=\"post-preview-zaps-total svelte-ckapgd\"> <span class=\"post-preview-zaps-count svelte-ckapgd\"> </span></p> <ul class=\"post-preview-zaps-list svelte-ckapgd\"></ul></section>"), ta = {
	hash: "svelte-ckapgd",
	code: ".post-preview-zaps-panel.svelte-ckapgd {display:flex;flex-direction:column;gap:6px;min-width:0;padding:4px 1rem 8px;}.post-preview-zaps-total.svelte-ckapgd {display:flex;flex-wrap:wrap;gap:4px 8px;margin:0;color:var(--text);font-size:0.875rem;font-weight:600;}.post-preview-zaps-count.svelte-ckapgd {color:var(--text-muted);font-weight:400;}.post-preview-zaps-list.svelte-ckapgd {display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;}"
};
function na(e, t) {
	M(t, !0), o(e, ta);
	let n = () => E(G, "$_", r), [r, i] = x();
	var s = a(), c = k(s), l = (e) => {
		var r = st(), i = g(r), a = g(i), o = j(a), s = y(o, !0);
		X(i);
		var c = j(i, 2);
		u(c, 21, () => t.readModel.items, (e) => e.event.id, (e, n) => {
			var r = di();
			ui(g(r), {
				get event() {
					return v(n).event;
				},
				get rxNostr() {
					return t.rxNostr;
				},
				showRecipient: !1,
				verifySigner: !1
			}), X(r), C(e, r);
		}), X(c), X(r), S((e, t, n) => {
			A(r, "aria-label", e), m(a, `${t ?? ""} `), m(s, n);
		}, [
			() => n()("zap.receipt.detailsTitle"),
			() => n()("zap.receipt.total", { values: { amount: z(t.readModel.totalMsat).toLocaleString() } }),
			() => n()("zap.receipt.count", { values: { count: t.readModel.count } })
		]), C(e, r);
	};
	H(c, (e) => {
		t.readModel.count > 0 && e(l);
	}), C(e, s), d(), i();
}
var ra = e("<span class=\"post-preview-zap-total svelte-1ex7g4h\" aria-hidden=\"true\"><span class=\"post-preview-zap-total-icon svg-icon svelte-1ex7g4h\"></span> <span class=\"post-preview-zap-total-amount svelte-1ex7g4h\"> </span></span>"), ia = e("<!> <!>", 1), aa = {
	hash: "svelte-1ex7g4h",
	code: ".post-preview-zap-total-button {width:36px;min-width:36px;min-height:auto;padding:0;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(--post-history-preview-footer-surface, var(--dialog-bg));}.post-preview-zap-total.svelte-1ex7g4h {display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:0;line-height:1;}.post-preview-zap-total-icon.svelte-1ex7g4h {width:16px;height:16px;--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-preview-zap-total-amount.svelte-1ex7g4h {max-width:34px;overflow:hidden;font-size:0.625rem;font-weight:700;white-space:nowrap;}.post-preview-zap-total-button.selected {color:var(--text);}"
};
function oa(e, t) {
	M(t, !0), o(e, aa);
	let n = () => E(G, "$_", r), [r, i] = x(), s = nr().overlayTarget, u = c(() => z(t.totalMsat)), f = c(() => `${n()("zap.receipt.total", { values: { amount: v(u).toLocaleString() } })} (${n()("zap.receipt.count", { values: { count: t.count } })})`), h = c(() => n()(t.expanded ? "zap.receipt.hideDetails" : "zap.receipt.showDetails"));
	var b = a(), w = k(b);
	F(w, () => et, (e, n) => {
		n(e, {
			children: (e, n) => {
				var r = a(), i = k(r);
				F(i, () => N, (e, n) => {
					n(e, {
						delayDuration: 500,
						children: (e, n) => {
							var r = ia(), i = k(r);
							{
								let e = (e, n) => {
									let r = c(() => {
										let { onclick: e, ...t } = (n?.()).props;
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let n = c(() => `${v(h)}: ${v(f)}`);
										R(e, _({
											type: "button",
											class: "post-preview-zap-total-button",
											get ariaLabel() {
												return v(n);
											},
											contentLayout: "icon",
											shape: "rounded",
											get selected() {
												return t.expanded;
											},
											onClick: (e) => {
												t.onToggle(), typeof v(r).tooltipOnclick == "function" && v(r).tooltipOnclick(e);
											}
										}, () => v(r).restProps, {
											children: (e, t) => {
												var n = ra(), r = j(g(n), 2), i = y(r, !0);
												X(n), S((e) => m(i, e), [() => nn(v(u))]), C(e, n);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								F(i, () => nt, (t, n) => {
									n(t, {
										child: e,
										$$slots: { child: !0 }
									});
								});
							}
							var o = j(i, 2);
							F(o, () => J, (e, t) => {
								t(e, {
									get to() {
										return s;
									},
									children: (e, t) => {
										var n = a(), r = k(n);
										F(r, () => le, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													p();
													var n = l();
													S(() => m(n, v(f))), C(e, n);
												},
												$$slots: { default: !0 }
											});
										}), C(e, n);
									},
									$$slots: { default: !0 }
								});
							}), C(e, r);
						},
						$$slots: { default: !0 }
					});
				}), C(e, r);
			},
			$$slots: { default: !0 }
		});
	}), C(e, b), d(), i();
}
function sa(e) {
	let t = e.rawEvent;
	return !t || typeof t != "object" || t.id !== e.eventId ? null : t;
}
function ca(e, t) {
	if (e === t) return !0;
	if (e.totalMsat !== t.totalMsat || e.count !== t.count || e.items.length !== t.items.length) return !1;
	for (let n = 0; n < e.items.length; n += 1) {
		let r = e.items[n], i = t.items[n];
		if (r.event.id !== i.event.id || r.event.sig !== i.event.sig || r.senderPubkey !== i.senderPubkey || r.amountMsat !== i.amountMsat || r.comment !== i.comment || r.createdAt !== i.createdAt) return !1;
	}
	return !0;
}
function la(e) {
	let t = e.repository ?? P, n = 0, r = "", i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = 0, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = s(""), m = s(0), g = c(() => e.getShow() ? e.getOwnerPubkey() ?? "" : ""), _ = c(() => v(g) ? Array.from(new Set(e.getTargets().filter((e) => e.pubkeyHex === v(g) && L(e.kind) && !!e.eventId).map((e) => e.eventId))).sort().join(",") : ""), y = c(() => v(_) !== "");
	function x(e, t) {
		let n = u.get(e);
		for (let e of n ?? []) d.delete(e.eventId);
		if (t.length === 0) return u.delete(e), !!n;
		u.set(e, t);
		for (let n of t) d.set(n.eventId, e);
		return !0;
	}
	function S(e) {
		n += 1, r = e, i.clear(), a.clear();
		let t = u.size > 0;
		u.clear(), d.clear(), (t || v(p) !== e) && (h(p, e, !0), h(m, v(m) + 1));
	}
	async function C(e) {
		let r = n, s = ++o;
		for (let t of e) a.set(t, s);
		let c = { stale: !1 }, u;
		l.add(c);
		try {
			u = await t.getZapInteractionsForParents(e);
		} catch {
			u = null;
		} finally {
			l.delete(c);
		}
		if (r !== n) return;
		let d = e.filter((e) => i.has(e) && a.get(e) === s);
		if (d.length === 0) return;
		let f = function(e) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				let e = t.get(n.parentEventId);
				e ? e.push(n) : t.set(n.parentEventId, [n]);
			}
			return t;
		}(u ?? []), p = !1;
		for (let e of d) x(e, f.get(e) ?? []) && (p = !0);
		p && h(m, v(m) + 1), c.stale && u && C(d);
	}
	function w(e) {
		if (e.cleared || e.eventIds.size > 0) for (let e of l) e.stale = !0;
		let t = /* @__PURE__ */ new Set();
		if (e.cleared) for (let e of u.keys()) t.add(e);
		for (let n of e.parentEventIds) i.has(n) && t.add(n);
		for (let n of e.eventIds) {
			let e = d.get(n);
			e && t.add(e);
		}
		t.size > 0 && C(Array.from(t));
	}
	b(() => {
		let t = v(g);
		t && V.ensure(t, { rxNostr: D(() => e.getRxNostr?.()) });
	}), b(() => {
		let e = v(g), t = v(_);
		D(() => {
			if (!t) {
				S("");
				return;
			}
			e !== r && S(e);
			let n = new Set(t.split(",")), o = !1;
			for (let e of Array.from(i)) n.has(e) || (i.delete(e), a.delete(e), x(e, []) && (o = !0));
			o && h(m, v(m) + 1);
			let s = Array.from(n).filter((e) => !i.has(e));
			for (let e of s) i.add(e);
			s.length > 0 && C(s);
		});
	}), b(() => {
		if (v(y)) return dn(w);
	}), b(() => () => {
		n += 1;
	});
	let T = c(() => {
		let e = v(g);
		return v(m), !e || v(p) !== e || u.size === 0 ? (f.size > 0 && (f = /* @__PURE__ */ new Map()), f) : f = function(e, t) {
			let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
			for (let i of e) {
				if (n.has(i.eventId)) continue;
				let e = sa(i), a = e ? B(e) : null;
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
				i && ca(i, n) && r.set(e, i);
			}
			return r;
		}(Array.from(u.values()).flat(), {
			recipientPubkey: e,
			isDisplayable: (e) => oe(e),
			previousModels: f
		});
	});
	return { getReadModel(e) {
		return v(T).get(e) ?? null;
	} };
}
var Z = {
	status: "saved",
	savedParentEventIds: [],
	savedDirectReplyCount: 0,
	deletedEventIds: [],
	deletionConfirmationIncomplete: !1
};
function Q(e) {
	return {
		...e,
		status: "cancelled",
		savedParentEventIds: [],
		savedDirectReplyCount: 0
	};
}
var ua = new class {
	deletionFetchService;
	deletionRequestsRepository;
	childInteractionsRepository;
	now;
	constructor(e = {}) {
		this.deletionFetchService = e.deletionFetchService ?? I, this.deletionRequestsRepository = e.deletionRequestsRepository ?? ct, this.childInteractionsRepository = e.childInteractionsRepository ?? P, this.now = e.now ?? Date.now;
	}
	saveRepairDirectReplies(e, t) {
		let n = !0, r = null, i = () => n && t.isActive?.() !== !1;
		return {
			promise: (async () => {
				let n = function(e) {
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
				}(t.items);
				if (n.length === 0) return Z;
				let a = await this.filterKnownDeletedDirectReplies(n), o = a.deletedEventIds;
				if (!i()) return Q({
					...Z,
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
					if (r = null, !i() || n.status === "cancelled") return Q({
						...Z,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c || n.status !== "success"
					});
					if (c = n.status !== "success", n.events.length > 0 && await this.deletionRequestsRepository.upsertValidDeletionRequests({
						targetEvents: s.map((e) => e.event),
						deletionEvents: n.events,
						fetchedAt: n.fetchedAt
					}), !i()) return Q({
						...Z,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c
					});
					let a = await this.filterKnownDeletedDirectReplies(s);
					s = a.visibleItems, o = Array.from(/* @__PURE__ */ new Set([...o, ...a.deletedEventIds]));
				}
				if (!i()) return Q({
					...Z,
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				});
				let l = await this.saveVisibleDirectReplies(s, t.fetchedAt ?? this.now(), i, t.expectedChildGeneration);
				return i() ? {
					...l,
					status: "saved",
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				} : Q({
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
		let t = function(e, t) {
			return e.filter((e) => t.get(e.event.pubkey)?.has(e.event.id)).map((e) => e.event.id);
		}(e, await this.deletionRequestsRepository.getDeletedTargets(e.map((e) => ({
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
		await un(this.childInteractionsRepository, e);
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
}(), $ = [
	"reply",
	"reaction",
	"quote"
];
function da(e) {
	return Array.from(new Set((e ?? $).filter((e) => e === "reply" || e === "reaction" || e === "quote")));
}
function eo(e, t) {
	let n = da(t.relationKinds);
	return {
		source: e,
		relationKinds: n,
		parentEventIds: Array.from(new Set(t.savedParentEventIds)),
		shouldRefreshQuotePreviews: n.includes("quote") && t.quoteRepairApplied
	};
}
var to = 6e3, no = 8, ro = 3e4, io = 2, ao = 500, oo = $, so = {
	status: "success",
	targetParentEventIds: [],
	checkedParentEventIds: [],
	savedParentEventIds: [],
	savedDirectReplyCount: 0,
	attemptedChunkCount: 0,
	saturatedChunkCount: 0,
	incompleteParentEventIds: [],
	deletionConfirmationIncomplete: !1
}, co = new class {
	directReplySaveService;
	childInteractionsRepository;
	quoteVisibleRangeRepairExecutor;
	console;
	setTimeoutFn;
	clearTimeoutFn;
	now;
	getKnownRelayMaxLimit;
	constructor(e = {}) {
		this.directReplySaveService = e.directReplySaveService ?? ua, this.childInteractionsRepository = e.childInteractionsRepository ?? P, this.quoteVisibleRangeRepairExecutor = e.quoteVisibleRangeRepairExecutor, this.console = e.console ?? (globalThis.console === void 0 ? {
			warn: () => void 0,
			error: () => void 0
		} : globalThis.console), this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.now = e.now ?? Date.now, this.getKnownRelayMaxLimit = e.getKnownRelayMaxLimit ?? ((e) => lt.get(e)?.limitation?.max_limit);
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
				relayHints: K.sanitizeExternalRelayUrls([...t?.relayHints ?? [], ...e.relayHints])
			});
		}
		let o = Array.from(a.values()).slice(0, 150), s = o.map((e) => e.eventId), c = dt(it);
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
				let l = 0, u = async (n, i) => {
					let a = this.fetchCandidates(e, n, t.relayConfig, {
						includeDirectReplies: !1,
						includeReactions: !0,
						trackRelayPages: !!t.olderPages,
						olderPage: i
					});
					r.add(a);
					let o = await a.promise;
					return r.delete(a), o;
				}, d = async (e, t) => {
					let n = this.toReactionItems(e.map((e) => e.reactionTarget ?? { eventId: e.eventId }), t.items);
					if (n.length === 0) return !1;
					let { insertedCount: r } = await this.saveReactionInteractions(n, t.fetchedAt, i, await c);
					return r > 0;
				}, f = async (e, r) => {
					if (!i()) return;
					let a = await u(e);
					if (!i() || a.status === "cancelled") return;
					let o = r === 0 && a.requiresFallback && !t.olderPages;
					a.status !== "success" && !o && (n = !0);
					let s = await d(e, a);
					if (t.olderPages) {
						if (!this.hasRelayPageAtLimit(a)) return;
						s && t.olderPages.onSaved?.(), await this.readOlderReactionPages({
							chunk: e,
							firstResult: a,
							coverageRelayUrls: this.resolveRelayPlan(e, t.relayConfig).coverageRelayUrls,
							olderPages: t.olderPages,
							isActive: i,
							fetchPage: (t) => u(e, t),
							saveItems: (t) => d(e, t)
						}) || (n = !0);
					} else if (a.requiresFallback) {
						if (r === 0) for (let t = 0; t < e.length; t += 10) await f(e.slice(t, t + 10), 1);
						else a.coverageSaturated && (n = !0);
					}
				}, p = async () => {
					for (; i();) {
						let e = a[l++];
						if (!e) return;
						await f(e, 0);
					}
				};
				return await Promise.all(Array.from({ length: Math.min(2, a.length) }, () => p())), {
					status: i() ? n ? "partial" : "success" : "cancelled",
					targetEventIds: s
				};
			})(),
			cancel: () => {
				n = !1, r.forEach((e) => e.cancel());
			}
		};
	}
	hasRelayPageAtLimit(e) {
		return Array.from(e.relayPages).some(([e, t]) => {
			let n = this.getKnownRelayMaxLimit(e);
			return t.count >= Math.min(250, typeof n == "number" && n > 0 ? n : 1e400);
		});
	}
	async readOlderReactionPages(e) {
		let { firstResult: t, olderPages: n, isActive: r } = e, i = this.now() + ro, a = !0, o = async (t, o) => {
			let s = e.chunk.map((e) => function(e, t) {
				return `${e}:${t}`;
			}(e.eventId, t));
			if (s.every((e) => n.completedKeys.has(e))) return;
			let c = new Set(o?.reactionIds), l = /* @__PURE__ */ new Map(), u = c.size, d = o?.reactionIds.size ? o.oldestReactionAt : void 0, f = o !== null, p = io, m = !1;
			for (let n = 0; (d === void 0 || d >= 0) && n < 20 && this.now() < i; n += 1) {
				let n = await e.fetchPage({
					relayUrl: t,
					until: d
				});
				if (!r() || n.status === "cancelled") return;
				for (let e of n.items) l.set(e.event.id, e);
				let i = n.relayPages.get(t);
				if (n.status !== "success") {
					if (!(f ||= !!i) || p === 0) {
						m = !0;
						break;
					}
					if (--p, await new Promise((e) => {
						this.setTimeoutFn(e, ao);
					}), !r()) return;
					continue;
				}
				if (f = !0, !i?.reactionIds.size || d !== void 0 && i.newestReactionAt > d || d === void 0 && i.count < 50) break;
				let a = c.size;
				if (i.reactionIds.forEach((e) => c.add(e)), c.size > a) d = i.oldestReactionAt;
				else if (i.count >= u) d = i.oldestReactionAt - 1;
				else break;
				u = Math.max(u, i.count);
			}
			let h = l.size > 0 && await e.saveItems({
				items: Array.from(l.values()),
				fetchedAt: this.now()
			});
			r() && (m ? e.coverageRelayUrls.includes(t) && (a = !1) : s.forEach((e) => n.completedKeys.add(e)), h && n.onSaved?.());
		};
		return await Promise.all(t.relayUrls.map(async (e) => {
			if (!t.eoseRelayUrls.includes(e)) return o(e, null);
			let n = t.relayPages.get(e);
			if (n && n.count >= 50) return o(e, n);
		})), a;
	}
	repairVisibleRangeRelations(e, t) {
		let n = da(t.relationKinds ?? oo), r = this.repairVisibleRangeChildInteractionsInternal(e, t, {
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
		let r = !0, i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = () => r && t.isActive?.() !== !1, s = function(e, t) {
			let n = /* @__PURE__ */ new Map();
			for (let r of t) if ([
				1,
				42,
				1111
			].includes(r.kind) && r.pubkeyHex === e && r.eventId && !n.has(r.eventId) && (n.set(r.eventId, r), n.size >= 150)) break;
			return Array.from(n.values());
		}(t.ownerPubkeyHex, t.visiblePosts), c = s.map((e) => e.eventId), l = dt(it);
		return {
			promise: (async () => {
				if (s.length === 0) return {
					...so,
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
							y.status !== "success" && !b && (h = !0), y.requiresFallback && (p += 1, _.depth === 0 ? c.push(...W(_.posts, 10).map((e) => ({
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
				}, _ = await g(function(e, t) {
					return t.includeDirectReplies ? [
						1,
						42,
						1111
					].flatMap((t) => W(e.filter((e) => e.kind === t), 30).map((e) => ({
						posts: e,
						depth: 0
					}))) : W(e, 30).map((e) => ({
						posts: e,
						depth: 0
					}));
				}(s, n));
				if (o() && _.length > 0 && await g(_), !o()) return {
					...so,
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
			let t = en({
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
			let t = ir(e.event).parentId, r = t ? n.get(t) : null;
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
			if (!ce(e.event.kind)) return [];
			let t = ie(e.event).reference, r = t ? n.get(t.eventId) : void 0;
			return !t || !r || !tt(t, r) || e.event.id === t.eventId ? [] : [{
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
		let o = [], s = 0;
		for (let [e, c] of i.entries()) {
			if (!n()) break;
			let i = a.get(e), l = await this.childInteractionsRepository.upsertChildInteractions({
				parentEventId: e,
				expectedChildGeneration: r,
				events: c,
				fetchedAt: t,
				...i && (i.targetKind != null || i.targetAuthorPubkey != null) ? { reactionTarget: i } : {}
			});
			s += l.insertedCount, l.insertedCount + l.updatedCount > 0 && o.push(e);
		}
		return {
			savedParentEventIds: o,
			insertedCount: s
		};
	}
	fetchCandidates(e, t, n, r) {
		let { destinationRelayUrls: i, coverageRelayUrls: a } = r.olderPage ? {
			destinationRelayUrls: [r.olderPage.relayUrl],
			coverageRelayUrls: [r.olderPage.relayUrl]
		} : this.resolveRelayPlan(t, n), o = t.map((e) => e.eventId), s = function() {
			let e = Math.random().toString(36).slice(2, 10);
			return `post-history-visible-relation-repair-${Date.now().toString(36)}-${e}`;
		}(), c = `${s}:0`, l = rt(s), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = 0, v = !1, y, b, x, S, C, w, T = () => {
			y?.unsubscribe?.(), y = void 0, b?.unsubscribe?.(), b = void 0, x?.unsubscribe?.(), x = void 0, S?.unsubscribe?.(), S = void 0;
		}, E = (e) => {
			let t = function(e) {
				return Array.from(e.values()).map((e) => ({
					event: e.event,
					relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
				})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : t.event.created_at - e.event.created_at);
			}(u), n = new Set(Array.from(d.entries()).filter(([, e]) => e >= 250).map(([e]) => e)), r = a.some((e) => n.has(e)), o = a.length > 0 && a.every((e) => p.has(e));
			return {
				status: e === "cancelled" ? "cancelled" : e === "error" ? "error" : o ? "success" : "partial",
				items: t,
				rawCount: _,
				requiresFallback: n.size > 0,
				coverageSaturated: r,
				fetchedAt: this.now(),
				relayUrls: i,
				eoseRelayUrls: Array.from(p).sort(),
				closedRelayUrls: Array.from(m).sort(),
				errorRelayUrls: Array.from(h).sort(),
				downRelayUrls: Array.from(g).sort(),
				perRelayRawCounts: Array.from(d.entries()).map(([e, t]) => ({
					relayUrl: e,
					rawCount: t
				})).sort((e, t) => e.relayUrl.localeCompare(t.relayUrl)),
				relayPages: f
			};
		};
		return {
			promise: new Promise((n) => {
				let a = (e) => {
					v || (v = !0, C?.finish(e === "complete" ? "complete" : e), n(E(e)));
				};
				w = a, C = new ut(to, (e) => a(e === "cancelled" ? "cancelled" : e === "timeout" ? "timeout" : "complete"), {
					now: this.now,
					setTimeoutFn: this.setTimeoutFn,
					clearTimeoutFn: this.clearTimeoutFn
				}), C.add(T);
				try {
					if (o.length === 0) {
						a("complete");
						return;
					}
					b = e.createAllMessageObservable?.().subscribe({ next: (e) => {
						this.handleCandidateMessagePacket({
							packet: e,
							targetSubId: c,
							destinationRelayUrls: i,
							eoseRelayUrls: p,
							closedRelayUrls: m,
							perRelayRawCounts: d,
							relayPages: r.trackRelayPages ? f : void 0
						});
					} }), x = e.createAllErrorObservable?.().subscribe({ next: (e) => {
						let t = this.sanitizeCandidateRelayUrl(e.from, i);
						t && h.add(t);
					} }), S = e.createConnectionStateObservable?.().subscribe({ next: (e) => {
						let t = this.sanitizeCandidateRelayUrl(e.from, i);
						t && (e.state === "error" || e.state === "rejected" || e.state === "terminated") && g.add(t);
					} }), y = er(e, l, { on: i.length > 0 ? { relays: i } : { defaultReadRelays: !0 } }).subscribe({
						next: (e) => {
							_ += 1;
							let t = this.sanitizeCandidateRelayUrl(e.from, i);
							this.handleCandidatePacket(u, e, t);
						},
						complete: () => queueMicrotask(() => a("complete")),
						error: (e) => {
							this.console.error("post_history_visible_child_interaction_repair_fetch_error", e), a("error");
						}
					});
					let n = r.includeDirectReplies ? t.flatMap((e) => e.kind === 1 ? [1, 1111] : e.kind === 42 ? [42] : e.kind === 1111 ? [1111] : []) : [], s = Array.from(/* @__PURE__ */ new Set([
						...n,
						...r.includeReactions ? [7] : [],
						...r.includeReactions && !r.olderPage && t.some((e) => L(e.kind)) ? [ne] : []
					])).sort((e, t) => e - t);
					l.emit({
						kinds: s,
						"#e": o,
						limit: 250,
						...r.olderPage?.until === void 0 ? {} : { until: r.olderPage.until }
					}), l.over();
				} catch (e) {
					this.console.error("post_history_visible_child_interaction_repair_request_error", e), a("error");
				}
			}),
			cancel: () => w?.("cancelled")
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
		i ? sn(i.event, r) ? n && i.relayUrls.add(n) : this.console.warn("post_history_visible_child_interaction_repair_packet_conflict") : e.set(r.id, {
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
		t && (e.packet.type === "EVENT" && e.packet.subId === e.targetSubId ? (e.perRelayRawCounts.set(t, (e.perRelayRawCounts.get(t) ?? 0) + 1), e.relayPages && this.addToRelayPage(e.relayPages, t, e.packet.event)) : e.packet.type === "EOSE" && e.packet.subId === e.targetSubId ? e.eoseRelayUrls.add(t) : e.packet.type === "CLOSED" && e.packet.subId === e.targetSubId && e.closedRelayUrls.add(t));
	}
	addToRelayPage(e, t, n) {
		if (!n?.id || !Number.isSafeInteger(n.created_at)) return;
		let r = n.created_at, i = e.get(t) ?? {
			count: 0,
			newestReactionAt: -1e400,
			oldestReactionAt: 1e400,
			reactionIds: /* @__PURE__ */ new Set()
		};
		e.set(t, i), i.count += 1, n.kind === 7 && (i.newestReactionAt = Math.max(i.newestReactionAt, r), i.oldestReactionAt = Math.min(i.oldestReactionAt, r), i.reactionIds.add(n.id));
	}
	sanitizeCandidateRelayUrl(e, t) {
		let n = K.sanitizeExternalRelayUrls(typeof e == "string" ? [e] : [], { limit: 1 })[0] ?? null;
		return n && t.includes(n) ? n : null;
	}
	resolveRelayPlan(e, t) {
		let n = this.collectParentRelayHints(e), r = an(n, no);
		if (r !== null) return {
			destinationRelayUrls: r,
			coverageRelayUrls: ln()
		};
		let i = t ? K.sanitizeExternalRelayUrls(K.extractReadRelays(t)) : [], a = t ? K.sanitizeExternalRelayUrls(K.extractWriteRelays(t)) : [], o = K.sanitizeExternalRelayUrls(cn), s = i.length > 0 ? i : a.length > 0 ? a : o, c = i.length > 0 ? a.filter((e) => !s.includes(e)) : [], l = K.sanitizeExternalRelayUrls(n, { limit: no });
		return {
			coverageRelayUrls: s,
			destinationRelayUrls: K.sanitizeExternalRelayUrls([
				...s,
				...c,
				...l
			])
		};
	}
}();
function lo(e) {
	let t = s({}), n = s({}), r = s({}), i = s(0), a = 0, o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d = null, f = e.source ?? "related-card-display", p = e.profileSync.subscribe((t, r) => {
		e.getShow() && h(n, {
			...v(n),
			[t]: r
		});
	}), m = () => {
		h(i, v(i) + 1);
	}, g = () => {
		document.visibilityState === "visible" && h(i, v(i) + 1);
	};
	function _(t) {
		let r = /* @__PURE__ */ new Map(), i = null;
		for (let a of t) {
			let t = r.get(a.parentEventId) ?? 0;
			if (t >= 100) continue;
			r.set(a.parentEventId, t + 1);
			let o = e.profileSync.ensureProfile(a.authorPubkey, a.relayUrls);
			o && v(n)[a.authorPubkey] !== o && (i ??= {}, i[a.authorPubkey] = o);
		}
		i && h(n, {
			...v(n),
			...i
		});
	}
	return b(() => {
		if (e.getShow() && typeof window < "u") return window.addEventListener("online", m), document.addEventListener("visibilitychange", g), () => {
			window.removeEventListener("online", m), document.removeEventListener("visibilitychange", g);
		};
	}), O(() => {
		a += 1, d?.cancel(), typeof window < "u" && (window.removeEventListener("online", m), document.removeEventListener("visibilitychange", g)), p();
	}), b(() => {
		let n = e.getShow(), s = e.getPubkeyHex() ?? "", p = e.getRxNostr(), m = e.getRelayConfig(), g = e.getTargets(), y = v(i);
		if (!n) {
			a += 1, d?.cancel(), d = null, l.clear(), (e.getSessionOpen ?? e.getShow)() || (o.clear(), c.clear(), u.clear(), h(t, {}), h(r, {}));
			return;
		}
		let b = ++a, x = !0, S = null, C = () => x && b === a && e.getShow() && (e.getPubkeyHex() ?? "") === s && e.getRxNostr() === p, w = /* @__PURE__ */ new Map();
		for (let e of g) {
			if (!e.eventId) continue;
			let t = w.get(e.eventId);
			w.set(e.eventId, {
				eventId: e.eventId,
				targetAuthorPubkey: e.targetAuthorPubkey ?? t?.targetAuthorPubkey,
				targetKind: e.targetKind ?? t?.targetKind,
				relayHints: Array.from(/* @__PURE__ */ new Set([...t?.relayHints ?? [], ...e.relayHints])).sort()
			});
		}
		let T = Array.from(w.values()), E = T.map((e) => e.eventId), D = JSON.stringify(Object.entries(m ?? {}).sort(([e], [t]) => e.localeCompare(t))), O = (e) => JSON.stringify([
			e.eventId,
			e.targetAuthorPubkey,
			e.targetKind,
			e.relayHints,
			D
		]), k = (e) => JSON.stringify([O(e), y]), A = new Set(T.map((e) => e.eventId));
		for (let e of u.keys()) A.has(e) || u.delete(e);
		return T.forEach((e) => u.set(e.eventId, k(e))), (async () => {
			let n = await U.getReactionRecordsForParents?.(E, T) ?? (await Promise.all(E.map((e) => U.getReactionRecords(e, w.get(e))))).flat();
			if (!C()) return;
			let a = {};
			for (let e of E) a[e] = n.filter((t) => t.parentEventId === e);
			if (h(t, {
				...v(t),
				...a
			}), h(r, {
				...v(r),
				...Object.fromEntries(E.map((e) => [e, !0]))
			}), _(n), !p || E.length === 0) return;
			let g = await on({
				source: f,
				parentEventIds: E,
				rxNostr: p,
				relayConfig: m,
				isActive: C
			});
			if (!C()) return;
			if (g.deletedReactionEventIds.length > 0) {
				let e = await U.getReactionRecordsForParents?.(E, T) ?? (await Promise.all(E.map((e) => U.getReactionRecords(e, w.get(e))))).flat();
				if (!C()) return;
				let n = {};
				for (let t of E) n[t] = e.filter((e) => e.parentEventId === t);
				h(t, {
					...v(t),
					...n
				});
			}
			let y = T.filter((e) => !o.has(O(e)) && !l.has(e.eventId));
			if (!y.length) return;
			y.forEach((e) => l.add(e.eventId));
			let b = new Map(y.map((e) => [e.eventId, k(e)])), x = async () => {
				let e = await Promise.all(y.map((e) => U.getReactionRecords(e.eventId, e)));
				C() && S !== null && h(t, {
					...v(t),
					...Object.fromEntries(y.map((t, n) => [t.eventId, e[n]]))
				});
			};
			S = co.repairRelatedCardReactions(p, {
				targets: y,
				relayConfig: m,
				isActive: C,
				...e.readOlderPages ? { olderPages: {
					completedKeys: c,
					onSaved: () => void x().catch(() => void 0)
				} } : {}
			}), d = S;
			let D = await S.promise.catch(() => ({
				status: "partial",
				targetEventIds: y.map((e) => e.eventId)
			}));
			d === S && (d = null), S = null, y.forEach((e) => l.delete(e.eventId));
			let A = e.getShow() && (e.getPubkeyHex() ?? "") === s && e.getRxNostr() === p, j = y.some((e) => {
				let t = u.get(e.eventId);
				return t !== void 0 && (D.status === "cancelled" || t !== b.get(e.eventId));
			});
			if (A && j && h(i, v(i) + 1), !C() || D.status === "cancelled") return;
			if (D.status === "success") {
				let e = new Set(D.targetEventIds);
				y.filter((t) => e.has(t.eventId)).forEach((e) => o.add(O(e)));
			}
			let M = await U.getReactionRecordsForParents?.(E, T) ?? (await Promise.all(E.map((e) => U.getReactionRecords(e, w.get(e))))).flat();
			if (!C()) return;
			for (let e of E) a[e] = M.filter((t) => t.parentEventId === e);
			h(t, {
				...v(t),
				...a
			}), _(M);
			let N = await on({
				source: f,
				parentEventIds: E,
				rxNostr: p,
				relayConfig: m,
				isActive: C
			});
			if (C() && N.deletedReactionEventIds.length > 0) {
				let e = await U.getReactionRecordsForParents?.(E, T) ?? (await Promise.all(E.map((e) => U.getReactionRecords(e, w.get(e))))).flat();
				if (!C()) return;
				for (let t of E) a[t] = e.filter((e) => e.parentEventId === t);
				h(t, {
					...v(t),
					...a
				});
			}
		})().catch(() => void 0), () => {
			x = !1, S?.cancel(), d === S && (d = null);
		};
	}), {
		getReadModel: function(e) {
			return v(r)[e] ? ar(v(t)[e] ?? [], v(n)) : null;
		},
		isLoaded: function(e) {
			return !!v(r)[e];
		},
		requestReactorProfile: function(n) {
			let r = [];
			for (let e of Object.values(v(t))) {
				let t = e.find((e) => e.authorPubkey === n);
				if (t) {
					r = t.relayUrls;
					break;
				}
			}
			e.profileSync.ensureProfile(n, r);
		},
		refreshCachedReactions: async function(n) {
			let i = a, o = e.getPubkeyHex(), s = e.getRxNostr(), c = e.getTargets().filter((e) => n.includes(e.eventId)), l = await Promise.all(c.map((e) => U.getReactionRecords(e.eventId, e)));
			i === a && e.getShow() && e.getPubkeyHex() === o && e.getRxNostr() === s && c.forEach((e, n) => {
				h(t, {
					...v(t),
					[e.eventId]: l[n]
				}), h(r, {
					...v(r),
					[e.eventId]: !0
				}), _(l[n]);
			});
		},
		suspend: function() {
			a++, d?.cancel(), d = null, l.clear();
		}
	};
}
function uo() {
	let e = s(f({})), t = s(!1), n = s(null);
	function r() {
		Object.keys(v(e)).length > 0 && h(e, {}, !0);
	}
	function i(e) {
		h(t, e, !0), e || h(n, null);
	}
	function a() {
		h(t, !1), h(n, null);
	}
	return {
		get deleteConfirmOpen() {
			return v(t);
		},
		get deleteTargetPost() {
			return v(n);
		},
		isPostMenuOpen: function(t) {
			return v(e)[t] ?? !1;
		},
		setPostMenuOpen: function(t, n) {
			h(e, {
				...v(e),
				[t]: n
			}, !0);
		},
		closeAllPostItemMenus: r,
		setDeleteConfirmOpen: i,
		openDeleteConfirm: function(e) {
			r(), h(n, e, !0), h(t, !0);
		},
		cancelDeleteConfirm: function() {
			i(!1);
		},
		clearDeleteTarget: function() {
			h(n, null);
		},
		resetDeleteConfirmation: a,
		reset: function() {
			h(e, {}, !0), a();
		}
	};
}
export { eo as a, na as c, ai as d, n as f, $ as i, ui as l, lo as n, la as o, t as p, co as r, oa as s, uo as t, r as u };

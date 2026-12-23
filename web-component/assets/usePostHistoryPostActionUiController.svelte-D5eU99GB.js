import { At as e, F as t, I as n, It as r, J as i, K as a, M as o, Mt as s, Nt as c, R as l, U as u, V as d, Z as f, _t as p, a as m, gt as h, ht as g, it as _, kt as v, lt as y, mt as b, o as x, ot as S, pt as C, q as w, r as T, s as E, t as D, ut as O, wt as k, x as A, xt as j, yt as M } from "./index-client-B10c4WQM.js";
import { $c as N, An as P, At as ee, Ba as F, Dn as te, En as I, Gc as L, Gi as R, Ha as z, It as ne, Jt as B, La as V, Lt as re, Mt as H, Or as ie, Pa as U, Qs as ae, Sa as W, Tt as G, Un as oe, Va as K, Xi as q, Yt as se, Zc as ce, Zn as le, ar as ue, b as J, bc as de, cc as et, ga as tt, il as nt, jn as rt, jr as it, jt as at, kn as ot, m as st, nr as ct, oc as lt, ol as ut, pl as dt, qi as Y, rs as en, sl as tn, v as nn, va as rn, vo as an, vs as on, xa as sn, za as cn } from "./App-UDTR5mux.js";
import { n as ln } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { n as X } from "./relayConfigUtils-BsaTexZJ.js";
import { o as un, u as dn } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { d as er, h as tr } from "./usePostHistoryCopyNevent.svelte-_Rl_93fp.js";
var nr = i("<p> </p>"), rr = i("<div class=\"repost-target-label svelte-1l68xot\"> </div>"), ir = i("<div class=\"repost-channel-row svelte-1l68xot\"><span> </span> <strong> </strong></div>"), Z = i("<!> <!>", 1), ar = i("<p role=\"status\"> </p> <!>", 1), or = i("<div class=\"post-history-repost svelte-1l68xot\"><div class=\"post-history-repost-label svelte-1l68xot\"><span class=\"post-history-repost-title svelte-1l68xot\"><!> <span class=\"post-history-repost-icon svg-icon svelte-1l68xot\" aria-hidden=\"true\"></span> <span> </span></span> <!></div> <!> <!></div>"), sr = {
	hash: "svelte-1l68xot",
	code: ".post-history-repost.svelte-1l68xot {min-width:0;}.repost-target-label.svelte-1l68xot {padding:4px 6px;color:var(--text-muted);}.repost-channel-row.svelte-1l68xot {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.post-history-repost-label.svelte-1l68xot {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.post-history-repost-title.svelte-1l68xot {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.post-history-repost-icon.svelte-1l68xot {--icon-size: 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-7265706f73742e737667);}.post-history-repost-label .post-history-menu-trigger {inline-size:28px;block-size:28px;min-inline-size:28px;min-block-size:28px;flex:0 0 28px;padding:0;}"
};
function cr(t, i) {
	e(i, !0), o(t, sr);
	let l = () => E(L, "$_", p), [p, m] = x(), S = T(i, "channelText", 3, null), D = T(i, "targetLabel", 3, null), O = T(i, "scrollRoot", 3, null), j = T(i, "emojiLoadStateByUrl", 19, () => ({})), M = T(i, "emojiImageMetaByUrl", 19, () => ({})), N = k(() => i.preview.event ? on(i.preview.event, i.preview.relayHints) : null), P = k(() => i.post.deletedAt === void 0 ? ie(i.post) : null), F = k(() => !!_(P) && [
		"loading",
		"not-found",
		"error",
		"unsupported-reference"
	].includes(i.preview.status)), te = k(() => i.preview.status === "deleted" ? "repost.targetDeleted" : i.preview.status === "unsupported-target-kind" ? "repost.targetUnsupported" : i.preview.status === "unsupported-reference" ? "repost.referenceUnsupported" : i.preview.status === "invalid-reference" || i.preview.status === "invalid-target" || i.preview.status === "outer-target-kind-mismatch" ? "repost.targetInvalid" : i.preview.status === "loading" ? "repost.targetLoading" : "repost.targetMissing");
	var I = or(), R = C(I), z = C(R), B = C(z);
	n(B, () => i.author ?? r);
	var H = h(B, 4), U = g(H, !0);
	c(z);
	var ae = h(z, 2), W = (e) => {
		var t = w(), o = b(t);
		n(o, () => i.menu ?? r, () => i.post, () => `repost-outer:${i.post.eventId}`), a(e, t);
	};
	d(ae, (e) => {
		i.post.deletedAt !== void 0 && e(W);
	}), c(R);
	var G = h(R, 2), oe = (e) => {
		var t = nr(), n = g(t, !0);
		y((e) => u(n, e), [() => l()("postHistory.deleted")]), a(e, t);
	}, K = (e) => {
		var t = Z(), o = b(t);
		ee(o, {
			get event() {
				return i.preview.event;
			},
			get profile() {
				return i.preview.profile;
			},
			get relayHints() {
				return i.preview.relayHints;
			},
			get model() {
				return i.model;
			},
			get loadSensitiveBody() {
				return i.loadSensitiveBody;
			},
			get scrollRoot() {
				return O();
			},
			get onImageOpen() {
				return i.onImageOpen;
			},
			get emojiLoadStateByUrl() {
				return j();
			},
			get emojiImageMetaByUrl() {
				return M();
			},
			topActions: (e) => {
				var t = Z(), n = b(t), r = (e) => {
					var t = rr(), n = g(t, !0);
					y(() => u(n, D())), a(e, t);
				};
				d(n, (e) => {
					D() && e(r);
				});
				var i = h(n, 2), o = (e) => {
					var t = ir(), n = C(t), r = g(n, !0), i = h(n, 2), o = g(i, !0);
					c(t), y((e) => {
						u(r, e), u(o, S());
					}, [() => l()("postHistory.channel")]), a(e, t);
				};
				d(i, (e) => {
					S() && e(o);
				}), a(e, t);
			},
			footerActions: (e) => {
				tr(e, {
					get post() {
						return _(N);
					},
					get onReplyPost() {
						return i.onReplyPost;
					},
					get onQuotePost() {
						return i.onQuotePost;
					},
					get onReactionPost() {
						return i.onReactionPost;
					},
					get onZapPost() {
						return i.onZapPost;
					},
					reactionExtras: (e) => {
						var t = w(), o = b(t);
						n(o, () => i.reactionExtras ?? r, () => _(N)), a(e, t);
					},
					$$slots: { reactionExtras: !0 }
				});
			},
			footerDetails: (e) => {
				var t = w(), o = b(t);
				n(o, () => i.reactionDetails ?? r, () => _(N)), a(e, t);
			},
			footerMenu: (e) => {
				var t = w(), o = b(t);
				n(o, () => i.menu ?? r, () => _(N), () => `repost-target:${i.post.eventId}:${_(N).eventId}`), a(e, t);
			},
			afterContent: (e) => {
				var t = w(), o = b(t);
				n(o, () => i.targetQuotes ?? r, () => _(N)), a(e, t);
			},
			$$slots: {
				topActions: !0,
				footerActions: !0,
				footerDetails: !0,
				footerMenu: !0,
				afterContent: !0
			}
		});
		var p = h(o, 2), m = (e) => {
			var t = ar(), n = b(t), r = g(n, !0), o = h(n, 2);
			V(o, {
				get onClick() {
					return i.onRetry;
				},
				children: (e, t) => {
					s();
					var n = f();
					y((e) => u(n, e), [() => l()("repost.retrySave")]), a(e, n);
				},
				$$slots: { default: !0 }
			}), y((e) => u(r, e), [() => l()("repost.targetSaveFailed")]), a(e, t);
		};
		d(p, (e) => {
			"saveFailed" in i.preview && i.preview.saveFailed && e(m);
		}), a(e, t);
	}, q = (e) => {
		re(e, { get profile() {
			return _(P);
		} });
	}, se = (e) => {
		var t = ar(), n = b(t), r = g(n, !0), o = h(n, 2), c = (e) => {
			V(e, {
				get onClick() {
					return i.onRetry;
				},
				children: (e, t) => {
					s();
					var n = f();
					y((e) => u(n, e), [() => l()("postHistory.contextRetry")]), a(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		d(o, (e) => {
			(i.preview.status === "not-found" || i.preview.status === "error" || i.preview.status === "invalid-target") && e(c);
		}), y((e) => u(r, e), [() => l()(_(te))]), a(e, t);
	};
	d(G, (e) => {
		i.post.deletedAt === void 0 ? i.preview.status === "resolved" && i.preview.event && _(N) ? e(K, 1) : _(F) && _(P) ? e(q, 2) : e(se, -1) : e(oe);
	});
	var ce = h(G, 2), le = (e) => {
		var t = Z(), o = b(t);
		{
			let e = (e) => {
				tr(e, {
					get post() {
						return i.post;
					},
					get onReplyPost() {
						return i.onReplyPost;
					},
					get onQuotePost() {
						return i.onQuotePost;
					},
					get onReactionPost() {
						return i.onReactionPost;
					},
					get onZapPost() {
						return i.onZapPost;
					},
					reactionExtras: (e) => {
						var t = w(), o = b(t);
						n(o, () => i.reactionExtras ?? r, () => i.post), a(e, t);
					},
					$$slots: { reactionExtras: !0 }
				});
			}, t = (e) => {
				var t = w(), o = b(t), s = (e) => {
					var t = w(), r = b(t);
					n(r, () => i.footerMenu, () => i.post), a(e, t);
				}, c = (e) => {
					var t = w(), o = b(t);
					n(o, () => i.menu ?? r, () => i.post, () => `repost-outer:${i.post.eventId}`), a(e, t);
				};
				d(o, (e) => {
					i.footerMenu ? e(s) : e(c, -1);
				}), a(e, t);
			}, s = k(() => ct(i.post.postedAt));
			ne(o, {
				get formattedDate() {
					return _(s);
				},
				actions: e,
				trailing: t,
				$$slots: {
					actions: !0,
					trailing: !0
				}
			});
		}
		var s = h(o, 2);
		n(s, () => i.reactionDetails ?? r, () => i.post), a(e, t);
	};
	d(ce, (e) => {
		i.post.deletedAt === void 0 && (i.onReplyPost || i.onQuotePost || i.onReactionPost || i.footerMenu || i.menu) && e(le);
	}), c(I), y((e) => {
		A(I, "data-repost-event-id", i.post.eventId), u(U, e);
	}, [() => l()("repost.entry")]), a(t, I), v(), m();
}
function lr({ getShow: e, getSessionOpen: t = e, getPosts: n, getRxNostr: r, getRelayConfig: i, getIsSearchMode: a }) {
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
			let n = X.sanitizeExternalRelayUrls(t.filter((t) => t.channelEventId === e).flatMap((e) => le(e, null)), { limit: 8 });
			return R.resolveInternal({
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
				...Object.fromEntries(t.map((e) => [e.context.eventId, ue(e.cache, !!p)]))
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
		getChannelText: function(e, t) {
			if (e.kind !== 42) return null;
			if (!e.channelEventId) return t("postHistory.channelUnknown");
			let n = _(o)[e.channelEventId];
			return !n || n.status === "loading" ? t("postHistory.channelLoading") : n.status === "resolved" && n.name ? n.name : t("postHistory.channelUnknown");
		},
		cancelCurrentChannelResolution: u
	};
}
var ur = i("<span class=\"post-preview-replies-badge svelte-11vk23d\" aria-hidden=\"true\"> </span>"), dr = i("<!> <!>", 1), ei = {
	hash: "svelte-11vk23d",
	code: ".post-preview-replies-badge-button {width:36px;min-width:36px;min-height:auto;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-preview-replies-badge.svelte-11vk23d {display:inline-flex;align-items:center;justify-content:center;aspect-ratio:1;width:20px;height:20px;border-radius:999px;background:var(--btn-post-preview-action);color:var(--post-history-preview-footer-surface, var(--dialog-bg));font-size:0.6875rem;font-weight:700;line-height:20px;text-align:center;}\n            .post-preview-replies-badge-button.selected\n                .post-preview-replies-badge\n         {background-color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-preview-replies-badge-button:hover:not(:disabled)\n                    .post-preview-replies-badge\n             {background-color:var(--text);}\n    }"
};
function ti(n, r) {
	e(r, !0), o(n, ei);
	let i = T(r, "tooltipContent", 19, () => r.ariaLabel), c = T(r, "className", 3, ""), l = ln().overlayTarget;
	var d = w(), p = b(d);
	t(p, () => cn, (e, n) => {
		n(e, {
			children: (e, n) => {
				var o = w(), d = b(o);
				t(d, () => z, (e, n) => {
					n(e, {
						delayDuration: 500,
						children: (e, n) => {
							var o = dr(), d = b(o);
							{
								let e = (e, t) => {
									let n = () => (t?.()).props, i = k(() => {
										let { onclick: e, ...t } = n();
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let t = k(() => `post-preview-replies-badge-button ${c()}`);
										V(e, m({
											type: "button",
											get class() {
												return _(t);
											},
											get ariaLabel() {
												return r.ariaLabel;
											},
											contentLayout: "icon",
											shape: "circle",
											get selected() {
												return r.selected;
											},
											onClick: (e) => {
												r.onClick(), typeof _(i).tooltipOnclick == "function" && _(i).tooltipOnclick(e);
											}
										}, () => _(i).restProps, {
											children: (e, t) => {
												var n = ur(), i = g(n, !0);
												y(() => u(i, r.count)), a(e, n);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								t(d, () => F, (t, n) => {
									n(t, {
										child: e,
										$$slots: { child: !0 }
									});
								});
							}
							var p = h(d, 2);
							t(p, () => an, (e, n) => {
								n(e, {
									get to() {
										return l;
									},
									children: (e, n) => {
										var r = w(), o = b(r);
										t(o, () => K, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													s();
													var n = f();
													y(() => u(n, i())), a(e, n);
												},
												$$slots: { default: !0 }
											});
										}), a(e, r);
									},
									$$slots: { default: !0 }
								});
							}), a(e, o);
						},
						$$slots: { default: !0 }
					});
				}), a(e, o);
			},
			$$slots: { default: !0 }
		});
	}), a(n, d), v();
}
function ni(e, t) {
	ti(e, {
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
var ri = i("<p class=\"zap-receipt-comment svelte-ccf03v\"> </p>"), ii = i("<div class=\"zap-receipt-indented svelte-ccf03v\"><!></div>"), ai = i("<div class=\"zap-receipt-summary svelte-ccf03v\"><div class=\"zap-receipt-row svelte-ccf03v\"><span class=\"zap-receipt-person svelte-ccf03v\"><!> <span class=\"zap-receipt-name svelte-ccf03v\"> </span></span> <!></div> <!> <!></div>"), oi = {
	hash: "svelte-ccf03v",
	code: "\n    /* Avatar, name and amount on one row (the name is shortened); the comment follows below, under the name. */.zap-receipt-summary.svelte-ccf03v {display:flex;flex-direction:column;gap:2px;min-width:0;padding-inline-start:6px;}.zap-receipt-row.svelte-ccf03v {display:flex;flex-wrap:nowrap;align-items:center;gap:8px;min-width:0;color:var(--btn-post-preview-action);--zap-receipt-icon-size: 20px;}.zap-receipt-person.svelte-ccf03v {display:inline-flex;flex:0 1 auto;align-items:center;gap:6px;min-width:0;}.zap-receipt-name.svelte-ccf03v {min-width:0;overflow:hidden;color:var(--text);font-weight:600;text-overflow:ellipsis;white-space:nowrap;}.zap-receipt-avatar {flex:0 0 auto;width:24px;height:24px;border-radius:var(--radius);overflow:hidden;}.zap-receipt-avatar-image,\n    .zap-receipt-avatar-fallback {width:100%;height:100%;object-fit:cover;}.zap-receipt-comment.svelte-ccf03v {margin:0;padding-inline-start:30px;color:var(--text);overflow-wrap:anywhere;white-space:pre-wrap;}.zap-receipt-indented.svelte-ccf03v {padding-inline-start:30px;}"
};
function si(t, n) {
	e(n, !0), o(t, oi);
	let r = T(n, "relayHints", 19, () => []), i = T(n, "showRecipient", 3, !0), s = T(n, "showComment", 3, !0), l = T(n, "verifySigner", 3, !0), f = k(() => W(n.event)), p = k(() => _(f) ? q.getReactiveEntry(_(f).senderPubkey)?.profile ?? null : null), m = k(() => _(f) ? q.getReactiveEntry(_(f).recipientPubkey)?.profile ?? null : null), x = k(() => l() ? H.status(n.event) : "unknown");
	O(() => {
		let e = _(f);
		if (!e) return;
		let t = {
			rxNostr: n.rxNostr,
			additionalRelays: r()
		};
		for (let n of i() ? [e.senderPubkey, e.recipientPubkey] : [e.senderPubkey]) q.getReactiveEntry(n) || q.getProfile(n, t).catch(() => null);
		l() && H.ensure(e.recipientPubkey, {
			rxNostr: n.rxNostr,
			relayHints: r()
		});
	});
	let S = k(() => _(f) ? de(_(p), _(f).senderPubkey) : "");
	var E = w(), D = b(E), j = (e) => {
		var t = ai(), r = C(t), o = C(r), l = C(o);
		{
			let e = k(() => _(p)?.displayName), t = k(() => _(p)?.name), n = k(() => _(p)?.picture ?? "");
			it(l, {
				get pubkeyHex() {
					return _(f).senderPubkey;
				},
				get displayName() {
					return _(e);
				},
				get name() {
					return _(t);
				},
				get src() {
					return _(n);
				},
				alt: "",
				rootClassName: "zap-receipt-avatar",
				imageClassName: "zap-receipt-avatar-image",
				fallbackClassName: "zap-receipt-avatar-fallback",
				fallbackAriaLabel: ""
			});
		}
		var v = h(l, 2), b = g(v, !0);
		c(o);
		var w = h(o, 2);
		{
			let e = k(() => i() ? de(_(m), _(f).recipientPubkey) : null);
			se(w, {
				get amountMsat() {
					return _(f).amountMsat;
				},
				get signerStatus() {
					return _(x);
				},
				get recipientName() {
					return _(e);
				}
			});
		}
		c(r);
		var T = h(r, 2), E = (e) => {
			var t = ri(), n = g(t, !0);
			y(() => u(n, _(f).comment)), a(e, t);
		}, D = k(() => s() && _(f).comment.trim());
		d(T, (e) => {
			_(D) && e(E);
		});
		var O = h(T, 2), j = (e) => {
			var t = ii(), n = C(t);
			B(n, { kind: "profileZap" }), c(t), a(e, t);
		};
		d(O, (e) => {
			_(f).targetEventId || e(j);
		}), c(t), y(() => {
			A(t, "data-zap-receipt-id", n.event.id), A(t, "data-zap-signer", _(x)), A(v, "title", _(S)), u(b, _(S));
		}), a(e, t);
	}, M = (e) => {
		B(e, { kind: "invalid" });
	};
	d(D, (e) => {
		_(f) ? e(j) : e(M, -1);
	}), a(t, E), v();
}
var ci = i("<li><!></li>"), li = i("<section class=\"post-preview-zaps-panel svelte-ckapgd\"><p class=\"post-preview-zaps-total svelte-ckapgd\"> <span class=\"post-preview-zaps-count svelte-ckapgd\"> </span></p> <ul class=\"post-preview-zaps-list svelte-ckapgd\"></ul></section>"), ui = {
	hash: "svelte-ckapgd",
	code: ".post-preview-zaps-panel.svelte-ckapgd {display:flex;flex-direction:column;gap:6px;min-width:0;padding:4px 1rem 8px;}.post-preview-zaps-total.svelte-ckapgd {display:flex;flex-wrap:wrap;gap:4px 8px;margin:0;color:var(--text);font-size:0.875rem;font-weight:600;}.post-preview-zaps-count.svelte-ckapgd {color:var(--text-muted);font-weight:400;}.post-preview-zaps-list.svelte-ckapgd {display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;}"
};
function di(t, n) {
	e(n, !0), o(t, ui);
	let r = () => E(L, "$_", i), [i, s] = x();
	var f = w(), p = b(f), m = (e) => {
		var t = li(), i = C(t), o = C(i), s = h(o), d = g(s, !0);
		c(i);
		var f = h(i, 2);
		l(f, 21, () => n.readModel.items, (e) => e.event.id, (e, t) => {
			var r = ci();
			si(C(r), {
				get event() {
					return _(t).event;
				},
				get rxNostr() {
					return n.rxNostr;
				},
				showRecipient: !1,
				verifySigner: !1
			}), c(r), a(e, r);
		}), c(f), c(t), y((e, n, r) => {
			A(t, "aria-label", e), u(o, `${n ?? ""} `), u(d, r);
		}, [
			() => r()("zap.receipt.detailsTitle"),
			() => r()("zap.receipt.total", { values: { amount: sn(n.readModel.totalMsat).toLocaleString() } }),
			() => r()("zap.receipt.count", { values: { count: n.readModel.count } })
		]), a(e, t);
	};
	d(p, (e) => {
		n.readModel.count > 0 && e(m);
	}), a(t, f), v(), s();
}
var ea = i("<span class=\"post-preview-zap-total svelte-1ex7g4h\" aria-hidden=\"true\"><span class=\"post-preview-zap-total-icon svg-icon svelte-1ex7g4h\"></span> <span class=\"post-preview-zap-total-amount svelte-1ex7g4h\"> </span></span>"), ta = i("<!> <!>", 1), na = {
	hash: "svelte-1ex7g4h",
	code: ".post-preview-zap-total-button {width:36px;min-width:36px;min-height:auto;padding:0;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(--post-history-preview-footer-surface, var(--dialog-bg));}.post-preview-zap-total.svelte-1ex7g4h {display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:0;line-height:1;}.post-preview-zap-total-icon.svelte-1ex7g4h {width:16px;height:16px;--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-preview-zap-total-amount.svelte-1ex7g4h {max-width:34px;overflow:hidden;font-size:0.625rem;font-weight:700;white-space:nowrap;}.post-preview-zap-total-button.selected {color:var(--text);}"
};
function ra(n, r) {
	e(r, !0), o(n, na);
	let i = () => E(L, "$_", l), [l, d] = x(), p = ln().overlayTarget, S = k(() => sn(r.totalMsat)), T = k(() => `${i()("zap.receipt.total", { values: { amount: _(S).toLocaleString() } })} (${i()("zap.receipt.count", { values: { count: r.count } })})`), D = k(() => i()(r.expanded ? "zap.receipt.hideDetails" : "zap.receipt.showDetails"));
	var O = w(), A = b(O);
	t(A, () => cn, (e, n) => {
		n(e, {
			children: (e, n) => {
				var i = w(), o = b(i);
				t(o, () => z, (e, n) => {
					n(e, {
						delayDuration: 500,
						children: (e, n) => {
							var i = ta(), o = b(i);
							{
								let e = (e, t) => {
									let n = () => (t?.()).props, i = k(() => {
										let { onclick: e, ...t } = n();
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let t = k(() => `${_(D)}: ${_(T)}`);
										V(e, m({
											type: "button",
											class: "post-preview-zap-total-button",
											get ariaLabel() {
												return _(t);
											},
											contentLayout: "icon",
											shape: "circle",
											get selected() {
												return r.expanded;
											},
											onClick: (e) => {
												r.onToggle(), typeof _(i).tooltipOnclick == "function" && _(i).tooltipOnclick(e);
											}
										}, () => _(i).restProps, {
											children: (e, t) => {
												var n = ea(), r = h(C(n), 2), i = g(r, !0);
												c(n), y((e) => u(i, e), [() => rn(_(S))]), a(e, n);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								t(o, () => F, (t, n) => {
									n(t, {
										child: e,
										$$slots: { child: !0 }
									});
								});
							}
							var l = h(o, 2);
							t(l, () => an, (e, n) => {
								n(e, {
									get to() {
										return p;
									},
									children: (e, n) => {
										var r = w(), i = b(r);
										t(i, () => K, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													s();
													var n = f();
													y(() => u(n, _(T))), a(e, n);
												},
												$$slots: { default: !0 }
											});
										}), a(e, r);
									},
									$$slots: { default: !0 }
								});
							}), a(e, i);
						},
						$$slots: { default: !0 }
					});
				}), a(e, i);
			},
			$$slots: { default: !0 }
		});
	}), a(n, O), v(), d();
}
function ia(e) {
	let t = e.rawEvent;
	return !t || typeof t != "object" || t.id !== e.eventId ? null : t;
}
function aa(e, t) {
	if (e === t) return !0;
	if (e.totalMsat !== t.totalMsat || e.count !== t.count || e.items.length !== t.items.length) return !1;
	for (let n = 0; n < e.items.length; n += 1) {
		let r = e.items[n], i = t.items[n];
		if (r.event.id !== i.event.id || r.event.sig !== i.event.sig || r.senderPubkey !== i.senderPubkey || r.amountMsat !== i.amountMsat || r.comment !== i.comment || r.createdAt !== i.createdAt) return !1;
	}
	return !0;
}
function oa(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
	for (let i of e) {
		if (n.has(i.eventId)) continue;
		let e = ia(i), a = e ? W(e) : null;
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
		i && aa(i, n) && r.set(e, i);
	}
	return r;
}
function sa(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.parentEventId);
		e ? e.push(n) : t.set(n.parentEventId, [n]);
	}
	return t;
}
function ca(e) {
	let t = e.repository ?? I, n = 0, r = "", i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = 0, s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = j(""), f = j(0), p = k(() => e.getShow() ? e.getOwnerPubkey() ?? "" : ""), m = k(() => _(p) ? Array.from(new Set(e.getTargets().filter((e) => e.pubkeyHex === _(p) && U(e.kind) && !!e.eventId).map((e) => e.eventId))).sort().join(",") : ""), h = k(() => _(m) !== "");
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
		let l = { stale: !1 }, u;
		s.add(l);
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
		let p = sa(u ?? []), m = !1;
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
		t && H.ensure(t, { rxNostr: S(() => e.getRxNostr?.()) });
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
		if (_(h)) return tn(b);
	}), O(() => () => {
		n += 1;
	});
	let x = k(() => {
		let e = _(p);
		return _(f), !e || _(d) !== e || c.size === 0 ? (u.size > 0 && (u = /* @__PURE__ */ new Map()), u) : u = oa(Array.from(c.values()).flat(), {
			recipientPubkey: e,
			isDisplayable: (e) => at(e),
			previousModels: u
		});
	});
	return { getReadModel(e) {
		return _(x).get(e) ?? null;
	} };
}
var Q = {
	status: "saved",
	savedParentEventIds: [],
	savedDirectReplyCount: 0,
	deletedEventIds: [],
	deletionConfirmationIncomplete: !1
};
function la(e) {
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
function ua(e, t) {
	return e.filter((e) => t.get(e.event.pubkey)?.has(e.event.id)).map((e) => e.event.id);
}
function $(e) {
	return {
		...e,
		status: "cancelled",
		savedParentEventIds: [],
		savedDirectReplyCount: 0
	};
}
var da = new class {
	deletionFetchService;
	deletionRequestsRepository;
	childInteractionsRepository;
	now;
	constructor(e = {}) {
		this.deletionFetchService = e.deletionFetchService ?? G, this.deletionRequestsRepository = e.deletionRequestsRepository ?? en, this.childInteractionsRepository = e.childInteractionsRepository ?? I, this.now = e.now ?? Date.now;
	}
	saveRepairDirectReplies(e, t) {
		let n = !0, r = null, i = () => n && t.isActive?.() !== !1;
		return {
			promise: (async () => {
				let n = la(t.items);
				if (n.length === 0) return Q;
				let a = await this.filterKnownDeletedDirectReplies(n), o = a.deletedEventIds;
				if (!i()) return $({
					...Q,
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
					if (r = null, !i() || n.status === "cancelled") return $({
						...Q,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c || n.status !== "success"
					});
					if (c = n.status !== "success", n.events.length > 0 && await this.deletionRequestsRepository.upsertValidDeletionRequests({
						targetEvents: s.map((e) => e.event),
						deletionEvents: n.events,
						fetchedAt: n.fetchedAt
					}), !i()) return $({
						...Q,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c
					});
					let a = await this.filterKnownDeletedDirectReplies(s);
					s = a.visibleItems, o = Array.from(/* @__PURE__ */ new Set([...o, ...a.deletedEventIds]));
				}
				if (!i()) return $({
					...Q,
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				});
				let l = await this.saveVisibleDirectReplies(s, t.fetchedAt ?? this.now(), i, t.expectedChildGeneration);
				return i() ? {
					...l,
					status: "saved",
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				} : $({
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
		let t = ua(e, await this.deletionRequestsRepository.getDeletedTargets(e.map((e) => ({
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
		await nn(this.childInteractionsRepository, e);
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
}(), eo = [
	"reply",
	"reaction",
	"quote"
];
function to(e) {
	return Array.from(new Set((e ?? eo).filter((e) => e === "reply" || e === "reaction" || e === "quote")));
}
function no(e, t) {
	let n = to(t.relationKinds);
	return {
		source: e,
		relationKinds: n,
		parentEventIds: Array.from(new Set(t.savedParentEventIds)),
		shouldRefreshQuotePreviews: n.includes("quote") && t.quoteRepairApplied
	};
}
var ro = 6e3, io = 8, ao = eo, oo = {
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
function so() {
	let e = Math.random().toString(36).slice(2, 10);
	return `post-history-visible-relation-repair-${Date.now().toString(36)}-${e}`;
}
function co(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) if ([
		1,
		42,
		1111
	].includes(r.kind) && r.pubkeyHex === e && r.eventId && !n.has(r.eventId) && (n.set(r.eventId, r), n.size >= 150)) break;
	return Array.from(n.values());
}
function lo(e, t) {
	return t.includeDirectReplies ? [
		1,
		42,
		1111
	].flatMap((t) => Y(e.filter((e) => e.kind === t), 30).map((e) => ({
		posts: e,
		depth: 0
	}))) : Y(e, 30).map((e) => ({
		posts: e,
		depth: 0
	}));
}
function uo(e) {
	return Array.from(e.values()).map((e) => ({
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : t.event.created_at - e.event.created_at);
}
var es = new class {
	directReplySaveService;
	childInteractionsRepository;
	quoteVisibleRangeRepairExecutor;
	console;
	setTimeoutFn;
	clearTimeoutFn;
	now;
	constructor(e = {}) {
		this.directReplySaveService = e.directReplySaveService ?? da, this.childInteractionsRepository = e.childInteractionsRepository ?? I, this.quoteVisibleRangeRepairExecutor = e.quoteVisibleRangeRepairExecutor, this.console = e.console ?? (globalThis.console === void 0 ? {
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
				relayHints: X.sanitizeExternalRelayUrls([...t?.relayHints ?? [], ...e.relayHints])
			});
		}
		let o = Array.from(a.values()).slice(0, 150), s = o.map((e) => e.eventId), c = nt(ut);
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
		let n = to(t.relationKinds ?? ao), r = this.repairVisibleRangeChildInteractionsInternal(e, t, {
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
		let r = !0, i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = () => r && t.isActive?.() !== !1, s = co(t.ownerPubkeyHex, t.visiblePosts), c = s.map((e) => e.eventId), l = nt(ut);
		return {
			promise: (async () => {
				if (s.length === 0) return {
					...oo,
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
							y.status !== "success" && !b && (h = !0), y.requiresFallback && (p += 1, _.depth === 0 ? c.push(...Y(_.posts, 10).map((e) => ({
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
				}, _ = await g(lo(s, n));
				if (o() && _.length > 0 && await g(_), !o()) return {
					...oo,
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
			let t = te({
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
			let t = dn(e.event).parentId, r = t ? n.get(t) : null;
			return !t || !r || !ot({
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
			if (!P(e.event.kind)) return [];
			let t = rt(e.event).reference, r = t ? n.get(t.eventId) : void 0;
			return !t || !r || !oe(t, r) || e.event.id === t.eventId ? [] : [{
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
		let { destinationRelayUrls: i, coverageRelayUrls: a } = this.resolveRelayPlan(t, n), o = t.map((e) => e.eventId), s = so(), c = `${s}:0`, l = et(s), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = 0, _ = !1, v, y, b, x, S, C, w = () => {
			v?.unsubscribe?.(), v = void 0, y?.unsubscribe?.(), y = void 0, b?.unsubscribe?.(), b = void 0, x?.unsubscribe?.(), x = void 0;
		}, T = (e) => {
			let t = uo(u), n = new Set(Array.from(d.entries()).filter(([, e]) => e >= 250).map(([e]) => e)), r = a.some((e) => n.has(e)), o = a.length > 0 && a.every((e) => f.has(e));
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
				C = a, S = new lt(ro, (e) => a(e === "cancelled" ? "cancelled" : e === "timeout" ? "timeout" : "complete"), {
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
					} }), v = dt(e, l, { on: i.length > 0 ? { relays: i } : { defaultReadRelays: !0 } }).subscribe({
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
						...r.includeReactions && t.some((e) => U(e.kind)) ? [tt] : []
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
		i ? un(i.event, r) ? n && i.relayUrls.add(n) : this.console.warn("post_history_visible_child_interaction_repair_packet_conflict") : e.set(r.id, {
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
		let n = X.sanitizeExternalRelayUrls(typeof e == "string" ? [e] : [], { limit: 1 })[0] ?? null;
		return n && t.includes(n) ? n : null;
	}
	resolveRelayPlan(e, t) {
		let n = this.collectParentRelayHints(e), r = N(n, io);
		if (r !== null) return {
			destinationRelayUrls: r,
			coverageRelayUrls: ce()
		};
		let i = t ? X.sanitizeExternalRelayUrls(X.extractReadRelays(t)) : [], a = t ? X.sanitizeExternalRelayUrls(X.extractWriteRelays(t)) : [], o = X.sanitizeExternalRelayUrls(ae), s = i.length > 0 ? i : a.length > 0 ? a : o, c = i.length > 0 ? a.filter((e) => !s.includes(e)) : [], l = X.sanitizeExternalRelayUrls(n, { limit: io });
		return {
			coverageRelayUrls: s,
			destinationRelayUrls: X.sanitizeExternalRelayUrls([
				...s,
				...c,
				...l
			])
		};
	}
}();
function ts(e) {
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
	return O(() => {
		if (e.getShow() && typeof window < "u") return window.addEventListener("online", f), document.addEventListener("visibilitychange", p), () => {
			window.removeEventListener("online", f), document.removeEventListener("visibilitychange", p);
		};
	}), D(() => {
		a += 1, l?.cancel(), typeof window < "u" && (window.removeEventListener("online", f), document.removeEventListener("visibilitychange", p)), d();
	}), O(() => {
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
			let a = await J.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => J.getReactionRecords(e, S.get(e))))).flat();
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
			let g = await st({
				source: u,
				parentEventIds: w,
				rxNostr: p,
				relayConfig: m,
				isActive: x
			});
			if (!x()) return;
			if (g.deletedReactionEventIds.length > 0) {
				let e = await J.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => J.getReactionRecords(e, S.get(e))))).flat();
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
			b = es.repairRelatedCardReactions(p, {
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
			let A = await J.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => J.getReactionRecords(e, S.get(e))))).flat();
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
			let j = await st({
				source: u,
				parentEventIds: w,
				rxNostr: p,
				relayConfig: m,
				isActive: x
			});
			if (x() && j.deletedReactionEventIds.length > 0) {
				let e = await J.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => J.getReactionRecords(e, S.get(e))))).flat();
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
	}), {
		getReadModel: function(e) {
			return _(r)[e] ? er(_(t)[e] ?? [], _(n)) : null;
		},
		isLoaded: function(e) {
			return !!_(r)[e];
		},
		refreshCachedReactions: async function(i) {
			let o = a, s = e.getPubkeyHex(), c = e.getRxNostr(), l = e.getTargets().filter((e) => i.includes(e.eventId)), u = await Promise.all(l.map((e) => J.getReactionRecords(e.eventId, e)));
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
		},
		suspend: function() {
			a++, l?.cancel(), l = null, s.clear();
		}
	};
}
function ns() {
	let e = j(p({})), t = j(!1), n = j(null);
	function r() {
		Object.keys(_(e)).length > 0 && M(e, {}, !0);
	}
	function i(e) {
		M(t, e, !0), e || M(n, null);
	}
	function a() {
		M(t, !1), M(n, null);
	}
	return {
		get deleteConfirmOpen() {
			return _(t);
		},
		get deleteTargetPost() {
			return _(n);
		},
		isPostMenuOpen: function(t) {
			return _(e)[t] ?? !1;
		},
		setPostMenuOpen: function(t, n) {
			M(e, {
				..._(e),
				[t]: n
			}, !0);
		},
		closeAllPostItemMenus: r,
		setDeleteConfirmOpen: i,
		openDeleteConfirm: function(e) {
			r(), M(n, e, !0), M(t, !0);
		},
		cancelDeleteConfirm: function() {
			i(!1);
		},
		clearDeleteTarget: function() {
			M(n, null);
		},
		resetDeleteConfirmation: a,
		reset: function() {
			M(e, {}, !0), a();
		}
	};
}
export { no as a, di as c, ti as d, lr as f, eo as i, si as l, ts as n, ca as o, cr as p, es as r, ra as s, ns as t, ni as u };

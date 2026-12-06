import { Ct as e, Dt as t, F as n, Ft as r, I as i, J as a, K as o, M as s, Nt as c, Ot as l, Pt as u, U as d, V as f, Z as p, a as m, bt as h, ft as g, gt as _, ht as v, it as y, lt as b, mt as x, o as S, ot as C, pt as w, q as T, r as E, s as D, t as O, ut as k, vt as A, x as j } from "./index-client-CqCiFHFs.js";
import { n as M } from "./appRuntimeEnvironment-COhOGhyf.js";
import { i as N, n as P } from "./relayConfigUtils-DCjtcA7g.js";
import { o as F, u as I } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as ee } from "./create-id-Cd4xXLEB.js";
import { n as L } from "./ehagakiDb-DHlqLBrT.js";
import { n as R } from "./operation-BvvVb9hz.js";
import { $ as z, ut as te, v as ne } from "./postHistoryRepository-D93c3Ew3.js";
import { a as B, r as V } from "./hostRelayRuntime-IBhotscs.js";
import { i as H } from "./query-ek3--mC4.js";
import { r as re } from "./postHistoryContextFetchService-BKdKpORB.js";
import { t as U } from "./Button-CTMIHhRx.js";
import { A as ie, B as ae, D as oe, E as se, I as W, J as G, U as K, X as ce, Y as le, Z as ue, k as de, r as q, w as fe } from "./usePostHistoryEmojiState.svelte-BVrk1YhL.js";
import { t as pe } from "./portal-DeRSweR5.js";
import { t as J } from "./arrayUtils-CT1ivIuu.js";
import { c as me, o as he, s as ge } from "./postReactionUtils-DKBpASf4.js";
import { c as _e, f as ve, y as ye } from "./App-DLNzR2tf.js";
import { h as be, u as xe } from "./postBroadcastService-Chf9wsod.js";
var Se = a("<p> </p>"), Ce = a("<div class=\"repost-target-label svelte-1l68xot\"> </div>"), we = a("<div class=\"repost-channel-row svelte-1l68xot\"><span> </span> <strong> </strong></div>"), Y = a("<!> <!>", 1), Te = a("<p role=\"status\"> </p> <!>", 1), Ee = a("<div class=\"post-history-repost svelte-1l68xot\"><div class=\"post-history-repost-label svelte-1l68xot\"><span class=\"post-history-repost-title svelte-1l68xot\"><!> <span class=\"post-history-repost-icon svg-icon svelte-1l68xot\" aria-hidden=\"true\"></span> <span> </span></span> <!></div> <!> <!></div>"), De = {
	hash: "svelte-1l68xot",
	code: ".post-history-repost.svelte-1l68xot {min-width:0;}.repost-target-label.svelte-1l68xot {padding:4px 6px;color:var(--text-muted);}.repost-channel-row.svelte-1l68xot {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.post-history-repost-label.svelte-1l68xot {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.post-history-repost-title.svelte-1l68xot {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.post-history-repost-icon.svelte-1l68xot {--icon-size: 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-7265706f73742e737667);}.post-history-repost-label .post-history-menu-trigger {inline-size:28px;block-size:28px;min-inline-size:28px;min-block-size:28px;flex:0 0 28px;padding:0;}"
};
function Oe(n, a) {
	l(a, !0), s(n, De);
	let m = () => D(ee, "$_", h), [h, _] = S(), C = E(a, "channelText", 3, null), O = E(a, "targetLabel", 3, null), k = E(a, "scrollRoot", 3, null), A = E(a, "emojiLoadStateByUrl", 19, () => ({})), M = E(a, "emojiImageMetaByUrl", 19, () => ({})), N = e(() => a.preview.event ? ne(a.preview.event, a.preview.relayHints) : null), P = e(() => a.preview.status === "deleted" ? "repost.targetDeleted" : a.preview.status === "unsupported-target-kind" ? "repost.targetUnsupported" : a.preview.status === "unsupported-reference" ? "repost.referenceUnsupported" : a.preview.status === "invalid-reference" || a.preview.status === "invalid-target" || a.preview.status === "outer-target-kind-mismatch" ? "repost.targetInvalid" : a.preview.status === "loading" ? "repost.targetLoading" : "repost.targetMissing");
	var F = Ee(), I = g(F), L = g(I), R = g(L);
	i(R, () => a.author ?? r);
	var z = v(R, 4), te = x(z, !0);
	u(L);
	var B = v(L, 2), V = (e) => {
		var t = T(), n = w(t);
		i(n, () => a.menu ?? r, () => a.post, () => `repost-outer:${a.post.eventId}`), o(e, t);
	};
	f(B, (e) => {
		a.post.deletedAt !== void 0 && e(V);
	}), u(I);
	var H = v(I, 2), re = (e) => {
		var t = Se(), n = x(t, !0);
		b((e) => d(n, e), [() => m()("postHistory.deleted")]), o(e, t);
	}, ie = (e) => {
		var t = Y(), n = w(t);
		se(n, {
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
				return k();
			},
			get onImageOpen() {
				return a.onImageOpen;
			},
			get emojiLoadStateByUrl() {
				return A();
			},
			get emojiImageMetaByUrl() {
				return M();
			},
			topActions: (e) => {
				var t = Y(), n = w(t), r = (e) => {
					var t = Ce(), n = x(t, !0);
					b(() => d(n, O())), o(e, t);
				};
				f(n, (e) => {
					O() && e(r);
				});
				var i = v(n, 2), a = (e) => {
					var t = we(), n = g(t), r = x(n, !0), i = v(n, 2), a = x(i, !0);
					u(t), b((e) => {
						d(r, e), d(a, C());
					}, [() => m()("postHistory.channel")]), o(e, t);
				};
				f(i, (e) => {
					C() && e(a);
				}), o(e, t);
			},
			footerActions: (e) => {
				be(e, {
					get post() {
						return y(N);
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
					reactionExtras: (e) => {
						var t = T(), n = w(t);
						i(n, () => a.reactionExtras ?? r, () => y(N)), o(e, t);
					},
					$$slots: { reactionExtras: !0 }
				});
			},
			footerDetails: (e) => {
				var t = T(), n = w(t);
				i(n, () => a.reactionDetails ?? r, () => y(N)), o(e, t);
			},
			footerMenu: (e) => {
				var t = T(), n = w(t);
				i(n, () => a.menu ?? r, () => y(N), () => `repost-target:${a.post.eventId}:${y(N).eventId}`), o(e, t);
			},
			afterContent: (e) => {
				var t = T(), n = w(t);
				i(n, () => a.targetQuotes ?? r, () => y(N)), o(e, t);
			},
			$$slots: {
				topActions: !0,
				footerActions: !0,
				footerDetails: !0,
				footerMenu: !0,
				afterContent: !0
			}
		});
		var s = v(n, 2), l = (e) => {
			var t = Te(), n = w(t), r = x(n, !0), i = v(n, 2);
			U(i, {
				get onClick() {
					return a.onRetry;
				},
				children: (e, t) => {
					c();
					var n = p();
					b((e) => d(n, e), [() => m()("repost.retrySave")]), o(e, n);
				},
				$$slots: { default: !0 }
			}), b((e) => d(r, e), [() => m()("repost.targetSaveFailed")]), o(e, t);
		};
		f(s, (e) => {
			"saveFailed" in a.preview && a.preview.saveFailed && e(l);
		}), o(e, t);
	}, W = (e) => {
		var t = Te(), n = w(t), r = x(n, !0), i = v(n, 2), s = (e) => {
			U(e, {
				get onClick() {
					return a.onRetry;
				},
				children: (e, t) => {
					c();
					var n = p();
					b((e) => d(n, e), [() => m()("postHistory.contextRetry")]), o(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		f(i, (e) => {
			(a.preview.status === "not-found" || a.preview.status === "error" || a.preview.status === "invalid-target") && e(s);
		}), b((e) => d(r, e), [() => m()(y(P))]), o(e, t);
	};
	f(H, (e) => {
		a.post.deletedAt === void 0 ? a.preview.status === "resolved" && a.preview.event && y(N) ? e(ie, 1) : e(W, -1) : e(re);
	});
	var G = v(H, 2), K = (t) => {
		var n = Y(), s = w(n);
		{
			let t = (e) => {
				be(e, {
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
					reactionExtras: (e) => {
						var t = T(), n = w(t);
						i(n, () => a.reactionExtras ?? r, () => a.post), o(e, t);
					},
					$$slots: { reactionExtras: !0 }
				});
			}, n = (e) => {
				var t = T(), n = w(t), s = (e) => {
					var t = T(), n = w(t);
					i(n, () => a.footerMenu, () => a.post), o(e, t);
				}, c = (e) => {
					var t = T(), n = w(t);
					i(n, () => a.menu ?? r, () => a.post, () => `repost-outer:${a.post.eventId}`), o(e, t);
				};
				f(n, (e) => {
					a.footerMenu ? e(s) : e(c, -1);
				}), o(e, t);
			}, c = e(() => ae(a.post.postedAt));
			oe(s, {
				get formattedDate() {
					return y(c);
				},
				actions: t,
				trailing: n,
				$$slots: {
					actions: !0,
					trailing: !0
				}
			});
		}
		var c = v(s, 2);
		i(c, () => a.reactionDetails ?? r, () => a.post), o(t, n);
	};
	f(G, (e) => {
		a.post.deletedAt === void 0 && (a.onReplyPost || a.onQuotePost || a.onReactionPost || a.footerMenu || a.menu) && e(K);
	}), u(F), b((e) => {
		j(F, "data-repost-event-id", a.post.eventId), d(te, e);
	}, [() => m()("repost.entry")]), o(n, F), t(), _();
}
function ke({ getShow: e, getSessionOpen: t = e, getPosts: n, getRxNostr: r, getRelayConfig: i, getIsSearchMode: a }) {
	let o = h(_({})), s = 0, c = [];
	function l() {
		c = [];
	}
	function u() {
		s++, c.forEach((e) => e.release()), l();
	}
	function d() {
		u(), A(o, {}, !0);
	}
	function f(e, t) {
		if (e.kind !== 42) return null;
		if (!e.channelEventId) return t("postHistory.channelUnknown");
		let n = y(o)[e.channelEventId];
		return !n || n.status === "loading" ? t("postHistory.channelLoading") : n.status === "resolved" && n.name ? n.name : t("postHistory.channelUnknown");
	}
	return k(() => {
		t() || C(d);
	}), k(() => {
		if (e()) return () => {
			u();
		};
	}), k(() => {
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
			let n = P.sanitizeExternalRelayUrls(t.filter((t) => t.channelEventId === e).flatMap((e) => W(e, null)), { limit: 8 });
			return ye.resolveInternal({
				eventId: e,
				relayHints: n
			}, p, i());
		});
		c = m, A(o, {
			...C(() => y(o)),
			...Object.fromEntries(d.map((e) => [e, {
				status: "loading",
				name: null
			}]))
		}, !0), Promise.all(m.map((e) => e.cacheReady)).then((t) => {
			e() && f === s && A(o, {
				...y(o),
				...Object.fromEntries(t.map((e) => [e.context.eventId, K(e.cache, !!p)]))
			}, !0);
		}).catch((e) => {
			console.error("チャンネル表示のキャッシュ解決に失敗しました:", e);
		}), Promise.all(m.map((e) => e.refresh)).then((t) => {
			e() && f === s && (l(), A(o, {
				...y(o),
				...Object.fromEntries(t.map((e) => [e.snapshot.context.eventId, {
					status: e.snapshot.context.name ? "resolved" : "failed",
					name: e.snapshot.context.name
				}]))
			}, !0));
		}).catch((e) => {
			f === s && l(), console.error("チャンネル表示のバックグラウンド解決に失敗しました:", e);
		});
	}), O(() => {
		u();
	}), {
		getChannelText: f,
		cancelCurrentChannelResolution: u
	};
}
var Ae = a("<span class=\"post-preview-replies-badge svelte-11vk23d\" aria-hidden=\"true\"> </span>"), je = a("<!> <!>", 1), Me = {
	hash: "svelte-11vk23d",
	code: ".post-preview-replies-badge-button {width:36px;min-width:36px;min-height:auto;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));background-color:var(\n            --post-history-preview-footer-surface,\n            var(--dialog-bg)\n        );}.post-preview-replies-badge.svelte-11vk23d {display:inline-flex;align-items:center;justify-content:center;aspect-ratio:1;width:20px;height:20px;border-radius:999px;background:var(--btn-post-preview-action);color:var(--post-history-preview-footer-surface, var(--dialog-bg));font-size:0.6875rem;font-weight:700;line-height:20px;text-align:center;}\n            .post-preview-replies-badge-button.selected\n                .post-preview-replies-badge\n         {background-color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {\n                .post-preview-replies-badge-button:hover:not(:disabled)\n                    .post-preview-replies-badge\n             {background-color:var(--text);}\n    }"
};
function Ne(r, i) {
	l(i, !0), s(r, Me);
	let a = E(i, "tooltipContent", 19, () => i.ariaLabel), u = E(i, "className", 3, ""), f = M().overlayTarget;
	var h = T(), g = w(h);
	n(g, () => G, (t, r) => {
		r(t, {
			children: (t, r) => {
				var s = T(), l = w(s);
				n(l, () => ue, (t, r) => {
					r(t, {
						delayDuration: 500,
						children: (t, r) => {
							var s = je(), l = w(s);
							{
								let t = (t, n) => {
									let r = () => (n?.()).props, a = e(() => {
										let { onclick: e, ...t } = r();
										return {
											tooltipOnclick: e,
											restProps: t
										};
									});
									{
										let n = e(() => `post-preview-replies-badge-button ${u()}`);
										U(t, m({
											type: "button",
											get class() {
												return y(n);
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
												i.onClick(), typeof y(a).tooltipOnclick == "function" && y(a).tooltipOnclick(e);
											}
										}, () => y(a).restProps, {
											children: (e, t) => {
												var n = Ae(), r = x(n, !0);
												b(() => d(r, i.count)), o(e, n);
											},
											$$slots: { default: !0 }
										}));
									}
								};
								n(l, () => le, (e, n) => {
									n(e, {
										child: t,
										$$slots: { child: !0 }
									});
								});
							}
							var h = v(l, 2);
							n(h, () => pe, (e, t) => {
								t(e, {
									get to() {
										return f;
									},
									children: (e, t) => {
										var r = T(), i = w(r);
										n(i, () => ce, (e, t) => {
											t(e, {
												sideOffset: 8,
												class: "tooltip-content post-preview-tooltip-content",
												children: (e, t) => {
													c();
													var n = p();
													b(() => d(n, a())), o(e, n);
												},
												$$slots: { default: !0 }
											});
										}), o(e, r);
									},
									$$slots: { default: !0 }
								});
							}), o(t, s);
						},
						$$slots: { default: !0 }
					});
				}), o(t, s);
			},
			$$slots: { default: !0 }
		});
	}), o(r, h), t();
}
function Pe(e, t) {
	Ne(e, {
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
var X = {
	status: "saved",
	savedParentEventIds: [],
	savedDirectReplyCount: 0,
	deletedEventIds: [],
	deletionConfirmationIncomplete: !1
};
function Fe(e) {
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
function Ie(e, t) {
	return e.filter((e) => t.get(e.event.pubkey)?.has(e.event.id)).map((e) => e.event.id);
}
function Z(e) {
	return {
		...e,
		status: "cancelled",
		savedParentEventIds: [],
		savedDirectReplyCount: 0
	};
}
var Le = new class {
	deletionFetchService;
	deletionRequestsRepository;
	childInteractionsRepository;
	now;
	constructor(e = {}) {
		this.deletionFetchService = e.deletionFetchService ?? fe, this.deletionRequestsRepository = e.deletionRequestsRepository ?? re, this.childInteractionsRepository = e.childInteractionsRepository ?? he, this.now = e.now ?? Date.now;
	}
	saveRepairDirectReplies(e, t) {
		let n = !0, r = null, i = () => n && t.isActive?.() !== !1;
		return {
			promise: (async () => {
				let n = Fe(t.items);
				if (n.length === 0) return X;
				let a = await this.filterKnownDeletedDirectReplies(n), o = a.deletedEventIds;
				if (!i()) return Z({
					...X,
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
					if (r = null, !i() || n.status === "cancelled") return Z({
						...X,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c || n.status !== "success"
					});
					if (c = n.status !== "success", n.events.length > 0 && await this.deletionRequestsRepository.upsertValidDeletionRequests({
						targetEvents: s.map((e) => e.event),
						deletionEvents: n.events,
						fetchedAt: n.fetchedAt
					}), !i()) return Z({
						...X,
						deletedEventIds: o,
						deletionConfirmationIncomplete: c
					});
					let a = await this.filterKnownDeletedDirectReplies(s);
					s = a.visibleItems, o = Array.from(/* @__PURE__ */ new Set([...o, ...a.deletedEventIds]));
				}
				if (!i()) return Z({
					...X,
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				});
				let l = await this.saveVisibleDirectReplies(s, t.fetchedAt ?? this.now(), i, t.expectedChildGeneration);
				return i() ? {
					...l,
					status: "saved",
					deletedEventIds: o,
					deletionConfirmationIncomplete: c
				} : Z({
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
		let t = Ie(e, await this.deletionRequestsRepository.getDeletedTargets(e.map((e) => ({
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
		await ve(this.childInteractionsRepository, e);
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
}(), Q = [
	"reply",
	"reaction",
	"quote"
];
function Re(e) {
	let t = e ?? Q;
	return Array.from(new Set(t.filter((e) => e === "reply" || e === "reaction" || e === "quote")));
}
function ze(e, t) {
	let n = Re(t.relationKinds);
	return {
		source: e,
		relationKinds: n,
		parentEventIds: Array.from(new Set(t.savedParentEventIds)),
		shouldRefreshQuotePreviews: n.includes("quote") && t.quoteRepairApplied
	};
}
var Be = 6e3, Ve = 8, He = Q, Ue = {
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
function We() {
	let e = Math.random().toString(36).slice(2, 10);
	return `post-history-visible-relation-repair-${Date.now().toString(36)}-${e}`;
}
function Ge(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) if ([
		1,
		42,
		1111
	].includes(r.kind) && r.pubkeyHex === e && r.eventId && !n.has(r.eventId) && (n.set(r.eventId, r), n.size >= 150)) break;
	return Array.from(n.values());
}
function Ke(e, t) {
	return t.includeDirectReplies ? [
		1,
		42,
		1111
	].flatMap((t) => J(e.filter((e) => e.kind === t), 30).map((e) => ({
		posts: e,
		depth: 0
	}))) : J(e, 30).map((e) => ({
		posts: e,
		depth: 0
	}));
}
function qe(e) {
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
		this.directReplySaveService = e.directReplySaveService ?? Le, this.childInteractionsRepository = e.childInteractionsRepository ?? he, this.quoteVisibleRangeRepairExecutor = e.quoteVisibleRangeRepairExecutor, this.console = e.console ?? (globalThis.console === void 0 ? {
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
		let o = Array.from(a.values()).slice(0, 150), s = o.map((e) => e.eventId), c = z(L);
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
		let n = Re(t.relationKinds ?? He), r = this.repairVisibleRangeChildInteractionsInternal(e, t, {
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
		let r = !0, i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = () => r && t.isActive?.() !== !1, s = Ge(t.ownerPubkeyHex, t.visiblePosts), c = s.map((e) => e.eventId), l = z(L);
		return {
			promise: (async () => {
				if (s.length === 0) return {
					...Ue,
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
							y.status !== "success" && !b && (h = !0), y.requiresFallback && (p += 1, _.depth === 0 ? c.push(...J(_.posts, 10).map((e) => ({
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
				}, _ = await g(Ke(s, n));
				if (o() && _.length > 0 && await g(_), !o()) return {
					...Ue,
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
			let t = de({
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
			return !t || !r || !ie({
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
			if (e.event.kind !== 7) return [];
			let t = me(e.event).reference, r = t ? n.get(t.eventId) : void 0;
			return !t || !r || !ge(t, r) || e.event.id === t.eventId ? [] : [{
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
		let { destinationRelayUrls: i, coverageRelayUrls: a } = this.resolveRelayPlan(t, n), o = t.map((e) => e.eventId), s = We(), c = `${s}:0`, l = H(s), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = 0, _ = !1, v, y, b, x, S, C, w = () => {
			v?.unsubscribe?.(), v = void 0, y?.unsubscribe?.(), y = void 0, b?.unsubscribe?.(), b = void 0, x?.unsubscribe?.(), x = void 0;
		}, T = (e) => {
			let t = qe(u), n = new Set(Array.from(d.entries()).filter(([, e]) => e >= 250).map(([e]) => e)), r = a.some((e) => n.has(e)), o = a.length > 0 && a.every((e) => f.has(e));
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
				C = a, S = new R(Be, (e) => a(e === "cancelled" ? "cancelled" : e === "timeout" ? "timeout" : "complete"), {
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
					} }), v = te(e, l, { on: i.length > 0 ? { relays: i } : { defaultReadRelays: !0 } }).subscribe({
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
					let n = r.includeDirectReplies ? t.flatMap((e) => e.kind === 1 ? [1, 1111] : e.kind === 42 ? [42] : e.kind === 1111 ? [1111] : []) : [], s = Array.from(/* @__PURE__ */ new Set([...n, ...r.includeReactions ? [7] : []])).sort((e, t) => e - t);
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
			1111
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
		let n = this.collectParentRelayHints(e), r = B(n, Ve);
		if (r !== null) return {
			destinationRelayUrls: r,
			coverageRelayUrls: V()
		};
		let i = t ? P.sanitizeExternalRelayUrls(P.extractReadRelays(t)) : [], a = t ? P.sanitizeExternalRelayUrls(P.extractWriteRelays(t)) : [], o = P.sanitizeExternalRelayUrls(N), s = i.length > 0 ? i : a.length > 0 ? a : o, c = i.length > 0 ? a.filter((e) => !s.includes(e)) : [], l = P.sanitizeExternalRelayUrls(n, { limit: Ve });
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
function Je(e) {
	let t = h({}), n = h({}), r = h({}), i = h(0), a = 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), l = null, u = e.source ?? "related-card-display", d = e.profileSync.subscribe((t, r) => {
		e.getShow() && A(n, {
			...y(n),
			[t]: r
		});
	}), f = () => {
		A(i, y(i) + 1);
	}, p = () => {
		document.visibilityState === "visible" && A(i, y(i) + 1);
	};
	k(() => {
		if (e.getShow() && typeof window < "u") return window.addEventListener("online", f), document.addEventListener("visibilitychange", p), () => {
			window.removeEventListener("online", f), document.removeEventListener("visibilitychange", p);
		};
	}), O(() => {
		a += 1, l?.cancel(), typeof window < "u" && (window.removeEventListener("online", f), document.removeEventListener("visibilitychange", p)), d();
	});
	function m(e) {
		return y(r)[e] ? xe(y(t)[e] ?? [], y(n)) : null;
	}
	function g(e) {
		return !!y(r)[e];
	}
	k(() => {
		let d = e.getShow(), f = e.getPubkeyHex() ?? "", p = e.getRxNostr(), m = e.getRelayConfig(), h = e.getTargets(), g = y(i);
		if (!d) {
			a += 1, l?.cancel(), l = null, s.clear(), (e.getSessionOpen ?? e.getShow)() || (o.clear(), c.clear(), A(t, {}), A(r, {}));
			return;
		}
		let _ = ++a, v = !0, b = null, x = () => v && _ === a && e.getShow() && (e.getPubkeyHex() ?? "") === f && e.getRxNostr() === p, S = /* @__PURE__ */ new Map();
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
			let a = await q.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => q.getReactionRecords(e, S.get(e))))).flat();
			if (!x()) return;
			let d = {};
			for (let e of w) d[e] = a.filter((t) => t.parentEventId === e);
			A(t, {
				...y(t),
				...d
			}), A(r, {
				...y(r),
				...Object.fromEntries(w.map((e) => [e, !0]))
			});
			let h = null;
			for (let t of a) {
				let r = e.profileSync.ensureProfile(t.authorPubkey, t.relayUrls);
				r && y(n)[t.authorPubkey] !== r && (h ??= {}, h[t.authorPubkey] = r);
			}
			if (h && A(n, {
				...y(n),
				...h
			}), !p || w.length === 0) return;
			let g = await _e({
				source: u,
				parentEventIds: w,
				rxNostr: p,
				relayConfig: m,
				isActive: x
			});
			if (!x()) return;
			if (g.deletedReactionEventIds.length > 0) {
				let e = await q.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => q.getReactionRecords(e, S.get(e))))).flat();
				if (!x()) return;
				let n = {};
				for (let t of w) n[t] = e.filter((e) => e.parentEventId === t);
				A(t, {
					...y(t),
					...n
				});
			}
			let _ = C.filter((e) => !o.has(E(e)) && !s.has(e.eventId));
			if (!_.length) return;
			_.forEach((e) => s.add(e.eventId));
			let v = new Map(_.map((e) => [e.eventId, D(e)]));
			b = $.repairRelatedCardReactions(p, {
				targets: _,
				relayConfig: m,
				isActive: x
			}), l = b;
			let T = await b.promise.catch(() => ({
				status: "partial",
				targetEventIds: _.map((e) => e.eventId)
			}));
			l === b && (l = null), b = null, _.forEach((e) => s.delete(e.eventId));
			let O = e.getShow() && (e.getPubkeyHex() ?? "") === f && e.getRxNostr() === p, k = _.some((e) => {
				let t = c.get(e.eventId);
				return t !== void 0 && (T.status === "cancelled" || t !== v.get(e.eventId));
			});
			if (O && k && A(i, y(i) + 1), !x() || T.status === "cancelled") return;
			if (T.status === "success") {
				let e = new Set(T.targetEventIds);
				_.filter((t) => e.has(t.eventId)).forEach((e) => o.add(E(e)));
			}
			let j = await q.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => q.getReactionRecords(e, S.get(e))))).flat();
			if (!x()) return;
			for (let e of w) d[e] = j.filter((t) => t.parentEventId === e);
			A(t, {
				...y(t),
				...d
			});
			for (let t of j) {
				let r = e.profileSync.ensureProfile(t.authorPubkey, t.relayUrls);
				r && A(n, {
					...y(n),
					[t.authorPubkey]: r
				});
			}
			let M = await _e({
				source: u,
				parentEventIds: w,
				rxNostr: p,
				relayConfig: m,
				isActive: x
			});
			if (x() && M.deletedReactionEventIds.length > 0) {
				let e = await q.getReactionRecordsForParents?.(w, C) ?? (await Promise.all(w.map((e) => q.getReactionRecords(e, S.get(e))))).flat();
				if (!x()) return;
				for (let t of w) d[t] = e.filter((e) => e.parentEventId === t);
				A(t, {
					...y(t),
					...d
				});
			}
		})().catch(() => void 0), () => {
			v = !1, b?.cancel(), l === b && (l = null);
		};
	});
	async function _(i) {
		let o = a, s = e.getPubkeyHex(), c = e.getRxNostr(), l = e.getTargets().filter((e) => i.includes(e.eventId)), u = await Promise.all(l.map((e) => q.getReactionRecords(e.eventId, e)));
		o === a && e.getShow() && e.getPubkeyHex() === s && e.getRxNostr() === c && l.forEach((i, a) => {
			A(t, {
				...y(t),
				[i.eventId]: u[a]
			}), A(r, {
				...y(r),
				[i.eventId]: !0
			});
			for (let t of u[a]) {
				let r = e.profileSync.ensureProfile(t.authorPubkey, t.relayUrls);
				r && A(n, {
					...y(n),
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
		isLoaded: g,
		refreshCachedReactions: _,
		suspend: v
	};
}
function Ye() {
	let e = h(_({})), t = h(!1), n = h(null);
	function r(t) {
		return y(e)[t] ?? !1;
	}
	function i(t, n) {
		A(e, {
			...y(e),
			[t]: n
		}, !0);
	}
	function a() {
		Object.keys(y(e)).length > 0 && A(e, {}, !0);
	}
	function o(e) {
		A(t, e, !0), e || A(n, null);
	}
	function s(e) {
		a(), A(n, e, !0), A(t, !0);
	}
	function c() {
		o(!1);
	}
	function l() {
		A(n, null);
	}
	function u() {
		A(t, !1), A(n, null);
	}
	function d() {
		A(e, {}, !0), u();
	}
	return {
		get deleteConfirmOpen() {
			return y(t);
		},
		get deleteTargetPost() {
			return y(n);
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
export { ze as a, ke as c, Q as i, Oe as l, Je as n, Pe as o, $ as r, Ne as s, Ye as t };

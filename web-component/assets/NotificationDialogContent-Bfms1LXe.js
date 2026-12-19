import { A as e, At as t, B as n, D as r, Dt as i, Ft as a, It as o, J as s, K as c, Lt as l, M as u, N as d, R as f, St as p, U as m, V as h, X as ee, Z as g, _t as _, at as v, dt as te, f as ne, gt as y, ht as b, it as x, j as S, jt as C, kt as re, lt as w, mt as T, n as ie, o as ae, ot as E, pt as D, q as O, r as k, s as oe, t as se, ut as A, wt as j, x as M, xt as N, y as P, yt as F } from "./index-client-BT0G1IZp.js";
import { P as ce, Y as le } from "./create-id-CKC7oW-9.js";
import { f as ue } from "./nostrUtils-CQaga5_m.js";
import { s as de } from "./ehagakiDb-Db6fb6pk.js";
import { r as fe } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { m as pe, v as me } from "./postHistoryRepository-Copm-rT-.js";
import { r as he, u as ge } from "./postHistoryContextFetchService-_OPchlIq.js";
import { t as _e } from "./Button-9_UETx-2.js";
import { R as I, T as ve, X as ye, b as be, c as xe, d as Se, i as Ce, o as we, s as Te, t as Ee, v as De, w as L, x as Oe, y as R, z } from "./usePostHistoryEmojiState.svelte-CdBHIt6W.js";
import { t as ke } from "./ProfileAvatar-5FgAsi3L.js";
import { a as B, c as V, l as Ae, o as je, s as Me } from "./zapReceipt-B7TKK55k.js";
import { t as Ne } from "./inViewportAction.svelte-DIDFjcOl.js";
import { f as Pe, h as Fe } from "./postHistoryLightweightSyncCoordinator-VwCXbOPN.js";
import { l as Ie, u as Le } from "./postReactionUtils-DxrPJTZW.js";
import { Q as Re, it as ze } from "./App-CJLvP9Ut.js";
import { a as Be, c as Ve, d as He, g as Ue, l as We, m as Ge, o as H } from "./postBroadcastService-IXEiSYpB.js";
import { n as Ke } from "./listEdgeObserver-CA9yoaAx.js";
import { a as qe, i as Je, l as U, n as Ye, o as W, r as Xe, t as Ze } from "./structuralSharing-BPFdb2am.js";
function Qe(e, t) {
	let n = 0, r = 0, i = null, a = null, o = null, s = () => {}, c = () => e()?.closest(".dialog-content") ?? null, l = (e) => JSON.parse(e.dataset.notificationEvents ?? "[]");
	function u() {
		let r = c(), i = e();
		if (!t() || !r || !i) return null;
		if (r.scrollTop <= 1) return {
			atTop: !0,
			revision: n,
			anchors: []
		};
		let a = r.getBoundingClientRect();
		return {
			atTop: r.scrollTop <= 1,
			revision: n,
			anchors: Array.from(i.querySelectorAll(".notification-entry")).filter((e) => {
				let t = e.getBoundingClientRect();
				return t.bottom > a.top + 1 && t.top < a.bottom - 1;
			}).map((e) => ({
				ids: l(e),
				top: e.getBoundingClientRect().top - a.top
			}))
		};
	}
	function d(r) {
		let i = c(), a = e();
		if (!t() || r.revision !== n || !i || !a) return;
		let s = r.atTop ? 0 : i.scrollTop;
		if (!r.atTop) {
			let e = Array.from(a.querySelectorAll(".notification-entry"));
			for (let t of r.anchors) {
				let n = e.find((e) => l(e).some((e) => t.ids.includes(e)));
				if (n) {
					s += n.getBoundingClientRect().top - i.getBoundingClientRect().top - t.top;
					break;
				}
			}
		}
		Math.abs(i.scrollTop - s) > .5 && (i.scrollTop = s), o = i.scrollTop;
	}
	function f() {
		n++, r++, i = null, a = null, o = null;
	}
	function p(e) {
		s();
		let t = c();
		if (!t) return;
		let n = () => f(), r = () => {
			o != null && Math.abs(t.scrollTop - o) <= 1 || f();
		};
		for (let e of [
			"wheel",
			"touchstart",
			"pointerdown",
			"keydown"
		]) t.addEventListener(e, n, { passive: !0 });
		t.addEventListener("scroll", r, { passive: !0 });
		let l = new ResizeObserver(() => {
			a && !i && d(a);
		});
		l.observe(e), s = () => {
			for (let e of [
				"wheel",
				"touchstart",
				"pointerdown",
				"keydown"
			]) t.removeEventListener(e, n);
			t.removeEventListener("scroll", r), l.disconnect(), f();
		};
	}
	return se(() => s()), {
		reset: f,
		observe: p,
		visibleSourceIds: () => {
			let e = i ?? u();
			return e && !e.atTop ? e.anchors.flatMap((e) => e.ids) : [];
		},
		preserve() {
			let e = i ?? u();
			if (!e) return;
			i = e;
			let t = ++r;
			v().then(() => {
				t === r && (i = null, a = e, d(e));
			});
		}
	};
}
var $e = /* @__PURE__ */ new WeakMap();
function et(e) {
	let t = e.event;
	if ($e.has(t)) return $e.get(t);
	let n;
	if (t.kind === 7) n = Le(t).reference;
	else if (t.kind === 9735) n = V(t).reference;
	else {
		let e = pe(t);
		n = e ? {
			...e,
			targetKindHint: t.kind === 6 ? 1 : e.targetKindHint,
			excludedKinds: t.kind === 16 ? [1] : void 0
		} : null;
	}
	return $e.set(t, n), n;
}
function G(e, t) {
	return e === t || e.length === t.length && e.every((e, n) => e === t[n]);
}
function tt(e, t) {
	if (!e.length) return t;
	let n = new Map(e.map((e) => [e.id, e])), r = e.length !== t.length, i = t.map((t, i) => {
		let a = n.get(t.id), o = a && a.eventId === t.eventId && a.createdAt === t.createdAt && a.event.id === t.event.id && G(a.relayUrls, t.relayUrls) ? a : t;
		return r ||= o !== e[i], o;
	});
	return r ? i : e;
}
function K(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function nt(e, t) {
	if (!e.length) return t;
	let n = new Map(e.map((e) => [e.id, e])), r = e.length !== t.length, i = t.map((t, i) => {
		let a = n.get(t.id), o = a && a.record === t.record && a.targetId === t.targetId && K(a.reactions, t.reactions) && K(a.reposts, t.reposts) && K(a.zaps, t.zaps) ? a : t;
		return r ||= o !== e[i], o;
	});
	return r ? i : e;
}
var rt = /* @__PURE__ */ new WeakMap();
function it(e) {
	let t = rt.get(e);
	if (!t) {
		let n = [
			...e.reactions,
			...e.reposts,
			...e.zaps
		];
		t = n.length ? n.map((e) => e.eventId) : [e.record.eventId], rt.set(e, t);
	}
	return t;
}
function q(e) {
	return {
		authors: e.authorHint ? [e.authorHint] : e.authorHints?.length ? e.authorHints : null,
		kind: e.targetKindHint ?? null,
		excludedKinds: e.excludedKinds ?? []
	};
}
function J(e, t) {
	let n = e.authors && t.authors ? e.authors.filter((e) => t.authors.includes(e)) : e.authors ?? t.authors, r = e.kind ?? t.kind, i = [.../* @__PURE__ */ new Set([...e.excludedKinds, ...t.excludedKinds])];
	return n?.length === 0 || e.kind != null && t.kind != null && e.kind !== t.kind || r != null && i.includes(r) ? null : {
		authors: n,
		kind: r,
		excludedKinds: i
	};
}
function at(e, t) {
	let n = [], r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	for (let a of e) {
		if (i.has(a.eventId)) continue;
		i.add(a.eventId);
		let e = et(a), o = e && t(e.eventId), s = e && o && (!Ie(e, {
			eventId: o.id,
			targetAuthorPubkey: o.pubkey,
			targetKind: o.kind
		}) || e.authorHints?.length && !e.authorHints.includes(o.pubkey) || e.excludedKinds?.includes(o.kind)), c = {
			id: a.id,
			record: a,
			reactions: a.event.kind === 7 ? [a] : [],
			reposts: [6, 16].includes(a.event.kind) ? [a] : [],
			zaps: a.event.kind === 9735 ? [a] : []
		};
		if (!e || s) {
			n.push(c);
			continue;
		}
		let l = q(e), u = r.get(e.eventId) ?? [], d = u.find((e) => J(e.constraints, l));
		if (!d) {
			c.targetId = e.eventId, n.push(c), r.set(e.eventId, [...u, {
				group: c,
				constraints: l
			}]);
			continue;
		}
		let f = d.group;
		d.constraints = J(d.constraints, l), f.reactions.push(...c.reactions), f.reposts.push(...c.reposts), f.zaps.push(...c.zaps);
		let p = et(f.record);
		(p.targetKindHint != null && e.targetKindHint == null || p.targetKindHint == null && e.targetKindHint == null && p.excludedKinds?.length && !e.excludedKinds?.length) && (f.record = a);
	}
	return n;
}
function ot(e) {
	let t = typeof IntersectionObserver < "u", n = N(10), r = /* @__PURE__ */ new Map(), i = 0, a = [], o = j(() => {
		let o = e(), s = t ? x(n) : o.length;
		o.forEach((e, t) => {
			it(e).some((e) => r.has(e)) && (s = Math.max(s, t + 1));
		});
		let c = /* @__PURE__ */ new Set(), l = new Map(a.map((e) => [e.key, e])), u = a.length !== Math.min(s, o.length), d = o.slice(0, s).map((e, t) => {
			let n;
			for (let t of it(e)) {
				let e = r.get(t);
				if (e && !c.has(e)) {
					n = e;
					break;
				}
			}
			n ??= `notification-card-${++i}`, c.add(n);
			let o = l.get(n), s = o && o.group === e ? o : {
				group: e,
				key: n
			};
			return u ||= s !== a[t], s;
		});
		return u && (a = d), a;
	});
	te(() => {
		let e = x(o);
		E(() => {
			r = new Map(e.flatMap(({ group: e, key: t }) => it(e).map((e) => [e, t])));
		});
	});
	let s = j(() => x(o).length < e().length);
	function c() {
		return x(s) ? (F(n, Math.max(x(n), x(o).length) + 10), !0) : !1;
	}
	function l() {
		F(n, 10), r.clear(), a = [];
	}
	return {
		get cards() {
			return x(o);
		},
		get hasMore() {
			return x(s);
		},
		renderMore: c,
		reset: l
	};
}
var Y = class {
	keyByOwnerId = /* @__PURE__ */ new Map();
	entriesByKey = /* @__PURE__ */ new Map();
	get size() {
		return this.entriesByKey.size;
	}
	targets() {
		return Array.from(this.entriesByKey.values(), (e) => e.target);
	}
	register(e, t, n) {
		let r = this.keyByOwnerId.get(e);
		if (r === t) return !1;
		let i = r !== void 0 && this.release(r);
		this.keyByOwnerId.set(e, t);
		let a = this.entriesByKey.get(t);
		return a ? (a.count += 1, i) : (this.entriesByKey.set(t, {
			count: 1,
			target: n
		}), !0);
	}
	unregister(e) {
		let t = this.keyByOwnerId.get(e);
		return t !== void 0 && (this.keyByOwnerId.delete(e), this.release(t));
	}
	release(e) {
		let t = this.entriesByKey.get(e);
		return t ? t.count > 1 ? (--t.count, !1) : (this.entriesByKey.delete(e), !0) : !1;
	}
}, st = Symbol("notification-post-interactions");
function ct(e, t) {
	let n = !1, r = t;
	t = () => !n && r(), se(() => {
		n = !0;
	});
	let i = new Y(), a = N(0), o = N({}), s = null, c = _({}), l = U(() => e().rxNostr, t, () => `${e().pubkeyHex}:${JSON.stringify(e().relayConfig)}`);
	A(() => {
		if (x(a), !t() || i.size === 0) return;
		let e = E(() => i.targets()), n = !0, r = de(() => he.getDeletedTargets(e)).subscribe((e) => {
			if (!n) return;
			let t = /* @__PURE__ */ new Set();
			for (let n of e.values()) for (let e of n) t.add(e);
			for (let e of Object.keys(c)) t.has(e) || delete c[e];
			for (let e of t) c[e] || (c[e] = !0);
		});
		return () => {
			n = !1, r.unsubscribe();
		};
	}), se(() => l.reset());
	let u = {
		operations: l,
		active: t,
		props: e,
		isDeleted: (e) => !!c[e],
		register(e, t) {
			i.register(e, `${t.eventId}\n${t.pubkeyHex}`, {
				targetEventId: t.eventId,
				targetAuthorPubkey: t.pubkeyHex
			}) && F(a, x(a) + 1);
		},
		unregister(e) {
			i.unregister(e) && F(a, x(a) + 1);
		},
		deleted(e) {
			e && !c[e] && (c[e] = !0);
		},
		get previews() {
			return x(o);
		},
		registerPreview(e) {
			let t = x(o)[e.eventId];
			t?.content === e.content && t.emojiUrls.length === e.emojiUrls.length && t.emojiUrls.every((t, n) => t === e.emojiUrls[n]) || F(o, {
				...x(o),
				[e.eventId]: e
			});
		},
		unregisterPreview(e) {
			if (!(e in x(o))) return;
			let t = { ...x(o) };
			delete t[e], F(o, t);
		},
		setPreviewSupport(e) {
			s = e;
		},
		get preview() {
			return s;
		}
	};
	return C(st, u), u;
}
var X = () => i(st), lt = s("<div><!></div>"), ut = {
	hash: "svelte-1d4fz9b",
	code: ".notification-post.svelte-1d4fz9b {min-width:0;}.plain.svelte-1d4fz9b .post-history-related-card {--post-history-related-card-bg: var(--dialog-bg);border-inline-start:0;background:transparent;margin-inline-start:0;}.plain.svelte-1d4fz9b .post-history-related-card-body {padding-inline:0;}.plain.svelte-1d4fz9b .post-preview-footer {margin-inline:0;padding-inline-start:0;}"
};
function dt(e, n) {
	let i = ee();
	t(n, !0), u(e, ut);
	let a = () => oe(le, "$_", s), [s, l] = ae(), d = k(n, "profile", 3, null), f = k(n, "relayUrls", 19, () => []), p = k(n, "plain", 3, !1), m = k(n, "keepQuoteUris", 3, !1), g = `notification-preview-${i}`, _ = X(), v = _.preview, te = j(() => B(n.event.kind) ? Me(n.event)?.comment ?? "" : n.event.content), ne = j(() => ({
		eventId: g,
		content: x(te)
	})), y = j(() => me(n.event, f())), b = j(() => _.isDeleted(n.event.id)), C = j(() => x(b) ? {
		...x(y),
		deletedAt: 1
	} : x(y)), ie = j(() => x(b) ? z({
		kind: n.event.kind,
		sourceContent: a()("postHistory.deleted"),
		tags: []
	}) : ve(n.event.kind) ? L(n.event) : z({
		kind: n.event.kind,
		sourceContent: n.event.content,
		eventId: n.event.id,
		tags: n.event.tags,
		displayContent: m() ? void 0 : I(n.event)
	})), se = j(() => x(ie).previewContent.segments.flatMap((e) => e.type === "emoji" ? [e.url] : []));
	A(() => {
		let e = {
			eventId: g,
			content: x(te),
			emojiUrls: x(se)
		};
		E(() => _.registerPreview(e));
	}), A(() => () => E(() => _.unregisterPreview(g)));
	let M = N(!1);
	A(() => {
		if (!x(M)) return;
		let e = {
			eventId: n.event.id,
			pubkeyHex: n.event.pubkey
		};
		E(() => _.register(g, e));
	}), A(() => () => E(() => _.unregister(g)));
	let P = j(() => _.props());
	var ce = lt();
	let ue;
	var de = D(ce);
	{
		let e = (e) => {
			{
				let t = j(() => v.shouldCollapsePost(x(ne))), n = j(() => v.isPostExpanded(x(ne)));
				H(e, {
					placement: "overlay",
					get visible() {
						return x(t);
					},
					get expanded() {
						return x(n);
					},
					get controls() {
						return g;
					},
					onToggle: () => v.togglePostExpanded(g)
				});
			}
		}, t = (e) => {
			var t = O(), r = T(t), i = (e) => {
				{
					let t = j(() => !x(C).deletedAt && n.event.kind !== 42 ? x(P).onReplyPost : void 0), r = j(() => !x(C).deletedAt && n.event.kind !== 42 ? x(P).onQuotePost : void 0);
					Ue(e, {
						get post() {
							return x(C);
						},
						get onReplyPost() {
							return x(t);
						},
						get onQuotePost() {
							return x(r);
						},
						get onReactionPost() {
							return x(P).onReactionPost;
						},
						get onZapPost() {
							return x(P).onZapPost;
						}
					});
				}
			};
			h(r, (e) => {
				x(P).readOnly || e(i);
			}), c(e, t);
		}, r = (e) => {
			W(e, {
				get post() {
					return x(C);
				},
				get readOnly() {
					return x(P).readOnly;
				},
				get owner() {
					return x(P).pubkeyHex;
				},
				get rxNostr() {
					return x(P).rxNostr;
				},
				get relayConfig() {
					return x(P).relayConfig;
				},
				get operations() {
					return _.operations;
				},
				get active() {
					return _.active;
				},
				get onDeleted() {
					return _.deleted;
				},
				get onRepost() {
					return x(P).onRepostPost;
				},
				get repostPending() {
					return x(P).repostPending;
				}
			});
		}, i = j(() => !v.isPostExpanded(x(ne)));
		R(de, {
			get event() {
				return n.event;
			},
			get profile() {
				return d();
			},
			get model() {
				return x(ie);
			},
			get onImageOpen() {
				return n.onImageOpen;
			},
			get loadSensitiveBody() {
				return n.loadSensitiveBody;
			},
			get previewCollapseAction() {
				return v.previewRef;
			},
			get previewCollapseEventId() {
				return g;
			},
			get previewContentId() {
				return g;
			},
			get isTextCollapsed() {
				return x(i);
			},
			get emojiLoadStateByUrl() {
				return v.emojiLoadStateByUrl;
			},
			get emojiImageMetaByUrl() {
				return v.emojiImageMetaByUrl;
			},
			get afterContent() {
				return n.afterContent;
			},
			textOverlay: e,
			footerActions: t,
			footerMenu: r,
			$$slots: {
				textOverlay: !0,
				footerActions: !0,
				footerMenu: !0
			}
		});
	}
	o(ce), S(ce, (e, t) => Ne?.(e, t), () => ({
		enabled: !0,
		once: !0,
		rootMargin: "160px",
		onEnterView: () => {
			F(M, !0);
		}
	})), w(() => ue = r(ce, 1, "notification-post svelte-1d4fz9b", null, ue, { plain: p() })), c(e, ce), re(), l();
}
var ft = s("<div class=\"notification-nested-quotes svelte-2oq805\"><!></div>"), pt = {
	hash: "svelte-2oq805",
	code: ".notification-nested-quotes.svelte-2oq805 {display:grid;gap:4px;min-width:0;}"
};
function mt(e, n) {
	t(n, !0), u(e, pt);
	var r = O(), i = T(r);
	f(i, 17, () => n.previews, (e) => e.eventId, (e, t) => {
		var r = O(), i = T(r), a = (e) => {
			let r = (e) => {
				var t = ft();
				mt(D(t), {
					get previews() {
						return x(i);
					},
					get sensitiveBody() {
						return n.sensitiveBody;
					},
					get onRetry() {
						return n.onRetry;
					},
					get onImageOpen() {
						return n.onImageOpen;
					}
				}), o(t), c(e, t);
			}, i = j(() => n.getNested?.(x(t).event.id) ?? []);
			{
				let a = j(() => n.sensitiveBody(x(t).event, x(t).relayHints)), o = j(() => !n.getNested), s = j(() => x(i).length > 0 ? r : void 0);
				dt(e, {
					get relayUrls() {
						return x(t).relayHints;
					},
					get event() {
						return x(t).event;
					},
					get profile() {
						return x(t).profile;
					},
					get onImageOpen() {
						return n.onImageOpen;
					},
					get loadSensitiveBody() {
						return x(a);
					},
					get keepQuoteUris() {
						return x(o);
					},
					get afterContent() {
						return x(s);
					}
				});
			}
		}, s = (e) => {
			De(e, {
				get preview() {
					return x(t);
				},
				get onImageOpen() {
					return n.onImageOpen;
				},
				onRetry: (e) => n.onRetry(e)
			});
		};
		h(i, (e) => {
			x(t).status === "resolved" ? e(a) : e(s, -1);
		}), c(e, r);
	}), c(e, r), re();
}
var ht = s("<p> </p>"), gt = s("<span class=\"post-preview-reaction-count\"> </span>"), _t = s("<span class=\"notification-repost-name svelte-1rmmgyy\"> </span>"), vt = s("<span class=\"notification-kind-icon notification-repost-icon svg-icon svelte-1rmmgyy\" role=\"img\"></span> <!> <div class=\"post-preview-reaction-actors svelte-1rmmgyy\"></div> <!>", 1), yt = s("<div class=\"notification-actor svelte-1rmmgyy\"><!></div>"), bt = s("<p class=\"notification-zap-total svelte-1rmmgyy\"><span class=\"notification-kind-icon notification-zap-icon svg-icon svelte-1rmmgyy\" aria-hidden=\"true\"></span> <span> </span> <span class=\"notification-zap-count svelte-1rmmgyy\"> </span></p>"), xt = s("<div class=\"notification-zaps svelte-1rmmgyy\"><!> <!></div>"), St = s("<div class=\"notification-reaction svelte-1rmmgyy\"><!></div>"), Ct = s("<!> <!>", 1), wt = s("<div class=\"notification-target-placeholder svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), Tt = s("<p role=\"status\"> </p>"), Et = s("<!> <!> <!>  <!>", 1), Dt = s("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p>"), Ot = s("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p> <!>", 1), kt = s("<div class=\"notification-reply-parent svelte-1rmmgyy\"><!></div>"), At = s("<!> <!> <!> <!>", 1), jt = s("<article class=\"notification-entry svelte-1rmmgyy\"><!></article>"), Mt = s("<div class=\"notification-render-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), Nt = s("<div class=\"notification-local-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), Pt = s("<!> <div class=\"notification-list svelte-1rmmgyy\"><!> <!> <!></div> <!>", 1), Ft = {
	hash: "svelte-1rmmgyy",
	code: ".notification-target-placeholder.svelte-1rmmgyy {height:100px;border-radius:4px;background:var(--text);opacity:.05;}.notification-list.svelte-1rmmgyy {width:100%;display:grid;min-width:0;overflow-wrap:anywhere;}.notification-render-sentinel.svelte-1rmmgyy, .notification-local-sentinel.svelte-1rmmgyy {height:1px;}.notification-list.svelte-1rmmgyy .notification-load-more {margin-top:8px;}.notification-entry.svelte-1rmmgyy {display:grid;min-width:0;gap:6px;padding-block:8px;border-bottom:1px solid var(--border-hr);}.notification-entry.svelte-1rmmgyy .notification-post, .notification-entry.svelte-1rmmgyy .post-history-quote-status-card, .notification-target-placeholder.svelte-1rmmgyy {margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy {display:grid;gap:6px;min-width:0;margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy p:where(.svelte-1rmmgyy) {margin:0;}.notification-reply-parent.svelte-1rmmgyy .notification-reply-retry {height:36px;justify-self:start;}.notification-reply-parent.svelte-1rmmgyy .notification-post {margin-inline-start:0;}\n    /* A chip keeps a 34px single row and grows when many avatars wrap, instead of overflowing its fixed height. */.notification-entry.svelte-1rmmgyy .post-preview-reaction-chip {min-height:34px;box-sizing:border-box;max-width:100%;min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-summary {flex-shrink:0;flex-wrap:nowrap;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-actors {min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-count, .notification-repost-chip.svelte-1rmmgyy > .notification-kind-icon:where(.svelte-1rmmgyy) {flex-shrink:0;white-space:nowrap;overflow-wrap:normal;}.notification-repost-chip.svelte-1rmmgyy {max-width:100%;min-width:0;font:inherit;}.notification-reposter.svelte-1rmmgyy {padding:0;min-height:0;border:0;background:transparent;color:inherit;}button.notification-repost-chip.svelte-1rmmgyy > .post-preview-reaction-actors:where(.svelte-1rmmgyy) {flex-shrink:0;}.notification-repost-name.svelte-1rmmgyy {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.notification-actor.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-reaction.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-actor.svelte-1rmmgyy + .notification-reaction:where(.svelte-1rmmgyy) {margin-top:-2px;}.notification-reaction.svelte-1rmmgyy .post-preview-reactions-panel {padding:0;min-width:0;max-width:100%;}.notification-reaction.svelte-1rmmgyy .post-preview-reaction-symbol {--icon-hover-color: rgb(249, 24, 128);--icon-selected-hover-color: rgb(249, 24, 128);}.notification-actor.svelte-1rmmgyy .notification-avatar {display:block;width:100%;height:100%;flex:0 0 auto;border-radius:50%;overflow:hidden;}.notification-actor.svelte-1rmmgyy .notification-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.notification-kind-icon.svelte-1rmmgyy {--icon-size: 22px;--svg: currentColor;--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);width:22px;height:22px;flex:0 0 22px;}.notification-repost-icon.svelte-1rmmgyy {--svg: var(--accent-color);mask-image:var(--ehagaki-icon-7265706f73742e737667);}.notification-zaps.svelte-1rmmgyy {display:flex;flex-direction:column;gap:8px;min-width:0;}.notification-zap-total.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:0;padding-inline-start:6px;font-weight:600;}.notification-zap-count.svelte-1rmmgyy {color:var(--text-muted);font-weight:400;}.notification-zap-icon.svelte-1rmmgyy {--svg: var(--accent-color);mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function It(r, i) {
	let s = ee();
	t(i, !0), u(r, Ft);
	let S = () => oe(le, "$_", C), [C, pe] = ae(), he = (e, t = l) => {
		{
			let n = j(() => dn.getQuotePreviewsByEventId(t()));
			mt(e, {
				get previews() {
					return x(n);
				},
				getNested: (e) => dn.getNestedQuotePreviews(e),
				sensitiveBody: jn,
				onRetry: (e) => dn.retryQuotePreview(e),
				onImageOpen: Mn
			});
		}
	}, I = k(i, "show", 11, !1), ve = k(i, "readOnly", 3, !1), De = k(i, "presentationReady", 3, !1), L = N(null), R = N(_({})), z = Qe(() => x(L), () => I() && x(W) && !x(G)), B = N([]), V = N(100), Ne = N(!1), Ie = N(!1), Le = N(0), Ue = N(!1), H = N(!1), U = N(!1), W = N(!1), $e = N(!1), G = N(!1), K = new ce(), rt = N([]), q = N(-1), J = null, Y = N(0), st = N(0), X = N(!1), lt = ct(() => ({
		show: I(),
		pubkeyHex: i.pubkeyHex,
		rxNostr: i.rxNostr,
		relayConfig: i.relayConfig,
		onClose: i.onClose,
		readOnly: ve(),
		onReplyPost: (e) => kn(e, !1),
		onReactionPost: (e) => kn(e, !0),
		onQuotePost: (e) => {
			let t = i.onQuotePost?.(e) ?? !1;
			return t && pn(), t;
		},
		onZapPost: i.onZapPost,
		onRepostPost: i.onRepostPost,
		repostPending: i.repostPending
	}), () => I() && x(W) && !x(G));
	function ut(e) {
		let t = x(B).find((t) => t.eventId === e);
		if (!t || !i.onOpenTarget) return;
		let n = me(t.event, t.relayUrls);
		pn() && i.onOpenTarget(n);
	}
	let ft = (e) => e.map(({ event: e }) => ({
		eventId: e.id,
		authorPubkey: e.pubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags,
		createdAt: e.created_at
	})), pt = /* @__PURE__ */ new WeakMap();
	function It(e) {
		let t = Ze(pt.get(e), He(ft(e.reactions), K));
		return pt.set(e, t), t;
	}
	let Lt = /* @__PURE__ */ new WeakMap();
	function Rt(e) {
		let t = Lt.get(e);
		return t || (t = He(ft(e.reactions)).groups.flatMap((e) => e.emojiUrl ? [e.emojiUrl] : []), Lt.set(e, t)), t;
	}
	let Z = ye({
		getShow: () => I() && x(W) && !x(G),
		getRxNostr: () => i.rxNostr
	}), zt = Z.subscribe((e, t) => {
		K.get(e) !== t && K.set(e, t);
	}), Q = xe(Te({
		getShow: () => I() && x(W) && !x(G),
		getOwner: () => i.pubkeyHex,
		getRxNostr: () => i.rxNostr,
		getRelayConfig: () => i.relayConfig,
		profileSyncCoordinator: Z,
		notificationPreviews: !0
	}), () => I() && x(W) && !x(G));
	A(() => {
		I() && x(W) && !x(G) && i.pubkeyHex && E(() => Oe.ensure(i.pubkeyHex, { rxNostr: i.rxNostr }));
	});
	let Bt = [], Vt = j(() => {
		let e = x(B).filter((e) => e.event.kind !== 9735 || be(e.event));
		return (e.length !== Bt.length || e.some((e, t) => e !== Bt[t])) && (Bt = e), Bt;
	}), Ht = [], Ut = j(() => Ht = nt(Ht, at(x(Vt), (e) => Q.getTargetSnapshot(e)?.event ?? null)));
	function Wt(e) {
		return e.zaps.reduce((e, t) => e + je(Me(t.event)?.amountMsat ?? 0), 0);
	}
	function Gt(e) {
		return !!et(e);
	}
	let $ = ot(() => x(Ut)), Kt = j(() => x(L)?.closest(".dialog-content") ?? null), qt = j(() => I() && x(W) && De() && !x(G) && x(q) < 0), Jt = j(() => x(Ue) && x(Le) !== x(V) && !x(X));
	function Yt() {
		return !x(Ne) || x(X) || x(Le) !== x(V) ? !1 : (F(V, x(V) + 100), !0);
	}
	function Xt() {
		x(U) || x(X) ? On(x($e)) : x(Ne) ? Yt() : On(!0);
	}
	let Zt = Be({
		getShow: () => I() && !x(G),
		getPosts: () => Object.values(lt.previews),
		getContainer: () => x(L)
	}), Qt = j(() => [.../* @__PURE__ */ new Set([...$.cards.flatMap(({ group: e }) => Rt(e)), ...Object.values(lt.previews).flatMap((e) => e.emojiUrls)])].join("\n")), $t = j(() => x(Qt) ? x(Qt).split("\n") : []), en = j(() => Xe(Object.values(lt.previews))), tn = Ee({
		getShow: () => I() && !x(G),
		getEmojiUrls: () => x($t),
		onStateChanged: (e) => {
			let t = Je(x(en), e);
			t.size > 0 && Zt.remeasure(t);
		}
	});
	lt.setPreviewSupport({
		previewRef: Zt.previewRef,
		isPostExpanded: Zt.isPostExpanded,
		shouldCollapsePost: Zt.shouldCollapsePost,
		togglePostExpanded: Zt.togglePostExpanded,
		get emojiLoadStateByUrl() {
			return tn.emojiLoadStateByUrl;
		},
		get emojiImageMetaByUrl() {
			return tn.emojiImageMetaByUrl;
		}
	});
	let nn = [], rn = j(() => {
		let e = new Set($.cards.flatMap(({ group: e }) => it(e))), t = x(B).filter((t) => e.has(t.eventId));
		return (t.length !== nn.length || t.some((e, t) => e !== nn[t])) && (nn = t), nn;
	});
	A(() => {
		x(L) && z.observe(x(L));
	}), te(() => {
		x(Ut), x(L), E(() => z.preserve());
	});
	let an = /* @__PURE__ */ new WeakMap();
	function on(e) {
		let t = an.get(e);
		return t || (t = me(e.event, e.relayUrls), an.set(e, t)), t;
	}
	let sn = [], cn = j(() => {
		let e = x(rn).filter((e) => [
			1,
			42,
			1111
		].includes(e.event.kind)).map(on);
		return (e.length !== sn.length || e.some((e, t) => e !== sn[t])) && (sn = e), sn;
	}), ln = [], un = j(() => {
		let e = [];
		for (let { group: t } of $.cards) {
			let n = t.record;
			if ([
				6,
				7,
				16,
				9735
			].includes(n.event.kind)) {
				let t = Cn(n);
				t?.event && e.push({
					event: t.event,
					relayHints: t.relayHints
				});
			} else if (x(R)[n.eventId]) {
				let t = vn(n), r = t ? Q.getTargetSnapshot(t.targetEventId, t) : null;
				r?.status === "resolved" && r.event && e.push({
					event: r.event,
					relayHints: r.relayHints
				});
			}
		}
		return ln = Ze(ln, e);
	}), dn = Ce({
		getShow: () => I() && x(W) && !x(G),
		getPosts: () => x(cn),
		getSourceEvents: () => x(un),
		getRxNostr: () => i.rxNostr,
		getRelayConfig: () => i.relayConfig,
		profileSyncCoordinator: Z,
		relatedTargetResolver: Q
	});
	function fn() {
		z.reset(), F(G, !0), $.reset(), p(Y), J?.cancel(), J = null, F(H, !1), F(B, []), K.clear(), F(rt, []), F(q, -1), An.clear(), ln = [], F(R, {}, !0), Q.reset(), Z.reset();
	}
	function pn() {
		return x(q) >= 0 ? !1 : (fn(), i.onClose(), !0);
	}
	function mn() {
		return x(q) >= 0;
	}
	let hn = !1;
	A(() => {
		if (!x(Ue) || hn || !I() || x(G)) return;
		let e = i.pubkeyHex;
		v().then(() => {
			!I() || x(G) || i.pubkeyHex !== e || hn || (hn = !0, i.onInitialReady?.());
		});
	}), A(() => {
		I() && x(W) && !x(G) || E(() => z.reset());
	}), ie(() => {
		let e = () => {
			F(W, document.visibilityState === "visible");
		};
		return e(), document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e);
	}), A(() => {
		let e = i.pubkeyHex, t = x(V);
		if (x(st), !I() || !e || x(G)) return;
		let n = !0, r = 0, a = () => n && I() && !x(G) && i.pubkeyHex === e && x(V) === t, o = de(() => Pe.list(e, t + 1)).subscribe({
			next: (n) => {
				if (!a()) return;
				let i = ++r, o = () => a() && i === r, s = n.slice(0, t), c = () => {
					o() && (F(X, !1), F(B, tt(x(B), s)), F(Ne, n.length > t), F(Le, t, !0), F(Ue, !0));
				}, l = n.length > t ? z.visibleSourceIds() : [], u = l.length ? new Set(s.map((e) => e.eventId)) : null;
				if (u && !l.every((e) => u.has(e))) {
					let n = x(B).filter((e) => l.includes(e.eventId)).at(-1)?.eventId ?? l.at(-1);
					Pe.requiredLimitForEvent(e, n).then((e) => {
						o() && (e && e > t ? F(V, Math.max(x(V), e), !0) : c());
					}).catch(() => {
						o() && (F(U, !0), c());
					});
				} else c();
			},
			error: () => {
				a() && (F(X, !0), F(U, !0), F(Ue, !0));
			}
		});
		return () => {
			n = !1, o.unsubscribe();
		};
	}), A(() => {
		let e = i.pubkeyHex, t = x(Y);
		if (!I() || !x(W) || !De() || x(X) || x(G) || !e) return;
		let n = !0, r = () => n && I() && x(W) && De() && !x(G) && x(Y) === t && i.pubkeyHex === e, a = de(() => Pe.unreadEventIds(e)).subscribe({
			next: (t) => {
				t.length && r() && v().then(() => Pe.markRead(e, t, r)).catch(() => {
					r() && F(U, !0);
				});
			},
			error: () => {
				r() && F(U, !0);
			}
		});
		return () => {
			n = !1, a.unsubscribe();
		};
	}), A(() => {
		if (I() && x(W) && !x(G)) for (let e of x(rn)) {
			let t = Ae(e.event);
			t && Z.ensureProfile(t, e.relayUrls);
		}
	});
	function gn(e) {
		let t = et(e);
		return t ? {
			targetEventId: t.eventId,
			authorHint: t.authorHint,
			authorHints: t.authorHints,
			targetKindHint: t.targetKindHint,
			excludedKinds: t.excludedKinds,
			relayHints: [...t.relayHints, ...e.relayUrls],
			relationKind: "notification",
			scopeKey: "notifications",
			sourceEventId: e.eventId
		} : null;
	}
	let _n = /* @__PURE__ */ new WeakMap();
	function vn(e) {
		if (_n.has(e)) return _n.get(e);
		let t = Se({
			event: e.event,
			relayUrls: e.relayUrls,
			sources: ["inbound-sync"]
		}), n = we.buildContext(on(e), e.eventId, t), r = n ? we.toDescriptor(n, "notification-reply-parents") : null;
		return _n.set(e, r), r;
	}
	function yn(e) {
		if (!I() || x(G)) return;
		let t = vn(e);
		if (!t) return;
		let n = !x(R)[e.eventId];
		F(R, {
			...x(R),
			[e.eventId]: n
		}, !0), n && Q.ensureTarget(t);
	}
	let bn = /* @__PURE__ */ new WeakMap();
	function xn(e) {
		if (bn.has(e)) return bn.get(e);
		let t = gn(e.record), n = t ? {
			...t,
			relayHints: [...new Set([
				...e.reactions,
				...e.reposts,
				...e.zaps
			].flatMap((e) => gn(e)?.relayHints ?? []))]
		} : null;
		return bn.set(e, n), n;
	}
	let Sn = /* @__PURE__ */ new WeakMap();
	function Cn(e) {
		let t = et(e), n = t ? Q.getTargetSnapshot(t.eventId) : null;
		if (!n?.event || !t) return n;
		let r = Sn.get(n), i = r?.get(e);
		if (i) return i;
		let a = (e.event.kind === 6 ? n.event.kind === 1 : e.event.kind !== 16 || n.event.kind !== 1) && fe(n.event, t) ? n : {
			...n,
			event: null,
			status: "error"
		};
		return r || (r = /* @__PURE__ */ new WeakMap(), Sn.set(n, r)), r.set(e, a), a;
	}
	let wn = /* @__PURE__ */ new WeakMap();
	function Tn(e) {
		let t = wn.get(e);
		return t === void 0 && (t = JSON.stringify(it(e)), wn.set(e, t)), t;
	}
	let En = /* @__PURE__ */ new WeakMap();
	function Dn(e) {
		let t = En.get(e);
		return t === void 0 && (t = Fe(e.event, e.ownerPubkeyHex), En.set(e, t)), t;
	}
	A(() => {
		if (!I() || !x(W) || x(G)) return;
		x(rn);
		let e = E(() => $.cards.map((e) => e.group).flatMap((e) => {
			let t = e.record;
			if (![
				6,
				7,
				16,
				9735
			].includes(t.event.kind)) return [];
			let n = xn(e);
			return n && Q.getTargetSnapshot(n.targetEventId)?.event && Cn(t)?.status === "error" ? [] : n ? [n] : [];
		})), t = !0, n = /* @__PURE__ */ new Map();
		for (let t of e) n.set(t.targetEventId, [...n.get(t.targetEventId) ?? [], t]);
		return E(() => {
			Promise.all([...n.values()].map(async (e) => {
				let n = await Q.ensureTarget(e[0]);
				for (let r of e.slice(1)) {
					if (!t || n?.status !== "error" || n.errorCode !== "invalid_event") break;
					n = await Q.retryTarget(r);
				}
			}));
		}), () => {
			t = !1;
		};
	});
	async function On(e = !1) {
		if (x(X) && (F(X, !1), p(st)), x(H) || !I() || !x(W) || x(G) || !i.pubkeyHex || !i.rxNostr) return;
		let t = x(Y), n = i.pubkeyHex, r = i.rxNostr, a = ge(i.relayConfig), o = () => I() && x(W) && !x(G) && t === x(Y) && n === i.pubkeyHex && r === i.rxNostr && a === ge(i.relayConfig);
		F(H, !0), F(U, !1), F($e, e, !0);
		let s = ze(r, {
			ownerPubkeyHex: n,
			relayConfig: i.relayConfig,
			older: e,
			reconcileDirectReplyCandidates: i.reconcileDirectReplyCandidates,
			isActive: o
		});
		J = s;
		try {
			let t = await s.promise;
			if (!o()) return;
			F(U, !!t && t.status !== "success", !0), t?.maybeIncomplete && F(Ie, !1), e && (F(Ie, !t || t.notificationsExhausted === !0, !0), F(V, x(V) + 100));
		} catch {
			o() && F(U, !0);
		} finally {
			J === s && (J = null, F(H, !1));
		}
	}
	A(() => {
		let e = I(), t = i.pubkeyHex;
		i.rxNostr;
		let n = x(W);
		if (ge(i.relayConfig), e && t && n && !x(G)) return E(() => {
			p(Y), J?.cancel(), J = null, F(H, !1), On();
		}), () => {
			p(Y), J?.cancel(), J = null, F(H, !1), F(R, {}, !0), Q.reset(), Z.reset();
		};
	});
	async function kn(e, t) {
		let n = x(Y), r = await (t ? i.onReactionPost(e) : i.onReplyPost(e));
		return r && n === x(Y) && !x(G) && pn(), r;
	}
	let An = Ye();
	function jn(e, t = []) {
		return An.get(e, {
			ownerPubkey: i.pubkeyHex,
			rxNostr: i.rxNostr,
			relayConfig: i.relayConfig
		}, t);
	}
	function Mn(e) {
		F(rt, e.mediaList), F(q, e.index, !0);
	}
	se(() => {
		fn(), zt(), Z.dispose();
	});
	var Nn = {
		invalidateSession: fn,
		isFullscreen: mn
	}, Pn = Pt(), Fn = T(Pn);
	Ge(Fn, {
		result: null,
		get saveFailure() {
			return i.repostSaveFailure;
		},
		get pending() {
			return i.repostPending;
		},
		get onRetrySave() {
			return i.onRetryRepostSave;
		}
	});
	var In = y(Fn, 2), Ln = D(In), Rn = (e) => {
		var t = ht(), n = b(t, !0);
		w((e) => m(n, e), [() => S()("notifications.empty")]), c(e, t);
	};
	h(Ln, (e) => {
		!x(Ue) || x(H) || x(U) || x(X) || x(B).length || e(Rn);
	});
	var zn = y(Ln, 2);
	f(zn, 17, () => $.cards, (e) => e.key, (e, t) => {
		let n = j(() => x(t).group), r = j(() => x(n).record), l = j(() => Dn(x(r)));
		var u = jt(), p = D(u), ee = (e) => {
			let t = j(() => xn(x(n))), s = j(() => Cn(x(r)));
			var u = Et(), p = T(u), ee = (e) => {
				var t = yt(), r = D(t);
				d(r, () => x(n).reposts.length === 1 ? "button" : "div", !1, (e, t) => {
					P(e, () => ({
						type: x(n).reposts.length === 1 ? "button" : void 0,
						role: x(n).reposts.length === 1 ? "button" : void 0,
						"data-notification-event": x(n).reposts.length === 1 ? x(n).reposts[0].eventId : void 0,
						class: "notification-repost-chip post-preview-reaction-chip",
						onclick: x(n).reposts.length === 1 ? () => ut(x(n).reposts[0].eventId) : void 0
					}), void 0, void 0, void 0, "svelte-1rmmgyy");
					var r = vt(), i = T(r), a = y(i, 2), s = (e) => {
						var t = gt(), r = b(t, !0);
						w(() => m(r, x(n).reposts.length)), c(e, t);
					};
					h(a, (e) => {
						x(n).reposts.length > 1 && e(s);
					});
					var l = y(a, 2);
					f(l, 21, () => x(n).reposts, (e) => e.eventId, (e, t) => {
						let r = j(() => K.get(x(t).event.pubkey)), i = j(() => x(r)?.displayName || x(r)?.name || ue(x(t).event.pubkey, 12, 4));
						var a = O(), o = T(a);
						d(o, () => x(n).reposts.length > 1 ? "button" : "span", !1, (e, a) => {
							P(e, () => ({
								type: x(n).reposts.length > 1 ? "button" : void 0,
								role: x(n).reposts.length > 1 ? "button" : void 0,
								"data-notification-event": x(t).eventId,
								class: "notification-reposter post-preview-reaction-actor",
								title: x(i),
								"aria-label": x(i),
								onclick: x(n).reposts.length > 1 ? () => ut(x(t).eventId) : void 0
							}), void 0, void 0, void 0, "svelte-1rmmgyy");
							{
								let e = j(() => x(r)?.displayName), n = j(() => x(r)?.picture);
								ke(a, {
									get pubkeyHex() {
										return x(t).event.pubkey;
									},
									get displayName() {
										return x(e);
									},
									get src() {
										return x(n);
									},
									get alt() {
										return x(i);
									},
									rootClassName: "notification-avatar",
									imageClassName: "notification-avatar-image",
									fallbackDelayMs: 0
								});
							}
						}), c(e, a);
					}), o(l);
					var u = y(l, 2), p = (e) => {
						let t = j(() => x(n).reposts[0]), r = j(() => K.get(x(t).event.pubkey));
						var i = _t(), a = b(i, !0);
						w((e) => {
							M(i, "title", x(r)?.displayName || x(r)?.name), m(a, e);
						}, [() => x(r)?.displayName || x(r)?.name || ue(x(t).event.pubkey, 12, 4)]), c(e, i);
					};
					h(u, (e) => {
						x(n).reposts.length === 1 && e(p);
					}), w((e) => M(i, "aria-label", e), [() => S()("notifications.repost")]), c(t, r);
				}), o(t), c(e, t);
			};
			h(p, (e) => {
				x(n).reposts.length && e(ee);
			});
			var _ = y(p, 2), v = (e) => {
				var t = xt(), r = D(t), a = (e) => {
					var t = bt(), r = y(D(t), 2), i = b(r, !0), a = y(r, 2), s = b(a, !0);
					o(t), w((e, t) => {
						m(i, e), m(s, t);
					}, [() => S()("zap.receipt.total", { values: { amount: Wt(x(n)).toLocaleString() } }), () => S()("zap.receipt.count", { values: { count: x(n).zaps.length } })]), c(e, t);
				};
				h(r, (e) => {
					x(n).zaps.length > 1 && e(a);
				});
				var s = y(r, 2);
				f(s, 17, () => x(n).zaps, (e) => e.eventId, (e, t) => {
					Ve(e, {
						get event() {
							return x(t).event;
						},
						get rxNostr() {
							return i.rxNostr;
						},
						get relayHints() {
							return x(t).relayUrls;
						},
						showRecipient: !1,
						verifySigner: !1
					});
				}), o(t), w(() => M(t, "data-notification-zap-count", x(n).zaps.length)), c(e, t);
			};
			h(_, (e) => {
				x(n).zaps.length && e(v);
			});
			var te = y(_, 2), ne = (e) => {
				var t = St(), r = D(t);
				{
					let e = j(() => It(x(n))), t = j(() => x(n).reactions.length === 1);
					We(r, {
						get readModel() {
							return x(e);
						},
						onSelectActor: ut,
						get showSingleActorName() {
							return x(t);
						},
						get emojiLoadStateByUrl() {
							return tn.emojiLoadStateByUrl;
						},
						get emojiImageMetaByUrl() {
							return tn.emojiImageMetaByUrl;
						}
					});
				}
				o(t), c(e, t);
			};
			h(te, (e) => {
				x(n).reactions.length && e(ne);
			});
			var C = y(te, 2), re = (e) => {}, ie = j(() => !Gt(x(r)) && x(l) === "zap"), ae = (e) => {
				var t = Ct(), n = T(t);
				{
					let e = j(() => jn(x(s).event, x(s).relayHints));
					dt(n, {
						plain: !0,
						get relayUrls() {
							return x(s).relayHints;
						},
						get event() {
							return x(s).event;
						},
						get profile() {
							return x(s).profile;
						},
						onImageOpen: Mn,
						get loadSensitiveBody() {
							return x(e);
						}
					});
				}
				var r = y(n, 2);
				he(r, () => x(s).event.id), c(e, t);
			}, E = (e) => {
				var n = Ct(), r = T(n), i = (e) => {
					var t = wt();
					c(e, t);
				}, o = (e) => {
					var t = Tt(), n = b(t, !0);
					w((e) => m(n, e), [() => S()("notifications.targetUnavailable")]), c(e, t);
				};
				h(r, (e) => {
					!x(s) || x(s).status === "loading" ? e(i) : e(o, -1);
				});
				var l = y(r, 2), u = (e) => {
					_e(e, {
						variant: "default",
						shape: "pill",
						onClick: () => Q.retryTarget(x(t)),
						children: (e, t) => {
							a();
							var n = g();
							w((e) => m(n, e), [() => S()("notifications.retry")]), c(e, n);
						},
						$$slots: { default: !0 }
					});
				};
				h(l, (e) => {
					x(t) && x(s)?.status !== "loading" && e(u);
				}), c(e, n);
			};
			h(C, (e) => {
				x(ie) ? e(re) : x(s)?.event ? e(ae, 1) : e(E, -1);
			}), c(e, u);
		}, _ = (e) => {
			var t = At(), n = T(t), i = (e) => {
				let t = j(() => vn(x(r))), n = j(() => x(t) ? Q.getTargetSnapshot(x(t).targetEventId, x(t)) : null);
				var i = kt(), l = D(i), u = (e) => {
					var t = Ct(), r = T(t);
					{
						let e = j(() => jn(x(n).event, x(n).relayHints));
						dt(r, {
							get event() {
								return x(n).event;
							},
							get profile() {
								return x(n).profile;
							},
							get relayUrls() {
								return x(n).relayHints;
							},
							get loadSensitiveBody() {
								return x(e);
							},
							onImageOpen: Mn
						});
					}
					var i = y(r, 2);
					he(i, () => x(n).event.id), c(e, t);
				}, d = (e) => {
					var t = Dt(), n = b(t, !0);
					w((e) => m(n, e), [() => S()("postHistory.replyTargetDeleted")]), c(e, t);
				}, f = (e) => {
					var r = Ot(), i = T(r), o = b(i, !0), s = y(i, 2), l = (e) => {
						_e(e, {
							className: "notification-reply-retry",
							variant: "default",
							shape: "pill",
							onClick: () => Q.retryTarget(x(t)),
							children: (e, t) => {
								a();
								var n = g();
								w((e) => m(n, e), [() => S()("postHistory.contextRetry")]), c(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					h(s, (e) => {
						x(t) && e(l);
					}), w((e) => m(o, e), [() => S()(x(n).status === "not-found" ? "postHistory.contextNotFound" : "postHistory.contextFetchFailed")]), c(e, r);
				}, p = (e) => {
					var t = Dt(), n = b(t, !0);
					w((e) => m(n, e), [() => S()("postHistory.contextLoading")]), c(e, t);
				};
				h(l, (e) => {
					x(n)?.status === "resolved" && x(n).event ? e(u) : x(n)?.status === "deleted" ? e(d, 1) : x(n)?.status === "not-found" || x(n)?.status === "error" ? e(f, 2) : e(p, -1);
				}), o(i), w(() => M(i, "id", `${s}-${x(r).eventId}`)), c(e, i);
			};
			h(n, (e) => {
				x(l) === "reply" && x(R)[x(r).eventId] && e(i);
			});
			var u = y(n, 2), d = (e) => {
				{
					let t = j(() => !!x(R)[x(r).eventId]), n = j(() => `${s}-${x(r).eventId}`);
					qe(e, {
						get expanded() {
							return x(t);
						},
						get controls() {
							return x(n);
						},
						onClick: () => yn(x(r))
					});
				}
			};
			h(u, (e) => {
				x(l) === "reply" && e(d);
			});
			var f = y(u, 2);
			{
				let e = j(() => K.get(Ae(x(r).event) ?? "")), t = j(() => jn(x(r).event, x(r).relayUrls));
				dt(f, {
					plain: !0,
					get event() {
						return x(r).event;
					},
					get profile() {
						return x(e);
					},
					get relayUrls() {
						return x(r).relayUrls;
					},
					get loadSensitiveBody() {
						return x(t);
					},
					onImageOpen: Mn
				});
			}
			var p = y(f, 2);
			he(p, () => x(r).eventId), c(e, t);
		};
		h(p, (e) => {
			x(l) === "reaction" || x(l) === "repost" || x(l) === "zap" ? e(ee) : e(_, -1);
		}), o(u), w((e) => {
			M(u, "data-notification-id", x(n).id), M(u, "data-notification-target", x(n).targetId), M(u, "data-notification-events", e);
		}, [() => Tn(x(n))]), c(e, u);
	});
	var Bn = y(zn, 2), Vn = (t) => {
		var r = O(), i = T(r), a = (t) => {
			var r = O(), i = T(r);
			n(i, () => $.cards.length, (t) => {
				var n = Mt();
				e(n, () => (e) => Ke(x(Kt), e, () => x(qt) && $.renderMore())), c(t, n);
			}), c(t, r);
		};
		h(i, (e) => {
			x(qt) && e(a);
		}), c(t, r);
	}, Hn = (t) => {
		var r = Ct(), i = T(r), o = (t) => {
			var r = O(), i = T(r);
			n(i, () => x(Le), (t) => {
				var n = Nt();
				e(n, () => (e) => Ke(x(Kt), e, () => x(qt) && !$.hasMore && Yt())), c(t, n);
			}), c(t, r);
		};
		h(i, (e) => {
			x(qt) && x(Ne) && !x(Jt) && !x(X) && e(o);
		});
		var s = y(i, 2), l = (e) => {
			{
				let t = j(() => x(H) || x(Jt));
				_e(e, {
					className: "notification-load-more",
					variant: "default",
					shape: "pill",
					get disabled() {
						return x(t);
					},
					onClick: Xt,
					children: (e, t) => {
						a();
						var n = g();
						w((e) => m(n, e), [() => S()("notifications.more")]), c(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		};
		h(s, (e) => {
			(x(U) || x(X) || x(Ne) || !x(Ie)) && e(l);
		}), c(t, r);
	};
	h(Bn, (e) => {
		$.hasMore ? e(Vn) : e(Hn, -1);
	}), o(In), ne(In, (e) => F(L, e), () => x(L));
	var Un = y(In, 2), Wn = (e) => {
		Re(e, {
			show: !0,
			get mediaList() {
				return x(rt);
			},
			get currentIndex() {
				return x(q);
			},
			onNavigate: (e) => F(q, e, !0),
			onClose: () => F(q, -1)
		});
	};
	h(Un, (e) => {
		x(q) >= 0 && e(Wn);
	}), w(() => M(In, "aria-busy", x(H))), c(r, Pn);
	var Gn = re(Nn);
	return pe(), Gn;
}
export { It as default };

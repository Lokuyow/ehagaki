import { A as e, B as t, Ct as n, D as r, Dt as i, Ft as a, J as o, K as s, M as c, N as l, Nt as u, Ot as d, Pt as f, R as p, Tt as m, U as h, V as g, X as ee, Z as te, at as _, bt as v, dt as y, f as b, ft as x, gt as ne, ht as S, it as C, j as w, kt as re, lt as T, mt as E, n as ie, o as ae, ot as D, pt as O, q as k, r as A, s as oe, t as se, ut as j, vt as M, x as N, xt as P, y as F } from "./index-client-CqCiFHFs.js";
import { P as ce, Y as le } from "./create-id-Cd4xXLEB.js";
import { d as ue } from "./nostrUtils-DRxQpqWo.js";
import { o as de } from "./ehagakiDb-DHlqLBrT.js";
import { S as fe, m as pe, v as me } from "./postHistoryRepository-D93c3Ew3.js";
import { r as he, u as ge } from "./postHistoryContextFetchService-BKdKpORB.js";
import { t as _e } from "./Button-CTMIHhRx.js";
import { E as I, N as ve, P as ye, T as L, W as be, a as R, d as xe, h as Se, m as Ce, p as we, t as Te, v as Ee } from "./usePostHistoryEmojiState.svelte-BVrk1YhL.js";
import { t as De } from "./ProfileAvatar-Bjv1B87D.js";
import { f as Oe, h as ke } from "./postHistoryLightweightSyncCoordinator-zDTc_kA5.js";
import { c as z, s as B } from "./postReactionUtils-DKBpASf4.js";
import { t as V } from "./inViewportAction.svelte-CeV_wHpD.js";
import { $ as Ae, q as je } from "./App-DLNzR2tf.js";
import { a as Me, c as Ne, h as Pe, o as Fe, p as Ie, u as Le } from "./postBroadcastService-Chf9wsod.js";
import { n as Re } from "./listEdgeObserver-CA9yoaAx.js";
import { i as ze, n as Be, r as Ve, s as He, t as Ue } from "./structuralSharing-Bf9ksMHV.js";
function We(e, t) {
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
			_().then(() => {
				t === r && (i = null, a = e, d(e));
			});
		}
	};
}
var H = /* @__PURE__ */ new WeakMap();
function Ge(e) {
	let t = e.event;
	if (H.has(t)) return H.get(t);
	let n;
	if (t.kind === 7) n = z(t).reference;
	else {
		let e = pe(t);
		n = e ? {
			...e,
			targetKindHint: t.kind === 6 ? 1 : e.targetKindHint,
			excludedKinds: t.kind === 16 ? [1] : void 0
		} : null;
	}
	return H.set(t, n), n;
}
function U(e, t) {
	return e === t || e.length === t.length && e.every((e, n) => e === t[n]);
}
function Ke(e, t) {
	if (!e.length) return t;
	let n = new Map(e.map((e) => [e.id, e])), r = e.length !== t.length, i = t.map((t, i) => {
		let a = n.get(t.id), o = a && a.eventId === t.eventId && a.createdAt === t.createdAt && a.event.id === t.event.id && U(a.relayUrls, t.relayUrls) ? a : t;
		return r ||= o !== e[i], o;
	});
	return r ? i : e;
}
function W(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function qe(e, t) {
	if (!e.length) return t;
	let n = new Map(e.map((e) => [e.id, e])), r = e.length !== t.length, i = t.map((t, i) => {
		let a = n.get(t.id), o = a && a.record === t.record && a.targetId === t.targetId && W(a.reactions, t.reactions) && W(a.reposts, t.reposts) ? a : t;
		return r ||= o !== e[i], o;
	});
	return r ? i : e;
}
var Je = /* @__PURE__ */ new WeakMap();
function Ye(e) {
	let t = Je.get(e);
	if (!t) {
		let n = [...e.reactions, ...e.reposts];
		t = n.length ? n.map((e) => e.eventId) : [e.record.eventId], Je.set(e, t);
	}
	return t;
}
function G(e) {
	return {
		authors: e.authorHint ? [e.authorHint] : e.authorHints?.length ? e.authorHints : null,
		kind: e.targetKindHint ?? null,
		excludedKinds: e.excludedKinds ?? []
	};
}
function K(e, t) {
	let n = e.authors && t.authors ? e.authors.filter((e) => t.authors.includes(e)) : e.authors ?? t.authors, r = e.kind ?? t.kind, i = [.../* @__PURE__ */ new Set([...e.excludedKinds, ...t.excludedKinds])];
	return n?.length === 0 || e.kind != null && t.kind != null && e.kind !== t.kind || r != null && i.includes(r) ? null : {
		authors: n,
		kind: r,
		excludedKinds: i
	};
}
function Xe(e, t) {
	let n = [], r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	for (let a of e) {
		if (i.has(a.eventId)) continue;
		i.add(a.eventId);
		let e = Ge(a), o = e && t(e.eventId), s = e && o && (!B(e, {
			eventId: o.id,
			targetAuthorPubkey: o.pubkey,
			targetKind: o.kind
		}) || e.authorHints?.length && !e.authorHints.includes(o.pubkey) || e.excludedKinds?.includes(o.kind)), c = {
			id: a.id,
			record: a,
			reactions: a.event.kind === 7 ? [a] : [],
			reposts: [6, 16].includes(a.event.kind) ? [a] : []
		};
		if (!e || s) {
			n.push(c);
			continue;
		}
		let l = G(e), u = r.get(e.eventId) ?? [], d = u.find((e) => K(e.constraints, l));
		if (!d) {
			c.targetId = e.eventId, n.push(c), r.set(e.eventId, [...u, {
				group: c,
				constraints: l
			}]);
			continue;
		}
		let f = d.group;
		d.constraints = K(d.constraints, l), f.reactions.push(...c.reactions), f.reposts.push(...c.reposts);
		let p = Ge(f.record);
		(p.targetKindHint != null && e.targetKindHint == null || p.targetKindHint == null && e.targetKindHint == null && p.excludedKinds?.length && !e.excludedKinds?.length) && (f.record = a);
	}
	return n;
}
function Ze(e) {
	let t = typeof IntersectionObserver < "u", r = v(10), i = /* @__PURE__ */ new Map(), a = 0, o = [], s = n(() => {
		let n = e(), s = t ? C(r) : n.length;
		n.forEach((e, t) => {
			Ye(e).some((e) => i.has(e)) && (s = Math.max(s, t + 1));
		});
		let c = /* @__PURE__ */ new Set(), l = new Map(o.map((e) => [e.key, e])), u = o.length !== Math.min(s, n.length), d = n.slice(0, s).map((e, t) => {
			let n;
			for (let t of Ye(e)) {
				let e = i.get(t);
				if (e && !c.has(e)) {
					n = e;
					break;
				}
			}
			n ??= `notification-card-${++a}`, c.add(n);
			let r = l.get(n), s = r && r.group === e ? r : {
				group: e,
				key: n
			};
			return u ||= s !== o[t], s;
		});
		return u && (o = d), o;
	});
	y(() => {
		let e = C(s);
		D(() => {
			i = new Map(e.flatMap(({ group: e, key: t }) => Ye(e).map((e) => [e, t])));
		});
	});
	let c = n(() => C(s).length < e().length);
	function l() {
		return C(c) ? (M(r, Math.max(C(r), C(s).length) + 10), !0) : !1;
	}
	function u() {
		M(r, 10), i.clear(), o = [];
	}
	return {
		get cards() {
			return C(s);
		},
		get hasMore() {
			return C(c);
		},
		renderMore: l,
		reset: u
	};
}
var Qe = class {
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
}, q = Symbol("notification-post-interactions");
function $e(e, t) {
	let n = !1, r = t;
	t = () => !n && r(), se(() => {
		n = !0;
	});
	let i = new Qe(), a = v(0), o = v({}), s = null, c = ne({}), l = He(() => e().rxNostr, t, () => `${e().pubkeyHex}:${JSON.stringify(e().relayConfig)}`);
	j(() => {
		if (C(a), !t() || i.size === 0) return;
		let e = D(() => i.targets()), n = !0, r = de(() => he.getDeletedTargets(e)).subscribe((e) => {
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
			}) && M(a, C(a) + 1);
		},
		unregister(e) {
			i.unregister(e) && M(a, C(a) + 1);
		},
		deleted(e) {
			e && !c[e] && (c[e] = !0);
		},
		get previews() {
			return C(o);
		},
		registerPreview(e) {
			let t = C(o)[e.eventId];
			t?.content === e.content && t.emojiUrls.length === e.emojiUrls.length && t.emojiUrls.every((t, n) => t === e.emojiUrls[n]) || M(o, {
				...C(o),
				[e.eventId]: e
			});
		},
		unregisterPreview(e) {
			if (!(e in C(o))) return;
			let t = { ...C(o) };
			delete t[e], M(o, t);
		},
		setPreviewSupport(e) {
			s = e;
		},
		get preview() {
			return s;
		}
	};
	return re(q, u), u;
}
var J = () => m(q), Y = o("<div><!></div>"), et = {
	hash: "svelte-1d4fz9b",
	code: ".notification-post.svelte-1d4fz9b {min-width:0;}.plain.svelte-1d4fz9b .post-history-related-card {--post-history-related-card-bg: var(--dialog-bg);border-inline-start:0;background:transparent;margin-inline-start:0;}.plain.svelte-1d4fz9b .post-history-related-card-body {padding-inline:0;}.plain.svelte-1d4fz9b .post-preview-footer {margin-inline:0;padding-inline-start:0;}"
};
function tt(e, t) {
	let a = ee();
	d(t, !0), c(e, et);
	let o = () => oe(le, "$_", l), [l, u] = ae(), p = A(t, "profile", 3, null), m = A(t, "relayUrls", 19, () => []), h = A(t, "plain", 3, !1), te = A(t, "keepQuoteUris", 3, !1), _ = `notification-preview-${a}`, y = J(), b = y.preview, ne = n(() => ({
		eventId: _,
		content: t.event.content
	})), S = n(() => me(t.event, m())), re = n(() => y.isDeleted(t.event.id)), E = n(() => C(re) ? {
		...C(S),
		deletedAt: 1
	} : C(S)), ie = n(() => C(re) ? ye({
		kind: t.event.kind,
		sourceContent: o()("postHistory.deleted"),
		tags: []
	}) : [
		6,
		7,
		16
	].includes(t.event.kind) ? R(t.event) : ye({
		kind: t.event.kind,
		sourceContent: t.event.content,
		tags: t.event.tags,
		displayContent: te() ? void 0 : ve(t.event)
	})), se = n(() => C(ie).previewContent.segments.flatMap((e) => e.type === "emoji" ? [e.url] : []));
	j(() => {
		let e = {
			eventId: _,
			content: t.event.content,
			emojiUrls: C(se)
		};
		D(() => y.registerPreview(e));
	}), j(() => () => D(() => y.unregisterPreview(_)));
	let N = v(!1);
	j(() => {
		if (!C(N)) return;
		let e = {
			eventId: t.event.id,
			pubkeyHex: t.event.pubkey
		};
		D(() => y.register(_, e));
	}), j(() => () => D(() => y.unregister(_)));
	let P = n(() => y.props());
	var F = Y();
	let ce;
	var ue = x(F);
	{
		let e = (e) => {
			{
				let t = n(() => b.shouldCollapsePost(C(ne))), r = n(() => b.isPostExpanded(C(ne)));
				Fe(e, {
					placement: "overlay",
					get visible() {
						return C(t);
					},
					get expanded() {
						return C(r);
					},
					get controls() {
						return _;
					},
					onToggle: () => b.togglePostExpanded(_)
				});
			}
		}, r = (e) => {
			var r = k(), i = O(r), a = (e) => {
				{
					let r = n(() => !C(E).deletedAt && t.event.kind !== 42 ? C(P).onReplyPost : void 0), i = n(() => !C(E).deletedAt && t.event.kind !== 42 ? C(P).onQuotePost : void 0);
					Pe(e, {
						get post() {
							return C(E);
						},
						get onReplyPost() {
							return C(r);
						},
						get onQuotePost() {
							return C(i);
						},
						get onReactionPost() {
							return C(P).onReactionPost;
						}
					});
				}
			};
			g(i, (e) => {
				C(P).readOnly || e(a);
			}), s(e, r);
		}, i = (e) => {
			ze(e, {
				get post() {
					return C(E);
				},
				get readOnly() {
					return C(P).readOnly;
				},
				get owner() {
					return C(P).pubkeyHex;
				},
				get rxNostr() {
					return C(P).rxNostr;
				},
				get relayConfig() {
					return C(P).relayConfig;
				},
				get operations() {
					return y.operations;
				},
				get active() {
					return y.active;
				},
				get onDeleted() {
					return y.deleted;
				},
				get onRepost() {
					return C(P).onRepostPost;
				},
				get repostPending() {
					return C(P).repostPending;
				}
			});
		}, a = n(() => !b.isPostExpanded(C(ne)));
		I(ue, {
			get event() {
				return t.event;
			},
			get profile() {
				return p();
			},
			get model() {
				return C(ie);
			},
			get onImageOpen() {
				return t.onImageOpen;
			},
			get loadSensitiveBody() {
				return t.loadSensitiveBody;
			},
			get previewCollapseAction() {
				return b.previewRef;
			},
			get previewCollapseEventId() {
				return _;
			},
			get previewContentId() {
				return _;
			},
			get isTextCollapsed() {
				return C(a);
			},
			get emojiLoadStateByUrl() {
				return b.emojiLoadStateByUrl;
			},
			get emojiImageMetaByUrl() {
				return b.emojiImageMetaByUrl;
			},
			get afterContent() {
				return t.afterContent;
			},
			textOverlay: e,
			footerActions: r,
			footerMenu: i,
			$$slots: {
				textOverlay: !0,
				footerActions: !0,
				footerMenu: !0
			}
		});
	}
	f(F), w(F, (e, t) => V?.(e, t), () => ({
		enabled: !0,
		once: !0,
		rootMargin: "160px",
		onEnterView: () => {
			M(N, !0);
		}
	})), T(() => ce = r(F, 1, "notification-post svelte-1d4fz9b", null, ce, { plain: h() })), s(e, F), i(), u();
}
var X = o("<div class=\"notification-nested-quotes svelte-2oq805\"><!></div>"), nt = {
	hash: "svelte-2oq805",
	code: ".notification-nested-quotes.svelte-2oq805 {display:grid;gap:4px;min-width:0;}"
};
function rt(e, t) {
	d(t, !0), c(e, nt);
	var r = k(), a = O(r);
	p(a, 17, () => t.previews, (e) => e.eventId, (e, r) => {
		var i = k(), a = O(i), o = (e) => {
			let i = (e) => {
				var n = X();
				rt(x(n), {
					get previews() {
						return C(a);
					},
					get sensitiveBody() {
						return t.sensitiveBody;
					},
					get onRetry() {
						return t.onRetry;
					},
					get onImageOpen() {
						return t.onImageOpen;
					}
				}), f(n), s(e, n);
			}, a = n(() => t.getNested?.(C(r).event.id) ?? []);
			{
				let o = n(() => t.sensitiveBody(C(r).event, C(r).relayHints)), s = n(() => !t.getNested), c = n(() => C(a).length > 0 ? i : void 0);
				tt(e, {
					get relayUrls() {
						return C(r).relayHints;
					},
					get event() {
						return C(r).event;
					},
					get profile() {
						return C(r).profile;
					},
					get onImageOpen() {
						return t.onImageOpen;
					},
					get loadSensitiveBody() {
						return C(o);
					},
					get keepQuoteUris() {
						return C(s);
					},
					get afterContent() {
						return C(c);
					}
				});
			}
		}, c = (e) => {
			L(e, {
				get preview() {
					return C(r);
				},
				get onImageOpen() {
					return t.onImageOpen;
				},
				onRetry: (e) => t.onRetry(e)
			});
		};
		g(a, (e) => {
			C(r).status === "resolved" ? e(o) : e(c, -1);
		}), s(e, i);
	}), s(e, r), i();
}
var it = o("<p> </p>"), at = o("<span class=\"post-preview-reaction-count\"> </span>"), ot = o("<span class=\"notification-repost-name svelte-1rmmgyy\"> </span>"), st = o("<span class=\"notification-kind-icon notification-repost-icon svg-icon svelte-1rmmgyy\" role=\"img\"></span> <!> <div class=\"post-preview-reaction-actors svelte-1rmmgyy\"></div> <!>", 1), ct = o("<div class=\"notification-actor svelte-1rmmgyy\"><!></div>"), lt = o("<div class=\"notification-reaction svelte-1rmmgyy\"><!></div>"), ut = o("<!> <!>", 1), dt = o("<div class=\"notification-target-placeholder svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), ft = o("<p role=\"status\"> </p>"), pt = o("<!> <!>  <!>", 1), mt = o("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p>"), ht = o("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p> <!>", 1), gt = o("<div class=\"notification-reply-parent svelte-1rmmgyy\"><!></div>"), _t = o("<!> <!> <!> <!>", 1), vt = o("<article class=\"notification-entry svelte-1rmmgyy\"><!></article>"), yt = o("<div class=\"notification-render-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), bt = o("<div class=\"notification-local-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), xt = o("<!> <div class=\"notification-list svelte-1rmmgyy\"><!> <!> <!></div> <!>", 1), St = {
	hash: "svelte-1rmmgyy",
	code: ".notification-target-placeholder.svelte-1rmmgyy {height:100px;border-radius:4px;background:var(--text);opacity:.05;}.notification-list.svelte-1rmmgyy {width:100%;display:grid;min-width:0;overflow-wrap:anywhere;}.notification-render-sentinel.svelte-1rmmgyy, .notification-local-sentinel.svelte-1rmmgyy {height:1px;}.notification-list.svelte-1rmmgyy .notification-load-more {margin-top:8px;}.notification-entry.svelte-1rmmgyy {display:grid;min-width:0;gap:6px;padding-block:8px;border-bottom:1px solid var(--border-hr);}.notification-entry.svelte-1rmmgyy .notification-post, .notification-entry.svelte-1rmmgyy .post-history-quote-status-card, .notification-target-placeholder.svelte-1rmmgyy {margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy {display:grid;gap:6px;min-width:0;margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy p:where(.svelte-1rmmgyy) {margin:0;}.notification-reply-parent.svelte-1rmmgyy .notification-reply-retry {height:36px;justify-self:start;}.notification-reply-parent.svelte-1rmmgyy .notification-post {margin-inline-start:0;}\n    /* A chip keeps a 34px single row and grows when many avatars wrap, instead of overflowing its fixed height. */.notification-entry.svelte-1rmmgyy .post-preview-reaction-chip {min-height:34px;box-sizing:border-box;max-width:100%;min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-summary {flex-shrink:0;flex-wrap:nowrap;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-actors {min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-count, .notification-repost-chip.svelte-1rmmgyy > .notification-kind-icon:where(.svelte-1rmmgyy) {flex-shrink:0;white-space:nowrap;overflow-wrap:normal;}.notification-repost-chip.svelte-1rmmgyy {max-width:100%;min-width:0;font:inherit;}.notification-reposter.svelte-1rmmgyy {padding:0;min-height:0;border:0;background:transparent;color:inherit;}button.notification-repost-chip.svelte-1rmmgyy > .post-preview-reaction-actors:where(.svelte-1rmmgyy) {flex-shrink:0;}.notification-repost-name.svelte-1rmmgyy {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.notification-actor.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-reaction.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-actor.svelte-1rmmgyy + .notification-reaction:where(.svelte-1rmmgyy) {margin-top:-2px;}.notification-reaction.svelte-1rmmgyy .post-preview-reactions-panel {padding:0;min-width:0;max-width:100%;}.notification-reaction.svelte-1rmmgyy .post-preview-reaction-symbol {--icon-hover-color: rgb(249, 24, 128);--icon-selected-hover-color: rgb(249, 24, 128);}.notification-actor.svelte-1rmmgyy .notification-avatar {display:block;width:100%;height:100%;flex:0 0 auto;border-radius:50%;overflow:hidden;}.notification-actor.svelte-1rmmgyy .notification-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.notification-kind-icon.svelte-1rmmgyy {--icon-size: 22px;--svg: currentColor;--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);width:22px;height:22px;flex:0 0 22px;}.notification-repost-icon.svelte-1rmmgyy {--svg: var(--accent-color);mask-image:var(--ehagaki-icon-7265706f73742e737667);}"
};
function Ct(r, o) {
	let m = ee();
	d(o, !0), c(r, St);
	let w = () => oe(le, "$_", re), [re, pe] = ae(), he = (e, t = a) => {
		{
			let r = n(() => Jt.getQuotePreviewsByEventId(t()));
			rt(e, {
				get previews() {
					return C(r);
				},
				getNested: (e) => Jt.getNestedQuotePreviews(e),
				sensitiveBody: hn,
				onRetry: (e) => Jt.retryQuotePreview(e),
				onImageOpen: gn
			});
		}
	}, I = A(o, "show", 11, !1), ve = A(o, "readOnly", 3, !1), ye = A(o, "presentationReady", 3, !1), L = v(null), R = v(ne({})), z = We(() => C(L), () => I() && C(W) && !C(G)), B = v([]), V = v(100), Pe = v(!1), Fe = v(!1), ze = v(0), He = v(!1), H = v(!1), U = v(!1), W = v(!1), Je = v(!1), G = v(!1), K = new ce(), Qe = v([]), q = v(-1), J = null, Y = v(0), et = v(0), X = v(!1), nt = $e(() => ({
		show: I(),
		pubkeyHex: o.pubkeyHex,
		rxNostr: o.rxNostr,
		relayConfig: o.relayConfig,
		onClose: o.onClose,
		readOnly: ve(),
		onReplyPost: (e) => pn(e, !1),
		onReactionPost: (e) => pn(e, !0),
		onQuotePost: (e) => {
			let t = o.onQuotePost?.(e) ?? !1;
			return t && Xt(), t;
		},
		onRepostPost: o.onRepostPost,
		repostPending: o.repostPending
	}), () => I() && C(W) && !C(G));
	function Ct(e) {
		let t = C(B).find((t) => t.eventId === e);
		if (!t || !o.onOpenTarget) return;
		let n = me(t.event, t.relayUrls);
		Xt() && o.onOpenTarget(n);
	}
	let wt = (e) => e.map(({ event: e }) => ({
		eventId: e.id,
		authorPubkey: e.pubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags,
		createdAt: e.created_at
	})), Tt = /* @__PURE__ */ new WeakMap();
	function Et(e) {
		let t = Ue(Tt.get(e), Le(wt(e.reactions), K));
		return Tt.set(e, t), t;
	}
	let Dt = /* @__PURE__ */ new WeakMap();
	function Ot(e) {
		let t = Dt.get(e);
		return t || (t = Le(wt(e.reactions)).groups.flatMap((e) => e.emojiUrl ? [e.emojiUrl] : []), Dt.set(e, t)), t;
	}
	let Z = be({
		getShow: () => I() && C(W) && !C(G),
		getRxNostr: () => o.rxNostr
	}), kt = Z.subscribe((e, t) => {
		K.get(e) !== t && K.set(e, t);
	}), Q = Se(Ce({
		getShow: () => I() && C(W) && !C(G),
		getOwner: () => o.pubkeyHex,
		getRxNostr: () => o.rxNostr,
		getRelayConfig: () => o.relayConfig,
		profileSyncCoordinator: Z,
		notificationPreviews: !0
	}), () => I() && C(W) && !C(G)), At = [], jt = n(() => At = qe(At, Xe(C(B), (e) => Q.getTargetSnapshot(e)?.event ?? null))), $ = Ze(() => C(jt)), Mt = n(() => C(L)?.closest(".dialog-content") ?? null), Nt = n(() => I() && C(W) && ye() && !C(G) && C(q) < 0), Pt = n(() => C(He) && C(ze) !== C(V) && !C(X));
	function Ft() {
		return !C(Pe) || C(X) || C(ze) !== C(V) ? !1 : (M(V, C(V) + 100), !0);
	}
	function It() {
		C(U) || C(X) ? fn(C(Je)) : C(Pe) ? Ft() : fn(!0);
	}
	let Lt = Me({
		getShow: () => I() && !C(G),
		getPosts: () => Object.values(nt.previews),
		getContainer: () => C(L)
	}), Rt = n(() => [.../* @__PURE__ */ new Set([...$.cards.flatMap(({ group: e }) => Ot(e)), ...Object.values(nt.previews).flatMap((e) => e.emojiUrls)])].join("\n")), zt = n(() => C(Rt) ? C(Rt).split("\n") : []), Bt = Te({
		getShow: () => I() && !C(G),
		getEmojiUrls: () => C(zt),
		onStateChanged: () => Lt.remeasure()
	});
	nt.setPreviewSupport({
		previewRef: Lt.previewRef,
		isPostExpanded: Lt.isPostExpanded,
		shouldCollapsePost: Lt.shouldCollapsePost,
		togglePostExpanded: Lt.togglePostExpanded,
		get emojiLoadStateByUrl() {
			return Bt.emojiLoadStateByUrl;
		},
		get emojiImageMetaByUrl() {
			return Bt.emojiImageMetaByUrl;
		}
	});
	let Vt = [], Ht = n(() => {
		let e = new Set($.cards.flatMap(({ group: e }) => Ye(e))), t = C(B).filter((t) => e.has(t.eventId));
		return (t.length !== Vt.length || t.some((e, t) => e !== Vt[t])) && (Vt = t), Vt;
	});
	j(() => {
		C(L) && z.observe(C(L));
	}), y(() => {
		C(jt), C(L), D(() => z.preserve());
	});
	let Ut = /* @__PURE__ */ new WeakMap();
	function Wt(e) {
		let t = Ut.get(e);
		return t || (t = me(e.event, e.relayUrls), Ut.set(e, t)), t;
	}
	let Gt = [], Kt = n(() => {
		let e = C(Ht).filter((e) => [
			1,
			42,
			1111
		].includes(e.event.kind)).map(Wt);
		return (e.length !== Gt.length || e.some((e, t) => e !== Gt[t])) && (Gt = e), Gt;
	}), qt = n(() => {
		let e = [];
		for (let { group: t } of $.cards) {
			let n = t.record;
			if ([
				6,
				7,
				16
			].includes(n.event.kind)) {
				let t = sn(n);
				t?.event && e.push({
					event: t.event,
					relayHints: t.relayHints
				});
			} else if (C(R)[n.eventId]) {
				let t = tn(n), r = t ? Q.getTargetSnapshot(t.targetEventId, t) : null;
				r?.status === "resolved" && r.event && e.push({
					event: r.event,
					relayHints: r.relayHints
				});
			}
		}
		return e;
	}), Jt = xe({
		getShow: () => I() && C(W) && !C(G),
		getPosts: () => C(Kt),
		getSourceEvents: () => C(qt),
		getRxNostr: () => o.rxNostr,
		getRelayConfig: () => o.relayConfig,
		profileSyncCoordinator: Z,
		relatedTargetResolver: Q
	});
	function Yt() {
		z.reset(), M(G, !0), $.reset(), P(Y), J?.cancel(), J = null, M(H, !1), M(B, []), K.clear(), M(Qe, []), M(q, -1), mn.clear(), M(R, {}, !0), Q.reset(), Z.reset();
	}
	function Xt() {
		return C(q) >= 0 ? !1 : (Yt(), o.onClose(), !0);
	}
	function Zt() {
		return C(q) >= 0;
	}
	let Qt = !1;
	j(() => {
		if (!C(He) || Qt || !I() || C(G)) return;
		let e = o.pubkeyHex;
		_().then(() => {
			!I() || C(G) || o.pubkeyHex !== e || Qt || (Qt = !0, o.onInitialReady?.());
		});
	}), j(() => {
		I() && C(W) && !C(G) || D(() => z.reset());
	}), ie(() => {
		let e = () => {
			M(W, document.visibilityState === "visible");
		};
		return e(), document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e);
	}), j(() => {
		let e = o.pubkeyHex, t = C(V);
		if (C(et), !I() || !e || C(G)) return;
		let n = !0, r = 0, i = () => n && I() && !C(G) && o.pubkeyHex === e && C(V) === t, a = de(() => Oe.list(e, t + 1)).subscribe({
			next: (n) => {
				if (!i()) return;
				let a = ++r, o = () => i() && a === r, s = n.slice(0, t), c = () => {
					o() && (M(X, !1), M(B, Ke(C(B), s)), M(Pe, n.length > t), M(ze, t, !0), M(He, !0));
				}, l = n.length > t ? z.visibleSourceIds() : [], u = l.length ? new Set(s.map((e) => e.eventId)) : null;
				if (u && !l.every((e) => u.has(e))) {
					let n = C(B).filter((e) => l.includes(e.eventId)).at(-1)?.eventId ?? l.at(-1);
					Oe.requiredLimitForEvent(e, n).then((e) => {
						o() && (e && e > t ? M(V, Math.max(C(V), e), !0) : c());
					}).catch(() => {
						o() && (M(U, !0), c());
					});
				} else c();
			},
			error: () => {
				i() && (M(X, !0), M(U, !0), M(He, !0));
			}
		});
		return () => {
			n = !1, a.unsubscribe();
		};
	}), j(() => {
		let e = o.pubkeyHex, t = C(Y);
		if (!I() || !C(W) || !ye() || C(X) || C(G) || !e) return;
		let n = !0, r = () => n && I() && C(W) && ye() && !C(G) && C(Y) === t && o.pubkeyHex === e, i = de(() => Oe.unreadEventIds(e)).subscribe({
			next: (t) => {
				t.length && r() && _().then(() => Oe.markRead(e, t, r)).catch(() => {
					r() && M(U, !0);
				});
			},
			error: () => {
				r() && M(U, !0);
			}
		});
		return () => {
			n = !1, i.unsubscribe();
		};
	}), j(() => {
		if (I() && C(W) && !C(G)) for (let e of C(Ht)) Z.ensureProfile(e.event.pubkey, e.relayUrls);
	});
	function $t(e) {
		let t = Ge(e);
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
	let en = /* @__PURE__ */ new WeakMap();
	function tn(e) {
		if (en.has(e)) return en.get(e);
		let t = Ee({
			event: e.event,
			relayUrls: e.relayUrls,
			sources: ["inbound-sync"]
		}), n = we.buildContext(Wt(e), e.eventId, t), r = n ? we.toDescriptor(n, "notification-reply-parents") : null;
		return en.set(e, r), r;
	}
	function nn(e) {
		if (!I() || C(G)) return;
		let t = tn(e);
		if (!t) return;
		let n = !C(R)[e.eventId];
		M(R, {
			...C(R),
			[e.eventId]: n
		}, !0), n && Q.ensureTarget(t);
	}
	let rn = /* @__PURE__ */ new WeakMap();
	function an(e) {
		if (rn.has(e)) return rn.get(e);
		let t = $t(e.record), n = t ? {
			...t,
			relayHints: [...new Set([...e.reactions, ...e.reposts].flatMap((e) => $t(e)?.relayHints ?? []))]
		} : null;
		return rn.set(e, n), n;
	}
	let on = /* @__PURE__ */ new WeakMap();
	function sn(e) {
		let t = Ge(e), n = t ? Q.getTargetSnapshot(t.eventId) : null;
		if (!n?.event || !t) return n;
		let r = on.get(n), i = r?.get(e);
		if (i) return i;
		let a = (e.event.kind === 6 ? n.event.kind === 1 : e.event.kind !== 16 || n.event.kind !== 1) && fe(n.event, t) ? n : {
			...n,
			event: null,
			status: "error"
		};
		return r || (r = /* @__PURE__ */ new WeakMap(), on.set(n, r)), r.set(e, a), a;
	}
	let cn = /* @__PURE__ */ new WeakMap();
	function ln(e) {
		let t = cn.get(e);
		return t === void 0 && (t = JSON.stringify(Ye(e)), cn.set(e, t)), t;
	}
	let un = /* @__PURE__ */ new WeakMap();
	function dn(e) {
		let t = un.get(e);
		return t === void 0 && (t = ke(e.event, e.ownerPubkeyHex), un.set(e, t)), t;
	}
	j(() => {
		if (!I() || !C(W) || C(G)) return;
		C(Ht);
		let e = D(() => $.cards.map((e) => e.group).flatMap((e) => {
			let t = e.record;
			if (![
				6,
				7,
				16
			].includes(t.event.kind)) return [];
			let n = an(e);
			return n && Q.getTargetSnapshot(n.targetEventId)?.event && sn(t)?.status === "error" ? [] : n ? [n] : [];
		})), t = !0, n = /* @__PURE__ */ new Map();
		for (let t of e) n.set(t.targetEventId, [...n.get(t.targetEventId) ?? [], t]);
		return D(() => {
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
	async function fn(e = !1) {
		if (C(X) && (M(X, !1), P(et)), C(H) || !I() || !C(W) || C(G) || !o.pubkeyHex || !o.rxNostr) return;
		let t = C(Y), n = o.pubkeyHex, r = o.rxNostr, i = ge(o.relayConfig), a = () => I() && C(W) && !C(G) && t === C(Y) && n === o.pubkeyHex && r === o.rxNostr && i === ge(o.relayConfig);
		M(H, !0), M(U, !1), M(Je, e, !0);
		let s = Ae(r, {
			ownerPubkeyHex: n,
			relayConfig: o.relayConfig,
			older: e,
			reconcileDirectReplyCandidates: o.reconcileDirectReplyCandidates,
			isActive: a
		});
		J = s;
		try {
			let t = await s.promise;
			if (!a()) return;
			M(U, !!t && t.status !== "success", !0), t?.maybeIncomplete && M(Fe, !1), e && (M(Fe, !t || t.notificationsExhausted === !0, !0), M(V, C(V) + 100));
		} catch {
			a() && M(U, !0);
		} finally {
			J === s && (J = null, M(H, !1));
		}
	}
	j(() => {
		let e = I(), t = o.pubkeyHex;
		o.rxNostr;
		let n = C(W);
		if (ge(o.relayConfig), e && t && n && !C(G)) return D(() => {
			P(Y), J?.cancel(), J = null, M(H, !1), fn();
		}), () => {
			P(Y), J?.cancel(), J = null, M(H, !1), M(R, {}, !0), Q.reset(), Z.reset();
		};
	});
	async function pn(e, t) {
		let n = C(Y), r = await (t ? o.onReactionPost(e) : o.onReplyPost(e));
		return r && n === C(Y) && !C(G) && Xt(), r;
	}
	let mn = Be();
	function hn(e, t = []) {
		return mn.get(e, {
			ownerPubkey: o.pubkeyHex,
			rxNostr: o.rxNostr,
			relayConfig: o.relayConfig
		}, t);
	}
	function gn(e) {
		M(Qe, e.mediaList), M(q, e.index, !0);
	}
	se(() => {
		Yt(), kt(), Z.dispose();
	});
	var _n = {
		invalidateSession: Yt,
		isFullscreen: Zt
	}, vn = xt(), yn = O(vn);
	Ie(yn, {
		result: null,
		get saveFailure() {
			return o.repostSaveFailure;
		},
		get pending() {
			return o.repostPending;
		},
		get onRetrySave() {
			return o.onRetryRepostSave;
		}
	});
	var bn = S(yn, 2), xn = x(bn), Sn = (e) => {
		var t = it(), n = E(t, !0);
		T((e) => h(n, e), [() => w()("notifications.empty")]), s(e, t);
	};
	g(xn, (e) => {
		!C(He) || C(H) || C(U) || C(X) || C(B).length || e(Sn);
	});
	var Cn = S(xn, 2);
	p(Cn, 17, () => $.cards, (e) => e.key, (e, t) => {
		let r = n(() => C(t).group), i = n(() => C(r).record), a = n(() => dn(C(i)));
		var o = vt(), c = x(o), d = (e) => {
			let t = n(() => an(C(r))), a = n(() => sn(C(i)));
			var o = pt(), c = O(o), d = (e) => {
				var t = ct(), i = x(t);
				l(i, () => C(r).reposts.length === 1 ? "button" : "div", !1, (e, t) => {
					F(e, () => ({
						type: C(r).reposts.length === 1 ? "button" : void 0,
						role: C(r).reposts.length === 1 ? "button" : void 0,
						"data-notification-event": C(r).reposts.length === 1 ? C(r).reposts[0].eventId : void 0,
						class: "notification-repost-chip post-preview-reaction-chip",
						onclick: C(r).reposts.length === 1 ? () => Ct(C(r).reposts[0].eventId) : void 0
					}), void 0, void 0, void 0, "svelte-1rmmgyy");
					var i = st(), a = O(i), o = S(a, 2), c = (e) => {
						var t = at(), n = E(t, !0);
						T(() => h(n, C(r).reposts.length)), s(e, t);
					};
					g(o, (e) => {
						C(r).reposts.length > 1 && e(c);
					});
					var u = S(o, 2);
					p(u, 21, () => C(r).reposts, (e) => e.eventId, (e, t) => {
						let i = n(() => K.get(C(t).event.pubkey)), a = n(() => C(i)?.displayName || C(i)?.name || ue(C(t).event.pubkey, 12, 4));
						var o = k(), c = O(o);
						l(c, () => C(r).reposts.length > 1 ? "button" : "span", !1, (e, o) => {
							F(e, () => ({
								type: C(r).reposts.length > 1 ? "button" : void 0,
								role: C(r).reposts.length > 1 ? "button" : void 0,
								"data-notification-event": C(t).eventId,
								class: "notification-reposter post-preview-reaction-actor",
								title: C(a),
								"aria-label": C(a),
								onclick: C(r).reposts.length > 1 ? () => Ct(C(t).eventId) : void 0
							}), void 0, void 0, void 0, "svelte-1rmmgyy");
							{
								let e = n(() => C(i)?.displayName), r = n(() => C(i)?.picture);
								De(o, {
									get pubkeyHex() {
										return C(t).event.pubkey;
									},
									get displayName() {
										return C(e);
									},
									get src() {
										return C(r);
									},
									get alt() {
										return C(a);
									},
									rootClassName: "notification-avatar",
									imageClassName: "notification-avatar-image",
									fallbackDelayMs: 0
								});
							}
						}), s(e, o);
					}), f(u);
					var d = S(u, 2), m = (e) => {
						let t = n(() => C(r).reposts[0]), i = n(() => K.get(C(t).event.pubkey));
						var a = ot(), o = E(a, !0);
						T((e) => {
							N(a, "title", C(i)?.displayName || C(i)?.name), h(o, e);
						}, [() => C(i)?.displayName || C(i)?.name || ue(C(t).event.pubkey, 12, 4)]), s(e, a);
					};
					g(d, (e) => {
						C(r).reposts.length === 1 && e(m);
					}), T((e) => N(a, "aria-label", e), [() => w()("notifications.repost")]), s(t, i);
				}), f(t), s(e, t);
			};
			g(c, (e) => {
				C(r).reposts.length && e(d);
			});
			var m = S(c, 2), ee = (e) => {
				var t = lt(), i = x(t);
				{
					let e = n(() => Et(C(r))), t = n(() => C(r).reactions.length === 1);
					Ne(i, {
						get readModel() {
							return C(e);
						},
						onSelectActor: Ct,
						get showSingleActorName() {
							return C(t);
						},
						get emojiLoadStateByUrl() {
							return Bt.emojiLoadStateByUrl;
						},
						get emojiImageMetaByUrl() {
							return Bt.emojiImageMetaByUrl;
						}
					});
				}
				f(t), s(e, t);
			};
			g(m, (e) => {
				C(r).reactions.length && e(ee);
			});
			var _ = S(m, 2), v = (e) => {
				var t = ut(), r = O(t);
				{
					let e = n(() => hn(C(a).event, C(a).relayHints));
					tt(r, {
						plain: !0,
						get relayUrls() {
							return C(a).relayHints;
						},
						get event() {
							return C(a).event;
						},
						get profile() {
							return C(a).profile;
						},
						onImageOpen: gn,
						get loadSensitiveBody() {
							return C(e);
						}
					});
				}
				var i = S(r, 2);
				he(i, () => C(a).event.id), s(e, t);
			}, y = (e) => {
				var n = ut(), r = O(n), i = (e) => {
					var t = dt();
					s(e, t);
				}, o = (e) => {
					var t = ft(), n = E(t, !0);
					T((e) => h(n, e), [() => w()("notifications.targetUnavailable")]), s(e, t);
				};
				g(r, (e) => {
					!C(a) || C(a).status === "loading" ? e(i) : e(o, -1);
				});
				var c = S(r, 2), l = (e) => {
					_e(e, {
						variant: "default",
						shape: "pill",
						onClick: () => Q.retryTarget(C(t)),
						children: (e, t) => {
							u();
							var n = te();
							T((e) => h(n, e), [() => w()("notifications.retry")]), s(e, n);
						},
						$$slots: { default: !0 }
					});
				};
				g(c, (e) => {
					C(t) && C(a)?.status !== "loading" && e(l);
				}), s(e, n);
			};
			g(_, (e) => {
				C(a)?.event ? e(v) : e(y, -1);
			}), s(e, o);
		}, ee = (e) => {
			var t = _t(), r = O(t), o = (e) => {
				let t = n(() => tn(C(i))), r = n(() => C(t) ? Q.getTargetSnapshot(C(t).targetEventId, C(t)) : null);
				var a = gt(), o = x(a), c = (e) => {
					var t = ut(), i = O(t);
					{
						let e = n(() => hn(C(r).event, C(r).relayHints));
						tt(i, {
							get event() {
								return C(r).event;
							},
							get profile() {
								return C(r).profile;
							},
							get relayUrls() {
								return C(r).relayHints;
							},
							get loadSensitiveBody() {
								return C(e);
							},
							onImageOpen: gn
						});
					}
					var a = S(i, 2);
					he(a, () => C(r).event.id), s(e, t);
				}, l = (e) => {
					var t = mt(), n = E(t, !0);
					T((e) => h(n, e), [() => w()("postHistory.replyTargetDeleted")]), s(e, t);
				}, d = (e) => {
					var n = ht(), i = O(n), a = E(i, !0), o = S(i, 2), c = (e) => {
						_e(e, {
							className: "notification-reply-retry",
							variant: "default",
							shape: "pill",
							onClick: () => Q.retryTarget(C(t)),
							children: (e, t) => {
								u();
								var n = te();
								T((e) => h(n, e), [() => w()("postHistory.contextRetry")]), s(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					g(o, (e) => {
						C(t) && e(c);
					}), T((e) => h(a, e), [() => w()(C(r).status === "not-found" ? "postHistory.contextNotFound" : "postHistory.contextFetchFailed")]), s(e, n);
				}, p = (e) => {
					var t = mt(), n = E(t, !0);
					T((e) => h(n, e), [() => w()("postHistory.contextLoading")]), s(e, t);
				};
				g(o, (e) => {
					C(r)?.status === "resolved" && C(r).event ? e(c) : C(r)?.status === "deleted" ? e(l, 1) : C(r)?.status === "not-found" || C(r)?.status === "error" ? e(d, 2) : e(p, -1);
				}), f(a), T(() => N(a, "id", `${m}-${C(i).eventId}`)), s(e, a);
			};
			g(r, (e) => {
				C(a) === "reply" && C(R)[C(i).eventId] && e(o);
			});
			var c = S(r, 2), l = (e) => {
				{
					let t = n(() => !!C(R)[C(i).eventId]), r = n(() => `${m}-${C(i).eventId}`);
					Ve(e, {
						get expanded() {
							return C(t);
						},
						get controls() {
							return C(r);
						},
						onClick: () => nn(C(i))
					});
				}
			};
			g(c, (e) => {
				C(a) === "reply" && e(l);
			});
			var d = S(c, 2);
			{
				let e = n(() => K.get(C(i).event.pubkey)), t = n(() => hn(C(i).event, C(i).relayUrls));
				tt(d, {
					plain: !0,
					get event() {
						return C(i).event;
					},
					get profile() {
						return C(e);
					},
					get relayUrls() {
						return C(i).relayUrls;
					},
					get loadSensitiveBody() {
						return C(t);
					},
					onImageOpen: gn
				});
			}
			var p = S(d, 2);
			he(p, () => C(i).eventId), s(e, t);
		};
		g(c, (e) => {
			C(a) === "reaction" || C(a) === "repost" ? e(d) : e(ee, -1);
		}), f(o), T((e) => {
			N(o, "data-notification-id", C(r).id), N(o, "data-notification-target", C(r).targetId), N(o, "data-notification-events", e);
		}, [() => ln(C(r))]), s(e, o);
	});
	var wn = S(Cn, 2), Tn = (n) => {
		var r = k(), i = O(r), a = (n) => {
			var r = k(), i = O(r);
			t(i, () => $.cards.length, (t) => {
				var n = yt();
				e(n, () => (e) => Re(C(Mt), e, () => C(Nt) && $.renderMore())), s(t, n);
			}), s(n, r);
		};
		g(i, (e) => {
			C(Nt) && e(a);
		}), s(n, r);
	}, En = (r) => {
		var i = ut(), a = O(i), o = (n) => {
			var r = k(), i = O(r);
			t(i, () => C(ze), (t) => {
				var n = bt();
				e(n, () => (e) => Re(C(Mt), e, () => C(Nt) && !$.hasMore && Ft())), s(t, n);
			}), s(n, r);
		};
		g(a, (e) => {
			C(Nt) && C(Pe) && !C(Pt) && !C(X) && e(o);
		});
		var c = S(a, 2), l = (e) => {
			{
				let t = n(() => C(H) || C(Pt));
				_e(e, {
					className: "notification-load-more",
					variant: "default",
					shape: "pill",
					get disabled() {
						return C(t);
					},
					onClick: It,
					children: (e, t) => {
						u();
						var n = te();
						T((e) => h(n, e), [() => w()("notifications.more")]), s(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		};
		g(c, (e) => {
			(C(U) || C(X) || C(Pe) || !C(Fe)) && e(l);
		}), s(r, i);
	};
	g(wn, (e) => {
		$.hasMore ? e(Tn) : e(En, -1);
	}), f(bn), b(bn, (e) => M(L, e), () => C(L));
	var Dn = S(bn, 2), On = (e) => {
		je(e, {
			show: !0,
			get mediaList() {
				return C(Qe);
			},
			get currentIndex() {
				return C(q);
			},
			onNavigate: (e) => M(q, e, !0),
			onClose: () => M(q, -1)
		});
	};
	g(Dn, (e) => {
		C(q) >= 0 && e(On);
	}), T(() => N(bn, "aria-busy", C(H))), s(r, vn);
	var kn = i(_n);
	return pe(), kn;
}
export { Ct as default };

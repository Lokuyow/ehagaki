import { Ar as e, At as t, Bn as n, Ea as r, Es as i, Hn as a, Ht as o, Kn as s, Lt as c, Mr as l, Mt as u, Oa as d, Oc as f, Qo as p, Rn as m, Sn as h, Ss as ee, Ta as g, Ui as te, Un as ne, Va as re, Vn as ie, Vt as ae, Xn as oe, Yc as se, Yn as _, ec as ce, fl as le, fn as ue, ft as de, gt as et, ht as tt, in as v, jt as nt, kr as rt, kt as it, mt as at, qn as ot, ss as st, u as ct, wa as y, wc as b, yt as lt, zn as ut } from "./App-B3jIg9zH.js";
import { $ as dt, A as en, At as tn, B as nn, D as x, Dt as S, E as rn, It as an, J as C, K as w, M as on, Mt as sn, N as cn, Nt as T, Q as ln, R as un, St as dn, U as E, V as D, X as er, Z as tr, _t as nr, at as rr, dt as ir, f as ar, gt as O, ht as k, it as A, j as or, jt as sr, kt as cr, lt as j, mt as M, n as lr, o as ur, ot as N, pt as P, q as F, r as dr, s as ei, t as ti, ut as I, wt as L, x as R, xt as z, y as ni, yt as B } from "./index-client-B10c4WQM.js";
import { n as ri } from "./listEdgeObserver-CuC4q6YD.js";
import { a as ii, i as ai, n as oi, o as si, r as ci, s as V, t as li } from "./structuralSharing-BSRPU4gy.js";
import { d as ui, h as H, l as di, m as ea, o as ta, s as U } from "./usePostHistoryCopyNevent.svelte-svoeA_vd.js";
import { t as na } from "./EmptyStamp-BN7ku1dg.js";
function ra(e, t) {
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
	return ti(() => s()), {
		reset: f,
		observe: function(e) {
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
		},
		visibleSourceIds: () => {
			let e = i ?? u();
			return e && !e.atTop ? e.anchors.flatMap((e) => e.ids) : [];
		},
		preserve() {
			let e = i ?? u();
			if (!e) return;
			i = e;
			let t = ++r;
			rr().then(() => {
				t === r && (i = null, a = e, d(e));
			});
		}
	};
}
var W = 5;
function ia(e, t = () => !0) {
	let r = typeof IntersectionObserver < "u", i = z(nr(10)), a = /* @__PURE__ */ new Map(), o = 0, s = [], c = L(() => {
		let c = e(), l = r ? t() ? A(i) : W : c.length;
		c.forEach((e, t) => {
			n(e).some((e) => a.has(e)) && (l = Math.max(l, t + 1));
		});
		let u = /* @__PURE__ */ new Set(), d = new Map(s.map((e) => [e.key, e])), f = s.length !== Math.min(l, c.length), p = c.slice(0, l).map((e, t) => {
			let r;
			for (let t of n(e)) {
				let e = a.get(t);
				if (e && !u.has(e)) {
					r = e;
					break;
				}
			}
			r ??= `notification-card-${++o}`, u.add(r);
			let i = d.get(r), c = i && i.group === e ? i : {
				group: e,
				key: r
			};
			return f ||= c !== s[t], c;
		});
		return f && (s = p), s;
	});
	ir(() => {
		let e = A(c);
		N(() => {
			a = new Map(e.flatMap(({ group: e, key: t }) => n(e).map((e) => [e, t])));
		});
	});
	let l = L(() => A(c).length < e().length);
	return {
		get cards() {
			return A(c);
		},
		get hasMore() {
			return A(l);
		},
		renderMore: function() {
			return A(l) ? (B(i, Math.max(A(i), A(c).length) + 10), !0) : !1;
		},
		reset: function() {
			B(i, 10, !0), a.clear(), s = [];
		}
	};
}
var aa = class {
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
}, G = Symbol("notification-post-interactions");
function oa(e, t) {
	let n = !1, r = t;
	t = () => !n && r(), ti(() => {
		n = !0;
	});
	let i = new aa(), a = z(0), o = z({}), s = null, c = nr({}), l = V(() => e().rxNostr, t, () => `${e().pubkeyHex}:${JSON.stringify(e().relayConfig)}`);
	I(() => {
		if (A(a), !t() || i.size === 0) return;
		let e = N(() => i.targets()), n = !0, r = le(() => st.getDeletedTargets(e)).subscribe((e) => {
			if (!n) return;
			let t = /* @__PURE__ */ new Set();
			for (let n of e.values()) for (let e of n) t.add(e);
			for (let e of Object.keys(c)) t.has(e) || delete c[e];
			for (let e of t) c[e] || (c[e] = !0);
		});
		return () => {
			n = !1, r.unsubscribe();
		};
	}), ti(() => l.reset());
	let u = {
		operations: l,
		active: t,
		props: e,
		isDeleted: (e) => !!c[e],
		register(e, t) {
			i.register(e, `${t.eventId}
${t.pubkeyHex}`, {
				targetEventId: t.eventId,
				targetAuthorPubkey: t.pubkeyHex
			}) && B(a, A(a) + 1);
		},
		unregister(e) {
			i.unregister(e) && B(a, A(a) + 1);
		},
		deleted(e) {
			e && !c[e] && (c[e] = !0);
		},
		get previews() {
			return A(o);
		},
		registerPreview(e) {
			let t = A(o)[e.eventId];
			t?.content === e.content && t.emojiUrls.length === e.emojiUrls.length && t.emojiUrls.every((t, n) => t === e.emojiUrls[n]) || B(o, {
				...A(o),
				[e.eventId]: e
			});
		},
		unregisterPreview(e) {
			if (!(e in A(o))) return;
			let t = { ...A(o) };
			delete t[e], B(o, t);
		},
		setPreviewSupport(e) {
			s = e;
		},
		get preview() {
			return s;
		}
	};
	return sr(G, u), u;
}
var K = () => S(G), sa = C("<div><!></div>"), q = {
	hash: "svelte-1d4fz9b",
	code: ".notification-post.svelte-1d4fz9b {min-width:0;}.plain.svelte-1d4fz9b .post-history-related-card {--post-history-related-card-bg: var(--dialog-bg);border-inline-start:0;background:transparent;margin-inline-start:0;}.plain.svelte-1d4fz9b .post-history-related-card-body {padding-inline:0;}.plain.svelte-1d4fz9b .post-preview-footer {margin-inline:0;padding-inline-start:0;}"
};
function ca(n, i) {
	let a = er();
	tn(i, !0), on(n, q);
	let s = () => ei(se, "$_", c), [c, l] = ur(), u = dr(i, "profile", 3, null), d = dr(i, "relayUrls", 19, () => []), f = dr(i, "plain", 3, !1), p = dr(i, "keepQuoteUris", 3, !1), m = `notification-preview-${a}`, h = K(), g = h.preview, te = L(() => ee(i.event, d())), ne = L(() => h.isDeleted(i.event.id)), re = L(() => A(ne) ? {
		...A(te),
		deletedAt: 1
	} : A(te)), ie = L(() => A(ne) ? oe({
		kind: i.event.kind,
		sourceContent: s()("postHistory.deleted"),
		tags: []
	}) : o(i.event.kind) ? ae(i.event) : oe({
		kind: i.event.kind,
		sourceContent: i.event.content,
		eventId: i.event.id,
		tags: i.event.tags,
		displayContent: p() ? void 0 : _(i.event)
	})), ce = z(null), le = L(() => A(ce)?.metadata ? A(ce) : A(ie)), ue = L(() => y(i.event.kind) ? r(i.event)?.comment ?? "" : A(le).metadata ? A(le).metadata.about ?? "" : i.event.content), de = L(() => ({
		eventId: m,
		content: A(ue)
	})), et = L(() => A(le).previewContent.segments.flatMap((e) => e.type === "emoji" ? [e.url] : []));
	I(() => {
		let e = {
			eventId: m,
			content: A(ue),
			emojiUrls: A(et)
		};
		N(() => h.registerPreview(e));
	}), I(() => () => N(() => h.unregisterPreview(m)));
	let tt = z(!1);
	I(() => {
		if (!A(tt)) return;
		let e = {
			eventId: i.event.id,
			pubkeyHex: i.event.pubkey
		};
		N(() => h.register(m, e));
	}), I(() => () => N(() => h.unregister(m)));
	let v = L(() => h.props());
	var nt = sa();
	let rt;
	var it = P(nt);
	{
		let e = (e) => {
			{
				let t = L(() => g.shouldCollapsePost(A(de))), n = L(() => g.isPostExpanded(A(de)));
				U(e, {
					placement: "overlay",
					get visible() {
						return A(t);
					},
					get expanded() {
						return A(n);
					},
					get controls() {
						return m;
					},
					onToggle: () => g.togglePostExpanded(m)
				});
			}
		}, n = (e) => {
			var t = F(), n = M(t), r = (e) => {
				{
					let t = L(() => !A(re).deletedAt && i.event.kind !== 42 ? A(v).onReplyPost : void 0), n = L(() => !A(re).deletedAt && i.event.kind !== 42 ? A(v).onQuotePost : void 0);
					H(e, {
						get post() {
							return A(re);
						},
						get onReplyPost() {
							return A(t);
						},
						get onQuotePost() {
							return A(n);
						},
						get onReactionPost() {
							return A(v).onReactionPost;
						},
						get onZapPost() {
							return A(v).onZapPost;
						}
					});
				}
			};
			D(n, (e) => {
				A(v).readOnly || e(r);
			}), w(e, t);
		}, r = (e) => {
			si(e, {
				get post() {
					return A(re);
				},
				get readOnly() {
					return A(v).readOnly;
				},
				get owner() {
					return A(v).pubkeyHex;
				},
				get rxNostr() {
					return A(v).rxNostr;
				},
				get relayConfig() {
					return A(v).relayConfig;
				},
				get operations() {
					return h.operations;
				},
				get active() {
					return h.active;
				},
				get onDeleted() {
					return h.deleted;
				},
				get onRepost() {
					return A(v).onRepostPost;
				},
				get repostPending() {
					return A(v).repostPending;
				}
			});
		}, a = L(() => !g.isPostExpanded(A(de)));
		t(it, {
			get event() {
				return i.event;
			},
			get profile() {
				return u();
			},
			get relayHints() {
				return d();
			},
			get model() {
				return A(ie);
			},
			onModelChange: (e) => {
				B(ce, e);
			},
			get onImageOpen() {
				return i.onImageOpen;
			},
			get loadSensitiveBody() {
				return i.loadSensitiveBody;
			},
			get previewCollapseAction() {
				return g.previewRef;
			},
			get previewCollapseEventId() {
				return m;
			},
			get previewContentId() {
				return m;
			},
			get isTextCollapsed() {
				return A(a);
			},
			get emojiLoadStateByUrl() {
				return g.emojiLoadStateByUrl;
			},
			get emojiImageMetaByUrl() {
				return g.emojiImageMetaByUrl;
			},
			get afterContent() {
				return i.afterContent;
			},
			textOverlay: e,
			footerActions: n,
			footerMenu: r,
			$$slots: {
				textOverlay: !0,
				footerActions: !0,
				footerMenu: !0
			}
		});
	}
	T(nt), or(nt, (t, n) => e?.(t, n), () => ({
		enabled: !0,
		once: !0,
		rootMargin: "160px",
		onEnterView: () => {
			B(tt, !0);
		}
	})), j(() => rt = x(nt, 1, "notification-post svelte-1d4fz9b", null, rt, { plain: f() })), w(n, nt), cr(), l();
}
var J = C("<div class=\"notification-nested-quotes svelte-2oq805\"><!></div>"), Y = {
	hash: "svelte-2oq805",
	code: ".notification-nested-quotes.svelte-2oq805 {display:grid;gap:4px;min-width:0;}"
};
function la(e, t) {
	tn(t, !0), on(e, Y);
	var n = F(), r = M(n);
	un(r, 17, () => t.previews, (e) => e.eventId, (e, n) => {
		var r = F(), i = M(r), a = (e) => {
			let r = (e) => {
				var n = J();
				la(P(n), {
					get previews() {
						return A(i);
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
				}), T(n), w(e, n);
			}, i = L(() => t.getNested?.(A(n).event.id) ?? []);
			{
				let a = L(() => t.sensitiveBody(A(n).event, A(n).relayHints)), o = L(() => !t.getNested), s = L(() => A(i).length > 0 ? r : void 0);
				ca(e, {
					get relayUrls() {
						return A(n).relayHints;
					},
					get event() {
						return A(n).event;
					},
					get profile() {
						return A(n).profile;
					},
					get onImageOpen() {
						return t.onImageOpen;
					},
					get loadSensitiveBody() {
						return A(a);
					},
					get keepQuoteUris() {
						return A(o);
					},
					get afterContent() {
						return A(s);
					}
				});
			}
		}, o = (e) => {
			it(e, {
				get preview() {
					return A(n);
				},
				get onImageOpen() {
					return t.onImageOpen;
				},
				onRetry: (e) => t.onRetry(e)
			});
		};
		D(i, (e) => {
			A(n).status === "resolved" ? e(a) : e(o, -1);
		}), w(e, r);
	}), w(e, n), cr();
}
var ua = (e, t = an, n = an) => {
	{
		let r = L(() => t().profile?.displayName), i = L(() => t().profile?.name), a = L(() => t().profile?.picture || "");
		l(e, {
			get pubkeyHex() {
				return t().pubkey;
			},
			get displayName() {
				return A(r);
			},
			get name() {
				return A(i);
			},
			get src() {
				return A(a);
			},
			alt: "",
			get rootClassName() {
				return n();
			},
			imageClassName: "post-preview-reaction-avatar-image",
			fallbackClassName: "post-preview-reaction-avatar-fallback",
			fallbackAriaLabel: "",
			fallbackDelayMs: 0
		});
	}
}, X = C("<span class=\"notification-zap-comment svelte-qtlfw7\"> </span>"), da = C("<span class=\"notification-zap-note svelte-qtlfw7\"> </span>"), eo = C("<button type=\"button\"><span class=\"notification-zap-head svelte-qtlfw7\"><span class=\"notification-zap-bolt svg-icon svelte-qtlfw7\" role=\"img\"></span> <span class=\"notification-zap-amount svelte-qtlfw7\"> </span> <span class=\"post-preview-reaction-actor\"><!></span> <span class=\"notification-zap-name svelte-qtlfw7\"> </span></span> <!> <!></button>"), to = C("<button type=\"button\" class=\"post-preview-reaction-actor notification-zap-actor svelte-qtlfw7\"><!></button>"), no = C("<button type=\"button\" class=\"notification-zap-comment-chip post-preview-reaction-chip svelte-qtlfw7\"><span class=\"notification-zap-comment-avatar svelte-qtlfw7\"><!></span> <span class=\"notification-zap-comment-amount svelte-qtlfw7\"> </span> <span class=\"notification-zap-comment svelte-qtlfw7\"> </span></button>"), ro = C("<div class=\"notification-zap-comments svelte-qtlfw7\"></div>"), Z = C("<div class=\"notification-zap-chip post-preview-reaction-chip svelte-qtlfw7\"><span class=\"notification-zap-head svelte-qtlfw7\"><span class=\"notification-zap-bolt svg-icon svelte-qtlfw7\" role=\"img\"></span> <span class=\"notification-zap-amount svelte-qtlfw7\"> </span> <span class=\"post-preview-reaction-actors svelte-qtlfw7\"></span></span></div> <!>", 1), io = {
	hash: "svelte-qtlfw7",
	code: ".notification-zap-chip.svelte-qtlfw7, .notification-zap-comment-chip.svelte-qtlfw7 {align-self:flex-start;box-sizing:border-box;height:auto;min-height:34px;max-width:100%;min-width:0;border:0;font:inherit;text-align:start;}button.notification-zap-chip.svelte-qtlfw7 {cursor:pointer;}.notification-zap-chip.has-detail.svelte-qtlfw7 {flex-direction:column;align-items:stretch;gap:2px;padding-block:5px;padding-inline-end:12px;}.notification-zap-head.svelte-qtlfw7 {display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%;}.notification-zap-head.svelte-qtlfw7 > .post-preview-reaction-actors:where(.svelte-qtlfw7) {min-width:0;}.notification-zap-bolt.svelte-qtlfw7 {--icon-size: 20px;--svg: var(--accent-color);--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);flex:0 0 auto;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.notification-zap-amount.svelte-qtlfw7, .notification-zap-comment-amount.svelte-qtlfw7 {flex:none;font-weight:600;white-space:nowrap;}.notification-zap-comment-amount.svelte-qtlfw7 {color:var(--text-muted);font-size:0.875rem;}.notification-zap-name.svelte-qtlfw7 {min-width:0;max-inline-size:16ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.notification-zap-actor.svelte-qtlfw7 {padding:0;min-height:0;border:0;background:transparent;color:inherit;}\n\n    /* Comment and profile-zap note sit under the name, past the bolt and amount. */.notification-zap-comment.svelte-qtlfw7, .notification-zap-note.svelte-qtlfw7 {display:block;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap;}.notification-zap-chip.svelte-qtlfw7 .notification-zap-comment:where(.svelte-qtlfw7), .notification-zap-chip.svelte-qtlfw7 .notification-zap-note:where(.svelte-qtlfw7) {padding-inline-start:26px;}.notification-zap-note.svelte-qtlfw7 {color:var(--text-muted);font-size:0.8125rem;}.notification-zap-comments.svelte-qtlfw7 {display:flex;flex-direction:column;gap:4px;min-width:0;padding-inline-start:16px;}.notification-zap-comment-chip.svelte-qtlfw7 {gap:6px;padding-inline-end:12px;}.notification-zap-comment-avatar.svelte-qtlfw7 {display:inline-flex;flex:0 0 auto;width:22px;height:22px;border-radius:var(--radius);overflow:hidden;}.notification-zap-comment-chip.svelte-qtlfw7 .notification-zap-comment:where(.svelte-qtlfw7) {flex:0 1 auto;}"
};
function ao(e, t) {
	tn(t, !0), on(e, io);
	let n = () => ei(se, "$_", i), [i, a] = ur(), o = L(() => t.zaps.flatMap((e) => {
		let n = r(e.event);
		if (!n) return [];
		let i = t.profiles.get(n.senderPubkey), a = b(i, n.senderPubkey), o = g(n.amountMsat);
		return [{
			eventId: e.eventId,
			pubkey: n.senderPubkey,
			profile: i,
			name: a,
			sats: o,
			comment: n.comment.trim(),
			profileZap: !n.targetEventId
		}];
	})), s = L(() => A(o).length === 1 ? A(o)[0] : null), c = L(() => A(o).reduce((e, t) => e + t.sats, 0)), l = (e) => n()("zap.receipt.amount", { values: { amount: e.toLocaleString() } }), u = (e) => `${e.name} ${l(e.sats)}`;
	var d = F(), f = M(d), p = (e) => {
		var r = eo();
		let i;
		var a = P(r), o = P(a), c = O(o, 2), d = k(c, !0), f = O(c, 2);
		ua(P(f), () => A(s), () => "post-preview-reaction-avatar"), T(f);
		var p = O(f, 2), m = k(p, !0);
		T(a);
		var h = O(a, 2), ee = (e) => {
			var t = X(), n = k(t, !0);
			j(() => E(n, A(s).comment)), w(e, t);
		};
		D(h, (e) => {
			A(s).comment && e(ee);
		});
		var g = O(h, 2), te = (e) => {
			var t = da(), r = k(t, !0);
			j((e) => E(r, e), [() => n()("zap.receipt.profileZap")]), w(e, t);
		};
		D(g, (e) => {
			A(s).profileZap && e(te);
		}), T(r), j((e, t, n) => {
			i = x(r, 1, "notification-zap-chip post-preview-reaction-chip svelte-qtlfw7", null, i, { "has-detail": !!A(s).comment || A(s).profileZap }), R(r, "data-notification-event", A(s).eventId), R(r, "title", e), R(o, "aria-label", t), E(d, n), E(m, A(s).name);
		}, [
			() => u(A(s)),
			() => n()("zap.receipt.label"),
			() => l(A(s).sats)
		]), dt("click", r, () => t.onSelect(A(s).eventId)), w(e, r);
	}, m = (e) => {
		var r = Z(), i = M(r), a = P(i), s = P(a), d = O(s, 2), f = k(d, !0), p = O(d, 2);
		un(p, 21, () => A(o), (e) => e.eventId, (e, n) => {
			var r = to();
			ua(P(r), () => A(n), () => "post-preview-reaction-avatar"), T(r), j((e, t) => {
				R(r, "data-notification-event", A(n).eventId), R(r, "title", e), R(r, "aria-label", t);
			}, [() => u(A(n)), () => u(A(n))]), dt("click", r, () => t.onSelect(A(n).eventId)), w(e, r);
		}), T(p), T(a), T(i);
		var m = O(i, 2), h = (e) => {
			var n = ro();
			un(n, 21, () => A(o).filter((e) => e.comment), (e) => e.eventId, (e, n) => {
				var r = no(), i = P(r);
				ua(P(i), () => A(n), () => "post-preview-reaction-avatar"), T(i);
				var a = O(i, 2), o = k(a, !0), s = O(a, 2), c = k(s, !0);
				T(r), j((e, t, i) => {
					R(r, "data-notification-event", A(n).eventId), R(r, "title", e), R(r, "aria-label", t), E(o, i), E(c, A(n).comment);
				}, [
					() => u(A(n)),
					() => `${u(A(n))} ${A(n).comment}`,
					() => l(A(n).sats)
				]), dt("click", r, () => t.onSelect(A(n).eventId)), w(e, r);
			}), T(n), w(e, n);
		}, ee = L(() => A(o).some((e) => e.comment));
		D(m, (e) => {
			A(ee) && e(h);
		}), j((e, t) => {
			R(s, "aria-label", e), E(f, t);
		}, [() => n()("zap.receipt.label"), () => l(A(c))]), w(e, r);
	};
	D(f, (e) => {
		A(s) ? e(p) : A(o).length > 1 && e(m, 1);
	}), w(e, d), cr(), a();
}
ln(["click"]);
var oo = C("<span class=\"svg-icon\"></span>"), so = C("<p> </p>"), co = C("<span class=\"post-preview-reaction-count\"> </span>"), lo = C("<span class=\"notification-repost-name svelte-1rmmgyy\"> </span>"), uo = C("<span class=\"notification-kind-icon notification-repost-icon svg-icon svelte-1rmmgyy\" role=\"img\"></span> <!> <div class=\"post-preview-reaction-actors svelte-1rmmgyy\"></div> <!>", 1), es = C("<div class=\"notification-actor svelte-1rmmgyy\"><!></div>"), ts = C("<div class=\"notification-zaps svelte-1rmmgyy\"><!></div>"), ns = C("<div class=\"notification-reaction svelte-1rmmgyy\"><!></div>"), rs = C("<!> <!>", 1), is = C("<div class=\"notification-target-placeholder svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), as = C("<p role=\"status\"> </p>"), os = C("<!> <!> <!>  <!>", 1), ss = C("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p>"), cs = C("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p> <!>", 1), ls = C("<div class=\"notification-reply-parent svelte-1rmmgyy\"><!></div>"), us = C("<!> <!> <!> <!>", 1), ds = C("<article class=\"notification-entry svelte-1rmmgyy\"><!></article>"), ec = C("<div class=\"notification-render-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), tc = C("<div class=\"notification-local-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), nc = C("<!> <div class=\"notification-list svelte-1rmmgyy\"><!> <!> <!></div> <!>", 1), rc = {
	hash: "svelte-1rmmgyy",
	code: ".notification-target-placeholder.svelte-1rmmgyy {height:100px;border-radius:var(--radius);background:var(--text);opacity:.05;}.notification-list.svelte-1rmmgyy {width:100%;display:grid;min-width:0;overflow-wrap:anywhere;}.notification-render-sentinel.svelte-1rmmgyy, .notification-local-sentinel.svelte-1rmmgyy {height:1px;}.notification-list.svelte-1rmmgyy .notification-load-more {margin-top:8px;}.notification-entry.svelte-1rmmgyy {display:grid;min-width:0;gap:6px;padding-block:8px;border-bottom:1px solid var(--border-hr);}.notification-entry.svelte-1rmmgyy .notification-post, .notification-entry.svelte-1rmmgyy .post-history-quote-status-card, .notification-target-placeholder.svelte-1rmmgyy {margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy {display:grid;gap:6px;min-width:0;margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy p:where(.svelte-1rmmgyy) {margin:0;}.notification-reply-parent.svelte-1rmmgyy .notification-reply-retry {height:36px;justify-self:start;}.notification-reply-parent.svelte-1rmmgyy .notification-post {margin-inline-start:0;}\n    /* A chip keeps a 34px single row and grows when many avatars wrap, instead of overflowing its fixed height. */.notification-entry.svelte-1rmmgyy .post-preview-reaction-chip {min-height:34px;box-sizing:border-box;max-width:100%;min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-summary {flex-shrink:0;flex-wrap:nowrap;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-actors {min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-count, .notification-repost-chip.svelte-1rmmgyy > .notification-kind-icon:where(.svelte-1rmmgyy) {flex-shrink:0;white-space:nowrap;overflow-wrap:normal;}.notification-repost-chip.svelte-1rmmgyy {max-width:100%;min-width:0;font:inherit;}.notification-reposter.svelte-1rmmgyy {padding:0;min-height:0;border:0;background:transparent;color:inherit;}button.notification-repost-chip.svelte-1rmmgyy > .post-preview-reaction-actors:where(.svelte-1rmmgyy) {flex-shrink:0;}.notification-repost-name.svelte-1rmmgyy {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.notification-actor.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-reaction.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-actor.svelte-1rmmgyy + .notification-reaction:where(.svelte-1rmmgyy) {margin-top:-2px;}.notification-reaction.svelte-1rmmgyy .post-preview-reactions-panel {padding:0;min-width:0;max-width:100%;}.notification-reaction.svelte-1rmmgyy .post-preview-reaction-symbol {--icon-hover-color: rgb(249, 24, 128);--icon-selected-hover-color: rgb(249, 24, 128);}.notification-actor.svelte-1rmmgyy .notification-avatar {display:block;width:100%;height:100%;flex:0 0 auto;border-radius:var(--radius);overflow:hidden;}.notification-actor.svelte-1rmmgyy .notification-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.notification-kind-icon.svelte-1rmmgyy {--icon-size: 22px;--svg: currentColor;--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);width:22px;height:22px;flex:0 0 22px;}.notification-repost-icon.svelte-1rmmgyy {--svg: var(--accent-color);mask-image:var(--ehagaki-icon-7265706f73742e737667);}.notification-zaps.svelte-1rmmgyy {display:flex;flex-direction:column;gap:4px;min-width:0;}"
};
function Q(e, t) {
	let r = er();
	tn(t, !0), on(e, rc);
	let o = () => ei(se, "$_", g), [g, ae] = ur(), oe = (e, t = an) => {
		{
			let n = L(() => ru.getQuotePreviewsByEventId(t()));
			la(e, {
				get previews() {
					return A(n);
				},
				getNested: (e) => ru.getNestedQuotePreviews(e),
				sensitiveBody: cd,
				onRetry: (e) => ru.retryQuotePreview(e),
				onImageOpen: ld
			});
		}
	}, _ = dr(t, "show", 11, !1), it = dr(t, "readOnly", 3, !1), st = dr(t, "presentationReady", 3, !1), y = z(null), b = z(nr({})), dt = ra(() => A(y), () => _() && A(W) && !A(G)), x = N(() => _() ? m.get(t.pubkeyHex) : null), S = z(x?.records.slice(0, 100) ?? []), C = z(nr(100)), ln = z((x?.records.length ?? 0) > 100), or = z(!1), sr = z(nr(x ? 100 : 0)), si = !1, V = z(!!x), H = z(!1), U = z(!1), W = z(document.visibilityState === "visible"), aa = z(!1), G = z(!1), K = new p(), sa = z([]), q = z(-1), J = null, Y = z(0), ua = z(0), X = z(!1), da = oa(() => ({
		show: _(),
		pubkeyHex: t.pubkeyHex,
		rxNostr: t.rxNostr,
		relayConfig: t.relayConfig,
		onClose: t.onClose,
		readOnly: it(),
		onReplyPost: (e) => od(e, !1),
		onReactionPost: (e) => od(e, !0),
		onQuotePost: (e) => {
			let n = t.onQuotePost?.(e) ?? !1;
			return n && au(), n;
		},
		onZapPost: t.onZapPost,
		onRepostPost: t.onRepostPost,
		repostPending: t.repostPending
	}), () => _() && A(W) && !A(G));
	function eo(e) {
		let n = A(S).find((t) => t.eventId === e);
		if (!n || !t.onOpenTarget) return;
		let r = ee(n.event, n.relayUrls);
		au() && t.onOpenTarget(r);
	}
	let to = (e) => e.map(({ event: e }) => ({
		eventId: e.id,
		authorPubkey: e.pubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags,
		createdAt: e.created_at
	})), no = /* @__PURE__ */ new WeakMap(), ro = /* @__PURE__ */ new WeakMap(), Z = te({
		getShow: () => _() && A(W) && !A(G),
		getRxNostr: () => t.rxNostr
	}), io = Z.subscribe((e, t) => {
		K.get(e) !== t && K.set(e, t);
	}), Q = et(tt({
		getShow: () => _() && A(W) && !A(G),
		getOwner: () => t.pubkeyHex,
		getRxNostr: () => t.rxNostr,
		getRelayConfig: () => t.relayConfig,
		profileSyncCoordinator: Z,
		notificationPreviews: !0
	}), () => _() && A(W) && !A(G));
	x && N(() => Q.seedVerifiedTargets(x.targets.values())), I(() => {
		_() && A(W) && !A(G) && t.pubkeyHex && N(() => u.ensure(t.pubkeyHex, { rxNostr: t.rxNostr }));
	});
	let ic = [], ac = L(() => {
		let e = A(S).filter((e) => e.event.kind !== 9735 || nt(e.event));
		return (e.length !== ic.length || e.some((e, t) => e !== ic[t])) && (ic = e), ic;
	}), oc = [], sc = L(() => oc = ne(oc, ut(A(ac), (e) => Q.getTargetSnapshot(e)?.event ?? null))), cc = z(!1);
	I(() => {
		if (!st() || A(cc)) return;
		let e, t = requestAnimationFrame(() => {
			e = setTimeout(() => {
				B(cc, !0);
			});
		});
		return () => {
			cancelAnimationFrame(t), clearTimeout(e);
		};
	});
	let $ = ia(() => A(sc), () => A(cc)), lc = L(() => A(y)?.closest(".dialog-content") ?? null), uc = L(() => _() && A(W) && st() && A(cc) && !A(G) && A(q) < 0), dc = L(() => A(V) && A(sr) !== A(C) && !A(X));
	function el() {
		return !A(ln) || A(X) || A(sr) !== A(C) ? !1 : (B(C, A(C) + 100), !0);
	}
	function tl() {
		A(U) || A(X) ? ad(A(aa)) : A(ln) ? el() : ad(!0);
	}
	let nl = ta({
		getShow: () => _() && !A(G),
		getPosts: () => Object.values(da.previews),
		getContainer: () => A(y)
	}), rl = L(() => [.../* @__PURE__ */ new Set([...$.cards.flatMap(({ group: e }) => {
		var t = ro.get(e);
		return t || (t = ui(to(e.reactions)).groups.flatMap((e) => e.emojiUrl ? [e.emojiUrl] : []), ro.set(e, t)), t;
	}), ...Object.values(da.previews).flatMap((e) => e.emojiUrls)])].join("\n")), il = L(() => A(rl) ? A(rl).split("\n") : []), al = L(() => ci(Object.values(da.previews))), ol = ct({
		getShow: () => _() && !A(G),
		getEmojiUrls: () => A(il),
		onStateChanged: (e) => {
			let t = ai(A(al), e);
			t.size > 0 && nl.remeasure(t);
		}
	});
	da.setPreviewSupport({
		previewRef: nl.previewRef,
		isPostExpanded: nl.isPostExpanded,
		shouldCollapsePost: nl.shouldCollapsePost,
		togglePostExpanded: nl.togglePostExpanded,
		get emojiLoadStateByUrl() {
			return ol.emojiLoadStateByUrl;
		},
		get emojiImageMetaByUrl() {
			return ol.emojiImageMetaByUrl;
		}
	});
	let sl = [], cl = L(() => {
		let e = new Set($.cards.flatMap(({ group: e }) => n(e))), t = A(S).filter((t) => e.has(t.eventId));
		return (t.length !== sl.length || t.some((e, t) => e !== sl[t])) && (sl = t), sl;
	});
	I(() => {
		A(y) && dt.observe(A(y));
	}), ir(() => {
		A(sc), A(y), N(() => dt.preserve());
	});
	let ll = /* @__PURE__ */ new WeakMap();
	function ul(e) {
		let t = ll.get(e);
		return t || (t = ee(e.event, e.relayUrls), ll.set(e, t)), t;
	}
	let dl = [], eu = L(() => {
		let e = A(cl).filter((e) => [
			1,
			42,
			1111
		].includes(e.event.kind)).map(ul);
		return (e.length !== dl.length || e.some((e, t) => e !== dl[t])) && (dl = e), dl;
	}), tu = [], nu = L(() => {
		let e = [];
		for (let { group: t } of $.cards) {
			let n = t.record;
			if ([
				6,
				7,
				16,
				9735
			].includes(n.event.kind)) {
				let t = nd(n);
				t?.event && e.push({
					event: t.event,
					relayHints: t.relayHints
				});
			} else if (A(b)[n.eventId]) {
				let t = lu(n), r = t ? Q.getTargetSnapshot(t.targetEventId, t) : null;
				r?.status === "resolved" && r.event && e.push({
					event: r.event,
					relayHints: r.relayHints
				});
			}
		}
		return tu = li(tu, e);
	}), ru = de({
		getShow: () => _() && A(W) && !A(G),
		getPosts: () => A(eu),
		getSourceEvents: () => A(nu),
		getRxNostr: () => t.rxNostr,
		getRelayConfig: () => t.relayConfig,
		profileSyncCoordinator: Z,
		relatedTargetResolver: Q
	});
	function iu() {
		dt.reset(), B(G, !0), $.reset(), dn(Y), J?.cancel(), J = null, B(H, !1), B(S, []), K.clear(), B(sa, []), B(q, -1), sd.clear(), tu = [], B(b, {}, !0), Q.reset(), Z.reset();
	}
	function au() {
		return A(q) >= 0 ? !1 : (iu(), t.onClose(), !0);
	}
	let ou = !1;
	I(() => {
		if (!A(V) || ou || !_() || A(G)) return;
		let e = t.pubkeyHex;
		rr().then(() => {
			!_() || A(G) || t.pubkeyHex !== e || ou || (ou = !0, t.onInitialReady?.());
		});
	}), I(() => {
		_() && A(W) && !A(G) || N(() => dt.reset());
	}), lr(() => {
		let e = () => {
			B(W, document.visibilityState === "visible");
		};
		return e(), document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e);
	}), I(() => {
		let e = t.pubkeyHex, n = A(C);
		if (A(ua), !_() || !e || A(G)) return;
		let r = !0, i = 0, o = () => r && _() && !A(G) && t.pubkeyHex === e && A(C) === n, c = (t) => {
			if (!o()) return;
			let r = ++i, c = () => o() && r === i, l = t.slice(0, n), u = () => {
				c() && (B(X, !1), B(S, a(A(S), l)), B(ln, t.length > n), B(sr, n, !0), B(V, si = !0, !0));
			}, d = t.length > n ? dt.visibleSourceIds() : [], f = d.length ? new Set(l.map((e) => e.eventId)) : null;
			if (f && !d.every((e) => f.has(e))) {
				let t = A(S).filter((e) => d.includes(e.eventId)).at(-1)?.eventId ?? d.at(-1);
				s.requiredLimitForEvent(e, t).then((e) => {
					c() && (e && e > n ? B(C, Math.max(A(C), e), !0) : u());
				}).catch(() => {
					c() && (B(U, !0), u());
				});
			} else u();
		}, l = le(async () => {
			let t = await s.list(e, n + 1), r = () => !si || A(sr) !== n;
			return N(r) && setTimeout(() => {
				o() && r() && c(t);
			}), t;
		}).subscribe({
			next: c,
			error: () => {
				o() && (B(X, !0), B(U, !0), B(V, !0));
			}
		});
		return () => {
			r = !1, l.unsubscribe();
		};
	}), I(() => {
		let e = t.pubkeyHex, n = A(Y);
		if (!_() || !A(W) || !st() || A(X) || A(G) || !e) return;
		let r = !0, i = () => r && _() && A(W) && st() && !A(G) && A(Y) === n && t.pubkeyHex === e, a = le(() => s.unreadEventIds(e)).subscribe({
			next: (t) => {
				t.length && i() && rr().then(() => s.markRead(e, t, i)).catch(() => {
					i() && B(U, !0);
				});
			},
			error: () => {
				i() && B(U, !0);
			}
		});
		return () => {
			r = !1, a.unsubscribe();
		};
	}), I(() => {
		if (_() && A(W) && !A(G)) for (let e of A(cl)) {
			let t = d(e.event);
			t && Z.ensureProfile(t, e.relayUrls);
		}
	});
	function su(e) {
		let t = ie(e);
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
	let cu = /* @__PURE__ */ new WeakMap();
	function lu(e) {
		if (cu.has(e)) return cu.get(e);
		let t = lt({
			event: e.event,
			relayUrls: e.relayUrls,
			sources: ["inbound-sync"]
		}), n = at.buildContext(ul(e), e.eventId, t), r = n ? at.toDescriptor(n, "notification-reply-parents") : null;
		return cu.set(e, r), r;
	}
	function uu(e) {
		if (!_() || A(G)) return;
		let t = lu(e);
		if (!t) return;
		let n = !A(b)[e.eventId];
		B(b, {
			...A(b),
			[e.eventId]: n
		}, !0), n && Q.ensureTarget(t);
	}
	let du = /* @__PURE__ */ new WeakMap();
	function ed(e) {
		if (du.has(e)) return du.get(e);
		let t = su(e.record), n = t ? {
			...t,
			relayHints: [...new Set([
				...e.reactions,
				...e.reposts,
				...e.zaps
			].flatMap((e) => su(e)?.relayHints ?? []))]
		} : null;
		return du.set(e, n), n;
	}
	let td = /* @__PURE__ */ new WeakMap();
	function nd(e) {
		let t = ie(e), n = t ? Q.getTargetSnapshot(t.eventId) : null;
		if (!n?.event || !t) return n;
		let r = td.get(n), a = r?.get(e);
		if (a) return a;
		let o = (e.event.kind === 6 ? n.event.kind === 1 : e.event.kind !== 16 || n.event.kind !== 1) && i(n.event, t) ? n : {
			...n,
			event: null,
			status: "error"
		};
		return r || (r = /* @__PURE__ */ new WeakMap(), td.set(n, r)), r.set(e, o), o;
	}
	let rd = /* @__PURE__ */ new WeakMap(), id = /* @__PURE__ */ new WeakMap();
	I(() => {
		if (!_() || !A(W) || A(G)) return;
		A(cl);
		let e = N(() => $.cards.map((e) => e.group).flatMap((e) => {
			let t = e.record;
			if (![
				6,
				7,
				16,
				9735
			].includes(t.event.kind)) return [];
			let n = ed(e);
			return n && Q.getTargetSnapshot(n.targetEventId)?.event && nd(t)?.status === "error" ? [] : n ? [n] : [];
		})), t = !0, n = /* @__PURE__ */ new Map();
		for (let t of e) n.set(t.targetEventId, [...n.get(t.targetEventId) ?? [], t]);
		return N(() => {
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
	async function ad(e = !1) {
		if (A(X) && (B(X, !1), dn(ua)), A(H) || !_() || !A(W) || A(G) || !t.pubkeyHex || !t.rxNostr) return;
		let n = A(Y), r = t.pubkeyHex, i = t.rxNostr, a = ce(t.relayConfig), o = () => _() && A(W) && !A(G) && n === A(Y) && r === t.pubkeyHex && i === t.rxNostr && a === ce(t.relayConfig);
		B(H, !0), B(U, !1), B(aa, e, !0);
		let s = h(i, {
			ownerPubkeyHex: r,
			relayConfig: t.relayConfig,
			older: e,
			reconcileDirectReplyCandidates: t.reconcileDirectReplyCandidates,
			isActive: o
		});
		J = s;
		try {
			let t = await s.promise;
			if (!o()) return;
			B(U, !!t && t.status !== "success", !0), t?.maybeIncomplete && B(or, !1), e && (B(or, !t || t.notificationsExhausted === !0, !0), B(C, A(C) + 100));
		} catch {
			o() && B(U, !0);
		} finally {
			J === s && (J = null, B(H, !1));
		}
	}
	I(() => {
		let e = _(), n = t.pubkeyHex;
		t.rxNostr;
		let r = A(W), i = A(V);
		if (ce(t.relayConfig), e && n && r && i && !A(G)) return N(() => {
			dn(Y), J?.cancel(), J = null, B(H, !1), ad();
		}), () => {
			dn(Y), J?.cancel(), J = null, B(H, !1), B(b, {}, !0), Q.reset(), Z.reset();
		};
	});
	async function od(e, n) {
		let r = A(Y), i = await (n ? t.onReactionPost(e) : t.onReplyPost(e));
		return i && r === A(Y) && !A(G) && au(), i;
	}
	let sd = oi();
	function cd(e, n = []) {
		return sd.get(e, {
			ownerPubkey: t.pubkeyHex,
			rxNostr: t.rxNostr,
			relayConfig: t.relayConfig
		}, n);
	}
	function ld(e) {
		B(sa, e.mediaList), B(q, e.index, !0);
	}
	ti(() => {
		iu(), io(), Z.dispose();
	});
	var ud = {
		invalidateSession: iu,
		isFullscreen: function() {
			return A(q) >= 0;
		}
	}, dd = nc(), ef = M(dd);
	ea(ef, {
		result: null,
		get saveFailure() {
			return t.repostSaveFailure;
		},
		get pending() {
			return t.repostPending;
		},
		get onRetrySave() {
			return t.onRetryRepostSave;
		}
	});
	var tf = O(ef, 2), nf = P(tf), rf = (e) => {
		na(e, {
			icon: (e) => {
				var t = oo();
				let n;
				j((e) => n = rn(t, "", n, { "mask-image": e }), [() => `url("${ue("icons/notifications_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg")}")`]), w(e, t);
			},
			children: (e, t) => {
				var n = so(), r = k(n, !0);
				j((e) => E(r, e), [() => o()("notifications.empty")]), w(e, n);
			},
			$$slots: {
				icon: !0,
				default: !0
			}
		});
	};
	D(nf, (e) => {
		!A(V) || A(H) || A(dc) || A(U) || A(X) || A(S).length || e(rf);
	});
	var af = O(nf, 2);
	un(af, 17, () => $.cards, (e) => e.key, (e, t) => {
		let i = L(() => A(t).group), a = L(() => A(i).record), s = L(() => {
			var e = A(a), t = id.get(e);
			return t === void 0 && (t = ot(e.event, e.ownerPubkeyHex), id.set(e, t)), t;
		});
		var u = ds(), p = P(u), m = (e) => {
			let t = L(() => ed(A(i))), n = L(() => nd(A(a))), r = L(() => rt(A(a).event));
			var u = os(), d = M(u), p = (e) => {
				var t = es(), n = P(t);
				cn(n, () => A(i).reposts.length === 1 ? "button" : "div", !1, (e, t) => {
					ni(e, () => ({
						type: A(i).reposts.length === 1 ? "button" : void 0,
						role: A(i).reposts.length === 1 ? "button" : void 0,
						"data-notification-event": A(i).reposts.length === 1 ? A(i).reposts[0].eventId : void 0,
						class: "notification-repost-chip post-preview-reaction-chip",
						onclick: A(i).reposts.length === 1 ? () => eo(A(i).reposts[0].eventId) : void 0
					}), void 0, void 0, void 0, "svelte-1rmmgyy");
					var n = uo(), r = M(n), a = O(r, 2), s = (e) => {
						var t = co(), n = k(t, !0);
						j(() => E(n, A(i).reposts.length)), w(e, t);
					};
					D(a, (e) => {
						A(i).reposts.length > 1 && e(s);
					});
					var c = O(a, 2);
					un(c, 21, () => A(i).reposts, (e) => e.eventId, (e, t) => {
						let n = L(() => K.get(A(t).event.pubkey)), r = L(() => A(n)?.displayName || A(n)?.name || f(A(t).event.pubkey, 12, 4));
						var a = F(), o = M(a);
						cn(o, () => A(i).reposts.length > 1 ? "button" : "span", !1, (e, a) => {
							ni(e, () => ({
								type: A(i).reposts.length > 1 ? "button" : void 0,
								role: A(i).reposts.length > 1 ? "button" : void 0,
								"data-notification-event": A(t).eventId,
								class: "notification-reposter post-preview-reaction-actor",
								title: A(r),
								"aria-label": A(r),
								onclick: A(i).reposts.length > 1 ? () => eo(A(t).eventId) : void 0
							}), void 0, void 0, void 0, "svelte-1rmmgyy");
							{
								let e = L(() => A(n)?.displayName), i = L(() => A(n)?.picture);
								l(a, {
									get pubkeyHex() {
										return A(t).event.pubkey;
									},
									get displayName() {
										return A(e);
									},
									get src() {
										return A(i);
									},
									get alt() {
										return A(r);
									},
									rootClassName: "notification-avatar",
									imageClassName: "notification-avatar-image",
									fallbackDelayMs: 0
								});
							}
						}), w(e, a);
					}), T(c);
					var u = O(c, 2), d = (e) => {
						let t = L(() => A(i).reposts[0]), n = L(() => K.get(A(t).event.pubkey));
						var r = lo(), a = k(r, !0);
						j((e) => {
							R(r, "title", A(n)?.displayName || A(n)?.name), E(a, e);
						}, [() => A(n)?.displayName || A(n)?.name || f(A(t).event.pubkey, 12, 4)]), w(e, r);
					};
					D(u, (e) => {
						A(i).reposts.length === 1 && e(d);
					}), j((e) => R(r, "aria-label", e), [() => o()("notifications.repost")]), w(t, n);
				}), T(t), w(e, t);
			};
			D(d, (e) => {
				A(i).reposts.length && e(p);
			});
			var m = O(d, 2), h = (e) => {
				var t = ts();
				ao(P(t), {
					get zaps() {
						return A(i).zaps;
					},
					get profiles() {
						return K;
					},
					onSelect: eo
				}), T(t), j(() => R(t, "data-notification-zap-count", A(i).zaps.length)), w(e, t);
			};
			D(m, (e) => {
				A(i).zaps.length && e(h);
			});
			var ee = O(m, 2), g = (e) => {
				var t = ns(), n = P(t);
				{
					let e = L(() => {
						var e = A(i), t = li(no.get(e), ui(to(e.reactions), K));
						return no.set(e, t), t;
					}), t = L(() => A(i).reactions.length === 1);
					di(n, {
						get readModel() {
							return A(e);
						},
						onSelectActor: eo,
						get showSingleActorName() {
							return A(t);
						},
						get emojiLoadStateByUrl() {
							return ol.emojiLoadStateByUrl;
						},
						get emojiImageMetaByUrl() {
							return ol.emojiImageMetaByUrl;
						}
					});
				}
				T(t), w(e, t);
			};
			D(ee, (e) => {
				A(i).reactions.length && e(g);
			});
			var te = O(ee, 2), ne = (e) => {}, ae = L(() => !function(e) {
				return !!ie(e);
			}(A(a)) && A(s) === "zap"), se = (e) => {
				var t = rs(), r = M(t);
				{
					let e = L(() => cd(A(n).event, A(n).relayHints));
					ca(r, {
						plain: !0,
						get relayUrls() {
							return A(n).relayHints;
						},
						get event() {
							return A(n).event;
						},
						get profile() {
							return A(n).profile;
						},
						onImageOpen: ld,
						get loadSensitiveBody() {
							return A(e);
						}
					});
				}
				var i = O(r, 2);
				oe(i, () => A(n).event.id), w(e, t);
			}, _ = (e) => {
				c(e, { get profile() {
					return A(r);
				} });
			}, ce = (e) => {
				var r = rs(), i = M(r), a = (e) => {
					var t = is();
					w(e, t);
				}, s = (e) => {
					var t = as(), n = k(t, !0);
					j((e) => E(n, e), [() => o()("notifications.targetUnavailable")]), w(e, t);
				};
				D(i, (e) => {
					!A(n) || A(n).status === "loading" ? e(a) : e(s, -1);
				});
				var c = O(i, 2), l = (e) => {
					re(e, {
						variant: "default",
						shape: "rounded",
						onClick: () => Q.retryTarget(A(t)),
						children: (e, t) => {
							sn();
							var n = tr();
							j((e) => E(n, e), [() => o()("notifications.retry")]), w(e, n);
						},
						$$slots: { default: !0 }
					});
				};
				D(c, (e) => {
					A(t) && A(n)?.status !== "loading" && e(l);
				}), w(e, r);
			};
			D(te, (e) => {
				A(ae) ? e(ne) : A(n)?.event ? e(se, 1) : A(n)?.status !== "deleted" && A(r) ? e(_, 2) : e(ce, -1);
			}), w(e, u);
		}, h = (e) => {
			var t = us(), n = M(t), i = (e) => {
				let t = L(() => lu(A(a))), n = L(() => A(t) ? Q.getTargetSnapshot(A(t).targetEventId, A(t)) : null);
				var i = ls(), s = P(i), c = (e) => {
					var t = rs(), r = M(t);
					{
						let e = L(() => cd(A(n).event, A(n).relayHints));
						ca(r, {
							get event() {
								return A(n).event;
							},
							get profile() {
								return A(n).profile;
							},
							get relayUrls() {
								return A(n).relayHints;
							},
							get loadSensitiveBody() {
								return A(e);
							},
							onImageOpen: ld
						});
					}
					var i = O(r, 2);
					oe(i, () => A(n).event.id), w(e, t);
				}, l = (e) => {
					var t = ss(), n = k(t, !0);
					j((e) => E(n, e), [() => o()("postHistory.replyTargetDeleted")]), w(e, t);
				}, u = (e) => {
					var r = cs(), i = M(r), a = k(i, !0), s = O(i, 2), c = (e) => {
						re(e, {
							className: "notification-reply-retry",
							variant: "default",
							shape: "rounded",
							onClick: () => Q.retryTarget(A(t)),
							children: (e, t) => {
								sn();
								var n = tr();
								j((e) => E(n, e), [() => o()("postHistory.contextRetry")]), w(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					D(s, (e) => {
						A(t) && e(c);
					}), j((e) => E(a, e), [() => o()(A(n).status === "not-found" ? "postHistory.contextNotFound" : "postHistory.contextFetchFailed")]), w(e, r);
				}, d = (e) => {
					var t = ss(), n = k(t, !0);
					j((e) => E(n, e), [() => o()("postHistory.contextLoading")]), w(e, t);
				};
				D(s, (e) => {
					A(n)?.status === "resolved" && A(n).event ? e(c) : A(n)?.status === "deleted" ? e(l, 1) : A(n)?.status === "not-found" || A(n)?.status === "error" ? e(u, 2) : e(d, -1);
				}), T(i), j(() => R(i, "id", `${r}-${A(a).eventId}`)), w(e, i);
			};
			D(n, (e) => {
				A(s) === "reply" && A(b)[A(a).eventId] && e(i);
			});
			var c = O(n, 2), l = (e) => {
				{
					let t = L(() => !!A(b)[A(a).eventId]), n = L(() => `${r}-${A(a).eventId}`);
					ii(e, {
						get expanded() {
							return A(t);
						},
						get controls() {
							return A(n);
						},
						onClick: () => uu(A(a))
					});
				}
			};
			D(c, (e) => {
				A(s) === "reply" && e(l);
			});
			var u = O(c, 2);
			{
				let e = L(() => K.get(d(A(a).event) ?? "")), t = L(() => cd(A(a).event, A(a).relayUrls));
				ca(u, {
					plain: !0,
					get event() {
						return A(a).event;
					},
					get profile() {
						return A(e);
					},
					get relayUrls() {
						return A(a).relayUrls;
					},
					get loadSensitiveBody() {
						return A(t);
					},
					onImageOpen: ld
				});
			}
			var f = O(u, 2);
			oe(f, () => A(a).eventId), w(e, t);
		};
		D(p, (e) => {
			A(s) === "reaction" || A(s) === "repost" || A(s) === "zap" ? e(m) : e(h, -1);
		}), T(u), j((e) => {
			R(u, "data-notification-id", A(i).id), R(u, "data-notification-target", A(i).targetId), R(u, "data-notification-events", e);
		}, [() => {
			var e = A(i), t = rd.get(e);
			return t === void 0 && (t = JSON.stringify(n(e)), rd.set(e, t)), t;
		}]), w(e, u);
	});
	var of = O(af, 2), sf = (e) => {
		var t = F(), n = M(t), r = (e) => {
			var t = F(), n = M(t);
			nn(n, () => $.cards.length, (e) => {
				var t = ec();
				en(t, () => (e) => ri(A(lc), e, () => A(uc) && $.renderMore())), w(e, t);
			}), w(e, t);
		};
		D(n, (e) => {
			A(uc) && e(r);
		}), w(e, t);
	}, cf = (e) => {
		var t = rs(), n = M(t), r = (e) => {
			var t = F(), n = M(t);
			nn(n, () => A(sr), (e) => {
				var t = tc();
				en(t, () => (e) => ri(A(lc), e, () => A(uc) && !$.hasMore && el())), w(e, t);
			}), w(e, t);
		};
		D(n, (e) => {
			A(uc) && A(ln) && !A(dc) && !A(X) && e(r);
		});
		var i = O(n, 2), a = (e) => {
			{
				let t = L(() => A(H) || !A(V) || A(dc));
				re(e, {
					className: "notification-load-more",
					variant: "default",
					shape: "rounded",
					get disabled() {
						return A(t);
					},
					onClick: tl,
					children: (e, t) => {
						sn();
						var n = tr();
						j((e) => E(n, e), [() => o()("notifications.more")]), w(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		};
		D(i, (e) => {
			(A(U) || A(X) || A(ln) || !A(or)) && e(a);
		}), w(e, t);
	};
	D(of, (e) => {
		$.hasMore ? e(sf) : e(cf, -1);
	}), T(tf), ar(tf, (e) => B(y, e), () => A(y));
	var lf = O(tf, 2), uf = (e) => {
		v(e, {
			show: !0,
			get mediaList() {
				return A(sa);
			},
			get currentIndex() {
				return A(q);
			},
			onNavigate: (e) => B(q, e, !0),
			onClose: () => B(q, -1)
		});
	};
	D(lf, (e) => {
		A(q) >= 0 && e(uf);
	}), j(() => R(tf, "aria-busy", A(H) || !A(V))), w(e, dd);
	var df = cr(ud);
	return ae(), df;
}
export { Q as default };

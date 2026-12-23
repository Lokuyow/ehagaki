import { At as e, Bn as t, Gc as n, Gn as r, Hn as i, Ht as a, Jn as o, Jo as s, Kn as c, La as l, Ln as u, Lt as d, Mt as f, Or as ee, Rn as p, Sa as m, Ss as h, Vi as g, Vn as te, Vt as ne, Xs as re, Yn as ie, ba as ae, bc as _, cl as oe, dn as se, ft as ce, gt as le, ht as ue, in as de, jr as et, jt as v, kr as tt, kt as y, mt as nt, rs as b, u as rt, vs as it, wa as at, wc as ot, xa as x, xn as st, yt as ct, zn as lt } from "./App-UDTR5mux.js";
import { $ as S, A as ut, At as dt, B as en, D as tn, Dt as C, E as nn, It as rn, J as w, K as T, M as an, Mt as on, N as sn, Nt as E, Q as cn, R as ln, St as un, U as D, V as O, X as dn, Z as er, _t as tr, at as nr, dt as rr, f as ir, gt as k, ht as A, it as j, j as ar, jt as or, kt as sr, lt as M, mt as N, n as cr, o as lr, ot as P, pt as F, q as I, r as ur, s as dr, t as ei, ut as L, wt as R, x as z, xt as B, y as ti, yt as V } from "./index-client-B10c4WQM.js";
import { n as ni } from "./listEdgeObserver-CuC4q6YD.js";
import { a as ri, i as ii, n as ai, o as oi, r as si, s as H, t as ci } from "./structuralSharing-BNAOX5ZW.js";
import { d as li, h as U, l as ui, m as di, o as ea, s as W } from "./usePostHistoryCopyNevent.svelte-_Rl_93fp.js";
import { t as ta } from "./EmptyStamp-DRmS7CP7.js";
function na(e, t) {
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
	return ei(() => s()), {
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
			nr().then(() => {
				t === r && (i = null, a = e, d(e));
			});
		}
	};
}
var G = 5;
function ra(e, t = () => !0) {
	let n = typeof IntersectionObserver < "u", r = B(tr(10)), i = /* @__PURE__ */ new Map(), a = 0, o = [], s = R(() => {
		let s = e(), c = n ? t() ? j(r) : G : s.length;
		s.forEach((e, t) => {
			lt(e).some((e) => i.has(e)) && (c = Math.max(c, t + 1));
		});
		let l = /* @__PURE__ */ new Set(), u = new Map(o.map((e) => [e.key, e])), d = o.length !== Math.min(c, s.length), f = s.slice(0, c).map((e, t) => {
			let n;
			for (let t of lt(e)) {
				let e = i.get(t);
				if (e && !l.has(e)) {
					n = e;
					break;
				}
			}
			n ??= `notification-card-${++a}`, l.add(n);
			let r = u.get(n), s = r && r.group === e ? r : {
				group: e,
				key: n
			};
			return d ||= s !== o[t], s;
		});
		return d && (o = f), o;
	});
	rr(() => {
		let e = j(s);
		P(() => {
			i = new Map(e.flatMap(({ group: e, key: t }) => lt(e).map((e) => [e, t])));
		});
	});
	let c = R(() => j(s).length < e().length);
	return {
		get cards() {
			return j(s);
		},
		get hasMore() {
			return j(c);
		},
		renderMore: function() {
			return j(c) ? (V(r, Math.max(j(r), j(s).length) + 10), !0) : !1;
		},
		reset: function() {
			V(r, 10, !0), i.clear(), o = [];
		}
	};
}
var ia = class {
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
}, K = Symbol("notification-post-interactions");
function aa(e, t) {
	let n = !1, r = t;
	t = () => !n && r(), ei(() => {
		n = !0;
	});
	let i = new ia(), a = B(0), o = B({}), s = null, c = tr({}), l = H(() => e().rxNostr, t, () => `${e().pubkeyHex}:${JSON.stringify(e().relayConfig)}`);
	L(() => {
		if (j(a), !t() || i.size === 0) return;
		let e = P(() => i.targets()), n = !0, r = oe(() => b.getDeletedTargets(e)).subscribe((e) => {
			if (!n) return;
			let t = /* @__PURE__ */ new Set();
			for (let n of e.values()) for (let e of n) t.add(e);
			for (let e of Object.keys(c)) t.has(e) || delete c[e];
			for (let e of t) c[e] || (c[e] = !0);
		});
		return () => {
			n = !1, r.unsubscribe();
		};
	}), ei(() => l.reset());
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
			}) && V(a, j(a) + 1);
		},
		unregister(e) {
			i.unregister(e) && V(a, j(a) + 1);
		},
		deleted(e) {
			e && !c[e] && (c[e] = !0);
		},
		get previews() {
			return j(o);
		},
		registerPreview(e) {
			let t = j(o)[e.eventId];
			t?.content === e.content && t.emojiUrls.length === e.emojiUrls.length && t.emojiUrls.every((t, n) => t === e.emojiUrls[n]) || V(o, {
				...j(o),
				[e.eventId]: e
			});
		},
		unregisterPreview(e) {
			if (!(e in j(o))) return;
			let t = { ...j(o) };
			delete t[e], V(o, t);
		},
		setPreviewSupport(e) {
			s = e;
		},
		get preview() {
			return s;
		}
	};
	return or(K, u), u;
}
var q = () => C(K), oa = w("<div><!></div>"), J = {
	hash: "svelte-1d4fz9b",
	code: ".notification-post.svelte-1d4fz9b {min-width:0;}.plain.svelte-1d4fz9b .post-history-related-card {--post-history-related-card-bg: var(--dialog-bg);border-inline-start:0;background:transparent;margin-inline-start:0;}.plain.svelte-1d4fz9b .post-history-related-card-body {padding-inline:0;}.plain.svelte-1d4fz9b .post-preview-footer {margin-inline:0;padding-inline-start:0;}"
};
function sa(t, r) {
	let i = dn();
	dt(r, !0), an(t, J);
	let s = () => dr(n, "$_", c), [c, l] = lr(), u = ur(r, "profile", 3, null), d = ur(r, "relayUrls", 19, () => []), f = ur(r, "plain", 3, !1), ee = ur(r, "keepQuoteUris", 3, !1), p = `notification-preview-${i}`, h = q(), g = h.preview, te = R(() => it(r.event, d())), re = R(() => h.isDeleted(r.event.id)), _ = R(() => j(re) ? {
		...j(te),
		deletedAt: 1
	} : j(te)), oe = R(() => j(re) ? ie({
		kind: r.event.kind,
		sourceContent: s()("postHistory.deleted"),
		tags: []
	}) : a(r.event.kind) ? ne(r.event) : ie({
		kind: r.event.kind,
		sourceContent: r.event.content,
		eventId: r.event.id,
		tags: r.event.tags,
		displayContent: ee() ? void 0 : o(r.event)
	})), se = B(null), ce = R(() => j(se)?.metadata ? j(se) : j(oe)), le = R(() => ae(r.event.kind) ? m(r.event)?.comment ?? "" : j(ce).metadata ? j(ce).metadata.about ?? "" : r.event.content), ue = R(() => ({
		eventId: p,
		content: j(le)
	})), de = R(() => j(ce).previewContent.segments.flatMap((e) => e.type === "emoji" ? [e.url] : []));
	L(() => {
		let e = {
			eventId: p,
			content: j(le),
			emojiUrls: j(de)
		};
		P(() => h.registerPreview(e));
	}), L(() => () => P(() => h.unregisterPreview(p)));
	let et = B(!1);
	L(() => {
		if (!j(et)) return;
		let e = {
			eventId: r.event.id,
			pubkeyHex: r.event.pubkey
		};
		P(() => h.register(p, e));
	}), L(() => () => P(() => h.unregister(p)));
	let v = R(() => h.props());
	var y = oa();
	let nt;
	var b = F(y);
	{
		let t = (e) => {
			{
				let t = R(() => g.shouldCollapsePost(j(ue))), n = R(() => g.isPostExpanded(j(ue)));
				W(e, {
					placement: "overlay",
					get visible() {
						return j(t);
					},
					get expanded() {
						return j(n);
					},
					get controls() {
						return p;
					},
					onToggle: () => g.togglePostExpanded(p)
				});
			}
		}, n = (e) => {
			var t = I(), n = N(t), i = (e) => {
				{
					let t = R(() => !j(_).deletedAt && r.event.kind !== 42 ? j(v).onReplyPost : void 0), n = R(() => !j(_).deletedAt && r.event.kind !== 42 ? j(v).onQuotePost : void 0);
					U(e, {
						get post() {
							return j(_);
						},
						get onReplyPost() {
							return j(t);
						},
						get onQuotePost() {
							return j(n);
						},
						get onReactionPost() {
							return j(v).onReactionPost;
						},
						get onZapPost() {
							return j(v).onZapPost;
						}
					});
				}
			};
			O(n, (e) => {
				j(v).readOnly || e(i);
			}), T(e, t);
		}, i = (e) => {
			oi(e, {
				get post() {
					return j(_);
				},
				get readOnly() {
					return j(v).readOnly;
				},
				get owner() {
					return j(v).pubkeyHex;
				},
				get rxNostr() {
					return j(v).rxNostr;
				},
				get relayConfig() {
					return j(v).relayConfig;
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
					return j(v).onRepostPost;
				},
				get repostPending() {
					return j(v).repostPending;
				}
			});
		}, a = R(() => !g.isPostExpanded(j(ue)));
		e(b, {
			get event() {
				return r.event;
			},
			get profile() {
				return u();
			},
			get relayHints() {
				return d();
			},
			get model() {
				return j(oe);
			},
			onModelChange: (e) => {
				V(se, e);
			},
			get onImageOpen() {
				return r.onImageOpen;
			},
			get loadSensitiveBody() {
				return r.loadSensitiveBody;
			},
			get previewCollapseAction() {
				return g.previewRef;
			},
			get previewCollapseEventId() {
				return p;
			},
			get previewContentId() {
				return p;
			},
			get isTextCollapsed() {
				return j(a);
			},
			get emojiLoadStateByUrl() {
				return g.emojiLoadStateByUrl;
			},
			get emojiImageMetaByUrl() {
				return g.emojiImageMetaByUrl;
			},
			get afterContent() {
				return r.afterContent;
			},
			textOverlay: t,
			footerActions: n,
			footerMenu: i,
			$$slots: {
				textOverlay: !0,
				footerActions: !0,
				footerMenu: !0
			}
		});
	}
	E(y), ar(y, (e, t) => tt?.(e, t), () => ({
		enabled: !0,
		once: !0,
		rootMargin: "160px",
		onEnterView: () => {
			V(et, !0);
		}
	})), M(() => nt = tn(y, 1, "notification-post svelte-1d4fz9b", null, nt, { plain: f() })), T(t, y), sr(), l();
}
var Y = w("<div class=\"notification-nested-quotes svelte-2oq805\"><!></div>"), X = {
	hash: "svelte-2oq805",
	code: ".notification-nested-quotes.svelte-2oq805 {display:grid;gap:4px;min-width:0;}"
};
function ca(e, t) {
	dt(t, !0), an(e, X);
	var n = I(), r = N(n);
	ln(r, 17, () => t.previews, (e) => e.eventId, (e, n) => {
		var r = I(), i = N(r), a = (e) => {
			let r = (e) => {
				var n = Y();
				ca(F(n), {
					get previews() {
						return j(i);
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
				}), E(n), T(e, n);
			}, i = R(() => t.getNested?.(j(n).event.id) ?? []);
			{
				let a = R(() => t.sensitiveBody(j(n).event, j(n).relayHints)), o = R(() => !t.getNested), s = R(() => j(i).length > 0 ? r : void 0);
				sa(e, {
					get relayUrls() {
						return j(n).relayHints;
					},
					get event() {
						return j(n).event;
					},
					get profile() {
						return j(n).profile;
					},
					get onImageOpen() {
						return t.onImageOpen;
					},
					get loadSensitiveBody() {
						return j(a);
					},
					get keepQuoteUris() {
						return j(o);
					},
					get afterContent() {
						return j(s);
					}
				});
			}
		}, o = (e) => {
			y(e, {
				get preview() {
					return j(n);
				},
				get onImageOpen() {
					return t.onImageOpen;
				},
				onRetry: (e) => t.onRetry(e)
			});
		};
		O(i, (e) => {
			j(n).status === "resolved" ? e(a) : e(o, -1);
		}), T(e, r);
	}), T(e, n), sr();
}
var la = (e, t = rn, n = rn) => {
	{
		let r = R(() => t().profile?.displayName), i = R(() => t().profile?.name), a = R(() => t().profile?.picture || "");
		et(e, {
			get pubkeyHex() {
				return t().pubkey;
			},
			get displayName() {
				return j(r);
			},
			get name() {
				return j(i);
			},
			get src() {
				return j(a);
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
}, Z = w("<span class=\"notification-zap-comment svelte-qtlfw7\"> </span>"), ua = w("<span class=\"notification-zap-note svelte-qtlfw7\"> </span>"), da = w("<button type=\"button\"><span class=\"notification-zap-head svelte-qtlfw7\"><span class=\"notification-zap-bolt svg-icon svelte-qtlfw7\" role=\"img\"></span> <span class=\"notification-zap-amount svelte-qtlfw7\"> </span> <span class=\"post-preview-reaction-actor\"><!></span> <span class=\"notification-zap-name svelte-qtlfw7\"> </span></span> <!> <!></button>"), eo = w("<button type=\"button\" class=\"post-preview-reaction-actor notification-zap-actor svelte-qtlfw7\"><!></button>"), to = w("<button type=\"button\" class=\"notification-zap-comment-chip post-preview-reaction-chip svelte-qtlfw7\"><span class=\"notification-zap-comment-avatar svelte-qtlfw7\"><!></span> <span class=\"notification-zap-comment-amount svelte-qtlfw7\"> </span> <span class=\"notification-zap-comment svelte-qtlfw7\"> </span></button>"), no = w("<div class=\"notification-zap-comments svelte-qtlfw7\"></div>"), ro = w("<div class=\"notification-zap-chip post-preview-reaction-chip svelte-qtlfw7\"><span class=\"notification-zap-head svelte-qtlfw7\"><span class=\"notification-zap-bolt svg-icon svelte-qtlfw7\" role=\"img\"></span> <span class=\"notification-zap-amount svelte-qtlfw7\"> </span> <span class=\"post-preview-reaction-actors svelte-qtlfw7\"></span></span></div> <!>", 1), io = {
	hash: "svelte-qtlfw7",
	code: ".notification-zap-chip.svelte-qtlfw7, .notification-zap-comment-chip.svelte-qtlfw7 {align-self:flex-start;box-sizing:border-box;height:auto;min-height:34px;max-width:100%;min-width:0;border:0;font:inherit;text-align:start;}button.notification-zap-chip.svelte-qtlfw7 {cursor:pointer;}.notification-zap-chip.has-detail.svelte-qtlfw7 {flex-direction:column;align-items:stretch;gap:2px;padding-block:5px;padding-inline-end:12px;}.notification-zap-head.svelte-qtlfw7 {display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%;}.notification-zap-head.svelte-qtlfw7 > .post-preview-reaction-actors:where(.svelte-qtlfw7) {min-width:0;}.notification-zap-bolt.svelte-qtlfw7 {--icon-size: 20px;--svg: var(--accent-color);--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);flex:0 0 auto;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.notification-zap-amount.svelte-qtlfw7, .notification-zap-comment-amount.svelte-qtlfw7 {flex:none;font-weight:600;white-space:nowrap;}.notification-zap-comment-amount.svelte-qtlfw7 {color:var(--text-muted);font-size:0.875rem;}.notification-zap-name.svelte-qtlfw7 {min-width:0;max-inline-size:16ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.notification-zap-actor.svelte-qtlfw7 {padding:0;min-height:0;border:0;background:transparent;color:inherit;}\n\n    /* Comment and profile-zap note sit under the name, past the bolt and amount. */.notification-zap-comment.svelte-qtlfw7, .notification-zap-note.svelte-qtlfw7 {display:block;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap;}.notification-zap-chip.svelte-qtlfw7 .notification-zap-comment:where(.svelte-qtlfw7), .notification-zap-chip.svelte-qtlfw7 .notification-zap-note:where(.svelte-qtlfw7) {padding-inline-start:26px;}.notification-zap-note.svelte-qtlfw7 {color:var(--text-muted);font-size:0.8125rem;}.notification-zap-comments.svelte-qtlfw7 {display:flex;flex-direction:column;gap:4px;min-width:0;padding-inline-start:16px;}.notification-zap-comment-chip.svelte-qtlfw7 {gap:6px;padding-inline-end:12px;}.notification-zap-comment-avatar.svelte-qtlfw7 {display:inline-flex;flex:0 0 auto;width:22px;height:22px;border-radius:var(--radius);overflow:hidden;}.notification-zap-comment-chip.svelte-qtlfw7 .notification-zap-comment:where(.svelte-qtlfw7) {flex:0 1 auto;}"
};
function ao(e, t) {
	dt(t, !0), an(e, io);
	let r = () => dr(n, "$_", i), [i, a] = lr(), o = R(() => t.zaps.flatMap((e) => {
		let n = m(e.event);
		if (!n) return [];
		let r = t.profiles.get(n.senderPubkey), i = _(r, n.senderPubkey), a = x(n.amountMsat);
		return [{
			eventId: e.eventId,
			pubkey: n.senderPubkey,
			profile: r,
			name: i,
			sats: a,
			comment: n.comment.trim(),
			profileZap: !n.targetEventId
		}];
	})), s = R(() => j(o).length === 1 ? j(o)[0] : null), c = R(() => j(o).reduce((e, t) => e + t.sats, 0)), l = (e) => r()("zap.receipt.amount", { values: { amount: e.toLocaleString() } }), u = (e) => `${e.name} ${l(e.sats)}`;
	var d = I(), f = N(d), ee = (e) => {
		var n = da();
		let i;
		var a = F(n), o = F(a), c = k(o, 2), d = A(c, !0), f = k(c, 2);
		la(F(f), () => j(s), () => "post-preview-reaction-avatar"), E(f);
		var ee = k(f, 2), p = A(ee, !0);
		E(a);
		var m = k(a, 2), h = (e) => {
			var t = Z(), n = A(t, !0);
			M(() => D(n, j(s).comment)), T(e, t);
		};
		O(m, (e) => {
			j(s).comment && e(h);
		});
		var g = k(m, 2), te = (e) => {
			var t = ua(), n = A(t, !0);
			M((e) => D(n, e), [() => r()("zap.receipt.profileZap")]), T(e, t);
		};
		O(g, (e) => {
			j(s).profileZap && e(te);
		}), E(n), M((e, t, r) => {
			i = tn(n, 1, "notification-zap-chip post-preview-reaction-chip svelte-qtlfw7", null, i, { "has-detail": !!j(s).comment || j(s).profileZap }), z(n, "data-notification-event", j(s).eventId), z(n, "title", e), z(o, "aria-label", t), D(d, r), D(p, j(s).name);
		}, [
			() => u(j(s)),
			() => r()("zap.receipt.label"),
			() => l(j(s).sats)
		]), S("click", n, () => t.onSelect(j(s).eventId)), T(e, n);
	}, p = (e) => {
		var n = ro(), i = N(n), a = F(i), s = F(a), d = k(s, 2), f = A(d, !0), ee = k(d, 2);
		ln(ee, 21, () => j(o), (e) => e.eventId, (e, n) => {
			var r = eo();
			la(F(r), () => j(n), () => "post-preview-reaction-avatar"), E(r), M((e, t) => {
				z(r, "data-notification-event", j(n).eventId), z(r, "title", e), z(r, "aria-label", t);
			}, [() => u(j(n)), () => u(j(n))]), S("click", r, () => t.onSelect(j(n).eventId)), T(e, r);
		}), E(ee), E(a), E(i);
		var p = k(i, 2), m = (e) => {
			var n = no();
			ln(n, 21, () => j(o).filter((e) => e.comment), (e) => e.eventId, (e, n) => {
				var r = to(), i = F(r);
				la(F(i), () => j(n), () => "post-preview-reaction-avatar"), E(i);
				var a = k(i, 2), o = A(a, !0), s = k(a, 2), c = A(s, !0);
				E(r), M((e, t, i) => {
					z(r, "data-notification-event", j(n).eventId), z(r, "title", e), z(r, "aria-label", t), D(o, i), D(c, j(n).comment);
				}, [
					() => u(j(n)),
					() => `${u(j(n))} ${j(n).comment}`,
					() => l(j(n).sats)
				]), S("click", r, () => t.onSelect(j(n).eventId)), T(e, r);
			}), E(n), T(e, n);
		}, h = R(() => j(o).some((e) => e.comment));
		O(p, (e) => {
			j(h) && e(m);
		}), M((e, t) => {
			z(s, "aria-label", e), D(f, t);
		}, [() => r()("zap.receipt.label"), () => l(j(c))]), T(e, n);
	};
	O(f, (e) => {
		j(s) ? e(ee) : j(o).length > 1 && e(p, 1);
	}), T(e, d), sr(), a();
}
cn(["click"]);
var oo = w("<span class=\"svg-icon\"></span>"), so = w("<p> </p>"), co = w("<span class=\"post-preview-reaction-count\"> </span>"), lo = w("<span class=\"notification-repost-name svelte-1rmmgyy\"> </span>"), uo = w("<span class=\"notification-kind-icon notification-repost-icon svg-icon svelte-1rmmgyy\" role=\"img\"></span> <!> <div class=\"post-preview-reaction-actors svelte-1rmmgyy\"></div> <!>", 1), es = w("<div class=\"notification-actor svelte-1rmmgyy\"><!></div>"), ts = w("<div class=\"notification-zaps svelte-1rmmgyy\"><!></div>"), ns = w("<div class=\"notification-reaction svelte-1rmmgyy\"><!></div>"), rs = w("<!> <!>", 1), is = w("<div class=\"notification-target-placeholder svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), as = w("<p role=\"status\"> </p>"), os = w("<!> <!> <!>  <!>", 1), ss = w("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p>"), cs = w("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p> <!>", 1), ls = w("<div class=\"notification-reply-parent svelte-1rmmgyy\"><!></div>"), us = w("<!> <!> <!> <!>", 1), ds = w("<article class=\"notification-entry svelte-1rmmgyy\"><!></article>"), ec = w("<div class=\"notification-render-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), tc = w("<div class=\"notification-local-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), nc = w("<!> <div class=\"notification-list svelte-1rmmgyy\"><!> <!> <!></div> <!>", 1), rc = {
	hash: "svelte-1rmmgyy",
	code: ".notification-target-placeholder.svelte-1rmmgyy {height:100px;border-radius:var(--radius);background:var(--text);opacity:.05;}.notification-list.svelte-1rmmgyy {width:100%;display:grid;min-width:0;overflow-wrap:anywhere;}.notification-render-sentinel.svelte-1rmmgyy, .notification-local-sentinel.svelte-1rmmgyy {height:1px;}.notification-list.svelte-1rmmgyy .notification-load-more {margin-top:8px;}.notification-entry.svelte-1rmmgyy {display:grid;min-width:0;gap:6px;padding-block:8px;border-bottom:1px solid var(--border-hr);}.notification-entry.svelte-1rmmgyy .notification-post, .notification-entry.svelte-1rmmgyy .post-history-quote-status-card, .notification-target-placeholder.svelte-1rmmgyy {margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy {display:grid;gap:6px;min-width:0;margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy p:where(.svelte-1rmmgyy) {margin:0;}.notification-reply-parent.svelte-1rmmgyy .notification-reply-retry {height:36px;justify-self:start;}.notification-reply-parent.svelte-1rmmgyy .notification-post {margin-inline-start:0;}\n    /* A chip keeps a 34px single row and grows when many avatars wrap, instead of overflowing its fixed height. */.notification-entry.svelte-1rmmgyy .post-preview-reaction-chip {min-height:34px;box-sizing:border-box;max-width:100%;min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-summary {flex-shrink:0;flex-wrap:nowrap;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-actors {min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-count, .notification-repost-chip.svelte-1rmmgyy > .notification-kind-icon:where(.svelte-1rmmgyy) {flex-shrink:0;white-space:nowrap;overflow-wrap:normal;}.notification-repost-chip.svelte-1rmmgyy {max-width:100%;min-width:0;font:inherit;}.notification-reposter.svelte-1rmmgyy {padding:0;min-height:0;border:0;background:transparent;color:inherit;}button.notification-repost-chip.svelte-1rmmgyy > .post-preview-reaction-actors:where(.svelte-1rmmgyy) {flex-shrink:0;}.notification-repost-name.svelte-1rmmgyy {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.notification-actor.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-reaction.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-actor.svelte-1rmmgyy + .notification-reaction:where(.svelte-1rmmgyy) {margin-top:-2px;}.notification-reaction.svelte-1rmmgyy .post-preview-reactions-panel {padding:0;min-width:0;max-width:100%;}.notification-reaction.svelte-1rmmgyy .post-preview-reaction-symbol {--icon-hover-color: rgb(249, 24, 128);--icon-selected-hover-color: rgb(249, 24, 128);}.notification-actor.svelte-1rmmgyy .notification-avatar {display:block;width:100%;height:100%;flex:0 0 auto;border-radius:var(--radius);overflow:hidden;}.notification-actor.svelte-1rmmgyy .notification-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.notification-kind-icon.svelte-1rmmgyy {--icon-size: 22px;--svg: currentColor;--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);width:22px;height:22px;flex:0 0 22px;}.notification-repost-icon.svelte-1rmmgyy {--svg: var(--accent-color);mask-image:var(--ehagaki-icon-7265706f73742e737667);}.notification-zaps.svelte-1rmmgyy {display:flex;flex-direction:column;gap:4px;min-width:0;}"
};
function Q(e, a) {
	let o = dn();
	dt(a, !0), an(e, rc);
	let m = () => dr(n, "$_", ne), [ne, ie] = lr(), ae = (e, t = rn) => {
		{
			let n = R(() => ru.getQuotePreviewsByEventId(t()));
			ca(e, {
				get previews() {
					return j(n);
				},
				getNested: (e) => ru.getNestedQuotePreviews(e),
				sensitiveBody: cd,
				onRetry: (e) => ru.retryQuotePreview(e),
				onImageOpen: ld
			});
		}
	}, _ = ur(a, "show", 11, !1), tt = ur(a, "readOnly", 3, !1), y = ur(a, "presentationReady", 3, !1), b = B(null), x = B(tr({})), S = na(() => j(b), () => _() && j(G) && !j(K)), tn = P(() => _() ? u.get(a.pubkeyHex) : null), C = B(tn?.records.slice(0, 100) ?? []), w = B(tr(100)), cn = B((tn?.records.length ?? 0) > 100), ar = B(!1), or = B(tr(tn ? 100 : 0)), oi = !1, H = B(!!tn), U = B(!1), W = B(!1), G = B(document.visibilityState === "visible"), ia = B(!1), K = B(!1), q = new s(), oa = B([]), J = B(-1), Y = null, X = B(0), la = B(0), Z = B(!1), ua = aa(() => ({
		show: _(),
		pubkeyHex: a.pubkeyHex,
		rxNostr: a.rxNostr,
		relayConfig: a.relayConfig,
		onClose: a.onClose,
		readOnly: tt(),
		onReplyPost: (e) => od(e, !1),
		onReactionPost: (e) => od(e, !0),
		onQuotePost: (e) => {
			let t = a.onQuotePost?.(e) ?? !1;
			return t && au(), t;
		},
		onZapPost: a.onZapPost,
		onRepostPost: a.onRepostPost,
		repostPending: a.repostPending
	}), () => _() && j(G) && !j(K));
	function da(e) {
		let t = j(C).find((t) => t.eventId === e);
		if (!t || !a.onOpenTarget) return;
		let n = it(t.event, t.relayUrls);
		au() && a.onOpenTarget(n);
	}
	let eo = (e) => e.map(({ event: e }) => ({
		eventId: e.id,
		authorPubkey: e.pubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags,
		createdAt: e.created_at
	})), to = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), ro = g({
		getShow: () => _() && j(G) && !j(K),
		getRxNostr: () => a.rxNostr
	}), io = ro.subscribe((e, t) => {
		q.get(e) !== t && q.set(e, t);
	}), Q = le(ue({
		getShow: () => _() && j(G) && !j(K),
		getOwner: () => a.pubkeyHex,
		getRxNostr: () => a.rxNostr,
		getRelayConfig: () => a.relayConfig,
		profileSyncCoordinator: ro,
		notificationPreviews: !0
	}), () => _() && j(G) && !j(K));
	tn && P(() => Q.seedVerifiedTargets(tn.targets.values())), L(() => {
		_() && j(G) && !j(K) && a.pubkeyHex && P(() => f.ensure(a.pubkeyHex, { rxNostr: a.rxNostr }));
	});
	let ic = [], ac = R(() => {
		let e = j(C).filter((e) => e.event.kind !== 9735 || v(e.event));
		return (e.length !== ic.length || e.some((e, t) => e !== ic[t])) && (ic = e), ic;
	}), oc = [], sc = R(() => oc = i(oc, p(j(ac), (e) => Q.getTargetSnapshot(e)?.event ?? null))), cc = B(!1);
	L(() => {
		if (!y() || j(cc)) return;
		let e, t = requestAnimationFrame(() => {
			e = setTimeout(() => {
				V(cc, !0);
			});
		});
		return () => {
			cancelAnimationFrame(t), clearTimeout(e);
		};
	});
	let $ = ra(() => j(sc), () => j(cc)), lc = R(() => j(b)?.closest(".dialog-content") ?? null), uc = R(() => _() && j(G) && y() && j(cc) && !j(K) && j(J) < 0), dc = R(() => j(H) && j(or) !== j(w) && !j(Z));
	function el() {
		return !j(cn) || j(Z) || j(or) !== j(w) ? !1 : (V(w, j(w) + 100), !0);
	}
	function tl() {
		j(W) || j(Z) ? ad(j(ia)) : j(cn) ? el() : ad(!0);
	}
	let nl = ea({
		getShow: () => _() && !j(K),
		getPosts: () => Object.values(ua.previews),
		getContainer: () => j(b)
	}), rl = R(() => [.../* @__PURE__ */ new Set([...$.cards.flatMap(({ group: e }) => {
		var t = no.get(e);
		return t || (t = li(eo(e.reactions)).groups.flatMap((e) => e.emojiUrl ? [e.emojiUrl] : []), no.set(e, t)), t;
	}), ...Object.values(ua.previews).flatMap((e) => e.emojiUrls)])].join("\n")), il = R(() => j(rl) ? j(rl).split("\n") : []), al = R(() => si(Object.values(ua.previews))), ol = rt({
		getShow: () => _() && !j(K),
		getEmojiUrls: () => j(il),
		onStateChanged: (e) => {
			let t = ii(j(al), e);
			t.size > 0 && nl.remeasure(t);
		}
	});
	ua.setPreviewSupport({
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
	let sl = [], cl = R(() => {
		let e = new Set($.cards.flatMap(({ group: e }) => lt(e))), t = j(C).filter((t) => e.has(t.eventId));
		return (t.length !== sl.length || t.some((e, t) => e !== sl[t])) && (sl = t), sl;
	});
	L(() => {
		j(b) && S.observe(j(b));
	}), rr(() => {
		j(sc), j(b), P(() => S.preserve());
	});
	let ll = /* @__PURE__ */ new WeakMap();
	function ul(e) {
		let t = ll.get(e);
		return t || (t = it(e.event, e.relayUrls), ll.set(e, t)), t;
	}
	let dl = [], eu = R(() => {
		let e = j(cl).filter((e) => [
			1,
			42,
			1111
		].includes(e.event.kind)).map(ul);
		return (e.length !== dl.length || e.some((e, t) => e !== dl[t])) && (dl = e), dl;
	}), tu = [], nu = R(() => {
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
			} else if (j(x)[n.eventId]) {
				let t = lu(n), r = t ? Q.getTargetSnapshot(t.targetEventId, t) : null;
				r?.status === "resolved" && r.event && e.push({
					event: r.event,
					relayHints: r.relayHints
				});
			}
		}
		return tu = ci(tu, e);
	}), ru = ce({
		getShow: () => _() && j(G) && !j(K),
		getPosts: () => j(eu),
		getSourceEvents: () => j(nu),
		getRxNostr: () => a.rxNostr,
		getRelayConfig: () => a.relayConfig,
		profileSyncCoordinator: ro,
		relatedTargetResolver: Q
	});
	function iu() {
		S.reset(), V(K, !0), $.reset(), un(X), Y?.cancel(), Y = null, V(U, !1), V(C, []), q.clear(), V(oa, []), V(J, -1), sd.clear(), tu = [], V(x, {}, !0), Q.reset(), ro.reset();
	}
	function au() {
		return j(J) >= 0 ? !1 : (iu(), a.onClose(), !0);
	}
	let ou = !1;
	L(() => {
		if (!j(H) || ou || !_() || j(K)) return;
		let e = a.pubkeyHex;
		nr().then(() => {
			!_() || j(K) || a.pubkeyHex !== e || ou || (ou = !0, a.onInitialReady?.());
		});
	}), L(() => {
		_() && j(G) && !j(K) || P(() => S.reset());
	}), cr(() => {
		let e = () => {
			V(G, document.visibilityState === "visible");
		};
		return e(), document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e);
	}), L(() => {
		let e = a.pubkeyHex, t = j(w);
		if (j(la), !_() || !e || j(K)) return;
		let n = !0, i = 0, o = () => n && _() && !j(K) && a.pubkeyHex === e && j(w) === t, s = (n) => {
			if (!o()) return;
			let a = ++i, s = () => o() && a === i, c = n.slice(0, t), l = () => {
				s() && (V(Z, !1), V(C, te(j(C), c)), V(cn, n.length > t), V(or, t, !0), V(H, oi = !0, !0));
			}, u = n.length > t ? S.visibleSourceIds() : [], d = u.length ? new Set(c.map((e) => e.eventId)) : null;
			if (d && !u.every((e) => d.has(e))) {
				let n = j(C).filter((e) => u.includes(e.eventId)).at(-1)?.eventId ?? u.at(-1);
				r.requiredLimitForEvent(e, n).then((e) => {
					s() && (e && e > t ? V(w, Math.max(j(w), e), !0) : l());
				}).catch(() => {
					s() && (V(W, !0), l());
				});
			} else l();
		}, c = oe(async () => {
			let n = await r.list(e, t + 1), i = () => !oi || j(or) !== t;
			return P(i) && setTimeout(() => {
				o() && i() && s(n);
			}), n;
		}).subscribe({
			next: s,
			error: () => {
				o() && (V(Z, !0), V(W, !0), V(H, !0));
			}
		});
		return () => {
			n = !1, c.unsubscribe();
		};
	}), L(() => {
		let e = a.pubkeyHex, t = j(X);
		if (!_() || !j(G) || !y() || j(Z) || j(K) || !e) return;
		let n = !0, i = () => n && _() && j(G) && y() && !j(K) && j(X) === t && a.pubkeyHex === e, o = oe(() => r.unreadEventIds(e)).subscribe({
			next: (t) => {
				t.length && i() && nr().then(() => r.markRead(e, t, i)).catch(() => {
					i() && V(W, !0);
				});
			},
			error: () => {
				i() && V(W, !0);
			}
		});
		return () => {
			n = !1, o.unsubscribe();
		};
	}), L(() => {
		if (_() && j(G) && !j(K)) for (let e of j(cl)) {
			let t = at(e.event);
			t && ro.ensureProfile(t, e.relayUrls);
		}
	});
	function su(e) {
		let n = t(e);
		return n ? {
			targetEventId: n.eventId,
			authorHint: n.authorHint,
			authorHints: n.authorHints,
			targetKindHint: n.targetKindHint,
			excludedKinds: n.excludedKinds,
			relayHints: [...n.relayHints, ...e.relayUrls],
			relationKind: "notification",
			scopeKey: "notifications",
			sourceEventId: e.eventId
		} : null;
	}
	let cu = /* @__PURE__ */ new WeakMap();
	function lu(e) {
		if (cu.has(e)) return cu.get(e);
		let t = ct({
			event: e.event,
			relayUrls: e.relayUrls,
			sources: ["inbound-sync"]
		}), n = nt.buildContext(ul(e), e.eventId, t), r = n ? nt.toDescriptor(n, "notification-reply-parents") : null;
		return cu.set(e, r), r;
	}
	function uu(e) {
		if (!_() || j(K)) return;
		let t = lu(e);
		if (!t) return;
		let n = !j(x)[e.eventId];
		V(x, {
			...j(x),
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
		let n = t(e), r = n ? Q.getTargetSnapshot(n.eventId) : null;
		if (!r?.event || !n) return r;
		let i = td.get(r), a = i?.get(e);
		if (a) return a;
		let o = (e.event.kind === 6 ? r.event.kind === 1 : e.event.kind !== 16 || r.event.kind !== 1) && h(r.event, n) ? r : {
			...r,
			event: null,
			status: "error"
		};
		return i || (i = /* @__PURE__ */ new WeakMap(), td.set(r, i)), i.set(e, o), o;
	}
	let rd = /* @__PURE__ */ new WeakMap(), id = /* @__PURE__ */ new WeakMap();
	L(() => {
		if (!_() || !j(G) || j(K)) return;
		j(cl);
		let e = P(() => $.cards.map((e) => e.group).flatMap((e) => {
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
		return P(() => {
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
		if (j(Z) && (V(Z, !1), un(la)), j(U) || !_() || !j(G) || j(K) || !a.pubkeyHex || !a.rxNostr) return;
		let t = j(X), n = a.pubkeyHex, r = a.rxNostr, i = re(a.relayConfig), o = () => _() && j(G) && !j(K) && t === j(X) && n === a.pubkeyHex && r === a.rxNostr && i === re(a.relayConfig);
		V(U, !0), V(W, !1), V(ia, e, !0);
		let s = st(r, {
			ownerPubkeyHex: n,
			relayConfig: a.relayConfig,
			older: e,
			reconcileDirectReplyCandidates: a.reconcileDirectReplyCandidates,
			isActive: o
		});
		Y = s;
		try {
			let t = await s.promise;
			if (!o()) return;
			V(W, !!t && t.status !== "success", !0), t?.maybeIncomplete && V(ar, !1), e && (V(ar, !t || t.notificationsExhausted === !0, !0), V(w, j(w) + 100));
		} catch {
			o() && V(W, !0);
		} finally {
			Y === s && (Y = null, V(U, !1));
		}
	}
	L(() => {
		let e = _(), t = a.pubkeyHex;
		a.rxNostr;
		let n = j(G), r = j(H);
		if (re(a.relayConfig), e && t && n && r && !j(K)) return P(() => {
			un(X), Y?.cancel(), Y = null, V(U, !1), ad();
		}), () => {
			un(X), Y?.cancel(), Y = null, V(U, !1), V(x, {}, !0), Q.reset(), ro.reset();
		};
	});
	async function od(e, t) {
		let n = j(X), r = await (t ? a.onReactionPost(e) : a.onReplyPost(e));
		return r && n === j(X) && !j(K) && au(), r;
	}
	let sd = ai();
	function cd(e, t = []) {
		return sd.get(e, {
			ownerPubkey: a.pubkeyHex,
			rxNostr: a.rxNostr,
			relayConfig: a.relayConfig
		}, t);
	}
	function ld(e) {
		V(oa, e.mediaList), V(J, e.index, !0);
	}
	ei(() => {
		iu(), io(), ro.dispose();
	});
	var ud = {
		invalidateSession: iu,
		isFullscreen: function() {
			return j(J) >= 0;
		}
	}, dd = nc(), ef = N(dd);
	di(ef, {
		result: null,
		get saveFailure() {
			return a.repostSaveFailure;
		},
		get pending() {
			return a.repostPending;
		},
		get onRetrySave() {
			return a.onRetryRepostSave;
		}
	});
	var tf = k(ef, 2), nf = F(tf), rf = (e) => {
		ta(e, {
			icon: (e) => {
				var t = oo();
				let n;
				M((e) => n = nn(t, "", n, { "mask-image": e }), [() => `url("${se("icons/notifications_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg")}")`]), T(e, t);
			},
			children: (e, t) => {
				var n = so(), r = A(n, !0);
				M((e) => D(r, e), [() => m()("notifications.empty")]), T(e, n);
			},
			$$slots: {
				icon: !0,
				default: !0
			}
		});
	};
	O(nf, (e) => {
		!j(H) || j(U) || j(dc) || j(W) || j(Z) || j(C).length || e(rf);
	});
	var af = k(nf, 2);
	ln(af, 17, () => $.cards, (e) => e.key, (e, n) => {
		let r = R(() => j(n).group), i = R(() => j(r).record), a = R(() => {
			var e = j(i), t = id.get(e);
			return t === void 0 && (t = c(e.event, e.ownerPubkeyHex), id.set(e, t)), t;
		});
		var s = ds(), u = F(s), f = (e) => {
			let n = R(() => ed(j(r))), o = R(() => nd(j(i))), s = R(() => ee(j(i).event));
			var c = os(), u = N(c), f = (e) => {
				var t = es(), n = F(t);
				sn(n, () => j(r).reposts.length === 1 ? "button" : "div", !1, (e, t) => {
					ti(e, () => ({
						type: j(r).reposts.length === 1 ? "button" : void 0,
						role: j(r).reposts.length === 1 ? "button" : void 0,
						"data-notification-event": j(r).reposts.length === 1 ? j(r).reposts[0].eventId : void 0,
						class: "notification-repost-chip post-preview-reaction-chip",
						onclick: j(r).reposts.length === 1 ? () => da(j(r).reposts[0].eventId) : void 0
					}), void 0, void 0, void 0, "svelte-1rmmgyy");
					var n = uo(), i = N(n), a = k(i, 2), o = (e) => {
						var t = co(), n = A(t, !0);
						M(() => D(n, j(r).reposts.length)), T(e, t);
					};
					O(a, (e) => {
						j(r).reposts.length > 1 && e(o);
					});
					var s = k(a, 2);
					ln(s, 21, () => j(r).reposts, (e) => e.eventId, (e, t) => {
						let n = R(() => q.get(j(t).event.pubkey)), i = R(() => j(n)?.displayName || j(n)?.name || ot(j(t).event.pubkey, 12, 4));
						var a = I(), o = N(a);
						sn(o, () => j(r).reposts.length > 1 ? "button" : "span", !1, (e, a) => {
							ti(e, () => ({
								type: j(r).reposts.length > 1 ? "button" : void 0,
								role: j(r).reposts.length > 1 ? "button" : void 0,
								"data-notification-event": j(t).eventId,
								class: "notification-reposter post-preview-reaction-actor",
								title: j(i),
								"aria-label": j(i),
								onclick: j(r).reposts.length > 1 ? () => da(j(t).eventId) : void 0
							}), void 0, void 0, void 0, "svelte-1rmmgyy");
							{
								let e = R(() => j(n)?.displayName), r = R(() => j(n)?.picture);
								et(a, {
									get pubkeyHex() {
										return j(t).event.pubkey;
									},
									get displayName() {
										return j(e);
									},
									get src() {
										return j(r);
									},
									get alt() {
										return j(i);
									},
									rootClassName: "notification-avatar",
									imageClassName: "notification-avatar-image",
									fallbackDelayMs: 0
								});
							}
						}), T(e, a);
					}), E(s);
					var c = k(s, 2), l = (e) => {
						let t = R(() => j(r).reposts[0]), n = R(() => q.get(j(t).event.pubkey));
						var i = lo(), a = A(i, !0);
						M((e) => {
							z(i, "title", j(n)?.displayName || j(n)?.name), D(a, e);
						}, [() => j(n)?.displayName || j(n)?.name || ot(j(t).event.pubkey, 12, 4)]), T(e, i);
					};
					O(c, (e) => {
						j(r).reposts.length === 1 && e(l);
					}), M((e) => z(i, "aria-label", e), [() => m()("notifications.repost")]), T(t, n);
				}), E(t), T(e, t);
			};
			O(u, (e) => {
				j(r).reposts.length && e(f);
			});
			var p = k(u, 2), h = (e) => {
				var t = ts();
				ao(F(t), {
					get zaps() {
						return j(r).zaps;
					},
					get profiles() {
						return q;
					},
					onSelect: da
				}), E(t), M(() => z(t, "data-notification-zap-count", j(r).zaps.length)), T(e, t);
			};
			O(p, (e) => {
				j(r).zaps.length && e(h);
			});
			var g = k(p, 2), te = (e) => {
				var t = ns(), n = F(t);
				{
					let e = R(() => {
						var e = j(r), t = ci(to.get(e), li(eo(e.reactions), q));
						return to.set(e, t), t;
					}), t = R(() => j(r).reactions.length === 1);
					ui(n, {
						get readModel() {
							return j(e);
						},
						onSelectActor: da,
						get showSingleActorName() {
							return j(t);
						},
						get emojiLoadStateByUrl() {
							return ol.emojiLoadStateByUrl;
						},
						get emojiImageMetaByUrl() {
							return ol.emojiImageMetaByUrl;
						}
					});
				}
				E(t), T(e, t);
			};
			O(g, (e) => {
				j(r).reactions.length && e(te);
			});
			var ne = k(g, 2), re = (e) => {}, ie = R(() => !function(e) {
				return !!t(e);
			}(j(i)) && j(a) === "zap"), _ = (e) => {
				var t = rs(), n = N(t);
				{
					let e = R(() => cd(j(o).event, j(o).relayHints));
					sa(n, {
						plain: !0,
						get relayUrls() {
							return j(o).relayHints;
						},
						get event() {
							return j(o).event;
						},
						get profile() {
							return j(o).profile;
						},
						onImageOpen: ld,
						get loadSensitiveBody() {
							return j(e);
						}
					});
				}
				var r = k(n, 2);
				ae(r, () => j(o).event.id), T(e, t);
			}, oe = (e) => {
				d(e, { get profile() {
					return j(s);
				} });
			}, se = (e) => {
				var t = rs(), r = N(t), i = (e) => {
					var t = is();
					T(e, t);
				}, a = (e) => {
					var t = as(), n = A(t, !0);
					M((e) => D(n, e), [() => m()("notifications.targetUnavailable")]), T(e, t);
				};
				O(r, (e) => {
					!j(o) || j(o).status === "loading" ? e(i) : e(a, -1);
				});
				var s = k(r, 2), c = (e) => {
					l(e, {
						variant: "default",
						shape: "rounded",
						onClick: () => Q.retryTarget(j(n)),
						children: (e, t) => {
							on();
							var n = er();
							M((e) => D(n, e), [() => m()("notifications.retry")]), T(e, n);
						},
						$$slots: { default: !0 }
					});
				};
				O(s, (e) => {
					j(n) && j(o)?.status !== "loading" && e(c);
				}), T(e, t);
			};
			O(ne, (e) => {
				j(ie) ? e(re) : j(o)?.event ? e(_, 1) : j(o)?.status !== "deleted" && j(s) ? e(oe, 2) : e(se, -1);
			}), T(e, c);
		}, p = (e) => {
			var t = us(), n = N(t), r = (e) => {
				let t = R(() => lu(j(i))), n = R(() => j(t) ? Q.getTargetSnapshot(j(t).targetEventId, j(t)) : null);
				var r = ls(), a = F(r), s = (e) => {
					var t = rs(), r = N(t);
					{
						let e = R(() => cd(j(n).event, j(n).relayHints));
						sa(r, {
							get event() {
								return j(n).event;
							},
							get profile() {
								return j(n).profile;
							},
							get relayUrls() {
								return j(n).relayHints;
							},
							get loadSensitiveBody() {
								return j(e);
							},
							onImageOpen: ld
						});
					}
					var i = k(r, 2);
					ae(i, () => j(n).event.id), T(e, t);
				}, c = (e) => {
					var t = ss(), n = A(t, !0);
					M((e) => D(n, e), [() => m()("postHistory.replyTargetDeleted")]), T(e, t);
				}, u = (e) => {
					var r = cs(), i = N(r), a = A(i, !0), o = k(i, 2), s = (e) => {
						l(e, {
							className: "notification-reply-retry",
							variant: "default",
							shape: "rounded",
							onClick: () => Q.retryTarget(j(t)),
							children: (e, t) => {
								on();
								var n = er();
								M((e) => D(n, e), [() => m()("postHistory.contextRetry")]), T(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					O(o, (e) => {
						j(t) && e(s);
					}), M((e) => D(a, e), [() => m()(j(n).status === "not-found" ? "postHistory.contextNotFound" : "postHistory.contextFetchFailed")]), T(e, r);
				}, d = (e) => {
					var t = ss(), n = A(t, !0);
					M((e) => D(n, e), [() => m()("postHistory.contextLoading")]), T(e, t);
				};
				O(a, (e) => {
					j(n)?.status === "resolved" && j(n).event ? e(s) : j(n)?.status === "deleted" ? e(c, 1) : j(n)?.status === "not-found" || j(n)?.status === "error" ? e(u, 2) : e(d, -1);
				}), E(r), M(() => z(r, "id", `${o}-${j(i).eventId}`)), T(e, r);
			};
			O(n, (e) => {
				j(a) === "reply" && j(x)[j(i).eventId] && e(r);
			});
			var s = k(n, 2), c = (e) => {
				{
					let t = R(() => !!j(x)[j(i).eventId]), n = R(() => `${o}-${j(i).eventId}`);
					ri(e, {
						get expanded() {
							return j(t);
						},
						get controls() {
							return j(n);
						},
						onClick: () => uu(j(i))
					});
				}
			};
			O(s, (e) => {
				j(a) === "reply" && e(c);
			});
			var u = k(s, 2);
			{
				let e = R(() => q.get(at(j(i).event) ?? "")), t = R(() => cd(j(i).event, j(i).relayUrls));
				sa(u, {
					plain: !0,
					get event() {
						return j(i).event;
					},
					get profile() {
						return j(e);
					},
					get relayUrls() {
						return j(i).relayUrls;
					},
					get loadSensitiveBody() {
						return j(t);
					},
					onImageOpen: ld
				});
			}
			var d = k(u, 2);
			ae(d, () => j(i).eventId), T(e, t);
		};
		O(u, (e) => {
			j(a) === "reaction" || j(a) === "repost" || j(a) === "zap" ? e(f) : e(p, -1);
		}), E(s), M((e) => {
			z(s, "data-notification-id", j(r).id), z(s, "data-notification-target", j(r).targetId), z(s, "data-notification-events", e);
		}, [() => {
			var e = j(r), t = rd.get(e);
			return t === void 0 && (t = JSON.stringify(lt(e)), rd.set(e, t)), t;
		}]), T(e, s);
	});
	var of = k(af, 2), sf = (e) => {
		var t = I(), n = N(t), r = (e) => {
			var t = I(), n = N(t);
			en(n, () => $.cards.length, (e) => {
				var t = ec();
				ut(t, () => (e) => ni(j(lc), e, () => j(uc) && $.renderMore())), T(e, t);
			}), T(e, t);
		};
		O(n, (e) => {
			j(uc) && e(r);
		}), T(e, t);
	}, cf = (e) => {
		var t = rs(), n = N(t), r = (e) => {
			var t = I(), n = N(t);
			en(n, () => j(or), (e) => {
				var t = tc();
				ut(t, () => (e) => ni(j(lc), e, () => j(uc) && !$.hasMore && el())), T(e, t);
			}), T(e, t);
		};
		O(n, (e) => {
			j(uc) && j(cn) && !j(dc) && !j(Z) && e(r);
		});
		var i = k(n, 2), a = (e) => {
			{
				let t = R(() => j(U) || !j(H) || j(dc));
				l(e, {
					className: "notification-load-more",
					variant: "default",
					shape: "rounded",
					get disabled() {
						return j(t);
					},
					onClick: tl,
					children: (e, t) => {
						on();
						var n = er();
						M((e) => D(n, e), [() => m()("notifications.more")]), T(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		};
		O(i, (e) => {
			(j(W) || j(Z) || j(cn) || !j(ar)) && e(a);
		}), T(e, t);
	};
	O(of, (e) => {
		$.hasMore ? e(sf) : e(cf, -1);
	}), E(tf), ir(tf, (e) => V(b, e), () => j(b));
	var lf = k(tf, 2), uf = (e) => {
		de(e, {
			show: !0,
			get mediaList() {
				return j(oa);
			},
			get currentIndex() {
				return j(J);
			},
			onNavigate: (e) => V(J, e, !0),
			onClose: () => V(J, -1)
		});
	};
	O(lf, (e) => {
		j(J) >= 0 && e(uf);
	}), M(() => z(tf, "aria-busy", j(U) || !j(H))), T(e, dd);
	var df = sr(ud);
	return ie(), df;
}
export { Q as default };

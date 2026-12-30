import { At as an, Ds as or, Fa as ol, Gn as r, Gt as i, Hn as a, Ir as o, Ja as s, Jn as c, Kn as l, Kt as u, Lr as d, Ma as f, Mt as p, Na as ee, Nt as m, Pc as h, Qn as te, Tn as g, Un as ne, Vn as re, Vt as ie, Wn as _, Xi as ae, Zn as oe, _t as se, ac as v, bt as ce, cn as le, cr as ue, er as de, fs as cr, gt as tt, ht as nt, ja as rt, js as it, jt as at, kc as ri, mr as st, pt as ct, qn as lt, rs, tl, tr as en, u as tn, yl as nn, zr as rn, zt as y } from "./App-BWe8HNPG.js";
import { $ as e, A as on, Bt as sn, Et as b, H, Ht as S, It as cn, J, M as ln, N as un, O as dn, Ot as w, Pt as T, Q as er, R as tr, Rt as nr, St as rr, V as ir, Vt as ar, W, Y as t, Z as sr, _t as D, at as O, bt as k, et, f as lr, ht as ur, j, jt as dr, k as ei, mt as A, n as ti, o as ni, ot, pt as M, q, qt as ii, r as ai, s as oi, st as P, t as si, vt as F, x, xt as L, y as ci, zt as li } from "./index-client-w1jwvPgF.js";
import { n as ui } from "./listEdgeObserver-CEOOeijb.js";
import { a as di, i as ea, n as ta, o as R, r as na, s as ra, t as ia } from "./structuralSharing-CQ5dlAx_.js";
import { c as aa, d as oa, h as sa, m as ca, o as la, v as ua } from "./usePostHistoryCopyNevent.svelte-CvngMxDh.js";
import { t as da } from "./EmptyStamp-BmVFK5Fp.js";
var z = 5;
function eo(e, t = () => !0) {
	let n = typeof IntersectionObserver < "u", r = w(rr(10)), i = /* @__PURE__ */ new Map(), a = 0, o = [], s = T(() => {
		let s = e(), c = n ? t() ? O(r) : z : s.length;
		s.forEach((e, t) => {
			_(e).some((e) => i.has(e)) && (c = Math.max(c, t + 1));
		});
		let l = /* @__PURE__ */ new Set(), u = new Map(o.map((e) => [e.key, e])), d = o.length !== Math.min(c, s.length), f = s.slice(0, c).map((e, t) => {
			let n;
			for (let t of _(e)) {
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
	ur(() => {
		let e = O(s);
		P(() => {
			i = new Map(e.flatMap(({ group: e, key: t }) => _(e).map((e) => [e, t])));
		});
	});
	let c = T(() => O(s).length < e().length);
	return {
		get cards() {
			return O(s);
		},
		get hasMore() {
			return O(c);
		},
		renderMore: function() {
			return O(c) ? (b(r, Math.max(O(r), O(s).length) + 10), !0) : !1;
		},
		reset: function() {
			b(r, 10, !0), i.clear(), o = [];
		}
	};
}
var to = class {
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
}, no = Symbol("notification-post-interactions"), B = () => cn(no), V = t("<div><!></div>"), ro = {
	hash: "svelte-1d4fz9b",
	code: ".notification-post.svelte-1d4fz9b {min-width:0;}.plain.svelte-1d4fz9b > .post-history-related-card {--post-history-related-card-bg: var(--dialog-bg);--post-history-related-card-pad-start: 0px;--post-history-related-card-pad-end: 0px;border-inline-start:0;background:transparent;margin-inline-start:0;}.notification-post.plain.svelte-1d4fz9b > .post-history-related-card > .post-history-related-card-body {padding-inline:0;padding-bottom:0;}.plain.svelte-1d4fz9b > .post-history-related-card > .post-history-related-card-body > .post-preview-footer-container > .post-preview-footer,\n    .plain.svelte-1d4fz9b > .post-history-related-card > .post-history-related-card-body > .post-content-preview > .post-content-preview-footer > .post-preview-footer-container > .post-preview-footer {margin-inline:0;padding-inline-start:0;}"
};
function io(e, t) {
	let n = sr();
	li(t, !0), ln(e, ro);
	let [r, a] = ni(), o = ai(t, "profile", 3, null), s = ai(t, "relayUrls", 19, () => []), c = ai(t, "plain", 3, !1), l = ai(t, "keepQuoteUris", 3, !1), f = `notification-preview-${n}`, p = B(), m = p.preview, h = T(() => or(t.event, s())), te = T(() => p.isDeleted(t.event.id)), g = T(() => O(te) ? {
		...O(h),
		deletedAt: 1
	} : O(h)), ne = T(() => O(te) ? en({
		kind: t.event.kind,
		sourceContent: oi(tl, "$_", r)("postHistory.deleted"),
		tags: []
	}) : u(t.event.kind) ? i(t.event) : en({
		kind: t.event.kind,
		sourceContent: t.event.content,
		eventId: t.event.id,
		tags: t.event.tags,
		displayContent: l() ? void 0 : de(t.event)
	})), re = w(null), ie = T(() => O(re)?.metadata ? O(re) : O(ne)), _ = T(() => rt(t.event.kind) ? ee(t.event)?.comment ?? "" : O(ie).metadata ? O(ie).metadata.about ?? "" : t.event.content), ae = T(() => ({
		eventId: f,
		content: O(_)
	})), oe = T(() => O(ie).previewContent.segments.flatMap((e) => e.type === "emoji" ? [e.url] : []));
	A(() => {
		let e = {
			eventId: f,
			content: O(_),
			emojiUrls: O(oe)
		};
		P(() => p.registerPreview(e));
	}), A(() => () => P(() => p.unregisterPreview(f)));
	let se = w(!1);
	A(() => {
		if (!O(se)) return;
		let e = {
			eventId: t.event.id,
			pubkeyHex: t.event.pubkey
		};
		P(() => p.register(f, e));
	}), A(() => () => P(() => p.unregister(f)));
	let v = T(() => p.props());
	var ce = V();
	let le;
	var ue = D(ce);
	{
		let e = (e) => {
			{
				let t = T(() => m.shouldCollapsePost(O(ae))), n = T(() => m.isPostExpanded(O(ae)));
				y(e, {
					placement: "overlay",
					get visible() {
						return O(t);
					},
					get expanded() {
						return O(n);
					},
					get controls() {
						return f;
					},
					onToggle: () => m.togglePostExpanded(f)
				});
			}
		}, n = (e) => {
			var n = J(), r = F(n), i = (e) => {
				{
					let n = T(() => !O(g).deletedAt && t.event.kind !== 42 ? O(v).onReplyPost : void 0), r = T(() => !O(g).deletedAt && t.event.kind !== 42 ? O(v).onQuotePost : void 0);
					sa(e, {
						get post() {
							return O(g);
						},
						get onReplyPost() {
							return O(n);
						},
						get onQuotePost() {
							return O(r);
						},
						get onReactionPost() {
							return O(v).onReactionPost;
						},
						get onZapPost() {
							return O(v).onZapPost;
						}
					});
				}
			};
			H(r, (e) => {
				O(v).readOnly || e(i);
			}), q(e, n);
		}, r = (e) => {
			R(e, {
				get post() {
					return O(g);
				},
				get readOnly() {
					return O(v).readOnly;
				},
				get owner() {
					return O(v).pubkeyHex;
				},
				get rxNostr() {
					return O(v).rxNostr;
				},
				get relayConfig() {
					return O(v).relayConfig;
				},
				get operations() {
					return p.operations;
				},
				get active() {
					return p.active;
				},
				get onDeleted() {
					return p.deleted;
				},
				get onRepost() {
					return O(v).onRepostPost;
				},
				get repostPending() {
					return O(v).repostPending;
				}
			});
		}, i = T(() => !m.isPostExpanded(O(ae)));
		at(ue, {
			get event() {
				return t.event;
			},
			get profile() {
				return o();
			},
			get relayHints() {
				return s();
			},
			get model() {
				return O(ne);
			},
			onModelChange: (e) => {
				b(re, e);
			},
			get onImageOpen() {
				return t.onImageOpen;
			},
			get loadSensitiveBody() {
				return t.loadSensitiveBody;
			},
			get previewCollapseAction() {
				return m.previewRef;
			},
			get previewCollapseEventId() {
				return f;
			},
			get previewContentId() {
				return f;
			},
			get isTextCollapsed() {
				return O(i);
			},
			get emojiLoadStateByUrl() {
				return m.emojiLoadStateByUrl;
			},
			get emojiImageMetaByUrl() {
				return m.emojiImageMetaByUrl;
			},
			get afterContent() {
				return t.afterContent;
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
	S(ce), j(ce, (e, t) => d?.(e, t), () => ({
		enabled: !0,
		once: !0,
		rootMargin: "160px",
		onEnterView: () => {
			b(se, !0);
		}
	})), M(() => le = ei(ce, 1, "notification-post svelte-1d4fz9b", null, le, { plain: c() })), q(e, ce), nr(), a();
}
var ao = t("<div class=\"notification-nested-quotes svelte-2oq805\"><!></div>"), oo = t("<div class=\"notification-quote-list svelte-2oq805\"></div>"), so = {
	hash: "svelte-2oq805",
	code: ".notification-quote-list.svelte-2oq805 {display:grid;gap:6px;min-width:0;}.notification-nested-quotes.svelte-2oq805 {display:grid;gap:4px;min-width:0;}"
};
function co(e, t) {
	li(t, !0), ln(e, so);
	var n = J(), r = F(n), i = (e) => {
		var n = oo();
		tr(n, 21, () => t.previews, (e) => e.eventId, (e, n) => {
			var r = J(), i = F(r), a = (e) => {
				let r = (e) => {
					var n = ao();
					co(D(n), {
						get previews() {
							return O(i);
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
					}), S(n), q(e, n);
				}, i = T(() => t.getNested?.(O(n).event.id) ?? []);
				{
					let a = T(() => t.sensitiveBody(O(n).event, O(n).relayHints)), o = T(() => !t.getNested), s = T(() => O(i).length > 0 ? r : void 0);
					io(e, {
						get relayUrls() {
							return O(n).relayHints;
						},
						get event() {
							return O(n).event;
						},
						get profile() {
							return O(n).profile;
						},
						get onImageOpen() {
							return t.onImageOpen;
						},
						get loadSensitiveBody() {
							return O(a);
						},
						get keepQuoteUris() {
							return O(o);
						},
						get afterContent() {
							return O(s);
						}
					});
				}
			}, o = (e) => {
				an(e, {
					get preview() {
						return O(n);
					},
					get onImageOpen() {
						return t.onImageOpen;
					},
					onRetry: (e) => t.onRetry(e)
				});
			};
			H(i, (e) => {
				O(n).status === "resolved" ? e(a) : e(o, -1);
			}), q(e, r);
		}), S(n), q(e, n);
	};
	H(r, (e) => {
		t.previews.length > 0 && e(i);
	}), q(e, n), nr();
}
var lo = (e, t = ii, n = ii) => {
	{
		let r = T(() => t().profile?.displayName), i = T(() => t().profile?.name), a = T(() => t().profile?.picture || "");
		rn(e, {
			get pubkeyHex() {
				return t().pubkey;
			},
			get displayName() {
				return O(r);
			},
			get name() {
				return O(i);
			},
			get src() {
				return O(a);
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
}, uo = t("<span class=\"notification-zap-comment svelte-qtlfw7\"> </span>"), es = t("<span class=\"notification-zap-note svelte-qtlfw7\"> </span>"), ts = t("<button type=\"button\"><span class=\"notification-zap-head svelte-qtlfw7\"><span class=\"notification-zap-bolt svg-icon svelte-qtlfw7\" role=\"img\"></span> <span class=\"notification-zap-amount svelte-qtlfw7\"> </span> <span class=\"post-preview-reaction-actors svelte-qtlfw7\"><span class=\"post-preview-reaction-actor\"><!></span></span> <span class=\"notification-zap-name svelte-qtlfw7\"> </span></span> <!> <!></button>"), ns = t("<button type=\"button\" class=\"post-preview-reaction-actor notification-zap-actor svelte-qtlfw7\"><!></button>"), ut = t("<button type=\"button\" class=\"notification-zap-comment-chip post-preview-reaction-chip svelte-qtlfw7\"><span class=\"notification-zap-comment-avatar svelte-qtlfw7\"><!></span> <span class=\"notification-zap-comment-amount svelte-qtlfw7\"> </span> <span class=\"notification-zap-comment svelte-qtlfw7\"> </span></button>"), is = t("<div class=\"notification-zap-comments svelte-qtlfw7\"></div>"), as = t("<div class=\"notification-zap-chip post-preview-reaction-chip svelte-qtlfw7\"><span class=\"notification-zap-head svelte-qtlfw7\"><span class=\"notification-zap-bolt svg-icon svelte-qtlfw7\" role=\"img\"></span> <span class=\"notification-zap-amount svelte-qtlfw7\"> </span> <span class=\"post-preview-reaction-actors svelte-qtlfw7\"></span></span></div> <!>", 1), os = {
	hash: "svelte-qtlfw7",
	code: ".notification-zap-chip.svelte-qtlfw7, .notification-zap-comment-chip.svelte-qtlfw7 {align-self:flex-start;box-sizing:border-box;height:auto;min-height:34px;max-width:100%;min-width:0;border:0;font:inherit;text-align:start;}button.notification-zap-chip.svelte-qtlfw7 {cursor:pointer;}.notification-zap-chip.has-detail.svelte-qtlfw7 {flex-direction:column;align-items:stretch;gap:2px;padding-block:5px;padding-inline-end:12px;}.notification-zap-head.svelte-qtlfw7 {display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%;}.notification-zap-head.svelte-qtlfw7 > .post-preview-reaction-actors:where(.svelte-qtlfw7) {min-width:0;}button.notification-zap-chip.svelte-qtlfw7 .post-preview-reaction-actors:where(.svelte-qtlfw7) {flex-shrink:0;}.notification-zap-bolt.svelte-qtlfw7 {--icon-size: 20px;--svg: var(--accent-color);--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);flex:0 0 auto;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.notification-zap-amount.svelte-qtlfw7, .notification-zap-comment-amount.svelte-qtlfw7 {flex:none;font-weight:600;white-space:nowrap;}.notification-zap-comment-amount.svelte-qtlfw7 {color:var(--text-muted);font-size:0.875rem;}.notification-zap-name.svelte-qtlfw7 {min-width:0;max-inline-size:16ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.notification-zap-actor.svelte-qtlfw7 {padding:0;min-height:0;border:0;background:transparent;color:inherit;}\n\n    /* Comment and profile-zap note sit under the name, past the bolt and amount. */.notification-zap-comment.svelte-qtlfw7, .notification-zap-note.svelte-qtlfw7 {display:block;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap;}.notification-zap-chip.svelte-qtlfw7 .notification-zap-comment:where(.svelte-qtlfw7), .notification-zap-chip.svelte-qtlfw7 .notification-zap-note:where(.svelte-qtlfw7) {padding-inline-start:26px;}.notification-zap-note.svelte-qtlfw7 {color:var(--text-muted);font-size:0.8125rem;}.notification-zap-comments.svelte-qtlfw7 {display:flex;flex-direction:column;gap:4px;min-width:0;padding-inline-start:16px;}.notification-zap-comment-chip.svelte-qtlfw7 {gap:6px;padding-inline-end:12px;}.notification-zap-comment-avatar.svelte-qtlfw7 {display:inline-flex;flex:0 0 auto;width:22px;height:22px;border-radius:var(--radius);overflow:hidden;}.notification-zap-comment-chip.svelte-qtlfw7 .notification-zap-comment:where(.svelte-qtlfw7) {flex:0 1 auto;}"
};
e(["click"]);
var ss = t("<span class=\"post-preview-reaction-count\"> </span>"), cs = t("<span class=\"notification-repost-name svelte-1rmmgyy\"> </span>"), ls = t("<span class=\"notification-kind-icon notification-repost-icon svg-icon svelte-1rmmgyy\" role=\"img\"></span> <!> <div class=\"post-preview-reaction-actors svelte-1rmmgyy\"></div> <!>", 1), us = t("<div class=\"notification-actor svelte-1rmmgyy\"><!></div>"), ds = t("<div class=\"notification-zaps svelte-1rmmgyy\"><!></div>"), ec = t("<div class=\"notification-reaction svelte-1rmmgyy\"><!></div>"), tc = t("<span class=\"svg-icon\"></span>"), nc = t("<p> </p>"), rc = t("<span class=\"visually-hidden\"> </span>"), ic = t("<div class=\"notification-row svelte-1rmmgyy\"><!> <time class=\"notification-time svelte-1rmmgyy\"> </time></div>"), ac = t("<div class=\"notification-target-placeholder svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), oc = t("<p role=\"status\"> </p>"), sc = t("<!> <!>", 1), cc = t("<!> <!> <!> <!>  <!>", 1), lc = t("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p>"), uc = t("<p role=\"status\" class=\"svelte-1rmmgyy\"> </p> <!>", 1), dc = t("<div class=\"notification-reply-parent svelte-1rmmgyy\"><!></div>"), el = t("<!> <!> <!>", 1), dt = t("<article><!> <!></article>"), nl = t("<div class=\"notification-render-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), rl = t("<div class=\"notification-local-sentinel svelte-1rmmgyy\" aria-hidden=\"true\"></div>"), il = t("<!> <div class=\"notification-list svelte-1rmmgyy\"><!> <!> <!></div> <!> <!>", 1), al = {
	hash: "svelte-1rmmgyy",
	code: ".notification-target-placeholder.svelte-1rmmgyy {height:100px;border-radius:var(--radius);background:var(--text);opacity:.05;}.notification-list.svelte-1rmmgyy {width:100%;display:grid;min-width:0;overflow-wrap:anywhere;}.notification-render-sentinel.svelte-1rmmgyy, .notification-local-sentinel.svelte-1rmmgyy {height:1px;}.notification-list.svelte-1rmmgyy .notification-load-more {margin-top:8px;}.notification-entry.svelte-1rmmgyy {display:grid;min-width:0;gap:6px;padding-block:8px;border-bottom:1px solid var(--border-hr);}.notification-entry.svelte-1rmmgyy > .notification-post, .notification-entry.svelte-1rmmgyy > .post-history-quote-status-card, .notification-target-placeholder.svelte-1rmmgyy {margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy {display:grid;gap:6px;min-width:0;margin-inline-start:16px;}.notification-reply-parent.svelte-1rmmgyy p:where(.svelte-1rmmgyy) {margin:0;}.notification-reply-parent.svelte-1rmmgyy .notification-reply-retry {height:36px;justify-self:start;}.notification-reply-parent.svelte-1rmmgyy .notification-post {margin-inline-start:0;}\n    /* A chip keeps a 34px single row and grows when many avatars wrap, instead of overflowing its fixed height. */.notification-entry.svelte-1rmmgyy .post-preview-reaction-chip {min-height:34px;box-sizing:border-box;max-width:100%;min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-summary {flex-shrink:0;flex-wrap:nowrap;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-actors {min-width:0;}.notification-entry.svelte-1rmmgyy .post-preview-reaction-count, .notification-repost-chip.svelte-1rmmgyy > .notification-kind-icon:where(.svelte-1rmmgyy) {flex-shrink:0;white-space:nowrap;overflow-wrap:normal;}.notification-repost-chip.svelte-1rmmgyy {max-width:100%;min-width:0;font:inherit;}.notification-reposter.svelte-1rmmgyy {padding:0;min-height:0;border:0;background:transparent;color:inherit;}button.notification-repost-chip.svelte-1rmmgyy > .post-preview-reaction-actors:where(.svelte-1rmmgyy) {flex-shrink:0;}.notification-repost-name.svelte-1rmmgyy {min-width:0;max-inline-size:16ch;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.notification-actor.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-reaction.svelte-1rmmgyy {display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}.notification-actor.svelte-1rmmgyy + .notification-reaction:where(.svelte-1rmmgyy) {margin-top:-2px;}.notification-reaction.svelte-1rmmgyy .post-preview-reactions-panel {padding:0;min-width:0;max-width:100%;}.notification-reaction.svelte-1rmmgyy .post-preview-reaction-symbol {--icon-hover-color: rgb(249, 24, 128);--icon-selected-hover-color: rgb(249, 24, 128);}.notification-actor.svelte-1rmmgyy .notification-avatar {display:block;width:100%;height:100%;flex:0 0 auto;border-radius:var(--radius);overflow:hidden;}.notification-actor.svelte-1rmmgyy .notification-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.notification-kind-icon.svelte-1rmmgyy {--icon-size: 22px;--svg: currentColor;--icon-hover-color: var(--svg);--icon-selected-hover-color: var(--svg);width:22px;height:22px;flex:0 0 22px;}.notification-repost-icon.svelte-1rmmgyy {--svg: var(--accent-color);mask-image:var(--ehagaki-icon-7265706f73742e737667);}.notification-row.svelte-1rmmgyy {display:grid;grid-template-columns:minmax(0, 1fr) auto;column-gap:8px;min-width:0;}\n    /* Level with the chip's first line, also when a zap comment makes the chip taller. */.notification-time.svelte-1rmmgyy {line-height:34px;white-space:nowrap;font-size:0.875rem;color:var(--text-muted);}\n    /* New since the list was last opened: one dot on the corner of the first avatar, with an edge in the color behind it. */.notification-new.svelte-1rmmgyy > .notification-row:where(.svelte-1rmmgyy):first-of-type .post-preview-reaction-actors,\n    .notification-new.svelte-1rmmgyy:not(:has(> .notification-row)) > .notification-post > .post-history-related-card > .post-history-related-card-body > .post-history-related-author {position:relative;}.notification-new.svelte-1rmmgyy > .notification-row:where(.svelte-1rmmgyy):first-of-type .post-preview-reaction-actors::after,\n    .notification-new.svelte-1rmmgyy:not(:has(> .notification-row)) > .notification-post > .post-history-related-card > .post-history-related-card-body > .post-history-related-author::after {content:'';position:absolute;inset-block-start:-4px;inset-inline-start:-4px;width:8px;height:8px;border:2px solid var(--dialog-bg);border-radius:50%;background:var(--theme);box-sizing:content-box;}\n    /* The chip's own background, which lets the panel show through. */.notification-new.svelte-1rmmgyy > .notification-row:where(.svelte-1rmmgyy):first-of-type .post-preview-reaction-actors::after {border-color:color-mix(in srgb, var(--btn-bg) 60%, var(--dialog-bg));}\n    /* The avatar is 24px high and centered on the name's line. */.notification-new.svelte-1rmmgyy:not(:has(> .notification-row)) > .notification-post > .post-history-related-card > .post-history-related-card-body > .post-history-related-author::after {inset-block-start:calc(50% - 16px);}.notification-zaps.svelte-1rmmgyy {display:flex;flex-direction:column;gap:4px;min-width:0;}"
};
function n(e, t) {
	let n = sr();
	li(t, !0), ln(e, al);
	let i = () => oi(tl, "$_", u), [u, d] = ni(), de = (e, t = ii) => {
		{
			let n = T(() => af.getQuotePreviewsByEventId(t()));
			co(e, {
				get previews() {
					return O(n);
				},
				getNested: (e) => af.getNestedQuotePreviews(e),
				sensitiveBody: dp,
				onRetry: (e) => af.retryQuotePreview(e),
				onImageOpen: em
			});
		}
	}, rt = (e, t = ii) => {
		var n = us(), r = D(n);
		un(r, () => t().length === 1 ? "button" : "div", !1, (e, n) => {
			ci(e, () => ({
				type: t().length === 1 ? "button" : void 0,
				role: t().length === 1 ? "button" : void 0,
				"data-notification-event": t().length === 1 ? t()[0].eventId : void 0,
				class: "notification-repost-chip post-preview-reaction-chip",
				onclick: t().length === 1 ? () => dl(t()[0].eventId) : void 0
			}), void 0, void 0, void 0, "svelte-1rmmgyy");
			var r = ls(), a = F(r), o = L(a, 2), s = (e) => {
				var n = ss(), r = k(n, !0);
				M(() => W(r, t().length)), q(e, n);
			};
			H(o, (e) => {
				t().length > 1 && e(s);
			});
			var c = L(o, 2);
			tr(c, 21, t, (e) => e.eventId, (e, n) => {
				let r = T(() => N.get(O(n).event.pubkey)), i = T(() => O(r)?.displayName || O(r)?.name || h(O(n).event.pubkey, 12, 4));
				var a = J(), o = F(a);
				un(o, () => t().length > 1 ? "button" : "span", !1, (e, a) => {
					ci(e, () => ({
						type: t().length > 1 ? "button" : void 0,
						role: t().length > 1 ? "button" : void 0,
						"data-notification-event": O(n).eventId,
						class: "notification-reposter post-preview-reaction-actor",
						title: O(i),
						"aria-label": O(i),
						onclick: t().length > 1 ? () => dl(O(n).eventId) : void 0
					}), void 0, void 0, void 0, "svelte-1rmmgyy");
					{
						let e = T(() => O(r)?.displayName), t = T(() => O(r)?.picture);
						rn(a, {
							get pubkeyHex() {
								return O(n).event.pubkey;
							},
							get displayName() {
								return O(e);
							},
							get src() {
								return O(t);
							},
							get alt() {
								return O(i);
							},
							rootClassName: "notification-avatar",
							imageClassName: "notification-avatar-image",
							fallbackDelayMs: 0
						});
					}
				}), q(e, a);
			}), S(c);
			var l = L(c, 2), u = (e) => {
				let n = T(() => t()[0]), r = T(() => N.get(O(n).event.pubkey));
				var i = cs(), a = k(i, !0);
				M((e) => {
					x(i, "title", O(r)?.displayName || O(r)?.name), W(a, e);
				}, [() => O(r)?.displayName || O(r)?.name || h(O(n).event.pubkey, 12, 4)]), q(e, i);
			};
			H(l, (e) => {
				t().length === 1 && e(u);
			}), M((e) => x(a, "aria-label", e), [() => i()("notifications.repost")]), q(n, r);
		}), S(n), q(e, n);
	}, at = (e, t = ii) => {
		var n = ds();
		(function(e, t) {
			li(t, !0), ln(e, os);
			let n = () => oi(tl, "$_", r), [r, i] = ni(), a = T(() => t.zaps.flatMap((e) => {
				let n = ee(e.event);
				if (!n) return [];
				let r = t.profiles.get(n.senderPubkey), i = ri(r, n.senderPubkey), a = f(n.amountMsat);
				return [{
					eventId: e.eventId,
					pubkey: n.senderPubkey,
					profile: r,
					name: i,
					sats: a,
					comment: n.comment.trim(),
					profileZap: !n.targetEventId
				}];
			})), o = T(() => O(a).length === 1 ? O(a)[0] : null), s = T(() => O(a).reduce((e, t) => e + t.sats, 0)), c = (e) => n()("zap.receipt.amount", { values: { amount: e.toLocaleString() } }), l = (e) => `${e.name} ${c(e.sats)}`;
			var u = J(), d = F(u), p = (e) => {
				var r = ts();
				let i;
				var a = D(r), s = D(a), u = L(s, 2), d = k(u, !0), f = L(u, 2), p = D(f);
				lo(D(p), () => O(o), () => "post-preview-reaction-avatar"), S(p), S(f);
				var ee = L(f, 2), m = k(ee, !0);
				S(a);
				var h = L(a, 2), te = (e) => {
					var t = uo(), n = k(t, !0);
					M(() => W(n, O(o).comment)), q(e, t);
				};
				H(h, (e) => {
					O(o).comment && e(te);
				});
				var g = L(h, 2), ne = (e) => {
					var t = es(), r = k(t, !0);
					M((e) => W(r, e), [() => n()("zap.receipt.profileZap")]), q(e, t);
				};
				H(g, (e) => {
					O(o).profileZap && e(ne);
				}), S(r), M((e, t, n) => {
					i = ei(r, 1, "notification-zap-chip post-preview-reaction-chip svelte-qtlfw7", null, i, { "has-detail": !!O(o).comment || O(o).profileZap }), x(r, "data-notification-event", O(o).eventId), x(r, "title", e), x(s, "aria-label", t), W(d, n), W(m, O(o).name);
				}, [
					() => l(O(o)),
					() => n()("zap.receipt.label"),
					() => c(O(o).sats)
				]), et("click", r, () => t.onSelect(O(o).eventId)), q(e, r);
			}, m = (e) => {
				var r = as(), i = F(r), o = D(i), u = D(o), d = L(u, 2), f = k(d, !0), p = L(d, 2);
				tr(p, 21, () => O(a), (e) => e.eventId, (e, n) => {
					var r = ns();
					lo(D(r), () => O(n), () => "post-preview-reaction-avatar"), S(r), M((e, t) => {
						x(r, "data-notification-event", O(n).eventId), x(r, "title", e), x(r, "aria-label", t);
					}, [() => l(O(n)), () => l(O(n))]), et("click", r, () => t.onSelect(O(n).eventId)), q(e, r);
				}), S(p), S(o), S(i);
				var ee = L(i, 2), m = (e) => {
					var n = is();
					tr(n, 21, () => O(a).filter((e) => e.comment), (e) => e.eventId, (e, n) => {
						var r = ut(), i = D(r);
						lo(D(i), () => O(n), () => "post-preview-reaction-avatar"), S(i);
						var a = L(i, 2), o = k(a, !0), s = L(a, 2), u = k(s, !0);
						S(r), M((e, t, i) => {
							x(r, "data-notification-event", O(n).eventId), x(r, "title", e), x(r, "aria-label", t), W(o, i), W(u, O(n).comment);
						}, [
							() => l(O(n)),
							() => `${l(O(n))} ${O(n).comment}`,
							() => c(O(n).sats)
						]), et("click", r, () => t.onSelect(O(n).eventId)), q(e, r);
					}), S(n), q(e, n);
				}, h = T(() => O(a).some((e) => e.comment));
				H(ee, (e) => {
					O(h) && e(m);
				}), M((e, t) => {
					x(u, "aria-label", e), W(f, t);
				}, [() => n()("zap.receipt.label"), () => c(O(s))]), q(e, r);
			};
			H(d, (e) => {
				O(o) ? e(p) : O(a).length > 1 && e(m, 1);
			}), q(e, u), nr(), i();
		})(D(n), {
			get zaps() {
				return t();
			},
			get profiles() {
				return N;
			},
			onSelect: dl
		}), S(n), M(() => x(n, "data-notification-zap-count", t().length)), q(e, n);
	}, en = (e, t = ii, n = ii) => {
		var r = ec(), i = D(r);
		{
			let e = T(() => function(e, t) {
				let n = ia(tu.get(e), oa(eu(t), N));
				return tu.set(e, n), n;
			}(t(), n())), r = T(() => n().length === 1);
			aa(i, {
				get readModel() {
					return O(e);
				},
				onSelectActor: dl,
				get showSingleActorName() {
					return O(r);
				},
				get emojiLoadStateByUrl() {
					return sd.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return sd.emojiImageMetaByUrl;
				}
			});
		}
		S(r), q(e, r);
	}, y = ai(t, "show", 11, !1), an = ai(t, "readOnly", 3, !1), cn = ai(t, "presentationReady", 3, !1), j = w(null), R = w(rr({})), sa = function(e, t) {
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
		return si(() => s()), {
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
				ot().then(() => {
					t === r && (i = null, a = e, d(e));
				});
			}
		};
	}(() => O(j), () => y() && O(G) && !O(K)), z = P(() => y() ? re.get(t.pubkeyHex) : null);
	z && P(() => {
		t.arrivals.start(z.ownerPubkeyHex, z.oldestReadAt), t.arrivals.add(z.unreadIds);
	});
	let B = w(z?.records.slice(0, 100) ?? []), V = w(rr(100)), ro = w((z?.records.length ?? 0) > 100), ao = w(!1), oo = w(rr(z ? 100 : 0)), so = !1, I = w(!!z), U = w(!1), E = w(!1), G = w(document.visibilityState === "visible"), sl = w(!1), K = w(!1), N = new rs(), cl = w([]), C = w(-1), Y = null, X = w(0), ll = w(0), Z = w(!1), ul = function(e, t) {
		let n = !1, r = t;
		t = () => !n && r(), si(() => {
			n = !0;
		});
		let i = new to(), a = w(0), o = w({}), s = null, c = rr({}), l = ra(() => e().rxNostr, t, () => `${e().pubkeyHex}:${JSON.stringify(e().relayConfig)}`);
		A(() => {
			if (O(a), !t() || i.size === 0) return;
			let e = P(() => i.targets()), n = !0, r = nn(() => cr.getDeletedTargets(e)).subscribe((e) => {
				if (!n) return;
				let t = /* @__PURE__ */ new Set();
				for (let n of e.values()) for (let e of n) t.add(e);
				for (let e of Object.keys(c)) t.has(e) || delete c[e];
				for (let e of t) c[e] || (c[e] = !0);
			});
			return () => {
				n = !1, r.unsubscribe();
			};
		}), si(() => l.reset());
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
				}) && b(a, O(a) + 1);
			},
			unregister(e) {
				i.unregister(e) && b(a, O(a) + 1);
			},
			deleted(e) {
				e && !c[e] && (c[e] = !0);
			},
			get previews() {
				return O(o);
			},
			registerPreview(e) {
				let t = O(o)[e.eventId];
				t?.content === e.content && t.emojiUrls.length === e.emojiUrls.length && t.emojiUrls.every((t, n) => t === e.emojiUrls[n]) || b(o, {
					...O(o),
					[e.eventId]: e
				});
			},
			unregisterPreview(e) {
				if (!(e in O(o))) return;
				let t = { ...O(o) };
				delete t[e], b(o, t);
			},
			setPreviewSupport(e) {
				s = e;
			},
			get preview() {
				return s;
			}
		};
		return sn(no, u), u;
	}(() => ({
		show: y(),
		pubkeyHex: t.pubkeyHex,
		rxNostr: t.rxNostr,
		relayConfig: t.relayConfig,
		onClose: t.onClose,
		readOnly: an(),
		onReplyPost: (e) => lp(e, !1),
		onReactionPost: (e) => lp(e, !0),
		onQuotePost: (e) => {
			let n = t.onQuotePost?.(e) ?? !1;
			return n && cf(), n;
		},
		onZapPost: t.onZapPost,
		onRepostPost: t.onRepostPost,
		repostPending: t.repostPending
	}), () => y() && O(G) && !O(K));
	function dl(e) {
		let n = O(B).find((t) => t.eventId === e);
		if (!n || !t.onOpenTarget) return;
		let r = or(n.event, n.relayUrls);
		cf() && t.onOpenTarget(r);
	}
	let eu = (e) => e.map(({ event: e }) => ({
		eventId: e.id,
		authorPubkey: e.pubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags,
		createdAt: e.created_at
	})), tu = /* @__PURE__ */ new WeakMap(), nu = /* @__PURE__ */ new WeakMap(), ru = ae({
		getShow: () => y() && O(G) && !O(K),
		getRxNostr: () => t.rxNostr
	}), iu = ru.subscribe((e, t) => {
		N.get(e) !== t && N.set(e, t);
	}), Q = se(tt({
		getShow: () => y() && O(G) && !O(K),
		getOwner: () => t.pubkeyHex,
		getRxNostr: () => t.rxNostr,
		getRelayConfig: () => t.relayConfig,
		profileSyncCoordinator: ru,
		notificationPreviews: !0
	}), () => y() && O(G) && !O(K));
	z && P(() => Q.seedVerifiedTargets(z.targets.values())), A(() => {
		y() && O(G) && !O(K) && t.pubkeyHex && P(() => m.ensure(t.pubkeyHex, { rxNostr: t.rxNostr }));
	});
	let au = [], ou = T(() => {
		let e = O(B).filter((e) => e.event.kind !== 9735 || p(e.event));
		return (e.length !== au.length || e.some((e, t) => e !== au[t])) && (au = e), au;
	}), su = [], cu = T(() => su = c(su, a(O(ou), (e) => Q.getTargetSnapshot(e)?.event ?? null, t.arrivals.isNew))), lu = w(!1);
	A(() => {
		if (!cn() || O(lu)) return;
		let e, t = requestAnimationFrame(() => {
			e = setTimeout(() => {
				b(lu, !0);
			});
		});
		return () => {
			cancelAnimationFrame(t), clearTimeout(e);
		};
	});
	let $ = eo(() => O(cu), () => O(lu)), uu = T(() => O(j)?.closest(".dialog-content") ?? null), du = T(() => y() && O(G) && cn() && O(lu) && !O(K) && O(C) < 0), ed = T(() => O(I) && O(oo) !== O(V) && !O(Z));
	function td() {
		return !O(ro) || O(Z) || O(oo) !== O(V) ? !1 : (b(V, O(V) + 100), !0);
	}
	function nd() {
		O(E) || O(Z) ? cp(O(sl)) : O(ro) ? td() : cp(!0);
	}
	let rd = la({
		getShow: () => y() && !O(K),
		getPosts: () => Object.values(ul.previews),
		getContainer: () => O(j),
		getScrollContainer: () => O(uu)
	}), id = T(() => [.../* @__PURE__ */ new Set([...$.cards.flatMap(({ group: e }) => {
		var t = nu.get(e);
		return t || (t = oa(eu(r(e))).groups.flatMap((e) => e.emojiUrl ? [e.emojiUrl] : []), nu.set(e, t)), t;
	}), ...Object.values(ul.previews).flatMap((e) => e.emojiUrls)])].join("\n")), ad = T(() => O(id) ? O(id).split("\n") : []), od = T(() => na(Object.values(ul.previews))), sd = tn({
		getShow: () => y() && !O(K),
		getEmojiUrls: () => O(ad),
		onStateChanged: (e) => {
			let t = ea(O(od), e);
			t.size > 0 && rd.remeasure(t);
		}
	});
	ul.setPreviewSupport({
		previewRef: rd.previewRef,
		isPostExpanded: rd.isPostExpanded,
		shouldCollapsePost: rd.shouldCollapsePost,
		togglePostExpanded: rd.togglePostExpanded,
		get emojiLoadStateByUrl() {
			return sd.emojiLoadStateByUrl;
		},
		get emojiImageMetaByUrl() {
			return sd.emojiImageMetaByUrl;
		}
	});
	let cd = [], ld = T(() => {
		let e = new Set($.cards.flatMap(({ group: e }) => _(e))), t = O(B).filter((t) => e.has(t.eventId));
		return (t.length !== cd.length || t.some((e, t) => e !== cd[t])) && (cd = t), cd;
	});
	A(() => {
		O(j) && sa.observe(O(j));
	}), ur(() => {
		O(cu), O(j), P(() => sa.preserve());
	});
	let ud = /* @__PURE__ */ new WeakMap();
	function dd(e) {
		let t = ud.get(e);
		return t || (t = or(e.event, e.relayUrls), ud.set(e, t)), t;
	}
	let ef = [], tf = T(() => {
		let e = O(ld).filter((e) => [
			1,
			42,
			1111
		].includes(e.event.kind)).map(dd);
		return (e.length !== ef.length || e.some((e, t) => e !== ef[t])) && (ef = e), ef;
	}), nf = [], rf = T(() => {
		let e = [];
		for (let { group: t } of $.cards) {
			let n = t.record;
			if ([
				6,
				7,
				16,
				9735
			].includes(n.event.kind)) {
				let t = ip(n);
				t?.event && e.push({
					event: t.event,
					relayHints: t.relayHints
				});
			} else if (O(R)[n.eventId]) {
				let t = ep(n), r = t ? Q.getTargetSnapshot(t.targetEventId, t) : null;
				r?.status === "resolved" && r.event && e.push({
					event: r.event,
					relayHints: r.relayHints
				});
			}
		}
		return nf = ia(nf, e);
	}), af = ct({
		getShow: () => y() && O(G) && !O(K),
		getPosts: () => O(tf),
		getSourceEvents: () => O(rf),
		getRxNostr: () => t.rxNostr,
		getRelayConfig: () => t.relayConfig,
		profileSyncCoordinator: ru,
		relatedTargetResolver: Q
	});
	function of(e) {
		return af.getQuotePreviewsByEventId(e).length > 0;
	}
	function sf() {
		sa.reset(), b(K, !0), $.reset(), dr(X), Y?.cancel(), Y = null, b(U, !1), b(B, []), N.clear(), b(cl, []), b(C, -1), up.clear(), nf = [], b(R, {}, !0), Q.reset(), ru.reset();
	}
	function cf() {
		return O(C) >= 0 ? !1 : (sf(), t.onClose(), !0);
	}
	let lf = !1;
	A(() => {
		if (!O(I) || lf || !y() || O(K)) return;
		let e = t.pubkeyHex;
		ot().then(() => {
			!y() || O(K) || t.pubkeyHex !== e || lf || (lf = !0, t.onInitialReady?.());
		});
	}), A(() => {
		y() && O(G) && !O(K) || P(() => sa.reset());
	}), ti(() => {
		let e = () => {
			b(G, document.visibilityState === "visible");
		};
		return e(), document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e);
	}), A(() => {
		let e = t.pubkeyHex, n = O(V);
		if (O(ll), !y() || !e || O(K)) return;
		let r = !0, i = 0, a = () => r && y() && !O(K) && t.pubkeyHex === e && O(V) === n, o = ({ value: r, oldestReadAt: o }) => {
			if (!a()) return;
			t.arrivals.start(e, o), t.arrivals.add(r.flatMap((e) => e.unread ? [e.eventId] : []));
			let s = ++i, c = () => a() && s === i, l = r.slice(0, n), u = () => {
				c() && (b(Z, !1), b(B, lt(O(B), l)), b(ro, r.length > n), b(oo, n, !0), b(I, so = !0, !0));
			}, d = r.length > n ? sa.visibleSourceIds() : [], f = d.length ? new Set(l.map((e) => e.eventId)) : null;
			if (f && !d.every((e) => f.has(e))) {
				let t = O(B).filter((e) => d.includes(e.eventId)).at(-1)?.eventId ?? d.at(-1);
				oe.requiredLimitForEvent(e, t).then((e) => {
					c() && (e && e > n ? b(V, Math.max(O(V), e), !0) : u());
				}).catch(() => {
					c() && (b(E, !0), u());
				});
			} else u();
		}, s = nn(async () => {
			let [r, i] = await Promise.all([oe.list(e, n + 1), t.arrivals.isStarted(e) ? null : oe.oldestReadAt(e)]), s = {
				value: r,
				oldestReadAt: i
			}, c = () => !so || O(oo) !== n;
			return P(c) && setTimeout(() => {
				a() && c() && o(s);
			}), s;
		}).subscribe({
			next: o,
			error: () => {
				a() && (b(Z, !0), b(E, !0), b(I, !0));
			}
		});
		return () => {
			r = !1, s.unsubscribe();
		};
	}), A(() => {
		let e = t.pubkeyHex, n = O(X);
		if (!y() || !O(G) || !cn() || O(Z) || O(K) || !e) return;
		let r = !0, i = () => r && y() && O(G) && cn() && !O(K) && O(X) === n && t.pubkeyHex === e, a = nn(() => oe.unreadEventIds(e)).subscribe({
			next: (n) => {
				n.length && i() && (t.arrivals.add(n), ot().then(() => oe.markRead(e, n, i)).catch(() => {
					i() && b(E, !0);
				}));
			},
			error: () => {
				i() && b(E, !0);
			}
		});
		return () => {
			r = !1, a.unsubscribe();
		};
	}), A(() => {
		if (y() && O(G) && !O(K)) for (let e of O(ld)) {
			let t = ol(e.event);
			t && ru.ensureProfile(t, e.relayUrls);
		}
	});
	function uf(e) {
		let t = l(e);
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
	let df = /* @__PURE__ */ new WeakMap();
	function ep(e) {
		if (df.has(e)) return df.get(e);
		let t = ce({
			event: e.event,
			relayUrls: e.relayUrls,
			sources: ["inbound-sync"]
		}), n = nt.buildContext(dd(e), e.eventId, t), r = n ? nt.toDescriptor(n, "notification-reply-parents") : null;
		return df.set(e, r), r;
	}
	let tp = /* @__PURE__ */ new WeakMap();
	function np(e) {
		if (tp.has(e)) return tp.get(e);
		let t = uf(e.record), n = t ? {
			...t,
			relayHints: [...new Set(r(e).flatMap((e) => uf(e)?.relayHints ?? []))]
		} : null;
		return tp.set(e, n), n;
	}
	let rp = /* @__PURE__ */ new WeakMap();
	function ip(e) {
		let t = l(e), n = t ? Q.getTargetSnapshot(t.eventId) : null;
		if (!n?.event || !t) return n;
		let r = rp.get(n), i = r?.get(e);
		if (i) return i;
		let a = (e.event.kind === 6 ? n.event.kind === 1 : e.event.kind !== 16 || n.event.kind !== 1) && it(n.event, t) ? n : {
			...n,
			event: null,
			status: "error"
		};
		return r || (r = /* @__PURE__ */ new WeakMap(), rp.set(n, r)), r.set(e, a), a;
	}
	let ap = /* @__PURE__ */ new WeakMap(), op = /* @__PURE__ */ new WeakMap();
	function sp(e) {
		let t = op.get(e);
		return t === void 0 && (t = te(e.event, e.ownerPubkeyHex), op.set(e, t)), t;
	}
	async function cp(e = !1) {
		if (O(Z) && (b(Z, !1), dr(ll)), O(U) || !y() || !O(G) || O(K) || !t.pubkeyHex || !t.rxNostr) return;
		let n = O(X), r = t.pubkeyHex, i = t.rxNostr, a = v(t.relayConfig), o = () => y() && O(G) && !O(K) && n === O(X) && r === t.pubkeyHex && i === t.rxNostr && a === v(t.relayConfig);
		b(U, !0), b(E, !1), b(sl, e, !0);
		let s = g(i, {
			ownerPubkeyHex: r,
			relayConfig: t.relayConfig,
			older: e,
			reconcileDirectReplyCandidates: t.reconcileDirectReplyCandidates,
			isActive: o
		});
		Y = s;
		try {
			let t = await s.promise;
			if (!o()) return;
			b(E, !!t && t.status !== "success", !0), t?.maybeIncomplete && b(ao, !1), e && (b(ao, !t || t.notificationsExhausted === !0, !0), b(V, O(V) + 100));
		} catch {
			o() && b(E, !0);
		} finally {
			Y === s && (Y = null, b(U, !1));
		}
	}
	A(() => {
		if (!y() || !O(G) || O(K)) return;
		O(ld);
		let e = P(() => $.cards.map((e) => e.group).flatMap((e) => {
			let t = e.record;
			if (![
				6,
				7,
				16,
				9735
			].includes(t.event.kind)) return [];
			let n = np(e);
			return n && Q.getTargetSnapshot(n.targetEventId)?.event && ip(t)?.status === "error" ? [] : n ? [n] : [];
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
	}), A(() => {
		let e = y(), n = t.pubkeyHex;
		t.rxNostr;
		let r = O(G), i = O(I);
		if (v(t.relayConfig), e && n && r && i && !O(K)) return P(() => {
			dr(X), Y?.cancel(), Y = null, b(U, !1), cp();
		}), () => {
			dr(X), Y?.cancel(), Y = null, b(U, !1), b(R, {}, !0), Q.reset(), ru.reset();
		};
	});
	async function lp(e, n) {
		let r = O(X), i = await (n ? t.onReactionPost(e) : t.onReplyPost(e));
		return i && r === O(X) && !O(K) && cf(), i;
	}
	let up = ta();
	function dp(e, n = []) {
		return up.get(e, {
			ownerPubkey: t.pubkeyHex,
			rxNostr: t.rxNostr,
			relayConfig: t.relayConfig
		}, n);
	}
	function em(e) {
		b(cl, e.mediaList), b(C, e.index, !0);
	}
	si(() => {
		sf(), iu(), ru.dispose();
	});
	var tm = {
		invalidateSession: sf,
		isFullscreen: function() {
			return O(C) >= 0;
		}
	}, nm = il(), rm = F(nm);
	ca(rm, {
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
	var im = L(rm, 2), am = D(im), om = (e) => {
		da(e, {
			icon: (e) => {
				var t = tc();
				let n;
				M((e) => n = dn(t, "", n, { "mask-image": e }), [() => `url("${st("icons/notifications_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg")}")`]), q(e, t);
			},
			children: (e, t) => {
				var n = nc(), r = k(n, !0);
				M((e) => W(r, e), [() => i()("notifications.empty")]), q(e, n);
			},
			$$slots: {
				icon: !0,
				default: !0
			}
		});
	};
	H(am, (e) => {
		!O(I) || O(U) || O(ed) || O(E) || O(Z) || O(B).length || e(om);
	});
	var sm = L(am, 2);
	tr(sm, 17, () => $.cards, (e) => e.key, (e, t) => {
		let r = T(() => O(t).group), a = T(() => O(r).record), c = T(() => sp(O(a)));
		var u = dt();
		let d;
		var f = D(u), p = (e) => {
			var t = rc(), n = k(t, !0);
			M((e) => W(n, e), [() => i()("notifications.new")]), q(e, t);
		};
		H(f, (e) => {
			O(r).isNew && e(p);
		});
		var ee = L(f, 2), m = (e) => {
			let t = T(() => ne(O(r))), n = T(() => np(O(r))), u = T(() => ip(O(a))), d = T(() => o(O(a).event));
			var f = cc(), p = F(f);
			tr(p, 17, () => O(t).recent, (e) => e.eventId, (e, t) => {
				let n = T(() => sp(O(t)));
				var r = ic(), i = D(r), a = (e) => {
					rt(e, () => [O(t)]);
				}, o = (e) => {
					at(e, () => [O(t)]);
				}, s = (e) => {
					en(e, () => O(t), () => [O(t)]);
				};
				H(i, (e) => {
					O(n) === "repost" ? e(a) : O(n) === "zap" ? e(o, 1) : e(s, -1);
				});
				var c = L(i, 2), l = k(c, !0);
				S(r), M((e, t) => {
					x(c, "datetime", e), W(l, t);
				}, [() => (/* @__PURE__ */ new Date(O(t).createdAt * 1e3)).toISOString(), () => ue(O(t).createdAt * 1e3)]), q(e, r);
			});
			var ee = L(p, 2), m = (e) => {
				rt(e, () => O(t).reposts);
			};
			H(ee, (e) => {
				O(t).reposts.length && e(m);
			});
			var h = L(ee, 2), te = (e) => {
				at(e, () => O(t).zaps);
			};
			H(h, (e) => {
				O(t).zaps.length && e(te);
			});
			var g = L(h, 2), re = (e) => {
				en(e, () => O(r), () => O(t).reactions);
			};
			H(g, (e) => {
				O(t).reactions.length && e(re);
			});
			var _ = L(g, 2), ae = (e) => {}, oe = T(() => !function(e) {
				return !!l(e);
			}(O(a)) && O(c) === "zap"), se = (e) => {
				let t = (e) => {
					de(e, () => O(u).event.id);
				};
				{
					let n = T(() => dp(O(u).event, O(u).relayHints)), r = T(() => of(O(u).event.id) ? t : void 0);
					io(e, {
						plain: !0,
						get relayUrls() {
							return O(u).relayHints;
						},
						get event() {
							return O(u).event;
						},
						get profile() {
							return O(u).profile;
						},
						onImageOpen: em,
						get loadSensitiveBody() {
							return O(n);
						},
						get afterContent() {
							return O(r);
						}
					});
				}
			}, v = (e) => {
				ie(e, { get profile() {
					return O(d);
				} });
			}, ce = (e) => {
				var t = sc(), r = F(t), a = (e) => {
					var t = ac();
					q(e, t);
				}, o = (e) => {
					var t = oc(), n = k(t, !0);
					M((e) => W(n, e), [() => i()("notifications.targetUnavailable")]), q(e, t);
				};
				H(r, (e) => {
					!O(u) || O(u).status === "loading" ? e(a) : e(o, -1);
				});
				var c = L(r, 2), l = (e) => {
					s(e, {
						variant: "default",
						shape: "rounded",
						onClick: () => Q.retryTarget(O(n)),
						children: (e, t) => {
							ar();
							var n = er();
							M((e) => W(n, e), [() => i()("notifications.retry")]), q(e, n);
						},
						$$slots: { default: !0 }
					});
				};
				H(c, (e) => {
					O(n) && O(u)?.status !== "loading" && e(l);
				}), q(e, t);
			};
			H(_, (e) => {
				O(oe) ? e(ae) : O(u)?.event ? e(se, 1) : O(u)?.status !== "deleted" && O(d) ? e(v, 2) : e(ce, -1);
			}), q(e, f);
		}, h = (e) => {
			let t = (e) => {
				de(e, () => O(a).eventId);
			};
			var r = el(), o = F(r), l = (e) => {
				let t = T(() => ep(O(a))), r = T(() => O(t) ? Q.getTargetSnapshot(O(t).targetEventId, O(t)) : null);
				var o = dc(), c = D(o), l = (e) => {
					let t = (e) => {
						de(e, () => O(r).event.id);
					};
					{
						let n = T(() => dp(O(r).event, O(r).relayHints)), i = T(() => of(O(r).event.id) ? t : void 0);
						io(e, {
							get event() {
								return O(r).event;
							},
							get profile() {
								return O(r).profile;
							},
							get relayUrls() {
								return O(r).relayHints;
							},
							get loadSensitiveBody() {
								return O(n);
							},
							onImageOpen: em,
							get afterContent() {
								return O(i);
							}
						});
					}
				}, u = (e) => {
					var t = lc(), n = k(t, !0);
					M((e) => W(n, e), [() => i()("postHistory.replyTargetDeleted")]), q(e, t);
				}, d = (e) => {
					var n = uc(), a = F(n), o = k(a, !0), c = L(a, 2), l = (e) => {
						s(e, {
							className: "notification-reply-retry",
							variant: "default",
							shape: "rounded",
							onClick: () => Q.retryTarget(O(t)),
							children: (e, t) => {
								ar();
								var n = er();
								M((e) => W(n, e), [() => i()("postHistory.contextRetry")]), q(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					H(c, (e) => {
						O(t) && e(l);
					}), M((e) => W(o, e), [() => i()(O(r).status === "not-found" ? "postHistory.contextNotFound" : "postHistory.contextFetchFailed")]), q(e, n);
				}, f = (e) => {
					var t = lc(), n = k(t, !0);
					M((e) => W(n, e), [() => i()("postHistory.contextLoading")]), q(e, t);
				};
				H(c, (e) => {
					O(r)?.status === "resolved" && O(r).event ? e(l) : O(r)?.status === "deleted" ? e(u, 1) : O(r)?.status === "not-found" || O(r)?.status === "error" ? e(d, 2) : e(f, -1);
				}), S(o), M(() => x(o, "id", `${n}-${O(a).eventId}`)), q(e, o);
			};
			H(o, (e) => {
				O(c) === "reply" && O(R)[O(a).eventId] && e(l);
			});
			var u = L(o, 2), d = (e) => {
				{
					let t = T(() => !!O(R)[O(a).eventId]), r = T(() => `${n}-${O(a).eventId}`);
					di(e, {
						get expanded() {
							return O(t);
						},
						get controls() {
							return O(r);
						},
						onClick: () => function(e) {
							if (!y() || O(K)) return;
							let t = ep(e);
							if (!t) return;
							let n = !O(R)[e.eventId];
							b(R, {
								...O(R),
								[e.eventId]: n
							}, !0), n && Q.ensureTarget(t);
						}(O(a))
					});
				}
			};
			H(u, (e) => {
				O(c) === "reply" && e(d);
			});
			var f = L(u, 2);
			{
				let e = T(() => N.get(ol(O(a).event) ?? "")), n = T(() => dp(O(a).event, O(a).relayUrls)), r = T(() => of(O(a).eventId) ? t : void 0);
				io(f, {
					plain: !0,
					get event() {
						return O(a).event;
					},
					get profile() {
						return O(e);
					},
					get relayUrls() {
						return O(a).relayUrls;
					},
					get loadSensitiveBody() {
						return O(n);
					},
					onImageOpen: em,
					get afterContent() {
						return O(r);
					}
				});
			}
			q(e, r);
		};
		H(ee, (e) => {
			O(c) === "reaction" || O(c) === "repost" || O(c) === "zap" ? e(m) : e(h, -1);
		}), S(u), M((e) => {
			d = ei(u, 1, "notification-entry svelte-1rmmgyy", null, d, { "notification-new": O(r).isNew }), x(u, "data-notification-id", O(r).id), x(u, "data-notification-target", O(r).targetId), x(u, "data-notification-events", e);
		}, [() => {
			var e = O(r), t = ap.get(e);
			return t === void 0 && (t = JSON.stringify(_(e)), ap.set(e, t)), t;
		}]), q(e, u);
	});
	var cm = L(sm, 2), lm = (e) => {
		var t = J(), n = F(t), r = (e) => {
			var t = J(), n = F(t);
			ir(n, () => $.cards.length, (e) => {
				var t = nl();
				on(t, () => (e) => ui(O(uu), e, () => O(du) && $.renderMore())), q(e, t);
			}), q(e, t);
		};
		H(n, (e) => {
			O(du) && e(r);
		}), q(e, t);
	}, um = (e) => {
		var t = sc(), n = F(t), r = (e) => {
			var t = J(), n = F(t);
			ir(n, () => O(oo), (e) => {
				var t = rl();
				on(t, () => (e) => ui(O(uu), e, () => O(du) && !$.hasMore && td())), q(e, t);
			}), q(e, t);
		};
		H(n, (e) => {
			O(du) && O(ro) && !O(ed) && !O(Z) && e(r);
		});
		var a = L(n, 2), o = (e) => {
			{
				let t = T(() => O(U) || !O(I) || O(ed));
				s(e, {
					className: "notification-load-more",
					variant: "default",
					shape: "rounded",
					get disabled() {
						return O(t);
					},
					onClick: nd,
					children: (e, t) => {
						ar();
						var n = er();
						M((e) => W(n, e), [() => i()("notifications.more")]), q(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		};
		H(a, (e) => {
			(O(E) || O(Z) || O(ro) || !O(ao)) && e(o);
		}), q(e, t);
	};
	H(cm, (e) => {
		$.hasMore ? e(lm) : e(um, -1);
	}), S(im), lr(im, (e) => b(j, e), () => O(j));
	var dm = L(im, 2), eh = (e) => {
		ua(e, {
			sticky: !0,
			get onCollapse() {
				return rd.collapseFloatingPost;
			}
		});
	};
	H(dm, (e) => {
		rd.floatingCollapseEventId && e(eh);
	});
	var th = L(dm, 2), nh = (e) => {
		le(e, {
			show: !0,
			get mediaList() {
				return O(cl);
			},
			get currentIndex() {
				return O(C);
			},
			onNavigate: (e) => b(C, e, !0),
			onClose: () => b(C, -1)
		});
	};
	H(th, (e) => {
		O(C) >= 0 && e(nh);
	}), M(() => x(im, "aria-busy", O(U) || !O(I))), q(e, nm);
	var rh = nr(tm);
	return d(), rh;
}
export { n as default };

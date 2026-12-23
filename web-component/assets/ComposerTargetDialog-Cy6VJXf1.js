import { A as e, At as t, Bt as n, Ca as r, Dt as i, Er as a, Ft as o, Gc as s, Gi as c, Ht as l, It as u, Jn as d, Kc as ee, L as f, La as te, Lt as ne, O as p, Or as m, Ot as re, Ra as h, Rt as ie, Ss as ae, Ta as oe, Tc as se, Tr as ce, Tt as le, Ut as ue, Vi as de, Vt as et, Wi as tt, Wn as nt, Xc as rt, Xi as it, Xn as at, Xt as ot, Y as st, Yn as ct, Yr as lt, Zi as ut, Zt as dt, _s as en, aa as tn, eo as nn, gs as rn, hs as an, ht as on, in as sn, j as cn, jr as ln, k as un, la as dn, lt as er, nr as tr, pa as nr, q as rr, qn as ir, rr as ar, rs as or, u as sr, ut as cr, vs as lr, wa as ur, wc as dr, xc as ei, ys as ti, zt as ni } from "./App-UDTR5mux.js";
import { At as ri, D as ii, E as ai, F as oi, It as g, J as _, K as v, M as si, Mt as ci, Nt as y, U as b, V as x, Z as li, _t as ui, a as di, b as ea, f as ta, g as na, gt as S, ht as C, it as w, kt as ra, lt as T, mt as E, o as ia, ot as aa, pt as D, q as O, r as k, s as oa, t as sa, ut as ca, wt as A, x as j, xt as M, yt as N } from "./index-client-B10c4WQM.js";
import { _ as la, a as ua, c as da, d as eo, g as to, h as no, i as ro, l as io, m as ao, n as oo, o as so, p as co, r as lo, s as uo, t as es } from "./usePostHistoryCopyNevent.svelte-_Rl_93fp.js";
import { c as ts, f as ns, l as rs, n as is, o as as, p as os, s as ss, t as cs, u as ls } from "./usePostHistoryPostActionUiController.svelte-D5eU99GB.js";
import { n as us } from "./relayConfigUtils-BsaTexZJ.js";
import { c as ds, s as ec } from "./esm-BEXCbRCR.js";
import { l as P } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { t as tc } from "./domSanitizer-9b9q9h6s.js";
import { t as nc } from "./sensitiveContentPayloadReader-CBfA1GTu.js";
var F = 0;
function rc(e) {
	let t = `composer-target-related:${++F}`, i = e.resolver ?? on({
		getShow: e.getShow,
		getRxNostr: e.getRxNostr,
		getRelayConfig: e.getRelayConfig,
		requireFullVerification: !0,
		loadRepostTarget: cr
	}), a = 0, o = M(!1), s = () => aa(() => {
		a++, N(o, !1), i.invalidateScope(t), e.resolver || i.reset();
	});
	function c(e, t = !1) {
		let n = a;
		N(o, !1), (t ? i.retryTarget(e) : i.ensureTarget(e)).catch(() => {
			a === n && N(o, !0);
		});
	}
	function u(e) {
		return an(e.event.kind) ? en(e.event) : e.event.kind === 9735 ? r(e.event) : nt(e.event);
	}
	function d(e) {
		let n = u(e).reference;
		return n ? {
			targetEventId: n.eventId,
			authorHint: n.authorHint,
			relayHints: us.sanitizeExternalRelayUrls([...n.relayHints, ...e.relayHints]),
			sourceEventId: e.event.id,
			relationKind: an(e.event.kind) ? "repost" : e.event.kind === 9735 ? "zap" : "reaction",
			scopeKey: t
		} : null;
	}
	return ca(() => {
		let t = e.getShow(), n = e.getTarget();
		return e.getRxNostr(), e.getRelayConfig(), e.getPubkey(), aa(() => {
			if (s(), t && n && l(n.event.kind)) {
				let e = d(n);
				e && c(e);
			}
		}), s;
	}), sa(s), {
		getPreview: function() {
			let r = e.getTarget();
			if (!e.getShow() || !r || !l(r.event.kind)) return null;
			i.getScopeRevision(t);
			let a = u(r), s = {
				event: null,
				profile: null,
				relayHints: []
			};
			if (w(o)) return {
				...s,
				status: "error"
			};
			if (!a.reference) return {
				...s,
				status: a.status
			};
			let c = i.getTargetSnapshot(a.reference.eventId);
			return c?.errorCode === "invalid_event" ? {
				...s,
				status: "invalid-target"
			} : an(r.event.kind) ? ti(r.event, c, n) : c?.event && !ae(c.event, a.reference) ? {
				...s,
				status: "invalid-target"
			} : c?.event && !n.includes(c.event.kind) ? {
				...s,
				status: "unsupported-target-kind"
			} : {
				status: c?.status ?? "loading",
				event: c?.event ?? null,
				profile: c?.profile ?? null,
				relayHints: c?.relayHints ?? a.reference.relayHints
			};
		},
		retry: function() {
			let t = e.getTarget();
			if (!e.getShow() || !t || !l(t.event.kind)) return;
			let n = d(t);
			n && c(n, !0);
		}
	};
}
async function ic(e, t = or) {
	try {
		return (await t.getDeletedTargets([{
			targetAuthorPubkey: e.pubkey,
			targetEventId: e.id
		}])).get(e.pubkey)?.has(e.id) ?? !1;
	} catch {
		return !1;
	}
}
function ac(e = {}) {
	let t = e.repository ?? or, n = e.fetchService ?? le;
	return { check: function(e) {
		let r = !1, i = null;
		return {
			promise: (async () => {
				i = n.fetchDeletionRequests(e.rxNostr, {
					targets: [{
						event: e.event,
						relayUrls: e.relayHints
					}],
					relayConfig: e.relayConfig
				});
				let a = await i.promise;
				if (r || a.events.length === 0) return !1;
				await t.upsertValidDeletionRequests({
					targetEvents: [e.event],
					deletionEvents: a.events,
					fetchedAt: a.fetchedAt
				});
				let o = await ic(e.event, t);
				return !r && o;
			})().catch(() => !1),
			cancel() {
				r = !0, i?.cancel();
			}
		};
	} };
}
function oc(e) {
	return e.cache?.resolutionQuality === "verified-root-only" || e.cache?.resolutionQuality === "verified-metadata";
}
var sc = /* @__PURE__ */ new Set([
	"missing-channel-root",
	"invalid-channel-root",
	"conflicting-channel-roots"
]);
function cc(e = {}) {
	let t = e.replyQuoteService ?? new f(), n = e.channelCoordinator ?? c, r = e.verifyEventFn ?? ((e) => ec(e) && ds(e)), a = e.lookupAuthorWriteRelaysFn ? (t, n) => e.lookupAuthorWriteRelaysFn(t) : (e, t) => i(t).lookup(e).then((e) => e.writeRelays);
	return { resolve: function(i) {
		let o = !1, s = /* @__PURE__ */ new Set(), c = null, l, u = new Promise((e) => {
			l = e;
		});
		return {
			promise: (async () => {
				i.onPhase?.("event-loading");
				let l = t.fetchReferencedEventTask(i.pointer.eventId, i.pointer.relayHints, i.rxNostr, i.relayConfig);
				s.add(l);
				let d = null, ee = !1, f = i.pointer.authorHint ? a(i.pointer.authorHint, i.rxNostr).then((e) => {
					if (o || ee || e.length === 0) return null;
					let n = new Set(us.sanitizeExternalRelayUrls(i.pointer.relayHints)), r = us.sanitizeExternalRelayUrls(e).filter((e) => !n.has(e));
					return r.length === 0 ? null : (d = t.fetchReferencedEventTask(i.pointer.eventId, [], i.rxNostr, i.relayConfig, 5e3, r), s.add(d), d);
				}).catch(() => null) : Promise.resolve(null), te = await Promise.race([new Promise((e) => {
					let t = null, n = null, r = !i.pointer.authorHint, a = !1, c = (t, n) => {
						if (!a) {
							a = !0, ee = !0;
							for (let e of s) e !== n && e.cancel();
							e({
								state: "result",
								result: t
							});
						}
					}, u = () => {
						if (!t || !r) return;
						if (n?.status === "found") {
							d && c(n, d);
							return;
						}
						if (t.status === "found") {
							c(t, l);
							return;
						}
						let e = t.status === "not-found" ? n ?? t : t;
						c(e, d && e === n ? d : l);
					};
					l.promise.then((e) => {
						o || (t = e, e.status === "found" ? c(e, l) : u());
					}).catch(() => {
						o || (t = { status: "error" }, u());
					}), f.then((e) => {
						o || a || (e ? e.promise.then((e) => {
							o || (n = e, r = !0, e.status === "found" && d ? c(e, d) : u());
						}).catch(() => {
							o || (n = { status: "error" }, r = !0, u());
						}) : (r = !0, u()));
					});
				}), u.then(() => ({ state: "cancelled" }))]);
				if (te.state === "cancelled") return { status: "cancelled" };
				let ne = te.result;
				if (o || ne.status === "cancelled") return { status: "cancelled" };
				if (ne.status === "not-found") return {
					status: "error",
					reason: "not-found"
				};
				if (ne.status === "timeout") return {
					status: "error",
					reason: "timeout"
				};
				if (ne.status === "error") return {
					status: "error",
					reason: "network"
				};
				let p = ne.event, m = ne.relayUrl;
				if (!r(p)) return {
					status: "error",
					reason: "invalid-event"
				};
				if (p.id !== i.pointer.eventId || i.pointer.authorHint && p.pubkey !== i.pointer.authorHint || i.pointer.kindHint !== null && p.kind !== i.pointer.kindHint) return {
					status: "error",
					reason: "mismatch"
				};
				let re = await ic(p, e.deletionRequestsRepository);
				if (o) return { status: "cancelled" };
				if (re) return {
					status: "error",
					reason: "deleted"
				};
				let h = us.sanitizeExternalRelayUrls([...m ? [m] : [], ...i.pointer.relayHints], { limit: us.EXTERNAL_INPUT_RELAY_LIMIT }), ie = ur(p), ae = oe(p, h), se = i.profileService && ie ? i.profileService.fetchProfileRealtime(ie, { additionalRelays: ae }).catch(() => null) : Promise.resolve(null), ce = (e) => ({
					status: "error",
					reason: "channel-unavailable",
					event: p,
					relayHints: h,
					authorProfile: e,
					...p.kind === 40 || p.kind === 42 ? { target: {
						event: p,
						relayHints: h,
						fetchedRelayUrl: m,
						authorProfile: e,
						channelContext: null,
						channelCreatorPubkey: null,
						channelCreatorProfile: null,
						channelQuery: null,
						channelPictureCacheEligible: !1
					} } : {}
				}), le = null, ue = null, de = null, et = !1;
				if (p.kind === 40 || p.kind === 42) {
					let e = p.kind === 42 ? P(p) : null, t = p.kind === 40 ? p.id : e?.channelEventId ?? null;
					if (!t || p.kind === 42 && e && e.issues.some((e) => sc.has(e))) return ce(await se);
					i.onPhase?.("channel-loading"), c = n.resolveInternal({
						eventId: t,
						relayHints: us.sanitizeExternalRelayUrls([...e?.channelRelayHints ?? [], ...h])
					}, i.rxNostr, i.relayConfig);
					let r = await c.cacheReady, a = await c.refresh;
					if (o) return { status: "cancelled" };
					let s = function(e, t) {
						return oc(t.snapshot) ? t.snapshot : e;
					}(r, a);
					if (!oc(s)) return ce(await se);
					le = s.context, et = s.cache?.resolutionQuality === "verified-metadata", de = s.cache?.creatorPubkey ?? null, ue = {
						eventId: t,
						relayHints: [...s.cache?.relayHints ?? []]
					};
				}
				let tt = null, nt = null;
				if (i.profileService) {
					if (i.onPhase?.("profile-loading"), [tt, nt] = await Promise.all([se, de && de !== p.pubkey ? i.profileService.fetchProfileRealtime(de, { additionalRelays: ue?.relayHints ?? [] }).catch(() => null) : Promise.resolve(null)]), o) return { status: "cancelled" };
					de === p.pubkey && (nt = tt);
				}
				return {
					status: "resolved",
					target: {
						event: p,
						relayHints: h,
						fetchedRelayUrl: m,
						authorProfile: tt,
						channelContext: le,
						channelCreatorPubkey: de,
						channelCreatorProfile: nt,
						channelQuery: ue,
						channelPictureCacheEligible: et
					}
				};
			})().catch(() => o ? { status: "cancelled" } : {
				status: "error",
				reason: "network"
			}).finally(() => {
				c?.release(), c = null;
			}),
			cancel() {
				o = !0, l();
				for (let e of s) e.cancel();
				c?.release(), c = null;
			}
		};
	} };
}
var lc = _("<div class=\"post-preview-action-cell post-preview-zap-action-cell\"></div>"), uc = _("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell\"><div class=\"post-preview-reply-button-slot\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell\"><span class=\"reaction-compose-button\" hidden=\"\"></span></div> <!></div>"), dc = _("<!> <!> <!>", 1), el = _("<div class=\"xmark-icon svg-icon svelte-19ui8fd\"></div>"), tl = _("<!> <!>", 1), nl = _("<p class=\"svelte-19ui8fd\"> </p>"), rl = _("<span class=\"channel-creator svelte-19ui8fd\"> </span>"), il = _("<span class=\"channel-relays svelte-19ui8fd\"> </span>"), al = _("<div class=\"channel-preview svelte-19ui8fd\"><!> <div class=\"channel-text svelte-19ui8fd\"><strong class=\"channel-name svelte-19ui8fd\"> </strong> <!> <!> <!></div></div>"), ol = _("<span hidden=\"\" aria-hidden=\"true\" class=\"svelte-19ui8fd\"></span>"), sl = _("<span class=\"interaction-author svelte-19ui8fd\"><!> <span class=\"interaction-author-name svelte-19ui8fd\"> </span></span>"), cl = _("<div class=\"clear-input-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div>"), ll = _("<p class=\"profile-loading svelte-19ui8fd\" role=\"status\"> </p>"), ul = _("<section class=\"target-preview svelte-19ui8fd\"><div class=\"target-preview-body svelte-19ui8fd\"><!> <!></div> <!></section>"), dl = _("<div aria-live=\"polite\"><!> <!></div>"), eu = _("<p class=\"delete-failed svelte-19ui8fd\"> </p>"), tu = _("<section class=\"composer-target-repost-preview svelte-19ui8fd\"><!> <!></section>"), nu = _("<div class=\"composer-target-reaction-symbol favorite-icon svg-icon svelte-19ui8fd\" role=\"img\"></div>"), ru = _("<img alt=\"\" class=\"composer-target-reaction-emoji svelte-19ui8fd\" draggable=\"false\" decoding=\"async\"/>"), iu = _("<span class=\"composer-target-reaction-emoji-slot svelte-19ui8fd\" role=\"img\"><!></span>"), au = _("<span class=\"composer-target-reaction-content svelte-19ui8fd\"> </span>"), ou = _("<div class=\"composer-target-reaction-label svelte-19ui8fd\"><div class=\"composer-target-reaction-title svelte-19ui8fd\"><!> <!></div></div>"), su = _("<div class=\"related-channel-row svelte-19ui8fd\"><span> </span> <strong> </strong></div>"), cu = _("<p class=\"related-interaction-label svelte-19ui8fd\"> </p>"), lu = _("<!><!>", 1), uu = _("<p role=\"status\" class=\"svelte-19ui8fd\"> </p> <!>", 1), du = _("<section class=\"composer-target-reaction-preview svelte-19ui8fd\"><!> <!> <!> <!></section>"), ed = _("<div class=\"event-author svelte-19ui8fd\"><!> <span class=\"svelte-19ui8fd\"> </span> <span class=\"event-kind svelte-19ui8fd\"> </span></div>"), td = _("<p class=\"interaction-label svelte-19ui8fd\"> </p>"), nd = _("<section class=\"target-preview svelte-19ui8fd\"><div><!> <!> <!> <!> <!></div> <!> <!> <!></section>"), rd = _("<p class=\"unsupported-kind svelte-19ui8fd\"> </p>"), id = _("<div class=\"composer-target-content svelte-19ui8fd\"><h2 class=\"svelte-19ui8fd\"> </h2> <label class=\"target-input-label svelte-19ui8fd\" for=\"composer-target-input\"> </label> <div class=\"composer-target-input-shell svelte-19ui8fd\"><input id=\"composer-target-input\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-19ui8fd\"/> <!></div> <!> <!>    <!> <!></div>"), ad = _("<div class=\"delete-confirm-body svelte-19ui8fd\"><p class=\"delete-confirm-description svelte-19ui8fd\"> </p> <p class=\"delete-confirm-warning svelte-19ui8fd\"> </p></div>"), od = _("<div> </div>"), sd = _("<!> <!> <!> <!> <!> <!>", 1), cd = {
	hash: "svelte-19ui8fd",
	code: ".profile-loading.svelte-19ui8fd {margin:0;color:var(--text-muted);font-size:0.85rem;}.xmark-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.composer-target-dialog {max-width:560px;}\n\n    @media (max-width: 600px) {.composer-target-dialog {top:0;translate:-50%\n                max(\n                    calc(\n                        var(--mobile-dialog-viewport-top) +\n                            env(safe-area-inset-top, 0px) + 12px\n                    ),\n                    calc(var(--mobile-dialog-center-y) - 50%)\n                );width:calc(100% - 24px);max-height:calc(\n                var(--mobile-dialog-viewport-height) -\n                    env(safe-area-inset-top, 0px) -\n                    env(safe-area-inset-bottom, 0px) -\n                    24px\n            );}.composer-target-dialog .dialog-content {min-height:0;max-height:none;flex:1 1 auto;overflow-y:auto;}.composer-target-dialog .dialog-footer {flex:0 0 auto;}\n    }.composer-target-content.svelte-19ui8fd {display:grid;grid-template-columns:minmax(0, 1fr);gap:10px;width:100%;}h2.svelte-19ui8fd {margin:0;font-size:1.25rem;}.target-input-label.svelte-19ui8fd {font-weight:600;}.composer-target-input-shell.svelte-19ui8fd {position:relative;}input.svelte-19ui8fd {width:100%;min-height:50px;padding:8px 49px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;outline:none;}input.svelte-19ui8fd:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.composer-target-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);width:46px;height:46px;display:flex;align-items:center;justify-content:center;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.composer-target-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:focus-visible,\n    .ehagaki-app-root button.composer-target-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.composer-target-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.ehagaki-app-root button.composer-target-related-retry-button {height:auto;min-height:44px;padding:8px 12px;}.composer-target-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.clear-input-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-status.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .unsupported-kind.svelte-19ui8fd {margin:0;}.event-kind.svelte-19ui8fd,\n    .channel-creator.svelte-19ui8fd,\n    .channel-relays.svelte-19ui8fd {color:var(--text-muted);font-size:0.85rem;}.target-status.svelte-19ui8fd {display:grid;gap:8px;color:var(--text-muted);}.target-status.error.svelte-19ui8fd {color:var(--danger);}.composer-target-loading {justify-content:flex-start;padding:0;}.target-preview.svelte-19ui8fd {display:grid;min-width:0;border:1px solid var(--border-hr);background:var(--bg-input);}.target-preview .post-preview-footer {--post-history-preview-footer-surface: var(--bg-input);}.target-preview-body.svelte-19ui8fd {display:grid;min-width:0;gap:10px;padding:12px;}.composer-target-repost-preview.svelte-19ui8fd {min-width:0;}.interaction-label.svelte-19ui8fd {margin:0;font-weight:600;}.interaction-author.svelte-19ui8fd {display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--text);}.interaction-author-name.svelte-19ui8fd {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.interaction-author .composer-target-avatar {width:24px;height:24px;}.composer-target-repost-preview .post-history-repost-title > span {flex-shrink:0;white-space:nowrap;}.composer-target-repost-preview .post-history-repost-title > .interaction-author {flex-shrink:1;}.composer-target-reaction-preview.svelte-19ui8fd {min-width:0;}.composer-target-reaction-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {margin:0;}.composer-target-reaction-label.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.composer-target-reaction-title.svelte-19ui8fd {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.composer-target-reaction-title.svelte-19ui8fd > span:where(.svelte-19ui8fd) {flex-shrink:0;white-space:nowrap;}.composer-target-reaction-content.svelte-19ui8fd {min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;color:var(--text);font-size:1.15rem;line-height:1.2;}.composer-target-reaction-emoji-slot.svelte-19ui8fd {display:inline-flex;align-items:center;justify-content:center;max-width:88px;}.composer-target-reaction-emoji.svelte-19ui8fd {display:block;width:100%;height:100%;object-fit:contain;}.composer-target-reaction-title.svelte-19ui8fd > .interaction-author:where(.svelte-19ui8fd) {flex-shrink:1;}.composer-target-reaction-symbol.svelte-19ui8fd {flex-shrink:0;width:22px;height:22px;flex:0 0 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.related-channel-row.svelte-19ui8fd {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.related-interaction-label.svelte-19ui8fd {padding:4px 6px;color:var(--text-muted);}.event-author.svelte-19ui8fd {display:flex;align-items:center;gap:8px;min-width:0;}.event-author.svelte-19ui8fd > span:where(.svelte-19ui8fd):first-of-type {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.event-kind.svelte-19ui8fd {margin-inline-start:auto;white-space:nowrap;}.composer-target-avatar {width:36px;height:36px;flex:0 0 auto;}.composer-target-avatar-image,\n    .composer-target-avatar-fallback {width:100%;height:100%;border-radius:var(--radius);}.target-preview .event-content,\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}.target-preview .event-content-collapsed {max-height:calc(5 * 1.45em);overflow:hidden;}.channel-preview.svelte-19ui8fd {display:flex;gap:10px;padding-top:10px;border-top:1px solid var(--border-hr);}.target-preview-body.channel-first.svelte-19ui8fd .channel-preview:where(.svelte-19ui8fd) {padding-top:0;border-top:0;}.target-preview-body.channel-first.svelte-19ui8fd .event-author:where(.svelte-19ui8fd) {padding-top:10px;border-top:1px solid var(--border-hr);}.channel-preview .channel-picture {width:48px;height:48px;flex:0 0 auto;object-fit:cover;}.channel-text.svelte-19ui8fd {display:grid;gap:4px;min-width:0;}.channel-name.svelte-19ui8fd {display:-webkit-box;min-width:0;overflow:hidden;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;}.channel-creator.svelte-19ui8fd {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.channel-relays.svelte-19ui8fd {white-space:pre-wrap;overflow-wrap:anywhere;}.delete-failed.svelte-19ui8fd {margin:0;color:var(--danger);}.delete-confirm-body.svelte-19ui8fd {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-19ui8fd,\n    .delete-confirm-warning.svelte-19ui8fd {margin:0;line-height:1.5;}.delete-confirm-warning.svelte-19ui8fd {color:var(--text-light);font-size:0.875rem;}"
};
function ld(n, r) {
	ri(r, !0), si(n, cd);
	let i = () => oa(s, "$_", f), c = () => oa(ee, "$locale", f), [f, ae] = ia(), oe = (e, t = g) => {
		let n = A(() => t().eventId === w(X)?.eventId);
		var r = O(), a = E(r), o = (e) => {
			let n = A(() => i()("common.showActions"));
			{
				let r = (e) => {
					{
						let n = A(() => nm.copyState[t().eventId] === "failed"), r = A(() => !L() && lo(t()) !== null), a = A(() => w(sm) === "sending"), o = A(() => !L() && ro(t(), I())), s = A(() => w(W) === "sending"), c = A(() => w(im) ? i()("postHistory.openInExternalClient", { values: { client: w(im) } }) : i()("postHistory.openInExternalClientFallback")), l = A(() => !L() && dd() && rn(t().kind) ? () => void df(t()) : void 0);
						la(e, {
							order: "standard",
							get kind() {
								return t().kind;
							},
							get copyFailed() {
								return w(n);
							},
							get showBroadcast() {
								return w(r);
							},
							get broadcastSending() {
								return w(a);
							},
							get showDelete() {
								return w(o);
							},
							showDeleteSeparator: !0,
							get deletionSending() {
								return w(s);
							},
							onCopyPointerDown: (e) => nm.captureCopyPointerPosition(t(), e),
							onCopyNevent: (e) => void nm.handleCopyNevent(t(), e),
							get externalClientLabel() {
								return w(c);
							},
							onOpenExternalClient: () => function(e) {
								let t = ce(e, w(rm), rt.value);
								t && window.open(t, "_blank", "noopener,noreferrer");
							}(t()),
							onShowRawJson: () => function(e) {
								U.closeAllPostItemMenus(), N(om, e, !0), N(am, !0);
							}(t().rawEvent),
							get onRepost() {
								return w(l);
							},
							get repostPending() {
								return ef();
							},
							onBroadcastPointerDown: (e) => function(e, t) {
								N(th, {
									eventId: e.eventId,
									...dn(t.clientX, t.clientY)
								}, !0);
							}(t(), e),
							onBroadcastPost: (e) => void ov(t(), e),
							onOpenDeleteConfirm: () => function(e) {
								ro(e, I()) && U.openDeleteConfirm(e);
							}(t())
						});
					}
				}, a = A(() => U.isPostMenuOpen(t().eventId)), o = A(() => ar(t().postedAt, c()));
				co(e, {
					get open() {
						return w(a);
					},
					onOpenChange: (e) => function(e, t) {
						t && U.closeAllPostItemMenus(), U.setPostMenuOpen(e, t);
					}(t().eventId, e),
					get triggerAriaLabel() {
						return w(n);
					},
					get tooltipContent() {
						return w(n);
					},
					enableTooltip: !0,
					get timestamp() {
						return w(o);
					},
					items: r,
					$$slots: { items: !0 }
				});
			}
		};
		x(a, (e) => {
			(w(n) || t().eventId && t().eventId === w(J)?.event?.id) && e(o);
		}), v(e, r);
	}, le = (e, t = g, n = g) => {
		oe(e, t);
	}, nt = (e, t = g) => {
		let n = A(() => o_.getReadModel(t().eventId));
		var r = O(), a = E(r), o = (e) => {
			{
				let r = A(() => w(G) === t().eventId), a = A(() => w(G) === t().eventId ? i()("postHistory.hideReactions") : i()("postHistory.showReactionsWithCount", { values: { count: w(n).totalCount } }));
				ls(e, {
					get count() {
						return w(n).totalCount;
					},
					get expanded() {
						return w(r);
					},
					get ariaLabel() {
						return w(a);
					},
					onToggle: () => N(G, w(G) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		x(a, (e) => {
			w(n) && w(n).totalCount > 0 && e(o);
		}), v(e, r);
	}, en = (e, t = g) => {
		let n = A(() => o_.getReadModel(t().eventId));
		var r = O(), i = E(r), a = (e) => {
			io(e, {
				get readModel() {
					return w(n);
				},
				get emojiLoadStateByUrl() {
					return Q.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return Q.emojiImageMetaByUrl;
				},
				showSingleCount: !0
			});
		};
		x(i, (e) => {
			w(n) && w(n).totalCount > 0 && w(G) === t().eventId && e(a);
		}), v(e, r);
	}, an = (e, t = g) => {
		let n = A(() => a_.getReadModel(t().eventId));
		var r = O(), i = E(r), a = (e) => {
			{
				let r = A(() => w(nh) === t().eventId);
				ss(e, {
					get totalMsat() {
						return w(n).totalMsat;
					},
					get count() {
						return w(n).count;
					},
					get expanded() {
						return w(r);
					},
					onToggle: () => N(nh, w(nh) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		x(i, (e) => {
			w(n) && e(a);
		}), v(e, r);
	}, or = (e, t = g) => {
		let n = A(() => a_.getReadModel(t().eventId));
		var r = O(), i = E(r), a = (e) => {
			ts(e, {
				get readModel() {
					return w(n);
				},
				get rxNostr() {
					return P();
				}
			});
		};
		x(i, (e) => {
			w(n) && w(nh) === t().eventId && e(a);
		}), v(e, r);
	}, cr = (e) => {
		to(e, {
			type: "channel",
			onClick: () => $("channel")
		});
	}, ur = (e) => {
		{
			let t = A(() => !ds());
			to(e, {
				type: "mention",
				get disabled() {
					return w(t);
				},
				onClick: ev
			});
		}
	}, ti = (e) => {
		var t = uc(), n = D(t), r = D(n), i = D(r);
		ur(i), y(r), y(n);
		var a = S(n, 6), o = (e) => {
			var t = lc();
			v(e, t);
		};
		x(a, (e) => {
			w(af) && e(o);
		}), y(t), v(e, t);
	}, _ = (e) => {
		var t = O(), n = E(t), r = (e) => {
			var t = dc(), n = E(t);
			{
				let e = (e) => {
					{
						let t = (e) => {
							nt(e, () => w(X));
						}, n = A(() => L() ? void 0 : () => $("reaction")), r = A(() => a_.getReadModel(w(X).eventId) ? an : void 0), i = A(() => !L() && w(K).includes("reply") ? () => $("reply") : void 0), a = A(() => !L() && w(K).includes("quote") ? () => {
							$("quote");
						} : void 0);
						no(e, {
							get post() {
								return w(X);
							},
							get onReactionPost() {
								return w(n);
							},
							get onZapPost() {
								return w(af);
							},
							get zapExtras() {
								return w(r);
							},
							get onReplyPost() {
								return w(i);
							},
							get onQuotePost() {
								return w(a);
							},
							reactionExtras: t,
							$$slots: { reactionExtras: !0 }
						});
					}
				}, t = (e) => {
					oe(e, () => w(X));
				}, r = A(() => tr(w(X).postedAt));
				u(n, {
					get formattedDate() {
						return w(r);
					},
					actions: e,
					trailing: t,
					$$slots: {
						actions: !0,
						trailing: !0
					}
				});
			}
			var r = S(n, 2);
			en(r, () => w(X));
			var i = S(r, 2);
			or(i, () => w(X)), v(e, t);
		};
		x(n, (e) => {
			w(X) && e(r);
		}), v(e, t);
	}, us = k(r, "initialInput", 3, ""), ds = k(r, "canApplyMention", 3, !0), ec = k(r, "inboundInteractionSave", 3, null), P = k(r, "rxNostr", 3, void 0), F = k(r, "relayConfig", 3, null), ic = k(r, "profileService", 3, void 0), oc = k(r, "resolver", 19, cc), sc = k(r, "deletionChecker", 19, ac), ld = k(r, "relatedResolver", 3, void 0), ud = k(r, "quoteResolver", 3, void 0), I = k(r, "pubkeyHex", 3, null), L = k(r, "readOnly", 3, !1), dd = k(r, "onRepostPost", 3, void 0), ef = k(r, "repostPending", 3, !1), tf = k(r, "onRetryRepostSave", 3, void 0), nf = k(r, "repostSaveFailure", 3, null), rf = k(r, "onZapPost", 3, void 0), af = A(() => L() ? void 0 : rf()), R = M(null), of = M(!1), sf = ie({
		getTarget: () => r.show ? w(R) : null,
		getProfileService: () => ic()
	}), cf, lf = M(null), uf = 0;
	ca(() => (r.show, I(), uf++, N(lf, null), () => cf?.invalidateScope("composer-repost"))), sa(() => cf?.reset());
	async function df(e) {
		if (!dd() || ef()) return;
		N(lf, null);
		let t = uf, n = e.eventId, i = await dd()(e, (e, t) => (cf ??= on({
			getShow: () => r.show,
			getRxNostr: () => P(),
			getRelayConfig: () => F()
		})).prepareRepostTarget({
			relationKind: "repost",
			scopeKey: "composer-repost",
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t
		}, e));
		r.show && t === uf && rv(n) && N(lf, i, !0);
	}
	let ep = M(""), tp = M(null), np = M(null), z = M("empty"), B = M(null), V = M(null), rp = M(null), ip = M(null), ap = M(0), H = 0, op = /* @__PURE__ */ new Set(), sp, cp = null, lp = null, up = M(ui([])), dp = M(-1), em = M(!1), tm = M(null), U = cs(), nm = es(), rm = A(() => ({
		client: se.externalNostrClient,
		customUrlTemplate: se.externalNostrClientCustomUrl
	})), im = A(() => a(w(rm))), am = M(!1), om = M(null), sm = M(void 0), W = M(void 0), cm = M(!1), lm = M(0), um = M(0), dm = M("postHistory.broadcastSent"), eh, th = M(void 0), G = M(null), nh = M(null), K = A(() => w(V) ? p(w(V).event.kind, [1, 1111].includes(w(V).event.kind) || !!w(V).channelQuery) : []), q = A(() => w(V)?.event ?? w(rp)), rh = A(() => w(R) ?? (r.onApplyMention && w(V)?.event.kind === 0 ? {
		pubkey: w(V).event.pubkey,
		relayHints: w(V).relayHints
	} : null)), ih = A(() => w(rh) ? ut(w(rh).pubkey, it.getReactiveEntry(w(rh).pubkey)?.profile ?? w(V)?.authorProfile) : ""), ah = rc({
		getShow: () => r.show,
		getTarget: () => w(V),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getPubkey: () => I(),
		resolver: aa(() => ld())
	}), J = A(() => ah.getPreview()), Y = A(() => w(V) && [6, 16].includes(w(V).event.kind) ? w(J) : null), oh = A(() => w(J)?.status === "resolved" && w(J).event ? lr(w(J).event, w(J).relayHints) : null), sh = A(() => w(J)?.status === "resolved" && w(J).event?.kind === 42 ? [lr(w(J).event, w(J).relayHints)] : []), ch = ns({
		getShow: () => r.show,
		getPosts: () => w(sh),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getIsSearchMode: () => !1
	}), lh = A(() => w(sh)[0] ? ch.getChannelText(w(sh)[0], i()) : null), uh = A(() => w(V) ? m(w(V).event) : null), dh = A(() => w(J)?.event ? l(w(J).event.kind) ? et(w(J).event) : ir(w(J).event) : null), eg = A(() => w(V) ? [
		0,
		6,
		7,
		16,
		40,
		9735
	].includes(w(V).event.kind) ? w(J)?.status === "resolved" && w(J).event && !l(w(J).event.kind) ? [{
		event: w(J).event,
		relayHints: w(J).relayHints
	}] : [] : [{
		event: w(V).event,
		relayHints: w(V).relayHints
	}] : []), tg = er({
		getShow: () => r.show,
		getSourceEvents: () => w(eg),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getOwner: () => I(),
		resolver: aa(() => ud())
	});
	function ng(e) {
		return tg.getQuotePreviews(e).length > 0;
	}
	function rg(e, t) {
		return nc({
			ownerPubkey: I(),
			structure: e,
			relayHints: t,
			rxNostr: P(),
			relayConfig: F()
		});
	}
	function ig(e) {
		return e === 6 ? "repost.entry" : e === 16 ? "composerTarget.genericRepost" : "composerTarget.reaction";
	}
	let ag = A(() => w(J)?.status === "loading" ? "composerTarget.relatedLoading" : w(J)?.status === "deleted" ? "composerTarget.relatedDeleted" : w(J)?.status === "unsupported-reference" || w(J)?.status === "unsupported-target-kind" ? "composerTarget.relatedUnsupported" : w(J)?.status === "invalid-reference" || w(J)?.status === "invalid-target" || w(J)?.status === "outer-target-kind-mismatch" ? "composerTarget.relatedInvalid" : "composerTarget.relatedMissing"), og = A(() => w(q) ? w(q).created_at * 1e3 : 0), X = A(() => w(V) ? nv(w(V)) : null), sg = A(() => w(V)?.authorProfile ?? w(ip)), cg = A(() => {
		let e = w(q)?.pubkey;
		return e ? w(sg)?.displayName?.trim() || w(sg)?.name?.trim() || ei(e) : "";
	}), lg = A(() => {
		var e;
		if (w(R) && !w(V)) return sf.model;
		if (!w(q) || !tt(w(q).kind)) return null;
		let t = w(q).kind === 40 ? w(V)?.channelContext : null;
		return (e = t ? o(w(q), t, w(V)?.channelPictureCacheEligible ?? !1) : ct({
			kind: w(q).kind,
			eventId: w(q).id,
			sourceContent: w(q).content,
			tags: w(q).tags
		})).metadata ? {
			...e,
			metadata: e.metadata
		} : null;
	}), ug = A(() => {
		if (w(lg)) return w(lg).metadata.about;
		if (!w(q) || l(w(q).kind)) return "";
		let e = at(w(q).content, w(q).tags);
		return w(q) === w(V)?.event ? d({
			content: e,
			tags: w(q).tags
		}) : e;
	}), dg = A(() => un(w(ug))), e_ = A(() => w(q)?.id ?? w(R)?.pubkey ?? ""), t_ = A(() => w(e_) && w(ug) ? [{
		eventId: w(e_),
		content: w(dg).content,
		forceCollapsible: w(dg).exceedsRenderLimit
	}] : []), n_ = so({
		getShow: () => r.show,
		getPosts: () => w(t_),
		getContainer: () => w(np)
	}), r_ = de({
		getShow: () => r.show,
		getRxNostr: () => P()
	}), i_ = A(() => {
		let e = w(V) && st(w(V).event.kind) ? [{
			eventId: w(V).event.id,
			relayHints: [...w(V).relayHints],
			targetAuthorPubkey: w(V).event.pubkey,
			targetKind: w(V).event.kind
		}] : [];
		return w(J)?.status === "resolved" && w(J).event && st(w(J).event.kind) && e.push({
			eventId: w(J).event.id,
			relayHints: [...w(J).relayHints],
			targetAuthorPubkey: w(J).event.pubkey,
			targetKind: w(J).event.kind
		}), e;
	}), a_ = as({
		getShow: () => r.show,
		getOwnerPubkey: () => I(),
		getTargets: () => [w(X), w(oh)].filter((e) => !!e),
		getRxNostr: () => P()
	}), o_ = is({
		getShow: () => r.show,
		getPubkeyHex: () => I(),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getTargets: () => w(i_),
		profileSync: r_,
		source: "composer-target-display"
	}), s_ = A(() => w(V) && st(w(V).event.kind) ? o_.getReadModel(w(V).event.id) : null), Z = A(() => {
		if (w(V)?.event.kind !== 7) return null;
		let { event: e } = w(V);
		return eo([{
			kind: 7,
			content: e.content,
			tags: e.tags,
			eventId: e.id,
			authorPubkey: e.pubkey,
			createdAt: e.created_at
		}]).groups[0] ?? null;
	});
	function c_(e) {
		let t = Q.emojiImageMetaByUrl[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 22 * t : 22}px;height:22px;`;
	}
	let l_ = A(() => !!w(V) && w(G) === w(V).event.id), u_ = null;
	ca(() => {
		let e = r.show && w(V) && st(w(V).event.kind) ? w(V).event.id : null;
		e !== u_ && (u_ = e, N(G, null), r_.reset());
	});
	function d_() {
		w(V) && w(s_)?.totalCount && N(G, w(l_) ? null : w(V).event.id, !0);
	}
	function e1(e) {
		return w(l_) ? i()("postHistory.hideReactions") : i()("postHistory.showReactionsWithCount", { values: { count: e } });
	}
	let t1 = n_.previewRef, n1 = A(() => w(t_)[0]), r1 = A(() => w(n1) ? n_.isPostExpanded(w(n1)) : !1), i1 = A(() => w(r1) ? w(ug) : w(dg).content), a1 = A(() => w(q) && l(w(q).kind) ? et(w(q)) : w(lg) ? w(lg) : ct({
		sourceContent: w(ug),
		kind: w(q)?.kind,
		tags: w(q)?.tags ?? [],
		eventId: w(q)?.id
	})), o1 = A(() => w(lg) || w(i1) === w(ug) ? w(a1) : ct({
		sourceContent: w(ug),
		kind: w(q)?.kind,
		eventId: w(q)?.id,
		displayContent: w(a1).hasRenderableText ? w(i1) : "",
		tags: w(q)?.tags ?? [],
		media: w(a1).media
	})), s1 = A(() => {
		let e = new Set(w(o1).previewContent.emojiUrls);
		for (let t of w(dh)?.previewContent.emojiUrls ?? []) e.add(t);
		for (let t of tg.getEmojiUrls()) e.add(t);
		if (w(G)) for (let t of o_.getReadModel(w(G))?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		return [...e];
	}), c1 = A(() => w(a1).hasRenderableText), l1 = A(() => !!w(n1) && w(c1) && n_.shouldCollapsePost(w(n1))), u1 = A(() => w(e_) ? `composer-target-preview-content-${w(e_)}` : ""), d1 = A(() => {
		let e = w(V)?.channelContext?.about;
		return e ? cn(tc(e), 200) : "";
	}), e0 = A(() => {
		let e = w(V)?.channelContext;
		return e ? e.name?.trim() || `ID: ${dr(e.eventId, 12, 8)}` : "";
	}), t0 = A(() => {
		let e = w(V)?.channelCreatorPubkey;
		return e ? w(V)?.channelCreatorProfile?.displayName?.trim() || w(V)?.channelCreatorProfile?.name?.trim() || ei(e) : "";
	}), n0 = A(function() {
		return w(z) === "parsing" ? i()("composerTarget.parsing") : w(z) === "debouncing" || w(z) === "event-loading" ? i()("composerTarget.checking") : w(z) === "channel-loading" ? i()("composerTarget.channelLoading") : w(z) === "profile-loading" ? i()("composerTarget.profileLoading") : w(B) ? w(B) === "unsupported" ? i()("composerTarget.unsupportedFormat") : w(B) === "secret-key" ? i()("composerTarget.secretKey") : w(B) === "invalid" ? i()("composerTarget.invalidFormat") : w(B) === "not-found" ? i()("composerTarget.notFound") : w(B) === "timeout" ? i()("composerTarget.timeout") : w(B) === "mismatch" ? i()("composerTarget.mismatch") : w(B) === "deleted" ? i()("composerTarget.deleted") : w(B) === "channel-unavailable" ? i()("composerTarget.channelUnavailable") : i()("composerTarget.fetchFailed") : "";
	}), r0 = A(() => w(B) === "not-found" || w(B) === "timeout" || w(B) === "network" || w(B) === "channel-unavailable" || w(B) === "nostr-not-ready"), i0 = A(() => w(z) === "debouncing" || w(z) === "event-loading" || w(z) === "channel-loading" || w(z) === "profile-loading"), Q = sr({
		getShow: () => r.show && w(s1).length > 0,
		getEmojiUrls: () => w(s1),
		onStateChanged: () => n_.remeasure()
	});
	function a0() {
		sp !== void 0 && (clearTimeout(sp), sp = void 0), cp?.cancel(), cp = null, lp?.cancel(), lp = null;
	}
	function o0() {
		eh !== void 0 && (clearTimeout(eh), eh = void 0), N(cm, !1), N(th, void 0);
	}
	function s0() {
		cf?.reset(), cf = void 0, uf++, N(lf, null), U.reset(), nm.resetState(), N(am, !1), N(om, null), N(sm, void 0), N(W, void 0), o0();
	}
	function c0() {
		H += 1, a0(), N(ep, ""), N(z, "empty"), N(B, null), N(V, null), N(R, null), N(rp, null), N(ip, null), N(ap, 0), N(G, null), r_.reset(), s0(), Q.resetState(), N(up, [], !0), N(dp, -1), N(em, !1), N(tm, null);
	}
	async function l0(e, t) {
		if (!P()) {
			H === t && (N(z, "error"), N(B, "nostr-not-ready"));
			return;
		}
		cp = oc().resolve({
			pointer: e,
			rxNostr: P(),
			relayConfig: F(),
			profileService: ic(),
			onPhase: (e) => {
				H === t && N(z, e, !0);
			}
		});
		let n = await cp.promise;
		H === t && n.status !== "cancelled" && (cp = null, n.status === "resolved" ? (N(V, n.target, !0), n.target.event.kind === 0 && N(R, {
			pubkey: n.target.event.pubkey,
			relayHints: n.target.relayHints
		}), N(rp, null), N(ip, null), N(z, "ready"), N(B, null), u0(n.target, t)) : (N(V, n.target ?? null, !0), N(rp, w(V) ? null : n.event ?? null, !0), N(ip, w(V) ? null : n.authorProfile ?? null, !0), N(z, "error"), N(B, n.reason, !0), n.target && u0(n.target, t)));
	}
	async function u0(e, t) {
		if (!P()) return;
		let n = sc().check({
			event: e.event,
			relayHints: e.relayHints,
			rxNostr: P(),
			relayConfig: F()
		});
		lp = n;
		let r = await n.promise;
		lp === n && H === t && (lp = null, r && (s0(), N(V, null), w(R) || (N(z, "error"), N(B, "deleted"))));
	}
	function d0() {
		N(ap, w(ap) + 1);
	}
	function ev() {
		w(rh) && ds() && r.onApplyMention?.({
			...w(rh),
			label: w(ih)
		}) && sv();
	}
	async function $(e) {
		if (L() || !w(V)) return !1;
		let t = w(V), n = H, i = await r.onApply(e, {
			source: "manual",
			kind: w(V).event.kind,
			eventId: w(V).event.id,
			relayHints: [...w(V).fetchedRelayUrl ? [w(V).fetchedRelayUrl] : [], ...w(V).relayHints],
			authorPubkey: w(V).event.pubkey,
			event: w(V).event,
			channelQuery: w(V).channelQuery,
			isCurrent: () => r.show && H === n && w(V) === t
		});
		return i && r.show && w(V) === t && H === n && sv(), i;
	}
	async function tv(e, t) {
		if (L()) return !1;
		let n = H, i = w(V), a = await r.onApply(e, {
			...rr(t),
			source: "manual",
			relayHints: [
				...t.fetchedRelays ?? [],
				...t.acceptedRelays,
				...t.relayHints
			],
			isCurrent: () => r.show && H === n && w(V) === i
		});
		return a && r.show && H === n && w(V) === i && sv(), a;
	}
	ca(() => {
		let e = ec();
		r.show && e?.revision && o_.refreshCachedReactions(e.parentEventIds).catch(() => void 0);
	});
	function nv(e) {
		let t = e.event, n = Date.now(), r = t.kind === 42 && e.channelContext?.channelRelays?.length ? [...e.channelContext.channelRelays] : void 0;
		return {
			id: t.id,
			eventId: t.id,
			pubkeyHex: t.pubkey,
			kind: t.kind,
			content: t.content,
			tags: t.tags.map((e) => [...e]),
			createdAt: t.created_at,
			postedAt: t.created_at * 1e3,
			relayHints: [...e.relayHints],
			acceptedRelays: [],
			...e.fetchedRelayUrl ? { fetchedRelays: [e.fetchedRelayUrl] } : {},
			media: [],
			rawEvent: t,
			...r ? { channelRelayHints: r } : {},
			updatedAt: n,
			schemaVersion: 1
		};
	}
	function rv(e) {
		return w(V)?.event.id === e || op.has(e) || w(J)?.event?.id === e;
	}
	function iv(e, t) {
		if (w(th)?.eventId === e.eventId) return {
			x: w(th).x,
			y: w(th).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return dn(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function av(e, t) {
		o0(), N(lm, e.x, !0), N(um, e.y, !0), N(dm, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), N(cm, !0), eh = setTimeout(() => {
			N(cm, !1), eh = void 0;
		}, 1800);
	}
	async function ov(e, t) {
		if (w(sm) === "sending") return;
		let n = H, r = e.eventId, i = iv(e, t);
		N(sm, "sending");
		let a = await oo.broadcast({
			post: e,
			rxNostr: P()
		});
		H === n && (N(sm, void 0), rv(r) && av(i, a));
	}
	function sv() {
		c0(), r.onClose();
	}
	function cv() {
		w(ep).trim().length !== 0 && (N(ep, ""), w(tp)?.focus({ preventScroll: !0 }));
	}
	function lv(e) {
		N(up, e.mediaList, !0), N(dp, e.index, !0), N(tm, e.focusOrigin, !0), N(em, !0);
	}
	ca(() => {
		let e = us();
		r.show && aa(() => N(ep, e, !0));
	}), ca(() => {
		r.show || c0();
	}), ca(() => {
		if (!r.show) return;
		let t = w(ep);
		w(ap);
		let n = ++H;
		op.clear(), a0(), s0(), N(V, null), N(R, null), N(rp, null), N(ip, null), N(B, null), N(z, "parsing");
		let i = e(t);
		if (i.status === "empty") {
			N(z, "empty");
			return;
		}
		if (i.status === "unsupported") {
			N(z, "error"), N(B, "unsupported");
			return;
		}
		if (i.status === "profile") {
			if (!r.onApplyMention) {
				N(z, "error"), N(B, "unsupported");
				return;
			}
			N(R, i.profile), N(z, "ready");
			return;
		}
		if (i.status === "secret-key") {
			N(z, "error"), N(B, "secret-key");
			return;
		}
		if (i.status === "invalid") {
			N(z, "error"), N(B, "invalid");
			return;
		}
		let a = i.pointer;
		return N(z, "debouncing"), sp = setTimeout(() => {
			sp = void 0, l0(a, n);
		}, 250), () => {
			sp !== void 0 && (clearTimeout(sp), sp = void 0);
		};
	}), ca(() => {
		let e = sf.sourceEventId, t = P();
		if (!r.show || !w(R) || !e || !t || aa(() => w(V)?.event.id === e)) return;
		let { pubkey: n, relayHints: i } = w(R), a = H, o = aa(() => oc().resolve({
			pointer: {
				format: "nevent",
				eventId: e,
				authorHint: n,
				kindHint: 0,
				relayHints: [...sf.sourceRelay ? [sf.sourceRelay] : [], ...i]
			},
			rxNostr: t,
			relayConfig: F(),
			profileService: ic()
		}));
		return N(of, !0), o.promise.catch(() => null).then((e) => {
			H === a && e?.status !== "cancelled" && (N(of, !1), e?.status === "resolved" && (w(V) && w(V).event.created_at >= e.target.event.created_at || (w(V) && op.add(w(V).event.id), N(V, e.target, !0), u0(e.target, a))));
		}), () => {
			o.cancel(), N(of, !1);
		};
	}), sa(() => {
		H += 1, a0(), o0(), nm.resetState(), r_.dispose();
	});
	var uv = sd(), dv = E(uv);
	{
		let e = (e) => {
			var t = tl(), n = E(t);
			ao(n, {
				get result() {
					return w(lf);
				},
				get saveFailure() {
					return nf();
				},
				get pending() {
					return ef();
				},
				get onRetrySave() {
					return tf();
				}
			});
			var r = S(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = A(() => i()("global.close"));
						te(e, di(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return w(t);
							},
							children: (e, t) => {
								var n = el();
								T((e) => j(n, "aria-label", e), [() => i()("global.close")]), v(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				oi(r, () => nn, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			v(e, t);
		}, n = A(() => i()("composerTarget.title")), a = A(() => i()("composerTarget.description"));
		ni(dv, {
			get open() {
				return r.show;
			},
			onOpenChange: (e) => !e && sv(),
			get title() {
				return w(n);
			},
			get description() {
				return w(a);
			},
			contentClass: "composer-target-dialog",
			footerVariant: "close-button",
			onOpenAutoFocus: function(e) {
				e.preventDefault(), w(tp)?.focus({ preventScroll: !0 });
			},
			onInteractOutside: function(e, t) {
				t instanceof Element && t.closest(".ehagaki-pswp") !== null && e.preventDefault();
			},
			onEscapeKeydown: function(e) {
				w(em) && e.preventDefault();
			},
			footer: e,
			children: (e, n) => {
				var r = id();
				{
					let e = (e) => {
						var t = al(), n = D(t), r = (e) => {
							dt(e, {
								get eventId() {
									return w(V).channelContext.eventId;
								},
								get pictureUrl() {
									return w(V).channelContext.picture;
								},
								get cacheEligible() {
									return w(V).channelPictureCacheEligible;
								},
								alt: "",
								className: "channel-picture"
							});
						};
						x(n, (e) => {
							w(V)?.channelContext?.picture && e(r);
						});
						var a = S(n, 2), o = D(a), s = C(o, !0), c = S(o, 2), l = (e) => {
							var t = nl(), n = C(t, !0);
							T(() => b(n, w(d1))), v(e, t);
						};
						x(c, (e) => {
							w(d1) && e(l);
						});
						var u = S(c, 2), d = (e) => {
							var t = rl(), n = C(t);
							T((e) => {
								j(t, "title", w(t0)), b(n, `${e ?? ""}: ${w(t0) ?? ""}`);
							}, [() => i()("composerTarget.creator")]), v(e, t);
						};
						x(u, (e) => {
							w(t0) && e(d);
						});
						var ee = S(u, 2), f = (e) => {
							var t = il(), n = C(t, !0);
							T((e) => b(n, e), [() => w(V).channelContext.channelRelays.join("\n")]), v(e, t);
						};
						x(ee, (e) => {
							w(V)?.channelContext?.channelRelays?.length && e(f);
						}), y(a), y(t), T(() => {
							j(o, "title", w(e0)), b(s, w(e0));
						}), v(e, t);
					}, n = (e, t = g) => {
						{
							let n = A(() => tg.getQuotePreviews(t()));
							re(e, {
								get previews() {
									return w(n);
								},
								get getModel() {
									return tg.getModel;
								},
								get getNestedPreviews() {
									return tg.getNestedQuotePreviews;
								},
								get getNestedModel() {
									return tg.getNestedModel;
								},
								getSensitiveBodyLoader: rg,
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								onImageOpen: (e) => lv({
									...e,
									focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null
								}),
								get onRetry() {
									return tg.retryQuotePreview;
								}
							});
						}
					}, it = (e, t = g) => {
						n(e, () => t().eventId);
					}, at = (e) => {
						var t = O(), r = E(t), i = (e) => {
							n(e, () => w(J).event.id);
						};
						x(r, (e) => {
							w(J)?.event && e(i);
						}), v(e, t);
					}, st = (e) => {
						var t = O(), r = E(t), i = (e) => {
							n(e, () => w(V).event.id);
						};
						x(r, (e) => {
							w(V) && e(i);
						}), v(e, t);
					}, ct = (e) => {
						{
							let t = (e) => {
								var t = O(), n = E(t), r = (e) => {
									var t = tl(), n = E(t), r = (e) => {
										var t = ol();
										T(() => j(t, "id", w(u1))), v(e, t);
									};
									x(n, (e) => {
										w(o1).hasRenderableText || e(r);
									});
									var i = S(n, 2);
									uo(i, {
										get expanded() {
											return w(r1);
										},
										get controls() {
											return w(u1);
										},
										onToggle: () => n_.togglePostExpanded(w(n1).eventId)
									}), v(e, t);
								};
								x(n, (e) => {
									w(n1) && w(l1) && e(r);
								}), v(e, t);
							}, n = A(() => w(q) ? nc({
								ownerPubkey: I(),
								structure: w(q),
								relayHints: w(V)?.relayHints,
								rxNostr: P(),
								relayConfig: F()
							}) : void 0), r = A(() => w(o1).hasRenderableText && !w(r1) && w(l1)), i = A(() => w(V) && w(q) === w(V).event && ng(w(V).event.id) ? st : void 0);
							ot(e, {
								get model() {
									return w(o1);
								},
								get loadSensitiveBody() {
									return w(n);
								},
								get contentWarningEventId() {
									return w(e_);
								},
								density: "dialog",
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								get previewContentId() {
									return w(u1);
								},
								contentClass: "event-content",
								collapsedContentClass: "event-content-collapsed",
								get renderWhenEmpty() {
									return w(l1);
								},
								get isTextCollapsed() {
									return w(r);
								},
								get previewCollapseAction() {
									return t1;
								},
								get previewCollapseEventId() {
									return w(e_);
								},
								onImageOpen: lv,
								get afterContentAndMedia() {
									return w(i);
								},
								betweenContentAndMedia: t,
								$$slots: { betweenContentAndMedia: !0 }
							});
						}
					}, ut = (e) => {
						var t = sl(), n = D(t);
						{
							let e = A(() => w(q)?.pubkey ?? ""), t = A(() => w(sg)?.displayName), r = A(() => w(sg)?.name), i = A(() => w(sg)?.picture ?? "");
							ln(n, {
								get pubkeyHex() {
									return w(e);
								},
								get displayName() {
									return w(t);
								},
								get name() {
									return w(r);
								},
								get src() {
									return w(i);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var r = S(n, 2), i = C(r, !0);
						y(t), T(() => b(i, w(cg))), v(e, t);
					};
					var a = D(r), o = C(a, !0), s = S(a, 2), c = C(s, !0), l = S(s, 2), d = D(l);
					ea(d), ta(d, (e) => N(tp, e), () => w(tp));
					var ee = S(d, 2), f = (e) => {
						{
							let t = A(() => i()("composerTarget.clearInput"));
							te(e, {
								type: "button",
								className: "composer-target-clear-button",
								variant: "default",
								shape: "square",
								contentLayout: "icon",
								get ariaLabel() {
									return w(t);
								},
								onClick: cv,
								get onmousedown() {
									return lt;
								},
								get ontouchstart() {
									return lt;
								},
								children: (e, t) => {
									var n = cl();
									v(e, n);
								},
								$$slots: { default: !0 }
							});
						}
					}, p = A(() => w(ep).trim().length > 0);
					x(ee, (e) => {
						w(p) && e(f);
					}), y(l);
					var m = S(l, 2), h = (e) => {
						var t = ul(), n = D(t), r = D(n);
						ct(r);
						var a = S(r, 2), o = (e) => {
							var t = ll(), n = C(t, !0);
							T((e) => b(n, e), [() => i()("composerTarget.profileLoading")]), v(e, t);
						};
						x(a, (e) => {
							(sf.loading || w(of)) && e(o);
						}), y(n);
						var s = S(n, 2), c = (e) => {
							u(e, {
								formattedDate: "",
								get actions() {
									return ti;
								}
							});
						};
						x(s, (e) => {
							L() || e(c);
						}), y(t), ta(t, (e) => N(np, e), () => w(np)), T((e) => j(t, "aria-label", e), [() => i()("composerTarget.preview")]), v(e, t);
					};
					x(m, (e) => {
						w(R) && !w(q) && e(h);
					});
					var ie = S(m, 2), ae = (e) => {
						var t = dl();
						let n;
						var r = D(t), a = (e) => {
							nr(e, {
								showLoader: !0,
								get text() {
									return w(n0);
								},
								customClass: "composer-target-loading"
							});
						}, o = (e) => {
							var t = nl(), n = C(t, !0);
							T(() => b(n, w(n0))), v(e, t);
						};
						x(r, (e) => {
							w(i0) ? e(a) : e(o, -1);
						});
						var s = S(r, 2), c = (e) => {
							te(e, {
								onClick: d0,
								children: (e, t) => {
									ci();
									var n = li();
									T((e) => b(n, e), [() => i()("postHistory.contextRetry")]), v(e, n);
								},
								$$slots: { default: !0 }
							});
						};
						x(s, (e) => {
							w(r0) && e(c);
						}), y(t), T(() => n = ii(t, 1, "target-status svelte-19ui8fd", null, n, { error: w(z) === "error" })), v(e, t);
					};
					x(ie, (e) => {
						w(n0) && e(ae);
					});
					var se = S(ie, 2), ce = (e) => {
						var t = tu(), n = D(t);
						{
							let e = A(() => L() ? void 0 : (e) => e.eventId === w(X)?.eventId ? $("reaction") : tv("reaction", e)), t = A(() => L() ? void 0 : async (e) => {
								await (e.eventId === w(X)?.eventId ? $("reply") : tv("reply", e));
							}), r = A(() => L() ? void 0 : (e) => {
								e.eventId === w(X)?.eventId ? $("quote") : tv("quote", e);
							}), a = A(() => w(dh) ?? void 0), o = A(() => w(Y).event && ng(w(Y).event.id) ? it : void 0), s = A(() => w(Y).event && [
								6,
								7,
								16
							].includes(w(Y).event.kind) ? i()(ig(w(Y).event.kind)) : null), c = A(() => w(Y).event ? nc({
								ownerPubkey: I(),
								structure: w(Y).event,
								relayHints: w(Y).relayHints,
								rxNostr: P(),
								relayConfig: F()
							}) : void 0);
							os(n, {
								get post() {
									return w(X);
								},
								get onReactionPost() {
									return w(e);
								},
								get onZapPost() {
									return w(af);
								},
								get onReplyPost() {
									return w(t);
								},
								get onQuotePost() {
									return w(r);
								},
								get reactionExtras() {
									return nt;
								},
								get reactionDetails() {
									return en;
								},
								get preview() {
									return w(Y);
								},
								get author() {
									return ut;
								},
								get footerMenu() {
									return oe;
								},
								get menu() {
									return le;
								},
								get channelText() {
									return w(lh);
								},
								get model() {
									return w(a);
								},
								get targetQuotes() {
									return w(o);
								},
								get targetLabel() {
									return w(s);
								},
								get onRetry() {
									return ah.retry;
								},
								onImageOpen: (e) => lv({
									...e,
									focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null
								}),
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								get loadSensitiveBody() {
									return w(c);
								}
							});
						}
						var r = S(n, 2), a = (e) => {
							var t = eu(), n = C(t, !0);
							T((e) => b(n, e), [() => i()("postHistory.deleteFailed")]), v(e, t);
						};
						x(r, (e) => {
							w(W) === "failed" && e(a);
						}), y(t), T((e) => j(t, "aria-label", e), [() => i()("composerTarget.preview")]), v(e, t);
					}, de = (e) => {
						var n = du(), r = D(n), a = (e) => {
							rs(e, {
								get event() {
									return w(V).event;
								},
								get rxNostr() {
									return P();
								},
								get relayHints() {
									return w(V).relayHints;
								}
							});
						}, o = (e) => {
							var t = ou(), n = D(t), r = D(n);
							ut(r);
							var a = S(r, 2), o = (e) => {
								var t = nu();
								T((e, n) => {
									j(t, "aria-label", e), j(t, "title", n);
								}, [() => i()("composerTarget.reaction"), () => i()("composerTarget.reaction")]), v(e, t);
							}, s = A(() => !w(Z) || ue(w(Z).content)), c = (e) => {
								var t = iu(), n = D(t), r = (e) => {
									var t = ru();
									T(() => j(t, "src", w(Z).emojiUrl)), v(e, t);
								};
								x(n, (e) => {
									Q.emojiLoadStateByUrl[w(Z).emojiUrl] === "ready" && e(r);
								}), y(t), T((e) => {
									ai(t, e), j(t, "aria-label", w(Z).content), j(t, "title", w(Z).content);
								}, [() => c_(w(Z).emojiUrl)]), v(e, t);
							}, l = (e) => {
								var t = au(), n = C(t, !0);
								T(() => {
									j(t, "title", w(Z).content), b(n, w(Z).content);
								}), v(e, t);
							};
							x(a, (e) => {
								w(s) ? e(o) : w(Z).emojiUrl && Q.emojiLoadStateByUrl[w(Z).emojiUrl] !== "failed" ? e(c, 1) : e(l, -1);
							}), y(n), y(t), v(e, t);
						};
						x(r, (e) => {
							w(V).event.kind === 9735 ? e(a) : e(o, -1);
						});
						var s = S(r, 2), c = (e) => {}, l = (e) => {
							let n = A(() => w(J).event), r = A(() => lr(w(n), w(J).relayHints));
							{
								let a = (e) => {
									var t = O(), r = E(t), a = (e) => {
										var t = su(), n = D(t), r = C(n, !0), a = S(n, 2), o = C(a, !0);
										y(t), T((e) => {
											b(r, e), b(o, w(lh));
										}, [() => i()("postHistory.channel")]), v(e, t);
									}, o = (e) => {
										var t = cu(), r = C(t, !0);
										T((e) => b(r, e), [() => i()(ig(w(n).kind))]), v(e, t);
									}, s = A(() => [
										6,
										7,
										16
									].includes(w(n).kind));
									x(r, (e) => {
										w(lh) ? e(a) : w(s) && e(o, 1);
									}), v(e, t);
								}, o = (e) => {
									{
										let t = (e) => {
											nt(e, () => w(r));
										}, n = A(() => a_.getReadModel(w(r).eventId) ? an : void 0), i = A(() => L() ? void 0 : (e) => tv("reaction", e)), a = A(() => L() ? void 0 : (e) => tv("reply", e)), o = A(() => L() ? void 0 : (e) => {
											tv("quote", e);
										});
										no(e, {
											get post() {
												return w(r);
											},
											get zapExtras() {
												return w(n);
											},
											get onReactionPost() {
												return w(i);
											},
											get onZapPost() {
												return w(af);
											},
											get onReplyPost() {
												return w(a);
											},
											get onQuotePost() {
												return w(o);
											},
											reactionExtras: t,
											$$slots: { reactionExtras: !0 }
										});
									}
								}, s = (e) => {
									oe(e, () => w(r));
								}, c = (e) => {
									var t = lu(), n = E(t);
									en(n, () => w(r));
									var i = S(n);
									or(i, () => w(r)), v(e, t);
								}, l = A(() => ng(w(n).id) ? at : void 0), u = A(() => nc({
									ownerPubkey: I(),
									structure: w(n),
									relayHints: w(J).relayHints,
									rxNostr: P(),
									relayConfig: F()
								}));
								t(e, {
									get event() {
										return w(n);
									},
									get profile() {
										return w(J).profile;
									},
									get relayHints() {
										return w(J).relayHints;
									},
									get model() {
										return w(dh);
									},
									get afterContent() {
										return w(l);
									},
									onImageOpen: (e) => lv({
										...e,
										focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null
									}),
									get emojiLoadStateByUrl() {
										return Q.emojiLoadStateByUrl;
									},
									get emojiImageMetaByUrl() {
										return Q.emojiImageMetaByUrl;
									},
									get loadSensitiveBody() {
										return w(u);
									},
									topActions: a,
									footerActions: o,
									footerMenu: s,
									footerDetails: c,
									$$slots: {
										topActions: !0,
										footerActions: !0,
										footerMenu: !0,
										footerDetails: !0
									}
								});
							}
						}, u = (e) => {
							ne(e, { get profile() {
								return w(uh);
							} });
						}, d = A(() => w(uh) && [
							"loading",
							"not-found",
							"error",
							"unsupported-reference"
						].includes(w(J).status)), ee = (e) => {
							var t = uu(), n = E(t), r = C(n, !0), a = S(n, 2), o = (e) => {
								te(e, {
									className: "composer-target-related-retry-button",
									get onClick() {
										return ah.retry;
									},
									children: (e, t) => {
										ci();
										var n = li();
										T((e) => b(n, e), [() => i()("postHistory.contextRetry")]), v(e, n);
									},
									$$slots: { default: !0 }
								});
							}, s = A(() => [
								"not-found",
								"error",
								"invalid-target"
							].includes(w(J).status));
							x(a, (e) => {
								w(s) && e(o);
							}), T((e) => b(r, e), [() => i()(w(ag))]), v(e, t);
						};
						x(s, (e) => {
							w(V).event.kind === 9735 && w(J).status === "unsupported-reference" ? e(c) : w(J).status === "resolved" && w(J).event && w(dh) ? e(l, 1) : w(d) ? e(u, 2) : e(ee, -1);
						});
						var f = S(s, 2), p = (e) => {
							var t = eu(), n = C(t, !0);
							T((e) => b(n, e), [() => i()("postHistory.deleteFailed")]), v(e, t);
						};
						x(f, (e) => {
							w(W) === "failed" && e(p);
						});
						var m = S(f, 2);
						_(m), y(n), T((e) => {
							j(n, "aria-label", e), j(n, "data-reaction-event-id", w(V).event.kind === 7 ? w(V).event.id : void 0), j(n, "data-zap-receipt-event-id", w(V).event.kind === 9735 ? w(V).event.id : void 0);
						}, [() => i()("composerTarget.preview")]), v(e, n);
					}, et = (t) => {
						var n = nd(), r = D(n);
						let a;
						var o = D(r), s = (t) => {
							e(t);
						};
						x(o, (e) => {
							w(q).kind === 42 && w(V)?.channelContext && e(s);
						});
						var c = S(o, 2), l = (e) => {
							var t = ed(), n = D(t);
							{
								let e = A(() => w(q)?.pubkey ?? ""), t = A(() => w(sg)?.displayName), r = A(() => w(sg)?.name), i = A(() => w(sg)?.picture ?? "");
								ln(n, {
									get pubkeyHex() {
										return w(e);
									},
									get displayName() {
										return w(t);
									},
									get name() {
										return w(r);
									},
									get src() {
										return w(i);
									},
									alt: "",
									rootClassName: "composer-target-avatar",
									imageClassName: "composer-target-avatar-image",
									fallbackClassName: "composer-target-avatar-fallback",
									fallbackAriaLabel: ""
								});
							}
							var r = S(n, 2), i = C(r, !0), a = S(r, 2), o = C(a);
							y(t), T(() => {
								b(i, w(cg)), b(o, `kind ${w(q).kind ?? ""}`);
							}), v(e, t);
						};
						x(c, (e) => {
							w(o1).metadata?.type !== "profile" && e(l);
						});
						var d = S(c, 2), ee = (e) => {
							var t = td(), n = C(t, !0);
							T((e) => b(n, e), [() => i()(ig(w(q).kind))]), v(e, t);
						}, f = A(() => [
							6,
							7,
							16
						].includes(w(q).kind));
						x(d, (e) => {
							w(f) && e(ee);
						});
						var te = S(d, 2);
						ct(te);
						var ne = S(te, 2), p = (e) => {
							var t = eu(), n = C(t, !0);
							T((e) => b(n, e), [() => i()("postHistory.deleteFailed")]), v(e, t);
						};
						x(ne, (e) => {
							w(W) === "failed" && w(V) && e(p);
						}), y(r);
						var m = S(r, 2);
						{
							let e = (e) => {
								var t = O(), n = E(t), r = (e) => {
									var t = O(), n = E(t), r = (e) => {
										var t = O(), n = E(t), r = (e) => {
											{
												let t = (e) => {
													var t = O(), n = E(t), r = (e) => {
														{
															let t = A(() => e1(w(s_).totalCount));
															ls(e, {
																get count() {
																	return w(s_).totalCount;
																},
																get expanded() {
																	return w(l_);
																},
																get ariaLabel() {
																	return w(t);
																},
																onToggle: d_
															});
														}
													};
													x(n, (e) => {
														w(s_) && w(s_).totalCount > 0 && e(r);
													}), v(e, t);
												}, n = A(() => a_.getReadModel(w(X).eventId) ? an : void 0), r = A(() => w(V).channelContext?.eventId), i = A(() => w(K).includes("channel") ? cr : w(rh) ? ur : void 0), a = A(() => w(K).includes("reply") ? () => $("reply") : void 0), o = A(() => w(K).includes("quote") ? () => $("quote") : void 0);
												no(e, {
													onReactionPost: () => $("reaction"),
													get onZapPost() {
														return w(af);
													},
													get post() {
														return w(X);
													},
													get zapExtras() {
														return w(n);
													},
													get resolvedChannelEventId() {
														return w(r);
													},
													get primaryAction() {
														return w(i);
													},
													get onReplyPost() {
														return w(a);
													},
													get onQuotePost() {
														return w(o);
													},
													reactionExtras: t,
													$$slots: { reactionExtras: !0 }
												});
											}
										};
										x(n, (e) => {
											w(X) && e(r);
										}), v(e, t);
									}, i = A(() => !L() && (w(K).includes("reply") || w(K).includes("quote"))), a = (e) => {
										{
											let t = (e) => {
												nt(e, () => w(X));
											}, n = A(() => a_.getReadModel(w(X).eventId) ? an : void 0);
											no(e, {
												get post() {
													return w(X);
												},
												onReactionPost: () => $("reaction"),
												get onZapPost() {
													return w(af);
												},
												get zapExtras() {
													return w(n);
												},
												reactionExtras: t,
												$$slots: { reactionExtras: !0 }
											});
										}
									}, o = A(() => !L() && w(K).includes("reaction") && w(X));
									x(n, (e) => {
										w(i) ? e(r) : w(o) && e(a, 1);
									}), v(e, t);
								};
								x(n, (e) => {
									w(V) && e(r);
								}), v(e, t);
							}, t = (e) => {
								var t = O(), n = E(t), r = (e) => {
									oe(e, () => w(X));
								};
								x(n, (e) => {
									w(X) && e(r);
								}), v(e, t);
							}, n = A(() => tr(w(og)));
							u(m, {
								get formattedDate() {
									return w(n);
								},
								actions: e,
								trailing: t,
								$$slots: {
									actions: !0,
									trailing: !0
								}
							});
						}
						var re = S(m, 2), h = (e) => {
							io(e, {
								get readModel() {
									return w(s_);
								},
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								showSingleCount: !0
							});
						};
						x(re, (e) => {
							w(s_) && w(s_).totalCount > 0 && w(l_) && e(h);
						});
						var ie = S(re, 2), ae = (e) => {
							or(e, () => w(X));
						};
						x(ie, (e) => {
							w(X) && e(ae);
						}), y(n), ta(n, (e) => N(np, e), () => w(np)), T((e) => {
							j(n, "aria-label", e), a = ii(r, 1, "target-preview-body svelte-19ui8fd", null, a, { "channel-first": w(q).kind === 42 && !!w(V)?.channelContext });
						}, [() => i()("composerTarget.preview")]), v(t, n);
					};
					x(se, (e) => {
						w(Y) && w(X) ? e(ce) : w(J) && (w(V)?.event.kind === 7 || w(V)?.event.kind === 9735) && w(X) ? e(de, 1) : w(q) && e(et, 2);
					});
					var tt = S(se, 2), rt = (e) => {
						var t = rd(), n = C(t, !0);
						T((e) => b(n, e), [() => i()("composerTarget.unsupportedKind")]), v(e, t);
					};
					x(tt, (e) => {
						w(V) && w(K).length === 0 && !w(J) && e(rt);
					}), y(r), T((e, t, n) => {
						b(o, e), b(c, t), j(d, "placeholder", n);
					}, [
						() => i()("composerTarget.title"),
						() => i()("composerTarget.inputLabel"),
						() => i()("composerTarget.placeholder")
					]), na(d, () => w(ep), (e) => N(ep, e));
				}
				v(e, r);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var ey = S(dv, 2);
	da(ey, {
		get open() {
			return w(am);
		},
		get rawEvent() {
			return w(om);
		},
		onOpenChange: (e) => N(am, e, !0)
	});
	var ty = S(ey, 2);
	{
		let e = (e) => {
			var t = ad(), n = D(t), r = C(n, !0), a = S(n, 2), o = C(a, !0);
			y(t), T((e, t) => {
				b(r, e), b(o, t);
			}, [() => i()("postHistory.deleteRequestDescription"), () => i()("postHistory.deleteRequestWarning")]), v(e, t);
		}, t = A(() => i()("postHistory.deleteRequestTitle")), n = A(() => i()("postHistory.deleteRequestDescription")), r = A(() => w(W) === "sending" ? i()("postHistory.deleteSending") : i()("postHistory.deleteConfirm")), a = A(() => i()("postHistory.deleteCancel")), o = A(() => w(W) === "sending");
		tn(ty, {
			get open() {
				return U.deleteConfirmOpen;
			},
			get onOpenChange() {
				return U.setDeleteConfirmOpen;
			},
			get title() {
				return w(t);
			},
			get description() {
				return w(n);
			},
			get confirmLabel() {
				return w(r);
			},
			get cancelLabel() {
				return w(a);
			},
			confirmVariant: "danger",
			get confirmDisabled() {
				return w(o);
			},
			onConfirm: async function() {
				let e = U.deleteTargetPost;
				if (!e || w(W) === "sending") return;
				let t = H, n = e.eventId;
				N(W, "sending");
				let r = await ua.requestDeletion({
					post: e,
					rxNostr: P()
				}).catch(() => ({
					success: !1,
					error: "deletion_failed"
				}));
				H === t && (U.setDeleteConfirmOpen(!1), rv(n) ? r.success ? (N(W, void 0), w(V)?.event.id === n ? sv() : ah.retry()) : N(W, "failed") : N(W, void 0));
			},
			onCancel: function() {
				U.cancelDeleteConfirm();
			},
			contentClass: "post-history-delete-confirm",
			children: e,
			$$slots: { default: !0 }
		});
	}
	var ny = S(ty, 2);
	{
		let e = A(() => w(up)[w(dp)]?.src ?? ""), t = A(() => w(up)[w(dp)]?.alt ?? "");
		sn(ny, {
			get src() {
				return w(e);
			},
			get alt() {
				return w(t);
			},
			onClose: function() {
				N(em, !1), N(up, [], !0), N(dp, -1), N(tm, null);
			},
			get mediaList() {
				return w(up);
			},
			get currentIndex() {
				return w(dp);
			},
			onNavigate: function(e) {
				N(dp, e, !0);
			},
			get openingFocusOrigin() {
				return w(tm);
			},
			get show() {
				return w(em);
			},
			set show(e) {
				N(em, e, !0);
			}
		});
	}
	var ry = S(ny, 2);
	h(ry, {
		get show() {
			return w(cm);
		},
		get x() {
			return w(lm);
		},
		get y() {
			return w(um);
		},
		children: (e, t) => {
			var n = od(), r = C(n, !0);
			T((e) => b(r, e), [() => i()(w(dm))]), v(e, n);
		},
		$$slots: { default: !0 }
	});
	var iy = S(ry, 2);
	h(iy, {
		get show() {
			return nm.showCopyFloatingMessage;
		},
		get x() {
			return nm.copyFloatingMessageX;
		},
		get y() {
			return nm.copyFloatingMessageY;
		},
		children: (e, t) => {
			var n = od(), r = C(n, !0);
			T((e) => b(r, e), [() => i()("postHistory.copied")]), v(e, n);
		},
		$$slots: { default: !0 }
	}), v(n, uv), ra(), ae();
}
export { ld as default };

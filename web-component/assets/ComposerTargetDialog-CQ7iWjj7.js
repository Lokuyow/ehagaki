import { $i as e, A as t, At as n, Bt as r, Cs as i, Da as a, Dr as o, Dt as s, Er as c, Es as l, Ft as u, Gn as d, Ha as f, Ht as p, It as ee, Jn as m, Ki as h, L as g, Lt as te, Mr as ne, O as re, Oa as ie, Oc as ae, Ot as oe, Qi as se, Rt as ce, Ss as le, Tc as ue, Tt as de, Ui as et, Ut as tt, Va as nt, Vt as rt, Xc as it, Xn as at, Xt as ot, Y as st, Yc as ct, Yn as lt, Zn as ut, Zr as dt, Zt as en, _a as tn, bs as nn, el as rn, ht as an, in as on, io as sn, ir as cn, j as ln, k as un, ka as dn, kc as er, kr as tr, lt as nr, pa as rr, q as ir, qi as ar, rr as or, sa as sr, ss as cr, u as lr, ut as ur, xs as dr, ys as ei, zt as ti } from "./App-B3jIg9zH.js";
import { At as ni, D as ri, E as ii, F as ai, It as _, J as v, K as y, M as oi, Mt as si, Nt as b, U as x, V as S, Z as ci, _t as li, a as ui, b as di, f as ea, g as ta, gt as C, ht as w, it as T, kt as na, lt as E, mt as D, o as ra, ot as ia, pt as O, q as k, r as A, s as aa, t as oa, ut as sa, wt as j, x as M, xt as N, yt as P } from "./index-client-B10c4WQM.js";
import { _ as ca, a as la, c as ua, d as da, g as eo, h as to, i as no, l as ro, m as io, n as ao, o as oo, p as so, r as co, s as lo, t as uo } from "./usePostHistoryCopyNevent.svelte-svoeA_vd.js";
import { c as es, f as ts, l as ns, n as rs, o as is, p as as, s as os, t as ss, u as cs } from "./usePostHistoryPostActionUiController.svelte-CJF-5wIB.js";
import { n as ls } from "./relayConfigUtils-BsaTexZJ.js";
import { c as us, s as ds } from "./esm-BEXCbRCR.js";
import { l as F } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { t as ec } from "./domSanitizer-Dmz5-hoC.js";
import { t as tc } from "./sensitiveContentPayloadReader-BtLZvojs.js";
var I = 0;
function nc(e) {
	let t = `composer-target-related:${++I}`, n = e.resolver ?? an({
		getShow: e.getShow,
		getRxNostr: e.getRxNostr,
		getRelayConfig: e.getRelayConfig,
		requireFullVerification: !0,
		loadRepostTarget: ur
	}), o = 0, s = N(!1), c = () => ia(() => {
		o++, P(s, !1), n.invalidateScope(t), e.resolver || n.reset();
	});
	function u(e, t = !1) {
		let r = o;
		P(s, !1), (t ? n.retryTarget(e) : n.ensureTarget(e)).catch(() => {
			o === r && P(s, !0);
		});
	}
	function f(e) {
		return ei(e.event.kind) ? dr(e.event) : e.event.kind === 9735 ? a(e.event) : d(e.event);
	}
	function ee(e) {
		let n = f(e).reference;
		return n ? {
			targetEventId: n.eventId,
			authorHint: n.authorHint,
			relayHints: ls.sanitizeExternalRelayUrls([...n.relayHints, ...e.relayHints]),
			sourceEventId: e.event.id,
			relationKind: ei(e.event.kind) ? "repost" : e.event.kind === 9735 ? "zap" : "reaction",
			scopeKey: t
		} : null;
	}
	return sa(() => {
		let t = e.getShow(), n = e.getTarget();
		return e.getRxNostr(), e.getRelayConfig(), e.getPubkey(), ia(() => {
			if (c(), t && n && p(n.event.kind)) {
				let e = ee(n);
				e && u(e);
			}
		}), c;
	}), oa(c), {
		getPreview: function() {
			let a = e.getTarget();
			if (!e.getShow() || !a || !p(a.event.kind)) return null;
			n.getScopeRevision(t);
			let o = f(a), c = {
				event: null,
				profile: null,
				relayHints: []
			};
			if (T(s)) return {
				...c,
				status: "error"
			};
			if (!o.reference) return {
				...c,
				status: o.status
			};
			let u = n.getTargetSnapshot(o.reference.eventId);
			return u?.errorCode === "invalid_event" ? {
				...c,
				status: "invalid-target"
			} : ei(a.event.kind) ? i(a.event, u, r) : u?.event && !l(u.event, o.reference) ? {
				...c,
				status: "invalid-target"
			} : u?.event && !r.includes(u.event.kind) ? {
				...c,
				status: "unsupported-target-kind"
			} : {
				status: u?.status ?? "loading",
				event: u?.event ?? null,
				profile: u?.profile ?? null,
				relayHints: u?.relayHints ?? o.reference.relayHints
			};
		},
		retry: function() {
			let t = e.getTarget();
			if (!e.getShow() || !t || !p(t.event.kind)) return;
			let n = ee(t);
			n && u(n, !0);
		}
	};
}
async function rc(e, t = cr) {
	try {
		return (await t.getDeletedTargets([{
			targetAuthorPubkey: e.pubkey,
			targetEventId: e.id
		}])).get(e.pubkey)?.has(e.id) ?? !1;
	} catch {
		return !1;
	}
}
function ic(e = {}) {
	let t = e.repository ?? cr, n = e.fetchService ?? de;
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
				let o = await rc(e.event, t);
				return !r && o;
			})().catch(() => !1),
			cancel() {
				r = !0, i?.cancel();
			}
		};
	} };
}
function ac(e) {
	return e.cache?.resolutionQuality === "verified-root-only" || e.cache?.resolutionQuality === "verified-metadata";
}
var oc = /* @__PURE__ */ new Set([
	"missing-channel-root",
	"invalid-channel-root",
	"conflicting-channel-roots"
]);
function sc(e = {}) {
	let t = e.replyQuoteService ?? new g(), n = e.channelCoordinator ?? ar, r = e.verifyEventFn ?? ((e) => ds(e) && us(e)), i = e.lookupAuthorWriteRelaysFn ? (t, n) => e.lookupAuthorWriteRelaysFn(t) : (e, t) => s(t).lookup(e).then((e) => e.writeRelays);
	return { resolve: function(a) {
		let o = !1, s = /* @__PURE__ */ new Set(), c = null, l, u = new Promise((e) => {
			l = e;
		});
		return {
			promise: (async () => {
				a.onPhase?.("event-loading");
				let l = t.fetchReferencedEventTask(a.pointer.eventId, a.pointer.relayHints, a.rxNostr, a.relayConfig);
				s.add(l);
				let d = null, f = !1, p = a.pointer.authorHint ? i(a.pointer.authorHint, a.rxNostr).then((e) => {
					if (o || f || e.length === 0) return null;
					let n = new Set(ls.sanitizeExternalRelayUrls(a.pointer.relayHints)), r = ls.sanitizeExternalRelayUrls(e).filter((e) => !n.has(e));
					return r.length === 0 ? null : (d = t.fetchReferencedEventTask(a.pointer.eventId, [], a.rxNostr, a.relayConfig, 5e3, r), s.add(d), d);
				}).catch(() => null) : Promise.resolve(null), ee = await Promise.race([new Promise((e) => {
					let t = null, n = null, r = !a.pointer.authorHint, i = !1, c = (t, n) => {
						if (!i) {
							i = !0, f = !0;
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
					}), p.then((e) => {
						o || i || (e ? e.promise.then((e) => {
							o || (n = e, r = !0, e.status === "found" && d ? c(e, d) : u());
						}).catch(() => {
							o || (n = { status: "error" }, r = !0, u());
						}) : (r = !0, u()));
					});
				}), u.then(() => ({ state: "cancelled" }))]);
				if (ee.state === "cancelled") return { status: "cancelled" };
				let m = ee.result;
				if (o || m.status === "cancelled") return { status: "cancelled" };
				if (m.status === "not-found") return {
					status: "error",
					reason: "not-found"
				};
				if (m.status === "timeout") return {
					status: "error",
					reason: "timeout"
				};
				if (m.status === "error") return {
					status: "error",
					reason: "network"
				};
				let h = m.event, g = m.relayUrl;
				if (!r(h)) return {
					status: "error",
					reason: "invalid-event"
				};
				if (h.id !== a.pointer.eventId || a.pointer.authorHint && h.pubkey !== a.pointer.authorHint || a.pointer.kindHint !== null && h.kind !== a.pointer.kindHint) return {
					status: "error",
					reason: "mismatch"
				};
				let te = await rc(h, e.deletionRequestsRepository);
				if (o) return { status: "cancelled" };
				if (te) return {
					status: "error",
					reason: "deleted"
				};
				let ne = ls.sanitizeExternalRelayUrls([...g ? [g] : [], ...a.pointer.relayHints], { limit: ls.EXTERNAL_INPUT_RELAY_LIMIT }), re = ie(h), ae = dn(h, ne), oe = a.profileService && re ? a.profileService.fetchProfileRealtime(re, { additionalRelays: ae }).catch(() => null) : Promise.resolve(null), se = (e) => ({
					status: "error",
					reason: "channel-unavailable",
					event: h,
					relayHints: ne,
					authorProfile: e,
					...h.kind === 40 || h.kind === 42 ? { target: {
						event: h,
						relayHints: ne,
						fetchedRelayUrl: g,
						authorProfile: e,
						channelContext: null,
						channelCreatorPubkey: null,
						channelCreatorProfile: null,
						channelQuery: null,
						channelPictureCacheEligible: !1
					} } : {}
				}), ce = null, le = null, ue = null, de = !1;
				if (h.kind === 40 || h.kind === 42) {
					let e = h.kind === 42 ? F(h) : null, t = h.kind === 40 ? h.id : e?.channelEventId ?? null;
					if (!t || h.kind === 42 && e && e.issues.some((e) => oc.has(e))) return se(await oe);
					a.onPhase?.("channel-loading"), c = n.resolveInternal({
						eventId: t,
						relayHints: ls.sanitizeExternalRelayUrls([...e?.channelRelayHints ?? [], ...ne])
					}, a.rxNostr, a.relayConfig);
					let r = await c.cacheReady, i = await c.refresh;
					if (o) return { status: "cancelled" };
					let s = function(e, t) {
						return ac(t.snapshot) ? t.snapshot : e;
					}(r, i);
					if (!ac(s)) return se(await oe);
					ce = s.context, de = s.cache?.resolutionQuality === "verified-metadata", ue = s.cache?.creatorPubkey ?? null, le = {
						eventId: t,
						relayHints: [...s.cache?.relayHints ?? []]
					};
				}
				let et = null, tt = null;
				if (a.profileService) {
					if (a.onPhase?.("profile-loading"), [et, tt] = await Promise.all([oe, ue && ue !== h.pubkey ? a.profileService.fetchProfileRealtime(ue, { additionalRelays: le?.relayHints ?? [] }).catch(() => null) : Promise.resolve(null)]), o) return { status: "cancelled" };
					ue === h.pubkey && (tt = et);
				}
				return {
					status: "resolved",
					target: {
						event: h,
						relayHints: ne,
						fetchedRelayUrl: g,
						authorProfile: et,
						channelContext: ce,
						channelCreatorPubkey: ue,
						channelCreatorProfile: tt,
						channelQuery: le,
						channelPictureCacheEligible: de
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
var cc = v("<div class=\"post-preview-action-cell post-preview-zap-action-cell\"></div>"), lc = v("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell\"><div class=\"post-preview-reply-button-slot\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell\"><span class=\"reaction-compose-button\" hidden=\"\"></span></div> <!></div>"), uc = v("<!> <!> <!>", 1), dc = v("<div class=\"xmark-icon svg-icon svelte-19ui8fd\"></div>"), el = v("<!> <!>", 1), tl = v("<p class=\"svelte-19ui8fd\"> </p>"), nl = v("<span class=\"channel-creator svelte-19ui8fd\"> </span>"), rl = v("<span class=\"channel-relays svelte-19ui8fd\"> </span>"), il = v("<div class=\"channel-preview svelte-19ui8fd\"><!> <div class=\"channel-text svelte-19ui8fd\"><strong class=\"channel-name svelte-19ui8fd\"> </strong> <!> <!> <!></div></div>"), al = v("<span hidden=\"\" aria-hidden=\"true\" class=\"svelte-19ui8fd\"></span>"), ol = v("<span class=\"interaction-author svelte-19ui8fd\"><!> <span class=\"interaction-author-name svelte-19ui8fd\"> </span></span>"), sl = v("<div class=\"clear-input-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div>"), cl = v("<p class=\"profile-loading svelte-19ui8fd\" role=\"status\"> </p>"), ll = v("<section class=\"target-preview svelte-19ui8fd\"><div class=\"target-preview-body svelte-19ui8fd\"><!> <!></div> <!></section>"), ul = v("<div aria-live=\"polite\"><!> <!></div>"), dl = v("<p class=\"delete-failed svelte-19ui8fd\"> </p>"), eu = v("<section class=\"composer-target-repost-preview svelte-19ui8fd\"><!> <!></section>"), tu = v("<div class=\"composer-target-reaction-symbol favorite-icon svg-icon svelte-19ui8fd\" role=\"img\"></div>"), nu = v("<img alt=\"\" class=\"composer-target-reaction-emoji svelte-19ui8fd\" draggable=\"false\" decoding=\"async\"/>"), ru = v("<span class=\"composer-target-reaction-emoji-slot svelte-19ui8fd\" role=\"img\"><!></span>"), iu = v("<span class=\"composer-target-reaction-content svelte-19ui8fd\"> </span>"), au = v("<div class=\"composer-target-reaction-label svelte-19ui8fd\"><div class=\"composer-target-reaction-title svelte-19ui8fd\"><!> <!></div></div>"), ou = v("<div class=\"related-channel-row svelte-19ui8fd\"><span> </span> <strong> </strong></div>"), su = v("<p class=\"related-interaction-label svelte-19ui8fd\"> </p>"), cu = v("<!><!>", 1), lu = v("<p role=\"status\" class=\"svelte-19ui8fd\"> </p> <!>", 1), uu = v("<section class=\"composer-target-reaction-preview svelte-19ui8fd\"><!> <!> <!> <!></section>"), du = v("<div class=\"event-author svelte-19ui8fd\"><!> <span class=\"svelte-19ui8fd\"> </span> <span class=\"event-kind svelte-19ui8fd\"> </span></div>"), ed = v("<p class=\"interaction-label svelte-19ui8fd\"> </p>"), td = v("<section class=\"target-preview svelte-19ui8fd\"><div><!> <!> <!> <!> <!></div> <!> <!> <!></section>"), nd = v("<p class=\"unsupported-kind svelte-19ui8fd\"> </p>"), rd = v("<div class=\"composer-target-content svelte-19ui8fd\"><h2 class=\"svelte-19ui8fd\"> </h2> <label class=\"target-input-label svelte-19ui8fd\" for=\"composer-target-input\"> </label> <div class=\"composer-target-input-shell svelte-19ui8fd\"><input id=\"composer-target-input\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-19ui8fd\"/> <!></div> <!> <!>    <!> <!></div>"), id = v("<div class=\"delete-confirm-body svelte-19ui8fd\"><p class=\"delete-confirm-description svelte-19ui8fd\"> </p> <p class=\"delete-confirm-warning svelte-19ui8fd\"> </p></div>"), ad = v("<div> </div>"), od = v("<!> <!> <!> <!> <!> <!>", 1), sd = {
	hash: "svelte-19ui8fd",
	code: ".profile-loading.svelte-19ui8fd {margin:0;color:var(--text-muted);font-size:0.85rem;}.xmark-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.composer-target-dialog {max-width:560px;}\n\n    @media (max-width: 600px) {.composer-target-dialog {top:0;translate:-50%\n                max(\n                    calc(\n                        var(--mobile-dialog-viewport-top) +\n                            env(safe-area-inset-top, 0px) + 12px\n                    ),\n                    calc(var(--mobile-dialog-center-y) - 50%)\n                );width:calc(100% - 24px);max-height:calc(\n                var(--mobile-dialog-viewport-height) -\n                    env(safe-area-inset-top, 0px) -\n                    env(safe-area-inset-bottom, 0px) -\n                    24px\n            );}.composer-target-dialog .dialog-content {min-height:0;max-height:none;flex:1 1 auto;overflow-y:auto;}.composer-target-dialog .dialog-footer {flex:0 0 auto;}\n    }.composer-target-content.svelte-19ui8fd {display:grid;grid-template-columns:minmax(0, 1fr);gap:10px;width:100%;}h2.svelte-19ui8fd {margin:0;font-size:1.25rem;}.target-input-label.svelte-19ui8fd {font-weight:600;}.composer-target-input-shell.svelte-19ui8fd {position:relative;}input.svelte-19ui8fd {width:100%;min-height:50px;padding:8px 49px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;outline:none;}input.svelte-19ui8fd:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.composer-target-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);width:46px;height:46px;display:flex;align-items:center;justify-content:center;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.composer-target-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:focus-visible,\n    .ehagaki-app-root button.composer-target-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.composer-target-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.ehagaki-app-root button.composer-target-related-retry-button {height:auto;min-height:44px;padding:8px 12px;}.composer-target-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.clear-input-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-status.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .unsupported-kind.svelte-19ui8fd {margin:0;}.event-kind.svelte-19ui8fd,\n    .channel-creator.svelte-19ui8fd,\n    .channel-relays.svelte-19ui8fd {color:var(--text-muted);font-size:0.85rem;}.target-status.svelte-19ui8fd {display:grid;gap:8px;color:var(--text-muted);}.target-status.error.svelte-19ui8fd {color:var(--danger);}.composer-target-loading {justify-content:flex-start;padding:0;}.target-preview.svelte-19ui8fd {display:grid;min-width:0;border:1px solid var(--border-hr);background:var(--bg-input);}.target-preview .post-preview-footer {--post-history-preview-footer-surface: var(--bg-input);}.target-preview-body.svelte-19ui8fd {display:grid;min-width:0;gap:10px;padding:12px;}.composer-target-repost-preview.svelte-19ui8fd {min-width:0;}.interaction-label.svelte-19ui8fd {margin:0;font-weight:600;}.interaction-author.svelte-19ui8fd {display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--text);}.interaction-author-name.svelte-19ui8fd {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.interaction-author .composer-target-avatar {width:24px;height:24px;}.composer-target-repost-preview .post-history-repost-title > span {flex-shrink:0;white-space:nowrap;}.composer-target-repost-preview .post-history-repost-title > .interaction-author {flex-shrink:1;}.composer-target-reaction-preview.svelte-19ui8fd {min-width:0;}.composer-target-reaction-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {margin:0;}.composer-target-reaction-label.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.composer-target-reaction-title.svelte-19ui8fd {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.composer-target-reaction-title.svelte-19ui8fd > span:where(.svelte-19ui8fd) {flex-shrink:0;white-space:nowrap;}.composer-target-reaction-content.svelte-19ui8fd {min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;color:var(--text);font-size:1.15rem;line-height:1.2;}.composer-target-reaction-emoji-slot.svelte-19ui8fd {display:inline-flex;align-items:center;justify-content:center;max-width:88px;}.composer-target-reaction-emoji.svelte-19ui8fd {display:block;width:100%;height:100%;object-fit:contain;}.composer-target-reaction-title.svelte-19ui8fd > .interaction-author:where(.svelte-19ui8fd) {flex-shrink:1;}.composer-target-reaction-symbol.svelte-19ui8fd {flex-shrink:0;width:22px;height:22px;flex:0 0 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.related-channel-row.svelte-19ui8fd {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.related-interaction-label.svelte-19ui8fd {padding:4px 6px;color:var(--text-muted);}.event-author.svelte-19ui8fd {display:flex;align-items:center;gap:8px;min-width:0;}.event-author.svelte-19ui8fd > span:where(.svelte-19ui8fd):first-of-type {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.event-kind.svelte-19ui8fd {margin-inline-start:auto;white-space:nowrap;}.composer-target-avatar {width:36px;height:36px;flex:0 0 auto;}.composer-target-avatar-image,\n    .composer-target-avatar-fallback {width:100%;height:100%;border-radius:var(--radius);}.target-preview .event-content,\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}.target-preview .event-content-collapsed {max-height:calc(5 * 1.45em);overflow:hidden;}.channel-preview.svelte-19ui8fd {display:flex;gap:10px;padding-top:10px;border-top:1px solid var(--border-hr);}.target-preview-body.channel-first.svelte-19ui8fd .channel-preview:where(.svelte-19ui8fd) {padding-top:0;border-top:0;}.target-preview-body.channel-first.svelte-19ui8fd .event-author:where(.svelte-19ui8fd) {padding-top:10px;border-top:1px solid var(--border-hr);}.channel-preview .channel-picture {width:48px;height:48px;flex:0 0 auto;object-fit:cover;}.channel-text.svelte-19ui8fd {display:grid;gap:4px;min-width:0;}.channel-name.svelte-19ui8fd {display:-webkit-box;min-width:0;overflow:hidden;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;}.channel-creator.svelte-19ui8fd {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.channel-relays.svelte-19ui8fd {white-space:pre-wrap;overflow-wrap:anywhere;}.delete-failed.svelte-19ui8fd {margin:0;color:var(--danger);}.delete-confirm-body.svelte-19ui8fd {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-19ui8fd,\n    .delete-confirm-warning.svelte-19ui8fd {margin:0;line-height:1.5;}.delete-confirm-warning.svelte-19ui8fd {color:var(--text-light);font-size:0.875rem;}"
};
function cd(r, i) {
	ni(i, !0), oi(r, sd);
	let a = () => aa(ct, "$_", l), s = () => aa(it, "$locale", l), [l, d] = ra(), g = (e, t = _) => {
		let n = j(() => t().eventId === T(X)?.eventId);
		var r = k(), i = D(r), o = (e) => {
			let n = j(() => a()("common.showActions"));
			{
				let r = (e) => {
					{
						let n = j(() => tm.copyState[t().eventId] === "failed"), r = j(() => !R() && co(t()) !== null), i = j(() => T(om) === "sending"), o = j(() => !R() && no(t(), L())), s = j(() => T(G) === "sending"), l = j(() => T(rm) ? a()("postHistory.openInExternalClient", { values: { client: T(rm) } }) : a()("postHistory.openInExternalClientFallback")), u = j(() => !R() && ud() && nn(t().kind) ? () => void uf(t()) : void 0);
						ca(e, {
							order: "standard",
							get kind() {
								return t().kind;
							},
							get copyFailed() {
								return T(n);
							},
							get showBroadcast() {
								return T(r);
							},
							get broadcastSending() {
								return T(i);
							},
							get showDelete() {
								return T(o);
							},
							showDeleteSeparator: !0,
							get deletionSending() {
								return T(s);
							},
							onCopyPointerDown: (e) => tm.captureCopyPointerPosition(t(), e),
							onCopyNevent: (e) => void tm.handleCopyNevent(t(), e),
							get externalClientLabel() {
								return T(l);
							},
							onOpenExternalClient: () => function(e) {
								let t = c(e, T(nm), rn.value);
								t && window.open(t, "_blank", "noopener,noreferrer");
							}(t()),
							onShowRawJson: () => function(e) {
								W.closeAllPostItemMenus(), P(am, e, !0), P(im, !0);
							}(t().rawEvent),
							get onRepost() {
								return T(u);
							},
							get repostPending() {
								return dd();
							},
							onBroadcastPointerDown: (e) => function(e, t) {
								P(eh, {
									eventId: e.eventId,
									...rr(t.clientX, t.clientY)
								}, !0);
							}(t(), e),
							onBroadcastPost: (e) => void ov(t(), e),
							onOpenDeleteConfirm: () => function(e) {
								no(e, L()) && W.openDeleteConfirm(e);
							}(t())
						});
					}
				}, i = j(() => W.isPostMenuOpen(t().eventId)), o = j(() => cn(t().postedAt, s()));
				so(e, {
					get open() {
						return T(i);
					},
					onOpenChange: (e) => function(e, t) {
						t && W.closeAllPostItemMenus(), W.setPostMenuOpen(e, t);
					}(t().eventId, e),
					get triggerAriaLabel() {
						return T(n);
					},
					get tooltipContent() {
						return T(n);
					},
					enableTooltip: !0,
					get timestamp() {
						return T(o);
					},
					items: r,
					$$slots: { items: !0 }
				});
			}
		};
		S(i, (e) => {
			(T(n) || t().eventId && t().eventId === T(J)?.event?.id) && e(o);
		}), y(e, r);
	}, ie = (e, t = _, n = _) => {
		g(e, t);
	}, de = (e, t = _) => {
		let n = j(() => o_.getReadModel(t().eventId));
		var r = k(), i = D(r), o = (e) => {
			{
				let r = j(() => T(K) === t().eventId), i = j(() => T(K) === t().eventId ? a()("postHistory.hideReactions") : a()("postHistory.showReactionsWithCount", { values: { count: T(n).totalCount } }));
				cs(e, {
					get count() {
						return T(n).totalCount;
					},
					get expanded() {
						return T(r);
					},
					get ariaLabel() {
						return T(i);
					},
					onToggle: () => P(K, T(K) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		S(i, (e) => {
			T(n) && T(n).totalCount > 0 && e(o);
		}), y(e, r);
	}, dn = (e, t = _) => {
		let n = j(() => o_.getReadModel(t().eventId));
		var r = k(), i = D(r), a = (e) => {
			ro(e, {
				get readModel() {
					return T(n);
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
		S(i, (e) => {
			T(n) && T(n).totalCount > 0 && T(K) === t().eventId && e(a);
		}), y(e, r);
	}, ar = (e, t = _) => {
		let n = j(() => a_.getReadModel(t().eventId));
		var r = k(), i = D(r), a = (e) => {
			{
				let r = j(() => T(th) === t().eventId);
				os(e, {
					get totalMsat() {
						return T(n).totalMsat;
					},
					get count() {
						return T(n).count;
					},
					get expanded() {
						return T(r);
					},
					onToggle: () => P(th, T(th) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		S(i, (e) => {
			T(n) && e(a);
		}), y(e, r);
	}, cr = (e, t = _) => {
		let n = j(() => a_.getReadModel(t().eventId));
		var r = k(), i = D(r), a = (e) => {
			es(e, {
				get readModel() {
					return T(n);
				},
				get rxNostr() {
					return F();
				}
			});
		};
		S(i, (e) => {
			T(n) && T(th) === t().eventId && e(a);
		}), y(e, r);
	}, ur = (e) => {
		eo(e, {
			type: "channel",
			onClick: () => $("channel")
		});
	}, dr = (e) => {
		{
			let t = j(() => !us());
			eo(e, {
				type: "mention",
				get disabled() {
					return T(t);
				},
				onClick: ev
			});
		}
	}, ei = (e) => {
		var t = lc(), n = O(t), r = O(n), i = O(r);
		dr(i), b(r), b(n);
		var a = C(n, 6), o = (e) => {
			var t = cc();
			y(e, t);
		};
		S(a, (e) => {
			T(rf) && e(o);
		}), b(t), y(e, t);
	}, v = (e) => {
		var t = k(), n = D(t), r = (e) => {
			var t = uc(), n = D(t);
			{
				let e = (e) => {
					{
						let t = (e) => {
							de(e, () => T(X));
						}, n = j(() => R() ? void 0 : () => $("reaction")), r = j(() => a_.getReadModel(T(X).eventId) ? ar : void 0), i = j(() => !R() && T(nh).includes("reply") ? () => $("reply") : void 0), a = j(() => !R() && T(nh).includes("quote") ? () => {
							$("quote");
						} : void 0);
						to(e, {
							get post() {
								return T(X);
							},
							get onReactionPost() {
								return T(n);
							},
							get onZapPost() {
								return T(rf);
							},
							get zapExtras() {
								return T(r);
							},
							get onReplyPost() {
								return T(i);
							},
							get onQuotePost() {
								return T(a);
							},
							reactionExtras: t,
							$$slots: { reactionExtras: !0 }
						});
					}
				}, t = (e) => {
					g(e, () => T(X));
				}, r = j(() => or(T(X).postedAt));
				ee(n, {
					get formattedDate() {
						return T(r);
					},
					actions: e,
					trailing: t,
					$$slots: {
						actions: !0,
						trailing: !0
					}
				});
			}
			var r = C(n, 2);
			dn(r, () => T(X));
			var i = C(r, 2);
			cr(i, () => T(X)), y(e, t);
		};
		S(n, (e) => {
			T(X) && e(r);
		}), y(e, t);
	}, ls = A(i, "initialInput", 3, ""), us = A(i, "canApplyMention", 3, !0), ds = A(i, "inboundInteractionSave", 3, null), F = A(i, "rxNostr", 3, void 0), I = A(i, "relayConfig", 3, null), rc = A(i, "profileService", 3, void 0), ac = A(i, "resolver", 19, sc), oc = A(i, "deletionChecker", 19, ic), cd = A(i, "relatedResolver", 3, void 0), ld = A(i, "quoteResolver", 3, void 0), L = A(i, "pubkeyHex", 3, null), R = A(i, "readOnly", 3, !1), ud = A(i, "onRepostPost", 3, void 0), dd = A(i, "repostPending", 3, !1), ef = A(i, "onRetryRepostSave", 3, void 0), tf = A(i, "repostSaveFailure", 3, null), nf = A(i, "onZapPost", 3, void 0), rf = j(() => R() ? void 0 : nf()), z = N(null), af = N(!1), of = ce({
		getTarget: () => i.show ? T(z) : null,
		getProfileService: () => rc()
	}), sf, cf = N(null), lf = 0;
	sa(() => (i.show, L(), lf++, P(cf, null), () => sf?.invalidateScope("composer-repost"))), oa(() => sf?.reset());
	async function uf(e) {
		if (!ud() || dd()) return;
		P(cf, null);
		let t = lf, n = e.eventId, r = await ud()(e, (e, t) => (sf ??= an({
			getShow: () => i.show,
			getRxNostr: () => F(),
			getRelayConfig: () => I()
		})).prepareRepostTarget({
			relationKind: "repost",
			scopeKey: "composer-repost",
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t
		}, e));
		i.show && t === lf && rv(n) && P(cf, r, !0);
	}
	let df = N(""), ep = N(null), tp = N(null), B = N("empty"), V = N(null), H = N(null), np = N(null), rp = N(null), ip = N(0), U = 0, ap = /* @__PURE__ */ new Set(), op, sp = null, cp = null, lp = N(li([])), up = N(-1), dp = N(!1), em = N(null), W = ss(), tm = uo(), nm = j(() => ({
		client: er.externalNostrClient,
		customUrlTemplate: er.externalNostrClientCustomUrl
	})), rm = j(() => o(T(nm))), im = N(!1), am = N(null), om = N(void 0), G = N(void 0), sm = N(!1), cm = N(0), lm = N(0), um = N("postHistory.broadcastSent"), dm, eh = N(void 0), K = N(null), th = N(null), nh = j(() => T(H) ? re(T(H).event.kind, [1, 1111].includes(T(H).event.kind) || !!T(H).channelQuery) : []), q = j(() => T(H)?.event ?? T(np)), rh = j(() => T(z) ?? (i.onApplyMention && T(H)?.event.kind === 0 ? {
		pubkey: T(H).event.pubkey,
		relayHints: T(H).relayHints
	} : null)), ih = j(() => T(rh) ? e(T(rh).pubkey, se.getReactiveEntry(T(rh).pubkey)?.profile ?? T(H)?.authorProfile) : ""), ah = nc({
		getShow: () => i.show,
		getTarget: () => T(H),
		getRxNostr: () => F(),
		getRelayConfig: () => I(),
		getPubkey: () => L(),
		resolver: ia(() => cd())
	}), J = j(() => ah.getPreview()), Y = j(() => T(H) && [6, 16].includes(T(H).event.kind) ? T(J) : null), oh = j(() => T(J)?.status === "resolved" && T(J).event ? le(T(J).event, T(J).relayHints) : null), sh = j(() => T(J)?.status === "resolved" && T(J).event?.kind === 42 ? [le(T(J).event, T(J).relayHints)] : []), ch = ts({
		getShow: () => i.show,
		getPosts: () => T(sh),
		getRxNostr: () => F(),
		getRelayConfig: () => I(),
		getIsSearchMode: () => !1
	}), lh = j(() => T(sh)[0] ? ch.getChannelText(T(sh)[0], a()) : null), uh = j(() => T(H) ? tr(T(H).event) : null), dh = j(() => T(J)?.event ? p(T(J).event.kind) ? rt(T(J).event) : m(T(J).event) : null), eg = j(() => T(H) ? [
		0,
		6,
		7,
		16,
		40,
		9735
	].includes(T(H).event.kind) ? T(J)?.status === "resolved" && T(J).event && !p(T(J).event.kind) ? [{
		event: T(J).event,
		relayHints: T(J).relayHints
	}] : [] : [{
		event: T(H).event,
		relayHints: T(H).relayHints
	}] : []), tg = nr({
		getShow: () => i.show,
		getSourceEvents: () => T(eg),
		getRxNostr: () => F(),
		getRelayConfig: () => I(),
		getOwner: () => L(),
		resolver: ia(() => ld())
	});
	function ng(e) {
		return tg.getQuotePreviews(e).length > 0;
	}
	function rg(e, t) {
		return tc({
			ownerPubkey: L(),
			structure: e,
			relayHints: t,
			rxNostr: F(),
			relayConfig: I()
		});
	}
	function ig(e) {
		return e === 6 ? "repost.entry" : e === 16 ? "composerTarget.genericRepost" : "composerTarget.reaction";
	}
	let ag = j(() => T(J)?.status === "loading" ? "composerTarget.relatedLoading" : T(J)?.status === "deleted" ? "composerTarget.relatedDeleted" : T(J)?.status === "unsupported-reference" || T(J)?.status === "unsupported-target-kind" ? "composerTarget.relatedUnsupported" : T(J)?.status === "invalid-reference" || T(J)?.status === "invalid-target" || T(J)?.status === "outer-target-kind-mismatch" ? "composerTarget.relatedInvalid" : "composerTarget.relatedMissing"), og = j(() => T(q) ? T(q).created_at * 1e3 : 0), X = j(() => T(H) ? nv(T(H)) : null), sg = j(() => T(H)?.authorProfile ?? T(rp)), cg = j(() => {
		let e = T(q)?.pubkey;
		return e ? T(sg)?.displayName?.trim() || T(sg)?.name?.trim() || ue(e) : "";
	}), lg = j(() => {
		var e;
		if (T(z) && !T(H)) return of.model;
		if (!T(q) || !h(T(q).kind)) return null;
		let t = T(q).kind === 40 ? T(H)?.channelContext : null;
		return (e = t ? u(T(q), t, T(H)?.channelPictureCacheEligible ?? !1) : at({
			kind: T(q).kind,
			eventId: T(q).id,
			sourceContent: T(q).content,
			tags: T(q).tags
		})).metadata ? {
			...e,
			metadata: e.metadata
		} : null;
	}), ug = j(() => {
		if (T(lg)) return T(lg).metadata.about;
		if (!T(q) || p(T(q).kind)) return "";
		let e = ut(T(q).content, T(q).tags);
		return T(q) === T(H)?.event ? lt({
			content: e,
			tags: T(q).tags
		}) : e;
	}), dg = j(() => un(T(ug))), e_ = j(() => T(q)?.id ?? T(z)?.pubkey ?? ""), t_ = j(() => T(e_) && T(ug) ? [{
		eventId: T(e_),
		content: T(dg).content,
		forceCollapsible: T(dg).exceedsRenderLimit
	}] : []), n_ = oo({
		getShow: () => i.show,
		getPosts: () => T(t_),
		getContainer: () => T(tp)
	}), r_ = et({
		getShow: () => i.show,
		getRxNostr: () => F()
	}), i_ = j(() => {
		let e = T(H) && st(T(H).event.kind) ? [{
			eventId: T(H).event.id,
			relayHints: [...T(H).relayHints],
			targetAuthorPubkey: T(H).event.pubkey,
			targetKind: T(H).event.kind
		}] : [];
		return T(J)?.status === "resolved" && T(J).event && st(T(J).event.kind) && e.push({
			eventId: T(J).event.id,
			relayHints: [...T(J).relayHints],
			targetAuthorPubkey: T(J).event.pubkey,
			targetKind: T(J).event.kind
		}), e;
	}), a_ = is({
		getShow: () => i.show,
		getOwnerPubkey: () => L(),
		getTargets: () => [T(X), T(oh)].filter((e) => !!e),
		getRxNostr: () => F()
	}), o_ = rs({
		getShow: () => i.show,
		getPubkeyHex: () => L(),
		getRxNostr: () => F(),
		getRelayConfig: () => I(),
		getTargets: () => T(i_),
		profileSync: r_,
		source: "composer-target-display"
	}), s_ = j(() => T(H) && st(T(H).event.kind) ? o_.getReadModel(T(H).event.id) : null), Z = j(() => {
		if (T(H)?.event.kind !== 7) return null;
		let { event: e } = T(H);
		return da([{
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
	let l_ = j(() => !!T(H) && T(K) === T(H).event.id), u_ = null;
	sa(() => {
		let e = i.show && T(H) && st(T(H).event.kind) ? T(H).event.id : null;
		e !== u_ && (u_ = e, P(K, null), r_.reset());
	});
	function d_() {
		T(H) && T(s_)?.totalCount && P(K, T(l_) ? null : T(H).event.id, !0);
	}
	function e1(e) {
		return T(l_) ? a()("postHistory.hideReactions") : a()("postHistory.showReactionsWithCount", { values: { count: e } });
	}
	let t1 = n_.previewRef, n1 = j(() => T(t_)[0]), r1 = j(() => T(n1) ? n_.isPostExpanded(T(n1)) : !1), i1 = j(() => T(r1) ? T(ug) : T(dg).content), a1 = j(() => T(q) && p(T(q).kind) ? rt(T(q)) : T(lg) ? T(lg) : at({
		sourceContent: T(ug),
		kind: T(q)?.kind,
		tags: T(q)?.tags ?? [],
		eventId: T(q)?.id
	})), o1 = j(() => T(lg) || T(i1) === T(ug) ? T(a1) : at({
		sourceContent: T(ug),
		kind: T(q)?.kind,
		eventId: T(q)?.id,
		displayContent: T(a1).hasRenderableText ? T(i1) : "",
		tags: T(q)?.tags ?? [],
		media: T(a1).media
	})), s1 = j(() => {
		let e = new Set(T(o1).previewContent.emojiUrls);
		for (let t of T(dh)?.previewContent.emojiUrls ?? []) e.add(t);
		for (let t of tg.getEmojiUrls()) e.add(t);
		if (T(K)) for (let t of o_.getReadModel(T(K))?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		return [...e];
	}), c1 = j(() => T(a1).hasRenderableText), l1 = j(() => !!T(n1) && T(c1) && n_.shouldCollapsePost(T(n1))), u1 = j(() => T(e_) ? `composer-target-preview-content-${T(e_)}` : ""), d1 = j(() => {
		let e = T(H)?.channelContext?.about;
		return e ? ln(ec(e), 200) : "";
	}), e0 = j(() => {
		let e = T(H)?.channelContext;
		return e ? e.name?.trim() || `ID: ${ae(e.eventId, 12, 8)}` : "";
	}), t0 = j(() => {
		let e = T(H)?.channelCreatorPubkey;
		return e ? T(H)?.channelCreatorProfile?.displayName?.trim() || T(H)?.channelCreatorProfile?.name?.trim() || ue(e) : "";
	}), n0 = j(function() {
		return T(B) === "parsing" ? a()("composerTarget.parsing") : T(B) === "debouncing" || T(B) === "event-loading" ? a()("composerTarget.checking") : T(B) === "channel-loading" ? a()("composerTarget.channelLoading") : T(B) === "profile-loading" ? a()("composerTarget.profileLoading") : T(V) ? T(V) === "unsupported" ? a()("composerTarget.unsupportedFormat") : T(V) === "secret-key" ? a()("composerTarget.secretKey") : T(V) === "invalid" ? a()("composerTarget.invalidFormat") : T(V) === "not-found" ? a()("composerTarget.notFound") : T(V) === "timeout" ? a()("composerTarget.timeout") : T(V) === "mismatch" ? a()("composerTarget.mismatch") : T(V) === "deleted" ? a()("composerTarget.deleted") : T(V) === "channel-unavailable" ? a()("composerTarget.channelUnavailable") : a()("composerTarget.fetchFailed") : "";
	}), r0 = j(() => T(V) === "not-found" || T(V) === "timeout" || T(V) === "network" || T(V) === "channel-unavailable" || T(V) === "nostr-not-ready"), i0 = j(() => T(B) === "debouncing" || T(B) === "event-loading" || T(B) === "channel-loading" || T(B) === "profile-loading"), Q = lr({
		getShow: () => i.show && T(s1).length > 0,
		getEmojiUrls: () => T(s1),
		onStateChanged: () => n_.remeasure()
	});
	function a0() {
		op !== void 0 && (clearTimeout(op), op = void 0), sp?.cancel(), sp = null, cp?.cancel(), cp = null;
	}
	function o0() {
		dm !== void 0 && (clearTimeout(dm), dm = void 0), P(sm, !1), P(eh, void 0);
	}
	function s0() {
		sf?.reset(), sf = void 0, lf++, P(cf, null), W.reset(), tm.resetState(), P(im, !1), P(am, null), P(om, void 0), P(G, void 0), o0();
	}
	function c0() {
		U += 1, a0(), P(df, ""), P(B, "empty"), P(V, null), P(H, null), P(z, null), P(np, null), P(rp, null), P(ip, 0), P(K, null), r_.reset(), s0(), Q.resetState(), P(lp, [], !0), P(up, -1), P(dp, !1), P(em, null);
	}
	async function l0(e, t) {
		if (!F()) {
			U === t && (P(B, "error"), P(V, "nostr-not-ready"));
			return;
		}
		sp = ac().resolve({
			pointer: e,
			rxNostr: F(),
			relayConfig: I(),
			profileService: rc(),
			onPhase: (e) => {
				U === t && P(B, e, !0);
			}
		});
		let n = await sp.promise;
		U === t && n.status !== "cancelled" && (sp = null, n.status === "resolved" ? (P(H, n.target, !0), n.target.event.kind === 0 && P(z, {
			pubkey: n.target.event.pubkey,
			relayHints: n.target.relayHints
		}), P(np, null), P(rp, null), P(B, "ready"), P(V, null), u0(n.target, t)) : (P(H, n.target ?? null, !0), P(np, T(H) ? null : n.event ?? null, !0), P(rp, T(H) ? null : n.authorProfile ?? null, !0), P(B, "error"), P(V, n.reason, !0), n.target && u0(n.target, t)));
	}
	async function u0(e, t) {
		if (!F()) return;
		let n = oc().check({
			event: e.event,
			relayHints: e.relayHints,
			rxNostr: F(),
			relayConfig: I()
		});
		cp = n;
		let r = await n.promise;
		cp === n && U === t && (cp = null, r && (s0(), P(H, null), T(z) || (P(B, "error"), P(V, "deleted"))));
	}
	function d0() {
		P(ip, T(ip) + 1);
	}
	function ev() {
		T(rh) && us() && i.onApplyMention?.({
			...T(rh),
			label: T(ih)
		}) && sv();
	}
	async function $(e) {
		if (R() || !T(H)) return !1;
		let t = T(H), n = U, r = await i.onApply(e, {
			source: "manual",
			kind: T(H).event.kind,
			eventId: T(H).event.id,
			relayHints: [...T(H).fetchedRelayUrl ? [T(H).fetchedRelayUrl] : [], ...T(H).relayHints],
			authorPubkey: T(H).event.pubkey,
			event: T(H).event,
			channelQuery: T(H).channelQuery,
			isCurrent: () => i.show && U === n && T(H) === t
		});
		return r && i.show && T(H) === t && U === n && sv(), r;
	}
	async function tv(e, t) {
		if (R()) return !1;
		let n = U, r = T(H), a = await i.onApply(e, {
			...ir(t),
			source: "manual",
			relayHints: [
				...t.fetchedRelays ?? [],
				...t.acceptedRelays,
				...t.relayHints
			],
			isCurrent: () => i.show && U === n && T(H) === r
		});
		return a && i.show && U === n && T(H) === r && sv(), a;
	}
	sa(() => {
		let e = ds();
		i.show && e?.revision && o_.refreshCachedReactions(e.parentEventIds).catch(() => void 0);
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
		return T(H)?.event.id === e || ap.has(e) || T(J)?.event?.id === e;
	}
	function iv(e, t) {
		if (T(eh)?.eventId === e.eventId) return {
			x: T(eh).x,
			y: T(eh).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return rr(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function av(e, t) {
		o0(), P(cm, e.x, !0), P(lm, e.y, !0), P(um, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), P(sm, !0), dm = setTimeout(() => {
			P(sm, !1), dm = void 0;
		}, 1800);
	}
	async function ov(e, t) {
		if (T(om) === "sending") return;
		let n = U, r = e.eventId, i = iv(e, t);
		P(om, "sending");
		let a = await ao.broadcast({
			post: e,
			rxNostr: F()
		});
		U === n && (P(om, void 0), rv(r) && av(i, a));
	}
	function sv() {
		c0(), i.onClose();
	}
	function cv() {
		T(df).trim().length !== 0 && (P(df, ""), T(ep)?.focus({ preventScroll: !0 }));
	}
	function lv(e) {
		P(lp, e.mediaList, !0), P(up, e.index, !0), P(em, e.focusOrigin, !0), P(dp, !0);
	}
	sa(() => {
		let e = ls();
		i.show && ia(() => P(df, e, !0));
	}), sa(() => {
		i.show || c0();
	}), sa(() => {
		if (!i.show) return;
		let e = T(df);
		T(ip);
		let n = ++U;
		ap.clear(), a0(), s0(), P(H, null), P(z, null), P(np, null), P(rp, null), P(V, null), P(B, "parsing");
		let r = t(e);
		if (r.status === "empty") {
			P(B, "empty");
			return;
		}
		if (r.status === "unsupported") {
			P(B, "error"), P(V, "unsupported");
			return;
		}
		if (r.status === "profile") {
			if (!i.onApplyMention) {
				P(B, "error"), P(V, "unsupported");
				return;
			}
			P(z, r.profile), P(B, "ready");
			return;
		}
		if (r.status === "secret-key") {
			P(B, "error"), P(V, "secret-key");
			return;
		}
		if (r.status === "invalid") {
			P(B, "error"), P(V, "invalid");
			return;
		}
		let a = r.pointer;
		return P(B, "debouncing"), op = setTimeout(() => {
			op = void 0, l0(a, n);
		}, 250), () => {
			op !== void 0 && (clearTimeout(op), op = void 0);
		};
	}), sa(() => {
		let e = of.sourceEventId, t = F();
		if (!i.show || !T(z) || !e || !t || ia(() => T(H)?.event.id === e)) return;
		let { pubkey: n, relayHints: r } = T(z), a = U, o = ia(() => ac().resolve({
			pointer: {
				format: "nevent",
				eventId: e,
				authorHint: n,
				kindHint: 0,
				relayHints: [...of.sourceRelay ? [of.sourceRelay] : [], ...r]
			},
			rxNostr: t,
			relayConfig: I(),
			profileService: rc()
		}));
		return P(af, !0), o.promise.catch(() => null).then((e) => {
			U === a && e?.status !== "cancelled" && (P(af, !1), e?.status === "resolved" && (T(H) && T(H).event.created_at >= e.target.event.created_at || (T(H) && ap.add(T(H).event.id), P(H, e.target, !0), u0(e.target, a))));
		}), () => {
			o.cancel(), P(af, !1);
		};
	}), oa(() => {
		U += 1, a0(), o0(), tm.resetState(), r_.dispose();
	});
	var uv = od(), dv = D(uv);
	{
		let e = (e) => {
			var t = el(), n = D(t);
			io(n, {
				get result() {
					return T(cf);
				},
				get saveFailure() {
					return tf();
				},
				get pending() {
					return dd();
				},
				get onRetrySave() {
					return ef();
				}
			});
			var r = C(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = j(() => a()("global.close"));
						nt(e, ui(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return T(t);
							},
							children: (e, t) => {
								var n = dc();
								E((e) => M(n, "aria-label", e), [() => a()("global.close")]), y(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				ai(r, () => sn, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			y(e, t);
		}, t = j(() => a()("composerTarget.title")), r = j(() => a()("composerTarget.description"));
		ti(dv, {
			get open() {
				return i.show;
			},
			onOpenChange: (e) => !e && sv(),
			get title() {
				return T(t);
			},
			get description() {
				return T(r);
			},
			contentClass: "composer-target-dialog",
			footerVariant: "close-button",
			onOpenAutoFocus: function(e) {
				e.preventDefault(), T(ep)?.focus({ preventScroll: !0 });
			},
			onInteractOutside: function(e, t) {
				t instanceof Element && t.closest(".ehagaki-pswp") !== null && e.preventDefault();
			},
			onEscapeKeydown: function(e) {
				T(dp) && e.preventDefault();
			},
			footer: e,
			children: (e, t) => {
				var r = rd();
				{
					let e = (e) => {
						var t = il(), n = O(t), r = (e) => {
							en(e, {
								get eventId() {
									return T(H).channelContext.eventId;
								},
								get pictureUrl() {
									return T(H).channelContext.picture;
								},
								get cacheEligible() {
									return T(H).channelPictureCacheEligible;
								},
								alt: "",
								className: "channel-picture"
							});
						};
						S(n, (e) => {
							T(H)?.channelContext?.picture && e(r);
						});
						var i = C(n, 2), o = O(i), s = w(o, !0), c = C(o, 2), l = (e) => {
							var t = tl(), n = w(t, !0);
							E(() => x(n, T(d1))), y(e, t);
						};
						S(c, (e) => {
							T(d1) && e(l);
						});
						var u = C(c, 2), d = (e) => {
							var t = nl(), n = w(t);
							E((e) => {
								M(t, "title", T(t0)), x(n, `${e ?? ""}: ${T(t0) ?? ""}`);
							}, [() => a()("composerTarget.creator")]), y(e, t);
						};
						S(u, (e) => {
							T(t0) && e(d);
						});
						var f = C(u, 2), p = (e) => {
							var t = rl(), n = w(t, !0);
							E((e) => x(n, e), [() => T(H).channelContext.channelRelays.join("\n")]), y(e, t);
						};
						S(f, (e) => {
							T(H)?.channelContext?.channelRelays?.length && e(p);
						}), b(i), b(t), E(() => {
							M(o, "title", T(e0)), x(s, T(e0));
						}), y(e, t);
					}, t = (e, t = _) => {
						{
							let n = j(() => tg.getQuotePreviews(t()));
							oe(e, {
								get previews() {
									return T(n);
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
					}, at = (e, n = _) => {
						t(e, () => n().eventId);
					}, st = (e) => {
						var n = k(), r = D(n), i = (e) => {
							t(e, () => T(J).event.id);
						};
						S(r, (e) => {
							T(J)?.event && e(i);
						}), y(e, n);
					}, ct = (e) => {
						var n = k(), r = D(n), i = (e) => {
							t(e, () => T(H).event.id);
						};
						S(r, (e) => {
							T(H) && e(i);
						}), y(e, n);
					}, lt = (e) => {
						{
							let t = (e) => {
								var t = k(), n = D(t), r = (e) => {
									var t = el(), n = D(t), r = (e) => {
										var t = al();
										E(() => M(t, "id", T(u1))), y(e, t);
									};
									S(n, (e) => {
										T(o1).hasRenderableText || e(r);
									});
									var i = C(n, 2);
									lo(i, {
										get expanded() {
											return T(r1);
										},
										get controls() {
											return T(u1);
										},
										onToggle: () => n_.togglePostExpanded(T(n1).eventId)
									}), y(e, t);
								};
								S(n, (e) => {
									T(n1) && T(l1) && e(r);
								}), y(e, t);
							}, n = j(() => T(q) ? tc({
								ownerPubkey: L(),
								structure: T(q),
								relayHints: T(H)?.relayHints,
								rxNostr: F(),
								relayConfig: I()
							}) : void 0), r = j(() => T(o1).hasRenderableText && !T(r1) && T(l1)), i = j(() => T(H) && T(q) === T(H).event && ng(T(H).event.id) ? ct : void 0);
							ot(e, {
								get model() {
									return T(o1);
								},
								get loadSensitiveBody() {
									return T(n);
								},
								get contentWarningEventId() {
									return T(e_);
								},
								density: "dialog",
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								get previewContentId() {
									return T(u1);
								},
								contentClass: "event-content",
								collapsedContentClass: "event-content-collapsed",
								get renderWhenEmpty() {
									return T(l1);
								},
								get isTextCollapsed() {
									return T(r);
								},
								get previewCollapseAction() {
									return t1;
								},
								get previewCollapseEventId() {
									return T(e_);
								},
								onImageOpen: lv,
								get afterContentAndMedia() {
									return T(i);
								},
								betweenContentAndMedia: t,
								$$slots: { betweenContentAndMedia: !0 }
							});
						}
					}, ut = (e) => {
						var t = ol(), n = O(t);
						{
							let e = j(() => T(q)?.pubkey ?? ""), t = j(() => T(sg)?.displayName), r = j(() => T(sg)?.name), i = j(() => T(sg)?.picture ?? "");
							ne(n, {
								get pubkeyHex() {
									return T(e);
								},
								get displayName() {
									return T(t);
								},
								get name() {
									return T(r);
								},
								get src() {
									return T(i);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var r = C(n, 2), i = w(r, !0);
						b(t), E(() => x(i, T(cg))), y(e, t);
					};
					var i = O(r), o = w(i, !0), s = C(i, 2), c = w(s, !0), l = C(s, 2), u = O(l);
					di(u), ea(u, (e) => P(ep, e), () => T(ep));
					var d = C(u, 2), f = (e) => {
						{
							let t = j(() => a()("composerTarget.clearInput"));
							nt(e, {
								type: "button",
								className: "composer-target-clear-button",
								variant: "default",
								shape: "square",
								contentLayout: "icon",
								get ariaLabel() {
									return T(t);
								},
								onClick: cv,
								get onmousedown() {
									return dt;
								},
								get ontouchstart() {
									return dt;
								},
								children: (e, t) => {
									var n = sl();
									y(e, n);
								},
								$$slots: { default: !0 }
							});
						}
					}, p = j(() => T(df).trim().length > 0);
					S(d, (e) => {
						T(p) && e(f);
					}), b(l);
					var m = C(l, 2), h = (e) => {
						var t = ll(), n = O(t), r = O(n);
						lt(r);
						var i = C(r, 2), o = (e) => {
							var t = cl(), n = w(t, !0);
							E((e) => x(n, e), [() => a()("composerTarget.profileLoading")]), y(e, t);
						};
						S(i, (e) => {
							(of.loading || T(af)) && e(o);
						}), b(n);
						var s = C(n, 2), c = (e) => {
							ee(e, {
								formattedDate: "",
								get actions() {
									return ei;
								}
							});
						};
						S(s, (e) => {
							R() || e(c);
						}), b(t), ea(t, (e) => P(tp, e), () => T(tp)), E((e) => M(t, "aria-label", e), [() => a()("composerTarget.preview")]), y(e, t);
					};
					S(m, (e) => {
						T(z) && !T(q) && e(h);
					});
					var re = C(m, 2), ae = (e) => {
						var t = ul();
						let n;
						var r = O(t), i = (e) => {
							tn(e, {
								showLoader: !0,
								get text() {
									return T(n0);
								},
								customClass: "composer-target-loading"
							});
						}, o = (e) => {
							var t = tl(), n = w(t, !0);
							E(() => x(n, T(n0))), y(e, t);
						};
						S(r, (e) => {
							T(i0) ? e(i) : e(o, -1);
						});
						var s = C(r, 2), c = (e) => {
							nt(e, {
								onClick: d0,
								children: (e, t) => {
									si();
									var n = ci();
									E((e) => x(n, e), [() => a()("postHistory.contextRetry")]), y(e, n);
								},
								$$slots: { default: !0 }
							});
						};
						S(s, (e) => {
							T(r0) && e(c);
						}), b(t), E(() => n = ri(t, 1, "target-status svelte-19ui8fd", null, n, { error: T(B) === "error" })), y(e, t);
					};
					S(re, (e) => {
						T(n0) && e(ae);
					});
					var se = C(re, 2), ce = (e) => {
						var t = eu(), n = O(t);
						{
							let e = j(() => R() ? void 0 : (e) => e.eventId === T(X)?.eventId ? $("reaction") : tv("reaction", e)), t = j(() => R() ? void 0 : async (e) => {
								await (e.eventId === T(X)?.eventId ? $("reply") : tv("reply", e));
							}), r = j(() => R() ? void 0 : (e) => {
								e.eventId === T(X)?.eventId ? $("quote") : tv("quote", e);
							}), i = j(() => T(dh) ?? void 0), o = j(() => T(Y).event && ng(T(Y).event.id) ? at : void 0), s = j(() => T(Y).event && [
								6,
								7,
								16
							].includes(T(Y).event.kind) ? a()(ig(T(Y).event.kind)) : null), c = j(() => T(Y).event ? tc({
								ownerPubkey: L(),
								structure: T(Y).event,
								relayHints: T(Y).relayHints,
								rxNostr: F(),
								relayConfig: I()
							}) : void 0);
							as(n, {
								get post() {
									return T(X);
								},
								get onReactionPost() {
									return T(e);
								},
								get onZapPost() {
									return T(rf);
								},
								get onReplyPost() {
									return T(t);
								},
								get onQuotePost() {
									return T(r);
								},
								get reactionExtras() {
									return de;
								},
								get reactionDetails() {
									return dn;
								},
								get preview() {
									return T(Y);
								},
								get author() {
									return ut;
								},
								get footerMenu() {
									return g;
								},
								get menu() {
									return ie;
								},
								get channelText() {
									return T(lh);
								},
								get model() {
									return T(i);
								},
								get targetQuotes() {
									return T(o);
								},
								get targetLabel() {
									return T(s);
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
									return T(c);
								}
							});
						}
						var r = C(n, 2), i = (e) => {
							var t = dl(), n = w(t, !0);
							E((e) => x(n, e), [() => a()("postHistory.deleteFailed")]), y(e, t);
						};
						S(r, (e) => {
							T(G) === "failed" && e(i);
						}), b(t), E((e) => M(t, "aria-label", e), [() => a()("composerTarget.preview")]), y(e, t);
					}, ue = (e) => {
						var t = uu(), r = O(t), i = (e) => {
							ns(e, {
								get event() {
									return T(H).event;
								},
								get rxNostr() {
									return F();
								},
								get relayHints() {
									return T(H).relayHints;
								}
							});
						}, o = (e) => {
							var t = au(), n = O(t), r = O(n);
							ut(r);
							var i = C(r, 2), o = (e) => {
								var t = tu();
								E((e, n) => {
									M(t, "aria-label", e), M(t, "title", n);
								}, [() => a()("composerTarget.reaction"), () => a()("composerTarget.reaction")]), y(e, t);
							}, s = j(() => !T(Z) || tt(T(Z).content)), c = (e) => {
								var t = ru(), n = O(t), r = (e) => {
									var t = nu();
									E(() => M(t, "src", T(Z).emojiUrl)), y(e, t);
								};
								S(n, (e) => {
									Q.emojiLoadStateByUrl[T(Z).emojiUrl] === "ready" && e(r);
								}), b(t), E((e) => {
									ii(t, e), M(t, "aria-label", T(Z).content), M(t, "title", T(Z).content);
								}, [() => c_(T(Z).emojiUrl)]), y(e, t);
							}, l = (e) => {
								var t = iu(), n = w(t, !0);
								E(() => {
									M(t, "title", T(Z).content), x(n, T(Z).content);
								}), y(e, t);
							};
							S(i, (e) => {
								T(s) ? e(o) : T(Z).emojiUrl && Q.emojiLoadStateByUrl[T(Z).emojiUrl] !== "failed" ? e(c, 1) : e(l, -1);
							}), b(n), b(t), y(e, t);
						};
						S(r, (e) => {
							T(H).event.kind === 9735 ? e(i) : e(o, -1);
						});
						var s = C(r, 2), c = (e) => {}, l = (e) => {
							let t = j(() => T(J).event), r = j(() => le(T(t), T(J).relayHints));
							{
								let i = (e) => {
									var n = k(), r = D(n), i = (e) => {
										var t = ou(), n = O(t), r = w(n, !0), i = C(n, 2), o = w(i, !0);
										b(t), E((e) => {
											x(r, e), x(o, T(lh));
										}, [() => a()("postHistory.channel")]), y(e, t);
									}, o = (e) => {
										var n = su(), r = w(n, !0);
										E((e) => x(r, e), [() => a()(ig(T(t).kind))]), y(e, n);
									}, s = j(() => [
										6,
										7,
										16
									].includes(T(t).kind));
									S(r, (e) => {
										T(lh) ? e(i) : T(s) && e(o, 1);
									}), y(e, n);
								}, o = (e) => {
									{
										let t = (e) => {
											de(e, () => T(r));
										}, n = j(() => a_.getReadModel(T(r).eventId) ? ar : void 0), i = j(() => R() ? void 0 : (e) => tv("reaction", e)), a = j(() => R() ? void 0 : (e) => tv("reply", e)), o = j(() => R() ? void 0 : (e) => {
											tv("quote", e);
										});
										to(e, {
											get post() {
												return T(r);
											},
											get zapExtras() {
												return T(n);
											},
											get onReactionPost() {
												return T(i);
											},
											get onZapPost() {
												return T(rf);
											},
											get onReplyPost() {
												return T(a);
											},
											get onQuotePost() {
												return T(o);
											},
											reactionExtras: t,
											$$slots: { reactionExtras: !0 }
										});
									}
								}, s = (e) => {
									g(e, () => T(r));
								}, c = (e) => {
									var t = cu(), n = D(t);
									dn(n, () => T(r));
									var i = C(n);
									cr(i, () => T(r)), y(e, t);
								}, l = j(() => ng(T(t).id) ? st : void 0), u = j(() => tc({
									ownerPubkey: L(),
									structure: T(t),
									relayHints: T(J).relayHints,
									rxNostr: F(),
									relayConfig: I()
								}));
								n(e, {
									get event() {
										return T(t);
									},
									get profile() {
										return T(J).profile;
									},
									get relayHints() {
										return T(J).relayHints;
									},
									get model() {
										return T(dh);
									},
									get afterContent() {
										return T(l);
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
										return T(u);
									},
									topActions: i,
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
							te(e, { get profile() {
								return T(uh);
							} });
						}, d = j(() => T(uh) && [
							"loading",
							"not-found",
							"error",
							"unsupported-reference"
						].includes(T(J).status)), f = (e) => {
							var t = lu(), n = D(t), r = w(n, !0), i = C(n, 2), o = (e) => {
								nt(e, {
									className: "composer-target-related-retry-button",
									get onClick() {
										return ah.retry;
									},
									children: (e, t) => {
										si();
										var n = ci();
										E((e) => x(n, e), [() => a()("postHistory.contextRetry")]), y(e, n);
									},
									$$slots: { default: !0 }
								});
							}, s = j(() => [
								"not-found",
								"error",
								"invalid-target"
							].includes(T(J).status));
							S(i, (e) => {
								T(s) && e(o);
							}), E((e) => x(r, e), [() => a()(T(ag))]), y(e, t);
						};
						S(s, (e) => {
							T(H).event.kind === 9735 && T(J).status === "unsupported-reference" ? e(c) : T(J).status === "resolved" && T(J).event && T(dh) ? e(l, 1) : T(d) ? e(u, 2) : e(f, -1);
						});
						var p = C(s, 2), ee = (e) => {
							var t = dl(), n = w(t, !0);
							E((e) => x(n, e), [() => a()("postHistory.deleteFailed")]), y(e, t);
						};
						S(p, (e) => {
							T(G) === "failed" && e(ee);
						});
						var m = C(p, 2);
						v(m), b(t), E((e) => {
							M(t, "aria-label", e), M(t, "data-reaction-event-id", T(H).event.kind === 7 ? T(H).event.id : void 0), M(t, "data-zap-receipt-event-id", T(H).event.kind === 9735 ? T(H).event.id : void 0);
						}, [() => a()("composerTarget.preview")]), y(e, t);
					}, et = (t) => {
						var n = td(), r = O(n);
						let i;
						var o = O(r), s = (t) => {
							e(t);
						};
						S(o, (e) => {
							T(q).kind === 42 && T(H)?.channelContext && e(s);
						});
						var c = C(o, 2), l = (e) => {
							var t = du(), n = O(t);
							{
								let e = j(() => T(q)?.pubkey ?? ""), t = j(() => T(sg)?.displayName), r = j(() => T(sg)?.name), i = j(() => T(sg)?.picture ?? "");
								ne(n, {
									get pubkeyHex() {
										return T(e);
									},
									get displayName() {
										return T(t);
									},
									get name() {
										return T(r);
									},
									get src() {
										return T(i);
									},
									alt: "",
									rootClassName: "composer-target-avatar",
									imageClassName: "composer-target-avatar-image",
									fallbackClassName: "composer-target-avatar-fallback",
									fallbackAriaLabel: ""
								});
							}
							var r = C(n, 2), i = w(r, !0), a = C(r, 2), o = w(a);
							b(t), E(() => {
								x(i, T(cg)), x(o, `kind ${T(q).kind ?? ""}`);
							}), y(e, t);
						};
						S(c, (e) => {
							T(o1).metadata?.type !== "profile" && e(l);
						});
						var u = C(c, 2), d = (e) => {
							var t = ed(), n = w(t, !0);
							E((e) => x(n, e), [() => a()(ig(T(q).kind))]), y(e, t);
						}, f = j(() => [
							6,
							7,
							16
						].includes(T(q).kind));
						S(u, (e) => {
							T(f) && e(d);
						});
						var p = C(u, 2);
						lt(p);
						var m = C(p, 2), h = (e) => {
							var t = dl(), n = w(t, !0);
							E((e) => x(n, e), [() => a()("postHistory.deleteFailed")]), y(e, t);
						};
						S(m, (e) => {
							T(G) === "failed" && T(H) && e(h);
						}), b(r);
						var te = C(r, 2);
						{
							let e = (e) => {
								var t = k(), n = D(t), r = (e) => {
									var t = k(), n = D(t), r = (e) => {
										var t = k(), n = D(t), r = (e) => {
											{
												let t = (e) => {
													var t = k(), n = D(t), r = (e) => {
														{
															let t = j(() => e1(T(s_).totalCount));
															cs(e, {
																get count() {
																	return T(s_).totalCount;
																},
																get expanded() {
																	return T(l_);
																},
																get ariaLabel() {
																	return T(t);
																},
																onToggle: d_
															});
														}
													};
													S(n, (e) => {
														T(s_) && T(s_).totalCount > 0 && e(r);
													}), y(e, t);
												}, n = j(() => a_.getReadModel(T(X).eventId) ? ar : void 0), r = j(() => T(H).channelContext?.eventId), i = j(() => T(nh).includes("channel") ? ur : T(rh) ? dr : void 0), a = j(() => T(nh).includes("reply") ? () => $("reply") : void 0), o = j(() => T(nh).includes("quote") ? () => $("quote") : void 0);
												to(e, {
													onReactionPost: () => $("reaction"),
													get onZapPost() {
														return T(rf);
													},
													get post() {
														return T(X);
													},
													get zapExtras() {
														return T(n);
													},
													get resolvedChannelEventId() {
														return T(r);
													},
													get primaryAction() {
														return T(i);
													},
													get onReplyPost() {
														return T(a);
													},
													get onQuotePost() {
														return T(o);
													},
													reactionExtras: t,
													$$slots: { reactionExtras: !0 }
												});
											}
										};
										S(n, (e) => {
											T(X) && e(r);
										}), y(e, t);
									}, i = j(() => !R() && (T(nh).includes("reply") || T(nh).includes("quote"))), a = (e) => {
										{
											let t = (e) => {
												de(e, () => T(X));
											}, n = j(() => a_.getReadModel(T(X).eventId) ? ar : void 0);
											to(e, {
												get post() {
													return T(X);
												},
												onReactionPost: () => $("reaction"),
												get onZapPost() {
													return T(rf);
												},
												get zapExtras() {
													return T(n);
												},
												reactionExtras: t,
												$$slots: { reactionExtras: !0 }
											});
										}
									}, o = j(() => !R() && T(nh).includes("reaction") && T(X));
									S(n, (e) => {
										T(i) ? e(r) : T(o) && e(a, 1);
									}), y(e, t);
								};
								S(n, (e) => {
									T(H) && e(r);
								}), y(e, t);
							}, t = (e) => {
								var t = k(), n = D(t), r = (e) => {
									g(e, () => T(X));
								};
								S(n, (e) => {
									T(X) && e(r);
								}), y(e, t);
							}, n = j(() => or(T(og)));
							ee(te, {
								get formattedDate() {
									return T(n);
								},
								actions: e,
								trailing: t,
								$$slots: {
									actions: !0,
									trailing: !0
								}
							});
						}
						var re = C(te, 2), ie = (e) => {
							ro(e, {
								get readModel() {
									return T(s_);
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
						S(re, (e) => {
							T(s_) && T(s_).totalCount > 0 && T(l_) && e(ie);
						});
						var ae = C(re, 2), oe = (e) => {
							cr(e, () => T(X));
						};
						S(ae, (e) => {
							T(X) && e(oe);
						}), b(n), ea(n, (e) => P(tp, e), () => T(tp)), E((e) => {
							M(n, "aria-label", e), i = ri(r, 1, "target-preview-body svelte-19ui8fd", null, i, { "channel-first": T(q).kind === 42 && !!T(H)?.channelContext });
						}, [() => a()("composerTarget.preview")]), y(t, n);
					};
					S(se, (e) => {
						T(Y) && T(X) ? e(ce) : T(J) && (T(H)?.event.kind === 7 || T(H)?.event.kind === 9735) && T(X) ? e(ue, 1) : T(q) && e(et, 2);
					});
					var rt = C(se, 2), it = (e) => {
						var t = nd(), n = w(t, !0);
						E((e) => x(n, e), [() => a()("composerTarget.unsupportedKind")]), y(e, t);
					};
					S(rt, (e) => {
						T(H) && T(nh).length === 0 && !T(J) && e(it);
					}), b(r), E((e, t, n) => {
						x(o, e), x(c, t), M(u, "placeholder", n);
					}, [
						() => a()("composerTarget.title"),
						() => a()("composerTarget.inputLabel"),
						() => a()("composerTarget.placeholder")
					]), ta(u, () => T(df), (e) => P(df, e));
				}
				y(e, r);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var ey = C(dv, 2);
	ua(ey, {
		get open() {
			return T(im);
		},
		get rawEvent() {
			return T(am);
		},
		onOpenChange: (e) => P(im, e, !0)
	});
	var ty = C(ey, 2);
	{
		let e = (e) => {
			var t = id(), n = O(t), r = w(n, !0), i = C(n, 2), o = w(i, !0);
			b(t), E((e, t) => {
				x(r, e), x(o, t);
			}, [() => a()("postHistory.deleteRequestDescription"), () => a()("postHistory.deleteRequestWarning")]), y(e, t);
		}, t = j(() => a()("postHistory.deleteRequestTitle")), n = j(() => a()("postHistory.deleteRequestDescription")), r = j(() => T(G) === "sending" ? a()("postHistory.deleteSending") : a()("postHistory.deleteConfirm")), i = j(() => a()("postHistory.deleteCancel")), o = j(() => T(G) === "sending");
		sr(ty, {
			get open() {
				return W.deleteConfirmOpen;
			},
			get onOpenChange() {
				return W.setDeleteConfirmOpen;
			},
			get title() {
				return T(t);
			},
			get description() {
				return T(n);
			},
			get confirmLabel() {
				return T(r);
			},
			get cancelLabel() {
				return T(i);
			},
			confirmVariant: "danger",
			get confirmDisabled() {
				return T(o);
			},
			onConfirm: async function() {
				let e = W.deleteTargetPost;
				if (!e || T(G) === "sending") return;
				let t = U, n = e.eventId;
				P(G, "sending");
				let r = await la.requestDeletion({
					post: e,
					rxNostr: F()
				}).catch(() => ({
					success: !1,
					error: "deletion_failed"
				}));
				U === t && (W.setDeleteConfirmOpen(!1), rv(n) ? r.success ? (P(G, void 0), T(H)?.event.id === n ? sv() : ah.retry()) : P(G, "failed") : P(G, void 0));
			},
			onCancel: function() {
				W.cancelDeleteConfirm();
			},
			contentClass: "post-history-delete-confirm",
			children: e,
			$$slots: { default: !0 }
		});
	}
	var ny = C(ty, 2);
	{
		let e = j(() => T(lp)[T(up)]?.src ?? ""), t = j(() => T(lp)[T(up)]?.alt ?? "");
		on(ny, {
			get src() {
				return T(e);
			},
			get alt() {
				return T(t);
			},
			onClose: function() {
				P(dp, !1), P(lp, [], !0), P(up, -1), P(em, null);
			},
			get mediaList() {
				return T(lp);
			},
			get currentIndex() {
				return T(up);
			},
			onNavigate: function(e) {
				P(up, e, !0);
			},
			get openingFocusOrigin() {
				return T(em);
			},
			get show() {
				return T(dp);
			},
			set show(e) {
				P(dp, e, !0);
			}
		});
	}
	var ry = C(ny, 2);
	f(ry, {
		get show() {
			return T(sm);
		},
		get x() {
			return T(cm);
		},
		get y() {
			return T(lm);
		},
		children: (e, t) => {
			var n = ad(), r = w(n, !0);
			E((e) => x(r, e), [() => a()(T(um))]), y(e, n);
		},
		$$slots: { default: !0 }
	});
	var iy = C(ry, 2);
	f(iy, {
		get show() {
			return tm.showCopyFloatingMessage;
		},
		get x() {
			return tm.copyFloatingMessageX;
		},
		get y() {
			return tm.copyFloatingMessageY;
		},
		children: (e, t) => {
			var n = ad(), r = w(n, !0);
			E((e) => x(r, e), [() => a()("postHistory.copied")]), y(e, n);
		},
		$$slots: { default: !0 }
	}), y(r, uv), na(), d();
}
export { cd as default };

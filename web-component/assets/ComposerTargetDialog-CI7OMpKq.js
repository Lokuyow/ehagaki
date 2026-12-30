import { $i as la, $n as ap, A as n, Ac as r, Bt as i, Ds as a, Es as o, Et as s, Fa as c, Fc as l, Gt as u, Ht as ee, Ia as te, Ir as d, It as ne, J as re, Ja as ie, Kt as f, Lt as p, M as ae, Nr as oe, O as se, Os as ce, Ot as le, Pa as ue, Pc as de, Pr as et, R as tt, Rt as nt, Ts as rt, Ut as it, Vt as at, Wt as ot, X as st, Xi as ct, Xn as lt, Ya as ut, aa, ba as on, cn as ni, cr, dt, ea as an, en, er, fs as cn, gt as ln, hr as un, ii, j as sn, js as ri, jt as ar, k as rr, kt as ir, lr, ma as or, mo as sr, nl as nn, nr, oa, ol as dr, qt as ei, tl as ti, tn, tr, u as dn, uo, ut as oi, wa as si, ws as ci, yi as li, zr as ui, zt as di } from "./App-BWe8HNPG.js";
import { Et as m, F as ea, H, Ht as g, J, M as ta, Nt as na, O as ra, Ot as v, Pt as y, Q as ia, Rt as rn, St as ur, Vt as sa, W, Wt as ca, Y as e, _t as k, a as ua, at as S, b as da, bt as C, f as eo, g as to, k as no, mt as ro, o as io, pt as w, q, qt as E, r as D, s as ao, st as oo, t as so, vt as O, x, xt as A, zt as co } from "./index-client-w1jwvPgF.js";
import { _ as lo, a as ai, c as es, d as ts, g as ns, h as rs, i as is, l as as, m as os, n as ss, o as cs, p as ls, r as us, s as ds, t as ec, v as tc } from "./usePostHistoryCopyNevent.svelte-CvngMxDh.js";
import { c as nc, f as rc, l as ic, n as ac, o as oc, p as sc, s as cc, t as lc, u as uc } from "./usePostHistoryPostActionUiController.svelte-2iv-LU9P.js";
import { n as dc } from "./relayConfigUtils-2eD6VlSs.js";
import { c as el, s as tl } from "./esm-3UplZROY.js";
import { l as nl } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { t as rl } from "./domSanitizer-Cq_Fp8uF.js";
import { t as il } from "./sensitiveContentPayloadReader-Ntk-YX1P.js";
var al = 0;
async function ol(e, t = cn) {
	try {
		return (await t.getDeletedTargets([{
			targetAuthorPubkey: e.pubkey,
			targetEventId: e.id
		}])).get(e.pubkey)?.has(e.id) ?? !1;
	} catch {
		return !1;
	}
}
function sl(e = {}) {
	let t = e.repository ?? cn, n = e.fetchService ?? s;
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
				let o = await ol(e.event, t);
				return !r && o;
			})().catch(() => !1),
			cancel() {
				r = !0, i?.cancel();
			}
		};
	} };
}
function cl(e) {
	return e.cache?.resolutionQuality === "verified-root-only" || e.cache?.resolutionQuality === "verified-metadata";
}
var ll = /* @__PURE__ */ new Set([
	"missing-channel-root",
	"invalid-channel-root",
	"conflicting-channel-roots"
]);
function ul(e = {}) {
	let t = e.replyQuoteService ?? new tt(), n = e.channelCoordinator ?? an, r = e.verifyEventFn ?? ((e) => tl(e) && el(e)), i = e.lookupAuthorWriteRelaysFn ? (t, n) => e.lookupAuthorWriteRelaysFn(t) : (e, t) => le(t).lookup(e).then((e) => e.writeRelays);
	return { resolve: function(a) {
		let o = !1, s = /* @__PURE__ */ new Set(), l = null, u, ee = new Promise((e) => {
			u = e;
		});
		return {
			promise: (async () => {
				a.onPhase?.("event-loading");
				let u = t.fetchReferencedEventTask(a.pointer.eventId, a.pointer.relayHints, a.rxNostr, a.relayConfig);
				s.add(u);
				let d = null, ne = !1, re = a.pointer.authorHint ? i(a.pointer.authorHint, a.rxNostr).then((e) => {
					if (o || ne || e.length === 0) return null;
					let n = new Set(dc.sanitizeExternalRelayUrls(a.pointer.relayHints)), r = dc.sanitizeExternalRelayUrls(e).filter((e) => !n.has(e));
					return r.length === 0 ? null : (d = t.fetchReferencedEventTask(a.pointer.eventId, [], a.rxNostr, a.relayConfig, 5e3, r), s.add(d), d);
				}).catch(() => null) : Promise.resolve(null), ie = await Promise.race([new Promise((e) => {
					let t = null, n = null, r = !a.pointer.authorHint, i = !1, c = (t, n) => {
						if (!i) {
							i = !0, ne = !0;
							for (let e of s) e !== n && e.cancel();
							e({
								state: "result",
								result: t
							});
						}
					}, l = () => {
						if (!t || !r) return;
						if (n?.status === "found") {
							d && c(n, d);
							return;
						}
						if (t.status === "found") {
							c(t, u);
							return;
						}
						let e = t.status === "not-found" ? n ?? t : t;
						c(e, d && e === n ? d : u);
					};
					u.promise.then((e) => {
						o || (t = e, e.status === "found" ? c(e, u) : l());
					}).catch(() => {
						o || (t = { status: "error" }, l());
					}), re.then((e) => {
						o || i || (e ? e.promise.then((e) => {
							o || (n = e, r = !0, e.status === "found" && d ? c(e, d) : l());
						}).catch(() => {
							o || (n = { status: "error" }, r = !0, l());
						}) : (r = !0, l()));
					});
				}), ee.then(() => ({ state: "cancelled" }))]);
				if (ie.state === "cancelled") return { status: "cancelled" };
				let f = ie.result;
				if (o || f.status === "cancelled") return { status: "cancelled" };
				if (f.status === "not-found") return {
					status: "error",
					reason: "not-found"
				};
				if (f.status === "timeout") return {
					status: "error",
					reason: "timeout"
				};
				if (f.status === "error") return {
					status: "error",
					reason: "network"
				};
				let p = f.event, ae = f.relayUrl;
				if (!r(p)) return {
					status: "error",
					reason: "invalid-event"
				};
				if (p.id !== a.pointer.eventId || a.pointer.authorHint && p.pubkey !== a.pointer.authorHint || a.pointer.kindHint !== null && p.kind !== a.pointer.kindHint) return {
					status: "error",
					reason: "mismatch"
				};
				let oe = await ol(p, e.deletionRequestsRepository);
				if (o) return { status: "cancelled" };
				if (oe) return {
					status: "error",
					reason: "deleted"
				};
				let se = dc.sanitizeExternalRelayUrls([...ae ? [ae] : [], ...a.pointer.relayHints], { limit: dc.EXTERNAL_INPUT_RELAY_LIMIT }), ce = c(p), le = te(p, se), ue = a.profileService && ce ? a.profileService.fetchProfileRealtime(ce, { additionalRelays: le }).catch(() => null) : Promise.resolve(null), de = (e) => ({
					status: "error",
					reason: "channel-unavailable",
					event: p,
					relayHints: se,
					authorProfile: e,
					...p.kind === 40 || p.kind === 42 ? { target: {
						event: p,
						relayHints: se,
						fetchedRelayUrl: ae,
						authorProfile: e,
						channelContext: null,
						channelCreatorPubkey: null,
						channelCreatorProfile: null,
						channelQuery: null,
						channelPictureCacheEligible: !1
					} } : {}
				}), et = null, tt = null, nt = null, rt = !1;
				if (p.kind === 40 || p.kind === 42) {
					let e = p.kind === 42 ? nl(p) : null, t = p.kind === 40 ? p.id : e?.channelEventId ?? null;
					if (!t || p.kind === 42 && e && e.issues.some((e) => ll.has(e))) return de(await ue);
					a.onPhase?.("channel-loading"), l = n.resolveInternal({
						eventId: t,
						relayHints: dc.sanitizeExternalRelayUrls([...e?.channelRelayHints ?? [], ...se])
					}, a.rxNostr, a.relayConfig);
					let r = await l.cacheReady, i = await l.refresh;
					if (o) return { status: "cancelled" };
					let s = function(e, t) {
						return cl(t.snapshot) ? t.snapshot : e;
					}(r, i);
					if (!cl(s)) return de(await ue);
					et = s.context, rt = s.cache?.resolutionQuality === "verified-metadata", nt = s.cache?.creatorPubkey ?? null, tt = {
						eventId: t,
						relayHints: [...s.cache?.relayHints ?? []]
					};
				}
				let it = null, at = null;
				if (a.profileService) {
					if (a.onPhase?.("profile-loading"), [it, at] = await Promise.all([ue, nt && nt !== p.pubkey ? a.profileService.fetchProfileRealtime(nt, { additionalRelays: tt?.relayHints ?? [] }).catch(() => null) : Promise.resolve(null)]), o) return { status: "cancelled" };
					nt === p.pubkey && (at = it);
				}
				return {
					status: "resolved",
					target: {
						event: p,
						relayHints: se,
						fetchedRelayUrl: ae,
						authorProfile: it,
						channelContext: et,
						channelCreatorPubkey: nt,
						channelCreatorProfile: at,
						channelQuery: tt,
						channelPictureCacheEligible: rt
					}
				};
			})().catch(() => o ? { status: "cancelled" } : {
				status: "error",
				reason: "network"
			}).finally(() => {
				l?.release(), l = null;
			}),
			cancel() {
				o = !0, u();
				for (let e of s) e.cancel();
				l?.release(), l = null;
			}
		};
	} };
}
function dl(e, t = navigator) {
	return typeof t.share == "function" ? typeof t.canShare != "function" || t.canShare({ url: e }) : !1;
}
async function eu(e, t = navigator) {
	try {
		return await t.share({ url: e }), !0;
	} catch (e) {
		let t = e?.name;
		return t === "AbortError" || t === "InvalidStateError" || (console.warn("Failed to share URL:", e), !1);
	}
}
var tu = e("<div class=\"post-preview-action-cell post-preview-zap-action-cell\"></div>"), nu = e("<div class=\"post-preview-action-buttons-group\"><div class=\"post-preview-action-cell post-preview-reply-action-cell\"><div class=\"post-preview-reply-button-slot\"><!></div></div> <div class=\"post-preview-action-cell post-preview-quote-action-cell\"></div> <div class=\"post-preview-action-cell post-preview-reaction-action-cell\"><span class=\"reaction-compose-button\" hidden=\"\"></span></div> <!></div>"), ru = e("<!> <!> <!>", 1), iu = e("<div class=\"xmark-icon svg-icon svelte-19ui8fd\"></div>"), au = e("<!> <!>", 1), ou = e("<p class=\"svelte-19ui8fd\"> </p>"), su = e("<span class=\"channel-creator svelte-19ui8fd\"> </span>"), cu = e("<span class=\"channel-relays svelte-19ui8fd\"> </span>"), lu = e("<div class=\"channel-preview svelte-19ui8fd\"><!> <div class=\"channel-text svelte-19ui8fd\"><strong class=\"channel-name svelte-19ui8fd\"> </strong> <!> <!> <!></div></div>"), uu = e("<span hidden=\"\" aria-hidden=\"true\" class=\"svelte-19ui8fd\"></span>"), du = e("<span class=\"interaction-author svelte-19ui8fd\"><!> <span class=\"interaction-author-name svelte-19ui8fd\"> </span></span>"), ed = e("<div class=\"target-link-copy-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), td = e("<div class=\"target-link-share-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), nd = e("<div class=\"clear-input-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div>"), rd = e("<p class=\"profile-loading svelte-19ui8fd\" role=\"status\"> </p>"), id = e("<section class=\"target-preview svelte-19ui8fd\"><div class=\"target-preview-body profile-only svelte-19ui8fd\"><!> <!></div> <!></section>"), ad = e("<div aria-live=\"polite\"><!> <!></div>"), od = e("<p class=\"delete-failed svelte-19ui8fd\"> </p>"), sd = e("<section class=\"composer-target-repost-preview svelte-19ui8fd\"><!> <!></section>"), cd = e("<div class=\"composer-target-reaction-symbol favorite-icon svg-icon svelte-19ui8fd\" role=\"img\"></div>"), ld = e("<img alt=\"\" class=\"composer-target-reaction-emoji svelte-19ui8fd\" draggable=\"false\" decoding=\"async\"/>"), ud = e("<span class=\"composer-target-reaction-emoji-slot svelte-19ui8fd\" role=\"img\"><!></span>"), dd = e("<span class=\"composer-target-reaction-content svelte-19ui8fd\"> </span>"), ef = e("<div class=\"composer-target-reaction-label svelte-19ui8fd\"><div class=\"composer-target-reaction-title svelte-19ui8fd\"><!> <!></div></div>"), tf = e("<div class=\"related-channel-row svelte-19ui8fd\"><span> </span> <strong> </strong></div>"), nf = e("<p class=\"related-interaction-label svelte-19ui8fd\"> </p>"), rf = e("<!><!>", 1), af = e("<p role=\"status\" class=\"svelte-19ui8fd\"> </p> <!>", 1), of = e("<section class=\"composer-target-reaction-preview svelte-19ui8fd\"><!> <!> <!></section>"), sf = e("<!> <!> <!> <!>", 1), cf = e("<div class=\"event-author svelte-19ui8fd\"><!> <span class=\"svelte-19ui8fd\"> </span> <span class=\"event-kind svelte-19ui8fd\"> </span></div>"), lf = e("<p class=\"interaction-label svelte-19ui8fd\"> </p>"), uf = e("<section class=\"target-preview svelte-19ui8fd\"><div><!> <!> <!> <!></div></section>"), df = e("<p class=\"unsupported-kind svelte-19ui8fd\"> </p>"), ep = e("<div class=\"composer-target-content svelte-19ui8fd\"><div class=\"target-heading svelte-19ui8fd\"><h2 class=\"svelte-19ui8fd\"> </h2> <div class=\"target-heading-menu svelte-19ui8fd\"><!></div></div> <label class=\"target-input-label svelte-19ui8fd\" for=\"composer-target-input\"> </label> <div class=\"composer-target-input-shell svelte-19ui8fd\"><input id=\"composer-target-input\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-19ui8fd\"/> <!></div> <!> <!>    <!> <!></div> <!>", 1), tp = e("<div class=\"delete-confirm-body svelte-19ui8fd\"><p class=\"delete-confirm-description svelte-19ui8fd\"> </p> <p class=\"delete-confirm-warning svelte-19ui8fd\"> </p></div>"), np = e("<div> </div>"), rp = e("<!> <!> <!> <!> <!> <!> <!>", 1), ip = {
	hash: "svelte-19ui8fd",
	code: ".profile-loading.svelte-19ui8fd {margin:0;color:var(--text-muted);font-size:0.85rem;}.xmark-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.composer-target-dialog {max-width:560px;}\n\n    @media (max-width: 600px) {.composer-target-dialog {top:0;translate:-50%\n                max(\n                    calc(\n                        var(--mobile-dialog-viewport-top) +\n                            env(safe-area-inset-top, 0px) + 12px\n                    ),\n                    calc(var(--mobile-dialog-center-y) - 50%)\n                );width:calc(100% - 24px);max-height:calc(\n                var(--mobile-dialog-viewport-height) -\n                    env(safe-area-inset-top, 0px) -\n                    env(safe-area-inset-bottom, 0px) -\n                    24px\n            );}.composer-target-dialog .dialog-content {min-height:0;max-height:none;flex:1 1 auto;overflow-y:auto;}.composer-target-dialog .dialog-footer {flex:0 0 auto;}\n    }.composer-target-content.svelte-19ui8fd {display:grid;grid-template-columns:minmax(0, 1fr);gap:10px;width:100%;}.target-heading.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:8px;}h2.svelte-19ui8fd {min-width:0;margin:0;font-size:1.25rem;}\n\n    /* The button reaches into the dialog's padding, so the title keeps its height. */.target-heading-menu.svelte-19ui8fd {flex:0 0 50px;height:50px;margin-block:-12px;}.target-input-label.svelte-19ui8fd {font-weight:600;}.composer-target-input-shell.svelte-19ui8fd {position:relative;}input.svelte-19ui8fd {width:100%;min-height:50px;padding:8px 49px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);color:var(--text);font:inherit;outline:none;}input.svelte-19ui8fd:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.composer-target-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);width:46px;height:46px;display:flex;align-items:center;justify-content:center;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.composer-target-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:focus-visible,\n    .ehagaki-app-root button.composer-target-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.composer-target-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.ehagaki-app-root button.composer-target-related-retry-button {height:auto;min-height:44px;padding:8px 12px;}.composer-target-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.clear-input-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-link-copy-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-link-share-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-696f735f73686172655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-status.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .unsupported-kind.svelte-19ui8fd {margin:0;}.event-kind.svelte-19ui8fd,\n    .channel-creator.svelte-19ui8fd,\n    .channel-relays.svelte-19ui8fd {color:var(--text-muted);font-size:0.85rem;}.target-status.svelte-19ui8fd {display:grid;gap:8px;color:var(--text-muted);}.target-status.error.svelte-19ui8fd {color:var(--danger);}.composer-target-loading {justify-content:flex-start;padding:0;}.target-preview.svelte-19ui8fd {display:grid;min-width:0;border:1px solid var(--border-hr);background:var(--bg-input);--post-preview-toggle-surface: var(--bg-input);}.target-preview .post-preview-footer {--post-history-preview-footer-surface: var(--bg-input);}.target-preview-body.svelte-19ui8fd {display:grid;min-width:0;gap:10px;padding:12px 0 0;}.target-preview-body.profile-only.svelte-19ui8fd {padding-bottom:12px;}.target-preview-body.svelte-19ui8fd > :not(.post-content-preview),\n    .target-preview-body.svelte-19ui8fd > .post-content-preview > :not(.post-content-preview-footer),\n    .target-preview-body.svelte-19ui8fd > .post-content-preview > .post-content-preview-footer > .delete-failed {width:auto;margin-inline:12px;}.target-preview-body.svelte-19ui8fd .post-content-preview > .quote-preview-list {margin-bottom:12px;}.composer-target-repost-preview.svelte-19ui8fd {min-width:0;}.interaction-label.svelte-19ui8fd {margin:0;font-weight:600;}.interaction-author.svelte-19ui8fd {display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--text);}.interaction-author-name.svelte-19ui8fd {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.interaction-author .composer-target-avatar {width:24px;height:24px;}.composer-target-repost-preview .post-history-repost-title > span {flex-shrink:0;white-space:nowrap;}.composer-target-repost-preview .post-history-repost-title > .interaction-author {flex-shrink:1;}.composer-target-reaction-preview.svelte-19ui8fd {min-width:0;}.composer-target-reaction-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {margin:0;}.composer-target-reaction-label.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;color:var(--btn-post-preview-action);}.composer-target-reaction-title.svelte-19ui8fd {display:flex;align-items:center;gap:6px;min-width:0;}.composer-target-reaction-title.svelte-19ui8fd > span:where(.svelte-19ui8fd) {flex-shrink:0;white-space:nowrap;}.composer-target-reaction-content.svelte-19ui8fd {min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;color:var(--text);font-size:1.15rem;line-height:1.2;}.composer-target-reaction-emoji-slot.svelte-19ui8fd {display:inline-flex;align-items:center;justify-content:center;max-width:88px;}.composer-target-reaction-emoji.svelte-19ui8fd {display:block;width:100%;height:100%;object-fit:contain;}.composer-target-reaction-title.svelte-19ui8fd > .interaction-author:where(.svelte-19ui8fd) {flex-shrink:1;}.composer-target-reaction-symbol.svelte-19ui8fd {flex-shrink:0;width:22px;height:22px;flex:0 0 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.related-channel-row.svelte-19ui8fd {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.related-interaction-label.svelte-19ui8fd {padding:4px 6px;color:var(--text-muted);}.event-author.svelte-19ui8fd {display:flex;align-items:center;gap:8px;min-width:0;}.event-author.svelte-19ui8fd > span:where(.svelte-19ui8fd):first-of-type {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.event-kind.svelte-19ui8fd {margin-inline-start:auto;white-space:nowrap;}.composer-target-avatar {width:36px;height:36px;flex:0 0 auto;}.composer-target-avatar-image,\n    .composer-target-avatar-fallback {width:100%;height:100%;border-radius:var(--radius);}.target-preview .event-content,\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}.target-preview .event-content-collapsed {max-height:calc(5 * 1.45em);overflow:hidden;}.channel-preview.svelte-19ui8fd {display:flex;gap:10px;padding-top:10px;border-top:1px solid var(--border-hr);}.target-preview-body.channel-first.svelte-19ui8fd .channel-preview:where(.svelte-19ui8fd) {padding-top:0;border-top:0;}.target-preview-body.channel-first.svelte-19ui8fd .event-author:where(.svelte-19ui8fd) {padding-top:10px;border-top:1px solid var(--border-hr);}.channel-preview .channel-picture {width:48px;height:48px;flex:0 0 auto;object-fit:cover;}.channel-text.svelte-19ui8fd {display:grid;gap:4px;min-width:0;}.channel-name.svelte-19ui8fd {display:-webkit-box;min-width:0;overflow:hidden;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;}.channel-creator.svelte-19ui8fd {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.channel-relays.svelte-19ui8fd {white-space:pre-wrap;overflow-wrap:anywhere;}.delete-failed.svelte-19ui8fd {margin:0;color:var(--danger);}.delete-confirm-body.svelte-19ui8fd {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-19ui8fd,\n    .delete-confirm-warning.svelte-19ui8fd {margin:0;line-height:1.5;}.delete-confirm-warning.svelte-19ui8fd {color:var(--text-light);font-size:0.875rem;}"
};
function t(e, t) {
	co(t, !0), ta(e, ip);
	let s = () => ao(ti, "$_", c), [c, te] = io(), le = (e, t = E) => {
		let n = y(() => t().eventId === S(Y)?.eventId);
		var r = J(), i = O(r), a = (e) => {
			let n = y(() => s()("common.showActions"));
			{
				let r = (e) => {
					{
						let n = y(() => og.copyState[t().eventId] === "failed"), r = y(() => !P() && us(t()) !== null), i = y(() => S(dg) === "sending"), a = y(() => !P() && is(t(), N())), o = y(() => S(U) === "sending"), c = y(() => S(cg) ? s()("postHistory.openInExternalClient", { values: { client: S(cg) } }) : s()("postHistory.openInExternalClientFallback")), l = y(() => !P() && nm() && rt(t().kind) ? () => void th(t()) : void 0);
						lo(e, {
							order: "standard",
							get kind() {
								return t().kind;
							},
							get copyFailed() {
								return S(n);
							},
							get showBroadcast() {
								return S(r);
							},
							get broadcastSending() {
								return S(i);
							},
							get showDelete() {
								return S(a);
							},
							showDeleteSeparator: !0,
							get deletionSending() {
								return S(o);
							},
							onCopyPointerDown: (e) => og.captureCopyPointerPosition(t(), e),
							onCopyNevent: (e) => void og.handleCopyNevent(t(), e),
							get externalClientLabel() {
								return S(c);
							},
							onOpenExternalClient: () => function(e) {
								let t = oe(e, S(sg), dr.value);
								t && window.open(t, "_blank", "noopener,noreferrer");
							}(t()),
							onShowRawJson: () => function(e) {
								h.closeAllPostItemMenus(), m(ug, e, !0), m(lg, !0);
							}(t().rawEvent),
							get onRepost() {
								return S(l);
							},
							get repostPending() {
								return rm();
							},
							onBroadcastPointerDown: (e) => function(e, t) {
								m(a_, {
									eventId: e.eventId,
									...on(t.clientX, t.clientY)
								}, !0);
							}(t(), e),
							onBroadcastPost: (e) => void s2(t(), e),
							onOpenDeleteConfirm: () => function(e) {
								is(e, N()) && h.openDeleteConfirm(e);
							}(t())
						});
					}
				}, i = y(() => h.isPostMenuOpen(t().eventId)), a = y(() => lr(t().postedAt, ao(nn, "$locale", c)));
				ls(e, {
					get open() {
						return S(i);
					},
					onOpenChange: (e) => function(e, t) {
						t && h.closeAllPostItemMenus(), h.setPostMenuOpen(e, t);
					}(t().eventId, e),
					get triggerAriaLabel() {
						return S(n);
					},
					get tooltipContent() {
						return S(n);
					},
					enableTooltip: !0,
					get timestamp() {
						return S(a);
					},
					items: r,
					$$slots: { items: !0 }
				});
			}
		};
		H(i, (e) => {
			(S(n) || t().eventId && t().eventId === S(T)?.event?.id) && e(a);
		}), q(e, r);
	}, tt = (e, t = E, n = E) => {
		le(e, t);
	}, an = (e, t = E) => {
		let n = y(() => u0.getReadModel(t().eventId));
		var r = J(), i = O(r), a = (e) => {
			{
				let r = y(() => S(b) === t().eventId), i = y(() => S(b) === t().eventId ? s()("postHistory.hideReactions") : s()("postHistory.showReactionsWithCount", { values: { count: S(n).totalCount } }));
				uc(e, {
					get count() {
						return S(n).totalCount;
					},
					get expanded() {
						return S(r);
					},
					get ariaLabel() {
						return S(i);
					},
					onToggle: () => m(b, S(b) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		H(i, (e) => {
			S(n) && S(n).totalCount > 0 && e(a);
		}), q(e, r);
	}, cn = (e, t = E) => {
		let n = y(() => u0.getReadModel(t().eventId));
		var r = J(), i = O(r), a = (e) => {
			es(e, {
				get readModel() {
					return S(n);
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
		H(i, (e) => {
			S(n) && S(n).totalCount > 0 && S(b) === t().eventId && e(a);
		}), q(e, r);
	}, el = (e, t = E) => {
		let n = y(() => l0.getReadModel(t().eventId));
		var r = J(), i = O(r), a = (e) => {
			{
				let r = y(() => S(o_) === t().eventId);
				cc(e, {
					get totalMsat() {
						return S(n).totalMsat;
					},
					get count() {
						return S(n).count;
					},
					get expanded() {
						return S(r);
					},
					onToggle: () => m(o_, S(o_) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		H(i, (e) => {
			S(n) && e(a);
		}), q(e, r);
	}, tl = (e, t = E) => {
		let n = y(() => l0.getReadModel(t().eventId));
		var r = J(), i = O(r), a = (e) => {
			nc(e, {
				get readModel() {
					return S(n);
				},
				get rxNostr() {
					return j();
				}
			});
		};
		H(i, (e) => {
			S(n) && S(o_) === t().eventId && e(a);
		}), q(e, r);
	}, nl = (e) => {
		ns(e, {
			type: "channel",
			onClick: () => $("channel")
		});
	}, ol = (e) => {
		{
			let t = y(() => !sp());
			ns(e, {
				type: "mention",
				get disabled() {
					return S(t);
				},
				onClick: i2
			});
		}
	}, cl = (e) => {
		var t = nu(), n = k(t), r = k(n), i = k(r);
		ol(i), g(r), g(n);
		var a = A(n, 6), o = (e) => {
			var t = tu();
			q(e, t);
		};
		H(a, (e) => {
			S(sm) && e(o);
		}), g(t), q(e, t);
	}, ll = (e, t = E, n) => {
		let r = na(() => ca(n?.(), !1));
		var a = J(), o = O(a), s = (e) => {
			var n = ru(), a = O(n);
			{
				let e = (e) => {
					{
						let t = (e) => {
							an(e, () => S(Y));
						}, n = y(() => P() ? void 0 : () => $("reaction")), r = y(() => l0.getReadModel(S(Y).eventId) ? el : void 0), i = y(() => !P() && S(G).includes("reply") ? () => $("reply") : void 0), a = y(() => !P() && S(G).includes("quote") ? () => {
							$("quote");
						} : void 0);
						rs(e, {
							get post() {
								return S(Y);
							},
							get onReactionPost() {
								return S(n);
							},
							get onZapPost() {
								return S(sm);
							},
							get zapExtras() {
								return S(r);
							},
							get onReplyPost() {
								return S(i);
							},
							get onQuotePost() {
								return S(a);
							},
							reactionExtras: t,
							$$slots: { reactionExtras: !0 }
						});
					}
				}, n = (e) => {
					le(e, () => S(Y));
				}, o = y(() => cr(S(Y).postedAt));
				i(a, {
					get formattedDate() {
						return S(o);
					},
					get leading() {
						return t();
					},
					get wideLeading() {
						return S(r);
					},
					actions: e,
					trailing: n,
					$$slots: {
						actions: !0,
						trailing: !0
					}
				});
			}
			var o = A(a, 2);
			cn(o, () => S(Y));
			var s = A(o, 2);
			tl(s, () => S(Y)), q(e, n);
		};
		H(o, (e) => {
			S(Y) && e(s);
		}), q(e, a);
	}, op = D(t, "initialInput", 3, ""), sp = D(t, "canApplyMention", 3, !0), cp = D(t, "inboundInteractionSave", 3, null), j = D(t, "rxNostr", 3, void 0), M = D(t, "relayConfig", 3, null), lp = D(t, "profileService", 3, void 0), up = D(t, "resolver", 19, ul), dp = D(t, "deletionChecker", 19, sl), em = D(t, "relatedResolver", 3, void 0), tm = D(t, "quoteResolver", 3, void 0), N = D(t, "pubkeyHex", 3, null), P = D(t, "readOnly", 3, !1), nm = D(t, "onRepostPost", 3, void 0), rm = D(t, "repostPending", 3, !1), im = D(t, "onRetryRepostSave", 3, void 0), am = D(t, "repostSaveFailure", 3, null), om = D(t, "onZapPost", 3, void 0), sm = y(() => P() ? void 0 : om()), F = v(null), cm = v(!1), lm = ee({
		getTarget: () => t.show ? S(F) : null,
		getProfileService: () => lp()
	}), um, dm = v(null), eh = 0;
	ro(() => (t.show, N(), eh++, m(dm, null), () => um?.invalidateScope("composer-repost"))), so(() => um?.reset());
	async function th(e) {
		if (!nm() || rm()) return;
		m(dm, null);
		let n = eh, r = e.eventId, i = await nm()(e, (e, n) => (um ??= ln({
			getShow: () => t.show,
			getRxNostr: () => j(),
			getRelayConfig: () => M()
		})).prepareRepostTarget({
			relationKind: "repost",
			scopeKey: "composer-repost",
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: n
		}, e));
		t.show && n === eh && o2(r) && m(dm, i, !0);
	}
	let I = v(""), nh = v(null), L = v(null), rh = y(() => se(S(I))), ih = v(null), ah = v(null), oh, R = v("empty"), z = v(null), B = v(null), sh = v(null), ch = v(null), lh = v(0), V = 0, uh = /* @__PURE__ */ new Set(), dh, eg = null, tg = null, ng = v(ur([])), rg = v(-1), ig = v(!1), ag = v(null), h = lc(), og = ec(), sg = y(() => ({
		client: l.externalNostrClient,
		customUrlTemplate: l.externalNostrClientCustomUrl
	})), cg = y(() => et(S(sg))), lg = v(!1), ug = v(null), dg = v(void 0), U = v(void 0), e_ = v(!1), t_ = v(0), n_ = v(0), r_ = v("postHistory.broadcastSent"), i_, a_ = v(void 0), b = v(null), o_ = v(null), G = y(() => S(B) ? rr(S(B).event.kind, [1, 1111].includes(S(B).event.kind) || !!S(B).channelQuery) : []), K = y(() => S(B)?.event ?? S(sh)), s_ = y(() => S(F) ?? (t.onApplyMention && S(B)?.event.kind === 0 ? {
		pubkey: S(B).event.pubkey,
		relayHints: S(B).relayHints
	} : null)), c_ = y(() => S(s_) ? oa(S(s_).pubkey, aa.getReactiveEntry(S(s_).pubkey)?.profile ?? S(B)?.authorProfile) : ""), l_ = function(e) {
		let t = `composer-target-related:${++al}`, n = e.resolver ?? ln({
			getShow: e.getShow,
			getRxNostr: e.getRxNostr,
			getRelayConfig: e.getRelayConfig,
			requireFullVerification: !0,
			loadRepostTarget: dt
		}), r = 0, i = v(!1), a = () => oo(() => {
			r++, m(i, !1), n.invalidateScope(t), e.resolver || n.reset();
		});
		function s(e, t = !1) {
			let a = r;
			m(i, !1), (t ? n.retryTarget(e) : n.ensureTarget(e)).catch(() => {
				r === a && m(i, !0);
			});
		}
		function c(e) {
			return ci(e.event.kind) ? o(e.event) : e.event.kind === 9735 ? ue(e.event) : lt(e.event);
		}
		function l(e) {
			let n = c(e).reference;
			return n ? {
				targetEventId: n.eventId,
				authorHint: n.authorHint,
				relayHints: dc.sanitizeExternalRelayUrls([...n.relayHints, ...e.relayHints]),
				sourceEventId: e.event.id,
				relationKind: ci(e.event.kind) ? "repost" : e.event.kind === 9735 ? "zap" : "reaction",
				scopeKey: t
			} : null;
		}
		return ro(() => {
			let t = e.getShow(), n = e.getTarget();
			return e.getRxNostr(), e.getRelayConfig(), e.getPubkey(), oo(() => {
				if (a(), t && n && f(n.event.kind)) {
					let e = l(n);
					e && s(e);
				}
			}), a;
		}), so(a), {
			getPreview: function() {
				let r = e.getTarget();
				if (!e.getShow() || !r || !f(r.event.kind)) return null;
				n.getScopeRevision(t);
				let a = c(r), o = {
					event: null,
					profile: null,
					relayHints: []
				};
				if (S(i)) return {
					...o,
					status: "error"
				};
				if (!a.reference) return {
					...o,
					status: a.status
				};
				let s = n.getTargetSnapshot(a.reference.eventId);
				return s?.errorCode === "invalid_event" ? {
					...o,
					status: "invalid-target"
				} : ci(r.event.kind) ? ce(r.event, s, ot) : s?.event && !ri(s.event, a.reference) ? {
					...o,
					status: "invalid-target"
				} : s?.event && !ot.includes(s.event.kind) ? {
					...o,
					status: "unsupported-target-kind"
				} : {
					status: s?.status ?? "loading",
					event: s?.event ?? null,
					profile: s?.profile ?? null,
					relayHints: s?.relayHints ?? a.reference.relayHints
				};
			},
			retry: function() {
				let t = e.getTarget();
				if (!e.getShow() || !t || !f(t.event.kind)) return;
				let n = l(t);
				n && s(n, !0);
			}
		};
	}({
		getShow: () => t.show,
		getTarget: () => S(B),
		getRxNostr: () => j(),
		getRelayConfig: () => M(),
		getPubkey: () => N(),
		resolver: oo(() => em())
	}), T = y(() => l_.getPreview()), _ = y(() => S(B) && [6, 16].includes(S(B).event.kind) ? S(T) : null), u_ = y(() => S(T)?.status === "resolved" && S(T).event ? a(S(T).event, S(T).relayHints) : null), d_ = y(() => S(T)?.status === "resolved" && S(T).event?.kind === 42 ? [a(S(T).event, S(T).relayHints)] : []), e1 = rc({
		getShow: () => t.show,
		getPosts: () => S(d_),
		getRxNostr: () => j(),
		getRelayConfig: () => M(),
		getIsSearchMode: () => !1
	}), t1 = y(() => S(d_)[0] ? e1.getChannelText(S(d_)[0], s()) : null), n1 = y(() => S(B) ? d(S(B).event) : null), r1 = y(() => S(T)?.event ? f(S(T).event.kind) ? u(S(T).event) : ap(S(T).event) : null), i1 = y(() => S(B) ? [
		0,
		6,
		7,
		16,
		40,
		9735
	].includes(S(B).event.kind) ? S(T)?.status === "resolved" && S(T).event && !f(S(T).event.kind) ? [{
		event: S(T).event,
		relayHints: S(T).relayHints
	}] : [] : [{
		event: S(B).event,
		relayHints: S(B).relayHints
	}] : []), a1 = oi({
		getShow: () => t.show,
		getSourceEvents: () => S(i1),
		getRxNostr: () => j(),
		getRelayConfig: () => M(),
		getOwner: () => N(),
		resolver: oo(() => tm())
	});
	function o1(e) {
		return a1.getQuotePreviews(e).length > 0;
	}
	function s1(e, t) {
		return il({
			ownerPubkey: N(),
			structure: e,
			relayHints: t,
			rxNostr: j(),
			relayConfig: M()
		});
	}
	function c1(e) {
		return e === 6 ? "repost.entry" : e === 16 ? "composerTarget.genericRepost" : "composerTarget.reaction";
	}
	let l1 = y(() => S(T)?.status === "loading" ? "composerTarget.relatedLoading" : S(T)?.status === "deleted" ? "composerTarget.relatedDeleted" : S(T)?.status === "unsupported-reference" || S(T)?.status === "unsupported-target-kind" ? "composerTarget.relatedUnsupported" : S(T)?.status === "invalid-reference" || S(T)?.status === "invalid-target" || S(T)?.status === "outer-target-kind-mismatch" ? "composerTarget.relatedInvalid" : "composerTarget.relatedMissing"), u1 = y(() => S(K) ? S(K).created_at * 1e3 : 0), Y = y(() => S(B) ? function(e) {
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
	}(S(B)) : null), d1 = y(() => S(B)?.authorProfile ?? S(ch)), e0 = y(() => {
		let e = S(K)?.pubkey;
		return e ? S(d1)?.displayName?.trim() || S(d1)?.name?.trim() || r(e) : "";
	}), t0 = y(() => {
		var e;
		if (S(F) && !S(B)) return lm.model;
		if (!S(K) || !la(S(K).kind)) return null;
		let t = S(K).kind === 40 ? S(B)?.channelContext : null;
		return (e = t ? nt(S(K), t, S(B)?.channelPictureCacheEligible ?? !1) : tr({
			kind: S(K).kind,
			eventId: S(K).id,
			sourceContent: S(K).content,
			tags: S(K).tags
		})).metadata ? {
			...e,
			metadata: e.metadata
		} : null;
	}), n0 = y(() => {
		if (S(t0)) return S(t0).metadata.about;
		if (!S(K) || f(S(K).kind)) return "";
		let e = nr(S(K).content, S(K).tags);
		return S(K) === S(B)?.event ? er({
			content: e,
			tags: S(K).tags
		}) : e;
	}), r0 = y(() => n(S(n0))), i0 = y(() => S(K)?.id ?? S(F)?.pubkey ?? ""), a0 = ne(), o0 = y(() => S(i0) && S(n0) ? [{
		eventId: S(i0),
		content: S(r0).content,
		forceCollapsible: S(r0).exceedsRenderLimit
	}] : []), X = cs({
		getShow: () => t.show,
		getPosts: () => [...S(o0), ...Object.values(a0.entries)],
		getContainer: () => S(L),
		getScrollContainer: () => S(L)?.closest(".dialog-content") ?? null
	});
	p({
		...X,
		registerPreview: a0.registerPreview,
		unregisterPreview: a0.unregisterPreview
	});
	let s0 = ct({
		getShow: () => t.show,
		getRxNostr: () => j()
	}), c0 = y(() => {
		let e = S(B) && st(S(B).event.kind) ? [{
			eventId: S(B).event.id,
			relayHints: [...S(B).relayHints],
			targetAuthorPubkey: S(B).event.pubkey,
			targetKind: S(B).event.kind
		}] : [];
		return S(T)?.status === "resolved" && S(T).event && st(S(T).event.kind) && e.push({
			eventId: S(T).event.id,
			relayHints: [...S(T).relayHints],
			targetAuthorPubkey: S(T).event.pubkey,
			targetKind: S(T).event.kind
		}), e;
	}), l0 = oc({
		getShow: () => t.show,
		getOwnerPubkey: () => N(),
		getTargets: () => [S(Y), S(u_)].filter((e) => !!e),
		getRxNostr: () => j()
	}), u0 = ac({
		getShow: () => t.show,
		getPubkeyHex: () => N(),
		getRxNostr: () => j(),
		getRelayConfig: () => M(),
		getTargets: () => S(c0),
		profileSync: s0,
		source: "composer-target-display",
		readOlderPages: !0
	});
	as(u0.requestReactorProfile);
	let d0 = y(() => S(B) && st(S(B).event.kind) ? u0.getReadModel(S(B).event.id) : null), Z = y(() => {
		if (S(B)?.event.kind !== 7) return null;
		let { event: e } = S(B);
		return ts([{
			kind: 7,
			content: e.content,
			tags: e.tags,
			eventId: e.id,
			authorPubkey: e.pubkey,
			createdAt: e.created_at
		}]).groups[0] ?? null;
	});
	function ev(e) {
		let t = Q.emojiImageMetaByUrl[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 22 * t : 22}px;height:22px;`;
	}
	let tv = y(() => !!S(B) && S(b) === S(B).event.id), nv = null;
	ro(() => {
		let e = t.show && S(B) && st(S(B).event.kind) ? S(B).event.id : null;
		e !== nv && (nv = e, m(b, null), s0.reset());
	});
	function rv() {
		S(B) && S(d0)?.totalCount && m(b, S(tv) ? null : S(B).event.id, !0);
	}
	function iv(e) {
		return S(tv) ? s()("postHistory.hideReactions") : s()("postHistory.showReactionsWithCount", { values: { count: e } });
	}
	let av = X.previewRef, ov = y(() => S(o0)[0]), sv = y(() => S(ov) ? X.isPostExpanded(S(ov)) : !1), cv = y(() => S(sv) ? S(n0) : S(r0).content), lv = y(() => S(K) && f(S(K).kind) ? u(S(K)) : S(t0) ? S(t0) : tr({
		sourceContent: S(n0),
		kind: S(K)?.kind,
		tags: S(K)?.tags ?? [],
		eventId: S(K)?.id
	})), uv = y(() => S(t0) || S(cv) === S(n0) ? S(lv) : tr({
		sourceContent: S(n0),
		kind: S(K)?.kind,
		eventId: S(K)?.id,
		displayContent: S(lv).hasRenderableText ? S(cv) : "",
		tags: S(K)?.tags ?? [],
		media: S(lv).media
	})), dv = y(() => {
		let e = new Set(S(uv).previewContent.emojiUrls);
		for (let t of S(r1)?.previewContent.emojiUrls ?? []) e.add(t);
		for (let t of a1.getEmojiUrls()) e.add(t);
		if (S(b)) for (let t of u0.getReadModel(S(b))?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		return [...e];
	}), ey = y(() => S(lv).hasRenderableText), ty = y(() => !!S(ov) && S(ey) && X.shouldCollapsePost(S(ov))), ny = y(() => S(i0) ? `composer-target-preview-content-${S(i0)}` : ""), ry = y(() => {
		let e = S(B)?.channelContext?.about;
		return e ? ae(rl(e), 200) : "";
	}), iy = y(() => {
		let e = S(B)?.channelContext;
		return e ? e.name?.trim() || `ID: ${de(e.eventId, 12, 8)}` : "";
	}), ay = y(() => {
		let e = S(B)?.channelCreatorPubkey;
		return e ? S(B)?.channelCreatorProfile?.displayName?.trim() || S(B)?.channelCreatorProfile?.name?.trim() || r(e) : "";
	}), oy = y(() => S(R) === "parsing" ? s()("composerTarget.parsing") : S(R) === "debouncing" || S(R) === "event-loading" ? s()("composerTarget.checking") : S(R) === "channel-loading" ? s()("composerTarget.channelLoading") : S(R) === "profile-loading" ? s()("composerTarget.profileLoading") : S(z) ? S(z) === "unsupported" ? s()("composerTarget.unsupportedFormat") : S(z) === "secret-key" ? s()("composerTarget.secretKey") : S(z) === "invalid" ? s()("composerTarget.invalidFormat") : S(z) === "not-found" ? s()("composerTarget.notFound") : S(z) === "timeout" ? s()("composerTarget.timeout") : S(z) === "mismatch" ? s()("composerTarget.mismatch") : S(z) === "deleted" ? s()("composerTarget.deleted") : S(z) === "channel-unavailable" ? s()("composerTarget.channelUnavailable") : s()("composerTarget.fetchFailed") : ""), sy = y(() => S(z) === "not-found" || S(z) === "timeout" || S(z) === "network" || S(z) === "channel-unavailable" || S(z) === "nostr-not-ready"), cy = y(() => S(R) === "debouncing" || S(R) === "event-loading" || S(R) === "channel-loading" || S(R) === "profile-loading"), Q = dn({
		getShow: () => t.show && S(dv).length > 0,
		getEmojiUrls: () => S(dv),
		onStateChanged: () => X.remeasure()
	});
	function ly() {
		dh !== void 0 && (clearTimeout(dh), dh = void 0), eg?.cancel(), eg = null, tg?.cancel(), tg = null;
	}
	function uy() {
		i_ !== void 0 && (clearTimeout(i_), i_ = void 0), m(e_, !1), m(a_, void 0);
	}
	function dy() {
		um?.reset(), um = void 0, eh++, m(dm, null), h.reset(), og.resetState(), m(lg, !1), m(ug, null), m(dg, void 0), m(U, void 0), uy();
	}
	function e2() {
		V += 1, u2(), ly(), m(I, ""), m(R, "empty"), m(z, null), m(B, null), m(F, null), m(sh, null), m(ch, null), m(lh, 0), m(b, null), s0.reset(), dy(), Q.resetState(), m(ng, [], !0), m(rg, -1), m(ig, !1), m(ag, null);
	}
	async function t2(e, t) {
		if (!j()) {
			V === t && (m(R, "error"), m(z, "nostr-not-ready"));
			return;
		}
		eg = up().resolve({
			pointer: e,
			rxNostr: j(),
			relayConfig: M(),
			profileService: lp(),
			onPhase: (e) => {
				V === t && m(R, e, !0);
			}
		});
		let n = await eg.promise;
		V === t && n.status !== "cancelled" && (eg = null, n.status === "resolved" ? (m(B, n.target, !0), n.target.event.kind === 0 && m(F, {
			pubkey: n.target.event.pubkey,
			relayHints: n.target.relayHints
		}), m(sh, null), m(ch, null), m(R, "ready"), m(z, null), n2(n.target, t)) : (m(B, n.target ?? null, !0), m(sh, S(B) ? null : n.event ?? null, !0), m(ch, S(B) ? null : n.authorProfile ?? null, !0), m(R, "error"), m(z, n.reason, !0), n.target && n2(n.target, t)));
	}
	async function n2(e, t) {
		if (!j()) return;
		let n = dp().check({
			event: e.event,
			relayHints: e.relayHints,
			rxNostr: j(),
			relayConfig: M()
		});
		tg = n;
		let r = await n.promise;
		tg === n && V === t && (tg = null, r && (dy(), m(B, null), S(F) || (m(R, "error"), m(z, "deleted"))));
	}
	function r2() {
		m(lh, S(lh) + 1);
	}
	function i2() {
		S(s_) && sp() && t.onApplyMention?.({
			...S(s_),
			label: S(c_)
		}) && c2();
	}
	async function $(e) {
		if (P() || !S(B)) return !1;
		let n = S(B), r = V, i = await t.onApply(e, {
			source: "manual",
			kind: S(B).event.kind,
			eventId: S(B).event.id,
			relayHints: [...S(B).fetchedRelayUrl ? [S(B).fetchedRelayUrl] : [], ...S(B).relayHints],
			authorPubkey: S(B).event.pubkey,
			event: S(B).event,
			channelQuery: S(B).channelQuery,
			isCurrent: () => t.show && V === r && S(B) === n
		});
		return i && t.show && S(B) === n && V === r && c2(), i;
	}
	async function a2(e, n) {
		if (P()) return !1;
		let r = V, i = S(B), a = await t.onApply(e, {
			...re(n),
			source: "manual",
			relayHints: [
				...n.fetchedRelays ?? [],
				...n.acceptedRelays,
				...n.relayHints
			],
			isCurrent: () => t.show && V === r && S(B) === i
		});
		return a && t.show && V === r && S(B) === i && c2(), a;
	}
	function o2(e) {
		return S(B)?.event.id === e || uh.has(e) || S(T)?.event?.id === e;
	}
	async function s2(e, t) {
		if (S(dg) === "sending") return;
		let n = V, r = e.eventId, i = function(e, t) {
			if (S(a_)?.eventId === e.eventId) return {
				x: S(a_).x,
				y: S(a_).y
			};
			let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
			return on(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
		}(e, t);
		m(dg, "sending");
		let a = await ss.broadcast({
			post: e,
			rxNostr: j()
		});
		V === n && (m(dg, void 0), o2(r) && function(e, t) {
			uy(), m(t_, e.x, !0), m(n_, e.y, !0), m(r_, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), m(e_, !0), i_ = setTimeout(() => {
				m(e_, !1), i_ = void 0;
			}, 1800);
		}(i, a));
	}
	function c2() {
		e2(), t.onClose();
	}
	function l2() {
		S(I).trim().length !== 0 && (m(I, ""), S(nh)?.focus({ preventScroll: !0 }));
	}
	function u2() {
		clearTimeout(oh), m(ah, null);
	}
	function d2(e) {
		u2(), t.show && (m(ah, e, !0), oh = setTimeout(u2, 1800));
	}
	async function e4() {
		S(rh) && d2(await li(S(rh), "URL", navigator, window) ? "common.copySuccess" : "postHistory.copyFailed");
	}
	async function t4() {
		S(rh) && (await eu(S(rh)) || d2("composerTarget.shareFailed"));
	}
	function n4(e) {
		m(ng, e.mediaList, !0), m(rg, e.index, !0), m(ag, e.focusOrigin, !0), m(ig, !0);
	}
	ro(() => {
		let e = cp();
		t.show && e?.revision && u0.refreshCachedReactions(e.parentEventIds).catch(() => void 0);
	}), ro(() => {
		let e = op();
		t.show && oo(() => m(I, e, !0));
	}), ro(() => {
		t.show || e2();
	}), ro(() => {
		if (!t.show) return;
		let e = S(I);
		S(lh);
		let n = ++V;
		uh.clear(), ly(), dy(), m(B, null), m(F, null), m(sh, null), m(ch, null), m(z, null), m(R, "parsing");
		let r = sn(e);
		if (r.status === "empty") {
			m(R, "empty");
			return;
		}
		if (r.status === "unsupported") {
			m(R, "error"), m(z, "unsupported");
			return;
		}
		if (r.status === "profile") {
			if (!t.onApplyMention) {
				m(R, "error"), m(z, "unsupported");
				return;
			}
			m(F, r.profile), m(R, "ready");
			return;
		}
		if (r.status === "secret-key") {
			m(R, "error"), m(z, "secret-key");
			return;
		}
		if (r.status === "invalid") {
			m(R, "error"), m(z, "invalid");
			return;
		}
		let i = r.pointer;
		return m(R, "debouncing"), dh = setTimeout(() => {
			dh = void 0, t2(i, n);
		}, 250), () => {
			dh !== void 0 && (clearTimeout(dh), dh = void 0);
		};
	}), ro(() => {
		let e = lm.sourceEventId, n = j();
		if (!t.show || !S(F) || !e || !n || oo(() => S(B)?.event.id === e)) return;
		let { pubkey: r, relayHints: i } = S(F), a = V, o = oo(() => up().resolve({
			pointer: {
				format: "nevent",
				eventId: e,
				authorHint: r,
				kindHint: 0,
				relayHints: [...lm.sourceRelay ? [lm.sourceRelay] : [], ...i]
			},
			rxNostr: n,
			relayConfig: M(),
			profileService: lp()
		}));
		return m(cm, !0), o.promise.catch(() => null).then((e) => {
			V === a && e?.status !== "cancelled" && (m(cm, !1), e?.status === "resolved" && (S(B) && S(B).event.created_at >= e.target.event.created_at || (S(B) && uh.add(S(B).event.id), m(B, e.target, !0), n2(e.target, a))));
		}), () => {
			o.cancel(), m(cm, !1);
		};
	}), so(() => {
		V += 1, ly(), uy(), u2(), og.resetState(), s0.dispose();
	});
	var r4 = rp(), i4 = O(r4);
	{
		let e = (e) => {
			var t = au(), n = O(t);
			os(n, {
				get result() {
					return S(dm);
				},
				get saveFailure() {
					return am();
				},
				get pending() {
					return rm();
				},
				get onRetrySave() {
					return im();
				}
			});
			var r = A(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = y(() => s()("global.close"));
						ie(e, ua(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return S(t);
							},
							children: (e, t) => {
								var n = iu();
								w((e) => x(n, "aria-label", e), [() => s()("global.close")]), q(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				ea(r, () => uo, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			q(e, t);
		}, n = y(() => s()("composerTarget.title")), r = y(() => s()("composerTarget.description"));
		it(i4, {
			get open() {
				return t.show;
			},
			onOpenChange: (e) => !e && c2(),
			get title() {
				return S(n);
			},
			get description() {
				return S(r);
			},
			contentClass: "composer-target-dialog",
			footerVariant: "close-button",
			onOpenAutoFocus: function(e) {
				e.preventDefault(), S(nh)?.focus({ preventScroll: !0 });
			},
			onInteractOutside: function(e, t) {
				t instanceof Element && t.closest(".ehagaki-pswp") !== null && e.preventDefault();
			},
			onEscapeKeydown: function(e) {
				S(ig) && e.preventDefault();
			},
			footer: e,
			children: (e, t) => {
				var n = ep(), r = O(n);
				{
					let e = (e) => {
						var t = lu(), n = k(t), r = (e) => {
							tn(e, {
								get eventId() {
									return S(B).channelContext.eventId;
								},
								get pictureUrl() {
									return S(B).channelContext.picture;
								},
								get cacheEligible() {
									return S(B).channelPictureCacheEligible;
								},
								alt: "",
								className: "channel-picture"
							});
						};
						H(n, (e) => {
							S(B)?.channelContext?.picture && e(r);
						});
						var i = A(n, 2), a = k(i), o = C(a, !0), c = A(a, 2), l = (e) => {
							var t = ou(), n = C(t, !0);
							w(() => W(n, S(ry))), q(e, t);
						};
						H(c, (e) => {
							S(ry) && e(l);
						});
						var u = A(c, 2), ee = (e) => {
							var t = su(), n = C(t);
							w((e) => {
								x(t, "title", S(ay)), W(n, `${e ?? ""}: ${S(ay) ?? ""}`);
							}, [() => s()("composerTarget.creator")]), q(e, t);
						};
						H(u, (e) => {
							S(ay) && e(ee);
						});
						var te = A(u, 2), d = (e) => {
							var t = cu(), n = C(t, !0);
							w((e) => W(n, e), [() => S(B).channelContext.channelRelays.join("\n")]), q(e, t);
						};
						H(te, (e) => {
							S(B)?.channelContext?.channelRelays?.length && e(d);
						}), g(i), g(t), w(() => {
							x(a, "title", S(iy)), W(o, S(iy));
						}), q(e, t);
					}, t = (e, t = E) => {
						{
							let n = y(() => a1.getQuotePreviews(t()));
							ir(e, {
								get previews() {
									return S(n);
								},
								get getModel() {
									return a1.getModel;
								},
								get getNestedPreviews() {
									return a1.getNestedQuotePreviews;
								},
								get getNestedModel() {
									return a1.getNestedModel;
								},
								getSensitiveBodyLoader: s1,
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								onImageOpen: (e) => n4({
									...e,
									focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null
								}),
								get onRetry() {
									return a1.retryQuotePreview;
								}
							});
						}
					}, n = (e, n = E) => {
						t(e, () => n().eventId);
					}, st = (e) => {
						var n = J(), r = O(n), i = (e) => {
							t(e, () => S(T).event.id);
						};
						H(r, (e) => {
							S(T)?.event && e(i);
						}), q(e, n);
					}, ct = (e) => {
						var n = J(), r = O(n), i = (e) => {
							t(e, () => S(B).event.id);
						};
						H(r, (e) => {
							S(B) && e(i);
						}), q(e, n);
					}, lt = (e, t = E) => {
						{
							let n = (e) => {
								var t = J(), n = O(t), r = (e) => {
									var t = au(), n = O(t), r = (e) => {
										var t = uu();
										w(() => x(t, "id", S(ny))), q(e, t);
									};
									H(n, (e) => {
										S(uv).hasRenderableText || e(r);
									});
									var i = A(n, 2);
									di(i, {
										get expanded() {
											return S(sv);
										},
										get controls() {
											return S(ny);
										},
										onToggle: () => X.togglePostExpanded(S(ov).eventId)
									}), q(e, t);
								};
								H(n, (e) => {
									S(ov) && S(ty) && e(r);
								}), q(e, t);
							}, r = y(() => S(K) ? il({
								ownerPubkey: N(),
								structure: S(K),
								relayHints: S(B)?.relayHints,
								rxNostr: j(),
								relayConfig: M()
							}) : void 0), i = y(() => S(uv).hasRenderableText && !S(sv) && S(ty)), a = y(() => S(B) && S(K) === S(B).event && o1(S(B).event.id) ? ct : void 0);
							en(e, {
								get model() {
									return S(uv);
								},
								get loadSensitiveBody() {
									return S(r);
								},
								get contentWarningEventId() {
									return S(i0);
								},
								density: "dialog",
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								get previewContentId() {
									return S(ny);
								},
								contentClass: "event-content",
								collapsedContentClass: "event-content-collapsed",
								get renderWhenEmpty() {
									return S(ty);
								},
								get isTextCollapsed() {
									return S(i);
								},
								get previewCollapseAction() {
									return av;
								},
								get previewCollapseEventId() {
									return S(i0);
								},
								onImageOpen: n4,
								get footer() {
									return t();
								},
								get afterContentAndMedia() {
									return S(a);
								},
								betweenContentAndMedia: n,
								$$slots: { betweenContentAndMedia: !0 }
							});
						}
					}, ut = (e) => {
						var t = du(), n = k(t);
						{
							let e = y(() => S(K)?.pubkey ?? ""), t = y(() => S(d1)?.displayName), r = y(() => S(d1)?.name), i = y(() => S(d1)?.picture ?? "");
							ui(n, {
								get pubkeyHex() {
									return S(e);
								},
								get displayName() {
									return S(t);
								},
								get name() {
									return S(r);
								},
								get src() {
									return S(i);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var r = A(n, 2), i = C(r, !0);
						g(t), w(() => W(i, S(e0))), q(e, t);
					};
					var o = k(r), c = k(o), l = C(c, !0), u = A(c, 2), ee = k(u);
					{
						let e = (e) => {
							var t = au(), n = O(t);
							{
								let e = y(() => !S(rh));
								ea(n, () => sr, (t, n) => {
									n(t, {
										class: "menu-action-button",
										get disabled() {
											return S(e);
										},
										onSelect: () => void e4(),
										children: (e, t) => {
											var n = ed(), r = A(O(n), 2), i = C(r, !0);
											w((e) => W(i, e), [() => s()("composerTarget.copyLink")]), q(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var r = A(n, 2), i = (e) => {
								var t = J(), n = O(t);
								{
									let e = y(() => !S(rh));
									ea(n, () => sr, (t, n) => {
										n(t, {
											class: "menu-action-button",
											get disabled() {
												return S(e);
											},
											onSelect: () => void t4(),
											children: (e, t) => {
												var n = td(), r = A(O(n), 2), i = C(r, !0);
												w((e) => W(i, e), [() => s()("composerTarget.shareLink")]), q(e, n);
											},
											$$slots: { default: !0 }
										});
									});
								}
								q(e, t);
							}, a = y(() => dl(S(rh) ?? un()));
							H(r, (e) => {
								S(a) && e(i);
							}), q(e, t);
						}, t = y(() => s()("composerTarget.openMenu"));
						ls(ee, {
							get triggerAriaLabel() {
								return S(t);
							},
							triggerClassName: "post-history-heading-menu-trigger",
							align: "end",
							restoreFocusOnClose: !0,
							items: e,
							$$slots: { items: !0 }
						});
					}
					g(u), eo(u, (e) => m(ih, e), () => S(ih)), g(o);
					var te = A(o, 2), d = C(te, !0), ne = A(te, 2), re = k(ne);
					da(re), eo(re, (e) => m(nh, e), () => S(nh));
					var f = A(re, 2), p = (e) => {
						{
							let t = y(() => s()("composerTarget.clearInput"));
							ie(e, {
								type: "button",
								className: "composer-target-clear-button",
								variant: "default",
								shape: "square",
								contentLayout: "icon",
								get ariaLabel() {
									return S(t);
								},
								onClick: l2,
								get onmousedown() {
									return ii;
								},
								get ontouchstart() {
									return ii;
								},
								children: (e, t) => {
									var n = nd();
									q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
					}, ae = y(() => S(I).trim().length > 0);
					H(f, (e) => {
						S(ae) && e(p);
					}), g(ne);
					var oe = A(ne, 2), se = (e) => {
						var t = id(), n = k(t), r = k(n);
						lt(r);
						var a = A(r, 2), o = (e) => {
							var t = rd(), n = C(t, !0);
							w((e) => W(n, e), [() => s()("composerTarget.profileLoading")]), q(e, t);
						};
						H(a, (e) => {
							(lm.loading || S(cm)) && e(o);
						}), g(n);
						var c = A(n, 2), l = (e) => {
							i(e, {
								formattedDate: "",
								get actions() {
									return cl;
								}
							});
						};
						H(c, (e) => {
							P() || e(l);
						}), g(t), eo(t, (e) => m(L, e), () => S(L)), w((e) => x(t, "aria-label", e), [() => s()("composerTarget.preview")]), q(e, t);
					};
					H(oe, (e) => {
						S(F) && !S(K) && e(se);
					});
					var ce = A(oe, 2), ue = (e) => {
						var t = ad();
						let n;
						var r = k(t), i = (e) => {
							si(e, {
								showLoader: !0,
								get text() {
									return S(oy);
								},
								customClass: "composer-target-loading"
							});
						}, a = (e) => {
							var t = ou(), n = C(t, !0);
							w(() => W(n, S(oy))), q(e, t);
						};
						H(r, (e) => {
							S(cy) ? e(i) : e(a, -1);
						});
						var o = A(r, 2), c = (e) => {
							ie(e, {
								onClick: r2,
								children: (e, t) => {
									sa();
									var n = ia();
									w((e) => W(n, e), [() => s()("postHistory.contextRetry")]), q(e, n);
								},
								$$slots: { default: !0 }
							});
						};
						H(o, (e) => {
							S(sy) && e(c);
						}), g(t), w(() => n = no(t, 1, "target-status svelte-19ui8fd", null, n, { error: S(R) === "error" })), q(e, t);
					};
					H(ce, (e) => {
						S(oy) && e(ue);
					});
					var de = A(ce, 2), et = (e) => {
						var t = sd(), r = k(t);
						{
							let e = y(() => P() ? void 0 : (e) => e.eventId === S(Y)?.eventId ? $("reaction") : a2("reaction", e)), t = y(() => P() ? void 0 : async (e) => {
								await (e.eventId === S(Y)?.eventId ? $("reply") : a2("reply", e));
							}), i = y(() => P() ? void 0 : (e) => {
								e.eventId === S(Y)?.eventId ? $("quote") : a2("quote", e);
							}), a = y(() => S(r1) ?? void 0), o = y(() => S(_).event && o1(S(_).event.id) ? n : void 0), c = y(() => S(_).event && [
								6,
								7,
								16
							].includes(S(_).event.kind) ? s()(c1(S(_).event.kind)) : null), l = y(() => S(_).event ? il({
								ownerPubkey: N(),
								structure: S(_).event,
								relayHints: S(_).relayHints,
								rxNostr: j(),
								relayConfig: M()
							}) : void 0);
							sc(r, {
								get post() {
									return S(Y);
								},
								get onReactionPost() {
									return S(e);
								},
								get onZapPost() {
									return S(sm);
								},
								get onReplyPost() {
									return S(t);
								},
								get onQuotePost() {
									return S(i);
								},
								get reactionExtras() {
									return an;
								},
								get reactionDetails() {
									return cn;
								},
								get preview() {
									return S(_);
								},
								get author() {
									return ut;
								},
								get footerMenu() {
									return le;
								},
								get menu() {
									return tt;
								},
								get channelText() {
									return S(t1);
								},
								get model() {
									return S(a);
								},
								get targetQuotes() {
									return S(o);
								},
								get targetLabel() {
									return S(c);
								},
								get onRetry() {
									return l_.retry;
								},
								onImageOpen: (e) => n4({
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
									return S(l);
								}
							});
						}
						var i = A(r, 2), a = (e) => {
							var t = od(), n = C(t, !0);
							w((e) => W(n, e), [() => s()("postHistory.deleteFailed")]), q(e, t);
						};
						H(i, (e) => {
							S(U) === "failed" && e(a);
						}), g(t), eo(t, (e) => m(L, e), () => S(L)), w((e) => x(t, "aria-label", e), [() => s()("composerTarget.preview")]), q(e, t);
					}, nt = (e) => {
						var t = of(), n = k(t), r = (e) => {
							var t = au(), n = O(t);
							ic(n, {
								get event() {
									return S(B).event;
								},
								get rxNostr() {
									return j();
								},
								get relayHints() {
									return S(B).relayHints;
								}
							});
							var r = A(n, 2);
							ll(r), q(e, t);
						}, i = (e) => {
							let t = (e) => {
								var t = ef(), n = k(t), r = k(n);
								ut(r);
								var i = A(r, 2), a = (e) => {
									var t = cd();
									w((e, n) => {
										x(t, "aria-label", e), x(t, "title", n);
									}, [() => s()("composerTarget.reaction"), () => s()("composerTarget.reaction")]), q(e, t);
								}, o = y(() => !S(Z) || ei(S(Z).content)), c = (e) => {
									var t = ud(), n = k(t), r = (e) => {
										var t = ld();
										w(() => x(t, "src", S(Z).emojiUrl)), q(e, t);
									};
									H(n, (e) => {
										Q.emojiLoadStateByUrl[S(Z).emojiUrl] === "ready" && e(r);
									}), g(t), w((e) => {
										ra(t, e), x(t, "aria-label", S(Z).content), x(t, "title", S(Z).content);
									}, [() => ev(S(Z).emojiUrl)]), q(e, t);
								}, l = (e) => {
									var t = dd(), n = C(t, !0);
									w(() => {
										x(t, "title", S(Z).content), W(n, S(Z).content);
									}), q(e, t);
								};
								H(i, (e) => {
									S(o) ? e(a) : S(Z).emojiUrl && Q.emojiLoadStateByUrl[S(Z).emojiUrl] !== "failed" ? e(c, 1) : e(l, -1);
								}), g(n), g(t), q(e, t);
							};
							ll(e, () => t, () => !0);
						};
						H(n, (e) => {
							S(B).event.kind === 9735 ? e(r) : e(i, -1);
						});
						var o = A(n, 2), c = (e) => {
							var t = od(), n = C(t, !0);
							w((e) => W(n, e), [() => s()("postHistory.deleteFailed")]), q(e, t);
						};
						H(o, (e) => {
							S(U) === "failed" && e(c);
						});
						var l = A(o, 2), u = (e) => {}, ee = (e) => {
							let t = y(() => S(T).event), n = y(() => a(S(t), S(T).relayHints));
							{
								let r = (e) => {
									var n = J(), r = O(n), i = (e) => {
										var t = tf(), n = k(t), r = C(n, !0), i = A(n, 2), a = C(i, !0);
										g(t), w((e) => {
											W(r, e), W(a, S(t1));
										}, [() => s()("postHistory.channel")]), q(e, t);
									}, a = (e) => {
										var n = nf(), r = C(n, !0);
										w((e) => W(r, e), [() => s()(c1(S(t).kind))]), q(e, n);
									}, o = y(() => [
										6,
										7,
										16
									].includes(S(t).kind));
									H(r, (e) => {
										S(t1) ? e(i) : S(o) && e(a, 1);
									}), q(e, n);
								}, i = (e) => {
									{
										let t = (e) => {
											an(e, () => S(n));
										}, r = y(() => l0.getReadModel(S(n).eventId) ? el : void 0), i = y(() => P() ? void 0 : (e) => a2("reaction", e)), a = y(() => P() ? void 0 : (e) => a2("reply", e)), o = y(() => P() ? void 0 : (e) => {
											a2("quote", e);
										});
										rs(e, {
											get post() {
												return S(n);
											},
											get zapExtras() {
												return S(r);
											},
											get onReactionPost() {
												return S(i);
											},
											get onZapPost() {
												return S(sm);
											},
											get onReplyPost() {
												return S(a);
											},
											get onQuotePost() {
												return S(o);
											},
											reactionExtras: t,
											$$slots: { reactionExtras: !0 }
										});
									}
								}, a = (e) => {
									le(e, () => S(n));
								}, o = (e) => {
									var t = rf(), r = O(t);
									cn(r, () => S(n));
									var i = A(r);
									tl(i, () => S(n)), q(e, t);
								}, c = y(() => o1(S(t).id) ? st : void 0), l = y(() => il({
									ownerPubkey: N(),
									structure: S(t),
									relayHints: S(T).relayHints,
									rxNostr: j(),
									relayConfig: M()
								}));
								ar(e, {
									get event() {
										return S(t);
									},
									get profile() {
										return S(T).profile;
									},
									get relayHints() {
										return S(T).relayHints;
									},
									get model() {
										return S(r1);
									},
									get afterContent() {
										return S(c);
									},
									onImageOpen: (e) => n4({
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
										return S(l);
									},
									topActions: r,
									footerActions: i,
									footerMenu: a,
									footerDetails: o,
									$$slots: {
										topActions: !0,
										footerActions: !0,
										footerMenu: !0,
										footerDetails: !0
									}
								});
							}
						}, te = (e) => {
							at(e, { get profile() {
								return S(n1);
							} });
						}, d = y(() => S(n1) && [
							"loading",
							"not-found",
							"error",
							"unsupported-reference"
						].includes(S(T).status)), ne = (e) => {
							var t = af(), n = O(t), r = C(n, !0), i = A(n, 2), a = (e) => {
								ie(e, {
									className: "composer-target-related-retry-button",
									get onClick() {
										return l_.retry;
									},
									children: (e, t) => {
										sa();
										var n = ia();
										w((e) => W(n, e), [() => s()("postHistory.contextRetry")]), q(e, n);
									},
									$$slots: { default: !0 }
								});
							}, o = y(() => [
								"not-found",
								"error",
								"invalid-target"
							].includes(S(T).status));
							H(i, (e) => {
								S(o) && e(a);
							}), w((e) => W(r, e), [() => s()(S(l1))]), q(e, t);
						};
						H(l, (e) => {
							S(B).event.kind === 9735 && S(T).status === "unsupported-reference" ? e(u) : S(T).status === "resolved" && S(T).event && S(r1) ? e(ee, 1) : S(d) ? e(te, 2) : e(ne, -1);
						}), g(t), eo(t, (e) => m(L, e), () => S(L)), w((e) => {
							x(t, "aria-label", e), x(t, "data-reaction-event-id", S(B).event.kind === 7 ? S(B).event.id : void 0), x(t, "data-zap-receipt-event-id", S(B).event.kind === 9735 ? S(B).event.id : void 0);
						}, [() => s()("composerTarget.preview")]), q(e, t);
					}, rt = (t) => {
						let n = (e) => {
							var t = sf(), n = O(t), r = (e) => {
								var t = od(), n = C(t, !0);
								w((e) => W(n, e), [() => s()("postHistory.deleteFailed")]), q(e, t);
							};
							H(n, (e) => {
								S(U) === "failed" && S(B) && e(r);
							});
							var a = A(n, 2);
							{
								let e = (e) => {
									var t = J(), n = O(t), r = (e) => {
										var t = J(), n = O(t), r = (e) => {
											var t = J(), n = O(t), r = (e) => {
												{
													let t = (e) => {
														var t = J(), n = O(t), r = (e) => {
															{
																let t = y(() => iv(S(d0).totalCount));
																uc(e, {
																	get count() {
																		return S(d0).totalCount;
																	},
																	get expanded() {
																		return S(tv);
																	},
																	get ariaLabel() {
																		return S(t);
																	},
																	onToggle: rv
																});
															}
														};
														H(n, (e) => {
															S(d0) && S(d0).totalCount > 0 && e(r);
														}), q(e, t);
													}, n = y(() => l0.getReadModel(S(Y).eventId) ? el : void 0), r = y(() => S(B).channelContext?.eventId), i = y(() => S(G).includes("channel") ? nl : S(s_) ? ol : void 0), a = y(() => S(G).includes("reply") ? () => $("reply") : void 0), o = y(() => S(G).includes("quote") ? () => $("quote") : void 0);
													rs(e, {
														onReactionPost: () => $("reaction"),
														get onZapPost() {
															return S(sm);
														},
														get post() {
															return S(Y);
														},
														get zapExtras() {
															return S(n);
														},
														get resolvedChannelEventId() {
															return S(r);
														},
														get primaryAction() {
															return S(i);
														},
														get onReplyPost() {
															return S(a);
														},
														get onQuotePost() {
															return S(o);
														},
														reactionExtras: t,
														$$slots: { reactionExtras: !0 }
													});
												}
											};
											H(n, (e) => {
												S(Y) && e(r);
											}), q(e, t);
										}, i = y(() => !P() && (S(G).includes("reply") || S(G).includes("quote"))), a = (e) => {
											{
												let t = (e) => {
													an(e, () => S(Y));
												}, n = y(() => l0.getReadModel(S(Y).eventId) ? el : void 0);
												rs(e, {
													get post() {
														return S(Y);
													},
													onReactionPost: () => $("reaction"),
													get onZapPost() {
														return S(sm);
													},
													get zapExtras() {
														return S(n);
													},
													reactionExtras: t,
													$$slots: { reactionExtras: !0 }
												});
											}
										}, o = y(() => !P() && S(G).includes("reaction") && S(Y));
										H(n, (e) => {
											S(i) ? e(r) : S(o) && e(a, 1);
										}), q(e, t);
									};
									H(n, (e) => {
										S(B) && e(r);
									}), q(e, t);
								}, t = (e) => {
									var t = J(), n = O(t), r = (e) => {
										le(e, () => S(Y));
									};
									H(n, (e) => {
										S(Y) && e(r);
									}), q(e, t);
								}, n = y(() => cr(S(u1)));
								i(a, {
									get formattedDate() {
										return S(n);
									},
									actions: e,
									trailing: t,
									$$slots: {
										actions: !0,
										trailing: !0
									}
								});
							}
							var o = A(a, 2), c = (e) => {
								es(e, {
									get readModel() {
										return S(d0);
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
							H(o, (e) => {
								S(d0) && S(d0).totalCount > 0 && S(tv) && e(c);
							});
							var l = A(o, 2), u = (e) => {
								tl(e, () => S(Y));
							};
							H(l, (e) => {
								S(Y) && e(u);
							}), q(e, t);
						};
						var r = uf(), a = k(r);
						let o;
						var c = k(a), l = (t) => {
							e(t);
						};
						H(c, (e) => {
							S(K).kind === 42 && S(B)?.channelContext && e(l);
						});
						var u = A(c, 2), ee = (e) => {
							var t = cf(), n = k(t);
							{
								let e = y(() => S(K)?.pubkey ?? ""), t = y(() => S(d1)?.displayName), r = y(() => S(d1)?.name), i = y(() => S(d1)?.picture ?? "");
								ui(n, {
									get pubkeyHex() {
										return S(e);
									},
									get displayName() {
										return S(t);
									},
									get name() {
										return S(r);
									},
									get src() {
										return S(i);
									},
									alt: "",
									rootClassName: "composer-target-avatar",
									imageClassName: "composer-target-avatar-image",
									fallbackClassName: "composer-target-avatar-fallback",
									fallbackAriaLabel: ""
								});
							}
							var r = A(n, 2), i = C(r, !0), a = A(r, 2), o = C(a);
							g(t), w(() => {
								W(i, S(e0)), W(o, `kind ${S(K).kind ?? ""}`);
							}), q(e, t);
						};
						H(u, (e) => {
							S(uv).metadata?.type !== "profile" && e(ee);
						});
						var te = A(u, 2), d = (e) => {
							var t = lf(), n = C(t, !0);
							w((e) => W(n, e), [() => s()(c1(S(K).kind))]), q(e, t);
						}, ne = y(() => [
							6,
							7,
							16
						].includes(S(K).kind));
						H(te, (e) => {
							S(ne) && e(d);
						});
						var re = A(te, 2);
						lt(re, () => n), g(a), g(r), eo(r, (e) => m(L, e), () => S(L)), w((e) => {
							x(r, "aria-label", e), o = no(a, 1, "target-preview-body svelte-19ui8fd", null, o, { "channel-first": S(K).kind === 42 && !!S(B)?.channelContext });
						}, [() => s()("composerTarget.preview")]), q(t, r);
					};
					H(de, (e) => {
						S(_) && S(Y) ? e(et) : S(T) && (S(B)?.event.kind === 7 || S(B)?.event.kind === 9735) && S(Y) ? e(nt, 1) : S(K) && e(rt, 2);
					});
					var it = A(de, 2), ot = (e) => {
						var t = df(), n = C(t, !0);
						w((e) => W(n, e), [() => s()("composerTarget.unsupportedKind")]), q(e, t);
					};
					H(it, (e) => {
						S(B) && S(G).length === 0 && !S(T) && e(ot);
					}), g(r), w((e, t, n) => {
						W(l, e), W(d, t), x(re, "placeholder", n);
					}, [
						() => s()("composerTarget.title"),
						() => s()("composerTarget.inputLabel"),
						() => s()("composerTarget.placeholder")
					]), to(re, () => S(I), (e) => m(I, e));
				}
				var st = A(r, 2), ct = (e) => {
					tc(e, {
						sticky: !0,
						get onCollapse() {
							return X.collapseFloatingPost;
						}
					});
				};
				H(st, (e) => {
					X.floatingCollapseEventId && e(ct);
				}), q(e, n);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var a4 = A(i4, 2);
	ds(a4, {
		get open() {
			return S(lg);
		},
		get rawEvent() {
			return S(ug);
		},
		onOpenChange: (e) => m(lg, e, !0)
	});
	var o4 = A(a4, 2);
	{
		let e = (e) => {
			var t = tp(), n = k(t), r = C(n, !0), i = A(n, 2), a = C(i, !0);
			g(t), w((e, t) => {
				W(r, e), W(a, t);
			}, [() => s()("postHistory.deleteRequestDescription"), () => s()("postHistory.deleteRequestWarning")]), q(e, t);
		}, t = y(() => s()("postHistory.deleteRequestTitle")), n = y(() => s()("postHistory.deleteRequestDescription")), r = y(() => S(U) === "sending" ? s()("postHistory.deleteSending") : s()("postHistory.deleteConfirm")), i = y(() => s()("postHistory.deleteCancel")), a = y(() => S(U) === "sending");
		or(o4, {
			get open() {
				return h.deleteConfirmOpen;
			},
			get onOpenChange() {
				return h.setDeleteConfirmOpen;
			},
			get title() {
				return S(t);
			},
			get description() {
				return S(n);
			},
			get confirmLabel() {
				return S(r);
			},
			get cancelLabel() {
				return S(i);
			},
			confirmVariant: "danger",
			get confirmDisabled() {
				return S(a);
			},
			onConfirm: async function() {
				let e = h.deleteTargetPost;
				if (!e || S(U) === "sending") return;
				let t = V, n = e.eventId;
				m(U, "sending");
				let r = await ai.requestDeletion({
					post: e,
					rxNostr: j()
				}).catch(() => ({
					success: !1,
					error: "deletion_failed"
				}));
				V === t && (h.setDeleteConfirmOpen(!1), o2(n) ? r.success ? (m(U, void 0), S(B)?.event.id === n ? c2() : l_.retry()) : m(U, "failed") : m(U, void 0));
			},
			onCancel: function() {
				h.cancelDeleteConfirm();
			},
			contentClass: "post-history-delete-confirm",
			children: e,
			$$slots: { default: !0 }
		});
	}
	var s4 = A(o4, 2);
	{
		let e = y(() => S(ng)[S(rg)]?.src ?? ""), t = y(() => S(ng)[S(rg)]?.alt ?? "");
		ni(s4, {
			get src() {
				return S(e);
			},
			get alt() {
				return S(t);
			},
			onClose: function() {
				m(ig, !1), m(ng, [], !0), m(rg, -1), m(ag, null);
			},
			get mediaList() {
				return S(ng);
			},
			get currentIndex() {
				return S(rg);
			},
			onNavigate: function(e) {
				m(rg, e, !0);
			},
			get openingFocusOrigin() {
				return S(ag);
			},
			get show() {
				return S(ig);
			},
			set show(e) {
				m(ig, e, !0);
			}
		});
	}
	var c4 = A(s4, 2);
	ut(c4, {
		get show() {
			return S(e_);
		},
		get x() {
			return S(t_);
		},
		get y() {
			return S(n_);
		},
		children: (e, t) => {
			var n = np(), r = C(n, !0);
			w((e) => W(r, e), [() => s()(S(r_))]), q(e, n);
		},
		$$slots: { default: !0 }
	});
	var l4 = A(c4, 2);
	ut(l4, {
		get show() {
			return og.showCopyFloatingMessage;
		},
		get x() {
			return og.copyFloatingMessageX;
		},
		get y() {
			return og.copyFloatingMessageY;
		},
		children: (e, t) => {
			var n = np(), r = C(n, !0);
			w((e) => W(r, e), [() => s()("postHistory.copied")]), q(e, n);
		},
		$$slots: { default: !0 }
	});
	var u4 = A(l4, 2);
	{
		let e = y(() => S(ah) !== null);
		ut(u4, {
			get show() {
				return S(e);
			},
			variant: "anchor-bottom-right",
			get anchor() {
				return S(ih);
			},
			children: (e, t) => {
				var n = np(), r = C(n, !0);
				w((e) => W(r, e), [() => S(ah) ? s()(S(ah)) : ""]), q(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	q(e, r4), rn(), te();
}
export { t as default };

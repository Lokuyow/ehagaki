import { At as e, D as t, E as n, F as r, Ft as i, It as a, J as o, K as s, Lt as c, M as l, U as u, V as d, Z as f, _t as p, a as m, b as h, f as ee, g as te, gt as g, ht as _, it as v, kt as ne, lt as y, mt as b, o as re, ot as x, pt as S, q as C, r as w, s as ie, t as ae, ut as T, wt as E, x as D, xt as O, yt as k } from "./index-client-BT0G1IZp.js";
import { c as A, s as j } from "./esm-D0lnBI_d.js";
import { n as M } from "./relayConfigUtils-DCjtcA7g.js";
import { l as oe } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as se, Z as ce } from "./create-id-CKC7oW-9.js";
import { a as le, f as ue } from "./nostrUtils-CQaga5_m.js";
import { r as de } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { _ as fe, g as pe, h as me, v as he, y as ge } from "./postHistoryRepository-Copm-rT-.js";
import { t as _e } from "./appUtils-qT-VilDm.js";
import { n as ve, t as ye } from "./Button-9_UETx-2.js";
import { B as be, C as xe, E as Se, I as Ce, K as we, N as Te, R as Ee, S as De, T as Oe, X as ke, q as Ae, s as je, t as Me, w as Ne, y as Pe, z as Fe } from "./usePostHistoryEmojiState.svelte-CdBHIt6W.js";
import { a as Ie, i as Le } from "./menu-trigger-BgY7PQh0.js";
import { t as Re } from "./ProfileAvatar-5FgAsi3L.js";
import { a as ze, c as Be, l as Ve, u as He } from "./zapReceipt-B7TKK55k.js";
import { i as Ue } from "./zapRecipientResolver-By7FjFSL.js";
import { t as We } from "./LoadingPlaceholder-B958_92K.js";
import { f as Ge, s as Ke } from "./profileMention-CqIJe0O0.js";
import { i as qe } from "./keyboardFocusUtils-sbEpyz33.js";
import { n as Je, u as Ye } from "./postReactionUtils-DxrPJTZW.js";
import { t as Xe } from "./nip65RelayDirectory-CPoI7TIK.js";
import { A as Ze, C as Qe, K as $e, Q as et, S as tt, T as N, X as nt, Y as rt, mt as it, q as P, w as at, x as ot, xt as st, y as ct } from "./App-CJLvP9Ut.js";
import { t as lt } from "./ChannelPicture-PXsEs_f4.js";
import { _ as ut, a as dt, c as ft, d as pt, g as mt, h as ht, i as gt, l as _t, m as vt, n as yt, o as bt, p as xt, r as St, s as Ct, t as wt } from "./postBroadcastService-IXEiSYpB.js";
import { c as Tt, d as Et, f as Dt, l as Ot, n as kt, o as At, s as jt, t as Mt } from "./usePostHistoryPostActionUiController.svelte-CoVDiAN5.js";
import { t as Nt } from "./domSanitizer-C8kgN5cU.js";
import { t as Pt } from "./sensitiveContentPayloadReader-CEIsl-mw.js";
var Ft = 0;
function It(e) {
	let t = `composer-target-related:${++Ft}`, n = e.resolver ?? je({
		getShow: e.getShow,
		getRxNostr: e.getRxNostr,
		getRelayConfig: e.getRelayConfig,
		requireFullVerification: !0,
		loadRepostTarget: P
	}), r = 0, i = O(!1), a = () => x(() => {
		r++, k(i, !1), n.invalidateScope(t), e.resolver || n.reset();
	});
	function o(e, t = !1) {
		let a = r;
		k(i, !1), (t ? n.retryTarget(e) : n.ensureTarget(e)).catch(() => {
			r === a && k(i, !0);
		});
	}
	function s(e) {
		return me(e.event.kind) ? fe(e.event) : e.event.kind === 9735 ? Be(e.event) : Ye(e.event);
	}
	function c(e) {
		let n = s(e).reference;
		return n ? {
			targetEventId: n.eventId,
			authorHint: n.authorHint,
			relayHints: M.sanitizeExternalRelayUrls([...n.relayHints, ...e.relayHints]),
			sourceEventId: e.event.id,
			relationKind: me(e.event.kind) ? "repost" : e.event.kind === 9735 ? "zap" : "reaction",
			scopeKey: t
		} : null;
	}
	T(() => {
		let t = e.getShow(), n = e.getTarget();
		return e.getRxNostr(), e.getRelayConfig(), e.getPubkey(), x(() => {
			if (a(), t && n && Oe(n.event.kind)) {
				let e = c(n);
				e && o(e);
			}
		}), a;
	}), ae(a);
	function l() {
		let r = e.getTarget();
		if (!e.getShow() || !r || !Oe(r.event.kind)) return null;
		n.getScopeRevision(t);
		let a = s(r), o = {
			event: null,
			profile: null,
			relayHints: []
		};
		if (v(i)) return {
			...o,
			status: "error"
		};
		if (!a.reference) return {
			...o,
			status: a.status
		};
		let c = n.getTargetSnapshot(a.reference.eventId);
		return c?.errorCode === "invalid_event" ? {
			...o,
			status: "invalid-target"
		} : me(r.event.kind) ? ge(r.event, c, xe) : c?.event && !de(c.event, a.reference) ? {
			...o,
			status: "invalid-target"
		} : c?.event && !xe.includes(c.event.kind) && !ze(c.event.kind) ? {
			...o,
			status: "unsupported-target-kind"
		} : {
			status: c?.status ?? "loading",
			event: c?.event ?? null,
			profile: c?.profile ?? null,
			relayHints: c?.relayHints ?? a.reference.relayHints
		};
	}
	function u() {
		let t = e.getTarget();
		if (!e.getShow() || !t || !Oe(t.event.kind)) return;
		let n = c(t);
		n && o(n, !0);
	}
	return {
		getPreview: l,
		retry: u
	};
}
function Lt(e) {
	return e.cache?.resolutionQuality === "verified-root-only" || e.cache?.resolutionQuality === "verified-metadata";
}
var Rt = /* @__PURE__ */ new Set([
	"missing-channel-root",
	"invalid-channel-root",
	"conflicting-channel-roots"
]);
function F(e) {
	return e.some((e) => Rt.has(e));
}
function I(e, t) {
	return Lt(t.snapshot) ? t.snapshot : e;
}
function zt(e = {}) {
	let t = e.replyQuoteService ?? new N(), n = e.channelCoordinator ?? ct, r = e.verifyEventFn ?? ((e) => j(e) && A(e)), i = e.lookupAuthorWriteRelaysFn ? (t, n) => e.lookupAuthorWriteRelaysFn(t) : (e, t) => Xe(t).lookup(e).then((e) => e.writeRelays);
	function a(e) {
		let a = !1, o = /* @__PURE__ */ new Set(), s = null, c, l = new Promise((e) => {
			c = e;
		});
		return {
			promise: (async () => {
				e.onPhase?.("event-loading");
				let c = t.fetchReferencedEventTask(e.pointer.eventId, e.pointer.relayHints, e.rxNostr, e.relayConfig);
				o.add(c);
				let u = null, d = !1, f = e.pointer.authorHint ? i(e.pointer.authorHint, e.rxNostr).then((n) => {
					if (a || d || n.length === 0) return null;
					let r = new Set(M.sanitizeExternalRelayUrls(e.pointer.relayHints)), i = M.sanitizeExternalRelayUrls(n).filter((e) => !r.has(e));
					return i.length === 0 ? null : (u = t.fetchReferencedEventTask(e.pointer.eventId, [], e.rxNostr, e.relayConfig, 5e3, i), o.add(u), u);
				}).catch(() => null) : Promise.resolve(null), p = await Promise.race([new Promise((t) => {
					let n = null, r = null, i = !e.pointer.authorHint, s = !1, l = (e, n) => {
						if (!s) {
							s = !0, d = !0;
							for (let e of o) e !== n && e.cancel();
							t({
								state: "result",
								result: e
							});
						}
					}, p = () => {
						if (!n || !i) return;
						if (r?.status === "found") {
							u && l(r, u);
							return;
						}
						if (n.status === "found") {
							l(n, c);
							return;
						}
						let e = n.status === "not-found" ? r ?? n : n;
						l(e, u && e === r ? u : c);
					};
					c.promise.then((e) => {
						a || (n = e, e.status === "found" ? l(e, c) : p());
					}).catch(() => {
						a || (n = { status: "error" }, p());
					}), f.then((e) => {
						a || s || (e ? e.promise.then((e) => {
							a || (r = e, i = !0, e.status === "found" && u ? l(e, u) : p());
						}).catch(() => {
							a || (r = { status: "error" }, i = !0, p());
						}) : (i = !0, p()));
					});
				}), l.then(() => ({ state: "cancelled" }))]);
				if (p.state === "cancelled") return { status: "cancelled" };
				let m = p.result;
				if (a || m.status === "cancelled") return { status: "cancelled" };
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
				let h = m.event, ee = m.relayUrl;
				if (!r(h)) return {
					status: "error",
					reason: "invalid-event"
				};
				if (h.id !== e.pointer.eventId || e.pointer.authorHint && h.pubkey !== e.pointer.authorHint || e.pointer.kindHint !== null && h.kind !== e.pointer.kindHint) return {
					status: "error",
					reason: "mismatch"
				};
				let te = M.sanitizeExternalRelayUrls([...ee ? [ee] : [], ...e.pointer.relayHints], { limit: M.EXTERNAL_INPUT_RELAY_LIMIT }), g = Ve(h), _ = He(h, te), v = e.profileService && g ? e.profileService.fetchProfileRealtime(g, { additionalRelays: _ }).catch(() => null) : Promise.resolve(null), ne = null, y = null, b = null, re = !1;
				if (h.kind === 40 || h.kind === 42) {
					let t = h.kind === 42 ? oe(h) : null, r = h.kind === 40 ? h.id : t?.channelEventId ?? null;
					if (!r || h.kind === 42 && t && F(t.issues)) return {
						status: "error",
						reason: "channel-unavailable",
						event: h,
						relayHints: te,
						authorProfile: await v
					};
					e.onPhase?.("channel-loading"), s = n.resolveInternal({
						eventId: r,
						relayHints: M.sanitizeExternalRelayUrls([...t?.channelRelayHints ?? [], ...te])
					}, e.rxNostr, e.relayConfig);
					let i = await s.cacheReady, o = await s.refresh;
					if (a) return { status: "cancelled" };
					let c = I(i, o);
					if (!Lt(c)) return {
						status: "error",
						reason: "channel-unavailable",
						event: h,
						relayHints: te,
						authorProfile: await v
					};
					ne = c.context, re = c.cache?.resolutionQuality === "verified-metadata", b = c.cache?.creatorPubkey ?? null, y = {
						eventId: r,
						relayHints: [...c.cache?.relayHints ?? []]
					};
				}
				let x = null, S = null;
				if (e.profileService) {
					if (e.onPhase?.("profile-loading"), [x, S] = await Promise.all([v, b && b !== h.pubkey ? e.profileService.fetchProfileRealtime(b, { additionalRelays: y?.relayHints ?? [] }).catch(() => null) : Promise.resolve(null)]), a) return { status: "cancelled" };
					b === h.pubkey && (S = x);
				}
				return {
					status: "resolved",
					target: {
						event: h,
						relayHints: te,
						fetchedRelayUrl: ee,
						authorProfile: x,
						channelContext: ne,
						channelCreatorPubkey: b,
						channelCreatorProfile: S,
						channelQuery: y,
						channelPictureCacheEligible: re
					}
				};
			})().catch(() => a ? { status: "cancelled" } : {
				status: "error",
				reason: "network"
			}).finally(() => {
				s?.release(), s = null;
			}),
			cancel() {
				a = !0, c();
				for (let e of o) e.cancel();
				s?.release(), s = null;
			}
		};
	}
	return { resolve: a };
}
var Bt = o("<div class=\"raw-json-icon svg-icon\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), Vt = o("<div class=\"broadcast-icon svg-icon\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), Ht = o("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), Ut = o("<!> <!>", 1), Wt = o("<!> <!> <!> <!>", 1), Gt = o("<!> <!> <!>", 1), Kt = o("<div class=\"xmark-icon svg-icon svelte-19ui8fd\"></div>"), qt = o("<p class=\"svelte-19ui8fd\"> </p>"), Jt = o("<span class=\"channel-creator svelte-19ui8fd\"> </span>"), Yt = o("<span class=\"channel-relays svelte-19ui8fd\"> </span>"), Xt = o("<div class=\"channel-preview svelte-19ui8fd\"><!> <div class=\"channel-text svelte-19ui8fd\"><strong class=\"channel-name svelte-19ui8fd\"> </strong> <!> <!> <!></div></div>"), Zt = o("<span class=\"interaction-author svelte-19ui8fd\"><!> <span class=\"interaction-author-name svelte-19ui8fd\"> </span></span>"), Qt = o("<div class=\"clear-input-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div>"), $t = o("<span class=\"composer-target-mention-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></span> ", 1), en = o("<div class=\"composer-target-profile svelte-19ui8fd\"><span class=\"svelte-19ui8fd\"> </span> <!></div>"), tn = o("<div aria-live=\"polite\"><!> <!></div>"), nn = o("<p class=\"delete-failed svelte-19ui8fd\"> </p>"), rn = o("<section class=\"composer-target-repost-preview svelte-19ui8fd\"><!> <!></section>"), an = o("<div class=\"composer-target-reaction-symbol favorite-icon svg-icon svelte-19ui8fd\" role=\"img\"></div>"), on = o("<img alt=\"\" class=\"composer-target-reaction-emoji svelte-19ui8fd\" draggable=\"false\" decoding=\"async\"/>"), sn = o("<span class=\"composer-target-reaction-emoji-slot svelte-19ui8fd\" role=\"img\"><!></span>"), cn = o("<span class=\"composer-target-reaction-content svelte-19ui8fd\"> </span>"), ln = o("<div class=\"composer-target-reaction-label svelte-19ui8fd\"><div class=\"composer-target-reaction-title svelte-19ui8fd\"><!> <!></div></div>"), un = o("<div class=\"related-channel-row svelte-19ui8fd\"><span> </span> <strong> </strong></div>"), dn = o("<p class=\"related-interaction-label svelte-19ui8fd\"> </p>"), fn = o("<!><!>", 1), pn = o("<p role=\"status\" class=\"svelte-19ui8fd\"> </p> <!>", 1), mn = o("<section class=\"composer-target-reaction-preview svelte-19ui8fd\"><!> <!> <!> <!></section>"), hn = o("<p class=\"interaction-label svelte-19ui8fd\"> </p>"), gn = o("<span hidden=\"\" aria-hidden=\"true\" class=\"svelte-19ui8fd\"></span>"), _n = o("<div class=\"post-icon svg-icon\" aria-hidden=\"true\"></div>"), vn = o("<div class=\"composer-target-channel-action svelte-19ui8fd\"><!></div>"), yn = o("<section class=\"target-preview svelte-19ui8fd\"><div><!> <div class=\"event-author svelte-19ui8fd\"><!> <span class=\"svelte-19ui8fd\"> </span> <span class=\"event-kind svelte-19ui8fd\"> </span></div> <!> <!> <!> <!></div> <!> <!> <!></section>"), bn = o("<p class=\"unsupported-kind svelte-19ui8fd\"> </p>"), xn = o("<div class=\"composer-target-content svelte-19ui8fd\"><h2 class=\"svelte-19ui8fd\"> </h2> <label class=\"target-input-label svelte-19ui8fd\" for=\"composer-target-input\"> </label> <div class=\"composer-target-input-shell svelte-19ui8fd\"><input id=\"composer-target-input\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-19ui8fd\"/> <!></div> <!> <!>    <!> <!></div>"), Sn = o("<div class=\"delete-confirm-body svelte-19ui8fd\"><p class=\"delete-confirm-description svelte-19ui8fd\"> </p> <p class=\"delete-confirm-warning svelte-19ui8fd\"> </p></div>"), Cn = o("<div> </div>"), wn = o("<!> <!> <!> <!> <!>", 1), Tn = {
	hash: "svelte-19ui8fd",
	code: ".composer-target-profile.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-block:0.75rem;}.composer-target-profile.svelte-19ui8fd > span:where(.svelte-19ui8fd) {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.composer-target-profile.svelte-19ui8fd .composer-target-mention-button {--btn-bg: var(--theme);color:white;gap:0.375rem;padding:0.5rem 0.75rem;flex-shrink:0;white-space:nowrap;}.composer-target-mention-icon.svelte-19ui8fd {--svg: currentColor;width:20px;height:20px;mask-image:var(--ehagaki-icon-616c7465726e6174655f656d61696c5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.composer-target-dialog {max-width:560px;}\n\n    @media (max-width: 600px) {.composer-target-dialog {top:0;translate:-50%\n                max(\n                    calc(\n                        var(--mobile-dialog-viewport-top) +\n                            env(safe-area-inset-top, 0px) + 12px\n                    ),\n                    calc(var(--mobile-dialog-center-y) - 50%)\n                );width:calc(100% - 24px);max-height:calc(\n                var(--mobile-dialog-viewport-height) -\n                    env(safe-area-inset-top, 0px) -\n                    env(safe-area-inset-bottom, 0px) -\n                    24px\n            );}.composer-target-dialog .dialog-content {min-height:0;max-height:none;flex:1 1 auto;overflow-y:auto;}.composer-target-dialog .dialog-footer {flex:0 0 auto;}\n    }.composer-target-content.svelte-19ui8fd {display:grid;gap:10px;width:100%;}h2.svelte-19ui8fd {margin:0;font-size:1.25rem;}.target-input-label.svelte-19ui8fd {font-weight:600;}.composer-target-input-shell.svelte-19ui8fd {position:relative;}input.svelte-19ui8fd {width:100%;min-height:50px;padding:8px 49px 8px 10px;border:1px solid var(--border);border-radius:4px;background:var(--bg-input);color:var(--text);font:inherit;outline:none;}input.svelte-19ui8fd:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.composer-target-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);width:46px;height:46px;display:flex;align-items:center;justify-content:center;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.composer-target-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:focus-visible,\n    .ehagaki-app-root button.composer-target-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.composer-target-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.ehagaki-app-root button.composer-target-related-retry-button {height:auto;min-height:44px;padding:8px 12px;}.composer-target-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.clear-input-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-status.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .unsupported-kind.svelte-19ui8fd {margin:0;}.event-kind.svelte-19ui8fd,\n    .channel-creator.svelte-19ui8fd,\n    .channel-relays.svelte-19ui8fd {color:var(--text-muted);font-size:0.85rem;}.target-status.svelte-19ui8fd {display:grid;gap:8px;color:var(--text-muted);}.target-status.error.svelte-19ui8fd {color:var(--danger);}.composer-target-loading {justify-content:flex-start;padding:0;}.target-preview.svelte-19ui8fd {display:grid;min-width:0;border:1px solid var(--border-hr);background:var(--bg-input);}.composer-target-channel-action.svelte-19ui8fd {display:flex;width:100%;justify-content:center;}.target-preview .post-preview-footer {--post-history-preview-footer-surface: var(--bg-input);}.target-preview-body.svelte-19ui8fd {display:grid;min-width:0;gap:10px;padding:12px;}.composer-target-repost-preview.svelte-19ui8fd {min-width:0;}.interaction-label.svelte-19ui8fd {margin:0;font-weight:600;}.interaction-author.svelte-19ui8fd {display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--text);}.interaction-author-name.svelte-19ui8fd {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.interaction-author .composer-target-avatar {width:24px;height:24px;}.composer-target-repost-preview .post-history-repost-title > span {flex-shrink:0;white-space:nowrap;}.composer-target-repost-preview .post-history-repost-title > .interaction-author {flex-shrink:1;}.composer-target-reaction-preview.svelte-19ui8fd {min-width:0;}.composer-target-reaction-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {margin:0;}.composer-target-reaction-label.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.composer-target-reaction-title.svelte-19ui8fd {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.composer-target-reaction-title.svelte-19ui8fd > span:where(.svelte-19ui8fd) {flex-shrink:0;white-space:nowrap;}.composer-target-reaction-content.svelte-19ui8fd {min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;color:var(--text);font-size:1.15rem;line-height:1.2;}.composer-target-reaction-emoji-slot.svelte-19ui8fd {display:inline-flex;align-items:center;justify-content:center;max-width:88px;}.composer-target-reaction-emoji.svelte-19ui8fd {display:block;width:100%;height:100%;object-fit:contain;}.composer-target-reaction-title.svelte-19ui8fd > .interaction-author:where(.svelte-19ui8fd) {flex-shrink:1;}.composer-target-reaction-symbol.svelte-19ui8fd {flex-shrink:0;width:22px;height:22px;flex:0 0 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.related-channel-row.svelte-19ui8fd {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.related-interaction-label.svelte-19ui8fd {padding:4px 6px;color:var(--text-muted);}.event-author.svelte-19ui8fd {display:flex;align-items:center;gap:8px;min-width:0;}.event-author.svelte-19ui8fd > span:where(.svelte-19ui8fd):first-of-type {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.event-kind.svelte-19ui8fd {margin-inline-start:auto;white-space:nowrap;}.composer-target-avatar {width:36px;height:36px;flex:0 0 auto;}.composer-target-avatar-image,\n    .composer-target-avatar-fallback {width:100%;height:100%;border-radius:50%;}.target-preview .event-content,\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}.target-preview .event-content-collapsed {max-height:calc(5 * 1.45em);overflow:hidden;}.channel-preview.svelte-19ui8fd {display:flex;gap:10px;padding-top:10px;border-top:1px solid var(--border-hr);}.target-preview-body.channel-first.svelte-19ui8fd .channel-preview:where(.svelte-19ui8fd) {padding-top:0;border-top:0;}.target-preview-body.channel-first.svelte-19ui8fd .event-author:where(.svelte-19ui8fd) {padding-top:10px;border-top:1px solid var(--border-hr);}.channel-preview .channel-picture {width:48px;height:48px;flex:0 0 auto;object-fit:cover;}.channel-text.svelte-19ui8fd {display:grid;gap:4px;min-width:0;}.channel-name.svelte-19ui8fd {display:-webkit-box;min-width:0;overflow:hidden;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;}.channel-creator.svelte-19ui8fd {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.channel-relays.svelte-19ui8fd {white-space:pre-wrap;overflow-wrap:anywhere;}.delete-failed.svelte-19ui8fd {margin:0;color:var(--danger);}.delete-confirm-body.svelte-19ui8fd {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-19ui8fd,\n    .delete-confirm-warning.svelte-19ui8fd {margin:0;line-height:1.5;}.delete-confirm-warning.svelte-19ui8fd {color:var(--text-light);font-size:0.875rem;}.target-preview .post-icon {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.post-history-menu-content .menu-action-button .raw-json-icon {mask-image:var(--ehagaki-icon-646174615f6f626a6563745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .broadcast-icon {mask-image:var(--ehagaki-icon-63656c6c5f746f7765725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .trash-icon {mask-image:var(--ehagaki-icon-64656c6574655f666f72657665725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}"
};
function En(o, A) {
	e(A, !0), l(o, Tn);
	let j = () => ie(se, "$_", oe), M = () => ie(ce, "$locale", oe), [oe, de] = re(), fe = (e, t = c) => {
		let n = E(() => t().eventId === v(X)?.eventId);
		var i = C(), a = b(i), o = (e) => {
			let i = E(() => j()("common.showActions"));
			{
				let a = (e) => {
					var i = Wt(), a = b(i), o = (e) => {
						ht(e, {
							get pending() {
								return Dn();
							},
							onSelect: () => void Ln(t())
						});
					}, c = E(() => !I() && En() && pe(t().kind));
					d(a, (e) => {
						v(c) && e(o);
					});
					var l = g(a, 2);
					r(l, () => Ie, (e, n) => {
						n(e, {
							class: "menu-action-button",
							onSelect: () => li(t().rawEvent),
							children: (e, t) => {
								var n = Bt(), r = g(b(n), 2), i = _(r, !0);
								y((e) => u(i, e), [() => j()("postHistory.rawJson")]), s(e, n);
							},
							$$slots: { default: !0 }
						});
					});
					var f = g(l, 2), p = (e) => {
						var n = C(), i = b(n);
						{
							let e = E(() => v(Zn) === "sending");
							r(i, () => Ie, (n, r) => {
								r(n, {
									class: "menu-action-button",
									get disabled() {
										return v(e);
									},
									onpointerdown: (e) => ui(t(), e),
									onSelect: (e) => void pi(t(), e),
									children: (e, t) => {
										var n = Vt(), r = g(b(n), 2), i = _(r, !0);
										y((e) => u(i, e), [() => j()("postHistory.broadcast")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						s(e, n);
					};
					d(f, (e) => {
						v(n) && v(vr) && e(p);
					});
					var m = g(f, 2), h = (e) => {
						var n = Ut(), i = b(n);
						r(i, () => Le, (e, t) => {
							t(e, { class: "post-history-menu-separator" });
						});
						var a = g(i, 2);
						{
							let e = E(() => v(W) === "sending");
							r(a, () => Ie, (n, r) => {
								r(n, {
									class: "menu-action-button menu-action-button-danger",
									get disabled() {
										return v(e);
									},
									onSelect: () => mi(t()),
									children: (e, t) => {
										var n = Ht(), r = g(b(n), 2), i = _(r, !0);
										y((e) => u(i, e), [() => v(W) === "sending" ? j()("postHistory.deleteSending") : j()("postHistory.delete")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						s(e, n);
					};
					d(m, (e) => {
						v(n) && v(yr) && e(h);
					}), s(e, i);
				}, o = E(() => U.isPostMenuOpen(t().eventId)), c = E(() => Ae(t().postedAt, M()));
				xt(e, {
					get open() {
						return v(o);
					},
					onOpenChange: (e) => ci(t().eventId, e),
					get triggerAriaLabel() {
						return v(i);
					},
					get tooltipContent() {
						return v(i);
					},
					enableTooltip: !0,
					get timestamp() {
						return v(c);
					},
					items: a,
					$$slots: { items: !0 }
				});
			}
		};
		d(a, (e) => {
			(v(n) || t().eventId && t().eventId === v(J)?.event?.id) && e(o);
		}), s(e, i);
	}, me = (e, t = c, n = c) => {
		fe(e, t);
	}, ge = (e, t = c) => {
		let n = E(() => kr.getReadModel(t().eventId));
		var r = C(), i = b(r), a = (e) => {
			{
				let r = E(() => v(G) === t().eventId), i = E(() => v(G) === t().eventId ? j()("postHistory.hideReactions") : j()("postHistory.showReactionsWithCount", { values: { count: v(n).totalCount } }));
				Ot(e, {
					get count() {
						return v(n).totalCount;
					},
					get expanded() {
						return v(r);
					},
					get ariaLabel() {
						return v(i);
					},
					onToggle: () => k(G, v(G) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		d(i, (e) => {
			v(n) && v(n).totalCount > 0 && e(a);
		}), s(e, r);
	}, xe = (e, t = c) => {
		let n = E(() => kr.getReadModel(t().eventId));
		var r = C(), i = b(r), a = (e) => {
			_t(e, {
				get readModel() {
					return v(n);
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
		d(i, (e) => {
			v(n) && v(n).totalCount > 0 && v(G) === t().eventId && e(a);
		}), s(e, r);
	}, ze = (e, t = c) => {
		let n = E(() => Or.getReadModel(t().eventId));
		var r = C(), i = b(r), a = (e) => {
			{
				let r = E(() => v(ir) === t().eventId);
				jt(e, {
					get totalMsat() {
						return v(n).totalMsat;
					},
					get count() {
						return v(n).count;
					},
					get expanded() {
						return v(r);
					},
					onToggle: () => k(ir, v(ir) === t().eventId ? null : t().eventId, !0)
				});
			}
		};
		d(i, (e) => {
			v(n) && e(a);
		}), s(e, r);
	}, Be = (e, t = c) => {
		let n = E(() => Or.getReadModel(t().eventId));
		var r = C(), i = b(r), a = (e) => {
			Tt(e, {
				get readModel() {
					return v(n);
				},
				get rxNostr() {
					return N();
				}
			});
		};
		d(i, (e) => {
			v(n) && v(ir) === t().eventId && e(a);
		}), s(e, r);
	}, Ve = (e) => {
		var t = C(), n = b(t), r = (e) => {
			var t = Gt(), n = b(t);
			{
				let e = (e) => {
					{
						let t = (e) => {
							ge(e, () => v(X));
						}, n = E(() => I() ? void 0 : () => $("reaction")), r = E(() => Or.getReadModel(v(X).eventId) ? ze : void 0), i = E(() => !I() && v(K).includes("reply") ? () => $("reply") : void 0), a = E(() => !I() && v(K).includes("quote") ? () => {
							$("quote");
						} : void 0);
						mt(e, {
							get post() {
								return v(X);
							},
							get onReactionPost() {
								return v(n);
							},
							get onZapPost() {
								return v(jn);
							},
							get zapExtras() {
								return v(r);
							},
							get onReplyPost() {
								return v(i);
							},
							get onQuotePost() {
								return v(a);
							},
							reactionExtras: t,
							$$slots: { reactionExtras: !0 }
						});
					}
				}, t = (e) => {
					fe(e, () => v(X));
				}, r = E(() => we(v(X).postedAt));
				De(n, {
					get formattedDate() {
						return v(r);
					},
					actions: e,
					trailing: t,
					$$slots: {
						actions: !0,
						trailing: !0
					}
				});
			}
			var r = g(n, 2);
			xe(r, () => v(X));
			var i = g(r, 2);
			Be(i, () => v(X)), s(e, t);
		};
		d(n, (e) => {
			v(X) && e(r);
		}), s(e, t);
	}, He = w(A, "initialInput", 3, ""), Ye = w(A, "canApplyMention", 3, !0), Xe = w(A, "inboundInteractionSave", 3, null), N = w(A, "rxNostr", 3, void 0), P = w(A, "relayConfig", 3, null), ct = w(A, "profileService", 3, void 0), Ft = w(A, "resolver", 19, zt), Lt = w(A, "relatedResolver", 3, void 0), Rt = w(A, "quoteResolver", 3, void 0), F = w(A, "pubkeyHex", 3, null), I = w(A, "readOnly", 3, !1), En = w(A, "onRepostPost", 3, void 0), Dn = w(A, "repostPending", 3, !1), On = w(A, "onRetryRepostSave", 3, void 0), kn = w(A, "repostSaveFailure", 3, null), An = w(A, "onZapPost", 3, void 0), jn = E(() => I() ? void 0 : An()), L = O(null), Mn = E(() => v(L) ? Ke(v(L).pubkey, Ue.getReactiveEntry(v(L).pubkey)?.profile) : ""), Nn;
	function Pn() {
		return Nn ??= je({
			getShow: () => A.show,
			getRxNostr: () => N(),
			getRelayConfig: () => P()
		});
	}
	let Fn = O(null), In = 0;
	T(() => (A.show, F(), In++, k(Fn, null), () => Nn?.invalidateScope("composer-repost"))), ae(() => Nn?.reset());
	async function Ln(e) {
		if (!En() || Dn()) return;
		k(Fn, null);
		let t = In, n = e.eventId, r = await En()(e, (e, t) => Pn().prepareRepostTarget({
			relationKind: "repost",
			scopeKey: "composer-repost",
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t
		}, e));
		A.show && t === In && (v(B)?.event.id === n || v(J)?.event?.id === n) && k(Fn, r, !0);
	}
	let Rn = O(""), zn = O(null), Bn = O(null), R = O("empty"), z = O(null), B = O(null), Vn = O(null), Hn = O(null), Un = O(0), V = 0, H, Wn = null, Gn = O(p([])), Kn = O(-1), qn = O(!1), Jn = O(null), U = Mt(), Yn = O(!1), Xn = O(null), Zn = O(void 0), W = O(void 0), Qn = O(!1), $n = O(0), er = O(0), tr = O("postHistory.broadcastSent"), nr, rr = O(void 0), G = O(null), ir = O(null), K = E(() => v(B) ? ot(v(B).event.kind, [1, 1111].includes(v(B).event.kind) || !!v(B).channelQuery) : []), q = E(() => v(B)?.event ?? v(Vn)), ar = It({
		getShow: () => A.show,
		getTarget: () => v(B),
		getRxNostr: () => N(),
		getRelayConfig: () => P(),
		getPubkey: () => F(),
		resolver: x(() => Lt())
	}), J = E(() => ar.getPreview()), Y = E(() => v(B) && [6, 16].includes(v(B).event.kind) ? v(J) : null), or = E(() => v(J)?.status === "resolved" && v(J).event ? he(v(J).event, v(J).relayHints) : null), sr = E(() => v(J)?.status === "resolved" && v(J).event?.kind === 42 ? [he(v(J).event, v(J).relayHints)] : []), cr = Et({
		getShow: () => A.show,
		getPosts: () => v(sr),
		getRxNostr: () => N(),
		getRelayConfig: () => P(),
		getIsSearchMode: () => !1
	}), lr = E(() => v(sr)[0] ? cr.getChannelText(v(sr)[0], j()) : null), ur = E(() => v(J)?.event ? Oe(v(J).event.kind) ? Ne(v(J).event) : Ce(v(J).event) : null), dr = E(() => v(B) ? [
		6,
		7,
		16,
		40,
		9735
	].includes(v(B).event.kind) ? v(J)?.status === "resolved" && v(J).event && !Oe(v(J).event.kind) ? [{
		event: v(J).event,
		relayHints: v(J).relayHints
	}] : [] : [{
		event: v(B).event,
		relayHints: v(B).relayHints
	}] : []), fr = $e({
		getShow: () => A.show,
		getSourceEvents: () => v(dr),
		getRxNostr: () => N(),
		getRelayConfig: () => P(),
		getOwner: () => F(),
		resolver: x(() => Rt())
	});
	function pr(e) {
		return fr.getQuotePreviews(e).length > 0;
	}
	function mr(e, t) {
		return Pt({
			ownerPubkey: F(),
			structure: e,
			relayHints: t,
			rxNostr: N(),
			relayConfig: P()
		});
	}
	function hr(e) {
		return e === 6 ? "repost.entry" : e === 16 ? "composerTarget.genericRepost" : "composerTarget.reaction";
	}
	let gr = E(() => v(J)?.status === "loading" ? "composerTarget.relatedLoading" : v(J)?.status === "deleted" ? "composerTarget.relatedDeleted" : v(J)?.status === "unsupported-reference" || v(J)?.status === "unsupported-target-kind" ? "composerTarget.relatedUnsupported" : v(J)?.status === "invalid-reference" || v(J)?.status === "invalid-target" || v(J)?.status === "outer-target-kind-mismatch" ? "composerTarget.relatedInvalid" : "composerTarget.relatedMissing"), _r = E(() => v(q) ? v(q).created_at * 1e3 : 0), X = E(() => v(B) ? si(v(B)) : null), vr = E(() => !I() && v(X) !== null && yt(v(X)) !== null), yr = E(() => !I() && v(X) !== null && St(v(X), F())), br = E(() => v(B)?.authorProfile ?? v(Hn)), xr = E(() => {
		let e = v(q)?.pubkey;
		return e ? v(br)?.displayName?.trim() || v(br)?.name?.trim() || le(e) : "";
	}), Sr = E(() => {
		if (!v(q) || [
			6,
			7,
			16,
			40,
			9735
		].includes(v(q).kind)) return "";
		let e = be(v(q).content, v(q).tags);
		return v(q) === v(B)?.event ? Ee({
			content: e,
			tags: v(q).tags
		}) : e;
	}), Cr = E(() => tt(v(Sr))), wr = E(() => v(q) && v(Sr) ? [{
		eventId: v(q).id,
		content: v(Cr).content,
		forceCollapsible: v(Cr).exceedsRenderLimit
	}] : []), Tr = dt({
		getShow: () => A.show,
		getPosts: () => v(wr),
		getContainer: () => v(Bn)
	}), Er = ke({
		getShow: () => A.show,
		getRxNostr: () => N()
	}), Dr = E(() => {
		let e = v(B) && Je(v(B).event.kind) ? [{
			eventId: v(B).event.id,
			relayHints: [...v(B).relayHints],
			targetAuthorPubkey: v(B).event.pubkey,
			targetKind: v(B).event.kind
		}] : [];
		return v(J)?.status === "resolved" && v(J).event && Je(v(J).event.kind) && e.push({
			eventId: v(J).event.id,
			relayHints: [...v(J).relayHints],
			targetAuthorPubkey: v(J).event.pubkey,
			targetKind: v(J).event.kind
		}), e;
	}), Or = At({
		getShow: () => A.show,
		getOwnerPubkey: () => F(),
		getTargets: () => [v(X), v(or)].filter((e) => !!e),
		getRxNostr: () => N()
	}), kr = kt({
		getShow: () => A.show,
		getPubkeyHex: () => F(),
		getRxNostr: () => N(),
		getRelayConfig: () => P(),
		getTargets: () => v(Dr),
		profileSync: Er,
		source: "composer-target-display"
	}), Ar = E(() => v(B) && Je(v(B).event.kind) ? kr.getReadModel(v(B).event.id) : null), Z = E(() => {
		if (v(B)?.event.kind !== 7) return null;
		let { event: e } = v(B);
		return pt([{
			kind: 7,
			content: e.content,
			tags: e.tags,
			eventId: e.id,
			authorPubkey: e.pubkey,
			createdAt: e.created_at
		}]).groups[0] ?? null;
	});
	function jr(e) {
		let t = Q.emojiImageMetaByUrl[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 22 * t : 22}px;height:22px;`;
	}
	let Mr = E(() => !!v(B) && v(G) === v(B).event.id), Nr = null;
	T(() => {
		let e = A.show && v(B) && Je(v(B).event.kind) ? v(B).event.id : null;
		e !== Nr && (Nr = e, k(G, null), Er.reset());
	});
	function Pr() {
		v(B) && v(Ar)?.totalCount && k(G, v(Mr) ? null : v(B).event.id, !0);
	}
	function Fr(e) {
		return v(Mr) ? j()("postHistory.hideReactions") : j()("postHistory.showReactionsWithCount", { values: { count: e } });
	}
	let Ir = Tr.previewRef, Lr = E(() => v(wr)[0]), Rr = E(() => v(Lr) ? Tr.isPostExpanded(v(Lr)) : !1), zr = E(() => v(Rr) ? v(Sr) : v(Cr).content), Br = E(() => v(q) && Oe(v(q).kind) ? Ne(v(q)) : v(q)?.kind === 40 ? Fe({
		sourceContent: "",
		displayContent: "",
		tags: [],
		kind: v(q)?.kind,
		media: []
	}) : Fe({
		sourceContent: v(Sr),
		kind: v(q)?.kind,
		tags: v(q)?.tags ?? [],
		eventId: v(q)?.id
	})), Vr = E(() => v(zr) === v(Sr) ? v(Br) : Fe({
		sourceContent: v(Sr),
		kind: v(q)?.kind,
		eventId: v(q)?.id,
		displayContent: v(Br).hasRenderableText ? v(zr) : "",
		tags: v(q)?.tags ?? [],
		media: v(Br).media
	})), Hr = E(() => {
		let e = new Set(v(Vr).previewContent.emojiUrls);
		for (let t of v(ur)?.previewContent.emojiUrls ?? []) e.add(t);
		for (let t of fr.getEmojiUrls()) e.add(t);
		if (v(G)) for (let t of kr.getReadModel(v(G))?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		return [...e];
	}), Ur = E(() => v(Br).hasRenderableText), Wr = E(() => !!v(Lr) && v(Ur) && Tr.shouldCollapsePost(v(Lr))), Gr = E(() => v(q) ? `composer-target-preview-content-${v(q).id}` : ""), Kr = E(() => {
		let e = v(B)?.channelContext?.about;
		return e ? at(Nt(e), 200) : "";
	}), qr = E(() => {
		let e = v(B)?.channelContext;
		return e ? e.name?.trim() || `ID: ${ue(e.eventId, 12, 8)}` : "";
	}), Jr = E(() => {
		let e = v(B)?.channelCreatorPubkey;
		return e ? v(B)?.channelCreatorProfile?.displayName?.trim() || v(B)?.channelCreatorProfile?.name?.trim() || le(e) : "";
	}), Yr = E(ni), Xr = E(() => v(z) === "not-found" || v(z) === "timeout" || v(z) === "network" || v(z) === "channel-unavailable" || v(z) === "nostr-not-ready"), Zr = E(() => v(R) === "debouncing" || v(R) === "event-loading" || v(R) === "channel-loading" || v(R) === "profile-loading"), Q = Me({
		getShow: () => A.show && v(Hr).length > 0,
		getEmojiUrls: () => v(Hr),
		onStateChanged: () => Tr.remeasure()
	});
	function Qr() {
		H !== void 0 && (clearTimeout(H), H = void 0), Wn?.cancel(), Wn = null;
	}
	function $r() {
		nr !== void 0 && (clearTimeout(nr), nr = void 0), k(Qn, !1), k(rr, void 0);
	}
	function ei() {
		Nn?.reset(), Nn = void 0, In++, k(Fn, null), U.reset(), k(Yn, !1), k(Xn, null), k(Zn, void 0), k(W, void 0), $r();
	}
	function ti() {
		V += 1, Qr(), k(Rn, ""), k(R, "empty"), k(z, null), k(B, null), k(L, null), k(Vn, null), k(Hn, null), k(Un, 0), k(G, null), Er.reset(), ei(), Q.resetState(), k(Gn, [], !0), k(Kn, -1), k(qn, !1), k(Jn, null);
	}
	function ni() {
		return v(R) === "parsing" ? j()("composerTarget.parsing") : v(R) === "debouncing" || v(R) === "event-loading" ? j()("composerTarget.checking") : v(R) === "channel-loading" ? j()("composerTarget.channelLoading") : v(R) === "profile-loading" ? j()("composerTarget.profileLoading") : v(z) ? v(z) === "unsupported" ? j()("composerTarget.unsupportedFormat") : v(z) === "secret-key" ? j()("composerTarget.secretKey") : v(z) === "invalid" ? j()("composerTarget.invalidFormat") : v(z) === "not-found" ? j()("composerTarget.notFound") : v(z) === "timeout" ? j()("composerTarget.timeout") : v(z) === "mismatch" ? j()("composerTarget.mismatch") : v(z) === "channel-unavailable" ? j()("composerTarget.channelUnavailable") : j()("composerTarget.fetchFailed") : "";
	}
	async function ri(e, t) {
		if (!N()) {
			V === t && (k(R, "error"), k(z, "nostr-not-ready"));
			return;
		}
		Wn = Ft().resolve({
			pointer: e,
			rxNostr: N(),
			relayConfig: P(),
			profileService: ct(),
			onPhase: (e) => {
				V === t && k(R, e, !0);
			}
		});
		let n = await Wn.promise;
		V === t && n.status !== "cancelled" && (Wn = null, n.status === "resolved" ? (k(B, n.target, !0), k(Vn, null), k(Hn, null), k(R, "ready"), k(z, null)) : (k(Vn, n.event ?? null, !0), k(Hn, n.authorProfile ?? null, !0), k(R, "error"), k(z, n.reason, !0)));
	}
	function ii() {
		k(Un, v(Un) + 1);
	}
	function ai() {
		v(L) && Ye() && A.onApplyMention?.({
			...v(L),
			label: v(Mn)
		}) && _i();
	}
	async function $(e) {
		if (I() || !v(B)) return !1;
		let t = v(B), n = V, r = await A.onApply(e, {
			source: "manual",
			kind: v(B).event.kind,
			eventId: v(B).event.id,
			relayHints: [...v(B).fetchedRelayUrl ? [v(B).fetchedRelayUrl] : [], ...v(B).relayHints],
			authorPubkey: v(B).event.pubkey,
			event: v(B).event,
			channelQuery: v(B).channelQuery,
			isCurrent: () => A.show && V === n && v(B) === t
		});
		return r && A.show && v(B) === t && V === n && _i(), r;
	}
	async function oi(e, t) {
		if (I()) return !1;
		let n = V, r = v(B), i = await A.onApply(e, {
			...Ze(t),
			source: "manual",
			relayHints: [
				...t.fetchedRelays ?? [],
				...t.acceptedRelays,
				...t.relayHints
			],
			isCurrent: () => A.show && V === n && v(B) === r
		});
		return i && A.show && V === n && v(B) === r && _i(), i;
	}
	T(() => {
		let e = Xe();
		A.show && e?.revision && kr.refreshCachedReactions(e.parentEventIds).catch(() => void 0);
	});
	function si(e) {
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
	function ci(e, t) {
		t && U.closeAllPostItemMenus(), U.setPostMenuOpen(e, t);
	}
	function li(e) {
		U.closeAllPostItemMenus(), k(Xn, e, !0), k(Yn, !0);
	}
	function ui(e, t) {
		k(rr, {
			eventId: e.eventId,
			..._e(t.clientX, t.clientY)
		}, !0);
	}
	function di(e, t) {
		if (v(rr)?.eventId === e.eventId) return {
			x: v(rr).x,
			y: v(rr).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return _e(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function fi(e, t) {
		$r(), k($n, e.x, !0), k(er, e.y, !0), k(tr, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), k(Qn, !0), nr = setTimeout(() => {
			k(Qn, !1), nr = void 0;
		}, 1800);
	}
	async function pi(e, t) {
		if (v(Zn) === "sending") return;
		let n = V, r = e.eventId, i = di(e, t);
		k(Zn, "sending");
		let a = await wt.broadcast({
			post: e,
			rxNostr: N()
		});
		V === n && v(B)?.event.id === r && (k(Zn, void 0), fi(i, a));
	}
	function mi(e) {
		St(e, F()) && U.openDeleteConfirm(e);
	}
	function hi() {
		U.cancelDeleteConfirm();
	}
	async function gi() {
		let e = U.deleteTargetPost;
		if (!e || v(W) === "sending") return;
		let t = V, n = e.eventId;
		k(W, "sending");
		let r = await gt.requestDeletion({
			post: e,
			rxNostr: N()
		}).catch(() => ({
			success: !1,
			error: "deletion_failed"
		}));
		V === t && v(B)?.event.id === n && (U.setDeleteConfirmOpen(!1), r.success ? (k(W, void 0), _i()) : k(W, "failed"));
	}
	function _i() {
		ti(), A.onClose();
	}
	function vi() {
		v(Rn).trim().length !== 0 && (k(Rn, ""), v(zn)?.focus({ preventScroll: !0 }));
	}
	function yi(e) {
		e.preventDefault(), v(zn)?.focus({ preventScroll: !0 });
	}
	function bi(e) {
		return e instanceof Element && e.closest(".ehagaki-pswp") !== null;
	}
	function xi(e) {
		bi(e.target) && e.preventDefault();
	}
	function Si(e) {
		v(qn) && e.preventDefault();
	}
	function Ci(e) {
		k(Gn, e.mediaList, !0), k(Kn, e.index, !0), k(Jn, e.focusOrigin, !0), k(qn, !0);
	}
	function wi() {
		k(qn, !1), k(Gn, [], !0), k(Kn, -1), k(Jn, null);
	}
	function Ti(e) {
		k(Kn, e, !0);
	}
	T(() => {
		let e = He();
		A.show && x(() => k(Rn, e, !0));
	}), T(() => {
		A.show || ti();
	}), T(() => {
		if (!A.show) return;
		let e = v(Rn);
		v(Un);
		let t = ++V;
		Qr(), ei(), k(B, null), k(L, null), k(Vn, null), k(Hn, null), k(z, null), k(R, "parsing");
		let n = Qe(e);
		if (n.status === "empty") {
			k(R, "empty");
			return;
		}
		if (n.status === "unsupported") {
			k(R, "error"), k(z, "unsupported");
			return;
		}
		if (n.status === "profile") {
			if (!A.onApplyMention) {
				k(R, "error"), k(z, "unsupported");
				return;
			}
			k(L, n.profile), k(R, "ready"), x(() => {
				Ue.getCachedProfile(n.profile.pubkey).catch(() => void 0);
			});
			return;
		}
		if (n.status === "secret-key") {
			k(R, "error"), k(z, "secret-key");
			return;
		}
		if (n.status === "invalid") {
			k(R, "error"), k(z, "invalid");
			return;
		}
		let r = n.pointer;
		return k(R, "debouncing"), H = setTimeout(() => {
			H = void 0, ri(r, t);
		}, 250), () => {
			H !== void 0 && (clearTimeout(H), H = void 0);
		};
	}), ae(() => {
		V += 1, Qr(), $r(), Er.dispose();
	});
	var Ei = wn(), Di = b(Ei);
	{
		let e = (e) => {
			var t = Ut(), n = b(t);
			vt(n, {
				get result() {
					return v(Fn);
				},
				get saveFailure() {
					return kn();
				},
				get pending() {
					return Dn();
				},
				get onRetrySave() {
					return On();
				}
			});
			var i = g(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = E(() => j()("global.close"));
						ye(e, m(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return v(t);
							},
							children: (e, t) => {
								var n = Kt();
								y((e) => D(n, "aria-label", e), [() => j()("global.close")]), s(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				r(i, () => st, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			s(e, t);
		}, o = E(() => j()("composerTarget.title")), l = E(() => j()("composerTarget.description"));
		nt(Di, {
			get open() {
				return A.show;
			},
			onOpenChange: (e) => !e && _i(),
			get title() {
				return v(o);
			},
			get description() {
				return v(l);
			},
			contentClass: "composer-target-dialog",
			footerVariant: "close-button",
			onOpenAutoFocus: yi,
			onInteractOutside: xi,
			onEscapeKeydown: Si,
			footer: e,
			children: (e, r) => {
				var o = xn();
				{
					let e = (e) => {
						var t = Xt(), n = S(t), r = (e) => {
							lt(e, {
								get eventId() {
									return v(B).channelContext.eventId;
								},
								get pictureUrl() {
									return v(B).channelContext.picture;
								},
								get cacheEligible() {
									return v(B).channelPictureCacheEligible;
								},
								alt: "",
								className: "channel-picture"
							});
						};
						d(n, (e) => {
							v(B)?.channelContext?.picture && e(r);
						});
						var i = g(n, 2), o = S(i), c = _(o, !0), l = g(o, 2), f = (e) => {
							var t = qt(), n = _(t, !0);
							y(() => u(n, v(Kr))), s(e, t);
						};
						d(l, (e) => {
							v(Kr) && e(f);
						});
						var p = g(l, 2), m = (e) => {
							var t = Jt(), n = _(t);
							y((e) => {
								D(t, "title", v(Jr)), u(n, `${e ?? ""}: ${v(Jr) ?? ""}`);
							}, [() => j()("composerTarget.creator")]), s(e, t);
						};
						d(p, (e) => {
							v(Jr) && e(m);
						});
						var h = g(p, 2), ee = (e) => {
							var t = Yt(), n = _(t, !0);
							y((e) => u(n, e), [() => v(B).channelContext.channelRelays.join("\n")]), s(e, t);
						};
						d(h, (e) => {
							v(B)?.channelContext?.channelRelays?.length && e(ee);
						}), a(i), a(t), y(() => {
							D(o, "title", v(qr)), u(c, v(qr));
						}), s(e, t);
					}, r = (e, t = c) => {
						{
							let n = E(() => fr.getQuotePreviews(t()));
							rt(e, {
								get previews() {
									return v(n);
								},
								get getModel() {
									return fr.getModel;
								},
								get getNestedPreviews() {
									return fr.getNestedQuotePreviews;
								},
								get getNestedModel() {
									return fr.getNestedModel;
								},
								getSensitiveBodyLoader: mr,
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								onImageOpen: (e) => Ci({
									...e,
									focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null
								}),
								get onRetry() {
									return fr.retryQuotePreview;
								}
							});
						}
					}, pe = (e, t = c) => {
						r(e, () => t().eventId);
					}, _e = (e) => {
						var t = C(), n = b(t), i = (e) => {
							r(e, () => v(J).event.id);
						};
						d(n, (e) => {
							v(J)?.event && e(i);
						}), s(e, t);
					}, ve = (e) => {
						var t = C(), n = b(t), i = (e) => {
							r(e, () => v(B).event.id);
						};
						d(n, (e) => {
							v(B) && e(i);
						}), s(e, t);
					}, be = (e) => {
						var t = Zt(), n = S(t);
						{
							let e = E(() => v(q)?.pubkey ?? ""), t = E(() => v(br)?.displayName), r = E(() => v(br)?.name), i = E(() => v(br)?.picture ?? "");
							Re(n, {
								get pubkeyHex() {
									return v(e);
								},
								get displayName() {
									return v(t);
								},
								get name() {
									return v(r);
								},
								get src() {
									return v(i);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var r = g(n, 2), i = _(r, !0);
						a(t), y(() => u(i, v(xr))), s(e, t);
					};
					var l = S(o), p = _(l, !0), m = g(l, 2), ne = _(m, !0), re = g(m, 2), x = S(re);
					h(x), ee(x, (e) => k(zn, e), () => v(zn));
					var w = g(x, 2), ie = (e) => {
						{
							let t = E(() => j()("composerTarget.clearInput"));
							ye(e, {
								type: "button",
								className: "composer-target-clear-button",
								variant: "default",
								shape: "square",
								contentLayout: "icon",
								get ariaLabel() {
									return v(t);
								},
								onClick: vi,
								get onmousedown() {
									return qe;
								},
								get ontouchstart() {
									return qe;
								},
								children: (e, t) => {
									var n = Qt();
									s(e, n);
								},
								$$slots: { default: !0 }
							});
						}
					}, ae = E(() => v(Rn).trim().length > 0);
					d(w, (e) => {
						v(ae) && e(ie);
					}), a(re);
					var T = g(re, 2), O = (e) => {
						let t = E(() => Ge(v(Mn)));
						var n = en(), r = S(n), i = _(r), o = g(r, 2);
						{
							let e = E(() => !Ye());
							ye(o, {
								class: "composer-target-mention-button",
								variant: "primary",
								contentLayout: "iconText",
								onClick: ai,
								get disabled() {
									return v(e);
								},
								children: (e, t) => {
									var n = $t(), r = g(b(n));
									y((e) => u(r, ` ${e ?? ""}`), [() => j()("composerTarget.mention")]), s(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						a(n), y(() => {
							D(r, "title", v(t) === v(Mn) ? void 0 : `@${v(Mn)}`), u(i, `@${v(t) ?? ""}`);
						}), s(e, n);
					};
					d(T, (e) => {
						v(L) && e(O);
					});
					var A = g(T, 2), M = (e) => {
						var n = tn();
						let r;
						var o = S(n), c = (e) => {
							We(e, {
								showLoader: !0,
								get text() {
									return v(Yr);
								},
								customClass: "composer-target-loading"
							});
						}, l = (e) => {
							var t = qt(), n = _(t, !0);
							y(() => u(n, v(Yr))), s(e, t);
						};
						d(o, (e) => {
							v(Zr) ? e(c) : e(l, -1);
						});
						var p = g(o, 2), m = (e) => {
							ye(e, {
								onClick: ii,
								children: (e, t) => {
									i();
									var n = f();
									y((e) => u(n, e), [() => j()("postHistory.contextRetry")]), s(e, n);
								},
								$$slots: { default: !0 }
							});
						};
						d(p, (e) => {
							v(Xr) && e(m);
						}), a(n), y(() => r = t(n, 1, "target-status svelte-19ui8fd", null, r, { error: v(R) === "error" })), s(e, n);
					};
					d(A, (e) => {
						v(Yr) && e(M);
					});
					var oe = g(A, 2), se = (e) => {
						var t = rn(), n = S(t);
						{
							let e = E(() => I() ? void 0 : (e) => e.eventId === v(X)?.eventId ? $("reaction") : oi("reaction", e)), t = E(() => I() ? void 0 : async (e) => {
								await (e.eventId === v(X)?.eventId ? $("reply") : oi("reply", e));
							}), r = E(() => I() ? void 0 : (e) => {
								e.eventId === v(X)?.eventId ? $("quote") : oi("quote", e);
							}), i = E(() => v(ur) ?? void 0), a = E(() => v(Y).event && pr(v(Y).event.id) ? pe : void 0), o = E(() => v(Y).event && [
								6,
								7,
								16
							].includes(v(Y).event.kind) ? j()(hr(v(Y).event.kind)) : null), s = E(() => v(Y).event ? Pt({
								ownerPubkey: F(),
								structure: v(Y).event,
								relayHints: v(Y).relayHints,
								rxNostr: N(),
								relayConfig: P()
							}) : void 0);
							Dt(n, {
								get post() {
									return v(X);
								},
								get onReactionPost() {
									return v(e);
								},
								get onZapPost() {
									return v(jn);
								},
								get onReplyPost() {
									return v(t);
								},
								get onQuotePost() {
									return v(r);
								},
								get reactionExtras() {
									return ge;
								},
								get reactionDetails() {
									return xe;
								},
								get preview() {
									return v(Y);
								},
								get author() {
									return be;
								},
								get footerMenu() {
									return fe;
								},
								get menu() {
									return me;
								},
								get channelText() {
									return v(lr);
								},
								get model() {
									return v(i);
								},
								get targetQuotes() {
									return v(a);
								},
								get targetLabel() {
									return v(o);
								},
								get onRetry() {
									return ar.retry;
								},
								onImageOpen: (e) => Ci({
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
									return v(s);
								}
							});
						}
						var r = g(n, 2), i = (e) => {
							var t = nn(), n = _(t, !0);
							y((e) => u(n, e), [() => j()("postHistory.deleteFailed")]), s(e, t);
						};
						d(r, (e) => {
							v(W) === "failed" && e(i);
						}), a(t), y((e) => D(t, "aria-label", e), [() => j()("composerTarget.preview")]), s(e, t);
					}, ce = (e) => {
						var t = mn(), r = S(t), o = (e) => {
							ft(e, {
								get event() {
									return v(B).event;
								},
								get rxNostr() {
									return N();
								},
								get relayHints() {
									return v(B).relayHints;
								}
							});
						}, c = (e) => {
							var t = ln(), r = S(t), i = S(r);
							be(i);
							var o = g(i, 2), c = (e) => {
								var t = an();
								y((e, n) => {
									D(t, "aria-label", e), D(t, "title", n);
								}, [() => j()("composerTarget.reaction"), () => j()("composerTarget.reaction")]), s(e, t);
							}, l = E(() => !v(Z) || Se(v(Z).content)), f = (e) => {
								var t = sn(), r = S(t), i = (e) => {
									var t = on();
									y(() => D(t, "src", v(Z).emojiUrl)), s(e, t);
								};
								d(r, (e) => {
									Q.emojiLoadStateByUrl[v(Z).emojiUrl] === "ready" && e(i);
								}), a(t), y((e) => {
									n(t, e), D(t, "aria-label", v(Z).content), D(t, "title", v(Z).content);
								}, [() => jr(v(Z).emojiUrl)]), s(e, t);
							}, p = (e) => {
								var t = cn(), n = _(t, !0);
								y(() => {
									D(t, "title", v(Z).content), u(n, v(Z).content);
								}), s(e, t);
							};
							d(o, (e) => {
								v(l) ? e(c) : v(Z).emojiUrl && Q.emojiLoadStateByUrl[v(Z).emojiUrl] !== "failed" ? e(f, 1) : e(p, -1);
							}), a(r), a(t), s(e, t);
						};
						d(r, (e) => {
							v(B).event.kind === 9735 ? e(o) : e(c, -1);
						});
						var l = g(r, 2), p = (e) => {}, m = (e) => {
							let t = E(() => v(J).event), n = E(() => he(v(t), v(J).relayHints));
							{
								let r = (e) => {
									var n = C(), r = b(n), i = (e) => {
										var t = un(), n = S(t), r = _(n, !0), i = g(n, 2), o = _(i, !0);
										a(t), y((e) => {
											u(r, e), u(o, v(lr));
										}, [() => j()("postHistory.channel")]), s(e, t);
									}, o = (e) => {
										var n = dn(), r = _(n, !0);
										y((e) => u(r, e), [() => j()(hr(v(t).kind))]), s(e, n);
									}, c = E(() => [
										6,
										7,
										16
									].includes(v(t).kind));
									d(r, (e) => {
										v(lr) ? e(i) : v(c) && e(o, 1);
									}), s(e, n);
								}, i = (e) => {
									{
										let t = (e) => {
											ge(e, () => v(n));
										}, r = E(() => Or.getReadModel(v(n).eventId) ? ze : void 0), i = E(() => I() ? void 0 : (e) => oi("reaction", e)), a = E(() => I() ? void 0 : (e) => oi("reply", e)), o = E(() => I() ? void 0 : (e) => {
											oi("quote", e);
										});
										mt(e, {
											get post() {
												return v(n);
											},
											get zapExtras() {
												return v(r);
											},
											get onReactionPost() {
												return v(i);
											},
											get onZapPost() {
												return v(jn);
											},
											get onReplyPost() {
												return v(a);
											},
											get onQuotePost() {
												return v(o);
											},
											reactionExtras: t,
											$$slots: { reactionExtras: !0 }
										});
									}
								}, o = (e) => {
									fe(e, () => v(n));
								}, c = (e) => {
									var t = fn(), r = b(t);
									xe(r, () => v(n));
									var i = g(r);
									Be(i, () => v(n)), s(e, t);
								}, l = E(() => pr(v(t).id) ? _e : void 0), f = E(() => Pt({
									ownerPubkey: F(),
									structure: v(t),
									relayHints: v(J).relayHints,
									rxNostr: N(),
									relayConfig: P()
								}));
								Pe(e, {
									get event() {
										return v(t);
									},
									get profile() {
										return v(J).profile;
									},
									get model() {
										return v(ur);
									},
									get afterContent() {
										return v(l);
									},
									onImageOpen: (e) => Ci({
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
										return v(f);
									},
									topActions: r,
									footerActions: i,
									footerMenu: o,
									footerDetails: c,
									$$slots: {
										topActions: !0,
										footerActions: !0,
										footerMenu: !0,
										footerDetails: !0
									}
								});
							}
						}, h = (e) => {
							var t = pn(), n = b(t), r = _(n, !0), a = g(n, 2), o = (e) => {
								ye(e, {
									className: "composer-target-related-retry-button",
									get onClick() {
										return ar.retry;
									},
									children: (e, t) => {
										i();
										var n = f();
										y((e) => u(n, e), [() => j()("postHistory.contextRetry")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							}, c = E(() => [
								"not-found",
								"error",
								"invalid-target"
							].includes(v(J).status));
							d(a, (e) => {
								v(c) && e(o);
							}), y((e) => u(r, e), [() => j()(v(gr))]), s(e, t);
						};
						d(l, (e) => {
							v(B).event.kind === 9735 && v(J).status === "unsupported-reference" ? e(p) : v(J).status === "resolved" && v(J).event && v(ur) ? e(m, 1) : e(h, -1);
						});
						var ee = g(l, 2), te = (e) => {
							var t = nn(), n = _(t, !0);
							y((e) => u(n, e), [() => j()("postHistory.deleteFailed")]), s(e, t);
						};
						d(ee, (e) => {
							v(W) === "failed" && e(te);
						});
						var ne = g(ee, 2);
						Ve(ne), a(t), y((e) => {
							D(t, "aria-label", e), D(t, "data-reaction-event-id", v(B).event.kind === 7 ? v(B).event.id : void 0), D(t, "data-zap-receipt-event-id", v(B).event.kind === 9735 ? v(B).event.id : void 0);
						}, [() => j()("composerTarget.preview")]), s(e, t);
					}, le = (n) => {
						var r = yn(), i = S(r);
						let o;
						var c = S(i), l = (t) => {
							e(t);
						};
						d(c, (e) => {
							v(q).kind === 42 && v(B)?.channelContext && e(l);
						});
						var f = g(c, 2), p = S(f);
						{
							let e = E(() => v(q)?.pubkey ?? ""), t = E(() => v(br)?.displayName), n = E(() => v(br)?.name), r = E(() => v(br)?.picture ?? "");
							Re(p, {
								get pubkeyHex() {
									return v(e);
								},
								get displayName() {
									return v(t);
								},
								get name() {
									return v(n);
								},
								get src() {
									return v(r);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var m = g(p, 2), h = _(m, !0), te = g(m, 2), ne = _(te);
						a(f);
						var re = g(f, 2), x = (e) => {
							var t = hn(), n = _(t, !0);
							y((e) => u(n, e), [() => j()(hr(v(q).kind))]), s(e, t);
						}, w = E(() => [
							6,
							7,
							16
						].includes(v(q).kind));
						d(re, (e) => {
							v(w) && e(x);
						});
						var ie = g(re, 2);
						{
							let e = (e) => {
								var t = C(), n = b(t), r = (e) => {
									var t = Ut(), n = b(t), r = (e) => {
										var t = gn();
										y(() => D(t, "id", v(Gr))), s(e, t);
									};
									d(n, (e) => {
										v(Vr).hasRenderableText || e(r);
									});
									var i = g(n, 2);
									bt(i, {
										get expanded() {
											return v(Rr);
										},
										get controls() {
											return v(Gr);
										},
										onToggle: () => Tr.togglePostExpanded(v(Lr).eventId)
									}), s(e, t);
								};
								d(n, (e) => {
									v(Lr) && v(Wr) && e(r);
								}), s(e, t);
							}, t = E(() => Pt({
								ownerPubkey: F(),
								structure: v(q),
								relayHints: v(B)?.relayHints,
								rxNostr: N(),
								relayConfig: P()
							})), n = E(() => v(Vr).hasRenderableText && !v(Rr) && v(Wr)), r = E(() => v(B) && v(q) === v(B).event && pr(v(B).event.id) ? ve : void 0);
							Te(ie, {
								get model() {
									return v(Vr);
								},
								get loadSensitiveBody() {
									return v(t);
								},
								get contentWarningEventId() {
									return v(q).id;
								},
								density: "dialog",
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								get previewContentId() {
									return v(Gr);
								},
								contentClass: "event-content",
								collapsedContentClass: "event-content-collapsed",
								get renderWhenEmpty() {
									return v(Wr);
								},
								get isTextCollapsed() {
									return v(n);
								},
								get previewCollapseAction() {
									return Ir;
								},
								get previewCollapseEventId() {
									return v(q).id;
								},
								onImageOpen: Ci,
								get afterContentAndMedia() {
									return v(r);
								},
								betweenContentAndMedia: e,
								$$slots: { betweenContentAndMedia: !0 }
							});
						}
						var ae = g(ie, 2), T = (t) => {
							e(t);
						};
						d(ae, (e) => {
							v(q).kind !== 42 && v(B)?.channelContext && e(T);
						});
						var O = g(ae, 2), A = (e) => {
							var t = nn(), n = _(t, !0);
							y((e) => u(n, e), [() => j()("postHistory.deleteFailed")]), s(e, t);
						};
						d(O, (e) => {
							v(W) === "failed" && v(B) && e(A);
						}), a(i);
						var M = g(i, 2);
						{
							let e = (e) => {
								var t = C(), n = b(t), r = (e) => {
									var t = C(), n = b(t), r = (e) => {
										var t = C(), n = b(t), r = (e) => {
											{
												let t = (e) => {
													var t = C(), n = b(t), r = (e) => {
														{
															let t = E(() => Fr(v(Ar).totalCount));
															Ot(e, {
																get count() {
																	return v(Ar).totalCount;
																},
																get expanded() {
																	return v(Mr);
																},
																get ariaLabel() {
																	return v(t);
																},
																onToggle: Pr
															});
														}
													};
													d(n, (e) => {
														v(Ar) && v(Ar).totalCount > 0 && e(r);
													}), s(e, t);
												}, n = E(() => Or.getReadModel(v(X).eventId) ? ze : void 0), r = E(() => v(B).channelContext?.eventId), i = E(() => v(K).includes("reply") ? () => $("reply") : void 0), a = E(() => v(K).includes("quote") ? () => $("quote") : void 0);
												mt(e, {
													onReactionPost: () => $("reaction"),
													get onZapPost() {
														return v(jn);
													},
													get post() {
														return v(X);
													},
													get zapExtras() {
														return v(n);
													},
													get resolvedChannelEventId() {
														return v(r);
													},
													get onReplyPost() {
														return v(i);
													},
													get onQuotePost() {
														return v(a);
													},
													reactionExtras: t,
													$$slots: { reactionExtras: !0 }
												});
											}
										};
										d(n, (e) => {
											v(X) && e(r);
										}), s(e, t);
									}, i = E(() => !I() && (v(K).includes("reply") || v(K).includes("quote"))), o = (e) => {
										{
											let t = (e) => {
												ge(e, () => v(X));
											}, n = E(() => Or.getReadModel(v(X).eventId) ? ze : void 0);
											mt(e, {
												get post() {
													return v(X);
												},
												onReactionPost: () => $("reaction"),
												get onZapPost() {
													return v(jn);
												},
												get zapExtras() {
													return v(n);
												},
												reactionExtras: t,
												$$slots: { reactionExtras: !0 }
											});
										}
									}, c = E(() => !I() && v(K).includes("reaction") && v(X)), l = (e) => {
										var t = vn(), n = S(t);
										{
											let e = E(() => j()("composerTarget.post")), t = E(() => j()("composerTarget.post"));
											ut(n, {
												type: "button",
												className: "post-preview-action-button post-history-action-button",
												get ariaLabel() {
													return v(e);
												},
												contentLayout: "icon",
												shape: "circle",
												onClick: () => $("channel"),
												get tooltipContent() {
													return v(t);
												},
												children: (e, t) => {
													var n = _n();
													s(e, n);
												},
												$$slots: { default: !0 }
											});
										}
										a(t), s(e, t);
									}, u = E(() => !I() && v(K).includes("channel"));
									d(n, (e) => {
										v(i) ? e(r) : v(c) ? e(o, 1) : v(u) && e(l, 2);
									}), s(e, t);
								};
								d(n, (e) => {
									v(B) && e(r);
								}), s(e, t);
							}, t = (e) => {
								var t = C(), n = b(t), r = (e) => {
									fe(e, () => v(X));
								};
								d(n, (e) => {
									v(X) && e(r);
								}), s(e, t);
							}, n = E(() => we(v(_r)));
							De(M, {
								get formattedDate() {
									return v(n);
								},
								actions: e,
								trailing: t,
								$$slots: {
									actions: !0,
									trailing: !0
								}
							});
						}
						var oe = g(M, 2), se = (e) => {
							_t(e, {
								get readModel() {
									return v(Ar);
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
						d(oe, (e) => {
							v(Ar) && v(Ar).totalCount > 0 && v(Mr) && e(se);
						});
						var ce = g(oe, 2), le = (e) => {
							Be(e, () => v(X));
						};
						d(ce, (e) => {
							v(X) && e(le);
						}), a(r), ee(r, (e) => k(Bn, e), () => v(Bn)), y((e) => {
							D(r, "aria-label", e), o = t(i, 1, "target-preview-body svelte-19ui8fd", null, o, { "channel-first": v(q).kind === 42 && !!v(B)?.channelContext }), u(h, v(xr)), u(ne, `kind ${v(q).kind ?? ""}`);
						}, [() => j()("composerTarget.preview")]), s(n, r);
					};
					d(oe, (e) => {
						v(Y) && v(X) ? e(se) : v(J) && (v(B)?.event.kind === 7 || v(B)?.event.kind === 9735) && v(X) ? e(ce, 1) : v(q) && e(le, 2);
					});
					var ue = g(oe, 2), de = (e) => {
						var t = bn(), n = _(t, !0);
						y((e) => u(n, e), [() => j()("composerTarget.unsupportedKind")]), s(e, t);
					};
					d(ue, (e) => {
						v(B) && v(K).length === 0 && !v(J) && e(de);
					}), a(o), y((e, t, n) => {
						u(p, e), u(ne, t), D(x, "placeholder", n);
					}, [
						() => j()("composerTarget.title"),
						() => j()("composerTarget.inputLabel"),
						() => j()("composerTarget.placeholder")
					]), te(x, () => v(Rn), (e) => k(Rn, e));
				}
				s(e, o);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var Oi = g(Di, 2);
	Ct(Oi, {
		get open() {
			return v(Yn);
		},
		get rawEvent() {
			return v(Xn);
		},
		onOpenChange: (e) => k(Yn, e, !0)
	});
	var ki = g(Oi, 2);
	{
		let e = (e) => {
			var t = Sn(), n = S(t), r = _(n, !0), i = g(n, 2), o = _(i, !0);
			a(t), y((e, t) => {
				u(r, e), u(o, t);
			}, [() => j()("postHistory.deleteRequestDescription"), () => j()("postHistory.deleteRequestWarning")]), s(e, t);
		}, t = E(() => j()("postHistory.deleteRequestTitle")), n = E(() => j()("postHistory.deleteRequestDescription")), r = E(() => v(W) === "sending" ? j()("postHistory.deleteSending") : j()("postHistory.deleteConfirm")), i = E(() => j()("postHistory.deleteCancel")), o = E(() => v(W) === "sending");
		it(ki, {
			get open() {
				return U.deleteConfirmOpen;
			},
			get onOpenChange() {
				return U.setDeleteConfirmOpen;
			},
			get title() {
				return v(t);
			},
			get description() {
				return v(n);
			},
			get confirmLabel() {
				return v(r);
			},
			get cancelLabel() {
				return v(i);
			},
			confirmVariant: "danger",
			get confirmDisabled() {
				return v(o);
			},
			onConfirm: gi,
			onCancel: hi,
			contentClass: "post-history-delete-confirm",
			children: e,
			$$slots: { default: !0 }
		});
	}
	var Ai = g(ki, 2);
	{
		let e = E(() => v(Gn)[v(Kn)]?.src ?? ""), t = E(() => v(Gn)[v(Kn)]?.alt ?? "");
		et(Ai, {
			get src() {
				return v(e);
			},
			get alt() {
				return v(t);
			},
			onClose: wi,
			get mediaList() {
				return v(Gn);
			},
			get currentIndex() {
				return v(Kn);
			},
			onNavigate: Ti,
			get openingFocusOrigin() {
				return v(Jn);
			},
			get show() {
				return v(qn);
			},
			set show(e) {
				k(qn, e, !0);
			}
		});
	}
	var ji = g(Ai, 2);
	ve(ji, {
		get show() {
			return v(Qn);
		},
		get x() {
			return v($n);
		},
		get y() {
			return v(er);
		},
		children: (e, t) => {
			var n = Cn(), r = _(n, !0);
			y((e) => u(r, e), [() => j()(v(tr))]), s(e, n);
		},
		$$slots: { default: !0 }
	}), s(o, Ei), ne(), de();
}
export { En as default };

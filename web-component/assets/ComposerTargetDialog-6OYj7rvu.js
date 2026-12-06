import { Ct as e, D as t, Dt as n, E as r, F as i, Ft as a, J as o, K as s, M as c, Nt as l, Ot as u, Pt as d, U as f, V as p, Z as m, a as h, b as ee, bt as g, f as te, ft as _, g as ne, gt as v, ht as y, it as b, lt as x, mt as S, o as C, ot as w, pt as T, q as E, r as D, s as re, t as ie, ut as O, vt as k, x as A } from "./index-client-CqCiFHFs.js";
import { a as j, c as M, s as ae } from "./esm-D0lnBI_d.js";
import { n as N } from "./relayConfigUtils-DCjtcA7g.js";
import { l as oe } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as se, Z as ce } from "./create-id-Cd4xXLEB.js";
import { d as le, i as ue } from "./nostrUtils-DRxQpqWo.js";
import { S as de, _ as fe, g as pe, h as me, v as he, y as ge } from "./postHistoryRepository-D93c3Ew3.js";
import { t as _e } from "./appUtils-BX40RgB6.js";
import { t as ve } from "./nip65RelayDirectory-vfQCR-bS.js";
import { n as ye, t as be } from "./Button-CTMIHhRx.js";
import { B as xe, D as Se, E as Ce, F as we, K as Te, N as Ee, O as De, P as Oe, V as ke, W as Ae, a as je, i as Me, j as Ne, m as Pe, o as Fe, t as Ie } from "./usePostHistoryEmojiState.svelte-BVrk1YhL.js";
import { a as Le, i as Re } from "./menu-trigger-jcH2fKyH.js";
import { t as ze } from "./ProfileAvatar-Bjv1B87D.js";
import { t as Be } from "./dialog-close-BcYDUwIe.js";
import { t as Ve } from "./LoadingPlaceholder-DxIhzhWq.js";
import { f as He, o as Ue, s as We } from "./profileMention-BSAHx_Ki.js";
import { i as Ge } from "./keyboardFocusUtils-sbEpyz33.js";
import { c as Ke, n as qe } from "./postReactionUtils-DKBpASf4.js";
import { E as Je, G as Ye, H as Xe, U as P, ct as Ze, q as Qe, x as F, y as $e } from "./App-DLNzR2tf.js";
import { t as et } from "./ChannelPicture-T1nZ_pwy.js";
import { t as tt } from "./DialogWrapper-BkM7GJRd.js";
import { a as nt, c as rt, f as it, g as at, h as ot, i as st, m as ct, n as lt, o as ut, p as dt, r as ft, s as pt, t as mt, u as ht } from "./postBroadcastService-Chf9wsod.js";
import { c as gt, l as _t, n as vt, o as yt, t as bt } from "./usePostHistoryPostActionUiController.svelte-CbCXcWrr.js";
import { t as xt } from "./domSanitizer-C8kgN5cU.js";
import { t as St } from "./sensitiveContentPayloadReader-BmO0SGIs.js";
var Ct = 0;
function wt(e) {
	let t = `composer-target-related:${++Ct}`, n = e.resolver ?? Pe({
		getShow: e.getShow,
		getRxNostr: e.getRxNostr,
		getRelayConfig: e.getRelayConfig,
		requireFullVerification: !0,
		loadRepostTarget: P
	}), r = 0, i = g(!1), a = () => w(() => {
		r++, k(i, !1), n.invalidateScope(t), e.resolver || n.reset();
	});
	function o(e, t = !1) {
		let a = r;
		k(i, !1), (t ? n.retryTarget(e) : n.ensureTarget(e)).catch(() => {
			r === a && k(i, !0);
		});
	}
	function s(e) {
		return me(e.event.kind) ? fe(e.event) : Ke(e.event);
	}
	function c(e) {
		let n = s(e).reference;
		return n ? {
			targetEventId: n.eventId,
			authorHint: n.authorHint,
			relayHints: N.sanitizeExternalRelayUrls([...n.relayHints, ...e.relayHints]),
			sourceEventId: e.event.id,
			relationKind: me(e.event.kind) ? "repost" : "reaction",
			scopeKey: t
		} : null;
	}
	O(() => {
		let t = e.getShow(), n = e.getTarget();
		return e.getRxNostr(), e.getRelayConfig(), e.getPubkey(), w(() => {
			if (a(), t && n && [
				6,
				7,
				16
			].includes(n.event.kind)) {
				let e = c(n);
				e && o(e);
			}
		}), a;
	}), ie(a);
	function l() {
		let r = e.getTarget();
		if (!e.getShow() || !r || ![
			6,
			7,
			16
		].includes(r.event.kind)) return null;
		n.getScopeRevision(t);
		let a = s(r), o = {
			event: null,
			profile: null,
			relayHints: []
		};
		if (b(i)) return {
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
		} : me(r.event.kind) ? ge(r.event, c, Me) : c?.event && !de(c.event, a.reference) ? {
			...o,
			status: "invalid-target"
		} : c?.event && !Me.includes(c.event.kind) ? {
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
		if (!e.getShow() || !t || ![
			6,
			7,
			16
		].includes(t.event.kind)) return;
		let n = c(t);
		n && o(n, !0);
	}
	return {
		getPreview: l,
		retry: u
	};
}
function Tt(e) {
	return e.cache?.resolutionQuality === "verified-root-only" || e.cache?.resolutionQuality === "verified-metadata";
}
var Et = /* @__PURE__ */ new Set([
	"missing-channel-root",
	"invalid-channel-root",
	"conflicting-channel-roots"
]);
function I(e) {
	return e.some((e) => Et.has(e));
}
function L(e, t) {
	return Tt(t.snapshot) ? t.snapshot : e;
}
function Dt(e = {}) {
	let t = e.replyQuoteService ?? new F(), n = e.channelCoordinator ?? $e, r = e.verifyEventFn ?? ((e) => ae(e) && M(e)), i = e.lookupAuthorWriteRelaysFn ? (t, n) => e.lookupAuthorWriteRelaysFn(t) : (e, t) => ve(t).lookup(e).then((e) => e.writeRelays);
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
					let r = new Set(N.sanitizeExternalRelayUrls(e.pointer.relayHints)), i = N.sanitizeExternalRelayUrls(n).filter((e) => !r.has(e));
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
				let g = N.sanitizeExternalRelayUrls([...ee ? [ee] : [], ...e.pointer.relayHints], { limit: N.EXTERNAL_INPUT_RELAY_LIMIT }), te = e.profileService ? e.profileService.fetchProfileRealtime(h.pubkey, { additionalRelays: g }).catch(() => null) : Promise.resolve(null), _ = null, ne = null, v = null, y = !1;
				if (h.kind === 40 || h.kind === 42) {
					let t = h.kind === 42 ? oe(h) : null, r = h.kind === 40 ? h.id : t?.channelEventId ?? null;
					if (!r || h.kind === 42 && t && I(t.issues)) return {
						status: "error",
						reason: "channel-unavailable",
						event: h,
						relayHints: g,
						authorProfile: await te
					};
					e.onPhase?.("channel-loading"), s = n.resolveInternal({
						eventId: r,
						relayHints: N.sanitizeExternalRelayUrls([...t?.channelRelayHints ?? [], ...g])
					}, e.rxNostr, e.relayConfig);
					let i = await s.cacheReady, o = await s.refresh;
					if (a) return { status: "cancelled" };
					let c = L(i, o);
					if (!Tt(c)) return {
						status: "error",
						reason: "channel-unavailable",
						event: h,
						relayHints: g,
						authorProfile: await te
					};
					_ = c.context, y = c.cache?.resolutionQuality === "verified-metadata", v = c.cache?.creatorPubkey ?? null, ne = {
						eventId: r,
						relayHints: [...c.cache?.relayHints ?? []]
					};
				}
				let b = null, x = null;
				if (e.profileService) {
					if (e.onPhase?.("profile-loading"), [b, x] = await Promise.all([te, v && v !== h.pubkey ? e.profileService.fetchProfileRealtime(v, { additionalRelays: ne?.relayHints ?? [] }).catch(() => null) : Promise.resolve(null)]), a) return { status: "cancelled" };
					v === h.pubkey && (x = b);
				}
				return {
					status: "resolved",
					target: {
						event: h,
						relayHints: g,
						fetchedRelayUrl: ee,
						authorProfile: b,
						channelContext: _,
						channelCreatorPubkey: v,
						channelCreatorProfile: x,
						channelQuery: ne,
						channelPictureCacheEligible: y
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
var Ot = 2e3;
function kt(e) {
	if (e.length > 5e3) return {
		status: "invalid",
		reason: "too-long"
	};
	let t = e.trim();
	if (!t) return { status: "empty" };
	let n = /^nostr:/i.test(t) ? t.slice(6) : t;
	if (!n) return {
		status: "invalid",
		reason: "invalid-format"
	};
	let r = Ue(n);
	if (r) return {
		status: "profile",
		profile: r
	};
	try {
		let e = j.decode(n);
		if (e.type === "note") return {
			status: "supported",
			pointer: {
				format: "note",
				eventId: e.data,
				relayHints: [],
				authorHint: null,
				kindHint: null
			}
		};
		if (e.type === "nevent") {
			let t = e.data;
			return {
				status: "supported",
				pointer: {
					format: "nevent",
					eventId: t.id,
					relayHints: N.sanitizeExternalRelayUrls(t.relays, { limit: N.EXTERNAL_INPUT_RELAY_LIMIT }),
					authorHint: t.author ?? null,
					kindHint: typeof t.kind == "number" ? t.kind : null
				}
			};
		}
		return e.type === "naddr" ? {
			status: "unsupported",
			format: e.type
		} : e.type === "nsec" ? { status: "secret-key" } : {
			status: "invalid",
			reason: "invalid-format"
		};
	} catch {
		return {
			status: "invalid",
			reason: "invalid-format"
		};
	}
}
function At(e, t) {
	return [
		1,
		6,
		7,
		16,
		1111
	].includes(e) ? [
		"reply",
		"quote",
		"reaction"
	] : e === 40 ? t ? ["channel"] : [] : e === 42 ? t ? [
		"reply",
		"quote",
		"reaction"
	] : ["reaction"] : [];
}
function jt(e, t) {
	let n = Array.from(e);
	return n.length <= t ? e : `${n.slice(0, t).join("")}…`;
}
function Mt(e, t = Ot) {
	if (e.length <= t) return {
		content: e,
		exceedsRenderLimit: !1
	};
	let n = t, r = e.charCodeAt(n - 1);
	return r >= 55296 && r <= 56319 && --n, {
		content: e.slice(0, n),
		exceedsRenderLimit: !0
	};
}
var Nt = o("<div class=\"raw-json-icon svg-icon\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), Pt = o("<div class=\"broadcast-icon svg-icon\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), Ft = o("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span class=\"svelte-19ui8fd\"> </span>", 1), It = o("<!> <!>", 1), Lt = o("<!> <!> <!> <!>", 1), Rt = o("<div class=\"xmark-icon svg-icon svelte-19ui8fd\"></div>"), zt = o("<p class=\"svelte-19ui8fd\"> </p>"), Bt = o("<span class=\"channel-creator svelte-19ui8fd\"> </span>"), Vt = o("<span class=\"channel-relays svelte-19ui8fd\"> </span>"), Ht = o("<div class=\"channel-preview svelte-19ui8fd\"><!> <div class=\"channel-text svelte-19ui8fd\"><strong class=\"channel-name svelte-19ui8fd\"> </strong> <!> <!> <!></div></div>"), Ut = o("<span class=\"interaction-author svelte-19ui8fd\"><!> <span class=\"interaction-author-name svelte-19ui8fd\"> </span></span>"), Wt = o("<div class=\"clear-input-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></div>"), Gt = o("<span class=\"composer-target-mention-icon svg-icon svelte-19ui8fd\" aria-hidden=\"true\"></span> ", 1), Kt = o("<div class=\"composer-target-profile svelte-19ui8fd\"><span class=\"svelte-19ui8fd\"> </span> <!></div>"), qt = o("<div aria-live=\"polite\"><!> <!></div>"), Jt = o("<p class=\"delete-failed svelte-19ui8fd\"> </p>"), Yt = o("<section class=\"composer-target-repost-preview svelte-19ui8fd\"><!> <!></section>"), Xt = o("<div class=\"composer-target-reaction-symbol favorite-icon svg-icon svelte-19ui8fd\" role=\"img\"></div>"), Zt = o("<img alt=\"\" class=\"composer-target-reaction-emoji svelte-19ui8fd\" draggable=\"false\" decoding=\"async\"/>"), Qt = o("<span class=\"composer-target-reaction-emoji-slot svelte-19ui8fd\" role=\"img\"><!></span>"), $t = o("<span class=\"composer-target-reaction-content svelte-19ui8fd\"> </span>"), en = o("<div class=\"related-channel-row svelte-19ui8fd\"><span> </span> <strong> </strong></div>"), tn = o("<p class=\"related-interaction-label svelte-19ui8fd\"> </p>"), nn = o("<p role=\"status\" class=\"svelte-19ui8fd\"> </p> <!>", 1), rn = o("<section class=\"composer-target-reaction-preview svelte-19ui8fd\"><div class=\"composer-target-reaction-label svelte-19ui8fd\"><div class=\"composer-target-reaction-title svelte-19ui8fd\"><!> <!></div></div> <!> <!> <!></section>"), an = o("<p class=\"interaction-label svelte-19ui8fd\"> </p>"), on = o("<span hidden=\"\" aria-hidden=\"true\" class=\"svelte-19ui8fd\"></span>"), sn = o("<div class=\"post-icon svg-icon\" aria-hidden=\"true\"></div>"), cn = o("<div class=\"composer-target-channel-action svelte-19ui8fd\"><!></div>"), ln = o("<section class=\"target-preview svelte-19ui8fd\"><div><!> <div class=\"event-author svelte-19ui8fd\"><!> <span class=\"svelte-19ui8fd\"> </span> <span class=\"event-kind svelte-19ui8fd\"> </span></div> <!> <!> <!> <!></div> <!> <!></section>"), un = o("<p class=\"unsupported-kind svelte-19ui8fd\"> </p>"), dn = o("<div class=\"composer-target-content svelte-19ui8fd\"><h2 class=\"svelte-19ui8fd\"> </h2> <label class=\"target-input-label svelte-19ui8fd\" for=\"composer-target-input\"> </label> <div class=\"composer-target-input-shell svelte-19ui8fd\"><input id=\"composer-target-input\" type=\"text\" inputmode=\"text\" autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-19ui8fd\"/> <!></div> <!> <!>    <!> <!></div>"), fn = o("<div class=\"delete-confirm-body svelte-19ui8fd\"><p class=\"delete-confirm-description svelte-19ui8fd\"> </p> <p class=\"delete-confirm-warning svelte-19ui8fd\"> </p></div>"), pn = o("<div> </div>"), mn = o("<!> <!> <!> <!> <!>", 1), hn = {
	hash: "svelte-19ui8fd",
	code: ".composer-target-profile.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-block:0.75rem;}.composer-target-profile.svelte-19ui8fd > span:where(.svelte-19ui8fd) {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.composer-target-profile.svelte-19ui8fd .composer-target-mention-button {--btn-bg: var(--theme);color:white;gap:0.375rem;padding:0.5rem 0.75rem;flex-shrink:0;white-space:nowrap;}.composer-target-mention-icon.svelte-19ui8fd {--svg: currentColor;width:20px;height:20px;mask-image:var(--ehagaki-icon-616c7465726e6174655f656d61696c5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.composer-target-dialog {max-width:560px;}\n\n    @media (max-width: 600px) {.composer-target-dialog {top:0;translate:-50%\n                max(\n                    calc(\n                        var(--mobile-dialog-viewport-top) +\n                            env(safe-area-inset-top, 0px) + 12px\n                    ),\n                    calc(var(--mobile-dialog-center-y) - 50%)\n                );width:calc(100% - 24px);max-height:calc(\n                var(--mobile-dialog-viewport-height) -\n                    env(safe-area-inset-top, 0px) -\n                    env(safe-area-inset-bottom, 0px) -\n                    24px\n            );}.composer-target-dialog .dialog-content {min-height:0;max-height:none;flex:1 1 auto;overflow-y:auto;}.composer-target-dialog .dialog-footer {flex:0 0 auto;}\n    }.composer-target-content.svelte-19ui8fd {display:grid;gap:10px;width:100%;}h2.svelte-19ui8fd {margin:0;font-size:1.25rem;}.target-input-label.svelte-19ui8fd {font-weight:600;}.composer-target-input-shell.svelte-19ui8fd {position:relative;}input.svelte-19ui8fd {width:100%;min-height:50px;padding:8px 49px 8px 10px;border:1px solid var(--border);border-radius:4px;background:var(--bg-input);color:var(--text);font:inherit;outline:none;}input.svelte-19ui8fd:focus-visible {outline:2px solid var(--theme);outline-offset:-1px;}.ehagaki-app-root button.composer-target-clear-button {position:absolute;inset-block:50%;inset-inline-end:2px;transform:translateY(-50%);width:46px;height:46px;display:flex;align-items:center;justify-content:center;padding:0;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);z-index:1;}.ehagaki-app-root button.composer-target-clear-button:hover:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:active:not(:disabled),\n    .ehagaki-app-root button.composer-target-clear-button:focus-visible,\n    .ehagaki-app-root button.composer-target-clear-button:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.composer-target-clear-button:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.ehagaki-app-root button.composer-target-related-retry-button {height:auto;min-height:44px;padding:8px 12px;}.composer-target-clear-button .svg-icon {--svg: currentColor;width:24px;height:24px;}.clear-input-icon.svelte-19ui8fd {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.target-status.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd),\n    .unsupported-kind.svelte-19ui8fd {margin:0;}.event-kind.svelte-19ui8fd,\n    .channel-creator.svelte-19ui8fd,\n    .channel-relays.svelte-19ui8fd {color:var(--text-muted);font-size:0.85rem;}.target-status.svelte-19ui8fd {display:grid;gap:8px;color:var(--text-muted);}.target-status.error.svelte-19ui8fd {color:var(--danger);}.composer-target-loading {justify-content:flex-start;padding:0;}.target-preview.svelte-19ui8fd {display:grid;min-width:0;border:1px solid var(--border-hr);background:var(--bg-input);}.composer-target-channel-action.svelte-19ui8fd {display:flex;width:100%;justify-content:center;}.target-preview .post-preview-footer {--post-history-preview-footer-surface: var(--bg-input);}.target-preview-body.svelte-19ui8fd {display:grid;min-width:0;gap:10px;padding:12px;}.composer-target-repost-preview.svelte-19ui8fd {min-width:0;}.interaction-label.svelte-19ui8fd {margin:0;font-weight:600;}.interaction-author.svelte-19ui8fd {display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--text);}.interaction-author-name.svelte-19ui8fd {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.interaction-author .composer-target-avatar {width:24px;height:24px;}.composer-target-repost-preview .post-history-repost-title > span {flex-shrink:0;white-space:nowrap;}.composer-target-repost-preview .post-history-repost-title > .interaction-author {flex-shrink:1;}.composer-target-reaction-preview.svelte-19ui8fd {min-width:0;}.composer-target-reaction-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {margin:0;}.composer-target-reaction-label.svelte-19ui8fd {display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--btn-post-preview-action);}.composer-target-reaction-title.svelte-19ui8fd {display:flex;align-items:center;gap:6px;min-width:0;padding-left:6px;}.composer-target-reaction-title.svelte-19ui8fd > span:where(.svelte-19ui8fd) {flex-shrink:0;white-space:nowrap;}.composer-target-reaction-content.svelte-19ui8fd {min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;color:var(--text);font-size:1.15rem;line-height:1.2;}.composer-target-reaction-emoji-slot.svelte-19ui8fd {display:inline-flex;align-items:center;justify-content:center;max-width:88px;}.composer-target-reaction-emoji.svelte-19ui8fd {display:block;width:100%;height:100%;object-fit:contain;}.composer-target-reaction-title.svelte-19ui8fd > .interaction-author:where(.svelte-19ui8fd) {flex-shrink:1;}.composer-target-reaction-symbol.svelte-19ui8fd {flex-shrink:0;width:22px;height:22px;flex:0 0 22px;--svg: currentColor;mask-image:var(--ehagaki-icon-6661766f726974655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.related-channel-row.svelte-19ui8fd {display:flex;flex-wrap:wrap;gap:6px;padding:4px 6px;overflow-wrap:anywhere;}.related-interaction-label.svelte-19ui8fd {padding:4px 6px;color:var(--text-muted);}.event-author.svelte-19ui8fd {display:flex;align-items:center;gap:8px;min-width:0;}.event-author.svelte-19ui8fd > span:where(.svelte-19ui8fd):first-of-type {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.event-kind.svelte-19ui8fd {margin-inline-start:auto;white-space:nowrap;}.composer-target-avatar {width:36px;height:36px;flex:0 0 auto;}.composer-target-avatar-image,\n    .composer-target-avatar-fallback {width:100%;height:100%;border-radius:50%;}.target-preview .event-content,\n    .channel-preview.svelte-19ui8fd p:where(.svelte-19ui8fd) {white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}.target-preview .event-content-collapsed {max-height:calc(5 * 1.45em);overflow:hidden;}.channel-preview.svelte-19ui8fd {display:flex;gap:10px;padding-top:10px;border-top:1px solid var(--border-hr);}.target-preview-body.channel-first.svelte-19ui8fd .channel-preview:where(.svelte-19ui8fd) {padding-top:0;border-top:0;}.target-preview-body.channel-first.svelte-19ui8fd .event-author:where(.svelte-19ui8fd) {padding-top:10px;border-top:1px solid var(--border-hr);}.channel-preview .channel-picture {width:48px;height:48px;flex:0 0 auto;object-fit:cover;}.channel-text.svelte-19ui8fd {display:grid;gap:4px;min-width:0;}.channel-name.svelte-19ui8fd {display:-webkit-box;min-width:0;overflow:hidden;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;}.channel-creator.svelte-19ui8fd {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.channel-relays.svelte-19ui8fd {white-space:pre-wrap;overflow-wrap:anywhere;}.delete-failed.svelte-19ui8fd {margin:0;color:var(--danger);}.delete-confirm-body.svelte-19ui8fd {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-19ui8fd,\n    .delete-confirm-warning.svelte-19ui8fd {margin:0;line-height:1.5;}.delete-confirm-warning.svelte-19ui8fd {color:var(--text-light);font-size:0.875rem;}.target-preview .post-icon {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.post-history-menu-content .menu-action-button .raw-json-icon {mask-image:var(--ehagaki-icon-646174615f6f626a6563745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .broadcast-icon {mask-image:var(--ehagaki-icon-63656c6c5f746f7765725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .trash-icon {mask-image:var(--ehagaki-icon-64656c6574655f666f72657665725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}"
};
function gn(o, j) {
	u(j, !0), c(o, hn);
	let M = () => re(se, "$_", N), ae = () => re(ce, "$locale", N), [N, oe] = C(), de = (t, n = a) => {
		let r = e(() => n().eventId === b(X)?.eventId);
		var o = E(), c = T(o), l = (t) => {
			let a = e(() => M()("common.showActions"));
			{
				let o = (t) => {
					var a = Lt(), o = T(a), c = (e) => {
						ct(e, {
							get pending() {
								return gn();
							},
							onSelect: () => void wn(n())
						});
					}, l = e(() => !L() && Ot() && pe(n().kind));
					p(o, (e) => {
						b(l) && e(c);
					});
					var u = y(o, 2);
					i(u, () => Le, (e, t) => {
						t(e, {
							class: "menu-action-button",
							onSelect: () => Jr(n().rawEvent),
							children: (e, t) => {
								var n = Nt(), r = y(T(n), 2), i = S(r, !0);
								x((e) => f(i, e), [() => M()("postHistory.rawJson")]), s(e, n);
							},
							$$slots: { default: !0 }
						});
					});
					var d = y(u, 2), m = (t) => {
						var r = E(), a = T(r);
						{
							let t = e(() => b(zn) === "sending");
							i(a, () => Le, (e, r) => {
								r(e, {
									class: "menu-action-button",
									get disabled() {
										return b(t);
									},
									onpointerdown: (e) => Yr(n(), e),
									onSelect: (e) => void Qr(n(), e),
									children: (e, t) => {
										var n = Pt(), r = y(T(n), 2), i = S(r, !0);
										x((e) => f(i, e), [() => M()("postHistory.broadcast")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						s(t, r);
					};
					p(d, (e) => {
						b(r) && b(ir) && e(m);
					});
					var h = y(d, 2), ee = (t) => {
						var r = It(), a = T(r);
						i(a, () => Re, (e, t) => {
							t(e, { class: "post-history-menu-separator" });
						});
						var o = y(a, 2);
						{
							let t = e(() => b(W) === "sending");
							i(o, () => Le, (e, r) => {
								r(e, {
									class: "menu-action-button menu-action-button-danger",
									get disabled() {
										return b(t);
									},
									onSelect: () => $r(n()),
									children: (e, t) => {
										var n = Ft(), r = y(T(n), 2), i = S(r, !0);
										x((e) => f(i, e), [() => b(W) === "sending" ? M()("postHistory.deleteSending") : M()("postHistory.delete")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							});
						}
						s(t, r);
					};
					p(h, (e) => {
						b(r) && b(ar) && e(ee);
					}), s(t, a);
				}, c = e(() => U.isPostMenuOpen(n().eventId)), l = e(() => ke(n().postedAt, ae()));
				it(t, {
					get open() {
						return b(c);
					},
					onOpenChange: (e) => qr(n().eventId, e),
					get triggerAriaLabel() {
						return b(a);
					},
					get tooltipContent() {
						return b(a);
					},
					enableTooltip: !0,
					get timestamp() {
						return b(l);
					},
					items: o,
					$$slots: { items: !0 }
				});
			}
		};
		p(c, (e) => {
			(b(r) || n().eventId && n().eventId === b(J)?.event?.id) && e(l);
		}), s(t, o);
	}, fe = (e, t = a, n = a) => {
		de(e, t);
	}, me = (t, n = a) => {
		let r = e(() => mr.getReadModel(n().eventId));
		var i = E(), o = T(i), c = (t) => {
			{
				let i = e(() => b(G) === n().eventId), a = e(() => b(G) === n().eventId ? M()("postHistory.hideReactions") : M()("postHistory.showReactionsWithCount", { values: { count: b(r).totalCount } }));
				yt(t, {
					get count() {
						return b(r).totalCount;
					},
					get expanded() {
						return b(i);
					},
					get ariaLabel() {
						return b(a);
					},
					onToggle: () => k(G, b(G) === n().eventId ? null : n().eventId, !0)
				});
			}
		};
		p(o, (e) => {
			b(r) && b(r).totalCount > 0 && e(c);
		}), s(t, i);
	}, ge = (t, n = a) => {
		let r = e(() => mr.getReadModel(n().eventId));
		var i = E(), o = T(i), c = (e) => {
			rt(e, {
				get readModel() {
					return b(r);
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
		p(o, (e) => {
			b(r) && b(r).totalCount > 0 && b(G) === n().eventId && e(c);
		}), s(t, i);
	}, ve = (t) => {
		var n = E(), r = T(n), i = (t) => {
			var n = It(), r = T(n);
			{
				let t = (t) => {
					{
						let n = (e) => {
							me(e, () => b(X));
						}, r = e(() => L() ? void 0 : () => $("reaction")), i = e(() => !L() && b(K).includes("reply") ? () => $("reply") : void 0), a = e(() => !L() && b(K).includes("quote") ? () => {
							$("quote");
						} : void 0);
						ot(t, {
							get post() {
								return b(X);
							},
							get onReactionPost() {
								return b(r);
							},
							get onReplyPost() {
								return b(i);
							},
							get onQuotePost() {
								return b(a);
							},
							reactionExtras: n,
							$$slots: { reactionExtras: !0 }
						});
					}
				}, n = (e) => {
					de(e, () => b(X));
				}, i = e(() => xe(b(X).postedAt));
				Se(r, {
					get formattedDate() {
						return b(i);
					},
					actions: t,
					trailing: n,
					$$slots: {
						actions: !0,
						trailing: !0
					}
				});
			}
			var i = y(r, 2);
			ge(i, () => b(X)), s(t, n);
		};
		p(r, (e) => {
			b(X) && e(i);
		}), s(t, n);
	}, Me = D(j, "initialInput", 3, ""), Ue = D(j, "canApplyMention", 3, !0), Ke = D(j, "inboundInteractionSave", 3, null), P = D(j, "rxNostr", 3, void 0), F = D(j, "relayConfig", 3, null), $e = D(j, "profileService", 3, void 0), Ct = D(j, "resolver", 19, Dt), Tt = D(j, "relatedResolver", 3, void 0), Et = D(j, "quoteResolver", 3, void 0), I = D(j, "pubkeyHex", 3, null), L = D(j, "readOnly", 3, !1), Ot = D(j, "onRepostPost", 3, void 0), gn = D(j, "repostPending", 3, !1), _n = D(j, "onRetryRepostSave", 3, void 0), vn = D(j, "repostSaveFailure", 3, null), R = g(null), yn = e(() => b(R) ? We(b(R).pubkey, Te.getReactiveEntry(b(R).pubkey)?.profile) : ""), bn;
	function xn() {
		return bn ??= Pe({
			getShow: () => j.show,
			getRxNostr: () => P(),
			getRelayConfig: () => F()
		});
	}
	let Sn = g(null), Cn = 0;
	O(() => (j.show, I(), Cn++, k(Sn, null), () => bn?.invalidateScope("composer-repost"))), ie(() => bn?.reset());
	async function wn(e) {
		if (!Ot() || gn()) return;
		k(Sn, null);
		let t = Cn, n = e.eventId, r = await Ot()(e, (e, t) => xn().prepareRepostTarget({
			relationKind: "repost",
			scopeKey: "composer-repost",
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t
		}, e));
		j.show && t === Cn && (b(V)?.event.id === n || b(J)?.event?.id === n) && k(Sn, r, !0);
	}
	let Tn = g(""), En = g(null), Dn = g(null), z = g("empty"), B = g(null), V = g(null), On = g(null), kn = g(null), An = g(0), H = 0, jn, Mn = null, Nn = g(v([])), Pn = g(-1), Fn = g(!1), In = g(null), U = bt(), Ln = g(!1), Rn = g(null), zn = g(void 0), W = g(void 0), Bn = g(!1), Vn = g(0), Hn = g(0), Un = g("postHistory.broadcastSent"), Wn, Gn = g(void 0), G = g(null), K = e(() => b(V) ? At(b(V).event.kind, [1, 1111].includes(b(V).event.kind) || !!b(V).channelQuery) : []), q = e(() => b(V)?.event ?? b(On)), Kn = wt({
		getShow: () => j.show,
		getTarget: () => b(V),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getPubkey: () => I(),
		resolver: w(() => Tt())
	}), J = e(() => Kn.getPreview()), Y = e(() => b(V) && [6, 16].includes(b(V).event.kind) ? b(J) : null), qn = e(() => b(J)?.status === "resolved" && b(J).event?.kind === 42 ? [he(b(J).event, b(J).relayHints)] : []), Jn = gt({
		getShow: () => j.show,
		getPosts: () => b(qn),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getIsSearchMode: () => !1
	}), Yn = e(() => b(qn)[0] ? Jn.getChannelText(b(qn)[0], M()) : null), Xn = e(() => b(J)?.event ? [
		6,
		7,
		16
	].includes(b(J).event.kind) ? je(b(J).event) : Ne(b(J).event) : null), Zn = e(() => b(V) ? [
		6,
		7,
		16,
		40
	].includes(b(V).event.kind) ? b(J)?.status === "resolved" && b(J).event && ![
		6,
		7,
		16
	].includes(b(J).event.kind) ? [{
		event: b(J).event,
		relayHints: b(J).relayHints
	}] : [] : [{
		event: b(V).event,
		relayHints: b(V).relayHints
	}] : []), Qn = Xe({
		getShow: () => j.show,
		getSourceEvents: () => b(Zn),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getOwner: () => I(),
		resolver: w(() => Et())
	});
	function $n(e) {
		return Qn.getQuotePreviews(e).length > 0;
	}
	function er(e, t) {
		return St({
			ownerPubkey: I(),
			structure: e,
			relayHints: t,
			rxNostr: P(),
			relayConfig: F()
		});
	}
	function tr(e) {
		return e === 6 ? "repost.entry" : e === 16 ? "composerTarget.genericRepost" : "composerTarget.reaction";
	}
	let nr = e(() => b(J)?.status === "loading" ? "composerTarget.relatedLoading" : b(J)?.status === "deleted" ? "composerTarget.relatedDeleted" : b(J)?.status === "unsupported-reference" || b(J)?.status === "unsupported-target-kind" ? "composerTarget.relatedUnsupported" : b(J)?.status === "invalid-reference" || b(J)?.status === "invalid-target" || b(J)?.status === "outer-target-kind-mismatch" ? "composerTarget.relatedInvalid" : "composerTarget.relatedMissing"), rr = e(() => b(q) ? b(q).created_at * 1e3 : 0), X = e(() => b(V) ? Kr(b(V)) : null), ir = e(() => !L() && b(X) !== null && lt(b(X)) !== null), ar = e(() => !L() && b(X) !== null && ft(b(X), I())), or = e(() => b(V)?.authorProfile ?? b(kn)), sr = e(() => {
		let e = b(q)?.pubkey;
		return e ? b(or)?.displayName?.trim() || b(or)?.name?.trim() || ue(e) : "";
	}), cr = e(() => {
		if (!b(q) || [
			6,
			7,
			16,
			40
		].includes(b(q).kind)) return "";
		let e = we(b(q).content, b(q).tags);
		return b(q) === b(V)?.event ? Ee({
			content: e,
			tags: b(q).tags
		}) : e;
	}), lr = e(() => Mt(b(cr))), ur = e(() => b(q) && b(cr) ? [{
		eventId: b(q).id,
		content: b(lr).content,
		forceCollapsible: b(lr).exceedsRenderLimit
	}] : []), dr = nt({
		getShow: () => j.show,
		getPosts: () => b(ur),
		getContainer: () => b(Dn)
	}), fr = Ae({
		getShow: () => j.show,
		getRxNostr: () => P()
	}), pr = e(() => {
		let e = b(V) && qe(b(V).event.kind) ? [{
			eventId: b(V).event.id,
			relayHints: [...b(V).relayHints],
			targetAuthorPubkey: b(V).event.pubkey,
			targetKind: b(V).event.kind
		}] : [];
		return b(J)?.status === "resolved" && b(J).event && qe(b(J).event.kind) && e.push({
			eventId: b(J).event.id,
			relayHints: [...b(J).relayHints],
			targetAuthorPubkey: b(J).event.pubkey,
			targetKind: b(J).event.kind
		}), e;
	}), mr = vt({
		getShow: () => j.show,
		getPubkeyHex: () => I(),
		getRxNostr: () => P(),
		getRelayConfig: () => F(),
		getTargets: () => b(pr),
		profileSync: fr,
		source: "composer-target-display"
	}), hr = e(() => b(V) && qe(b(V).event.kind) ? mr.getReadModel(b(V).event.id) : null), Z = e(() => {
		if (b(V)?.event.kind !== 7) return null;
		let { event: e } = b(V);
		return ht([{
			kind: 7,
			content: e.content,
			tags: e.tags,
			eventId: e.id,
			authorPubkey: e.pubkey,
			createdAt: e.created_at
		}]).groups[0] ?? null;
	});
	function gr(e) {
		let t = Q.emojiImageMetaByUrl[e]?.aspectRatio;
		return `width:${typeof t == "number" && Number.isFinite(t) && t > 0 ? 22 * t : 22}px;height:22px;`;
	}
	let _r = e(() => !!b(V) && b(G) === b(V).event.id), vr = null;
	O(() => {
		let e = j.show && b(V) && qe(b(V).event.kind) ? b(V).event.id : null;
		e !== vr && (vr = e, k(G, null), fr.reset());
	});
	function yr() {
		b(V) && b(hr)?.totalCount && k(G, b(_r) ? null : b(V).event.id, !0);
	}
	function br(e) {
		return b(_r) ? M()("postHistory.hideReactions") : M()("postHistory.showReactionsWithCount", { values: { count: e } });
	}
	let xr = dr.previewRef, Sr = e(() => b(ur)[0]), Cr = e(() => b(Sr) ? dr.isPostExpanded(b(Sr)) : !1), wr = e(() => b(Cr) ? b(cr) : b(lr).content), Tr = e(() => b(q) && [
		6,
		7,
		16
	].includes(b(q).kind) ? je(b(q)) : b(q)?.kind === 40 ? Oe({
		sourceContent: "",
		displayContent: "",
		tags: [],
		kind: b(q)?.kind,
		media: []
	}) : Oe({
		sourceContent: b(cr),
		kind: b(q)?.kind,
		tags: b(q)?.tags ?? []
	})), Er = e(() => b(wr) === b(cr) ? b(Tr) : Oe({
		sourceContent: b(cr),
		kind: b(q)?.kind,
		displayContent: b(Tr).hasRenderableText ? b(wr) : "",
		tags: b(q)?.tags ?? [],
		media: b(Tr).media
	})), Dr = e(() => {
		let e = new Set(b(Er).previewContent.emojiUrls);
		for (let t of b(Xn)?.previewContent.emojiUrls ?? []) e.add(t);
		for (let t of Qn.getEmojiUrls()) e.add(t);
		if (b(G)) for (let t of mr.getReadModel(b(G))?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		return [...e];
	}), Or = e(() => b(Tr).hasRenderableText), kr = e(() => !!b(Sr) && b(Or) && dr.shouldCollapsePost(b(Sr))), Ar = e(() => b(q) ? `composer-target-preview-content-${b(q).id}` : ""), jr = e(() => {
		let e = b(V)?.channelContext?.about;
		return e ? jt(xt(e), 200) : "";
	}), Mr = e(() => {
		let e = b(V)?.channelContext;
		return e ? e.name?.trim() || `ID: ${le(e.eventId, 12, 8)}` : "";
	}), Nr = e(() => {
		let e = b(V)?.channelCreatorPubkey;
		return e ? b(V)?.channelCreatorProfile?.displayName?.trim() || b(V)?.channelCreatorProfile?.name?.trim() || ue(e) : "";
	}), Pr = e(Vr), Fr = e(() => b(B) === "not-found" || b(B) === "timeout" || b(B) === "network" || b(B) === "channel-unavailable" || b(B) === "nostr-not-ready"), Ir = e(() => b(z) === "debouncing" || b(z) === "event-loading" || b(z) === "channel-loading" || b(z) === "profile-loading"), Q = Ie({
		getShow: () => j.show && b(Dr).length > 0,
		getEmojiUrls: () => b(Dr),
		onStateChanged: () => dr.remeasure()
	});
	function Lr() {
		jn !== void 0 && (clearTimeout(jn), jn = void 0), Mn?.cancel(), Mn = null;
	}
	function Rr() {
		Wn !== void 0 && (clearTimeout(Wn), Wn = void 0), k(Bn, !1), k(Gn, void 0);
	}
	function zr() {
		bn?.reset(), bn = void 0, Cn++, k(Sn, null), U.reset(), k(Ln, !1), k(Rn, null), k(zn, void 0), k(W, void 0), Rr();
	}
	function Br() {
		H += 1, Lr(), k(Tn, ""), k(z, "empty"), k(B, null), k(V, null), k(R, null), k(On, null), k(kn, null), k(An, 0), k(G, null), fr.reset(), zr(), Q.resetState(), k(Nn, [], !0), k(Pn, -1), k(Fn, !1), k(In, null);
	}
	function Vr() {
		return b(z) === "parsing" ? M()("composerTarget.parsing") : b(z) === "debouncing" || b(z) === "event-loading" ? M()("composerTarget.checking") : b(z) === "channel-loading" ? M()("composerTarget.channelLoading") : b(z) === "profile-loading" ? M()("composerTarget.profileLoading") : b(B) ? b(B) === "unsupported" ? M()("composerTarget.unsupportedFormat") : b(B) === "secret-key" ? M()("composerTarget.secretKey") : b(B) === "invalid" ? M()("composerTarget.invalidFormat") : b(B) === "not-found" ? M()("composerTarget.notFound") : b(B) === "timeout" ? M()("composerTarget.timeout") : b(B) === "mismatch" ? M()("composerTarget.mismatch") : b(B) === "channel-unavailable" ? M()("composerTarget.channelUnavailable") : M()("composerTarget.fetchFailed") : "";
	}
	async function Hr(e, t) {
		if (!P()) {
			H === t && (k(z, "error"), k(B, "nostr-not-ready"));
			return;
		}
		Mn = Ct().resolve({
			pointer: e,
			rxNostr: P(),
			relayConfig: F(),
			profileService: $e(),
			onPhase: (e) => {
				H === t && k(z, e, !0);
			}
		});
		let n = await Mn.promise;
		H === t && n.status !== "cancelled" && (Mn = null, n.status === "resolved" ? (k(V, n.target, !0), k(On, null), k(kn, null), k(z, "ready"), k(B, null)) : (k(On, n.event ?? null, !0), k(kn, n.authorProfile ?? null, !0), k(z, "error"), k(B, n.reason, !0)));
	}
	function Ur() {
		k(An, b(An) + 1);
	}
	function Wr() {
		b(R) && Ue() && j.onApplyMention?.({
			...b(R),
			label: b(yn)
		}) && ni();
	}
	async function $(e) {
		if (L() || !b(V)) return !1;
		let t = b(V), n = H, r = await j.onApply(e, {
			source: "manual",
			kind: b(V).event.kind,
			eventId: b(V).event.id,
			relayHints: [...b(V).fetchedRelayUrl ? [b(V).fetchedRelayUrl] : [], ...b(V).relayHints],
			authorPubkey: b(V).event.pubkey,
			event: b(V).event,
			channelQuery: b(V).channelQuery,
			isCurrent: () => j.show && H === n && b(V) === t
		});
		return r && j.show && b(V) === t && H === n && ni(), r;
	}
	async function Gr(e, t) {
		if (L()) return !1;
		let n = H, r = b(V), i = await j.onApply(e, {
			...Je(t),
			source: "manual",
			relayHints: [
				...t.fetchedRelays ?? [],
				...t.acceptedRelays,
				...t.relayHints
			],
			isCurrent: () => j.show && H === n && b(V) === r
		});
		return i && j.show && H === n && b(V) === r && ni(), i;
	}
	O(() => {
		let e = Ke();
		j.show && e?.revision && mr.refreshCachedReactions(e.parentEventIds).catch(() => void 0);
	});
	function Kr(e) {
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
	function qr(e, t) {
		t && U.closeAllPostItemMenus(), U.setPostMenuOpen(e, t);
	}
	function Jr(e) {
		U.closeAllPostItemMenus(), k(Rn, e, !0), k(Ln, !0);
	}
	function Yr(e, t) {
		k(Gn, {
			eventId: e.eventId,
			..._e(t.clientX, t.clientY)
		}, !0);
	}
	function Xr(e, t) {
		if (b(Gn)?.eventId === e.eventId) return {
			x: b(Gn).x,
			y: b(Gn).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return _e(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function Zr(e, t) {
		Rr(), k(Vn, e.x, !0), k(Hn, e.y, !0), k(Un, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), k(Bn, !0), Wn = setTimeout(() => {
			k(Bn, !1), Wn = void 0;
		}, 1800);
	}
	async function Qr(e, t) {
		if (b(zn) === "sending") return;
		let n = H, r = e.eventId, i = Xr(e, t);
		k(zn, "sending");
		let a = await mt.broadcast({
			post: e,
			rxNostr: P()
		});
		H === n && b(V)?.event.id === r && (k(zn, void 0), Zr(i, a));
	}
	function $r(e) {
		ft(e, I()) && U.openDeleteConfirm(e);
	}
	function ei() {
		U.cancelDeleteConfirm();
	}
	async function ti() {
		let e = U.deleteTargetPost;
		if (!e || b(W) === "sending") return;
		let t = H, n = e.eventId;
		k(W, "sending");
		let r = await st.requestDeletion({
			post: e,
			rxNostr: P()
		}).catch(() => ({
			success: !1,
			error: "deletion_failed"
		}));
		H === t && b(V)?.event.id === n && (U.setDeleteConfirmOpen(!1), r.success ? (k(W, void 0), ni()) : k(W, "failed"));
	}
	function ni() {
		Br(), j.onClose();
	}
	function ri() {
		b(Tn).trim().length !== 0 && (k(Tn, ""), b(En)?.focus({ preventScroll: !0 }));
	}
	function ii(e) {
		e.preventDefault(), b(En)?.focus({ preventScroll: !0 });
	}
	function ai(e) {
		return e instanceof Element && e.closest(".ehagaki-pswp") !== null;
	}
	function oi(e) {
		ai(e.target) && e.preventDefault();
	}
	function si(e) {
		b(Fn) && e.preventDefault();
	}
	function ci(e) {
		k(Nn, e.mediaList, !0), k(Pn, e.index, !0), k(In, e.focusOrigin, !0), k(Fn, !0);
	}
	function li() {
		k(Fn, !1), k(Nn, [], !0), k(Pn, -1), k(In, null);
	}
	function ui(e) {
		k(Pn, e, !0);
	}
	O(() => {
		let e = Me();
		j.show && w(() => k(Tn, e, !0));
	}), O(() => {
		j.show || Br();
	}), O(() => {
		if (!j.show) return;
		let e = b(Tn);
		b(An);
		let t = ++H;
		Lr(), zr(), k(V, null), k(R, null), k(On, null), k(kn, null), k(B, null), k(z, "parsing");
		let n = kt(e);
		if (n.status === "empty") {
			k(z, "empty");
			return;
		}
		if (n.status === "unsupported") {
			k(z, "error"), k(B, "unsupported");
			return;
		}
		if (n.status === "profile") {
			if (!j.onApplyMention) {
				k(z, "error"), k(B, "unsupported");
				return;
			}
			k(R, n.profile), k(z, "ready"), w(() => {
				Te.getCachedProfile(n.profile.pubkey).catch(() => void 0);
			});
			return;
		}
		if (n.status === "secret-key") {
			k(z, "error"), k(B, "secret-key");
			return;
		}
		if (n.status === "invalid") {
			k(z, "error"), k(B, "invalid");
			return;
		}
		let r = n.pointer;
		return k(z, "debouncing"), jn = setTimeout(() => {
			jn = void 0, Hr(r, t);
		}, 250), () => {
			jn !== void 0 && (clearTimeout(jn), jn = void 0);
		};
	}), ie(() => {
		H += 1, Lr(), Rr(), fr.dispose();
	});
	var di = mn(), fi = T(di);
	{
		let n = (t) => {
			var n = It(), r = T(n);
			dt(r, {
				get result() {
					return b(Sn);
				},
				get saveFailure() {
					return vn();
				},
				get pending() {
					return gn();
				},
				get onRetrySave() {
					return _n();
				}
			});
			var a = y(r, 2);
			{
				let t = (t, n) => {
					let r = () => (n?.()).props;
					{
						let n = e(() => M()("global.close"));
						be(t, h(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return b(n);
							},
							children: (e, t) => {
								var n = Rt();
								x((e) => A(n, "aria-label", e), [() => M()("global.close")]), s(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				i(a, () => Be, (e, n) => {
					n(e, {
						child: t,
						$$slots: { child: !0 }
					});
				});
			}
			s(t, n);
		}, o = e(() => M()("composerTarget.title")), c = e(() => M()("composerTarget.description"));
		tt(fi, {
			get open() {
				return j.show;
			},
			onOpenChange: (e) => !e && ni(),
			get title() {
				return b(o);
			},
			get description() {
				return b(c);
			},
			contentClass: "composer-target-dialog",
			footerVariant: "close-button",
			onOpenAutoFocus: ii,
			onInteractOutside: oi,
			onEscapeKeydown: si,
			footer: n,
			children: (n, i) => {
				var o = dn();
				{
					let n = (e) => {
						var t = Ht(), n = _(t), r = (e) => {
							et(e, {
								get eventId() {
									return b(V).channelContext.eventId;
								},
								get pictureUrl() {
									return b(V).channelContext.picture;
								},
								get cacheEligible() {
									return b(V).channelPictureCacheEligible;
								},
								alt: "",
								className: "channel-picture"
							});
						};
						p(n, (e) => {
							b(V)?.channelContext?.picture && e(r);
						});
						var i = y(n, 2), a = _(i), o = S(a, !0), c = y(a, 2), l = (e) => {
							var t = zt(), n = S(t, !0);
							x(() => f(n, b(jr))), s(e, t);
						};
						p(c, (e) => {
							b(jr) && e(l);
						});
						var u = y(c, 2), m = (e) => {
							var t = Bt(), n = S(t);
							x((e) => {
								A(t, "title", b(Nr)), f(n, `${e ?? ""}: ${b(Nr) ?? ""}`);
							}, [() => M()("composerTarget.creator")]), s(e, t);
						};
						p(u, (e) => {
							b(Nr) && e(m);
						});
						var h = y(u, 2), ee = (e) => {
							var t = Vt(), n = S(t, !0);
							x((e) => f(n, e), [() => b(V).channelContext.channelRelays.join("\n")]), s(e, t);
						};
						p(h, (e) => {
							b(V)?.channelContext?.channelRelays?.length && e(ee);
						}), d(i), d(t), x(() => {
							A(a, "title", b(Mr)), f(o, b(Mr));
						}), s(e, t);
					}, i = (t, n = a) => {
						{
							let r = e(() => Qn.getQuotePreviews(n()));
							Ye(t, {
								get previews() {
									return b(r);
								},
								get getModel() {
									return Qn.getModel;
								},
								get getNestedPreviews() {
									return Qn.getNestedQuotePreviews;
								},
								get getNestedModel() {
									return Qn.getNestedModel;
								},
								getSensitiveBodyLoader: er,
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								onImageOpen: (e) => ci({
									...e,
									focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null
								}),
								get onRetry() {
									return Qn.retryQuotePreview;
								}
							});
						}
					}, pe = (e, t = a) => {
						i(e, () => t().eventId);
					}, _e = (e) => {
						var t = E(), n = T(t), r = (e) => {
							i(e, () => b(J).event.id);
						};
						p(n, (e) => {
							b(J)?.event && e(r);
						}), s(e, t);
					}, ye = (e) => {
						var t = E(), n = T(t), r = (e) => {
							i(e, () => b(V).event.id);
						};
						p(n, (e) => {
							b(V) && e(r);
						}), s(e, t);
					}, we = (t) => {
						var n = Ut(), r = _(n);
						{
							let t = e(() => b(q)?.pubkey ?? ""), n = e(() => b(or)?.displayName), i = e(() => b(or)?.name), a = e(() => b(or)?.picture ?? "");
							ze(r, {
								get pubkeyHex() {
									return b(t);
								},
								get displayName() {
									return b(n);
								},
								get name() {
									return b(i);
								},
								get src() {
									return b(a);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var i = y(r, 2), a = S(i, !0);
						d(n), x(() => f(a, b(sr))), s(t, n);
					};
					var c = _(o), u = S(c, !0), h = y(c, 2), g = S(h, !0), v = y(h, 2), C = _(v);
					ee(C), te(C, (e) => k(En, e), () => b(En));
					var w = y(C, 2), D = (t) => {
						{
							let n = e(() => M()("composerTarget.clearInput"));
							be(t, {
								type: "button",
								className: "composer-target-clear-button",
								variant: "default",
								shape: "square",
								contentLayout: "icon",
								get ariaLabel() {
									return b(n);
								},
								onClick: ri,
								get onmousedown() {
									return Ge;
								},
								get ontouchstart() {
									return Ge;
								},
								children: (e, t) => {
									var n = Wt();
									s(e, n);
								},
								$$slots: { default: !0 }
							});
						}
					}, re = e(() => b(Tn).trim().length > 0);
					p(w, (e) => {
						b(re) && e(D);
					}), d(v);
					var ie = y(v, 2), O = (t) => {
						let n = e(() => He(b(yn)));
						var r = Kt(), i = _(r), a = S(i), o = y(i, 2);
						{
							let t = e(() => !Ue());
							be(o, {
								class: "composer-target-mention-button",
								variant: "primary",
								contentLayout: "iconText",
								onClick: Wr,
								get disabled() {
									return b(t);
								},
								children: (e, t) => {
									var n = Gt(), r = y(T(n));
									x((e) => f(r, ` ${e ?? ""}`), [() => M()("composerTarget.mention")]), s(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						d(r), x(() => {
							A(i, "title", b(n) === b(yn) ? void 0 : `@${b(yn)}`), f(a, `@${b(n) ?? ""}`);
						}), s(t, r);
					};
					p(ie, (e) => {
						b(R) && e(O);
					});
					var j = y(ie, 2), ae = (e) => {
						var n = qt();
						let r;
						var i = _(n), a = (e) => {
							Ve(e, {
								showLoader: !0,
								get text() {
									return b(Pr);
								},
								customClass: "composer-target-loading"
							});
						}, o = (e) => {
							var t = zt(), n = S(t, !0);
							x(() => f(n, b(Pr))), s(e, t);
						};
						p(i, (e) => {
							b(Ir) ? e(a) : e(o, -1);
						});
						var c = y(i, 2), u = (e) => {
							be(e, {
								onClick: Ur,
								children: (e, t) => {
									l();
									var n = m();
									x((e) => f(n, e), [() => M()("postHistory.contextRetry")]), s(e, n);
								},
								$$slots: { default: !0 }
							});
						};
						p(c, (e) => {
							b(Fr) && e(u);
						}), d(n), x(() => r = t(n, 1, "target-status svelte-19ui8fd", null, r, { error: b(z) === "error" })), s(e, n);
					};
					p(j, (e) => {
						b(Pr) && e(ae);
					});
					var N = y(j, 2), oe = (t) => {
						var n = Yt(), r = _(n);
						{
							let t = e(() => L() ? void 0 : (e) => e.eventId === b(X)?.eventId ? $("reaction") : Gr("reaction", e)), n = e(() => L() ? void 0 : async (e) => {
								await (e.eventId === b(X)?.eventId ? $("reply") : Gr("reply", e));
							}), i = e(() => L() ? void 0 : (e) => {
								e.eventId === b(X)?.eventId ? $("quote") : Gr("quote", e);
							}), a = e(() => b(Xn) ?? void 0), o = e(() => b(Y).event && $n(b(Y).event.id) ? pe : void 0), s = e(() => b(Y).event && [
								6,
								7,
								16
							].includes(b(Y).event.kind) ? M()(tr(b(Y).event.kind)) : null), c = e(() => b(Y).event ? St({
								ownerPubkey: I(),
								structure: b(Y).event,
								relayHints: b(Y).relayHints,
								rxNostr: P(),
								relayConfig: F()
							}) : void 0);
							_t(r, {
								get post() {
									return b(X);
								},
								get onReactionPost() {
									return b(t);
								},
								get onReplyPost() {
									return b(n);
								},
								get onQuotePost() {
									return b(i);
								},
								get reactionExtras() {
									return me;
								},
								get reactionDetails() {
									return ge;
								},
								get preview() {
									return b(Y);
								},
								get author() {
									return we;
								},
								get footerMenu() {
									return de;
								},
								get menu() {
									return fe;
								},
								get channelText() {
									return b(Yn);
								},
								get model() {
									return b(a);
								},
								get targetQuotes() {
									return b(o);
								},
								get targetLabel() {
									return b(s);
								},
								get onRetry() {
									return Kn.retry;
								},
								onImageOpen: (e) => ci({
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
									return b(c);
								}
							});
						}
						var i = y(r, 2), a = (e) => {
							var t = Jt(), n = S(t, !0);
							x((e) => f(n, e), [() => M()("postHistory.deleteFailed")]), s(e, t);
						};
						p(i, (e) => {
							b(W) === "failed" && e(a);
						}), d(n), x((e) => A(n, "aria-label", e), [() => M()("composerTarget.preview")]), s(t, n);
					}, se = (t) => {
						var n = rn(), i = _(n), a = _(i), o = _(a);
						we(o);
						var c = y(o, 2), u = (e) => {
							var t = Xt();
							x((e, n) => {
								A(t, "aria-label", e), A(t, "title", n);
							}, [() => M()("composerTarget.reaction"), () => M()("composerTarget.reaction")]), s(e, t);
						}, h = e(() => !b(Z) || Fe(b(Z).content)), ee = (e) => {
							var t = Qt(), n = _(t), i = (e) => {
								var t = Zt();
								x(() => A(t, "src", b(Z).emojiUrl)), s(e, t);
							};
							p(n, (e) => {
								Q.emojiLoadStateByUrl[b(Z).emojiUrl] === "ready" && e(i);
							}), d(t), x((e) => {
								r(t, e), A(t, "aria-label", b(Z).content), A(t, "title", b(Z).content);
							}, [() => gr(b(Z).emojiUrl)]), s(e, t);
						}, g = (e) => {
							var t = $t(), n = S(t, !0);
							x(() => {
								A(t, "title", b(Z).content), f(n, b(Z).content);
							}), s(e, t);
						};
						p(c, (e) => {
							b(h) ? e(u) : b(Z).emojiUrl && Q.emojiLoadStateByUrl[b(Z).emojiUrl] !== "failed" ? e(ee, 1) : e(g, -1);
						}), d(a), d(i);
						var te = y(i, 2), ne = (t) => {
							let n = e(() => b(J).event), r = e(() => he(b(n), b(J).relayHints));
							{
								let i = (t) => {
									var r = E(), i = T(r), a = (e) => {
										var t = en(), n = _(t), r = S(n, !0), i = y(n, 2), a = S(i, !0);
										d(t), x((e) => {
											f(r, e), f(a, b(Yn));
										}, [() => M()("postHistory.channel")]), s(e, t);
									}, o = (e) => {
										var t = tn(), r = S(t, !0);
										x((e) => f(r, e), [() => M()(tr(b(n).kind))]), s(e, t);
									}, c = e(() => [
										6,
										7,
										16
									].includes(b(n).kind));
									p(i, (e) => {
										b(Yn) ? e(a) : b(c) && e(o, 1);
									}), s(t, r);
								}, a = (t) => {
									{
										let n = (e) => {
											me(e, () => b(r));
										}, i = e(() => L() ? void 0 : (e) => Gr("reaction", e)), a = e(() => L() ? void 0 : (e) => Gr("reply", e)), o = e(() => L() ? void 0 : (e) => {
											Gr("quote", e);
										});
										ot(t, {
											get post() {
												return b(r);
											},
											get onReactionPost() {
												return b(i);
											},
											get onReplyPost() {
												return b(a);
											},
											get onQuotePost() {
												return b(o);
											},
											reactionExtras: n,
											$$slots: { reactionExtras: !0 }
										});
									}
								}, o = (e) => {
									de(e, () => b(r));
								}, c = (e) => {
									ge(e, () => b(r));
								}, l = e(() => $n(b(n).id) ? _e : void 0), u = e(() => St({
									ownerPubkey: I(),
									structure: b(n),
									relayHints: b(J).relayHints,
									rxNostr: P(),
									relayConfig: F()
								}));
								Ce(t, {
									get event() {
										return b(n);
									},
									get profile() {
										return b(J).profile;
									},
									get model() {
										return b(Xn);
									},
									get afterContent() {
										return b(l);
									},
									onImageOpen: (e) => ci({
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
										return b(u);
									},
									topActions: i,
									footerActions: a,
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
						}, v = (t) => {
							var n = nn(), r = T(n), i = S(r, !0), a = y(r, 2), o = (e) => {
								be(e, {
									className: "composer-target-related-retry-button",
									get onClick() {
										return Kn.retry;
									},
									children: (e, t) => {
										l();
										var n = m();
										x((e) => f(n, e), [() => M()("postHistory.contextRetry")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							}, c = e(() => [
								"not-found",
								"error",
								"invalid-target"
							].includes(b(J).status));
							p(a, (e) => {
								b(c) && e(o);
							}), x((e) => f(i, e), [() => M()(b(nr))]), s(t, n);
						};
						p(te, (e) => {
							b(J).status === "resolved" && b(J).event && b(Xn) ? e(ne) : e(v, -1);
						});
						var C = y(te, 2), w = (e) => {
							var t = Jt(), n = S(t, !0);
							x((e) => f(n, e), [() => M()("postHistory.deleteFailed")]), s(e, t);
						};
						p(C, (e) => {
							b(W) === "failed" && e(w);
						});
						var D = y(C, 2);
						ve(D), d(n), x((e) => {
							A(n, "aria-label", e), A(n, "data-reaction-event-id", b(V).event.id);
						}, [() => M()("composerTarget.preview")]), s(t, n);
					}, ce = (r) => {
						var i = ln(), a = _(i);
						let o;
						var c = _(a), l = (e) => {
							n(e);
						};
						p(c, (e) => {
							b(q).kind === 42 && b(V)?.channelContext && e(l);
						});
						var u = y(c, 2), m = _(u);
						{
							let t = e(() => b(q)?.pubkey ?? ""), n = e(() => b(or)?.displayName), r = e(() => b(or)?.name), i = e(() => b(or)?.picture ?? "");
							ze(m, {
								get pubkeyHex() {
									return b(t);
								},
								get displayName() {
									return b(n);
								},
								get name() {
									return b(r);
								},
								get src() {
									return b(i);
								},
								alt: "",
								rootClassName: "composer-target-avatar",
								imageClassName: "composer-target-avatar-image",
								fallbackClassName: "composer-target-avatar-fallback",
								fallbackAriaLabel: ""
							});
						}
						var h = y(m, 2), ee = S(h, !0), g = y(h, 2), ne = S(g);
						d(u);
						var v = y(u, 2), C = (e) => {
							var t = an(), n = S(t, !0);
							x((e) => f(n, e), [() => M()(tr(b(q).kind))]), s(e, t);
						}, w = e(() => [
							6,
							7,
							16
						].includes(b(q).kind));
						p(v, (e) => {
							b(w) && e(C);
						});
						var D = y(v, 2);
						{
							let t = (e) => {
								var t = E(), n = T(t), r = (e) => {
									var t = It(), n = T(t), r = (e) => {
										var t = on();
										x(() => A(t, "id", b(Ar))), s(e, t);
									};
									p(n, (e) => {
										b(Er).hasRenderableText || e(r);
									});
									var i = y(n, 2);
									ut(i, {
										get expanded() {
											return b(Cr);
										},
										get controls() {
											return b(Ar);
										},
										onToggle: () => dr.togglePostExpanded(b(Sr).eventId)
									}), s(e, t);
								};
								p(n, (e) => {
									b(Sr) && b(kr) && e(r);
								}), s(e, t);
							}, n = e(() => St({
								ownerPubkey: I(),
								structure: b(q),
								relayHints: b(V)?.relayHints,
								rxNostr: P(),
								relayConfig: F()
							})), r = e(() => b(Er).hasRenderableText && !b(Cr) && b(kr)), i = e(() => b(V) && b(q) === b(V).event && $n(b(V).event.id) ? ye : void 0);
							De(D, {
								get model() {
									return b(Er);
								},
								get loadSensitiveBody() {
									return b(n);
								},
								get contentWarningEventId() {
									return b(q).id;
								},
								density: "dialog",
								get emojiLoadStateByUrl() {
									return Q.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return Q.emojiImageMetaByUrl;
								},
								get previewContentId() {
									return b(Ar);
								},
								contentClass: "event-content",
								collapsedContentClass: "event-content-collapsed",
								get renderWhenEmpty() {
									return b(kr);
								},
								get isTextCollapsed() {
									return b(r);
								},
								get previewCollapseAction() {
									return xr;
								},
								get previewCollapseEventId() {
									return b(q).id;
								},
								onImageOpen: ci,
								get afterContentAndMedia() {
									return b(i);
								},
								betweenContentAndMedia: t,
								$$slots: { betweenContentAndMedia: !0 }
							});
						}
						var re = y(D, 2), ie = (e) => {
							n(e);
						};
						p(re, (e) => {
							b(q).kind !== 42 && b(V)?.channelContext && e(ie);
						});
						var O = y(re, 2), j = (e) => {
							var t = Jt(), n = S(t, !0);
							x((e) => f(n, e), [() => M()("postHistory.deleteFailed")]), s(e, t);
						};
						p(O, (e) => {
							b(W) === "failed" && b(V) && e(j);
						}), d(a);
						var ae = y(a, 2);
						{
							let t = (t) => {
								var n = E(), r = T(n), i = (t) => {
									var n = E(), r = T(n), i = (t) => {
										var n = E(), r = T(n), i = (t) => {
											{
												let n = (t) => {
													var n = E(), r = T(n), i = (t) => {
														{
															let n = e(() => br(b(hr).totalCount));
															yt(t, {
																get count() {
																	return b(hr).totalCount;
																},
																get expanded() {
																	return b(_r);
																},
																get ariaLabel() {
																	return b(n);
																},
																onToggle: yr
															});
														}
													};
													p(r, (e) => {
														b(hr) && b(hr).totalCount > 0 && e(i);
													}), s(t, n);
												}, r = e(() => b(V).channelContext?.eventId), i = e(() => b(K).includes("reply") ? () => $("reply") : void 0), a = e(() => b(K).includes("quote") ? () => $("quote") : void 0);
												ot(t, {
													onReactionPost: () => $("reaction"),
													get post() {
														return b(X);
													},
													get resolvedChannelEventId() {
														return b(r);
													},
													get onReplyPost() {
														return b(i);
													},
													get onQuotePost() {
														return b(a);
													},
													reactionExtras: n,
													$$slots: { reactionExtras: !0 }
												});
											}
										};
										p(r, (e) => {
											b(X) && e(i);
										}), s(t, n);
									}, a = e(() => !L() && (b(K).includes("reply") || b(K).includes("quote"))), o = (e) => {
										ot(e, {
											get post() {
												return b(X);
											},
											onReactionPost: () => $("reaction"),
											reactionExtras: (e) => {
												me(e, () => b(X));
											},
											$$slots: { reactionExtras: !0 }
										});
									}, c = e(() => !L() && b(K).includes("reaction") && b(X)), l = (t) => {
										var n = cn(), r = _(n);
										{
											let t = e(() => M()("composerTarget.post")), n = e(() => M()("composerTarget.post"));
											at(r, {
												type: "button",
												className: "post-preview-action-button post-history-action-button",
												get ariaLabel() {
													return b(t);
												},
												contentLayout: "icon",
												shape: "circle",
												onClick: () => $("channel"),
												get tooltipContent() {
													return b(n);
												},
												children: (e, t) => {
													var n = sn();
													s(e, n);
												},
												$$slots: { default: !0 }
											});
										}
										d(n), s(t, n);
									}, u = e(() => !L() && b(K).includes("channel"));
									p(r, (e) => {
										b(a) ? e(i) : b(c) ? e(o, 1) : b(u) && e(l, 2);
									}), s(t, n);
								};
								p(r, (e) => {
									b(V) && e(i);
								}), s(t, n);
							}, n = (e) => {
								var t = E(), n = T(t), r = (e) => {
									de(e, () => b(X));
								};
								p(n, (e) => {
									b(X) && e(r);
								}), s(e, t);
							}, r = e(() => xe(b(rr)));
							Se(ae, {
								get formattedDate() {
									return b(r);
								},
								actions: t,
								trailing: n,
								$$slots: {
									actions: !0,
									trailing: !0
								}
							});
						}
						var N = y(ae, 2), oe = (e) => {
							rt(e, {
								get readModel() {
									return b(hr);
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
						p(N, (e) => {
							b(hr) && b(hr).totalCount > 0 && b(_r) && e(oe);
						}), d(i), te(i, (e) => k(Dn, e), () => b(Dn)), x((e) => {
							A(i, "aria-label", e), o = t(a, 1, "target-preview-body svelte-19ui8fd", null, o, { "channel-first": b(q).kind === 42 && !!b(V)?.channelContext }), f(ee, b(sr)), f(ne, `kind ${b(q).kind ?? ""}`);
						}, [() => M()("composerTarget.preview")]), s(r, i);
					};
					p(N, (e) => {
						b(Y) && b(X) ? e(oe) : b(J) && b(V)?.event.kind === 7 && b(X) ? e(se, 1) : b(q) && e(ce, 2);
					});
					var le = y(N, 2), ue = (e) => {
						var t = un(), n = S(t, !0);
						x((e) => f(n, e), [() => M()("composerTarget.unsupportedKind")]), s(e, t);
					};
					p(le, (e) => {
						b(V) && b(K).length === 0 && !b(J) && e(ue);
					}), d(o), x((e, t, n) => {
						f(u, e), f(g, t), A(C, "placeholder", n);
					}, [
						() => M()("composerTarget.title"),
						() => M()("composerTarget.inputLabel"),
						() => M()("composerTarget.placeholder")
					]), ne(C, () => b(Tn), (e) => k(Tn, e));
				}
				s(n, o);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var pi = y(fi, 2);
	pt(pi, {
		get open() {
			return b(Ln);
		},
		get rawEvent() {
			return b(Rn);
		},
		onOpenChange: (e) => k(Ln, e, !0)
	});
	var mi = y(pi, 2);
	{
		let t = (e) => {
			var t = fn(), n = _(t), r = S(n, !0), i = y(n, 2), a = S(i, !0);
			d(t), x((e, t) => {
				f(r, e), f(a, t);
			}, [() => M()("postHistory.deleteRequestDescription"), () => M()("postHistory.deleteRequestWarning")]), s(e, t);
		}, n = e(() => M()("postHistory.deleteRequestTitle")), r = e(() => M()("postHistory.deleteRequestDescription")), i = e(() => b(W) === "sending" ? M()("postHistory.deleteSending") : M()("postHistory.deleteConfirm")), a = e(() => M()("postHistory.deleteCancel")), o = e(() => b(W) === "sending");
		Ze(mi, {
			get open() {
				return U.deleteConfirmOpen;
			},
			get onOpenChange() {
				return U.setDeleteConfirmOpen;
			},
			get title() {
				return b(n);
			},
			get description() {
				return b(r);
			},
			get confirmLabel() {
				return b(i);
			},
			get cancelLabel() {
				return b(a);
			},
			confirmVariant: "danger",
			get confirmDisabled() {
				return b(o);
			},
			onConfirm: ti,
			onCancel: ei,
			contentClass: "post-history-delete-confirm",
			children: t,
			$$slots: { default: !0 }
		});
	}
	var hi = y(mi, 2);
	{
		let t = e(() => b(Nn)[b(Pn)]?.src ?? ""), n = e(() => b(Nn)[b(Pn)]?.alt ?? "");
		Qe(hi, {
			get src() {
				return b(t);
			},
			get alt() {
				return b(n);
			},
			onClose: li,
			get mediaList() {
				return b(Nn);
			},
			get currentIndex() {
				return b(Pn);
			},
			onNavigate: ui,
			get openingFocusOrigin() {
				return b(In);
			},
			get show() {
				return b(Fn);
			},
			set show(e) {
				k(Fn, e, !0);
			}
		});
	}
	var gi = y(hi, 2);
	ye(gi, {
		get show() {
			return b(Bn);
		},
		get x() {
			return b(Vn);
		},
		get y() {
			return b(Hn);
		},
		children: (e, t) => {
			var n = pn(), r = S(n, !0);
			x((e) => f(r, e), [() => M()(b(Un))]), s(e, n);
		},
		$$slots: { default: !0 }
	}), s(o, di), n(), oe();
}
export { gn as default };

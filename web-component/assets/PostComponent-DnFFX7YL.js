import { $ as e, At as t, D as n, E as r, F as i, It as a, J as o, K as s, Lt as c, M as l, O as u, Q as d, U as f, V as p, _t as m, et as h, f as g, gt as _, ht as v, it as y, j as b, kt as ee, lt as x, mt as S, n as C, o as w, ot as T, pt as E, q as D, r as O, s as te, t as k, ut as A, wt as j, x as M, xt as N, yt as P } from "./index-client-BT0G1IZp.js";
import { n as ne } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as F, d as re } from "./esm-D0lnBI_d.js";
import { n as I } from "./relayConfigUtils-DCjtcA7g.js";
import { Y as ie } from "./create-id-CKC7oW-9.js";
import { d as ae, h as oe, m as se, p as ce, r as L, u as R } from "./nosskeyBridge.svelte-CbDnbRd_.js";
import { c as z, i as B, n as le, o as V, r as ue, s as de } from "./parentClientAuthService-aW-xXED_.js";
import { t as fe } from "./nostrUtils-CQaga5_m.js";
import { d as H, n as U } from "./ehagakiDb-Db6fb6pk.js";
import { n as pe } from "./operation-BvvVb9hz.js";
import { i as me } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { $ as he, F as W, P as ge, S as _e, V as ve, et as ye, t as be, z as xe } from "./postHistoryRepository-Copm-rT-.js";
import { r as Se } from "./authStore.svelte-mgRwc_mX.js";
import { i as Ce } from "./hostRelayRuntime-IBhotscs.js";
import { r as we } from "./appUtils-qT-VilDm.js";
import { C as Te, S as Ee, p as De, y as Oe } from "./mediaNodeUtils-Ea03xmA_.js";
import { s as ke } from "./postHistoryExternalClient-DEdUJWmh.js";
import { C as Ae, S as je, _ as Me, a as Ne, b as Pe, p as Fe, v as Ie, w as G, x as Le, y as Re } from "./uploadStore.svelte-By2rDbTj.js";
import { i as K, n as ze } from "./publish-CF-7eYDS.js";
import { i as Be, n as Ve, r as He, t as Ue } from "./postEventBuilder-BcrO3eUW.js";
import { t as We } from "./sensitivePayloadRepository-DY_T1ofC.js";
import { n as Ge, t as Ke } from "./signedEventResultValidator-BzoY3cr9.js";
import { n as qe, t as Je } from "./Button-9_UETx-2.js";
import { t as Ye } from "./portal-ByNG4UnY.js";
import { t as Xe } from "./ProfileAvatar-5FgAsi3L.js";
import { n as Ze, t as Qe } from "./popover-ClCVFef9.js";
import { t as $e } from "./LoadingPlaceholder-B958_92K.js";
import { u as et } from "./profileMention-CqIJe0O0.js";
import { C as tt, a as nt, i as rt, r as it, u as at, w as ot, y as st } from "./PollSummary-gkcrAd5Z.js";
import { $ as q, A as ct, B as lt, C as ut, D as dt, G as ft, H as pt, J as mt, K as ht, L as gt, M as _t, N as vt, O as yt, P as bt, Q as xt, T as St, V as Ct, W as wt, X as Tt, Y as Et, a as Dt, d as Ot, et as kt, f as At, i as jt, j as Mt, k as Nt, l as Pt, n as J, o as Ft, q as It, r as Y, s as Lt, t as Rt, u as zt, x as Bt, z as Vt } from "./editorStore.svelte-CaoHZDjM.js";
import { d as Ht, n as Ut } from "./clipboardUtils-kYAPKACk.js";
import { t as Wt } from "./audioDisplayName-BAvVOb9p.js";
import { t as Gt } from "./keyboardFocusUtils-sbEpyz33.js";
import { a as Kt, i as qt, r as Jt } from "./postReactionUtils-DxrPJTZW.js";
import { t as Yt } from "./postMediaCacheRepository-qVnm5Wuk.js";
import { t as Xt } from "./nip65RelayDirectory-CPoI7TIK.js";
import { n as Zt, t as Qt } from "./uploadHelper-D84pron9.js";
import { $ as $t, D as en, Dt as tn, Et as nn, M as rn, N as an, O as on, P as X, Q as sn, T as cn, W as ln, a as un, ct as dn, et as fn, j as pn, k as mn, mt as hn, nt as gn, o as _n, tt as vn } from "./App-CJLvP9Ut.js";
var yn = class {
	onPhaseChange;
	editor = null;
	cleanupListeners;
	frame;
	generation = 0;
	domCompositionActive = !1;
	phase = null;
	capturedGeneration;
	capturedId;
	constructor(e) {
		this.onPhaseChange = e;
	}
	setPhase(e) {
		this.phase = e, this.onPhaseChange?.(e);
	}
	scheduleRetire() {
		let e = this.editor?.view?.dom?.ownerDocument.defaultView;
		e ? (this.frame !== void 0 && e.cancelAnimationFrame(this.frame), this.frame = e.requestAnimationFrame(() => {
			this.frame = void 0, this.phase === "stale" && !this.domCompositionActive && this.retire();
		})) : this.retire();
	}
	attach(e) {
		this.editor && this.editor !== e && this.retire(), this.cleanupListeners?.(), this.editor = e;
		let t = e.view?.dom;
		if (!t) return;
		let n = t.ownerDocument.defaultView;
		if (!n) return;
		let r = () => {
			this.domCompositionActive = !0, this.generation += 1, this.phase === "stale" && this.retire();
		}, i = () => {
			this.domCompositionActive = !1, this.phase === "stale" && this.scheduleRetire();
		};
		t.addEventListener("compositionstart", r, !0), t.addEventListener("compositionend", i, !0), this.cleanupListeners = () => {
			t.removeEventListener("compositionstart", r, !0), t.removeEventListener("compositionend", i, !0), this.frame !== void 0 && n.cancelAnimationFrame(this.frame), this.frame = void 0, this.cleanupListeners = void 0;
		};
	}
	detach() {
		this.retire(), this.cleanupListeners?.(), this.cleanupListeners = void 0, this.editor = null;
	}
	getCurrentGeneration() {
		return this.generation;
	}
	startSession(e) {
		this.setPhase("continuing"), this.capturedGeneration = this.generation, this.capturedId = e.idsByGeneration.get(this.generation);
	}
	decideTransaction({ transaction: e, observerState: t }) {
		if (!this.phase) return "default";
		let n = e.getMeta("composition");
		if (this.phase === "stale" || n === void 0 || this.capturedGeneration !== this.generation) return "reject";
		if (this.capturedId === void 0) {
			let e = t.idsByGeneration.get(this.capturedGeneration);
			if (e !== void 0) this.capturedId = e;
			else return "allow";
		}
		return Object.is(this.capturedId, n) ? "allow" : "reject";
	}
	isCompositionInputAllowed() {
		return this.phase === "continuing" && this.capturedGeneration === this.generation;
	}
	isReadOnly() {
		return this.phase === "stale";
	}
	markStale() {
		this.phase === "continuing" && (this.setPhase("stale"), this.domCompositionActive || this.scheduleRetire());
	}
	markFailure() {
		this.retire();
	}
	retire() {
		this.setPhase(null), this.capturedGeneration = void 0, this.capturedId = void 0, this.frame !== void 0 && ((this.editor?.view.dom.ownerDocument.defaultView)?.cancelAnimationFrame(this.frame), this.frame = void 0);
	}
	destroy() {
		this.retire(), this.setPhase("disposed"), this.cleanupListeners?.(), this.cleanupListeners = void 0, this.editor = null;
	}
}, bn = 3e3, xn = 3e4;
function Sn(e) {
	return JSON.stringify({
		reply: e.reply?.eventId ?? null,
		quotes: e.quotes.map((e) => e.eventId)
	});
}
function Cn() {
	return {
		authorWrite: !1,
		additional: !1,
		recipients: /* @__PURE__ */ new Set()
	};
}
function wn(e, t, n = !1, r = !1) {
	let i = [], a = [], o = [], s = [], c = [];
	for (let n of e) {
		let e = t.get(n);
		e?.accepted && i.push(n), e?.rejected && a.push(e.rejected), e?.timedOut && o.push(n), e?.unconfirmed && c.push(n), e?.authRequired && !e.accepted && !e.rejected && s.push(n);
	}
	let l = i.length > 0, u = o.length > 0 || c.length > 0, d = a.length > 0 || u;
	return {
		status: l ? d ? "partial" : "delivered" : r ? "cancelled" : n || e.length === 0 ? "unavailable" : "not-delivered",
		requestedRelays: [...e],
		acceptedRelays: i,
		rejectedRelays: a,
		timedOutRelays: o,
		authRequiredRelays: s,
		unconfirmedRelays: c
	};
}
var Tn = class {
	deps;
	rxNostr = null;
	eventSender = null;
	activeNip65Operations = /* @__PURE__ */ new Set();
	operationGeneration = 0;
	constructor(e, t = {}) {
		this.deps = t, e && this.setRxNostr(e), this.deps.console = t.console || (typeof window < "u" ? window.console : {}), this.deps.authStateStore = t.authStateStore || Se, this.deps.hashtagStore = t.hashtagStore || Pe, this.deps.mediaFreePlacementStore = t.mediaFreePlacementStore || Ne, this.deps.mediaGalleryStore = t.mediaGalleryStore || G, this.deps.contentWarningStore = t.contentWarningStore || Ie, this.deps.contentWarningReasonStore = t.contentWarningReasonStore || Me, this.deps.keyManager = t.keyManager || V, this.deps.createImetaTagFn = t.createImetaTagFn || Bt, this.deps.settingsStore = t.settingsStore || ke, this.deps.writeRelaysStore = t.writeRelaysStore || nn, this.deps.replyQuoteState = t.replyQuoteState || mn, this.deps.getClientTagFn = t.getClientTagFn || (() => B(this.deps.settingsStore?.clientTagEnabled ?? !0)), this.deps.seckeySignerFn = t.seckeySignerFn || H, this.deps.extractContentWithImagesFn = t.extractContentWithImagesFn, this.deps.extractContentWithEmojiTagsFn = t.extractContentWithEmojiTagsFn || (t.extractContentWithImagesFn ? (e) => ({
			content: t.extractContentWithImagesFn(e),
			emojiTags: []
		}) : mt), this.deps.extractImageBlurhashMapFn = t.extractImageBlurhashMapFn || ut, this.deps.resetEditorStateFn = t.resetEditorStateFn || Dt, this.deps.resetPostStatusFn = t.resetPostStatusFn || Ft, this.deps.notificationPort = t.iframeMessageService || t.notificationPort || dn, this.deps.iframeMessageService = this.deps.notificationPort, this.deps.hashtagPinStore = t.hashtagPinStore || Le, this.deps.saveHashtagsToHistoryFn = t.saveHashtagsToHistoryFn || bt, this.deps.clearReplyQuoteFn = t.clearReplyQuoteFn || on, this.deps.saveSensitivePayloadFn = t.saveSensitivePayloadFn || ((e) => We.putCandidate(e));
	}
	setRxNostr(e) {
		this.eventSender && this.cancelActiveNip65Operations(!0), this.rxNostr = e, this.eventSender = new Ve(e, this.deps.console || console);
	}
	cancelActiveNip65Operations(e = !1) {
		e && (this.operationGeneration += 1);
		for (let t of this.activeNip65Operations) (e || !t.acknowledged()) && (t.cancel(), this.activeNip65Operations.delete(t));
	}
	clearReplyQuoteAfterSuccess() {
		this.deps.clearReplyQuoteFn?.();
	}
	getReplyQuoteNotifyOptions() {
		let e = this.deps.replyQuoteState.value, t = Array.from(new Set(e.quotes.map((e) => e.eventId)));
		if (e.reply || t.length !== 0) return {
			...e.reply ? { replyToEventId: e.reply.eventId } : {},
			...t.length > 0 ? { quotedEventIds: t } : {}
		};
	}
	getReplyQuoteIdentity() {
		return Sn(this.deps.replyQuoteState.value);
	}
	notifyPostFailure(e) {
		return this.deps.notificationPort?.notifyPostError(e), {
			success: !1,
			error: e
		};
	}
	handleSubmissionError(e) {
		return this.deps.console?.error(e, {
			stage: "submission",
			reason: "unexpected"
		}), this.notifyPostFailure("post_error");
	}
	async buildSubmissionEvent(e) {
		return {
			...await Ue.buildEvent(e.processedContent, e.hashtags, e.tags, e.pubkey, e.imageImetaMap, this.deps.createImetaTagFn, this.deps.getClientTagFn, e.contentWarningEnabled, e.contentWarningReason, e.replyQuoteTags, e.channelContext, e.emojiTags, e.failClosedContentWarning, e.publicationKind),
			pubkey: e.pubkey
		};
	}
	async buildNip22ReplyTags(e, t) {
		return xe(e, t);
	}
	finalizeSubmittedPost(e, t, n, r = !0) {
		return e.success ? (Promise.resolve(this.deps.saveHashtagsToHistoryFn?.(t)).catch(() => {
			this.deps.console?.warn?.("hashtag_history_save_failed", {
				stage: "post-success",
				reason: "unexpected"
			});
		}), r && this.clearReplyQuoteAfterSuccess(), this.deps.notificationPort?.notifyPostSuccess({
			...n,
			...e.eventId ? { eventId: e.eventId } : {}
		}), e) : (this.deps.notificationPort?.notifyPostError(e.error), e);
	}
	async saveSubmittedPostHistory(e) {
		if (!e.result.success || !this.deps.savePostHistoryFn) return;
		let t = I.sanitizeExternalRelayUrls(e.result.acceptedRelays), n = I.sanitizeExternalRelayUrls([
			...t,
			...e.additionalWriteRelays ?? [],
			...e.writeRelayHintSnapshot
		], { limit: 3 });
		try {
			let r = await he(U, e.event.pubkey);
			await this.deps.savePostHistoryFn({
				event: e.event,
				attestation: e.attestation,
				acceptedRelays: t,
				relayHints: n
			}), tn(e.event.id, e.event.pubkey, e.result, r).catch(() => void 0);
		} catch {
			this.deps.console?.warn?.("post_history_save_failed", {
				stage: "post-history",
				reason: "unexpected"
			});
		}
	}
	captureAuthorWriteRelays() {
		return Object.freeze(I.sanitizeExternalRelayUrls([...Object.values(this.rxNostr?.getDefaultRelays() ?? {}).filter((e) => e.write).map((e) => e.url), ...this.deps.writeRelaysStore?.value ?? []]));
	}
	async publishSignedEvent(e) {
		let t = me(e.event);
		return e.isCurrent?.() === !1 || !t || t.event.pubkey !== e.sessionPubkey ? {
			success: !1,
			error: "post_error"
		} : this.publishNip65Event({
			...e,
			event: t.event
		});
	}
	async publishNip65Event(e) {
		let t = !1, n, r, i, a = new Promise((e) => {
			r = e;
		}), o = new Promise((e) => {
			i = e;
		});
		return (async () => {
			let i = this.eventSender, a = this.rxNostr;
			if (!i || !a) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let s = this.deps.authStateStore, c = s.value, l = this.operationGeneration, u = Date.now(), d = u + bn, f = u + xn, p = e.authorWriteRelaySnapshot;
			if (Ce() && p.length === 0) return {
				success: !1,
				fullyDelivered: !1,
				error: "no_write_relays",
				acceptedRelays: [],
				delivery: {
					authorWrite: wn([], /* @__PURE__ */ new Map(), !0),
					taggedUserRead: {},
					additional: []
				}
			};
			let m = I.sanitizeExternalRelayUrls([...e.additionalWriteRelays ?? []]), h = Array.from(new Set((e.sensitive?.structureTemplate.tags ?? e.event.tags ?? []).flatMap((e) => {
				if (!Array.isArray(e) || e[0] !== "p") return [];
				let t = e[1];
				return re(t) ? [t] : [];
			}))), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), S = Promise.resolve(), C;
			e.event?.pubkey && he(U, e.event.pubkey).then((e) => {
				C = e;
			});
			let w, T, E, D = !1, O = /* @__PURE__ */ new Set(), te = [], k = !0, A = !0, j = !1, M, N = !1, P = K(a, [...p, ...m], h.length > 0), ne = () => P.update([
				...p,
				...m,
				...O
			], [...y].filter(([, e]) => e.accepted).map(([e]) => e), k && h.length > 0, p.length === 0 || !k && h.some((e) => v.get(e) !== "found")), F = new AbortController(), ie, ae = new Promise((e) => {
				ie = e;
			}), se, ce = new Promise((e) => {
				se = e;
			}), L = () => {
				A = !1, k = !1, F.abort();
				for (let e of O) {
					let t = y.get(e);
					!t?.accepted && !t?.rejected && y.set(e, {
						...t,
						unconfirmed: !0,
						...j ? {} : { timedOut: !0 }
					});
				}
				N = !0, ne(), P.finish(j), se();
			}, R = new pe(12e3, (e) => {
				e === "cancelled" && (j = !0), L();
			});
			ze(a, R);
			let z = {
				acknowledged: () => t,
				cancel: () => {
					A && (A = !1, j = !0, k = !1, ie(), R.finish("cancelled"));
				}
			};
			this.activeNip65Operations.add(z);
			let B = () => {
				if (!A || N || D || Date.now() >= f) return !1;
				let n = s.value;
				return l !== this.operationGeneration || this.rxNostr !== a || this.eventSender !== i || !oe(n, c) || !n.isAuthenticated || n.pubkey !== e.sessionPubkey || !t && e.isCurrent?.() === !1 ? (z.cancel(), !1) : !0;
			}, le = (e) => {
				let t = g.get(e);
				return t || (t = Cn(), g.set(e, t)), t;
			};
			p.forEach((e) => {
				le(e).authorWrite = !0;
			}), m.forEach((e) => {
				le(e).additional = !0;
			});
			let V = (i, a, s = !0, c = y) => {
				if (N) return;
				s && i.error && (M = i.error);
				let l = new Set(I.sanitizeExternalRelayUrls(i.acceptedRelays)), u = new Map((i.rejectedRelays ?? []).map((e) => [I.normalizeExternalRelayUrl(e.relay) ?? e.relay, e])), d = new Set(I.sanitizeExternalRelayUrls(i.timedOutRelays)), f = new Set(I.sanitizeExternalRelayUrls(i.authRequiredRelays));
				for (let e of a) c.get(e)?.accepted || (l.has(e) ? c.set(e, { accepted: !0 }) : u.has(e) ? c.set(e, {
					rejected: {
						...u.get(e),
						relay: e
					},
					...f.has(e) ? { authRequired: !0 } : {}
				}) : d.has(e) ? c.set(e, {
					timedOut: !0,
					unconfirmed: !0,
					...f.has(e) ? { authRequired: !0 } : {}
				}) : c.set(e, {
					unconfirmed: !0,
					...f.has(e) ? { authRequired: !0 } : {}
				}));
				if (c === b) for (let e of a) {
					let t = b.get(e);
					ee.has(e) || y.set(e, t?.accepted ? { unconfirmed: !0 } : { ...t }), t?.accepted && ue(e);
				}
				c === y && !t && [...y.values()].some((e) => e.accepted) && (t = !0, n = {
					success: !0,
					eventId: E?.id ?? e.event.id,
					acceptedRelays: [...y].filter(([, e]) => e.accepted).map(([e]) => e),
					deliveryPending: !0,
					deliverySettled: o
				}, r(n)), ne();
			}, ue = (t) => {
				let n = e.sensitive;
				if (!n || x.has(t)) return;
				x.add(t), T ??= t;
				let r = [...b].filter(([, e]) => e.accepted).map(([e]) => e), a = S.then(async () => {
					try {
						await this.deps.saveSensitivePayloadFn?.({
							event: e.event,
							attestation: n.payloadAttestation,
							acceptedRelays: r,
							relayHints: [...g.keys()],
							...typeof C == "number" ? { localWriteScope: {
								ownerPubkeyHex: e.event.pubkey,
								expectedRevision: C,
								isActive: () => B()
							} } : {}
						});
					} catch {
						this.deps.console?.warn?.("sensitive_payload_cache_save_failed", {
							stage: "payload-publish",
							reason: "storage"
						});
					}
				});
				S = a, w ??= a.then(async () => {
					if (!B()) return null;
					try {
						let e = await n.signStructure(T);
						return B() ? (E = e, e) : null;
					} catch {
						return D = !0, M = "post_error", null;
					}
				});
				let o = (async () => {
					if (await a, !B()) return;
					let e = await w;
					if (!e || !B() || ee.has(t)) return;
					ee.add(t), y.set(t, { unconfirmed: !0 });
					let n = await i.sendEvent(e, {
						targetRelays: [t],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: F.signal,
						operation: R,
						onProgress: (e) => V(e, [t], !1)
					});
					V(n, [t]);
				})().catch(() => {
					M = "post_network_error";
				});
				te.push(o);
			}, de = (t) => {
				for (let n of I.sanitizeExternalRelayUrls(t)) {
					if (!B() || O.has(n)) continue;
					O.add(n), ne();
					let t = i.sendEvent(e.event, {
						targetRelays: [n],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: F.signal,
						operation: R,
						onProgress: (e) => V(e, [n], !1, b)
					}).then((e) => V(e, [n], !0, b)).catch(() => V({
						success: !1,
						error: "post_network_error"
					}, [n], !0, b));
					te.push(t);
				}
			}, fe = (t) => {
				if (!B() || !k) return;
				if (e.sensitive) {
					de(t);
					return;
				}
				let n = I.sanitizeExternalRelayUrls(t).filter((e) => !O.has(e));
				if (n.length === 0) return;
				n.forEach((e) => O.add(e)), ne();
				let r = i.sendEvent(e.event, {
					targetRelays: n,
					includeDefaultWriteRelays: !1,
					waitForAllRelays: !0,
					authDeadlineAt: f,
					settleSignal: F.signal,
					operation: R,
					onProgress: (e) => V(e, n, !1)
				}).then((e) => V(e, n)).catch(() => {
					M = "post_network_error";
					for (let e of n) y.has(e) || y.set(e, { unconfirmed: !0 });
				});
				te.push(r);
			};
			try {
				let t = I.sanitizeExternalRelayUrls([...p, ...m]);
				if (e.sensitive) t.length === 0 && (M = "no_write_relays"), de(t);
				else {
					t.forEach((e) => O.add(e));
					let n = i.sendEvent(e.event, {
						targetRelays: t,
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: F.signal,
						operation: R,
						onProgress: (e) => V(e, t, !1)
					}).then((e) => V(e, t)).catch(() => {
						M = "post_network_error";
						for (let e of t) y.has(e) || y.set(e, { unconfirmed: !0 });
					});
					te.push(n);
				}
				let n = h.map(async (t) => {
					try {
						let n = this.deps.nip65ReadRelayLookupFn ? await this.deps.nip65ReadRelayLookupFn(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: d,
							operation: R,
							resolveOnReadRoute: !0
						}) : await Xt(a).lookup(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: d,
							operation: R,
							resolveOnReadRoute: !0
						});
						if (!k || !B()) return;
						let r = I.sanitizeExternalRelayUrls(n.readRelays);
						_.set(t, new Set(r)), v.set(t, r.length > 0 ? "found" : "unavailable"), r.forEach((e) => le(e).recipients.add(t)), fe(r);
					} catch {
						k && B() && (_.set(t, /* @__PURE__ */ new Set()), v.set(t, "unavailable"));
					}
				}), r = {};
				n.length > 0 && await Promise.race([
					Promise.all(n),
					ae,
					ce,
					new Promise((e) => {
						R.schedule(r, d, e);
					})
				]), R.unschedule(r), k = !1;
				for (let e of h) v.has(e) || (_.set(e, /* @__PURE__ */ new Set()), v.set(e, j ? "cancelled" : "unavailable"));
				ne(), await Promise.race([(async () => {
					let e = 0;
					for (; e < te.length;) {
						let t = te.slice(e);
						e = te.length, await Promise.all(t);
					}
				})(), ce]), L(), await S;
				let o = (t, n = !1, r = !1) => wn(t, y, n, r || e.sensitive !== void 0 && j), s = o(p, p.length === 0), c = Object.fromEntries(h.map((e) => {
					let t = [..._.get(e) ?? []], n = v.get(e);
					return [e, o(t, n === "unavailable", n === "cancelled")];
				})), l = m.length > 0 ? [o(m)] : [], u = {
					authorWrite: s,
					taggedUserRead: c,
					additional: l
				}, g = I.sanitizeExternalRelayUrls([...y.entries()].filter(([, e]) => e.accepted).map(([e]) => e)), ee = [...y.values()].flatMap((e) => e.rejected ? [e.rejected] : []), x = [...y.entries()].filter(([, e]) => e.timedOut).map(([e]) => e), C = [...y.entries()].filter(([, e]) => e.authRequired).map(([e]) => e), w = g.length > 0, T = s.acceptedRelays.length > 0 && Object.values(c).every((e) => e.acceptedRelays.length > 0) && l.every((e) => e.acceptedRelays.length > 0), D = x.length > 0 || [...y.values()].some((e) => e.unconfirmed), A = w ? void 0 : e.sensitive && [...b.values()].some((e) => e.accepted) ? "postComponent.error.sensitive_partial_publish" : M ?? (D ? "post_timeout" : "post_rejected");
				return {
					success: w,
					fullyDelivered: T,
					...A ? { error: A } : {},
					...w ? { eventId: E?.id ?? e.event.id } : {},
					acceptedRelays: g,
					...ee.length ? { rejectedRelays: ee } : {},
					...x.length ? { timedOutRelays: x } : {},
					...C.length ? { authRequiredRelays: C } : {},
					delivery: u
				};
			} finally {
				N = !0, R.finish("complete"), z.cancel(), this.activeNip65Operations.delete(z);
			}
		})().then(i, () => i(n ? {
			...n,
			deliveryPending: !1,
			deliverySettled: void 0,
			fullyDelivered: !1
		} : {
			success: !1,
			error: "post_network_error"
		})), Promise.race([a, o]);
	}
	async sendPreparedEvent(e) {
		this.deps.console?.debug?.("[PostManager] sendPreparedEvent start", { eventKind: e.event?.kind });
		let t = this.eventSender, n = this.rxNostr, r = this.deps.authStateStore.value, i = this.operationGeneration, a = e.signEvent ?? (typeof e.signer?.signEvent == "function" ? e.signer.signEvent.bind(e.signer) : void 0);
		if (e.signer && !a) return this.notifyPostFailure("nostr_sign_event_not_supported");
		let o = () => {
			let a = this.deps.authStateStore.value;
			return oe(a, r) && a.isAuthenticated && a.pubkey === e.sessionPubkey && this.rxNostr === n && this.eventSender === t && this.operationGeneration === i;
		}, s = async (t) => {
			if (ce(this.deps.authStateStore, e.sessionPubkey), !o()) throw Error("post_event_runtime_changed");
			if (e.signer && !a) throw Error("nostr_sign_event_not_supported");
			let n = Ke(t), r = a ? await a(n.signerTemplate) : t;
			if (!o()) throw Error("post_event_session_changed");
			let i = Ge(n.expectedTemplate, r, e.sessionPubkey), s = me(i);
			if (!s) throw Error("post_error");
			return s;
		}, c = e.splitSensitiveContent && e.event.tags.some((e) => e[0] === "content-warning"), l = null, u;
		try {
			u = await s(c ? ge(e.event.kind, e.event.content, e.sessionPubkey, e.event.created_at) : e.event);
		} catch (e) {
			return this.notifyPostFailure(ae(e) ?? "post_error");
		}
		c || (l = u);
		let d = await this.publishNip65Event({
			event: u.event,
			authorWriteRelaySnapshot: e.authorWriteRelaySnapshot,
			sessionPubkey: e.sessionPubkey,
			additionalWriteRelays: e.additionalWriteRelays,
			discoveryRelaysByRecipient: e.discoveryRelaysByRecipient,
			...c ? { sensitive: {
				structureTemplate: e.event,
				payloadAttestation: u.attestation,
				signStructure: async (t) => {
					let n = await s(W(e.event, u.event.id, t));
					return l = n, n.event;
				}
			} } : {}
		});
		if (d.error === "postComponent.error.sensitive_partial_publish") return this.deps.notificationPort?.notifyPostError({ code: "sensitive_partial_publish" }), d;
		let f = l, p = d.success && f ? {
			...d,
			eventId: f.event.id,
			event: f.event
		} : d;
		if (d.success && f) try {
			Promise.resolve(this.deps.storeSignedEventsFn?.(c ? [u, f] : [u], o)).catch(() => void 0);
		} catch {}
		f && await this.saveSubmittedPostHistory({
			event: f.event,
			attestation: f.attestation,
			result: p,
			additionalWriteRelays: e.additionalWriteRelays,
			writeRelayHintSnapshot: e.writeRelayHintSnapshot
		});
		let m = !o();
		return this.finalizeSubmittedPost(m ? {
			...p,
			preserveComposerContent: !0
		} : p, e.hashtags, e.rqNotifyOptions, !m && this.getReplyQuoteIdentity() === e.replyQuoteIdentity);
	}
	validatePost(e) {
		let t = this.deps.authStateStore;
		return He.validatePost(e, t.value.isAuthenticated, !!this.rxNostr);
	}
	async resolveSubmissionSigner(e) {
		let { auth: t, sessionPubkey: n, keyManager: r, windowObj: i } = e, a = () => z({
			auth: t,
			pubkey: t.pubkey,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => i?.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn?.(e),
				parentClient: () => this.deps.getParentClientSignerFn?.(),
				nosskey: (e, t) => L(this.deps.authStateStore, e, t),
				getSecretKey: (e) => de(r, e),
				createSecretKeySigner: (e) => this.deps.seckeySignerFn ? this.deps.seckeySignerFn(e) : H(e)
			}
		}), o = (e, t, n) => e.ok ? {
			pubkey: t,
			errorLabel: n,
			credentials: e.source === "nip07" ? {
				signEvent: e.signer.signEvent,
				logSignedEvent: !0
			} : { signEvent: e.signer.signEvent }
		} : { failure: this.notifyPostFailure(e.error) };
		if (t.type === "nip07") {
			let e = "window.nostrでの投稿エラー:";
			try {
				return t.pubkey ? o(await a(), t.pubkey, e) : { failure: this.notifyPostFailure("pubkey_not_found") };
			} catch {
				return { failure: this.handleSubmissionError(e) };
			}
		}
		if (t.type === "nip46") {
			let e = "NIP-46での投稿エラー:";
			try {
				let n = t.pubkey;
				return n ? o(await a(), n, e) : { failure: this.notifyPostFailure("pubkey_not_found") };
			} catch {
				return { failure: this.handleSubmissionError(e) };
			}
		}
		if (t.type === "parentClient") {
			let e = await a();
			return e.ok ? t.pubkey ? o(e, t.pubkey, "親クライアント連携での投稿エラー:") : { failure: this.notifyPostFailure("pubkey_not_found") } : { failure: this.notifyPostFailure(e.error) };
		}
		return o(await a(), n, "投稿エラー:");
	}
	async submitPost(e, t, n = []) {
		let r = Be(e), i = this.deps.settingsStore.quoteNotificationEnabled, a = this.deps.replyQuoteService?.extractInlineQuoteTags?.(r, i) ?? new cn().extractInlineQuoteTags(r, i), o = this.deps.replyQuoteState.value;
		if (o.quotes.length > 0) {
			let e = this.deps.replyQuoteService || new cn(), t = new Set(a.filter((e) => e[0] === "q").map((e) => e[1])), n = o.quotes.filter((e) => !t.has(e.eventId)).map((t) => e.generateNostrUri(t.eventId, t.relayHints, t.authorPubkey));
			n.length > 0 && (r = `${r.trimEnd()}\n${n.join("\n")}`.trim());
		}
		let s = this.validatePost(r);
		if (!s.valid) return this.notifyPostFailure(s.error);
		if (!this.eventSender) return this.notifyPostFailure("nostr_not_ready");
		try {
			let e = this.deps.authStateStore, i = se(e), o = e.value, s = this.deps.hashtagStore, { hashtags: c, tags: l } = this.getHashtagArrays(s), u = this.deps.keyManager, d = this.deps.window || (typeof window < "u" ? window : void 0), f = this.deps.contentWarningStore.value, p = this.deps.contentWarningReasonStore.value, m = this.deps.settingsStore.failClosedContentWarning === !0, h = this.deps.channelContextState?.value ?? null, g = Object.freeze(I.sanitizeExternalRelayUrls(h?.channelRelays)), _ = this.captureAuthorWriteRelays();
			if (Ce() && _.length === 0) return this.notifyPostFailure("no_write_relays");
			let v = I.sanitizeExternalRelayUrls(this.deps.writeRelaysStore?.value ?? []), y = this.deps.replyQuoteState.value, b, ee = this.getReplyQuoteNotifyOptions(), x = y.reply?.referencedEvent ?? null;
			if (y.reply && !h && (!x || x.id !== y.reply.eventId || y.reply.authorPubkey && x.pubkey !== y.reply.authorPubkey)) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			let S = ve({
				channel: !!h,
				hasReply: !!y.reply,
				...x ? { replyKind: x.kind } : {}
			});
			if (S === null) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			if (y.reply || y.quotes.length > 0) {
				let e = this.deps.replyQuoteService || new cn();
				if (b = [], y.reply) {
					if (h) b.push([
						"e",
						y.reply.eventId,
						y.reply.relayHints[0] || "",
						"reply",
						...y.reply.authorPubkey ? [y.reply.authorPubkey] : []
					]), e.buildReplyTags(y.reply).filter((e) => e[0] === "p").forEach((e) => {
						b.push(e);
					});
					else if (S === 1111) {
						let t = x ? await this.buildNip22ReplyTags(x, y.reply.relayHints[0] ?? "") : null;
						if (!t) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
						if (b.push(...t), S === 1111) {
							let t = new Set(b.filter((e) => e[0] === "p").map((e) => e[1]));
							e.buildReplyTags(y.reply).filter((e) => e[0] === "p").forEach((e) => {
								t.has(e[1]) || (t.add(e[1]), b.push(e));
							});
						}
					} else b.push(...e.buildReplyTags(y.reply));
				}
				let t = /* @__PURE__ */ new Set(), n = new Set(b.filter((e) => e[0] === "p").map((e) => e[1]));
				y.quotes.forEach((r) => {
					e.buildQuoteTags(r, r.quoteNotificationEnabled).forEach((e) => {
						if (e[0] === "q") {
							if (t.has(e[1])) return;
							t.add(e[1]);
						}
						if (e[0] === "p") {
							if (n.has(e[1])) return;
							n.add(e[1]);
						}
						b.push(e);
					});
				});
			}
			let C = {}, w = (e, t, n) => {
				e && n.some((t) => t[0] === "p" && t[1] === e) && (C[e] = I.sanitizeExternalRelayUrls([...C[e] ?? [], ...t]));
			}, T = this.deps.replyQuoteService || new cn();
			y.reply && w(y.reply.authorPubkey, y.reply.relayHints, T.buildReplyTags(y.reply));
			for (let e of y.quotes) e.quoteNotificationEnabled && w(e.authorPubkey, e.relayHints, T.buildQuoteTags(e, !0));
			if (a.length > 0) {
				b ||= [];
				let e = new Set(b.filter((e) => e[0] === "q").map((e) => e[1])), t = new Set(b.filter((e) => e[0] === "p").map((e) => e[1]));
				for (let n of a) n[0] === "q" && !e.has(n[1]) ? (b.push(n), e.add(n[1])) : n[0] === "p" && !t.has(n[1]) && (b.push(n), t.add(n[1]));
			}
			let E = et(r);
			if (E.length) {
				b ??= [];
				let e = new Set([...b, ...l].filter((e) => e[0] === "p").map((e) => e[1]));
				for (let { pubkey: t, relayHints: n } of E) e.has(t) || (b.push(["p", t]), e.add(t)), w(t, n, [["p", t]]);
			}
			let D = await this.resolveSubmissionSigner({
				auth: o.type === "nosskey" ? o : e.value,
				sessionPubkey: i,
				keyManager: u,
				windowObj: d
			});
			if ("failure" in D) return D.failure;
			try {
				let e = await this.buildSubmissionEvent({
					processedContent: r,
					hashtags: c,
					tags: l,
					pubkey: D.pubkey,
					imageImetaMap: t,
					contentWarningEnabled: f,
					contentWarningReason: p,
					failClosedContentWarning: m,
					publicationKind: S,
					replyQuoteTags: b,
					channelContext: h,
					emojiTags: n
				});
				return await this.sendPreparedEvent({
					event: e,
					sessionPubkey: i,
					hashtags: c,
					rqNotifyOptions: ee,
					...D.credentials,
					additionalWriteRelays: g,
					discoveryRelaysByRecipient: C,
					splitSensitiveContent: m,
					authorWriteRelaySnapshot: _,
					writeRelayHintSnapshot: v,
					replyQuoteIdentity: Sn(y)
				});
			} catch (e) {
				let t = ae(e);
				return t ? this.notifyPostFailure(t) : this.handleSubmissionError(D.errorLabel);
			}
		} catch {
			return this.handleSubmissionError("投稿エラー:");
		}
	}
	getEventSender() {
		return this.eventSender;
	}
	getHashtagArrays(e) {
		let t = e || this.deps.hashtagStore, n = this.deps.hashtagSnapshotFn;
		if (n) {
			let e = n(t);
			return {
				hashtags: Array.isArray(e?.hashtags) ? [...e.hashtags] : [],
				tags: Array.isArray(e?.tags) ? e.tags.map((e) => [...e]) : []
			};
		}
		if (t === Pe) try {
			let e = Re();
			return {
				hashtags: Array.isArray(e?.hashtags) ? [...e.hashtags] : [],
				tags: Array.isArray(e?.tags) ? e.tags.map((e) => [...e]) : []
			};
		} catch (e) {
			this.deps.console?.warn("hashtag_snapshot_failed", e);
		}
		return {
			hashtags: Array.isArray(t?.hashtags) ? [...t.hashtags] : [],
			tags: Array.isArray(t?.tags) ? t.tags.map((e) => [...e]) : []
		};
	}
	preparePostPayload(e) {
		let t = this.deps.extractContentWithEmojiTagsFn(e);
		if (!this.deps.mediaFreePlacementStore.value) {
			let e = this.deps.mediaGalleryStore.getContentUrls();
			if (e.length > 0) {
				let n = t.content.trim();
				return {
					content: n ? n + "\n" + e.join("\n") : e.join("\n"),
					emojiTags: t.emojiTags
				};
			}
		}
		return t;
	}
	preparePostContent(e) {
		return this.preparePostPayload(e).content;
	}
	prepareImageBlurhashMap(e, t, n) {
		if (!this.deps.mediaFreePlacementStore.value) return this.deps.mediaGalleryStore.getImageBlurhashMap();
		let r = {};
		e?.state?.doc?.descendants?.((e) => {
			if (e.type?.name !== "image" || !e.attrs?.src || e.attrs?.isPlaceholder) return;
			let t = typeof e.attrs.size == "number" ? e.attrs.size : Number(e.attrs.size);
			r[e.attrs.src] = {
				m: typeof e.attrs.m == "string" && e.attrs.m.startsWith("image/") ? e.attrs.m : void 0,
				dim: e.attrs.dim ?? void 0,
				alt: e.attrs.alt ?? void 0,
				size: Number.isFinite(t) && t > 0 ? t : void 0,
				uploadProtocol: e.attrs.uploadProtocol ?? void 0
			};
		});
		let i = this.deps.extractImageBlurhashMapFn(e), a = {}, o = new Set(Object.keys(i));
		for (let [e, t] of Object.entries(r)) t.m && o.add(e);
		for (let e of o) a[e] = {
			m: r[e]?.m ?? St(e),
			blurhash: i[e],
			dim: r[e]?.dim,
			alt: r[e]?.alt,
			size: r[e]?.size,
			uploadProtocol: r[e]?.uploadProtocol,
			ox: t[e],
			x: n[e]
		};
		return a;
	}
	async performPostSubmission(e, t, n, r, i, a, o) {
		let s = this.prepareImageBlurhashMap(e, n, r);
		i?.();
		try {
			let e = await this.submitPost(t.content, s, t.emojiTags);
			e.success ? a?.(e) : o?.(e.error || "post_error");
		} catch {
			o?.("post_error");
		}
	}
	applyEmptyStateToEditor(e) {
		e.chain().clearContent().run();
	}
	resetPostContent(e) {
		this.applyEmptyStateToEditor(e), this.deps.resetEditorStateFn?.(), this.deps.resetPostStatusFn?.(), this.deps.contentWarningStore.reset(), this.deps.contentWarningReasonStore.reset(), this.deps.mediaGalleryStore.clearAll(), this.deps.clearReplyQuoteFn?.();
	}
	clearContentAfterSuccess(e) {
		let t = this.deps.hashtagPinStore, n = Ae(this.getHashtagArrays(this.deps.hashtagStore).hashtags, t);
		if (t.replace(n), this.applyEmptyStateToEditor(e), this.deps.contentWarningStore.reset(), this.deps.contentWarningReasonStore.reset(), this.deps.mediaGalleryStore.clearAll(), n.length > 0) {
			let t = " " + n.map((e) => "#" + e).join(" ");
			e.commands.insertContent(t);
		}
		e.commands.setTextSelection(1);
	}
};
function En(e) {
	let t = null, n = null, r = (t) => e.getEditor() === t.editor && !t.editor.isDestroyed, i = (t) => r(t) && e.getAuth() === t.auth && e.getRuntime() === t.runtime && e.getEnvironment?.() === t.environment && X.value?.sessionToken === t.token, a = (i) => {
		let a = t;
		if (!a) return;
		t = null;
		let o = n;
		n = null, o?.abort(), o && e.onUploadEnd();
		let s = e.getItems().filter((e) => a.ownedIds.has(e.id)), c = (i === "cancel" || i === "ownership") && r(a), l = s.filter((e) => !e.isPlaceholder), u = new Set(c && e.isFreePlacement() && l.length ? e.restoreItems(a.editor, l) : []);
		for (let t of s) (!c || u.has(t.id) || t.isPlaceholder) && (e.removeItem(t.id), e.removePlaceholderSize(t.id));
		e.onChange();
	}, o = (n = X.value, r = "cancel") => {
		if (t && (!n || n.sessionToken !== t.token) && a(r), t && !i(t)) {
			rn("ownership"), a("ownership");
			return;
		}
		let o = e.getEditor();
		!t && n && o && !o.isDestroyed && (t = {
			token: n.sessionToken,
			editor: o,
			auth: e.getAuth(),
			runtime: e.getRuntime(),
			environment: e.getEnvironment?.(),
			ownedIds: /* @__PURE__ */ new Set(),
			originalFileNames: /* @__PURE__ */ new Map()
		}, e.onChange());
	}, s = an((e, t) => o(e, t));
	return {
		sync: o,
		getContext() {
			return {
				items: e.getItems(),
				ownedItemIds: t?.ownedIds ?? /* @__PURE__ */ new Set(),
				originalFileNames: t?.originalFileNames ?? /* @__PURE__ */ new Map()
			};
		},
		getInputMode() {
			return it(this.getContext());
		},
		addImageUrls(r) {
			o();
			let a = t, s = r.map((e) => Ht(e) ? e : null);
			if (!a || n || !i(a) || !s.length || s.some((e) => e === null)) return !1;
			for (let t of s) {
				let n = we();
				a.ownedIds.add(n), e.addItem({
					id: n,
					src: t,
					type: "image",
					isPlaceholder: !1
				});
			}
			return e.onChange(), !0;
		},
		abortUpload() {
			n?.abort();
		},
		beginUpload() {
			o();
			let r = t;
			if (!r || n) return null;
			let a = new AbortController(), s = {
				signal: a.signal,
				abort: () => a.abort(),
				isCurrent: () => t === r && n === s && i(r),
				onPlaceholdersCreated: (t) => {
					s.isCurrent() && (t.forEach((e) => {
						r.ownedIds.add(e.placeholderId), r.originalFileNames.set(e.placeholderId, e.file.name);
					}), e.onChange());
				}
			};
			return n = s, s;
		},
		endUpload(t) {
			n === t && (n = null, e.onChange());
		},
		dispose() {
			t && X.value?.sessionToken === t.token && rn("ownership"), a("ownership"), s();
		}
	};
}
function Dn(e) {
	return !!e && e.length > 0;
}
function On(e, t, n) {
	e.isUploading = t, n !== void 0 && (e.uploadErrorMessage = n);
}
function kn(e) {
	let t = e.target;
	return t?.files?.length ? t.files : void 0;
}
function An({ getCurrentEditor: e, getFileInput: t, getImageOxMap: n, getImageXMap: r, getUploadFailedText: i, updateUploadState: a, setUploadErrorMessage: o, uploadFiles: s }) {
	let c = async (c) => Dn(c) ? await s({
		files: c,
		currentEditor: e(),
		fileInput: t(),
		updateUploadState: a,
		setUploadErrorMessage: o,
		imageOxMap: n(),
		imageXMap: r(),
		getUploadFailedText: i
	}) ?? null : null;
	return {
		performUpload: c,
		handleFileSelect: (e) => {
			let t = kn(e);
			t && c(t);
		}
	};
}
var Z = m({
	showSecretKeyDialog: !1,
	pendingPost: "",
	pendingEmojiTags: [],
	showImageFullscreen: !1,
	fullscreenMediaId: "",
	fullscreenImageSrc: "",
	fullscreenImageAlt: "",
	showFloatingMessage: !1,
	floatingMessageX: 0,
	floatingMessageY: 0,
	floatingMessageText: ""
}), jn;
function Mn() {
	jn !== void 0 && (clearTimeout(jn), jn = void 0);
}
var Q = {
	get value() {
		return Z;
	},
	showSecretKeyDialog: (e, t = []) => {
		Z.pendingPost = e, Z.pendingEmojiTags = t.map((e) => [...e]), Z.showSecretKeyDialog = !0;
	},
	hideSecretKeyDialog: () => {
		Z.showSecretKeyDialog = !1, Z.pendingPost = "", Z.pendingEmojiTags = [];
	},
	getPendingPost: () => Z.pendingPost,
	getPendingEmojiTags: () => Z.pendingEmojiTags.map((e) => [...e]),
	showImageFullscreen: (e, t = "", n = "") => {
		Z.fullscreenMediaId = n, Z.fullscreenImageSrc = e, Z.fullscreenImageAlt = t, Z.showImageFullscreen = !0;
	},
	hideImageFullscreen: () => {
		Z.showImageFullscreen = !1, Z.fullscreenMediaId = "", Z.fullscreenImageSrc = "", Z.fullscreenImageAlt = "";
	},
	showFloatingMessage: (e, t, n, r = 1800) => {
		Mn(), Z.floatingMessageX = e, Z.floatingMessageY = t, Z.floatingMessageText = n, Z.showFloatingMessage = !0, jn = setTimeout(() => {
			Z.showFloatingMessage = !1, jn = void 0;
		}, r);
	},
	hideFloatingMessage: () => {
		Mn(), Z.showFloatingMessage = !1;
	}
}, Nn = o("<div class=\"video-wrapper svelte-aw59wn\"><video controls=\"\" playsinline=\"\" autoplay=\"\" loop=\"\" preload=\"metadata\" class=\"gallery-video svelte-aw59wn\" draggable=\"false\"><track kind=\"captions\"/></video>  <div class=\"video-drag-overlay svelte-aw59wn\" aria-hidden=\"true\"></div></div>", 2), Pn = o("<div class=\"audio-card svelte-aw59wn\"><div class=\"audio-drag-handle svelte-aw59wn\"><span class=\"audio-badge svelte-aw59wn\"> </span> <span class=\"audio-name svelte-aw59wn\"> </span></div> <audio controls=\"\" preload=\"metadata\" class=\"gallery-audio svelte-aw59wn\" draggable=\"false\"> </audio></div>"), Fn = o("<div role=\"group\"><div><!> <!> <!> <!></div> <!></div>"), In = {
	hash: "svelte-aw59wn",
	code: ".gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .video-wrapper.svelte-aw59wn {position:relative;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-touch-callout:none;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-user-select:none;user-select:none;}.gallery-item.svelte-aw59wn,\n    .video-drag-overlay.svelte-aw59wn {cursor:grab;}.gallery-item.svelte-aw59wn:active,\n    .video-drag-overlay.svelte-aw59wn:active {cursor:grabbing;}.gallery-item.is-disabled.svelte-aw59wn,\n    .gallery-item.is-disabled.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn),\n    .gallery-item.is-disabled.svelte-aw59wn .video-drag-overlay:where(.svelte-aw59wn) {cursor:not-allowed;}.gallery-item.is-disabled.svelte-aw59wn {opacity:0.72;}.gallery-item.svelte-aw59wn {display:inline-flex;flex-shrink:0;height:var(--media-gallery-item-height, 180px);overflow:visible;transition:transform 0.15s ease,\n            opacity 0.15s ease;.circle {width:40px;height:40px;}}.gallery-item-media.svelte-aw59wn {height:100%;border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center;}.gallery-item-media[role=\"button\"].svelte-aw59wn {cursor:pointer;background-color:transparent;}.gallery-video.svelte-aw59wn {object-fit:cover;display:block;height:100%;}.gallery-item-media.svelte-aw59wn .gallery-image,\n    .is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {min-width:100px;max-width:var(--media-gallery-max-width, 180px);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {aspect-ratio:var(--gallery-placeholder-aspect-ratio, auto);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn):not(.has-placeholder-dimensions) {width:var(--media-gallery-max-width, 180px);}.gallery-item-media.svelte-aw59wn .gallery-image {-webkit-drag:none;}.gallery-item-media.svelte-aw59wn .gallery-image.image-loading {opacity:0;}.video-wrapper.svelte-aw59wn {width:var(--media-gallery-max-width, 180px);height:100%;}.gallery-video.svelte-aw59wn {width:100%;}.video-drag-overlay.svelte-aw59wn {position:absolute;inset:0 0 50px;z-index:1;}.audio-card.svelte-aw59wn {box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:8px;width:var(--media-gallery-max-width, 180px);height:100%;padding:8px;background-color:light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));}.audio-drag-handle.svelte-aw59wn {display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;min-height:0;\n        /* 右上の削除ボタン・コピーボタンを避ける */padding-right:44px;overflow:hidden;}.audio-badge.svelte-aw59wn {padding:2px 8px;border-radius:999px;font-size:0.75rem;line-height:1.5;background-color:light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));}.audio-name.svelte-aw59wn {max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.8125rem;}.gallery-audio.svelte-aw59wn {display:block;width:100%;min-width:0;}\n\n    @media (hover: none) and (pointer: coarse) {.video-drag-overlay.svelte-aw59wn {display:none;}\n    }"
};
function Ln(i, o) {
	t(o, !0), l(i, In);
	let c = () => te(ie, "$_", d), [d, m] = w(), b = O(o, "disabled", 3, !1), S = N(void 0), C = N(void 0), T = lt();
	Vt(() => y(S), { onLongPress: (e, t) => {
		b() || o.onTouchDragStart?.(o.index, e, t);
	} });
	let D = j(() => !o.item.isPlaceholder && o.item.type === "image" && !!o.item.src), k = j(() => !o.item.isPlaceholder && o.item.type === "video" && !!o.item.src), A = j(() => !o.item.isPlaceholder && o.item.type === "audio" && !!o.item.src), ne = j(() => o.item.type === "audio" ? "audioContextMenu" : "imageContextMenu"), F = j(() => {
		let e = o.item.dimensions;
		if (o.item.isPlaceholder && e && e.width > 0 && e.height > 0) return e.width / e.height;
	});
	function re() {
		o.item.isPlaceholder || o.item.type !== "image" || Q.showImageFullscreen(o.item.src, o.item.alt || "", o.item.id);
	}
	function I(e) {
		if (b()) e.preventDefault();
		else {
			if (y(S) && e.dataTransfer) {
				let t = y(S).getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top;
				e.dataTransfer.setDragImage(y(S), n, r);
			}
			o.onDragStart(o.index, e);
		}
	}
	function ae(e) {
		e.stopPropagation(), y(C) && (y(C).paused ? y(C).play() : y(C).pause());
	}
	function oe(e) {
		e.preventDefault(), !b() && o.onDragOver(o.index, e);
	}
	function se(e) {
		e.preventDefault(), !b() && o.onDrop(o.index);
	}
	function ce(e) {
		o.item.type !== "image" || o.item.isPlaceholder || (e.key === "Enter" || e.key === " " || e.key === "Spacebar") && (e.preventDefault(), re());
	}
	var L = Fn();
	let R;
	var z = E(L);
	let B;
	var le = E(z), V = (e) => {
		{
			let t = j(() => o.item.type === "video" ? c()("videoNode.uploading") : o.item.type === "audio" ? c()("audioNode.uploading") : c()("imageNode.uploading"));
			$e(e, {
				get text() {
					return y(t);
				},
				showLoader: !0
			});
		}
	};
	p(le, (e) => {
		o.item.isPlaceholder && e(V);
	});
	var ue = _(le, 2), de = (e) => {
		{
			let t = j(() => o.item.alt || ""), n = j(() => ["gallery-image", { "image-loading": !T.isLoaded }]);
			Jt(e, {
				get src() {
					return o.item.src;
				},
				get alt() {
					return y(t);
				},
				get class() {
					return y(n);
				},
				get onload() {
					return T.handleLoad;
				},
				get onerror() {
					return T.handleError;
				},
				oncontextmenu: (e) => e.preventDefault()
			});
		}
	};
	p(ue, (e) => {
		y(D) && e(de);
	});
	var fe = _(ue, 2), H = (t) => {
		var n = Nn(), r = E(n);
		r.muted = !0, g(r, (e) => P(C, e), () => y(C));
		var i = _(r, 2);
		a(n), x(() => {
			M(r, "src", o.item.src), M(i, "draggable", !b());
		}), e("contextmenu", r, (e) => e.preventDefault()), h("dragstart", i, I), e("click", i, ae), s(t, n);
	};
	p(fe, (e) => {
		y(k) && e(H);
	});
	var U = _(fe, 2), pe = (e) => {
		var t = Pn(), n = E(t), r = E(n), i = v(r, !0), l = _(r, 2), u = v(l, !0);
		a(n);
		var d = _(n, 2), p = v(d, !0);
		a(t), x((e, t, r) => {
			M(n, "draggable", !b()), f(i, e), M(l, "title", o.item.src), f(u, t), M(d, "src", o.item.src), f(p, r);
		}, [
			() => c()("audioNode.label"),
			() => Wt(o.item.src),
			() => c()("audioNode.not_supported")
		]), h("dragstart", n, I), s(e, t);
	};
	p(U, (e) => {
		y(A) && e(pe);
	}), a(z);
	var me = _(z, 2), he = (e) => {
		{
			let t = j(() => c()(`${y(ne)}.delete`)), n = j(() => c()(`${y(ne)}.copyUrl`)), r = j(() => c()(`${y(ne)}.copySuccess`));
			Ct(e, {
				get src() {
					return o.item.src;
				},
				onDelete: () => o.onDelete(o.item.id),
				get deleteAriaLabel() {
					return y(t);
				},
				get copyAriaLabel() {
					return y(n);
				},
				get copySuccessMessage() {
					return y(r);
				},
				layout: "gallery",
				get deleteDisabled() {
					return b();
				}
			});
		}
	};
	p(me, (e) => {
		o.item.isPlaceholder || e(he);
	}), a(L), g(L, (e) => P(S, e), () => y(S)), x(() => {
		R = n(L, 1, "gallery-item svelte-aw59wn", null, R, {
			"is-placeholder": o.item.isPlaceholder,
			"is-disabled": b()
		}), M(L, "draggable", !b() && (o.item.type !== "video" && o.item.type !== "audio" || o.item.isPlaceholder)), n(z, 1, u(["gallery-item-media", { "has-placeholder-dimensions": y(F) !== void 0 }]), "svelte-aw59wn"), M(z, "role", o.item.type === "image" && !o.item.isPlaceholder ? "button" : void 0), M(z, "tabindex", o.item.type === "image" && !o.item.isPlaceholder ? 0 : void 0), M(z, "aria-label", o.item.alt || o.item.src), B = r(z, "", B, { "--gallery-placeholder-aspect-ratio": y(F) });
	}), h("dragstart", L, I), h("dragover", L, oe), h("drop", L, se), h("dragend", L, () => o.onDragEnd()), e("click", z, function(...e) {
		(o.item.type === "image" && !o.item.isPlaceholder ? re : void 0)?.apply(this, e);
	}), e("keydown", z, ce), s(i, L), ee(), m();
}
d([
	"click",
	"keydown",
	"contextmenu"
]);
var Rn = o("<div><!></div>"), zn = {
	hash: "svelte-1d262pa",
	code: ".media-gallery.sending {background-color:color-mix(\n            in srgb,\n            var(--window) 82%,\n            var(--surface-button) 18%\n        );cursor:not-allowed;}.media-gallery.sending .gallery-item {cursor:not-allowed;}.gallery-item-wrapper.svelte-1d262pa {height:100%;position:relative;display:inline-flex;align-items:center;}\n\n    /* 挿入位置インジケーターバー */.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before,\n    .gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {content:\"\";position:absolute;top:0;bottom:0;width:8px;background:var(--theme, #2196f3);border-radius:4px;z-index:10;pointer-events:none;}.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before {left:-5px;}.gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {right:-5px;}"
};
function Bn(e, r) {
	t(r, !0), l(e, zn);
	let i = N(-1), o = N(-1), d = N(-1), f = N(-1), p = null, m = 60, h = 60, g = N(void 0), _ = null, v = j(() => G.items), b = j(() => Y.postStatus.sending), S = j(() => {
		let e = y(i) === -1 ? y(d) : y(i), t = y(i) === -1 ? y(f) : y(o);
		return e === -1 || t === -1 || t === e || t === e + 1 ? -1 : t;
	});
	function C(e, t) {
		y(b) ? t.preventDefault() : (P(i, e, !0), t.dataTransfer?.setData("text/plain", String(e)), t.dataTransfer && (t.dataTransfer.effectAllowed = "move"));
	}
	function w(e, t) {
		if (t.preventDefault(), y(b)) return;
		let n = y(g)?.querySelectorAll(".gallery-item-wrapper")?.[e];
		if (n) {
			let r = n.getBoundingClientRect();
			P(o, t.clientX < r.left + r.width / 2 ? e : e + 1, !0);
		} else P(o, e, !0);
	}
	function T() {
		F(), P(i, -1), P(o, -1);
	}
	function D(e) {}
	function O(e) {
		if (y(i) === -1) return;
		if (e.preventDefault(), y(b)) {
			F(), P(o, -1);
			return;
		}
		let t = y(g)?.querySelectorAll(".gallery-item-wrapper");
		if (t && t.length > 0) {
			let n = t[0].getBoundingClientRect(), r = t[t.length - 1].getBoundingClientRect();
			e.clientX < n.left ? P(o, 0) : e.clientX > r.right && P(o, y(v).length, !0);
		}
		if (y(g)) {
			let t = y(g).getBoundingClientRect();
			e.clientX - t.left < 100 ? M("left", e.clientX) : t.right - e.clientX < 100 ? M("right", e.clientX) : F();
		}
	}
	function te(e) {
		if (e.preventDefault(), F(), y(b)) {
			P(i, -1), P(o, -1);
			return;
		}
		let t = y(o);
		if (y(i) !== -1 && t !== -1 && t !== y(i) && t !== y(i) + 1) {
			let e = y(i) < t ? t - 1 : t;
			G.reorderItems(y(i), e);
		}
		P(i, -1), P(o, -1);
	}
	function k(e) {
		y(b) || G.removeItem(e);
	}
	function M(e, t) {
		if (!y(g)) return;
		_ !== null && (cancelAnimationFrame(_), _ = null);
		let n = y(g).getBoundingClientRect(), r = e === "left" ? t - n.left : n.right - t, i = 1 + 9 * (1 - Math.max(0, Math.min(1, r / 100))), a = () => {
			if (!y(g)) return;
			let t = y(g).scrollWidth - y(g).clientWidth;
			e === "left" && y(g).scrollLeft > 0 ? (y(g).scrollLeft = Math.max(0, y(g).scrollLeft - i), _ = requestAnimationFrame(a)) : e === "right" && y(g).scrollLeft < t ? (y(g).scrollLeft = Math.min(t, y(g).scrollLeft + i), _ = requestAnimationFrame(a)) : _ = null;
		};
		_ = requestAnimationFrame(a);
	}
	function F() {
		_ !== null && (cancelAnimationFrame(_), _ = null);
	}
	function re(e, t, n) {
		if (y(b)) return;
		P(d, e, !0), ae();
		let r = y(g)?.querySelectorAll(".gallery-item-wrapper")[e];
		if (r) {
			let e = r.getBoundingClientRect(), i = Math.min(120 / e.width, 120 / e.height);
			m = e.width * i / 2, h = e.height * i / 2, p = r.cloneNode(!0), p.style.cssText = `
                position: fixed;
                left: ${t - m}px;
                top: ${n - h}px;
                width: ${e.width}px;
                height: ${e.height}px;
                transform-origin: top left;
                transform: scale(${i});
                opacity: 0.75;
                pointer-events: none;
                z-index: 9999;
                border-radius: 6px;
            `, ne().overlayTarget.appendChild(p);
		}
		document.addEventListener("touchmove", I, { passive: !1 }), document.addEventListener("touchend", ie, { passive: !1 });
	}
	function I(e) {
		if (y(d) === -1 || e.touches.length !== 1) return;
		if (e.preventDefault(), y(b)) {
			F(), P(f, -1);
			return;
		}
		let t = e.touches[0];
		p && (p.style.left = `${t.clientX - m}px`, p.style.top = `${t.clientY - h}px`), p && (p.style.display = "none");
		let n = document.elementFromPoint(t.clientX, t.clientY);
		p && (p.style.display = "");
		let r = n?.closest(".gallery-item-wrapper");
		if (r && y(g)) {
			let e = y(g).querySelectorAll(".gallery-item-wrapper"), n = Array.from(e).indexOf(r);
			if (n !== -1) {
				let e = r.getBoundingClientRect();
				P(f, t.clientX < e.left + e.width / 2 ? n : n + 1, !0);
			}
		} else if (y(g)) {
			let e = y(g).querySelectorAll(".gallery-item-wrapper");
			if (e.length > 0) {
				let n = e[0].getBoundingClientRect(), r = e[e.length - 1].getBoundingClientRect();
				t.clientX <= n.left ? P(f, 0) : t.clientX >= r.right && P(f, y(v).length, !0);
			}
		}
		if (y(g)) {
			let e = y(g).getBoundingClientRect();
			t.clientX - e.left < 100 ? M("left", t.clientX) : e.right - t.clientX < 100 ? M("right", t.clientX) : F();
		}
	}
	function ie() {
		if (document.removeEventListener("touchmove", I), document.removeEventListener("touchend", ie), F(), y(b)) {
			ae(), P(d, -1), P(f, -1);
			return;
		}
		let e = y(f);
		if (y(d) !== -1 && e !== -1 && e !== y(d) && e !== y(d) + 1) {
			let t = y(d) < e ? e - 1 : e;
			G.reorderItems(y(d), t);
		}
		ae(), P(d, -1), P(f, -1);
	}
	function ae() {
		p &&= (p.remove(), null);
	}
	function oe(e) {
		if (!y(g)) return;
		let t = y(g).closest(".composer-scroll-region");
		Kt(y(g), e, t instanceof HTMLElement ? t : null) && e.preventDefault();
	}
	A(() => {
		let e = y(g);
		if (e) return e.addEventListener("wheel", oe, { passive: !1 }), () => e.removeEventListener("wheel", oe);
	});
	{
		let t = (e, t = c, r = c) => {
			var i = Rn();
			Ln(E(i), {
				get item() {
					return t();
				},
				get index() {
					return r();
				},
				onDelete: k,
				onDragStart: C,
				onDragOver: w,
				onDragEnd: T,
				onDrop: D,
				onTouchDragStart: re,
				get disabled() {
					return y(b);
				}
			}), a(i), x(() => n(i, 1, u(["gallery-item-wrapper", {
				"insert-bar-left": y(S) === r(),
				"insert-bar-right": y(S) === y(v).length && r() === y(v).length - 1
			}]), "svelte-1d262pa")), s(e, i);
		}, r = j(() => y(b) ? "sending" : void 0), o = j(() => y(i) !== -1);
		qt(e, {
			get items() {
				return y(v);
			},
			get class() {
				return y(r);
			},
			get dragging() {
				return y(o);
			},
			ondragover: O,
			ondrop: te,
			get element() {
				return y(g);
			},
			set element(e) {
				P(g, e, !0);
			},
			renderItem: t,
			$$slots: { renderItem: !0 }
		});
	}
	ee();
}
function Vn(e) {
	if (!e || !e.types) return !1;
	try {
		return Array.from(e.types).some((e) => e === "application/x-tiptap-node");
	} catch {
		return !1;
	}
}
function Hn(e) {
	if (!e) return !1;
	try {
		return Array.from(e.types).includes("Files") || e.files && e.files.length > 0;
	} catch {
		return !!(e.files && e.files.length > 0);
	}
}
function Un(e) {
	let t = e.__postStatus;
	return (typeof t == "function" ? t() : t)?.sending === !0;
}
function Wn(e) {
	return typeof e.__uploadFiles == "function";
}
function Gn(e) {
	let t = N(!1);
	function n(n) {
		if (Un(e) || !Wn(e)) {
			n.preventDefault(), P(t, !1), e.classList.remove("drag-over");
			return;
		}
		let r = n.dataTransfer, i = Vn(r);
		Hn(r) && !i ? (n.preventDefault(), y(t) || (P(t, !0), e.classList.add("drag-over"))) : y(t) && (P(t, !1), e.classList.remove("drag-over"));
	}
	function r(n) {
		y(t) && (P(t, !1), e.classList.remove("drag-over"));
	}
	async function i(n) {
		if (P(t, !1), e.classList.remove("drag-over"), Un(e) || !Wn(e)) {
			n.preventDefault();
			return;
		}
		let r = n.dataTransfer;
		if (!Vn(r) && r?.files && r.files.length > 0) {
			let t = e;
			typeof t.__uploadFiles == "function" && (n.preventDefault(), t.__uploadFiles(r.files));
		}
	}
	return e.addEventListener("dragover", n), e.addEventListener("dragleave", r), e.addEventListener("drop", i), { destroy() {
		e.removeEventListener("dragover", n), e.removeEventListener("dragleave", r), e.removeEventListener("drop", i);
	} };
}
function Kn(e, t) {
	let n = Gn(e);
	function r(n) {
		if (Un(e) || !Wn(e)) {
			n.preventDefault(), t.dragOver(!1);
			return;
		}
		let r = n.dataTransfer, i = Vn(r);
		Hn(r) && !i ? t.dragOver(!0) : t.dragOver(!1);
	}
	function i(e) {
		t.dragOver(!1);
	}
	function a(n) {
		t.dragOver(!1), (Un(e) || !Wn(e)) && n.preventDefault();
	}
	return e.addEventListener("dragover", r), e.addEventListener("dragleave", i), e.addEventListener("drop", a), { destroy() {
		n?.destroy?.(), e.removeEventListener("dragover", r), e.removeEventListener("dragleave", i), e.removeEventListener("drop", a);
	} };
}
function qn(e) {
	function t(t) {
		if (Un(e)) {
			t.preventDefault();
			return;
		}
		if (!t.clipboardData) return;
		let n = Ut(t.clipboardData);
		n.length !== 0 && (t.preventDefault(), Wn(e) && e.__uploadFiles?.(n));
	}
	return e.addEventListener("paste", t), { destroy() {
		e.removeEventListener("paste", t);
	} };
}
function Jn(e) {
	function t(e) {
		let t = e.target;
		if (t && (t.closest(".editor-image-button[data-dragging=\"true\"]") || t.closest(".custom-emoji-drag-target[data-dragging=\"true\"]"))) {
			let t = e.touches[0], n = Oe.querySelector(".tiptap-editor");
			if (n) {
				let r = n.getBoundingClientRect(), i = t.clientY < r.top + 120, a = t.clientY > r.bottom - 120;
				if (!i && !a) return e.preventDefault(), !1;
			}
		}
	}
	function n(e) {
		let t = Oe.querySelectorAll(".drop-zone-indicator");
		t.forEach((e) => {
			e.classList.remove("drop-zone-hover"), e.classList.add("drop-zone-fade-out");
		}), setTimeout(() => {
			t.forEach((e) => {
				e.parentNode && e.parentNode.removeChild(e);
			});
		}, 300);
	}
	return e.addEventListener("touchmove", t), e.addEventListener("touchend", n), { destroy() {
		e.removeEventListener("touchmove", t), e.removeEventListener("touchend", n);
	} };
}
function Yn(e, t = !0) {
	function n(n) {
		if (t && !n.defaultPrevented && (n.ctrlKey || n.metaKey) && (n.key === "Enter" || n.key === "NumpadEnter")) {
			let t = e, r = t.__currentEditor, i = typeof r == "function" ? r() : r;
			if (Mt(n, i?.view)) return;
			n.preventDefault();
			let a = t.__hasPostingCapability, o = typeof a == "function" ? a() : a, s = t.__hasStoredKey, c = typeof s == "function" ? s() : s, l = t.__postStatus, u = typeof l == "function" ? l() : l, d = i ? It(i) : "";
			!u?.sending && d.trim() && (o ?? c) && t.__submitPost?.();
		}
	}
	return e.addEventListener("keydown", n), { destroy() {
		e.removeEventListener("keydown", n);
	} };
}
function Xn(e) {
	let t = !1;
	return e?.descendants((e) => {
		if (t) return !1;
		xt(e.type.name) && (t = !0);
	}), t;
}
function Zn(e) {
	let { currentEditor: t, editorContainerEl: n, callbacks: r } = e, i = (e) => {
		let n = e.detail.plainText, i = t ? Xn(t.state?.doc) : !1;
		r.onContentUpdate?.(n, i);
	}, a = (e) => {
		let t = e;
		r.onImageFullscreenRequest?.(t.detail.src, t.detail.alt || "", t.detail.mediaId);
	}, o = (e) => {
		let n = e?.detail?.pos;
		if (n != null && t && t.view) {
			try {
				"ontouchstart" in window || navigator.maxTouchPoints > 0 || t.view.focus();
				let e = q.create(t.state.doc, n);
				t.view.dispatch(t.state.tr.setSelection(e).scrollIntoView());
			} catch (e) {
				console.warn("select-image-node handler failed:", e);
			}
			r.onSelectImageNode?.(n);
		}
	};
	return window.addEventListener("editor-content-changed", i), window.addEventListener("image-fullscreen-request", a), window.addEventListener("select-image-node", o), n && (n.addEventListener("image-fullscreen-request", a), n.addEventListener("select-image-node", o)), {
		handleContentUpdate: i,
		handleImageFullscreenRequest: a,
		handleSelectImageNode: o
	};
}
function Qn(e, t) {
	window.removeEventListener("editor-content-changed", e.handleContentUpdate), window.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), window.removeEventListener("select-image-node", e.handleSelectImageNode), t && (t.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), t.removeEventListener("select-image-node", e.handleSelectImageNode));
}
function $n() {
	return {
		sending: !0,
		success: !1,
		error: !1,
		message: "",
		completed: !1
	};
}
function er() {
	return {
		sending: !1,
		success: !0,
		error: !1,
		message: "postComponent.post_success",
		completed: !0
	};
}
function tr(e) {
	return {
		sending: !1,
		success: !1,
		error: !0,
		message: e || "postComponent.post_error",
		completed: !1
	};
}
function nr({ updatePostStatus: e, clearContentAfterSuccess: t, onPostSuccess: n }) {
	return {
		markSending: () => {
			e($n());
		},
		markSuccess: (r) => {
			e(er()), r?.preserveComposerContent || (t(), n?.(r));
		},
		markFailure: (t) => {
			e(tr(t));
		}
	};
}
async function rr(e) {
	let t = e.postManager.prepareImageBlurhashMap(e.currentEditor, e.imageOxMap, e.imageXMap);
	e.onStart();
	try {
		let n = e.pendingEmojiTags?.length ? await e.postManager.submitPost(e.pendingPost, t, e.pendingEmojiTags) : await e.postManager.submitPost(e.pendingPost, t);
		if (n.success) {
			e.onSuccess(n);
			return;
		}
		e.onFailure(n.error);
	} catch {
		e.onFailure();
	}
}
function ir(e) {
	return e.dimensions && e.dimensions.width > 0 && e.dimensions.height > 0 ? {
		width: e.dimensions.width,
		height: e.dimensions.height
	} : De(e.dim) || {};
}
function ar(e) {
	if (!e.mediaFreePlacement) return e.galleryItems.filter((e) => !e.isPlaceholder && e.type !== "audio").map((e) => {
		let t = ir({
			dim: e.dim,
			dimensions: e.dimensions
		});
		return {
			id: e.id,
			src: e.src,
			alt: e.alt,
			type: e.type,
			dim: e.dim,
			width: t.width,
			height: t.height
		};
	});
	let t = [];
	return e.currentEditor?.state.doc.descendants((e) => {
		if ((e.type.name === "image" || e.type.name === "video") && !e.attrs.isPlaceholder) {
			let n = ir({ dim: e.attrs.dim });
			t.push({
				id: e.attrs.id,
				src: e.attrs.src,
				alt: e.attrs.alt,
				type: e.type.name,
				dim: e.attrs.dim,
				width: n.width,
				height: n.height
			});
		}
	}), e.includeTemporaryGallery ? [...t, ...ar({
		...e,
		mediaFreePlacement: !1
	})] : t;
}
function or(e, t, n) {
	if (t) {
		let n = e.findIndex((e) => e.id === t);
		if (n >= 0) return n;
	}
	return n ? e.findIndex((e) => e.src === n) : -1;
}
function sr(e, t) {
	return e[t];
}
function cr(e) {
	let t = [];
	return e.state.doc.descendants((e, n) => {
		xt(e.type.name) && !e.attrs.isPlaceholder && t.push({
			node: e,
			pos: n
		});
	}), t;
}
function lr(e) {
	let t = cr(e.currentEditor);
	if (t.length === 0) return !1;
	t.forEach(({ node: t }) => {
		let n = t.attrs.src;
		n && e.addGalleryItem({
			id: e.createMediaItemId(),
			type: t.type.name,
			src: n,
			isPlaceholder: !1,
			blurhash: t.attrs.blurhash ?? void 0,
			ox: e.imageOxMap[n] ?? void 0,
			x: e.imageXMap[n] ?? void 0,
			dim: t.attrs.dim ?? void 0,
			size: typeof t.attrs.size == "number" ? t.attrs.size : void 0,
			alt: t.attrs.alt ?? void 0,
			uploadProtocol: t.attrs.uploadProtocol ?? void 0
		});
	});
	let n = e.currentEditor.state.tr;
	return [...t].reverse().forEach(({ node: e, pos: t }) => {
		n = n.delete(t, t + e.nodeSize);
	}), e.currentEditor.view.dispatch(n), !0;
}
function ur(e) {
	if (e.items.length === 0) return {
		imageOxMap: {},
		imageXMap: {},
		hadItems: !1,
		movedItemIds: []
	};
	let { schema: t } = e.currentEditor.state, n = e.currentEditor.state.tr, r = e.currentEditor.state.doc.content.size, i = {}, a = {}, o = [];
	e.items.forEach((e) => {
		if (e.isPlaceholder) return;
		let s = e.src;
		if (e.type === "image" && t.nodes.image) {
			let i = t.nodes.image.create({
				src: s,
				alt: e.alt ?? "Image",
				blurhash: e.blurhash ?? null,
				dim: e.dim ?? null,
				size: e.size ?? null,
				uploadProtocol: e.uploadProtocol ?? null,
				m: e.mimeType ?? null,
				ox: e.ox ?? null,
				x: e.x ?? null
			});
			n = n.insert(r, i), r += i.nodeSize, o.push(e.id);
		} else if (e.type === "video" && t.nodes.video) {
			let i = t.nodes.video.create({ src: s });
			n = n.insert(r, i), r += i.nodeSize, o.push(e.id);
		} else if (e.type === "audio" && t.nodes.audio) {
			let i = t.nodes.audio.create({
				src: s,
				size: e.size ?? null,
				uploadProtocol: e.uploadProtocol ?? null,
				m: e.mimeType ?? null,
				ox: e.ox ?? null,
				x: e.x ?? null
			});
			n = n.insert(r, i), r += i.nodeSize, o.push(e.id);
		} else return;
		e.ox && (i[s] = e.ox), e.x && (a[s] = e.x);
	}), e.currentEditor.view.dispatch(n);
	let s = !e.currentEditor.state.doc.eq(n.before);
	return {
		imageOxMap: s ? i : {},
		imageXMap: s ? a : {},
		hadItems: !0,
		movedItemIds: s ? o : []
	};
}
async function dr(e) {
	let { input: t, postHistoryRepositoryImpl: n = be, postMediaCacheRepositoryImpl: r = Yt } = e;
	await n.putPostedEvent(t);
	let i = _e(t.event).map((e) => e.url).filter(Boolean);
	i.length !== 0 && await r.linkEventIdByUrls({
		eventId: t.event.id,
		urls: i
	});
}
function fr(e) {
	let { placeholderText: t, editorContainerEl: n, hasStoredKey: r, hasPostingCapability: i, submitPost: a, onCustomEmojiSelect: o, getCustomEmojiItems: s, getProfileMentionItems: c, profileMentionSource: l, resolvePollQuote: u, enterKeyBehavior: d, hostOwnedLite: f, submitShortcuts: p, uploadFiles: m, eventCallbacks: h } = e;
	jt.value = t;
	let g = dt({
		isReactionMode: e.isReactionMode,
		onReactionImageUrls: e.onReactionImageUrls,
		getReactionInputMode: e.getReactionInputMode,
		isInputBlocked: e.isInputBlocked,
		isCompositionInputAllowed: e.isCompositionInputAllowed,
		compositionController: e.compositionController,
		placeholderText: t,
		onSubmitPost: a,
		onCustomEmojiSelect: o,
		getCustomEmojiItems: s,
		getProfileMentionItems: c,
		profileMentionSource: l,
		resolvePollQuote: u,
		enterKeyBehavior: d,
		hostOwnedLite: f,
		submitShortcuts: p,
		onCreate: (e) => {
			J.set(e);
		}
	}), _ = null, v = g.subscribe((e) => {
		_ = e;
	}), y = Zn({
		currentEditor: _,
		editorContainerEl: n,
		callbacks: h
	});
	return Lt(a), n && Object.assign(n, {
		__uploadFiles: m,
		__currentEditor: () => _,
		__hasStoredKey: () => r,
		__hasPostingCapability: () => i ?? r,
		__postStatus: () => Y.postStatus,
		__submitPost: a
	}), {
		editor: g,
		unsubscribe: v,
		handlers: y
	};
}
function pr(e) {
	let { unsubscribe: t, componentUnsubscribe: n, handlers: r, currentEditor: i, editorContainerEl: a, submitPost: o } = e;
	if (Qn(r, a), J.value === i && J.set(null), Rt(o), n(), t(), i && !i.isDestroyed && i.destroy(), a) {
		let e = a;
		delete e.__uploadFiles, delete e.__currentEditor, delete e.__hasStoredKey, delete e.__hasPostingCapability, delete e.__postStatus, delete e.__submitPost;
	}
}
function mr(e, t) {
	let n = e.view.dom;
	Te() && document.activeElement !== n ? e.commands.insertCustomEmoji(t) : e.chain().focus().insertCustomEmoji(t).run();
}
function hr() {
	throw Error("Host-owned Composer behavior is unavailable in the Full Web Component.");
}
var gr = hr, _r = hr;
function vr(e) {
	let { selection: t } = e;
	if (!t.empty) return null;
	let n = t.$from, r = n.parent;
	if (!r.isTextblock) return null;
	let i = n.start(), a = n.pos;
	for (let e of ft(r)) {
		let t = i + e.from, n = i + e.to;
		if (a > t && a <= n) return {
			from: t,
			to: n,
			hashtag: e.hashtag
		};
	}
	return null;
}
function yr(e) {
	if (!e || e.isDestroyed) return;
	let t = e.state.tr.setMeta(wt, !0).setMeta("addToHistory", !1);
	e.dispatch(t);
}
function $(e, t) {
	if (!e || e.isDestroyed) return;
	let { doc: n } = e.state;
	if (t.from < 0 || t.to > n.content.size || t.from >= t.to) return;
	let r = t.from > 0 ? n.textBetween(t.from - 1, t.from) : "", i = t.to < n.content.size ? n.textBetween(t.to, t.to + 1) : "", a = (e) => e === " " || e === "　", o = t.from, s = t.to;
	a(i) ? s += 1 : a(r) && --o, e.dispatch(e.state.tr.delete(o, s).scrollIntoView());
}
var br = o("<div class=\"hashtag-actions svelte-1l9ykoa\"><button type=\"button\"><span aria-hidden=\"true\"></span></button> <button type=\"button\" class=\"hashtag-action-button hashtag-delete-button svelte-1l9ykoa\"><span class=\"svg-icon hashtag-action-icon hashtag-delete-icon svelte-1l9ykoa\" aria-hidden=\"true\"></span></button></div>"), xr = {
	hash: "svelte-1l9ykoa",
	code: ".hashtag-pin-popover {z-index:96;outline:none;}.hashtag-actions.svelte-1l9ykoa {display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--border);border-radius:20px;background:var(--bg-input);box-shadow:0 2px 6px rgb(0 0 0 / 0.2);}.hashtag-action-button.svelte-1l9ykoa {display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:none;border-radius:50%;background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;}.hashtag-action-button.svelte-1l9ykoa:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}\n\n    @media (hover: hover) {.hashtag-action-button.svelte-1l9ykoa:hover {background:var(--btn-bg);}\n    }.hashtag-action-icon.svelte-1l9ykoa {width:22px;height:22px;}.hashtag-pin-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-6b6565705f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-pin-icon.pinned.svelte-1l9ykoa {--svg: var(--theme);mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-delete-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function Sr(r, o) {
	t(o, !0), l(r, xr);
	let c = () => te(ie, "$_", u), [u, d] = w(), f = O(o, "enabled", 3, !0), m = O(o, "disabled", 3, !1), h = ne().overlayTarget, g = N(null), v = j(() => y(g) ? Le.has(y(g).hashtag) : !1), b = j(() => f() && !m() && y(g) !== null);
	function C(e, t) {
		return e === t || !!e && !!t && e.from === t.from && e.to === t.to && e.hashtag === t.hashtag;
	}
	A(() => {
		let e = o.editor;
		if (!e || !f()) {
			P(g, null);
			return;
		}
		let t = () => {
			if (e.isDestroyed || !e.isEditable || !e.isFocused || e.view.composing) {
				P(g, null);
				return;
			}
			let t = vr(e.state);
			C(y(g), t) || P(g, t, !0);
		};
		return e.on("selectionUpdate", t), e.on("transaction", t), e.on("focus", t), e.on("blur", t), t(), () => {
			e.off("selectionUpdate", t), e.off("transaction", t), e.off("focus", t), e.off("blur", t);
		};
	});
	let T = j(() => {
		let e = y(g), t = o.editor;
		return !e || !t || t.isDestroyed ? null : {
			contextElement: t.view.dom,
			getBoundingClientRect() {
				let n = t.view;
				try {
					let t = n.coordsAtPos(e.from, 1), r = n.coordsAtPos(e.to, -1), i = t.top === r.top ? r.right : t.right;
					return new DOMRect(t.left, t.top, Math.max(0, i - t.left), t.bottom - t.top);
				} catch {
					return n.dom.getBoundingClientRect();
				}
			}
		};
	});
	function k() {
		let e = y(g);
		e && o.editor && !m() && (Le.toggle(e.hashtag), yr(o.editor.view));
	}
	function F() {
		let e = y(g);
		e && o.editor && !m() && $(o.editor.view, e);
	}
	function re(e) {
		e.preventDefault();
	}
	var I = D(), ae = S(I), oe = (t) => {
		var r = D(), o = S(r);
		i(o, () => Qe, (t, r) => {
			r(t, {
				get open() {
					return y(b);
				},
				children: (t, r) => {
					var o = D(), l = S(o);
					i(l, () => Ye, (t, r) => {
						r(t, {
							get to() {
								return h;
							},
							children: (t, r) => {
								var o = D(), l = S(o);
								i(l, () => Ze, (t, r) => {
									r(t, {
										class: "hashtag-pin-popover",
										get customAnchor() {
											return y(T);
										},
										side: "top",
										sideOffset: 6,
										collisionPadding: 4,
										trapFocus: !1,
										preventScroll: !1,
										onOpenAutoFocus: (e) => e.preventDefault(),
										onCloseAutoFocus: (e) => e.preventDefault(),
										onInteractOutside: (e) => e.preventDefault(),
										onEscapeKeydown: (e) => e.preventDefault(),
										children: (t, r) => {
											var i = br(), o = E(i);
											let l;
											var u = E(o);
											let d;
											a(o);
											var f = _(o, 2);
											a(i), x((e, t, r, i) => {
												l = n(o, 1, "hashtag-action-button hashtag-pin-toggle svelte-1l9ykoa", null, l, { pinned: y(v) }), M(o, "aria-pressed", y(v)), M(o, "aria-label", e), M(o, "title", t), d = n(u, 1, "svg-icon hashtag-action-icon hashtag-pin-icon svelte-1l9ykoa", null, d, { pinned: y(v) }), M(f, "aria-label", r), M(f, "title", i);
											}, [
												() => y(v) ? c()("hashtagPin.unpin", { values: { hashtag: y(g)?.hashtag ?? "" } }) : c()("hashtagPin.pin", { values: { hashtag: y(g)?.hashtag ?? "" } }),
												() => y(v) ? c()("hashtagPin.unpin_tooltip") : c()("hashtagPin.pin_tooltip"),
												() => c()("hashtagPin.delete", { values: { hashtag: y(g)?.hashtag ?? "" } }),
												() => c()("hashtagPin.delete_tooltip")
											]), e("pointerdown", o, re), e("mousedown", o, re), e("click", o, k), e("pointerdown", f, re), e("mousedown", f, re), e("click", f, F), s(t, i);
										},
										$$slots: { default: !0 }
									});
								}), s(t, o);
							},
							$$slots: { default: !0 }
						});
					}), s(t, o);
				},
				$$slots: { default: !0 }
			});
		}), s(t, r);
	};
	p(ae, (e) => {
		y(T) && e(oe);
	}), s(r, I), ee(), d();
}
d([
	"pointerdown",
	"mousedown",
	"click"
]);
var Cr = 200, wr;
function Tr(e, t, n) {
	return wr ??= new ye(U), wr.save(e, t, n);
}
var Er = new class {
	pending = !1;
	votePending = /* @__PURE__ */ new Set();
	lastVoteCreatedAt = /* @__PURE__ */ new Map();
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? Se,
			keyManager: e.keyManager ?? V,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => ue.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => le.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? H,
			getClientTag: e.getClientTag ?? (() => B(ke.clientTagEnabled)),
			now: e.now ?? Date.now,
			saveEvent: e.saveEvent ?? Tr
		};
	}
	async publish(e) {
		if (this.pending) return {
			success: !1,
			error: "poll_busy"
		};
		this.pending = !0;
		try {
			return await this.signAndPublish({
				publisher: e.publisher,
				isCurrent: e.isCurrent,
				invalidError: "poll_invalid",
				build: ({ pubkey: t, authorWriteRelays: n, createdAt: r, clientTag: i }) => tt({
					draft: e.draft,
					pubkey: t,
					relays: n,
					createdAt: r,
					clientTag: i
				}),
				onPublished: (e, t, n, r) => this.saveBestEffort(e, t.acceptedRelays?.length ? t.acceptedRelays : [...n], r)
			});
		} finally {
			this.pending = !1;
		}
	}
	async vote(e) {
		let t = e.vote.pollId;
		if (this.votePending.has(t)) return {
			success: !1,
			error: "poll_vote_busy"
		};
		this.votePending.add(t);
		try {
			let n = I.sanitizeExternalRelayUrls([...e.pollRelays], { limit: I.EXTERNAL_INPUT_RELAY_LIMIT });
			return await this.signAndPublish({
				publisher: e.publisher,
				isCurrent: e.isCurrent,
				invalidError: "poll_vote_invalid",
				additionalWriteRelays: n,
				build: ({ pubkey: n, createdAt: r, clientTag: i }) => {
					let a = `${n}:${t}`, o = this.lastVoteCreatedAt.get(a), s = ot({
						vote: e.vote,
						pubkey: n,
						clientTag: i,
						createdAt: o === void 0 ? r : Math.max(r, o + 1)
					});
					return s && at(this.lastVoteCreatedAt, a, s.created_at, Cr), s;
				}
			});
		} finally {
			this.votePending.delete(t);
		}
	}
	async signAndPublish(e) {
		try {
			let t = this.deps.authStateStore.value, n = t.pubkey;
			if (!t.isAuthenticated || t.type === "npub" || !n) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let r = () => oe(this.deps.authStateStore.value, t) && t.isAuthenticated && t.pubkey === n && e.isCurrent(), i = () => {
				if (!r()) throw Error("poll_stale");
			};
			i();
			let a = Object.freeze([...e.publisher.captureAuthorWriteRelays()]);
			if (a.length === 0) return {
				success: !1,
				error: "no_write_relays"
			};
			let o = e.build({
				pubkey: n,
				authorWriteRelays: a,
				createdAt: Math.floor(this.deps.now() / 1e3),
				clientTag: this.deps.getClientTag()
			});
			if (!o) return {
				success: !1,
				error: e.invalidError
			};
			let s = z({
				auth: t,
				pubkey: n,
				isActive: r,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => L(this.deps.authStateStore, e, t),
					getSecretKey: (e) => de(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), c = s instanceof Promise ? await s : s;
			if (i(), !c.ok) throw Error("nostr_sign_event_not_supported");
			let l = Ke(o), u = await c.signer.signEvent(l.signerTemplate);
			i();
			let d = Ge(l.expectedTemplate, u, n);
			i();
			let f = await e.publisher.publishSignedEvent({
				event: d,
				sessionPubkey: n,
				authorWriteRelaySnapshot: a,
				isCurrent: r,
				...e.additionalWriteRelays?.length ? { additionalWriteRelays: e.additionalWriteRelays } : {}
			});
			return f.success ? (e.onPublished?.(d, f, a, r), {
				...f,
				eventId: d.id,
				event: d
			}) : f;
		} catch (e) {
			let t = ae(e);
			return t ? {
				success: !1,
				error: t
			} : {
				success: !1,
				error: e instanceof Error && ["poll_stale", "nostr_sign_event_not_supported"].includes(e.message) ? e.message : "post_error"
			};
		}
	}
	saveBestEffort(e, t, n) {
		if (n()) try {
			Promise.resolve(this.deps.saveEvent(e, t, n)).catch(() => void 0);
		} catch {}
	}
}(), Dr = o("<div class=\"editor-account-placeholder svelte-15ticnd\" aria-hidden=\"true\"><!></div>"), Or = o("<!> <!>", 1), kr = o("<div class=\"plane-icon svg-icon svelte-15ticnd\"></div>"), Ar = o("<div class=\"editor-submit-button-container svelte-15ticnd\"><!></div>"), jr = o("<input type=\"file\" style=\"display: none;\" class=\"svelte-15ticnd\"/>"), Mr = o("<div class=\"upload-error svelte-15ticnd\"> </div>"), Nr = o("<div class=\"svelte-15ticnd\"> </div>"), Pr = o("<div data-post-editor-root=\"\"><div role=\"textbox\" tabindex=\"-1\"><!> <!> <!></div> <!> <!> <!></div> <!> <!> <!>", 1), Fr = {
	hash: "svelte-15ticnd",
	code: ".editor-profile-mention {color:var(--accent-color, currentColor);font-weight:600;overflow-wrap:anywhere;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {width:100%;flex:1 1 auto;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content {display:flex;flex-direction:column;}.post-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {min-height:0;}.editor-content,\n  .tiptap-editor {height:100%;}.post-container.svelte-15ticnd {max-width:800px;align-items:stretch;overflow:visible;--post-editor-block-padding: 10px;--post-editor-line-height: 30px;--post-editor-submit-button-size: 40px;--post-editor-submit-button-inline-inset: 14px;}.upload-error.svelte-15ticnd {color:#c62828;font-size:0.9rem;margin-bottom:10px;width:100%;text-align:left;}.editor-container.svelte-15ticnd {min-height:var(--post-editor-min-height, 92px);height:var(--post-editor-target-height, auto);max-height:var(--post-editor-target-height, auto);position:relative;cursor:text;outline:none;background:var(--surface-editor);-webkit-tap-highlight-color:transparent;overflow:hidden;}.post-container.editor-auto-grow.svelte-15ticnd,\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {flex:0 0 auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {height:auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd) {min-height:0;max-height:none;}.post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {min-height:calc(\n      var(--post-editor-auto-grow-min-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );max-height:calc(\n      var(--post-editor-auto-grow-max-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );}.editor-account-placeholder {position:absolute;top:11px;left:14px;z-index:3;width:28px;height:28px;pointer-events:none;user-select:none;-webkit-user-select:none;}.editor-account-placeholder-avatar {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.editor-account-placeholder-image,\n  .editor-account-placeholder-fallback {display:block;width:100%;height:100%;border-radius:50%;}.editor-account-placeholder-image {opacity:0.5;object-fit:cover;}.editor-account-placeholder-fallback[data-loading=\"true\"] {visibility:hidden;\n    animation: none;}.editor-container.account-avatar-placeholder.svelte-15ticnd\n    p.is-editor-empty:first-child::before {padding-left:38px;}.editor-container.sending.svelte-15ticnd {background:color-mix(\n      in srgb,\n      var(--surface-editor) 82%,\n      var(--surface-button) 18%\n    );cursor:not-allowed;}.editor-container.sending.svelte-15ticnd .tiptap-editor {cursor:not-allowed;opacity:0.72;}.editor-container.editor-submit-enabled.sending.svelte-15ticnd .tiptap-editor {pointer-events:none;}.editor-container.sending.svelte-15ticnd .editor-image-button,\n  .editor-container.sending.svelte-15ticnd .custom-emoji-drag-target,\n  .editor-container.sending.svelte-15ticnd .media-delete-btn {pointer-events:none;}.editor-container.editor-submit-enabled.svelte-15ticnd .tiptap-editor {padding-inline-end:calc(var(--post-editor-submit-button-inline-inset) + var(--post-editor-submit-button-size));}.editor-submit-button-container.svelte-15ticnd {position:absolute;inset-inline-end:var(--post-editor-submit-button-inline-inset);bottom:var(--post-editor-block-padding);z-index:4;}.post-container.editor-auto-grow.svelte-15ticnd .editor-submit-button-container:where(.svelte-15ticnd) {bottom:calc(\n      var(--post-editor-block-padding) +\n        (var(--post-editor-line-height) - var(--post-editor-submit-button-size)) /\n        2\n    );}.editor-submit-button {width:var(--post-editor-submit-button-size);height:var(--post-editor-submit-button-size);flex:0 0 var(--post-editor-submit-button-size);}button.editor-submit-button .plane-icon.svg-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-70617065722d706c616e652d736f6c69642d66756c6c2e737667);margin-inline-end:1px;margin-top:1px;}.editor-container.drag-over.svelte-15ticnd {border:3px dashed var(--theme);}\n\n  /* 画像・アンケートカードのドラッグ中は行間のバーで位置を示すため、テキスト用のドロップカーソルを隠す */.block-node-dragging > .tiptap-dropcursor {display:none !important;}\n\n  /* ギャラリーモード時はドロップカーソル（差し込み位置バー）を常に非表示 */.editor-container.gallery-mode.svelte-15ticnd .tiptap-dropcursor {display:none !important;}\n\n  /* Tiptapエディターのスタイル */.tiptap-editor {display:block;padding:var(--post-editor-block-padding);font-family:inherit;font-size:1.25rem;line-height:var(--post-editor-line-height);outline:none;overflow-y:auto;overflow-x:hidden;scroll-padding-bottom:16px;scroll-behavior:auto;will-change:scroll-position;transform:translateZ(0);-webkit-tap-highlight-color:transparent;.editor-paragraph {margin:0;padding:0;color:var(--text);position:relative;z-index:2;word-break:normal;overflow-wrap:anywhere;line-break:loose;white-space:break-spaces;}.hashtag {color:var(--hashtag-text);font-weight:600;background:var(--hashtag-bg);padding:2px 4px;border-radius:4px;word-break:break-all;}\n\n    /* 下辺の角丸を消し、固定中の下線を端までまっすぐにする */.hashtag.pinned {box-shadow:inset 0 -2px 0 var(--theme);border-end-start-radius:0;border-end-end-radius:0;}\n\n    /* 入力中のサジェスト装飾で分割された span を1つのハッシュタグとしてつなげる */.hashtag.hashtag-split-head {padding-inline-end:0;border-start-end-radius:0;border-end-end-radius:0;}.hashtag.hashtag-split-tail {padding-inline-start:0;border-start-start-radius:0;border-end-start-radius:0;}.preview-link {color:var(--link);word-break:break-all;}.preview-link:visited {color:var(--link-visited);}p.is-editor-empty:first-child::before {color:var(--text);content:attr(data-placeholder);float:left;height:0;pointer-events:none;opacity:0.6;}.toolbar-caret {display:inline-block;width:0;height:1.5em;margin-left:-1px;border-left:2px solid var(--text);vertical-align:-0.25em;pointer-events:none;\n      animation: svelte-15ticnd-toolbar-caret-blink 1s steps(1) infinite;}}\n\n  @keyframes svelte-15ticnd-toolbar-caret-blink {\n    0%,\n    49% {\n      opacity: 1;\n    }\n    50%,\n    100% {\n      opacity: 0;\n    }\n  }\n\n  /* ドロップゾーンのフェードアウトアニメーション（改善版） */.drop-zone-fade-out {\n    animation: svelte-15ticnd-dropZoneFadeOut 0.3s ease-out forwards;}\n\n  @keyframes svelte-15ticnd-dropZoneFadeOut {\n    from {\n      opacity: 0.9;\n      transform: scale(1);\n    }\n    to {\n      opacity: 0;\n      transform: scale(0.8);\n    }\n  }\n\n  /* タッチデバイス用の追加スタイル */\n  @media (hover: none) and (pointer: coarse) {.editor-container.svelte-15ticnd {-webkit-tap-highlight-color:transparent;will-change:scroll-position;}\n\n    /* ドラッグ中の視覚フィードバック強化 */.editor-image-button[data-dragging=\"true\"] {z-index:1;}.tiptap-editor {-webkit-user-select:text;user-select:text;-webkit-transform:translateZ(0);transform:translateZ(0);backface-visibility:hidden;}\n  }\n\n  /* ProseMirror のギャップカーソルの色を上書き（Light / Dark 対応） */.tiptap-editor .ProseMirror-gapcursor:after,\n  .tiptap-editor .ProseMirror-gapcursor:before {border-top-color:light-dark(black, white);}"
};
function Ir(i, o) {
	t(o, !0), l(i, Fr);
	let c = () => te(ie, "$_", u), [u, d] = w(), D = O(o, "hasPostingCapability", 19, () => o.hasStoredKey), re = O(o, "isSwitchingAccount", 3, !1), I = O(o, "profilePending", 3, !1), ae = O(o, "availableComposerHeight", 3, 152), se = O(o, "minEditorHeight", 3, 152);
	O(o, "hostCustomEmojiItems", 19, () => []);
	let ce = j(() => !0), L = j(() => !0), z = j(() => Y.isUploading), B = j(() => Y.canPost), V = j(() => !1), de = N(null), H = N(null), U = N(null), pe = N(!1), me = N(!1), he = N(void 0), W = N(void 0), ge = !1, _e = N(m({})), ve = N(m({})), ye = j(() => Ne.value), xe = j(() => !y(ye) || !!X.value), Ce = N(0), Te = j(() => (y(Ce), De?.getInputMode() ?? "singleValue")), De = En({
		getEditor: () => J.value,
		getAuth: () => Se.value,
		getRuntime: () => o.rxNostr,
		getEnvironment: ne,
		isFreePlacement: () => Ne.value,
		getItems: () => G.getItems(),
		addItem: (e) => G.addItem(e),
		removeItem: (e) => G.removeItem(e),
		removePlaceholderSize: (e) => je.update((t) => {
			let n = { ...t };
			return delete n[e], n;
		}),
		restoreItems: (e, t) => {
			y(ot)?.editor === e && !y(ot).isCurrent() && (P(ot, null), y(W)?.cancelActiveNip65Operations(), Y.isSubmitPending = !1, Y.postStatus.sending && Ft());
			let n = ur({
				currentEditor: e,
				items: t
			});
			return Object.assign(y(_e), n.imageOxMap), Object.assign(y(ve), n.imageXMap), n.movedItemIds;
		},
		onChange: () => {
			P(Ce, y(Ce) + 1);
		},
		onUploadEnd: () => On(Y, !1, "")
	});
	function Oe(e) {
		return y(Ce), rt(e.state.doc, De?.getContext() ?? !1);
	}
	function ke(e) {
		return !ct(e) && !e.view.composing;
	}
	function Pe(e) {
		return !!Oe(e).value && (ke(e) || nt(e.state.doc));
	}
	A(() => {
		Se.value, o.rxNostr, J.value, X.value, T(() => De?.sync());
	}), A(() => {
		Fe.value && T(() => De?.abortUpload());
	});
	let K = j(() => Y.postStatus), ze = j(() => Y.uploadErrorMessage), Be = j(() => vn.value), Ve = j(() => gn.value), He = j(() => fn.value), Ue = N(!0), We = !1, Ge = j(() => o.hasStoredKey && !re() && y(Ve) && !y(He) && y(Ue)), Ke = null, Ye = null, Ze = null, Qe = null, $e = N(m(152)), et = j(() => !1), tt = j(() => y(et) ? `--post-editor-auto-grow-min-lines: ${o.hostOwnedConfig.editorMinLines}lh; --post-editor-auto-grow-max-lines: ${o.hostOwnedConfig.editorMaxLines}lh;` : `--post-editor-min-height: ${se()}px; --post-editor-target-height: ${y($e)}px;`), it = j(() => X.value && y(Te) === "uploadedShortcode" ? c()("reaction.shortcode_hint") : c()("postComponent.enter_your_text") || "テキストを入力してください");
	A(() => {
		at(y(H), G.hasNonPlaceholderItems());
	});
	function at(e, t) {
		let n = X.value && e ? Oe(e).value : null;
		zt(e, t, X.value ? !!(e && Pe(e)) : void 0, n?.type === "text" && n.text === "+" ? "favorite" : "plane");
	}
	let ot = N(null);
	A(() => {
		let e = y(ot);
		e && !e.isCurrent() && (P(ot, null), T(() => {
			y(W)?.cancelActiveNip65Operations(), J.value === e.editor && (Y.isSubmitPending = !1, Y.postStatus.sending && Ft());
		}));
	});
	function q() {
		return y(K).sending || y(pe);
	}
	A(() => {
		y(H), Ot(y(it));
	}), A(() => {});
	function lt() {
		if (y(et)) return;
		let e = se();
		if (!Ke || !Ye) {
			P($e, e, !0);
			return;
		}
		let t = Array.from(Ke.children).reduce((e, t) => t === Ye ? e : e + un(t), 0), n = _n({
			availableComposerHeight: ae(),
			nonEditorHeight: t,
			minHeight: e
		});
		y($e) !== n && P($e, n, !0);
	}
	function ut(e) {
		q() ? e.preventDefault() : e.target instanceof HTMLElement && y(H) && (Ee(e.target) || y(H).commands.focus("end"));
	}
	function dt(e) {
		!y(H) || e.currentTarget !== e.target || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), y(H).commands.focus("end"));
	}
	function ft(e) {
		q() && (!y(U)?.isCompositionInputAllowed() || !e.isComposing && e.keyCode !== 229) && (e.preventDefault(), e.stopPropagation());
	}
	function mt(e) {
		let t = y(U)?.isCompositionInputAllowed() && e instanceof InputEvent && (e.isComposing || e.inputType === "insertCompositionText" || e.inputType === "insertFromComposition");
		q() && !t && (e.preventDefault(), e.stopPropagation());
	}
	function bt(e) {
		e.preventDefault();
	}
	function xt(e) {
		let t = y(H)?.view.dom;
		y(V) && t && e.relatedTarget === t && t.focus({ preventScroll: !0 });
	}
	let St = j(() => Q.value), Ct = j(() => y(St).showSecretKeyDialog), wt = j(() => y(St).showImageFullscreen), Dt = j(() => y(St).fullscreenMediaId), jt = j(() => y(St).fullscreenImageSrc), Mt = j(() => y(St).fullscreenImageAlt), It = j(() => y(St).showFloatingMessage), Lt = j(() => y(St).floatingMessageX), Rt = j(() => y(St).floatingMessageY), Bt = j(() => y(St).floatingMessageText);
	A(() => {
		o.rxNostr && (y(W) ? y(W).setRxNostr(o.rxNostr) : P(W, new Tn(o.rxNostr, {
			getNip46SignerForSessionFn: (e) => ue.getSignerForSession(e),
			getParentClientSignerFn: () => le.getSigner(),
			channelContextState: en,
			replyQuoteState: mn,
			replyQuoteService: new cn(),
			clearReplyQuoteFn: on,
			savePostHistoryFn: (e) => dr({
				input: e,
				postHistoryRepositoryImpl: be
			}),
			notificationPort: o.notificationPort,
			storeSignedEventsFn: (e, t) => o.storeSignedEventsFn?.(e, t)
		}), !0));
	});
	let Vt = An({
		getCurrentEditor: () => y(H),
		getFileInput: () => y(he),
		getImageOxMap: () => y(_e),
		getImageXMap: () => y(ve),
		getUploadFailedText: (e) => c()(e),
		updateUploadState: (e, t) => {
			On(Y, e, t);
		},
		setUploadErrorMessage: (e) => {
			Y.uploadErrorMessage = e;
		},
		uploadFiles: async (e) => {
			if (q() || Y.isSubmitPending || Y.isUploading) return null;
			{
				let t = X.value;
				if (t && (e.files.length !== 1 || !e.files[0].type.startsWith("image/") && !gt(e.files[0]))) return Y.uploadErrorMessage = c()("postComponent.reactionUnsupportedImage"), null;
				let n = t ? De?.beginUpload() : void 0;
				if (t && !n) return null;
				n && Fe.reset(), On(Y, !0, "");
				try {
					let t = o.normalUploadFiles ?? (await import("./normalUploadHelper-B2PfWh94.js")).uploadFiles;
					return n && (!n.isCurrent() || n.signal.aborted) ? null : await t({
						...e,
						...n ? { reactionUpload: n } : {}
					});
				} finally {
					n ? (n.isCurrent() && On(Y, !1), De?.endUpload(n)) : On(Y, !1);
				}
			}
			if (!o.hostOwnedConfig?.uploadMedia) return On(Y, !1, c()("postComponent.media_not_supported")), null;
			On(Y, !0, "");
			let t = _r({
				uploadMedia: o.hostOwnedConfig.uploadMedia,
				signal: o.hostOwnedConfig.signal
			});
			try {
				return await Zt({
					...e,
					showUploadError: (e, t) => Qt(e, t, {
						updateUploadState: (e, t) => {
							On(Y, e, t);
						},
						setUploadErrorMessage: (e) => {
							Y.uploadErrorMessage = e;
						},
						keepUploading: !0
					}),
					setUploadErrorMessage: (e) => {
						Y.uploadErrorMessage = e;
					},
					devMode: !1,
					dependencies: gr(t.fileUploadManager),
					prepareFiles: t.prepareFiles,
					uploadPreparedFiles: t.uploadPreparedFiles,
					fileUploadManager: t.fileUploadManager,
					fileUploadManagerInstance: new t.fileUploadManager(),
					deferUploadStateClear: !0,
					isUploadAborted: () => !!o.hostOwnedConfig.signal.aborted
				});
			} finally {
				On(Y, !1);
			}
		}
	});
	function Ht() {
		let e = !!(y(H)?.view.composing && $t());
		e && y(H)?.view.dom.blur(), Un(), e ? y(U)?.retire() : y(U)?.markStale();
	}
	let Ut = nr({
		updatePostStatus: At,
		clearContentAfterSuccess: Ht,
		onPostSuccess: (e) => {
			e?.event?.kind === 7 ? o.onReactionResult?.(e) : o.onPostSuccess?.(e);
		}
	});
	k(() => {
		De?.dispose(), ge = !0, P(zn, null), rn("ownership"), y(W)?.cancelActiveNip65Operations();
	});
	function Wt(e) {
		y(U)?.markFailure(), Ut.markFailure(e);
	}
	A(() => {
		y(et) || (ae(), se(), y(xe), y(ze), y(H), y(xe) && G.items.length, typeof window > "u" ? P($e, 152, !0) : T(() => lt()));
	});
	let Kt = null, qt = /* @__PURE__ */ new Set();
	function Jt() {
		if (!Kt || !Ke) return;
		let e = /* @__PURE__ */ new Set();
		for (let t of Array.from(Ke.children)) t !== Ye && (e.add(t), qt.has(t) || (Kt.observe(t), qt.add(t)));
		for (let t of Array.from(qt)) e.has(t) || (Kt.unobserve?.(t), qt.delete(t));
	}
	A(() => {
		if (y(et) || !Ke || typeof ResizeObserver > "u") return;
		let e = null, t = () => {
			e === null && (e = window.requestAnimationFrame(() => {
				e = null, lt();
			}));
		}, n = new ResizeObserver(t);
		return Kt = n, t(), n.observe(Ke), T(() => Jt()), () => {
			Kt === n && (Kt = null), qt.clear(), n.disconnect(), e !== null && window.cancelAnimationFrame(e);
		};
	}), A(() => {
		y(et) || (y(xe), y(xe) && G.items.length, y(ze), y(ce), T(() => Jt()));
	}), C(() => {
		P(pe, !1), P(U, new yn((e) => {
			P(pe, e === "stale");
		}), !0), Ze = fr({
			isReactionMode: () => X.value !== null,
			onReactionImageUrls: (e) => {
				q() || Y.isSubmitPending || Y.isUploading || De?.addImageUrls(e);
			},
			getReactionInputMode: () => De?.getInputMode() ?? "singleValue",
			isInputBlocked: q,
			isCompositionInputAllowed: () => !!y(U)?.isCompositionInputAllowed(),
			compositionController: y(U) ?? void 0,
			placeholderText: y(it),
			editorContainerEl: Ye,
			currentEditor: y(H),
			hasStoredKey: o.hasStoredKey,
			hasPostingCapability: D(),
			submitPost: Vn,
			onCustomEmojiSelect: o.onCustomEmojiSelect,
			getCustomEmojiItems: void 0,
			getProfileMentionItems: o.getProfileMentionItems,
			profileMentionSource: o.profileMentionSource,
			resolvePollQuote: o.resolvePollQuote,
			enterKeyBehavior: void 0,
			hostOwnedLite: !1,
			submitShortcuts: void 0,
			uploadFiles: y(ce) ? (e) => {
				q() || Vt.performUpload(e);
			} : void 0,
			eventCallbacks: {
				onContentUpdate: (e, t) => {
					Pt(e, t), o.onEditorContentUpdate?.();
				},
				onImageFullscreenRequest: (e, t, n) => {
					Q.showImageFullscreen(e, t, n || "");
				},
				onSelectImageNode: (e) => {}
			}
		}), P(de, Ze.editor, !0);
		let e = null, t = (e) => {
			let t = e.isEmpty, n = !We || y(Ue) !== t;
			P(Ue, t, !0), We = !0, n && o.onEditorEmptyChange?.(t);
		}, n = (e) => {
			at(e, G.hasNonPlaceholderItems());
		}, r = ({ editor: e }) => {
			t(e), n(e);
		};
		Qe = y(de).subscribe((i) => {
			i !== null && i === e ? P(H, i, !0) : (e && e.off("transaction", r), e = i, P(H, i, !0), i ? (y(U)?.attach(i), t(i), n(i)) : (y(U)?.detach(), zt(null, !1)), i?.on("transaction", r), J.set(i));
		});
		let i = (e) => {
			let { src: t, alt: n, mediaId: r } = e.detail;
			Q.showImageFullscreen(t, n, r || "");
		};
		return window.addEventListener("image-fullscreen-request", i), () => {
			De?.dispose(), y(U)?.destroy(), P(U, null), P(pe, !1), zt(null, !1), J.value === y(H) && (Y.isSubmitPending = !1, Q.hideSecretKeyDialog()), window.removeEventListener("image-fullscreen-request", i), Ze && (e && e.off("transaction", r), pr({
				unsubscribe: Ze.unsubscribe,
				componentUnsubscribe: Qe ?? (() => {}),
				handlers: Ze.handlers,
				currentEditor: y(H),
				editorContainerEl: Ye,
				submitPost: Vn
			}), Qe = null);
		};
	});
	let Yt = Vt.handleFileSelect;
	async function Xt(e) {
		return q() ? null : await Vt.performUpload(e);
	}
	function tn() {
		y(H)?.commands.focus();
	}
	function nn() {
		y(H)?.commands.blur();
	}
	function an(e) {
		if (!y(H) || !e || q()) return;
		let t = y(H), n = e.split("\n").map((e) => ({
			type: "paragraph",
			content: e ? [{
				type: "text",
				text: e
			}] : void 0
		}));
		t.commands.setContent({
			type: "doc",
			content: n
		}), t.commands.focus("end");
	}
	function dn(e) {
		if (!y(H) || !e || q()) return !1;
		let t = e.split("\n").map((e) => ({
			type: "paragraph",
			content: e ? [{
				type: "text",
				text: e
			}] : void 0
		}));
		return y(H).isEmpty ? y(H).commands.setContent({
			type: "doc",
			content: t
		}) : y(H).chain().focus("end").insertContent([{ type: "paragraph" }, ...t]).run(), y(H).commands.focus("end"), !0;
	}
	function bn(e) {
		if (!y(H) || !e || q()) return;
		let t = ln(e);
		y(H).commands.setContent(t || "<p></p>"), y(H).commands.focus("end");
	}
	function xn() {
		return y(H) ? y(H).getHTML() : "";
	}
	function Sn(e) {
		if (!y(H) || e.length === 0 || q()) return;
		let { schema: t } = y(H).state, n = y(H).state.tr, r = y(H).state.doc.content.size;
		e.forEach((e) => {
			if (e.isPlaceholder) return;
			let i = e.src;
			if (e.type === "image" && t.nodes.image) {
				let a = t.nodes.image.create({
					src: i,
					alt: e.alt ?? "Image",
					blurhash: e.blurhash ?? null,
					dim: e.dim ?? null,
					size: e.size ?? null,
					uploadProtocol: e.uploadProtocol ?? null
				});
				n = n.insert(r, a), r += a.nodeSize, e.ox && P(_e, {
					...y(_e),
					[i]: e.ox
				}, !0), e.x && P(ve, {
					...y(ve),
					[i]: e.x
				}, !0);
			} else if (e.type === "video" && t.nodes.video) {
				let e = t.nodes.video.create({ src: i });
				n = n.insert(r, e), r += e.nodeSize;
			} else if (e.type === "audio" && t.nodes.audio) {
				let a = t.nodes.audio.create({
					src: i,
					size: e.size ?? null,
					uploadProtocol: e.uploadProtocol ?? null,
					m: e.mimeType ?? null
				});
				n = n.insert(r, a), r += a.nodeSize;
			}
		}), y(H).view.dispatch(n), y(H).commands.focus("end");
	}
	function Cn(e) {
		if (!y(H) || q()) return !1;
		let t = y(H).state.doc;
		return mr(y(H), e), !t.eq(y(H).state.doc);
	}
	function wn(e) {
		return !(!y(H) || X.value || q() || !Nt(y(H), e));
	}
	function Dn() {
		y(H) && (Gt(y(H).view.dom) || vt(y(H)));
	}
	function kn(e) {
		if (!y(H) || q()) return;
		Dn();
		let { state: t, view: n } = y(H), r = e < 0 ? t.selection.from : t.selection.to, i = Math.max(0, Math.min(t.doc.content.size, r + e));
		if (i === r) return;
		let a = kt.near(t.doc.resolve(i), e);
		n.dispatch(t.tr.setSelection(a).scrollIntoView().setMeta("addToHistory", !1));
	}
	function Z() {
		kn(-1);
	}
	function jn() {
		kn(1);
	}
	function Mn() {
		if (!y(H) || q()) return;
		Dn();
		let { state: e, view: t } = y(H), { selection: n } = e;
		if (!n.empty) {
			y(H).commands.deleteSelection();
			return;
		}
		let r = n.$from.nodeBefore;
		if (r) {
			let i = r.isText ? Array.from(r.text ?? "").at(-1)?.length ?? 0 : r.nodeSize;
			i > 0 && t.dispatch(e.tr.delete(n.from - i, n.from).scrollIntoView());
		} else y(H).commands.first(({ commands: e }) => [() => e.joinBackward(), () => e.selectNodeBackward()]);
	}
	async function Nn(e) {
		let t = y(W);
		if (!t || !Rn()) return {
			success: !1,
			error: "nostr_not_ready"
		};
		let n = y(H);
		if (!n || n.isDestroyed || q() || X.value) return {
			success: !1,
			error: "nostr_not_ready"
		};
		let r = Se.value, i = await Er.publish({
			draft: e,
			publisher: t,
			isCurrent: () => !ge && y(W) === t && oe(Se.value, r)
		});
		if (!i.success || !i.event) return i;
		let a = F.neventEncode({
			id: i.event.id,
			relays: (i.acceptedRelays ?? []).slice(0, 3),
			author: i.event.pubkey,
			kind: i.event.kind
		});
		if (n && !n.isDestroyed && y(H) === n && !q()) {
			let e = `nostr:${a}`, t = st(i.event, e);
			t && yt(n, t) || Fn(n, e);
		}
		return i;
	}
	async function Pn(e) {
		let t = y(W);
		if (!t || re() || !D()) return {
			success: !1,
			error: "nostr_not_ready"
		};
		let n = Se.value;
		return Er.vote({
			vote: {
				pollId: e.pollId,
				pollType: e.pollType,
				optionIds: e.optionIds,
				responses: e.responses,
				endsAt: e.endsAt
			},
			pollRelays: e.relays,
			publisher: t,
			isCurrent: () => !ge && y(W) === t && oe(Se.value, n)
		});
	}
	function Fn(e, t) {
		let { state: n } = e, { from: r, to: i } = n.selection, a = r > 1 ? n.doc.textBetween(r - 1, r, "\n", "\n") : "", o = i < n.doc.content.size - 1 ? n.doc.textBetween(i, i + 1, "\n", "\n") : "", s = a && !/\s/.test(a) ? " " : "", c = o && /\s/.test(o) ? "" : " ";
		e.chain().focus().insertContentAt({
			from: r,
			to: i
		}, `${s}${t}${c}`).scrollIntoView().run();
	}
	function In() {
		y(H) && !q() && (Dn(), y(H).commands.keyboardShortcut("Enter"));
	}
	function Ln() {
		return Rn() && (X.value && y(H) ? Pe(y(H)) : Et(y(H), G.hasNonPlaceholderItems())) && !Y.isSubmitPending && !y(Ct);
	}
	function Rn() {
		return !!y(H) && !!y(W) && !re() && !y(K).sending && !Y.isUploading && !y(K).completed && D();
	}
	let zn = N(null);
	async function Vn(e) {
		if (!y(H) || !Ln() || !y(W)) return;
		let t = y(H), n = X.value;
		if (n) {
			let e = Oe(t).value;
			if (!e) return;
			let r = o.rxNostr, i = Se.value, a = () => !ge && J.value === t && o.rxNostr === r && oe(Se.value, i) && X.value === n, s = {
				editor: t,
				isCurrent: a
			};
			P(ot, s);
			let c = !1;
			Y.isSubmitPending = !0, Ut.markSending();
			try {
				let t = await pn.react({
					target: n.event,
					relayHints: n.relayHints,
					value: e,
					publisher: y(W),
					isCurrent: a
				});
				if (!a()) return;
				c = !0, t.success ? (rn("success"), Ut.markSuccess(t)) : Wt(R(t.error) ? t.error : "reaction.failed");
			} finally {
				y(ot) === s && (c || a()) && (P(ot, null), !ge && J.value === t && (Y.isSubmitPending = !1));
			}
		} else {
			Y.isSubmitPending = !0;
			try {
				if (t.isDestroyed || J.value !== t || !Rn()) return;
				let e = y(W).preparePostPayload(t);
				if (ht(t.state.doc), fe(e.content)) {
					Q.showSecretKeyDialog(e.content, e.emojiTags), Y.isSubmitPending = !1;
					return;
				}
				t.view.composing && y(U)?.startSession(_t.getState(t.state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await y(W).performPostSubmission(t, e, y(_e), y(ve), () => {
					ge || (Ut.markSending(), Y.isSubmitPending = !1);
				}, (e) => {
					ge || Ut.markSuccess(e);
				}, (e) => {
					ge || Wt(e);
				});
			} finally {
				!ge && J.value === t && (Y.isSubmitPending = !1);
			}
		}
	}
	function Hn() {
		rn("reset"), y(H) && (y(W) ? y(W).resetPostContent(y(H)) : y(H).chain().clearContent().run());
	}
	function Un() {
		if (rn("success"), y(W) && y(H)) y(W).clearContentAfterSuccess(y(H));
		else if (y(H)) {
			let e = o.hostOwnedConfig?.hashtagPinEnabled === !0 ? Ae(Re().hashtags) : [];
			Le.replace(e), y(H).chain().clearContent().run(), Ie.reset(), Me.reset(), G.clearAll(), P(_e, {}, !0), P(ve, {}, !0), on(), e.length > 0 && y(H).commands.insertContent(` ${e.map((e) => `#${e}`).join(" ")}`), y(H).commands.focus("start");
		}
	}
	async function Wn() {
		if (!y(Ct) || !Rn()) return;
		let e = Q.getPendingPost(), t = Q.getPendingEmojiTags();
		e.trim() && y(W) && y(H) && (y(H).view.composing && y(U)?.startSession(_t.getState(y(H).state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await rr({
			postManager: y(W),
			currentEditor: y(H),
			imageOxMap: y(_e),
			imageXMap: y(ve),
			pendingPost: e,
			pendingEmojiTags: t,
			onStart: () => {
				Ut.markSending(), Q.hideSecretKeyDialog();
			},
			onSuccess: Ut.markSuccess,
			onFailure: Wt
		}));
	}
	let Gn = Q.hideSecretKeyDialog, Xn = Q.hideImageFullscreen, Zn = j(() => ar({
		mediaFreePlacement: y(ye),
		includeTemporaryGallery: y(ye) && !!X.value,
		galleryItems: G.items,
		currentEditor: y(H)
	})), Qn = j(() => or(y(Zn), y(Dt), y(jt)));
	function $n(e) {
		let t = sr(y(Zn), e);
		t && Q.showImageFullscreen(t.src, t.alt ?? "", t.id ?? "");
	}
	A(() => {
		y(K).error && y(H) && y(W) && y(W).preparePostContent(y(H)) !== Y.content && At({
			...y(K),
			error: !1,
			message: ""
		});
	});
	function er() {
		!y(ce) || q() || Y.isSubmitPending || Y.isUploading || y(he)?.click();
	}
	let tr = !0, ir = !Ne.value;
	A(() => {
		let e = !Ne.value;
		if (X.value) return;
		if (tr) {
			tr = !1, ir = e;
			return;
		}
		if (!y(H) || ir === e) return;
		ir = e;
		let t = y(H);
		if (e) T(() => lr({
			currentEditor: t,
			imageOxMap: y(_e),
			imageXMap: y(ve),
			addGalleryItem: (e) => G.addItem(e),
			createMediaItemId: we
		})) && T(() => {
			P(_e, {}, !0), P(ve, {}, !0);
		});
		else {
			let e = ur({
				currentEditor: t,
				items: T(() => G.getItems())
			});
			e.hadItems && T(() => {
				P(_e, e.imageOxMap, !0), P(ve, e.imageXMap, !0);
			}), T(() => G.clearAll());
		}
	});
	var cr = {
		uploadFiles: Xt,
		focusEditor: tn,
		blurEditor: nn,
		insertTextContent: an,
		appendSharedTextContent: dn,
		loadDraftContent: bn,
		getEditorHtml: xn,
		appendMediaToEditor: Sn,
		insertCustomEmoji: Cn,
		insertProfileMention: wn,
		moveCaretLeft: Z,
		moveCaretRight: jn,
		deleteBackward: Mn,
		publishPoll: Nn,
		votePoll: Pn,
		insertLineBreak: In,
		submitPost: Vn,
		resetPostContent: Hn,
		clearContentAfterSuccess: Un,
		openFileDialog: er
	}, hr = Pr(), vr = S(hr);
	let yr;
	var $ = E(vr);
	let br;
	var xr = E($), Cr = (e) => {
		var t = Dr(), n = E(t);
		{
			let e = j(() => y(Be)?.displayName), t = j(() => y(Be)?.name), r = j(() => y(Be)?.picture || "");
			Xe(n, {
				get pubkeyHex() {
					return Se.value.pubkey;
				},
				get displayName() {
					return y(e);
				},
				get name() {
					return y(t);
				},
				showLoadingIndicator: !0,
				get pending() {
					return I();
				},
				get src() {
					return y(r);
				},
				alt: "",
				fallbackAriaLabel: "",
				rootClassName: "editor-account-placeholder-avatar",
				imageClassName: "editor-account-placeholder-image",
				fallbackClassName: "editor-account-placeholder-fallback"
			});
		}
		a(t), s(e, t);
	};
	p(xr, (e) => {
		y(Ge) && e(Cr);
	});
	var wr = _(xr, 2), Tr = (e) => {
		var t = Or(), n = S(t);
		pt(n, {
			get editor() {
				return y(H);
			},
			class: "editor-content"
		});
		var r = _(n, 2);
		{
			let e = j(() => y(K).sending || y(pe));
			Sr(r, {
				get editor() {
					return y(H);
				},
				get enabled() {
					return y(L);
				},
				get disabled() {
					return y(e);
				}
			});
		}
		s(e, t);
	};
	p(wr, (e) => {
		y(de) && y(H) && e(Tr);
	});
	var Ir = _(wr, 2), Lr = (e) => {
		var t = Ar(), n = E(t);
		{
			let e = j(() => !y(B) || y(K).sending || y(z) || !D() || y(K).completed), t = j(() => c()("postComponent.post"));
			Je(n, {
				variant: "primary",
				shape: "circle",
				contentLayout: "icon",
				className: "editor-submit-button",
				get disabled() {
					return y(e);
				},
				onClick: () => {
					!y(B) || y(K).sending || y(z) || !D() || y(K).completed || Vn();
				},
				onfocus: xt,
				get ariaLabel() {
					return y(t);
				},
				children: (e, t) => {
					var n = kr();
					s(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		a(t), h("pointerdown", t, bt, !0), s(e, t);
	};
	p(Ir, (e) => {
		y(V) && e(Lr);
	}), a($), b($, (e, t) => Kn?.(e, t), () => ({ dragOver: (e) => P(me, e, !0) })), b($, (e) => qn?.(e)), b($, (e) => Jn?.(e)), b($, (e, t) => Yn?.(e, t), () => !0), g($, (e) => Ye = e, () => Ye);
	var Rr = _($, 2), zr = (e) => {
		Bn(e, {});
	};
	p(Rr, (e) => {
		y(xe) && e(zr);
	});
	var Br = _(Rr, 2), Vr = (t) => {
		var n = jr();
		g(n, (e) => P(he, e), () => y(he)), x((e) => {
			M(n, "accept", e), n.multiple = !X.value;
		}, [() => X.value ? "image/png,image/jpeg,image/webp,image/gif,image/avif,.avif" : Tt.join(",")]), e("change", n, Yt), s(t, n);
	};
	p(Br, (e) => {
		y(ce) && e(Vr);
	});
	var Hr = _(Br, 2), Ur = (e) => {
		var t = Mr(), n = v(t, !0);
		x(() => f(n, y(ze))), s(e, t);
	};
	p(Hr, (e) => {
		y(ze) && e(Ur);
	}), a(vr), g(vr, (e) => Ke = e, () => Ke);
	var Wr = _(vr, 2);
	{
		let e = j(() => y(Ct)), t = j(() => c()("postComponent.warning")), n = j(() => c()("postComponent.secret_key_detected")), r = j(() => c()("postComponent.post")), i = j(() => c()("postComponent.cancel")), a = j(() => Wn), o = j(() => Gn);
		hn(Wr, {
			get open() {
				return y(e);
			},
			get title() {
				return y(t);
			},
			get description() {
				return y(n);
			},
			get confirmLabel() {
				return y(r);
			},
			get cancelLabel() {
				return y(i);
			},
			confirmVariant: "danger",
			get onConfirm() {
				return y(a);
			},
			get onCancel() {
				return y(o);
			},
			contentClass: "secretkey-warning-dialog"
		});
	}
	var Gr = _(Wr, 2);
	sn(Gr, {
		get src() {
			return y(jt);
		},
		get alt() {
			return y(Mt);
		},
		get onClose() {
			return Xn;
		},
		get mediaList() {
			return y(Zn);
		},
		get currentIndex() {
			return y(Qn);
		},
		onNavigate: $n,
		get show() {
			return y(wt);
		},
		set show(e) {
			P(wt, e);
		}
	});
	var Kr = _(Gr, 2), qr = (e) => {
		qe(e, {
			get show() {
				return y(It);
			},
			get x() {
				return y(Lt);
			},
			get y() {
				return y(Rt);
			},
			children: (e, t) => {
				var n = Nr(), r = v(n, !0);
				x(() => f(r, y(Bt))), s(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	p(Kr, (e) => {
		y(It) && e(qr);
	}), x((e) => {
		yr = n(vr, 1, "post-container svelte-15ticnd", null, yr, { "editor-auto-grow": y(et) }), r(vr, y(tt)), br = n($, 1, "editor-container svelte-15ticnd", null, br, {
			"drag-over": y(me),
			"gallery-mode": y(xe),
			sending: y(K).sending || y(pe),
			"editor-submit-enabled": y(V),
			"account-avatar-placeholder": y(Ge)
		}), M($, "aria-label", e), M($, "aria-readonly", y(K).sending || y(pe) ? "true" : void 0), M($, "aria-disabled", void 0);
	}, [() => c()("postComponent.editor_label")]), e("click", $, ut), h("keydown", $, ft, !0), e("keydown", $, dt), h("beforeinput", $, mt, !0), h("paste", $, mt, !0), h("cut", $, mt, !0), h("drop", $, mt, !0), s(i, hr);
	var Jr = ee(cr);
	return d(), Jr;
}
d([
	"click",
	"keydown",
	"change"
]);
export { Ir as default };

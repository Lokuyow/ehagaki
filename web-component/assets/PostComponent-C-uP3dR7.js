import { $ as e, Ct as t, D as n, Dt as r, E as i, Ft as a, J as o, K as s, M as c, O as l, Ot as u, Pt as d, Q as f, U as p, V as m, bt as h, et as g, f as _, ft as v, gt as y, ht as b, it as x, j as S, lt as C, mt as w, n as T, o as ee, ot as E, pt as D, r as O, s as te, t as ne, ut as k, vt as A, x as j } from "./index-client-CqCiFHFs.js";
import { n as re } from "./appRuntimeEnvironment-COhOGhyf.js";
import { d as ie } from "./esm-D0lnBI_d.js";
import { n as M } from "./relayConfigUtils-DCjtcA7g.js";
import { Y as ae } from "./create-id-Cd4xXLEB.js";
import { d as N, h as oe, m as se, p as P, r as ce, u as F } from "./nosskeyBridge.svelte-DL4KRWsh.js";
import { f as le, i as ue, n as I, o as de, p as L, r as fe } from "./parentClientAuthService-BLvf_I3n.js";
import { t as R } from "./nostrUtils-DRxQpqWo.js";
import { l as pe, n as z } from "./ehagakiDb-DHlqLBrT.js";
import { n as B } from "./operation-BvvVb9hz.js";
import { B as me, C as he, F as ge, H as V, I as _e, et as H, it as U, t as ve } from "./postHistoryRepository-D93c3Ew3.js";
import { r as ye } from "./authStore.svelte-DKhDLY3m.js";
import { i as be } from "./hostRelayRuntime-IBhotscs.js";
import { n as xe, v as Se } from "./settingsStore.svelte-C_-fGjOv.js";
import { r as Ce } from "./appUtils-BX40RgB6.js";
import { C as W, S as we, _ as Te, a as Ee, b as De, p as Oe, v as ke, x as Ae, y as je } from "./uploadStore.svelte-DFl3AuO8.js";
import { i as G, n as Me } from "./publish-CF-7eYDS.js";
import { i as K, n as Ne, r as Pe, t as Fe } from "./postEventBuilder-5s0mgePN.js";
import { n as Ie, t as Le } from "./nip65RelayDirectory-vfQCR-bS.js";
import { n as Re, t as ze } from "./signedEventResultValidator-BzoY3cr9.js";
import { n as Be, t as Ve } from "./Button-CTMIHhRx.js";
import { t as He } from "./ProfileAvatar-Bjv1B87D.js";
import { t as Ue } from "./LoadingPlaceholder-DxIhzhWq.js";
import { u as We } from "./profileMention-BSAHx_Ki.js";
import { A as Ge, B as Ke, C as qe, D as Je, G as Ye, I as Xe, J as Ze, K as Qe, M as $e, N as et, O as tt, R as nt, T as rt, U as it, V as at, W as q, a as ot, d as st, f as ct, i as lt, j as ut, k as dt, l as ft, n as J, o as pt, q as mt, r as Y, s as ht, t as gt, u as _t, x as vt, z as yt } from "./editorStore.svelte-C8fHZBfQ.js";
import { n as bt, u as xt } from "./clipboardUtils-CSBfZyZo.js";
import { _ as St, c as Ct, g as wt, p as Tt } from "./mediaNodeUtils-y3_ElMF6.js";
import { t as Et } from "./keyboardFocusUtils-sbEpyz33.js";
import { n as Dt, r as Ot } from "./reactionValue-VUVjb07e.js";
import { a as kt, i as At, r as jt } from "./postReactionUtils-DKBpASf4.js";
import { t as Mt } from "./postMediaCacheRepository-BX0d-c51.js";
import { n as Nt, t as Pt } from "./uploadHelper-DalPGsXc.js";
import { A as X, B as Ft, C as It, D as Lt, J as Rt, O as zt, T as Bt, X as Vt, Y as Ht, Z as Ut, a as Wt, bt as Gt, ct as Kt, k as qt, nt as Jt, o as Yt, q as Xt, w as Zt, x as Qt } from "./App-DLNzR2tf.js";
var $t = class {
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
}, en = 3e3, tn = 3e4;
function nn(e) {
	return JSON.stringify({
		reply: e.reply?.eventId ?? null,
		quotes: e.quotes.map((e) => e.eventId)
	});
}
function rn() {
	return {
		authorWrite: !1,
		additional: !1,
		recipients: /* @__PURE__ */ new Set()
	};
}
function an(e, t, n = !1, r = !1) {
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
var on = class {
	deps;
	rxNostr = null;
	eventSender = null;
	activeNip65Operations = /* @__PURE__ */ new Set();
	operationGeneration = 0;
	constructor(e, t = {}) {
		this.deps = t, e && this.setRxNostr(e), this.deps.console = t.console || (typeof window < "u" ? window.console : {}), this.deps.authStateStore = t.authStateStore || ye, this.deps.hashtagStore = t.hashtagStore || De, this.deps.mediaFreePlacementStore = t.mediaFreePlacementStore || Ee, this.deps.mediaGalleryStore = t.mediaGalleryStore || W, this.deps.contentWarningStore = t.contentWarningStore || ke, this.deps.contentWarningReasonStore = t.contentWarningReasonStore || Te, this.deps.keyManager = t.keyManager || de, this.deps.createImetaTagFn = t.createImetaTagFn || vt, this.deps.settingsStore = t.settingsStore || xe, this.deps.writeRelaysStore = t.writeRelaysStore || Se, this.deps.replyQuoteState = t.replyQuoteState || Bt, this.deps.getClientTagFn = t.getClientTagFn || (() => ue(this.deps.settingsStore?.clientTagEnabled ?? !0)), this.deps.seckeySignerFn = t.seckeySignerFn || pe, this.deps.extractContentWithImagesFn = t.extractContentWithImagesFn, this.deps.extractContentWithEmojiTagsFn = t.extractContentWithEmojiTagsFn || (t.extractContentWithImagesFn ? (e) => ({
			content: t.extractContentWithImagesFn(e),
			emojiTags: []
		}) : Ye), this.deps.extractImageBlurhashMapFn = t.extractImageBlurhashMapFn || qe, this.deps.resetEditorStateFn = t.resetEditorStateFn || ot, this.deps.resetPostStatusFn = t.resetPostStatusFn || pt, this.deps.notificationPort = t.iframeMessageService || t.notificationPort || Jt, this.deps.iframeMessageService = this.deps.notificationPort, this.deps.hashtagPinStore = t.hashtagPinStore || Ae, this.deps.saveHashtagsToHistoryFn = t.saveHashtagsToHistoryFn || et, this.deps.clearReplyQuoteFn = t.clearReplyQuoteFn || Zt, this.deps.saveSensitivePayloadFn = t.saveSensitivePayloadFn || ((e) => Ie.putCandidate(e));
	}
	setRxNostr(e) {
		this.eventSender && this.cancelActiveNip65Operations(!0), this.rxNostr = e, this.eventSender = new Ne(e, this.deps.console || console);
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
		return nn(this.deps.replyQuoteState.value);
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
			...await Fe.buildEvent(e.processedContent, e.hashtags, e.tags, e.pubkey, e.imageImetaMap, this.deps.createImetaTagFn, this.deps.getClientTagFn, e.contentWarningEnabled, e.contentWarningReason, e.replyQuoteTags, e.channelContext, e.emojiTags, e.failClosedContentWarning, e.publicationKind),
			pubkey: e.pubkey
		};
	}
	async buildNip22ReplyTags(e, t) {
		return me(e, t);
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
		let t = M.sanitizeExternalRelayUrls(e.result.acceptedRelays), n = M.sanitizeExternalRelayUrls([
			...t,
			...e.additionalWriteRelays ?? [],
			...e.writeRelayHintSnapshot
		], { limit: 3 });
		try {
			let r = await H(z, e.event.pubkey);
			await this.deps.savePostHistoryFn({
				event: e.event,
				attestation: e.attestation,
				acceptedRelays: t,
				relayHints: n
			}), Gt(e.event.id, e.event.pubkey, e.result, r).catch(() => void 0);
		} catch {
			this.deps.console?.warn?.("post_history_save_failed", {
				stage: "post-history",
				reason: "unexpected"
			});
		}
	}
	captureAuthorWriteRelays() {
		return Object.freeze(M.sanitizeExternalRelayUrls([...Object.values(this.rxNostr?.getDefaultRelays() ?? {}).filter((e) => e.write).map((e) => e.url), ...this.deps.writeRelaysStore?.value ?? []]));
	}
	async publishSignedEvent(e) {
		let t = U(e.event);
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
			let s = this.deps.authStateStore, c = s.value, l = this.operationGeneration, u = Date.now(), d = u + en, f = u + tn, p = e.authorWriteRelaySnapshot;
			if (be() && p.length === 0) return {
				success: !1,
				fullyDelivered: !1,
				error: "no_write_relays",
				acceptedRelays: [],
				delivery: {
					authorWrite: an([], /* @__PURE__ */ new Map(), !0),
					taggedUserRead: {},
					additional: []
				}
			};
			let m = M.sanitizeExternalRelayUrls([...e.additionalWriteRelays ?? []]), h = Array.from(new Set((e.sensitive?.structureTemplate.tags ?? e.event.tags ?? []).flatMap((e) => {
				if (!Array.isArray(e) || e[0] !== "p") return [];
				let t = e[1];
				return ie(t) ? [t] : [];
			}))), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), C = Promise.resolve(), w;
			e.event?.pubkey && H(z, e.event.pubkey).then((e) => {
				w = e;
			});
			let T, ee, E, D = !1, O = /* @__PURE__ */ new Set(), te = [], ne = !0, k = !0, A = !1, j, re = !1, ae = G(a, [...p, ...m], h.length > 0), N = () => ae.update([
				...p,
				...m,
				...O
			], [...y].filter(([, e]) => e.accepted).map(([e]) => e), ne && h.length > 0, p.length === 0 || !ne && h.some((e) => v.get(e) !== "found")), se = new AbortController(), P, ce = new Promise((e) => {
				P = e;
			}), F, le = new Promise((e) => {
				F = e;
			}), ue = () => {
				k = !1, ne = !1, se.abort();
				for (let e of O) {
					let t = y.get(e);
					!t?.accepted && !t?.rejected && y.set(e, {
						...t,
						unconfirmed: !0,
						...A ? {} : { timedOut: !0 }
					});
				}
				re = !0, N(), ae.finish(A), F();
			}, I = new B(12e3, (e) => {
				e === "cancelled" && (A = !0), ue();
			});
			Me(a, I);
			let de = {
				acknowledged: () => t,
				cancel: () => {
					k && (k = !1, A = !0, ne = !1, P(), I.finish("cancelled"));
				}
			};
			this.activeNip65Operations.add(de);
			let L = () => {
				if (!k || re || D || Date.now() >= f) return !1;
				let n = s.value;
				return l !== this.operationGeneration || this.rxNostr !== a || this.eventSender !== i || !oe(n, c) || !n.isAuthenticated || n.pubkey !== e.sessionPubkey || !t && e.isCurrent?.() === !1 ? (de.cancel(), !1) : !0;
			}, fe = (e) => {
				let t = g.get(e);
				return t || (t = rn(), g.set(e, t)), t;
			};
			p.forEach((e) => {
				fe(e).authorWrite = !0;
			}), m.forEach((e) => {
				fe(e).additional = !0;
			});
			let R = (i, a, s = !0, c = y) => {
				if (re) return;
				s && i.error && (j = i.error);
				let l = new Set(M.sanitizeExternalRelayUrls(i.acceptedRelays)), u = new Map((i.rejectedRelays ?? []).map((e) => [M.normalizeExternalRelayUrl(e.relay) ?? e.relay, e])), d = new Set(M.sanitizeExternalRelayUrls(i.timedOutRelays)), f = new Set(M.sanitizeExternalRelayUrls(i.authRequiredRelays));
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
					x.has(e) || y.set(e, t?.accepted ? { unconfirmed: !0 } : { ...t }), t?.accepted && pe(e);
				}
				c === y && !t && [...y.values()].some((e) => e.accepted) && (t = !0, n = {
					success: !0,
					eventId: E?.id ?? e.event.id,
					acceptedRelays: [...y].filter(([, e]) => e.accepted).map(([e]) => e),
					deliveryPending: !0,
					deliverySettled: o
				}, r(n)), N();
			}, pe = (t) => {
				let n = e.sensitive;
				if (!n || S.has(t)) return;
				S.add(t), ee ??= t;
				let r = [...b].filter(([, e]) => e.accepted).map(([e]) => e), a = C.then(async () => {
					try {
						await this.deps.saveSensitivePayloadFn?.({
							event: e.event,
							attestation: n.payloadAttestation,
							acceptedRelays: r,
							relayHints: [...g.keys()],
							...typeof w == "number" ? { localWriteScope: {
								ownerPubkeyHex: e.event.pubkey,
								expectedRevision: w,
								isActive: () => L()
							} } : {}
						});
					} catch {
						this.deps.console?.warn?.("sensitive_payload_cache_save_failed", {
							stage: "payload-publish",
							reason: "storage"
						});
					}
				});
				C = a, T ??= a.then(async () => {
					if (!L()) return null;
					try {
						let e = await n.signStructure(ee);
						return L() ? (E = e, e) : null;
					} catch {
						return D = !0, j = "post_error", null;
					}
				});
				let o = (async () => {
					if (await a, !L()) return;
					let e = await T;
					if (!e || !L() || x.has(t)) return;
					x.add(t), y.set(t, { unconfirmed: !0 });
					let n = await i.sendEvent(e, {
						targetRelays: [t],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: se.signal,
						operation: I,
						onProgress: (e) => R(e, [t], !1)
					});
					R(n, [t]);
				})().catch(() => {
					j = "post_network_error";
				});
				te.push(o);
			}, me = (t) => {
				for (let n of M.sanitizeExternalRelayUrls(t)) {
					if (!L() || O.has(n)) continue;
					O.add(n), N();
					let t = i.sendEvent(e.event, {
						targetRelays: [n],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: se.signal,
						operation: I,
						onProgress: (e) => R(e, [n], !1, b)
					}).then((e) => R(e, [n], !0, b)).catch(() => R({
						success: !1,
						error: "post_network_error"
					}, [n], !0, b));
					te.push(t);
				}
			}, he = (t) => {
				if (!L() || !ne) return;
				if (e.sensitive) {
					me(t);
					return;
				}
				let n = M.sanitizeExternalRelayUrls(t).filter((e) => !O.has(e));
				if (n.length === 0) return;
				n.forEach((e) => O.add(e)), N();
				let r = i.sendEvent(e.event, {
					targetRelays: n,
					includeDefaultWriteRelays: !1,
					waitForAllRelays: !0,
					authDeadlineAt: f,
					settleSignal: se.signal,
					operation: I,
					onProgress: (e) => R(e, n, !1)
				}).then((e) => R(e, n)).catch(() => {
					j = "post_network_error";
					for (let e of n) y.has(e) || y.set(e, { unconfirmed: !0 });
				});
				te.push(r);
			};
			try {
				let t = M.sanitizeExternalRelayUrls([...p, ...m]);
				if (e.sensitive) t.length === 0 && (j = "no_write_relays"), me(t);
				else {
					t.forEach((e) => O.add(e));
					let n = i.sendEvent(e.event, {
						targetRelays: t,
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: se.signal,
						operation: I,
						onProgress: (e) => R(e, t, !1)
					}).then((e) => R(e, t)).catch(() => {
						j = "post_network_error";
						for (let e of t) y.has(e) || y.set(e, { unconfirmed: !0 });
					});
					te.push(n);
				}
				let n = h.map(async (t) => {
					try {
						let n = this.deps.nip65ReadRelayLookupFn ? await this.deps.nip65ReadRelayLookupFn(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: d,
							operation: I,
							resolveOnReadRoute: !0
						}) : await Le(a).lookup(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: d,
							operation: I,
							resolveOnReadRoute: !0
						});
						if (!ne || !L()) return;
						let r = M.sanitizeExternalRelayUrls(n.readRelays);
						_.set(t, new Set(r)), v.set(t, r.length > 0 ? "found" : "unavailable"), r.forEach((e) => fe(e).recipients.add(t)), he(r);
					} catch {
						ne && L() && (_.set(t, /* @__PURE__ */ new Set()), v.set(t, "unavailable"));
					}
				}), r = {};
				n.length > 0 && await Promise.race([
					Promise.all(n),
					ce,
					le,
					new Promise((e) => {
						I.schedule(r, d, e);
					})
				]), I.unschedule(r), ne = !1;
				for (let e of h) v.has(e) || (_.set(e, /* @__PURE__ */ new Set()), v.set(e, A ? "cancelled" : "unavailable"));
				N(), await Promise.race([(async () => {
					let e = 0;
					for (; e < te.length;) {
						let t = te.slice(e);
						e = te.length, await Promise.all(t);
					}
				})(), le]), ue(), await C;
				let o = (t, n = !1, r = !1) => an(t, y, n, r || e.sensitive !== void 0 && A), s = o(p, p.length === 0), c = Object.fromEntries(h.map((e) => {
					let t = [..._.get(e) ?? []], n = v.get(e);
					return [e, o(t, n === "unavailable", n === "cancelled")];
				})), l = m.length > 0 ? [o(m)] : [], u = {
					authorWrite: s,
					taggedUserRead: c,
					additional: l
				}, g = M.sanitizeExternalRelayUrls([...y.entries()].filter(([, e]) => e.accepted).map(([e]) => e)), x = [...y.values()].flatMap((e) => e.rejected ? [e.rejected] : []), S = [...y.entries()].filter(([, e]) => e.timedOut).map(([e]) => e), w = [...y.entries()].filter(([, e]) => e.authRequired).map(([e]) => e), T = g.length > 0, ee = s.acceptedRelays.length > 0 && Object.values(c).every((e) => e.acceptedRelays.length > 0) && l.every((e) => e.acceptedRelays.length > 0), D = S.length > 0 || [...y.values()].some((e) => e.unconfirmed), k = T ? void 0 : e.sensitive && [...b.values()].some((e) => e.accepted) ? "postComponent.error.sensitive_partial_publish" : j ?? (D ? "post_timeout" : "post_rejected");
				return {
					success: T,
					fullyDelivered: ee,
					...k ? { error: k } : {},
					...T ? { eventId: E?.id ?? e.event.id } : {},
					acceptedRelays: g,
					...x.length ? { rejectedRelays: x } : {},
					...S.length ? { timedOutRelays: S } : {},
					...w.length ? { authRequiredRelays: w } : {},
					delivery: u
				};
			} finally {
				re = !0, I.finish("complete"), de.cancel(), this.activeNip65Operations.delete(de);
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
			if (P(this.deps.authStateStore, e.sessionPubkey), !o()) throw Error("post_event_runtime_changed");
			if (e.signer && !a) throw Error("nostr_sign_event_not_supported");
			let n = ze(t), r = a ? await a(n.signerTemplate) : t;
			if (!o()) throw Error("post_event_session_changed");
			let i = Re(n.expectedTemplate, r, e.sessionPubkey), s = U(i);
			if (!s) throw Error("post_error");
			return s;
		}, c = e.splitSensitiveContent && e.event.tags.some((e) => e[0] === "content-warning"), l = null, u;
		try {
			u = await s(c ? ge(e.event.kind, e.event.content, e.sessionPubkey, e.event.created_at) : e.event);
		} catch (e) {
			return this.notifyPostFailure(N(e) ?? "post_error");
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
					let n = await s(_e(e.event, u.event.id, t));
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
		return Pe.validatePost(e, t.value.isAuthenticated, !!this.rxNostr);
	}
	async resolveSubmissionSigner(e) {
		let { auth: t, sessionPubkey: n, keyManager: r, windowObj: i } = e, a = () => L({
			auth: t,
			pubkey: t.pubkey,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => i?.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn?.(e),
				parentClient: () => this.deps.getParentClientSignerFn?.(),
				nosskey: (e, t) => ce(this.deps.authStateStore, e, t),
				getSecretKey: (e) => le(r, e),
				createSecretKeySigner: (e) => this.deps.seckeySignerFn ? this.deps.seckeySignerFn(e) : pe(e)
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
		let r = K(e), i = this.deps.settingsStore.quoteNotificationEnabled, a = this.deps.replyQuoteService?.extractInlineQuoteTags?.(r, i) ?? new Qt().extractInlineQuoteTags(r, i), o = this.deps.replyQuoteState.value;
		if (o.quotes.length > 0) {
			let e = this.deps.replyQuoteService || new Qt(), t = new Set(a.filter((e) => e[0] === "q").map((e) => e[1])), n = o.quotes.filter((e) => !t.has(e.eventId)).map((t) => e.generateNostrUri(t.eventId, t.relayHints, t.authorPubkey));
			n.length > 0 && (r = `${r.trimEnd()}\n${n.join("\n")}`.trim());
		}
		let s = this.validatePost(r);
		if (!s.valid) return this.notifyPostFailure(s.error);
		if (!this.eventSender) return this.notifyPostFailure("nostr_not_ready");
		try {
			let e = this.deps.authStateStore, i = se(e), o = e.value, s = this.deps.hashtagStore, { hashtags: c, tags: l } = this.getHashtagArrays(s), u = this.deps.keyManager, d = this.deps.window || (typeof window < "u" ? window : void 0), f = this.deps.contentWarningStore.value, p = this.deps.contentWarningReasonStore.value, m = this.deps.settingsStore.failClosedContentWarning === !0, h = this.deps.channelContextState?.value ?? null, g = Object.freeze(M.sanitizeExternalRelayUrls(h?.channelRelays)), _ = this.captureAuthorWriteRelays();
			if (be() && _.length === 0) return this.notifyPostFailure("no_write_relays");
			let v = M.sanitizeExternalRelayUrls(this.deps.writeRelaysStore?.value ?? []), y = this.deps.replyQuoteState.value, b, x = this.getReplyQuoteNotifyOptions(), S = y.reply?.referencedEvent ?? null;
			if (y.reply && !h && (!S || S.id !== y.reply.eventId || y.reply.authorPubkey && S.pubkey !== y.reply.authorPubkey)) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			let C = V({
				channel: !!h,
				hasReply: !!y.reply,
				...S ? { replyKind: S.kind } : {}
			});
			if (C === null) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			if (y.reply || y.quotes.length > 0) {
				let e = this.deps.replyQuoteService || new Qt();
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
					else if (C === 1111) {
						let t = S ? await this.buildNip22ReplyTags(S, y.reply.relayHints[0] ?? "") : null;
						if (!t) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
						if (b.push(...t), C === 1111) {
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
			let w = {}, T = (e, t, n) => {
				e && n.some((t) => t[0] === "p" && t[1] === e) && (w[e] = M.sanitizeExternalRelayUrls([...w[e] ?? [], ...t]));
			}, ee = this.deps.replyQuoteService || new Qt();
			y.reply && T(y.reply.authorPubkey, y.reply.relayHints, ee.buildReplyTags(y.reply));
			for (let e of y.quotes) e.quoteNotificationEnabled && T(e.authorPubkey, e.relayHints, ee.buildQuoteTags(e, !0));
			if (a.length > 0) {
				b ||= [];
				let e = new Set(b.filter((e) => e[0] === "q").map((e) => e[1])), t = new Set(b.filter((e) => e[0] === "p").map((e) => e[1]));
				for (let n of a) n[0] === "q" && !e.has(n[1]) ? (b.push(n), e.add(n[1])) : n[0] === "p" && !t.has(n[1]) && (b.push(n), t.add(n[1]));
			}
			let E = We(r);
			if (E.length) {
				b ??= [];
				let e = new Set([...b, ...l].filter((e) => e[0] === "p").map((e) => e[1]));
				for (let { pubkey: t, relayHints: n } of E) e.has(t) || (b.push(["p", t]), e.add(t)), T(t, n, [["p", t]]);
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
					publicationKind: C,
					replyQuoteTags: b,
					channelContext: h,
					emojiTags: n
				});
				return await this.sendPreparedEvent({
					event: e,
					sessionPubkey: i,
					hashtags: c,
					rqNotifyOptions: x,
					...D.credentials,
					additionalWriteRelays: g,
					discoveryRelaysByRecipient: w,
					splitSensitiveContent: m,
					authorWriteRelaySnapshot: _,
					writeRelayHintSnapshot: v,
					replyQuoteIdentity: nn(y)
				});
			} catch (e) {
				let t = N(e);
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
		if (t === De) try {
			let e = je();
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
			m: r[e]?.m ?? rt(e),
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
		let t = this.deps.hashtagPinStore.value, n = t ? this.getHashtagArrays(this.deps.hashtagStore).hashtags : [];
		if (this.applyEmptyStateToEditor(e), this.deps.contentWarningStore.reset(), this.deps.contentWarningReasonStore.reset(), this.deps.mediaGalleryStore.clearAll(), t && n.length > 0) {
			let t = " " + n.map((e) => "#" + e).join(" ");
			e.commands.insertContent(t);
		}
		e.commands.setTextSelection(1);
	}
};
function sn(e) {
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
			zt("ownership"), a("ownership");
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
	}, s = qt((e, t) => o(e, t));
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
			return Dt(this.getContext());
		},
		addImageUrls(r) {
			o();
			let a = t, s = r.map((e) => xt(e) ? e : null);
			if (!a || n || !i(a) || !s.length || s.some((e) => e === null)) return !1;
			for (let t of s) {
				let n = Ce();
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
			t && X.value?.sessionToken === t.token && zt("ownership"), a("ownership"), s();
		}
	};
}
function cn(e) {
	return !!e && e.length > 0;
}
function ln(e, t, n) {
	e.isUploading = t, n !== void 0 && (e.uploadErrorMessage = n);
}
function un(e) {
	let t = e.target;
	return t?.files?.length ? t.files : void 0;
}
function dn({ getCurrentEditor: e, getFileInput: t, getImageOxMap: n, getImageXMap: r, getUploadFailedText: i, updateUploadState: a, setUploadErrorMessage: o, uploadFiles: s }) {
	let c = async (c) => cn(c) ? await s({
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
			let t = un(e);
			t && c(t);
		}
	};
}
var Z = y({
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
}), fn;
function pn() {
	fn !== void 0 && (clearTimeout(fn), fn = void 0);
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
		pn(), Z.floatingMessageX = e, Z.floatingMessageY = t, Z.floatingMessageText = n, Z.showFloatingMessage = !0, fn = setTimeout(() => {
			Z.showFloatingMessage = !1, fn = void 0;
		}, r);
	},
	hideFloatingMessage: () => {
		pn(), Z.showFloatingMessage = !1;
	}
}, mn = o("<div class=\"video-wrapper svelte-aw59wn\"><video controls=\"\" playsinline=\"\" autoplay=\"\" loop=\"\" preload=\"metadata\" class=\"gallery-video svelte-aw59wn\" draggable=\"false\"><track kind=\"captions\"/></video>  <div class=\"video-drag-overlay svelte-aw59wn\" aria-hidden=\"true\"></div></div>", 2), hn = o("<div role=\"group\"><div><!> <!> <!></div> <!></div>"), gn = {
	hash: "svelte-aw59wn",
	code: ".gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .video-wrapper.svelte-aw59wn {position:relative;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-touch-callout:none;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-user-select:none;user-select:none;}.gallery-item.svelte-aw59wn,\n    .video-drag-overlay.svelte-aw59wn {cursor:grab;}.gallery-item.svelte-aw59wn:active,\n    .video-drag-overlay.svelte-aw59wn:active {cursor:grabbing;}.gallery-item.is-disabled.svelte-aw59wn,\n    .gallery-item.is-disabled.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn),\n    .gallery-item.is-disabled.svelte-aw59wn .video-drag-overlay:where(.svelte-aw59wn) {cursor:not-allowed;}.gallery-item.is-disabled.svelte-aw59wn {opacity:0.72;}.gallery-item.svelte-aw59wn {display:inline-flex;flex-shrink:0;height:var(--media-gallery-item-height, 180px);overflow:visible;transition:transform 0.15s ease,\n            opacity 0.15s ease;.circle {width:40px;height:40px;}}.gallery-item-media.svelte-aw59wn {height:100%;border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center;}.gallery-item-media[role=\"button\"].svelte-aw59wn {cursor:pointer;background-color:transparent;}.gallery-video.svelte-aw59wn {object-fit:cover;display:block;height:100%;}.gallery-item-media.svelte-aw59wn .gallery-image,\n    .is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {min-width:100px;max-width:var(--media-gallery-max-width, 180px);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {aspect-ratio:var(--gallery-placeholder-aspect-ratio, auto);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn):not(.has-placeholder-dimensions) {width:var(--media-gallery-max-width, 180px);}.gallery-item-media.svelte-aw59wn .gallery-image {-webkit-drag:none;}.gallery-item-media.svelte-aw59wn .gallery-image.image-loading {opacity:0;}.video-wrapper.svelte-aw59wn {width:var(--media-gallery-max-width, 180px);height:100%;}.gallery-video.svelte-aw59wn {width:100%;}.video-drag-overlay.svelte-aw59wn {position:absolute;inset:0 0 50px;z-index:1;}\n\n    @media (hover: none) and (pointer: coarse) {.video-drag-overlay.svelte-aw59wn {display:none;}\n    }"
};
function _n(a, o) {
	u(o, !0), c(a, gn);
	let f = () => te(ae, "$_", p), [p, y] = ee(), S = O(o, "disabled", 3, !1), w = h(void 0), T = h(void 0), E = yt();
	nt(() => x(w), { onLongPress: (e, t) => {
		S() || o.onTouchDragStart?.(o.index, e, t);
	} });
	let D = t(() => !o.item.isPlaceholder && o.item.type === "image" && !!o.item.src), ne = t(() => !o.item.isPlaceholder && o.item.type === "video" && !!o.item.src), k = t(() => {
		let e = o.item.dimensions;
		if (o.item.isPlaceholder && e && e.width > 0 && e.height > 0) return e.width / e.height;
	});
	function re() {
		o.item.isPlaceholder || o.item.type !== "image" || Q.showImageFullscreen(o.item.src, o.item.alt || "", o.item.id);
	}
	function ie(e) {
		if (S()) e.preventDefault();
		else {
			if (x(w) && e.dataTransfer) {
				let t = x(w).getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top;
				e.dataTransfer.setDragImage(x(w), n, r);
			}
			o.onDragStart(o.index, e);
		}
	}
	function M(e) {
		e.stopPropagation(), x(T) && (x(T).paused ? x(T).play() : x(T).pause());
	}
	function N(e) {
		e.preventDefault(), !S() && o.onDragOver(o.index, e);
	}
	function oe(e) {
		e.preventDefault(), !S() && o.onDrop(o.index);
	}
	function se(e) {
		o.item.type !== "image" || o.item.isPlaceholder || (e.key === "Enter" || e.key === " " || e.key === "Spacebar") && (e.preventDefault(), re());
	}
	var P = hn();
	let ce;
	var F = v(P);
	let le;
	var ue = v(F), I = (e) => {
		{
			let n = t(() => o.item.type === "video" ? f()("videoNode.uploading") : f()("imageNode.uploading"));
			Ue(e, {
				get text() {
					return x(n);
				},
				showLoader: !0
			});
		}
	};
	m(ue, (e) => {
		o.item.isPlaceholder && e(I);
	});
	var de = b(ue, 2), L = (e) => {
		{
			let n = t(() => o.item.alt || ""), r = t(() => ["gallery-image", { "image-loading": !E.isLoaded }]);
			jt(e, {
				get src() {
					return o.item.src;
				},
				get alt() {
					return x(n);
				},
				get class() {
					return x(r);
				},
				get onload() {
					return E.handleLoad;
				},
				get onerror() {
					return E.handleError;
				},
				oncontextmenu: (e) => e.preventDefault()
			});
		}
	};
	m(de, (e) => {
		x(D) && e(L);
	});
	var fe = b(de, 2), R = (t) => {
		var n = mn(), r = v(n);
		r.muted = !0, _(r, (e) => A(T, e), () => x(T));
		var i = b(r, 2);
		d(n), C(() => {
			j(r, "src", o.item.src), j(i, "draggable", !S());
		}), e("contextmenu", r, (e) => e.preventDefault()), g("dragstart", i, ie), e("click", i, M), s(t, n);
	};
	m(fe, (e) => {
		x(ne) && e(R);
	}), d(F);
	var pe = b(F, 2), z = (e) => {
		{
			let n = t(() => f()("imageContextMenu.delete")), r = t(() => f()("imageContextMenu.copyUrl")), i = t(() => f()("imageContextMenu.copySuccess"));
			Ke(e, {
				get src() {
					return o.item.src;
				},
				onDelete: () => o.onDelete(o.item.id),
				get deleteAriaLabel() {
					return x(n);
				},
				get copyAriaLabel() {
					return x(r);
				},
				get copySuccessMessage() {
					return x(i);
				},
				layout: "gallery",
				get deleteDisabled() {
					return S();
				}
			});
		}
	};
	m(pe, (e) => {
		o.item.isPlaceholder || e(z);
	}), d(P), _(P, (e) => A(w, e), () => x(w)), C(() => {
		ce = n(P, 1, "gallery-item svelte-aw59wn", null, ce, {
			"is-placeholder": o.item.isPlaceholder,
			"is-disabled": S()
		}), j(P, "draggable", !S() && (o.item.type !== "video" || o.item.isPlaceholder)), n(F, 1, l(["gallery-item-media", { "has-placeholder-dimensions": x(k) !== void 0 }]), "svelte-aw59wn"), j(F, "role", o.item.type === "image" && !o.item.isPlaceholder ? "button" : void 0), j(F, "tabindex", o.item.type === "image" && !o.item.isPlaceholder ? 0 : void 0), j(F, "aria-label", o.item.alt || o.item.src), le = i(F, "", le, { "--gallery-placeholder-aspect-ratio": x(k) });
	}), g("dragstart", P, ie), g("dragover", P, N), g("drop", P, oe), g("dragend", P, () => o.onDragEnd()), e("click", F, function(...e) {
		(o.item.type === "image" && !o.item.isPlaceholder ? re : void 0)?.apply(this, e);
	}), e("keydown", F, se), s(a, P), r(), y();
}
f([
	"click",
	"keydown",
	"contextmenu"
]);
var vn = o("<div><!></div>"), yn = {
	hash: "svelte-1d262pa",
	code: ".media-gallery.sending {background-color:color-mix(\n            in srgb,\n            var(--window) 82%,\n            var(--surface-button) 18%\n        );cursor:not-allowed;}.media-gallery.sending .gallery-item {cursor:not-allowed;}.gallery-item-wrapper.svelte-1d262pa {height:100%;position:relative;display:inline-flex;align-items:center;}\n\n    /* 挿入位置インジケーターバー */.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before,\n    .gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {content:\"\";position:absolute;top:0;bottom:0;width:8px;background:var(--theme, #2196f3);border-radius:4px;z-index:10;pointer-events:none;}.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before {left:-5px;}.gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {right:-5px;}"
};
function bn(e, i) {
	u(i, !0), c(e, yn);
	let o = h(-1), f = h(-1), p = h(-1), m = h(-1), g = null, _ = 60, y = 60, b = h(void 0), S = null, w = t(() => W.items), T = t(() => Y.postStatus.sending), ee = t(() => {
		let e = x(o) === -1 ? x(p) : x(o), t = x(o) === -1 ? x(m) : x(f);
		return e === -1 || t === -1 || t === e || t === e + 1 ? -1 : t;
	});
	function E(e, t) {
		x(T) ? t.preventDefault() : (A(o, e, !0), t.dataTransfer?.setData("text/plain", String(e)), t.dataTransfer && (t.dataTransfer.effectAllowed = "move"));
	}
	function D(e, t) {
		if (t.preventDefault(), x(T)) return;
		let n = x(b)?.querySelectorAll(".gallery-item-wrapper")?.[e];
		if (n) {
			let r = n.getBoundingClientRect();
			A(f, t.clientX < r.left + r.width / 2 ? e : e + 1, !0);
		} else A(f, e, !0);
	}
	function O() {
		ae(), A(o, -1), A(f, -1);
	}
	function te(e) {}
	function ne(e) {
		if (x(o) === -1) return;
		if (e.preventDefault(), x(T)) {
			ae(), A(f, -1);
			return;
		}
		let t = x(b)?.querySelectorAll(".gallery-item-wrapper");
		if (t && t.length > 0) {
			let n = t[0].getBoundingClientRect(), r = t[t.length - 1].getBoundingClientRect();
			e.clientX < n.left ? A(f, 0) : e.clientX > r.right && A(f, x(w).length, !0);
		}
		if (x(b)) {
			let t = x(b).getBoundingClientRect();
			e.clientX - t.left < 100 ? M("left", e.clientX) : t.right - e.clientX < 100 ? M("right", e.clientX) : ae();
		}
	}
	function j(e) {
		if (e.preventDefault(), ae(), x(T)) {
			A(o, -1), A(f, -1);
			return;
		}
		let t = x(f);
		if (x(o) !== -1 && t !== -1 && t !== x(o) && t !== x(o) + 1) {
			let e = x(o) < t ? t - 1 : t;
			W.reorderItems(x(o), e);
		}
		A(o, -1), A(f, -1);
	}
	function ie(e) {
		x(T) || W.removeItem(e);
	}
	function M(e, t) {
		if (!x(b)) return;
		S !== null && (cancelAnimationFrame(S), S = null);
		let n = x(b).getBoundingClientRect(), r = e === "left" ? t - n.left : n.right - t, i = 1 + 9 * (1 - Math.max(0, Math.min(1, r / 100))), a = () => {
			if (!x(b)) return;
			let t = x(b).scrollWidth - x(b).clientWidth;
			e === "left" && x(b).scrollLeft > 0 ? (x(b).scrollLeft = Math.max(0, x(b).scrollLeft - i), S = requestAnimationFrame(a)) : e === "right" && x(b).scrollLeft < t ? (x(b).scrollLeft = Math.min(t, x(b).scrollLeft + i), S = requestAnimationFrame(a)) : S = null;
		};
		S = requestAnimationFrame(a);
	}
	function ae() {
		S !== null && (cancelAnimationFrame(S), S = null);
	}
	function N(e, t, n) {
		if (x(T)) return;
		A(p, e, !0), P();
		let r = x(b)?.querySelectorAll(".gallery-item-wrapper")[e];
		if (r) {
			let e = r.getBoundingClientRect(), i = Math.min(120 / e.width, 120 / e.height);
			_ = e.width * i / 2, y = e.height * i / 2, g = r.cloneNode(!0), g.style.cssText = `
                position: fixed;
                left: ${t - _}px;
                top: ${n - y}px;
                width: ${e.width}px;
                height: ${e.height}px;
                transform-origin: top left;
                transform: scale(${i});
                opacity: 0.75;
                pointer-events: none;
                z-index: 9999;
                border-radius: 6px;
            `, re().overlayTarget.appendChild(g);
		}
		document.addEventListener("touchmove", oe, { passive: !1 }), document.addEventListener("touchend", se, { passive: !1 });
	}
	function oe(e) {
		if (x(p) === -1 || e.touches.length !== 1) return;
		if (e.preventDefault(), x(T)) {
			ae(), A(m, -1);
			return;
		}
		let t = e.touches[0];
		g && (g.style.left = `${t.clientX - _}px`, g.style.top = `${t.clientY - y}px`), g && (g.style.display = "none");
		let n = document.elementFromPoint(t.clientX, t.clientY);
		g && (g.style.display = "");
		let r = n?.closest(".gallery-item-wrapper");
		if (r && x(b)) {
			let e = x(b).querySelectorAll(".gallery-item-wrapper"), n = Array.from(e).indexOf(r);
			if (n !== -1) {
				let e = r.getBoundingClientRect();
				A(m, t.clientX < e.left + e.width / 2 ? n : n + 1, !0);
			}
		} else if (x(b)) {
			let e = x(b).querySelectorAll(".gallery-item-wrapper");
			if (e.length > 0) {
				let n = e[0].getBoundingClientRect(), r = e[e.length - 1].getBoundingClientRect();
				t.clientX <= n.left ? A(m, 0) : t.clientX >= r.right && A(m, x(w).length, !0);
			}
		}
		if (x(b)) {
			let e = x(b).getBoundingClientRect();
			t.clientX - e.left < 100 ? M("left", t.clientX) : e.right - t.clientX < 100 ? M("right", t.clientX) : ae();
		}
	}
	function se() {
		if (document.removeEventListener("touchmove", oe), document.removeEventListener("touchend", se), ae(), x(T)) {
			P(), A(p, -1), A(m, -1);
			return;
		}
		let e = x(m);
		if (x(p) !== -1 && e !== -1 && e !== x(p) && e !== x(p) + 1) {
			let t = x(p) < e ? e - 1 : e;
			W.reorderItems(x(p), t);
		}
		P(), A(p, -1), A(m, -1);
	}
	function P() {
		g &&= (g.remove(), null);
	}
	function ce(e) {
		if (!x(b)) return;
		let t = x(b).closest(".composer-scroll-region");
		kt(x(b), e, t instanceof HTMLElement ? t : null) && e.preventDefault();
	}
	k(() => {
		let e = x(b);
		if (e) return e.addEventListener("wheel", ce, { passive: !1 }), () => e.removeEventListener("wheel", ce);
	});
	{
		let r = (e, t = a, r = a) => {
			var i = vn();
			_n(v(i), {
				get item() {
					return t();
				},
				get index() {
					return r();
				},
				onDelete: ie,
				onDragStart: E,
				onDragOver: D,
				onDragEnd: O,
				onDrop: te,
				onTouchDragStart: N,
				get disabled() {
					return x(T);
				}
			}), d(i), C(() => n(i, 1, l(["gallery-item-wrapper", {
				"insert-bar-left": x(ee) === r(),
				"insert-bar-right": x(ee) === x(w).length && r() === x(w).length - 1
			}]), "svelte-1d262pa")), s(e, i);
		}, i = t(() => x(T) ? "sending" : void 0), c = t(() => x(o) !== -1);
		At(e, {
			get items() {
				return x(w);
			},
			get class() {
				return x(i);
			},
			get dragging() {
				return x(c);
			},
			ondragover: ne,
			ondrop: j,
			get element() {
				return x(b);
			},
			set element(e) {
				A(b, e, !0);
			},
			renderItem: r,
			$$slots: { renderItem: !0 }
		});
	}
	r();
}
function xn(e) {
	if (!e || !e.types) return !1;
	try {
		return Array.from(e.types).some((e) => e === "application/x-tiptap-node");
	} catch {
		return !1;
	}
}
function Sn(e) {
	if (!e) return !1;
	try {
		return Array.from(e.types).includes("Files") || e.files && e.files.length > 0;
	} catch {
		return !!(e.files && e.files.length > 0);
	}
}
function Cn(e) {
	let t = e.__postStatus;
	return (typeof t == "function" ? t() : t)?.sending === !0;
}
function wn(e) {
	return typeof e.__uploadFiles == "function";
}
function Tn(e) {
	let t = h(!1);
	function n(n) {
		if (Cn(e) || !wn(e)) {
			n.preventDefault(), A(t, !1), e.classList.remove("drag-over");
			return;
		}
		let r = n.dataTransfer, i = xn(r);
		Sn(r) && !i ? (n.preventDefault(), x(t) || (A(t, !0), e.classList.add("drag-over"))) : x(t) && (A(t, !1), e.classList.remove("drag-over"));
	}
	function r(n) {
		x(t) && (A(t, !1), e.classList.remove("drag-over"));
	}
	async function i(n) {
		if (A(t, !1), e.classList.remove("drag-over"), Cn(e) || !wn(e)) {
			n.preventDefault();
			return;
		}
		let r = n.dataTransfer;
		if (!xn(r) && r?.files && r.files.length > 0) {
			let t = e;
			typeof t.__uploadFiles == "function" && (n.preventDefault(), t.__uploadFiles(r.files));
		}
	}
	return e.addEventListener("dragover", n), e.addEventListener("dragleave", r), e.addEventListener("drop", i), { destroy() {
		e.removeEventListener("dragover", n), e.removeEventListener("dragleave", r), e.removeEventListener("drop", i);
	} };
}
function En(e, t) {
	let n = Tn(e);
	function r(n) {
		if (Cn(e) || !wn(e)) {
			n.preventDefault(), t.dragOver(!1);
			return;
		}
		let r = n.dataTransfer, i = xn(r);
		Sn(r) && !i ? t.dragOver(!0) : t.dragOver(!1);
	}
	function i(e) {
		t.dragOver(!1);
	}
	function a(n) {
		t.dragOver(!1), (Cn(e) || !wn(e)) && n.preventDefault();
	}
	return e.addEventListener("dragover", r), e.addEventListener("dragleave", i), e.addEventListener("drop", a), { destroy() {
		n?.destroy?.(), e.removeEventListener("dragover", r), e.removeEventListener("dragleave", i), e.removeEventListener("drop", a);
	} };
}
function Dn(e) {
	function t(t) {
		if (Cn(e)) {
			t.preventDefault();
			return;
		}
		if (!t.clipboardData) return;
		let n = bt(t.clipboardData);
		n.length !== 0 && (t.preventDefault(), wn(e) && e.__uploadFiles?.(n));
	}
	return e.addEventListener("paste", t), { destroy() {
		e.removeEventListener("paste", t);
	} };
}
function On(e) {
	function t(e) {
		let t = e.target;
		if (t && (t.closest(".editor-image-button[data-dragging=\"true\"]") || t.closest(".custom-emoji-drag-target[data-dragging=\"true\"]"))) {
			let t = e.touches[0], n = Tt.querySelector(".tiptap-editor");
			if (n) {
				let r = n.getBoundingClientRect(), i = t.clientY < r.top + 120, a = t.clientY > r.bottom - 120;
				if (!i && !a) return e.preventDefault(), !1;
			}
		}
	}
	function n(e) {
		let t = Tt.querySelectorAll(".drop-zone-indicator");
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
function kn(e, t = !0) {
	function n(n) {
		if (t && !n.defaultPrevented && (n.ctrlKey || n.metaKey) && (n.key === "Enter" || n.key === "NumpadEnter")) {
			let t = e, r = t.__currentEditor, i = typeof r == "function" ? r() : r;
			if (Ge(n, i?.view)) return;
			n.preventDefault();
			let a = t.__hasPostingCapability, o = typeof a == "function" ? a() : a, s = t.__hasStoredKey, c = typeof s == "function" ? s() : s, l = t.__postStatus, u = typeof l == "function" ? l() : l, d = i ? q(i) : "";
			!u?.sending && d.trim() && (o ?? c) && t.__submitPost?.();
		}
	}
	return e.addEventListener("keydown", n), { destroy() {
		e.removeEventListener("keydown", n);
	} };
}
function An(e) {
	let t = !1;
	return e?.descendants((e) => {
		if (t) return !1;
		let n = e.type.name;
		(n === "image" || n === "video") && (t = !0);
	}), t;
}
function jn(e) {
	let { currentEditor: t, editorContainerEl: n, callbacks: r } = e, i = (e) => {
		let n = e.detail.plainText, i = t ? An(t.state?.doc) : !1;
		r.onContentUpdate?.(n, i);
	}, a = (e) => {
		let t = e;
		r.onImageFullscreenRequest?.(t.detail.src, t.detail.alt || "", t.detail.mediaId);
	}, o = (e) => {
		let n = e?.detail?.pos;
		if (n != null && t && t.view) {
			try {
				"ontouchstart" in window || navigator.maxTouchPoints > 0 || t.view.focus();
				let e = mt.create(t.state.doc, n);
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
function Mn(e, t) {
	window.removeEventListener("editor-content-changed", e.handleContentUpdate), window.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), window.removeEventListener("select-image-node", e.handleSelectImageNode), t && (t.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), t.removeEventListener("select-image-node", e.handleSelectImageNode));
}
function Nn() {
	return {
		sending: !0,
		success: !1,
		error: !1,
		message: "",
		completed: !1
	};
}
function Pn() {
	return {
		sending: !1,
		success: !0,
		error: !1,
		message: "postComponent.post_success",
		completed: !0
	};
}
function Fn(e) {
	return {
		sending: !1,
		success: !1,
		error: !0,
		message: e || "postComponent.post_error",
		completed: !1
	};
}
function In({ updatePostStatus: e, clearContentAfterSuccess: t, onPostSuccess: n }) {
	return {
		markSending: () => {
			e(Nn());
		},
		markSuccess: (r) => {
			e(Pn()), r?.preserveComposerContent || (t(), n?.(r));
		},
		markFailure: (t) => {
			e(Fn(t));
		}
	};
}
async function Ln(e) {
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
function Rn(e) {
	return e.dimensions && e.dimensions.width > 0 && e.dimensions.height > 0 ? {
		width: e.dimensions.width,
		height: e.dimensions.height
	} : Ct(e.dim) || {};
}
function zn(e) {
	if (!e.mediaFreePlacement) return e.galleryItems.filter((e) => !e.isPlaceholder).map((e) => {
		let t = Rn({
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
			let n = Rn({ dim: e.attrs.dim });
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
	}), e.includeTemporaryGallery ? [...t, ...zn({
		...e,
		mediaFreePlacement: !1
	})] : t;
}
function Bn(e, t, n) {
	if (t) {
		let n = e.findIndex((e) => e.id === t);
		if (n >= 0) return n;
	}
	return n ? e.findIndex((e) => e.src === n) : -1;
}
function Vn(e, t) {
	return e[t];
}
function Hn(e) {
	let t = [];
	return e.state.doc.descendants((e, n) => {
		e.type.name !== "image" && e.type.name !== "video" || e.attrs.isPlaceholder || t.push({
			node: e,
			pos: n
		});
	}), t;
}
function Un(e) {
	let t = Hn(e.currentEditor);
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
function Wn(e) {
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
async function Gn(e) {
	let { input: t, postHistoryRepositoryImpl: n = ve, postMediaCacheRepositoryImpl: r = Mt } = e;
	await n.putPostedEvent(t);
	let i = he(t.event).map((e) => e.url).filter(Boolean);
	i.length !== 0 && await r.linkEventIdByUrls({
		eventId: t.event.id,
		urls: i
	});
}
function Kn(e) {
	let { placeholderText: t, editorContainerEl: n, hasStoredKey: r, hasPostingCapability: i, submitPost: a, onCustomEmojiSelect: o, getCustomEmojiItems: s, getProfileMentionItems: c, profileMentionSource: l, enterKeyBehavior: u, hostOwnedLite: d, submitShortcuts: f, uploadFiles: p, eventCallbacks: m } = e;
	lt.value = t;
	let h = Je({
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
		enterKeyBehavior: u,
		hostOwnedLite: d,
		submitShortcuts: f,
		onCreate: (e) => {
			J.set(e);
		}
	}), g = null, _ = h.subscribe((e) => {
		g = e;
	}), v = jn({
		currentEditor: g,
		editorContainerEl: n,
		callbacks: m
	});
	return ht(a), n && Object.assign(n, {
		__uploadFiles: p,
		__currentEditor: () => g,
		__hasStoredKey: () => r,
		__hasPostingCapability: () => i ?? r,
		__postStatus: () => Y.postStatus,
		__submitPost: a
	}), {
		editor: h,
		unsubscribe: _,
		handlers: v
	};
}
function qn(e) {
	let { unsubscribe: t, componentUnsubscribe: n, handlers: r, currentEditor: i, editorContainerEl: a, submitPost: o } = e;
	if (Mn(r, a), J.value === i && J.set(null), gt(o), n(), t(), i && !i.isDestroyed && i.destroy(), a) {
		let e = a;
		delete e.__uploadFiles, delete e.__currentEditor, delete e.__hasStoredKey, delete e.__hasPostingCapability, delete e.__postStatus, delete e.__submitPost;
	}
}
function Jn(e, t) {
	let n = e.view.dom;
	St() && document.activeElement !== n ? e.commands.insertCustomEmoji(t) : e.chain().focus().insertCustomEmoji(t).run();
}
function Yn() {
	throw Error("Host-owned Composer behavior is unavailable in the Full Web Component.");
}
var Xn = Yn, Zn = Yn, Qn = o("<div class=\"editor-account-placeholder svelte-15ticnd\" aria-hidden=\"true\"><!></div>"), $n = o("<div class=\"plane-icon svg-icon svelte-15ticnd\"></div>"), er = o("<div class=\"editor-submit-button-container svelte-15ticnd\"><!></div>"), tr = o("<input type=\"file\" style=\"display: none;\" class=\"svelte-15ticnd\"/>"), nr = o("<div class=\"upload-error svelte-15ticnd\"> </div>"), rr = o("<div class=\"svelte-15ticnd\"> </div>"), ir = o("<div data-post-editor-root=\"\"><div role=\"textbox\" tabindex=\"-1\"><!> <!> <!></div> <!> <!> <!></div> <!> <!> <!>", 1), ar = {
	hash: "svelte-15ticnd",
	code: ".editor-profile-mention {color:var(--accent-color, currentColor);font-weight:600;overflow-wrap:anywhere;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {width:100%;flex:1 1 auto;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content {display:flex;flex-direction:column;}.post-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {min-height:0;}.editor-content,\n  .tiptap-editor {height:100%;}.post-container.svelte-15ticnd {max-width:800px;align-items:stretch;overflow:visible;--post-editor-block-padding: 10px;--post-editor-line-height: 30px;--post-editor-submit-button-size: 40px;--post-editor-submit-button-inline-inset: 14px;}.upload-error.svelte-15ticnd {color:#c62828;font-size:0.9rem;margin-bottom:10px;width:100%;text-align:left;}.editor-container.svelte-15ticnd {min-height:var(--post-editor-min-height, 92px);height:var(--post-editor-target-height, auto);max-height:var(--post-editor-target-height, auto);position:relative;cursor:text;outline:none;background:var(--surface-editor);-webkit-tap-highlight-color:transparent;overflow:hidden;}.post-container.editor-auto-grow.svelte-15ticnd,\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {flex:0 0 auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {height:auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd) {min-height:0;max-height:none;}.post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {min-height:calc(\n      var(--post-editor-auto-grow-min-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );max-height:calc(\n      var(--post-editor-auto-grow-max-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );}.editor-account-placeholder {position:absolute;top:11px;left:14px;z-index:3;width:28px;height:28px;pointer-events:none;user-select:none;-webkit-user-select:none;}.editor-account-placeholder-avatar {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.editor-account-placeholder-image,\n  .editor-account-placeholder-fallback {display:block;width:100%;height:100%;border-radius:50%;}.editor-account-placeholder-image {opacity:0.5;object-fit:cover;}.editor-account-placeholder-fallback[data-loading=\"true\"] {visibility:hidden;\n    animation: none;}.editor-container.account-avatar-placeholder.svelte-15ticnd\n    p.is-editor-empty:first-child::before {padding-left:38px;}.editor-container.sending.svelte-15ticnd {background:color-mix(\n      in srgb,\n      var(--surface-editor) 82%,\n      var(--surface-button) 18%\n    );cursor:not-allowed;}.editor-container.sending.svelte-15ticnd .tiptap-editor {cursor:not-allowed;opacity:0.72;}.editor-container.editor-submit-enabled.sending.svelte-15ticnd .tiptap-editor {pointer-events:none;}.editor-container.sending.svelte-15ticnd .editor-image-button,\n  .editor-container.sending.svelte-15ticnd .custom-emoji-drag-target,\n  .editor-container.sending.svelte-15ticnd .media-delete-btn {pointer-events:none;}.editor-container.editor-submit-enabled.svelte-15ticnd .tiptap-editor {padding-inline-end:calc(var(--post-editor-submit-button-inline-inset) + var(--post-editor-submit-button-size));}.editor-submit-button-container.svelte-15ticnd {position:absolute;inset-inline-end:var(--post-editor-submit-button-inline-inset);bottom:var(--post-editor-block-padding);z-index:4;}.post-container.editor-auto-grow.svelte-15ticnd .editor-submit-button-container:where(.svelte-15ticnd) {bottom:calc(\n      var(--post-editor-block-padding) +\n        (var(--post-editor-line-height) - var(--post-editor-submit-button-size)) /\n        2\n    );}.editor-submit-button {width:var(--post-editor-submit-button-size);height:var(--post-editor-submit-button-size);flex:0 0 var(--post-editor-submit-button-size);}button.editor-submit-button .plane-icon.svg-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-70617065722d706c616e652d736f6c69642d66756c6c2e737667);margin-inline-end:1px;margin-top:1px;}.editor-container.drag-over.svelte-15ticnd {border:3px dashed var(--theme);}\n\n  /* ギャラリーモード時はドロップカーソル（差し込み位置バー）を常に非表示 */.editor-container.gallery-mode.svelte-15ticnd .tiptap-dropcursor {display:none !important;}\n\n  /* Tiptapエディターのスタイル */.tiptap-editor {display:block;padding:var(--post-editor-block-padding);font-family:inherit;font-size:1.25rem;line-height:var(--post-editor-line-height);outline:none;overflow-y:auto;overflow-x:hidden;scroll-padding-bottom:16px;scroll-behavior:auto;will-change:scroll-position;transform:translateZ(0);-webkit-tap-highlight-color:transparent;.editor-paragraph {margin:0;padding:0;color:var(--text);position:relative;z-index:2;word-break:normal;overflow-wrap:anywhere;line-break:loose;white-space:break-spaces;}.hashtag {color:var(--hashtag-text);font-weight:600;background:var(--hashtag-bg);padding:2px 4px;border-radius:4px;word-break:break-all;}.preview-link {color:var(--link);word-break:break-all;}.preview-link:visited {color:var(--link-visited);}p.is-editor-empty:first-child::before {color:var(--text);content:attr(data-placeholder);float:left;height:0;pointer-events:none;opacity:0.6;}.toolbar-caret {display:inline-block;width:0;height:1.5em;margin-left:-1px;border-left:2px solid var(--text);vertical-align:-0.25em;pointer-events:none;\n      animation: svelte-15ticnd-toolbar-caret-blink 1s steps(1) infinite;}}\n\n  @keyframes svelte-15ticnd-toolbar-caret-blink {\n    0%,\n    49% {\n      opacity: 1;\n    }\n    50%,\n    100% {\n      opacity: 0;\n    }\n  }\n\n  /* ドロップゾーンのフェードアウトアニメーション（改善版） */.drop-zone-fade-out {\n    animation: svelte-15ticnd-dropZoneFadeOut 0.3s ease-out forwards;}\n\n  @keyframes svelte-15ticnd-dropZoneFadeOut {\n    from {\n      opacity: 0.9;\n      transform: scale(1);\n    }\n    to {\n      opacity: 0;\n      transform: scale(0.8);\n    }\n  }\n\n  /* タッチデバイス用の追加スタイル */\n  @media (hover: none) and (pointer: coarse) {.editor-container.svelte-15ticnd {-webkit-tap-highlight-color:transparent;will-change:scroll-position;}\n\n    /* ドラッグ中の視覚フィードバック強化 */.editor-image-button[data-dragging=\"true\"] {z-index:1;}.tiptap-editor {-webkit-user-select:text;user-select:text;-webkit-transform:translateZ(0);transform:translateZ(0);backface-visibility:hidden;}\n  }\n\n  /* ProseMirror のギャップカーソルの色を上書き（Light / Dark 対応） */.tiptap-editor .ProseMirror-gapcursor:after,\n  .tiptap-editor .ProseMirror-gapcursor:before {border-top-color:light-dark(black, white);}"
};
function or(a, o) {
	u(o, !0), c(a, ar);
	let l = () => te(ae, "$_", f), [f, ie] = ee(), M = O(o, "hasPostingCapability", 19, () => o.hasStoredKey), N = O(o, "isSwitchingAccount", 3, !1), se = O(o, "profilePending", 3, !1), P = O(o, "availableComposerHeight", 3, 152), ce = O(o, "minEditorHeight", 3, 152);
	O(o, "hostCustomEmojiItems", 19, () => []);
	let le = t(() => !0), ue = t(() => Y.isUploading), de = t(() => Y.canPost), L = t(() => !1), pe = h(null), z = h(null), B = h(null), me = h(!1), he = h(!1), ge = h(void 0), V = h(void 0), _e = !1, H = h(y({})), U = h(y({})), be = t(() => Ee.value), xe = t(() => !x(be) || !!X.value), Se = h(0), De = t(() => (x(Se), G?.getInputMode() ?? "singleValue")), G = sn({
		getEditor: () => J.value,
		getAuth: () => ye.value,
		getRuntime: () => o.rxNostr,
		getEnvironment: re,
		isFreePlacement: () => Ee.value,
		getItems: () => W.getItems(),
		addItem: (e) => W.addItem(e),
		removeItem: (e) => W.removeItem(e),
		removePlaceholderSize: (e) => we.update((t) => {
			let n = { ...t };
			return delete n[e], n;
		}),
		restoreItems: (e, t) => {
			x(rt)?.editor === e && !x(rt).isCurrent() && (A(rt, null), x(V)?.cancelActiveNip65Operations(), Y.isSubmitPending = !1, Y.postStatus.sending && pt());
			let n = Wn({
				currentEditor: e,
				items: t
			});
			return Object.assign(x(H), n.imageOxMap), Object.assign(x(U), n.imageXMap), n.movedItemIds;
		},
		onChange: () => {
			A(Se, x(Se) + 1);
		},
		onUploadEnd: () => ln(Y, !1, "")
	});
	function Me(e) {
		return x(Se), Ot(e.state.doc, G?.getContext() ?? !1);
	}
	k(() => {
		ye.value, o.rxNostr, J.value, X.value, E(() => G?.sync());
	}), k(() => {
		Oe.value && E(() => G?.abortUpload());
	});
	let K = t(() => Y.postStatus), Ne = t(() => Y.uploadErrorMessage), Pe = t(() => Vt.value), Fe = t(() => Ut.value), Ie = t(() => Ht.value), Le = h(!0), Re = !1, ze = t(() => o.hasStoredKey && !N() && x(Fe) && !x(Ie) && x(Le)), Ue = null, We = null, Ge = null, Ke = null, qe = h(y(152)), Je = t(() => !1), Ye = t(() => x(Je) ? `--post-editor-auto-grow-min-lines: ${o.hostOwnedConfig.editorMinLines}lh; --post-editor-auto-grow-max-lines: ${o.hostOwnedConfig.editorMaxLines}lh;` : `--post-editor-min-height: ${ce()}px; --post-editor-target-height: ${x(qe)}px;`), et = t(() => X.value && x(De) === "uploadedShortcode" ? l()("reaction.shortcode_hint") : l()("postComponent.enter_your_text") || "テキストを入力してください");
	k(() => {
		let e = x(z), t = W.hasNonPlaceholderItems();
		e && nt(e, t);
	});
	function nt(e, t) {
		let n = X.value && e ? Me(e).value : null;
		_t(e, t, X.value ? !!n && !(!e || dt(e)) : void 0, n?.type === "text" && n.text === "+" ? "favorite" : "plane");
	}
	let rt = h(null);
	k(() => {
		let e = x(rt);
		e && !e.isCurrent() && (A(rt, null), E(() => {
			x(V)?.cancelActiveNip65Operations(), J.value === e.editor && (Y.isSubmitPending = !1, Y.postStatus.sending && pt());
		}));
	});
	function q() {
		return x(K).sending || x(me);
	}
	k(() => {
		x(z), st(x(et));
	}), k(() => {});
	function ot() {
		if (x(Je)) return;
		let e = ce();
		if (!Ue || !We) {
			A(qe, e, !0);
			return;
		}
		let t = Array.from(Ue.children).reduce((e, t) => t === We ? e : e + Wt(t), 0), n = Yt({
			availableComposerHeight: P(),
			nonEditorHeight: t,
			minHeight: e
		});
		x(qe) !== n && A(qe, n, !0);
	}
	function lt(e) {
		q() ? e.preventDefault() : e.target instanceof HTMLElement && x(z) && (wt(e.target) || x(z).commands.focus("end"));
	}
	function mt(e) {
		!x(z) || e.currentTarget !== e.target || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), x(z).commands.focus("end"));
	}
	function ht(e) {
		q() && (!x(B)?.isCompositionInputAllowed() || !e.isComposing && e.keyCode !== 229) && (e.preventDefault(), e.stopPropagation());
	}
	function gt(e) {
		let t = x(B)?.isCompositionInputAllowed() && e instanceof InputEvent && (e.isComposing || e.inputType === "insertCompositionText" || e.inputType === "insertFromComposition");
		q() && !t && (e.preventDefault(), e.stopPropagation());
	}
	function vt(e) {
		e.preventDefault();
	}
	function yt(e) {
		let t = x(z)?.view.dom;
		x(L) && t && e.relatedTarget === t && t.focus({ preventScroll: !0 });
	}
	let bt = t(() => Q.value), xt = t(() => x(bt).showSecretKeyDialog), St = t(() => x(bt).showImageFullscreen), Ct = t(() => x(bt).fullscreenMediaId), Tt = t(() => x(bt).fullscreenImageSrc), Dt = t(() => x(bt).fullscreenImageAlt), kt = t(() => x(bt).showFloatingMessage), At = t(() => x(bt).floatingMessageX), jt = t(() => x(bt).floatingMessageY), Mt = t(() => x(bt).floatingMessageText);
	k(() => {
		o.rxNostr && (x(V) ? x(V).setRxNostr(o.rxNostr) : A(V, new on(o.rxNostr, {
			getNip46SignerForSessionFn: (e) => fe.getSignerForSession(e),
			getParentClientSignerFn: () => I.getSigner(),
			channelContextState: It,
			replyQuoteState: Bt,
			replyQuoteService: new Qt(),
			clearReplyQuoteFn: Zt,
			savePostHistoryFn: (e) => Gn({
				input: e,
				postHistoryRepositoryImpl: ve
			}),
			notificationPort: o.notificationPort,
			storeSignedEventsFn: (e, t) => o.storeSignedEventsFn?.(e, t)
		}), !0));
	});
	let Gt = dn({
		getCurrentEditor: () => x(z),
		getFileInput: () => x(ge),
		getImageOxMap: () => x(H),
		getImageXMap: () => x(U),
		getUploadFailedText: (e) => l()(e),
		updateUploadState: (e, t) => {
			ln(Y, e, t);
		},
		setUploadErrorMessage: (e) => {
			Y.uploadErrorMessage = e;
		},
		uploadFiles: async (e) => {
			if (q() || Y.isSubmitPending || Y.isUploading) return null;
			{
				let t = X.value;
				if (t && (e.files.length !== 1 || !e.files[0].type.startsWith("image/") && !Xe(e.files[0]))) return Y.uploadErrorMessage = l()("postComponent.reactionUnsupportedImage"), null;
				let n = t ? G?.beginUpload() : void 0;
				if (t && !n) return null;
				n && Oe.reset(), ln(Y, !0, "");
				try {
					let t = o.normalUploadFiles ?? (await import("./normalUploadHelper-ZO2U63_m.js")).uploadFiles;
					return n && (!n.isCurrent() || n.signal.aborted) ? null : await t({
						...e,
						...n ? { reactionUpload: n } : {}
					});
				} finally {
					n ? (n.isCurrent() && ln(Y, !1), G?.endUpload(n)) : ln(Y, !1);
				}
			}
			if (!o.hostOwnedConfig?.uploadMedia) return ln(Y, !1, l()("postComponent.media_not_supported")), null;
			ln(Y, !0, "");
			let t = Zn({
				uploadMedia: o.hostOwnedConfig.uploadMedia,
				signal: o.hostOwnedConfig.signal
			});
			try {
				return await Nt({
					...e,
					showUploadError: (e, t) => Pt(e, t, {
						updateUploadState: (e, t) => {
							ln(Y, e, t);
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
					dependencies: Xn(t.fileUploadManager),
					prepareFiles: t.prepareFiles,
					uploadPreparedFiles: t.uploadPreparedFiles,
					fileUploadManager: t.fileUploadManager,
					fileUploadManagerInstance: new t.fileUploadManager(),
					deferUploadStateClear: !0,
					isUploadAborted: () => !!o.hostOwnedConfig.signal.aborted
				});
			} finally {
				ln(Y, !1);
			}
		}
	});
	function qt() {
		let e = !!(x(z)?.view.composing && Rt());
		e && x(z)?.view.dom.blur(), Mn(), e ? x(B)?.retire() : x(B)?.markStale();
	}
	let Jt = In({
		updatePostStatus: ct,
		clearContentAfterSuccess: qt,
		onPostSuccess: (e) => {
			e?.event?.kind === 7 ? o.onReactionResult?.(e) : o.onPostSuccess?.(e);
		}
	});
	ne(() => {
		G?.dispose(), _e = !0, A(Tn, null), zt("ownership"), x(V)?.cancelActiveNip65Operations();
	});
	function en(e) {
		x(B)?.markFailure(), Jt.markFailure(e);
	}
	k(() => {
		x(Je) || (P(), ce(), x(xe), x(Ne), x(z), x(xe) && W.items.length, typeof window > "u" ? A(qe, 152, !0) : E(() => ot()));
	}), k(() => {
		if (x(Je) || (P(), ce(), x(z), x(xe), x(Ne), !Ue || typeof ResizeObserver > "u")) return;
		let e = null, t = () => {
			e === null && (e = window.requestAnimationFrame(() => {
				e = null, ot();
			}));
		}, n = new ResizeObserver(t);
		t(), n.observe(Ue);
		for (let e of Array.from(Ue.children)) e !== We && n.observe(e);
		return () => {
			n.disconnect(), e !== null && window.cancelAnimationFrame(e);
		};
	}), T(() => {
		A(me, !1), A(B, new $t((e) => {
			A(me, e === "stale");
		}), !0), Ge = Kn({
			isReactionMode: () => X.value !== null,
			onReactionImageUrls: (e) => {
				q() || Y.isSubmitPending || Y.isUploading || G?.addImageUrls(e);
			},
			getReactionInputMode: () => G?.getInputMode() ?? "singleValue",
			isInputBlocked: q,
			isCompositionInputAllowed: () => !!x(B)?.isCompositionInputAllowed(),
			compositionController: x(B) ?? void 0,
			placeholderText: x(et),
			editorContainerEl: We,
			currentEditor: x(z),
			hasStoredKey: o.hasStoredKey,
			hasPostingCapability: M(),
			submitPost: An,
			onCustomEmojiSelect: o.onCustomEmojiSelect,
			getCustomEmojiItems: void 0,
			getProfileMentionItems: o.getProfileMentionItems,
			profileMentionSource: o.profileMentionSource,
			enterKeyBehavior: void 0,
			hostOwnedLite: !1,
			submitShortcuts: void 0,
			uploadFiles: x(le) ? (e) => {
				q() || Gt.performUpload(e);
			} : void 0,
			eventCallbacks: {
				onContentUpdate: (e, t) => {
					ft(e, t), o.onEditorContentUpdate?.();
				},
				onImageFullscreenRequest: (e, t, n) => {
					Q.showImageFullscreen(e, t, n || "");
				},
				onSelectImageNode: (e) => {}
			}
		}), A(pe, Ge.editor, !0);
		let e = null, t = (e) => {
			let t = e.isEmpty, n = !Re || x(Le) !== t;
			A(Le, t, !0), Re = !0, n && o.onEditorEmptyChange?.(t);
		}, n = (e) => {
			nt(e, W.hasNonPlaceholderItems());
		}, r = ({ editor: e }) => {
			t(e), n(e);
		};
		Ke = x(pe).subscribe((i) => {
			i !== null && i === e ? A(z, i, !0) : (e && e.off("transaction", r), e = i, A(z, i, !0), i ? (x(B)?.attach(i), t(i), n(i)) : (x(B)?.detach(), _t(null, !1)), i?.on("transaction", r), J.set(i));
		});
		let i = (e) => {
			let { src: t, alt: n, mediaId: r } = e.detail;
			Q.showImageFullscreen(t, n, r || "");
		};
		return window.addEventListener("image-fullscreen-request", i), () => {
			G?.dispose(), x(B)?.destroy(), A(B, null), A(me, !1), _t(null, !1), J.value === x(z) && (Y.isSubmitPending = !1, Q.hideSecretKeyDialog()), window.removeEventListener("image-fullscreen-request", i), Ge && (e && e.off("transaction", r), qn({
				unsubscribe: Ge.unsubscribe,
				componentUnsubscribe: Ke ?? (() => {}),
				handlers: Ge.handlers,
				currentEditor: x(z),
				editorContainerEl: We,
				submitPost: An
			}), Ke = null);
		};
	});
	let tn = Gt.handleFileSelect;
	async function nn(e) {
		return q() ? null : await Gt.performUpload(e);
	}
	function rn() {
		x(z)?.commands.focus();
	}
	function an() {
		x(z)?.commands.blur();
	}
	function cn(e) {
		if (!x(z) || !e || q()) return;
		let t = x(z), n = e.split("\n").map((e) => ({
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
	function un(e) {
		if (!x(z) || !e || q()) return !1;
		let t = e.split("\n").map((e) => ({
			type: "paragraph",
			content: e ? [{
				type: "text",
				text: e
			}] : void 0
		}));
		return x(z).isEmpty ? x(z).commands.setContent({
			type: "doc",
			content: t
		}) : x(z).chain().focus("end").insertContent([{ type: "paragraph" }, ...t]).run(), x(z).commands.focus("end"), !0;
	}
	function Z(e) {
		if (!x(z) || !e || q()) return;
		let t = Ft(e);
		x(z).commands.setContent(t || "<p></p>"), x(z).commands.focus("end");
	}
	function fn() {
		return x(z) ? x(z).getHTML() : "";
	}
	function pn(e) {
		if (!x(z) || e.length === 0 || q()) return;
		let { schema: t } = x(z).state, n = x(z).state.tr, r = x(z).state.doc.content.size;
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
				n = n.insert(r, a), r += a.nodeSize, e.ox && A(H, {
					...x(H),
					[i]: e.ox
				}, !0), e.x && A(U, {
					...x(U),
					[i]: e.x
				}, !0);
			} else if (e.type === "video" && t.nodes.video) {
				let e = t.nodes.video.create({ src: i });
				n = n.insert(r, e), r += e.nodeSize;
			}
		}), x(z).view.dispatch(n), x(z).commands.focus("end");
	}
	function mn(e) {
		if (!x(z) || q()) return !1;
		let t = x(z).state.doc;
		return Jn(x(z), e), !t.eq(x(z).state.doc);
	}
	function hn(e) {
		return !(!x(z) || X.value || q() || !tt(x(z), e));
	}
	function gn() {
		x(z) && (Et(x(z).view.dom) || $e(x(z)));
	}
	function _n(e) {
		if (!x(z) || q()) return;
		gn();
		let { state: t, view: n } = x(z), r = e < 0 ? t.selection.from : t.selection.to, i = Math.max(0, Math.min(t.doc.content.size, r + e));
		if (i === r) return;
		let a = Ze.near(t.doc.resolve(i), e);
		n.dispatch(t.tr.setSelection(a).scrollIntoView().setMeta("addToHistory", !1));
	}
	function vn() {
		_n(-1);
	}
	function yn() {
		_n(1);
	}
	function xn() {
		if (!x(z) || q()) return;
		gn();
		let { state: e, view: t } = x(z), { selection: n } = e;
		if (!n.empty) {
			x(z).commands.deleteSelection();
			return;
		}
		let r = n.$from.nodeBefore;
		if (r) {
			let i = r.isText ? Array.from(r.text ?? "").at(-1)?.length ?? 0 : r.nodeSize;
			i > 0 && t.dispatch(e.tr.delete(n.from - i, n.from).scrollIntoView());
		} else x(z).commands.first(({ commands: e }) => [() => e.joinBackward(), () => e.selectNodeBackward()]);
	}
	function Sn() {
		x(z) && !q() && (gn(), x(z).commands.keyboardShortcut("Enter"));
	}
	function Cn() {
		return wn() && (X.value && x(z) ? !!Me(x(z)).value && !dt(x(z)) && !x(z).view.composing : Qe(x(z), W.hasNonPlaceholderItems())) && !Y.isSubmitPending && !x(xt);
	}
	function wn() {
		return !!x(z) && !!x(V) && !N() && !x(K).sending && !Y.isUploading && !x(K).completed && M();
	}
	let Tn = h(null);
	async function An(e) {
		if (!x(z) || !Cn() || !x(V)) return;
		let t = x(z), n = X.value;
		if (n) {
			let e = Me(t).value;
			if (!e) return;
			let r = o.rxNostr, i = ye.value, a = () => !_e && J.value === t && o.rxNostr === r && oe(ye.value, i) && X.value === n, s = {
				editor: t,
				isCurrent: a
			};
			A(rt, s);
			let c = !1;
			Y.isSubmitPending = !0, Jt.markSending();
			try {
				let t = await Lt.react({
					target: n.event,
					relayHints: n.relayHints,
					value: e,
					publisher: x(V),
					isCurrent: a
				});
				if (!a()) return;
				c = !0, t.success ? (zt("success"), Jt.markSuccess(t)) : en(F(t.error) ? t.error : "reaction.failed");
			} finally {
				x(rt) === s && (c || a()) && (A(rt, null), !_e && J.value === t && (Y.isSubmitPending = !1));
			}
		} else {
			Y.isSubmitPending = !0;
			try {
				if (t.isDestroyed || J.value !== t || !wn()) return;
				let e = x(V).preparePostPayload(t);
				if (it(t.state.doc), R(e.content)) {
					Q.showSecretKeyDialog(e.content, e.emojiTags), Y.isSubmitPending = !1;
					return;
				}
				t.view.composing && x(B)?.startSession(ut.getState(t.state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await x(V).performPostSubmission(t, e, x(H), x(U), () => {
					_e || (Jt.markSending(), Y.isSubmitPending = !1);
				}, (e) => {
					_e || Jt.markSuccess(e);
				}, (e) => {
					_e || en(e);
				});
			} finally {
				!_e && J.value === t && (Y.isSubmitPending = !1);
			}
		}
	}
	function jn() {
		zt("reset"), x(z) && (x(V) ? x(V).resetPostContent(x(z)) : x(z).chain().clearContent().run());
	}
	function Mn() {
		if (zt("success"), x(V) && x(z)) x(V).clearContentAfterSuccess(x(z));
		else if (x(z)) {
			let e = o.hostOwnedConfig?.hashtagPinEnabled === !0 && Ae.value ? [...je().hashtags] : [];
			x(z).chain().clearContent().run(), ke.reset(), Te.reset(), W.clearAll(), A(H, {}, !0), A(U, {}, !0), Zt(), e.length > 0 && x(z).commands.insertContent(` ${e.map((e) => `#${e}`).join(" ")}`), x(z).commands.focus("start");
		}
	}
	async function Nn() {
		if (!x(xt) || !wn()) return;
		let e = Q.getPendingPost(), t = Q.getPendingEmojiTags();
		e.trim() && x(V) && x(z) && (x(z).view.composing && x(B)?.startSession(ut.getState(x(z).state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await Ln({
			postManager: x(V),
			currentEditor: x(z),
			imageOxMap: x(H),
			imageXMap: x(U),
			pendingPost: e,
			pendingEmojiTags: t,
			onStart: () => {
				Jt.markSending(), Q.hideSecretKeyDialog();
			},
			onSuccess: Jt.markSuccess,
			onFailure: en
		}));
	}
	let Pn = Q.hideSecretKeyDialog, Fn = Q.hideImageFullscreen, Rn = t(() => zn({
		mediaFreePlacement: x(be),
		includeTemporaryGallery: x(be) && !!X.value,
		galleryItems: W.items,
		currentEditor: x(z)
	})), Hn = t(() => Bn(x(Rn), x(Ct), x(Tt)));
	function Yn(e) {
		let t = Vn(x(Rn), e);
		t && Q.showImageFullscreen(t.src, t.alt ?? "", t.id ?? "");
	}
	k(() => {
		x(K).error && x(z) && x(V) && x(V).preparePostContent(x(z)) !== Y.content && ct({
			...x(K),
			error: !1,
			message: ""
		});
	});
	function or() {
		!x(le) || q() || Y.isSubmitPending || Y.isUploading || x(ge)?.click();
	}
	k(() => {
		let e = W.items.some((e) => !e.isPlaceholder);
		nt(x(z), e);
	});
	let sr = !0, cr = !Ee.value;
	k(() => {
		let e = !Ee.value;
		if (X.value) return;
		if (sr) {
			sr = !1, cr = e;
			return;
		}
		if (!x(z) || cr === e) return;
		cr = e;
		let t = x(z);
		if (e) E(() => Un({
			currentEditor: t,
			imageOxMap: x(H),
			imageXMap: x(U),
			addGalleryItem: (e) => W.addItem(e),
			createMediaItemId: Ce
		})) && E(() => {
			A(H, {}, !0), A(U, {}, !0);
		});
		else {
			let e = Wn({
				currentEditor: t,
				items: E(() => W.getItems())
			});
			e.hadItems && E(() => {
				A(H, e.imageOxMap, !0), A(U, e.imageXMap, !0);
			}), E(() => W.clearAll());
		}
	});
	var lr = {
		uploadFiles: nn,
		focusEditor: rn,
		blurEditor: an,
		insertTextContent: cn,
		appendSharedTextContent: un,
		loadDraftContent: Z,
		getEditorHtml: fn,
		appendMediaToEditor: pn,
		insertCustomEmoji: mn,
		insertProfileMention: hn,
		moveCaretLeft: vn,
		moveCaretRight: yn,
		deleteBackward: xn,
		insertLineBreak: Sn,
		submitPost: An,
		resetPostContent: jn,
		clearContentAfterSuccess: Mn,
		openFileDialog: or
	}, ur = ir(), dr = D(ur);
	let fr;
	var $ = v(dr);
	let pr;
	var mr = v($), hr = (e) => {
		var n = Qn(), r = v(n);
		{
			let e = t(() => x(Pe)?.displayName), n = t(() => x(Pe)?.name), i = t(() => x(Pe)?.picture || "");
			He(r, {
				get pubkeyHex() {
					return ye.value.pubkey;
				},
				get displayName() {
					return x(e);
				},
				get name() {
					return x(n);
				},
				showLoadingIndicator: !0,
				get pending() {
					return se();
				},
				get src() {
					return x(i);
				},
				alt: "",
				fallbackAriaLabel: "",
				rootClassName: "editor-account-placeholder-avatar",
				imageClassName: "editor-account-placeholder-image",
				fallbackClassName: "editor-account-placeholder-fallback"
			});
		}
		d(n), s(e, n);
	};
	m(mr, (e) => {
		x(ze) && e(hr);
	});
	var gr = b(mr, 2), _r = (e) => {
		at(e, {
			get editor() {
				return x(z);
			},
			class: "editor-content"
		});
	};
	m(gr, (e) => {
		x(pe) && x(z) && e(_r);
	});
	var vr = b(gr, 2), yr = (e) => {
		var n = er(), r = v(n);
		{
			let e = t(() => !x(de) || x(K).sending || x(ue) || !M() || x(K).completed), n = t(() => l()("postComponent.post"));
			Ve(r, {
				variant: "primary",
				shape: "circle",
				contentLayout: "icon",
				className: "editor-submit-button",
				get disabled() {
					return x(e);
				},
				onClick: () => {
					!x(de) || x(K).sending || x(ue) || !M() || x(K).completed || An();
				},
				onfocus: yt,
				get ariaLabel() {
					return x(n);
				},
				children: (e, t) => {
					var n = $n();
					s(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		d(n), g("pointerdown", n, vt, !0), s(e, n);
	};
	m(vr, (e) => {
		x(L) && e(yr);
	}), d($), S($, (e, t) => En?.(e, t), () => ({ dragOver: (e) => A(he, e, !0) })), S($, (e) => Dn?.(e)), S($, (e) => On?.(e)), S($, (e, t) => kn?.(e, t), () => !0), _($, (e) => We = e, () => We);
	var br = b($, 2), xr = (e) => {
		bn(e, {});
	};
	m(br, (e) => {
		x(xe) && e(xr);
	});
	var Sr = b(br, 2), Cr = (t) => {
		var n = tr();
		_(n, (e) => A(ge, e), () => x(ge)), C(() => {
			j(n, "accept", X.value ? "image/png,image/jpeg,image/webp,image/gif,image/avif,.avif" : "image/*,video/*,.avif"), n.multiple = !X.value;
		}), e("change", n, tn), s(t, n);
	};
	m(Sr, (e) => {
		x(le) && e(Cr);
	});
	var wr = b(Sr, 2), Tr = (e) => {
		var t = nr(), n = w(t, !0);
		C(() => p(n, x(Ne))), s(e, t);
	};
	m(wr, (e) => {
		x(Ne) && e(Tr);
	}), d(dr), _(dr, (e) => Ue = e, () => Ue);
	var Er = b(dr, 2);
	{
		let e = t(() => x(xt)), n = t(() => l()("postComponent.warning")), r = t(() => l()("postComponent.secret_key_detected")), i = t(() => l()("postComponent.post")), a = t(() => l()("postComponent.cancel")), o = t(() => Nn), s = t(() => Pn);
		Kt(Er, {
			get open() {
				return x(e);
			},
			get title() {
				return x(n);
			},
			get description() {
				return x(r);
			},
			get confirmLabel() {
				return x(i);
			},
			get cancelLabel() {
				return x(a);
			},
			confirmVariant: "danger",
			get onConfirm() {
				return x(o);
			},
			get onCancel() {
				return x(s);
			},
			contentClass: "secretkey-warning-dialog"
		});
	}
	var Dr = b(Er, 2);
	Xt(Dr, {
		get src() {
			return x(Tt);
		},
		get alt() {
			return x(Dt);
		},
		get onClose() {
			return Fn;
		},
		get mediaList() {
			return x(Rn);
		},
		get currentIndex() {
			return x(Hn);
		},
		onNavigate: Yn,
		get show() {
			return x(St);
		},
		set show(e) {
			A(St, e);
		}
	});
	var Or = b(Dr, 2), kr = (e) => {
		Be(e, {
			get show() {
				return x(kt);
			},
			get x() {
				return x(At);
			},
			get y() {
				return x(jt);
			},
			children: (e, t) => {
				var n = rr(), r = w(n, !0);
				C(() => p(r, x(Mt))), s(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	m(Or, (e) => {
		x(kt) && e(kr);
	}), C((e) => {
		fr = n(dr, 1, "post-container svelte-15ticnd", null, fr, { "editor-auto-grow": x(Je) }), i(dr, x(Ye)), pr = n($, 1, "editor-container svelte-15ticnd", null, pr, {
			"drag-over": x(he),
			"gallery-mode": x(xe),
			sending: x(K).sending || x(me),
			"editor-submit-enabled": x(L),
			"account-avatar-placeholder": x(ze)
		}), j($, "aria-label", e), j($, "aria-readonly", x(K).sending || x(me) ? "true" : void 0), j($, "aria-disabled", void 0);
	}, [() => l()("postComponent.editor_label")]), e("click", $, lt), g("keydown", $, ht, !0), e("keydown", $, mt), g("beforeinput", $, gt, !0), g("paste", $, gt, !0), g("cut", $, gt, !0), g("drop", $, gt, !0), s(a, ur);
	var Ar = r(lr);
	return ie(), Ar;
}
f([
	"click",
	"keydown",
	"change"
]);
export { or as default };
